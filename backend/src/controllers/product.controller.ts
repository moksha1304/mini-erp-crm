import { Request, Response } from "express";
import { prisma } from "../config/prisma";

export const createProduct = async (
  req: Request,
  res: Response
) => {
  try {
    const product = await prisma.product.create({
      data: req.body,
    });

    res.status(201).json({
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const getAllProducts = async (
  req: Request,
  res: Response
) => {
  try {
    const products =
      await prisma.product.findMany();

    res.status(200).json(products);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const getProductById = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);

    const product =
      await prisma.product.findUnique({
        where: { id },
      });

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json(product);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const updateProduct = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);

    const product =
      await prisma.product.update({
        where: { id },
        data: req.body,
      });

    res.status(200).json({
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};