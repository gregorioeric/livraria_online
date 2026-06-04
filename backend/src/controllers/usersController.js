import usersModel from "../models/usersModel";

class UsersController {
    async getAllUsers(req, res) {
        const allUsers = await usersModel.showUsers();
        if (allUsers.length === 0) {
            return res.json({
                message: "Nenhum usuário encontrado!",
            });
        }
        return res.json(allUsers);
    }

    async userByEmail(req, res) {
        const { email } = req.params;
        const user = await usersModel.getUserByEmail(email);
        if (!user) {
            return res.json({
                message: "Usuário não encontrado!",
            });
        }
        return res.json(user);
    }

    async storeUser(req, res) {
        const { user_name, user_email, user_password, user_phone, role_id } = req.body;
        if (!user_name || !user_email || !user_password || !user_phone || !role_id) {
            return res.json({ message: "Todos os campos são Obrigatórios" });
        }
        const user = await usersModel.createUser({ user_name, user_email, user_password, user_phone, role_id });
        return res.json(user);
    }

    async updateUser(req, res) {
        const { id } = req.params;
        const { user_name, user_email, user_password, user_phone, role_id } = req.body;
        const user = await usersModel.updateUserById(id, { user_name, user_email, user_password, user_phone, role_id });
        return res.json(user);
    }

    async deleteUser(req, res) {
        const { id } = req.params;
        const user = await usersModel.deleteUserById(id);
        return res.json(user);
    }
}

export default new UsersController();