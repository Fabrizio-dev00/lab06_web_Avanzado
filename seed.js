import connectDB from "./src/db/database.js";
import postRepository from "./src/repositories/postRepository.js";
import userRepository from "./src/repositories/userRepository.js";

const runSeed = async () => {
    await connectDB();

    try {
        const user = await userRepository.create({
            email: "earevalo@tecsup.edu.pe",
            name: "William",
            lastName: "Arévalo"            
        });

        console.log("Usuario creado: ", user);

        await postRepository.create({
            title: "Hello",
            content: "Hi, this is my first post!",
            user: user._id
        });
        
        const users = await userRepository.findAll();
        console.log("Usuarios actuales: ",users);
        const posts = await postRepository.findAll();
        console.log("Posts registrados: ", posts)
        
        console.log("Datos insertados correctamente. Puedes revisar MongoDB Compass.");
        process.exit(0);
    } catch (error) {
        console.log("Error: ", error);
        process.exit(1);
    }
};

runSeed();
