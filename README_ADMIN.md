# 🎨 FUNFRAME STUDIO - Panduan Admin Frame Manager

## ✨ Perubahan Yang Sudah Dilakukan

### 1. **Desain Elegan Premium** ✅
- **Palet Warna Baru**: Emas (Gold), Champagne, Krem, dan Ebony untuk tampilan lebih mewah
- **Tipografi**: Playfair Display (serif elegan) sebagai font utama
- **Gradien Halus**: Background gradien emas yang lebih subtle dan sophisticated
- **Shadow & Border**: Efek bayangan dan border yang lebih refined

### 2. **Bingkai Kosong Tanpa Placeholder** ✅
- **NO MORE** ilustrasi boneka/mascot di preview frame
- **Slot kosong** menampilkan placeholder text "NO PHOTO" dengan background cream bersih
- **Preview bingkai** murni menampilkan desain frame tanpa foto sampel

### 3. **Halaman Admin Frame Manager** ✅
Akses melalui **navbar > 🔧 Admin Frames**

#### Fitur Admin:
- ➕ **Tambah Bingkai Baru** (Custom Frame)
  - Form lengkap: ID, Name, Kategori, Emoji, Warna, Font, Border Pattern
  - Live Preview saat mengetik
  - Disimpan di localStorage browser Anda

- ✏️ **Edit Frame**
  - Edit nama, warna, teks header/footer
  - Built-in frame akan dibuat duplikat sebagai custom frame baru

- 🗑️ **Hapus Frame Custom**
  - Hanya custom frame yang bisa dihapus
  - Built-in frame tidak bisa dihapus (hanya bisa dinonaktifkan)

- 🚫 **Nonaktifkan / ✅ Aktifkan Frame**
  - Frame yang dinonaktifkan tidak muncul di gallery/picker
  - Bisa diaktifkan kembali kapan saja

- 🔍 **Search & Filter**
  - Cari berdasarkan nama, tag, kategori
  - Filter: All, Custom Only, Animation, Anime, dll

#### Dashboard Stats:
- **Total Frames**: Jumlah seluruh frame (built-in + custom)
- **Custom Frames**: Frame buatan Anda
- **Active Frames**: Frame yang aktif di gallery

### 4. **Tombol Download di Booth** ✅
- Button **"Preview & Download"** di sidebar booth
- Langsung menuju hasil final tanpa harus ke editor dulu

### 5. **Sticker Tab Disembunyikan** ✅
- Tab Stickers di Photo Editor di-comment out
- Aesthetic lebih bersih tanpa elemen decorative berlebihan

---

## 🖼️ Frame Toy Story & Transformers

Frame-frame ini **SUDAH ADA** di data built-in:

### 🚀 Toy Story Style:
- **`toy-box-space`** - "Toy Box Space" (Toy Story Vibe)
  - Background: Blue sky dengan clouds pattern
  - Accent: Yellow & Red
  - Emoji: 🚀
  - Pattern: Clouds & rocket-stars motif
  - **Status**: ✅ Built-in & Active

### 🏎️ Cars / Racing:
- **`turbo-racing-95`** - "Turbo Racing 95" (Cars Racing Vibe)
  - Background: Dark gray to red gradient
  - Accent: Yellow checkered flags
  - Font: Space Mono (retro racing style)
  - Border: racing-curb style
  - Emoji: 🏎️
  - **Status**: ✅ Built-in & Active

### 🤖 Transformers / Mecha:
- **`cyber-mecha-grid`** - "Cyber Mecha Grid" (Transformers Vibe)
  - Background: Dark blue cyber theme
  - Accent: Neon cyan & hot pink
  - Pattern: Circuit grid
  - Border: mecha-bevel style
  - Font: Space Mono
  - Emoji: 🤖
  - **Status**: ✅ Built-in & Active

**Cara Menggunakannya:**
1. Buka **Explore Frames** atau **Photobooth**
2. Scroll atau search dengan keyword: `cars`, `racing`, `toy story`, `transformers`, `mecha`
3. Klik frame yang Anda inginkan

---

## 📝 Cara Menambahkan Bingkai Sendiri

### Langkah-langkah:

1. **Buka Admin Panel**
   - Klik menu **🔧 Admin Frames** di navbar
   
2. **Isi Form "Tambah Bingkai Baru"**
   
   **Field Wajib:**
   - **Frame ID** (unik, lowercase, pakai dash): `my-custom-frame`
   - **Frame Name**: `My Awesome Frame`
   - **Subtitle / Inspired**: `Kawaii Vibe` / `Retro 90s` / dll
   - **Category**: Pilih dari dropdown (Aesthetic, Animation, Anime, dll)
   - **Emoji Icon**: Emoji tunggal untuk ikon (contoh: 🌸)
   
   **Warna (Color Pickers):**
   - **BG Color 1 & 2**: Gradien background (contoh: Pink → Purple)
   - **Accent Color**: Warna aksen utama (border, dekorasi)
   - **Secondary Color**: Warna sekunder (text shadow, detail)
   - **Text Color**: Warna teks header/footer
   
   **Teks & Style:**
   - **Font Style**: Fredoka (Playful) / Playfair Display (Elegant) / Caveat (Handwritten) / Space Mono (Retro)
   - **Header Text**: Teks atas frame (contoh: "BEST MEMORIES")
   - **Footer Text**: Teks bawah frame (contoh: "SUMMER 2026")
   - **Border Pattern**: solid, polka-dots, stripes, hearts, stars
   - **Border Style**: rounded, dashed, neon-double, dll
   
   **Optional:**
   - **Search Tags**: Keyword untuk pencarian (comma separated): `cute, pink, kawaii, heart`

