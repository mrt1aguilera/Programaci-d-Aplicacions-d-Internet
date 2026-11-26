// Un objecte és una variable on guardem un conjunt estructurat de dades

// Exemple d'objecte:
// let persona = {
//     nom : "Martí Aguilera",
//     dataNaix : new Date("28/08/2007"),
//     alçada : {
//         cm : 180,
//         m : 1.80, 
//     }
// }

// Funció constructora d'objectes: definir una classe
// function Persona(nom, dni, dataNaix) {
//     this.nom = nom
//     this.dni = dni
//     this.dataNaix = new Date(dataNaix)
// }

// Instanciar un objecte Persona (ha de seguir l'estructura de la funció Persona):
// let persona1 = new Persona(
//     "Martí Aguilera",
//     "12345678A",
//     "08/28/2007"
// )

// Amb .this és molt més fàcil organitzar la informació d'un objecte

// Consulta de propietats d'un objecte:
// Sintaxi de punts --> console.log(Persona.nom)
// Notació de claudàtors --> console.log(Persona["nom"])
// Amb la notació de claudàtors els elements d'un objecte es poden recórrer amb un for

// A les variables no guardem els objectes, sino un apuntador (adreça) als objectes

// Encara que dos objectes siguin exactament iguals, dos objectes NO es poden comparar

// Per poder comparar dos objectes cal fer un recorregut i determinar si algun element de l'objecte 1 és diferent al mateix element de l'objecte 2:
// function comparaPersones(Persona1, Persona2) {
//     let iguals = true
//     for (let prop in Persona1) {
//         if (Persona1[prop] !== Persona2[prop]) {
//             iguals = false
//             break
//         }
//     }
//     return iguals
// }

// Dins d'un objecte, una funció s'anomena mètode. Els mètodes gestionen els valors de les propietats

// Podem crear un objecte a través de class:
// class Persona{
//     constructor(nom, dni, dataNaix) {
//         this.nom = nom
//         this.dni = dni
//         this.dataNaix = new Date(dataNaix)
//     }

//     edat() {
//         let avui = new Date()
//         let edat = avui.getFullYear() - this.dataNaix.getFullYear()
//         return edat
//     }
//     edatBona() {
//         let avui = new Date()
//         let edat = avui.getFullYear() - this.dataNaix.getFullYear()
//         let diferenciaMesos = avui.getMonth() - this.dataNaix.getMonth()
//         if (diferenciaMesos < 0 || (diferenciaMesos === 0 && avui.getDate() < this.dataNaix.getDate())) {
//             edat--
//         }
//         return edat
//     }
//     escriuNom(vegades) {
//         for (let i = 0; i < vegades; i++) {
//             console.log(this.nom)
//         }
//     }
// }

