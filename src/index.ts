import express from 'express';
const app = express();
const port = 5000;
app.use(express.json());
app.use(express.urlencoded({ extended: true })); //FOR FORM DATA

import { pool } from './db';



// GET ALL BOOKS
app.get("/books", async (req, res) => {
    try {

        // retrieve all books
        const result = await pool.query(`SELECT * FROM book`);

        res.status(200).json({
            message: result.rows
        })
    } catch (error: any) {
        res.status(404).json({
            error: error.message
        })
    }
});

// GET SPECIFIC BOOK
app.get("/books/:id", async (req, res) => {
    try {
        const { id } = req.params;

        // retrieve a book
        const result = await pool.query(`
            SELECT * FROM book WHERE id=($1)
            `,
            [id]
        );

        res.status(200).json({
            message: result.rows
        })
    } catch (error: any) {
        res.status(404).json({
            error: error.message
        })
    }
});

// CREATE A BOOK
app.post("/books", async (req, res) => {
    try {
        const { name, description } = req.body;

        // inserting book data into database
        const result = await pool.query(`
            INSERT INTO book
            (name, description)
            VALUES ($1, $2) RETURNING *
            `,
            [name, description]
        );

        if (!result) {
            throw new Error("Book not inserted.")
        }

        res.status(201).json({
            message: result.rows
        })
    } catch (error: any) {
        res.status(404).json({
            error: error.message
        })
    }
});

// UPDATE A BOOK
app.put("/books/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description } = req.body;

        // updating a book
        const result = await pool.query(`
            UPDATE book SET
            name=($1),
            description=($2)
            WHERE id=($3) RETURNING *
            `,
            [name, description, id]
        );

        res.status(201).json({
            message: result.rows
        })
    } catch (error: any) {
        res.status(404).json({
            error: error.message
        })
    }
});

// DELETE A BOOK
app.delete("/books/:id", async (req, res) => {
    try {
        const { id } = req.params;

        // deleting a book
        const result = await pool.query(`
            DELETE FROM book WHERE id=($1)
            `,
            [id]
        );

        res.status(200).json({
            message: result.rowCount
        })
    } catch (error: any) {
        res.status(404).json({
            error: error.message
        })
    }
});

app.listen(port, () => {
    console.log(`Server is running on port: ${port}`)
})