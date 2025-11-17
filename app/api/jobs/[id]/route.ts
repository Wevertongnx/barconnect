import { NextRequest, NextResponse } from 'next/server';
import { authMiddleware } from '@/core/middleware/auth';
import { prisma } from '@/core/utils/prisma';

/**
 * GET /api/jobs/[id]
 * Retorna detalhes de uma vaga específica
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const job = await prisma.job.findUnique({
      where: { id: params.id },
      include: {
        employer: {
          select: {
            id: true,
            establishmentName: true,
            phone: true,
          },
        },
        _count: {
          select: { applications: true },
        },
      },
    });

    if (!job) {
      return NextResponse.json(
        { success: false, message: 'Vaga não encontrada' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      job,
    });

  } catch (error) {
    console.error('Erro ao buscar vaga:', error);
    return NextResponse.json(
      { success: false, message: 'Erro ao buscar vaga' },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/jobs/[id]
 * Atualiza uma vaga (apenas o dono)
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Validar autenticação
    const authResult = await authMiddleware(request);
    if (authResult instanceof NextResponse) return authResult;

    const { userId } = authResult;

    // Verificar se a vaga existe e pertence ao usuário
    const existingJob = await prisma.job.findUnique({
      where: { id: params.id },
    });

    if (!existingJob) {
      return NextResponse.json(
        { success: false, message: 'Vaga não encontrada' },
        { status: 404 }
      );
    }

    if (existingJob.employerId !== userId) {
      return NextResponse.json(
        { success: false, message: 'Você não tem permissão para editar esta vaga' },
        { status: 403 }
      );
    }

    // Atualizar vaga
    const body = await request.json();
    const { title, description, role, location, salary, requirements, status } = body;

    const job = await prisma.job.update({
      where: { id: params.id },
      data: {
        ...(title && { title }),
        ...(description && { description }),
        ...(role && { role }),
        ...(location && { location }),
        ...(salary !== undefined && { salary }),
        ...(requirements !== undefined && { requirements }),
        ...(status && { status }),
      },
      include: {
        employer: {
          select: {
            id: true,
            establishmentName: true,
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Vaga atualizada com sucesso',
      job,
    });

  } catch (error) {
    console.error('Erro ao atualizar vaga:', error);
    return NextResponse.json(
      { success: false, message: 'Erro ao atualizar vaga' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/jobs/[id]
 * Deleta uma vaga (apenas o dono)
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Validar autenticação
    const authResult = await authMiddleware(request);
    if (authResult instanceof NextResponse) return authResult;

    const { userId } = authResult;

    // Verificar se a vaga existe e pertence ao usuário
    const existingJob = await prisma.job.findUnique({
      where: { id: params.id },
    });

    if (!existingJob) {
      return NextResponse.json(
        { success: false, message: 'Vaga não encontrada' },
        { status: 404 }
      );
    }

    if (existingJob.employerId !== userId) {
      return NextResponse.json(
        { success: false, message: 'Você não tem permissão para deletar esta vaga' },
        { status: 403 }
      );
    }

    // Deletar vaga
    await prisma.job.delete({
      where: { id: params.id },
    });

    return NextResponse.json({
      success: true,
      message: 'Vaga deletada com sucesso',
    });

  } catch (error) {
    console.error('Erro ao deletar vaga:', error);
    return NextResponse.json(
      { success: false, message: 'Erro ao deletar vaga' },
      { status: 500 }
    );
  }
}
