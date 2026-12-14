const server = Bun.serve({
  port: process.env.PORT || 3000,
  // Listen on every interface so a reverse proxy in another container can reach the app.
  hostname: process.env.HOST ?? "0.0.0.0",
  async fetch(request) {
    return new Response("API de Bun está funcionando!");
  },
});

console.log(`Server is running on ${server.url} ${server.port}`);