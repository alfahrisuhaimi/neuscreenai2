<div align="center">

# NeuroScreen-AI
### Early Alzheimer's Disease Risk Classification System Based on Clinical and Cognitive Patterns Using K-Nearest Neighbors (K-NN) and Gaussian Naïve Bayes

[![Live Demo](https://img.shields.io/badge/Live%20Demo-NeuroScreen--AI-5B3CC4?style=for-the-badge&logo=render&logoColor=white)](https://neuroscreen-ai-v2.onrender.com/)
[![Python](https://img.shields.io/badge/Python-3.11-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![Flask](https://img.shields.io/badge/Flask-3.x-000000?style=for-the-badge&logo=flask&logoColor=white)](https://flask.palletsprojects.com/)
[![Scikit-Learn](https://img.shields.io/badge/Scikit--Learn-ML-F7931E?style=for-the-badge&logo=scikitlearn&logoColor=white)](https://scikit-learn.org/)

🔗 **Live App Access:** [https://neuroscreen-ai-v2.onrender.com/](https://neuroscreen-ai-v2.onrender.com/)

</div>

------

## About the Project

**NeuroScreen-AI** is a web application for early Alzheimer's disease risk screening based on clinical, lifestyle, and cognitive patterns, developed as a **Capstone Project for the Computer Engineering Study Program, School of Electrical Engineering, Telkom University**.

The application implements two lightweight, fast, and interpretable machine learning algorithms in parallel—**K-Nearest Neighbors (`K-NN`, $k = 5$)** and **Gaussian Naïve Bayes (`GNB`)**—on the **top 15 clinical and cognitive features** out of 2,149 patient records.

Designed with a **mobile-first guided wizard** interface (inspired by user-friendly *track symptoms* flows), patients and families can complete a screening in **5 short icon-based steps** without needing to memorize complex medical terms.

---

## Key Features

- **5-Step Icon-Based Screening Flow (*Guided Wizard*)**
  1. **Memory & Focus Scale (MMSE):** Visual level selection (expressions & everyday descriptions) + optional MMSE score slider.
  2. **Symptom Picker (*Symptom Bubbles*):** Tap icons for experienced symptoms (automatically maps `MemoryComplaints` and `BehavioralProblems`).
  3. **Daily Activities & Independence:** Intuitive cards for `ADL` and `FunctionalAssessment`.
  4. **Lifestyle & Habits:** Quick chips for sleep quality, diet quality, physical activity, alcohol consumption, and BMI.
  5. **Health Profile / Lab Data:** 3 quick presets (*Normal*, *Borderline*, *High*) + exact input option with automatic `TG_HDL_Index` calculation.
- **Parallel 2-AI-Model Prediction:** Displays a combined risk score (circular gauge), probability comparison between **K-NN (k=5)** vs. **Gaussian Naïve Bayes**, detected risk factor chips, and follow-up recommendations.
- **Quick Demo (Simulation):** 3 ready-to-test profiles (*High Risk*, *Borderline*, *Low Risk*) for instant demonstrations.
- **Local Screening History:** Saves screening records in the browser (`localStorage`) complete with timestamps and risk scores.
- **Model Evaluation Gallery:** Displays experiment results directly inside the application.

---

## Model Performance Summary

Models were trained on **2,149 patient records** (1,389 Non-Alzheimer / 64.63%; 760 Alzheimer / 35.37%) with a stratified **70% train (1,504)** and **30% test (645)** split, as well as **5-Fold Stratified Cross-Validation**.

### 1. Test Set Evaluation (n = 645)

| Model & Scenario | Accuracy (%) | Alz Precision (%) | Alz Recall (%) | Specificity (%) | Alz F1-Score (%) | ROC-AUC |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| K-NN (35 Features) | 71.94 | 64.60 | 45.61 | 86.33 | 53.47 | 0.7403 |
| Gaussian Naïve Bayes (35 Features) | 79.69 | 71.00 | 71.93 | 83.93 | 71.46 | 0.8668 |
| **K-NN (k=5, 15 Features)** | **82.17** | **76.04** | **72.37** | **87.53** | **74.16** | 0.8696 |
| **Gaussian Naïve Bayes (15 Features)** | 80.93 | 73.54 | 71.93 | 85.85 | 72.73 | **0.8872** |

### 2. 5-Fold CV Cross-Validation (15 Features, n = 2,149)

| Metric | K-NN (k = 5) | Gaussian Naïve Bayes |
| :--- | :---: | :---: |
| **Accuracy** | 80.32% ± 1.12% | **81.06% ± 2.25%** |
| **Precision (Alzheimer)** | 74.56% ± 2.46% | **74.83% ± 4.57%** |
| **Recall (Alzheimer)** | 67.50% ± 3.29% | **70.39% ± 1.50%** |
| **F1-Score (Alzheimer)** | 70.78% ± 1.87% | **72.50% ± 2.73%** |
| **ROC-AUC** | 85.41% ± 1.24% | **88.68% ± 2.30%** |

---

## Architecture Visualizations & Experiment Results

### System Pipeline Architecture
![NeuroScreen-AI Pipeline Architecture](figures/fig1_arsitektur_neuroscreen.png)

### Key Clinical & Cognitive Patterns
![Clinical and Cognitive Pattern Distribution](figures/fig2_pola_klinis_kognitif.png)

### Confusion Matrix & ROC Curves (15 Selected Features)
![Confusion Matrix](figures/fig3_confusion_matrix.png)
![ROC Curves and Metric Comparison](figures/fig4_roc_dan_metrik.png)

### k-Value Sensitivity in K-NN & Feature Selection Impact
![k Sensitivity and Feature Selection Impact](figures/fig5_sensitivitas_k_dan_seleksi_fitur.png)

---

## 15 Clinical & Cognitive Features Used

`ADL` • `FunctionalAssessment` • `MMSE` • `DietQuality` • `CholesterolTotal` • `BehavioralProblems` • `CholesterolTriglycerides` • `SleepQuality` • `MemoryComplaints` • `TG_HDL_Index` • `BMI` • `PhysicalActivity` • `AlcoholConsumption` • `CholesterolLDL` • `DiastolicBP`

---

## Directory Structure

```text
neuscreenai2/
├── app.py                      # Flask backend & REST API (/api/predict, /api/metrics)
├── alz_knn_model.pkl           # Saved model Pipeline (StandardScaler + K-NN k=5)
├── alz_nb_model.pkl            # Saved Gaussian Naïve Bayes model
├── model_features.pkl          # List of 15 selected features
├── dataset/
│   └── alzheimers_disease_data.csv
├── figures/                    # Evaluation plots (300 DPI)
├── templates/
│   └── index.html              # Mobile-First Guided Wizard interface
├── static/
│   ├── style.css               # Modern & responsive UI styling
│   └── app.js                  # Wizard interaction, animated gauge & localStorage
├── requirements.txt            # Python dependencies
├── Procfile                    # Gunicorn server startup configuration
├── render.yaml                 # 1-click Render.com deploy blueprint
└── Dockerfile                  # Docker container configuration
```

---

## Running Locally

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/alfahrisuhaimi/neuscreenai2.git](https://github.com/alfahrisuhaimi/neuscreenai2.git)
   cd neuscreenai2
   ```

2. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the server:**
   ```bash
   python app.py
   ```
   Access via browser at `http://127.0.0.1:5001` (or `http://<Local-IP>:5001` from a phone on the same Wi-Fi network).

---

## API Endpoints

### `POST /api/predict`
Submit 15 patient features (or `CholesterolHDL` to calculate `TG_HDL_Index` automatically) and receive parallel prediction results from K-NN and Gaussian Naïve Bayes.

```bash
curl -X POST [https://neuroscreen-ai-v2.onrender.com/api/predict](https://neuroscreen-ai-v2.onrender.com/api/predict) \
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

## Development Team

**B.Eng. Computer Engineering Study Program — School of Electrical Engineering — Telkom University, Bandung**

| Student Name | Student ID (NIM) |
| :--- | :--- |
| **Alfahri Suhaimi** | `101032580002` |
| **Muhammad Adib Althoriq** | `101032580017` |
| **Yahya Musyaffa Ahsan** | `101032580021` |

---

> ⚠️ **Medical Disclaimer:** *NeuroScreen-AI is developed for educational and academic capstone purposes as an early risk-screening aid based on machine learning. Prediction results do not constitute an official medical diagnosis and do not replace evaluation by a neurologist.*
