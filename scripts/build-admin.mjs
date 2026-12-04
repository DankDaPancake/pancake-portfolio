import { copyFile, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';
import { parseDocument } from 'yaml';

const { values } = parseArgs({
  options: { 'worker-url': { type: 'string' }, branch: { type: 'string' } },
});
const branch = values.branch?.trim();
const worker = URL.parse(values['worker-url'] ?? '');
if (!branch || !worker || worker.protocol !== 'https:' || worker.username || worker.password ||
  worker.pathname !== '/' || worker.search || worker.hash) {
  throw new Error('Usage: npm run build:admin -- --worker-url https://auth.example.com --branch <target-branch>');
}

const source = new URL('../src/admin/', import.meta.url);
const output = new URL('../dist-admin/', import.meta.url);
const index = 'index.html';
const config = 'config.yml';
const document = parseDocument(await readFile(new URL(config, source), 'utf8'));
if (document.errors.length) throw document.errors[0];

document.commentBefore = 'Generated from src/admin/config.yml for Cloudflare Pages.';
document.setIn(['backend', 'branch'], branch);
document.setIn(['backend', 'base_url'], worker.origin);
document.setIn(['backend', 'auth_methods'], ['oauth']);
document.set('publish_mode', 'editorial_workflow');

await mkdir(output, { recursive: true });
const entries = await readdir(output, { withFileTypes: true });
if (entries.some(entry => !entry.isFile() || (entry.name !== index && entry.name !== config))) {
  throw new Error('dist-admin/ contains unexpected entries. Move them out before packaging the CMS.');
}
await copyFile(new URL(index, source), new URL(index, output));
await writeFile(new URL(config, output), document.toString());
console.log('Built dist-admin/ for branch ' + branch);
