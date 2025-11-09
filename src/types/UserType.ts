import { Document } from 'mongoose';

export interface User extends Document {
  userId: string;
  userName: string;
  userEmail: string;
  userPassword: string;
  isMfaEnabled?: boolean;
  roles: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

export const allowedRoles = ['guest', 'user', 'moderator', 'admin'] as const;
export type AllowedRole = typeof allowedRoles[number];