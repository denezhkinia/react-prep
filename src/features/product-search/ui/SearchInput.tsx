"use client";

import { cn } from "@/shared/lib/utils";
import { Input } from "@/shared/ui/input";

type SearchInputProps = {
  value: string;
  onChange: (value: string) => void;
  className?: string;
};

export function SearchInput({ value, onChange, className }: SearchInputProps) {
  return (
    <Input
      type="search"
      placeholder="Поиск товаров…"
      aria-label="Поиск товаров"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={cn("w-64", className)}
    />
  );
}
