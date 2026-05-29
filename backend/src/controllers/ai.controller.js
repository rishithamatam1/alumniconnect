const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// CHATBOT
const chat = async (req, res) => {
  try {
    const { message } = req.body;

    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    const prompt = `
      You are a helpful assistant for AlumniConnect, a college platform that connects students, alumni, and faculty.
      You help with:
      - Platform guidance (how to reset password, how to request mentorship, etc.)
      - Career advice and roadmaps
      - Domain-specific guidance (Web Dev, AI/ML, Data Science, etc.)
      
      User message: ${message}
      
      Reply in a friendly, helpful and concise manner.
    `;

    const result = await model.generateContent(prompt);
    const response = result.response.text();

    res.json({ reply: response });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { chat };