import { body } from "express-validator";

export const propertyValidation = [
  body("title").notEmpty().withMessage("Title is required"),
  body("description").notEmpty().withMessage("Description is required"),
  body("price").isNumeric().withMessage("Price must be number"),
  body("city").notEmpty(),
  body("property_type").notEmpty(),
  body("bedrooms").isInt().withMessage("Bedrooms must be integer"),
];
export const updatePropertyValidation = [
    body("title").optional().notEmpty(),
    body("description").optional().notEmpty(),
    body("price").optional().isNumeric(),
    body("city").optional(),
    body("property_type").optional(),
    body("bedrooms").optional().isInt(),
  ];