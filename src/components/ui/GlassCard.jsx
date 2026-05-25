import { cn } from '../../utils/cn'

export default function GlassCard({ children, className, as: Tag = 'div', ...props }) {
  return (
    <Tag
      className={cn(
        'glass rounded-xl p-6',
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  )
}
