import {readFileSync} from 'node:fs';
const lines = readFileSync(new URL('./index.html', import.meta.url), 'utf8').split('\n');
const want = [230, 231, 232, 233, 234, 235, 236, 237, 238, 239, 240, 241];
for (const n of want) {
  const l = lines[n - 1];
  if (l !== undefined && /reduce|WebGLRenderer|setPixelRatio|prepend/.test(l)) console.log(n, JSON.stringify(l));
}
for (let i = 0; i < lines.length; i++) {
  const l = lines[i];
  if (/const RN=|const CE=|rgeo\.setAttribute|ceg\.setAttribute|i<9;i\+\+\)\{const c=new THREE\.Icosahedron|scene\.add\(forest\)|const SN=|glint\.rotation|trees\.length</.test(l))
    console.log(i + 1, JSON.stringify(l.trimStart().slice(0, 110)));
}
