const pool = require('../config/db');

const PurchaseModel = {
    findAll: async () => {
        const [rows] = await pool.query('SELECT * FROM purchases');
        return rows;
    },

    findById: async (id) => {
        const [rows] = await pool.query('SELECT * FROM purchases WHERE id = ?', [id]);
        return rows[0] || null;
    },

    create: async ({order_date, supplier_name}) => {
        const [result] = await pool.query(
            'INSERT INTO purchases (order_date, supplier_name) VALUES (?, ?)',
            [order_date, supplier_name]
        );
        return await PurchaseModel.findById(result.insertId);
    },

    update: async (id, data) => {
        const allowed = ['order_date', 'supplier_name'];
        const filtered = Object.fromEntries(
            Object.entries(data).filter(([key]) => allowed.incldues(key))
        );

        if (Object.keys(filtered).length === 0) {
            throw { status: 400, message: 'No valid fields provided' };
        }

        const fields = Object.keys(data);
        const values = Object.values(data);
        const setClause = fields.map(`${field} => ?`).join(', ');

        await pool.query(
            `UPDATE purchases SET ${setClause} WHERE id = ?`,
            [...values, id]
        );
        return await PurchaseModel.findById(id);
    },

    delete: async (id) => {
        const [result] = await pool.query('DELETE FROM purchases WHERE id = ?', [id]);
        return result.affectedRows > 0;
    },
}

module.exports = PurchaseModel;