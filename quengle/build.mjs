#!/usr/bin/env node
// ../src into the one script the page loads, zvm.js (global ZVM; module.exports in node). not minified: it's loaded from
// the app, and an error names its line.   node build.mjs [--check: is zvm.js what src/ builds?]
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const modules = new Map();

function add(path) {
    if (modules.has(path)) return;
    modules.set(path, '');
    const text = readFileSync(join(here, '..', 'src', path), 'utf8').replace(/require\( ?'([^']+)' ?\)/g, (_, name) => {
        const target = posix.join(posix.dirname(path), name);
        add(target);
        return `require( '${target}' )`;
    });
    modules.set(path, text.trimEnd());
}
add('zvm.js');

const out = `// built from src/ by build.mjs: edit those
(function (root) {
const modules = {}, loaded = {};
function require(name) {
    if (!loaded[name]) {
        const module = loaded[name] = { exports: {} };
        modules[name](module, module.exports, require);
    }
    return loaded[name].exports;
}
${[...modules].map(([path, text]) => `
// ---- src/${path}
modules['${path}'] = function (module, exports, require) {
${text}
};
`).join('')}
if (typeof module === 'object' && module.exports) module.exports = require('zvm.js');
else root.ZVM = require('zvm.js');
})(typeof window === 'undefined' ? globalThis : window);
`;

const file = join(here, 'zvm.js');
if (process.argv.includes('--check')) {
    if (readFileSync(file, 'utf8') !== out) { console.error('zvm.js is not what src/ builds: node quengle/build.mjs'); process.exit(1); }
} else writeFileSync(file, out);
