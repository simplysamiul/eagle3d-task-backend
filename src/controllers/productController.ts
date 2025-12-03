import { Request, Response } from "express";
import { db, FieldValue } from "../utils/firebaseAdmin";
import { productCreateSchema, productUpdateSchema } from "../validation/productSchema";
import { Product } from "../models/product";

const PRODUCTS_COL = "products";

// List all products
export async function listProducts(req: Request, res: Response) {
  try {
    const snap = await db.collection(PRODUCTS_COL).orderBy("createdAt", "desc").get();
    const products: Product[] = snap.docs.map(doc => ({ id: doc.id, ...(doc.data() as Product) }));
    res.json({ data: products });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to list products" });
  }
}

// Get single product
export async function getProduct(req: Request, res: Response) {
  try {
    const { id } = req.params;
    if (!id) return res.status(400).json({ message: "Product ID is required" });

    const doc = await db.collection(PRODUCTS_COL).doc(id).get();
    if (!doc.exists) return res.status(404).json({ message: "Product not found" });

    res.json({ data: { id: doc.id, ...(doc.data() as Product) } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch product" });
  }
}

// Create product
export async function createProduct(req: Request, res: Response) {
  try {
    const parsed = productCreateSchema.parse(req.body);
    const now = FieldValue.serverTimestamp();
    const docRef = await db.collection(PRODUCTS_COL).add({
      ...parsed,
      createdAt: now,
      updatedAt: now
    });
    const snapshot = await docRef.get();
    res.status(201).json({ data: { id: snapshot.id, ...(snapshot.data() as any) } });
  } catch (err: any) {
    console.error(err);
    if (err.name === "ZodError") return res.status(400).json({ message: "Validation failed", errors: err.errors });
    res.status(500).json({ message: "Failed to create product" });
  }
}

// Update product
export async function updateProduct(req: Request, res: Response) {
  try {
    const { id } = req.params;
    if (!id) return res.status(400).json({ message: "Product ID is required" });

    const parsed = productUpdateSchema.parse({ id, ...req.body });
    const updates = { ...req.body, updatedAt: FieldValue.serverTimestamp() };
    await db.collection(PRODUCTS_COL).doc(id).update(updates);

    const updated = await db.collection(PRODUCTS_COL).doc(id).get();
    res.json({ data: { id: updated.id, ...(updated.data() as Product) } });
  } catch (err: any) {
    console.error(err);
    if (err.name === "ZodError") return res.status(400).json({ message: "Validation failed", errors: err.errors });
    res.status(500).json({ message: "Failed to update product" });
  }
}

// Delete product
export async function deleteProduct(req: Request, res: Response) {
  try {
    const { id } = req.params;
    if (!id) return res.status(400).json({ message: "Product ID is required" });

    await db.collection(PRODUCTS_COL).doc(id).delete();
    res.status(200).json({message:"Product delete successfully...!"});
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to delete product" });
  }
}

// Change product status
export async function changeStatus(req: Request, res: Response) {
  try {
    const { id } = req.params;
    if (!id) return res.status(400).json({ message: "Product ID is required" });

    const { status } = req.body;
    if (!["active", "inactive", "archived"].includes(status)) return res.status(400).json({ message: "Invalid status" });

    await db.collection(PRODUCTS_COL).doc(id).update({ status, updatedAt: FieldValue.serverTimestamp() });
    const doc = await db.collection(PRODUCTS_COL).doc(id).get();

    res.json({ data: { id: doc.id, ...(doc.data() as Product) } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to change status" });
  }
}
