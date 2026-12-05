import { load } from 'js-yaml';
import enRaw from '../data/content.en.yaml?raw';
import esRaw from '../data/content.es.yaml?raw';

export type Lang = 'en' | 'es';

export interface Metric {
  label: string;
  before: number;
  after: number;
  unit: string;
  better: 'up' | 'down';
  note?: string;
}
export interface Fact { value: string; label: string }
export interface DiagramNode { id: string; name: string; detail: string }
export interface ReplayStep { agent: string; text: string }
export interface Case {
  slug: string;
  client: string;
  period: string;
  title: string;
  role: string;
  summary: string;
  problem: string;
  built: string[];
  metrics: Metric[];
  facts: Fact[];
  stack: string[];
  diagram: DiagramNode[];
  replay: { prompt: string; steps: ReplayStep[] };
}
export interface Span {
  id: string;
  group: string;
  name: string;
  org: string;
  start: string;
  end: string;
  kind: 'education' | 'role' | 'engagement' | 'product';
  period?: string;
  detail: string;
  tags: string[];
  case?: string;
}
export interface Content {
  lang: Lang;
  meta: { title: string; description: string };
  ui: Record<string, string>;
  profile: {
    name: string; headline: string; tagline: string; intro: string; engagement: string;
    availability: string; location: string; email: string; linkedin: string; github: string; cv: string;
  };
  run: { spans: { id: string; name: string; ms: number; out: string }[]; answer: string };
  cases: Case[];
  spans: Span[];
  skills: { production: { id: string; name: string }[]; lighter: string[]; training: string[] };
  credentials: {
    education: { name: string; org: string; period: string }[];
    certifications: { name: string; period: string }[];
    languages: { name: string; level: string }[];
  };
}

const data: Record<Lang, Content> = {
  en: load(enRaw) as Content,
  es: load(esRaw) as Content,
};

export function content(lang: Lang): Content {
  return data[lang];
}

export const other = (lang: Lang): Lang => (lang === 'en' ? 'es' : 'en');
export const home = (lang: Lang) => (lang === 'en' ? '/' : '/es/');
export const caseUrl = (lang: Lang, slug: string) => `${lang === 'en' ? '' : '/es'}/work/${slug}/`;

const MONTHS: Record<Lang, string[]> = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sept', 'oct', 'nov', 'dic'],
};

/** "2024-06" → "Jun 2024"; "now" → "present". */
export function month(lang: Lang, ym: string): string {
  if (ym === 'now') return lang === 'en' ? 'present' : 'actualidad';
  const [y, m] = ym.split('-').map(Number);
  return `${MONTHS[lang][m - 1]} ${y}`;
}

export function spanPeriod(lang: Lang, s: Span): string {
  return s.period ?? `${month(lang, s.start)} – ${month(lang, s.end)}`;
}

/** Decimal years for placing bars on the trace axis. */
export function toYear(ym: string, now = new Date()): number {
  if (ym === 'now') return now.getFullYear() + now.getMonth() / 12;
  const [y, m] = ym.split('-').map(Number);
  return y + (m - 1) / 12;
}

const decimals = (n: number) => (String(n).split('.')[1] ?? '').length;

/** Locale number with a fixed number of decimals (0.70 stays 0.70 next to 0.92). */
export function num(lang: Lang, n: number, digits = decimals(n)): string {
  return new Intl.NumberFormat(lang === 'en' ? 'en-GB' : 'es-ES', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(n);
}

export function metricDigits(m: { before: number; after: number }): number {
  return Math.max(decimals(m.before), decimals(m.after));
}
