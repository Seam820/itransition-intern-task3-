require('dotenv').config();
const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

// GCD (Greatest Common Divisor - গসাগু) - BigInt সমর্থিত
function getGCD(a, b) {
    while (b !== 0n) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

// LCM (Lowest Common Multiple - লসাগু) - BigInt এবং ওভারফ্লো-প্রুফ
function getLCM(a, b) {
    if (a === 0n || b === 0n) return 0n;
    // প্রথমে ভাগ করে তারপর গুণ করলে হিসাবের ভুল বা মেমোরি ক্র্যাশ হয় না
    return (a / getGCD(a, b)) * b;
}

// Natural Number Validation (বটের জন্য নিখুঁত ডিজিট চেকিং)
function isNaturalNumber(value) {
    if (value === undefined || value === null) return false;
    
    const str = String(value).trim();
    // শুধুমাত্র পজিティブ ডিজিট (কোনো ডট, মাইনাস, 'e' বা ক্যারেক্টার ছাড়া) আছে কি না চেক করছে
    if (!/^\d+$/.test(str)) return false;
    
    // সংখ্যাটি ০ বা মাইনাস হতে পারবে না (ন্যাচারাল নাম্বার অবশ্যই > ০ হতে হবে)
    if (str === '0' || str.startsWith('-')) return false;
    
    return true;
}

// আপনার ইমেইল ফরম্যাট অনুযায়ী রাউট (contactwithseam_gmail_com)
app.get('/contactwithseam_gmail_com', (req, res) => {
    const { x, y } = req.query;

    // রেসপন্স হেডার পিওর টেক্সট করা হলো (রিকোয়ারমেন্ট অনুযায়ী)
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');

    // ভ্যালিডেশন চেক ব্যর্থ হলে হুবহু 'NaN' রিটার্ন করবে
    if (!x || !y || !isNaturalNumber(x) || !isNaturalNumber(y)) {
        res.writeHead(200);
        return res.end('NaN');
    }

    try {
        // বড় সংখ্যার এক্সপোনেনশিয়াল (e+) জটলা এড়াতে BigInt ব্যবহার করা হচ্ছে
        const numX = BigInt(String(x).trim());
        const numY = BigInt(String(y).trim());

        const result = getLCM(numX, numY);
        
        // res.end ব্যবহার করে নিশ্চিত করা হচ্ছে যেন শেষে কোনো এক্সট্রা নিউলাইন (\n) না থাকে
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