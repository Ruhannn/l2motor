import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.DATABASE_URI!);

export const db = client.db("carApp");
