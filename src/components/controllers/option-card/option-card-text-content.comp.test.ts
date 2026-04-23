/**
 * @vitest-environment node
 *
 * Tests for OptionCardTextContent component.
 *
 * Strategy: the component is a pure display component that accepts a string
 * `children` and an optional `subtitle`. We test the structural contract by
 * inspecting the JSX tree produced by React.createElement in a node
 * environment — no DOM required.
 *
 * react-jss is mocked so that createUseStyles returns a hook returning an empty
 * object, avoiding the React hook context requirement in a node environment.
 *
 * Contract:
 *   - Renders children text wrapped in an Ant Design <Text> component
 *   - Renders a subtitle <div> when `subtitle` prop is provided
 *   - Does NOT render a subtitle <div> when `subtitle` is undefined
 *   - Does NOT render a subtitle <div> when `subtitle` is an empty string
 *   - Returns a React Fragment (two sibling nodes when subtitle present,
 *     one node when subtitle is absent)
 */

import { describe, it, expect, vi } from "vitest";
import React from "react";

// ── Mocks ─────────────────────────────────────────────────────────────────────

// Mock react-jss so createUseStyles doesn't need a React renderer context.
vi.mock("react-jss", () => ({
  createUseStyles: () => () => ({}),
}));

// ── Import component after mocks ──────────────────────────────────────────────

import { OptionCardTextContent } from "./option-card-text-content.comp";

// ── Tree-traversal helpers ────────────────────────────────────────────────────

/**
 * Recursively collects all React elements satisfying the given predicate.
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

/**
 * Flattens a React Fragment output into a flat list of its direct children.
 *
 * React.Fragment renders as a React element with type === React.Fragment and
 * children stored in props.children (either a single node or an array).
 * We unwrap one level of Fragment so callers get the sibling list directly.
 */
function flattenFragment(node: React.ReactNode): React.ReactNode[] {
  if (Array.isArray(node)) return node.flatMap(flattenFragment);
  if (React.isValidElement(node) && node.type === React.Fragment) {
    const children = (node.props as Record<string, unknown>).children as
      | React.ReactNode
      | undefined;
    if (children == null) return [];
    return Array.isArray(children) ? children : [children];
  }
  return [node];
}

// ── Render helper ─────────────────────────────────────────────────────────────

interface Props {
  children: string;
  subtitle?: string;
}

function render(props: Props): React.ReactNode {
  return (OptionCardTextContent as (props: Props) => React.ReactNode)(props);
}

// ── Children text rendering ───────────────────────────────────────────────────

describe("OptionCardTextContent — children text", () => {
  it("renders without throwing", () => {
    expect(() => render({ children: "Go for a walk" })).not.toThrow();
  });

  it("renders the children text somewhere in the output", () => {
    const output = render({ children: "Go for a walk" });
    const nodes = flattenFragment(output);
    expect(nodes.some((n) => hasTextAnywhere(n, "Go for a walk"))).toBe(true);
  });

  it("renders different children strings correctly", () => {
    const output = render({ children: "Read a book" });
    const nodes = flattenFragment(output);
    expect(nodes.some((n) => hasTextAnywhere(n, "Read a book"))).toBe(true);
  });

  it("children text is NOT rendered inside a plain <div>", () => {
    /**
     * The component wraps children in Typography.Text, not a bare <div>.
     * We verify that no top-level fragment sibling that is a <div> contains
     * the children text.
     */
    const output = render({ children: "Some label" });
    const nodes = flattenFragment(output);
    const rootDivs = nodes.filter(
      (n): n is React.ReactElement => React.isValidElement(n) && n.type === "div",
    );
    const divHasChildText = rootDivs.some((n) => hasTextAnywhere(n, "Some label"));
    expect(divHasChildText).toBe(false);
  });
});

// ── Subtitle rendering — provided ────────────────────────────────────────────

