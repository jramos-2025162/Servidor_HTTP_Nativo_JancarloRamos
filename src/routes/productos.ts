import { IncomingMessage, ServerResponse } from "http";
import { ProductosController } from "../controllers/productosController";

const controller = new ProductosController();

export async function handleProductosRoutes(req: IncomingMessage, res: ServerResponse, url: string, method: string) {

    // Metodo Listar todos los productos
    if (method === "GET" && url === "/productos") {
        const productos = await controller.listar();
        res.writeHead(200);
        res.end(JSON.stringify(productos));
        return true;
    }

    // Metodo Buscar un producto por ID
    if (method === "GET" && url.startsWith("/productos/")) {
        const id = url.split("/")[2];
        const producto = await controller.buscar(id);

        if (!producto) {
            res.writeHead(404);
            res.end(JSON.stringify({ mensaje: "El producto no fue encontrado" }));
            return true;
        }

        res.writeHead(200);
        res.end(JSON.stringify(producto));
        return true;
    }

    // Metodo Agregar un producto
    if (method === "POST" && url === "/productos") {
        let body = "";
        req.on("data", (chunk: Buffer) => { body += chunk.toString(); });
        req.on("end", async () => {
            try {
                const nuevoProducto = JSON.parse(body);
                await controller.agregar(nuevoProducto);
                res.writeHead(201);
                res.end(JSON.stringify({ mensaje: "El producto fue agregado correctamente" }));
            } catch (error) {
                res.writeHead(400);
                res.end(JSON.stringify({ mensaje: (error as Error).message }));
            }
        });
        return true;
    }

    // Metodo Actualizar un producto
    if (method === "PUT" && url.startsWith("/productos/")) {
        const id = url.split("/")[2];
        let body = "";
        req.on("data", (chunk: Buffer) => { body += chunk.toString(); });
        req.on("end", async () => {
            try {
                const datos = JSON.parse(body);
                await controller.actualizar(id, datos);
                res.writeHead(200);
                res.end(JSON.stringify({ mensaje: "El producto fue actualizado correctamente" }));
            } catch (error) {
                res.writeHead(400);
                res.end(JSON.stringify({ mensaje: (error as Error).message }));
            }
        });
        return true;
    }

    // Metodd eliminar un producto
    if (method === "DELETE" && url.startsWith("/productos/")) {
        const id = url.split("/")[2];
        try {
            await controller.eliminar(id);
            res.writeHead(200);
            res.end(JSON.stringify({ mensaje: "El producto fue eliminado correctamente" }));
        } catch (error) {
            res.writeHead(404);
            res.end(JSON.stringify({ mensaje: (error as Error).message }));
        }
        return true;
    }

    return false;
}