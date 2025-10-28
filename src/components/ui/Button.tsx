import { IoSearch } from "react-icons/io5";
import { PiArrowUpRight } from "react-icons/pi";

interface ButtonProps {
  label: string
  active?: boolean
  icon?: boolean
  buttonIcon?: "search" | "arrow"
  size?: "lg" | "sm"
  disabled?: boolean
  onClick?: () => void
}

export function Button({
  label,
  active = true,
  icon = false,
  buttonIcon,
  size = "lg",
  disabled = false,
  onClick,
}: ButtonProps) {
  const IconComponent =
    buttonIcon === "search"
      ? IoSearch
      : buttonIcon === "arrow"
      ? PiArrowUpRight
      : null

  // tamanho
  const sizeClasses =
    size === "lg"
      ? "px-4 py-2 text-sm"
      : "px-3 py-1 text-sm"

  // estado ativo/inativo
  const stateClasses = active
    ? "bg-primary-500 text-primary-50! hover:opacity-90"
    : "bg-primary-200 text-primary-300 cursor-not-allowed"

  return (
    <button
      onClick={onClick}
      disabled={disabled || !active}
      className={`
        flex items-center justify-center gap-2
        font-medium rounded-sm
        transition-all duration-150 cursor-pointer
        ${sizeClasses}
        ${stateClasses}
      `}
    >
      {icon && IconComponent && <IconComponent size={16} />}
      {label}
    </button>
  )
}
