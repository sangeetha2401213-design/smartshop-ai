const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

function mockSearch(q){
  return [
    {source:'Flipkart', price:68499, delivery:'Tomorrow', rating:4.7, link:'https://flipkart.example/product'},
    {source:'Amazon', price:69999, delivery:'2 days', rating:4.5, link:'https://amazon.example/product'},
    {source:'Meesho', price:64000, delivery:'3-5 days', rating:4.1, link:'https://meesho.example/product'}
  ];
}

app.get('/api/compare', (req,res)=>{
  const q = req.query.q || 'iphone';
  const results = mockSearch(q);
  const best = results.reduce((a,b)=> a.price < b.price ? a : b);
  res.json({query:q, results, best});
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log('Server running on', PORT));
