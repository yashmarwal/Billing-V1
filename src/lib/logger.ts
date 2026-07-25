export const logger = {
  error: (...args: unknown[]) => {
    // A proper logger would send this to a service like Sentry or Datadog in production
    // For now, we wrap console.error to avoid direct console usage in app code.
    console.error(...args);
  },
  warn: (...args: unknown[]) => {
    console.warn(...args);
  },
  info: (...args: unknown[]) => {
    console.info(...args);
  },
  log: (...args: unknown[]) => {
    console.log(...args);
  },
};
