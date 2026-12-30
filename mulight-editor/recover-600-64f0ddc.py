"""Rebuild the official Mulight offline-600 package in a new folder.

Python 3.11+, standard library only. Downloads and checks files; never installs
or runs them. Only needed if both GitHub ZIP endpoints are unavailable.
"""
import hashlib
import json
import shutil
import sys
import threading
import uuid
from concurrent.futures import ThreadPoolExecutor, as_completed
from http.client import HTTPException
from pathlib import Path
from urllib.parse import quote, urlsplit
from urllib.request import urlopen

REV = "64f0ddc5aa8feeba7c0b398c5759e316937046e0"
CDN = f"https://cdn.jsdelivr.net/gh/HeyMulight/mulight-editor@{REV}/"
RAW = f"https://raw.githubusercontent.com/HeyMulight/mulight-editor/{REV}/"
SFX = "https://heymulight.com/mulight-sfx/sfx600/"
BANK = ".agents/skills/muguang-sound/assets/sounds/"
INDEX = BANK + "pro/index.json"
# SHA-256 of each non-WAV member from the pinned offline-600 tree.
# The verified pro/index.json contains the SHA-256 of each of the 600 WAVs.
FILES = {
    "install.py": "949e373cb4ea6b185a3e290be64fec67f1d8a0ec2d3a55ec98795a753cebd5e2",
    ".agents/skills/muguang-sound/SKILL.md": "8a8ce31dfc4e08b23fc4297688aaca2ce3fa8166d81b39f2f6c0fa2d547f40be",
    ".agents/skills/muguang-sound/agents/openai.yaml": "912938974852c5ba51227bbfd087b5b73331104d390c306868f25e08df3075cf",
    ".agents/skills/muguang-sound/assets/bank.lock.json": "0a423b4472aa3885eb24d0105e2ee97f11376c6dce5afd8dfbb8bcd5e0a25231",
    ".agents/skills/muguang-sound/assets/branding/favicon.svg": "cf9858f92f39d6ad5feb20afe4644d8f400207a798d727b5fc4f4198fbd591aa",
    ".agents/skills/muguang-sound/assets/branding/icon-512.png": "a93b82a0d6c5b2a71930edc089a34786960dae310b321134c6cdf290e474815f",
    ".agents/skills/muguang-sound/assets/branding/logo.png": "cfdfa368c4737b1898037e6d1177e969d7a65ba454f0ae51fbf58f1957b15c22",
    ".agents/skills/muguang-sound/assets/branding/mulight.ico": "439f653a9f5fde16a431a198d12f4b91962eab6f6950e5b88dd22e26a81cd118",
    ".agents/skills/muguang-sound/assets/codex.html": "faecc47c900f99f4b4805efd77ebc02e0eb9bfd718c803bd713b3a5e556ca1f4",
    ".agents/skills/muguang-sound/assets/desk/desk.html": "b9e2f44cc69992f0df23d600d4646370bf1afa019f943ef22e08350607dee11a",
    ".agents/skills/muguang-sound/assets/desk/direct.js": "5d8f01ced9e7269504d3844031b0a811bfe58911fc581b45b0196727e504eaec",
    ".agents/skills/muguang-sound/assets/desk/jy.js": "cb7263e48b582f976db9c3f4d377e575b5f12fe565dd5e4ecf546d4909346473",
    ".agents/skills/muguang-sound/assets/desk/monitor.html": "f54298b36dd31656f7f587917a24d013c059da1ac2d445b74362623923e42cd8",
    ".agents/skills/muguang-sound/assets/desk/output.js": "fb302b9505a8035473172b227d7fdd8462518b189d96278b9604c7edee53a5f6",
    ".agents/skills/muguang-sound/assets/desk/review.js": "12594ea31fe990fa86f8f8de6adb1b80a7e4999fc85b57b5e6e44b05a9eb64f6",
    ".agents/skills/muguang-sound/assets/desk/timeline.js": "3757dd4030cae1cc11e6d0de45a8b7415ea03244490eda902d3d38a951d92015",
    ".agents/skills/muguang-sound/assets/desk/ui.js": "d48dbffb65aac441c375e202d40cc2baa49e068612a244953ec914b3a7bb9eb4",
    ".agents/skills/muguang-sound/assets/draft_content_template.json": "9b1fbf243a96df9458c2f6d069b249072b90ba33a9e65713279794bb6769204d",
    ".agents/skills/muguang-sound/assets/draft_meta_info.json": "f2a776ef7017fbec4b505ad4ecf43380c21ad776b6c2092d1e75316ffa9715d4",
    ".agents/skills/muguang-sound/assets/launch.cmd": "f5aba543b1fdb499a392f58d7e19d3e5fb5116863ef45b583a0fcfbefe4a22b4",
    ".agents/skills/muguang-sound/assets/multitrack/delta.js": "0a951bce0b821d0f0a342af3c15577c24d120e3d95b8b12f41d9f2f5119db06b",
    ".agents/skills/muguang-sound/assets/multitrack/draft.js": "fd572e1778f04c869b8cad59ff8effd70953233018d3427300a6c3fcd62e1923",
    ".agents/skills/muguang-sound/assets/multitrack/launcher.js": "66e09aeb6883a8c654c08031e40821ed0af688abd62e0625115444e4deeecc13",
    ".agents/skills/muguang-sound/assets/multitrack/mp4audio.js": "4dae7965f9cddb7df84e2c80426bb04dfb0017185be9ddc801db4b30e7e57ca9",
    ".agents/skills/muguang-sound/assets/multitrack/player.js": "ac6c0da59686b8e108b9381419ca0dd7d85f6fcc8580ea38505a117394599691",
    ".agents/skills/muguang-sound/assets/multitrack/project.js": "e3fef60dfdb900b357c18d31c955175d2ed52b9e680a8b1b9dcde08abe3c7308",
    ".agents/skills/muguang-sound/assets/multitrack/render4k.js": "2efc8062b6ebf941376d160a38287a63b6b30b93c4dfc3b9987a381deb1b10e1",
    ".agents/skills/muguang-sound/assets/multitrack/retime.js": "3f6eb6d71a7a424e32596fda5c9d48699b248a723ab6eaca836a9b5853c66ba6",
    ".agents/skills/muguang-sound/assets/multitrack/sync.js": "eb41bb2fe5fe4e6d023d7f873b2bdf20ec525fad06aba8a50b7c5731aacedb6a",
    ".agents/skills/muguang-sound/assets/multitrack/timeline.js": "019354e9f835d9c9f5f21eace5b3e62a6eb49e939f51548c3b0e1a90eaec261c",
    ".agents/skills/muguang-sound/assets/multitrack/tools.css": "a6a97bb738f700f577db0802e62d20192bad7b84502843326af278b5da21bde9",
    ".agents/skills/muguang-sound/assets/multitrack/tools.js": "7cfa644962badc454fb074bd1b5daabf3b4baf8098041fc95585c816c6da40cf",
    ".agents/skills/muguang-sound/assets/multitrack/voices.js": "6d8a26428b5969b9182f88e9535e9217f4e148a31182a7c1280ab2161520baae",
    ".agents/skills/muguang-sound/assets/multitrack/workbench.html": "4cc17b4da1a76589c5a76e59f0c6810a795b2086dc60c046d69066dae95e467e",
    ".agents/skills/muguang-sound/assets/packaging/NOTICES.md": "d6f1ba3846601907905bd2f2b36515986e295023c964780d60e2bd49a5c4537c",
    ".agents/skills/muguang-sound/assets/packaging/build.cjs": "089db6bf28b5971e5c49953e6667ac08485f7d64ea86f02eabd3bcd470a20efd",
    ".agents/skills/muguang-sound/assets/packaging/hooks.html": "79b093b1a47a85f81c4b3eb953fb7a7741cad3a515c66e51906dce2b2c100c33",
    ".agents/skills/muguang-sound/assets/packaging/lookbook.html": "9b6155c0741ec1c96a850bf1d427064b8d65029fc604b9e18375f09db7a397c8",
    ".agents/skills/muguang-sound/assets/packaging/overlay.js": "fc8f93aef9a07145a4eca1b7aab9b7f1bf3d0d25ee18618eb3e2a631183607e7",
    ".agents/skills/muguang-sound/assets/packaging/pack.html": "ac367d07a1354cbf157639795ecd41e6e08c3330f9c7335b19f0bff53e5d90f1",
    ".agents/skills/muguang-sound/assets/packaging/panel.js": "bc822ad973bd0992362893999d7dfd7900df792f657e4d43ee2942e25bcec6d8",
    ".agents/skills/muguang-sound/assets/packaging/public/Black.otf": "2267c4a0312d267dff8c0d1609948f7d949a3da8be3e126f5e2690cb9cc883b4",
    ".agents/skills/muguang-sound/assets/packaging/public/OFL.txt": "6a73f9541c2de74158c0e7cf6b0a58ef774f5a780bf191f2d7ec9cc53efe2bf2",
    ".agents/skills/muguang-sound/assets/packaging/rhythm/LICENSE.md": "ca4be9363c2a5d964173cf8b6d6be6f47529515d086bd38df398d58b6a05a086",
    ".agents/skills/muguang-sound/assets/packaging/rhythm/editor.css": "0304201da88bcdcfd23730428d859368140d56c91a64437c3e7554ef50baf6ce",
    ".agents/skills/muguang-sound/assets/packaging/rhythm/editor.js": "48f7b9b6d0a80d9ef5dbc29db3f9ee19b17dea56c39c29ef59f7f8cc42a69505",
    ".agents/skills/muguang-sound/assets/packaging/rhythm/library.html": "18ff1af64408f8cea3356138eac22620b9ccc810b3a0c755a7b0e59f2b5853f8",
    ".agents/skills/muguang-sound/assets/packaging/rhythm/library.js": "64de9a14068992b27eb34c6948ff1105446af8b4aed2b102c5722f32e214c69f",
    ".agents/skills/muguang-sound/assets/packaging/rhythm/library.json": "8fc51c9478a62e314bd707af1a200c23aa676b7f06781ac0c168a3400cf7c434",
    ".agents/skills/muguang-sound/assets/packaging/src/overlay.jsx": "84a4168df1c40492963a0a380735e4d9befc653a9022922e0215463cf108ad6b",
    ".agents/skills/muguang-sound/assets/packaging/src/panel.jsx": "a09f6cba72891c42f2281f8010bc9f673f575d34ac967f9cb01d7081aea83a2e",
    ".agents/skills/muguang-sound/assets/packaging/src/titles.jsx": "f3669e5c7f299745879cb095d09a84f45f47a471a4d9388f492abd8f68fd8294",
    ".agents/skills/muguang-sound/assets/packaging/src/utils.js": "9ff866e86c47f25e1c6389519753c4816758dfb90da9014a73fb374e29a779c3",
    ".agents/skills/muguang-sound/assets/packaging/v1.js": "5f3d82d04dbe8b332089a9cc1aa9712b5a7e5e2fa4ce7e0728ae9663639bce48",
    ".agents/skills/muguang-sound/assets/pyJianYingDraft-LICENSE.txt": "54faf58da8dcabb2937c1892ee17c5ca8633a8f33785cbf14fed884b6dd2cbac",
    ".agents/skills/muguang-sound/assets/screening.html": "09e5cde34a00acc5e556d6cf86d3774b0c0aa5379bc8ddf77bccc76a7061bfd4",
    ".agents/skills/muguang-sound/assets/sfx600.lock.json": "ef0c48ffd196338fb41e1dc86d3e419686c6221c0e9232d9722af3c7868aec17",
    ".agents/skills/muguang-sound/assets/sounds/index.json": "2087a009c3e8de7ff4dc0ad29e776fc1b6a71ea89c016efb95497387b729bff4",
    ".agents/skills/muguang-sound/assets/sounds/pro/CC0-1.0.txt": "7179683e8000e6bdc9bbc60d85edf0a4ac8e76f951857f54fcb775d5886f1309",
    ".agents/skills/muguang-sound/assets/sounds/pro/index.json": "a52a3467b592a05a546b55e4f50081f0919a4fab9551e0e67267252a01ce1c9f",
    ".agents/skills/muguang-sound/assets/sounds/来源与使用说明.txt": "f09250b95de13e71ca69432b095e9d49ab9eb1c6c732cd99367add8b13615780",
    ".agents/skills/muguang-sound/assets/studio/analyze.js": "964154563c6c968d2c1b50d545f6202230e04feb4c358087b3c06973823f72f4",
    ".agents/skills/muguang-sound/assets/studio/batch.js": "8b81202c27f13e43392184e85260c632fdc5092392319d10ff18cb2fee652ebe",
    ".agents/skills/muguang-sound/assets/studio/editor.js": "38b60db7a241f6eb1cc8404916310a343912ea58c17b5711488f5ad3a62c7f77",
    ".agents/skills/muguang-sound/assets/studio/export.js": "e00af2cbf716064b63e05b915df6e1d3e65866120f82882c4bcd52cb94bfc325",
    ".agents/skills/muguang-sound/assets/studio/film.js": "2cdb7ebc312573343ae7996917b6fc14e570f54709b9a78cd07f09e33d672328",
    ".agents/skills/muguang-sound/assets/studio/launch.js": "977dcbbc15e5eb2edd54185dd53dd20f66a673a0334ccabc0f38cb1bb59e74f8",
    ".agents/skills/muguang-sound/assets/studio/studio.html": "f24c2948d0b72bdeb3d66cd5fe0af6d851bd8a7a6ce92e246cb98d7449f01f26",
    ".agents/skills/muguang-sound/assets/welcome.html": "6643469a6f5b82fba5b6b4fa70ac248a94f70cab765f9a2bdffbcfe2c3faee98",
    ".agents/skills/muguang-sound/assets/来源.txt": "0144aa7da32c7488b042ea7f1012e90322df686dd6dc720ad17021b57476ccc0",
    ".agents/skills/muguang-sound/references/director.md": "0ffb41063d7d72e193fa3f6549f8bec6bdf3a8fbd1329d64fd859c5c72ad0ffd",
    ".agents/skills/muguang-sound/references/feedback.md": "5977a14e40afa1af5677fb790ff75af3869012301ddbd8d4518cdd297a910fce",
    ".agents/skills/muguang-sound/references/native-retime.md": "252df343bdbc9a21627cc88720c677a9763d2d0c66c4e4972c6016f0e867ecbe",
    ".agents/skills/muguang-sound/references/packaging.md": "3dddf447dbef682f6aa27861c6e5d50d166e285eb3e39c250e75040bf4163361",
    ".agents/skills/muguang-sound/references/production.md": "f6888c23d9da19ce640c4472c55fa45d4479b0d910f48ead3e6239aac01eaaf8",
    ".agents/skills/muguang-sound/references/revisions.md": "298f5d5d125c0b8dac4ca7d493e81e58b14c373dca509fe29a49a129a100802f",
    ".agents/skills/muguang-sound/references/studio6.md": "977c4efda622a35a7afd9d0a05f549684416b74215626cb46373f0c822f24313",
    ".agents/skills/muguang-sound/scripts/acceptance.py": "fdb27c28458685f733b25f274c70e7e8137516c8699a8c92fc59bab36ebc34da",
    ".agents/skills/muguang-sound/scripts/bank.py": "d893f20a77c9d9eff8086125f29ba4f1f4c52ad200024d98581530cca9b7795e",
    ".agents/skills/muguang-sound/scripts/bridge.py": "baba4eb7f6383ae5eeb1053a4ea29a75da3bc8ec65f0615213bad9b3dd07e3b0",
    ".agents/skills/muguang-sound/scripts/codex_studio.py": "62795431e04ac1e35fa8b82288b23d80042375a0c60a43aff1f5f83a25e42678",
    ".agents/skills/muguang-sound/scripts/connect.py": "a5a1299bacb2cc50f0c8d9fb5900a8916b3516911cb5235dd16fb9fc06758c54",
    ".agents/skills/muguang-sound/scripts/director.py": "9fbb0c1bfeea06312417f142c9d283bbd53e29c3673a5b4dc745e03283e8b929",
    ".agents/skills/muguang-sound/scripts/draft.py": "6fae7d694cfdcb30ee22618fe9be716dd2de013da858a8ba22fc410b175a2f7e",
    ".agents/skills/muguang-sound/scripts/feedback.py": "5089cef1b0954947f3fea3290c562a21cf259daa7b7b6659e79e565302396ef1",
    ".agents/skills/muguang-sound/scripts/jy_mcp.py": "a49f847c72278212ceaf58d0833141e0f598d46ff251840b23cfcea6846e3a2f",
    ".agents/skills/muguang-sound/scripts/monitor.py": "577f9e6ec420eab7b0d21e335817d0200c10632ae8aa2abe84a996886e58aafc",
    ".agents/skills/muguang-sound/scripts/motion.py": "5a32aca15b36ca9eb0c8f9a86134c896da5c38978b5d95eb34fbe572ef97392f",
    ".agents/skills/muguang-sound/scripts/muguang.py": "c31e7f14bd943f80c2b24f54e1391b61db3d40a96ec79c17f9bf6c90a70f0d48",
    ".agents/skills/muguang-sound/scripts/multi.py": "bcf85b238fa0805e244f0d68c8016b9cd8c28798520b8c476475d497cbc10bcb",
    ".agents/skills/muguang-sound/scripts/packdesk.py": "48a8d510834e156e672148c30a384d43f77386ae5b6a2ce3b2d89a29a55e05a8",
    ".agents/skills/muguang-sound/scripts/picture.py": "1f6bdf8707d4a6ca0f36300313056a825e46601648ca897bd396cf9404b97341",
    ".agents/skills/muguang-sound/scripts/produce.py": "c913bb2606ca918058969042d3af0b081e579d845385f50947039f238099883b",
    ".agents/skills/muguang-sound/scripts/render.py": "95fa8cdbbbfe344fb16f8ed865b0652bd134d44853bebede18e586e25a34bc2f",
    ".agents/skills/muguang-sound/scripts/review_fx.py": "618804601a67e84cd1e1a38ea908b5ab68b21b4a6772eb6d788d81b49f755455",
    ".agents/skills/muguang-sound/scripts/rhythmdesk.py": "2300728fa1b141649d75f1cc0f318d7af31883a64f5e6d98595cd03bdad40bb5",
    ".agents/skills/muguang-sound/scripts/screening.py": "2914fa495cf07cc924e0ef79f359ff7666207762e37cb09c8b5f80c9be767281",
    ".agents/skills/muguang-sound/scripts/soundlib.py": "b0d210f2c0f9140f2e05491a5dbd19dc0a86a6c6aa81d3c6fcc62c98de3f5525",
    ".agents/skills/muguang-sound/scripts/source_timeline.py": "83a73c4623d86ea1d5f63088613a9c3fe6b0c5880c6453fa5e1737c4886087ab",
    ".agents/skills/muguang-sound/scripts/studio.py": "91c63e0be961f5fba10d0e33402cf007815782f10a55df70d2ac8bdf9c572175",
    ".agents/skills/muguang-sound/scripts/visual.py": "80e4c7d4bd3c994be6bf68c1a1ecc2ec59b6e1a3033ca3f38181e61500825351",
    ".agents/skills/muguang-sound/scripts/voices.py": "db00edf0f3ef349e81c9c5b0bad8c970709e149f21ba9890db0a716f4baa521b",
    ".agents/skills/muguang-sound/scripts/welcome.py": "6fdf235810ffd8ffe505585aa56ebc4ce4cd49fc29c73c06587c61574ac38d4c",
    ".gitattributes": "e17549f7371a06c68218c3e39a5a326c587ae8ae7f205c5a8b12353a76a9f9c7",
    "README.md": "f52c94ba4af47537ac54e3a64d70f3e608d990c7a0fc5e882c69e01570491a1a",
    "branding/icon-180.png": "667a165341360b74ac2899ff92b1702274a26890f3a64f06a438d9542c4e8d91",
    "branding/icon-192.png": "72c89a6eeb419faba95f6234d6d0e3af158c5ee98ef2c73fbf38135de48e5293",
    "branding/icon-512.png": "a93b82a0d6c5b2a71930edc089a34786960dae310b321134c6cdf290e474815f",
    "favicon.ico": "439f653a9f5fde16a431a198d12f4b91962eab6f6950e5b88dd22e26a81cd118",
    "site.webmanifest": "3307a17213f57a83bc193a876c25d79c63f588ab4b6051b4c85ea7da3d012ab0",
    "studio.html": "c9f9146cab56da432264aaa3a72d41a1c613f64289df3df6295be53f7aef6fe5",
    "先读我.txt": "4dd169f0e143b8cc1668ada521052b9f5f7922e294721ab913fe41d8e55e6aae"
}


