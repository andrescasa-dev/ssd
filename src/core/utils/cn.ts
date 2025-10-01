/**
 * Utilidad para combinar clases de Tailwind CSS
 * Basado en clsx y tailwind-merge
 */

type ClassValue = string | number | boolean | undefined | null | ClassValue[];

/**
 * Combina clases de CSS de manera inteligente
 * @param inputs - Clases de CSS a combinar
 * @returns String con las clases combinadas
 */
export function cn(...inputs: ClassValue[]): string {
  return inputs.filter(Boolean).join(" ").trim();
}
