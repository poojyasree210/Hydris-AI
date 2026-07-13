import pandas as pd
from sklearn.ensemble import RandomForestClassifier
import joblib


data = {

"rainfall":[100,200,300,50,80,400],
"temperature":[40,35,30,45,42,28],
"groundwater":[20,40,70,10,15,80],
"pollution":[90,60,20,95,85,10],
"demand":[90,70,40,95,85,30],
"storage":[20,50,80,10,15,90],
"leakage":[40,20,5,50,45,5],
"population":[90,70,40,95,85,20],

"risk":[
"HIGH",
"MEDIUM",
"LOW",
"HIGH",
"HIGH",
"LOW"
]

}


df = pd.DataFrame(data)


X = df.drop("risk",axis=1)

y = df["risk"]


model = RandomForestClassifier()

model.fit(X,y)


joblib.dump(
    model,
    "risk_model.pkl"
)


print("Model trained successfully")