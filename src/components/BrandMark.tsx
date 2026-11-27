export function BrandMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden border hairline-gold bg-obsidian-deep p-1 ${className}`}
    >
      <img
        src="/images/client-logo-alpha.png"
        alt="HAE Services logo"
        className="h-full w-full object-contain"
      />
    </span>
  );
}
