export class Database {
  constructor() {
    this.alunos = [
      { id: 1, nome: "Yane" },
      { id: 2, nome: "Bia" },
      { id: 3, nome: "Marina" },
      { id: 4, nome: "Rogerio" },
      { id: 5, nome: "Janayna" },
    ];

    this.profs = [
      { id: 11, nome: "Marlos" },
      { id: 22, nome: "Joari" },
      { id: 33, nome: "Daniel" },
    ];

    this.tecnicos = [
      { id: 44, nome: "Mara" },
      { id: 55, nome: "Vander" },
      { id: 66, nome: "Fagnar" },
    ];
  }

  getAlunoById(id) {
    for (let aluno of this.alunos) {
      if (aluno.id == id) {
        return aluno;
      }
    }

    return "Aluno not found 404!";
  }

  getProfById(id) {
    for (let prof of this.profs) {
      if (prof.id == id) return prof;
    }

    return "Prof not found 404!";
  }

  cadastrarAluno(data){
    const novoAluno = {
    id: Number(data.id), 
    nome: data.nome
  };
  
  this.alunos.push(novoAluno);
  return "Aluno cadastrado com sucesso!";

  }

  atualizarAluno(data) {
  
  for (let i = 0; i < this.alunos.length; i++) {
    if (this.alunos[i].id == data.id) {
      this.alunos[i].nome = data.nome;
      return 1; 
    }
  }
  return 0; 
  }

  deletarAluno(id) {
  const tamanhoOriginal = this.alunos.length;
  
  this.alunos = this.alunos.filter(aluno => aluno.id != id);
  
  return this.alunos.length < tamanhoOriginal ? 1 : 0;
}
}