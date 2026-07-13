import joblib
import numpy as np


model = joblib.load("risk_model.pkl")


def predict_risk(data):

    values = np.array([
        data["rainfall"],
        data["temperature"],
        data["groundwater"],
        data["pollution"],
        data["demand"],
        data["storage"],
        data["leakage"],
        data["population"]
    ]).reshape(1,-1)


    prediction = model.predict(values)


    probability = model.predict_proba(values)


    return {
        "ml_prediction": prediction[0],
        "confidence": round(
            max(probability[0])*100,
            2
        )
    }