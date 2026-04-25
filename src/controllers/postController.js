import postService from "../services/postService.js";
import userRepository from "../repositories/userRepository.js";

class PostController {
    // Para simplificar el lab, usaremos el primer usuario de la DB como autor
    async getDefaultUser() {
        const users = await userRepository.findAll();
        if (users.length > 0) return users[0];
        // Si no hay, creamos uno dummy
        return await userRepository.create({
            name: "Dummy", lastName: "User", email: "dummy@tecsup.edu.pe", age: 20, password: "password123"
        });
    }

    // Listar todos los posts
    async getAll(req, res) {
        try {
            const posts = await postService.getPosts();
            res.render("posts", { posts });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    // Mostrar formulario de creación
    showCreateForm(req, res) {
        res.render("createPost");
    }

    // Procesar la creación
    async create(req, res) {
        try {
            const user = await postController.getDefaultUser(); // simulamos el login
            
            // Convertir hashtags separados por coma en array
            if(req.body.hashtags) {
                req.body.hashtags = req.body.hashtags.split(",").map(h => h.trim());
            }

            await postService.createPost(user._id, req.body);
            res.redirect("/posts");
        } catch (error) {
            console.error("Error creating post:", error);
            res.status(400).send("Error al crear el post: " + error.message);
        }
    }

    // Mostrar formulario de edición
    async showEditForm(req, res) {
        try {
            const post = await postService.getPostById(req.params.id);
            if (!post) return res.status(404).send("Post no encontrado");
            res.render("editPost", { post });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    // Procesar la actualización
    async update(req, res) {
        try {
            if(req.body.hashtags) {
                req.body.hashtags = req.body.hashtags.split(",").map(h => h.trim());
            }
            await postService.updatePost(req.params.id, req.body);
            res.redirect("/posts");
        } catch (error) {
            console.error("Error updating post:", error);
            res.status(400).send("Error al actualizar el post: " + error.message);
        }
    }

    // Procesar la eliminación
    async delete(req, res) {
        try {
            await postService.deletePost(req.params.id);
            res.redirect("/posts");
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

const postController = new PostController();
export default postController;
