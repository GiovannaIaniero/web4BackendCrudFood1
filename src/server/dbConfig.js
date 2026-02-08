import mongoose from "mongoose";

try{
    mongoose.connect(process.env.MONGODB).then(() => {
        console.log('BD conectada correctamente')
    })
}catch(error){
    console.log('Error')
}
export default mongoose;

