const trimEnv = (key: string) => process.env[key]?.trim() ?? '';

const envFlag = (key: string, defaultValue = false) => {
  const value = trimEnv(key).toLowerCase();

  if (!value) return defaultValue;

  return ['1', 'true', 'yes', 'on'].includes(value);
};

export const BOT_NAME = trimEnv('BOT_NAME') || 'RoleBot';
export const CLIENT_ID = trimEnv('CLIENT_ID');
export const SUPPORT_URL = trimEnv('SUPPORT_URL') || 'https://discord.com/developers/applications';
export const AVATAR_URL = trimEnv('AVATAR_URL') || '';
export const VOTE_URL = trimEnv('VOTE_URL');
export const INVITE_URL =
  trimEnv('INVITE_URL') ||
  `https://discord.com/oauth2/authorize?client_id=${CLIENT_ID}&scope=bot%20applications.commands&permissions=2416035904`;

// .env stuff
export const TOKEN = trimEnv('TOKEN');
export const DATABASE_URL = trimEnv('DATABASE_URL');
export const POSTGRES_HOST = trimEnv('POSTGRES_HOST') || trimEnv('PGHOST');
export const POSTGRES_USER = trimEnv('POSTGRES_USER') || trimEnv('PGUSER');
export const POSTGRES_PASSWORD = trimEnv('POSTGRES_PASSWORD') || trimEnv('PGPASSWORD');
export const POSTGRES_DATABASE =
  trimEnv('POSTGRES_DATABASE') || trimEnv('PGDATABASE') || trimEnv('DB_NAME');
export const POSTGRES_PORT = Number(trimEnv('POSTGRES_PORT') || trimEnv('PGPORT') || 5432);
export const TEST_GUILD_ID = trimEnv('TEST_GUILD_ID');

// Auto-create tables by default for first-time self-hosting.
export const SYNC_DB = envFlag('SYNC_DB', true);
export const DISABLE_COMMAND_REGISTRATION = envFlag('DISABLE_COMMAND_REGISTRATION');
export const DATABASE_SSL = envFlag('DATABASE_SSL');

export const TUTORIAL_VIDEO =
  'https://www.youtube.com/watch?v=2yvY1PZOFGw';

export const hasDatabaseConfig = () =>
  Boolean(DATABASE_URL) ||
  Boolean(POSTGRES_HOST && POSTGRES_USER && POSTGRES_PASSWORD && POSTGRES_DATABASE);

export const validateConfig = () => {
  const missing: string[] = [];

  if (!TOKEN) missing.push('TOKEN');
  if (!CLIENT_ID) missing.push('CLIENT_ID');
  if (!hasDatabaseConfig()) {
    missing.push('DATABASE_URL or POSTGRES_HOST/POSTGRES_USER/POSTGRES_PASSWORD/POSTGRES_DATABASE');
  }

  if (!Number.isInteger(POSTGRES_PORT) || POSTGRES_PORT <= 0) {
    missing.push('valid POSTGRES_PORT');
  }

  if (missing.length) {
    throw new Error(`Missing required configuration: ${missing.join(', ')}`);
  }
};
