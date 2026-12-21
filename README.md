# Pairwise

Pairwise is a browser editor for reviewing code together in a shared session.

## Quick start

Use Node.js 22 and an empty local PostgreSQL database. The example assumes a server on 127.0.0.1 port 55439. Replace the connection URL with your own local database before applying the schema. Use a dedicated database because the seed creates a demo user and sessions.

```sh
npm ci
cp .env.example .env
# Edit DATABASE_URL in .env, then load it in this shell.
set -a
. ./.env
set +a
npm run db:push
npx tsx server/seed.ts
```

Copy the printed user ID. Generate a random token with `openssl rand -hex 32` and store it privately. In the same shell, enter the ID and token when prompted.

```bash
read -r -p 'User ID: ' user_id
read -rs -p 'Token: ' token
digest=$(printf '%s' "$token" | openssl dgst -sha256 -r | cut -d' ' -f1)
unset token
export PAIRWISE_ACCESS_DIGESTS=$(printf '{"%s":"%s"}' "$user_id" "$digest")
npm run dev
```

Open http://localhost:5178 and use the ID and token for HTTP Basic authentication. An empty digest map denies access. Keep the origin and port aligned. Use HTTPS when hosting.

## What it does

- Edit files with Monaco and share updates over WebSockets.
- Browse snapshots, compare revisions and replay session history.
- Add inline comments, review participants and manage session status.
- Browse project files and create or delete files when authorized.

## Stack

React, TypeScript, Vite, Express, WebSockets, Drizzle and PostgreSQL.

## Tests

Run `npm run check`, `npm test` and `npm run build`. The tests cover HTTP and WebSocket access.

## Project structure

[client](client) contains the editor. [server](server) handles requests and database access. [shared](shared) defines the schema.

## Results

After seeding, the demo user can open the sample sessions. No performance benchmark is published here.

## License

[MIT](LICENSE)
