
let atletas = [
 {
   nome: "Cesar Abascal",
   notas: [10, 9.34, 8.42, 10, 7.88]
 },
 {
   nome: "Fernando Puntel",
   notas:  [8, 10, 10, 7, 9.33]
 },
 {
   nome: "Daiane Jelinsky",
   notas: [7, 10, 9.5, 9.5, 8]
 },
 {
   nome: "Bruno Castro",
   notas: [10, 10, 10, 9, 9.5]
 }
];

function mediaAtleta(listaAtleta) {
  for(let i = 0; i < listaAtleta.length; i++) {
    let atleta = listaAtleta[i]
    let nome = atleta.nome

    let notasOrdenada = atleta.notas.slice().sort((a, b) => b - a)
    let notasSomadas = notasOrdenada.slice(1,4)

    let soma = 0
      notasSomadas.forEach(function(nota) {
        soma += nota
        })
    let media = soma / notasSomadas.length

    console.log(`Atleta: ${nome}`)
    console.log(`Notas Obtidas: ${notasOrdenada.join(',')} `)
    console.log(`Média Válida: ${media}`)
    console.log("")
    }
  }

mediaAtleta(atletas);
