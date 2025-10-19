import bcrypt from 'bcrypt';
import { UserRepository } from '../repositories/userRepository.js';
import { NewUser, User } from '../../drizzle/schema/index.js';
import { OpenStatusApiError } from '../utils/errors.js';
import { JwtPayload, generateToken } from '../middleware/auth.js';

export class UserService {
  private userRepository: UserRepository;
  
  constructor() {
    this.userRepository = new UserRepository();
  }
  
  async signup(email: string, password: string, name: string): Promise<{ user: Omit<User, 'password'>, token: string }> {
    const existingUser = await this.userRepository.findByEmail(email);
    
    if (existingUser) {
      throw new OpenStatusApiError('User with this email already exists', 400);
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const newUser = await this.userRepository.create({
      email,
      password: hashedPassword,
      name,
    });
    
    const payload: JwtPayload = {
      userId: newUser.id,
      email: newUser.email,
    };
    
    const token = generateToken(payload);
    
    // Exclude password from returned user
    const { password: _, ...userWithoutPassword } = newUser;
    
    return { user: userWithoutPassword, token };
  }
  
  async signin(email: string, password: string): Promise<{ user: Omit<User, 'password'>, token: string }> {
    const user = await this.userRepository.findByEmail(email);
    
    if (!user) {
      throw new OpenStatusApiError('Invalid email or password', 401);
    }
    
    const isPasswordValid = await bcrypt.compare(password, user.password);
    
    if (!isPasswordValid) {
      throw new OpenStatusApiError('Invalid email or password', 401);
    }
    
    const payload: JwtPayload = {
      userId: user.id,
      email: user.email,
    };
    
    const token = generateToken(payload);
    
    // Exclude password from returned user
    const { password: _, ...userWithoutPassword } = user;
    
    return { user: userWithoutPassword, token };
  }
}