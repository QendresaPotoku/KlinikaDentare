/**
 * Builds the public website for the real domain and uploads it to Cloudflare Pages.
 *
 *   npm run deploy            build + upload
 *   npm run deploy -- --build-only
 *
 * Only the pre-rendered pages are uploaded (dist/client). The staff panel and the online booking
 * API need the Node server and the database (DEPLOYMENT.md); they are not part of this upload,
 * which is fine while online booking is off (src/config/site.ts → onlineBooking: false).
 *
 * The first upload opens a Cloudflare login page in the browser (wrangler login).
 */
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const SITE_URL = 'https://drpetriti-drvlera.com';
const PROJECT = 'klinika-dentare';
// The Cloudflare account that holds the drpetriti-drvlera.com zone (an ID, not a secret).
const ACCOUNT_ID = 'af35dc738754a100cb46e49a67d38e60';

// Online booking needs the server; a static upload with it switched on would show a broken form.
if (/onlineBooking:\s*true/.test(readFileSync('src/config/site.ts', 'utf8'))) {
  console.error('Online booking is on: this static upload cannot run it. See DEPLOYMENT.md.');
  process.exit(1);
}

const env = { ...process.env, PUBLIC_SITE_URL: SITE_URL };
execSync('npx astro build', { stdio: 'inherit', env });

// The pages must name the real domain (canonical links), not localhost from a local .env.
const home = readFileSync('dist/client/sq/index.html', 'utf8');
if (!home.includes(`${SITE_URL}/sq/`)) {
  console.error(`The build does not use ${SITE_URL}. Check PUBLIC_SITE_URL.`);
  process.exit(1);
}
console.log(`Built for ${SITE_URL}`);

if (process.argv.includes('--build-only')) process.exit(0);

const cfEnv = { ...env, CLOUDFLARE_ACCOUNT_ID: ACCOUNT_ID, WRANGLER_HIDE_BANNER: 'true' };

// The Pages project already exists (created once in the Cloudflare account). Do NOT run
// `wrangler pages project create` or `wrangler deploy` here: in this folder Wrangler detects Astro and
// rewrites astro.config.mjs, package.json and tsconfig.json for its own Cloudflare adapter.
execSync(`npx wrangler pages deploy dist/client --project-name=${PROJECT} --branch=main --commit-dirty=true`, {
  stdio: 'inherit',
  env: cfEnv,
});
