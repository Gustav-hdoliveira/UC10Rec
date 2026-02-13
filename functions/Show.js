import readline from "readline";

let respostas = ["", "", "", "", "", "", "", "", "", "", ""]

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("Booom dia minha gente do bem, e bem vindos a mais um show do milhão")
console.log("Booom dia minha gente do bem, e bem vindos a mais um show do milhão")

rl.question("Qual é seu nome? ", function(nome) {
  console.log("Olá,", nome);
  rl.close();
});

rl.question("Preparado para esse grande evento?? ", function(sim) {
  console.log("Que maravilha, então se aperte na cadeira");
  rl.close();
});

