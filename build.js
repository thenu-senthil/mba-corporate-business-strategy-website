const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Create dist directory
const distDir = path.join(__dirname, 'dist');
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

// Copy HTML files
const htmlFiles = [
  'index.html',
  'corporate-strategy.html',
  'business-unit-strategy.html',
  'growth-and-retrenchment.html',
  'about.html'
];

htmlFiles.forEach(file => {
  const src = path.join(__dirname, file);
  const dest = path.join(distDir, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    console.log(`✓ Copied ${file}`);
  }
});

// Minify CSS
try {
  execSync('cleancss -o dist/styles.css styles.css', { stdio: 'inherit' });
  console.log('✓ Minified styles.css');
} catch (error) {
  console.error('Error minifying CSS:', error.message);
  // Fallback: copy CSS without minification
  fs.copyFileSync('styles.css', path.join(distDir, 'styles.css'));
  console.log('✓ Copied styles.css (minification skipped)');
}

console.log('\n✓ Build complete! Files are in the dist/ directory.');
