interface perfilUsuario {
    username: string,
    email: string,
    edad: number,
    biografia?: string,
    telefono?: number
}

const usuario1: perfilUsuario = {username:'Carlos', email: 'Carlos@email.com', edad: 30, biografia:'Me encanta la barbacoa y las tardes de verano', telefono:690533991}
const usuario2: perfilUsuario = {username:'Ruiz', email: 'Ruiz@email.com', edad: 34 }

console.log(usuario1)
console.log(usuario2)