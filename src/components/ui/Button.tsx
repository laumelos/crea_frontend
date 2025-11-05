// import { IoSearch } from "react-icons/io5";
// import { PiArrowUpRight } from "react-icons/pi";

// interface ButtonProps {
//   label: string
//   active?: boolean
//   icon?: boolean
//   buttonIcon?: "search" | "arrow"
//   size?: "lg" | "sm"
//   disabled?: boolean
//   onClick?: () => void
// }

// export function Button({
//   label,
//   active = true,
//   icon = false,
//   buttonIcon,
//   size = "lg",
//   disabled = false,
//   onClick,
// }: ButtonProps) {
//   const IconComponent =
//     buttonIcon === "search"
//       ? IoSearch
//       : buttonIcon === "arrow"
//       ? PiArrowUpRight
//       : null

//   // tamanho
//   const sizeClasses =
//     size === "lg"
//       ? "px-4 py-2 text-sm"
//       : "px-3 py-1 text-sm"

//   // estado ativo/inativo
//   const stateClasses = active
//     ? "bg-primary-500 text-primary-50! hover:scale-102"
//     : "bg-primary-200 text-primary-300 cursor-not-allowed"

//   return (
//     <button
//       onClick={onClick}
//       disabled={disabled || !active}
//       className={`
//         flex items-center justify-center gap-2
//         font-medium rounded-sm
//         transition-all duration-150 cursor-pointer
//         ${sizeClasses}
//         ${stateClasses}
//       `}
//     >
//       {icon && IconComponent && <IconComponent size={16} />}
//       {label}
//     </button>
//   )
// }




import { IoDownloadOutline, IoEyeOutline, IoSearch } from "react-icons/io5";
import { PiArrowUpRight, PiFileMagnifyingGlass } from "react-icons/pi";

type ButtonSize = "xs" | "sm" | "md" | "lg" | "xl" | "full";
type ButtonWidth = "auto" | "full";
type ButtonIcon= "search" | "arrow" | "see" | "docSearch" | "download";
type ButtonType= "primary" | "secondary";


interface ButtonProps {
  label: string;
  active?: boolean;
  type?: ButtonType;
  icon?: boolean;
  buttonIcon?: ButtonIcon;
  size?: ButtonSize;
  width?: ButtonWidth;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

export function Button({
  label,
  type = "primary",
  icon = false,
  buttonIcon,
  size = "lg",
  width = "auto",
  disabled = false,
  onClick,
  className = "",
}: ButtonProps) {
  const IconComponent =
       buttonIcon === "search"
      ? IoSearch
      : buttonIcon === "arrow"
      ? PiArrowUpRight
      : buttonIcon === "see"
      ? IoEyeOutline
      : buttonIcon === "docSearch"
      ? PiFileMagnifyingGlass
       : buttonIcon === "download"
      ? IoDownloadOutline
      : null

  // Mapa de tamanhos
  const sizeClassesMap: Record<ButtonSize, string> = {
    xs: "px-2 py-1 text-xs",
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-sm",
    lg: "px-5 py-2.5 text-base",
    xl: "px-6 py-3 text-base",
    full: "h-14 px-6 text-base",
  };

  const sizeClasses = sizeClassesMap[size];

  // Tamanho do ícone baseado no size
  const iconSize =
    size === "xl" || size === "full" ? 20 : size === "lg" ? 18 : 16;

  // Largura
  const widthClasses = width === "full" ? "w-full" : "w-auto";

  // estado ativo/inativo
  const stateClasses = (type=="primary")
    ? "bg-primary-500 text-primary-50! hover:scale-102"
    : "bg-primary-200 text-primary-300!"


  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        flex items-center justify-center gap-2
        font-medium rounded-sm w-max
        transition-all duration-150 cursor-pointer
        ${sizeClasses}
        ${widthClasses}
        ${stateClasses}
        ${className}
      `}
    >
      {icon && IconComponent && <IconComponent size={iconSize} />}
      {label}
    </button>
  );
}