import { Link } from "react-router";

export function NotFoundPage() {
  return (
    <div className="grid gap-3">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p className="text-muted">That address does not exist.</p>
      <Link to="/" className="text-accent underline">
        Back to home
      </Link>
    </div>
  );
}
