import http from 'http';

const PORT = 3000;

const server = http.createServer((req, res) => {
    console.log('Request received');

    if (req.url === '/friends') {
        res.writeHead(200, { 
            'Content-Type': 'application/json' 
        });

        const content = JSON.stringify({
            message: 'Hello, Wooorld!'
        })
        res.end(content);
    } else {
        res.writeHead(404, {
            'Content-Type': 'text/plain'
        })
        res.end('Not Found')
    }

})

server.listen(PORT, () => console.log(`Server running at port ${PORT}`))