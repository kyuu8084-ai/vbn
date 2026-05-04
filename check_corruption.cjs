const fs = require('fs');
const path = 'src/constants.ts';
let content = fs.readFileSync(path, 'utf8');

// Find the object start
const startMarker = 'export const BIOLOGY_DATA: Record<GradeLevel, GradeContent> = ';
const startIndex = content.indexOf(startMarker);

if (startIndex === -1) {
    console.error('Could not find the data object.');
    process.exit(1);
}

const dataPart = content.substring(startIndex + startMarker.length).trim();
// Remove the trailing semicolon if it exists
const jsonString = dataPart.endsWith(';') ? dataPart.slice(0, -1) : dataPart;

try {
    // We can't easily parse it if it's not valid JSON (e.g. if it has backticks or unquoted keys)
    // But since it came from a JS file, it might be valid JS.
    // However, JSON.stringify(JSON.parse(...)) is the easiest way to format if it's valid JSON.
    // Let's try a simpler approach: just use a formatter or just leave it minified for now but find the error.
    
    // Actually, I'll try to use eval() in a safe way to get the object and then stringify it.
    // But I can't easily do that in a script.
    
    // Let's just try to find the corruption.
    if (jsonString.includes('},n sợi không có bao myelin.')) {
        console.log('Found the corruption!');
    }
} catch (e) {
    console.error('Error processing JSON:', e);
}
