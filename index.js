
import express from 'express'
import inventoryRoutes from './routes/inventoryRoutes.js'

const app = express()

app.use(express.json())
app.use('/items',inventoryRoutes)

const PORT = 8080
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
})  