export type LogoShape =
  | "wave"
  | "compass"
  | "ribbon"
  | "grid"
  | "circle"
  | "diamond";

export function ClientLogoMark({
  shape,
  className = "h-10 w-auto",
  iconOnly = false,
}: {
  shape: LogoShape;
  className?: string;
  iconOnly?: boolean;
}) {
  switch (shape) {
    case "diamond":
      return (
        <svg
          viewBox={iconOnly ? "0 0 48 48" : "0 0 156 44"}
          className={className}
          fill="none"
          aria-label="Confio"
        >
          <path
            d="M22 4L38 13v18L22 40L6 31V13L22 4Z"
            stroke="currentColor"
            strokeWidth="3.5"
          />
          <circle cx="22" cy="22" r="5" fill="currentColor" />
          {!iconOnly && (
            <text
              x="50"
              y="29"
              fill="currentColor"
              fontSize="21"
              fontWeight="600"
              letterSpacing="-0.03em"
              fontFamily="Inter, sans-serif"
            >
              Confio
            </text>
          )}
        </svg>
      );
    case "wave":
      return (
        <svg
          viewBox={iconOnly ? "0 0 56 44" : "0 0 164 44"}
          className={className}
          fill="none"
          aria-label="WellPath"
        >
          <path
            d="M6 27c5-12 10-12 15 0s10 12 15 0s9-10 14-2"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M10 17c5-7 9-7 13 0s8 7 13 0"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.7"
          />
          {!iconOnly && (
            <text
              x="58"
              y="29"
              fill="currentColor"
              fontSize="20"
              fontWeight="500"
              fontStyle="italic"
              letterSpacing="-0.02em"
              fontFamily="Inter, sans-serif"
            >
              WellPath
            </text>
          )}
        </svg>
      );
    case "circle":
      return (
        <svg
          viewBox={iconOnly ? "0 0 48 48" : "0 0 166 44"}
          className={className}
          fill="none"
          aria-label="Northline"
        >
          <circle cx="22" cy="22" r="15" stroke="currentColor" strokeWidth="3.2" />
          <path
            d="M14 27l8-14 8 14h-5.5l-2.5-4.8L19.5 27H14Z"
            fill="currentColor"
          />
          {!iconOnly && (
            <text
              x="48"
              y="28"
              fill="currentColor"
              fontSize="19"
              fontWeight="600"
              letterSpacing="0.04em"
              fontFamily="Inter, sans-serif"
            >
              NORTHLINE
            </text>
          )}
        </svg>
      );
    case "ribbon":
      return (
        <svg
          viewBox={iconOnly ? "0 0 52 44" : "0 0 154 44"}
          className={className}
          fill="none"
          aria-label="Finrise"
        >
          <path
            d="M6 34L17 10l8.5 14L38 10l6 8-19 16-6.5-10L11 34H6Z"
            fill="currentColor"
          />
          {!iconOnly && (
            <text
              x="54"
              y="29"
              fill="currentColor"
              fontSize="21"
              fontWeight="600"
              letterSpacing="-0.03em"
              fontFamily="Inter, sans-serif"
            >
              Finrise
            </text>
          )}
        </svg>
      );
    case "grid":
      return (
        <svg
          viewBox={iconOnly ? "0 0 48 48" : "0 0 146 44"}
          className={className}
          fill="none"
          aria-label="Ommo"
        >
          <rect
            x="6"
            y="6"
            width="32"
            height="32"
            rx="16"
            stroke="currentColor"
            strokeWidth="2.6"
          />
          <rect
            x="12"
            y="12"
            width="20"
            height="20"
            rx="10"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeDasharray="18 6"
          />
          <circle cx="22" cy="22" r="4" fill="currentColor" />
          {!iconOnly && (
            <text
              x="48"
              y="29"
              fill="currentColor"
              fontSize="21"
              fontWeight="600"
              letterSpacing="-0.02em"
              fontFamily="Inter, sans-serif"
            >
              Ommo
            </text>
          )}
        </svg>
      );
    case "compass":
      return (
        <svg
          viewBox={iconOnly ? "0 0 48 48" : "0 0 152 44"}
          className={className}
          fill="none"
          aria-label="StartX"
        >
          <circle cx="22" cy="22" r="15" stroke="currentColor" strokeWidth="3" />
          <path
            d="M29 15l-4.5 11.5L13 31l4.5-11.5L29 15Z"
            fill="currentColor"
          />
          {!iconOnly && (
            <text
              x="48"
              y="29"
              fill="currentColor"
              fontSize="21"
              fontWeight="600"
              letterSpacing="-0.02em"
              fontFamily="Inter, sans-serif"
            >
              StartX
            </text>
          )}
        </svg>
      );
  }
}
