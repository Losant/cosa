import { createError, createTypedError } from 'omnibelt';

/**
 * Custom errors.
 * @namespace errors
 */
export default {

  /**
   * Error used when an action results in a conflict between documents.
   */
  Conflict: createTypedError({
    type: 'Conflict',
    message: 'Document conflict',
    statusCode: 409
  }),

  /**
   * Error used when validation of a document fails.
   */
  Validation: (cause) => {
    const result = createError('Validation');
    result.message = cause.message;
    result.statusCode = 400;

    Object.defineProperty(result, 'cause', {
      value: cause,
      configurable: true,
      enumerable: false
    });

    return result;
  }
};
