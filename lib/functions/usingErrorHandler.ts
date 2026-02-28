export default function getErrorHandler<T, J extends unknown[]>(
  callback: (...args: J) => Promise<T>
): (...args: J) => Promise<T> {
  return async function (...args: J): Promise<T> {
    try {
      return await callback(...args);
    } catch (error) {
      if (error instanceof Error)
        return error.message as T;
      return error as T;
    }
  };
}
