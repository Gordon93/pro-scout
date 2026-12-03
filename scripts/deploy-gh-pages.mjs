// Publish the built site (dist/) to the gh-pages branch, which GitHub Pages serves at
// https://gordon93.github.io/pro-scout/
//
//   npm run deploy      (builds first, then runs this script)
//
// It clones the current gh-pages branch into a temporary folder, replaces its files with dist/,
// commits and pushes. The gh-pages history is kept, so an old version can be restored if needed.
// Nothing in your working folder or on main is changed.

import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readdirSync, rmSync, writeFileSync, copyFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const dist = join(root, 'dist');
const git = (args, cwd = root) => execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] }).trim();

if (!existsSync(join(dist, 'index.html'))) {
  console.error('dist/index.html not found. Run "npm run deploy" (it builds first) instead of this script directly.');
  process.exit(1);
}

const remote = git(['remote', 'get-url', 'origin']);
const commit = git(['rev-parse', '--short', 'HEAD']);
const dirty = git(['status', '--porcelain', '--untracked-files=no']) !== '';
const source = commit + (dirty ? ' + uncommitted changes' : '');

const tmp = mkdtempSync(join(tmpdir(), 'pro-scout-gh-pages-'));
try {
  console.log('Fetching the current gh-pages branch...');
  git(['clone', '--quiet', '--branch', 'gh-pages', '--single-branch', '--depth', '1', remote, tmp]);

  // Replace everything except .git with the new build.
  for (const name of readdirSync(tmp)) if (name !== '.git') rmSync(join(tmp, name), { recursive: true, force: true });
  cpSync(dist, tmp, { recursive: true });
  writeFileSync(join(tmp, '.nojekyll'), ''); // serve files as-is (no Jekyll processing)
  copyFileSync(join(tmp, 'index.html'), join(tmp, '404.html')); // unknown paths still load the app

  git(['add', '--all'], tmp);
  if (git(['status', '--porcelain'], tmp) === '') {
    console.log('The live site is already up to date. Nothing to deploy.');
  } else {
    git(['commit', '--quiet', '-m', 'Deploy Pro Scout site from ' + source], tmp);
    console.log('Pushing to gh-pages...');
    git(['push', '--quiet', 'origin', 'gh-pages'], tmp);
    console.log('Deployed ' + source + '. Live in about a minute at https://gordon93.github.io/pro-scout/');
  }
  if (dirty) console.log('Note: you have uncommitted changes; they are in this deploy but not on main.');
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
