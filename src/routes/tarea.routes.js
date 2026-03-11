import express from 'express' // framework para tabajar peticiones
import tareas from '../models/model.tarea.js' //importamos el modelo 

const router = express.Router()

//middleware

const obtenertarea = async (req,res,next) =>{
    let tarea
    const { id } = req.params
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
        return res.status(400).json({ message: 'ID no válido' });
    }
    
    try {
        tarea = await tareas.findById(id);
        if (!tarea) {
        return res.status(404).json({ message: 'Tarea no encontrada' });
    }
    } catch (error) {
        return res.status(500).json({ message: 'Error al obtener la tarea' });
    }

    res.tarea = tarea // configura la respuesta en tarea
    next();
}


router.get('/:id', obtenertarea, async (req,res) =>{
    res.json(res.tarea) // devuelve la tarea obtenida por el middleware  
})

//ruta para obtener todas las tareas metodo (GET)
router.get('/', async (req, res) =>{
    try{
        const Tarea = await tareas.find();
        res.status(200).json(Tarea)
    }catch (error){
        res.status(500).json({
            message : error.message
        })
    }
})

//ruta para crear una nueva tarea (POST)
router.post('/', async (req, res) =>{
    try {
        const nueva_tarea = new tareas(req.body)
        await nueva_tarea.save();
        res.status(201).json(nueva_tarea)
        
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
})


router.put('/:id', async (req,res)=>{
    try {
        const actualiazar_tarea = await tareas.findByIdAndUpdate(req.params.id, req.body, {new:true})
        res.status(200).json(actualiazar_tarea)

    } catch (error) {
        res.status(500).json({
            mesagge: error.mesagge
        })
    }
})


router.patch('/:id', obtenertarea, async (req,res)=>{
     try {
        const actualiazar_dato = await tareas.findByIdAndUpdate(req.params.id, req.body, {new:true})
        res.status(200).json(actualiazar_dato)

    } catch (error) {
        res.status(500).json({
            mesagge: error.mesagge
        })
    }
})

router.delete('/:id', async (req, res)=>{
    try {
        await tareas.findByIdAndDelete(req.params.id)
        res.status(200).json()
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
})

export default router