# 使用说明

## 如何添加新文章

### 1. 创建Markdown文件

在 `content/` 目录下创建 `.md` 文件：

```
content/
├── posts/           # 博客文章
│   ├── my-post.md
│   └── another-post.md
├── notes/           # 笔记
│   ├── my-note.md
│   └── another-note.md
└── docs/            # 文档
    ├── guide.md
    └── tutorial.md
```

### 2. 文件格式

每个Markdown文件需要包含frontmatter（文件开头的YAML格式元数据）：

```markdown
---
title: "文章标题"
date: "2024-01-15"
category: "分类名称"
tags: ["标签1", "标签2", "标签3"]
excerpt: "文章摘要（可选）"
---

# 文章内容

这里是你的Markdown内容...

## 子标题

更多内容...
```

### 3. 必需字段

- `title`: 文章标题
- `date`: 发布日期（格式：YYYY-MM-DD）
- `category`: 分类名称
- `tags`: 标签数组

### 4. 可选字段

- `excerpt`: 文章摘要，如果不提供会自动从内容中截取

## 目录结构说明

- `content/posts/` - 存放博客文章
- `content/notes/` - 存放学习笔记
- `content/docs/` - 存放技术文档

## 侧边栏导航

侧边栏会自动显示 `content/` 目录下的文件层级结构：
- 📁 文件夹图标表示目录
- 📄 文件图标表示Markdown文件
- 点击文件夹可以展开/收起
- 点击文件可以直接查看文章

## 文章链接

文章URL格式：`/content/目录名/文件名`

例如：
- `content/posts/my-post.md` → `/content/posts/my-post`
- `content/notes/javascript-notes.md` → `/content/notes/javascript-notes`

## 示例文件

项目中已经包含了几个示例文件：

1. `content/posts/getting-started-with-react-hooks.md` - React Hooks教程
2. `content/posts/typescript-best-practices.md` - TypeScript最佳实践
3. `content/notes/javascript-async-patterns.md` - JavaScript异步模式
4. `content/docs/css-grid-guide.md` - CSS Grid指南

## 开发服务器

启动开发服务器：
```bash
npm run dev
```

访问：http://localhost:3000

## 构建生产版本

```bash
npm run build
npm start
```

## 注意事项

1. 文件名建议使用英文和连字符，避免空格和特殊字符
2. 确保frontmatter格式正确，使用YAML语法
3. 图片等静态资源可以放在 `public/` 目录下
4. 修改文件后，开发服务器会自动重新加载
