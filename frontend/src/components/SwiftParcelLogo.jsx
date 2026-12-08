function SwiftParcelLogo({ variant = 'dark', size = 'md' }) {
  const isLight = variant === 'light';
  const iconSize = size === 'sm' ? 28 : 34;

  return (
    <span className={`sp-logo sp-logo-${variant} sp-logo-${size}`}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          width="36"
          height="36"
          rx="9"
          fill={isLight ? '#FFFFFF' : '#2563EB'}
        />
        <path
          d="M10 13.5L19 9L28 13.5V22.5L19 27L10 22.5V13.5Z"
          fill={isLight ? '#DBEAFE' : '#FFFFFF'}
          fillOpacity={isLight ? '1' : '0.18'}
          stroke={isLight ? '#1E3A8A' : '#FFFFFF'}
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M10 13.5L19 18L28 13.5"
          stroke={isLight ? '#1E3A8A' : '#FFFFFF'}
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M19 18V27"
          stroke={isLight ? '#1E3A8A' : '#FFFFFF'}
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M5 15.5H10.5M4 19.5H8.5"
          stroke={isLight ? '#2563EB' : '#93C5FD'}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
      <span className="sp-logo-text">SwiftParcel</span>
    </span>
  );
}

export default SwiftParcelLogo;
