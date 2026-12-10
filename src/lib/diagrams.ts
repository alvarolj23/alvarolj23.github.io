// Geometry of each case-study architecture. Text lives in the content YAML (diagram[].name/detail).
export interface Box { x: number; y: number; stack?: number }
export interface Layout {
  width: number;
  height: number;
  nodes: Record<string, Box>;
  edges: [from: string, to: string, style?: 'dashed'][];
}

export const NODE_W = 170;
export const NODE_H = 54;

export const layouts: Record<string, Layout> = {
  'azelis-questionnaire': {
    width: 780,
    height: 85,
    nodes: {
      excel: { x: 10, y: 14 },
      lookup: { x: 205, y: 14 },
      review: { x: 400, y: 14 },
      return: { x: 595, y: 14 },
    },
    edges: [['excel', 'lookup'], ['lookup', 'review'], ['review', 'return']],
  },
  'toyota-vlm': {
    width: 975,
    height: 245,
    nodes: {
      camera: { x: 10, y: 30 },
      perception: { x: 205, y: 30 },
      track: { x: 400, y: 30 },
      edge: { x: 595, y: 30 },
      actions: { x: 790, y: 30 },
      select: { x: 400, y: 150 },
      vlm: { x: 595, y: 150 },
    },
    edges: [
      ['camera', 'perception'],
      ['perception', 'track'],
      ['track', 'edge'],
      ['edge', 'actions'],
      ['track', 'select', 'dashed'],
      ['select', 'vlm', 'dashed'],
      ['vlm', 'edge', 'dashed'],
    ],
  },
  'toyota-dealership': {
    width: 780,
    height: 225,
    nodes: {
      question: { x: 10, y: 20 },
      planner: { x: 205, y: 20 },
      approval: { x: 400, y: 20 },
      executor: { x: 595, y: 20 },
      retrieval: { x: 595, y: 155 },
      analyst: { x: 400, y: 155 },
      chart: { x: 205, y: 155 },
      synthesis: { x: 10, y: 155 },
    },
    edges: [
      ['question', 'planner'],
      ['planner', 'approval'],
      ['approval', 'executor'],
      ['executor', 'retrieval'],
      ['retrieval', 'analyst'],
      ['analyst', 'chart'],
      ['chart', 'synthesis'],
    ],
  },
  'azelis-formulation': {
    width: 780,
    height: 340,
    nodes: {
      input: { x: 10, y: 140 },
      router: { x: 205, y: 140 },
      extract: { x: 400, y: 140 },
      search: { x: 595, y: 140 },
      tds: { x: 595, y: 265, stack: 3 },
      answer: { x: 400, y: 265 },
      index: { x: 595, y: 15 },
    },
    edges: [
      ['input', 'router'],
      ['router', 'extract'],
      ['extract', 'search'],
      ['search', 'tds'],
      ['tds', 'answer'],
      ['index', 'search', 'dashed'],
    ],
  },
  coach: {
    width: 780,
    height: 340,
    nodes: {
      message: { x: 10, y: 140 },
      router: { x: 205, y: 140 },
      specialists: { x: 400, y: 140, stack: 4 },
      tools: { x: 400, y: 15 },
      critic: { x: 595, y: 140 },
      reply: { x: 595, y: 265 },
      memory: { x: 400, y: 265 },
    },
    edges: [
      ['message', 'router'],
      ['router', 'specialists'],
      ['specialists', 'tools', 'dashed'],
      ['specialists', 'critic'],
      ['critic', 'reply'],
      ['critic', 'memory', 'dashed'],
    ],
  },
};

/** Path between two boxes: horizontal when they sit side by side, vertical otherwise. */
export function edgePath(a: Box, b: Box, w = NODE_W, h = NODE_H): string {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  if (Math.abs(dx) >= Math.abs(dy)) {
    const sx = dx > 0 ? a.x + w : a.x;
    const tx = dx > 0 ? b.x : b.x + w;
    const sy = a.y + h / 2;
    const ty = b.y + h / 2;
    const mx = (sx + tx) / 2;
    return `M${sx},${sy} C${mx},${sy} ${mx},${ty} ${tx},${ty}`;
  }
  const sx = a.x + w / 2;
  const tx = b.x + w / 2;
  const sy = dy > 0 ? a.y + h : a.y;
  const ty = dy > 0 ? b.y : b.y + h;
  const my = (sy + ty) / 2;
  return `M${sx},${sy} C${sx},${my} ${tx},${my} ${tx},${ty}`;
}
