//project
let express=require('express');
let app=express();
let {dbConnection} =require('./config/database')
require('dotenv').config()
let routing=require('./Router/noteRouter')
let cors=require('cors')

app.use(cors())
app.use(express.json())
app.use('/api',routing)
dbConnection();
app.get('/',(req,res)=>{

    res.send('home page')
})
app.get('/about',(req,res)=>{
    res.send('about page')
})
app.listen(process.env.PORT,err=>{
    if(err) throw err;
    console.log('server is running');
    
})