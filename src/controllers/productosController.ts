import fs from "fs/promises";
import path from "path";

export interface Producto {
    id: string;
    nombre: string;
    descripcion: string;
    precio: number;
    stock: number;
    categoria: string;
    estado: string;
}

const filePath = path.resolve("src/data/productos.json");

export class ProductosController {

    private async leer(): Promise<Producto[]> {
        try {
            const data = await fs.readFile(filePath, "utf-8");
            return JSON.parse(data);
        } catch {
            return [];
        }
    }

    private async guardar(productos: Producto[]): Promise<void> {
        await fs.writeFile(filePath, JSON.stringify(productos, null, 2), "utf-8");
    }

    private validar(producto: Producto): void {
        if (!producto.nombre || producto.nombre.trim() === "") {
            throw new Error("El nombre del producto no puede estar vacío.");
        }
        if (!producto.categoria || producto.categoria.trim() === "") {
            throw new Error("La categoría no puede estar vacía.");
        }
        if (typeof producto.precio !== "number" || producto.precio < 0) {
            throw new Error("El precio no puede ser negativo ni inválido.");
        }
        if (typeof producto.stock !== "number" || producto.stock < 0) {
            throw new Error("El stock no puede ser negativo ni inválido.");
        }
    }

    async listar(): Promise<Producto[]> {
        return await this.leer();
    }

    async buscar(id: string): Promise<Producto | undefined> {
        const productos = await this.leer();
        return productos.find(p => p.id === id);
    }

    async agregar(nuevoProducto: Producto): Promise<void> {
        this.validar(nuevoProducto);

        const productos = await this.leer();
        if (productos.some(p => p.id === nuevoProducto.id)) {
            throw new Error(`El producto con ID ${nuevoProducto.id} ya existe.`);
        }

        productos.push(nuevoProducto);
        await this.guardar(productos);
    }

    async actualizar(id: string, datosActualizados: Partial<Producto>): Promise<void> {
        const productos = await this.leer();
        const index = productos.findIndex(p => p.id === id);

        if (index === -1) {
            throw new Error(`El producto con ID ${id} no existe.`);
        }

        const productoEditado = { ...productos[index], ...datosActualizados, id };
        this.validar(productoEditado);

        productos[index] = productoEditado;
        await this.guardar(productos);
    }

    async eliminar(id: string): Promise<void> {
        const productos = await this.leer();
        const nuevosProductos = productos.filter(p => p.id !== id);

        if (nuevosProductos.length === productos.length) {
            throw new Error(`El producto con ID ${id} no existe.`);
        }

        await this.guardar(nuevosProductos);
    }
}