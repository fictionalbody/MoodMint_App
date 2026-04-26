/**
 * @vitest-environment node
 *
 * Tests for OnboardingWhatGetStep.
 *
 * Strategy: the component is a pure display component with no props, no state,
 * and no logic. We test the structural contract by inspecting the JSX tree
 * produced by React.createElement in a node environment — no DOM required.
 *
 * Contract:
 *   - Renders the title "WHAT YOU GET"
 *   - Renders exactly 4 <img> elements
 *   - Each image references a distinct `/onboarding/steps/what-getN.webp` path
 *   - Does NOT render a <button> element
 *   - Does NOT render an <Alert> (antd) element
 */

import { describe, it, expect, vi } from "vitest";
import React from "react";

vi.mock("../onboarding-what-get-step.comp.styles", () => ({
  useStyles: () => ({
    root: "root",
    title: "title",
    image: "image",
  }),
}));

import { OnboardingWhatGetStep } from "../onboarding-what-get-step.comp";

// ── Helpers ───────────────────────────────────────────────────────────────────

/**
 * Recursively collects all React elements of a given type (string tag or component)
 * from a React element tree without a DOM.
 */
function collectElements(
  node: React.ReactNode,
  predicate: (el: React.ReactElement) => boolean,
): React.ReactElement[] {
  const results: React.ReactElement[] = [];

  if (!React.isValidElement(node)) return results;

  if (predicate(node)) results.push(node);

  const children = (node.props as Record<string, unknown>).children as React.ReactNode | undefined;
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

// ── Component tree ────────────────────────────────────────────────────────────

// Render the component once; React.createElement just builds a plain JS object tree.
const rendered = (OnboardingWhatGetStep as () => React.ReactElement)();

// ── Title ─────────────────────────────────────────────────────────────────────

describe("OnboardingWhatGetStep — title", () => {
  it("is a valid React element", () => {
    expect(React.isValidElement(rendered)).toBe(true);
  });

  it("renders the 'WHAT YOU GET' text somewhere in the tree", () => {
    function hasText(node: React.ReactNode, text: string): boolean {
      if (typeof node === "string") return node === text;
      if (!React.isValidElement(node)) return false;
      const children = (node.props as Record<string, unknown>).children as React.ReactNode | undefined;
      if (children == null) return false;
      const arr = Array.isArray(children) ? children : [children];
      return arr.some((c) => hasText(c, text));
    }

    expect(hasText(rendered, "WHAT YOU GET")).toBe(true);
  });
});

// ── Images ────────────────────────────────────────────────────────────────────

describe("OnboardingWhatGetStep — images", () => {
  const imgs = collectElements(rendered, byTag("img"));

  it("renders exactly 4 images", () => {
    expect(imgs).toHaveLength(4);
  });

  it("each image has an 'alt' attribute equal to 'What you get'", () => {
    for (const img of imgs) {
      expect((img.props as Record<string, unknown>).alt).toBe("What you get");
    }
  });

  it("renders what-get1.webp as the first image", () => {
    expect((imgs[0].props as Record<string, unknown>).src).toBe(
      "/onboarding/steps/what-get1.webp",
    );
  });

  it("renders what-get2.webp as the second image", () => {
    expect((imgs[1].props as Record<string, unknown>).src).toBe(
      "/onboarding/steps/what-get2.webp",
    );
  });

  it("renders what-get3.webp as the third image", () => {
    expect((imgs[2].props as Record<string, unknown>).src).toBe(
      "/onboarding/steps/what-get3.webp",
    );
  });

  it("renders what-get4.webp as the fourth image", () => {
    expect((imgs[3].props as Record<string, unknown>).src).toBe(
      "/onboarding/steps/what-get4.webp",
    );
  });

  it("all four image src paths are distinct", () => {
    const srcs = imgs.map((img) => (img.props as Record<string, unknown>).src);
    const unique = new Set(srcs);
    expect(unique.size).toBe(4);
  });
});

// ── Absent elements ───────────────────────────────────────────────────────────

describe("OnboardingWhatGetStep — no interactive or alert elements", () => {
  it("does NOT render a <button> element", () => {
    const buttons = collectElements(rendered, byTag("button"));
    expect(buttons).toHaveLength(0);
  });

  it("does NOT render an <input> element", () => {
    const inputs = collectElements(rendered, byTag("input"));
    expect(inputs).toHaveLength(0);
  });

  /**
   * Ant Design Alert renders a div with role="alert". Since we are not mounting
   * a DOM we check the raw React tree: no element should be an antd Alert component.
   * We identify it by checking for the antd Alert component reference.
   */
  it("does NOT include an Ant Design Alert component in the tree", () => {
    // Import the Alert component to compare by reference
    const { Alert } = require("antd");

    function hasComponentType(
      node: React.ReactNode,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      Component: React.ComponentType<any>,
    ): boolean {
      if (!React.isValidElement(node)) return false;
      if (node.type === Component) return true;
      const children = (node.props as Record<string, unknown>).children as React.ReactNode | undefined;
      if (children == null) return false;
      const arr = Array.isArray(children) ? children : [children];
      return arr.some((c) => hasComponentType(c, Component));
    }

    expect(hasComponentType(rendered, Alert)).toBe(false);
  });
});
