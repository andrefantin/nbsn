#!/usr/bin/env python3
"""
Generate PNG assets for NBSN landing page
Creates favicon.png and social-card.png
"""

from PIL import Image, ImageDraw, ImageFont
import os

# Color palette
BG_COLOR = (10, 10, 15)  # #0a0a0f
GRADIENT_START = (255, 0, 110)  # #ff006e
GRADIENT_END = (0, 245, 255)  # #00f5ff
WHITE = (255, 255, 255)

def create_gradient(width, height, start_color, end_color, angle=135):
    """Create a gradient image"""
    img = Image.new('RGB', (width, height), BG_COLOR)
    draw = ImageDraw.Draw(img)

    # Create horizontal gradient first
    for i in range(width):
        r = int(start_color[0] + (end_color[0] - start_color[0]) * i / width)
        g = int(start_color[1] + (end_color[1] - start_color[1]) * i / width)
        b = int(start_color[2] + (end_color[2] - start_color[2]) * i / width)
        draw.line([(i, 0), (i, height)], fill=(r, g, b))

    return img

def create_favicon():
    """Create 512x512 favicon.png"""
    size = 512
    img = Image.new('RGBA', (size, size), (*BG_COLOR, 255))
    draw = ImageDraw.Draw(img)

    # Draw background circle
    circle_radius = 240
    center = size // 2
    draw.ellipse([center - circle_radius, center - circle_radius,
                  center + circle_radius, center + circle_radius],
                 fill=(*BG_COLOR, 255))

    # Draw stylized "N" with gradient colors
    # Left vertical bar
    draw.rectangle([160, 180, 200, 332], fill=GRADIENT_START)

    # Right vertical bar
    draw.rectangle([280, 180, 320, 332], fill=GRADIENT_END)

    # Diagonal connecting bar
    points = [(200, 240), (280, 332), (280, 272), (200, 180)]
    draw.polygon(points, fill=(127, 122, 182))

    # Accent dot
    draw.ellipse([368, 188, 392, 212], fill=GRADIENT_END)

    return img

def create_social_card():
    """Create 1200x630 social card PNG"""
    width, height = 1200, 630

    # Create base with gradient background
    img = Image.new('RGB', (width, height), BG_COLOR)
    draw = ImageDraw.Draw(img)

    # Add gradient overlay
    gradient = create_gradient(width, height, GRADIENT_START, GRADIENT_END)
    gradient = gradient.convert('RGBA')
    gradient.putalpha(50)  # Make it subtle
    img.paste(gradient, (0, 0), gradient)

    # Add radial gradient effects
    overlay = Image.new('RGBA', (width, height), (0, 0, 0, 0))
    draw_overlay = ImageDraw.Draw(overlay)

    # Left radial
    for i in range(80, 0, -1):
        opacity = int(30 * (i / 80))
        draw_overlay.ellipse([240 - i*5, 315 - i*5, 240 + i*5, 315 + i*5],
                            fill=(*GRADIENT_START, opacity))

    # Right radial
    for i in range(80, 0, -1):
        opacity = int(30 * (i / 80))
        draw_overlay.ellipse([960 - i*5, 315 - i*5, 960 + i*5, 315 + i*5],
                            fill=(*GRADIENT_END, opacity))

    img = Image.alpha_composite(img.convert('RGBA'), overlay)
    img = img.convert('RGB')
    draw = ImageDraw.Draw(img)

    # Draw "NBSN" text (large)
    try:
        # Try to use a bold font
        font_large = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 180)
        font_small = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 48)
    except:
        # Fallback to default
        font_large = ImageFont.load_default()
        font_small = ImageFont.load_default()

    # Draw main text "NBSN"
    text_main = "NBSN"
    bbox = draw.textbbox((0, 0), text_main, font=font_large)
    text_width = bbox[2] - bbox[0]
    text_height = bbox[3] - bbox[1]
    text_x = (width - text_width) // 2
    text_y = (height - text_height) // 2 - 60

    # Draw text with gradient effect (simulate by drawing multiple colors)
    for i, char in enumerate(text_main):
        char_bbox = draw.textbbox((0, 0), char, font=font_large)
        char_width = char_bbox[2] - char_bbox[0]

        # Calculate gradient color for this character
        progress = i / (len(text_main) - 1) if len(text_main) > 1 else 0
        r = int(GRADIENT_START[0] + (GRADIENT_END[0] - GRADIENT_START[0]) * progress)
        g = int(GRADIENT_START[1] + (GRADIENT_END[1] - GRADIENT_START[1]) * progress)
        b = int(GRADIENT_START[2] + (GRADIENT_END[2] - GRADIENT_START[2]) * progress)

        char_x = text_x + sum([draw.textbbox((0, 0), c, font=font_large)[2] -
                              draw.textbbox((0, 0), c, font=font_large)[0] for c in text_main[:i]])
        draw.text((char_x, text_y), char, fill=(r, g, b), font=font_large)

    # Draw tagline
    tagline = "New Beat, Same Night"
    bbox_tagline = draw.textbbox((0, 0), tagline, font=font_small)
    tagline_width = bbox_tagline[2] - bbox_tagline[0]
    tagline_x = (width - tagline_width) // 2
    tagline_y = text_y + text_height + 40

    draw.text((tagline_x, tagline_y), tagline, fill=(255, 255, 255, 200), font=font_small)

    # Draw accent line
    line_y = tagline_y + 80
    draw.line([(width//2 - 200, line_y), (width//2 + 200, line_y)],
             fill=GRADIENT_END, width=4)

    return img

def main():
    """Generate all assets"""
    assets_dir = '/home/user/nbsn/assets'

    print("🎨 Generating NBSN assets...")

    # Create favicon.png
    print("  → Creating favicon.png (512×512)...")
    favicon = create_favicon()
    favicon.save(os.path.join(assets_dir, 'favicon.png'), 'PNG')
    print("  ✓ favicon.png created")

    # Create social-card.png
    print("  → Creating social-card.png (1200×630)...")
    social_card = create_social_card()
    social_card.save(os.path.join(assets_dir, 'social-card.png'), 'PNG')
    print("  ✓ social-card.png created")

    print("✅ All assets generated successfully!")

if __name__ == '__main__':
    main()
