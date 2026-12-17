
import fs from 'node:fs';
import path from 'node:path';

fs.rmSync('www', { recursive: true, force: true });
fs.mkdirSync('www/src', { recursive: true });

fs.copyFileSync('index.html', 'www/index.html');
fs.copyFileSync('src/main.js', 'www/src/main.js');
fs.copyFileSync('src/style.css', 'www/src/style.css');

console.log('Journey By Sobi web build completed!');