def read_checked(url, expected):
    with urlopen(url, timeout=20) as res:
        if res.status != 200 or urlsplit(res.url).scheme != "https":
            raise ValueError("invalid HTTPS response")
        data = res.read(20 * 1024 * 1024 + 1)
    if len(data) > 20 * 1024 * 1024 or hashlib.sha256(data).hexdigest() != expected:
        raise ValueError("SHA-256 mismatch")
    return data


def retrieve(root, name, digest, sources, stop):
    dest = root / name
    errors = []
    for base in sources:
        if stop.is_set():
            return
        url = base + quote(name.removeprefix(BANK) if base == SFX else name)
        try:
            data = read_checked(url, digest)
        except (OSError, HTTPException, ValueError) as exc:
            errors.append(f"{urlsplit(url).hostname}: {exc}")
            continue
        if not dest.parent.resolve(strict=True).is_relative_to(root):
            raise ValueError(f"unsafe directory for {name}")
        with dest.open("xb") as out:
            out.write(data)
        return base
    raise RuntimeError(f"{name}: " + " / ".join(errors))


def fetch_group(root, files, sources):
    # Resolve and create parents before any concurrent writers start.
    for name in files:
        if (not name or name.startswith("/") or "\\" in name or ":" in name
                or any(part in ("", ".", "..") for part in name.split("/"))):
            raise ValueError(f"unsafe filename: {name}")
        parent = root / Path(name).parent
        if not parent.resolve().is_relative_to(root):
            raise ValueError(f"unsafe directory for {name}")
        parent.mkdir(parents=True, exist_ok=True)
    stop = threading.Event()
    first = next(iter(files))
    preferred = retrieve(root, first, files[first], sources, stop)
    ordered = [preferred] + [base for base in sources if base != preferred]
    with ThreadPoolExecutor(max_workers=6) as pool:
        pending = [pool.submit(retrieve, root, name, sha, ordered, stop)
                   for name, sha in files.items() if name != first]
        try:
            for n, task in enumerate(as_completed(pending), 2):
                task.result()
                if n % 50 == 0 or n == len(files):
                    print(f"{n}/{len(files)} verified", flush=True)
        finally:
            stop.set()
            for task in pending:
                task.cancel()


