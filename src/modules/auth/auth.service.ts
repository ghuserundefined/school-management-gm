import { authRepository } from './auth.repository';
import { ApiError } from '../../utils/ApiError';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { env } from '../../config/env';

export const authService = {
  register: async (data: any) => {
    const existingUser = await authRepository.findByEmail(data.email);
    if (existingUser) throw new ApiError(400, 'Email already registered');

    const hashedPassword = await bcrypt.hash(data.password, 10);
    const user = await authRepository.create({ ...data, password: hashedPassword });
    
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  },
  login: async (data: any) => {
    const user = await authRepository.findByEmail(data.email);
    if (!user) throw new ApiError(401, 'Invalid email or password');

    const isPasswordValid = await bcrypt.compare(data.password, user.password);
    if (!isPasswordValid) throw new ApiError(401, 'Invalid email or password');

    const accessToken = jwt.sign({ id: user.id, role: user.role }, env.JWT_SECRET, { expiresIn: env.JWT_EXPIRES_IN });
    const refreshToken = jwt.sign({ id: user.id }, env.JWT_REFRESH_SECRET, { expiresIn: env.JWT_REFRESH_EXPIRES_IN });

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...userWithoutPassword } = user;
    return { user: userWithoutPassword, accessToken, refreshToken };
  }
};
