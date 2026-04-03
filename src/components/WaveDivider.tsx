interface WaveDividerProps {
  /** Fill color — should match the background of the section below (or above if flipped) */
  color?: string;
  /** Flip vertically so the wave points downward instead of upward */
  flip?: boolean;
  className?: string;
}

export default function WaveDivider({
  color = '#0b0914',
  flip = false,
  className = '',
}: WaveDividerProps) {
  return (
    <div
      className={`w-full overflow-hidden leading-none ${flip ? 'rotate-180' : ''} ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 90"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="block w-full h-[60px] sm:h-[80px] lg:h-[90px]"
      >
        <path
          d="M0,40 C180,80 360,0 540,40 C720,80 900,0 1080,40 C1260,80 1380,20 1440,40 L1440,90 L0,90 Z"
          fill={color}
        />
      </svg>
    </div>
  );
}
