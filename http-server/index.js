import http from 'http';

const PORT = 3000;

const server = http.createServer((req, res) => {
    console.log('Request received');
    res.writeHead(200, { 
        'Content-Type': 'application/json' 
    });

    const content = JSON.stringify({
        message: 'Hello, Wooorld!'
    })
    res.end(content);
})

server.listen(PORT, () => console.log(`Server running at port ${PORT}`))