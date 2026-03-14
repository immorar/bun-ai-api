const server = Bun.serve({
  port: process.env.PORT || 3000,
  hostname: "localhost",
  async fetch(request) {
    return new Response("API de Bun está funcionando!");
  },
});

console.log(`Server is running on ${server.url} ${server.port}`);