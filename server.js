// Importera Fastify och slå på loggning
const fastify = require('fastify')({ logger: true });

// Tillåt anrop från frontend (CORS)
fastify.register(require('@fastify/cors'), {
  origin: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE']
});

// JWT för inloggning.
fastify.register(require('@fastify/jwt'), { secret: process.env.JWT_SECRET });

// Test-route
fastify.get('/', async () => {
  return { message: 'Klock-lager API fungerar!' };
});

// Registrera routes
fastify.register(require('./routes/categoryRoutes'));
fastify.register(require('./routes/productRoutes'));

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