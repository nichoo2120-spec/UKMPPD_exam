interface SisterFlowAvatarProps {
  mood?: 'idle' | 'speaking' | 'thinking' | 'ready';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<SisterFlowAvatarProps['size']>, string> = {
  xs: 'w-6 h-6',
  sm: 'w-8 h-8',
  md: 'w-10 h-10',
  lg: 'w-12 h-12',
};

export function SisterFlowAvatar({
  mood = 'idle',
  size = 'md',
  className = '',
}: SisterFlowAvatarProps) {
  const isSpeaking = mood === 'speaking';
  const isThinking = mood === 'thinking';
  const isReady = mood === 'ready';

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${SIZE_CLASSES[size]} ${className}`}
    >
      {(isSpeaking || isReady) && (
        <span
          className={`absolute inset-0 rounded-full border-2 border-teal-primary/45 ${
            isSpeaking ? 'sf-ping' : 'sf-soft-pulse'
          }`}
        />
      )}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`relative w-full h-full ${isSpeaking ? 'sf-bob' : ''}`}
      >
        {/* Antenna stem + glowing bobble */}
        <path
          d="M32 13V8"
          stroke="#0F6B63"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle
          cx="32"
          cy="6.5"
          r="3.2"
          className={isThinking || isReady ? 'sf-antenna-glow' : ''}
          fill={isSpeaking ? '#F59E0B' : '#2CA398'}
        />

        {/* Cute headphones / ears */}
        <rect x="6" y="27" width="7" height="16" rx="3.5" fill="#0B554F" />
        <rect x="51" y="27" width="7" height="16" rx="3.5" fill="#0B554F" />
        <rect x="8" y="31" width="3" height="8" rx="1.5" fill="#8CD4CB" />
        <rect x="53" y="31" width="3" height="8" rx="1.5" fill="#8CD4CB" />

        {/* Rounded bot head shell */}
        <rect
          x="11"
          y="14"
          width="42"
          height="39"
          rx="16"
          fill="#0F6B63"
          stroke="#0B554F"
          strokeWidth="1.5"
        />

        {/* Tiny subtle nurse/sister headband strip with mini cross */}
        <path
          d="M22 14.8H42C41.2 18.2 38.2 20 32 20C25.8 20 22.8 18.2 22 14.8Z"
          fill="#E3F0ED"
        />
        <path
          d="M32 15.6V18.8M30.4 17.2H33.6"
          stroke="#0F6B63"
          strokeWidth="1.3"
          strokeLinecap="round"
        />

        {/* Cream screen face plate */}
        <rect x="16.5" y="22.5" width="31" height="24.5" rx="10.5" fill="#F5F8F7" />

        {/* Rosy cheeks */}
        <ellipse
          cx="22"
          cy="38.2"
          rx="3"
          ry="1.8"
          fill="#F4A5AE"
          fillOpacity={isSpeaking ? '0.85' : '0.62'}
        />
        <ellipse
          cx="42"
          cy="38.2"
          rx="3"
          ry="1.8"
          fill="#F4A5AE"
          fillOpacity={isSpeaking ? '0.85' : '0.62'}
        />

        {/* Eyes */}
        {isSpeaking ? (
          <>
            {/* Happy curved smiling eyes while talking */}
            <path
              d="M22.2 33.4C23.1 30.6 26.9 30.6 27.8 33.4"
              stroke="#172826"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M36.2 33.4C37.1 30.6 40.9 30.6 41.8 33.4"
              stroke="#172826"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </>
        ) : isThinking ? (
          <>
            <circle cx="25.5" cy="31.5" r="2.7" fill="#172826" />
            <circle cx="26.4" cy="30.6" r="0.9" fill="#FFFFFF" />
            <circle cx="39.5" cy="31.5" r="2.7" fill="#172826" />
            <circle cx="40.4" cy="30.6" r="0.9" fill="#FFFFFF" />
          </>
        ) : (
          <g className="sf-blink">
            <circle cx="25" cy="32.5" r="3" fill="#172826" />
            <circle cx="26.1" cy="31.4" r="1.05" fill="#FFFFFF" />
            <circle cx="39" cy="32.5" r="3" fill="#172826" />
            <circle cx="40.1" cy="31.4" r="1.05" fill="#FFFFFF" />
          </g>
        )}

        {/* Mouth */}
        {isSpeaking ? (
          <ellipse cx="32" cy="40.2" rx="3.4" ry="2.8" fill="#0F6B63" className="sf-talk" />
        ) : isThinking ? (
          <path
            d="M29.4 40.4H34.6"
            stroke="#0F6B63"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M27.8 38.8C29.1 41.4 34.9 41.4 36.2 38.8"
            stroke="#0F6B63"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        )}

        {/* Subtle chin accent */}
        <path
          d="M26.5 50H37.5"
          stroke="#2CA398"
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity="0.6"
        />
      </svg>
    </span>
  );
}
