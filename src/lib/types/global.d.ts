/**
 * The route search params interface
 */
declare type IRouteSearchParams = Record<string, string | string[] | undefined>;

/**
 * The default route props interface
 */
declare interface IRouteProps {
  searchParams: Promise<IRouteSearchParams>;
}

declare interface IErrorBoundaryProps {
  error: Error & { digest?: string };
  reset: () => void;
}
