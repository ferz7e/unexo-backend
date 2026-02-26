// Servicio que verifica si un enlace de Google Drive o Docs es público
export async function checkIsPublicLinkService(url: string): Promise<boolean> {
  // 1️⃣ Validación básica: URL no puede estar vacía
  if (!url) {
    throw { code: "INVALID_URL" };
  }

  // 2️⃣ Extraemos el ID del archivo de Google Drive/Docs
  // Soporta enlaces tipo /d/ID/ o ?id=ID
  const match = url.match(/\/d\/([^/]+)/) || url.match(/id=([^&]+)/);
  const fileId = match?.[1] ?? null;

  if (!fileId) {
    throw { code: "INVALID_URL" };
  }

  // 3️⃣ Determinamos el tipo de archivo y construimos la URL de previsualización correcta
  let previewUrl: string;

  if (url.includes("docs.google.com/document/")) {
    previewUrl = `https://docs.google.com/document/d/${fileId}/preview`;
  } else if (url.includes("docs.google.com/spreadsheets/")) {
    previewUrl = `https://docs.google.com/spreadsheets/d/${fileId}/preview`;
  } else if (url.includes("docs.google.com/presentation/")) {
    previewUrl = `https://docs.google.com/presentation/d/${fileId}/preview`;
  } else {
    // Archivos genéricos en Drive
    previewUrl = `https://drive.google.com/file/d/${fileId}/preview`;
  }

  try {
    // 4️⃣ Hacemos una petición HEAD para verificar existencia y accesibilidad
    const response = await fetch(previewUrl, {
      method: "HEAD",
      redirect: "manual",
    });

    // Consideramos público si devuelve 200 (ok) o 403 (existe pero no permitido)
    const isPublic = response.status === 200 || response.status === 403;

    if (!isPublic) {
      throw { code: "NOT_PUBLIC" };
    }

    return true;
  } catch (error: any) {
    console.error("Error al verificar el enlace público:", error);
    throw { code: "PUBLIC_URL_CHECK_FAILED" };
  }
}
