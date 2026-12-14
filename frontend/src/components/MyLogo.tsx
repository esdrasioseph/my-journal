const MyLogo = () => {
  return (
    <div>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        width="64"
        height="64"
        fill="none"
        className="ml-4 size-8"
      >
        <defs>
          <linearGradient
            id="bgGradient"
            x1="4"
            y1="4"
            x2="60"
            y2="60"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stop-color="#6366F1" />
            <stop offset="100%" stop-color="#8B5CF6" />
          </linearGradient>
        </defs>

        <rect
          x="4"
          y="4"
          width="56"
          height="56"
          rx="16"
          fill="url(#bgGradient)"
        />

        <rect x="18" y="14" width="28" height="36" rx="4" fill="#FFFFFF" />

        <path d="M23 14V50" stroke="#C7D2FE" stroke-width="1.75" />

        <path d="M37 14H43V24.5L40 22.2L37 24.5V14Z" fill="#FBBF24" />

        <path
          d="M34.5 27.5C34.5 31 36.5 33 40 33C36.5 33 34.5 35 34.5 38.5C34.5 35 32.5 33 29 33C32.5 33 34.5 31 34.5 27.5Z"
          fill="#6366F1"
        />
        <circle cx="39.5" cy="28" r="1.2" fill="#A78BFA" />

        <path
          d="M28.5 43H40.5"
          stroke="#CBD5E1"
          stroke-width="2"
          stroke-linecap="round"
        />
      </svg>
    </div>
  );
};

export default MyLogo;