def main():
    if sys.version_info < (3, 11):
        raise SystemExit("Python 3.11+ required")
    # Inherit workspace permissions. Windows temp directories can have a
    # private ACL that prevents the next (sandboxed) process from reading them.
    work = Path.cwd().resolve()
    stage = work / ("offline-600-" + uuid.uuid4().hex[:12])
    stage.mkdir()
    root = stage / "partial"
    final = stage / "package"
    try:
        root.mkdir()
        print("Checking the offline-600 files", flush=True)
        fetch_group(root, FILES, [CDN, RAW])
        rows = json.loads((root / INDEX).read_bytes())
        sounds = {BANK + item["file"]: item["sha256"] for item in rows}
        if len(rows) != 600 or len(sounds) != 600 or not all(p.endswith(".wav") for p in sounds):
            raise ValueError("invalid WAV manifest")
        print("Checking the 600 sound effects", flush=True)
        fetch_group(root, sounds, [SFX, CDN, RAW])
        root.rename(final)
    except BaseException:
        if stage.resolve().parent == work and not stage.is_symlink():
            shutil.rmtree(stage, ignore_errors=True)
        raise
    print("PACKAGE_DIR", final, flush=True)


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, RuntimeError, HTTPException) as exc:
        raise SystemExit(f"Download failed: {exc}")
