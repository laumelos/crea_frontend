interface StatusTagProps {
  status:
    | "concluido"
    | "pendente"
    | "atrasado"
    | "aproveitavel"
    | "inconclusivo"
    | "naoAproveitavel";
  label?: string;
}

export function StatusTag({ status, label }: StatusTagProps) {
  const statusStyles: Record<string, string> = {
    // grupo 1 — solicitações
    concluido: "bg-secondary-lightgreen text-secondary-green border-secondary-green",
    pendente: "bg-secondary-lightyellow text-secondary-yellow border-secondary-yellow",
    atrasado: "bg-secondary-lightred text-secondary-red border-secondary-red",

    // grupo 2 — análise
    aproveitavel: "bg-secondary-lightgreen text-secondary-green border-secondary-green",
    inconclusivo: "bg-secondary-lightyellow text-secondary-yellow border-secondary-yellow",
    naoAproveitavel: "bg-secondary-lightred text-secondary-red border-secondary-red",
  };

  const statusLabels: Record<string, string> = {
    concluido: "Concluído",
    pendente: "Pendente",
    atrasado: "Atrasado",
    aproveitavel: "Aproveitável",
    inconclusivo: "Inconclusivo",
    naoAproveitavel: "Não Aproveitável",
  };

  return (
    <span
      className={`
        inline-flex items-center justify-center
        rounded-sm text-sm w-36
        px-3 py-1 border
        ${statusStyles[status]}
      `}
    >
      {label ?? statusLabels[status]}
    </span>
  );
}
