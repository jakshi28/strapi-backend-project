import type { Core } from '@strapi/strapi';

export default ({ env }: Core.Config.Shared.ConfigParams) => {
  const rawAppKeys = env('APP_KEYS', '').trim();
  const quote = rawAppKeys[0];
  const hasWrappedList =
    (quote === '"' || quote === "'") &&
    rawAppKeys.endsWith(quote) &&
    !rawAppKeys.slice(1, -1).includes(quote);
  const keyList = hasWrappedList ? rawAppKeys.slice(1, -1) : rawAppKeys;
  const appKeys = keyList
    .split(/[,\r\n]+/)
    .map((value) => {
      const trimmed = value.trim();
      const keyQuote = trimmed[0];

      if ((keyQuote === '"' || keyQuote === "'") && trimmed.endsWith(keyQuote)) {
        return trimmed.slice(1, -1).trim();
      }

      return trimmed;
    })
    .filter((key) => key.length > 0);

  const isStarting = process.argv.includes('start');

  if (appKeys.length === 0 && isStarting) {
    throw new Error(
      'APP_KEYS environment variable is missing or empty. Set it on the Strapi service in Railway as one line of comma-separated keys, with no quotes.'
    );
  }

  return {
    host: env('HOST', '0.0.0.0'),
    port: env.int('PORT', 1337),
    app: {
      keys: appKeys.length > 0 ? appKeys : ['non-secret-build-placeholder'],
    },
  };
};