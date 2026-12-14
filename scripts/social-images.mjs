// Run npm run social to export opaque share cards from the paper artwork.
import { mkdir, readFile } from "node:fs/promises";
import { ImageResponse } from "next/og.js";
import { createElement } from "react";
import sharp from "sharp";
import { site } from "../app/data/site.mjs";

const width = 1200;
const roleColor = "#484644";

async function lettering(text, weight, color, targetWidth, centerX, centerY) {
  const font = await readFile(`node_modules/@fontsource/kalam/files/kalam-latin-${weight}-normal.woff`);
  const style = { fontFamily: "Kalam", fontWeight: weight, fontSize: 160, color };
  const line = new ImageResponse(createElement("div", { style }, text), {
    width: 2100, height: 300, fonts: [{ name: "Kalam", weight, data: font }],
  });
  const { data, info } = await sharp(Buffer.from(await line.arrayBuffer()))
    .trim().resize(targetWidth).png().toBuffer({ resolveWithObject: true });
  return {
    input: data, left: Math.round(centerX - info.width / 2),
    top: Math.round(centerY - info.height / 2),
  };
}

// The outer corners of the square artwork are translucent. A continuous
// paper backing hides the board everywhere outside the torn opening.
async function backing(square, artwork) {
  const height = square ? 1200 : 600;
  const window = square
    ? "M385 0 H960 L1080 118 L1050 245 L1170 441 L1075 545 L970 705 L780 739 L500 676 L216 755 L34 429 L130 228 Z"
    : "M756 0 H1180 L1130 174 L1199 305 L1080 458 L759 481 L620 536 L514 326 L605 150 Z";
  const stencil = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="${height}">
    <path fill="white" d="${window}"/>
  </svg>`);
  const shadow = await sharp(artwork).linear([0, 0, 0, 0.42], [44, 26, 12, 0])
    .blur(10).png().toBuffer();
  const cork = await sharp("public/cork.webp").resize(width, height)
    .composite([
      { input: { create: { width, height, channels: 4, background: "#c9c0b79e" } } },
      { input: shadow, left: 6, top: 10 },
      { input: stencil, blend: "dest-in" },
    ]).png().toBuffer();
  return sharp("information/social/wide.png")
    .extract({ left: 0, top: 0, width: 705, height: 887 })
    .resize(width, height, { fit: "fill" }).flatten({ background: "#faf7f4" })
    .composite([{ input: cork }]).png().toBuffer();
}

// Feather the square layer into uninterrupted paper before the lettering.
async function foreground(square) {
  if (!square) return sharp("information/social/wide.png").resize(width).png().toBuffer();
  const outline = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200">
    <path fill="white" d="M210 0 H981 L1098 113 L1089 220 L1200 336 V595
      L1108 660 L1096 812 Q600 903 146 795 L0 578 V285 Z"/>
  </svg>`);
  const mask = await sharp(outline).blur(22).png().toBuffer();
  return sharp("information/social/square.png").resize(width)
    .composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
}

async function card(square) {
  const artwork = await foreground(square);
  const centerX = square ? 600 : 277;
  const nameWidth = square ? 1010 : 430;
  const type = [
    await lettering(site.name, 700, "#131214", nameWidth, centerX, square ? 910 : 270),
    await lettering(site.role, 400, roleColor, Math.round(nameWidth * 0.65), centerX, square ? 1066 : 338),
  ];
  return sharp(await backing(square, artwork)).composite([
    { input: artwork }, ...type,
  ]).png().toBuffer();
}

async function save(image, name, height) {
  const info = await sharp(image).resize(width, height).flatten({ background: "#faf7f4" })
    .jpeg({ quality: 91, mozjpeg: true }).toFile(`public/social/${name}.jpg`);
  console.log(name, info.width, info.height, info.size);
}

await mkdir("public/social", { recursive: true });
const wide = await card(false);
await save(wide, "portfolio", 630);
await save(wide, "portfolio-x", 600);
await save(await card(true), "portfolio-square", 1200);
