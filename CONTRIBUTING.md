# Contributing to NeoKit UI

Thanks for your interest in contributing! Please read this guide before submitting a PR.

## Development Setup

```bash
# Clone and install
git clone https://github.com/neokit/ui.git
cd neokit-ui
pnpm install

# Start dev playground
pnpm dev

# Run tests
pnpm test

# Run lint
pnpm lint
```

## Project Structure

See [architecture.md](./architecture.md) for the full architecture overview.

## Commit Convention

We use [Conventional Commits](https://www.conventionalcommits.org/):

```
feat(button): add loading state
fix(table): correct sorting for null values
docs(modal): add nesting example
```

## Pull Request Checklist

- [ ] Tests pass (`pnpm test`)
- [ ] Type check passes (`pnpm type-check`)
- [ ] Lint passes (`pnpm lint`)
- [ ] Component follows [development checklist](./architecture.md#92-组件开发-checklist)
- [ ] Changeset added (`pnpm changeset`)

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
