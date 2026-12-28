# NanoUI

轻量级 CSS 样式库：面板、表格、表单、按钮、栅格与间距工具类，Less 源码编译为单个 CSS（约 31KB），无 JS 依赖。

## 特性

- **小**：`main.min.css` 约 31KB，563 条规则，一个 `<link>` 引入
- **纯 CSS**：不绑定任何 JS 框架，可配 PHP/Java/Node 任意模板
- **高密度**：12px 基准字号、32px 控件、36px 表格行，适合数据型后台
- **语义色统一**：primary / success / info / warning / danger / dark / black 七套配色贯穿按钮、背景、文本

## 使用

```html
<link rel="stylesheet" href="dist/css/main.min.css">
```

图标按需另引，二者选其一：

```html
<link rel="stylesheet" href="dist/libs/font-awesome/font-awesome.min.css">
<link rel="stylesheet" href="dist/css/iconfont/iconfont.css">
```

打开 [index.html](index.html) 查看全部组件示例。

## 目录

```
dist/
├── css/
│   ├── extend/          Less 源码（按职责拆分）
│   └── main.min.css     编译产物
├── js/                  jQuery 与 sparkline（仅示例使用）
└── libs/                Font Awesome
index.html               组件示例页
```

## 模块

| 文件 | 内容 |
| --- | --- |
| `reset.less` | 全局清零、滚动条、焦点处理 |
| `base.less` | display / float / 宽高 / 背景 / 文本 / 字号工具类 |
| `grid.less` | 12 栅格（xs/sm/md/lg/xl）与 m- / p- 间距工具类 |
| `panel.less` | 面板、面板头部、工具条、Tab 面板 |
| `table.less` | 基本表格、边框、斑马纹、悬停 |
| `form.less` | 输入框、输入组、开关、复选、单选、分页 |
| `button.less` | 七色按钮、按钮组、图标按钮 |
| `typo.less` | 富文本排版 |
| `style.less` | 业务相关样式（导航、卡片、状态挂件等） |

## 开发

修改 `dist/css/extend/*.less`，由编辑器 Less 插件以 `main.min.less` 为入口编译出 `main.min.css`。后续建议接入 `lessc` + `postcss/autoprefixer`，让产物可复现。

## 浏览器

Chrome / Edge / Firefox / Safari 近期版本（依赖 `appearance`、`:focus-visible`、flex `gap`）。
