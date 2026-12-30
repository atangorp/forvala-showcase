import fs from "fs";
import path from "path";
import sharp from "sharp";

const rootDir = process.cwd();
const logoSource = path.join(rootDir, "public", "images", "logo-forvala-new.png");

async function generateCircleIcon(size) {
  const padding = Math.round(size * 0.09);
  const logoSize = size - padding * 2;
  const center = size / 2;
  const radius = size / 2;

  // Pure circular background with transparent exterior
  const bgSvg = Buffer.from(`
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
      <circle cx="${center}" cy="${center}" r="${radius}" fill="#ffffff"/>
    </svg>
  `);

  const bg = await sharp(bgSvg).png().toBuffer();

  const logo = await sharp(logoSource)
    .resize(logoSize, logoSize, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

  return sharp(bg)
    .composite([{ input: logo, top: padding, left: padding }])
    .png({ compressionLevel: 9 })
    .toBuffer();
}

function createIco(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // icon type
  header.writeUInt16LE(images.length, 4); // count

  let offset = 6 + images.length * 16;
  const entries = [];
  for (const img of images) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(img.width >= 256 ? 0 : img.width, 0);
    entry.writeUInt8(img.height >= 256 ? 0 : img.height, 1);
    entry.writeUInt8(0, 2); // color count
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // planes
    entry.writeUInt16LE(32, 6); // bpp
    entry.writeUInt32LE(img.data.length, 8); // size
    entry.writeUInt32LE(offset, 12); // offset
    entries.push(entry);
    offset += img.data.length;
  }

  return Buffer.concat([header, ...entries, ...images.map((img) => img.data)]);
}

async function main() {
  console.log("Generating circular favicons & app icons...");

  // 1. Generate 512x512
  const buf512 = await generateCircleIcon(512);
  fs.writeFileSync(path.join(rootDir, "src", "app", "icon.png"), buf512);
  fs.writeFileSync(path.join(rootDir, "public", "images", "forvala-icon.png"), buf512);

  // 2. Generate 180x180 (Apple touch icon)
  const buf180 = await generateCircleIcon(180);
  fs.writeFileSync(path.join(rootDir, "src", "app", "apple-icon.png"), buf180);

  // 3. Generate 32x32 & 16x16 for ICO
  const buf32 = await generateCircleIcon(32);
  const buf16 = await generateCircleIcon(16);

  const icoBuffer = createIco([
    { width: 16, height: 16, data: buf16 },
    { width: 32, height: 32, data: buf32 },
  ]);

  fs.writeFileSync(path.join(rootDir, "src", "app", "favicon.ico"), icoBuffer);
  fs.writeFileSync(path.join(rootDir, "public", "favicon.ico"), icoBuffer);

  console.log("Successfully generated all circular RGBA favicons and icons!");
}

main().catch((err) => {
  console.error("Error generating circular icons:", err);
  process.exit(1);
});
