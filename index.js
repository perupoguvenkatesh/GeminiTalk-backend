const {GoogleGenAI}=require("@google/genai");
const cors=require("cors")
require('dotenv').config();
const express=require('express');
const bodyParser=require('body-parser');
const app=express();
app.use(express.json());
app.use(cors())
app.use(
  cors({      
    origin: "*",
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
    // optionsSuccessStatus: 200 
          
  })
)
app.use(bodyParser.json());

const ai = new GoogleGenAI({provider: "google", apiKey: process.env.API_KEY});
app.listen(3001,()=>{
  console.log("Server is running on port 3001");
});

app.get('/',(req,res)=>{
  res.send("Hello World");
});

app.post('/generate',async (req,res)=>{
  
  try{
    const question=req.body.question;
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: question,
        generationConfig: {
            maxTokens: 100
        }
    });
    res.json({response: response.text,
      question:question
    });
    }
    catch(error){
      console.log(error)
      res.status(500).json({error: "Internal Server Error"});
    }
}); 