# 🚀 K2.5 Agent Swarm

**Solana Trading Bot with 13 AI Agents - Rug Pull Protection**

## 🛡️ Rug Pull Koruması

Yaşadığın rug pull deneyimlerine karşı özel geliştirilmiş koruma:

### ✅ PumpFun Guard Agent
- **Dev cüzdanı takibi**: %10'dan fazla tutuyorsa engelle
- **Likidite kilidi**: Kilitli değilse veya <24 saat ise engelle
- **Holder sayısı**: <50 holder varsa engelle
- **Anlık satış takibi**: Dev anında satarsa alarm
- **Sosyal medya**: Website/Twitter/Telegram yoksa engelle
- **Benzer token kontrolü**: Daha önce rug pull yapmışsa engelle

### ✅ 12 Katmanlı Güvenlik
1. Whitelist/Blacklist kontrolü
2. Honeypot detection
3. Rugcheck entegrasyonu
4. Mint/Freeze authority kontrolü
5. Likidite doğrulama
6. Holder dağılımı analizi
7. Bundle detection
8. Dev wallet analizi
9. Kontrat doğrulama
10. Sosyal medya varlığı
11. Wash trading tespiti
12. Bot aktivite analizi

## 🤖 13 Ajan

| Ajan | Görev | Özellik |
|------|-------|---------|
| 🔮 Oracle | Fiyat verileri | Birdeye, DexScreener |
| 🐋 Whale Hunter | Balina takibi | Smart money |
| 📊 Sentiment | Sosyal medya | Twitter, Telegram |
| 📈 Technical | Teknik analiz | RSI, MACD, Bollinger |
| 📉 Fundamental | On-chain | Holder, hacim |
| 🛡️ Security Guard | Genel güvenlik | 12 katman |
| 🎮 **PumpFun Guard** | **Rug pull koruma** | **Özel koruma** |
| 🎯 Strategy | Karar | Konsensus |
| ⚔️ Executioner | İşlem | Jupiter API |
| 🛡️ Risk Manager | Risk | Limitler |
| 💼 Portfolio | Portföy | Moonbag |
| 🧠 Learner | Öğrenme | Pattern |
| 🎓 Meta Learner | Optimizasyon | Ağırlıklar |

## 🚨 Rug Pull Tespiti

```typescript
// Örnek: Şüpheli token analizi
const analysis = await swarm.getPumpFunAnalysis(tokenAddress);

if (analysis.action === 'SELL') {
  console.log('🚨 RUG PULL RİSKİ!');
  console.log('Nedenler:', analysis.reasons);
  // Otomatik engelleme devreye girer
}
```

### Risk Skoru Hesaplama

| Faktör | Risk | Puan Düşüşü |
|--------|------|-------------|
| Dev >%10 | 🔴 Yüksek | -40 |
| Likidite kilitli değil | 🔴 Yüksek | -40 |
| Holder <50 | 🔴 Yüksek | -30 |
| Sosyal medya yok | 🔴 Yüksek | -25 |
| Dev satış yaptı | 🔴 Yüksek | -50 |
| Bonding curve <%10 | 🔴 Yüksek | -30 |
| Wash trading | 🟡 Orta | -30 |
| Benzer token rug | 🟡 Orta | -35 |

**Skor <30 = CRITICAL (Kesinlikle alma!)**

## 🚀 Kurulum

```bash
# 1. Bağımlılıkları yükle
npm install

# 2. .env dosyasını ayarla
cp .env.example .env

# 3. Derle
npm run build

# 4. Çalıştır
npm start
```

## 📱 Telegram Bot

```
/scan <token>    - Token analizi
/safety <token>  - Güvenlik taraması
/pumpfun <token> - Pump.fun özel analiz
```

## ⚠️ Önemli Notlar

1. **Paper trading ile başla** - Önce test et
2. **Küçük miktarla başla** - 0.5-1 SOL
3. **Pump.fun tokenleri ekstra dikkat** - Guard agent aktif
4. **Anlık bildirimleri aç** - Telegram bot

## 🎯 Öncelik: Para Kazanmak + Güvenlik

- ✅ Rug pull tespiti
- ✅ Honeypot koruma
- ✅ Dev wallet takibi
- ✅ Likidite kontrolü
- ✅ Otomatik engelleme

**Artık rug pull kurbanı olmayacaksın!** 🛡️
