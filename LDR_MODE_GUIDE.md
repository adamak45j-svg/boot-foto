# 💞 LDR (Long Distance) Together Mode - Panduan Lengkap

## ✨ Apa itu LDR Together Mode?

**LDR Together Mode** adalah fitur spesial yang memungkinkan Anda dan teman/pasangan di lokasi berbeda untuk:
- **Foto bersama secara sync** meski berjauhan
- **Countdown bersamaan** di device masing-masing
- **Gabungkan foto** dalam satu frame photobooth
- **Real-time collaboration** tanpa perlu video call

Cocok untuk:
- Couple jarak jauh 💑
- Teman yang berbeda kota 👥
- Family reunion virtual 👨‍👩‍👧‍👦
- Collab content creator 📸

---

## 🚀 Cara Menggunakan LDR Mode

### Persiapan:
1. **Server harus berjalan**
   ```bash
   cd "d:\foto booth"
   node server.js
   ```
   
2. **Buka browser di device masing-masing**
   - Person A: `http://localhost:3000`
   - Person B: `http://[IP_Address]:3000` atau gunakan share link

3. **Pastikan koneksi internet/LAN stabil**

---

### 🎯 Mode 1: Create Room (Host)

**Person A (pembuat room):**

1. Buka **Photobooth** view
2. Scroll ke card **💞 LDR Together Mode**
3. Klik button **"✨ Create Room"**
4. Tunggu loading... Room code akan muncul (contoh: `AB3X9M`)
5. **Share kode tersebut** ke Person B via WhatsApp/Telegram/dll
6. Atau klik **"🔗 Copy Link"** untuk copy invite link langsung

**Status:**
- Badge berubah jadi: `Synced (AB3X9M)`
- Member count: `👥 1 online`

---

### 👥 Mode 2: Join Room (Guest)

**Person B (yang join):**

1. Buka **Photobooth** view
2. Scroll ke card **💞 LDR Together Mode**
3. **Paste kode room** yang dikirim Person A ke input box
   - Contoh: `AB3X9M`
4. Klik **"Join"**
5. Tunggu... Status akan berubah menjadi `Synced (AB3X9M)`
6. Member count bertambah: `👥 2 online`

**Jika berhasil:**
- ✅ Toast notification: "Berhasil join room AB3X9M!"
- Foto yang diambil Person A akan otomatis muncul di device Person B (dan sebaliknya)

---

### 📸 Mode 3: Sync Shoot (Foto Bareng)

Setelah semua member join:

1. **Siapa saja bisa trigger** sync shoot dengan klik:
   - **"📸 Sync Shoot Together"**

2. **Countdown dimulai bersamaan** di semua device:
   - 3... 2... 1... 📸
   - Kamera akan otomatis ambil foto

3. **Foto terupload otomatis** ke room
   - Semua member akan menerima foto tersebut
   - Foto muncul di **Captured Photos** slots

4. **Ulangi** hingga slot penuh (1-4 foto sesuai setting)

5. Setelah selesai:
   - Klik **"🎨 Customize in Editor"** untuk edit
   - Atau **"⬇️ Preview & Download"** langsung

---

## ⚙️ Settings LDR Room

### Di Booth Settings:
- **Photo Count**: Pilih 1, 2, 3, atau 4 foto per session
- **Layout**: Vertical strip / 2×2 grid
- **Timer**: 3s, 5s, atau instant

**Semua member akan mengikuti settings dari host (Person A yang create room)**

---

## 🔄 Sync Process Flow

```
Person A (Create) ──> Server ──> Room Code: AB3X9M
                                      │
Person B (Join) ───────────────────────┘
                                      │
                                   👥 2 Online
                                      │
Person A/B (Trigger Sync) ──> Server broadcast countdown
                                      │
                        ┌─────────────┴─────────────┐
                        │                           │
                   Person A                    Person B
                 (Countdown 3-2-1)         (Countdown 3-2-1)
                        📸                         📸
                        │                           │
                        └─────────────┬─────────────┘
                                      │
                              Upload to Server
                                      │
                        ┌─────────────┴─────────────┐
                        │                           │
                   Person A                    Person B
              (Foto muncul di slot)      (Foto muncul di slot)
```

---

## 🛠️ Troubleshooting

### ❌ "Gagal membuat room. Pastikan server berjalan"
**Penyebab:** Server Node.js belum jalan atau crash  
**Solusi:**
```bash
cd "d:\foto booth"
node server.js
```
Pastikan muncul: `FUNFRAME STUDIO running at http://127.0.0.1:3000`

---

### ❌ "Room XYZ tidak ditemukan atau sudah expired"
**Penyebab:**
- Kode room salah ketik
- Room sudah lebih dari 2 jam (auto-delete)
- Server di-restart

