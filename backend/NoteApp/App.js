//project
let express=require('express');
let app=express();

app.get('/',(req,res)=>{
    res.send('home page')
})
app.get('/about',(req,res)=>{
    res.send('about page')
})
app.listen(5000,err=>{
    if(err) throw err;
    console.log('server is running');
    
})