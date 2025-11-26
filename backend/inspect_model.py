import joblib

p = r"D:\Sem_1\DietPlanner\backend\diet_model.pkl"  

loaded = joblib.load(p)

print("TYPE:", type(loaded))

# If mapping-like:
try:
    print("DICT KEYS:", list(loaded.keys()))
except Exception:
    print("not a dict")

# If object-like:
print("dir(loaded) sample:", [n for n in dir(loaded) if not n.startswith("_")][:50])

# If it's a tuple/list show length and sample:
if isinstance(loaded, (tuple, list)):
    print("len(loaded):", len(loaded))
    print("sample repr:", repr(loaded[:3]))

# If it contains encoders under similar names
possible_names = [k for k in (getattr(loaded, "__dict__", {}) or {})]
print("possible attr names:", possible_names)
