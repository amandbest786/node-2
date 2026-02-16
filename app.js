const http=require('http');
const server=http.createServer((req,res)=>{
    const url=req.url;
    const method=req.method;
    req.statusCode=302;
    if(url==='/'){
        //form
        res.setHeader('Content-Type','text/html');
        res.end(
            '<form><label>Enter N</label><input type="text" name="message"/></form>'
        )
    }
})
server.listen(3000,()=>{
    console.log('Server is listening on port 3000');
})