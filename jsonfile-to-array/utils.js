import fs from 'fs';
import path from 'path';

function fileSizeInBytes(filePath) {
    const stats = fs.statSync(filePath);
    return stats.size;
}

function getFileExtension(filePath) {
    return path.extname(filePath).toLowerCase();
}

function isFileFormatSupported(filePath, supportedFormats) {
    const extension = path.extname(filePath).toLowerCase();
    return supportedFormats.includes(extension)
}

export { fileSizeInBytes, getFileExtension };