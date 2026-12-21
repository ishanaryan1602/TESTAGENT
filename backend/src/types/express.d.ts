declare global {
  namespace Express {
    interface Locals {
      /** Set by the request ID middleware on every request. */
      requestId: string;
      /** Set by the authenticate middleware. Only read it on routes that sit behind that middleware. */
      userId: string;
    }
  }
}

export {};
