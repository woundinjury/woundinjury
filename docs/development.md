# Development

## Requirements

- Node.js 18 or newer
- Git

The repository has no dependencies, so there is nothing to install beyond Node.js.

## Termux setup

```sh
pkg update && pkg upgrade
pkg install nodejs git
node --version
```

If you downloaded this repository as a zip, extract it into Termux's home directory. Run `termux-setup-storage` once to give Termux access to your downloads, then:

```sh
pkg install unzip
unzip ~/storage/downloads/woundinjury.zip -d ~
cd ~/woundinjury
```

## Run the example

```sh
node experiments/javascript/hello-world.js
```

The output looks like this, with values from your own device:

```text
hello, world.
woundinjury — made by w.

  node      v22.12.0
  platform  android (arm64)
  termux    yes
  shell     bash
  cpus      8
  memory    7.2 GiB
  uptime    3h 12m
```

Options:

| Option | Effect |
| ------ | ------ |
| `--json` | Print the same data as JSON. |
| `-h`, `--help` | Show usage. |

Exit codes: `0` success, `1` unexpected error, `2` invalid usage, such as an unknown option.

Some system calls fail on Android. The script reads each one defensively and prints `unknown` instead of crashing.

## Test and check

```sh
npm test         # unit tests for the example, using node:test
npm run check    # syntax, structure, links, SVGs, secrets
```

You can also run the scripts directly: `node --test experiments/javascript/hello-world.test.js` and `node scripts/check-repo.js`. The checks are described in [scripts/README.md](../scripts/README.md).

## Continuous integration

`.github/workflows/validate.yml` runs on pushes to `main` and on pull requests that touch JavaScript, Markdown, SVG, `package.json`, `.github/`, `.gitignore`, `.editorconfig` or `LICENSE`. It has read-only permissions and runs three steps:

1. JavaScript syntax check
2. Repository integrity checks (structure, links, SVG, secrets)
3. Unit tests

Dependabot opens a monthly pull request when a GitHub Action has a new version.

## Repository layout

| Path | Purpose |
| ---- | ------- |
| `README.md` | Profile and entry point. |
| `docs/` | About, roadmap and this guide. |
| `assets/` | Logo, banner and terminal preview (SVG). |
| `experiments/` | Small programs written to learn. |
| `projects/` | Work that has grown beyond an experiment. |
| `scripts/` | Repository tooling, including `check-repo.js`. |
| `.github/` | Workflow, Dependabot config and issue templates. |

## Publishing to GitHub

Create an empty repository on GitHub with no README or license, then from the repository folder:

```sh
git init -b main
git config user.name "<your name>"
git config user.email "<your email or GitHub noreply address>"
git add .
git commit -m "initial commit"
git remote add origin https://github.com/<username>/woundinjury.git
git push -u origin main
```

GitHub will ask you to authenticate. Use a personal access token or the GitHub CLI (`pkg install gh`, then `gh auth login`).

If the repository is named exactly like your GitHub username, its README is shown on your profile page.

After the first push:

1. Replace the contact placeholders in `README.md`.
2. Enable private vulnerability reporting under **Settings**, **Advanced Security**, so the link in `SECURITY.md` works.
3. Check the **Actions** tab to confirm that `validate` passes.
