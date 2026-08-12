import { Request, Response } from "express";
import { prisma } from "../config/prisma";

export const getDashboardStats = async (
  req: Request,
  res: Response
) => {
  try {
    const totalCustomers =
      await prisma.customer.count();

    const totalProducts =
      await prisma.product.count();

    const totalChallans =
      await prisma.challan.count();

    const lowStockProducts =
      await prisma.product.count({
        where: {
          currentStock: {
            lte: 10,
          },
        },
      });

    res.status(200).json({
      totalCustomers,
      totalProducts,
      totalChallans,
      lowStockProducts,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};