export const prueba = (req, res) => {
    console.log('desde el controlador de prueba');
    res.send('Prueba desde el controlador');

}

export const crearProducto = async (req, res) => {
    res.send('aqui tenemos que crear el producto')

    try {

    } catch (error) {
         console.error(error);
         // 500 error interno del server
         res.status(500).json({mensaje: 'Ocurrio un error al crear el producto'})
    }
}