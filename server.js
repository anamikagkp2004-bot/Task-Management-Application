console.log("server in running");
require("dotenv").config({})
require("colors")
const app = require("./src/app");
const { ConnectDB } = require("./src/config/db.config");
const port = process.env.PORT || 8000
const startServer = async()=>{
    try{
        await ConnectDB();

        app.listen(port,()=>{
        console.log(`the app is listen at http://localhost:${port}`.bgGreen);
    
    });
}catch(error){
    console.log(error);
}
}
startServer();



