# Contributing

woundinjury is a personal repository for experiments and learning. Contributions are welcome, but small and focused ones work best: typo fixes, bug reports, corrections to documentation, and suggestions for the examples.

For anything larger than a small fix, open an issue first so we can agree on the direction before you spend time on it. Replies may take a while.

## Ground rules

- Keep it simple. This repository has no dependencies on purpose, and changes should not add any without a strong reason.
- Documentation must match the code. If you change behavior, update the docs in the same pull request.
- Never commit secrets, tokens, keys or personal data.
- Follow the [Code of Conduct](CODE_OF_CONDUCT.md).
- Report security problems privately, as described in [SECURITY.md](SECURITY.md).

## Setup

You need Node.js 18 or newer. Setup for Termux and other systems is in [docs/development.md](docs/development.md).

```sh
git clone <your-fork-url>
cd woundinjury
npm test
npm run check
```

Both commands must pass before you open a pull request. They are the same checks CI runs.

## Pull requests

1. Fork the repository and create a branch from `main`.
2. Make one focused change.
3. Add or update tests when you change JavaScript behavior.
4. Add a line to [CHANGELOG.md](CHANGELOG.md) under `Unreleased`.
5. Describe what changed and why.

## Style

- Formatting follows `.editorconfig`: UTF-8, LF line endings, two-space indent, final newline.
- JavaScript runs in strict mode and uses the Node.js standard library only.
- Commit messages are short and lowercase, in the imperative: `fix uptime formatting`.
- Public documentation is written in plain, concise English.
