import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import heicConvert from 'heic-convert';

const ARTIFACT_DIR =
  'C:\\Users\\ashfa\\.gemini\\antigravity\\brain\\2cdc3bf6-a357-480b-bfc5-66866d1b86ba';
const SOURCE_ROOT = 'E:\\nr property';
const PUBLIC_DIR = path.resolve('public');

const LOGO_SRC = path.join(ARTIFACT_DIR, 'nr_properties_logo_red_white_padded_1797752084582.jpg');
const HERO_1_SRC = path.join(ARTIFACT_DIR, 'nr_properties_hero_banner_1797752062415.jpg');
const HERO_2_SRC = path.join(ARTIFACT_DIR, 'nr_properties_hero_banner_1797752175283.jpg');
const HERO_3_SRC = path.join(ARTIFACT_DIR, 'nr_properties_hero_banner_1797752078838.jpg');
const AVATAR_COVER_SRC = path.join(ARTIFACT_DIR, 'avatar_city_layout_1797752125258.jpg');

const PROJECT_SOURCES = [
  {
    slug: 'selva-ganapathy',
    dir: path.join(SOURCE_ROOT, 'Ongoing Projects', 'Selva Ganapathy'),
    maxImages: 6,
  },
  {
    slug: 'sm-garden',
    dir: path.join(SOURCE_ROOT, 'Ongoing Projects', 'SM Garden'),
    maxImages: 8,
  },
  {
    slug: 'guduvanchery-villas',
    dir: path.join(SOURCE_ROOT, 'Completed Projects', 'Guduvanchery Independent Villas'),
    maxImages: 6,
  },
  {
    slug: 'new-mahaa-ganapathy',
    dir: path.join(SOURCE_ROOT, 'Completed Projects', 'New Mahaa Ganapathy Avenue'),
    maxImages: 6,
  },
  {
    slug: 'vit-avenue',
    dir: path.join(SOURCE_ROOT, 'Completed Projects', 'VIT avenue'),
    maxImages: 6,
  },
];

const BROCHURES = [
  {
    src: path.join(
      SOURCE_ROOT,
      'Ongoing Projects',
      'Avatar city',
      'Avatar_City_Current_Project_NR_Properties.pdf'
    ),
    dest: 'avatar-city.pdf',
  },
  {
    src: path.join(
      SOURCE_ROOT,
      'Ongoing Projects',
      'Selva Ganapathy',
      'Selva_Ganapathy_Nagar_Current_Project_NR_Properties 2.pdf'
    ),
    dest: 'selva-ganapathy-nagar.pdf',
  },
  {
    src: path.join(
      SOURCE_ROOT,
      'Ongoing Projects',
      'SM Garden',
      'SM_GARDEN_Current_Project_NR_Properties.pdf'
    ),
    dest: 'sm-garden.pdf',
  },
];

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function convertToWebp(inputPath, outputPath, width = 1280, quality = 80) {
  const ext = path.extname(inputPath).toLowerCase();
  let inputBuffer;

  if (ext === '.heic' || ext === '.heif') {
    const raw = await fs.readFile(inputPath);
    const jpegBuf = await heicConvert({
      buffer: raw,
      format: 'JPEG',
      quality: 0.85,
    });
    inputBuffer = Buffer.from(jpegBuf);
  } else {
    inputBuffer = await fs.readFile(inputPath);
  }

  await sharp(inputBuffer)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality })
    .toFile(outputPath);
}

async function main() {
  const imagesDir = path.join(PUBLIC_DIR, 'images');
  const brochuresDir = path.join(PUBLIC_DIR, 'brochures');
  await ensureDir(imagesDir);
  await ensureDir(brochuresDir);

  console.log('1) Processing red & white logo...');
  await sharp(LOGO_SRC)
    .trim({ threshold: 18 })
    .extend({ top: 18, bottom: 18, left: 18, right: 18, background: { r: 255, g: 255, b: 255, alpha: 1 } })
    .resize({ width: 512, height: 512, fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } })
    .png()
    .toFile(path.join(imagesDir, 'nr-logo.png'));

  await sharp(path.join(imagesDir, 'nr-logo.png'))
    .resize(64, 64, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } })
    .png()
    .toFile(path.join(imagesDir, 'favicon.png'));

  console.log('2) Processing hero banners & Avatar City cover...');
  await convertToWebp(HERO_1_SRC, path.join(imagesDir, 'hero-1.webp'), 1600, 82);
  await convertToWebp(HERO_2_SRC, path.join(imagesDir, 'hero-2.webp'), 1600, 82);
  await convertToWebp(HERO_3_SRC, path.join(imagesDir, 'hero-3.webp'), 1600, 82);

  const avatarDir = path.join(imagesDir, 'projects', 'avatar-city');
  await ensureDir(avatarDir);
  await convertToWebp(AVATAR_COVER_SRC, path.join(avatarDir, 'cover.webp'), 1280, 82);

  console.log('3) Copying brochures...');
  for (const b of BROCHURES) {
    try {
      await fs.copyFile(b.src, path.join(brochuresDir, b.dest));
      console.log(`   Copied brochure: ${b.dest}`);
    } catch (err) {
      console.warn(`   Skipping brochure ${b.dest}:`, err.message);
    }
  }

  const manifest = {
    'avatar-city': {
      cover: '/images/projects/avatar-city/cover.webp',
      gallery: [],
    },
  };

  console.log('4) Converting project images (including HEIC -> WebP)...');
  for (const proj of PROJECT_SOURCES) {
    const outDir = path.join(imagesDir, 'projects', proj.slug);
    await ensureDir(outDir);

    const files = (await fs.readdir(proj.dir)).filter((f) =>
      /\.(jpe?g|png|webp|heic|heif)$/i.test(f)
    );
    files.sort();

    // Pick evenly distributed sample across folder so cover + gallery look varied
    const step = files.length > proj.maxImages ? files.length / proj.maxImages : 1;
    const picked = [];
    for (let i = 0; i < Math.min(files.length, proj.maxImages); i++) {
      picked.push(files[Math.floor(i * step)]);
    }

    const gallery = [];
    for (let i = 0; i < picked.length; i++) {
      const file = picked[i];
      const srcPath = path.join(proj.dir, file);
      const outName = i === 0 ? 'cover.webp' : `gallery-${i}.webp`;
      const outPath = path.join(outDir, outName);
      try {
        await convertToWebp(srcPath, outPath, 1280, 78);
        const publicPath = `/images/projects/${proj.slug}/${outName}`;
        if (i > 0) gallery.push(publicPath);
        console.log(`   [${proj.slug}] ${file} -> ${outName}`);
      } catch (err) {
        console.warn(`   [${proj.slug}] FAILED ${file}: ${err.message}`);
      }
    }

    manifest[proj.slug] = {
      cover: `/images/projects/${proj.slug}/cover.webp`,
      gallery,
    };
  }

  await fs.mkdir(path.resolve('scripts'), { recursive: true });
  await fs.writeFile(path.resolve('scripts/manifest.json'), JSON.stringify(manifest, null, 2));
  console.log('DONE! Manifest saved to scripts/manifest.json');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