**Solusi:**
- Cek kembali kode room (case-sensitive: harus UPPERCASE)
- Buat room baru jika sudah expired

---

### ❌ "LDR Mode butuh server lokal. Jalankan: node server.js"
**Penyebab:** Website dibuka via `file://` protocol (double click HTML)  
**Solusi:** Harus buka via server:
```bash
node server.js
# Lalu buka: http://localhost:3000
```

---

### ⚠️ Foto Person B tidak muncul di device saya
**Penyebab:** Koneksi polling terputus atau network issue  
**Solusi:**
- Refresh browser
- Leave room, lalu join ulang
- Pastikan koneksi internet stabil

---

### ⚠️ Countdown tidak sync sempurna
**Penyebab:** Latency jaringan berbeda antar device  
**Solusi:**
- Normal jika beda 100-500ms
- Gunakan koneksi LAN/WiFi yang sama untuk hasil terbaik
- Hindari mobile data yang tidak stabil

---

## 💡 Tips & Best Practices

### 1. **Network Setup**
   - **Lokal WiFi**: Jika 1 rumah/kantor, gunakan WiFi sama untuk latency rendah
   - **Internet**: Jika beda kota, pastikan koneksi 4G/5G stabil
   - **Port Forwarding**: Jika ingin akses dari luar, forward port 3000

### 2. **Photo Quality**
   - Gunakan kamera yang sama (front/rear) untuk konsistensi
   - Lighting harus cukup terang
   - Posisi camera angle diatur sama tinggi

### 3. **Session Management**
   - **Room code valid 2 jam**
   - Jika session lama, buat room baru
   - Leave room setelah selesai untuk hemat memory server

### 4. **Multi-Person**
   - Room support unlimited members (tapi disarankan 2-4 orang)
   - Hanya 1 foto yang diambil per sync trigger
   - Jika 4 orang join, trigger 4x untuk 4-strip layout

---

## 📡 Network untuk Remote Access

### Jika Person B beda jaringan/kota:

#### Opsi 1: Ngrok (Recommended)
```bash
# Install ngrok
npm install -g ngrok

# Di terminal terpisah
ngrok http 3000

# Copy URL yang muncul (contoh: https://abc123.ngrok.io)
# Share URL ini ke Person B
```

#### Opsi 2: Port Forwarding (Advanced)
1. Buka router settings
2. Forward port 3000 ke IP lokal PC Anda
3. Cari public IP: https://whatismyipaddress.com
4. Share: `http://[PUBLIC_IP]:3000`

**Security Warning:** Public expose = risk. Gunakan hanya untuk session photo singkat, lalu matikan.

---

## 🎨 Use Cases

### 1. **Couple Long Distance**
```
Paris                      Jakarta
  │                           │
  └───── LDR Room: LOVE22 ────┘
         │
    4-Strip Layout
   💑 Together Frame
```

### 2. **Family Virtual Reunion**
```
Grandma (Bandung)    Mom (Jakarta)    Dad (Bali)
       │                  │                │
       └──────── Room: FAM2026 ────────────┘
                      │
                 2×2 Grid Layout
              👨‍👩‍👧‍👦 Family Frame
```

### 3. **Content Creator Collab**
```
Influencer A              Influencer B
     │                         │
     └──── Room: COLLAB99 ─────┘
              │
         Aesthetic Frame
        📸 Viral Content
```

---

## 🔐 Privacy & Data

### Data yang Disimpan di Server:
- Room code
- Member IDs (random generated)
- Foto dalam format base64 (temporary)
- **Auto-delete setelah 2 jam**

### Data TIDAK Disimpan:
- Nama / identitas user
- Lokasi GPS
- Metadata EXIF foto

### Local Only:
- Semua foto hasil final hanya ada di browser Anda
- Download = save lokal, tidak ada backup server

---

## ✅ Checklist Sukses LDR Session

- [ ] Server berjalan (`node server.js`)
- [ ] Person A buat room, dapat kode (contoh: `AB3X9M`)
- [ ] Person A share kode ke Person B
- [ ] Person B join dengan kode yang benar
- [ ] Status: `👥 2 online` (atau lebih)
- [ ] Trigger sync shoot
- [ ] Countdown muncul di kedua device
- [ ] Foto terupload otomatis
- [ ] Semua slot terisi
- [ ] Customize di editor atau download langsung
- [ ] Leave room setelah selesai

---

## 🎉 Selamat Berkolaborasi!

Dengan LDR Together Mode, jarak bukan lagi penghalang untuk:
- 💑 Foto couple romantis
- 👥 Reunion teman lama
- 👨‍👩‍👧‍👦 Momen keluarga
- 📸 Konten kreatif bareng

**Distance means nothing when someone means everything!** ✨

---

**Developed with ❤️ by Kiro AI Assistant**
