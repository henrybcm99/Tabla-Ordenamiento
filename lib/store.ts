import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type SortDirection = 'asc' | 'desc' | null;

export interface SortColumn {
  field: string;
  direction: SortDirection;
}

interface SortState {
  sortColumns: SortColumn[];
  setSortColumns: (columns: SortColumn[]) => void;
  addSortColumn: (field: string, direction: SortDirection) => void;
  toggleSort: (field: string, isMulti: boolean) => void;
  clearSort: () => void;
}

export const useSortStore = create<SortState>()(
  persist(
    (set, get) => ({
      sortColumns: [],

      setSortColumns: (columns) => set({ sortColumns: columns }),

      addSortColumn: (field, direction) => set((state) => {
        const filtered = state.sortColumns.filter((col) => col.field !== field);
        if (direction === null) {
          return { sortColumns: filtered };
        }
        return { sortColumns: [...filtered, { field, direction }] };
      }),

      toggleSort: (field, isMulti) => set((state) => {
        const existing = state.sortColumns.find((col) => col.field === field);
        let newDirection: SortDirection = 'asc';

        if (existing) {
          if (existing.direction === 'asc') {
            newDirection = 'desc';
          } else if (existing.direction === 'desc') {
            newDirection = null;
          }
        }

        if (isMulti) {
          const filtered = state.sortColumns.filter((col) => col.field !== field);
          if (newDirection === null) {
            return { sortColumns: filtered };
          }
          return { sortColumns: [...filtered, { field, direction: newDirection }] };
        } else {
          if (newDirection === null) {
            return { sortColumns: [] };
          }
          return { sortColumns: [{ field, direction: newDirection }] };
        }
      }),

      clearSort: () => set({ sortColumns: [] }),
    }),
    {
      name: 'sort-storage',
    }
  )
);
