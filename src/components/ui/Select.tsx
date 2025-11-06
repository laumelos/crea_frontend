"use client";

import * as React from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import { CaretDown } from "phosphor-react";

export const Select = SelectPrimitive.Root;
export const SelectGroup = SelectPrimitive.Group;
export const SelectValue = SelectPrimitive.Value;

export function SelectTrigger({ children, ...props }: React.ComponentProps<typeof SelectPrimitive.Trigger>) {
    return (
      <SelectPrimitive.Trigger
        className="w-full h-11 px-3 sm:px-4 border bg-[var(--color-primary-100)] border-[var(--color-primary-200)] rounded-lg
                   data-[placeholder]:text-[var(--color-primary-300)]
                   focus:ring-2 focus:ring-[var(--color-primary-500)] focus:border-transparent
                   flex items-center justify-between"
        {...props}
      >
        {children}
        <CaretDown
          size={16}
          className="text-[var(--color-primary-300)] transition-transform duration-150 data-[state=open]:rotate-180"
        />
      </SelectPrimitive.Trigger>
    );
  }
  
  export function SelectContent({ children, ...props }: React.ComponentProps<typeof SelectPrimitive.Content>) {
    return (
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          align="start"
          className="z-50 w-[var(--radix-select-trigger-width)] overflow-hidden rounded-lg border bg-[var(--color-primary-100)] shadow-md"
          {...props}
        >
          <SelectPrimitive.Viewport className="w-full p-1">
            {children}
          </SelectPrimitive.Viewport>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    );
  }

export function SelectItem({
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      className="relative flex w-full cursor-pointer select-none items-center rounded-md px-3 py-2 text-sm outline-none data-[highlighted]:bg-[var(--color-primary-100)] data-[highlighted]:text-[var(--color-primary-600)]"
      {...props}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  );
}