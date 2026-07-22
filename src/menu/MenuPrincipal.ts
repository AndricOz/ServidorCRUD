import { rl } from "../utils/Readline";
import { ProductoService } from "../services/ProductoService";
import { ClienteService } from "../services/ClienteService";

const productService = new ProductoService;
const clientService = new ClienteService;


export async function menuProductos() {
    let id: number;
    let nombre: string;
    let descripcion: string;
    let precio: number;
    let stock: number;
    let categoria: string;
    let estado: string;
    let opcion: number = 0
    do {
        console.log("------ MENU PRODUCTOS ------")
        console.log("1. Listar productos")
        console.log("2. Agregar producto")
        console.log("3. Buscar producto")
        console.log("4. Actualizar producto")
        console.log("5. Eliminar producto")
        console.log("6. Salir")

        opcion = Number(await rl.question("Seleccione una opción: "));

        switch (opcion) {
            case 1:
                console.table(await productService.listar())
                break
            case 2:

                id = Number(await rl.question("Ingrese el ID del producto a listar: "))

                nombre = await rl.question("Ingrese el nombre del producto: ");
                descripcion = await rl.question("Ingrese la descripcion del producto: ");
                precio = Number(await rl.question("Ingrese el precio del producto: "));
                stock = Number(await rl.question("Ingrese el stock del producto: "));
                categoria = await rl.question("Ingrese la categoria del producto: ");
                estado = await rl.question("Ingrese el estado del producto: ");

                await productService.agregar({ id, nombre, descripcion, precio, stock, categoria, estado })
                break
            case 3:
                id = Number(await rl.question("Ingrese el ID del producto a buscar: "));
                console.table(await productService.buscar(id));
                break;
            case 4:
                id = Number(await rl.question("Ingrese el ID del producto a actualizar: "))
                nombre = await rl.question("Ingrese el nombre del producto: ");
                descripcion = await rl.question("Ingrese la descripcion del producto: ");
                precio = Number(await rl.question("Ingrese el precio del producto: "));
                stock = Number(await rl.question("Ingrese el stock del producto: "));
                categoria = await rl.question("Ingrese la categoria del producto: ");
                estado = await rl.question("Ingrese el estado del producto: ");

                await productService.actualizar({ id, nombre, descripcion, precio, stock, categoria, estado });
                break
            case 5:
                id = Number(await rl.question("Ingrese el ID del producto que desea eliminar: "));
                await productService.eliminar(id);
                break
            case 6:
                console.log("Saliendo...")
                break
            default:
                console.log("Opción no válida.")
        }
        rl.close;
    } while (opcion !== 6) {

    }
}


export async function menuClientes() {
    let id: number;
    let nombre: string;
    let apellido: string;
    let email: string;
    let telefono: string;
    let direccion: string;
    let estado: string;
    let opcion: number = 0
    do {
        console.log("------ MENU CLIENTES ------")
        console.log("1. Listar clientes")
        console.log("2. Agregar cliente")
        console.log("3. Buscar cliente")
        console.log("4. Actualizar cliente")
        console.log("5. Eliminar cliente")
        console.log("6. Salir")

        opcion = Number(await rl.question("Seleccione una opción: "));

        switch (opcion) {
            case 1:
                console.table(await clientService.listar())
                break
            case 2:

                id = Number(await rl.question("Ingrese el ID del cliente a agregar: "))

                nombre = await rl.question("Ingrese el nombre del cliente: ");
                apellido = await rl.question("Ingrese el apellido del cliente: ");
                email = await rl.question("Ingrese el email del cliente: ");
                telefono = await rl.question("Ingrese el teléfono del cliente: ");
                direccion = await rl.question("Ingrese la dirección del cliente: ");
                estado = await rl.question("Ingrese el estado del cliente: ");


                await clientService.agregar({ id, nombre, apellido, email, telefono, direccion, estado })
                break
            case 3:
                id = Number(await rl.question("Ingrese el ID del cliente a buscar: "));
                console.table(await clientService.buscar(id));
                break;
            case 4:
                id = Number(await rl.question("Ingrese el ID del cliente a actualizar: "))
                nombre = await rl.question("Ingrese el nombre del cliente: ");
                apellido = await rl.question("Ingrese el apellido del cliente: ");
                email = await rl.question("Ingrese el email del cliente: ");
                telefono = await rl.question("Ingrese el teléfono del cliente: ");
                direccion = await rl.question("Ingrese la dirección del cliente: ");
                estado = await rl.question("Ingrese el estado del cliente: ");
                await clientService.actualizar({ id, nombre, apellido, email, telefono, direccion, estado });
                break
            case 5:
                id = Number(await rl.question("Ingrese el ID del cliente que desea eliminar: "));
                await clientService.eliminar(id);
                break
            case 6:
                console.log("Saliendo...")
                break
            default:
                console.log("Opción no válida.")
        }
        rl.close;
    } while (opcion !== 6) {

    }
}

export async function menuPrincipal() {
    let opcion: number = 0
    do {
        console.log("******MENU PRINCIPAL******")
        console.log("1. Productos")
        console.log("2. Clientes")
        console.log("3. Salir")
        opcion = Number(await rl.question("Seleccione una opción: "));
        switch (opcion) {
            case 1:
                await menuProductos();
                break;
            case 2:
                await menuClientes();
                break;
            case 3:
                console.log("Saliendo del programa.");
                break;
            default:
                console.log("Opción no válida.");
                break;
        }
    } while (opcion !== 3) {
    }
}