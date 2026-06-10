export function BotanicDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 py-8 ${className}`}>
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-[var(--gold)]/60" />
      <svg width="36" height="20" viewBox="0 0 36 20" fill="none" className="text-gold">
        <path d="M2 10 Q9 2 18 10 Q27 18 34 10" stroke="currentColor" strokeWidth="1.2" fill="none" />
        <circle cx="18" cy="10" r="1.6" fill="currentColor" />
      </svg>
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-[var(--gold)]/60" />
    </div>
  );
}
