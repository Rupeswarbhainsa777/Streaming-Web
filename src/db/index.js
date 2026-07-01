
import mongoose from "mongoose";
import {DB_NAME} from "../constants.js";
import dns from "dns";

dns.setServers([
    '1.1.1.1',
    '8.8.8.8'
])





const db = async () => {
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}${DB_NAME}`);

        console.log(
            `MongoDB Connected: ${connectionInstance.connection.host}`
        );
    } catch (err) {
        console.error("Mongo Database Connection Error:", err);
        process.exit(1);
    }
};

export default db;