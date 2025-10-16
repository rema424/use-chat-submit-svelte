<svelte:options runes={true} />

<script lang="ts">
  import { onMount } from "svelte";

  import {
    resolveUserAgentSummary,
    useChatSubmit,
    type EnabledOption,
    type ShortcutHintLabelStyle,
    type SubmitMode,
    type UserAgentSummary,
  } from "@lib";

  let messages = $state<string[]>([]);
  let mode = $state<SubmitMode>("enter");
  let text = $state("");
  let hintLabelStyle = $state<ShortcutHintLabelStyle>("auto");
  let enabled = $state<EnabledOption>(true);
  let userAgentHint = $state<UserAgentSummary | undefined>(undefined);

  onMount(() => {
    userAgentHint = resolveUserAgentSummary();
  });

  function handleSubmit(value: string) {
    messages = [...messages, value];
    text = "";
  }

  const buildOptions = () => ({
    onSubmit: handleSubmit,
    mode,
    modKey: "auto" as const,
    shortcutHintLabelStyle: hintLabelStyle,
    enabled,
    userAgentHint,
  });

  const chat = useChatSubmit();
  chat.configure(buildOptions());

  $effect(() => {
    chat.setOptions(buildOptions());
  });

  const placeholder = $derived(
    (() => {
      const hints = chat.shortcutHintLabels;
      if (!hints) return "";
      if (hints.lineBreak.isUniqueBehavior) {
        return `${hints.lineBreak.keys.join(" + ")} for a new line`;
      }
      if (hints.submit.isUniqueBehavior) {
        return `${hints.submit.keys.join(" + ")} to submit`;
      }
      return "Type your message";
    })(),
  );

  const displayedMessages = $derived(messages.slice().reverse());
</script>

<div
  style="max-width: 500px; margin: 36px auto; padding-inline: 15px; font-family: system-ui, sans-serif;"
>
  <h1 style="font-size: 22px; margin: 25px 0 0;">useChatSubmit</h1>
  <div style="margin-top: 5px;">
    <code style="font-size: 16px;">use-chat-submit-svelte</code>
  </div>
  <div style="display: flex; gap: 9px; margin-top: 5px;">
    <a href="https://github.com/rema424/use-chat-submit-svelte">GitHub</a>/
    <a href="https://www.npmjs.com/package/use-chat-submit-svelte">npm</a>/
    <a href="https://github.com/rema424/use-chat-submit-svelte/blob/main/demo/src/App.svelte"
      >Demo Code</a
    >
  </div>

  <div style="background: #f5f5f5; padding: 15px; margin-top: 42px; border-radius: 15px;">
    <div style="display: flex; gap: 10px;">
      <h2 style="font-size: 17px; margin: 0;">Enter =</h2>
      <label style="display: flex; align-items: center; gap: 6px;">
        <input
          type="radio"
          name="mode"
          value="enter"
          checked={mode === "enter"}
          onchange={() => (mode = "enter")}
        />
        <strong>Submit</strong>
      </label>
      <label style="display: flex; align-items: center; gap: 6px;">
        <input
          type="radio"
          name="mode"
          value="mod-enter"
          checked={mode === "mod-enter"}
          onchange={() => (mode = "mod-enter")}
        />
        <strong>Line break</strong>
      </label>
    </div>

    <div style="display: flex; flex-direction: column; gap: 5px; margin-top: 12px;">
      <textarea
        bind:value={text}
        {placeholder}
        rows={5}
        use:chat.textareaAction
        style="flex: 1; padding: 8px; font-family: inherit;"
      ></textarea>
      <div style="display: flex; align-items: center; gap: 12px; margin-top: 10px;">
        <div style="flex: 1; display: flex; align-items: center; gap: 6px;">
          {#if chat.shortcutHintLabels}
            <div style="color: #666; font-size: 12px;">
              <div>
                <strong style="display: inline-flex; width: 45px;">Submit</strong>: {chat.shortcutHintLabels.submit.keys.join(
                  "+",
                )}
              </div>
              <div style="margin-top: 5px;">
                <strong style="display: inline-flex; width: 45px;">Break</strong>: {chat.shortcutHintLabels.lineBreak.keys.join(
                  "+",
                )}
              </div>
            </div>
          {/if}
        </div>
        <button type="button" onclick={chat.triggerSubmit} disabled={!chat.isEnabled}>Submit</button
        >
      </div>
      <div>
        <h3 style="margin: 20px 0 0; font-size: 16px;">Options</h3>
        {@render optionsRow({
          id: "hint-style-style",
          label: "hintLabelStyle",
          options: ["auto", "symbols", "text"],
          value: hintLabelStyle,
          onChange: (value) => (hintLabelStyle = value),
        })}
        {@render optionsRow({
          id: "enabled",
          label: "enabled",
          options: ["true", "false", "non-mobile"],
          value: enabled.toString() as "true" | "false" | "non-mobile",
          onChange: (value) =>
            (enabled = value === "true" ? true : value === "false" ? false : value),
        })}
        {#snippet optionsRow<T extends string>({
          label,
          options,
          value,
          onChange,
          id,
        }: {
          label: string;
          options: T[];
          value: T;
          id: string;
          onChange: (value: T) => void;
        })}
          <div style="display: flex; flex-direction: column;">
            <div style="display: flex; align-items: center; gap: 5px; margin-top: 8px;">
              <label for={id} style="font-size: 13px;">{label}:</label>
              <select
                {id}
                {value}
                onchange={(e) => onChange((e.target as HTMLSelectElement).value as T)}
              >
                {#each options as option (option)}
                  <option value={option}>{option}</option>
                {/each}
              </select>
            </div>
          </div>
        {/snippet}
      </div>
    </div>
  </div>

  <ul style="padding: 0; list-style: none;">
    {#each displayedMessages as message, index (index)}
      <li style="padding: 8px 12px; background: #f5f5f5; border-radius: 8px; margin: 8px 0;">
        {message}
      </li>
    {/each}
  </ul>
</div>
