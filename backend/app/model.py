from PIL import Image

def predict(image_path):
    image = Image.open(image_path)

    # Temporary dummy prediction
    return {
        "disease": "Healthy Skin",
        "confidence": 98.7
    }