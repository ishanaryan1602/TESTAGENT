import type { RequestHandler } from 'express';
import type { ZodType } from 'zod';
import { ValidationError } from '../errors';

type Source = 'body' | 'params';

/** Checks one part of the request with a Zod schema and replaces it with the parsed value. */
export function validate(schema: ZodType, source: Source = 'body'): RequestHandler {
  return (req, _res, next) => {
    const result = schema.safeParse(req[source]);

    if (!result.success) {
      const details = result.error.issues.map((issue) => ({
        field: issue.path.join('.') || source,
        issue: issue.message,
      }));
      next(new ValidationError(details, `Invalid request ${source}`));
      return;
    }

    req[source] = result.data;
    next();
  };
}
