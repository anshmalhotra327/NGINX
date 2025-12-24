const http = require('http')
const fs = require('fs')
const path = require('path')

const port = 8000 ;


const server = http.createServer((req,res)=>
{
    const filepath = path.join(__dirname , req.url==="/" ? "index.html" : "req.url") ;
    const extensionname = String(path.extname(filepath)).toLowerCase() ;

    
const mimetypes ={
    '.html' : 'text/html' ,
    '.css' : 'text/css' ,
    '.js' : 'text/js',
    '.png' : 'text/png'
}


const contenttype = mimetypes[extensionname] || 'application/octet-stream'

fs.readFile(filepath , (err,content)=>
{
    if(err)
    {
        res.end('404 : NOT FOUND ')
    }
    else{
        res.writeHead(200 , {'content-type' : contenttype})
        res.end(content , 'utf-8')
    }
})


})


server.listen(port,()=>{
    console.log(`LISTENTING ON ${port}`)
})