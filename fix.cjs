const fs = require('fs');
let content = fs.readFileSync('src/data/products.ts', 'utf8');
content = content.replace(/\];\n\];/g, '];');
content = content.replace(/\];\];/g, '];');
content = content.replace(/\];\s*\];/g, '];');
fs.writeFileSync('src/data/products.ts', content, 'utf8');
