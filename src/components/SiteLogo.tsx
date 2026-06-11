interface SiteLogoProps {
  className?: string
  size?: number
}

export function SiteLogo({ className = '', size = 44 }: SiteLogoProps) {
  return (
    <img
      src="/logo.png"
      alt=""
      width={size}
      height={size}
      className={`rounded-lg object-cover ${className}`}
      draggable={false}
    />
  )
}
