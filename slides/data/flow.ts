/**
 * MiniMax-M4 架构拆解 · 右上角缩略航标（FlowMini）
 */

export type Tone = 'deploy' | 'request' | 'gpu' | 'branch' | 'config' | 'operator'

export interface FlowNodeDef {
  label: string
  tone: Tone
}

export const flowNodes = {
  overview: { label: '全景坐标', tone: 'deploy' },
  msa2:     { label: 'MSA2 对照', tone: 'operator' },
  storage:  { label: '前瞻与存储', tone: 'gpu' },
  moe:      { label: 'MoE 与路由', tone: 'config' },
} satisfies Record<string, FlowNodeDef>

export type FlowNodeKey = keyof typeof flowNodes

export interface MiniBox {
  x: number
  y: number
  w: number
  h: number
  tone?: Tone
  gray?: boolean
}

export const miniSize = { w: 1200, h: 150 } as const

export const miniBoxes = {
  overview: { x: 20,  y: 26, w: 236, h: 98, tone: 'deploy' },
  msa2:     { x: 328, y: 26, w: 236, h: 98, tone: 'operator' },
  storage:  { x: 636, y: 26, w: 236, h: 98, tone: 'gpu' },
  moe:      { x: 944, y: 26, w: 236, h: 98, tone: 'config' },
} satisfies Record<string, MiniBox>

export type MiniBoxKey = keyof typeof miniBoxes

export const miniEdges: { d: string; dashed?: boolean; loop?: boolean }[] = [
  { d: 'M256 75 H328' },
  { d: 'M564 75 H636' },
  { d: 'M872 75 H944' },
]

export const miniBoxOf: Record<FlowNodeKey, MiniBoxKey> = {
  overview: 'overview',
  msa2:     'msa2',
  storage:  'storage',
  moe:      'moe',
}
