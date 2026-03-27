const fs = require('fs');
const path = require('path');

const dirsToScan = [
    path.join(__dirname, 'frontend', 'src'),
];

function replaceInFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    const originalContent = content;

    // Remove text-primary and swap it with text-gray-200
    content = content.replace(/text-primary/g, 'text-gray-200');
    content = content.replace(/text-secondary/g, 'text-gray-400');
    content = content.replace(/bg-primary/g, 'bg-gray-300');
    content = content.replace(/bg-secondary/g, 'bg-gray-500');

    // Make sure we missed no other dark classes that are preventing texts from being readable
    content = content.replace(/text-gray-[567]00/g, 'text-gray-300');
    content = content.replace(/text-gray-800/g, 'text-gray-400');
    content = content.replace(/text-black/g, 'text-gray-200');
    content = content.replace(/bg-[#414141]/g, 'bg-gray-800');
    content = content.replace(/text-[#414141]/g, 'text-gray-200');

    if (content !== originalContent) {
        fs.writeFileSync(filePath, content);
        console.log(`Updated advanced contrast in: ${filePath}`);
    }
}

function walkDir(dir) {
    if (!fs.existsSync(dir)) return;
    const items = fs.readdirSync(dir);
    for (const item of items) {
        const fullPath = path.join(dir, item);
        const stat = fs.lstatSync(fullPath);
        if (stat.isDirectory()) {
            walkDir(fullPath);
        } else if (fullPath.endsWith('.jsx') || fullPath.endsWith('.js')) {
            replaceInFile(fullPath);
        }
    }
}

dirsToScan.forEach(walkDir);
console.log('Complete advanced contrast script');
