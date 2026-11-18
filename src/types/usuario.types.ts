export type CargoUsuario = 'ADMIN' | 'VENDEDOR';

export interface Usuario {
  id: string;
  nome: string;
  email: string;
  cargo: CargoUsuario;
  ativo: boolean;
}

export interface LoginDTO {
  email: string;
  senha: string;
}

export interface RespostaLoginDTO {
  token: string;
  usuario: {
    id: string;
    nome: string;
    email: string;
    cargo: CargoUsuario;
  };
}
