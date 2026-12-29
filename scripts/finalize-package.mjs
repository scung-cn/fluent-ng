import { copyFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = process.cwd();
const packageRoot = resolve(root, 'dist/fluent-ng');
const packageJsonPath = join(packageRoot, 'package.json');

if (!existsSync(packageJsonPath)) {
  throw new Error('Build the library before finalizing the npm package.');
}

for (const file of ['CHANGELOG.md', 'LICENSE', 'NOTICE']) {
  const source = join(root, file);
  if (existsSync(source)) copyFileSync(source, join(packageRoot, file));
}

const repository = process.env['GITHUB_REPOSITORY'];
const server = process.env['GITHUB_SERVER_URL'] ?? 'https://github.com';
const repositoryUrl = repository ? `${server}/${repository}` : undefined;
const readmePath = join(root, 'README.md');
if (existsSync(readmePath)) {
  let readme = readFileSync(readmePath, 'utf8');
  if (repositoryUrl) {
    readme = readme.replace(
      /\]\((?!https?:|#|mailto:)([^)]+)\)/g,
      (_, path) => `](${repositoryUrl}/blob/main/${path})`,
    );
  }
  writeFileSync(join(packageRoot, 'README.md'), readme);
}

const packageJson = JSON.parse(readFileSync(packageJsonPath, 'utf8'));
packageJson.exports = {
  ...packageJson.exports,
  './styles/*': './styles/*',
};

if (repositoryUrl) {
  packageJson.repository = { type: 'git', url: `git+${repositoryUrl}.git` };
  packageJson.homepage = `${repositoryUrl}#readme`;
  packageJson.bugs = { url: `${repositoryUrl}/issues` };
}

writeFileSync(packageJsonPath, `${JSON.stringify(packageJson, null, 2)}\n`);
