import sharp from 'sharp';
import fs from 'fs';

const width=1200, height=630;
const bg='#F4FBF7';
const green='#10B981';
const dark='#08090c';

const font = "Segoe UI, Arial, sans-serif";
const svg = `
<svg width='${width}' height='${height}' xmlns='http://www.w3.org/2000/svg'>
  <rect width='100%' height='100%' fill='${bg}'/>
  <rect x='0' y='0' width='100%' height='8' fill='${green}'/>
  <text x='72' y='120' font-family='${font}' font-size='32' font-weight='600' fill='#047857'>Junglans Solutions</text>
  <text x='72' y='290' font-family='${font}' font-size='72' font-weight='700' fill='${dark}'>AI and custom software</text>
  <text x='72' y='378' font-family='${font}' font-size='72' font-weight='700' fill='${dark}'>for your business</text>
  <text x='72' y='456' font-family='${font}' font-size='30' fill='#334155'>Assistants, internal tools and web apps</text>
  <text x='72' y='560' font-family='${font}' font-size='28' font-weight='600' fill='#047857'>junglans.in</text>
</svg>
`;

const svgBuffer = Buffer.from(svg);

async function build() {
  const base = await sharp(svgBuffer).png().toBuffer();
  let logoPath = 'public/squirrel_logo-128.png';
  if (!fs.existsSync(logoPath)) logoPath='public/squirrel_logo.png';
  let final = sharp(base);
  if (fs.existsSync(logoPath)) {
     const logo = await sharp(logoPath).resize(180,180, {fit:'contain', background:{r:0,g:0,b:0,alpha:0}}).png().toBuffer();
     final = final.composite([{input: logo, top: 400, left: 970}]);
  }
  await final.png().toFile('public/og-image.png');
  console.log('og-image.png created', fs.statSync('public/og-image.png').size);
  const meta = await sharp('public/og-image.png').metadata();
  console.log(meta.width, meta.height);
}
build().catch(e=>{console.error(e); process.exit(1)});
