import { app } from "./app.ts";
import { prisma } from "./config/db";

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    // Establish database connection
    await prisma.$connect();

    console.log("PostgreSQL connected successfully");

    // Start HTTP server only after DB connection
    const server = app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

    // Graceful shutdown
    const shutdown = async () => {
      console.log("Shutting down server...");

      server.close(async () => {
        await prisma.$disconnect();
        console.log("Database disconnected");
        process.exit(0);
      });
    };

    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);
  } catch (error) {
    console.error("Application startup failed:", error);

    await prisma.$disconnect();
    process.exit(1);
  }
}

startServer();
