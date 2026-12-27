// Routes – bestämmer vilka URL:er som finns och vilken controller som körs
const categoryController = require('../controllers/categoryController');

// Schema för validering. Namn krävs, beskrivning är valfri.
const categorySchema = {
  body: {
    type: 'object',
    required: ['name'],
    properties: {
      name: { type: 'string', minLength: 1, maxLength: 100 },
      description: { type: 'string' }
    }
  }
};

async function categoryRoutes(fastify) {
  fastify.get('/categories', categoryController.getAllCategories);
  fastify.get('/categories/:id', categoryController.getCategoryById);
  fastify.post('/categories', { schema: categorySchema }, categoryController.createCategory);
  fastify.put('/categories/:id', { schema: categorySchema }, categoryController.updateCategory);
  fastify.delete('/categories/:id', categoryController.deleteCategory);
}

module.exports = categoryRoutes;