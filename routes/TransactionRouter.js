import express from "express";
import {
  AllUsers,
  CreateTrancation,
  CreateTransaction,
  DeleteTrans,
  GetAllTransactions,
  GetAllViews,
  GetTrans,
  LogIn,
  UpdateTrancation,
} from "../controllers/CreateTransaction.js";

import { AutheAdmin } from "../controllers/AdminWork.js";
import { authen, Author } from "../middlewares/Auth.js";

const router = express.Router();


// api

/**
 * @swagger
 * /api/regis:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       201:
 *         description: User registered
 */

router.post("/regis" ,CreateTransaction);
router.get("/allCount", GetAllTransactions);


// router.get("/allViews", GetAllViews);


/**
 * @swagger
 * /api/auth/Login:
 *   post:
 *     summary: Login a user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *     responses:
 *       201:
 *         description: User registered
 */
router.post("/auth/Login", LogIn);
/**
 * @swagger
 * /api/allViews:
 *   get:
 *     summary: Retrieve all transactions
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     description: Retrieve a list of all transactions in the system.
 *     responses:
 *       200:
 *         description: A list of transactions.
 */
router.get("/allViews", GetAllViews);
//transaction All

/**
 * @swagger
 * /api/trans:
 *  get:
 *     summary: Get All Transactions for the authenticated user.
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: All transactions for the authenticated user
 */
router.get("/trans", authen, (req, res) => {
  res.status(200).json({ message: "All transactions", user: req.user });
});

//create transaction
/**
 * @swagger
 * /api/trans/create:
 *  post:
 *     summary: Transaction create new transaction
 *     tags: [Transactions]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - amount
 *               - type
 *               - category
 *             properties:
 *               title:
 *                 type: string
 *               amount:
 *                 type: string
 *               type:
 *                 type: string
 *     responses:
 *       201:
 *         description: User registered
 */
router.post("/trans/create", authen, CreateTrancation);
//Update transaction

/**
 * @swagger
 * /api/trans/updated/{id}:
 *   put:
 *     summary: Update a Transac by ID
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Task ID
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               status:
 *                 type: string
 *     responses:
 *       200:
 *         description: Task updated
 */
router.put("/trans/update/:id", authen, UpdateTrancation);
//delete transaction
/**
 * @swagger
 * /api/trans/deleted/{id}:
 *   delete:
 *     summary: Delete a task by ID
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Task ID
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Task deleted
 */
router.delete("/trans/delete/:id", authen, DeleteTrans);
// get transaction
router.get("/trans/GetAll", authen, GetTrans);

//admin
/**
 * @swagger
 * /api/admin:
 *  get:
 *     summary: Get admin Counting .
 *     tags: [Admin] 
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: All transactions for the authenticated user
 */
router.get("/admin", authen, Author("admin"), AutheAdmin);
/**
 * @swagger
 * /api/admin/all:
 *  get:
 *     summary: Get admin All Transactions for the authenticated user.
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: All transactions for the authenticated user
 */
router.get("/admin/all", authen, Author("admin"), AllUsers);

export default router;
