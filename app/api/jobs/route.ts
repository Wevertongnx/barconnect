import { NextRequest, NextResponse } from 'next/server';
import { authMiddleware } from '@/core/middleware/auth';
import { prisma } from '@/core/utils/prisma';

/**
 * POST /api/jobs
 * Cria uma nova vaga (apenas EMPLOYER)
 */
export async function POST(request: NextRequest) {
  try {
    // Validar autenticação
    const authResult = await authMiddleware(request);
    if (authResult instanceof NextResponse) return authResult;

    const { userId } = authResult;

    // Verificar se é EMPLOYER
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { type: true, establishmentName: true },
    });

    if (!user || user.type !== 'EMPLOYER') {
      return NextResponse.json(
        { success: false, message: 'Apenas estabelecimentos podem criar vagas' },
        { status: 403 }
      );
    }

    // Validar dados da vaga
    const body = await request.json();
    console.log('Body recebido:', body); // DEBUG
    const { title, description, role, location, value, requirements, city } = body;

    if (!title || !description || !role || !location) {
      return NextResponse.json(
        { success: false, message: 'Campos obrigatórios: title, description, role, location' },
        { status: 400 }
      );
    }

    // Criar vaga
    const jobData = {
      title,
      description,
      location,
      employerId: userId,
      status: 'OPEN',
      workerRole: role,
      date: new Date(),
      city: city || location,
      value: value ? Number(value) : 0, // Adicionar campo value
    };
    
    console.log('Dados para criar vaga:', jobData); // DEBUG

    const job = await prisma.job.create({
      data: jobData,
      include: {
        employer: {
          select: {
            id: true,
            name: true,
            establishmentName: true,
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Vaga criada com sucesso',
      job,
    }, { status: 201 });

  } catch (error) {
    console.error('Erro COMPLETO ao criar vaga:', error); // DEBUG DETALHADO
    return NextResponse.json(
      { success: false, message: 'Erro ao criar vaga', error: String(error) },
      { status: 500 }
    );
  }
}

/**
 * GET /api/jobs
 * Lista todas as vagas abertas
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const role = searchParams.get('role');
    const location = searchParams.get('location');

    // Filtros opcionais
    const where: any = { status: 'OPEN' };
    if (role) where.role = role;
    if (location) where.location = { contains: location, mode: 'insensitive' };

    const jobs = await prisma.job.findMany({
      where,
      include: {
        employer: {
          select: {
            id: true,
            name: true,
            establishmentName: true,
          },
        },
        _count: {
          select: { applications: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({
      success: true,
      count: jobs.length,
      jobs,
    });

  } catch (error) {
    console.error('Erro ao listar vagas:', error);
    return NextResponse.json(
      { success: false, message: 'Erro ao listar vagas' },
      { status: 500 }
    );
  }
}
