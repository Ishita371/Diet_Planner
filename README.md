# DietPlannerML - Full Integrated Project (Frontend + ML Backend)

## Contents
- frontend/: React + Vite frontend (calls backend /plan endpoint)
- backend/: FastAPI backend with a trained model (`diet_model.pkl`) and dataset & training script

## Run Backend (recommended: Python 3.11)
cd backend
py -3.11 -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
# If you already have diet_model.pkl present, run:
uvicorn main:app --reload --port 8000
# If diet_model.pkl is missing or you want to retrain:
python train.py
uvicorn main:app --reload --port 8000

## Run Frontend (Node 18+)
cd frontend
npm install
npm run dev

The frontend calls http://localhost:8000/plan

## Notes
- The included model is trained on a tiny synthetic dataset for demo purposes. Retrain with a realistic dataset for production.
- Store model files securely; do not ship sensitive data in production.
