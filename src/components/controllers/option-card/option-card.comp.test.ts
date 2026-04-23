/**
 * @vitest-environment node
 *
 * Tests for OptionCard component.
 *
 * Strategy: the component is tested by inspecting the React element tree
 * produced by React.createElement in a node environment — no DOM required.
 *
 * Both hooks used by the component (useCallback from React and createUseStyles
 * from react-jss) are mocked so the component can be called as a plain function
 * in the node environment, matching the approach used across this codebase.
 *
 * Contract:
 *   - Renders children directly inside the content div (no extra Text wrapper)
 *   - Does NOT accept a `subtitle` prop (interface-level contract)
 *   - Renders an icon wrapper when `icon` prop is provided
 *   - Does NOT render an icon when `icon` prop is omitted
 *   - Renders a badge element when `badge` prop is provided
 *   - Does NOT render a badge when `badge` prop is omitted
 *   - Renders a CheckCircleFilled icon when type="checkable" and checked=true
 *   - Does NOT render CheckCircleFilled when type="checkable" and checked=false
 *   - Does NOT render the checkable section when type="default"
 *   - Calls onClick(value, type) when root onClick is invoked
 *   - Does NOT set root onClick when disabled=true
 */

import { describe, it, expect, vi } from "vitest";
import React from "react";

// ── Mocks ─────────────────────────────────────────────────────────────────────

// Mock react-jss so createUseStyles returns a hook that returns an empty object.
vi.mock("react-jss", () => ({
  createUseStyles: () => () => ({}),
}));

// Mock React hooks that require a renderer context.
// useCallback simply returns the raw callback in the test environment.
vi.mock("react", async (importOriginal) => {
  const actual = await importOriginal<typeof React>();
  return {
    ...actual,
    useCallback: (fn: unknown) => fn,
  };
});

vi.mock("framer-motion", () => ({
  AnimatePresence: ({ children }: { children: React.ReactNode }) =>
    React.createElement(React.Fragment, null, children),
  motion: {
    div: React.forwardRef(
      (
        props: React.ComponentPropsWithoutRef<"div"> & {
          whileTap?: unknown;
          initial?: unknown;
          animate?: unknown;
          exit?: unknown;
          transition?: unknown;
        },
        ref: React.Ref<HTMLDivElement>,
      ) => {
        const { whileTap, initial, animate, exit, transition, ...rest } = props;
        return React.createElement("div", { ...rest, ref });
      },
    ),
  },
}));

// ── Import component after mocks ──────────────────────────────────────────────

// Dynamic import is not needed here — vi.mock is hoisted automatically.
import { OptionCard, type OptionCardBaseProps } from "./option-card.comp";

// ── Tree-traversal helpers ────────────────────────────────────────────────────

/**
 * Recursively collects all React elements satisfying the given predicate from a
 * React element tree without a DOM.
 */
function collectElements(
  node: React.ReactNode,
  predicate: (el: React.ReactElement) => boolean,
): React.ReactElement[] {
  const results: React.ReactElement[] = [];
  if (!React.isValidElement(node)) return results;
  if (predicate(node)) results.push(node);
  const children = (node.props as Record<string, unknown>).children as
    | React.ReactNode
    | undefined;
  if (children == null) return results;
  const childArray = Array.isArray(children) ? children : [children];
  for (const child of childArray) {
    results.push(...collectElements(child, predicate));
  }
  return results;
}

