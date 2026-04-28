import { Database } from "./database.js";

const database = new Database();

//Rota Padrão "/" que retorna informacoes do IFCE JGA
export function getPadrao(request, response) {
  const info = {
    college: "IFCE",
    state: "JGA",
  };

  response.json(info);
}

//Rota "/alunos" que retorna alunos
export function getAlunos(request, response) {
  response.json(database.alunos);
}

export function getAlunoById(request, response) {
  let id = request.query.id;

  response.json(database.getAlunoById(id));
}

export function getProfById(request, response) {
  let id = request.params.id;

  response.json(database.getProfById(id));
}

export function getProfs(request, response) {
  response.json(database.profs);
}

export function getTecnicos(request, response) {
  response.json(database.tecnicos);
}

export function cadastrarAluno(request, response) {
  const data = request.body;

database.cadastrarAluno(data)

response.json("Aluno cadastrado com sucesso!")

}

export function atualizarAluno(request, response) {
  const data = request.body;
  let result = database.atualizarAluno(data); // Removido o ponto extra

  if (result == 1) {
    response.json("Aluno atualizado com sucesso!");
  } else {
    // Retorna erro 404 para o front-end identificar
    response.status(404).json("Aluno não encontrado");
  }
}

export function deletarAluno(request, response) {
  const id = request.params.id;
  const result = database.deletarAluno(id);

  if (result == 1) {
    response.json("Aluno removido com sucesso!");
  } else {
    response.status(404).json("Aluno não encontrado!");
  }
}