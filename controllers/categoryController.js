// Tar emot anropet, använder modellen och skickar svaret.
const Category = require('../models/categoryModel');

// GET /categories
async function getAllCategories(request, reply) {
    const categories = await Category.getAll();
    return categories;
}

// GET /categories/:id
async function getCategoryById(request, reply) {
    const { id } = request.params;
    const category = await Category.getById(id);

    if (!category) {
        return reply.code(404).send({ error: `Ingen kategori med id ${id} hittades` });
    }
    return category;
}

// POST /categories
async function createCategory(request, reply) {
    const { name, description } = request.body;
    const id = await Category.create(name, description);

    // 201 = Created
    return reply.code(201).send({ message: 'Kategorin har lagts till', id, name, description });
}

// PUT /categories/:id
async function updateCategory(request, reply) {
    const { id } = request.params;
    const { name, description } = request.body;
    const affectedRows = await Category.update(id, name, description);

    if (affectedRows === 0) {
        return reply.code(404).send({ error: `Ingen kategori med id ${id} hittades` });
    }

    return { message: 'Kategorin har uppdaterats', id: Number(id), name, description };
}

// DELETE /categories/:id
async function deleteCategory(request, reply) {
    const { id } = request.params;
    const affectedRows = await Category.remove(id);

    if (affectedRows === 0) {
        return reply.code(404).send({ error: `Ingen kategori med id ${id} hittades` });
    }

    return { message: `Kategorin med id ${id} har raderats` };
}

module.exports = { getAllCategories, getCategoryById, createCategory, updateCategory, deleteCategory };