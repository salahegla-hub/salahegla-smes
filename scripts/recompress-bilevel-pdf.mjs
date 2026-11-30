/* Re-encode this PDF's bilevel images from Flate to CCITT Group 4.
 *
 * G4 is a lossless codec for 1-bit images: the decoded pixels are identical,
 * so the published report keeps exactly the pages it was exported with. No
 * image is resampled and nothing is converted to a lossy codec.
 *
 * Anything that does not fit the narrow case handled here — not 1-bit, not
 * Flate, a Decode array, or a TIFF that came back in more than one strip —
 * is left untouched rather than guessed at.
 */
import { PDFDocument, PDFName, PDFNumber, PDFBool, PDFRawStream, decodePDFRawStream } from 'pdf-lib';
import sharp from 'sharp';
import fs from 'node:fs';

const [src, dst] = process.argv.slice(2);
const doc = await PDFDocument.load(fs.readFileSync(src), { updateMetadata: false });

const N = (x) => Number(x.toString());
let converted = 0, skipped = 0, before = 0, after = 0;
const reasons = {};
const skip = (r) => { skipped++; reasons[r] = (reasons[r] || 0) + 1; };

function singleStrip(tif) {
  const le = tif.readUInt16LE(0) === 0x4949;
  const u16 = (o) => (le ? tif.readUInt16LE(o) : tif.readUInt16BE(o));
  const u32 = (o) => (le ? tif.readUInt32LE(o) : tif.readUInt32BE(o));
  const ifd = u32(4), n = u16(ifd), t = {};
  for (let i = 0; i < n; i++) {
    const e = ifd + 2 + i * 12;
    t[u16(e)] = { count: u32(e + 4), value: u32(e + 8) };
  }
  if (!t[273] || t[273].count !== 1) return null;        // StripOffsets
  if (t[262] && t[262].value !== 1) return null;          // Photometric must be min-is-black
  return tif.subarray(t[273].value, t[273].value + t[279].value);
}

for (const [, obj] of doc.context.enumerateIndirectObjects()) {
  if (!(obj instanceof PDFRawStream)) continue;
  const d = obj.dict;
  if (d.get(PDFName.of('Subtype'))?.toString() !== '/Image') continue;
  before += obj.contents.length;

  if (d.get(PDFName.of('BitsPerComponent'))?.toString() !== '1') { skip('not 1-bit'); after += obj.contents.length; continue; }
  if (d.get(PDFName.of('Filter'))?.toString() !== '/FlateDecode') { skip('not flate'); after += obj.contents.length; continue; }
  if (d.get(PDFName.of('Decode'))) { skip('has Decode array'); after += obj.contents.length; continue; }

  const w = N(d.get(PDFName.of('Width'))), h = N(d.get(PDFName.of('Height')));
  const raw = decodePDFRawStream(obj).decode();
  const rowBytes = Math.ceil(w / 8);
  const grey = Buffer.alloc(w * h);
  for (let y = 0; y < h; y++) {
    const row = y * rowBytes;
    for (let x = 0; x < w; x++) grey[y * w + x] = (raw[row + (x >> 3)] >> (7 - (x & 7))) & 1 ? 255 : 0;
  }
  const tif = await sharp(grey, { raw: { width: w, height: h, channels: 1 } })
    .toColourspace('b-w').threshold(128)
    .tiff({ compression: 'ccittfax4', bitdepth: 1 }).toBuffer();

  const g4 = singleStrip(tif);
  if (!g4 || g4.length >= obj.contents.length) { skip(g4 ? 'G4 not smaller' : 'multi-strip'); after += obj.contents.length; continue; }

  obj.contents = g4;
  d.set(PDFName.of('Filter'), PDFName.of('CCITTFaxDecode'));
  d.set(PDFName.of('Length'), PDFNumber.of(g4.length));
  const parms = doc.context.obj({});
  parms.set(PDFName.of('K'), PDFNumber.of(-1));
  parms.set(PDFName.of('Columns'), PDFNumber.of(w));
  parms.set(PDFName.of('Rows'), PDFNumber.of(h));
  parms.set(PDFName.of('BlackIs1'), PDFBool.True);
  d.set(PDFName.of('DecodeParms'), parms);
  converted++; after += g4.length;
}

fs.writeFileSync(dst, await doc.save({ useObjectStreams: true }));
const a = fs.statSync(src).size, b = fs.statSync(dst).size;
console.log(`converted ${converted}   skipped ${skipped} ${JSON.stringify(reasons)}`);
console.log(`image bytes ${(before / 1048576).toFixed(2)} -> ${(after / 1048576).toFixed(2)} MB`);
console.log(`file        ${(a / 1048576).toFixed(2)} -> ${(b / 1048576).toFixed(2)} MB   (${(100 - (b / a) * 100).toFixed(1)}% smaller)`);
