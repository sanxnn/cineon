import { EmptyState } from "@/components/ui/empty-state";

export default function NotFound() {
  return (
    <EmptyState
      title="Page not found"
      message="The page you're looking for doesn't exist."
      actionHref="/"
      actionLabel="Back to home"
    />
  );
}
