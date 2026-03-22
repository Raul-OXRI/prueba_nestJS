import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  // se inyecta el servicio de JWT para verificar el token
  constructor(private jwtService: JwtService) { }

  canActivate(
    context: ExecutionContext,
  ): boolean {
    // se obtiene el token del encabezado de autorización
    const request = context.switchToHttp().getRequest();
    // se verifica que el token exista
    const authHeader = request.headers['authorization'];
    // si no existe el token, se lanza una excepción de no autorizado
    if (!authHeader) {
      throw new UnauthorizedException('Token requerido');
    }
    // se obtiene el token del encabezado de autorización
    const token = authHeader.split(' ')[1];

    try {
      // se verifica el token y se decodifica la información del usuario
      const decoded = this.jwtService.verify(token);
      request.user = decoded;
    } catch (error) {
      // si el token no es válido, se lanza una excepción de no autorizado
      throw new UnauthorizedException('Token inválido');
    }
    return true;
  }
}
