import express from 'express'
import { config } from 'dotenv'
import router from './routes/tarea.routes.js'
import cors from 'cors'
import { conectar } from './config/db.js'
import path from 'path'
import { fileURLToPath } from 'url' //file:///c:Users\Miraflores7
import authroutes from './routes/auth.routes.js'
// import {env} from 'env-var'

config()

const app = express()
app.use(cors())
app.use(express.json())//middleware que permite parsear json en las solicitudes entrantes

// const port = process.env.PORT


conectar()

const __filename = fileURLToPath(import.meta.url) //c:Users/Miraflores7
const __dirname = path.dirname(__filename)

app.use ('/api/tarea', router)
app.use ('/api', authroutes)

app.use(express.static(path.join(__dirname, "../public")))

// app.listen(port, () => {
//     console.log(`saliendo por el puerto http://localhost:${port}`)
// })

export default app;