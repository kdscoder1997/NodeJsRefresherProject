var http = require("http")
http.createServer((req, res) => {
    res.writeHead(200, { "Content-type": "text/html" });
    res.end("Hello World")
}).listen(3000)

console.log(`Server started at port 3000... `)

console.log(__dirname)
console.log(__filename)

console.log(module)
