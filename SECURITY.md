# Security Policy

## Supported versions

Only the latest release of this repository receives fixes.

| Version | Supported |
| ------- | --------- |
| 0.1.x   | yes       |

## Reporting a vulnerability

Please do not open a public issue for security problems.

Use GitHub's private vulnerability reporting: open the **Security** tab of this repository and choose **Report a vulnerability**. If that option is not available, use the contact method in the [README](README.md).

Include what you found, where it is, and how to reproduce it. Do not include real secrets in your report.

This is a personal project maintained in spare time. I aim to acknowledge reports within 7 days and will keep you updated as I work on a fix.

## Scope

This repository contains documentation, SVG assets and small Node.js scripts. It runs no services, stores no user data and has no dependencies. Relevant reports include:

- a script that can be made to execute unintended commands or read or write outside the repository
- a GitHub Actions workflow with permissions broader than it needs
- secrets or personal data committed by mistake
