from unittest import result

from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware

from .database import Base, engine, SessionLocal
from .models import Analysis

from app.model import predict
from .schemas import BasinInput
from .risk_engine import calculate_risk
from .task_engine import generate_tasks
from .ml_model import predict_risk

import os
import shutil


Base.metadata.create_all(bind=engine)

app = FastAPI()


# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


@app.get("/")
def root():
    return {
        "message": "Hydris AI Backend Running!"
    }


@app.post("/upload")
async def upload_image(file: UploadFile = File(...)):

    # Save image
    file_path = os.path.join(
        UPLOAD_FOLDER,
        file.filename
    )

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(
            file.file,
            buffer
        )


    # Prediction
    prediction = predict(file_path)


    # Save result in database
    db = SessionLocal()

    analysis = Analysis(
        filename=file.filename,
        disease=prediction["disease"],
        confidence=str(prediction["confidence"])
    )

    db.add(analysis)
    db.commit()
    db.refresh(analysis)

    db.close()


    return {
        "filename": file.filename,
        "prediction": prediction
    }



@app.get("/reports")
def get_reports():

    db = SessionLocal()

    reports = db.query(Analysis).all()

    db.close()

    return reports

@app.post("/analyze")
def analyze_basin(data: BasinInput):

    input_data = data.dict()

    # Rule-based risk calculation
    result = calculate_risk(input_data)

    # Generate priority tasks
    tasks = generate_tasks(input_data)
    result["priority_tasks"] = tasks

    # ML prediction
    ml_result = predict_risk(input_data)
    result["ml_prediction"] = ml_result["ml_prediction"]
    result["ml_confidence"] = ml_result["confidence"]

    # Save to database
    db = SessionLocal()

    analysis = Analysis(
        rainfall=data.rainfall,
        temperature=data.temperature,
        groundwater=data.groundwater,
        pollution=data.pollution,
        demand=data.demand,
        storage=data.storage,
        leakage=data.leakage,
        population=data.population,
        risk_score=result["risk_score"],
        risk_level=result["risk_level"],
        ml_prediction=result["ml_prediction"],
        ml_confidence=result["ml_confidence"]
    )

    db.add(analysis)
    db.commit()
    db.refresh(analysis)
    db.close()

    return {
        "message": "Analysis completed",
        "result": result
    }

