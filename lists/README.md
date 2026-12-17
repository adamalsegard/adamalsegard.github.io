# Archive data

`portfolio.json` and `engagemang.json` are the canonical archive data used by the live
site. Keep the JSON format: one source file per archive avoids three copies that can
drift apart.

## Local direct-file preview

Browsers normally block `fetch()` for pages opened with `file://`, so the archive pages
cannot load JSON directly from a local file URL. For an HTTP preview, run a local server
from the repository root:

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8765/html/portfolio.html` or
`http://127.0.0.1:8765/html/engagemang.html`.

To test with `file://`, create a temporary wrapper script and load it before
`js/main.js`, then add a temporary loader fallback in `main.js`. For example:

```js
// temporary portfolio-data.js
window.portfolioArchiveData = {
  // paste the contents of portfolio.json here
};
```

In `loadArchive()`, check `window.location.protocol === "file:"` and use
`window.portfolioArchiveData` or `window.engagemangArchiveData` instead of `fetch()`:

```js
const data = window.location.protocol === "file:"
  ? window.portfolioArchiveData
  : await (await fetch(archive.file)).json();
```

Use the matching engagement key on the engagements page. Temporary wrapper scripts and
loader edits should not be committed unless direct `file://` support becomes a permanent
requirement.
