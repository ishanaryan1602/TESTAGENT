import 'server-only';

type Level = 'info' | 'warn' | 'error';
type Meta = Record<string, unknown>;

export interface Log {
  info(message: string, meta?: Meta): void;
  warn(message: string, meta?: Meta): void;
  error(message: string, meta?: Meta): void;
}

/** One JSON line per event, with the same fields and key order as the backend logger. */
function write(level: Level, module: string, message: string, meta: Meta = {}): void {
  const { requestId, ...rest } = meta;
  console.log(
    JSON.stringify({
      timestamp: new Date().toISOString(),
      level,
      service: 'frontend',
      module,
      requestId,
      message,
      ...rest,
    }),
  );
}

export function getLogger(module: string): Log {
  return {
    info: (message, meta) => write('info', module, message, meta),
    warn: (message, meta) => write('warn', module, message, meta),
    error: (message, meta) => write('error', module, message, meta),
  };
}
