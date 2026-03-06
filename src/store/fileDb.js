const fs = require('fs/promises');
const path = require('path');
const crypto = require('crypto');

const DEFAULT_DB_PATH = path.join(__dirname, '../../data/db.json');

function getDbPath() {
  return process.env.FILE_DB_PATH || DEFAULT_DB_PATH;
}

async function readDb() {
  const dbPath = getDbPath();
  const raw = await fs.readFile(dbPath, 'utf8');
  const parsed = JSON.parse(raw);

  return {
    projects: Array.isArray(parsed.projects) ? parsed.projects : [],
    skills: Array.isArray(parsed.skills) ? parsed.skills : [],
    contacts: Array.isArray(parsed.contacts) ? parsed.contacts : [],
  };
}

async function writeDb(db) {
  const dbPath = getDbPath();
  await fs.mkdir(path.dirname(dbPath), { recursive: true });
  await fs.writeFile(dbPath, JSON.stringify(db, null, 2), 'utf8');
}

function newId() {
  return crypto.randomUUID();
}

function nowIso() {
  return new Date().toISOString();
}

async function list(collection) {
  const db = await readDb();
  return db[collection];
}

async function getById(collection, id) {
  const items = await list(collection);
  return items.find((x) => x.id === id) || null;
}

async function create(collection, data) {
  const db = await readDb();

  const item = {
    id: newId(),
    ...data,
    createdAt: nowIso(),
    updatedAt: nowIso(),
  };

  db[collection].unshift(item);
  await writeDb(db);
  return item;
}

async function update(collection, id, data) {
  const db = await readDb();
  const idx = db[collection].findIndex((x) => x.id === id);
  if (idx === -1) return null;

  const existing = db[collection][idx];
  const updated = {
    ...existing,
    ...data,
    id: existing.id,
    updatedAt: nowIso(),
  };

  db[collection][idx] = updated;
  await writeDb(db);
  return updated;
}

async function remove(collection, id) {
  const db = await readDb();
  const before = db[collection].length;
  db[collection] = db[collection].filter((x) => x.id !== id);
  if (db[collection].length === before) return false;
  await writeDb(db);
  return true;
}

module.exports = {
  list,
  getById,
  create,
  update,
  remove,
};
