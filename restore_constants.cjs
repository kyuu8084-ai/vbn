const fs = require('fs');
const jsContent = fs.readFileSync('dist/assets/index-WZeu-ZiF.js', 'utf8');

const startMarker = 'ah={';
const startIndex = jsContent.indexOf(startMarker);

if (startIndex === -1) {
    console.error('Could not find the start of the data object.');
    process.exit(1);
}

const endMarker = '};var ';
const endIndex = jsContent.indexOf(endMarker, startIndex);

if (endIndex === -1) {
    console.error('Could not find the end of the data object.');
    process.exit(1);
}

const dataString = jsContent.substring(startIndex + 3, endIndex + 1);

const finalContent = `import { GradeContent, GradeLevel } from "./types";

export const BIOLOGY_DATA: Record<GradeLevel, GradeContent> = ${dataString};
`;

fs.writeFileSync('src/constants.ts', finalContent);
console.log('Successfully restored constants.ts from build assets.');
