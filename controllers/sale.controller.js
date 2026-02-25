import { create, find, findById, findByIdAndUpdate, findByIdAndDelete } from '../models/sale';

// Create sale
export async function createSale(req, res) {
  try {
    const { product, quantity } = req.body;

    // Validate product exists
    const prod = await _findById(product);
    if (!prod) return res.status(404).json({ error: "Product not found" });

    const sale = await create({
      ...req.body,
      priceAtSale: prod.price,
      totalAmount: prod.price * quantity
    });

    res.json({ message: "Sale recorded", sale });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get all sales
export async function getSales(req, res) {
  try {
    const sales = await find().populate('product');
    res.json(sales);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get sale by ID
export async function getSaleById(req, res) {
  const { id } = req.params;

  if (!Types.ObjectId.isValid(id))
    return res.status(400).json({ error: "Invalid sale ID" });

  try {
    const sale = await findById(id).populate('product');
    if (!sale) return res.status(404).json({ error: "Sale not found" });

    res.json(sale);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Update sale
export async function updateSale(req, res) {
  const { id } = req.params;

  if (!Types.ObjectId.isValid(id))
    return res.status(400).json({ error: "Invalid sale ID" });

  try {
    const updated = await findByIdAndUpdate(id, req.body, { new: true });
    res.json({ message: "Sale updated", updated });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Delete sale
export async function deleteSale(req, res) {
  const { id } = req.params;

  if (!Types.ObjectId.isValid(id))
    return res.status(400).json({ error: "Invalid sale ID" });

  try {
    await findByIdAndDelete(id);
    res.json({ message: "Sale deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}