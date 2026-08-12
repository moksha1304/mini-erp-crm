import { Request, Response } from "express";
import { prisma } from "../config/prisma";

export const createStockMovement = async (
  req: Request,
  res: Response
) => {
  try {
    const {
      productId,
      quantity,
      movementType,
      reason,
      createdBy,
    } = req.body;

    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    let newStock = product.currentStock;

    if (movementType === "IN") {
      newStock += quantity;
    } else {
      if (product.currentStock < quantity) {
        return res.status(400).json({
          message: "Insufficient stock",
        });
      }

      newStock -= quantity;
    }

    await prisma.product.update({
      where: { id: productId },
      data: {
        currentStock: newStock,
      },
    });

    const stockMovement =
      await prisma.stockMovement.create({
        data: {
          productId,
          quantity,
          movementType,
          reason,
          createdBy,
        },
      });

    res.status(201).json({
      message: "Stock movement recorded",
      stockMovement,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};
export const getAllStockMovements = async (
  req: Request,
  res: Response
) => {
  try {
    const stockMovements =
      await prisma.stockMovement.findMany({
        include: {
          product: true,
        },
        orderBy: {
          createdAt: "desc",
        },
      });

    res.status(200).json(stockMovements);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};