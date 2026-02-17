interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

const Logo = ({ className = "", size = "md" }: LogoProps) => {
  const sizes = {
    sm: "h-8",
    md: "h-12",
    lg: "h-16",
  };

  return (
    <svg
      viewBox="0 0 120 50"
      className={`${sizes[size]} ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Letter A */}
      <rect x="0" y="0" width="35" height="50" rx="2" fill="#F39C12" />
      <rect x="8" y="8" width="12" height="12" fill="white" />
      
      {/* Letter B */}
      <rect x="40" y="0" width="35" height="50" rx="2" fill="#F39C12" />
      <rect x="48" y="8" width="12" height="12" fill="white" />
      <rect x="48" y="30" width="12" height="12" fill="white" />
      
      {/* Letter L */}
      <rect x="80" y="0" width="35" height="50" rx="2" fill="#E67E22" />
      <rect x="88" y="0" width="27" height="38" fill="white" />
    </svg>
  );
};

export default Logo;