describe("OptionCardTextContent — subtitle prop provided", () => {
  it("renders the subtitle text when subtitle is provided", () => {
    const output = render({ children: "Option", subtitle: "Best choice" });
    const nodes = flattenFragment(output);
    expect(nodes.some((n) => hasTextAnywhere(n, "Best choice"))).toBe(true);
  });

  it("renders a <div> containing the subtitle text", () => {
    const output = render({ children: "Option", subtitle: "Sub text" });
    const nodes = flattenFragment(output);
    const rootDivs = nodes.filter(
      (n): n is React.ReactElement => React.isValidElement(n) && n.type === "div",
    );
    // Also check nested divs
    const nestedDivs = nodes
      .filter(React.isValidElement)
      .flatMap((n) => collectElements(n, byTag("div")));
    const allDivs = [...rootDivs, ...nestedDivs];
    const subtitleDiv = allDivs.find((el) => hasTextAnywhere(el, "Sub text"));
    expect(subtitleDiv).toBeDefined();
  });

  it("renders both the children text and the subtitle text", () => {
    const output = render({ children: "Main label", subtitle: "Sub detail" });
    const nodes = flattenFragment(output);
    expect(nodes.some((n) => hasTextAnywhere(n, "Main label"))).toBe(true);
    expect(nodes.some((n) => hasTextAnywhere(n, "Sub detail"))).toBe(true);
  });

  it("renders exactly 2 sibling nodes in the fragment when subtitle is present", () => {
    const output = render({ children: "Option", subtitle: "Sub" });
    const nodes = flattenFragment(output).filter(
      (n) => n !== null && n !== undefined && n !== false,
    );
    const validNodes = nodes.filter(React.isValidElement);
    expect(validNodes).toHaveLength(2);
  });
});

// ── Subtitle rendering — absent ───────────────────────────────────────────────

describe("OptionCardTextContent — subtitle prop omitted (undefined)", () => {
  it("does NOT render a <div> when subtitle is undefined", () => {
    const output = render({ children: "Option" });
    const nodes = flattenFragment(output);
    const rootDivs = nodes.filter(
      (n): n is React.ReactElement => React.isValidElement(n) && n.type === "div",
    );
    expect(rootDivs).toHaveLength(0);
  });

  it("renders exactly 1 node in the fragment when subtitle is absent", () => {
    const output = render({ children: "Option" });
    const nodes = flattenFragment(output).filter(
      (n) => n !== null && n !== undefined && n !== false,
    );
    const validNodes = nodes.filter(React.isValidElement);
    expect(validNodes).toHaveLength(1);
  });

  it("the single rendered node is NOT a <div>", () => {
    const output = render({ children: "Option" });
    const nodes = flattenFragment(output).filter(React.isValidElement);
    expect(nodes[0].type).not.toBe("div");
  });
});

// ── Subtitle rendering — empty string ─────────────────────────────────────────

describe("OptionCardTextContent — subtitle is empty string", () => {
  it("does NOT render a subtitle <div> when subtitle is an empty string", () => {
    /**
     * The component uses `{subtitle && <div>…</div>}`. An empty string is
     * falsy, so no div should be rendered.
     */
    const output = render({ children: "Option", subtitle: "" });
    const nodes = flattenFragment(output).filter(
      (n) => n !== null && n !== undefined && n !== false,
    );
    const validNodes = nodes.filter(React.isValidElement);
    // Only the Text node; no subtitle div.
    expect(validNodes).toHaveLength(1);
  });
});

// ── Fragment root ─────────────────────────────────────────────────────────────

describe("OptionCardTextContent — Fragment root (no wrapper element)", () => {
  it("does NOT wrap output in a single <div> element", () => {
    const output = render({ children: "Label", subtitle: "Sub" });
    // If it were a <div> wrapper, React.isValidElement would be true with type === "div".
    if (React.isValidElement(output)) {
      expect(output.type).not.toBe("div");
    }
    // Array output (fragment) is the expected case — the check above is a safety net.
  });

  it("output with subtitle contains two sibling elements, not nested inside a wrapper", () => {
    const output = render({ children: "Label", subtitle: "Sub" });
    const nodes = flattenFragment(output);
    const validNodes = nodes.filter(React.isValidElement);
    // Fragment: [<Text>, <div>] — two independent siblings.
    expect(validNodes.length).toBeGreaterThanOrEqual(2);
  });
});
