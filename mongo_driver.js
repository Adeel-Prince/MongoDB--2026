import { MongoClient }  from "mongodb";

const client = new MongoClient("mongodb://127.0.0.1");
await client.connect();

const db = client.db("mongodb_nodejs_db");
const userCollection = db.collection("users");

// 1) here is the Insert Methods.............

// userCollection.insertOne({name: "Adeel Ahmad", age: 24});

// userCollection.insertMany([
//   {name: "lia", role: "user" ,age: 20},
//   {name: "Ahmad Hassan",  role: "user", age: 23},
//   {name: "Alina",  role: "admin", age: 28}   
// ])

// 2) here is the Read Method............

// const userCursor = await userCollection.find().toArray();
// console.log(userCursor);


// 3) here is the Update method....................

// await userCollection.updateOne({name: "Adeel Ahmad"}, {$set: {age: 25}});

// 4) here is the Delete method....................

await userCollection.deleteOne({name: "Ahmad Hassan"});