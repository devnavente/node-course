/*

Reto: crea un pequeño script en Node.js que use http.request() 
para hacer una petición POST a https://jsonplaceholder.typicode.com/posts.

Tu petición debe:

Enviar un JSON con { title: "Hola", body: "Mundo", userId: 1 }

Imprimir el código de estado (res.statusCode)

Imprimir la respuesta completa del servidor (en texto)

--

Envíe el JSON correctamente con las cabeceras adecuadas.

Si el statusCode es 201 (creado correctamente), imprima "✅ Post creado exitosamente".

Si no, imprima "⚠️ Error al crear el post" junto con el código.

*/

const https = require('https');

const data = JSON.stringify({ title: "Hola", body: "Mundo 🔥", userId: 1 })

const reqOptions = {
    hostname: 'jsonplaceholder.typicode.com',
    method: 'POST',
    //method: 'GET',
    path: '/posts',
    header: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(data)
    }
}

function httpsRequest(options, body = null) {
    return new Promise((resolve, reject) => {
        const req = https.request(options, (res) => {
            
            if (res.statusCode === 201) {
                console.log('✅ Post creado exitosamente');
            } else {
                console.log(`⚠️ Error al crear el post: ${res.statusCode}`);
            }

            let responseData = '';

            res.on('data', (chunk) => responseData += chunk )
            res.on('end', () => resolve({ statusCode: res.statusCode, body: responseData }))

        })

        req.on('error', (error) => reject(`Error on Server Request: ${error.message}`))

        if (body) req.write(body)
        req.end()
    })
}

httpsRequest(reqOptions, data)
    .then( res => console.log('Response from server:', res) )
    .catch( err => console.log(`Invalid Server Request: ${err}`) )

/*
const req = https.request(options, (res) => {

    if (res.statusCode === 201) {
        console.log('✅ Post creado exitosamente');
    } else {
        console.log(`⚠️ Error al crear el post: ${res.statusCode}`);
    }

    let data = '';
    
    res.on('data', (chunk) => {
        data += chunk;
    })

    res.on('end', () => {
        console.log('Response from server:', data);
    })

});

req.on('error', (error) => {
    console.log('Error:', error.message);
})

req.write(data);
req.end();
*/

