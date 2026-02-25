import { create, find, findById, findByIdAndUpdate, findByIdAndDelete } from '../models/product';
import { Types } from 'mongoose';

// Create a product
export async function createProduct(req, res) {
  try {
    const product = await create(req.body);
    res.json({ message: "Product created", product });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get all products
export async function getProducts(req, res) {
  try {
    const products = await find({});
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get product by ID
export async function getProductById(req, res) {
  const { id } = req.params;

  if (!Types.ObjectId.isValid(id))
    return res.status(400).json({ error: "Invalid product ID" });

  try {
    const product = await findById(id);
    if (!product) return res.status(404).json({ error: "Not found" });

    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Update a product
export async function updateProduct(req, res) {
  const { id } = req.params;

  if (!Types.ObjectId.isValid(id))
    return res.status(400).json({ error: "Invalid product ID" });

  try {
    const updated = await findByIdAndUpdate(id, req.body, { new: true });
    res.json({ message: "Product updated", updated });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Delete a product
export async function deleteProduct(req, res) {
  const { id } = req.params;

  if (!Types.ObjectId.isValid(id))
    return res.status(400).json({ error: "Invalid product ID" });

  try {
    await findByIdAndDelete(id);
    res.json({ message: "Product deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}