// DTO de entrada del endpoint que actualiza el nombre del usuario
export interface UpdateUserNameDTO {
  // Nuevo nombre que se asignará al usuario
  name: string;
}

// DTO de entrada del endpoint que actualiza los nexopoints de un usuario
export interface UpdateNexopointsDTO {
  // Cantidad de puntos a asignar o actualizar
  points: number;
}

// DTO de entrada para el endpoint que actualiza el rol de un usuario
export interface UpdateRoleDTO {
  // Email del usuario al que se le modificará el rol
  email: string;
}

// DTO de entrada para el endpoint que alterna el estado de baneado de un email
export interface ToggleBannedEmailDTO {
  email: string;
}
