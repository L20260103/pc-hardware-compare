export type FpsCpuId = '9950x3d' | '9800x3d' | '9700x' | '285k' | '265k'
export type FpsGpuId = '5090' | '5080' | '5070ti' | '5070' | '9070xt'
export type Resolution = '1080p' | '1440p' | '4k'
export type Preset = 'low' | 'medium' | 'high' | 'ultra' | 'rt'

export interface FpsGame {
  id: string
  en: string
  zh: string
  base: number
  cpu: number
  rt: number
  lowRatio: number
}

export const FPS_CPUS: { id: FpsCpuId; name: string; boost: number }[] = [
  { id: '9950x3d', name: 'Ryzen 9 9950X3D', boost: 1.03 },
  { id: '9800x3d', name: 'Ryzen 7 9800X3D', boost: 1 },
  { id: '9700x', name: 'Ryzen 7 9700X', boost: 0.88 },
  { id: '285k', name: 'Core Ultra 9 285K', boost: 0.91 },
  { id: '265k', name: 'Core Ultra 7 265K', boost: 0.82 },
]

export const FPS_GPUS: { id: FpsGpuId; name: string; scale: number }[] = [
  { id: '5090', name: 'GeForce RTX 5090', scale: 1.38 },
  { id: '5080', name: 'GeForce RTX 5080', scale: 1 },
  { id: '5070ti', name: 'GeForce RTX 5070 Ti', scale: 0.84 },
  { id: '5070', name: 'GeForce RTX 5070', scale: 0.7 },
  { id: '9070xt', name: 'Radeon RX 9070 XT', scale: 0.86 },
]

export const RESOLUTIONS: { id: Resolution; label: string }[] = [
  { id: '1080p', label: '1080p' },
  { id: '1440p', label: '1440p' },
  { id: '4k', label: '4K' },
]

export const PRESETS: { id: Preset; label: string }[] = [
  { id: 'low', label: '低' },
  { id: 'medium', label: '中' },
  { id: 'high', label: '高' },
  { id: 'ultra', label: '超高' },
  { id: 'rt', label: '光追' },
]

export const GAMES: FpsGame[] = [
  { id: 'cyberpunk', en: 'Cyberpunk 2077', zh: '赛博朋克 2077', base: 112, cpu: 0.35, rt: 0.84, lowRatio: 0.74 },
  { id: 'wukong', en: 'Black Myth: Wukong', zh: '黑神话：悟空', base: 98, cpu: 0.3, rt: 0.8, lowRatio: 0.72 },
  { id: 'delta', en: 'Delta Force', zh: '三角洲行动', base: 176, cpu: 0.62, rt: 0.84, lowRatio: 0.78 },
  { id: 'cs2', en: 'Counter-Strike 2', zh: 'CS2', base: 360, cpu: 1, rt: 0.9, lowRatio: 0.7 },
  { id: 'valorant', en: 'Valorant', zh: '无畏契约', base: 460, cpu: 1, rt: 0.92, lowRatio: 0.76 },
  { id: 'fortnite', en: 'Fortnite', zh: '堡垒之夜', base: 205, cpu: 0.7, rt: 0.7, lowRatio: 0.73 },
  { id: 'apex', en: 'Apex Legends', zh: 'Apex 英雄', base: 224, cpu: 0.78, rt: 0.88, lowRatio: 0.75 },
  { id: 'rivals', en: 'Marvel Rivals', zh: '漫威争锋', base: 168, cpu: 0.55, rt: 0.72, lowRatio: 0.73 },
]

const RES_SCALE: Record<Resolution, number> = { '1080p': 1.4, '1440p': 1, '4k': 0.6 }
const RES_CPU: Record<Resolution, number> = { '1080p': 1, '1440p': 0.5, '4k': 0.16 }
const PRESET_SCALE: Record<Exclude<Preset, 'rt'>, number> = {
  low: 1.48,
  medium: 1.22,
  high: 1,
  ultra: 0.78,
}

export interface FpsQuery {
  cpu: FpsCpuId
  gpu: FpsGpuId
  resolution: Resolution
  preset: Preset
}

export interface FpsResult {
  game: FpsGame
  avg: number
  low: number
}

export function estimateFps(query: FpsQuery): FpsResult[] {
  const cpu = FPS_CPUS.find((item) => item.id === query.cpu) ?? FPS_CPUS[1]
  const gpu = FPS_GPUS.find((item) => item.id === query.gpu) ?? FPS_GPUS[1]
  return GAMES.map((game) => {
    const presetScale = query.preset === 'rt' ? game.rt : PRESET_SCALE[query.preset]
    const influence = RES_CPU[query.resolution] * (0.4 + game.cpu * 0.6)
    const cpuFactor = 1 + (cpu.boost - 1) * influence
    const avg = Math.max(24, Math.round(game.base * gpu.scale * RES_SCALE[query.resolution] * presetScale * cpuFactor))
    const low = Math.max(20, Math.round(avg * game.lowRatio))
    return { game, avg, low }
  })
}

export function fpsTone(avg: number) {
  if (avg >= 144) return 'great'
  if (avg >= 60) return 'ok'
  return 'low'
}
