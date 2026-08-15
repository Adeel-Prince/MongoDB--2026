
const mongoose = require("mongoose");

// const uri = "mongodb://127.0.0.1/shop";
const uri = "mongodb+srv://<USERNAME>:<PASSWORD>@cluster0.i3hg1py.mongodb.net/shop?appName=Cluster0";

mongoose.connect(uri);

// here create schema first...............
const bookSchema = new mongoose.Schema({
    title: String,
    isbn : String,
    pageCount: Number,
    thumbnailUrl: String,
    shortDescription: String,
    longDescription: String,
    status: String,
    authors: [String],
    categories: [String]
})

// here we create a model ........................

const book = new mongoose.model("book", bookSchema);

const main =  async () =>{
    try {
        // read method..........
        // const data = await book.find({pageCount: {$gt : 550}});
        // console.log(data);


        // update method............
        // await book.findOneAndUpdate(
        //     {title: "Unlocking Android", pageCount:  416},
        //     { $set: {pageCount: 400}}
        // );
        // const data = await book.find({
        //     title: "Unlocking Android",
        //     pageCount: 400,
        // });
        // console.log(data);


        // delete method.......................
        
        await book.findOneAndDelete({
            name: "Unlocking Android",
            pageCount: 400
        })
        const data = await book.find({
            name: "Unlocking Android",
            pageCount: 400
        })
        console.log(data);  

    } catch (error) {
        console.log(error);
    } finally {
        mongoose.connection.close();
    }

};
main();