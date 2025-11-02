import { Product } from './supabase';
import { SortColumn } from './store';

type SortableValue = string | number | Date;

const isValidSortField = (field: string): field is keyof Product => {
  const validFields: (keyof Product)[] = ['name', 'status', 'price', 'created_at', 'stock', 'category'];
  return validFields.includes(field as keyof Product);
};

const getFieldValue = (item: Product, field: string): SortableValue => {
  if (!isValidSortField(field)) {
    throw new Error(`Invalid sort field: ${field}`);
  }

  const value = item[field];

  if (field === 'created_at') {
    return new Date(value);
  }

  if (field === 'price' || field === 'stock') {
    return typeof value === 'number' ? value : 0;
  }

  return String(value);
};

const compareValues = (a: SortableValue, b: SortableValue): number => {
  if (a instanceof Date && b instanceof Date) {
    return a.getTime() - b.getTime();
  }

  if (typeof a === 'number' && typeof b === 'number') {
    return a - b;
  }

  const strA = String(a).toLowerCase();
  const strB = String(b).toLowerCase();
  return strA.localeCompare(strB);
};

export const sortProducts = (products: Product[], sortColumns: SortColumn[]): Product[] => {
  if (sortColumns.length === 0) {
    return products;
  }

  const validSortColumns = sortColumns.filter(col => {
    try {
      return isValidSortField(col.field) && col.direction !== null;
    } catch {
      return false;
    }
  });

  if (validSortColumns.length === 0) {
    return products;
  }

  return [...products].sort((a, b) => {
    for (const sortCol of validSortColumns) {
      try {
        const valueA = getFieldValue(a, sortCol.field);
        const valueB = getFieldValue(b, sortCol.field);

        const comparison = compareValues(valueA, valueB);

        if (comparison !== 0) {
          return sortCol.direction === 'asc' ? comparison : -comparison;
        }
      } catch (error) {
        console.error(`Error sorting by ${sortCol.field}:`, error);
        continue;
      }
    }
    return 0;
  });
};

export const getSortIcon = (field: string, sortColumns: SortColumn[]): string => {
  const sortCol = sortColumns.find(col => col.field === field);
  if (!sortCol || sortCol.direction === null) return '';
  return sortCol.direction === 'asc' ? '↑' : '↓';
};

export const getSortOrder = (field: string, sortColumns: SortColumn[]): number | null => {
  const index = sortColumns.findIndex(col => col.field === field);
  return index >= 0 ? index + 1 : null;
};
