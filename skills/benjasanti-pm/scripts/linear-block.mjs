#!/usr/bin/env node

import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const PREFIX = 'turboshop-dev-loop';
const BLOCKS = ['plan', 'pm'];

export function markers(name) {
  return {
    start: `<!-- ${PREFIX}:${name}:start -->`,
    end: `<!-- ${PREFIX}:${name}:end -->`,
    startPattern: new RegExp(`<!--\\s*${PREFIX}:${name}:start\\s*-->`, 'g'),
    endPattern: new RegExp(`<!--\\s*${PREFIX}:${name}:end\\s*-->`, 'g'),
  };
}

export function readBlock(content, name) {
  const { startPattern, endPattern } = markers(name);
  const starts = [...content.matchAll(startPattern)];
  const ends = [...content.matchAll(endPattern)];
  if (starts.length === 0 && ends.length === 0) return null;
  if (starts.length !== 1 || ends.length !== 1 || ends[0].index < starts[0].index) {
    throw new Error(`The ${name} block markers are broken: ${starts.length} start and ${ends.length} end.`);
  }
  return content.slice(starts[0].index + starts[0][0].length, ends[0].index).trim();
}

export function writeBlock(content, name, body) {
  const { start, end, startPattern, endPattern } = markers(name);
  const block = `${start}\n\n${body.trim()}\n\n${end}`;
  if (readBlock(content, name) === null) {
    const base = content.trimEnd();
    return base ? `${base}\n\n${block}\n` : `${block}\n`;
  }
  const startIndex = [...content.matchAll(startPattern)][0].index;
  const endMatch = [...content.matchAll(endPattern)][0];
  const before = content.slice(0, startIndex).trimEnd();
  const after = content.slice(endMatch.index + endMatch[0].length).trim();
  return [before, block, after].filter(Boolean).join('\n\n') + '\n';
}

async function linear(query, variables) {
  const key = process.env.LINEAR_API_KEY;
  if (!key) throw new Error('LINEAR_API_KEY is not set.');
  const response = await fetch('https://api.linear.app/graphql', {
    method: 'POST',
    headers: { Authorization: key, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  });
  const payload = await response.json();
  if (payload.errors) throw new Error(JSON.stringify(payload.errors));
  return payload.data;
}

async function findProject(reference) {
  const fields = 'id name url content';
  try {
    const { project } = await linear(`query($id:String!){ project(id:$id){ ${fields} } }`, { id: reference });
    if (project) return project;
  } catch {}
  const { projects } = await linear(
    `query($name:String!){ projects(filter:{ name:{ eqIgnoreCase:$name } }){ nodes { ${fields} } } }`,
    { name: reference },
  );
  if (projects.nodes.length !== 1) {
    throw new Error(`Expected one project named ${JSON.stringify(reference)}, found ${projects.nodes.length}.`);
  }
  return projects.nodes[0];
}

export async function run(arguments_) {
  const [command, reference, name, file] = arguments_;
  if (!reference || !['get', 'set'].includes(command)) {
    throw new Error('Usage: linear-block.mjs get <project> | set <project> <plan|pm> <file>');
  }
  const project = await findProject(reference);
  const content = project.content ?? '';
  if (command === 'get') {
    const blocks = Object.fromEntries(BLOCKS.map((block) => [block, readBlock(content, block)]));
    return { id: project.id, name: project.name, url: project.url, blocks };
  }
  if (!BLOCKS.includes(name) || !file) throw new Error('set needs a block (plan or pm) and a file.');
  const body = readFileSync(file, 'utf8');
  await linear('mutation($id:String!,$c:String!){ projectUpdate(id:$id, input:{ content:$c }){ success } }', {
    id: project.id,
    c: writeBlock(content, name, body),
  });
  const saved = await findProject(project.id);
  if (readBlock(saved.content ?? '', name) === null) throw new Error(`Linear did not keep the ${name} block.`);
  return { id: project.id, name: project.name, url: project.url, updated: name };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  run(process.argv.slice(2)).then(
    (result) => console.log(JSON.stringify(result, null, 2)),
    (error) => {
      console.error(error.message);
      process.exit(1);
    },
  );
}
