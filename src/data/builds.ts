import type { FpsCpuId, FpsGpuId } from './fps'

export type BuildTheme = 'sunset' | 'violet' | 'aqua' | 'ember'

export interface PcBuild {
  id: string
  name: string
  tagline: string
  author: string
  city: string
  partIds: string[]
  cpu: FpsCpuId
  gpu: FpsGpuId
  temps: { cpu: number; gpu: number; note: string }
  likes: number
  featured?: boolean
  theme: BuildTheme
}

export const BUILDS: PcBuild[] = [
  {
    id: 'sunset-flagship',
    name: '落日旗舰',
    tagline: '9950X3D 配 Astral 5080。悉尼橱窗里的那一台，玻璃上有一整片晚霞。',
    author: '港湾 Jack',
    city: '悉尼',
    featured: true,
    theme: 'sunset',
    cpu: '9950x3d',
    gpu: '5080',
    likes: 1860,
    temps: { cpu: 71, gpu: 66, note: '室温 24°C，赛博朋克光追半小时' },
    partIds: [
      '9950x3d',
      'x870e-hero',
      'astral-5080',
      'royal-96',
      '9100-4tb',
      'ryuo-iv-360',
      'thor-1200',
      'o11-evo-xl',
    ],
  },
  {
    id: 'sweet-1440',
    name: '1440p 甜点',
    tagline: '9800X3D 与 TUF 5070 Ti。把省下来的钱留给显示器，而不是供电相数。',
    author: '南区阿凯',
    city: '墨尔本',
    theme: 'violet',
    cpu: '9800x3d',
    gpu: '5070ti',
    likes: 940,
    temps: { cpu: 68, gpu: 70, note: '室温 22°C，无畏契约两小时' },
    partIds: ['9800x3d', 'b850-tomahawk', 'tuf-5070ti', 'z5-32', 'sn8100-2tb', 'lf3-360', 'rm1000x', 'north-xl'],
  },
  {
    id: 'raster-4k',
    name: '四千光栅',
    tagline: '5090 负责像素，9950X3D 负责不拖后腿。原生 4K 高画质是这台的工作。',
    author: '晚班小陈',
    city: '布里斯班',
    theme: 'ember',
    cpu: '9950x3d',
    gpu: '5090',
    likes: 1210,
    temps: { cpu: 74, gpu: 72, note: '室温 26°C，黑神话光追 40 分钟' },
    partIds: ['9950x3d', 'x870-elite', 'astral-5090', 'vengeance-64', '9100-4tb', 'ryuo-iv-360', 'thor-1200', 'h9-flow'],
  },
  {
    id: 'white-9070',
    name: '白盒 9070',
    tagline: 'Ultra 7 配 Sapphire Nitro+。安静，木纹面板，放在客厅也不突兀。',
    author: '白盒研究所',
    city: '阿德莱德',
    theme: 'aqua',
    cpu: '265k',
    gpu: '9070xt',
    likes: 388,
    temps: { cpu: 78, gpu: 69, note: '室温 23°C，风冷，Apex 一小时' },
    partIds: ['265k', 'z890-tomahawk', 'nitro-9070xt', 'z5-32', '9100-2tb', 'pa120', 'gx850', 'north-xl'],
  },
  {
    id: 'itx-weekend',
    name: '手提箱里的 2K',
    tagline: 'ITX、5070、9700X。周末塞进背包带到朋友家，插座一插就能开。',
    author: '箱内气象站',
    city: '珀斯',
    theme: 'violet',
    cpu: '9700x',
    gpu: '5070',
    likes: 512,
    temps: { cpu: 81, gpu: 73, note: '室温 25°C，小机箱，堡垒之夜' },
    partIds: ['9700x', 'b850i', 'pny-5070', 'z5-32', 'sn8100-2tb', 'pa120', 'gx850', 'nr200p'],
  },
  {
    id: 'stream-dual',
    name: '推流双修',
    tagline: '285K 扛直播和剪辑，Gaming Trio 5080 玩游戏。一边推流一边单排。',
    author: '双开阿宁',
    city: '堪培拉',
    theme: 'sunset',
    cpu: '285k',
    gpu: '5080',
    likes: 733,
    temps: { cpu: 70, gpu: 68, note: '室温 21°C，推流 1080p60 + 漫威争锋' },
    partIds: ['285k', 'z890-hero', 'msi-5080-trio', 'vengeance-64', 'sn8100-4tb', 'lf3-360', 'rm1000x', 'h9-flow'],
  },
]

export function getBuild(id: string) {
  return BUILDS.find((build) => build.id === id)
}
