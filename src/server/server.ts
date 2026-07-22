//Ruta de conexion o de acceso para que el cliente (Postman) pueda acceder a la API
import { createServer } from "http";
import {router} from "../router/router";

const servidor = createServer(async(req, res) => {
    await router(req,res);})

servidor.listen(3000, () => {
    console.log("\n============================");
    console.log("Servidor Iniciado");
    console.log("http://localhost:3000")
    console.log("\n============================");

});