/**
 * Converts the route search params to a URL search params object
 * @param searchParams - The route search params
 * @returns The URL search params object
 */
export function convertSearchParams(searchParams: IRouteSearchParams): URLSearchParams {
  const convertedSearchParams: [string, string][] = [];

  Object.entries(searchParams).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      // For arrays, create multiple entries with the same key
      value.forEach((v) => {
        if (v !== undefined) {
          convertedSearchParams.push([key, v]);
        }
      });
    } else if (typeof value !== "undefined" && value !== null) {
      // For single values, create a single entry
      convertedSearchParams.push([key, value]);
    }
    // Skip undefined and null values
  });

  return new URLSearchParams(convertedSearchParams);
}
