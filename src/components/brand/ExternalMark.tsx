/** Small "leaves this site" mark for links that open SportsConnect or another outside site in a new tab. */
const ExternalMark = ({ className = "" }: { className?: string }) => (
  <>
    <svg viewBox="0 0 16 16" width="0.9em" height="0.9em" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d="M9.5 2.5h4v4M13.5 2.5l-6 6M11.5 9.5v3a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h3" />
    </svg>
    <span className="sr-only"> (opens in a new tab)</span>
  </>
);

export default ExternalMark;
