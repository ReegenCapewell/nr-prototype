import { HTMLAttributes, forwardRef } from 'react'

type DivProps = HTMLAttributes<HTMLDivElement>

export const Card = forwardRef<HTMLDivElement, DivProps>(({ className = '', children, ...props }, ref) => (
  <div
    ref={ref}
    className={`bg-white rounded-2xl shadow-md overflow-hidden ${className}`}
    {...props}
  >
    {children}
  </div>
))
Card.displayName = 'Card'

export const CardHeader = forwardRef<HTMLDivElement, DivProps>(({ className = '', children, ...props }, ref) => (
  <div ref={ref} className={`p-6 pb-0 ${className}`} {...props}>
    {children}
  </div>
))
CardHeader.displayName = 'CardHeader'

export const CardTitle = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(
  ({ className = '', children, ...props }, ref) => (
    <h3 ref={ref} className={`font-heading text-xl font-semibold text-[#1E293B] ${className}`} {...props}>
      {children}
    </h3>
  )
)
CardTitle.displayName = 'CardTitle'

export const CardContent = forwardRef<HTMLDivElement, DivProps>(({ className = '', children, ...props }, ref) => (
  <div ref={ref} className={`p-6 ${className}`} {...props}>
    {children}
  </div>
))
CardContent.displayName = 'CardContent'

export const CardFooter = forwardRef<HTMLDivElement, DivProps>(({ className = '', children, ...props }, ref) => (
  <div ref={ref} className={`p-6 pt-0 flex items-center ${className}`} {...props}>
    {children}
  </div>
))
CardFooter.displayName = 'CardFooter'
