interface PageHeaderProps {
  title: string
  subtitle?: string
  description?: string
}

export default function PageHeader({ title, subtitle, description }: PageHeaderProps) {
  return (
    <header className="flex flex-col gap-1 sm:gap-2 mb-10">
      
      <h1 className="text-xl sm:text-2xl">{title}</h1>
      {description && (
        <h2 className="text-sm sm:text-base">{description}</h2>
      )}
      {subtitle && (
        <h4 className="text-primary-500! text-sm sm:text-base">
          {subtitle}
        </h4>
      )}
    </header>
  )
}
