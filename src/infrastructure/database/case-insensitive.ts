import { Raw } from 'typeorm';

export function caseInsensitiveEqual(value: string) {
  return Raw((column) => `LOWER(${column}) = LOWER(:value)`, { value });
}
