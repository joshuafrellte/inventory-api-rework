const { z } = require('zod');

const itemSchema = z.object({
    name: z.string().trim().min(1).max(255),
    quantity: z.number().min(0),
    cost_price: z.number().min(0),
    retail_price: z.number().min(0)
});

module.exports = itemSchema;