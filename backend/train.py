# Training script for Diet Planner model (requires scikit-learn, pandas, joblib)
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
import joblib

df = pd.read_csv('diet_dataset.csv')
le_ex = LabelEncoder(); le_dt = LabelEncoder(); le_label = LabelEncoder()
df['exercise_enc'] = le_ex.fit_transform(df['exercise_level'])
df['diet_enc'] = le_dt.fit_transform(df['diet_type'])
df['label_enc'] = le_label.fit_transform(df['diet_label'])
X = df[['height','weight','exercise_enc','diet_enc']]
y = df['label_enc']

model = RandomForestClassifier(n_estimators=50, random_state=42)
model.fit(X,y)

joblib.dump({'model':model,'le_ex':le_ex,'le_dt':le_dt,'le_label':le_label}, 'diet_model.pkl')
print('Model trained and saved to diet_model.pkl')
