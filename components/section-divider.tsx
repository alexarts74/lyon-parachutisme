interface SectionDividerProps {
  variant?: "wave" | "diagonal" | "curve";
  from?: string;
  to?: string;
  flip?: boolean;
}

export default function SectionDivider({
  variant = "wave",
  from = "#ffffff",
  to = "#0f172a",
  flip = false,
}: SectionDividerProps) {
  const transform = flip ? "rotate(180deg)" : undefined;

  if (variant === "wave") {
    return (
      <div className="relative -mt-px -mb-px" style={{ transform }}>
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 80V40C240 80 480 0 720 20C960 40 1200 80 1440 40V80H0Z"
            fill={to}
          />
          <path
            d="M0 0V40C240 80 480 0 720 20C960 40 1200 80 1440 40V0H0Z"
            fill={from}
          />
        </svg>
      </div>
    );
  }

  if (variant === "diagonal") {
    return (
      <div className="relative -mt-px -mb-px" style={{ transform }}>
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block w-full"
          preserveAspectRatio="none"
        >
          <path d="M0 60V0H1440V60L0 0Z" fill={from} />
          <path d="M0 60L1440 0V60H0Z" fill={to} />
        </svg>
      </div>
    );
  }

  // curve
  return (
    <div className="relative -mt-px -mb-px" style={{ transform }}>
      <svg
        viewBox="0 0 1440 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block w-full"
        preserveAspectRatio="none"
      >
        <path
          d="M0 0V30Q720 80 1440 30V0H0Z"
          fill={from}
        />
        <path
          d="M0 30Q720 80 1440 30V60H0Z"
          fill={to}
        />
      </svg>
    </div>
  );
}
