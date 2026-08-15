import mongoose from "mongoose";

try {
    
    await mongoose.connect("mongodb://127.0.0.1/mongoose_database");
    mongoose.set("debug" , true);

} catch (error) {
    console.error(error);
    process.exit();
    
}

const userSchema = mongoose.Schema({
    name: {type: String, required: true},
    email: {type: String, required: true , unique: true},
    age: {type: Number, required: true, min: 5 },
    createdAt: {type: Date, default: Date.now()},
})

const Users = mongoose.model("user" , userSchema);
await Users.create({name: "Adeel Ahmad", age: 24, email: "adeel56@gmail.com"});

await mongoose.connection.close();