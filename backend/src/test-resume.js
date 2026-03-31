const fetch = require('node-fetch');
const FormData = require('form-data');
const fs = require('fs');

const apiUrl = 'http://localhost:8000/resumes/analyze';
const filePath = 'sample.pdf'; // replace with an actual PDF path or leave empty to test textContent only

async function test() {
    // Option 1: send JSON with textContent only
    const jsonResponse = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            textContent: 'John Doe, Software Engineer with 5 years experience in JavaScript, React, Node.js. Skilled in TypeScript, AWS, Docker.',
            jobRole: 'Software Engineer',
        }),
    });
    console.log('--- JSON request response ---');
    console.log(await jsonResponse.json());

    // Option 2: upload a PDF (if you have one)
    if (fs.existsSync(filePath)) {
        const form = new FormData();
        form.append('file', fs.createReadStream(filePath));
        form.append('jobRole', 'Software Engineer');
        const pdfResponse = await fetch(apiUrl, {
            method: 'POST',
            body: form,
            headers: form.getHeaders(),
        });
        console.log('--- PDF upload response ---');
        console.log(await pdfResponse.json());
    } else {
        console.log('PDF file not found, skipped PDF upload test.');
    }
}

test().catch((err) => console.error('❌ Test failed:', err));
