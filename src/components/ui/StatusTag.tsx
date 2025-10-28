interface StatusTagProps {
  status: "concluido" | "pendente" | "atrasado"
  label?: string
}

export function StatusTag({ status, label }: StatusTagProps) {
  const statusStyles = {
    concluido: "bg-secondary-lightgreen text-secondary-green border-secondary-green",
    pendente: "bg-secondary-lightyellow text-secondary-yellow border-secondary-yellow",
    atrasado: "bg-secondary-lightred text-secondary-red border-secondary-red",
  }

  return (
    <span
      className={`
        inline-flex items-center justify-center
        rounded-sm text-sm w-36
        px-3 py-1 text-base border-[1px]
        ${statusStyles[status]}
      `}
    >
      {label ??
        (status === "concluido"
          ? "Concluído"
          : status === "pendente"
          ? "Pendente"
          : "Atrasado")}
    </span>
  )
}
