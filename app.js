import express from 'express'
import http from 'http'
// import { Socket } from 'socket.io'
import { Server } from 'socket.io';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express()
const server = http.createServer(app)
const io = new Server(server);


app.set("view engine", "ejs")
app.use(express.static(path.join(__dirname, "public")))

io.on("connection", (socket) =>{
    console.log(`${socket.id} connected.`)
})


app.get("/", (req, res) =>{
    res.render("index")
})


server.listen(3000);
