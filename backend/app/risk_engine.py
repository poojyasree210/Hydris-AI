def calculate_risk(data):

    risk_score = 0


    # PS1 risks

    if data["rainfall"] < 500:
        risk_score += 20

    if data["temperature"] > 35:
        risk_score += 15

    if data["groundwater"] < 40:
        risk_score += 20

    if data["pollution"] > 60:
        risk_score += 20



    # PS2 risks

    if data["demand"] > 80:
        risk_score += 15

    if data["storage"] < 40:
        risk_score += 15

    if data["leakage"] > 20:
        risk_score += 10

    if data["population"] > 70:
        risk_score += 10



    if risk_score >= 70:
        level = "HIGH"

    elif risk_score >= 40:
        level = "MEDIUM"

    else:
        level = "LOW"


    return {
        "risk_score": risk_score,
        "risk_level": level
    }