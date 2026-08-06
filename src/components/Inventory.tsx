interface Product {
    id: number;
    nombre: string;
    categoria: string;
    precio: number;
    stock: number;
}

const mockProducts: Product[] = [
    { id: 1, nombre: 'Arroz Superior 5kg', categoria: 'Abarrotes', precio: 18.50, stock: 45 },
    { id: 2, nombre: 'Aceite Vegetal 1L', categoria: 'Abarrotes', precio: 7.20, stock: 30 },
    { id: 3, nombre: 'Leche Evaporada 400g', categoria: 'Lácteos', precio: 3.80, stock: 120 },
    { id: 4, nombre: 'Azúcar Rubia 1kg', categoria: 'Abarrotes', precio: 3.50, stock: 8 },
];

export const Inventory = () => {
    return (
        <div className="card shadow-sm">
            <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
                <h5 className="mb-0">Gestión de Inventario</h5>
                <button className="btn btn-light btn-sm">+ Nuevo Producto</button>
            </div>
            <div className="card-body">
                <div className="table-responsive">
                    <table className="table table-hover align-middle">
                        <thead className="table-light">
                            <tr>
                                <th>ID</th>
                                <th>Producto</th>
                                <th>Categoría</th>
                                <th>Precio</th>
                                <th>Stock</th>
                                <th>Estado</th>
                                <th className="text-center">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mockProducts.map((p) => (
                                <tr key={p.id}>
                                    <td>{p.id}</td>
                                    <td className="fw-bold">{p.nombre}</td>
                                    <td><span className="badge bg-secondary">{p.categoria}</span></td>
                                    <td>S/ {p.precio.toFixed(2)}</td>
                                    <td>{p.stock} u.</td>
                                    <td>
                                        {p.stock > 10 ? (
                                            <span className="badge bg-success">En Stock</span>
                                        ) : (
                                            <span className="badge bg-warning text-dark">Stock Bajo</span>
                                        )}
                                    </td>
                                    <td className="text-center">
                                        <button className="btn btn-sm btn-outline-primary me-2">Editar</button>
                                        <button className="btn btn-sm btn-outline-danger">Eliminar</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};