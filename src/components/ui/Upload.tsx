import Image from "next/image";
import { ComponentProps, ReactNode } from "react";
import { Button as UIButton } from "./Button";
import { Input as InputUpload } from "./Input";
import { Trash2 } from "lucide-react";
import { Progress as ProgressUpload } from "./Progress";

type IconProps = ComponentProps<typeof Image>;
type ProgressProps = ComponentProps<typeof ProgressUpload>;

interface ChildrenProps {
  children: ReactNode;
}

function Root({ children }: ChildrenProps) {
  return (
    <div className="w-full px-4 sm:px-14.5 py-10 bg-[var(--color-primary-100)] border outline-dashed outline-[var(--color-primary-300)] rounded-lg flex flex-col items-center justify-center">
      {children}
    </div>
  );
}

function RootInstitutionalImage({ children }: ChildrenProps) {
  return (
    <div className="w-[300px] h-[300px] px-14.5 py-10 bg-[var(--color-primary-200)] border outline-[var(--color-primary-500)] rounded-full flex flex-col items-center justify-center mb-7">
      {children}
    </div>
  );
}

function Icon({ alt, ...rest }: IconProps) {
  return <Image {...rest} alt={alt} />;
}

function Title({ children }: ChildrenProps) {
  return (
    <h3 className="text-lg text-center font-semibold text-[var(--color-primary-300)]">
      {children}
    </h3>
  );
}

function Subtitle({ children }: ChildrenProps) {
  return (
    <span className="text-xs text-[var(--color-primary-300)] mb-5 text-center">{children}</span>
  );
}

function Label({
  children,
  htmlFor,
}: {
  children: ReactNode;
  htmlFor: string;
}) {
  const labelText = typeof children === "string" ? children : "Selecionar arquivo";
  return (
    <UIButton
      label={labelText}
      size="md"
      onClick={() => {
        const input = document.getElementById(htmlFor) as HTMLInputElement | null;
        input?.click();
      }}
    />
  );
}

type InputProps = ComponentProps<typeof InputUpload>;

function Input({ ...rest }: InputProps) {
  return (
    <InputUpload type="file" className="hidden" accept="image/*" {...rest} />
  );
}

function Group({ children }: ChildrenProps) {
  return <div className="flex flex-col gap-4 mb-8">{children}</div>;
}

function Item({ children }: { children: ReactNode }) {
  return (
    <div className="flex bg-[var(--color-primary-200)] px-4 py-2.5 rounded-lg w-full gap-4">
      {children}
    </div>
  );
}

function Column({ children }: ChildrenProps) {
  return (
    <div className="w-full flex flex-col justify-between gap-2">{children}</div>
  );
}

function Details({ children }: ChildrenProps) {
  return <div className="flex w-full h-full justify-between">{children}</div>;
}

function Info({ children }: ChildrenProps) {
  return (
    <div className="flex items-center gap-2 w-full overflow-hidden">
      {children}
    </div>
  );
}

function Name({ children }: ChildrenProps) {
  return (
    <h3 className="text-[var(--color-primary-600)] text-sm truncate max-w-[200px]">{children}</h3>
  );
}

function Size({ children }: ChildrenProps) {
  return (
    <span className="text-[var(--color-primary-300)] text-sm whitespace-nowrap">{children}</span>
  );
}

function Trash({ onClick }: { onClick?: () => void }) {
  return (
    <Trash2
      className="w-4 h-4.5 hover:text-[var(--color-secondary-red)] hover:cursor-pointer"
      onClick={onClick}
    />
  );
}

function ProgressGroup({ children }: ChildrenProps) {
  return (
    <div className="flex items-center justify-between gap-5">{children}</div>
  );
}

function Progress({ value, max = 100, ...rest }: ProgressProps) {
  return (
    <ProgressUpload
      value={value}
      max={max}
      className="bg-[var(--color-primary-300)]/40 max-w-[90%] h-1"
      {...rest}
    />
  );
}

function Percentage({ children }: ChildrenProps) {
  return <span className="text-xs">{children}</span>;
}

function SuccessContainer({ children }: ChildrenProps) {
  return <div className="flex items-center gap-1.5">{children}</div>;
}

function Completed({ children }: ChildrenProps) {
  return (
    <span className="text-sm text-[var(--color-primary-500)] font-medium">
      {children}
    </span>
  );
}

export const Upload = {
  Root,
  RootInstitutionalImage,
  Icon,
  Title,
  Subtitle,
  Label,
  Input,
  Group,
  Item,
  Column,
  Details,
  Info,
  Name,
  Size,
  Trash,
  ProgressGroup,
  Progress,
  Percentage,
  SuccessContainer,
  Completed,
};
