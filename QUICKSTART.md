# 🚀 K2.5 Agent Swarm - Quick Start Guide

Bu rehber, K2.5 Agent Swarm'i hızlıca kurmanız ve çalıştırmanız için hazırlanmıştır.

## ⚡ 5 Dakikada Başlangıç

### 1. Gereksinimler

- Node.js 18+ yüklü olmalı
- Bir Solana cüzdanı (Phantom, Solflare vb.)
- En az 0.1 SOL (işlem ücretleri için)

### 2. Kurulum

```bash
# Projeyi klonla
git clone https://github.com/yourusername/k25-agent-swarm.git
cd k25-agent-swarm

# Bağımlılıkları yükle
npm install

# Çevre değişkenlerini kopyala
cp .env.example .env
```

### 3. Konfigürasyon

`.env` dosyasını düzenle:

```env
# ZORUNLU AYARLAR
SOLANA_RPC_URL=https://api.mainnet-beta.solana.com
PRIVATE_KEY=cüzdan_özel_anahtarıniz
WALLET_ADDRESS=cüzdan_adresiniz

# PAPER TRADING (Başlangıç için önerilir)
TRADING_MODE=paper
```

**Özel Anahtar Nasıl Alınır:**
1. Phantom cüzdanınızı açın
2. Ayarlar > Hesapları Yönet > Export Private Key
3. Base58 formatındaki anahtarı kopyalayın

### 4. Derleme ve Çalıştırma

```bash
# TypeScript'i derle
npm run build

# Swarm'ı başlat
npm start
```

Başarılı başlangıç mesajı görmelisiniz:
```
🚀 K2.5 Agent Swarm Starting...
✅ 12 agents initialized
📊 Mode: PAPER TRADING
🚀 K2.5 Agent Swarm is now running!
```

## 🤖 Telegram Bot Kurulumu

### 1. Bot Oluşturma

1. [@BotFather](https://t.me/botfather) açın
2. `/newbot` yazın
3. Bot adı ve kullanıcı adı belirleyin
4. Token'ı kopyalayın

### 2. Konfigürasyon

`.env` dosyasına ekleyin:

```env
TELEGRAM_BOT_TOKEN=botunuzun_tokeni
TELEGRAM_CHAT_ID=sizin_chat_id_niz
TELEGRAM_ADMIN_USERNAME=telegram_kullanici_adiniz
```

### 3. Botu Başlatma

```bash
npm run telegram
```

### 4. Komutları Kullanma

Bot'a şu komutları gönderebilirsiniz:

- `/status` - Swarm durumu
- `/portfolio` - Portföy özeti
- `/scan <token>` - Token analizi
- `/signal <token>` - Trading sinyali

## 📊 Dashboard Kullanımı

```bash
npm run dashboard
```

Tarayıcınızda açın: `http://localhost:3000`

## 💰 Live Trading'e Geçiş

**⚠️ UYARI: Önce paper trading'de test edin!**

1. En az 1 hafta paper trading yapın
2. Sonuçları analiz edin
3. Küçük miktarla başlayın (0.5-1 SOL)

`.env` dosyasını değiştirin:

```env
TRADING_MODE=live
```

## 🛠️ Sık Karşılaşılan Sorunlar

### Hata: "Invalid configuration"

**Çözüm:** `.env` dosyasındaki zorunlu alanları doldurun

### Hata: "Insufficient funds"

**Çözüm:** Cüzdanınızda yeterli SOL olduğundan emin olun (en az 0.1 SOL)

### Hata: "API rate limit"

**Çözüm:** 
- Birdeye API key ekleyin
- Veya istek sıklığını azaltın (`.env` dosyasında `AGENT_UPDATE_INTERVAL_MS` değerini artırın)

## 📈 İlk Analizinizi Yapın

### Terminalden:

```bash
# Token analizi (örnek: BONK)
npm run analyze -- EpjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v
```

### Telegram'dan:

```
/scan EpjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v
```

## 🎯 Sonraki Adımlar

1. **API Key'leri Ekleyin** (Performans için önemli)
   - Birdeye API
   - Helius API
   - Twitter API (opsiyonel)

2. **Stratejileri Özelleştirin**
   - `src/config/index.ts` dosyasını düzenleyin
   - Risk parametrelerini ayarlayın

3. **Öğrenme ve Optimizasyon**
   - Sistem otomatik olarak öğrenir
   - 1-2 hafta sonra Meta Learner optimizasyon yapar

## 🆘 Destek

Sorun yaşarsanız:

1. Logları kontrol edin: `logs/` dizini
2. README.md'yi okuyun
3. GitHub Issues'a bakın

---

**🎉 Tebrikler! K2.5 Agent Swarm hazır!**

Unutmayın: **Daima kendi araştırmanızı yapın ve sadece kaybetmeyi göze alabileceğiniz kadar yatırım yapın.**
