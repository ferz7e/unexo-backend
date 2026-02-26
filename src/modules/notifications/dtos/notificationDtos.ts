// DTO de salida de la estructura de una notificación
export interface GetUserNotificationsResponseDTO {
  id: number; // ID de la notificación
  message: string; // Mensaje de la notificación
  notificationTypeId: number; // Tipo de notificación
  createdAt: Date; // Fecha de creación
}

// Lista de notificaciones del usuario
export type GetUserNotificationsListResponseDTO = GetUserNotificationsResponseDTO[];
