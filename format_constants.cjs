const fs = require('fs');
const path = 'src/constants.ts';
let content = fs.readFileSync(path, 'utf8');

const startMarker = 'export const BIOLOGY_DATA: Record<GradeLevel, GradeContent> = ';
const startIndex = content.indexOf(startMarker);

if (startIndex === -1) {
    console.error('Could not find the data object.');
    process.exit(1);
}

const header = content.substring(0, startIndex + startMarker.length);
const dataPart = content.substring(startIndex + startMarker.length).trim();
const jsonString = dataPart.endsWith(';') ? dataPart.slice(0, -1) : dataPart;

try {
    // In minified JS, backticks might be used for multiline strings.
    // JSON.parse doesn't like backticks.
    // But since it's a JS object literal, we can try to use a simple trick.
    // However, since I want it to be valid TS, I'll just try to use a basic formatter.
    
    // Actually, I'll use a more robust way: 
    // Create a temporary JS file that exports the object, then require it and stringify it.
    
    const tempFile = 'temp_data.cjs';
    fs.writeFileSync(tempFile, `module.exports = ${jsonString};`);
    const data = require('./' + tempFile);
    const formattedData = JSON.stringify(data, null, 2);
    
    const finalContent = `${header}${formattedData};\n`;
    fs.writeFileSync(path, finalContent);
    fs.unlinkSync(tempFile);
    console.log('Successfully formatted constants.ts');
} catch (e) {
    console.error('Error formatting JSON:', e);
}
