/**
 * The paginated API response interface
 * @param T - The type of the data (array of items)
 * @returns The API response
 */
declare interface IPaginatedApiResponse<T> {
  count: number; // The total number of items
  next: string | null; // The URL to the next page
  previous: string | null; // The URL to the previous page
  results: T; // The data
}
