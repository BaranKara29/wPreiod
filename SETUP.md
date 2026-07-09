# wPeriod Setup Guide

## Gerekli Yazılımlar

- Node.js (v14+)
- PostgreSQL (v12+)
- Git

## Kurulum Adımları

### 1. Projeyi İndir

```bash
git clone https://github.com/BaranKara29/wPreiod.git
cd wPreiod
```

### 2. Backend Kurulumu

```bash
cd backend

# .env dosyasını oluştur
cp .env.example .env

# .env dosyasını düzenle (veritabanı bilgilerini gir)
# DB_HOST=localhost
# DB_PORT=5432
# DB_NAME=wperiod_db
# DB_USER=postgres
# DB_PASSWORD=your_password
# JWT_SECRET=your_secret_key

# Bağımlılıkları yükle
npm install

# Backend'i başlat
npm run dev
```

Backend `http://localhost:5000` adresinde çalışacak.

### 3. Frontend Kurulumu

**Yeni bir terminal açarak:**

```bash
cd frontend

# .env dosyasını oluştur
cp .env.example .env

# Bağımlılıkları yükle
npm install

# Frontend'i başlat
npm start
```

Frontend `http://localhost:3000` adresinde açılacak.

### 4. Veritabanı Kurulumu

PostgreSQL'de yeni bir veritabanı oluştur:

```sql
CREATE DATABASE wperiod_db;
```

Backend başlatıldığında tablolar otomatik olarak oluşturulacak.

## Test Etme

1. `http://localhost:3000` adresine git
2. "Kayıt Ol" ile yeni hesap oluştur
3. Giriş yap
4. Regl takibi ve forum özelliklerini test et

## Deployment

### Render (Backend)

1. Render.com'a git
2. "New +" → "Web Service"
3. GitHub repo'nu bağla
4. Environment variables'ı ekle:
   - DB_HOST
   - DB_PORT
   - DB_NAME
   - DB_USER
   - DB_PASSWORD
   - JWT_SECRET

### Vercel (Frontend)

1. Vercel.com'a git
2. "Import Project" → GitHub repo seç
3. Build settings:
   - Framework: Create React App
   - Build Command: `npm run build`
   - Output Directory: `build`
4. Environment variables'ı ekle:
   - REACT_APP_API_URL=https://your-backend-url/api

## Sorun Giderme

### CORS Hatası
Backend'de `CORS` ayarlarını kontrol et. Client URL'in doğru olduğundan emin ol.

### Veritabanı Bağlantısı Başarısız
PostgreSQL çalıştığını ve `.env` dosyasındaki bilgilerin doğru olduğunu kontrol et.

### 'npm: command not found'
Node.js'in yüklü olduğundan emin ol: `node --version`

## İletişim

Sorunlar için GitHub Issues açabilirsin.
