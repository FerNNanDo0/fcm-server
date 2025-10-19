# FCM Server (Render)

Servidor Node.js para enviar notificações via Firebase Cloud Messaging (API HTTP v1).

## 🚀 Como usar

### 1️⃣ Obtenha uma Service Account Key
- Vá em [Firebase Console > Configurações do Projeto > Contas de Serviço](https://console.firebase.google.com/)
- Clique em “Gerar nova chave privada”
- Baixe o arquivo `.json` e renomeie para `service-account.json`

### 2️⃣ Coloque o arquivo na pasta do projeto
```
fcm-server/
 ├── server.js
 ├── package.json
 └── service-account.json
```
⚠️ **NUNCA** envie o `service-account.json` para o GitHub público.

### 3️⃣  Faça deploy no Render
1. Crie um repositório no GitHub com esses arquivos.
2. Vá até [render.com](https://render.com).
3. Clique em **New > Web Service**.
4. Conecte seu repositório.
5. Escolha ambiente Node.js.
6. Em “Build Command”:  
   ```
   npm install
   ```
7. Em “Start Command”:  
   ```
   npm start
   ```
8. Adicione uma variável de ambiente:
   ```
   PROJECT_ID=seu-id-do-firebase
   ```
9. Faça deploy 🎉

### 4️⃣ Envie notificações via Android
Use Retrofit2 com um `POST` para:
```
https://seu-projeto.onrender.com/send
```
Com o corpo JSON:
```json
{
  "title": "Novo anúncio disponível!",
  "body": "Alguém acabou de publicar algo novo.",
  "topic": "novo_anuncio"
}
```
