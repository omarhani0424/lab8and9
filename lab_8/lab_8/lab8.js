const http = require('http')
const server = http.createServer((req, res)=>{
    console.log('incoming request');
}
)
server.listen(3000, ()=>
{
    console.log('server is listenning on port 3000');
});

//http://localhost:3000/