import { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  variant?: 'teal' | 'purple' | 'gray'
  className?: string
}

const variantStyles = {
  teal: 'bg-[#e8f8fc] text-[#1CA3C4] border border-[#1CA3C4]/30',
  purple: 'bg-[#f0eaf9] text-[#4A1D88] border border-[#4A1D88]/30',
  gray: 'bg-gray-100 text-gray-600 border border-gray-200',
}

export default function Badge({ children, variant = 'gray', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium font-body ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  )
}
