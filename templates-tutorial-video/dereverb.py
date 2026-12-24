"""Speech dereverberation: suppresses the late room tail (spectral, statistical model), no hard gate."""
import sys,subprocess,numpy as np
from scipy.signal import stft,istft
from scipy.ndimage import uniform_filter
SR=44100; W=2048; H=256
def main(i,o,t60=0.32,delay=0.036,over=1.0,floor_db=-14):
    x=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',i,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float)
    _,_,X=stft(x,SR,nperseg=W,noverlap=W-H); P=abs(X)**2
    d=max(1,round(delay*SR/H)); a=np.exp(-2*3*np.log(10)/t60*H/SR)
    R=np.zeros_like(P); s=np.zeros(P.shape[0])
    for t in range(P.shape[1]):           # exponentially decaying energy of everything heard so far
        s=a*s+(1-a)*P[:,t]; R[:,t]=s
    L=np.zeros_like(P); L[:,d:]=np.exp(-6*np.log(10)/t60*delay)*R[:,:-d]*over
    g=np.maximum(1-np.sqrt(L/(P+1e-14)),10**(floor_db/20)); g=uniform_filter(g,(3,5))
    y=istft(X*g,SR,nperseg=W,noverlap=W-H)[1][:len(x)]
    subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','pcm_f32le',o],input=y.astype(np.float32).tobytes(),check=True)
main(sys.argv[1],sys.argv[2])
