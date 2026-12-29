
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combina classes CSS e resolve conflitos do Tailwind CSS.
 *
 * Exemplo:
 * cn("px-4 py-2", condition && "bg-violet-500", className)
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Combina classes condicionais sem resolver conflitos Tailwind.
 * Útil quando a ordem original das classes precisa ser preservada.
 */
export function cx(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

/**
 * Formata valores numéricos em moeda brasileira.
 */
export function formatCurrency(
  value: number,
  currency = "BRL",
): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency,
  }).format(value);
}

/**
 * Formata datas para apresentação em português brasileiro.
 */
export function formatDate(
  date: Date | string,
  options?: Intl.DateTimeFormatOptions,
): string {
  const parsedDate = date instanceof Date ? date : new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    ...options,
  }).format(parsedDate);
}

/**
 * Converte um texto em identificador amigável para URLs.
 */
export function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Limita o tamanho de um texto sem cortar palavras desnecessariamente.
 */
export function truncateText(
  value: string,
  maxLength: number,
  suffix = "...",
): string {
  if (maxLength <= 0) return "";
  if (value.length <= maxLength) return value;

  const limit = Math.max(0, maxLength - suffix.length);
  const truncated = value.slice(0, limit);
  const lastSpace = truncated.lastIndexOf(" ");

  return `${truncated.slice(0, lastSpace > 0 ? lastSpace : limit).trimEnd()}${suffix}`;
}