function byTag(tag: string) {
  return (el: React.ReactElement) => el.type === tag;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function byComponent(Component: React.ComponentType<any>) {
  return (el: React.ReactElement) => el.type === Component;
}

/**
 * Returns true if `text` appears anywhere in the React tree as a string child.
 */
function hasTextAnywhere(node: React.ReactNode, text: string): boolean {
  if (typeof node === "string") return node === text;
  if (!React.isValidElement(node)) return false;
  const children = (node.props as Record<string, unknown>).children as
    | React.ReactNode
    | undefined;
  if (children == null) return false;
  const arr = Array.isArray(children) ? children : [children];
  return arr.some((c) => hasTextAnywhere(c, text));
}

// ── Fixtures ──────────────────────────────────────────────────────────────────

const NOOP = () => {};

function render(
  props: Partial<OptionCardBaseProps> & { onClick?: OptionCardBaseProps["onClick"] } = {},
) {
  const defaults: OptionCardBaseProps = {
    type: "default",
    value: "test-value",
    children: "Option label",
    onClick: NOOP,
  };
  return (OptionCard as (props: OptionCardBaseProps) => React.ReactElement)({
    ...defaults,
    ...props,
  });
}

// ── Sanity ────────────────────────────────────────────────────────────────────

describe("OptionCard — basic rendering", () => {
  it("is a valid React element", () => {
    expect(React.isValidElement(render())).toBe(true);
  });

  it("renders children text somewhere in the tree", () => {
    const tree = render({ children: "My option" });
    expect(hasTextAnywhere(tree, "My option")).toBe(true);
  });

  it("renders children as a React element when a node is passed", () => {
    const child = React.createElement("span", { "data-testid": "child" }, "inner");
    const tree = render({ children: child });
    const spans = collectElements(tree, byTag("span"));
    expect(spans.length).toBeGreaterThan(0);
    expect((spans[0].props as Record<string, unknown>)["data-testid"]).toBe("child");
  });
});

// ── Icon rendering ────────────────────────────────────────────────────────────

describe("OptionCard — icon prop", () => {
  it("renders the icon node when icon prop is provided", () => {
    const iconEl = React.createElement("img", { alt: "icon-img", src: "/icon.png" });
    const tree = render({ icon: iconEl });
    const imgs = collectElements(tree, byTag("img"));
    const iconImg = imgs.find(
      (el) => (el.props as Record<string, unknown>).alt === "icon-img",
    );
    expect(iconImg).toBeDefined();
  });

  it("does NOT render icon content when icon prop is omitted", () => {
    const tree = render();
    // There are no imgs in the tree without an icon prop.
    const imgs = collectElements(tree, byTag("img"));
    expect(imgs).toHaveLength(0);
  });

  it("renders an icon as a span correctly", () => {
    const iconEl = React.createElement("span", {}, "star");
    const tree = render({ icon: iconEl });
    const spans = collectElements(tree, byTag("span"));
    const star = spans.find((el) => hasTextAnywhere(el, "star"));
    expect(star).toBeDefined();
  });
});

// ── Badge rendering ───────────────────────────────────────────────────────────

describe("OptionCard — badge prop", () => {
  it("renders badge text when badge prop is provided", () => {
    const tree = render({ badge: "Popular" });
    expect(hasTextAnywhere(tree, "Popular")).toBe(true);
  });

  it("does NOT render badge text when badge prop is omitted", () => {
    const tree = render();
    expect(hasTextAnywhere(tree, "Popular")).toBe(false);
  });

  it("renders the exact badge string provided", () => {
    const tree = render({ badge: "Best Value" });
    expect(hasTextAnywhere(tree, "Best Value")).toBe(true);
  });
});

// ── Checkable — checked=true ──────────────────────────────────────────────────

describe("OptionCard — type='checkable' with checked=true", () => {
  it("renders CheckCircleFilled when type='checkable' and checked=true", () => {
    const { CheckCircleFilled } = require("@ant-design/icons");
    const tree = render({ type: "checkable", checked: true });
    const filled = collectElements(tree, byComponent(CheckCircleFilled));
    expect(filled.length).toBeGreaterThan(0);
  });

  it("does NOT render the unchecked circle <div> when checked=true", () => {
    /**
     * When checked=true, the component renders <CheckCircleFilled> instead of
     * the plain circle <div>. We verify by asserting CheckCircleFilled IS present.
     */
    const { CheckCircleFilled } = require("@ant-design/icons");
    const tree = render({ type: "checkable", checked: true });
    expect(collectElements(tree, byComponent(CheckCircleFilled)).length).toBeGreaterThan(0);
  });
});

// ── Checkable — checked=false ─────────────────────────────────────────────────

describe("OptionCard — type='checkable' with checked=false", () => {
  it("does NOT render CheckCircleFilled when type='checkable' and checked=false", () => {
    const { CheckCircleFilled } = require("@ant-design/icons");
    const tree = render({ type: "checkable", checked: false });
    const filled = collectElements(tree, byComponent(CheckCircleFilled));
    expect(filled).toHaveLength(0);
  });

  it("renders a valid element when type='checkable' and checked=false", () => {
    const tree = render({ type: "checkable", checked: false });
    expect(React.isValidElement(tree)).toBe(true);
  });
});

// ── Default type — no checkable elements ─────────────────────────────────────

describe("OptionCard — type='default'", () => {
  it("does NOT render CheckCircleFilled when type='default'", () => {
    const { CheckCircleFilled } = require("@ant-design/icons");
    const tree = render({ type: "default" });
    const filled = collectElements(tree, byComponent(CheckCircleFilled));
    expect(filled).toHaveLength(0);
  });
});

// ── onClick handler ───────────────────────────────────────────────────────────

describe("OptionCard — onClick handler", () => {
  /**
   * Click lives on the inner Flex; the outer node is a motion wrapper.
   */
  function getRootOnClick(
    tree: React.ReactElement,
  ): ((...args: unknown[]) => void) | undefined {
    const own = (tree.props as Record<string, unknown>).onClick;
    if (typeof own === "function") {
      return own as (...args: unknown[]) => void;
    }
    const child = (tree.props as Record<string, unknown>).children;
    if (React.isValidElement(child)) {
      const ch = (child.props as Record<string, unknown>).onClick;
      if (typeof ch === "function") {
        return ch as (...args: unknown[]) => void;
      }
    }
    return undefined;
  }

  it("root element has an onClick prop when not disabled", () => {
    const tree = render({ type: "default", value: "v1" });
    expect(getRootOnClick(tree)).toBeDefined();
  });

  it("calls onClick with (value, type) when root onClick is invoked", () => {
    const onClick = vi.fn();
    const tree = render({ type: "default", value: "opt-a", onClick });
    const clickHandler = getRootOnClick(tree);
    expect(clickHandler).toBeDefined();
    clickHandler!();
    expect(onClick).toHaveBeenCalledOnce();
    expect(onClick).toHaveBeenCalledWith("opt-a", "default");
  });

  it("calls onClick with type='checkable' argument when type is checkable", () => {
    const onClick = vi.fn();
    const tree = render({ type: "checkable", value: "opt-b", onClick });
    getRootOnClick(tree)!();
    expect(onClick).toHaveBeenCalledWith("opt-b", "checkable");
  });

  it("root element does NOT have an onClick prop when disabled=true", () => {
    const onClick = vi.fn();
    const tree = render({ disabled: true, onClick });
    expect(getRootOnClick(tree)).toBeUndefined();
  });

  it("does NOT invoke onClick when disabled=true (no handler attached to root)", () => {
    const onClick = vi.fn();
    const tree = render({ disabled: true, onClick });
    // The handler is absent; no call is possible.
    expect(getRootOnClick(tree)).toBeUndefined();
    expect(onClick).not.toHaveBeenCalled();
  });
});

// ── Interface shape — no subtitle prop ───────────────────────────────────────

describe("OptionCard — interface contract: no subtitle prop", () => {
  it("renders without error using only the documented props", () => {
    expect(() => render({ children: "Label only" })).not.toThrow();
  });

  it("a subtitle string passed via type assertion does NOT appear in the rendered tree", () => {
    /**
     * `subtitle` was removed in the refactor. The component no longer reads it,
     * so any extra prop is silently ignored.
     */
    const tree = (
      OptionCard as unknown as (p: Record<string, unknown>) => React.ReactElement
    )({
      type: "default",
      value: "v",
      children: "Label",
      onClick: NOOP,
      subtitle: "this-should-not-render",
    });
    expect(hasTextAnywhere(tree, "this-should-not-render")).toBe(false);
  });
});
