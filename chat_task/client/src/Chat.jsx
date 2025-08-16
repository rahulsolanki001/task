import { useEffect, useState } from "react";
import socket from "./socket";
import axios from "axios";
import { FaSmile, FaMeh, FaFrown } from "react-icons/fa";
import {
  MainContainer,
  ChatContainer,
  MessageList,
  Message,
  MessageInput
} from "@chatscope/chat-ui-kit-react";
import "@chatscope/chat-ui-kit-styles/dist/default/styles.min.css";


//helper function to return icon based on sentiment of message
const getSentimentIcon = (sentiment) => {
  switch (sentiment) {
    case "positive":
      return <FaSmile color="green" title="Positive" />;
    case "negative":
      return <FaFrown color="red" title="Negative" />;
    case "neutral":
      return <FaMeh color="gray" title="Neutral" />;
    default:
      return "pending";
  }
};


export default function Chat({ userId }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {

    socket.emit("join");
    socket.on("init messages", (messages) => { //loading initial messages
      setMessages(
        messages.map((message) => ({
          id: message._id,
          message: `${message.text}`,
          sentiment:message.sentiment,
          sentTime: new Date(message.createdAt || Date.now()).toLocaleTimeString(),
          sender: message.userId === userId ? "You" : message.userId
        }))
      );
    });

    socket.on("message added", (msg) => { //when new message added then update messages state
      setMessages((prev) => [
        ...prev,
        {
          id: msg._id,
          message: `${msg.text}`,
          sentiment:msg.sentiment,
          sentTime: new Date(msg.createdAt || Date.now()).toLocaleTimeString(),
          sender: msg.userId === userId ? "You" : msg.userId.split("_")[0]
        }
      ]);
    });

    socket.on("sentiment updated", (updatedMsg) => { // when sentiment updated then show the updated sentiment
      setMessages((prev) =>
        prev.map((m) =>
          m.id === updatedMsg._id
            ? {
                ...m,
                sentiment: updatedMsg.sentiment
              }
            : m
        )
      );
    });

    return () => {
      socket.off("init messages");
      socket.off("message added");
      socket.off("message sentiment updated");
    };
  },[userId]);

  const sendMessage = async () => {
    if (!text.trim()) return;
    await axios.post("http://localhost:5001/message", { userId, text });
    setText("");
  };

  return (
    <div style={{ position: "relative", height: "90vh", width: "100%", margin: "auto" }}>
      <MainContainer>
        <ChatContainer>
          <MessageList>
  {messages.map((m) => (
    <Message
      key={m.id}
      model={{
        message: m.message, 
        sentTime: m.sentTime,
        sender: (
          <>
            {m.userId}{" "}
            <span style={{ marginLeft: "4px", verticalAlign: "middle" }}>
              {getSentimentIcon(m.sentiment)}
            </span>
          </>
        ),
        direction: m.sender === "You" ? "outgoing" : "incoming"
      }}
    >
      <Message.Header>
        <strong>{m.sender}</strong>
      </Message.Header>

      <Message.Footer>
        <small>{getSentimentIcon(m.sentiment)}</small>
        <small style={{ color: "#999",marginLeft:"15px" }}>{m.sentTime}</small>
      </Message.Footer>
    </Message>
  ))}
</MessageList>

          <MessageInput
            placeholder="Type message here"
            value={text}
            onChange={(val) => setText(val)}
            onSend={sendMessage}
          />
        </ChatContainer>
      </MainContainer>
    </div>
  );
}
