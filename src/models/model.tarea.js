import mongoose from "mongoose";


//definimos el modelo 
const tareaschema = new mongoose.Schema(
    {
        titulo:  {type: String, required: true}, 
        descripcion: {type: String, required: true},
        estado: {type: String, default: "pendiente"},
        fecha_asignacion: {type: Date, default:Date.now}

    }
)

//creamos el modelo basado en el schema
const tareas = mongoose.model('tarea', tareaschema)

export default tareas