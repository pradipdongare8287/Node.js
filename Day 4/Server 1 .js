const http = require('http')

let server = http.createServer((req,res)=>{
    res.write('<h1>Welecome To Node.js</h1>')
    res.end()
})

server.listen(3000,()=>{
    console.log('Server Started On 3000 Port Number')
})