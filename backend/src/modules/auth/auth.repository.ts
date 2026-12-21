import { ConflictError } from '../../shared/errors';
import type { PrismaClient } from '../../shared/prisma';
import type { AuthRepository, NewUser, User, UserRecord } from './auth.types';

const PUBLIC_FIELDS = { id: true, email: true, name: true } as const;
const UNIQUE_VIOLATION = 'P2002';

export class PrismaAuthRepository implements AuthRepository {
  constructor(private readonly prisma: PrismaClient) {}

  findByEmail(email: string): Promise<UserRecord | null> {
    return this.prisma.user.findUnique({ where: { email } });
  }

  findById(id: string): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { id }, select: PUBLIC_FIELDS });
  }

  async create(data: NewUser): Promise<User> {
    try {
      return await this.prisma.user.create({ data, select: PUBLIC_FIELDS });
    } catch (error) {
      // Two sign-ups with the same email can pass the service check at the same moment.
      if (typeof error === 'object' && error !== null && 'code' in error && error.code === UNIQUE_VIOLATION) {
        throw new ConflictError('Email already registered');
      }
      throw error;
    }
  }
}
