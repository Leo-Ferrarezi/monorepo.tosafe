export const API_URL = 'https://tosafe-api.onrender.com';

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

  const token = typeof data === 'string' ? data : data?.token;
  session = { token };
  console.log('Token salvo na sessão:', session.token);
  return token;
}

export async function getProfile() {
  if (!session.token) {
    throw new Error('Usuário não autenticado');
  }

  const response = await fetch(`${API_URL}/usuarios/perfil`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${session.token}`,
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Erro ao buscar perfil');
  }

  return data;
}

export interface ProfileFinancesPayload {
  monthlyIncome: number;
  streamingCost: number;
  rentCost: number;
  marketCost: number;
  saveCash: number;
}

export async function updateProfile(payload: ProfileFinancesPayload) {
  if (!session.token) {
    throw new Error('Usuário não autenticado');
  }

  const response = await fetch(`${API_URL}/usuarios/perfil`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${session.token}`,
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Erro ao salvar dados financeiros');
  }

  return data;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export async function askConsultant(messages: ChatMessage[]): Promise<string> {
  if (!session.token) {
    throw new Error('Usuário não autenticado');
  }

  const response = await fetch(`${API_URL}/usuarios/consultor`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${session.token}`,
    },
    body: JSON.stringify({ messages }),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Erro ao conversar com o Consultor IA.');
  }

  return data.reply;
}