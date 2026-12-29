import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const version = process.argv[2];
const semverPattern =
  /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;

if (!version || !semverPattern.test(version)) {
  console.error('Usage: node scripts/set-release-version.mjs <semver>');
  process.exit(1);
}

const root = resolve(process.cwd());

function updateJson(relativePath, mutate) {
  const path = join(root, relativePath);
  const data = JSON.parse(readFileSync(path, 'utf8'));
  mutate(data);
  writeFileSync(path, `${JSON.stringify(data, null, 2)}\n`);
  console.log(`${relativePath} -> ${version}`);
}

for (const manifest of ['package.json', join('projects', 'fluent-ng', 'package.json')]) {
  updateJson(manifest, (data) => {
    data.version = version;
  });
}

if (existsSync(join(root, 'package-lock.json'))) {
  updateJson('package-lock.json', (lock) => {
    lock.version = version;
    if (lock.packages?.['']) {
      lock.packages[''].version = version;
    }
    if (lock.packages?.['projects/fluent-ng']) {
      lock.packages['projects/fluent-ng'].version = version;
    }
  });
}
