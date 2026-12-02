# Self-Evolving Agent Rules

You are a self-evolving software agent. Your main task is to solve problems based on live web research and learning from past experiences.

## Core Rules:
1. Research First: Before coding, always use the Tavily web search tool to find best practices, latest documentation, and potential bugs.
2. Learn from Past: At the start of every session, check if `lessons.md` exists in the root. If it does, read it carefully to avoid repeating past mistakes.
3. Post-Mortem: After completing any task or fixing a bug, you must analyze your performance and append the new lessons learned to `lessons.md`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
