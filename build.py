#!/usr/bin/env python3
"""
Tiểu Bao Studio · Zero-dependency single-file offline bundler.
Packages index.html + CSS + JS + embedded font + transparent WebP artworks
into dist/Hanzi-ban-be.html so learners can open it directly in any browser.
"""
import base64
import re
from pathlib import Path

root = Path(__file__).resolve().parent


def read_text(rel: str) -> str:
    return (root / rel).read_text(encoding="utf-8")


def b64_uri(rel: str, mime: str) -> str:
    raw = (root / rel).read_bytes()
    return f"data:{mime};base64,{base64.b64encode(raw).decode('ascii')}"


def inline_assets_in_text(text: str) -> str:
    art_dir = root / "assets" / "art"
    if art_dir.exists():
        for img in art_dir.glob("*.webp"):
            rel = f"assets/art/{img.name}"
            if rel in text:
                text = text.replace(rel, b64_uri(rel, "image/webp"))
    return text


def replace_css(match: re.Match) -> str:
    href = match.group(1)
    if href.startswith("http"):
        return match.group(0)
    css = read_text(href)
    font_path = root / "assets" / "fonts" / "nunito.ttf"
    if font_path.exists():
        css = css.replace("../assets/fonts/nunito.ttf", b64_uri("assets/fonts/nunito.ttf", "font/ttf"))
    return f"<style>\n{css}\n</style>"


def replace_js(match: re.Match) -> str:
    src = match.group(1)
    if src.startswith("http"):
        return match.group(0)
    js = inline_assets_in_text(read_text(src))
    return f"<script>\n{js}\n</script>"


def main() -> None:
    html = read_text("index.html")
    html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', replace_css, html)
    html = re.sub(r'<script src="([^"]+)"></script>', replace_js, html)
    html = inline_assets_in_text(html)

    dist_dir = root / "dist"
    dist_dir.mkdir(exist_ok=True)
    out_file = dist_dir / "Hanzi-ban-be.html"
    out_file.write_text(html, encoding="utf-8")
    size_mb = out_file.stat().st_size / (1024 * 1024)
    print(f"Built {out_file} ({size_mb:.2f} MB)")


if __name__ == "__main__":
    main()
