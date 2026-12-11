import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const repoRoot = resolve('.');
const distDir = join(repoRoot, 'dist');

if (!existsSync(distDir)) {
  console.error('dist/ folder not found. Run npm.cmd run build first.');
  process.exit(1);
}

function git(cwd, args) {
  return execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();
}

const originUrl = git(repoRoot, ['remote', 'get-url', 'origin']);
const userName = git(repoRoot, ['config', '--local', 'user.name']);
const userEmail = git(repoRoot, ['config', '--local', 'user.email']);

const tempDir = mkdtempSync(join(tmpdir(), 'school-tools-pages-'));

try {
  cpSync(distDir, tempDir, { recursive: true });
  writeFileSync(join(tempDir, '.nojekyll'), '');

  git(tempDir, ['init', '-b', 'gh-pages']);
  git(tempDir, ['config', '--local', 'user.name', userName]);
  git(tempDir, ['config', '--local', 'user.email', userEmail]);
  git(tempDir, ['add', '-A']);
  git(tempDir, ['commit', '-m', 'deploy: publish school-tools to GitHub Pages']);
  git(tempDir, ['push', '--force', originUrl, 'gh-pages:gh-pages']);

  console.log('Published dist/ to gh-pages branch successfully.');
} finally {
  rmSync(tempDir, { recursive: true, force: true });
}
