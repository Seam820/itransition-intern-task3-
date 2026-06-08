require('dotenv').config();
const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;


function getGCD(a, b) {
    while (b !== 0n) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

function getLCM(a, b) {
    if (a === 0n || b === 0n) return 0n;
    return (a / getGCD(a, b)) * b;
}


function isNaturalNumber(value) {
    if (value === undefined || value === null) return false;
    
    const str = String(value).trim();
  
    if (!/^\d+$/.test(str)) return false;
    
   
    if (str === '0' || str.startsWith('-')) return false;
    
    return true;
}


app.get('/contactwithseam_gmail_com', (req, res) => {
    const { x, y } = req.query;

   
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');

   
    if (!x || !y || !isNaturalNumber(x) || !isNaturalNumber(y)) {
        res.writeHead(200);
        return res.end('NaN');
    }

    try {
        
        const numX = BigInt(String(x).trim());
        const numY = BigInt(String(y).trim());

        const result = getLCM(numX, numY);
        
        // res.end 
        res.writeHead(200);
        res.end(String(result)); // BigInt স্বয়ংক্রিয়ভাবে পূর্ণাঙ্গ সংখ্যাটিকে স্ট্রিংয়ে রূপান্তর করবে
    } catch (error) {
        res.writeHead(200);
        res.end('NaN');
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});