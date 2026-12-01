import Image from "next/image";

type IconProps = {
  src: string;
  width: number;
  height?: number;
  className?: string;
};

export default function Icon({ src, width, height = width, className }: IconProps) {
  return (
    <Image
      src={src}
      alt=""
      width={width}
      height={height}
      className={className}
      aria-hidden="true"
      unoptimized
    />
  );
}
