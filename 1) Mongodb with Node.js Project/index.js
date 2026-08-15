
const { MongoClient } = require("mongodb");

const uri = "mongodb://127.0.0.1:27017";
const client = new MongoClient(uri);

const main = async () => {
    await client.connect();
    const db = client.db("shop");
    const collection = db.collection("books");
    const data = await collection.find({pageCount: {$gt: 550}}).toArray();
    console.log(data);
    return "done";
};

main()
.then(console.log())
.catch((e) => console.log(e))
.finally(() => client.close());