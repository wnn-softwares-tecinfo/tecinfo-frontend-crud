import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Usuario, RespostaLoginDTO } from '../types/usuario.types';

interface AuthState {
  token: string | null;
  usuario: Usuario | null;
  autenticado: boolean;
}

const tokenSalvo = localStorage.getItem('token');
let usuarioSalvo: Usuario | null = null;
try {
  const userJson = localStorage.getItem('usuario');
  if (userJson) {
    usuarioSalvo = JSON.parse(userJson);
  }
} catch {
  usuarioSalvo = null;
}

const initialState: AuthState = {
  token: tokenSalvo,
  usuario: usuarioSalvo,
  autenticado: Boolean(tokenSalvo),
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredenciais: (state, action: PayloadAction<RespostaLoginDTO>) => {
      const { token, usuario } = action.payload;
      state.token = token;
      state.usuario = {
        ...usuario,
        ativo: true,
      };
      state.autenticado = true;

      localStorage.setItem('token', token);
      localStorage.setItem('usuario', JSON.stringify(usuario));
    },
    logout: (state) => {
      state.token = null;
      state.usuario = null;
      state.autenticado = false;

      localStorage.removeItem('token');
      localStorage.removeItem('usuario');
    },
  },
});

export const { setCredenciais, logout } = authSlice.actions;
export default authSlice.reducer;
