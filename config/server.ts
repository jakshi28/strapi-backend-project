import type { Core } from '@strapi/strapi';

export default ({ env }: Core.Config.Shared.ConfigParams) => {
  const appKeys = env.array('APP_KEYS');
  console.info(
    `[Strapi config] APP_KEYS defined: ${process.env.APP_KEYS !== undefined}; parsed key count: ${appKeys?.length ?? 0}`
  );

  return {
    host: env('HOST', '0.0.0.0'),
    port: env.int('PORT', 1337),
    app: {
      keys: appKeys,
    },
  };
};