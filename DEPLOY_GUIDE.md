# 🚀 K2.5 Agent Swarm - VPS Kurulum Rehberi

## 📋 Adım Adım Google Cloud VPS Kurulumu

---

## **ADIM 1: Google Cloud VPS Oluşturma** ☁️

### 1.1 Google Cloud Console'a Giriş
1. https://console.cloud.google.com adresine git
2. Google hesabınla giriş yap
3. Yeni proje oluştur veya mevcut projeyi seç

### 1.2 VM Instance Oluştur
```
Navigation Menu → Compute Engine → VM Instances → CREATE INSTANCE
```

**Ayarlar:**
- **Name:** `k25-agent-swarm`
- **Region:** `us-central1` (veya en yakın bölge)
- **Machine Type:** `e2-medium` (2 vCPU, 4 GB RAM) - **ÖNERİLEN**
  - Daha güçlü için: `e2-standard-2` (2 vCPU, 8 GB RAM)
- **Boot Disk:**
  - OS: `Ubuntu 22.04 LTS`
  - Size: `50 GB` (minimum)
- **Firewall:**
  - ☑️ Allow HTTP traffic
  - ☑️ Allow HTTPS traffic
- **Click:** CREATE

### 1.3 Static IP Alma (ÖNEMLİ!)
```
VPC Network → IP Addresses → RESERVE STATIC ADDRESS
```
- Name: `k25-static-ip`
- Attach to: `k25-agent-swarm` VM
- Click: RESERVE

---

## **ADIM 2: VPS'ye Bağlanma** 🔌

### 2.1 SSH Anahtarı Oluştur (Bilgisayarında)
```bash
# Terminal/CMD aç
ssh-keygen -t rsa -b 4096 -C "senin-email@example.com"
# Dosya yolu: /home/kullaniciadi/.ssh/k25_key
# Şifre gir (güvenlik için)
```

### 2.2 SSH Key'i Google Cloud'a Ekle
```
Compute Engine → Metadata → SSH Keys → ADD SSH KEY
```
- Public key içeriğini yapıştır:
```bash
cat ~/.ssh/k25_key.pub
```

### 2.3 VPS'ye Bağlan
```bash
# IP adresini Google Cloud Console'dan al
# VM Instances → k25-agent-swarm → External IP

ssh -i ~/.ssh/k25_key kullaniciadi@VPS_IP_ADRESI

# Örnek:
ssh -i ~/.ssh/k25_key ubuntu@34.123.45.67
```

---

## **ADIM 3: VPS Hazırlama** 🛠️

### 3.1 Sistem Güncelleme
```bash
# VPS'e bağlandıktan sonra:
sudo apt update && sudo apt upgrade -y
```

### 3.2 Gerekli Paketleri Kur
```bash
sudo apt install -y \
  curl \
  wget \
  git \
  build-essential \
  python3 \
  python3-pip \
  nginx \
  certbot \
  python3-certbot-nginx \
  ufw \
  htop \
  tmux
```

### 3.3 Node.js Kurulumu
```bash
# NodeSource reposunu ekle
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -

# Node.js'i kur
sudo apt install -y nodejs

# Versiyon kontrol
node -v  # v18.x.x görmelisin
npm -v   # 9.x.x görmelisin
```

### 3.4 PM2 Kurulumu (Process Manager)
```bash
sudo npm install -g pm2
```

---

## **ADIM 4: Proje Kurulumu** 📦

### 4.1 Proje Dizini Oluştur
```bash
cd ~
mkdir -p projects
cd projects
```

### 4.2 Projeyi İndir
```bash
# GitHub'dan klonla (senin fork'un)
git clone https://github.com/SENINKULLANICIADIN/k25-agent-swarm.git
cd k25-agent-swarm

# VEYA dosyaları manuel yükle
# Bilgisayarındaki dosyaları VPS'ye kopyala:
```

### 4.3 Dosyaları VPS'ye Kopyalama (Manuel)
**Bilgisayarından VPS'ye:**
```bash
# Bilgisayarının terminalinde:
scp -i ~/.ssh/k25_key -r /yerel/dizin/k25-agent-swarm/* \
  ubuntu@VPS_IP:/home/ubuntu/projects/k25-agent-swarm/
```

### 4.4 Bağımlılıkları Kur
```bash
cd ~/projects/k25-agent-swarm
npm install
```

---

## **ADIM 5: Çevre Değişkenleri (.env)** 🔐

### 5.1 .env Dosyası Oluştur
```bash
cd ~/projects/k25-agent-swarm
cp .env.example .env
nano .env
```

