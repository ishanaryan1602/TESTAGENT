import path from 'node:path';
import winston from 'winston';
import DailyRotateFile from 'winston-daily-rotate-file';
import { config } from './config';

/** The only logging surface the rest of the code depends on. */
export interface Log {
  info(message: string, meta?: Record<string, unknown>): void;
  warn(message: string, meta?: Record<string, unknown>): void;
  error(message: string, meta?: Record<string, unknown>): void;
}

// One JSON object per line, with a fixed key order so lines are easy to read and to parse.
const jsonLine = winston.format.printf(
  ({ timestamp, level, service, module, requestId, message, ...rest }) =>
    JSON.stringify({ timestamp, level, service, module, requestId, message, ...rest }),
);

const transports: winston.transport[] = [new winston.transports.Console()];

// Tests stay silent and never write files.
if (config.NODE_ENV !== 'test') {
  transports.push(
    new DailyRotateFile({
      dirname: path.resolve(config.LOG_DIR),
      filename: 'backend-%DATE%.log',
      datePattern: 'YYYY-ww', // a new file every week
      maxFiles: '12', // keep 12 weeks
    }),
  );
}

const root = winston.createLogger({
  level: config.LOG_LEVEL,
  silent: config.NODE_ENV === 'test',
  defaultMeta: { service: 'backend' },
  format: winston.format.combine(winston.format.timestamp(), jsonLine),
  transports,
});

export const getLogger = (module: string): Log => root.child({ module });

/** Flushes pending writes. Call before exiting the process. */
export function closeLogger(): Promise<void> {
  return new Promise((resolve) => {
    root.on('finish', () => resolve());
    root.end();
  });
}
