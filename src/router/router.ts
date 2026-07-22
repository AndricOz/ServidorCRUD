//Crear una funcion para poder exponer peticiones en postman
import { IncomingMessage, ServerResponse } from "http";
import { UsuarioService } from "../services/UsuarioService";
import { validarIdUsuario } from "../validations/UserValidations";

const service = new UsuarioService();

export async function router(req: IncomingMessage, res: ServerResponse) {
    res.setHeader("Content-Type", "application/json");
    //Operador de coalescencia nula
    const url = req.url ?? "";
    const metodo = req.method ?? "";

    try {
        // GET | Listar Usuarios
        if (metodo === "GET" && url === "/usuarios") {
            const usuarios = await service.listar();
            res.writeHead(200);
            res.end(JSON.stringify(usuarios));
            return;
        }

        //POST | Agregar Usuarios
        if (metodo === "POST" && url === "/usuarios/post") {
            let body = "";
            req.on("data", chunk => {
                body += chunk;
            });
            req.on("end", async () => {
                try {
                    const usuario = JSON.parse(body);
                    await service.agregar(usuario);
                    res.writeHead(201);
                    res.end(JSON.stringify({
                        mensaje: "Usuario agregado correctamente."
                    }))
                } catch (error) {
                    res.writeHead(500);
                    res.end(JSON.stringify({
                        mensaje: (error as Error).message
                    }))
                };
            })
        }

        //GET | Buscar Usuario por ID
        if (metodo === "GET" && url.startsWith("/usuarios/buscar/")) {
            try {
                const separador = url.split("/");
                const id = Number(separador[3]);
                validarIdUsuario(id);
                const usuario = await service.buscar(id);
                res.writeHead(200);
                res.end(JSON.stringify(usuario));
                return;
            } catch (error) {
                res.writeHead(404);
                res.end(JSON.stringify({
                    mensaje: "Usuario no encontrado."
                }))
            }
        }

        //Actualizar
        if (metodo === "PUT" && url === "/usuarios/put") {
            let body = "";
            req.on("data", chunk => {
                body += chunk;
            });
            req.on("end", async () => {
                try {
                    const usuario = JSON.parse(body);
                    await service.actualizar(usuario);
                    res.writeHead(200);
                    res.end(JSON.stringify({
                        mensaje: "Usuario actualizado correctamente."
                    }))
                } catch (error) {
                    res.writeHead(500);
                    res.end(JSON.stringify({
                        mensaje: (error as Error).message
                    }))
                };
            })
        }

        //Eliminar
        if (metodo === "DELETE" && url.startsWith("/usuarios/delete/")) {
            try {
                const separador = url.split("/");
                const id = Number(separador[3]);
                await service.eliminar(id);
                res.writeHead(204);
                res.end(JSON.stringify({
                    mensaje: "Usuario eliminado correctamente."
                }))
            } catch (error) {
                res.writeHead(404);
                res.end(JSON.stringify({
                    mensaje: "Usuario no encontrado"
                }))

            }
        }

    } catch (error) {
        res.writeHead(500);
        res.end(JSON.stringify({ mensaje: (error as Error).message }));
    }

}