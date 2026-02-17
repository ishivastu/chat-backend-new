import connectDB from "./src/db/dataBase";

import app from "./app.js";

const PORT=process.env.PORT || 3000;

connectDB().then(
  app.listen(PORT,()=>{
    console.log("server started ....");
  })
)

// 😓
