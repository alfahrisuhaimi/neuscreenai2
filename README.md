<div align="center">

# 🧠 NeuroScreen-AI
### Sistem Klasifikasi Risiko Dini Penyakit Alzheimer Berbasis Pola Klinis dan Kognitif Menggunakan K-Nearest Neighbors (K-NN) dan Gaussian Naïve Bayes

[![Live Demo](https://img.shields.io/badge/Live%20Demo-NeuroScreen--AI-5B3CC4?style=for-the-badge&logo=render&logoColor=white)](https://neuroscreen-ai-v2.onrender.com/)
[![Python](https://img.shields.io/badge/Python-3.11-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![Flask](https://img.shields.io/badge/Flask-3.x-000000?style=for-the-badge&logo=flask&logoColor=white)](https://flask.palletsprojects.com/)
[![Scikit-Learn](https://img.shields.io/badge/Scikit--Learn-ML-F7931E?style=for-the-badge&logo=scikitlearn&logoColor=white)](https://scikit-learn.org/)

🔗 **Akses Aplikasi Live:** [https://neuroscreen-ai-v2.onrender.com/](https://neuroscreen-ai-v2.onrender.com/)

</div>

---

## 📌 Tentang Proyek

**NeuroScreen-AI** adalah aplikasi web skrining awal risiko penyakit Alzheimer berbasis pola klinis, gaya hidup, dan kognitif yang dikembangkan sebagai proyek **Tugas Besar Program Studi Teknik Komputer, Fakultas Teknik Elektro, Universitas Telkom**.

Aplikasi ini mengimplementasikan dua algoritma *machine learning* yang ringan, cepat, dan interpretatif secara paralel—**K-Nearest Neighbors (`K-NN`, $k = 5$)** dan **Gaussian Naïve Bayes (`GNB`)**—pada **15 fitur klinis dan kognitif terpenting** dari 2.149 data pasien.

Dirancang dengan antarmuka **mobile-first guided wizard** (terinspirasi dari alur *track symptoms* yang ramah pengguna), pasien maupun keluarga dapat melakukan skrining dalam **5 langkah singkat berbasis ikon** tanpa perlu menghafal istilah medis yang rumit.

---

## ✨ Fitur Utama

- **🧭 Alur Skrining 5 Langkah Berbasis Ikon (*Guided Wizard*)**
  1. **Skala Ingatan & Fokus (MMSE):** Pemilihan tingkat visual (ekspresi & deskripsi sehari-hari) + slider skor MMSE opsional.
  2. **Pemilih Gejala (*Symptom Bubbles*):** Ketuk ikon gejala yang dirasakan (otomatis memetakan `MemoryComplaints` dan `BehavioralProblems`).
  3. **Aktivitas & Kemandirian Harian:** Kartu intuitif untuk `ADL` dan `FunctionalAssessment`.
  4. **Gaya Hidup & Kebiasaan:** Chip cepat untuk kualitas tidur, pola makan, aktivitas fisik, konsumsi alkohol, dan BMI.
  5. **Profil Kesehatan / Data Lab:** 3 preset cepat (*Normal*, *Perbatasan*, *Tinggi*) + opsi input eksak dengan kalkulasi otomatis `TG_HDL_Index`.
- **⚖️ Prediksi Paralel 2 Model AI:** Menampilkan skor risiko gabungan (circular gauge), perbandingan probabilitas **K-NN (k=5)** vs **Gaussian Naïve Bayes**, chip faktor risiko terdeteksi, serta saran tindak lanjut.
- **⚡ Demo Cepat (Simulasi):** 3 profil siap uji (*Risiko Tinggi*, *Perbatasan*, *Risiko Rendah*) untuk demonstrasi instan.
- **🗓️ Riwayat Skrining Lokal:** Menyimpan catatan skrining di browser (`localStorage`) lengkap dengan waktu dan skor risiko.
- **📊 Galeri Evaluasi Model:** Menampilkan hasil eksperimen langsung di dalam aplikasi.

---

## 📈 Ringkasan Performa Model

Model dilatih pada **2.149 data pasien** (1.389 Non-Alzheimer / 64,63%; 760 Alzheimer / 35,37%) dengan pembagian terstratifikasi **70% latih (1.504)** dan **30% uji (645)** serta validasi silang **5-Fold Stratified Cross-Validation**.

### 1. Evaluasi pada Data Uji (n = 645)

| Model & Skenario | Akurasi (%) | Presisi Alz (%) | Recall Alz (%) | Spesifisitas (%) | F1-Score Alz (%) | ROC-AUC |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| K-NN (35 Fitur) | 71,94 | 64,60 | 45,61 | 86,33 | 53,47 | 0,7403 |
| Gaussian Naïve Bayes (35 Fitur) | 79,69 | 71,00 | 71,93 | 83,93 | 71,46 | 0,8668 |
| **K-NN (k=5, 15 Fitur) ⭐** | **82,17** | **76,04** | **72,37** | **87,53** | **74,16** | 0,8696 |
| **Gaussian Naïve Bayes (15 Fitur) ⭐** | 80,93 | 73,54 | 71,93 | 85,85 | 72,73 | **0,8872** |

### 2. Validasi Silang 5-Fold CV (15 Fitur, n = 2.149)

| Metrik | K-NN (k = 5) | Gaussian Naïve Bayes |
| :--- | :---: | :---: |
| **Accuracy** | 80,32% ± 1,12% | **81,06% ± 2,25%** |
| **Precision (Alzheimer)** | 74,56% ± 2,46% | **74,83% ± 4,57%** |
| **Recall (Alzheimer)** | 67,50% ± 3,29% | **70,39% ± 1,50%** |
| **F1-Score (Alzheimer)** | 70,78% ± 1,87% | **72,50% ± 2,73%** |
| **ROC-AUC** | 85,41% ± 1,24% | **88,68% ± 2,30%** |

---

## 🖼️ Visualisasi Arsitektur & Hasil Eksperimen

### Arsitektur Pipeline Sistem
![Arsitektur Pipeline NeuroScreen-AI](figures/fig1_arsitektur_neuroscreen.png)

### Pola Klinis & Kognitif Utama
![Distribusi Pola Klinis dan Kognitif](figures/fig2_pola_klinis_kognitif.png)

### Confusion Matrix & Kurva ROC (15 Fitur Terpilih)
![Confusion Matrix](figures/fig3_confusion_matrix.png)
![Kurva ROC dan Perbandingan Metrik](figures/fig4_roc_dan_metrik.png)

### Sensitivitas Nilai k pada K-NN & Dampak Seleksi Fitur
![Sensitivitas k dan Dampak Seleksi Fitur](figures/fig5_sensitivitas_k_dan_seleksi_fitur.png)

---

## 🧬 15 Fitur Klinis & Kognitif yang Digunakan

`ADL` • `FunctionalAssessment` • `MMSE` • `DietQuality` • `CholesterolTotal` • `BehavioralProblems` • `CholesterolTriglycerides` • `SleepQuality` • `MemoryComplaints` • `TG_HDL_Index` • `BMI` • `PhysicalActivity` • `AlcoholConsumption` • `CholesterolLDL` • `DiastolicBP`

---

## 📂 Struktur Direktori

```text
neuscreenai2/
├── app.py                      # Backend Flask & REST API (/api/predict, /api/metrics)
├── alz_knn_model.pkl           # Model tersimpan Pipeline (StandardScaler + K-NN k=5)
├── alz_nb_model.pkl            # Model tersimpan Gaussian Naïve Bayes
├── model_features.pkl          # Daftar 15 fitur terpilih
├── dataset/
│   └── alzheimers_disease_data.csv
├── figures/                    # Grafik evaluasi (300 DPI)
├── templates/
│   └── index.html              # Antarmuka Mobile-First Guided Wizard
├── static/
│   ├── style.css               # Styling UI modern & responsif
│   └── app.js                  # Interaksi wizard, gauge animasi & localStorage
├── requirements.txt            # Dependensi Python
├── Procfile                    # Konfigurasi start server Gunicorn
├── render.yaml                 # Blueprint deploy 1-klik Render.com
└── Dockerfile                  # Konfigurasi container Docker
```

---

## 🚀 Menjalankan Secara Lokal

1. **Clone repository:**
   ```bash
   git clone https://github.com/alfahrisuhaimi/neuscreenai2.git
   cd neuscreenai2
   ```

2. **Install dependensi:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Jalankan server:**
   ```bash
   python app.py
   ```
   Akses melalui browser di `http://127.0.0.1:5001` (atau `http://<IP-Lokal>:5001` dari HP dalam Wi-Fi yang sama).

---

## 🔌 Endpoint API

### `POST /api/predict`
Mengirimkan 15 fitur pasien (atau `CholesterolHDL` untuk menghitung `TG_HDL_Index` secara otomatis) dan menerima hasil prediksi paralel dari K-NN dan Gaussian Naïve Bayes.

```bash
curl -X POST https://neuroscreen-ai-v2.onrender.com/api/predict \
  -H "Content-Type: application/json" \
  -d '{
    "ADL": 2.1, "FunctionalAssessment": 2.4, "MMSE": 9.5,
    "DietQuality": 3.2, "CholesterolTotal": 248.0, "BehavioralProblems": 1,
    "CholesterolTriglycerides": 280.0, "SleepQuality": 5.2, "MemoryComplaints": 1,
    "TG_HDL_Index": 6.2, "BMI": 29.4, "PhysicalActivity": 2.1,
    "AlcoholConsumption": 11.5, "CholesterolLDL": 152.0, "DiastolicBP": 94.0
  }'
```

---

## 👥 Tim Pengembang

**Program Studi S1 Teknik Komputer — Fakultas Teknik Elektro — Universitas Telkom, Bandung**

| Nama Mahasiswa | NIM |
| :--- | :--- |
| **Alfahri Suhaimi** | `101032580002` |
| **Adib** | `101032580004` |
| **Yahya** | `101032580005` |

---

> ⚠️ **Catatan Medis (Disclaimer):** *NeuroScreen-AI dikembangkan untuk keperluan edukasi dan tugas besar akademik sebagai alat bantu skrining risiko dini berbasis pembelajaran mesin. Hasil prediksi bukan merupakan diagnosis medis resmi dan tidak menggantikan evaluasi dokter spesialis saraf.*
