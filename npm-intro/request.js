const axios = require('axios');

/*
axios.get('https://jsonplaceholder.typicode.com/posts')
    .then( response => console.log(response.data))
*/

async function fetchData() {
    try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
        console.log(response.data);
    } catch (error) {
        console.error('Error fetching data:', error);
    } 
}

fetchData();