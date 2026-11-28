import { STORE_IDS } from './stores'
import type { Offer, Product, Stock, StoreId } from './types'

export const PRICE_CHECKED = '2026-11-28'

const VERIFIED: Record<string, Partial<Record<StoreId, [number, Exclude<Stock, 'unknown'>]>>> = {
  'astral-5090': { pccg: [14999, 'out'] },
  'tuf-5090': { pccg: [13999, 'out'] },
  'astral-5080': { pccg: [3599, 'out'] },
  'msi-5080-trio': { pccg: [3599, 'out'] },
  'tuf-5070ti': { pccg: [2499, 'in'] },
  'zotac-5070ti': { pccg: [2199, 'in'] },
  '9950x3d': { pccg: [939, 'in'] },
  '9800x3d': { pccg: [609, 'in'] },
}

function offersFor(id: string): Offer[] {
  return STORE_IDS.map((store) => {
    const hit = VERIFIED[id]?.[store]
    if (!hit) return { store, price: null, stock: 'unknown' }
    return { store, price: hit[0], stock: hit[1] }
  })
}

const CATALOG: Omit<Product, 'offers'>[] = [
  {
    id: 'astral-5090',
    name: 'ASUS ROG Astral GeForce RTX 5090 OC Edition 32GB',
    brand: 'ASUS',
    category: 'gpu',
    hotDeal: true,
    highlights: ['32GB GDDR7', '512-bit', 'DLSS 4', 'PCIe 5.0'],
    summary: '四槽旗舰。澳区现货仍紧，店与店之间常常差出几百澳元。',
  },
  {
    id: 'tuf-5090',
    name: 'ASUS TUF Gaming GeForce RTX 5090 OC 32GB',
    brand: 'ASUS',
    category: 'gpu',
    highlights: ['32GB GDDR7', 'OC', '金属背板', 'DLSS 4'],
    summary: '同核心更收敛的外壳，价格通常比 Astral 低一截。',
  },
  {
    id: 'astral-5080',
    name: 'ASUS ROG Astral GeForce RTX 5080 OC 16GB',
    brand: 'ASUS',
    category: 'gpu',
    hotDeal: true,
    highlights: ['16GB GDDR7', '256-bit', 'DLSS 4', 'OC'],
    summary: '橱窗机上的那张卡。2K 光追很从容，4K 高画质也能打。',
  },
  {
    id: 'msi-5080-trio',
    name: 'MSI GeForce RTX 5080 Gaming Trio OC 16GB',
    brand: 'MSI',
    category: 'gpu',
    hotDeal: true,
    highlights: ['16GB GDDR7', 'Tri Frozr', 'Boost 2700MHz', 'DLSS 4'],
    summary: '5080 里更愿意讲价的一张，三风扇，安静。',
  },
  {
    id: 'tuf-5070ti',
    name: 'ASUS TUF Gaming GeForce RTX 5070 Ti OC 16GB',
    brand: 'ASUS',
    category: 'gpu',
    hotDeal: true,
    highlights: ['16GB GDDR7', '256-bit', 'DLSS 4', 'TUF'],
    summary: '1440p 的甜区。Scorptec 这条线经常比大卖场低一截。',
  },
  {
    id: 'zotac-5070ti',
    name: 'ZOTAC Gaming GeForce RTX 5070 Ti Solid Core OC 16GB',
    brand: 'ZOTAC',
    category: 'gpu',
    highlights: ['16GB GDDR7', 'Solid Core', 'SFF 友好', 'DLSS 4'],
    summary: '5070 Ti 里更紧凑的版本，适合不想让机箱变成暖气片的人。',
  },
  {
    id: 'pny-5070',
    name: 'PNY GeForce RTX 5070 OC 12GB',
    brand: 'PNY',
    category: 'gpu',
    highlights: ['12GB GDDR7', 'DLSS 4', '三风扇', 'PCIe 5.0'],
    summary: '主流 2K。光追开高要看超分，光栅很舒服。',
  },
  {
    id: 'nitro-9070xt',
    name: 'Sapphire Nitro+ Radeon RX 9070 XT 16GB',
    brand: 'Sapphire',
    category: 'gpu',
    hotDeal: true,
    highlights: ['16GB GDDR6', 'FSR 4', 'Nitro+', '三风扇'],
    summary: 'A 卡这代的门面。光栅帧数接近 5070 Ti，店保也长。',
  },
  {
    id: '9950x3d',
    name: 'AMD Ryzen 9 9950X3D',
    brand: 'AMD',
    category: 'cpu',
    hotDeal: true,
    highlights: ['16 核 32 线程', 'Boost 5.7GHz', '128MB L3', 'AM5 · 170W'],
    summary: '游戏和剪辑都站得住的旗舰。澳区最低价经常贴着九百出头。',
  },
  {
    id: '9800x3d',
    name: 'AMD Ryzen 7 9800X3D',
    brand: 'AMD',
    category: 'cpu',
    hotDeal: true,
    highlights: ['8 核 16 线程', 'Boost 5.2GHz', '96MB L3', 'AM5 · 120W'],
    summary: '纯游戏几乎是默认答案。促销时会掉到六百出头。',
  },
  {
    id: '9700x',
    name: 'AMD Ryzen 7 9700X',
    brand: 'AMD',
    category: 'cpu',
    highlights: ['8 核 16 线程', 'Boost 5.5GHz', '65W', 'AM5'],
    summary: '不追 X3D 的时候，这颗更凉，也更好塞进小机箱。',
  },
  {
    id: '285k',
    name: 'Intel Core Ultra 9 285K',
    brand: 'Intel',
    category: 'cpu',
    highlights: ['8P+16E', 'Boost 5.7GHz', 'LGA1851', '核显'],
    summary: '直播、编译和游戏一起做的时候，Ultra 9 的多线程很能打。',
  },
  {
    id: '265k',
    name: 'Intel Core Ultra 7 265K',
    brand: 'Intel',
    category: 'cpu',
    highlights: ['Arrow Lake', 'Boost 5.5GHz', 'LGA1851', '核显'],
    summary: 'Ultra 7 的价格更像一张入场券，配 9070 XT 很均衡。',
  },
  {
    id: 'royal-96',
    name: 'G.Skill Trident Z5 Royal 96GB (2x48GB) DDR5-6000 CL30',
    brand: 'G.Skill',
    category: 'ram',
    hotDeal: true,
    highlights: ['2x48GB', 'DDR5-6000', 'CL30', 'EXPO'],
    summary: '金银马甲的 96GB。剪 4K 素材和开一堆 Chrome 都不用看任务管理器。',
  },
  {
    id: 'z5-32',
    name: 'G.Skill Trident Z5 RGB 32GB (2x16GB) DDR5-6000 CL30',
    brand: 'G.Skill',
    category: 'ram',
    hotDeal: true,
    highlights: ['2x16GB', 'DDR5-6000', 'CL30', 'RGB'],
    summary: 'AM5 的默契条。时序好看，灯也不吵。',
  },
  {
    id: 'vengeance-64',
    name: 'Corsair Vengeance RGB 64GB (2x32GB) DDR5-6400 CL32',
    brand: 'Corsair',
    category: 'ram',
    highlights: ['2x32GB', 'DDR5-6400', 'CL32', 'RGB'],
    summary: '要容量又想要频率时的中间档，Intel 平台更愿意吃满 6400。',
  },
  {
    id: '9100-4tb',
    name: 'Samsung 9100 PRO 4TB PCIe 5.0 NVMe',
    brand: 'Samsung',
    category: 'ssd',
    highlights: ['4TB', 'PCIe 5.0', 'NVMe', '散热片可选'],
    summary: '系统、素材和游戏库放同一块盘。顺序读已经不是瓶颈。',
  },
  {
    id: '9100-2tb',
    name: 'Samsung 9100 PRO 2TB PCIe 5.0 NVMe',
    brand: 'Samsung',
    category: 'ssd',
    hotDeal: true,
    highlights: ['2TB', 'PCIe 5.0', 'NVMe'],
    summary: '大多数人够用的容量。促销价经常从五百出头开始。',
  },
  {
    id: 'sn8100-2tb',
    name: 'WD_BLACK SN8100 2TB PCIe 5.0 NVMe',
    brand: 'Western Digital',
    category: 'ssd',
    hotDeal: true,
    highlights: ['2TB', 'PCIe 5.0', '游戏向'],
    summary: '和 9100 PRO 对打的那块黑盘。Mwave 这边有时更低。',
  },
  {
    id: 'sn8100-4tb',
    name: 'WD_BLACK SN8100 4TB PCIe 5.0 NVMe',
    brand: 'Western Digital',
    category: 'ssd',
    highlights: ['4TB', 'PCIe 5.0', 'NVMe'],
    summary: '大容量游戏库。装完《黑神话》和《赛博朋克》还有空位。',
  },
  {
    id: 'x870e-hero',
    name: 'ASUS ROG Crosshair X870E Hero',
    brand: 'ASUS',
    category: 'board',
    highlights: ['X870E', 'AM5', 'Wi-Fi 7', '5GbE'],
    summary: '旗舰 AM5。供电余量够 9950X3D 长时间烤。',
  },
  {
    id: 'b850-tomahawk',
    name: 'MSI MAG B850 Tomahawk WiFi',
    brand: 'MSI',
    category: 'board',
    highlights: ['B850', 'AM5', 'Wi-Fi', '四槽 DDR5'],
    summary: '甜品 AM5 主板。该有的 M.2 和网卡都在。',
  },
  {
    id: 'x870-elite',
    name: 'Gigabyte X870 AORUS Elite WiFi7',
    brand: 'Gigabyte',
    category: 'board',
    highlights: ['X870', 'AM5', 'Wi-Fi 7', 'PCIe 5.0'],
    summary: '比 Hero 收敛，但显卡和第一根固态仍是满速。',
  },
  {
    id: 'b850i',
    name: 'ASRock B850I Lightning WiFi',
    brand: 'ASRock',
    category: 'board',
    highlights: ['Mini-ITX', 'B850', 'AM5', 'Wi-Fi'],
    summary: '小钢炮用的 ITX。供电够 9700X，也勉强喂得动 9800X3D。',
  },
  {
    id: 'z890-hero',
    name: 'ASUS ROG Maximus Z890 Hero',
    brand: 'ASUS',
    category: 'board',
    highlights: ['Z890', 'LGA1851', 'Wi-Fi 7', '超频'],
    summary: '给 285K 的旗舰板。接口豪华，价格也诚实。',
  },
  {
    id: 'z890-tomahawk',
    name: 'MSI MAG Z890 Tomahawk WiFi',
    brand: 'MSI',
    category: 'board',
    highlights: ['Z890', 'LGA1851', 'Wi-Fi', 'ATX'],
    summary: 'Ultra 7 的合理搭档，不用为用不到的灯付旗舰税。',
  },
  {
    id: 'ryuo-iv-360',
    name: 'ASUS ROG RYUO IV SLC 360',
    brand: 'ASUS',
    category: 'cooler',
    highlights: ['360mm', '冷头屏幕', 'AM5 / LGA1851'],
    summary: '冷头上那块小屏会报温度。旗舰机的面子和里子都顾上了。',
  },
  {
    id: 'lf3-360',
    name: 'ARCTIC Liquid Freezer III 360',
    brand: 'ARCTIC',
    category: 'cooler',
    hotDeal: true,
    highlights: ['360mm', '厚排', '静音风扇'],
    summary: '论把热量搬走，它经常比贵一倍的冷头更认真。',
  },
  {
    id: 'pa120',
    name: 'Thermalright Peerless Assassin 120 SE',
    brand: 'Thermalright',
    category: 'cooler',
    highlights: ['双塔', '双风扇', '全平台扣具'],
    summary: '几十澳元的风冷塔。65W 的 U 会很安静，170W 也能撑。',
  },
  {
    id: 'thor-1200',
    name: 'ASUS ROG Thor 1200W Platinum III',
    brand: 'ASUS',
    category: 'psu',
    highlights: ['1200W', 'Platinum', 'ATX 3.1', '侧透屏'],
    summary: '给 5090 或超频 5080 留余量。白金牌，醒着的时候几乎听不见。',
  },
  {
    id: 'rm1000x',
    name: 'Corsair RM1000x 1000W Gold ATX 3.1',
    brand: 'Corsair',
    category: 'psu',
    highlights: ['1000W', 'Gold', 'ATX 3.1', '全日系电容'],
    summary: '5080 平台的安全牌。线材软，走背线不打架。',
  },
  {
    id: 'gx850',
    name: 'Seasonic Focus GX-850 ATX 3.1',
    brand: 'Seasonic',
    category: 'psu',
    highlights: ['850W', 'Gold', 'ATX 3.1', '十年质保'],
    summary: '5070 / 9070 XT 足够。海韵的做工在这个价位很少失手。',
  },
  {
    id: 'o11-evo-xl',
    name: 'Lian Li O11 Dynamic EVO XL',
    brand: 'Lian Li',
    category: 'case',
    highlights: ['E-ATX', '双仓', '360 顶排', '钢化玻璃'],
    summary: '装得下 360 冷排和四槽显卡，理线空间也诚实。',
  },
  {
    id: 'north-xl',
    name: 'Fractal Design North XL',
    brand: 'Fractal',
    category: 'case',
    highlights: ['木条前面板', 'ATX', '网孔', '静音倾向'],
    summary: '放在客厅不那么像一台电脑。风道也干净。',
  },
  {
    id: 'h9-flow',
    name: 'NZXT H9 Flow',
    brand: 'NZXT',
    category: 'case',
    highlights: ['双仓', '全网孔', 'ATX', '竖装显卡位'],
    summary: '另一只海景房。进风比闷罐诚实，显卡温度会感谢你。',
  },
  {
    id: 'nr200p',
    name: 'Cooler Master NR200P V2',
    brand: 'Cooler Master',
    category: 'case',
    highlights: ['Mini-ITX', '钢玻侧板', 'SFX 电源'],
    summary: '能塞进双肩包的小机箱。长显卡要先量一下。',
  },
  {
    id: '4000d',
    name: 'Corsair 4000D Airflow',
    brand: 'Corsair',
    category: 'case',
    highlights: ['ATX', '网孔前面板', '走线空间'],
    summary: '中塔里的标准答案。不好看也不难看，风很大。',
  },
]

export const PRODUCTS: Product[] = CATALOG.map((item) => ({ ...item, offers: offersFor(item.id) }))

export function getProduct(id: string) {
  return PRODUCTS.find((product) => product.id === id)
}

export function brandsFor(category?: string) {
  const pool = category ? PRODUCTS.filter((product) => product.category === category) : PRODUCTS
  return [...new Set(pool.map((product) => product.brand))].sort((a, b) => a.localeCompare(b))
}

export function lowestOffer(product: Product) {
  return product.offers
    .filter((offer): offer is Offer & { price: number } => offer.price != null && (offer.stock === 'in' || offer.stock === 'low'))
    .slice()
    .sort((a, b) => a.price - b.price)[0]
}

export function lowestPrice(product: Product) {
  return lowestOffer(product)?.price ?? null
}
