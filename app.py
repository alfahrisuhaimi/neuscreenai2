import os
import warnings
import pickle
from pathlib import Path

import pandas as pd
from flask import Flask, jsonify, render_template, request, send_from_directory

warnings.filterwarnings("ignore")

BASE_DIR = Path(__file__).resolve().parent
FIGURES_DIR = BASE_DIR / "figures"

DEFAULT_FEATURES = [
    "ADL", "FunctionalAssessment", "MMSE", "DietQuality", "CholesterolTotal",
    "BehavioralProblems", "CholesterolTriglycerides", "SleepQuality",
    "MemoryComplaints", "TG_HDL_Index", "BMI", "PhysicalActivity",
    "AlcoholConsumption", "CholesterolLDL", "DiastolicBP",
]


def load_models_and_features():
    """Load saved .pkl models; fallback to deterministic retrain if sklearn version differs."""
    try:
        with open(BASE_DIR / "model_features.pkl", "rb") as f:
            feats = pickle.load(f)
        with open(BASE_DIR / "alz_knn_model.pkl", "rb") as f:
            knn = pickle.load(f)
        with open(BASE_DIR / "alz_nb_model.pkl", "rb") as f:
            nb = pickle.load(f)
        dummy = pd.DataFrame([{k: 0.0 for k in feats}])[feats]
        knn.predict_proba(dummy)
        nb.predict_proba(dummy)
        return knn, nb, feats
    except Exception as exc:
        print(f"[NeuroScreen-AI v2] Info: fallback retrain identik ({exc})")
        from sklearn.model_selection import train_test_split
        from sklearn.pipeline import Pipeline
        from sklearn.preprocessing import StandardScaler
        from sklearn.neighbors import KNeighborsClassifier
        from sklearn.naive_bayes import GaussianNB

        df = pd.read_csv(BASE_DIR / "dataset" / "alzheimers_disease_data.csv")
        df = df.drop(["DoctorInCharge", "PatientID"], axis=1)
        df["BP_interaction"] = df["SystolicBP"] - df["DiastolicBP"]
        df["Cholesterol_Ratio"] = df["CholesterolLDL"] / df["CholesterolHDL"]
        df["TG_HDL_Index"] = df["CholesterolTriglycerides"] / df["CholesterolHDL"]

        feats = DEFAULT_FEATURES
        X_train, _, y_train, _ = train_test_split(
            df[feats], df["Diagnosis"], test_size=0.3, random_state=123, stratify=df["Diagnosis"]
        )
        knn = Pipeline([("scaler", StandardScaler()), ("knn", KNeighborsClassifier(n_neighbors=5))])
        knn.fit(X_train, y_train)
        nb = GaussianNB()
        nb.fit(X_train, y_train)
        return knn, nb, feats


knn_model, nb_model, model_features = load_models_and_features()

app = Flask(__name__)

MODEL_METRICS = {
    "comparison": [
        {"model": "K-NN (35 Fitur)", "accuracy": 71.94, "precision": 64.60, "recall": 45.61, "specificity": 86.33, "f1": 53.47, "roc_auc": 0.7403, "is_saved": False},
        {"model": "Gaussian Naïve Bayes (35 Fitur)", "accuracy": 79.69, "precision": 71.00, "recall": 71.93, "specificity": 83.93, "f1": 71.46, "roc_auc": 0.8668, "is_saved": False},
        {"model": "K-NN (k=5, 15 Fitur)", "accuracy": 82.17, "precision": 76.04, "recall": 72.37, "specificity": 87.53, "f1": 74.16, "roc_auc": 0.8696, "is_saved": True},
        {"model": "Gaussian Naïve Bayes (15 Fitur)", "accuracy": 80.93, "precision": 73.54, "recall": 71.93, "specificity": 85.85, "f1": 72.73, "roc_auc": 0.8872, "is_saved": True},
    ]
}


def build_friendly_advice(vals, level):
    """Return warm, easy-to-understand insights & next steps."""
    factors = []
    if vals["MMSE"] < 15:
        factors.append({"type": "alert", "label": f"Skor Ingatan Rendah (MMSE {vals['MMSE']:.1f})"})
    elif vals["MMSE"] < 24:
        factors.append({"type": "warn", "label": f"Ingatan Perlu Dipantau (MMSE {vals['MMSE']:.1f})"})
    else:
        factors.append({"type": "good", "label": f"Ingatan Baik (MMSE {vals['MMSE']:.1f})"})

    if vals["FunctionalAssessment"] < 4.5 or vals["ADL"] < 4.5:
        factors.append({"type": "alert", "label": "Kemandirian Aktivitas Harian Menurun"})
    elif vals["FunctionalAssessment"] >= 7.0 and vals["ADL"] >= 7.0:
        factors.append({"type": "good", "label": "Kemandirian Aktivitas Harian Optimal"})

    if int(vals["MemoryComplaints"]) == 1:
        factors.append({"type": "alert", "label": "Ada Keluhan Memori"})
    if int(vals["BehavioralProblems"]) == 1:
        factors.append({"type": "alert", "label": "Ada Perubahan Perilaku"})
    if vals["SleepQuality"] < 6.0:
        factors.append({"type": "warn", "label": "Kualitas Tidur Kurang Baik"})
    if vals["PhysicalActivity"] < 3.0:
        factors.append({"type": "warn", "label": "Aktivitas Fisik Rendah"})
    if vals["TG_HDL_Index"] >= 5.0:
        factors.append({"type": "warn", "label": f"Profil Lipid Perlu Dijaga (TG/HDL {vals['TG_HDL_Index']:.1f})"})

    if level == "high":
        steps = [
            "Jadwalkan konsultasi ke dokter spesialis saraf (neurolog) untuk evaluasi klinis menyeluruh.",
            "Catat pola keluhan lupa atau perubahan perilaku harian agar mudah dijelaskan ke dokter.",
            "Libatkan anggota keluarga dalam pendampingan aktivitas harian dan jadwal minum obat.",
        ]
    elif level == "medium":
        steps = [
            "Lakukan pemantauan rutin kondisi memori setiap 1–3 bulan menggunakan catatan skrining ini.",
            "Pertimbangkan pemeriksaan kognitif standar di puskesmas atau klinik terdekat.",
            "Tingkatkan kualitas tidur, olahraga ringan teratur, dan latihan stimulasi otak.",
        ]
    else:
        steps = [
            "Pertahankan pola makan seimbang, kualitas tidur nyenyak, dan aktivitas fisik rutin.",
            "Tetap aktif secara sosial serta latih daya ingat melalui membaca atau permainan logika.",
            "Lakukan skrining berkala setiap 6 bulan sebagai langkah pencegahan dini.",
        ]
    return factors[:6], steps


