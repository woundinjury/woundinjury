# scripts

Maintenance tooling for this repository. Plain Node.js, no dependencies.

## check-repo.js

Runs the integrity checks that CI runs, so problems can be found locally first.

```sh
node scripts/check-repo.js                run every check
node scripts/check-repo.js syntax links   run only the named checks
```

| Check | What it verifies |
| ----- | ---------------- |
| `syntax` | Every `.js`, `.cjs` and `.mjs` file passes `node --check`. |
| `structure` | Required files exist, no `.env` or log files are committed, and `package.json` is valid JSON with no dependencies. |
| `links` | Relative links and image references in Markdown files point to files that exist. |
| `svg` | SVG files are well-formed, small, declare a namespace, `viewBox` and `<title>`, and contain no scripts or external resources. |
| `secrets` | No file matches common token, key or hard-coded credential patterns. |

The exit code is `0` when everything passes, `1` when a check fails and `2` for invalid usage. `npm run check` runs the same script.
