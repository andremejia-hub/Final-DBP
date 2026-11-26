export type Resource = Record<string, unknown>;
export type Operation = Record<string, unknown>;
export interface Page<T> {
  items: T[]; page: number; size: number; totalItems: number; totalPages: number;
}
export interface ApiError { code: string; message: string }
export function value(row: Record<string, unknown>, key: string): string {
  return String(row[key] ?? '');
}
