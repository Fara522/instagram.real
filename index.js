import express, { urlencoded } from "express"
import { create, engine } from "express-handlebars"
import mainRoutes from "./routes/main.js"
import mongoose from "mongoose"
import * as dotenv from "dotenv"
dotenv.config()

const app = express()
const hbs = create({defaultLayout: 'main', extname: 'hbs', runtimeOptions: {
    allowProtoPropertiesByDefault: true,
    allowProtoMethodsByDefault: true,
} })
app.engine('hbs', hbs.engine)
app.set('view engine', 'hbs');
app.set('views', "./views")

app.use(urlencoded({extended: true}))
app.use(express.static('assets'))
app.use(mainRoutes)


const startApp = () => {
    try {
        mongoose.set('strictQuery', true)
        mongoose.connect(process.env.MONGO_URI)
        .then(() => console.log('MongoDB Connected'))
        
        const PORT = 5500
        app.listen(PORT, console.log(`Server is running on port: ${PORT}`))
    } catch (error) {
        console.log(error)
    }
}

startApp()