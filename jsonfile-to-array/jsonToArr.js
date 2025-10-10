import fs from 'fs';

async function arrayFromJsonFile(filePath) {
    
    try {
        const data = await fs.promises.readFile(filePath, 'utf8');
        return JSON.parse(data);
    } catch {
        throw new Error('Invalid JSON file');
    }
}

export { arrayFromJsonFile };