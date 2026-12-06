import sys, numpy as np, soundfile as sf
# usage: python tools/mix.py <voice.wav> <seconds> -> public/mix.wav  (edit the SFX frame lists per episode)
v,sr=sf.read(sys.argv[1])
v=v if v.ndim==1 else v.mean(1); sr2=48000
v=np.interp(np.arange(int(len(v)*sr2/sr))/sr2, np.arange(len(v))/sr, v); sr=sr2
N=int(float(sys.argv[2])*sr); out=np.zeros(N); out[:len(v)]+=v
t=np.arange(N)/sr
# soft warm pad: A-maj7ish slow chords, no beat
chords=[[220,277.2,329.6,415.3],[196,246.9,293.7,370],[174.6,220,261.6,329.6],[196,246.9,293.7,392]]
pad=np.zeros(N); L=int(N/4)
for i in range(4):
    a=i*L; b=min(N,(i+1)*L+sr); tt=t[a:b]-t[a]
    env=np.minimum(1,tt/1.5)*np.minimum(1,(b-a)/sr-tt)
    for f in chords[i]:
        pad[a:b]+=env*(np.sin(2*np.pi*f*tt)+0.3*np.sin(2*np.pi*f*2.003*tt))*(0.8+0.2*np.sin(2*np.pi*0.2*tt))
# lowpass (one-pole twice)
def lp(x,fc):
    al=1-np.exp(-2*np.pi*fc/sr); y=np.zeros_like(x); acc=0
    for i in range(len(x)): acc+=al*(x[i]-acc); y[i]=acc
    return y
from scipy.signal import butter, lfilter
b,a=butter(2,900/(sr/2)); pad=lfilter(b,a,pad)
# duck under voice
env=np.abs(out); w=int(0.15*sr); env=np.convolve(env,np.ones(w)/w,'same'); duck=1-0.5*np.clip(env/0.08,0,1)
pad=pad/np.sqrt(np.mean(pad**2))*10**(-31/20)*duck
out+=pad
def add(x,ti,g):
    i=int(ti*sr); n=min(len(x),N-i); out[i:i+n]+=x[:n]*g
def pop_():
    tt=np.arange(int(0.09*sr))/sr; return np.sin(2*np.pi*(900-5000*tt)*tt)*np.exp(-tt*45)
def whoosh():
    n=int(0.35*sr); x=np.random.randn(n); b,a=butter(2,[400/(sr/2),3000/(sr/2)],'band'); x=lfilter(b,a,x); e=np.sin(np.pi*np.arange(n)/n)**2; return x*e/np.abs(x).max()
def chime():
    tt=np.arange(int(0.9*sr))/sr; return (np.sin(2*np.pi*1318.5*tt)+0.6*np.sin(2*np.pi*1975.5*tt))*np.exp(-tt*5)*0.5
def hit():
    tt=np.arange(int(0.5*sr))/sr; return (np.sin(2*np.pi*(120-60*tt)*tt)*np.exp(-tt*9)+0.4*np.random.randn(len(tt))*np.exp(-tt*30))
np.random.seed(2)
add(hit(),0,0.35)
for f in [158,186,245,293,373,423,548,684,759,881,952]: add(whoosh(),(f-4)/30,0.10)
add(whoosh(),481/30,0.16)
for f in [87,303,398,412,693,726,888,958]: add(pop_(),f/30,0.12)
for f in [166,619,1004]: add(chime(),f/30,0.07)
out=out/np.abs(out).max()*0.89
sf.write('public/mix.wav',out,sr)
print('ok')
