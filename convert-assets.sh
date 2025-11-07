#!/bin/bash
# Asset conversion script for NBSN landing page
# Converts SVG assets to PNG format for broader compatibility

echo "🎨 Converting NBSN assets to PNG..."

# Check for required tools
if ! command -v inkscape &> /dev/null && ! command -v rsvg-convert &> /dev/null && ! command -v convert &> /dev/null; then
    echo "⚠️  No SVG conversion tool found!"
    echo ""
    echo "Please install one of the following:"
    echo "  • Inkscape: sudo apt-get install inkscape"
    echo "  • rsvg-convert: sudo apt-get install librsvg2-bin"
    echo "  • ImageMagick: sudo apt-get install imagemagick"
    echo ""
    echo "Alternatively, use an online converter:"
    echo "  • https://cloudconvert.com/svg-to-png"
    echo "  • https://svgtopng.com/"
    exit 1
fi

cd assets

# Convert favicon.svg to favicon.png (512×512)
if command -v inkscape &> /dev/null; then
    echo "  → Converting favicon.svg with Inkscape..."
    inkscape favicon.svg --export-type=png --export-filename=favicon.png --export-width=512 --export-height=512
elif command -v rsvg-convert &> /dev/null; then
    echo "  → Converting favicon.svg with rsvg-convert..."
    rsvg-convert -w 512 -h 512 favicon.svg -o favicon.png
elif command -v convert &> /dev/null; then
    echo "  → Converting favicon.svg with ImageMagick..."
    convert -background none -resize 512x512 favicon.svg favicon.png
fi

# Convert social-card.svg to social-card.png (1200×630)
if command -v inkscape &> /dev/null; then
    echo "  → Converting social-card.svg with Inkscape..."
    inkscape social-card.svg --export-type=png --export-filename=social-card.png --export-width=1200 --export-height=630
elif command -v rsvg-convert &> /dev/null; then
    echo "  → Converting social-card.svg with rsvg-convert..."
    rsvg-convert -w 1200 -h 630 social-card.svg -o social-card.png
elif command -v convert &> /dev/null; then
    echo "  → Converting social-card.svg with ImageMagick..."
    convert -background "#0a0a0f" -resize 1200x630 social-card.svg social-card.png
fi

echo "✅ Conversion complete!"
echo ""
echo "Generated files:"
ls -lh *.png 2>/dev/null || echo "  (No PNG files created - conversion may have failed)"
