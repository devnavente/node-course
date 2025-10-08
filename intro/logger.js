import { promises as fs } from 'fs';

async function promiseLogTime() {
    try {
        await fs.appendFile('log.txt', new Date().toISOString() + '\n');
        console.log('Line added to log.txt with a promise');
    } catch (err) {
        console.error('Error writing to log.txt:', err);
    }
}

async function promiseWriteFile(filePath, content) {
    try {
        await fs.appendFile(filePath, JSON.stringify(content) + '\n');

        console.log('Content added to log.txt with a promise');
    } catch (err) {
        console.error(`Error writing to ${filePath}:`, err);
    }
}

/*

import fs from 'fs';

function logTime() {
    
    const now = new Date();

    fs.appendFile('log.txt', now.toISOString() + '\n', (err) => {

        if (err) {
            console.error('Error writing to log.txt:', err);
        }
        else {
            console.log('Line added to log.txt');
        }
    })
}

logTime();
*/

export { promiseWriteFile };