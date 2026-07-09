# wPeriod - Regl Takip Uygulaması

Kadınlar için regl dönemini takip eden, forum özellikleri olan bir web uygulaması.

## Özellikler

- 👤 Kullanıcı kaydı ve giriş sistemi
- 📅 Regl dönemini takip etme
- 💬 Forum (sorular sor, cevaplar al)
- 📊 İstatistikler ve raporlar
- 🔒 Güvenli veri depolaması

## Tech Stack

- **Frontend:** React + Tailwind CSS
- **Backend:** Node.js + Express
- **Database:** PostgreSQL
- **Authentication:** JWT

## Kurulum

### Backend
```bash
cd backend
npm install
```

### Frontend
```bash
cd frontend
npm install
npm start
```

## Proje Yapısı

```
wPeriod/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## Lisans

MIT
