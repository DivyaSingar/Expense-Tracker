const express=require('express'),mongoose=require('mongoose'),cors=require('cors');
const app=express();app.use(cors());app.use(express.json());app.use(express.static('public'));
mongoose.connect('mongodb://127.0.0.1:27017/expense').then(()=>console.log('MongoDB connected')).catch(e=>console.log('Mongo error',e.message));
const h=f=>(req,res)=>f(req,res).catch(e=>res.status(500).json({error:e.message}));

const E=mongoose.model('Entry',new mongoose.Schema({title:String,amount:Number,type:String,category:String,date:String}));
app.get('/api/entries',h(async(req,res)=>{
  const {category,month}=req.query;const q={};
  if(category) q.category=category;
  if(month) q.date={$regex:'^'+month};
  res.json(await E.find(q).sort({date:-1}));
}));
app.post('/api/entries',h(async(req,res)=>res.json(await E.create(req.body))));
app.put('/api/entries/:id',h(async(req,res)=>res.json(await E.findByIdAndUpdate(req.params.id,req.body,{new:true}))));
app.delete('/api/entries/:id',h(async(req,res)=>{await E.findByIdAndDelete(req.params.id);res.json({ok:true});}));

app.listen(5000,()=>console.log('Server running: http://localhost:5000'));
