import { writeFileSync, mkdirSync } from "node:fs";

// Entry: "Penjual Cahaya" (The Light Seller) — an Indonesian short story
// for the make.fun bounty "Cerita Pendek Terbaik untuk Animasi AI".
// The story works in two beats:
//   1. Setup: at the end of Pasar Senen market, an old man sells light
//      in bottles — each bottle holds one named day (cloudy Monday,
//      scorching Wednesday, and the dearest one: Sunday morning,
//      12 June 1960, Grandmother's wedding day). Sari saves coin by coin.
//   2. Reversal: she buys the wedding-morning bottle, runs home, and opens
//      it in the lap of her grandmother, whose eyes have long been dark.
//      The light spills over the whole room — and Grandmother smiles,
//      because for the first time in ten years she can feel the warmth
//      of her own wedding day. The ending lands on feeling, not sight:
//      the story is about warmth returning, not about seeing again.
// The entry is 557 characters (55.7% of the 1000-character gate) and is
// written verbatim below; the string literal is the submission itself,
// so it must not be edited.
const entry = "Di ujung Pasar Senen, ada kakek penjual cahaya. Botol-botolnya berjejer seperti matahari kecil: Senin yang mendung, Rabu yang terik, dan satu botol paling mahal—Minggu pagi, 12 Juni 1960, hari pernikahan Nenek. Setiap pagi, Sari menabung koin demi koin. Hari ini tabungannya genap. Ia membeli botol itu, berlari pulang, dan membukanya di pangkuan Nenek yang matanya sudah lama gelap. Cahaya Minggu pagi itu tumpah ke seluruh kamar—dan Nenek tersenyum, karena untuk pertama kalinya dalam sepuluh tahun, ia bisa merasakan hangatnya hari pernikahannya sendiri.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry);
