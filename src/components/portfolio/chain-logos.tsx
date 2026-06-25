import type { SVGProps } from "react";

type ChainIconProps = SVGProps<SVGSVGElement> & { className?: string };

/** Solana — three parallel bars with purple→green gradient */
export function SolanaLogo({ className, ...props }: ChainIconProps) {
  return (
    <svg
      viewBox="0 0 397 311"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Solana"
      {...props}
    >
      <defs>
        <linearGradient id="sol-gradient" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#00FFA3" />
          <stop offset="100%" stopColor="#DC1FFF" />
        </linearGradient>
      </defs>
      <path
        fill="url(#sol-gradient)"
        d="M64.6 237.9c2.4-2.4 5.7-3.8 9.2-3.8h317.4c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1l62.7-62.7z"
      />
      <path
        fill="url(#sol-gradient)"
        d="M64.6 3.8C67.1 1.4 70.4 0 73.8 0h317.4c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1L64.6 3.8z"
      />
      <path
        fill="url(#sol-gradient)"
        d="M333.1 120.1c-2.4-2.4-5.7-3.8-9.2-3.8H6.5c-5.8 0-8.7 7-4.6 11.1l62.7 62.7c2.4 2.4 5.7 3.8 9.2 3.8h317.4c5.8 0 8.7-7 4.6-11.1l-62.7-62.6z"
      />
    </svg>
  );
}

/** Ethereum — diamond shape in Ethereum blue */
export function EthereumLogo({ className, ...props }: ChainIconProps) {
  return (
    <svg
      viewBox="0 0 256 417"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Ethereum"
      {...props}
    >
      <path fill="#627EEA" fillOpacity="0.602" d="M127.961 0l-2.795 9.5v275.668l2.795 2.79 127.962-75.638z" />
      <path fill="#627EEA" d="M127.962 0L0 212.32l127.962 75.639V154.158z" />
      <path fill="#627EEA" fillOpacity="0.602" d="M127.961 312.187l-1.575 1.92v98.199l1.575 4.6L256 236.587z" />
      <path fill="#627EEA" d="M127.962 416.905v-104.72L0 236.585z" />
      <path fill="#627EEA" fillOpacity="0.2" d="M127.961 287.958l127.96-75.637-127.96-58.162z" />
      <path fill="#627EEA" fillOpacity="0.602" d="M0 212.32l127.96 75.638v-133.799z" />
    </svg>
  );
}

/** Base — Coinbase's L2, blue circle with horizontal bar */
export function BaseLogo({ className, ...props }: ChainIconProps) {
  return (
    <svg
      viewBox="0 0 109 109"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Base"
      {...props}
    >
      <circle cx="54.5" cy="54.5" r="54.5" fill="#0052FF" />
      <path
        fill="#fff"
        d="M54.963 92C75.536 92 92.26 75.5 92.26 54.5S75.536 17 54.963 17C34.99 17 18.628 32.6 17.74 52.4h49.675V59H17.74C18.628 78.8 34.99 92 54.963 92z"
      />
    </svg>
  );
}

/** Sui — water droplet shape in Sui blue */
export function SuiLogo({ className, ...props }: ChainIconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Sui"
      {...props}
    >
      <path
        fill="#4DA2FF"
        d="M27.6 18.3L18.4 5.1c-.9-1.3-2.7-1.3-3.6 0L5.6 18.3c-1.1 1.6-1 3.7.3 5.1l5.4 5.8c1.6 1.7 4.2 1.7 5.8 0l5.4-5.8c1-1.4 1.1-3.5.1-5.1zm-3.7 3.5l-5.4 5.8c-.7.8-1.9.8-2.6 0l-5.4-5.8c-.5-.5-.6-1.3-.1-1.9l5.4-7.6c.5-.7 1.4-.7 1.9 0l5.4 7.6c.4.6.3 1.4-.2 1.9z"
      />
      <path
        fill="#4DA2FF"
        d="M21.7 13.8c-.3-.5-.7-.8-1.2-.8s-.9.3-1.2.8L15 20.4c-.3.4-.3 1 0 1.4l3.6 3.9c.5.5 1.2.5 1.7 0l3.6-3.9c.3-.4.3-1 0-1.4l-2.2-6.6z"
      />
    </svg>
  );
}

export type ChainIconKey = "solana" | "ethereum" | "base" | "sui";

export function ChainLogo({
  chain,
  className,
}: {
  chain: ChainIconKey;
  className?: string;
}) {
  switch (chain) {
    case "solana":
      return <SolanaLogo className={className} />;
    case "ethereum":
      return <EthereumLogo className={className} />;
    case "base":
      return <BaseLogo className={className} />;
    case "sui":
      return <SuiLogo className={className} />;
    default:
      return null;
  }
}
