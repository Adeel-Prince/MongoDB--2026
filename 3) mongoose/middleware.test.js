// import { Timestamp } from "mongodb";
import  mongoose from "mongoose";

try {
    await mongoose.connect("mongodb://127.0.0.1/mongoose_middleware")
    
} catch (error) {
    console.error(error);
    process.exit();
    
}

const userSchema = mongoose.Schema({
    name: {type: String, required: true},
    email: {type: String, required: true , unique: true},
    age: {type: Number, required: true, min: 5 },
    // createdAt: {type: Date, default: Date.now()},
    // updatedAt: {type: Date, default: Date.now()},
},

{
    timestamps: true,
}

);

// we use middleware here..........

// userSchema.pre(
//     ["updateOne", "updateMany" , "findOneAndUpdate"],
//     function (next){
//         this.set({updatedAt: Date.now()});
//         next;
//     }
// );



const Users = mongoose.model("user", userSchema);
// await Users.create({name: "Adeel", email: "adeel56@gmail.com" ,age: 24});
await Users.updateOne({email: "adeel56@gmail.com"}, {$set: {age: 28}});

await mongoose.connection.close();