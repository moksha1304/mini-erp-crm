import { Request, Response } from "express";
import { prisma } from "../config/prisma";

// ======================================================
// CREATE CHALLAN
// ======================================================

export const createChallan = async (
  req: Request,
  res: Response
) => {
  try {
    const { customerId, items } = req.body;

    // Get latest challan
const lastChallan = await prisma.challan.findFirst({
  orderBy: {
    id: "desc",
  },
});

// Generate challan number
let challanNo = "CH001";

if (lastChallan) {
  const lastNumber = Number(
    lastChallan.challanNo.replace("CH", "")
  );

  challanNo =
    "CH" +
    String(lastNumber + 1).padStart(3, "0");
}
    // Validate request
    if (!challanNo || !customerId || !items || items.length === 0) {
      return res.status(400).json({
        message: "challanNo, customerId and items are required",
      });
    }

    // Check customer
    const customer = await prisma.customer.findUnique({
      where: {
        id: Number(customerId),
      },
    });

    if (!customer) {
      return res.status(404).json({
        message: "Customer not found",
      });
    }

    let totalQty = 0;

    // ==================================================
    // CHECK ALL PRODUCTS AND STOCK BEFORE CREATING
    // ==================================================

    for (const item of items) {
      const product = await prisma.product.findUnique({
        where: {
          id: Number(item.productId),
        },
      });

      if (!product) {
        return res.status(404).json({
          message: `Product ${item.productId} not found`,
        });
      }

      if (item.quantity <= 0) {
        return res.status(400).json({
          message: "Quantity must be greater than 0",
        });
      }

      if (product.currentStock < item.quantity) {
        return res.status(400).json({
          message: `Insufficient stock for ${product.name}. Available stock: ${product.currentStock}`,
        });
      }

      totalQty += item.quantity;
    }

    // ==================================================
    // CREATE CHALLAN
    // ==================================================

    const challan = await prisma.challan.create({
      data: {
        challanNo,
        customerId: Number(customerId),
        totalQty,
        status: "CONFIRMED",

        // Temporary until we connect JWT user ID
        createdById: 1,
      },
    });

    // ==================================================
    // CREATE CHALLAN ITEMS + REDUCE STOCK
    // ==================================================

    for (const item of items) {
      const product = await prisma.product.findUnique({
        where: {
          id: Number(item.productId),
        },
      });

      if (!product) {
        continue;
      }

      // Create challan item
      await prisma.challanItem.create({
        data: {
          challanId: challan.id,
          productId: product.id,
          productName: product.name,
          sku: product.sku,
          quantity: item.quantity,
          unitPrice: product.unitPrice,
        },
      });

      // Reduce stock
      await prisma.product.update({
        where: {
          id: product.id,
        },
        data: {
          currentStock:
            product.currentStock - item.quantity,
        },
      });
    }

    // ==================================================
    // RESPONSE
    // ==================================================

    res.status(201).json({
      message: "Challan created successfully",
      challan,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

// ======================================================
// GET ALL CHALLANS
// ======================================================

export const getAllChallans = async (
  req: Request,
  res: Response
) => {
  try {
    const challans = await prisma.challan.findMany({
      include: {
        customer: true,
        items: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    res.status(200).json(challans);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

// ======================================================
// GET CHALLAN BY ID
// ======================================================

export const getChallanById = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({
        message: "Invalid challan ID",
      });
    }

    const challan = await prisma.challan.findUnique({
      where: {
        id,
      },
      include: {
        customer: true,
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    if (!challan) {
      return res.status(404).json({
        message: "Challan not found",
      });
    }

    res.status(200).json(challan);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};