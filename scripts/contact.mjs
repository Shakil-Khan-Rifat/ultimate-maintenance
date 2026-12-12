import sharp from 'sharp';
const files = ['hero-cart.jpg','home-spray.jpg','janitor-floor.jpg','team-duo.jpg','team-dust.jpg','restroom.jpg','wipe-table.jpg','logo.png','logo-mark.png'];
const tiles = await Promise.all(files.map(async f => ({ input: await sharp('public/images/'+f).resize(300,300,{fit:'contain',background:'#334'}).flatten({background:'#556'}).toBuffer() })));
await sharp({create:{width:900,height:900,channels:3,background:'#222'}}).composite(tiles.map((t,i)=>({...t,left:(i%3)*300,top:Math.floor(i/3)*300}))).jpeg().toFile(process.argv[2]);
