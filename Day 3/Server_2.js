const http = require('http')

let Server = http.createServer((req,res)=>{
    res.write('<h1>Welcome To Node Js Pradip </h1>')
    res.write('<h2>Node Js HTTP Server</h2>')
    res.write('<h3>Server Working Sucessfully</h3>')
    res.write('<h4>Thank you</h4>')
})

Server.listen(3000,(req,res)=>{
    console.log('Server Started On 3000 Port Number')
})