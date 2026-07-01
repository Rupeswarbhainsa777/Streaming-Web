import dotenv from "dotenv";

dotenv.config({
    path: "./.env"
});

import db from "./db/index.js";
import {app} from "./app.js";

db()
    .then(()=>{
        app.listen(process.env.PORT || 8000, () => {
            console.log(`Server running on port ${process.env.PORT}`);
        })
    })
    .catch((err) => {
    console.log(`Db Connection Error ${err.message}`);
})


// require( 'dotenv' ).config(); // other way to use

// import dotenv from 'dotenv';
// import db from "./db/index.js";
//
// dotenv.config({
//     path: "./.env"
// });
//
// db();
//


// import mongoose from "mongoose";
// import {DB_NAME} from "./constants.js";
//
//
// (async () => {
//     try {
//            await  mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
//     } catch (e) {
//         console.log(e)
//     }
// })();