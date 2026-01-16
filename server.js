const http = require('http')
const express = require('express')
const app = express()

app.use(express.json());

app.post('/', (req, res) => {
    const body = req.body
    console.log(JSON.stringify(body))
    res.send("hi")
})

const server = http.createServer(app)

server.listen(8000, () => {
    console.log("server started on port 8000")
})
