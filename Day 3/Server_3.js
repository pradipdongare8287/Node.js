const http = require('http')

let server = http.createServer((req,res)=>{
    res.write('<h1>Welcome To Node . js </h1>')
    res.write('<h1>Welcome To Express .js </h1>')
    
})

server.listen(3000,()=>{
    console.log('Server Started On 3000 Port Number ')
})