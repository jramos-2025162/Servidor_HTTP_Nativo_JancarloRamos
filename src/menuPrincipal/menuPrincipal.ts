import promptSync from "prompt-sync";
import { ProductosController } from "../controllers/productosController";
import { ClientesController } from "../controllers/clientesController";

const prompt = promptSync({ sigint: true });
const productosCtrl = new ProductosController();
const clientesCtrl = new ClientesController();

export async function iniciarMenuPrincipal(): Promise<void> {
    let continuar = true;

    while (continuar) {
        console.log("\n===============================");
        console.log("         Menú Principal          ");
        console.log("=================================");
        console.log("1. Gestionar Productos");
        console.log("2. Gestionar Clientes");
        console.log("3. Salir");

        const opcion = prompt("Seleccione una opción : ");

        switch (opcion.trim()) {
            case "1":
                await menuProductos();
                break;
            case "2":
                await menuClientes();
                break;
            case "3":
                console.log("\nSaliendo del programa muchad gracias por haberme usado");
                continuar = false;
                process.exit(0);
            default:
                console.log("\nOpción invalida, intetelo nuevamente porfavor");
        }
    }
}

async function menuProductos(): Promise<void> {
    console.log("\nMenú de productos");
    console.log("1. Listar productos");
    console.log("2. Buscar producto por ID");
    console.log("3. Agregar producto");
    console.log("4. Eliminar producto");
    console.log("5. Volver al menú principal");

    const opcion = prompt("Seleccione una opción: ");

    try {
        switch (opcion.trim()) {
            case "1": {
                const lista = await productosCtrl.listar();
                console.log("\nLista de productos");
                console.table(lista);
                break;
            }
            case "2": {
                const id = prompt("Ingrese el ID a buscar porfavor: ");
                const producto = await productosCtrl.buscar(id.trim());
                if (producto) {
                    console.log("\nProducto encontrado correctamente", producto);
                } else {
                    console.log("\nHubo un error, producto no encontrado");
                }
                break;
            }
            case "3": {
                const id = prompt("ID: ");
                const nombre = prompt("Nombre: ");
                const descripcion = prompt("Descripción: ");
                const precioStr = prompt("Precio: ");
                const stockStr = prompt("Stock: ");
                const categoria = prompt("Categoría: ");

                await productosCtrl.agregar({
                    id: id.trim(),
                    nombre: nombre.trim(),
                    descripcion: descripcion.trim(),
                    precio: parseFloat(precioStr),
                    stock: parseInt(stockStr, 10),
                    categoria: categoria.trim(),
                    estado: "DISPONIBLE"
                });
                console.log("\nPRoducto agregado correctamente");
                break;
            }
            case "4": {
                const idEliminar = prompt("Ingrese el ID del producto a eliminar porfavor: ");
                await productosCtrl.eliminar(idEliminar.trim());
                console.log("\nProducto elimiado correctamente");
                break;
            }
            case "5":
                break;
            default:
                console.log("\nHubo un error, intelo nuevamente");
        }
    } catch (error) {
        console.log(`\nHubo un error: ${(error as Error).message}`);
    }
}

async function menuClientes(): Promise<void> {
    console.log("\nMenu de CLientes");
    console.log("1. Listar clientes");
    console.log("2. Buscar cliente por ID");
    console.log("3. Agregar cliente");
    console.log("4. Eliminar cliente");
    console.log("5. Volver al menú principal");

    const opcion = prompt("Seleccione una opción: ");

    try {
        switch (opcion.trim()) {
            case "1": {
                const lista = await clientesCtrl.listar();
                console.log("\nLista de CLientes");
                console.table(lista);
                break;
            }
            case "2": {
                const id = prompt("Ingrese el ID del cliente: ");
                const cliente = await clientesCtrl.buscar(id.trim());
                if (cliente) {
                    console.log("\nEl cliente que busca fue encontrado", cliente);
                } else {
                    console.log("\nEl cliente que busca no fue encontrado");
                }
                break;
            }
            case "3": {
                const id = prompt("ID: ");
                const nombre = prompt("Nombre: ");
                const apellido = prompt("Apellido: ");
                const correo = prompt("Correo (correo@gmail.com): ");
                const telefono = prompt("Teléfono: ");

                await clientesCtrl.agregar({
                    id: id.trim(),
                    nombre: nombre.trim(),
                    apellido: apellido.trim(),
                    correo: correo.trim(),
                    telefono: telefono.trim(),
                    estado: "ACTIVO"
                });
                console.log("\nEl Cliente fue agragado con exito");
                break;
            }
            case "4": {
                const idEliminar = prompt("Ingrese el ID del cliente que quiere eliminar ");
                await clientesCtrl.eliminar(idEliminar.trim());
                console.log("\nEl cliente fue eliminado con exito");
                break;
            }
            case "5":
                break;
            default:
                console.log("\nOpcion incorrecta intentelo nuevamente");
        }
    } catch (error) {
        console.log(`\nHubo un error: ${(error as Error).message}`);
    }
}