import sharp from 'sharp';
const S = 'scripts/src/', O = 'public/images/';
const crops = [
  ['1.jpg', 'hero-cart.jpg', { left: 0, top: 190, width: 480, height: 750 }],
  ['2.jpg', 'home-spray.jpg', { left: 650, top: 150, width: 420, height: 490 }],
  ['2.jpg', 'team-dust.jpg', { left: 72, top: 710, width: 300, height: 212 }],
  ['2.jpg', 'team-mop.jpg', { left: 402, top: 710, width: 300, height: 212 }],
  ['2.jpg', 'team-floor.jpg', { left: 734, top: 710, width: 300, height: 212 }],
  ['3.jpg', 'janitor-floor.jpg', { left: 740, top: 30, width: 340, height: 780 }],
  ['4.jpg', 'team-duo.jpg', { left: 560, top: 10, width: 460, height: 540 }],
  ['4.jpg', 'restroom.jpg', { left: 560, top: 668, width: 184, height: 184 }],
  ['4.jpg', 'wipe-table.jpg', { left: 790, top: 645, width: 230, height: 230 }],
];
for (const [src, out, r] of crops) await sharp(S + src).extract(r).jpeg({ quality: 88 }).toFile(O + out);

async function transparent(region, out, recolorDark) {
  const { data, info } = await sharp(S + '5.jpg').extract(region).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    const m = Math.min(r, g, b);
    let a = m > 238 ? 0 : Math.min(255, (255 - m) * 4);
    data[i + 3] = a;
    if (recolorDark && (r + g + b) / 3 < 110) { data[i] = data[i + 1] = data[i + 2] = 255; }
  }
  await sharp(data, { raw: info }).png().toFile(O + out);
}
await transparent({ left: 225, top: 205, width: 590, height: 590 }, 'logo.png', false);
await transparent({ left: 225, top: 205, width: 590, height: 590 }, 'logo-light.png', true);
await transparent({ left: 360, top: 240, width: 300, height: 320 }, 'logo-mark.png', false);
console.log('done');
