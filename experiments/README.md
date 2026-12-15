# experiments

Small, self-contained programs written to learn something. They are not products, and they may be rough.

## Conventions

- One folder per language: `javascript/`, and later `bash/` or others.
- Each experiment is a single file or a small folder that runs on its own.
- Each file starts with a comment that says what it does and how to run it.
- No dependencies unless the experiment is about the dependency.

## Index

| Experiment | What it does |
| ---------- | ------------ |
| [`javascript/hello-world.js`](javascript/hello-world.js) | Prints a report about the environment it runs in: Node.js version, platform, Termux, shell, CPUs, memory and uptime. Tested by [`hello-world.test.js`](javascript/hello-world.test.js). |

Run it with `node experiments/javascript/hello-world.js`. Options are described in [docs/development.md](../docs/development.md).
