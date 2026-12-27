// Importera Fastify och slå på loggning
const fastify = require('fastify')({ logger: true });

// Tillåt anrop från frontend (CORS)
fastify.register(require('@fastify/cors'), {
  origin: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE']
});

// Test-route
fastify.get('/', async () => {
  return { message: 'Watch API fungerar!' };
});

// Registrera klock-routes
fastify.register(require('./routes/watchRoutes'));

// Starta servern
const start = async () => {
  try {
    await fastify.listen({ port: process.env.PORT || 5000 });
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};
start();