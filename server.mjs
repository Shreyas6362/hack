import express from 'express';
import cors from 'cors';
import OpenAI from 'openai';
import dotenv from 'dotenv';

// Load environment from .env.local so the API key is available to the server
dotenv.config({ path: '.env.local' });

console.log('Starting server...');
console.log('OpenAI API Key:', process.env.OPENAI_API_KEY ? '*** (set)' : 'Not set!');

const app = express();
const port = 3001;

// Middleware
app.use(cors({
  origin: true, // reflect request origin (allows 8080/8081 etc.)
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

app.use(express.json());

// Log all requests
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Initialize OpenAI v4 client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Chat endpoint
app.post('/chat', async (req, res) => {
  try {
    const { messages } = req.body;

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content:
            'You are an agricultural expert assistant. Provide helpful, accurate, and concise information about farming, crop management, soil health, pest control, and agricultural best practices.',
        },
        ...messages,
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    res.json({ message: completion.choices[0].message });
  } catch (error) {
    console.error('Error in chat API:', error);
    res.status(500).json({ 
      error: 'Error processing your request',
      details: error.message 
    });
  }
});

// Start server
const server = app.listen(port, () => {
  console.log(`API server running on http://localhost:${port}`);
});

// Handle server errors
server.on('error', (error) => {
  console.error('Server error:', error);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);});
