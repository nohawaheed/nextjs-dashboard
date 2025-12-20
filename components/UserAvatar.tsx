import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface CustomAvatarProps {
  src: string;
  alt: string;
  fallback?: string;
  className?: string; // overrides avatar size/shape
  size?: "sm" | "md" | "lg"; // optional predefined sizes
  rounded?: "full" | "lg" | "md"; // optional rounded presets
}

const sizeClasses = {
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-12 w-12",
};

const roundedClasses = {
  full: "rounded-full",
  lg: "rounded-lg",
  md: "rounded-md",
};

export default function UserAvatar({
  src,
  alt,
  fallback,
  className,
  size = "md",
  rounded = "full",
}: CustomAvatarProps) {
  const initials =
    fallback ||
    alt?.charAt(0)?.toUpperCase() ||
    src?.charAt(0)?.toUpperCase() ||
    "U";

  return (
    <Avatar
      className={cn(
        sizeClasses[size],
        roundedClasses[rounded],
        className
      )}
    >
      <AvatarImage src={src} alt={alt} />
      <AvatarFallback>{initials}</AvatarFallback>
    </Avatar>
  );
}
