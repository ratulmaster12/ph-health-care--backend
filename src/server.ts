import app from "./app";
import { envVars } from "./app/config/env";


const server = app.listen(envVars.PORT, () => {
  console.log(`🔥 Server running on http://localhost:${envVars.PORT}`);
});

const shutdown = () => {
  console.log("🛑 Shutting down server...");
  server.close(() => process.exit(0));
};

process.on("SIGINT", shutdown); // ctrl+c
process.on("SIGTERM", shutdown); // termination
