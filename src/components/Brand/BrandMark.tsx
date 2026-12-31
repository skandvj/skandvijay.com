type BrandMarkProps = {
  className?: string;
  animated?: boolean;
};

const BrandMark = ({ className = '', animated = true }: BrandMarkProps) => {
  return (
    <span
      className={`brand-mark ${animated ? 'brand-mark--live' : ''} ${className}`.trim()}
      aria-hidden="true"
    >
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect
          className="brand-mark__plate"
          x="1.4"
          y="1.4"
          width="37.2"
          height="37.2"
        />
        <rect
          className="brand-mark__trace"
          x="1.4"
          y="1.4"
          width="37.2"
          height="37.2"
        />
        <text
          className="brand-mark__letters"
          x="20"
          y="25.6"
          textAnchor="middle"
        >
          SV
        </text>
      </svg>
    </span>
  );
};

export default BrandMark;
