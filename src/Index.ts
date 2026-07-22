import {menuPrincipal } from "./menu/MenuPrincipal";
import "./server/server";


setTimeout(async () => {
    await menuPrincipal();
}, 1000);