const http = require('http');
http.createServer((req,resp)=>{
    resp.write("<h1>Hello this is anil</h1>");
    resp.end("hello");
}).listen(4800);