import { NextRequest, NextResponse } from 'next/server';
import { authMiddleware, getUserIdFromRequest } from '@/core/middleware/auth';
import { prisma } from '@/core/utils/prisma';

/**
 * GET /api/auth/me
 * Retorna dados do usuário autenticado
 */
export async function GET(request: NextRequest) {
  try {
    // Valida autenticação
    const authResult = await authMiddleware(request);
    
    if (authResult instanceof NextResponse) {
      return authResult; // Retorna erro de autenticação
    }

    const { userId } = authResult;

    // Busca usuário no banco
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        type: true,
        workerRole: true,
        experienceYears: true,
        bio: true,
        establishmentName: true,
        establishmentType: true,
        averageRating: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, message: 'Usuário não encontrado' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      user,
    });
  } catch (error) {
    console.error('Erro ao buscar usuário:', error);
    return NextResponse.json(
      { success: false, message: 'Erro ao buscar dados do usuário' },
      { status: 500 }
    );
  }
}
