import express from "express";
import fetch from "node-fetch";
import jwt from "jsonwebtoken";

const app = express();
app.use(express.json());

const PROJECT_ID = process.env.PROJECT_ID;

// 🔐 Lê o JSON do service account direto da variável de ambiente
const serviceAccount = JSON.parse(process.env.FIREBASE_CREDENTIALS);

function getAccessToken() {
  const now = Math.floor(Date.now() / 1000);
  const payload = {
    iss: serviceAccount.client_email,
    scope: "https://www.googleapis.com/auth/firebase.messaging",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  };

  const token = jwt.sign(payload, serviceAccount.private_key, {
    algorithm: "RS256",
  });

  return fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=${token}`,
  })
    .then((res) => res.json())
    .then((data) => data.access_token);
}

app.post("/send", async (req, res) => {
  const { title, body, topic } = req.body;

  try {
    const accessToken = await getAccessToken();

    const message = {
      message: {
        topic: topic || "novo_anuncio",
        notification: { title, body },
      },
    };

    const response = await fetch(
      `https://fcm.googleapis.com/v1/projects/${PROJECT_ID}/messages:send`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(message),
      }
    );

    if(response.ok){
      const data = await response.json();
      res.status(200).json(data);
    }
    
  } catch (error) {
    console.error("Erro:", error);
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Servidor FCM rodando na porta ${PORT}`));
