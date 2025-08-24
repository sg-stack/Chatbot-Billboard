const client = require('../utils/groqClient');

// Function to remove Markdown characters
function stripMarkdown(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '$1')   // bold
    .replace(/\*(.*?)\*/g, '$1')       // italics
    .replace(/#+\s?/g, '')             // headers
    .replace(/\[(.*?)\]\(.*?\)/g, '$1') // links
    .replace(/`{1,3}(.*?)`{1,3}/g, '$1') // inline/code blocks
    .replace(/!\[.*?\]\(.*?\)/g, '')   // images
    .replace(/\|/g, ' ')               // tables (replace pipes with spaces)
    .replace(/-{3,}/g, '')             // table dividers (---)
    .replace(/\\n/g, '\n')             // literal \n to actual newline
    .replace(/\n{3,}/g, '\n\n');       // collapse extra newlines
}

exports.chatWithBillboardBot = async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ error: 'Message is required' });

    const chatCompletion = await client.chat.completions.create({
      model: 'openai/gpt-oss-20b',
      messages: [
        { role: 'system', content: 'You are a helpful assistant specialized in billboards. Reply in plain text without markdown or special formatting.' },
        { role: 'user', content: message },
      ],
      temperature: 0.7,
      max_completion_tokens: 1000,
      top_p: 1,
      reasoning_effort: 'medium',
      stream: false,
    });

    let reply = chatCompletion.choices[0].message.content;

    // ✅ Apply stripMarkdown before sending back
    reply = stripMarkdown(reply);

    res.json({ reply });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Something went wrong' });
  }
};
