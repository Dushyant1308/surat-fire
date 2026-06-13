function FireExtinguisherIcon({ className }) {
  return (
    <svg
      viewBox="0 0 52 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="14" y="26" width="24" height="50" rx="2" fill="#E1393E" />
      <rect x="14" y="64" width="24" height="4" fill="white" />
      <rect x="20" y="16" width="12" height="12" fill="#333B3E" />
      <rect x="16" y="10" width="20" height="8" rx="1" fill="#333B3E" />
      <path
        d="M32 14 C38 14 42 18 42 24 L42 28"
        stroke="#333B3E"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <rect x="30" y="24" width="6" height="4" rx="1" fill="#333B3E" />
    </svg>
  );
}

const logoSize = {
  icon: "h-12 w-9",
  title: "text-lg leading-[0.92]",
  tagline: "text-[10px]",
  line: "mt-1 pt-1",
  gap: "gap-3",
};

export default function Logo() {
  const s = logoSize;

  return (
    <div className="inline-flex flex-col">
      <div className={`flex items-center ${s.gap}`}>
        <FireExtinguisherIcon className={`shrink-0 ${s.icon}`} />
        <div
          className={`font-bold uppercase tracking-wide text-agnix-dark ${s.title}`}
        >
          <div>SURAT</div>
          <div>FIRE</div>
          <div>SAFETY</div>
        </div>
      </div>
      <div className={`border-t-2 border-agnix-primary ${s.line}`}>
        <p
          className={`text-right font-medium leading-snug text-agnix-dark/75 ${s.tagline}`}
        >
          A brand of{" "}
          <span className="font-black tracking-tight text-agnix-dark">
            AGNI
            <span className="relative inline-block">
              X
              <span className="absolute -right-px top-0 h-1.5 w-1.5 rotate-45 bg-agnix-primary" />
            </span>
          </span>
        </p>
      </div>
    </div>
  );
}
