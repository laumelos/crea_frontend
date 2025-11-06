"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "./Button";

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
      className={`rounded-xl border border-gray-200 bg-white shadow-sm p-4 sm:p-6 ${className}`}
    >
      <div className="flex items-start justify-between gap-2 sm:gap-4">
        <h3 className="text-base sm:text-lg font-medium text-gray-800 leading-snug max-w-[75%]">
          {title}
        </h3>

        {icon && (
          <span
            className={`inline-flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full ring-2 flex-shrink-0 ${iconRingClasses[iconVariant]}`}
            aria-hidden
          >
            {icon}
          </span>
        )}
      </div>

      <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 justify-between">
        <div className="text-3xl sm:text-4xl md:text-5xl font-semibold text-gray-800 leading-none">
          {value}
        </div>

        {href ? (
          <Link href={href} className={`w-full sm:w-auto ${buttonClassName}`}>
            <Button
              label={actionText}
              icon={true}
              buttonIcon="arrow"
              size="md"
              width="full"
              className="sm:w-auto"
            />
        </Link>
        ) : (
          <Button
            label={actionText}
            icon={true}
            buttonIcon="arrow"
            size="md"
            width="full"
            className="sm:w-auto"
            onClick={onAction}
          />
        )}
      </div>
    </div>
  );
}