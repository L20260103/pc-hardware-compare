# 落日坞 LUORI

澳洲 PC 硬件比价与电竞工具的前端演示站。简体中文界面，商品名保持英文。没有购物车，也没有结账。

价格、库存、九十天走势、帧数和改枪码都是浏览器里的模拟数据，页脚标有 **演示数据 / demo data**。

站点域名是 <https://luori.com.au/>。GitHub Pages 仍从 <https://l20260103.github.io/pc-hardware-compare/> 提供页面，仓库里没有配置自定义域名。

## 页面

1. 首页：降价、品类和各模块入口
2. 比价：筛选，以及 PCCG、Scorptec、Mwave、Umart、JB Hi-Fi 的报价
3. 走势：单件商品 90 天、历史最低、均价
4. 提醒：目标价和品类周报，存在 localStorage
5. 帧数：CPU + GPU + 分辨率 + 预设，八款游戏的估算
6. 装机：画廊、详情、按配置比价
7. 改枪码：三角洲行动 · 烽火地带，其他游戏分页预留

## 本地

```bash
npm install
npm run dev
```

开发地址是 `http://localhost:5173/pc-hardware-compare/`。路由用 hash，所以深链在 GitHub Pages 上不用额外的 404 重写。

```bash
npm run build
npm run preview
```

## 部署

`.github/workflows/pages.yml` 在推送到 `main` 时构建 `dist` 并交给 GitHub Pages。仓库 Pages 的 Source 需要选 **GitHub Actions**（Settings → Pages → Build and deployment → Source: GitHub Actions）。