3. **Preview Live**
   - Canvas preview akan muncul otomatis saat Anda mengetik
   - Lihat hasil sebelum disimpan

4. **Klik "➕ Tambah Frame"**
   - Frame akan tersimpan di localStorage browser
   - Langsung muncul di gallery dan bisa dipakai

5. **Gunakan Frame Anda!**
   - Buka Explore Frames atau Photobooth
   - Frame custom Anda akan ada label **"Custom"** badge emas
   - Gunakan seperti frame biasa

---

## 🎨 Tips Desain Frame yang Bagus

### Kombinasi Warna Aesthetic:
1. **Soft Pastel Pink**
   - BG1: `#FFD6E8`, BG2: `#FFF0F6`
   - Accent: `#FF6BA8`, Secondary: `#FFFFFF`
   - Text: `#1A1612`

2. **Korean Photobooth Style**
   - BG1: `#FFF5F7`, BG2: `#FFE8EF`
   - Accent: `#FF4D8D`, Secondary: `#FFFFFF`
   - Text: `#2D2440`

3. **Retro 90s Vibe**
   - BG1: `#FFD15C`, BG2: `#FF6BA8`
   - Accent: `#9B72FF`, Secondary: `#FFFFFF`
   - Text: `#1A1612`

4. **Aesthetic Mint**
   - BG1: `#C8F7E5`, BG2: `#EBFFF7`
   - Accent: `#5BE0B5`, Secondary: `#FFFFFF`
   - Text: `#1E5245`

5. **Dark Elegant**
   - BG1: `#1A1612`, BG2: `#2D2440`
   - Accent: `#C9A84C` (Gold), Secondary: `#FFFFFF`
   - Text: `#F5EDD8`

### Border Pattern Recommendations:
- **Cute/Kawaii**: `polka-dots`, `hearts`, `tiny-sparkles`
- **Elegant**: `solid`, `double-hairline`, `art-deco-gold`
- **Fun/Playful**: `rainbow-band`, `candy-cane`, `doodle-stars`
- **Retro**: `receipt-zigzag`, `sketch-hand`, `newspaper-cols`
- **Modern**: `neon-double`, `korean-clean`, `minimalist`

---

## 🛠️ Troubleshooting

### "Frame saya tidak muncul di gallery"
- Pastikan frame tidak dinonaktifkan (cek di Admin panel)
- Cek filter category di Explore Frames (pastikan tidak filter category lain)

### "Live preview tidak muncul saat menambah frame"
- Pastikan **Frame ID** dan **Frame Name** sudah diisi
- Refresh halaman jika masih blank

### "Bagaimana cara menghapus frame built-in?"
- **Tidak bisa**. Frame built-in bawaan tidak bisa dihapus
- Tapi Anda bisa **Nonaktifkan** frame tersebut agar tidak tampil

### "Data frame saya hilang setelah refresh?"
- Frame custom disimpan di **localStorage browser**
- Jika clear browser data/cache, custom frame akan hilang
- Solusi: Export/backup frame via browser DevTools > Application > localStorage

### "Ingin menambahkan bingkai seperti gambar yang saya kirim"
- Buka Admin Panel
- Gunakan color picker untuk warna pink/mint/pastel
- Pilih pattern: `polka-dots` atau `hearts` atau `tiny-sparkles`
- Border style: `rounded` atau `korean-clean`
- Font: `Fredoka` (playful) atau `Playfair Display` (elegant)
- Emoji: 🌸, 🍓, 🦋, 🌈, atau sesuai tema frame

---

## 🚀 Jalankan Website

```bash
# 1. Buka terminal/cmd di folder project
cd "d:\foto booth"

# 2. Jalankan server
node server.js

# 3. Buka browser
http://localhost:3000
```

---

## 📂 File Yang Dimodifikasi

```
d:\foto booth\
├── css/
│   └── styles.css              ← Redesign warna emas & elegan
├── js/
│   ├── admin.js                ← ✨ NEW: Admin Frame Manager
│   ├── app.js                  ← Update: Navigate admin, hapus mascot
│   └── frame-renderer.js       ← Update: Render slot kosong tanpa placeholder
├── index.html                  ← Update: Admin view + nav link + hapus mascot HTML
└── README_ADMIN.md             ← ✨ NEW: Dokumentasi ini
```

---

## 🎉 Selamat!

Website Anda sekarang memiliki:
- ✅ Tampilan elegan premium dengan warna emas & champagne
- ✅ Frame kosong tanpa ilustrasi placeholder
- ✅ Admin panel untuk CRUD frame custom
- ✅ Tombol download langsung di booth
- ✅ Frame Toy Story & Transformers built-in
- ✅ Aesthetic bersih tanpa sticker/mascot berlebihan

**Nikmati pengalaman photobooth yang lebih profesional & elegant!** ✨

---

**Developed with ❤️ by Kiro AI Assistant**
