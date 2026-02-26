// Configuramos variables de entorno
import dotenv from "dotenv";

//cargamos .env en entorno de desarrollo
if (process.env.NODE_ENV !== "production") {
  dotenv.config();
}
// Importamos la aplicación Express
import app from "./app";

const PORT = Number(process.env.PORT) || 5001;

const server = app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server corriendo en puerto ${PORT}`);
});
