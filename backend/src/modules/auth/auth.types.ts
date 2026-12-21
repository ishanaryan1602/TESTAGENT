export interface User {
  id: string;
  email: string;
  name: string;
}

export interface UserRecord extends User {
  passwordHash: string;
}

export interface NewUser {
  email: string;
  name: string;
  passwordHash: string;
}

export interface AuthResult {
  user: User;
  token: string;
}

export interface AuthRepository {
  findByEmail(email: string): Promise<UserRecord | null>;
  findById(id: string): Promise<User | null>;
  create(data: NewUser): Promise<User>;
}

export interface PasswordHasher {
  hash(password: string): Promise<string>;
  compare(password: string, passwordHash: string): Promise<boolean>;
}

export interface TokenService {
  sign(userId: string): string;
  /** Returns the user id, or throws UnauthorizedError. */
  verify(token: string): string;
}
