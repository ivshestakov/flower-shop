#!/usr/bin/env node

/**
 * Generate placeholder PNG icons for PWA
 * For actual PNG generation, use online tools or ImageMagick
 */

const fs = require('fs');
const path = require('path');

const iconsDir = path.join(__dirname, '../public/icons');

if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
}

// SVG template
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#FF7A2E;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#FFA05C;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="512" height="512" fill="url(#grad)"/>
  <circle cx="256" cy="256" r="200" fill="white" opacity="0.1"/>
  <text x="256" y="300" font-size="200" text-anchor="middle" fill="white" font-family="Arial">✿</text>
</svg>`;

fs.writeFileSync(path.join(iconsDir, 'template.svg'), svg);
console.log('✓ SVG template created at public/icons/template.svg');
console.log('');
console.log('To generate PNG icons:');
console.log('  1. Use https://convertio.co/svg-png/');
console.log('  2. Or use ImageMagick: convert template.svg -resize 192x192 icon-192x192.png');
