import mongoose from "mongoose";
import { config } from "dotenv";

config()

export const conectar = async() => {
    try{
        await mongoose.connect(process.env.DB_URI)
        console.log('conexion a la base de datos exitosa')
    }catch (error){
        console.log('No se pudo conectar a la base de datos', error)
    }
}