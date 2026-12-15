//Mark Levi Canales

const { body } = require("express-validator");


const createOrderValidation = [
    body("user_id")
        .notEmpty()
        .withMessage("User ID is required")
        .bail()
        .isUUID()
        .withMessage("Invalid user ID"),


    body("total_amount")
        .notEmpty()
        .withMessage("Total amount is required")
        .bail()
        .isFloat({ min: 0 })
        .withMessage("Total amount must be a positive number"),


    body("status")
        .optional()
        .isString()
        .withMessage("Status must be a string")
        .notEmpty()
        .withMessage("Status cannot be empty"),
];


module.exports = createOrderValidation;