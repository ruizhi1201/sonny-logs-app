const GITHUB_TOKEN = process.env.GITHUB_TOKEN!;
const LOGS_REPO = process.env.LOGS_REPO || 'ruizhi1201/sonny-logs';
const API_BASE = 'https://api.github.com';

export interface GitHubFile {
  name: string;
  path: string;
  sha: string;
  size: number;
  url: string;
  download_url: string;
  type: string;
}

export interface LogEntry {
  date: string;         // YYYY-MM-DD
  displayDate: string;  // "March 23, 2026"
  filename: string;
  content: string;
  summary: string;
  projects: string[];
}

function githubHeaders() {
  return {
    Authorization: `token ${GITHUB_TOKEN}`,
    Accept: 'application/vnd.github.v3+json',
    'User-Agent': 'sonny-logs-app',
  };
}

export async function fetchLogFiles(): Promise<GitHubFile[]> {
  const res = await fetch(`${API_BASE}/repos/${LOGS_REPO}/contents/memory`, {
    headers: githubHeaders(),
    next: { revalidate: 3600 },
  });
  if (!res.ok) {
    console.error('Failed to fetch log files:', res.status, await res.text());
    return [];
  }
  const files: GitHubFile[] = await res.json();
  return files.filter((f) => f.name.endsWith('.md') && f.type === 'file');
}

export async function fetchFileContent(path: string): Promise<string> {
  const res = await fetch(`${API_BASE}/repos/${LOGS_REPO}/contents/${path}`, {
    headers: githubHeaders(),
    next: { revalidate: 3600 },
  });
  if (!res.ok) return '';
  const data = await res.json();
  // GitHub returns base64 encoded content
  const decoded = Buffer.from(data.content, 'base64').toString('utf-8');
  return decoded;
}

export async function fetchAllLogs(): Promise<LogEntry[]> {
  const files = await fetchLogFiles();
  const entries = await Promise.all(
    files.map(async (file) => {
      const content = await fetchFileContent(file.path);
      return parseLogFile(file.name, content);
    })
  );
  // Sort by date descending (newest first)
  return entries.sort((a, b) => b.date.localeCompare(a.date));
}

export function parseLogFile(filename: string, content: string): LogEntry {
  // Extract date from filename: 2026-03-23.md → 2026-03-23
  const dateMatch = filename.match(/^(\d{4}-\d{2}-\d{2})\.md$/);
  const date = dateMatch ? dateMatch[1] : filename.replace('.md', '');
  const displayDate = formatDate(date);

  const projects = extractProjects(content);
  const summary = extractSummary(content);

  return { date, displayDate, filename, content, summary, projects };
}

function formatDate(dateStr: string): string {
  const [year, month, day] = dateStr.split('-').map(Number);
  const d = new Date(year, month - 1, day);
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

function extractProjects(content: string): string[] {
  const projects: Set<string> = new Set();
  const lower = content.toLowerCase();

  // Match "## Project: XYZ" headers
  const projectHeaders = content.match(/##\s+Project:\s+(.+)/gi);
  if (projectHeaders) {
    projectHeaders.forEach((h) => {
      const name = h.replace(/##\s+Project:\s+/i, '').trim();
      projects.add(normalizeProject(name));
    });
  }

  // Keyword matching
  if (lower.includes('dayryz')) projects.add('Dayryz');
  if (lower.includes('nextsport')) projects.add('NextSport');
  if (lower.includes('paid ads') || lower.includes('meta ad') || lower.includes('utm') || lower.includes('campaign')) {
    projects.add('Paid Ads');
  }
  if (lower.includes('stripe') && !projects.has('Dayryz') && !projects.has('NextSport')) {
    projects.add('General');
  }
  if (lower.includes('swing') || lower.includes('baseball')) projects.add('NextSport');

  if (projects.size === 0) projects.add('General');

  return Array.from(projects);
}

function normalizeProject(name: string): string {
  const n = name.toLowerCase();
  if (n.includes('dayryz')) return 'Dayryz';
  if (n.includes('nextsport')) return 'NextSport';
  if (n.includes('paid ads')) return 'Paid Ads';
  return name;
}

function extractSummary(content: string): string {
  // Remove the title line, grab next meaningful content
  const lines = content.split('\n').filter((l) => l.trim());
  // Skip the H1 title
  const contentLines = lines.filter((l) => !l.startsWith('# '));
  const text = contentLines.slice(0, 5).join(' ').replace(/#+\s*/g, '').replace(/\*\*/g, '');
  return text.length > 200 ? text.slice(0, 200) + '...' : text;
}