### 5.2 .env İçeriği (DOLDUR!)
```env
# ==========================================
# K2.5 AGENT SWARM - PROD ENVIRONMENT
# ==========================================

# Solana RPC
SOLANA_RPC_URL=https://api.mainnet-beta.solana.com
SOLANA_WS_URL=wss://api.mainnet-beta.solana.com
HELIUS_API_KEY=buraya_helius_api_keyini_yaz

# CÜZDAN (GERÇEK CÜZDAN - DİKKAT!)
PRIVATE_KEY=buraya_gercek_private_keyini_yaz
WALLET_ADDRESS=buraya_gercek_wallet_adresini_yaz

# Telegram Bot
TELEGRAM_BOT_TOKEN=buraya_bot_tokenini_yaz
TELEGRAM_CHAT_ID=buraya_chat_idni_yaz
TELEGRAM_ADMIN_USERNAME=telegram_kullanici_adin

# API Keys
BIRDEYE_API_KEY=buraya_birdeye_keyini_yaz
DEXSCREENER_API_KEY=
RUGCHECK_API_KEY=

# Trading Ayarları
TRADING_MODE=paper  # İlk başta PAPER, sonra LIVE
MAX_POSITION_SIZE_SOL=1
MAX_DAILY_LOSS_SOL=2
MAX_WEEKLY_LOSS_SOL=5

# Agent Ayarları
AGENT_UPDATE_INTERVAL_MS=10000
SIGNAL_THRESHOLD=0.75

# Dashboard
DASHBOARD_PORT=3000
DASHBOARD_PASSWORD=guclu_sifre_buraya
ENABLE_DASHBOARD_AUTH=true
```

**API Key'leri Nasıl Alırsın:**
- **Helius:** https://helius.xyz/ → Sign up → API Key
- **Birdeye:** https://birdeye.so/ → Sign up → API Key
- **Telegram Bot:** @BotFather → /newbot → Token al

---

## **ADIM 6: Derleme ve Test** 🔨

### 6.1 TypeScript Derle
```bash
cd ~/projects/k25-agent-swarm
npm run build
```

### 6.2 Test Çalıştır
```bash
npm test
```

---

## **ADIM 7: PM2 ile Bot'u Çalıştırma** 🚀

### 7.1 Ecosystem Dosyası Oluştur
```bash
cd ~/projects/k25-agent-swarm
nano ecosystem.config.js
```

**İçerik:**
```javascript
module.exports = {
  apps: [
    {
      name: 'k25-swarm',
      script: './dist/index.js',
      cwd: '/home/ubuntu/projects/k25-agent-swarm',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      env: {
        NODE_ENV: 'production',
      },
      log_file: './logs/combined.log',
      out_file: './logs/out.log',
      error_file: './logs/error.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
    },
    {
      name: 'k25-telegram',
      script: './dist/telegram/bot.js',
      cwd: '/home/ubuntu/projects/k25-agent-swarm',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '512M',
      env: {
        NODE_ENV: 'production',
      },
    },
    {
      name: 'k25-server',
      script: './dist/server.js',
      cwd: '/home/ubuntu/projects/k25-agent-swarm',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '512M',
      env: {
        NODE_ENV: 'production',
        PORT: 3001,
      },
    },
  ],
};
```

### 7.2 PM2 ile Başlat
```bash
# Tüm servisleri başlat
pm2 start ecosystem.config.js

# Durum kontrol
pm2 status

# Logları izle
pm2 logs k25-swarm
pm2 logs k25-telegram
```

### 7.3 PM2 Startup (Sunucu Yeniden Başladığında Otomatik)
```bash
# Startup script oluştur
pm2 startup systemd

# Çıkan komutu kopyala ve çalıştır (sudo ile)
sudo env PATH=$PATH:/usr/bin pm2 startup systemd -u ubuntu --hp /home/ubuntu

# Konfigürasyonu kaydet
pm2 save
```

---

## **ADIM 8: Firewall Ayarları** 🔥

### 8.1 UFW (Uncomplicated Firewall)
```bash
# UFW'yi etkinleştir
sudo ufw enable

# SSH'a izin ver
sudo ufw allow ssh
sudo ufw allow 22

# HTTP/HTTPS
sudo ufw allow 80
sudo ufw allow 443

# Dashboard port
sudo ufw allow 3000
sudo ufw allow 3001

# Status kontrol
sudo ufw status
```

---

## **ADIM 9: Nginx Reverse Proxy** 🌐

### 9.1 Nginx Konfigürasyonu
```bash
sudo nano /etc/nginx/sites-available/k25-dashboard
```

**İçerik:**
```nginx
server {
    listen 80;
    server_name VPS_IP_ADRESI;  # VEYA domainin.com

    location / {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    location /ws {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
    }
}
```

### 9.2 Siteyi Etkinleştir
```bash
sudo ln -s /etc/nginx/sites-available/k25-dashboard \
  /etc/nginx/sites-enabled/

sudo nginx -t
sudo systemctl restart nginx
```

---

## **ADIM 10: SSL Sertifikası (HTTPS)** 🔒

### 10.1 Domain Varsa (Önerilir)
```bash
# Domain'in DNS ayarlarında A record oluştur:
# k25.domainin.com → VPS_IP_ADRESI

# Certbot ile SSL al
sudo certbot --nginx -d k25.domainin.com

# Otomatik yenileme test
sudo certbot renew --dry-run
```

### 10.2 Domain Yoksa (IP ile çalışır)
```bash
# IP adresi ile dashboard'a eriş:
# http://VPS_IP_ADRESI:3001
```

---

## **ADIM 11: Telegram Bot Kurulumu** 🤖

