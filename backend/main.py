from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import pandas as pd
import joblib
import os

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

BASE_DIR = os.path.dirname(os.path.abspath(r"D:\Sem_1\Diet\backend\diet_dataset.csv"))
MODEL_PATH = os.path.join(BASE_DIR, "diet_model.pkl")

loaded = joblib.load(MODEL_PATH)

model = loaded["model"]
le_ex = loaded["le_ex"]
le_dt = loaded["le_dt"]
le_label = loaded["le_label"]

# Order of model training columns
columns = ["height", "weight", "exercise_enc", "diet_enc"]

MEAL_DICT = {
    "veg_weight_loss": ["Oats", "Salad", "Green tea"],
    "nonveg_weight_maintain": ["Chicken stew", "Veg salad", "Rice + dal"],
    "vegan_high_protein": ["Tofu stir fry", "Quinoa", "Soy milk"],
    "egg_muscle_gain": ["Egg omelette", "Protein shake", "Rice + eggs"],
    "veg_weight_gain": ["Paneer paratha", "Banana shake", "Rice + dal"],
    "nonveg_weight_loss": ["Grilled chicken", "Boiled eggs", "Steamed veggies"],
    "vegan_weight_maintain": ["Oats", "Fruit bowl", "Veg curry"],
    "egg_weight_loss": ["Boiled eggs", "Steamed spinach", "Soup"],
    "veg_maintain": ["Dal", "Chapati", "Curd"],
    "nonveg_muscle_gain": ["Chicken breast", "Egg whites", "Rice + veggies"]
}


@app.post("/plan")
def plan(data: dict):
    try:
        height = float(data.get("height"))
        weight = float(data.get("weight"))

        diet_type = data.get("diet_type") or data.get("dietType")
        exercise_level = data.get("exercise_level") or data.get("exercise")

        diet_type = str(diet_type).strip().lower()
        exercise_level = str(exercise_level).strip().lower()

        diet_enc = le_dt.transform([diet_type])[0]
        exercise_enc = le_ex.transform([exercise_level])[0]

        df = pd.DataFrame([{
            "height": height,
            "weight": weight,
            "exercise_enc": exercise_enc,
            "diet_enc": diet_enc,
        }])

        print("\nDF SENT TO MODEL:")
        print(df)

        pred_enc = model.predict(df)[0]
        pred_label = le_label.inverse_transform([pred_enc])[0]

        selected_meals = MEAL_DICT.get(pred_label)

        if not selected_meals:
            raise ValueError(f"Meal key not found: {pred_label}")

        return {
            "plan": [
                {
                    "breakfast": selected_meals[0],
                    "lunch": selected_meals[1],
                    "dinner": selected_meals[2]
                }
            ]
        }

    except Exception as e:
        print("🔥 Backend Exception:", e)
        raise HTTPException(status_code=500, detail="Failed to generate diet plan.")

@app.post("/predict_calories")
async def predict_calories(data: dict):
    try:
        weight = float(data.get("weight", 70))
        height = float(data.get("height", 170))
        age = float(data.get("age", 30))

        # Basic BMR formula
        calories = 10 * weight + 6.25 * height - 5 * age + 5

        return JSONResponse(content={"calories": calories})

    except Exception as e:
        return JSONResponse(content={"error": str(e)}, status_code=400)


@app.get("/")
def home():
    return {"message": "Diet Planner Backend Running"}