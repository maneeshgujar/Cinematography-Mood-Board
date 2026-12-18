type EmptyStateProps = {
  title: string;
  message: string;
};

export function EmptyState({ title, message }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-white/15 bg-white/[0.03] px-8 py-24 text-center">
      <p className="text-4xl">{title}</p>
      <p className="max-w-md text-sm text-white/60">{message}</p>
    </div>
  );
}
