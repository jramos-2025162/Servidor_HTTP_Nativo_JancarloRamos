import { createServer } from "http";
import { handleClientesRoutes } from "../routes/clientes";
import { handleProductosRoutes } from "../routes/productos";

const PORT = 3000;

const server = createServer(async (req, res) => {
    res.setHeader("Content-Type", "application/json");

    const url = req.url ?? "";
    const method = req.method ?? "";

    try {
        const esProducto = await handleProductosRoutes(req, res, url, method);
        if (esProducto) return;

        const esCliente = await handleClientesRoutes(req, res, url, method);
        if (esCliente) return;

        res.writeHead(404);
        res.end(JSON.stringify({ mensaje: "La ruta no fue encontrada" }));

    } catch (error) {
        res.writeHead(500);
        res.end(JSON.stringify({ mensaje: "Error interno del servidor", detalle: (error as Error).message }));
    }
});

server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});