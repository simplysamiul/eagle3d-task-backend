import express from "express";
import * as productController from "../controllers/productController";
import { requireAuth } from "../middleware/auth";

const router = express.Router();

// All product routes protected
router.use(requireAuth);

// products route
router.get("/", productController.listProducts);
router.post("/", productController.createProduct);
router.get("/:id", productController.getProduct);
router.put("/:id", productController.updateProduct);
router.delete("/:id", productController.deleteProduct);
router.patch("/:id/status", productController.changeStatus);

export default router;
