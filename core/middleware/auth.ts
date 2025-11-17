import { NextRequest, NextResponse } from 'next/server';
import { authService } from '@/features/auth/authService';

export interface AuthenticatedRequest extends NextRequest {
  userId?: string;
  user?: {
    id: string;
    email: string;
    name: string;
    type: 'WORKER' | 'EMPLOYER';
  };
}

/**
 * Middleware para verificar autenticação JWT
 * Extrai o token do header Authorization e valida
 */
export async function authMiddleware(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { success: false, message: 'Token não fornecido' },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7); // Remove "Bearer "

    const decoded = authService.verifyToken(token);

    if (!decoded) {
      return NextResponse.json(
        { success: false, message: 'Token inválido ou expirado' },
        { status: 401 }
      );
    }

    // Adiciona userId aos headers para usar nas rotas
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-user-id', decoded.userId);

    return {
      userId: decoded.userId,
      headers: requestHeaders,
    };
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Erro ao validar token' },
      { status: 401 }
    );
  }
}

/**
 * Helper para extrair userId dos headers da request
 */
export function getUserIdFromRequest(request: NextRequest): string | null {
  return request.headers.get('x-user-id');
}
