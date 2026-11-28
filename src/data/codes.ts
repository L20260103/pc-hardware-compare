export type CodeServer = '国服' | '国际服'
export type CodePurpose = '守门' | '突击' | '狙击' | '支援' | '跑刀'

export interface WeaponCode {
  id: string
  weapon: string
  purpose: CodePurpose
  server: CodeServer
  cost: number
  author: string
  likes: number
  code: string
  note: string
}

export const CODE_PURPOSES: CodePurpose[] = ['守门', '突击', '狙击', '支援', '跑刀']
export const CODE_SERVERS: CodeServer[] = ['国服', '国际服']

export const CODE_TABS = [
  { id: 'delta', label: '三角洲行动', sub: '烽火地带', ready: true },
  { id: 'cs2', label: 'CS2', sub: '栏目预留', ready: false },
  { id: 'valorant', label: 'Valorant', sub: '栏目预留', ready: false },
  { id: 'rivals', label: 'Marvel Rivals', sub: '栏目预留', ready: false },
  { id: 'fortnite', label: 'Fortnite', sub: '栏目预留', ready: false },
] as const

export const WEAPON_CODES: WeaponCode[] = [
  {
    id: 'df-01',
    weapon: 'M4A1',
    purpose: '突击',
    server: '国服',
    cost: 186000,
    author: '港湾 Jack',
    likes: 2401,
    code: 'DEMO-HZ-M4A1-A7K2-9QXM',
    note: '中距离压枪，红点，演示占位',
  },
  {
    id: 'df-02',
    weapon: 'M4A1',
    purpose: '守门',
    server: '国际服',
    cost: 242000,
    author: '码头阿宁',
    likes: 988,
    code: 'DEMO-HZ-M4A1-GATE-4PLR',
    note: '架点稳，垂直握把，演示占位',
  },
  {
    id: 'df-03',
    weapon: 'AKM',
    purpose: '突击',
    server: '国服',
    cost: 164000,
    author: '南区阿凯',
    likes: 1330,
    code: 'DEMO-HZ-AKM-PUSH-88KD',
    note: '近中距离，补偿器，演示占位',
  },
  {
    id: 'df-04',
    weapon: 'Vector',
    purpose: '跑刀',
    server: '国服',
    cost: 96000,
    author: '轻装小满',
    likes: 1755,
    code: 'DEMO-HZ-VEC-RUN-22LF',
    note: '便宜冲锋，打完就撤，演示占位',
  },
  {
    id: 'df-05',
    weapon: 'Vector',
    purpose: '突击',
    server: '国际服',
    cost: 151000,
    author: 'Harbour Lin',
    likes: 640,
    code: 'DEMO-HZ-VEC-CQB-INTL',
    note: '室内清点，激光，演示占位',
  },
  {
    id: 'df-06',
    weapon: 'AWM',
    purpose: '狙击',
    server: '国服',
    cost: 468000,
    author: '楼顶老周',
    likes: 2104,
    code: 'DEMO-HZ-AWM-LONG-7NHT',
    note: '超远距，八倍，贵，演示占位',
  },
  {
    id: 'df-07',
    weapon: 'SR-25',
    purpose: '狙击',
    server: '国际服',
    cost: 327000,
    author: 'Ridge May',
    likes: 812,
    code: 'DEMO-HZ-SR25-DMR-Q3W1',
    note: '半自动精确，演示占位',
  },
  {
    id: 'df-08',
    weapon: 'MP5',
    purpose: '支援',
    server: '国服',
    cost: 128000,
    author: '医护不喝水',
    likes: 701,
    code: 'DEMO-HZ-MP5-SUP-66AA',
    note: '跟队压人，消音，演示占位',
  },
  {
    id: 'df-09',
    weapon: 'AUG',
    purpose: '守门',
    server: '国服',
    cost: 219000,
    author: '仓门口',
    likes: 1544,
    code: 'DEMO-HZ-AUG-HOLD-1ZXC',
    note: '点射稳，中倍镜，演示占位',
  },
  {
    id: 'df-10',
    weapon: 'PKM',
    purpose: '支援',
    server: '国际服',
    cost: 275000,
    author: 'Suppressive',
    likes: 433,
    code: 'DEMO-HZ-PKM-BELT-INTL',
    note: '封烟以后扫射，演示占位',
  },
  {
    id: 'df-11',
    weapon: 'QBZ-191',
    purpose: '突击',
    server: '国服',
    cost: 173000,
    author: '北岸小吴',
    likes: 1190,
    code: 'DEMO-HZ-QBZ-RUSH-5M2P',
    note: '全面手感，演示占位',
  },
  {
    id: 'df-12',
    weapon: 'P90',
    purpose: '跑刀',
    server: '国际服',
    cost: 88000,
    author: 'Budget Run',
    likes: 956,
    code: 'DEMO-HZ-P90-CHEAP-0E0E',
    note: '失败也不可惜，演示占位',
  },
  {
    id: 'df-13',
    weapon: 'M14',
    purpose: '狙击',
    server: '国服',
    cost: 298000,
    author: '桥对面',
    likes: 677,
    code: 'DEMO-HZ-M14-MARK-44TR',
    note: '中远单点，演示占位',
  },
  {
    id: 'df-14',
    weapon: 'MP7',
    purpose: '守门',
    server: '国服',
    cost: 141000,
    author: '港湾 Jack',
    likes: 834,
    code: 'DEMO-HZ-MP7-DOOR-K9Q2',
    note: '窄道封门，演示占位',
  },
]

export const CODE_WEAPONS = [...new Set(WEAPON_CODES.map((item) => item.weapon))]
