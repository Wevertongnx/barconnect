import { NextRequest, NextResponse } from 'next/server';
import { authService } from '@/features/auth/authService';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validações básicas
    if (!body.email || !body.password) {
      return NextResponse.json(
        { success: false, error: 'Email e senha são obrigatórios' },
        { status: 400 }
      );
    }

    // Fazer login
    const result = await authService.login({
      email: body.email,
      password: body.password,
    });

    return NextResponse.json(
      {
        success: true,
        data: result,
        message: 'Login realizado com sucesso',
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Erro no login:', error);

    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Erro ao fazer login',
      },
      { status: 401 }
    );
  }
}
