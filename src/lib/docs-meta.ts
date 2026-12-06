import { execFileSync } from 'node:child_process';
import { existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { docsRepo } from '../data/site';

const ROOT = process.cwd();

function toDate(value: string | Date | undefined): Date | null {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** Resolve last updated time from git last commit, then filesystem mtime. */
export function resolveDocUpdatedAt(filePath?: string): Date | null {
  const absolute = filePath
    ? path.isAbsolute(filePath)
      ? filePath
      : path.join(ROOT, filePath)
    : null;

  if (!absolute || !existsSync(absolute)) return null;

  try {
    const iso = execFileSync('git', ['log', '-1', '--format=%cI', '--', absolute], {
      cwd: ROOT,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    const fromGit = toDate(iso);
    if (fromGit) return fromGit;
  } catch {
    // not a git repo / no history
  }

  try {
    return statSync(absolute).mtime;
  } catch {
    return null;
  }
}

export function formatDocUpdatedAt(date: Date): string {
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

/** Build GitHub (or compatible) edit URL for a docs content file. */
export function buildDocEditUrl(filePath?: string): string | null {
  if (!docsRepo.editEnabled || !filePath || !docsRepo.url) return null;

  // Require a real repo root, e.g. https://github.com/org/repo — not just https://github.com/
  try {
    const parsed = new URL(docsRepo.url);
    const parts = parsed.pathname.replace(/\/+$/, '').split('/').filter(Boolean);
    if (parts.length < 2) return null;
  } catch {
    return null;
  }

  const relative = path.isAbsolute(filePath)
    ? path.relative(ROOT, filePath).replaceAll('\\', '/')
    : filePath.replaceAll('\\', '/');

  if (!relative || relative.startsWith('..')) return null;

  const base = docsRepo.url.replace(/\/$/, '');
  const branch = docsRepo.branch || 'main';
  return `${base}/edit/${branch}/${relative}`;
}
