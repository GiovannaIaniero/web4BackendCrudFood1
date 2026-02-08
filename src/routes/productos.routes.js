import { Router } from "express";
import { crearProducto, prueba } from "../controllers/productos.controllers";

const router = Router();

//peticion y respuesta ( req, res)
router.route("/").get(prueba);

router.route('/').post(crearProducto);


export default router;