// Minimalist geometric comparison bar icon for PL UoP vs B2B Net Calc.
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}
function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

mkdirSync('icons', { recursive: true });

for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const nx = (x + 0.5) / n;
      const ny = (y + 0.5) / n;
      // Left bar (UoP terracotta-amber) & Right taller bar (B2B warm cream-emerald contrast) + base line
      const inLeftBar = nx >= 0.25 && nx <= 0.43 && ny >= 0.38 && ny <= 0.74;
      const inRightBar = nx >= 0.57 && nx <= 0.75 && ny >= 0.24 && ny <= 0.74;
      const inBase = nx >= 0.19 && nx <= 0.81 && ny >= 0.76 && ny <= 0.81;
      let color = 0x1b4d3e; // deep Polish slate-forest background
      if (inLeftBar) color = 0xe8d9c8;
      else if (inRightBar || inBase) color = 0xf6f4ef;
      data.writeUIntBE(color, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
