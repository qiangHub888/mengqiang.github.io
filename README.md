# H5 动态视觉静态页

这是一个可直接部署的 HTML5/CSS3/JavaScript 静态网站包。首屏使用 `assets/images/animated-scene.svg` 作为动态图片资源，SVG 内置轻量动画，页面通过 CSS 和 JavaScript 完成入场、触控响应、预加载与懒加载。

## 文件结构

```text
h5-dynamic-page/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   └── images/
│       ├── animated-scene.svg
│       └── lazy-detail.svg
└── README.md
```

## 功能说明

- HTML5 基础结构、SEO description、移动端 viewport、WebView 与 iOS PWA 相关 meta 标签。
- CSS3 响应式布局，适配常见手机、平板和桌面浏览器。
- 首屏动态图片使用 SVG 动画，资源体积小，加载速度快。
- `link rel="preload"` 优先加载首屏图片和样式。
- JavaScript 使用 `Image()` 预加载首屏图片，并使用 `IntersectionObserver` 对非首屏图片做懒加载。
- 支持 `prefers-reduced-motion`，在系统减少动态效果设置下自动降低动画。

## 本地预览

静态资源使用相对路径，可以直接打开 `index.html` 预览。若希望模拟线上环境，可在项目目录执行：

```bash
python3 -m http.server 8080
```

然后访问：

```text
http://localhost:8080
```

## 部署方式

将整个 `h5-dynamic-page` 目录上传到任意静态托管服务即可，例如 Nginx、Apache、对象存储静态网站、GitHub Pages、Vercel 或 Netlify。

## 浏览器兼容

页面面向 Chrome、Safari、Edge、微信内置浏览器等现代浏览器。`IntersectionObserver` 不可用时会自动回退为直接加载图片。
