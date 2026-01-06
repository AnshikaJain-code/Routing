const http = require('http');
const fs = require('fs');   

const app = http.createServer((req, res) => {

    // Tailwind CSS serve
    if (req.url === '/output.css') {
        res.writeHead(200, { 'Content-Type': 'text/css' });
        res.end(fs.readFileSync('./output.css'));
        return;
    }

    res.setHeader('Content-Type', 'text/html');

    if (req.url === '/home') {
        res.end(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Routing via NodeJS</title>
            <link href="/output.css" rel="stylesheet">
        </head>
        <body>
            <div class="flex w-full h-[40px] bg-blue-800 text-amber-50 items-center">
                <li class="list-none ml-[49%] w-[17%]"><a href="/home">Home</a></li>
                <li class="list-none w-[17%]"><a href="/about">About Us</a></li>
                <li class="list-none w-[17%]"><a href="/contact">Contact</a></li>
            </div>

            <div class="flex items-center justify-center h-screen font-black text-6xl">
                Welcome to home page!!
            </div>
        </body>
        </html>
        `);
        return;
    }

    else if (req.url === '/about') {
        res.end(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Routing via NodeJS</title>
            <link href="/output.css" rel="stylesheet">
        </head>
        <body>
            <div class="flex w-full h-[40px] bg-blue-800 text-amber-50 items-center">
                <li class="list-none ml-[49%] w-[17%]"><a href="/home">Home</a></li>
                <li class="list-none w-[17%]"><a href="/about">About Us</a></li>
                <li class="list-none w-[17%]"><a href="/contact">Contact</a></li>
            </div>

            <div class="flex items-center justify-center h-screen font-black text-6xl">
                Welcome to about page!!
            </div>
        </body>
        </html>
        `);
        return;
    }

    else if (req.url === '/contact') {
        res.end(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Routing via NodeJS</title>
            <link href="/output.css" rel="stylesheet">
        </head>
        <body>
            <div class="flex w-full h-[40px] bg-blue-800 text-amber-50 items-center">
                <li class="list-none ml-[49%] w-[17%]"><a href="/home">Home</a></li>
                <li class="list-none w-[17%]"><a href="/about">About Us</a></li>
                <li class="list-none w-[17%]"><a href="/contact">Contact</a></li>
            </div>

            <div class="flex items-center justify-center h-screen font-black text-6xl">
                Welcome to contact page!!
            </div>
        </body>
        </html>
        `);
        return;
    }
    if(req.url!='/home' && req.url!='/about' && req.url!='/contact' && req.url!='/'){
        res.writeHead(404);
    }

    // bydefault page
    res.end(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>Routing via NodeJS</title>
        <link href="/output.css" rel="stylesheet">
    </head>
    <body>
        <div class="flex w-full h-18 bg-blue-800 text-amber-50 items-center">
            <li class="list-none ml-[49%] w-[17%]"><a href="/home">Home</a></li>
            <li class="list-none w-[17%]"><a href="/about">About Us</a></li>
            <li class="list-none w-[17%]"><a href="/contact">Contact</a></li>
        </div>

        <div class="flex items-center justify-center h-screen font-black text-6xl">
            Welcome to home page!!
        </div>
    </body>
    </html>
    `);
});

app.listen(5000, () => {
    console.log('Server running at http://localhost:5000');
});
