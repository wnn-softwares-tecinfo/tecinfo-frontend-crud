import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { LoginDTO, RespostaLoginDTO, Usuario } from '../types/usuario.types';
import type {
  Produto,
  CriarProdutoDTO,
  AtualizarProdutoDTO,
  FiltrosProduto,
} from '../types/produto.types';
import { setCredenciais } from '../store/authSlice';


export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:3000/api',
    prepareHeaders: (headers) => {
      const token = localStorage.getItem('token');
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['Usuario', 'Produto', 'Vendedor'],
  endpoints: (builder) => ({
    // --- AUTENTICAÇÃO E USUÁRIOS ---
    login: builder.mutation<RespostaLoginDTO, LoginDTO>({
      query: (credenciais) => ({
        url: '/auth/login',
        method: 'POST',
        body: credenciais,
      }),
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          if (data?.token) {
            dispatch(setCredenciais(data));
          }
        } catch {
          // Erro tratado no componente
        }
      },
      invalidatesTags: ['Usuario'],
    }),

    getUsuarios: builder.query<Usuario[], void>({
      query: () => '/usuarios',
      providesTags: ['Usuario'],
    }),

    getVendedores: builder.query<Usuario[], void>({
      query: () => '/usuarios/vendedores',
      providesTags: ['Vendedor'],
    }),

    // --- PRODUTOS (CRUD COMPLETO) ---
    getProdutos: builder.query<Produto[], FiltrosProduto | void>({
      query: (filtros) => {
        if (!filtros) return '/produtos';
        const params = new URLSearchParams();
        if (filtros.busca) params.append('busca', filtros.busca);
        if (filtros.familia) params.append('familia', filtros.familia);
        if (filtros.promocional !== undefined) {
          params.append('promocional', String(filtros.promocional));
        }
        const qs = params.toString();
        return qs ? `/produtos?${qs}` : '/produtos';
      },
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Produto' as const, id })),
              { type: 'Produto', id: 'LIST' },
            ]
          : [{ type: 'Produto', id: 'LIST' }],
    }),

    getProdutoById: builder.query<Produto, string | number>({
      query: (id) => `/produtos/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Produto', id: String(id) }],
    }),

    getProdutoByCodigo: builder.query<Produto, string>({
      query: (codigo) => `/produtos/codigo/${codigo}`,
      providesTags: (_result, _error, codigo) => [{ type: 'Produto', id: codigo }],
    }),

    getFamilias: builder.query<string[], void>({
      query: () => '/produtos/auxiliares/familias',
    }),

    getUnidades: builder.query<string[], void>({
      query: () => '/produtos/auxiliares/unidades',
    }),

    criarProduto: builder.mutation<Produto, CriarProdutoDTO>({
      query: (novoProduto) => ({
        url: '/produtos',
        method: 'POST',
        body: novoProduto,
      }),
      invalidatesTags: [{ type: 'Produto', id: 'LIST' }],
    }),

    atualizarProduto: builder.mutation<Produto, { id: string; dados: AtualizarProdutoDTO }>({
      query: ({ id, dados }) => ({
        url: `/produtos/${id}`,
        method: 'PUT',
        body: dados,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'Produto', id },
        { type: 'Produto', id: 'LIST' },
      ],
    }),

    atualizarEstoque: builder.mutation<Produto, { id: string; quantidadeDelta: number }>({
      query: ({ id, quantidadeDelta }) => ({
        url: `/produtos/${id}/estoque`,
        method: 'PATCH',
        body: { quantidadeDelta },
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'Produto', id },
        { type: 'Produto', id: 'LIST' },
      ],
    }),

    excluirProduto: builder.mutation<void, string>({
      query: (id) => ({
        url: `/produtos/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'Produto', id: 'LIST' }],
    }),
  }),
});

export const {
  useLoginMutation,
  useGetUsuariosQuery,
  useGetVendedoresQuery,
  useGetProdutosQuery,
  useGetProdutoByIdQuery,
  useGetProdutoByCodigoQuery,
  useGetFamiliasQuery,
  useGetUnidadesQuery,
  useCriarProdutoMutation,
  useAtualizarProdutoMutation,
  useAtualizarEstoqueMutation,
  useExcluirProdutoMutation,
} = api;
