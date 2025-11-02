'use client';

import { useEffect, useState } from 'react';
import { supabase, Product } from '@/lib/supabase';
import { useSortStore } from '@/lib/store';
import { sortProducts, getSortIcon, getSortOrder } from '@/lib/sorting';
import { ArrowUpDown, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

export default function ProductsTable() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { sortColumns, toggleSort, clearSort } = useSortStore();

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('products')
      .select('*');

    if (error) {
      console.error('Error loading products:', error);
    } else {
      setProducts(data || []);
    }
    setLoading(false);
  };

  const handleHeaderClick = (field: string, event: React.MouseEvent) => {
    const isMulti = event.shiftKey;
    toggleSort(field, isMulti);
  };

  const sortedProducts = sortProducts(products, sortColumns);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 hover:bg-green-100';
      case 'inactive':
        return 'bg-red-100 text-red-800 hover:bg-red-100';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100';
      default:
        return 'bg-gray-100 text-gray-800 hover:bg-gray-100';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  interface ColumnConfig {
    field: keyof Product;
    label: string;
    render?: (value: any, product: Product) => React.ReactNode;
  }

  const columns: ColumnConfig[] = [
    { field: 'name', label: 'Nombre' },
    {
      field: 'status',
      label: 'Estado',
      render: (value) => (
        <Badge className={getStatusColor(value)}>
          {value === 'active' ? 'Activo' : value === 'inactive' ? 'Inactivo' : 'Pendiente'}
        </Badge>
      ),
    },
    {
      field: 'price',
      label: 'Precio',
      render: (value) => <span className="font-mono">{formatPrice(value)}</span>,
    },
    {
      field: 'stock',
      label: 'Stock',
      render: (value) => (
        <span className={value === 0 ? 'text-red-600 font-semibold' : ''}>{value}</span>
      ),
    },
    { field: 'category', label: 'Categoría' },
    {
      field: 'created_at',
      label: 'Fecha',
      render: (value) => <span className="text-muted-foreground">{formatDate(value)}</span>,
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold tracking-tight">Productos</h2>
          {/* <p className="text-sm text-muted-foreground">
            {sortColumns.length > 0 ? (
              <>
                Ordenado por:{' '}
                {sortColumns.map((col, idx) => (
                  <span key={col.field}>
                    <strong>{col.field}</strong> {col.direction === 'asc' ? '↑' : '↓'}
                    {idx < sortColumns.length - 1 && ', '}
                  </span>
                ))}
              </>
            ) : (
              'Haz clic en una columna para ordenar. Usa Shift+clic para ordenar por múltiples columnas.'
            )}
          </p> */}
        </div>
        {sortColumns.length > 0 && (
          <Button onClick={clearSort} variant="outline" size="sm">
            <X className="h-4 w-4 mr-2" />
            Limpiar orden
          </Button>
        )}
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map((column) => {
                const sortOrder = getSortOrder(column.field, sortColumns);
                const sortIcon = getSortIcon(column.field, sortColumns);
                const isActive = sortOrder !== null;

                return (
                  <TableHead
                    key={column.field}
                    className="cursor-pointer select-none hover:bg-muted/50 transition-colors"
                    onClick={(e) => handleHeaderClick(column.field, e)}
                  >
                    <div className="flex items-center gap-2">
                      <span className={isActive ? 'font-bold' : ''}>{column.label}</span>
                      <div className="flex items-center gap-1">
                        {sortIcon ? (
                          <span className="text-lg font-bold">{sortIcon}</span>
                        ) : (
                          <ArrowUpDown className="h-4 w-4 text-muted-foreground" />
                        )}
                        {sortOrder !== null && sortColumns.length > 1 && (
                          <span className="text-xs bg-primary text-primary-foreground rounded-full w-5 h-5 flex items-center justify-center font-semibold">
                            {sortOrder}
                          </span>
                        )}
                      </div>
                    </div>
                  </TableHead>
                );
              })}
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedProducts.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length} className="text-center py-8 text-muted-foreground">
                  No hay productos disponibles
                </TableCell>
              </TableRow>
            ) : (
              sortedProducts.map((product) => (
                <TableRow key={product.id} className="hover:bg-muted/50 transition-colors">
                  {columns.map((column) => (
                    <TableCell key={`${product.id}-${column.field}`}>
                      {column.render
                        ? column.render(product[column.field], product)
                        : product[column.field]}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <div className="text-sm text-muted-foreground">
        Mostrando {sortedProducts.length} producto{sortedProducts.length !== 1 ? 's' : ''}
      </div>
    </div>
  );
}
