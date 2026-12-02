import { mkdir, readFile, writeFile } from 'node:fs/promises';

const dist = new URL('../dist/', import.meta.url);
const template = await readFile(new URL('index.html', dist), 'utf8');
const projects = JSON.parse(await readFile(new URL('../src/projects.json', import.meta.url), 'utf8'));
const routes = [
  ['projects', 'Проекты — PatrolRaven', 'Три проекта с демонстрациями, галереями и техническими решениями.'],
  ...projects.map(({ slug, name, summary }) => [`projects/${slug}`, `${name} — PatrolRaven`, summary]),
];

for (const [path, title, description] of routes) {
  const directory = new URL(`${path}/`, dist);
  await mkdir(directory, { recursive: true });
  await writeFile(new URL('index.html', directory), metadata(title, description));
}

await writeFile(new URL('404.html', dist), metadata('Страница не найдена — PatrolRaven', 'Вернитесь к портфолио PatrolRaven.'));

function metadata(title, description) {
  const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
  return template
    .replace(/<title>[^<]*<\/title>/, `<title>${escape(title)}</title>`)
    .replace(/((?:name="description"|property="og:description") content=")[^"]*/g, (_, prefix) => prefix + escape(description))
    .replace(/(property="og:title" content=")[^"]*/, (_, prefix) => prefix + escape(title));
}
