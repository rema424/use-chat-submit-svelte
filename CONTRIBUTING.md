# Contributing

Thanks for taking the time to improve **use-chat-submit-svelte**! This fork adapts the original React hook to Svelte 5, so pull requests and issues that focus on the Svelte runtime are very welcome.

## Getting Started

```bash
pnpm install
```

## Development Workflow

- `pnpm dev` – Run the Svelte demo (Vite) at `demo/` for manual testing
- `pnpm build` – Build the library with `tsup` (outputs to `dist/`)
- `pnpm lint` – Lint the project with ESLint + Prettier
- `pnpm check` – Type-check with `svelte-check`
- `pnpm test` – Run Vitest with @testing-library/svelte

The demo imports from `src/` via the `@lib` alias. When touching behavior or types, please update tests alongside the implementation.

## Release Process (Maintainers)

1. `pnpm lint && pnpm check && pnpm test && pnpm build`
2. `npm version <patch|minor|major>`
3. `pnpm publish --access public`
4. Update the changelog and draft a GitHub Release
5. Notify the original author (see `docs/release-checklist.md`)

## License

This project is licensed under [MIT](LICENSE). Please keep the original React implementation credits intact.
