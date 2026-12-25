import { compile, selectAll } from "css-select";
import { DomUtils } from "htmlparser2";
import { parse, serialize } from "parse5";
import {
  adapter,
  type Htmlparser2TreeAdapterMap,
} from "parse5-htmlparser2-tree-adapter";

export type HtmlNode = Htmlparser2TreeAdapterMap["node"];
export type HtmlElement = Htmlparser2TreeAdapterMap["element"];
type HtmlDocument = Htmlparser2TreeAdapterMap["document"];

// Preserve the HTML5 tree builder and the previous document-wide queries,
// which also discover links in inert template fragments. Landmark descendant
// queries intentionally exclude template content, just like the former .find.
export const parseHtml = (html: string) =>
  parse(html, { treeAdapter: adapter });
export const documentElements = (selector: string, document: HtmlDocument) =>
  DomUtils.findAll(compile<HtmlNode, HtmlElement>(selector), document.children);
export const firstDocumentElement = (
  selector: string,
  document: HtmlDocument,
) =>
  DomUtils.findOne(compile<HtmlNode, HtmlElement>(selector), document.children);
export const descendants = (selector: string, node: HtmlElement) =>
  selectAll<HtmlNode, HtmlElement>(selector, node);
export const innerHtml = (node: HtmlElement) =>
  serialize(node, { treeAdapter: adapter });
