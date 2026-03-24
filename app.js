const express = require('express');
const app = express();
const mysql = require('./mysql');

app.get('/dados', async (req, res) => {
    try {
        const result = await mysql.execute(`SELECT * FROM dados`);
        return res.status(200).json(result);
    } catch (error) {
        return res.status(500).json({
            error: error.message
        });
    }
});


app.use((req, res) => {
    return res.status(404).json({
        error: "Rota não encontrada"
    });
});


module.exports = app;