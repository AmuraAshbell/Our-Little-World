# DESIGN.md — Our Little World (acuan desain untuk development)

Dokumen ini adalah kontrak desain. Implementasi di React Native harus mengikuti mockup dan token yang disebut di sini. Jika ada yang tidak tercakup, tanyakan dulu, jangan mengarang gaya baru.

## 1. Sumber kebenaran

- Mockup: https://claude.ai/artifact/DvGGRtSLFYcHo5d4di7hu8 (canvas berisi 45 artboard; file ada di folder `project/`)
- Token dan komponen: `theme/tokens.ts` dan `components/ui.tsx` (lihat `README.md` untuk setup font dan ikon)
- Urutan prioritas jika ada beda: mockup > `DESIGN.md` > token/komponen. Jika kode dan mockup berbeda, anggap kode yang salah dan laporkan selisihnya.

## 2. Ringkasan produk

- Aplikasi Android untuk dua orang (pasangan). Hanya dua email yang boleh login. Tidak ada Sign Up dan Forgot Password publik.
- Konsep visual: Romantic Journal. Hangat, minimalis, banyak ruang kosong, foto dan kenangan jadi pusat. Home harus terasa seperti halaman depan jurnal, bukan dashboard admin.
- Bahasa antarmuka: Inggris (contoh: "Welcome to Our Little World", "Write a Note"). Tagline: "A little world made for two."
- Mode: Light Mode saja untuk MVP. Warna lewat token semantik agar Dark Mode bisa ditambah nanti.

## 3. Peta layar ke artboard

| Layar / state | Artboard | Ukuran |
|---|---|---|
| A. Splash | `Main.dc.html` | 390×844 |
| B. Login | `Login.dc.html` | 390×844 |
| C. Home Dashboard | `Home.dc.html` | 390×1400 |
| B1. Login — error | `LoginError.dc.html` | 390×844 |
| B2. Login — loading | `LoginLoading.dc.html` | 390×844 |
| C1. Home — loading | `HomeLoading.dc.html` | 390×1400 |
| C2. Home — error | `HomeError.dc.html` | 390×844 |
| D. Memories | `Memories.dc.html` | 390×1120 |
| D1. Memory detail | `MemoryDetail.dc.html` | 390×844 |
| E. Wishlist — To Do | `Wishlist.dc.html` | 390×844 |
| E1. Wishlist — empty | `WishlistEmpty.dc.html` | 390×844 |
| F. Add memory (form) | `AddMemory.dc.html` | 390×844 |
| G. Add wishlist (form) | `AddWishlist.dc.html` | 390×844 |
| H. Love Notes | `LoveNotes.dc.html` | 390×900 |
| H1. Read note | `NoteRead.dc.html` | 390×844 |
| I. Our Plans | `Plans.dc.html` | 390×940 |
| J. Private Chat | `Chat.dc.html` | 390×844 |
| J1. Private Chat — empty | `ChatEmpty.dc.html` | 390×844 |
| K. Important Days | `ImportantDays.dc.html` | 390×844 |
| L. Profile & Settings | `Profile.dc.html` | 390×844 |
| M. Write a note (form) | `WriteNote.dc.html` | 390×844 |
| N. Add plan (form) | `AddPlan.dc.html` | 390×844 |
| O. Add important day (form) | `AddImportantDay.dc.html` | 390×844 |
| F1. Add memory — validation | `AddMemoryError.dc.html` | 390×844 |
| F2. Add memory — uploading | `AddMemoryUpload.dc.html` | 390×844 |
| Memories — loading | `MemoriesLoading.dc.html` | 390×844 |
| Memories — error | `MemoriesError.dc.html` | 390×844 |
| Wishlist — loading | `WishlistLoading.dc.html` | 390×844 |
| Wishlist — error | `WishlistError.dc.html` | 390×844 |
| Love Notes — loading | `LoveNotesLoading.dc.html` | 390×844 |
| Love Notes — error | `LoveNotesError.dc.html` | 390×844 |
| Our Plans — loading | `OurPlansLoading.dc.html` | 390×844 |
| Our Plans — error | `OurPlansError.dc.html` | 390×844 |
| Chat — loading | `ChatLoading.dc.html` | 390×844 |
| Chat — error | `ChatError.dc.html` | 390×844 |
| Important Days — loading | `ImportantDaysLoading.dc.html` | 390×844 |
| Important Days — error | `ImportantDaysError.dc.html` | 390×844 |
| Profile — loading | `ProfileLoading.dc.html` | 390×844 |
| Profile — error | `ProfileError.dc.html` | 390×844 |
| Memories — empty | `MemoriesEmpty.dc.html` | 390×844 |
| Love Notes — empty | `LoveNotesEmpty.dc.html` | 390×844 |
| Our Plans — empty | `PlansEmpty.dc.html` | 390×844 |
| Important Days — empty | `ImportantDaysEmpty.dc.html` | 390×844 |
| P. Logout confirmation | `LogoutDialog.dc.html` | 390×844 |
| Q. Change password | `ChangePassword.dc.html` | 390×844 |

