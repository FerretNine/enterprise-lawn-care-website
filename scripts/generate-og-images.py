#!/usr/bin/env python3
"""Generate 1200×630 Open Graph JPEG cards for Enterprise Lawn Care.

Outputs (committed):
  public/og-image.jpg
  public/og-holiday.jpg

Run from repo root:
  python3 scripts/generate-og-images.py
"""

from __future__ import annotations

import io
import math
import urllib.request
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
FONTS_DIR = ROOT / "scripts" / "og-fonts"

WIDTH, HEIGHT = 1200, 630
SAFE = 60
LIME = (0x79, 0xD0, 0x21)
CHARCOAL = (0x1C, 0x1E, 0x1F)
MID_GREY = (0x58, 0x59, 0x5B)

FONT_URLS = {
    "BarlowCondensed-Black.ttf": "https://github.com/googlefonts/barlow/raw/main/fonts/ttf/BarlowCondensed-Black.ttf",
    "BarlowCondensed-ExtraBold.ttf": "https://github.com/googlefonts/barlow/raw/main/fonts/ttf/BarlowCondensed-ExtraBold.ttf",
    "DMSans-Medium.ttf": "https://github.com/googlefonts/dm-fonts/raw/main/Sans/fonts/ttf/DMSans-Medium.ttf",
    "DMSans-SemiBold.ttf": "https://github.com/googlefonts/dm-fonts/raw/main/Sans/fonts/ttf/DMSans-SemiBold.ttf",
}


def ensure_fonts() -> None:
    FONTS_DIR.mkdir(parents=True, exist_ok=True)
    for name, url in FONT_URLS.items():
        path = FONTS_DIR / name
        if path.exists() and path.stat().st_size > 10_000:
            continue
        print(f"Downloading {name}…")
        with urllib.request.urlopen(url) as resp:
            path.write_bytes(resp.read())


