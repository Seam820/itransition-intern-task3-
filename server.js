require('dotenv').config();

const express = require('express');
const app = express();


const PORT = process.env.PORT || 3000;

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
    if (a === 0 || b === 0) return 0;
    return (a * b) / getGCD(a, b);
}

// Natural Number Validation checking
function isNaturalNumber(value) {
    if (value === undefined || value === null) return false;
    const num = Number(value);
    // Check if it's an integer, greater than 0, and that the string representation matches (to avoid cases like " 5 " or "5.0")
    return Number.isInteger(num) && num > 0 && String(num) === String(value).trim();
}


app.get('/contactwithseam_gmail_com', (req, res) => {
    const { x, y } = req.query;

    // Response content type set to plain text
    res.setHeader('Content-Type', 'text/plain');

    // Input validation: Check if x and y are present and are natural numbers
    if (!x || !y || !isNaturalNumber(x) || !isNaturalNumber(y)) {
        return res.send('NaN');
    }

    const numX = parseInt(x, 10);
    const numY = parseInt(y, 10);

    const result = getLCM(numX, numY);
    
    
    res.send(String(result));
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});