Catatan: data di mockup berupa placeholder dalam kurung siku, misalnya `[Name]`, `[DD Month YYYY]`, `[00]`. Di aplikasi, isi dengan data asli. Teks contoh (judul kenangan, isi surat, nama wishlist) bukan konten tetap.

## 4. Navigasi

- Bottom nav 5 tab: Home, Memories, Wishlist, Chat, Plans. Tinggi 72 dp ditambah safe area bawah Android.
- Love Notes, Our Plans, Important Days, dan Profile dibuka dari shortcut di Home. Halaman ini memakai tombol kembali, dan bottom nav tampil tanpa tab aktif.
- Layar Chat penuh tanpa bottom nav (input bar menggantikannya). Detail memori juga penuh layar.
- Form tambah (Add memory, Add wishlist, Add plan, Add important day, Write a note) berupa bottom sheet. Dialog logout berupa dialog di tengah layar.
- FAB plus ada di Memories, Wishlist, Our Plans, dan Important Days. Love Notes memakai tombol pil "Write a Note".

## 5. Token inti

Nilai lengkap ada di `theme/tokens.ts`. Jangan menulis ulang nilai ini langsung di layar, selalu impor dari token.

- Warna: Warm Cream `#F8F1EA` (background), warm white `#FFFCF9` (card), Dusty Pink `#EBCFD2` (tombol sekunder), Soft Rose `#C98291` (tombol utama), Muted Burgundy `#875968` (heading), Soft Beige `#E9DED3` (border), Warm Charcoal `#55464A` (teks).
- Error: merah bata `#A8434F` (border), `#7A2F3A` (teks), `#F6E1DE` (latar banner).
- Font: Playfair Display untuk judul dan kutipan, DM Sans untuk teks, tombol, dan navigasi. Ikon: Lucide outline, stroke 1.75.
- Ukuran: padding layar 20, radius card 18, tinggi button 54, tinggi input 52, jarak card 14, FAB 56.

## 6. Aturan yang tidak boleh dilanggar

1. Teks di atas tombol utama (Soft Rose) memakai `#2F2226`, bukan putih (kontras putih hanya sekitar 2,9:1).
2. Semua target sentuh minimal 44 dp.
3. Setiap layar data punya tiga state: loading (skeleton), empty, dan error. Semuanya sudah dirancang di artboard. Foto punya placeholder saat belum termuat.
4. Satu sistem warna dan tipografi. Tidak ada warna mencolok baru, tidak ada gaya berbeda per halaman.
5. Tombol utama selalu berbentuk pil, tinggi 54, warna Soft Rose.
6. Hanya dua bentuk bubble chat: pasangan di kiri (putih hangat, border beige), pengguna di kanan (Dusty Pink).
7. Error form: border merah bata, ikon, dan pesan yang jelas di dekat field (bukan hanya warna).
8. Pesan error login memakai banner di atas form: "That email or password doesn't match. Please check and try again."
9. Animasi skeleton wajib mati saat reduced motion aktif.
10. Jangan menambah halaman, tab, atau fitur di luar peta layar tanpa persetujuan.

## 7. Cara bekerja per layar

1. Buka artboard layar itu (dan state-nya) di link mockup.
2. Susun layar dari komponen di `components/ui.tsx`. Jika butuh komponen baru, usulkan dulu bentuknya dan tambahkan ke `ui.tsx`, jangan buat gaya sendiri di layar.
3. Ambil semua nilai warna, font, dan ukuran dari `theme/tokens.ts`.
4. Kerjakan semua state layar itu (normal, loading, empty, error) sebelum dianggap selesai.
5. Setelah selesai, bandingkan dengan artboard dan tulis daftar selisihnya (jika ada) beserta alasannya.

## 8. Belum dirancang (perlu keputusan sebelum dibuat)

- Pilihan tema di Profile (baris Theme saat ini hanya menampilkan "Light").
- Empty state Home saat belum ada konten.
- Pemilih tanggal dan jam (di mockup masih berupa input teks dengan ikon).
- Layar pengaturan pengingat yang lebih rinci selain pilihan di form Important Day.
- Layar penuh untuk melihat foto di chat.
