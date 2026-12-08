import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import ProductCard from '../components/ProductCard';
import BuscadorProductos from '../components/BuscadorProductos';
import { filtrarProductos } from '../utils/validaciones';

export default function Productos() {
  const { products } = useData();
  const [termino, setTermino] = useState('');
  const visibles = filtrarProductos(products, termino);

  return (
    <main>
      <section className="productos-lista">
        <h2>Catálogo de Productos</h2>

        <BuscadorProductos productos={products} onBuscar={setTermino} />

        {visibles.length === 0 ? (
          <p className="text-center text-muted">No encontramos productos para "{termino}".</p>
        ) : (
          <div className="grid-productos">
            {visibles.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
