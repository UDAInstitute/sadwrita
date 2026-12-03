type WorkDurationsProps = {
  readingTime: string;
  listeningTime?: string;
  className?: string;
};

function ClockIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-3 w-3 shrink-0"
      viewBox="0 0 16 16"
      fill="none"
    >
      <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.25" />
      <path
        d="M8 4.5V8l2.25 1.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.25"
      />
    </svg>
  );
}

export default function WorkDurations({
  readingTime,
  listeningTime,
  className = "",
}: WorkDurationsProps) {
  return (
    <span className={`inline-flex flex-wrap items-center gap-x-4 gap-y-2 ${className}`}>
      <span className="inline-flex items-center gap-2">
        <ClockIcon />
        {readingTime}
      </span>
      {listeningTime && (
        <span className="inline-flex items-center gap-2">
          <ClockIcon />
          {listeningTime} listen
        </span>
      )}
    </span>
  );
}
