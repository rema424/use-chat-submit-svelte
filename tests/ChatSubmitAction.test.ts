import { fireEvent, render } from "@testing-library/svelte";

import ActionHarness from "./ChatSubmitActionHarness.svelte";

const defaultHint = { isAppleDevice: false, isMobile: false } as const;

describe("chatSubmit action", () => {
  test("enter mode submits with Enter and ignores Shift+Enter", async () => {
    const { getByTestId } = render(ActionHarness, {
      props: {
        mode: "enter",
        modKey: "ctrl",
        userAgentHint: defaultHint,
      },
    });

    const textarea = getByTestId("chat-input") as HTMLTextAreaElement;
    await fireEvent.input(textarea, { target: { value: "hello" } });

    await fireEvent.keyDown(textarea, { key: "Enter", shiftKey: true });
    await fireEvent.keyUp(textarea, { key: "Enter", shiftKey: true });
    expect(getByTestId("submit-count")).toHaveTextContent("0");

    await fireEvent.keyDown(textarea, { key: "Enter" });
    await fireEvent.keyUp(textarea, { key: "Enter" });

    expect(getByTestId("submit-count")).toHaveTextContent("1");
    expect(getByTestId("last-submission")).toHaveTextContent("hello");
  });

  test("mod-enter mode requires modifier key", async () => {
    const { getByTestId } = render(ActionHarness, {
      props: {
        mode: "mod-enter",
        modKey: "ctrl",
        userAgentHint: defaultHint,
      },
    });

    const textarea = getByTestId("chat-input") as HTMLTextAreaElement;
    await fireEvent.input(textarea, { target: { value: "hey" } });

    await fireEvent.keyDown(textarea, { key: "Enter" });
    await fireEvent.keyUp(textarea, { key: "Enter" });
    expect(getByTestId("submit-count")).toHaveTextContent("0");

    await fireEvent.keyDown(textarea, { key: "Enter", ctrlKey: true });
    await fireEvent.keyUp(textarea, { key: "Enter", ctrlKey: true });
    expect(getByTestId("submit-count")).toHaveTextContent("1");
    expect(getByTestId("last-submission")).toHaveTextContent("hey");
  });

  test("disallows empty submission when allowEmptySubmit is false", async () => {
    const { getByTestId } = render(ActionHarness, {
      props: {
        mode: "mod-enter",
        modKey: "ctrl",
        allowEmptySubmit: false,
        userAgentHint: defaultHint,
      },
    });

    const textarea = getByTestId("chat-input") as HTMLTextAreaElement;

    await fireEvent.keyDown(textarea, { key: "Enter", ctrlKey: true });
    await fireEvent.keyUp(textarea, { key: "Enter", ctrlKey: true });

    expect(getByTestId("submit-count")).toHaveTextContent("0");
  });

  test("preserves user-provided placeholder and rows", async () => {
    const { getByTestId } = render(ActionHarness, {
      props: {
        userAgentHint: defaultHint,
        rows: 7,
        placeholder: "Type here",
      },
    });

    const textarea = getByTestId("chat-input") as HTMLTextAreaElement;
    expect(textarea.getAttribute("rows")).toBe("7");
    expect(textarea.getAttribute("placeholder")).toBe("Type here");
  });

  test("onKeyDown hook runs before library and can prevent submit", async () => {
    let calls = 0;
    const { getByTestId } = render(ActionHarness, {
      props: {
        mode: "enter",
        modKey: "ctrl",
        userAgentHint: defaultHint,
        onKeyDown: (event: KeyboardEvent) => {
          calls += 1;
          event.preventDefault();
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
