# CLAUDE.md — AI Assistant Guide for Urd

This file documents the repository structure, development workflows, and conventions for AI assistants (Claude and others) working on this codebase.

> **Status**: This repository (`Medhuvir/Urd`) is newly initialized with no source files yet. Update this document as the project is built out.

---

## Repository Overview

- **Project name**: Urd
- **Owner**: Medhuvir
- **Branch convention**: Feature branches use the prefix `claude/` (e.g. `claude/add-claude-documentation-eRAF1`)

Named after Urðr, one of the three Norns of Norse mythology who weaves the threads of fate — this name may hint at a destiny/scheduling/workflow theme.

---

## Current State

The repository currently contains:

```
/
└── CLAUDE.md   ← this file
```

No source code, build system, or dependencies have been committed yet. The sections below describe conventions to follow as the project is established.

---

## Branch & Git Workflow

### Branches

| Branch | Purpose |
|--------|---------|
| `main` (or `master`) | Stable production-ready code |
| `claude/<description>-<session-id>` | AI-assisted feature branches |

### Commit Messages

Write clear, imperative commit messages:

```
Add user authentication module
Fix null pointer in scheduler loop
Refactor data pipeline into smaller stages
```

Avoid vague messages like "fix stuff" or "WIP".

### Push Instructions for Claude

When pushing branches:

```bash
git push -u origin <branch-name>
```

- Branch names **must** start with `claude/` and end with the matching session ID or they will receive a 403.
- On network failure: retry up to 4 times with exponential backoff (2s → 4s → 8s → 16s).

---

## Development Workflow

> **Update this section** once the language, framework, and tooling are chosen.

### Initial Setup

```bash
# Clone the repository
git clone <repo-url>
cd Urd

# Install dependencies (update command for your stack)
# npm install         # Node.js
# pip install -e .    # Python
# cargo build         # Rust
# go mod download     # Go
```

### Running the Project

```bash
# Start development server (update for your stack)
# npm run dev
# python -m urd
# cargo run
```

### Running Tests

```bash
# Run test suite (update for your stack)
# npm test
# pytest
# cargo test
# go test ./...
```

### Linting & Formatting

```bash
# Lint (update for your stack)
# npm run lint
# ruff check .
# cargo clippy
# golangci-lint run

# Format (update for your stack)
# npm run format
# ruff format .
# cargo fmt
# gofmt -w .
```

### Building

```bash
# Build for production (update for your stack)
# npm run build
# python -m build
# cargo build --release
```

---

## Project Structure

> **Update this section** as the directory structure is established.

```
Urd/
├── CLAUDE.md           ← AI assistant guide (this file)
├── README.md           ← Human-facing project overview (create when ready)
├── src/                ← Source code (to be created)
├── tests/              ← Test suite (to be created)
├── docs/               ← Documentation (to be created)
└── .github/
    └── workflows/      ← CI/CD pipelines (to be created)
```

---

## Conventions for AI Assistants

### Before Making Changes

1. **Read files before editing them.** Never modify code you haven't read.
2. **Understand the context.** Check related files, tests, and imports.
3. **Prefer editing existing files** over creating new ones.

### Code Style

- Follow the style already established in the codebase (once code exists).
- Do not add unnecessary comments, docstrings, or type annotations to code you didn't change.
- Do not refactor code beyond what was requested.

### Scope Control

- Only make changes directly requested or clearly necessary.
- Do not add features, extra configurability, or "improvements" beyond the task.
- Do not add error handling for scenarios that cannot happen.
- Do not create abstractions for one-time operations.

### Security

- Never introduce command injection, XSS, SQL injection, or other OWASP Top 10 vulnerabilities.
- Never commit secrets, API keys, or credentials to the repository.
- Validate at system boundaries (user input, external APIs) only.

### Testing

- Write tests for new functionality when a test suite exists.
- Ensure existing tests pass before committing.
- Do not mark tasks complete if tests are failing.

---

## Environment Variables

> **Update this section** as configuration needs are established.

Copy `.env.example` to `.env` and fill in values (create `.env.example` when needed):

```bash
cp .env.example .env
```

Never commit `.env` files containing real secrets.

---

## CI/CD

> **Update this section** when GitHub Actions workflows are added.

Planned pipeline stages:
- Lint and format check
- Unit tests
- Build / compile
- (Deploy on merge to main)

---

## Key Design Decisions

> **Update this section** as architectural decisions are made.

Record important architectural or design decisions here so future contributors (human and AI) understand the reasoning:

| Decision | Rationale |
|----------|-----------|
| *(none yet)* | *(project not started)* |

---

## How to Update This File

When the project evolves, update the relevant sections:

1. Replace placeholder commands with actual commands.
2. Update the project structure tree.
3. Add real environment variables.
4. Document key design decisions as they are made.
5. Add CI/CD workflow details when pipelines are configured.
