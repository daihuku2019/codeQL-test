const http = require("http");

http.createServer((req, res) => {
    const userInput = req.url.substring(1);

    eval(userInput);

    res.end("done");
}).listen(3000);