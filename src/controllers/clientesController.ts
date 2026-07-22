import fs from "fs/promises";
import path from "path";

export interface Cliente {
    id: string;
    nombre: string;
    apellido: string;
    correo: string;
    telefono: string;
    estado: string;
}

const filePath = path.resolve("src/data/clientes.json");

export class ClientesController {

    private async leer(): Promise<Cliente[]> {
        try {
            const data = await fs.readFile(filePath, "utf-8");
            return JSON.parse(data);
        } catch {
            return [];
        }
    }

    private async guardar(clientes: Cliente[]): Promise<void> {
        await fs.writeFile(filePath, JSON.stringify(clientes, null, 2), "utf-8");
    }

    private validar(cliente: Cliente): void {
        if (!cliente.nombre || cliente.nombre.trim() === "") {
            throw new Error("El nombre del cliente no puede estar vacío.");
        }
        if (!cliente.correo || !cliente.correo.includes("@")) {
            throw new Error("Debe ingresar un correo válido.");
        }
    }

    async listar(): Promise<Cliente[]> {
        return await this.leer();
    }

    async buscar(id: string): Promise<Cliente | undefined> {
        const clientes = await this.leer();
        return clientes.find(c => c.id === id);
    }

    async agregar(nuevoCliente: Cliente): Promise<void> {
        this.validar(nuevoCliente);

        const clientes = await this.leer();
        if (clientes.some(c => c.id === nuevoCliente.id)) {
            throw new Error(`El cliente con ID ${nuevoCliente.id} ya existe.`);
        }

        clientes.push(nuevoCliente);
        await this.guardar(clientes);
    }

    async actualizar(id: string, datosActualizados: Partial<Cliente>): Promise<void> {
        const clientes = await this.leer();
        const index = clientes.findIndex(c => c.id === id);

        if (index === -1) {
            throw new Error(`El cliente con ID ${id} no existe.`);
        }

        const clienteEditado = { ...clientes[index], ...datosActualizados, id };
        this.validar(clienteEditado);

        clientes[index] = clienteEditado;
        await this.guardar(clientes);
    }

    async eliminar(id: string): Promise<void> {
        const clientes = await this.leer();
        const nuevosClientes = clientes.filter(c => c.id !== id);

        if (nuevosClientes.length === clientes.length) {
            throw new Error(`El cliente con ID ${id} no existe.`);
        }

        await this.guardar(nuevosClientes);
    }
}