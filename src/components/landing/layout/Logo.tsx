import Image from "next/image";

export default function Logo({ size = 24 }: { size?: number; strikeId?: number }) {
  return (
    <Image 
      src="/logo.png" 
      alt="Zenora UI Logo" 
      width={size} 
      height={size} 
      className="shrink-0 object-contain rounded-md" 
      style={{ width: "auto", height: "auto" }}
    />
  );
}
