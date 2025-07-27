import React, { useState, useRef, useEffect } from "react";
import { Box, IconButton, TextField, Paper, Typography, Button, Fade } from "@mui/material";
import ChatIcon from '@mui/icons-material/Chat';
import CloseIcon from '@mui/icons-material/Close';

const initialMessages = [
  { from: "bot", text: "Merhaba! Size nasıl yardımcı olabilirim?" }
];

const exampleBotReply = (msg) => {
  if (msg.toLowerCase().includes("kargo")) return "Kargonuz 1-3 iş günü içinde teslim edilir.";
  if (msg.toLowerCase().includes("iade")) return "İade işlemleri için siparişlerim bölümünü kullanabilirsiniz.";
  return "Sorunuzu daha detaylı iletebilir misiniz?";
};

const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (open && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { from: "user", text: input };
    setMessages((msgs) => [...msgs, userMsg]);
    setInput("");
    setTimeout(() => {
      const botMsg = { from: "bot", text: exampleBotReply(input) };
      setMessages((msgs) => [...msgs, botMsg]);
    }, 800);
  };

  return (
    <Box sx={{ position: "fixed", bottom: 24, right: 24, zIndex: 1300 }}>
      {!open && (
        <Fade in={!open}>
          <IconButton color="primary" size="large" sx={{ boxShadow: 4, bgcolor: "white" }} onClick={() => setOpen(true)}>
            <ChatIcon fontSize="large" />
          </IconButton>
        </Fade>
      )}
      {open && (
        <Fade in={open}>
          <Paper elevation={8} sx={{ width: 340, height: 440, display: "flex", flexDirection: "column", borderRadius: 3 }}>
            <Box sx={{ p: 2, bgcolor: "primary.main", color: "#fff", display: "flex", alignItems: "center", justifyContent: "space-between", borderTopLeftRadius: 12, borderTopRightRadius: 12 }}>
              <Typography fontWeight={700}>Canlı Destek</Typography>
              <IconButton size="small" sx={{ color: "#fff" }} onClick={() => setOpen(false)}>
                <CloseIcon />
              </IconButton>
            </Box>
            <Box sx={{ flex: 1, p: 2, overflowY: "auto", bgcolor: "#f5f5f5" }}>
              {messages.map((msg, idx) => (
                <Box key={idx} sx={{ display: "flex", justifyContent: msg.from === "user" ? "flex-end" : "flex-start", mb: 1 }}>
                  <Box sx={{
                    bgcolor: msg.from === "user" ? "primary.light" : "grey.200",
                    color: msg.from === "user" ? "#fff" : "text.primary",
                    px: 2, py: 1, borderRadius: 2, maxWidth: 220, fontSize: 15
                  }}>
                    {msg.text}
                  </Box>
                </Box>
              ))}
              <div ref={messagesEndRef} />
            </Box>
            <Box sx={{ p: 2, borderTop: "1px solid #eee", display: "flex", gap: 1 }}>
              <TextField
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => { if (e.key === "Enter") handleSend(); }}
                placeholder="Mesajınızı yazın..."
                size="small"
                fullWidth
                autoFocus
              />
              <Button variant="contained" color="primary" onClick={handleSend} disabled={!input.trim()}>
                Gönder
              </Button>
            </Box>
          </Paper>
        </Fade>
      )}
    </Box>
  );
};

export default Chatbot; 