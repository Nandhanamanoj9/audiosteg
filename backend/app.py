# from flask import Flask, request, send_file
# from flask_cors import CORS
# import os
# from steg_audio import embed_image

# app = Flask(__name__)
# CORS(app)

# UPLOAD = "uploads"
# os.makedirs(UPLOAD, exist_ok=True)

# @app.route("/")
# def home():
#     return "Backend running"

# @app.route("/embed", methods=["POST"])
# def embed():
#     audio = request.files["audio"]
#     image = request.files["image"]
#     key = request.form["key"]

#     audio_path = os.path.join(UPLOAD, "input.wav")
#     image_path = os.path.join(UPLOAD, "img.png")
#     output_path = os.path.join(UPLOAD, "stego.wav")

#     audio.save(audio_path)
#     image.save(image_path)

#     embed_image(audio_path, image_path, key, output_path)

#     return send_file(output_path, as_attachment=True)

# if __name__ == "__main__":
#     app.run(port=5000, debug=True)


# from flask import Flask, request, send_file
# from flask_cors import CORS
# import os
# from steg_audio import embed_payload

# app = Flask(__name__)
# CORS(app)

# UPLOAD = "uploads"
# os.makedirs(UPLOAD, exist_ok=True)

# @app.route("/")
# def home():
#     return "Backend running"

# @app.route("/embed", methods=["POST"])
# def embed():

#     audio = request.files["audio"]
#     image = request.files.get("image")
#     key = request.form["key"]
#     text_msg = request.form.get("text","")

#     audio_path = os.path.join(UPLOAD,"input.wav")
#     image_path = os.path.join(UPLOAD,"img.png")
#     output_path = os.path.join(UPLOAD,"stego.wav")

#     audio.save(audio_path)

#     if image:
#         image.save(image_path)
#     else:
#         image_path = None

#     embed_payload(audio_path,image_path,text_msg,key,output_path)

#     return send_file(output_path,as_attachment=True)

# if __name__ == "__main__":
#     app.run(port=5000,debug=True)


from flask import Flask, request, send_file
from flask_cors import CORS
import os
from steg_audio import embed_payload

app = Flask(__name__)
CORS(app)

UPLOAD = "uploads"
os.makedirs(UPLOAD, exist_ok=True)


@app.route("/")
def home():
    return "Backend running"


@app.route("/embed", methods=["POST"])
def embed():

    audio = request.files["audio"]        # required
    image = request.files.get("image")    # optional
    text_msg = request.form.get("text","")  # optional
    key = request.form["key"]             # required

    audio_path = os.path.join(UPLOAD, "input.wav")
    image_path = None
    output_path = os.path.join(UPLOAD, "stego.wav")

    # save audio
    audio.save(audio_path)

    # save image only if provided
    if image and image.filename != "":
        image_path = os.path.join(UPLOAD, "img.png")
        image.save(image_path)

    # call embedding algorithm
    embed_payload(audio_path, image_path, text_msg, key, output_path)

    return send_file(output_path, as_attachment=True)


if __name__ == "__main__":
    app.run(port=5000, debug=True)