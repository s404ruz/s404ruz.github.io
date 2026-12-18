// Darslardagi rasmlarni saytga mos hajmga keltiradi.
import sharp from 'sharp';

// Dars matni ustuni ~760px; retina ekranlar uchun 2 barobar zaxira bilan 1600px yetarli.
const MAX_WIDTH = 1600;

/** PNG/JPG rasmni WebP ga o'tkazadi va juda kattasini kichraytiradi. */
export function compressImage(buf) {
  return sharp(buf)
    .rotate() // telefon rasmlaridagi aylantirish belgisini hisobga olish
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: 82, effort: 5 })
    .toBuffer();
}
