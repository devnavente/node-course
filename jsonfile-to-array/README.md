# jsonfile-to-array

Small CLI utility to convert JSON or NDJSON files to a JavaScript array (for learning and quick data inspection).

The tool decides between reading the entire JSON file or using a streaming NDJSON reader when files are large.

## Features

- Convert a JSON file (containing an array or object) to a JS array returned to stdout.
- Placeholder support for NDJSON (newline-delimited JSON) with a streaming path for large files.
- Small utility functions for file size and extension handling in `utils.js`.

## Project layout

```
jsonfile-to-array/
  index.js            # CLI entry
  jsonToArr.js        # read and parse whole JSON files
  ndjsonToArr.js      # streaming NDJSON reader (work in progress)
  utils.js            # helpers: file size, extension
  data/               # example data files
```

## Requirements

- Node.js 16+ (ESM imports used)

## Install

```bash
npm install
```

## Usage

From the `jsonfile-to-array` folder run:

```bash
node index.js path/to/file.json
```

Examples with bundled sample files:

```bash
node index.js data/countries.json
node index.js data/employees.json
```

Notes:

- If the file is larger than the `FILE_SIZE_THRESHOLD` in `index.js` (50MB by default) or the file ends with `.ndjson`, the script will choose the streaming path (currently a work-in-progress).
- `jsonToArr.js` uses `fs.promises.readFile` and will reject with `Invalid JSON file` for malformed JSON.

## Extending / Improvements

- Implement a robust streaming NDJSON parser in `ndjsonToArr.js` (currently returns a sample object).
- Add CLI option parsing (yargs or commander) to allow custom thresholds and output formats.
- Add tests for `jsonToArr` and `ndjsonToArr` functions.
