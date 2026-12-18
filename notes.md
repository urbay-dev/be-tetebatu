op# 🛠️ Panduan Optimasi Supabase (Anti-Lag)

Agar aplikasi berjalan kencang meskipun menggunakan **Free Tier**, lakukan langkah-langkah berikut di Dashboard Supabase Anda:

## 1. Konfigurasi Connection Pooling (Sangat Penting!)
Vercel Serverless Functions seringkali membuat banyak koneksi baru yang bisa menyebabkan error `too many connections` atau lag hebat.

- **Masalah**: Koneksi langsung ke database (Port 5432) sangat terbatas.
- **Solusi**: Gunakan **PgBouncer (Transaction Mode)**.
- **Langkah-langkah**:
  1. Buka Dashboard Supabase $\to$ **Project Settings** $\to$ **Database**.
  2. Cari bagian **Connection string**.
  3. Pilih tab **Transaction**.
  4. Salin URL tersebut (biasanya menggunakan port `6543`).
  5. Update file `.env` di folder `backend/`:
     ```env
     DATABASE_URL="postgres://postgres.[ref]:[pw]@aws-0-xxxxxxxx.pooler.supabase.com:6543/postgres?pgbouncer=true"
     ```
     *(Pastikan ada parameter `?pgbouncer=true` di akhir URL)*.

## 2. Optimasi Indexing Database
Agar query pencarian dan filter tidak lemot saat data bertambah, tambahkan index pada kolom yang sering difilter.

- **Kolom yang Wajib di-Index**:
  - `service.status`
  - `service.slug`
  - `service.isFeatured`
  - `service.isRecommended`
  - `serviceCategory.isActive`
- **Cara Menambah Index**:
  Buka **SQL Editor** di Supabase dan jalankan perintah berikut:
  ```sql
  CREATE INDEX IF NOT EXISTS idx_service_status ON "Service"("status");
  CREATE INDEX IF NOT EXISTS idx_service_featured ON "Service"("isFeatured");
  CREATE INDEX IF NOT EXISTS idx_service_recommended ON "Service"("isRecommended");
  CREATE INDEX IF NOT EXISTS idx_category_active ON "ServiceCategory"("isActive");
  ```

## 3. Monitoring Resource
- Pantau tab **Reports** $\to$ **Database** di dashboard.
- Jika **CPU Usage** sering mencapai 100%, itu tanda ada query yang tidak efisien (biasanya karena kurang Index).

---
**Catatan untuk Developer**:
Perubahan di atas dikombinasikan dengan implementasi *Prisma Singleton* dan *Selective Fields* yang sudah saya terapkan di kode, akan membuat aplikasi terasa jauh lebih responsif.
