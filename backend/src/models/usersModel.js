import pool from "../db/database.js";

class UsersModel {
    async showUsers() {
        const [users] = await pool.execute(
            "SELECT * FROM users"
        );
        return users;
    }

    async getUserByEmail(email) {
        const [user] = await pool.execute(
            "SELECT * FROM users WHERE user_email = ?", [email]
        );
        return user;
    }

    async createUser(user) {
        const { user_name, user_email, user_password, user_phone, role_id } = user;
        const [create] = await pool.execute(
            "INSERT INTO users (user_name, user_email, user_password, user_phone, role_id) VALUES (?, ?, ?, ?, ?)",
            [user_name, user_email, user_password, user_phone, role_id]
        );
        return create;
    }

    async updateUserById(id, user) {
        const { user_name, user_email, user_password, user_phone, role_id } = user;
        const [update] = await pool.execute(
            `UPDATE users SET 
            user_name = ?,
            user_email = ?,
            user_password = ?,
            user_phone = ?,
            role_id = ? 
        WHERE 
            id_user = ?`,
            [user_name, user_email, user_password, user_phone, role_id, id]
        );
        return update;
    }

    async deleteUserById(id) {
        const [deleteUser] = await pool.execute(
            "DELETE FROM users WHERE id_user = ?",
            [id]
        );
        return deleteUser;
    }
}

export default new UsersModel();