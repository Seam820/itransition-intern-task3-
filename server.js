require('dotenv').config();
const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;


function getGCD(a, b) {
    while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

function getLCM(a, b) {
    if (a === 0 || b === 0) return 0;
    
    return (a / getGCD(a, b)) * b;
}


function isNaturalNumber(value) {
    if (value === undefined || value === null) return false;
    
    const str = String(value).trim();
    
    if (!/^\d+$/.test(str)) return false;
    
    const num = Number(str);
    
    return Number.isInteger(num) && num > 0;
}


app.get('/contactwithseam_gmail_com', (req, res) => {
    const { x, y } = req.query;


    res.setHeader('Content-Type', 'text/plain; charset=utf-8');

   
    if (!x || !y || !isNaturalNumber(x) || !isNaturalNumber(y)) {
        res.writeHead(200);
        return res.end('NaN');
    }

    const numX = parseInt(x, 10);
    const numY = parseInt(y, 10);

    const result = getLCM(numX, numY);
    
    
    res.writeHead(200);
    res.end(String(result));
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});