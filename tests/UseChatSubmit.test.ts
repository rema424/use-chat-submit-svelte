import { fireEvent, render, waitFor } from "@testing-library/svelte";

import UseChatSubmitHarness from "./UseChatSubmitHarness.svelte";

const defaultHint = { isAppleDevice: false, isMobile: false } as const;

describe("useChatSubmit", () => {
  test("Ctrl+Enter submits in mod-enter mode", async () => {
    const { getByTestId } = render(UseChatSubmitHarness, {
      props: {
        mode: "mod-enter",
        modKey: "ctrl",
        userAgentHint: defaultHint,
      },
    });

    const textarea = getByTestId("chat-input") as HTMLTextAreaElement;
    await fireEvent.input(textarea, { target: { value: "world" } });

    await fireEvent.keyDown(textarea, { key: "Enter", ctrlKey: true });
    await fireEvent.keyUp(textarea, { key: "Enter", ctrlKey: true });

    expect(getByTestId("submit-count")).toHaveTextContent("1");
    expect(getByTestId("last-submission")).toHaveTextContent("world");
    await waitFor(() => expect(getByTestId("shortcut-submit")).toHaveTextContent("Ctrl+Enter"));
  });

  test("updates enabled state when props change", async () => {
    const { getByTestId, rerender } = render(UseChatSubmitHarness, {
      props: {
        enabled: true,
        userAgentHint: defaultHint,
      },
    });

    await waitFor(() => expect(getByTestId("is-enabled")).toHaveTextContent("enabled"));

    await rerender({ enabled: false });

    await waitFor(() => expect(getByTestId("is-enabled")).toHaveTextContent("disabled"));
  });

  test("enter mode submits without modifier", async () => {
    const { getByTestId, rerender } = render(UseChatSubmitHarness, {
      props: {
        mode: "mod-enter",
        modKey: "ctrl",
        userAgentHint: defaultHint,
      },
    });

    await rerender({ mode: "enter" });

    const textarea = getByTestId("chat-input") as HTMLTextAreaElement;
    await fireEvent.input(textarea, { target: { value: "plain" } });

    await fireEvent.keyDown(textarea, { key: "Enter" });
    await fireEvent.keyUp(textarea, { key: "Enter" });

    expect(getByTestId("submit-count")).toHaveTextContent("1");
  });

  test("auto modKey produces meta shortcut on Apple devices", async () => {
    const { getByTestId } = render(UseChatSubmitHarness, {
      props: {
        mode: "mod-enter",
        modKey: "auto",
        shortcutHintLabelStyle: "auto",
        userAgentHint: { isAppleDevice: true, isMobile: false },
      },
    });

    await waitFor(() => expect(getByTestId("shortcut-submit")).toHaveTextContent("⌘+Enter"));
    await waitFor(() => expect(getByTestId("shortcut-linebreak")).toHaveTextContent("Enter"));
  });

  test("triggerSubmit bypasses disabled state", async () => {
    const { getByTestId } = render(UseChatSubmitHarness, {
      props: {
        enabled: false,
        userAgentHint: defaultHint,
      },
    });

    const textarea = getByTestId("chat-input") as HTMLTextAreaElement;
    await fireEvent.input(textarea, { target: { value: "manual" } });

    await fireEvent.click(getByTestId("trigger-submit"));

    expect(getByTestId("submit-count")).toHaveTextContent("1");
    expect(getByTestId("last-submission")).toHaveTextContent("manual");
  });

  test("non-mobile mode disables on mobile user-agent", async () => {
    const { getByTestId } = render(UseChatSubmitHarness, {
      props: {
        enabled: "non-mobile",
        userAgentHint: { isAppleDevice: false, isMobile: true },
      },
    });

    await waitFor(() => expect(getByTestId("is-enabled")).toHaveTextContent("disabled"));
  });

  test("textareaAction onKeyDown hook can prevent submit", async () => {
    let calls = 0;
    const { getByTestId } = render(UseChatSubmitHarness, {
      props: {
        mode: "enter",
        userAgentHint: defaultHint,
        textareaParams: {
          onKeyDown: (event: KeyboardEvent) => {
            calls += 1;
            event.preventDefault();
          },
        },
      },
    });

    const textarea = getByTestId("chat-input") as HTMLTextAreaElement;
    await fireEvent.input(textarea, { target: { value: "blocked" } });
    await fireEvent.keyDown(textarea, { key: "Enter" });
    await fireEvent.keyUp(textarea, { key: "Enter" });

    expect(calls).toBeGreaterThan(0);
    expect(getByTestId("submit-count")).toHaveTextContent("0");
  });
});
