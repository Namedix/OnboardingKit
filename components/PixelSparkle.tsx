type PixelSparkleProps = {
  color: 'purple' | 'blue' | 'pink' | 'green'
  size?: 'xs' | 'sm' | 'md' | 'lg'
}

const colorMap = {
  purple: 'bg-purple-500',
  blue: 'bg-blue-500',
  pink: 'bg-pink-500',
  green: 'bg-green-500',
}

const sizeMap = {
  xs: 'w-3 h-3',
  sm: 'w-4 h-4',
  md: 'w-6 h-6',
  lg: 'w-8 h-8',
}

export default function PixelSparkle({ color, size = 'md' }: PixelSparkleProps) {
  const colorClass = colorMap[color]
  const sizeClass = sizeMap[size]
  const pixelSize = size === 'xs' ? 'w-1 h-1' : size === 'sm' ? 'w-1 h-1' : size === 'md' ? 'w-1.5 h-1.5' : 'w-2 h-2'

  return (
    <div className={`${sizeClass} relative animate-pulse`}>
      {/* Center */}
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ${pixelSize} ${colorClass}`} />
      
      {/* Top */}
      <div className={`absolute top-0 left-1/2 -translate-x-1/2 ${pixelSize} ${colorClass} opacity-70`} />
      
      {/* Bottom */}
      <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 ${pixelSize} ${colorClass} opacity-70`} />
      
      {/* Left */}
      <div className={`absolute top-1/2 left-0 -translate-y-1/2 ${pixelSize} ${colorClass} opacity-70`} />
      
      {/* Right */}
      <div className={`absolute top-1/2 right-0 -translate-y-1/2 ${pixelSize} ${colorClass} opacity-70`} />
    </div>
  )
}