def load_font(name: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(str(FONTS_DIR / name), size=size)


def cover_crop(src: Image.Image, size: tuple[int, int], focus: tuple[float, float] = (0.62, 0.45)) -> Image.Image:
    """Scale-to-cover then crop with a focus point (0–1)."""
    tw, th = size
    sw, sh = src.size
    scale = max(tw / sw, th / sh)
    nw, nh = math.ceil(sw * scale), math.ceil(sh * scale)
    resized = src.resize((nw, nh), Image.Resampling.LANCZOS)
    cx, cy = focus[0] * nw, focus[1] * nh
    left = int(max(0, min(cx - tw / 2, nw - tw)))
    top = int(max(0, min(cy - th / 2, nh - th)))
    return resized.crop((left, top, left + tw, top + th))


def left_gradient_overlay(size: tuple[int, int]) -> Image.Image:
    """Dark charcoal → mid grey → transparent, left → right."""
    w, h = size
    overlay = Image.new("RGBA", size, (0, 0, 0, 0))
    px = overlay.load()
    assert px is not None
    for x in range(w):
        t = x / (w - 1)
        if t < 0.38:
            alpha = 238
            mix = t / 0.38
            r = int(CHARCOAL[0] * (1 - mix) + MID_GREY[0] * mix)
            g = int(CHARCOAL[1] * (1 - mix) + MID_GREY[1] * mix)
            b = int(CHARCOAL[2] * (1 - mix) + MID_GREY[2] * mix)
        elif t < 0.72:
            u = (t - 0.38) / 0.34
            alpha = int(238 * (1 - u * 0.92))
            r, g, b = MID_GREY
        else:
            u = (t - 0.72) / 0.28
            alpha = int(20 * (1 - u))
            r, g, b = MID_GREY
        for y in range(h):
            px[x, y] = (r, g, b, max(0, min(255, alpha)))
    return overlay


def rounded_rect_mask(size: tuple[int, int], radius: int) -> Image.Image:
    mask = Image.new("L", size, 0)
    draw = ImageDraw.Draw(mask)
    draw.rounded_rectangle((0, 0, size[0] - 1, size[1] - 1), radius=radius, fill=255)
    return mask


def logo_badge(logo_path: Path, max_width: int = 360) -> Image.Image:
    logo = Image.open(logo_path).convert("RGBA")
    scale = max_width / logo.width
    logo = logo.resize((int(logo.width * scale), int(logo.height * scale)), Image.Resampling.LANCZOS)

    pad_x, pad_y = 26, 20
    badge_w = logo.width + pad_x * 2
    badge_h = logo.height + pad_y * 2
    mask = rounded_rect_mask((badge_w, badge_h), radius=20)

    shadow = Image.new("RGBA", (badge_w + 24, badge_h + 24), (0, 0, 0, 0))
    shadow_plate = Image.new("RGBA", (badge_w, badge_h), (0, 0, 0, 90))
    shadow_plate.putalpha(mask.point(lambda a: int(a * 0.55)))
    shadow.paste(shadow_plate, (10, 12), shadow_plate)
    shadow = shadow.filter(ImageFilter.GaussianBlur(10))

    plate = Image.new("RGBA", (badge_w, badge_h), (0, 0, 0, 0))
    white = Image.new("RGBA", (badge_w, badge_h), (255, 255, 255, 255))
    plate.paste(white, (0, 0), mask)
    plate.paste(logo, (pad_x, pad_y), logo)

    out = Image.new("RGBA", shadow.size, (0, 0, 0, 0))
    out.alpha_composite(shadow, (0, 0))
    out.alpha_composite(plate, (6, 4))
    return out


def wrap_text(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.FreeTypeFont, max_width: int) -> list[str]:
    words = text.split()
    lines: list[str] = []
    current = ""
    for word in words:
        trial = word if not current else f"{current} {word}"
        if draw.textlength(trial, font=font) <= max_width:
            current = trial
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def fit_headline(
    draw: ImageDraw.ImageDraw,
    text: str,
    max_width: int,
    max_lines: int,
    start_size: int,
    min_size: int,
) -> tuple[ImageFont.FreeTypeFont, list[str], int]:
    for size in range(start_size, min_size - 1, -2):
        font = load_font("BarlowCondensed-Black.ttf", size)
        lines = wrap_text(draw, text, font, max_width)
        if len(lines) <= max_lines:
            leading = int(size * 0.98)
            return font, lines, leading
    font = load_font("BarlowCondensed-Black.ttf", min_size)
    lines = wrap_text(draw, text, font, max_width)
    return font, lines, int(min_size * 0.98)


def draw_card(
    *,
    background_path: Path,
    logo_path: Path,
    headline: str,
    subline: str,
    footer: str,
    out_path: Path,
    focus: tuple[float, float],
    headline_start: int = 70,
    headline_max_lines: int = 2,
    jpeg_quality: int = 90,
) -> None:
    bg = cover_crop(Image.open(background_path).convert("RGB"), (WIDTH, HEIGHT), focus=focus).convert("RGBA")
    card = Image.alpha_composite(bg, left_gradient_overlay((WIDTH, HEIGHT)))

    # Soft bottom vignette so footer stays readable over turf/lights.
    vignette = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
    vpx = vignette.load()
    assert vpx is not None
    band = 130
    for y in range(HEIGHT - band, HEIGHT):
        a = int(150 * ((y - (HEIGHT - band)) / band) ** 1.35)
        for x in range(WIDTH):
            vpx[x, y] = (12, 14, 15, a)
    card = Image.alpha_composite(card, vignette)

    draw = ImageDraw.Draw(card)
    badge = logo_badge(logo_path, max_width=350)
    badge_x, badge_y = SAFE, SAFE
    card.alpha_composite(badge, (badge_x, badge_y))

    text_left = SAFE
    text_max = 700
    sub_font = load_font("DMSans-Medium.ttf", 23)
    footer_font = load_font("DMSans-SemiBold.ttf", 21)

    # Reserve footer band inside the safe margin (lime bar + contact line).
    footer_text_h = 26
    lime_bar_h = 8
    footer_gap = 12
    footer_band = lime_bar_h + footer_gap + footer_text_h
    content_bottom = HEIGHT - SAFE - footer_band - 14
    sub_leading = 30
    # Keep room for a 2-line subline + short accent under the headline.
    reserved_below_headline = 14 + 6 + 16 + sub_leading * 2

    headline_font, lines, leading = fit_headline(
        draw,
        headline,
        text_max,
        max_lines=headline_max_lines,
        start_size=headline_start,
        min_size=48,
    )

    headline_y = badge_y + badge.height + 8
    while (
        headline_y + len(lines) * leading > content_bottom - reserved_below_headline
        and headline_font.size > 42
    ):
        headline_font, lines, leading = fit_headline(
            draw,
            headline,
            text_max,
            max_lines=max(headline_max_lines, 2),
            start_size=headline_font.size - 4,
            min_size=42,
        )

    for i, line in enumerate(lines):
        y = headline_y + i * leading
        draw.text((text_left + 2, y + 2), line, font=headline_font, fill=(0, 0, 0, 120))
        draw.text((text_left, y), line, font=headline_font, fill=(255, 255, 255, 255))

    accent_y = headline_y + len(lines) * leading + 8
    draw.rounded_rectangle(
        (text_left, accent_y, text_left + 78, accent_y + 6),
        radius=3,
        fill=LIME + (255,),
    )

    sub_y = accent_y + 16
    for i, line in enumerate(wrap_text(draw, subline, sub_font, text_max)):
        y = sub_y + i * sub_leading
        draw.text((text_left + 1, y + 1), line, font=sub_font, fill=(0, 0, 0, 100))
        draw.text((text_left, y), line, font=sub_font, fill=(232, 234, 235, 255))

    bar_y = HEIGHT - SAFE - footer_band
    draw.rounded_rectangle(
        (SAFE, bar_y, WIDTH - SAFE, bar_y + lime_bar_h),
        radius=4,
        fill=LIME + (255,),
    )
    footer_y = bar_y + lime_bar_h + footer_gap
    draw.text((SAFE + 1, footer_y + 1), footer, font=footer_font, fill=(0, 0, 0, 110))
    draw.text((SAFE, footer_y), footer, font=footer_font, fill=(255, 255, 255, 255))

    rgb = card.convert("RGB")
    buf = io.BytesIO()
    rgb.save(buf, format="JPEG", quality=jpeg_quality, optimize=True, progressive=True, subsampling=1)
    out_path.write_bytes(buf.getvalue())
    size_kb = out_path.stat().st_size / 1024
    print(f"Wrote {out_path.relative_to(ROOT)} ({size_kb:.0f} KB)")


def main() -> None:
    ensure_fonts()
    logo = PUBLIC / "assets" / "logo.png"
    lawn = PUBLIC / "assets" / "gallery" / "lawns" / "lawn-blue-sky-front.jpg"
    holiday = PUBLIC / "assets" / "gallery" / "holiday" / "holiday-warm-orange-roofline-dusk.jpg"

    footer = "Grain Valley · Odessa · Oak Grove · Blue Springs · Lee’s Summit, MO  |  816-263-7965"

    draw_card(
        background_path=lawn,
        logo_path=logo,
        headline="LAWN CARE & LANDSCAPING",
        subline="Mowing · Fertilization · Landscaping · Leaf Cleanup · Holiday Lighting",
        footer=footer,
        out_path=PUBLIC / "og-image.jpg",
        focus=(0.58, 0.55),
        headline_start=72,
        headline_max_lines=2,
    )

    draw_card(
        background_path=holiday,
        logo_path=logo,
        headline="PROFESSIONAL LAWN CARE & HOLIDAY LIGHTING",
        subline="Mowing · Fertilization · Landscaping · Leaf Cleanup · Holiday Lighting",
        footer=footer,
        out_path=PUBLIC / "og-holiday.jpg",
        focus=(0.55, 0.42),
        headline_start=62,
        headline_max_lines=2,
    )


if __name__ == "__main__":
    main()
