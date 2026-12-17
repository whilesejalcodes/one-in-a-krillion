type PixelCloudProps = {
  className?: string;
};

export default function PixelCloud({ className = "" }: PixelCloudProps) {
  return (
    <svg
      viewBox="0 0 160 64"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <path
        d="
          M0 48
          H16 V40
          H32 V24
          H48 V16
          H64 V0
          H96 V8
          H112 V24
          H128 V32
          H144 V40
          H160 V56
          H0 Z
        "
        fill="#f1f7fa"
      />

      <path
        d="
          M0 48
          H32 V40
          H64 V48
          H96 V40
          H128 V48
          H160 V56
          H0 Z
        "
        fill="#d5e5ed"
      />
    </svg>
  );
}
