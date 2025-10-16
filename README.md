<h1 align="center">
use-chat-submit-svelte
</h1>

<div align="center">
  <img src="demo.gif" alt="Svelte chat textarea demo" width="520" />
</div>

A Svelte 5 runtime companion for IME-safe chat style textareas. This fork ports the original React hook [catnose99/use-chat-submit](https://github.com/catnose99/use-chat-submit) while keeping the same ergonomics: reliable Enter/Shift+Enter/Cmd(Ctrl)+Enter handling, guard rails for IME composition, and shortcut hints ready for your UI.

> Looking for the React version? Head over to the [original repository](https://github.com/catnose99/use-chat-submit).

## Features

- Switch submit and line-break keys between `enter` and `mod-enter` modes, just like the original hook
- IME-safe: never submits while `KeyboardEvent.isComposing` is true or during the post-composition keyup
- Works with both Rune-based state (`useChatSubmit`) and template syntax via the `chatSubmit` action
- Zero runtime dependencies, tree-shakeable output, and platform-aware shortcut labels
- Targets Svelte 5+ (Rune API) while staying SSR friendly through `userAgentHint`

## Installation

```bash
pnpm add use-chat-submit-svelte
# or
npm i use-chat-submit-svelte
# or
yarn add use-chat-submit-svelte
```

## Quick Start

### useChatSubmit (Rune API)

```svelte
<script lang="ts">
  import { useChatSubmit, type ChatSubmitOptions, type SubmitMode } from "use-chat-submit-svelte";

  let text = $state("");
  let mode = $state<SubmitMode>("mod-enter");

  const chat = useChatSubmit();

  function options(): ChatSubmitOptions {
    return {
      onSubmit(value) {
        console.log("submit:", value);
        text = "";
      },
      mode,
      shortcutHintLabelStyle: "symbols",
    } satisfies ChatSubmitOptions;
  }

  chat.configure(options());

  $effect(() => {
    chat.configure(options());
  });
</script>

<textarea bind:value={text} placeholder="Shift+Enter inserts a new line" use:chat.textareaAction />

{#if chat.shortcutHintLabels}
  <p>{chat.shortcutHintLabels.submit.keys.join("+")} to send</p>
{/if}
```

`useChatSubmit()` returns the following helpers:

| Property             | Description                                                                                           |
| -------------------- | ----------------------------------------------------------------------------------------------------- |
| `textareaAction`     | Svelte action for `<textarea use:chat.textareaAction>`. Call `configure(options)` before applying it. |
| `configure(options)` | Registers or updates the runtime options. Works seamlessly within `$effect`.                          |
| `triggerSubmit()`    | Imperatively dispatches submit logic regardless of the current `isEnabled` state.                     |
| `shortcutHintLabels` | `ShortcutHintLabels` or `undefined`. Platform-aware labels for your UI.                               |
| `isEnabled`          | `boolean`. Whether the library currently handles key presses.                                         |
| `textarea`           | `HTMLTextAreaElement` or `null`. Live reference to the attached `<textarea>`.                         |

### chatSubmit Action Only

```svelte
<script lang="ts">
  import { chatSubmit, type SubmitMode } from "use-chat-submit-svelte";

  let text = "";
  let mode: SubmitMode = "enter";

  function handleSubmit(value: string) {
    console.log("submit:", value);
    text = "";
  }
</script>

<textarea
  bind:value={text}
  use:chatSubmit={{
    onSubmit: handleSubmit,
    mode,
    userAgentHint: { isAppleDevice: false, isMobile: false },
  }}
/>
```

## Key Behavior (Modes)

| `options.mode` | Enter      | Shift+Enter | Cmd/Ctrl+Enter |
| -------------- | ---------- | ----------- | -------------- |
| `mod-enter`    | Line break | Line break  | Submit         |
| `enter`        | Submit     | Line break  | Submit         |

- Never submits during IME composition (`isComposing` + `compositionend` guard)
- Does not interfere with form submission defaults—`<textarea>` maintains native behavior
- Recommended mode for heavy IME usage (Japanese, Chinese, etc.) is `mod-enter`

## Options (`ChatSubmitOptions`)

| Option                       | Type                                                            | Default        | Description                                                                       |
| ---------------------------- | --------------------------------------------------------------- | -------------- | --------------------------------------------------------------------------------- |
| `onSubmit(value, ctx)`       | `(value: string, ctx: { target: HTMLTextAreaElement }) => void` | required       | Called on submit. Access the textarea via `ctx.target`.                           |
| `mode`                       | `'mod-enter' \| 'enter'`                                        | `'mod-enter'`  | Switch between modifier-based submission or plain Enter submission.               |
| `modKey`                     | `'auto' \| 'meta' \| 'ctrl'`                                    | `'auto'`       | Which modifier counts as “mod”. Auto = Cmd (⌘) on macOS, Ctrl elsewhere.          |
| `allowEmptySubmit`           | `boolean`                                                       | `false`        | Allow sending empty `value.trim()`.                                               |
| `stopPropagation`            | `boolean`                                                       | `false`        | Call `event.stopPropagation()` when submitting.                                   |
| `enabled`                    | `boolean \| 'non-mobile'`                                       | `'non-mobile'` | `false` disables the handler. `'non-mobile'` disables automatically on mobile UA. |
| `shortcutHintLabelStyle`     | `'auto' \| 'symbols' \| 'text'`                                 | `'auto'`       | Format for shortcut hints in `shortcutHintLabels`.                                |
| `userAgentHint`              | `UserAgentSummary`                                              | `undefined`    | Provide UA data early (e.g., SSR) to avoid client-only detection.                 |
| `onShortcutHintLabelsChange` | `(labels: ShortcutHintLabels \| undefined) => void`             | `undefined`    | Observe internal shortcut hint updates. `useChatSubmit` wires this automatically. |
| `onIsEnabledChange`          | `(isEnabled: boolean) => void`                                  | `undefined`    | Observe when the library toggles active state.                                    |

## Credits & License

- Original implementation: [catnose99/use-chat-submit](https://github.com/catnose99/use-chat-submit)
- Port author: [rema424](https://github.com/rema424)
- License: [MIT](LICENSE)

Please report issues for the Svelte port in this repository. Issues related to the React hook should go to the upstream project.
