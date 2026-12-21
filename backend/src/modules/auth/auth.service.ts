import { ConflictError, NotFoundError, UnauthorizedError } from '../../shared/errors';
import type { AuthRepository, AuthResult, PasswordHasher, TokenService, User } from './auth.types';
import type { LoginInput, RegisterInput } from './auth.schemas';

/** Picks the safe fields, so a repository that returns more can never leak the password hash. */
function toPublicUser({ id, email, name }: User): User {
  return { id, email, name };
}

export class AuthService {
  constructor(
    private readonly repository: AuthRepository,
    private readonly hasher: PasswordHasher,
    private readonly tokens: TokenService,
  ) {}

  async register(input: RegisterInput): Promise<AuthResult> {
    if (await this.repository.findByEmail(input.email)) {
      throw new ConflictError('Email already registered');
    }

    const user = await this.repository.create({
      email: input.email,
      name: input.name,
      passwordHash: await this.hasher.hash(input.password),
    });
    return { user, token: this.tokens.sign(user.id) };
  }

  async login(input: LoginInput): Promise<AuthResult> {
    const record = await this.repository.findByEmail(input.email);
    const matches = record && (await this.hasher.compare(input.password, record.passwordHash));

    // One message for both cases, so the response does not reveal which emails exist.
    if (!record || !matches) throw new UnauthorizedError('Invalid email or password');

    const user = toPublicUser(record);
    return { user, token: this.tokens.sign(user.id) };
  }

  async getProfile(userId: string): Promise<User> {
    const user = await this.repository.findById(userId);
    if (!user) throw new NotFoundError('User not found');
    return toPublicUser(user);
  }

  verifyToken(token: string): string {
    return this.tokens.verify(token);
  }
}
