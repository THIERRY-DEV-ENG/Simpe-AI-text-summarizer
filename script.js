document.getElementById('summarizeBtn').addEventListener('click', async () => {
    const inputText = document.getElementById('inputText').value;
    const outputDiv = document.getElementById('outputText');
  
    if(!inputText.trim()){
      alert("Please enter some text to summarize!");
      return;
    }
  
    outputDiv.textContent = "Summarizing... ⏳";
  
    try {
      const summary = await summarizeWithAI(inputText);
      outputDiv.textContent = summary;
    } catch (err) {
      outputDiv.textContent = "Error summarizing text.";
      console.error(err);
    }
  });
  

  async function summarizeWithAI(text) {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer YOUR_OPENAI_API_KEY" 
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [
          { role: "user", content: "Summarize the following text in simple language:\n" + text }
        ],
        max_tokens: 150
      })
    });
  
    const data = await response.json();
    return data.choices[0].message.content;
  }
  