export function PrismMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-gold/45 bg-obsidian-deep p-1 ${className}`}
    >
      <img
        src="/images/client-logo-alpha.png"
        alt="HAE Services logo"
        className="h-full w-full object-contain"
      />
    </span>
  );
}
