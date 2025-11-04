import express from "express"
import helmet from "helmet"
import path from "path"


const server = express() //istanciar do express

server.use(helmet())//protege o backend http
server.use(express.json()) //habilitar leitura
server.use(express.urlencoded({ extended: true}))//suporte a formularios


server.use(express.static(path.join(__dirname, "../public")))

//rotas
server.get("/", (req, res) => {
   let nome = "jonh"
   let idade = 70
   res.json({ nome, idade})
})

//iniciar o servidor
server.listen(3000, () => {
    console.log("Servidor está rodando no link http://localhost:3000/")
})