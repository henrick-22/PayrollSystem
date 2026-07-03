const db = require("../config/db");

class Transaction {
    static async run(callback) {
        const connection = await db.getConnection();
        
        try {
            await connection.beginTransaction();

            const result = await callback(connection);

            await connection.commit();
            
            return result;
        } catch (error) {
            try {
                await connection.rollback();
            } catch (rollbackError) {
                console.error("Rollback failed:", rollbackError);
            }
            
            throw error;
        } finally {
            connection.release();
        }
    }
}

module.exports = Transaction;