# HostCraft

A self-hosted web app for creating and managing Minecraft servers on your own hardware. Each Minecraft server runs in its own Docker container using [itzg's image](https://github.com/itzg/docker-minecraft-server).

The full requirements are in [docs/SRS_hostcraft.md](docs/SRS_hostcraft.md).

## Getting started

You need Node.js 24 or newer. Docker will also be needed once server creation is implemented.

Start the backend on http://localhost:3000:

```bash
cd backend
npm install
npm run dev
```

Start the frontend in a second terminal (Vite prints the URL):

```bash
cd frontend
npm install
npm run dev
```

To check that the backend works, open http://localhost:3000/api/v1/servers. It returns `[]` as long as there are no servers.

| Command | Folder | What it does |
|---|---|---|
| `npm run typecheck` | `backend` | Checks types. Node runs TypeScript without checking it, so run this before you push. |
| `npm run lint` | `frontend` | Runs the linter |
| `npm run build` | `frontend` | Checks types and builds the frontend |

## Architecture

| Part | Technology |
|---|---|
| Frontend | React, Vite |
| Backend | Express 5, TypeScript run directly by Node (no build step) |
| Database | SQLite through the built-in `node:sqlite` |
| Minecraft servers | Docker image `itzg/minecraft-server`, controlled with `dockerode` (planned) |

The backend is split by feature, not by technical layer. Everything about servers is in one folder:

```
backend/
├── app.ts                    starts Express and mounts each feature's router
├── shared/
│   └── db.ts                 database connection and all CREATE TABLE statements
└── features/
    ├── auth/
    └── servers/
        ├── servers.routes.ts   which URL calls which function
        ├── getServers.ts       one endpoint
        ├── servers.db.ts       all SQL for this feature
        └── serverProperties.ts type and defaults for the server settings
```

A request passes through the files in this order:

```
app.ts → servers.routes.ts → getServers.ts → servers.db.ts → shared/db.ts
```

### Rules

These apply to everyone, including AI assistants.

- **One file per endpoint**, named after what it does (`startServer.ts`). It exports one handler function.
- **SQL only in `<feature>.db.ts`.** The only exception is `CREATE TABLE`, which belongs in `shared/db.ts`.
- **No HTTP in `<feature>.db.ts`.** No `req`, `res` or status codes. Return `undefined` if nothing was found and let the endpoint decide on the 404.
- **Imports go one way**, as shown above. A feature never imports `app.ts`.
- **`shared/` is only for things no feature owns**, such as the database connection.
- **Plain functions**, no classes and no extra service layer.
- **Validate request data in the endpoint.** TypeScript types don't exist at runtime, so `req.body` can contain anything.
- **Pass values into SQL with `?`**, never by building the string yourself.
- **Include `.ts` in relative imports**, and use `import type` for types. `enum` doesn't work here, use string unions.
- **Don't store the live status of a server.** Docker is the source of truth for that.
- **New column or `properties`?** Add a column if the backend makes decisions with the value or the database must enforce something. Otherwise it goes into the `properties` JSON.

### Adding an endpoint

Use `GET /api/v1/servers` as the example to copy.

1. Add the query to `features/<feature>/<feature>.db.ts`.
2. Create `features/<feature>/<endpoint>.ts` with the handler function.
3. Register it in `features/<feature>/<feature>.routes.ts`.
4. For a new feature, also mount its router in `app.ts`.

### Changing the database

The database is the file `backend/app.db`. It's created on the first start and is not in Git.

There are no migrations yet. `CREATE TABLE IF NOT EXISTS` doesn't change a table that already exists, so after changing a table, stop the backend, delete `backend/app.db*` and start it again. **This deletes your local data.**

## Contributing

Nobody pushes directly to `main`. Every change gets its own branch and a pull request.

**1. Start a new branch from the latest `main`**

```bash
git switch main
git pull
git switch -c feat/start-server
```

**2. Commit and push**

```bash
git add <files>
git commit -m "Add start server endpoint"
git push -u origin feat/start-server
```

Then open a pull request on GitHub. Once it's merged, go back to step 1 for the next change.

**If `main` has moved on while you were working**

Commit your work first, then put your commits on top of the latest `main`. You don't need to switch branches or stash:

```bash
git fetch origin
git rebase origin/main
```

If there's a conflict, fix the files, then run `git add <files>` and `git rebase --continue`. To cancel and go back to how it was, run `git rebase --abort`.

If you had already pushed the branch, the next push needs:

```bash
git push --force-with-lease
```

Rebasing rewrites your commits, so only do it on a branch that you alone work on. If you share the branch, use `git merge origin/main` instead and push normally.
