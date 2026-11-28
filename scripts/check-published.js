// Tags only what users can install: a staged, rejected or still-scanned version is not on npm yet.
import { readdir, readFile } from 'node:fs/promises';

const missing = [];
for (const dir of await readdir('packages')) {
  const { name, version, private: isPrivate } = JSON.parse(
    await readFile(`packages/${dir}/package.json`, 'utf8'),
  );
  if (isPrivate) continue;
  const response = await fetch(`https://registry.npmjs.org/${name}/${version}`);
  if (response.status === 404) missing.push(`${name}@${version}`);
  else if (!response.ok) throw new Error(`${name}@${version}: npm answered ${response.status}`);
}

if (missing.length > 0) {
  console.error(`Not on npm yet; approve the staged versions, then run Release again:\n${missing.join('\n')}`);
  process.exit(1);
}
