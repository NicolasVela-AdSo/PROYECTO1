import { Usuario } from "./usuario.js"
import { ServicioUsuario } from "./serviciousuario.js"

const servicio = new ServicioUsuario()

servicio.agregar(new Usuario(1,"Oscar"))
servicio.agregar(new Usuario(2,"Ana"))

console.log(servicio.listar())