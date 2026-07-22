import { IncomingMessage, ServerResponse } from "http";
import { ClientesController } from "../controllers/clientesController";

const controller = new ClientesController();

export async function handleClientesRoutes(req: IncomingMessage, res: ServerResponse, url: string, method: string) {

    // Metodo Listar todos los clientes
    if (method === "GET" && url === "/clientes") {
        const clientes = await controller.listar();
        res.writeHead(200);
        res.end(JSON.stringify(clientes));
        return true;
    }

    // Metodo Buscar un cliente por ID
    if (method === "GET" && url.startsWith("/clientes/")) {
        const id = url.split("/")[2];
        const cliente = await controller.buscar(id);

        if (!cliente) {
            res.writeHead(404);
            res.end(JSON.stringify({ mensaje: "El cliente no fue encontrado" }));
            return true;
        }

        res.writeHead(200);
        res.end(JSON.stringify(cliente));
        return true;
    }

    // Metodo Agregar un cliente
    if (method === "POST" && url === "/clientes") {
        let body = "";
        req.on("data", (chunk: Buffer) => { body += chunk.toString(); });
        req.on("end", async () => {
            try {
                const nuevoCliente = JSON.parse(body);
                await controller.agregar(nuevoCliente);
                res.writeHead(201);
                res.end(JSON.stringify({ mensaje: "El cliente fue agregado correctamente" }));
            } catch (error) {
                res.writeHead(400);
                res.end(JSON.stringify({ mensaje: (error as Error).message }));
            }
        });
        return true;
    }

    // Metodo Actualizar un cliente
    if (method === "PUT" && url.startsWith("/clientes/")) {
        const id = url.split("/")[2];
        let body = "";
        req.on("data", (chunk: Buffer) => { body += chunk.toString(); });
        req.on("end", async () => {
            try {
                const datos = JSON.parse(body);
                await controller.actualizar(id, datos);
                res.writeHead(200);
                res.end(JSON.stringify({ mensaje: "El cliente fue actualizado correctamente" }));
            } catch (error) {
                res.writeHead(400);
                res.end(JSON.stringify({ mensaje: (error as Error).message }));
            }
        });
        return true;
    }

    // Metodo Eliminar un cliente
    if (method === "DELETE" && url.startsWith("/clientes/")) {
        const id = url.split("/")[2];
        try {
            await controller.eliminar(id);
            res.writeHead(200);
            res.end(JSON.stringify({ mensaje: "El cliente fue eliminado correctamente" }));
        } catch (error) {
            res.writeHead(404);
            res.end(JSON.stringify({ mensaje: (error as Error).message }));
        }
        return true;
    }

    return false;
}