import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
import joblib
import os

# ============================
# 1. Load dataset
# ============================
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
CSV_PATH = os.path.join(BASE_DIR, "diet_dataset.csv")

df = pd.read_csv(CSV_PATH)

# Columns from your CSV
columns = ["height", "weight", "exercise_level", "diet_type"]

# ============================
# 2. Encode categorical columns
# ============================
label_encoders = {}

for col in ["exercise_level", "diet_type", "diet_label"]:
    le = LabelEncoder()
    df[col] = le.fit_transform(df[col])
    label_encoders[col] = le

# ============================
# 3. Prepare training data
# ============================
X = df[columns]
y = df["diet_label"]

# ============================
# 4. Train model
# ============================
model = RandomForestClassifier(
    n_estimators=200,
    max_depth=None,
    random_state=42
)

model.fit(X, y)

# ============================
# 5. Save bundle for backend
# ============================
bundle = {
    "model": model,
    "label_encoders": label_encoders,
    "columns": columns
}

joblib.dump(bundle, "diet_model.pkl")

print("🎉 Training complete! Saved model as diet_model.pkl")
