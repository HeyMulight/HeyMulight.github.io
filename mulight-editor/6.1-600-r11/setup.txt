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
RELEASE = "mulight-editor/6.1-600-r11/"
FULL = "Mulight-6.1-600.zip"
DIGEST = {
    FULL: "bc1ef4bafb7ab11e720bd6042a5fdafb0b1cbf1189b6d47503f3f5fd99510eca",
    "core.zip": "d4b728bebbbcc8ee5b97858f6a6ba392a5502315eb7be6f42d15fcf27026b0aa",
    "launch.cmd": "f5aba543b1fdb499a392f58d7e19d3e5fb5116863ef45b583a0fcfbefe4a22b4",
}


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None


MIRROR = "https://raw.githubusercontent.com/HeyMulight/HeyMulight.github.io/main/"
OFFLINE = ORIGIN + RELEASE + "Mulight-Setup.exe"

def download(name, sha, target, limit, attempts=3):
    for attempt in range(attempts):
        # The backup host serves the same immutable version and digest.
        base = MIRROR if attempt == 1 and name.startswith(RELEASE) else ORIGIN
        url = base + quote(name)
        if attempt and name.startswith(RELEASE):
            print("网络重试", attempt+1, "/", attempts, url, flush=True)
        try:
            with build_opener(NoRedirect).open(url, timeout=18) as response:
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
            time.sleep(1 + attempt)


def unpack(work, root, local=None):
    archive = work / "bundle.zip"
    name = FULL
    if local:
        if not local.is_file() or local.stat().st_size>100_000_000:
            raise ValueError("未找到完整离线包或文件过大")
        data=local.read_bytes()
        if hashlib.sha256(data).hexdigest()!=DIGEST[FULL]:
            raise ValueError("离线包校验不匹配，请选择本版本官网完整包")
        archive.write_bytes(data)
        print("使用本地完整包，跳过下载",flush=True)
    else:
        print("官网完整包", ORIGIN + RELEASE + name, flush=True)
        try:
            download(RELEASE + name, DIGEST[name], archive, 100_000_000)
        except RuntimeError as exc:
            print("完整包下载失败，改用官网核心包和音效库。", exc, flush=True)
            name = "core.zip"
            download(RELEASE + name, DIGEST[name], archive, 24_000_000)
    print(name, "SHA-256 OK", DIGEST[name], flush=True)
    with zipfile.ZipFile(archive) as z:
        expected = 756 if name == FULL else 156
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
    pref=parser.add_mutually_exclusive_group()
    pref.add_argument("--default-editor",action="store_true",help="添加默认剪辑偏好到对应范围 AGENTS.md")
    pref.add_argument("--clear-default-editor",action="store_true",help="移除未修改的沐光偏好")
    parser.add_argument("--archive",type=Path,help="从同版本完整 ZIP 离线安装并校验")
    args = parser.parse_args()
    if args.open and (args.archive or args.default_editor or args.clear_default_editor):
        parser.error("--open 只打开，不安装或变更偏好")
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
        print("若宿主不允许写入，可在 Windows 浏览器下载离线安装器后双击（仅个人安装）", OFFLINE, file=sys.stderr)
        return 2
    with tempfile.TemporaryDirectory(prefix=".mulight-", dir=ws) as tmp:
        work = Path(tmp).resolve()
        root = work / "package"
        complete(root, unpack(work, root,args.archive))
        cmd = [sys.executable, "-B", "-X", "utf8", str(root / "install.py"),
               args.mode, "--codex", "--workspace", str(ws)]
        if args.default_editor:cmd.append("--default-editor")
        if args.clear_default_editor:cmd.append("--clear-default-editor")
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
        if sys.platform=="win32" and "--global" in sys.argv:
            print("无需 PowerShell。浏览器下载当前用户离线安装器后双击",OFFLINE,file=sys.stderr)
            print("备用下载 https://raw.githubusercontent.com/HeyMulight/mulight-editor/windows-setup/Mulight-Setup.exe",file=sys.stderr)
        print("离线安装说明", ORIGIN + "mulight-editor/#offline", file=sys.stderr)
        raise SystemExit(1)
