# NBSN Assets

This directory contains all visual assets for the NBSN landing page.

## Files

### SVG Assets (Production-ready)
- **nbsn-logo.svg** - Main brand wordmark logo (400×120)
- **favicon.svg** - Scalable favicon with "N" monogram (512×512)
- **social-card.svg** - Open Graph/Twitter Card image (1200×630)

### PNG Assets (Optional - for broader compatibility)
- **favicon.png** - Raster favicon (512×512)
- **social-card.png** - Raster social card (1200×630)

## Using SVG vs PNG

**Modern browsers fully support SVG** for all these use cases:
- ✅ Favicons (Chrome 80+, Firefox 41+, Safari 9+, Edge 79+)
- ✅ Open Graph images (Facebook, LinkedIn, Discord)
- ⚠️ Twitter Cards (PNG recommended for optimal compatibility)

**The site works perfectly with just SVG files.** PNG conversion is optional.

## Converting SVG to PNG

### Option 1: Online Converters (Easiest)
1. Go to [CloudConvert](https://cloudconvert.com/svg-to-png)
2. Upload the SVG file
3. Set dimensions:
   - `favicon.svg` → 512×512 PNG
   - `social-card.svg` → 1200×630 PNG
4. Download and save to this directory

### Option 2: Command Line Tools

#### Using Inkscape
```bash
# Install
sudo apt-get install inkscape  # Ubuntu/Debian
brew install inkscape          # macOS

# Convert
inkscape favicon.svg --export-type=png --export-filename=favicon.png --export-width=512
inkscape social-card.svg --export-type=png --export-filename=social-card.png --export-width=1200
```

#### Using rsvg-convert
```bash
# Install
sudo apt-get install librsvg2-bin  # Ubuntu/Debian
brew install librsvg               # macOS

# Convert
rsvg-convert -w 512 -h 512 favicon.svg -o favicon.png
rsvg-convert -w 1200 -h 630 social-card.svg -o social-card.png
```

#### Using ImageMagick
```bash
# Install
sudo apt-get install imagemagick  # Ubuntu/Debian
brew install imagemagick          # macOS

# Convert
convert -background none -resize 512x512 favicon.svg favicon.png
convert -background "#0a0a0f" -resize 1200x630 social-card.svg social-card.png
```

### Option 3: Automated Script
We've included a conversion script:
```bash
./convert-assets.sh
```

### Option 4: Browser Screenshot
1. Open `assets-preview.html` in your browser
2. Right-click on any asset
3. Save Image As → PNG
4. Rename to correct filename

## Asset Specifications

### Logo (nbsn-logo.svg)
- **Size:** 400×120 viewBox
- **Format:** SVG (vector)
- **Colors:** Gradient from #ff006e → #00f5ff
- **Usage:** Header, branding
- **Keep as:** SVG (scalable, small file size)

### Favicon
- **SVG:** 512×512 viewBox, transparent background
- **PNG:** 512×512, transparent background
- **Fallback sizes:** Browsers will scale automatically
- **Modern support:** SVG works in all modern browsers

### Social Card
- **SVG:** 1200×630 viewBox
- **PNG:** 1200×630, for social media
- **Background:** Dark (#0a0a0f) with gradient overlays
- **Text:** "NBSN" + "New Beat, Same Night" tagline
- **Platform compatibility:**
  - Facebook: ✅ SVG or PNG
  - Twitter: PNG recommended
  - LinkedIn: ✅ SVG or PNG
  - Discord: ✅ SVG or PNG

## Color Palette

```css
--bg-base: #0a0a0f           /* Deep dark blue-black */
--gradient-start: #ff006e    /* Electric magenta */
--gradient-end: #00f5ff      /* Bright cyan */
--white: #ffffff             /* Pure white */
```

## File Size Reference

| File | Format | Size (approx) |
|------|--------|---------------|
| nbsn-logo.svg | SVG | ~2 KB |
| favicon.svg | SVG | ~1 KB |
| social-card.svg | SVG | ~2 KB |
| favicon.png | PNG | ~15-30 KB |
| social-card.png | PNG | ~100-200 KB |

**Total size (SVG only): ~5 KB**
**Total size (with PNG): ~120-235 KB**

## Optimization Tips

### SVG Optimization
SVGs are already optimized, but you can further compress with:
```bash
npm install -g svgo
svgo nbsn-logo.svg
```

### PNG Optimization
```bash
# Install
npm install -g pngquant optipng

# Optimize
pngquant favicon.png --output favicon.png --force
optipng -o7 social-card.png
```

## Browser Compatibility

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| SVG Favicon | 80+ | 41+ | 9+ | 79+ |
| PNG Favicon | All | All | All | All |
| SVG in OG | ✅ | ✅ | ✅ | ✅ |

## Troubleshooting

**Favicon not showing?**
- Clear browser cache (Ctrl+Shift+R / Cmd+Shift+R)
- Check that paths in index.html are correct
- Try both SVG and PNG versions

**Social card not showing in previews?**
- Some platforms cache aggressively
- Use Facebook's [Sharing Debugger](https://developers.facebook.com/tools/debug/)
- Use Twitter's [Card Validator](https://cards-dev.twitter.com/validator)
- PNG format is more reliable for Twitter

**Images look blurry?**
- SVG should never be blurry (vector format)
- For PNG, ensure you're using the correct dimensions
- For Retina displays, 2× dimensions may be needed

## Design Credits

All assets designed for NBSN with a modern pop aesthetic:
- Geometric sans-serif typography
- Neon gradient (magenta-cyan) color scheme
- Dark mode first approach
- Glassmorphism visual style
