//2 Aula: Objetos em Java Script
//----------EX1----------------
//Criar um objeto chamado aluno
let aluno = {
  nome: 'Maria',
  idade: 16,
  turma: '2TDS',
};
console.log(aluno);
console.log('A turma do objeto é:', aluno.turma);

//------------EX2--------------
let carro = {
  marca: 'Toyota',
  modelo: 'Corolla',
  ano: 2020,
};
console.log(carro);
carro.marca = 'Chevrolet';
carro.modelo = 'Prisma';
carro.ano = '2021';
console.log(carro);
