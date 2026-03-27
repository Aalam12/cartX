const fs = require('fs');
const path = require('path');

const dirsToScan = [
    path.join(__dirname, 'frontend', 'src'),
    path.join(__dirname, 'admin', 'src'),
];

function replaceInFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    const originalContent = content;

    // Automatically invert known black icons that were left black against the dark background.
    const iconRegexes = [
        /(src=\{assets\.(star_icon|star_dull_icon|cross_icon|exchange_icon|quality_icon|support_img|dropdown_icon|bin_icon)\}[\s\S]{0,100}className="[^"]+)"/g,
        /(className="[^"]+)("[\s\S]{0,100}src=\{assets\.(star_icon|star_dull_icon|cross_icon|exchange_icon|quality_icon|support_img|dropdown_icon|bin_icon)\})/g
    ];

    iconRegexes.forEach(regex => {
        content = content.replace(regex, (match, p1, p2) => {
            // If already inverted, do nothing
            if (p1 && p1.includes('invert')) return match;
            
            if (p1 && p2 && p1.startsWith('className=')) {
                return `${p1} invert opacity-80"${p2}`;
            } else if (p1) {
                return `${p1} invert opacity-80"`;
            }
            return match;
        });
    });

    // Final checks on remaining bg-black buttons
    content = content.replace(/bg-black text-white/g, 'bg-gray-800 text-gray-200 hover:bg-gray-700 transition');

    if (content !== originalContent) {
        fs.writeFileSync(filePath, content);
        console.log(`Inverted black icons in: ${filePath}`);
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
console.log('Complete icon inversion');
