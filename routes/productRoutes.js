// Routes – bestämmer vilka URL:er som finns och vilken controller som körs
const productController = require('../controllers/productController');

// Schema för att skapa och uppdatera produkt
const productSchema = {
  body: {
    type: 'object',
    required: ['name', 'brand', 'price', 'quantity', 'category_id'],
    properties: {
      name: { type: 'string', minLength: 1, maxLength: 100 },
      brand: { type: 'string', minLength: 1, maxLength: 100 },
      description: { type: 'string' },
      price: { type: 'integer', minimum: 0 },
      quantity: { type: 'integer', minimum: 0 },
      image_url: { type: 'string' },
      category_id: { type: 'integer' }
    }
  }
};

// Schema för att ändra lagersaldo – saldot får aldrig bli negativt
const quantitySchema = {
  body: {
    type: 'object',
    required: ['quantity'],
    properties: {
      quantity: { type: 'integer', minimum: 0 }
    }
  }
};

async function productRoutes(fastify) {
  fastify.get('/products', productController.getAllProducts);
  fastify.get('/products/:id', productController.getProductById);
  fastify.post('/products', { schema: productSchema }, productController.createProduct);
  fastify.put('/products/:id', { schema: productSchema }, productController.updateProduct);
  fastify.patch('/products/:id/quantity', { schema: quantitySchema }, productController.updateProductQuantity);
  fastify.delete('/products/:id', productController.deleteProduct);
}

module.exports = productRoutes;