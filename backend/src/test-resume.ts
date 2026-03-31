import fetch from 'node-fetch';
import * as fs from 'fs';
import * as FormData from 'form-data';

const apiUrl = 'http://localhost:8000/resumes/analyze';
const filePath = 'sample.pdf'; // replace with path to a real PDF

async function test() {
    const form = new FormData();
    form.append('file', fs.createReadStream(filePath));
    form.append('jobRole', 'Software Engineer');

    try {
        const response = await fetch(apiUrl, {
            method: 'POST',
            body: form,
            headers: form.getHeaders(),
        });
        const data = await response.json();
        console.log('✅ Response:', JSON.stringify(data, null, 2));
        console.log('\n🔧 Projects returned:');
        console.log(data.projects);
    } catch (err) {
        console.error('❌ Error:', err);
    }
}

test();
