"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ServicioUsuario = void 0;
var ServicioUsuario = /** @class */ (function () {
    function ServicioUsuario() {
        this.usuarios = [];
    }
    ServicioUsuario.prototype.agregar = function (usuario) {
        this.usuarios.push(usuario);
    };
    ServicioUsuario.prototype.listar = function () {
        return this.usuarios;
    };
    return ServicioUsuario;
}());
exports.ServicioUsuario = ServicioUsuario;
