

import { apiClient } from '@/api/axios';

import type {
  ChatRequest,
  ChatResponse,
} from '../types/chat.types';

const SESSION_KEY = 'finpilot_session_id';

export async function sendChatMessage(
  payload: ChatRequest,
): Promise<ChatResponse> {
  const sessionId = sessionStorage.getItem(SESSION_KEY);

  const response = await apiClient.post<ChatResponse>(
    '/chat',
    {
      ...payload,
      ...(sessionId ? { session_id: sessionId } : {}),
    },
  );

  // Save the session ID returned by the backend.
  sessionStorage.setItem(
    SESSION_KEY,
    response.data.session_id,
  );

  return response.data;
}



