# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

## [0.1.0] - 2025-10-16

- Initial Svelte 5 port (`useChatSubmit`, `chatSubmit` action)
- Added Vitest + @testing-library/svelte coverage for mode switching, IME guards, and shortcut labels
- Replaced the React demo with a Svelte Vite playground covering Rune and action usage
- Reworked build, lint, and packaging configuration for Svelte output (tsup, svelte-check, ESLint)
- Migrated API to Rune-friendly `configure` pattern backed by `createSubscriber`
- Updated tests and demo harnesses to Svelte `$state`/`$props` conventions
