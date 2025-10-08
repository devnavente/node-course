/*

Haz un script leer-ndjson.js que:

Use readline o fs.createReadStream

Lea línea por línea

Convierta cada línea a objeto (JSON.parse)

Cuente cuántas líneas se procesaron

*/

import fs from 'fs';
import readline from 'readline';
import { isPrime } from './math.js';
import { promiseWriteFile } from './logger.js';

const primesJSON = [];

const rl = readline.createInterface({
    input: fs.createReadStream('./ejemplo.ndjson'),
    crlfDelay: Infinity
})

const ws = fs.createWriteStream('./prime-users.ndjson', { flags: 'a' }); // append mode


rl.on('line', (line) => { // read
    try {
        const parsedLine = JSON.parse(line);

        if (isPrime(parsedLine.id)) {
            //console.log('Prime number:', parsedLine);
            primesJSON.push(parsedLine);
            ws.write(line + '\n');// add line to file
        }

    } catch (err) {
        console.error('Error parsing line:', err);
    }

})

ws.on('error', (error) => {
    console.error('Error writing file:', error);
})

ws.on('finish', () => {
    console.log('All lines processed.');
})

rl.on('error', (error) => {
    console.error('Error reading file:', error);
})

rl.on('close', () => {
    console.log('Finished reading file.');

    promiseWriteFile('primes-log.json', primesJSON);

})





