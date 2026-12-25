import test from "node:test";
import assert from "node:assert/strict";
import { extract } from "../src/extract.js";
import { SiftError } from "../src/model.js";
import { readFileSync } from "node:fs";
const url = "https://docs.example.com/docs/start";
const source = {
  origin: "https://docs.example.com",
  allowed_paths: ["/docs"],
} as Parameters<typeof extract>[2];
const fixtures = [
  readFileSync(new URL("./fixtures/document.html", import.meta.url), "utf8"),
  `<title>Title &amp; encoded</title><article><p>Article paragraph before heading. This is enough text for extraction.</p><h2>Article &copy; heading</h2><a href="/docs/link">Good anchor</a><a href="mailto:example@example.com">Unsafe mail</a></article>`,
  `<html lang="fr"><head><link rel="canonical" href="https://outside.example/nope"></head><body><div role="main"><h1>Role landmark &lt; escaped</h1><p>Long content with spaces and <a href="/docs/start#frag">a relative HTTP link</a> and <a href="https://user:pass@docs.example.com/docs/unsafe">credentials</a>.</p><span class="sidebar extra">removed sidebar</span><img src="https://outside.example/image"><pre><code class="language-js">const example = &quot;&lt;b&gt;&quot;;\n\`\`\`</code></pre></div></body></html>`,
  `<title>fallback title</title><body><p>This body fallback contains a long sentence with <b>nested</b> inline text.</p><nav>navigation <a href="/docs/nav">link</a></nav><script>ignore()</script><noscript>disabled content</noscript><footer>footer</footer><div role="banner">banner</div></body>`,
  `<main><h1>Malformed table example</h1><p>Content starts here with enough text to preserve formatting.<table><tr><td>Data cell <td>Second cell</tr>Table fallback</table><p>Paragraph <em>with <strong>nested</em> formatting</strong><p>end.`,
  `<main><h1>Template example</h1><p>Long enough ordinary content in an HTML page.</p><template><h2>Template heading</h2><a href="/docs/template">Template link</a><script>untrusted</script></template><p>End.</p></main>`,
  `<main><h1>Foreign and role example</h1><p>Document content still contains a substantial amount of text.</p><svg><a href="/docs/svg"><title>SVG</title></a></svg><math><mi>Math</mi></math><p class="x\tsidebar\ny">remove</p><div role="Navigation">case control</div><div id="cookie-banner">no</div></main>`,
  `<main><h1>Links and image</h1><p>Document content with ordinary links and various malformed URL examples.</p><a href="">empty</a><a>missing</a><a href="javascript:alert(1)">js</a><a href="//docs.example.com/docs/other">scheme relative</a><img src="x" alt="alt"/></main>`,
  `<main><h1>Deep markup</h1>${"<div>".repeat(120)}<p>Many levels of nesting with a long but valid documentation passage.</p>${"</div>".repeat(120)}</main>`,
  `<main><h1>Only short</h1></main>`,
  `<main><h1>Sign in to continue</h1><p>Access denied. This page is only available to authorized users, please sign in to continue.</p></main>`,
];
// Captured from the previous extraction implementation. The digest includes
// title, headings, language and Markdown; links/canonical/warnings are checked
// separately so a dependency update cannot silently create a false revision.
const expected = [
  {
    ok: true,
    title: "Example SDK guide",
    language: "en",
    headings: [
      "Example SDK guide",
      "Retry policy",
      "Client setup",
      "Configuration",
      "Untrusted example",
    ],
    canonical: "https://docs.example.com/docs/start",
    links: [
      "https://docs.example.com/docs/alias",
      "https://docs.example.com/docs/private",
      "https://evil.example/outside",
    ],
    hash: "02504174cca27003c66094863fb53cdaebf12a9a14851762d9aeb4225967fff2",
    warnings: [],
  },
  {
    ok: true,
    title: "Title & encoded",
    language: null,
    headings: ["Article © heading"],
    canonical: "https://docs.example.com/docs/start",
    links: ["https://docs.example.com/docs/link"],
    hash: "86019d8f31dd1672de1e12e65edf36dfcb3dd3c7852fec27cbc3a72a669e665d",
    warnings: [],
  },
  {
    ok: true,
    title: "Role landmark < escaped",
    language: "fr",
    headings: ["Role landmark < escaped"],
    canonical: "https://docs.example.com/docs/start",
    links: ["https://docs.example.com/docs/start"],
    hash: "9cb58a7f3755dfec19e1b8170d92fce28fa0d0b48854bc26ed38deb2a1b14e2f",
    warnings: ["Canonical URL was outside the allowed scope and was ignored."],
  },
  {
    ok: true,
    title: "fallback title",
    language: null,
    headings: [],
    canonical: "https://docs.example.com/docs/start",
    links: ["https://docs.example.com/docs/nav"],
    hash: "0449488c819eb149b442cc9fcff0ab35758c2af9cfb44a7676c9e9b13cb1141f",
    warnings: [
      "No main or article landmark; body extraction may include layout text.",
    ],
  },
  {
    ok: true,
    title: "Malformed table example",
    language: null,
    headings: ["Malformed table example"],
    canonical: "https://docs.example.com/docs/start",
    links: [],
    hash: "bf2eb61e18d7f40ecd24d07e7d5caef0188f1c8ad3d4180ea8dc6cb6072db37a",
    warnings: [],
  },
  {
    ok: true,
    title: "Template example",
    language: null,
    headings: ["Template example"],
    canonical: "https://docs.example.com/docs/start",
    links: ["https://docs.example.com/docs/template"],
    hash: "7c32ef9b4c4b0544e2f651748dfe082477e06d708532ffd242eb9c20c5510823",
    warnings: [],
  },
  {
    ok: true,
    title: "Foreign and role example",
    language: null,
    headings: ["Foreign and role example"],
    canonical: "https://docs.example.com/docs/start",
    links: ["https://docs.example.com/docs/svg"],
    hash: "39c90794bfc16ca873db2debc4b758c51edc72628efe6f874863c606ab6c7fe6",
    warnings: [],
  },
  {
    ok: true,
    title: "Links and image",
    language: null,
    headings: ["Links and image"],
    canonical: "https://docs.example.com/docs/start",
    links: [
      "https://docs.example.com/docs/start",
      "https://docs.example.com/docs/other",
    ],
    hash: "d63260e05a01528813be5b8ccb4b4cc56536eae574e549b716abdb18de7392e9",
    warnings: [],
  },
  {
    ok: true,
    title: "Deep markup",
    language: null,
    headings: ["Deep markup"],
    canonical: "https://docs.example.com/docs/start",
    links: [],
    hash: "ac9779dab1b586151bd9143a33131c3c8fc7718f56e98ec6e4bd4ca343be46f3",
    warnings: [],
  },
  {
    ok: false,
    name: "Error",
    message:
      "No useful server-rendered documentation was found. JavaScript-only pages, login screens and empty content are unsupported.",
    code: "unsupported_content",
  },
  {
    ok: false,
    name: "Error",
    message:
      "This page appears to require JavaScript, authentication or an access-control challenge. Sift will not bypass it.",
    code: "access_control",
  },
];
const names = [
  "complete bundled fixture",
  "article fallback and entities",
  "role landmark and link filtering",
  "body fallback and layout filtering",
  "malformed HTML and tables",
  "template link and inert content",
  "foreign elements and class whitespace",
  "empty and unsafe links",
  "nested ordinary markup",
  "short unsupported document",
  "access-control challenge",
];
for (const [index, html] of fixtures.entries()) {
  test(`parser compatibility: ${names[index]}`, () => {
    const before = expected[index];
    if (!before.ok) {
      assert.throws(
        () => extract(html, url, source),
        (error: unknown) => {
          assert.ok(error instanceof SiftError);
          assert.equal(error.name, before.name);
          assert.equal(error.message, before.message);
          assert.equal(error.code, before.code);
          return true;
        },
      );
      return;
    }
    const { title, language, headings, canonical, links, hash, warnings } =
      extract(html, url, source);
    assert.deepEqual(
      { ok: true, title, language, headings, canonical, links, hash, warnings },
      before,
    );
  });
}
