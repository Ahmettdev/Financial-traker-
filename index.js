//imports all 
import express from "express";
import dotenv from "dotenv"
const PORT = process.env.Port || 5000;


//import files
import ConnectDB  from "./models/connecDB.js";
import { logger, NotFound , ErrorHandler } from "./middlewares/AllErrors.js";
import TransactionRouter from "./routes/TransactionRouter.js";
import { AutheAdmin } from "./controllers/AdminWork.js";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./utils/swagger.js";

dotenv.config();

const App = express();


//middleware 
App.use(express.json());
// App.use(logger);
// App.use(NotFound);
// App.use(ErrorHandler);
App.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
//routers
App.use("/api", TransactionRouter);

App.get("/", (req, res) =>{
   res.json({message: "Hello Financial Tracker API "});
});

//admin
App
.get("/admin", AutheAdmin);

ConnectDB;
App.listen(PORT, (req, res) =>{
     console.log(`the web is running Cliked Here http://localhost:${PORT}`);
})