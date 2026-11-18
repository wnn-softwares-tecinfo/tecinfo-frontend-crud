import type { SerializedError } from '@reduxjs/toolkit';
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';

interface ApiErrorResponse {
  status?: string;
  message?: string;
  error?: string;
  errors?: string[] | Record<string, string[]>;
}


export function getErrorMessage(
  error: FetchBaseQueryError | SerializedError | unknown,
  fallbackMessage = 'Ocorreu um erro ao processar a requisição. Tente novamente.'
): string {
  if (!error) return '';


  if (typeof error === 'object' && error !== null && 'status' in error) {
    const fetchError = error as FetchBaseQueryError;

    // Servidor inacessível ou conexão recusada
    if (fetchError.status === 'FETCH_ERROR') {
      return 'Não foi possível conectar ao servidor da API. Verifique se o back-end está em execução.';
    }

    if (fetchError.status === 'TIMEOUT_ERROR') {
      return 'O servidor demorou muito para responder. Tente novamente.';
    }

    // Resposta estruturada retornada pelo Express (ex: { status: 'error', message: '...' })
    if (fetchError.data && typeof fetchError.data === 'object') {
      const data = fetchError.data as ApiErrorResponse;
      if (typeof data.message === 'string' && data.message.trim() !== '') {
        return data.message;
      }
      if (typeof data.error === 'string' && data.error.trim() !== '') {
        return data.error;
      }
      if (Array.isArray(data.errors) && data.errors.length > 0) {
        return data.errors.join(', ');
      }
    }

    // Resposta em texto puro
    if (typeof fetchError.data === 'string' && fetchError.data.trim() !== '') {
      return fetchError.data;
    }
  }

  // 2. SerializedError padrão
  if (typeof error === 'object' && error !== null && 'message' in error) {
    const serialized = error as SerializedError;
    if (serialized.message) {
      return serialized.message;
    }
  }

  return fallbackMessage;
}
