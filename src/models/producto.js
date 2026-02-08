import mongoose from "mongoose";

const productoSchema = new Schema ({
    nombreProducto: {
        type: String,
        minLength: 2,
        maxLength: 100,
        required: true,
        unique: true
    },
    precio: {
        type: Number,
        required: true, 
        min: 100,
        max: 10000
    },
    categoria: {
        type: String,
        enum: ["Comida",
             "Bebida",
             "Postre"]

    }, descripcion_breve: {
        type: String,
        required: true,
        minLength:5,
        maxLength: 250
    },
    descripcion_amplia: {
        type: String,
        required: true,
        minLength: 19,
        maxLength: 500
    },
    imagen: {
        type: String, 
        required: true
    }
},
{
    timestamps: true
    }
)

const producto = mongoose.model('producto', productoSchema);

export default producto; 