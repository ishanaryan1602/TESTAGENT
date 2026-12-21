declare global {
  namespace Express {
    interface Locals {
      /** Set by the request ID middleware on every request. */
      requestId: string;
    }
  }
}

export {};
