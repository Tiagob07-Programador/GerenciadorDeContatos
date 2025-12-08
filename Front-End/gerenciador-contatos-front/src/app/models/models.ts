export interface Grupo {
  id?: number;
  nome: string;
  descricao?: string;
}

export interface Contato {
  id?: number;
  nome: string;
  email: string;
  telefone: string;
  endereco: string;
  cargo: string;      
  aniversario: string; 
  grupo: Grupo;
}