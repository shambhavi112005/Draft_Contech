from fastapi import FastAPI
from app.routers import auth, crack, defect_volume

app = FastAPI(title="ConTech Intelligence - Quality MVP")

app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(crack.router, prefix="/api/ml/crack", tags=["crack"])
app.include_router(defect_volume.router, prefix="/api/ml/defect-volume", tags=["defect-volume"])

@app.get("/health")
def health():
    return {"status": "ok"}