/**
 * Auth Service
 * Lógica de negócio de autenticação
 */

import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '@core/utils/prisma';
import { env } from '@core/config/env';
import { RegisterData, LoginCredentials, AuthResponse, UserType } from '@core/types';

export class AuthService {
  /**
   * Registra novo usuário
   */
  async register(data: RegisterData): Promise<AuthResponse> {
    // Validar se email já existe
    const existingUser = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (existingUser) {
      throw new Error('Email já cadastrado');
    }

    // Validar tipo de usuário vs campos obrigatórios
    if (data.type === UserType.WORKER && !data.workerRole) {
      throw new Error('Prestadores devem informar a função (bartender, garçom ou copeiro)');
    }

    if (data.type === UserType.EMPLOYER && !data.establishmentName) {
      throw new Error('Contratantes devem informar o nome do estabelecimento');
    }

    // Criptografar senha
    const hashedPassword = await bcrypt.hash(data.password, 10);

    // Criar usuário
    const user = await prisma.user.create({
      data: {
        email: data.email,
        password: hashedPassword,
        name: data.name,
        phone: data.phone,
        city: data.city,
        type: data.type,
        workerRole: data.workerRole,
        establishmentName: data.establishmentName,
      },
    });

    // Gerar tokens
    const token = this.generateToken(user.id);
    const refreshToken = this.generateRefreshToken(user.id);

    // Remover senha do objeto de retorno
    const { password, ...userWithoutPassword } = user;

    return {
      token,
      refreshToken,
      user: userWithoutPassword,
    };
  }

  /**
   * Faz login do usuário
   */
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    // Buscar usuário
    const user = await prisma.user.findUnique({
      where: { email: credentials.email },
    });

    if (!user) {
      throw new Error('Email ou senha inválidos');
    }

    // Validar senha
    const isPasswordValid = await bcrypt.compare(credentials.password, user.password);

    if (!isPasswordValid) {
      throw new Error('Email ou senha inválidos');
    }

    // Gerar tokens
    const token = this.generateToken(user.id);
    const refreshToken = this.generateRefreshToken(user.id);

    // Remover senha do objeto de retorno
    const { password, ...userWithoutPassword } = user;

    return {
      token,
      refreshToken,
      user: userWithoutPassword,
    };
  }

  /**
   * Gera token JWT
   */
  private generateToken(userId: string): string {
    return jwt.sign({ userId }, env.JWT_SECRET, {
      expiresIn: env.JWT_EXPIRES_IN,
    });
  }

  /**
   * Gera refresh token
   */
  private generateRefreshToken(userId: string): string {
    return jwt.sign({ userId }, env.JWT_REFRESH_SECRET, {
      expiresIn: env.JWT_REFRESH_EXPIRES_IN,
    });
  }

  /**
   * Valida token JWT
   */
  verifyToken(token: string): { userId: string } {
    try {
      const decoded = jwt.verify(token, env.JWT_SECRET) as { userId: string };
      return decoded;
    } catch (error) {
      throw new Error('Token inválido ou expirado');
    }
  }

  /**
   * Valida refresh token
   */
  verifyRefreshToken(refreshToken: string): { userId: string } {
    try {
      const decoded = jwt.verify(refreshToken, env.JWT_REFRESH_SECRET) as { userId: string };
      return decoded;
    } catch (error) {
      throw new Error('Refresh token inválido ou expirado');
    }
  }

  /**
   * Renova token usando refresh token
   */
  async refreshToken(refreshToken: string): Promise<{ token: string; refreshToken: string }> {
    const { userId } = this.verifyRefreshToken(refreshToken);

    const newToken = this.generateToken(userId);
    const newRefreshToken = this.generateRefreshToken(userId);

    return {
      token: newToken,
      refreshToken: newRefreshToken,
    };
  }
}

export const authService = new AuthService();
