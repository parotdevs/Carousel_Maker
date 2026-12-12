import fs from 'node:fs';
import path from 'node:path';
import { ROOT_DIR } from './tokens.js';

const slug = process.argv[2];
if (!slug) {
  console.error('Usage: node engine/new-post.js <post-slug>');
  process.exit(1);
}

const dir = path.join(ROOT_DIR, 'posts', slug);
fs.mkdirSync(dir, { recursive: true });

const starter = {
  slug,
  title: '[Carousel Title]',
  format: 'ig_carousel_portrait',
  slides: [
    {
      type: 'cover-editorial',
      title: '[Main Hook With {{Accent Phrase}}]',
      subtitle: '[1-line supporting context]',
      spark: true
    },
    {
      type: 'split-proof',
      step: '01',
      title: '[First Key Point]',
      body: '[3-7 word line]\n\n[Concrete explanation]',
      callout: { label: 'Do this:', text: '[Specific engineering rule]' },
      card: {
        title: '[filename.ts]',
        lines: ['// Replace with real code or architecture snippet']
      }
    },
    {
      type: 'cta',
      title: '[Closing Takeaway for {{@parotdevs}}]',
      subtitle: 'Save this post and share what you want broken down next.',
      button: 'Follow @parotdevs'
    }
  ]
};

const target = path.join(dir, 'slides.json');
if (fs.existsSync(target)) {
  console.error(`Already exists: ${target}`);
  process.exit(1);
}

fs.writeFileSync(target, JSON.stringify(starter, null, 2), 'utf8');
console.log(`Created starter deck at ${target}`);
