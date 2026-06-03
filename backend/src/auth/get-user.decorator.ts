import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Request } from 'express';
import { Role } from '@prisma/client';

type UserPayload = {
  id: number;
  email: string;
  role: Role;
};

export const GetUser = createParamDecorator(
  (data: keyof UserPayload | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest<Request>();
    const user = request.user as unknown as UserPayload;

    if (!user) return null;

    return data ? user[data] : user;
  },
);
