#!/bin/sh
# Voice mastering used for public/vo3: remove room tail, warm low end, less boxiness. Usage: process-voice.sh in.mp3 out.mp3
# Needs ffmpeg and python3 with numpy + scipy.
t=$(mktemp --suffix=.wav)
python3 "$(dirname "$0")/dereverb.py" "$1" "$t"
ffmpeg -y -i "$t" -af "highpass=f=55,bass=g=8:f=150:w=0.8,equalizer=f=500:t=o:w=1.2:g=-4,equalizer=f=1600:t=o:w=1:g=-1.5,equalizer=f=3000:t=o:w=1.5:g=2.5,deesser=i=0.25,agate=threshold=0.006:ratio=1.5:range=0.25:attack=8:release=220:knee=6,acompressor=threshold=-22dB:ratio=2.5:attack=15:release=160:makeup=2,volume=4.5dB,alimiter=limit=0.8:level=0:attack=3:release=60" -ac 1 -ar 44100 -b:a 192k "$2"
rm -f "$t"
