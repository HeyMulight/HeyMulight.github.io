"""Official Mulight installer for Codex. Python 3.11+, no third-party downloader.
Run from the intended workspace with --global or --project.
"""
import argparse
import hashlib
import http.client
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import time
import zipfile
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import quote
from urllib.request import HTTPRedirectHandler, build_opener

ORIGIN = "https://heymulight.com/"
RELEASE = "mulight-editor/6.1-600-r7/"
FULL = "Mulight-6.1-600.zip"
DIGEST = {
    FULL: "889da2e8fc5fcdeb4a50041f2196cded2cb1788b1151902340bfd90e3136c73a",
    "core.zip": "6aad3164664e5807329dfd535961d5692de87141c0b9cc6dcc197ffd5c1fdab0",
    "launch.cmd": "f5aba543b1fdb499a392f58d7e19d3e5fb5116863ef45b583a0fcfbefe4a22b4",
}


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None


def download(name, sha, target, limit, attempts=2):
    url = ORIGIN + quote(name)
    for attempt in range(attempts):
        try:
            with build_opener(NoRedirect).open(url, timeout=30) as response:
                if response.status != 200 or response.url != url:
                    raise ValueError("unexpected response")
                h = hashlib.sha256()
                with target.open("wb") as f:
                    while chunk := response.read(256 * 1024):
                        if f.tell() + len(chunk) > limit:
                            raise ValueError("oversized download")
                        f.write(chunk)
                        h.update(chunk)
                if h.hexdigest() != sha:
                    raise ValueError("SHA-256 mismatch")
            return
        except (OSError, http.client.HTTPException, ValueError) as err:
            if attempt + 1 == attempts:
                raise RuntimeError(f"{url} · {err}") from err
            time.sleep(1)


def unpack(work, root):
    archive = work / "bundle.zip"
    name = FULL
    print("官网完整包", ORIGIN + RELEASE + name, flush=True)
    try:
        download(RELEASE + name, DIGEST[name], archive, 100_000_000, attempts=1)
    except RuntimeError as exc:
        print("完整包下载失败，改用官网核心包和音效库。", exc, flush=True)
        name = "core.zip"
        download(RELEASE + name, DIGEST[name], archive, 24_000_000)
    print(name, "SHA-256 OK", DIGEST[name], flush=True)
    with zipfile.ZipFile(archive) as z:
        expected = 747 if name == FULL else 147
        if len(z.infolist()) != expected or sum(m.file_size for m in z.infolist()) > 240_000_000:
            raise ValueError("invalid package size")
        for item in z.infolist():
            rel = Path(item.filename)
            if rel.anchor or ".." in rel.parts or "\\" in item.filename or ":" in item.filename:
                raise ValueError("invalid path")
            if not (root / rel).resolve().is_relative_to(root):
                raise ValueError("unsafe path")
        z.extractall(root)
    return name


def complete(root, name):
    assets = root / ".agents/skills/muguang-sound/assets"
    launch = assets / "launch.cmd"
    if hashlib.sha256(launch.read_bytes()).hexdigest() != DIGEST["launch.cmd"]:
        raise ValueError("launch.cmd SHA-256 mismatch")
    print("launch.cmd SHA-256 OK", DIGEST["launch.cmd"], flush=True)
    bank = assets / "sounds"
    rows = json.loads((bank / "pro/index.json").read_bytes())
    if len(rows) != 600 or len({r["file"] for r in rows}) != 600:
        raise ValueError("invalid sound index")
    if name != FULL:
        for row in rows:
            rel = row["file"]
            dest = (bank / rel).resolve()
            if not dest.is_relative_to(bank) or dest.suffix != ".wav" or dest.exists():
                raise ValueError("invalid sound path")
            dest.parent.mkdir(parents=True, exist_ok=True)
        def fetch(row):
            rel = row["file"]
            dest = bank / rel
            download("mulight-sfx/sfx600/" + rel, row["sha256"], dest, 8_388_608, attempts=3)
        with ThreadPoolExecutor(max_workers=6) as pool:
            try:
                for count, _ in enumerate(pool.map(fetch, rows), 1):
                    if count % 50 == 0:
                        print(f"音效 {count}/600", flush=True)
            except BaseException:
                pool.shutdown(wait=False, cancel_futures=True)
                raise
    if len(list(bank.rglob("*.wav"))) != 600 or not (root / "install.py").is_file():
        raise ValueError("incomplete package")
    print("完整包已就绪，安装器将校验 600 条音效。", flush=True)


