# Svelte Port Plan & Requirements

## Background

- Upstream project: the React hook `useChatSubmit`.
- Goal: port the hook to Svelte 5, expose both a Rune-friendly helper and an action, and publish as an npm module.
- Target use cases: chat/comment textareas that need Enter vs. Shift+Enter switching and IME-safe submissions.

## Package Deliverables

- Package name: `use-chat-submit-svelte`.
- Supported runtime: Svelte 5+ (Rune API).
- Exports:
  - `useChatSubmit`: Rune-based controller.
  - `chatSubmit`: `<textarea use:chatSubmit={options}>` action.
  - Shared utilities (shortcut label helpers, user agent helpers).
- Type support: ship TypeScript declarations.
- Bundling: use `tsup` to emit ESM + d.ts, keep the bundle dependency-free and tree-shakeable.

## Functional Requirements

- Match the original key handling:
  - `mode: "mod-enter" | "enter"`.
  - `modKey: "auto" | "meta" | "ctrl"`.
  - Switch Enter / Shift+Enter / Cmd(Ctrl)+Enter behavior per mode.
- IME safety:
  - Guard with `KeyboardEvent.isComposing` and `compositionend`.
  - Never submit while composing.
- Additional options:
  - `onSubmit(value, ctx)`, `allowEmptySubmit`, `stopPropagation`, `enabled`, `shortcutHintLabelStyle`, `userAgentHint`.
- Svelte specifics:
  - Manage derived state (enabled flag, shortcut hints) through Rune-friendly APIs.
  - Actions must register listeners on mount and clean up on destroy/update.
  - Support SSR by allowing `userAgentHint` / `enabled` defaults without direct DOM access.
  - Provide a `triggerSubmit` equivalent for imperative use.

## Implementation Guidelines

- Listen to `keydown`, `keyup`, `compositionstart`, `compositionend`, and `blur`.
- Actions should implement `update`/`destroy` so option changes refresh listeners.
- Rune helper API: `const chat = useChatSubmit(); chat.configure(options);` exposing `textareaAction` and `triggerSubmit`.
- Centralize shared logic in plain TypeScript (`src/controller.ts`, `src/utils.ts`) to keep parity with the React behavior.
- Guard DOM access to avoid SSR crashes; fall back to hints until the client hydrates.
- Use `createSubscriber` (Svelte 5) to expose state without stores.

## Testing Strategy

- Unit tests: cover mode handling, IME guards, shortcut label formatting via Vitest.
- Component tests: use `@testing-library/svelte` against `<textarea>` interactions to assert submissions.
- Manual verification: update the Svelte demo and test Enter/mod-enter paths plus Japanese IME on real browsers.

## Documentation & Release Prep

- Rewrite README for the Svelte port (overview, usage, API, differences from React).
- Draft the first CHANGELOG entry (`v0.1.0`).
- Update `CONTRIBUTING.md` for Svelte workflow.
- Highlight license notices and credit the original author (`catnose99`).
- Prep npm publishing: ensure `package.json` has `name`, `version`, `exports`, `svelte`, `types`, `files`, build scripts, and a `prepublishOnly` gate.
- Optional: plan GitHub release notes or a blog post announcing the port.

## Communication

- Notify the original author about the fork and release plan (Issue/DM).
- Set up Issue templates to collect feedback after launch.

## Task Breakdown

1. Finalize core spec and API surface.
2. Update build/package config for Svelte.
3. Implement controller/action and shared utilities.
4. Configure tests and add unit + integration coverage.
5. Replace the demo with a Svelte playground and smoke test.
6. Revise documentation, license, and credits.
7. Run through npm publish dry run and prepare `npm publish`.
8. Announce to upstream/community and set up ongoing maintenance.
