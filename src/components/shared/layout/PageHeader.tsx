interface PageHeaderProps {
  title: string
  subtitle?: string
  description?: string
}

export default function PageHeader({ title, subtitle, description }: PageHeaderProps) {
  return (
    <header className="flex flex-col gap-1 mb-10">
      
      <h1>{title}</h1>
      {description && (
        <h2>{description}</h2>
      )}
      {subtitle && (
        <h4 className="text-primary-500!">
          {subtitle}
        </h4>
      )}
    </header>
  )
}
