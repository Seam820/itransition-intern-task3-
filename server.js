 require('dotenv').config({ path: './process.env' });

import express from 'express';
const app = express();
const PORT = process.env.PORT || 

// GCD (Greatest Common Divisor) 
function getGCD(a, b) {
    while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

// LCM (Lowest Common Multiple) 
function getLCM(a, b) {
    return (a * b) / getGCD(a, b);
}


function isNaturalNumber(value) {
    const num = Number(value);
    return Number.isInteger(num) && num > 0 && String(num) === String(value).trim();
}


app.get('/contactwithseam_gmail_com', (req, res) => {
    const { x, y } = req.query;

    // Plain Text 
    res.setHeader('Content-Type', 'text/plain');

    // Validation checking for x and y, ensuring they are natural numbers: 
    if (!x || !y || !isNaturalNumber(x) || !isNaturalNumber(y)) {
        return res.send('NaN');
    }

    const numX = parseInt(x, 10);
    const numY = parseInt(y, 10);

    const result = getLCM(numX, numY);
    
    // Sending only the digit or the result as a string
    res.send(String(result));
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});