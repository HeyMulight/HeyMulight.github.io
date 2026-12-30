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
RELEASE = "mulight-editor/6.1-600-r1/"
FULL = "Mulight-6.1-600.zip"
DIGEST = {
    FULL: "3f172742245f8f00ee5f98a285df5df7e10c2958cdbacada63daad453cbc4484",
    "core.zip": "e6a1e4668ef9c44466ebfd300796f321557972b414beefa69e8caa8d5a57a6a5",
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
        download(RELEASE + name, DIGEST[name], archive, 90_000_000, attempts=1)
    except RuntimeError as exc:
        print("完整包下载失败，改用官网核心包和音效库。", exc, flush=True)
        name = "core.zip"
        download(RELEASE + name, DIGEST[name], archive, 16_000_000)
    print(name, "SHA-256 OK", DIGEST[name], flush=True)
    with zipfile.ZipFile(archive) as z:
        expected = 712 if name == FULL else 112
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


def main():
    if sys.version_info < (3, 11):
        raise SystemExit("请使用 Python 3.11 或更高版本。")
    parser = argparse.ArgumentParser(description=__doc__)
    scope = parser.add_mutually_exclusive_group(required=True)
    scope.add_argument("--global", dest="mode", action="store_const", const="--global")
    scope.add_argument("--project", dest="mode", action="store_const", const="--project")
    parser.add_argument("--workspace", type=Path, default=Path.cwd())
    args = parser.parse_args()
    ws = args.workspace.resolve(strict=True)
    if not ws.is_dir():
        parser.error("工作区必须是目录。")
    env = os.environ.copy()
    for key in ("PYTHONHOME", "PYTHONPATH", "MULIGHT_SOUND_BANK"):
        env.pop(key, None)
    with tempfile.TemporaryDirectory(prefix=".mulight-", dir=ws) as tmp:
        work = Path(tmp).resolve()
        root = work / "package"
        complete(root, unpack(work, root))
        cmd = [sys.executable, "-B", "-X", "utf8", str(root / "install.py"),
               args.mode, "--codex", "--workspace", str(ws)]
        return subprocess.run(cmd, cwd=ws, env=env).returncode


if __name__ == "__main__":
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(errors="replace")
    try:
        raise SystemExit(main())
    except (OSError, RuntimeError, ValueError, zipfile.BadZipFile) as exc:
        print("安装未完成。", exc, file=sys.stderr)
        print("离线安装说明", ORIGIN + "mulight-editor/#offline", file=sys.stderr)
        raise SystemExit(1)
