const http = require('http')

let server = http.createServer((req,res)=>{
    res.writeHead(200,{
            "content-type":'text/html'
    })
    if(req.url=='/'){
        res.write('<h1>Welcome To Home page</h1>')
        res.end()
    }
    else if(req.url=='/about'){
        res.write('<h1>This is About page</h1>')
        res.end()
    }
    else{
        res.write('Page Not Found')
        res.end()
    }
})

server.listen(3000,()=>{
    console.log(
        'Server Started On 3000'
    )
})