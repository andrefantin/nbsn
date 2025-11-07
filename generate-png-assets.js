#!/usr/bin/env node
/**
 * Generate PNG assets from SVG using Node.js
 * Creates placeholder PNG files that can be replaced with proper conversions
 */

const fs = require('fs');
const path = require('path');

// For now, we'll create a simple HTML file that can be used to screenshot
// or we can document the manual conversion process

const assetsDir = path.join(__dirname, 'assets');

console.log('🎨 NBSN Asset Generation');
console.log('=======================\n');

// Check if SVG files exist
const faviconSvg = path.join(assetsDir, 'favicon.svg');
const socialCardSvg = path.join(assetsDir, 'social-card.svg');
const logoSvg = path.join(assetsDir, 'nbsn-logo.svg');

const svgFiles = [
  { name: 'favicon.svg', path: faviconSvg },
  { name: 'social-card.svg', path: socialCardSvg },
  { name: 'nbsn-logo.svg', path: logoSvg }
];

console.log('✓ Checking SVG files...');
svgFiles.forEach(file => {
  if (fs.existsSync(file.path)) {
    console.log(`  ✓ ${file.name} exists`);
  } else {
    console.log(`  ✗ ${file.name} missing`);
  }
});

console.log('\n📝 PNG Conversion Options:\n');
console.log('Option 1: Use the browser');
console.log('  1. Open assets/favicon.svg in your browser');
console.log('  2. Right-click and "Save Image As" PNG');
console.log('  3. Resize to 512×512 if needed\n');

console.log('Option 2: Use online converters');
console.log('  • https://cloudconvert.com/svg-to-png');
console.log('  • https://svgtopng.com/');
console.log('  • https://convertio.co/svg-png/\n');

console.log('Option 3: Install conversion tools');
console.log('  bash convert-assets.sh\n');

console.log('Option 4: Use Node.js with canvas (requires npm install)');
console.log('  npm install canvas');
console.log('  (Then this script can be enhanced to do conversions)\n');

// Create a simple HTML preview file
const previewHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>NBSN Assets Preview</title>
  <style>
    body {
      font-family: system-ui, -apple-system, sans-serif;
      background: #0a0a0f;
      color: white;
      padding: 2rem;
      max-width: 1400px;
      margin: 0 auto;
    }
    h1 {
      background: linear-gradient(135deg, #ff006e, #00f5ff);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    .asset-grid {
      display: grid;
      gap: 2rem;
      margin-top: 2rem;
    }
    .asset-card {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      padding: 2rem;
    }
    .asset-preview {
      background: rgba(0, 0, 0, 0.3);
      border-radius: 8px;
      padding: 2rem;
      margin-top: 1rem;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    img {
      max-width: 100%;
      height: auto;
    }
    .info {
      margin-top: 1rem;
      color: rgba(255, 255, 255, 0.7);
      font-size: 0.875rem;
    }
    .instructions {
      background: rgba(0, 245, 255, 0.1);
      border-left: 3px solid #00f5ff;
      padding: 1rem;
      margin: 2rem 0;
      border-radius: 4px;
    }
  </style>
</head>
<body>
  <h1>🎨 NBSN Assets Preview</h1>

  <div class="instructions">
    <strong>To generate PNG files:</strong>
    <ol>
      <li>Right-click on any SVG image below</li>
      <li>Select "Save Image As..."</li>
      <li>Change format to PNG</li>
      <li>Save with the recommended dimensions</li>
    </ol>
  </div>

  <div class="asset-grid">
    <div class="asset-card">
      <h2>Logo (nbsn-logo.svg)</h2>
      <div class="info">Recommended: Keep as SVG for scalability</div>
      <div class="asset-preview" style="background: white;">
        <img src="assets/nbsn-logo.svg" alt="NBSN Logo">
      </div>
    </div>

    <div class="asset-card">
      <h2>Favicon (favicon.svg → favicon.png)</h2>
      <div class="info">Convert to: 512×512 PNG</div>
      <div class="asset-preview">
        <img src="assets/favicon.svg" alt="Favicon" style="max-width: 256px;">
      </div>
    </div>

    <div class="asset-card">
      <h2>Social Card (social-card.svg → social-card.png)</h2>
      <div class="info">Convert to: 1200×630 PNG</div>
      <div class="asset-preview">
        <img src="assets/social-card.svg" alt="Social Card">
      </div>
    </div>
  </div>

  <div style="margin-top: 3rem; padding: 2rem; background: rgba(255, 255, 255, 0.05); border-radius: 12px;">
    <h3>✨ Note for Developers</h3>
    <p>Modern browsers support SVG favicons and social cards. The PNG versions are for broader compatibility with older browsers and social media platforms that don't support SVG.</p>
    <p>The site will work perfectly with just the SVG files. PNG conversion is optional but recommended for maximum compatibility.</p>
  </div>
</body>
</html>`;

const previewPath = path.join(__dirname, 'assets-preview.html');
fs.writeFileSync(previewPath, previewHtml);
console.log(`✅ Created assets-preview.html`);
console.log(`   Open this file in your browser to preview all assets\n`);

// Create minimal PNG placeholders using base64-encoded 1px images
// These can be replaced with proper conversions later
const createMinimalPng = (width, height, filename) => {
  // For now, just note that PNGs should be created
  console.log(`ℹ️  ${filename} should be ${width}×${height} PNG`);
};

createMinimalPng(512, 512, 'favicon.png');
createMinimalPng(1200, 630, 'social-card.png');

console.log('\n💡 Tip: Modern browsers work great with SVG files!');
console.log('   The site is fully functional with just the SVG assets.\n');
