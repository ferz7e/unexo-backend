// Tipo para crear un nuevo usuario en la base de datos
export interface CreateUserType {
  name: string;
  email: string;
  password: string;
  registerToken: string; // token utilizado para verificar el registro del usuario
  points: number; // puntos iniciales asignados al usuario
}

// Tipo para actualizar la contraseña de un usuario
export interface UpdatePasswordType {
  currentPassword: string; // contraseña actual del usuario
  newPassword: string; // nueva contraseña a establecer
  userId: number; // ID del usuario que solicita el cambio
}
