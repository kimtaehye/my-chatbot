const express = require('express');
const app = express();
const port = 3000;

// 누군가 우리 서버에 들어오면 인사를 건넨다
app.get('/', (req, res) => {
  res.send('안녕하세요! 내 생애 첫 챗봇 서버입니다! 🎉');
});

// 서버를 실행한다
app.listen(port, () => {
  console.log(`서버가 켜졌습니다! http://localhost:${port} 로 접속해보세요.`);
});