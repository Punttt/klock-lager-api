// Tar emot anropet, använder modellen och skickar svaret.
const Product = require('../models/productModel');

// GET /products
async function getAllProducts(request, reply) {
    const products = await Product.getAll();
    return products;
}

// GET /products/:id
async function getProductById(request, reply) {
    const { id } = request.params;
    const product = await Product.getById(id);

    if (!product) {
        return reply.code(404).send({ error: `Ingen produkt med id ${id} hittades` });
    }
    return product;
}

// POST /products
async function createProduct(request, reply) {
    const { name, brand, description, price, quantity, image_url, category_id } = request.body;
    const id = await Product.create(name, brand, description, price, quantity, image_url, category_id);

    return reply.code(201).send({ message: 'Produkten har lagts till', id, name, brand, description, price, quantity, image_url, category_id });
}

// PUT /products/:id
async function updateProduct(request, reply) {
    const { id } = request.params;
    const { name, brand, description, price, quantity, image_url, category_id } = request.body;
    const affectedRows = await Product.update(id, name, brand, description, price, quantity, image_url, category_id);

    if (affectedRows === 0) {
        return reply.code(404).send({ error: `Ingen produkt med id ${id} hittades` });
    }

    return { message: 'Produkten har uppdaterats', id: Number(id), name, brand, description, price, quantity, image_url, category_id };
}

// PATCH /products/:id/quantity
async function updateProductQuantity(request, reply) {
    const { id } = request.params;
    const { quantity } = request.body;
    const affectedRows = await Product.updateQuantity(id, quantity);

    if (affectedRows === 0) {
        return reply.code(404).send({ error: `Ingen produkt med id ${id} hittades` });
    }

    return { message: 'Lagersaldot har uppdaterats', id: Number(id), quantity };
}

// DELETE /products/:id
async function deleteProduct(request, reply) {
    const { id } = request.params;
    const affectedRows = await Product.remove(id);

    if (affectedRows === 0) {
        return reply.code(404).send({ error: `Ingen produkt med id ${id} hittades` });
    }

    return { message: `Produkten med id ${id} har raderats` };
}

module.exports = { getAllProducts, getProductById, createProduct, updateProduct, updateProductQuantity, deleteProduct };