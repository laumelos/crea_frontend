"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type IconVariant = "warning" | "danger" | "success" | "neutral";

type InfoCardProps = {
  title: string;
  value: number | string;
  actionText?: string;
  href?: string;
  onAction?: () => void;    
  icon?: ReactNode;
  iconVariant?: IconVariant;
  className?: string;
  buttonClassName?: string;
};

const iconRingClasses: Record<IconVariant, string> = {
  warning: "ring-amber-200/60 bg-amber-50 text-amber-500",
  danger: "ring-red-200/60 bg-red-50 text-red-500",
  success: "ring-emerald-200/60 bg-emerald-50 text-emerald-500",
  neutral: "ring-gray-200/60 bg-gray-50 text-gray-500",
};

export default function InfoCard({
  title,
  value,
  actionText = "Ver todos",
  href,
  onAction,
  icon,
  iconVariant = "warning",
  className = "",
  buttonClassName = "",
}: InfoCardProps) {
  const ButtonInner = (
    <>
      <ArrowUpRight className="mr-2 h-5 w-5" />
      {actionText}
    </>
  );

  return (
    <div
      className={`rounded-xl border border-gray-200 bg-white shadow-sm p-6 ${className}`}
    >
      <div className="flex items-start justify-between">
        <h3 className="text-lg font-medium text-gray-800 leading-snug max-w-[75%]">
          {title}
        </h3>

        {icon && (
          <span
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full ring-2 ${iconRingClasses[iconVariant]}`}
            aria-hidden
          >
            {icon}
          </span>
        )}
      </div>

      <div className="mt-6 flex items-center gap-6">
        <div className="text-5xl font-semibold text-gray-800 leading-none">
          {value}
        </div>

        {href ? (
          <Link
            href={href}
            className={`inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 transition-colors text-base ${buttonClassName}`}
          >
            {ButtonInner}
          </Link>
        ) : (
          <button
            type="button"
            onClick={onAction}
            className={`inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 transition-colors text-base ${buttonClassName}`}
          >
            {ButtonInner}
          </button>
        )}
      </div>
    </div>
  );
}