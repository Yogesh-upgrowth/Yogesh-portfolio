/**
 * The part of the stylesheet a prerendered page uses, to inline in its <head>.
 *
 * The full file is ~140KB and used to block the first paint of every page.
 * With the page's own rules inlined, the full file loads without blocking.
 */
import postcss, { type AtRule, type ChildNode, type Container } from "postcss";

const ENTITIES: Record<string, string> = { "&amp;": "&", "&gt;": ">", "&lt;": "<", "&quot;": '"', "&#x27;": "'" };

function classesIn(html: string): Set<string> {
  const found = new Set<string>();
  for (const [, value] of html.matchAll(/\sclass="([^"]*)"/g)) {
    for (const name of value.replace(/&(?:amp|gt|lt|quot|#x27);/g, (e) => ENTITIES[e]).split(/\s+/)) found.add(name);
  }
  return found;
}

/** Class names a selector needs. Arguments of :is(), :where() and :not() are
 *  ignored, so a rule may be kept for nothing but is never dropped by mistake. */
function classesNeeded(selector: string): string[] {
  let s = selector.replace(/\\\(/g, "\\28 ").replace(/\\\)/g, "\\29 ");
  for (let before = ""; before !== s; ) {
    before = s;
    s = s.replace(/\([^()]*\)/g, "");
  }
  return [...s.matchAll(/\.((?:\\[0-9a-f]{1,6}\s?|\\.|[\w-]|[^\x00-\x7f])+)/gi)].map((m) =>
    m[1]
      .replace(/\\([0-9a-f]{1,6})\s?/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
      .replace(/\\(.)/g, "$1")
  );
}

export function createCriticalCss(css: string): (html: string) => string {
  const root = postcss.parse(css);
  const needs = new Map<ChildNode, string[][]>();
  root.walkRules((rule) => {
    needs.set(rule, rule.selectors.map(classesNeeded));
  });

  return (html) => {
    const used = classesIn(html);
    const prune = (container: Container) => {
      const copy = container.clone({ nodes: [] }) as Container;
      container.each((node) => {
        if (node.type === "comment") return;
        if (node.type === "rule") {
          if (needs.get(node)!.some((names) => names.every((n) => used.has(n)))) copy.append(node.clone());
        } else if (node.type === "atrule" && node.nodes && /^(media|supports|layer|container)$/.test(node.name)) {
          const inner = prune(node as AtRule);
          if (inner.nodes?.length) copy.append(inner as AtRule);
        } else {
          copy.append(node.clone());
        }
      });
      return copy;
    };
    const kept = prune(root);
    // Pages name animations in style attributes too, so look there as well.
    const text = kept.toString() + html;
    kept.walkAtRules("keyframes", (at) => {
      if (!new RegExp(`animation[^;}"]*\\b${at.params}\\b`).test(text)) at.remove();
    });
    return kept.toString();
  };
}
