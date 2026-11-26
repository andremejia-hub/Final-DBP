export function validateInput(raw: string, kind: 'text' | 'integer', min: number, max: number):
  { value: string | number; error?: never } | { error: string; value?: never } {
  const text = raw.trim();
  if (kind === 'integer') {
    const number = Number(text);
    if (!text || !Number.isInteger(number) || number < min || number > max) {
      return { error: `Ingresa un entero entre ${min} y ${max}.` };
    }
    return { value: number };
  }
  if (text.length < min || text.length > max) {
    return { error: `Escribe entre ${min} y ${max} caracteres.` };
  }
  return { value: text };
}
