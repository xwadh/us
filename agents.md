# Agents

This repository follows a split `server/` and `client/` workspace layout.

## Root Commands

- `pnpm install`
- `pnpm dev:server`
- `pnpm dev:client`
- `pnpm build`
- `pnpm lint`
- `pnpm test`

## Default Expectations

- Keep backend logic inside `server/`.
- Keep frontend views, state, and UI inside `client/`.
- Prefer small, verifiable changes.
- Update documentation when commands, workflows, or setup steps change.
