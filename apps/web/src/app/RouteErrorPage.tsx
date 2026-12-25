import { isRouteErrorResponse, Link, useRouteError } from "react-router";

function describeError(error: unknown): string {
  if (isRouteErrorResponse(error)) {
    return `${error.status} ${error.statusText}`;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return "Unknown error";
}

export function RouteErrorPage() {
  const error = useRouteError();

  return (
    <div role="alert" className="grid gap-3 p-4">
      <h1 className="text-2xl font-semibold">Something went wrong</h1>
      <p className="text-muted">{describeError(error)}</p>
      <Link to="/" className="text-accent underline">
        Back to home
      </Link>
    </div>
  );
}
