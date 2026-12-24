#!/bin/sh
# Voice mastering used for public/vo3: warm low end, less boxiness, dry pauses. Usage: process-voice.sh in.mp3 out.mp3
ffmpeg -y -i "$1" -af "highpass=f=60,bass=g=4.5:f=140:w=0.7,equalizer=f=360:t=o:w=1.3:g=-5,equalizer=f=750:t=o:w=1:g=-1.5,equalizer=f=3200:t=o:w=1.4:g=2.2,treble=g=1:f=8000,agate=threshold=0.012:ratio=2.5:range=0.05:attack=4:release=90:knee=4,acompressor=threshold=-20dB:ratio=2.5:attack=12:release=120:makeup=2,volume=2.5dB,alimiter=limit=0.8:level=0:attack=3:release=60" -ac 1 -ar 44100 -b:a 192k "$2"
