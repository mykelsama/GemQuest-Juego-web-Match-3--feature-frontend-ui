import app from "./app.js";
import { env } from "./config/env.js";

/** Inicia el servidor HTTP en el puerto configurado. */
app.listen(env.PORT, () => {
  console.log(`GemQuest API escuchando en http://localhost:${env.PORT}`);
});
