// Cifra fuente.html con un código y escribe index.html, que es lo único que se publica.
//   CODIGO=... node bloquear.mjs          fuente.html -> index.html
//   CODIGO=... node bloquear.mjs abrir    index.html  -> fuente.html
import {readFileSync as rd, writeFileSync as wr} from 'node:fs';
const code = process.env.CODIGO, N = 600000, C = globalThis.crypto;
if (!code) { console.error('Falta la variable CODIGO'); process.exit(1); }
const b64 = u => Buffer.from(u).toString('base64');
const key = async (salt, use) => C.subtle.deriveKey({name: 'PBKDF2', hash: 'SHA-256', salt, iterations: N},
  await C.subtle.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveKey']), {name: 'AES-GCM', length: 256}, false, [use]);

if (process.argv[2] === 'abrir') {
  const d = JSON.parse(rd('index.html', 'utf8').match(/id="dato">(.*?)<\/script>/s)[1]), u = s => Buffer.from(s, 'base64');
  wr('fuente.html', Buffer.from(await C.subtle.decrypt({name: 'AES-GCM', iv: u(d.v)}, await key(u(d.s), 'decrypt'), u(d.c))));
} else {
  const s = C.getRandomValues(new Uint8Array(16)), v = C.getRandomValues(new Uint8Array(12));
  const c = new Uint8Array(await C.subtle.encrypt({name: 'AES-GCM', iv: v}, await key(s, 'encrypt'), rd('fuente.html')));
  wr('index.html', rd('candado.html', 'utf8').replace('DATO', () => JSON.stringify({n: N, s: b64(s), v: b64(v), c: b64(c)})));
}
