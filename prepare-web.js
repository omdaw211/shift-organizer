const fs = require('fs');
const path = require('path');
const dest = path.join(__dirname, '..', 'www', 'libs');
fs.mkdirSync(dest, { recursive: true });
const files = [
  ['pdfjs-dist/build/pdf.min.js', 'pdf.min.js'],
  ['pdfjs-dist/build/pdf.worker.min.js', 'pdf.worker.min.js'],
  ['xlsx/dist/xlsx.full.min.js', 'xlsx.full.min.js']
];
for (const [src, name] of files) {
  fs.copyFileSync(require.resolve(src), path.join(dest, name));
}
console.log('Offline PDF and Excel libraries copied.');
