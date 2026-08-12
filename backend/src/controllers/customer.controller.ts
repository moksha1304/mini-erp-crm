import { Request, Response } from "express";
import { prisma } from "../config/prisma";

export const createCustomer = async (
  req: Request,
  res: Response
) => {
  try {
    const customer = await prisma.customer.create({
  data: {
    ...req.body,
    followUpDate: req.body.followUpDate
      ? new Date(req.body.followUpDate)
      : null,
  },
});

    res.status(201).json({
      message: "Customer created successfully",
      customer,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};
export const getAllCustomers = async (
  req: Request,
  res: Response
) => {
  try {
    const search = String(req.query.search || "");

    const customers =
      await prisma.customer.findMany({
        where: search
          ? {
              OR: [
                {
                 name: {
                    contains: search,
                    },
                },
                {
                  businessName: {
                     contains: search,
                      },
                },
                {
                  mobile: {
                    contains: search,
                  },
                },
              ],
            }
          : {},
      });

    res.status(200).json(customers);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const getCustomerById = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);

    const customer = await prisma.customer.findUnique({
      where: { id },
    });

    if (!customer) {
      return res.status(404).json({
        message: "Customer not found",
      });
    }

    res.status(200).json(customer);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const updateCustomer = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);

    const customer = await prisma.customer.update({
      where: { id },
     data: {
  ...req.body,
  followUpDate: req.body.followUpDate
    ? new Date(req.body.followUpDate)
    : null,
},
    });

    res.status(200).json({
      message: "Customer updated successfully",
      customer,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};