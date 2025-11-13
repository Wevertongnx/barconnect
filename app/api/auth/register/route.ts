import { NextRequest, NextResponse } from 'next/server';
import { authService } from '@/features/auth/authService';
import { UserType, WorkerRole } from '@core/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validações básicas
    if (!body.email || !body.password || !body.name || !body.phone || !body.city || !body.type) {
      return NextResponse.json(
        { success: false, error: 'Campos obrigatórios: email, password, name, phone, city, type' },
        { status: 400 }
      );
    }

    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { success: false, error: 'Email inválido' },
        { status: 400 }
      );
    }

    // Validar tamanho da senha
    if (body.password.length < 8) {
      return NextResponse.json(
        { success: false, error: 'Senha deve ter no mínimo 8 caracteres' },
        { status: 400 }
      );
    }

    // Validar tipo de usuário
    if (!Object.values(UserType).includes(body.type)) {
      return NextResponse.json(
        { success: false, error: 'Tipo de usuário inválido. Use WORKER ou EMPLOYER' },
        { status: 400 }
      );
    }

    // Validar campos específicos por tipo
    if (body.type === UserType.WORKER && body.workerRole) {
      if (!Object.values(WorkerRole).includes(body.workerRole)) {
        return NextResponse.json(
          { success: false, error: 'Função inválida. Use BARTENDER, WAITER ou BUSBOY' },
          { status: 400 }
        );
      }
    }

    // Registrar usuário
    const result = await authService.register(body);

    return NextResponse.json(
      {
        success: true,
        data: result,
        message: 'Usuário registrado com sucesso',
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Erro no registro:', error);

    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Erro ao registrar usuário',
      },
      { status: 400 }
    );
  }
}
