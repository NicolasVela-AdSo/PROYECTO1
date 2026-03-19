"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var usuario_js_1 = require("./usuario.js");
var serviciousuario_js_1 = require("./serviciousuario.js");
var servicio = new serviciousuario_js_1.ServicioUsuario();
servicio.agregar(new usuario_js_1.Usuario(1, "Oscar"));
servicio.agregar(new usuario_js_1.Usuario(2, "Ana"));
console.log(servicio.listar());
