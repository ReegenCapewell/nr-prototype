interface AvatarProps {
  src: string
  alt: string
  className?: string
}

export default function Avatar({ src, alt, className = '' }: AvatarProps) {
  return (
    <div className={`relative rounded-full overflow-hidden aspect-square ${className}`}>
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
        loading="lazy"
      />
    </div>
  )
}
