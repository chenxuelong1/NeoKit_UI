# 贡献指南

感谢你对 NeoKit UI 的关注！在提交代码前，请阅读以下约定。

## 环境准备

```bash
pnpm install
```

## 开发

```bash
# 启动 Playground（组件开发调试）
pnpm dev

# 运行测试
pnpm test

# 类型检查
pnpm type-check

# 代码检查
pnpm lint
```

## 生成新组件脚手架

```bash
pnpm gen <ComponentName> <category>
# 例如：pnpm gen DatePicker form
```

## 提交规范

Commit message 遵循 [Conventional Commits](https://www.conventionalcommits.org/)：

```
feat(select): support remote search
fix(button): correct loading state
```

更多细节见仓库根目录的 [CONTRIBUTING.md](https://github.com/neokit/ui)。
