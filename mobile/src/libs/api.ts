export const API_URL = 'http://localhost:3000';

export let session: {
  token?: string;
} = {};

export function clearSession() {
  session = {};
}

export async function signUp(name: string, email: string, password: string) {
  const response = await fetch(`${API_URL}/usuarios/cadastro`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password }),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Erro ao criar conta');
  }

  return data;
}

export async function signIn(email: string, password: string) {
  const response = await fetch(`${API_URL}/usuarios/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.message || 'Erro ao fazer login');
  }

  // Como seu backend retorna res.status(200).json(token), 'data' já é a string do JWT
  session = { token: data };
  return data;
}