### 11.1 Bot Oluşturma
1. Telegram'da **@BotFather** aç
2. `/newbot` yaz
3. İsim ver (örn: `K25SwarmBot`)
4. Kullanıcı adı ver (örn: `k25swarm_bot`)
5. **Token'ı kopyala!**

### 11.2 Chat ID Öğrenme
1. Bot'a `/start` yaz
2. Tarayıcıda aç:
```
https://api.telegram.org/bot[BOT_TOKEN]/getUpdates
```
3. `"chat":{"id":123456789` → Bu senin chat ID'n

### 11.3 .env'ye Ekle
```bash
nano ~/projects/k25-agent-swarm/.env
```
```env
TELEGRAM_BOT_TOKEN=123456789:ABCdefGHIjklMNOpqrSTUvwxyz
TELEGRAM_CHAT_ID=123456789
TELEGRAM_ADMIN_USERNAME=senin_telegram_kullanici_adin
```

### 11.4 Telegram Bot'u Yeniden Başlat
```bash
pm2 restart k25-telegram
```

---

## **ADIM 12: Bot'u Test Etme** 🧪

### 12.1 Telegram'dan Test
```
/start
/status
/portfolio
```

### 12.2 Dashboard'u Test
```
Tarayıcıda: http://VPS_IP_ADRESI:3001
veya
http://k25.domainin.com (domain varsa)
```

### 12.3 Logları Kontrol Et
```bash
# Swarm logları
pm2 logs k25-swarm

# Telegram logları
pm2 logs k25-telegram

# Server logları
pm2 logs k25-server

# Tüm loglar
pm2 logs
```

---

## **ADIM 13: Paper Trading'den Live'a Geçiş** 💰

### 13.1 1 Hafta Paper Trading İzle
```bash
# Logları izle
pm2 logs k25-swarm --lines 100

# Kar/zarar durumunu kontrol et
```

### 13.2 Canlıya Geçiş
```bash
# .env dosyasını düzenle
nano ~/projects/k25-agent-swarm/.env
```

**Değiştir:**
```env
TRADING_MODE=live
MAX_POSITION_SIZE_SOL=0.5  # Küçük başla!
MAX_DAILY_LOSS_SOL=1
```

### 13.3 Yeniden Başlat
```bash
pm2 restart all
```

---

## **ADIM 14: Günlük Bakım** 🔧

### 14.1 Logları Temizleme
```bash
# Haftada bir logları temizle
pm2 flush

# Veya otomatik log rotation
pm2 install pm2-logrotate
pm2 set pm2-logrotate:max_size 100M
pm2 set pm2-logrotate:retain 10
```

### 14.2 Güncelleme
```bash
cd ~/projects/k25-agent-swarm
git pull origin main
npm install
npm run build
pm2 restart all
```

### 14.3 Yedek Alma
```bash
# .env dosyasını yedekle
cp .env .env.backup

# Tüm projeyi yedekle
tar -czf k25-backup-$(date +%Y%m%d).tar.gz \
  ~/projects/k25-agent-swarm/
```

---

## **TROUBLESHOOTING** 🛠️

### Sorun: "EACCES: permission denied"
```bash
sudo chown -R $(whoami) ~/.npm
sudo chown -R $(whoami) ~/projects/k25-agent-swarm
```

### Sorun: "Port 3000 already in use"
```bash
sudo lsof -i :3000
sudo kill -9 [PID]
```

### Sorun: Bot çalışmıyor
```bash
# Logları kontrol et
pm2 logs k25-swarm --lines 50

# Yeniden başlat
pm2 restart k25-swarm

# Veya silip yeniden oluştur
pm2 delete k25-swarm
pm2 start ecosystem.config.js --only k25-swarm
```

### Sorun: Telegram bot cevap vermiyor
```bash
# Webhook'u kontrol et
curl https://api.telegram.org/bot[TOKEN]/getWebhookInfo

# Webhook'u sil (polling moduna geç)
curl -F "url=" https://api.telegram.org/bot[TOKEN]/setWebhook

pm2 restart k25-telegram
```

---

## **KOMUT REFERANSI** 📚

```bash
# Bot durumları
pm2 status
pm2 list

# Başlat/Durdur/Yeniden başlat
pm2 start k25-swarm
pm2 stop k25-swarm
pm2 restart k25-swarm
pm2 delete k25-swarm

# Loglar
pm2 logs
pm2 logs k25-swarm
pm2 logs k25-swarm --lines 100
pm2 flush

# Monitör
pm2 monit

# Tümünü başlat/durdur
pm2 start all
pm2 stop all
pm2 restart all
```

---

## **GÜVENLİK CHECKLIST** ✅

- [ ] Firewall aktif (UFW)
- [ ] SSH key ile giriş (şifre devre dışı)
- [ ] .env dosyası 600 izinleriyle korunuyor
- [ ] SSL sertifikası var (domain ile)
- [ ] PM2 startup yapılandırıldı
- [ ] Log rotation aktif
- [ ] Günlük yedek alınıyor

---

**🎉 KURULUM TAMAM!**

Artık 7/24 çalışan, VPS'de barındırılan, Telegram botlu bir trading sistemin var! 💰🚀
