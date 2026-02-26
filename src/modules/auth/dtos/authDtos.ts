// DTO de entrada para el registro de usuario
export interface RegisterDTO {
  name: string;
  email: string;
  password: string;
}

// DTO de salida para el registro de usuario
export interface RegisterResponseDTO {
  id: number;
}

// DTO para verificar un registro pendiente
export interface RegisterVerifyDTO {
  token: string;
}

// DTO de login
export interface LoginDTO {
  email: string;
  password: string;
}

// DTO para actualizar contraseña (usuario autenticado)
export interface UpdatePasswordDTO {
  newPassword: string;
}

// DTO para solicitar recuperación de contraseña
export interface ForgotPasswordDTO {
  email: string;
}

// DTO para restablecer contraseña mediante token
export interface ResetPasswordDTO {
  token: string;
  newPassword: string;
}
