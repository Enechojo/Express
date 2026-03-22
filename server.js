require ("dotenv").config();

const express = require ('express');
const app = express();
const port = process.env.PORT

// Inbuilt Middleware
app.use(express.json());

// Serve static files from the public folder
app.use(express.static("public"));

app.get('/', (req, res)=> {
 res.send('My Week 2 API')
})

app.post('/register', (req, res)=> {
 
 const {name, email} = req.body;

 if(!name || !email) return res.status (400).json({error: 'Missing fields'
 }); 

 // Success response added
 res.status(201).json({message: "Hello ${name}!", email});
});

app.get ('/user/:id', (req, res) => {
 res.json({id: req.params.id, name: 'Sample User'});
});

app.listen(port, () => {
 console.log(`server is listening on port ${port}`);
});
