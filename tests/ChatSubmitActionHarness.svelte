<svelte:options runes={true} />

<script lang="ts">
  import { chatSubmit } from "@lib";
  import type { ChatSubmitActionBinding, ModKeyOption, SubmitMode, UserAgentSummary } from "@lib";

  let {
    mode = "mod-enter",
    modKey = "ctrl",
    allowEmptySubmit = false,
    stopPropagation = false,
    userAgentHint = {
      isAppleDevice: false,
      isMobile: false,
    },
    rows = 5,
    placeholder = "",
    onKeyDown,
  } = $props<{
    mode?: SubmitMode;
    modKey?: ModKeyOption;
    allowEmptySubmit?: boolean;
    stopPropagation?: boolean;
    userAgentHint?: UserAgentSummary;
    rows?: number;
    placeholder?: string;
    onKeyDown?: (event: KeyboardEvent) => void;
  }>();

  let textareaValue = $state("");
  let lastSubmission = $state("");
  let submitCount = $state(0);

  function handleSubmit(value: string) {
    lastSubmission = value;
    submitCount += 1;
    textareaValue = "";
  }

  const buildBinding = (): ChatSubmitActionBinding => ({
    onSubmit: handleSubmit,
    mode,
    modKey,
    allowEmptySubmit,
    stopPropagation,
    userAgentHint,
    onKeyDown,
  });

  let binding = $state<ChatSubmitActionBinding>(buildBinding());

  $effect(() => {
    binding = buildBinding();
  });
</script>

<textarea
  data-testid="chat-input"
  bind:value={textareaValue}
  {rows}
  {placeholder}
  use:chatSubmit={binding}
></textarea>

<p data-testid="last-submission">{lastSubmission}</p>
<p data-testid="submit-count">{submitCount}</p>