def locations(ws, project, env):
    name = "muguang-sound"
    if project:
        candidates = [ws / ".agents" / "skills" / name]
    elif env.get("CODEX_HOME"):
        candidates = [Path(env["CODEX_HOME"]).resolve() / "skills" / name]
    else:
        candidates = [Path.home() / folder / "skills" / name for folder in (".codex", ".agents")]
    return candidates


def writable_user(ws, env):
    choices = locations(ws, False, env)
    folder = choices[-1].parent
    try:
        if len(choices) == 2 and choices[0].exists():
            folder = choices[0].parent
        # Probe the same parent used for staging. Never change the permissions.
        folder.mkdir(parents=True, exist_ok=True)
        with tempfile.TemporaryDirectory(prefix=".mulight-check-", dir=folder):
            pass
    except OSError as exc:
        print("GLOBAL_WRITE_FAILED", folder, exc, file=sys.stderr)
        print("无法写入个人技能目录。请在 Codex 中申请该目录的写入权限后重试。"
              "未下载安装包，未改装到当前项目，未启动面板。", file=sys.stderr)
        return False
    print("个人技能目录可写", folder, flush=True)
    return True


def open_panel(ws, project, env, installed=False):
    candidates = locations(ws, project, env)
    root = next((p for p in candidates if (p / "SKILL.md").is_file()
                 and (p / "scripts/codex_studio.py").is_file()), None)
    if root is None:
        print("未找到可打开的" + ("项目" if project else "个人") + "版。未下载或改装。", file=sys.stderr)
        return 3
    print("启动已安装的本机面板", root, flush=True)
    cmd = [sys.executable, "-B", "-X", "utf8", str(root / "scripts/codex_studio.py"),
           "--serve", "--workspace", str(ws)]
    if installed:
        cmd.append("--installed")
    return subprocess.run(cmd, cwd=ws, env=env).returncode


def main():
    if sys.version_info < (3, 11):
        raise SystemExit("请使用 Python 3.11 或更高版本。")
    parser = argparse.ArgumentParser(description=__doc__)
    scope = parser.add_mutually_exclusive_group()
    scope.add_argument("--global", dest="mode", action="store_const", const="--global")
    scope.add_argument("--project", dest="mode", action="store_const", const="--project")
    parser.add_argument("--workspace", type=Path, default=Path.cwd())
    parser.add_argument("--serve", action="store_true", help="在持续命令会话中运行面板")
    parser.add_argument("--open", action="store_true", help="只打开已装版本，跳过下载与安装")
    args = parser.parse_args()
    if not args.mode and not args.open:
        parser.error("选择 --global 或 --project 安装，或用 --open 只打开已装版本")
    ws = args.workspace.resolve(strict=True)
    if not ws.is_dir():
        parser.error("工作区必须是目录。")
    env = os.environ.copy()
    for key in ("PYTHONHOME", "PYTHONPATH", "MULIGHT_SOUND_BANK"):
        env.pop(key, None)
    if env.get("CODEX_HOME"):
        env["CODEX_HOME"] = str(Path(env["CODEX_HOME"]).resolve())
    if args.open:
        return open_panel(ws, args.mode == "--project", env)
    if args.mode == "--global" and not writable_user(ws, env):
        return 2
    with tempfile.TemporaryDirectory(prefix=".mulight-", dir=ws) as tmp:
        work = Path(tmp).resolve()
        root = work / "package"
        complete(root, unpack(work, root))
        cmd = [sys.executable, "-B", "-X", "utf8", str(root / "install.py"),
               args.mode, "--codex", "--workspace", str(ws)]
        if args.serve:
            cmd.append("--prepare-only")
        rc = subprocess.run(cmd, cwd=ws, env=env).returncode
    if rc or not args.serve:
        return rc
    return open_panel(ws, args.mode == "--project", env, installed=True)


if __name__ == "__main__":
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(errors="replace")
    try:
        raise SystemExit(main())
    except KeyboardInterrupt:
        raise SystemExit(130)
    except (OSError, RuntimeError, ValueError, zipfile.BadZipFile) as exc:
        print("安装未完成。", exc, file=sys.stderr)
        print("离线安装说明", ORIGIN + "mulight-editor/#offline", file=sys.stderr)
        raise SystemExit(1)
