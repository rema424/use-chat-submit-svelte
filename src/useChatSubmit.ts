import type { Action } from "svelte/action";

import type {
  BeautifyKeyTextInputKey,
  ModKey,
  ShortcutHintLabelStyle,
  UserAgentSummary,
} from "./utils.svelte";

export type SubmitMode = "mod-enter" | "enter";
export type ModKeyOption = ModKey | "auto";
export type EnabledOption = boolean | "non-mobile";

export type ShortcutHintLabels = {
  submit: {
    isUniqueBehavior: boolean;
    keys: string[];
  };
  lineBreak: {
    isUniqueBehavior: boolean;
    keys: string[];
  };
};

export type ChatSubmitOptions = {
  onSubmit: (value: string, ctx: { target: HTMLTextAreaElement }) => void;
  mode?: SubmitMode;
  modKey?: ModKeyOption;
  allowEmptySubmit?: boolean;
  stopPropagation?: boolean;
  enabled?: EnabledOption;
  shortcutHintLabelStyle?: ShortcutHintLabelStyle;
  userAgentHint?: UserAgentSummary;
  onShortcutHintLabelsChange?: (labels: ShortcutHintLabels | undefined) => void;
  onIsEnabledChange?: (enabled: boolean) => void;
};

export type UseChatSubmitOptions = ChatSubmitOptions;

export type ChatSubmitActionParams = {
  onKeyDown?: (event: KeyboardEvent) => void;
};

export type UseChatSubmitReturn = {
  textareaAction: Action<HTMLTextAreaElement, ChatSubmitActionParams | undefined>;
  configure: (options: ChatSubmitOptions) => void;
  setOptions: (options: Partial<ChatSubmitOptions>) => void;
  triggerSubmit: () => void;
  readonly textarea: HTMLTextAreaElement | null;
  readonly shortcutHintLabels: ShortcutHintLabels | undefined;
  readonly isEnabled: boolean;
};

export type ChatSubmitControllerOptions = Required<
  Omit<ChatSubmitOptions, "userAgentHint" | "onShortcutHintLabelsChange" | "onIsEnabledChange">
> & {
  userAgentHint?: UserAgentSummary;
  onShortcutHintLabelsChange?: (labels: ShortcutHintLabels | undefined) => void;
  onIsEnabledChange?: (enabled: boolean) => void;
};

export type ChatSubmitActionBinding = ChatSubmitOptions & ChatSubmitActionParams;

export const DEFAULT_OPTIONS = {
  mode: "mod-enter" as SubmitMode,
  modKey: "auto" as ModKeyOption,
  allowEmptySubmit: false,
  stopPropagation: false,
  enabled: "non-mobile" as EnabledOption,
  shortcutHintLabelStyle: "auto" as ShortcutHintLabelStyle,
} satisfies Required<
  Omit<
    ChatSubmitOptions,
    "onSubmit" | "userAgentHint" | "onShortcutHintLabelsChange" | "onIsEnabledChange"
  >
>;

export function resolveModKey(
  modKey: ModKeyOption,
  isApple: boolean | undefined,
): ModKey | undefined {
  if (modKey === "meta" || modKey === "ctrl") return modKey;
  if (isApple === undefined) return undefined;
  return isApple ? "meta" : "ctrl";
}

export function resolveEnabled(option: EnabledOption, summary?: UserAgentSummary): boolean {
  if (option === "non-mobile") {
    const isMobile = summary?.isMobile;
    return isMobile === undefined ? true : !isMobile;
  }
  return option;
}

export function getSubmitKeys(mode: SubmitMode, resolved: ModKey): BeautifyKeyTextInputKey[] {
  if (mode === "enter") return ["enter"];
  if (resolved === "ctrl") return ["ctrl", "enter"];
  return ["meta", "enter"];
}

export function getLineBreakKeys(mode: SubmitMode): BeautifyKeyTextInputKey[] {
  if (mode === "enter") return ["shift", "enter"];
  return ["enter"];
}

export { useChatSubmit, chatSubmit } from "./useChatSubmit.svelte";
export { default } from "./useChatSubmit.svelte";

export {
  beautifyKeyText,
  beautifyKeyTextList,
  resolveUserAgentSummary,
  type BeautifyKeyTextInputKey,
  type ModKey,
  type ShortcutHintLabelStyle,
  type UserAgentSummary,
} from "./utils.svelte";
