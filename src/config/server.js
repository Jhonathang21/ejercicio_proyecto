import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'

export const server = (op) =>{
    const {port} = op
}

const app = express()



app.get('/', (req,res)=>{
    const __filename = fileURLToPath(import.meta.url) //c:Users/Miraflores7
    const __dirname = path.dirname(__filename)

    app.use(express.static(path.join(__dirname, "../public")))
})

app.listen(port, () => {
    console.log(`saliendo por el puerto http://localhost:${port}`)
})