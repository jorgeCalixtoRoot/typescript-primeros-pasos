let mensaje:string = 'Hola mundo'

let conteo = 10 


console.log(mensaje)
console.log(conteo)

const saludar = (saludo:string) => {
    return console.log(saludo)
}

saludar('hola')

interface usuario {
    id:number,
    nombre:string,
    email:string,
    premium?:string
}

const newUser: usuario ={id:1,nombre:'Jorge',email:'algo@algo.com'}

/* Prueba */

// const nombre:string = 'Jorge'
// const edad:number = 29

// const personaje: {nombre: string,edad: number } = {
//     nombre :nombre,
//     edad: edad
// }

// console.log(personaje)


// let nombre:string = 'Jorge'
// let edad:number = 29

// let personaje: {nombre: string,edad: number } = {
//     nombre,
//     edad
// }

// console.log(personaje)

/* Batman */

const nombre:string = 'Bruno diaz'
const ArtesMarciales:string[] = ['karate','Aikido', 'Wing Chun', 'Jiu-Jitsu']
const batman: {nombre: string, artesMarciales: string[] } = {
     nombre :nombre, 
     artesMarciales: ArtesMarciales 
    }
console.log(batman)