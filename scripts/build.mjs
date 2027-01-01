import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';

const builtScript = /<script\b[^>]*\bsrc=["'](?:\.\/|\/)?assets\/[^"']+\.js["']/i;

function hasBuild() {
  if (!existsSync('dist/index.html')) return false;
  const html = readFileSync('dist/index.html', 'utf8');
  const assets = [...html.matchAll(/(?:src|href)=["'](?:\.\/|\/)?(assets\/[^"']+\.(?:js|css))["']/g)];
  if (!builtScript.test(html)) return false;
  return assets.every(([, path]) => {
    const file = statSync(`dist/${path}`, { throwIfNoEntry: false });
    return file?.isFile() && file.size > 0;
  });
}

function unavailable(reason) {
  if (!process.env.CI && hasBuild()) {
    console.warn(`[volt] ${reason}. Skipping build and keeping the prebuilt dist/.`);
    process.exit(0);
  }
  console.error(`[volt] ${reason}. ${process.env.CI ? 'CI requires a source build.' : 'No valid dist/ available.'}`);
  process.exit(1);
}

// Plesk overwrites the entry page with the Vite build.
const html = readFileSync('index.html', 'utf8');
if (!html.includes('/src/main.tsx') && builtScript.test(html)) {
  const original = spawnSync('git', ['show', 'HEAD:index.html'], { encoding: 'utf8' });
  if (original.status !== 0 || !original.stdout.includes('/src/main.tsx')) {
    unavailable('Cannot recover the source index.html from HEAD');
  }
  try {
    writeFileSync('index.html', original.stdout);
  } catch {
    unavailable('Cannot write the source index.html');
  }
  console.log('[volt] Restored source index.html from HEAD.');
}

// Only recover missing files after cleanup. Preserve local edits and the Git index.
if (!existsSync('src/main.tsx')) {
  const tree = spawnSync('git', ['ls-tree', '-rz', '--name-only', 'HEAD', '--', 'src/'], { encoding: 'utf8' });
  if (tree.status !== 0) unavailable('Cannot list src/ files from HEAD');
  const missing = tree.stdout.split('\0').filter(path => path && !existsSync(path));
  if (missing.length) {
    const args = ['--literal-pathspecs', 'restore', '--source=HEAD', '--worktree', '--', ...missing];
    const restore = spawnSync('git', args, { stdio: 'inherit' });
    if (restore.status !== 0) unavailable('Cannot restore missing src/ files from HEAD');
    console.log(`[volt] Restored ${missing.length} missing src/ files from HEAD.`);
  }
}
if (!existsSync('src/main.tsx')) unavailable('Missing src/main.tsx and no usable Git source');

const tsc = 'node_modules/typescript/bin/tsc';
const vite = 'node_modules/vite/bin/vite.js';
if (!existsSync(tsc) || !existsSync(vite)) unavailable('Missing TypeScript or Vite, install devDependencies');

for (const args of [[tsc, '-b'], [vite, 'build']]) {
  const result = spawnSync(process.execPath, args, { stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}
