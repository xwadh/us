# US Bootstrap

Monorepo for a split frontend and backend web app.

## Project Structure

- `server/`: NestJS backend
- `client/`: Vue 3 + Vite frontend
- `package.json`: root workspace scripts
- `pnpm-workspace.yaml`: workspace package list

## Root Commands

- `pnpm install`
- `pnpm dev:server`
- `pnpm dev:client`
- `pnpm build`
- `pnpm lint`
- `pnpm test`

## Local Development

### Environment Requirements

- Node.js 20+
- pnpm 10+
- PostgreSQL 16+

### Install Dependencies

```bash
pnpm install
```

### Start the Backend

```bash
pnpm --filter server dev
```

### Start the Frontend

```bash
pnpm --filter client dev
```

### Basic Verification

1. Open the client home page in a browser.
2. Confirm the page loads and shows the backend health check status.
3. Confirm the backend health endpoint responds at `GET /api/health`.

