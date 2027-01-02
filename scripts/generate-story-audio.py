"""Generate neural PT-BR MP3 narrations for all pages in js/stories.js."""

import asyncio
import json
import os
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "audio" / "stories"
VOICE = "pt-BR-FranciscaNeural"
RATE = "-8%"


def load_story_pages():
    node_script = (
        "const fs = require('fs'); const vm = require('vm'); "
        "const ctx = { window: {} }; ctx.window = ctx; "
        "ctx.window.LauraData = { stripAccentKeepCedilla: (c) => c }; "
        "vm.createContext(ctx); "
        "vm.runInContext(fs.readFileSync('js/stories.js','utf8'), ctx); "
        "const items = []; "
        "for (const s of ctx.LauraStories.STORIES) { "
        "  for (const p of s.pages) { "
        "    items.push({ id: p.id, text: p.narration }); "
        "  } "
        "} "
        "console.log(JSON.stringify(items));"
    )
    proc = subprocess.run(
        ["node", "-e", node_script],
        cwd=str(ROOT),
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=True,
    )
    return json.loads(proc.stdout)


async def generate_all(pages):
    import edge_tts

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    sem = asyncio.Semaphore(4)

    async def gen_one(page):
        out_path = OUT_DIR / f"{page['id']}.mp3"
        async with sem:
            communicate = edge_tts.Communicate(page["text"], VOICE, rate=RATE)
            await communicate.save(str(out_path))
            size = out_path.stat().st_size
            print(f"OK {page['id']}.mp3 ({size} bytes)")
            return size

    sizes = await asyncio.gather(*(gen_one(p) for p in pages))
    total_kb = sum(sizes) / 1024
    print(f"Generated {len(sizes)} files, total {total_kb:.1f} KB")


def main():
    pages = load_story_pages()
    print(f"Found {len(pages)} story pages.")
    asyncio.run(generate_all(pages))


if __name__ == "__main__":
    main()
