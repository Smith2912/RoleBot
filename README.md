# RoleBot Self-Host

RoleBot is a Discord reaction-role bot. This fork is prepared for self-hosting on Railway with Railway Postgres.

## Railway Setup

1. Create a Railway project.
2. Add a Postgres database service.
3. Add this repository as a service.
4. In the bot service variables, set:

```env
TOKEN=your_discord_bot_token
CLIENT_ID=your_discord_application_id
DATABASE_URL=${{Postgres.DATABASE_URL}}
SYNC_DB=1
```

5. Deploy the bot service.

This is a Discord worker, not an HTTP website, so it does not need a public domain on Railway.

## Required Discord Settings

Create an application and bot in the Discord Developer Portal, then enable the privileged intents this bot uses:

- Server Members Intent

The bot invite is generated from your `CLIENT_ID` by default. You can override it with `INVITE_URL` if you want a custom permissions link.

## Configuration

Required variables:

- `TOKEN`: Discord bot token.
- `CLIENT_ID`: Discord application ID.
- `DATABASE_URL`: Railway Postgres connection URL.

Optional variables:

- `BOT_NAME`: Display name used by bot responses. Defaults to `RoleBot`.
- `SUPPORT_URL`, `AVATAR_URL`, `VOTE_URL`, `INVITE_URL`: Presentation links.
- `GUILD_WEBHOOK`, `ERROR_WEBHOOK`: Optional Discord logging webhooks.
- `SENTRY_DSN`: Enables Sentry at runtime when set.
- `TEST_GUILD_ID`: Registers slash commands to one guild for faster testing.
- `DISABLE_COMMAND_REGISTRATION=1`: Stops startup from registering slash commands.
- `SYNC_DB=0`: Disables TypeORM auto-sync after you move to migrations.

You can also use explicit Postgres variables instead of `DATABASE_URL`: `POSTGRES_HOST`, `POSTGRES_PORT`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, and `POSTGRES_DATABASE`.

## Local Development

```bash
corepack enable
yarn install --frozen-lockfile
yarn build
yarn start
```

Copy `.env.example` to `.env` for local runs.

## Database Note

This fork keeps TypeORM `synchronize` enabled by default to make first deploys simple. That is convenient for a personal self-host, but a long-running production install should eventually replace it with explicit migrations and then set `SYNC_DB=0`.
