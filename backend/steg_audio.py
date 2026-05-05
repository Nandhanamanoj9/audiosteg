
# import numpy as np
# import cv2, wave, hashlib

# def embed_image(audio_path, image_path, key, output_path):

#     wav = wave.open(audio_path, 'rb')
#     params = wav.getparams()
#     frames = wav.readframes(wav.getnframes())
#     wav.close()

#     audio_samples = np.frombuffer(frames, dtype=np.int16)

#     img = cv2.imread(image_path, cv2.IMREAD_GRAYSCALE)
#     img = cv2.resize(img, (64, 64))
#     img_bits = np.unpackbits(img.flatten())

#     def hash_func(msb, key):
#         return int(hashlib.sha256((str(msb)+key).encode()).hexdigest(), 16)

#     stego = audio_samples.copy()
#     bit_index = 0

#     for i in range(len(audio_samples)):
#         if bit_index + 1 >= len(img_bits):
#             break

#         sample = int(audio_samples[i])
#         msb = (sample >> 8) & 0xFF

#         if hash_func(msb, key) % 10 == 0:
#             sample &= ~(1 << 1)
#             sample &= ~(1 << 3)
#             sample |= (int(img_bits[bit_index]) << 1)
#             sample |= (int(img_bits[bit_index + 1]) << 3)
#             bit_index += 2

#         stego[i] = sample

#     out = wave.open(output_path, 'wb')
#     out.setparams(params)
#     out.writeframes(stego.astype(np.int16).tobytes())
#     out.close()
# import numpy as np
# import cv2, wave, hashlib


# def text_to_bits(text):
#     return ''.join(format(ord(c),'08b') for c in text)


# def embed_payload(audio_path,image_path,text_msg,key,output_path):

#     wav = wave.open(audio_path,'rb')
#     params = wav.getparams()
#     frames = wav.readframes(wav.getnframes())
#     wav.close()

#     audio_samples = np.frombuffer(frames,dtype=np.int16)

#     stego = audio_samples.copy()

#     img_bits=[]
#     text_bits=[]

#     mode=0

#     # IMAGE
#     if image_path:
#         img = cv2.imread(image_path,cv2.IMREAD_GRAYSCALE)
#         img = cv2.resize(img,(64,64))
#         img_bits = np.unpackbits(img.flatten())
#         mode += 1

#     # TEXT
#     if text_msg!="":
#         text_bits=list(map(int,text_to_bits(text_msg)))
#         mode +=2

#     # HEADER
#     header = format(mode,'08b') + format(len(img_bits),'032b') + format(len(text_bits),'032b')
#     header_bits=list(map(int,header))

#     payload = header_bits + list(img_bits) + text_bits

#     bit_index=0

#     for i in range(len(stego)):
#         if bit_index >= len(payload):
#             break

#         sample = int(stego[i])

#         # clear LSB
#         sample = sample & ~1

#         # insert payload bit
#         sample = sample | int(payload[bit_index])

#         # clamp to int16 range
#         if sample > 32767:
#             sample = 32767
#         if sample < -32768:
#             sample = -32768

#         stego[i] = sample

#         bit_index += 1

#     out=wave.open(output_path,'wb')
#     out.setparams(params)
#     out.writeframes(stego.astype(np.int16).tobytes())
#     out.close()


import numpy as np
import cv2
import wave
import hashlib


def text_to_bits(text):
    return ''.join(format(ord(c), '08b') for c in text)


def embed_payload(audio_path, image_path, text_msg, key, output_path):

    wav = wave.open(audio_path, 'rb')
    params = wav.getparams()
    frames = wav.readframes(wav.getnframes())
    wav.close()

    audio_samples = np.frombuffer(frames, dtype=np.int16)
    stego = audio_samples.copy()

    img_bits = []
    text_bits = []

    mode = 0

    # IMAGE PROCESSING
    if image_path:
        img = cv2.imread(image_path, cv2.IMREAD_GRAYSCALE)
        img = cv2.resize(img, (64, 64))
        img_bits = np.unpackbits(img.flatten())
        mode += 1

    # TEXT PROCESSING
    if text_msg != "":
        text_bits = list(map(int, text_to_bits(text_msg)))
        mode += 2

    # HEADER
    header = format(mode, '08b') + format(len(img_bits), '032b') + format(len(text_bits), '032b')
    header_bits = list(map(int, header))

    payload = header_bits + list(img_bits) + text_bits
    

    def hash_func(msb, key):
        return int(hashlib.sha256((str(msb) + key).encode()).hexdigest(), 16)

    bit_index = 0

    for i in range(len(audio_samples)):

        if bit_index >= len(payload):
            break

        sample = int(audio_samples[i])
        msb = (sample >> 8) & 0xFF

        # Secret key based selection
        if hash_func(msb, key) % 10 == 0:

            sample &= ~(1 << 1)
            sample &= ~(1 << 3)

            sample |= (int(payload[bit_index]) << 1)

            if bit_index + 1 < len(payload):
                sample |= (int(payload[bit_index + 1]) << 3)

            bit_index += 2

        stego[i] = sample

    out = wave.open(output_path, 'wb')
    out.setparams(params)
    out.writeframes(stego.astype(np.int16).tobytes())
    out.close()


