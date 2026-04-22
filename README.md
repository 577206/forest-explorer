# 🌲 Forest Explorer — 像素风森林探索沙盒游戏

一款运行在浏览器端的像素风格 2D 沙盒探索游戏，使用 React + TypeScript + Vite 构建，无需安装任何客户端。

## 🎮 游戏特色

- **程序化地图生成** — 每局随机生成森林地形，包含树木、河流、洞穴、营地等元素
- **像素风视觉** — 复古 16×16 像素美术风格，支持昼夜光照切换
- **探索 & 收集** — 砍树、采矿、拾取道具，积累资源解锁新区域
- **动态天气系统** — 晴天 / 雨天 / 雾天随机切换，影响能见度与移动速度
- **AI Coding 辅助开发** — 借助 Gemini AI 实时生成关卡事件与 NPC 对话

## 🛠 技术栈

| 层级 | 技术 |
|------|------|
| 前端框架 | React 18 + TypeScript |
| 构建工具 | Vite |
| 渲染引擎 | Canvas API |
| AI 集成 | Gemini API（关卡事件生成） |
| 部署 | GitHub Pages |

## 🚀 本地运行

**环境要求：** Node.js 18+

```bash
# 安装依赖
npm install

# 配置 Gemini API Key
cp .env.example .env.local
# 编辑 .env.local，填入你的 GEMINI_API_KEY

# 启动开发服务器
npm run dev
```

浏览器访问 `http://localhost:5173` 即可开始游戏。

## 🎯 操作说明

| 按键 | 功能 |
|------|------|
| `WASD` / 方向键 | 移动角色 |
| `E` | 与物体交互 / 拾取 |
| `F` | 砍树 / 采集 |
| `Tab` | 打开背包 |
| `M` | 查看地图 |

## 📁 项目结构

```
forest-explorer/
├── src/
│   ├── App.tsx          # 主游戏逻辑
│   ├── main.tsx         # 入口
│   └── index.css        # 全局样式
├── index.html
├── vite.config.ts
└── package.json
```

## 📄 License

MIT © 2025 ZengYuanxi
