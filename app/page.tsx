'use client';

import ProductsTable from '@/components/products-table';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto py-10 px-4 max-w-7xl">
        <div className="mb-8 space-y-2">
          <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
            Tabla Ordenamiento
          </h1>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <ProductsTable />
        </div>

        {/* <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <h3 className="font-semibold text-blue-900 mb-2">💡 Instrucciones</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• <strong>Clic simple</strong>: Ordena por una columna (asc → desc → sin orden)</li>
            <li>• <strong>Shift + Clic</strong>: Añade ordenamiento multi-columna</li>
            <li>• El orden se mantiene al cambiar de vista (persistencia con Zustand)</li>
            <li>• Validación automática de tipos de datos</li>
          </ul>
        </div> */}
      </div>
    </main>
  );
}
