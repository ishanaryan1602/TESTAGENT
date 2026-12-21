import { composeApp } from './composition';
import { config } from './shared/config';
import { closeLogger, getLogger } from './shared/logger';

const log = getLogger('server');

const { app, close } = composeApp();

const server = app.listen(config.PORT, () => {
  log.info('server started', { port: config.PORT, env: config.NODE_ENV });
});

let shuttingDown = false;

/** Stops taking new requests, lets running ones finish, flushes the logs, then exits. */
function shutdown(reason: string, exitCode: number): void {
  if (shuttingDown) return;
  shuttingDown = true;
  log.info('shutting down', { reason });

  // Do not wait forever for a stuck connection.
  setTimeout(() => process.exit(1), 10_000).unref();

  server.close(() => {
    // Close the database first so its last log lines are flushed with the others.
    void close()
      .catch((error: Error) => log.error(error.message, { code: 'DB_DISCONNECT_FAILED', stack: error.stack }))
      .then(() => closeLogger())
      .then(() => process.exit(exitCode));
  });
  server.closeIdleConnections();
}

process.on('SIGTERM', () => shutdown('SIGTERM', 0));
process.on('SIGINT', () => shutdown('SIGINT', 0));

process.on('unhandledRejection', (reason) => {
  const error = reason instanceof Error ? reason : new Error(String(reason));
  log.error(error.message, { code: 'UNHANDLED_REJECTION', stack: error.stack });
  shutdown('unhandledRejection', 1);
});

process.on('uncaughtException', (error) => {
  log.error(error.message, { code: 'UNCAUGHT_EXCEPTION', stack: error.stack });
  shutdown('uncaughtException', 1);
});
