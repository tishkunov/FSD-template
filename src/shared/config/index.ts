export const APP_CONFIG = {
  paginationLimit: 20,
  requestTimeout: 10000,
};

export const EXTERNAL_SERVICES = {
  sentryDSN: import.meta.env.VITE_SENTRY_DSN,
  analyticsKey: import.meta.env.VITE_ANALYTICS_KEY,
};
