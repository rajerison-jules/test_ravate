import buildApp from "./app";

const PORT = Number(process.env.PORT) || 5000;

const start = async () => {
  const app = buildApp();

  try {
    await app.listen({ port: PORT, host: "0.0.0.0" });
    console.log(`🚀 Server running at http://localhost:${PORT}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
