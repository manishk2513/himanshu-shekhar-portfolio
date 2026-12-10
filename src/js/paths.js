// Plain <script> (no modules) so the site runs from file:// with no server.
// Resolves site-relative paths (e.g. "assets/...", "src/projects/...") against
// the current page's folder depth. Pages in a subfolder declare
// <body data-base="../../">; index.html at the root leaves it empty.

const BASE = document.body?.dataset.base ?? "";

const url = (path = "") => `${BASE}${path}`;
