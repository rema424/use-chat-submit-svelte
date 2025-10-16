<svelte:options runes={true} />

<script lang="ts">
  import { useChatSubmit } from "@lib";
  import type {
    ChatSubmitActionParams,
    ChatSubmitOptions,
    EnabledOption,
    ModKeyOption,
    SubmitMode,
    UserAgentSummary,
  } from "@lib";

  let {
    mode = "mod-enter",
    modKey = "ctrl",
    enabled = "non-mobile",
    allowEmptySubmit = false,
    shortcutHintLabelStyle,
    userAgentHint = {
      isAppleDevice: false,
      isMobile: false,
    },
    textareaParams,
  } = $props<{
    mode?: SubmitMode;
    modKey?: ModKeyOption;
    enabled?: EnabledOption;
    allowEmptySubmit?: boolean;
    shortcutHintLabelStyle?: ChatSubmitOptions["shortcutHintLabelStyle"];
    userAgentHint?: UserAgentSummary;
    textareaParams?: ChatSubmitActionParams;
  }>();

  let textareaValue = $state("");
  let lastSubmission = $state("");
  let submitCount = $state(0);

  function handleSubmit(value: string) {
    lastSubmission = value;
    submitCount += 1;
    textareaValue = "";
  }

  const chat = useChatSubmit();

  const buildOptions = (): ChatSubmitOptions => ({
    onSubmit: handleSubmit,
    mode,
    modKey,
    enabled,
    allowEmptySubmit,
    shortcutHintLabelStyle,
    userAgentHint,
  });

  chat.configure(buildOptions());

  $effect(() => {
    chat.configure(buildOptions());
  });
</script>

<textarea
  data-testid="chat-input"
  bind:value={textareaValue}
  use:chat.textareaAction={textareaParams}
></textarea>

<button data-testid="trigger-submit" type="button" onclick={chat.triggerSubmit}> trigger </button>

<p data-testid="last-submission">{lastSubmission}</p>
<p data-testid="submit-count">{submitCount}</p>
<p data-testid="is-enabled">{chat.isEnabled ? "enabled" : "disabled"}</p>
<p data-testid="shortcut-submit">
  {chat.shortcutHintLabels ? chat.shortcutHintLabels.submit.keys.join("+") : "pending"}
</p>
<p data-testid="shortcut-linebreak">
  {chat.shortcutHintLabels ? chat.shortcutHintLabels.lineBreak.keys.join("+") : "pending"}
</p>
