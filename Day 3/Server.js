const  http = require('http')

var Server = http.createServer((req,res)=>{
    res.write('welcome To Node.js')
    res.end()
})

Server.listen(3000,()=>{
    console.log('server Started on 3000 Port Number')
})