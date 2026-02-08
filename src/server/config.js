import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { dirname } from 'path';
import { fileURLToPath } from 'url';
import './dbConfig.js';



export default class Server { // export default porque tenemos una sola clase 
    constructor() {
        this.app = express();
        this.port = process.env.PORT || 3001;
        // ejecuta el metodo middlewares
        this.middlewares();
    }
    middlewares() // funciones intermediarias entre las peticiones 
    {
        //invocar a una de nuestro objeto (THIS)
        this.app.use(cors()); // nos permite coneciones remotas cuaando lo tengamos en produccion 
        this.app.use(express.json()); // permite interpretar los datos que lleguen 
        // en la solicitud en formato json
        this.app.use(morgan("dev")); // nos da informacion extra en la terminal 

        const __dirname = dirname(fileURLToPath(import.meta.url));
        console.log(__dirname);
        this.app.use(express.static(__dirname + "/../../public")); // nos muestra donde 
        // estan los archivos estaticos de index html. para comprobar de que nuestro backend funciona


    }
    listen() {
        this.app.listen(this.port, () => 
            console.info(`El servidor se está ejecutando en: http://localhost:${this.port}`))  
    }
}