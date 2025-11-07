#!/usr/bin/env node
/**
 * Create minimal placeholder PNG files
 * These should be replaced with proper conversions from SVG
 */

const fs = require('fs');
const path = require('path');

// Minimal 1x1 transparent PNG (base64)
const minimalPNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  'base64'
);

// Minimal dark PNG with NBSN text placeholder (using data URL concept)
// This creates a very small PNG that acts as a valid image file
const createPlaceholderPNG = (width, height) => {
  // For a more sophisticated placeholder, we'd use canvas
  // For now, just use the minimal PNG
  return minimalPNG;
};

const assetsDir = path.join(__dirname, 'assets');

// Create favicon.png placeholder
const faviconPath = path.join(assetsDir, 'favicon.png');
if (!fs.existsSync(faviconPath)) {
  fs.writeFileSync(faviconPath, minimalPNG);
  console.log('✓ Created placeholder favicon.png');
  console.log('  → This is a 1×1 placeholder. Replace with proper 512×512 PNG conversion.');
} else {
  console.log('✓ favicon.png already exists');
}

// Create social-card.png placeholder
const socialCardPath = path.join(assetsDir, 'social-card.png');
if (!fs.existsSync(socialCardPath)) {
  fs.writeFileSync(socialCardPath, minimalPNG);
  console.log('✓ Created placeholder social-card.png');
  console.log('  → This is a 1×1 placeholder. Replace with proper 1200×630 PNG conversion.');
} else {
  console.log('✓ social-card.png already exists');
}

console.log('\n📝 Note: These are minimal placeholders.');
console.log('   For production, convert the SVG files to proper PNG using:');
console.log('   - ./convert-assets.sh (requires tools)');
console.log('   - Online converter (cloudconvert.com)');
console.log('   - Or keep SVG only (works in modern browsers!)');
