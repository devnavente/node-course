import { existsSync } from 'fs';
import path from 'path';
import { fileSizeInBytes } from './utils.js';
import { arrayFromJsonFile } from './jsonToArr.js';
import { arrayFromNDJsonFile } from './ndjsonToArr.js';

const FILE_SIZE_THRESHOLD = 50000000; // 50MB

const [,, filePath ] = process.argv;

if (!filePath) {
    console.error('Error: No arguments provided.');
    process.exit(1);
}

if (!existsSync(filePath)) {
    console.error(`Error: File "${filePath}" does not exist.`);
    process.exit(1);
}

try {

    let data = [];

    if (FILE_SIZE_THRESHOLD < fileSizeInBytes(filePath) || filePath.endsWith('.ndjson')) {
        console.log('wip stream');
    } else if (filePath.endsWith('.json')) {
        data = await arrayFromJsonFile(path.resolve(filePath))
    } else {
        throw new Error (`Format not supported`)
    }

    console.log('Data: ', data);

} catch (error) {
    console.error('Error during conversion:', error.message);
    process.exit(1);
}