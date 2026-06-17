import React, {useState} from "react";
import axios from "axios";
import "./App.css";


function App() {

  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");

  const sendMesqsage = async () => {
    try {
      const res = await axios.post("http://localhost:8000/chat", { message });
      setResponse(res.data.response);
    } catch (error) {
      console.error("Error sending message:", error);
      setResponse("Error sending message. Please try again.");
    }
  }

  return (
    <div className="chat-container">
      <h1>AI Chatbot(Qwen2.5 )</h1>
      <textarea value={message}
      onChange={ (e)=> setMessage(e.target.value)}
      placeholder="Type a message...."
      />
      <button onClick={sendMesqsage}>Send</button>
      <div className="response">
        <h2>Response:</h2>
        <p>{response}</p>
      </div>
    </div>
  )
}
export default App;