@app.route("/")
def index():
    return render_template("index.html", features=model_features)


@app.route("/figures/<path:filename>")
def serve_figure(filename):
    return send_from_directory(FIGURES_DIR, filename)


@app.route("/api/metrics")
def api_metrics():
    return jsonify(MODEL_METRICS)


@app.route("/api/predict", methods=["POST"])
def api_predict():
    payload = request.get_json(silent=True)
    if not payload:
        return jsonify({"error": "Data input tidak valid."}), 400

    if "TG_HDL_Index" not in payload and "CholesterolTriglycerides" in payload and "CholesterolHDL" in payload:
        hdl = float(payload["CholesterolHDL"])
        if hdl <= 0:
            return jsonify({"error": "Nilai HDL harus lebih besar dari 0."}), 400
        payload["TG_HDL_Index"] = float(payload["CholesterolTriglycerides"]) / hdl

    missing = [feat for feat in model_features if feat not in payload]
    if missing:
        return jsonify({"error": f"Fitur belum lengkap: {', '.join(missing)}"}), 400

    try:
        vals = {feat: float(payload[feat]) for feat in model_features}
    except (TypeError, ValueError) as exc:
        return jsonify({"error": f"Nilai angka tidak valid: {exc}"}), 400

    input_df = pd.DataFrame([vals])[model_features]

    knn_pred = int(knn_model.predict(input_df)[0])
    knn_prob_alz = round(float(knn_model.predict_proba(input_df)[0][1]) * 100, 2)

    nb_pred = int(nb_model.predict(input_df)[0])
    nb_prob_alz = round(float(nb_model.predict_proba(input_df)[0][1]) * 100, 2)

    avg_prob = round((knn_prob_alz + nb_prob_alz) / 2, 2)

    if knn_pred == 1 and nb_pred == 1:
        if avg_prob >= 75:
            level = "high"
            title = "Risiko Tinggi Terindikasi"
            subtitle = "Kedua model AI sepakat mendeteksi pola risiko tinggi Alzheimer. Sangat disarankan pemeriksaan lanjutan ke dokter."
        else:
            level = "medium"
            title = "Risiko Sedang — Perlu Dipantau"
            subtitle = "Kedua model AI mendeteksi indikasi risiko pada tingkat moderat. Sebaiknya lakukan evaluasi kognitif lebih lanjut."
    elif knn_pred == 0 and nb_pred == 0:
        level = "low"
        title = "Risiko Rendah (Kondisi Baik)"
        subtitle = "Kedua model AI sepakat tidak melihat indikasi risiko tinggi Alzheimer saat ini. Tetap jaga gaya hidup sehat."
    else:
        level = "medium"
        title = "Zona Perbatasan (Borderline)"
        subtitle = "Kedua model memberikan penilaian berbeda. Pola gejala berada di batas sehingga disarankan pemantauan berkala."

    factors, steps = build_friendly_advice(vals, level)

    return jsonify({
        "level": level,
        "title": title,
        "subtitle": subtitle,
        "average_risk": avg_prob,
        "knn": {
            "prediction": knn_pred,
            "label": "Terindikasi Alzheimer" if knn_pred == 1 else "Non-Alzheimer",
            "prob_alzheimer": knn_prob_alz,
        },
        "gnb": {
            "prediction": nb_pred,
            "label": "Terindikasi Alzheimer" if nb_pred == 1 else "Non-Alzheimer",
            "prob_alzheimer": nb_prob_alz,
        },
        "factors": factors,
        "steps": steps,
        "input_used": vals,
    })


if __name__ == "__main__":
    import socket
    port = int(os.environ.get("PORT", 5001))
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        lan_ip = s.getsockname()[0]
        s.close()
    except Exception:
        lan_ip = socket.gethostbyname(socket.gethostname())
    print("NeuroScreen-AI v2 (Guided Companion UI) berjalan:")
    print(f"  - Di laptop : http://127.0.0.1:{port}")
    print(f"  - Di HP/WiFi: http://{lan_ip}:{port}")
    app.run(host="0.0.0.0", port=port, debug=False)
