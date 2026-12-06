import sys
# usage: python tools/tighten_gaps.py raw.wav words.json out.wav  (cuts pauses > 0.6 s to ~0.45 s)
import json, numpy as np, soundfile as sf
a,sr=sf.read(sys.argv[1]); 
if a.ndim>1: a=a.mean(1)
W=json.load(open(sys.argv[2])); keep=[]; pos=0
for i in range(len(W)-1):
    e,s=W[i][2],W[i+1][1]
    if s-e>0.6:
        c0=int((e+0.22)*sr); c1=int((s-0.23)*sr); keep.append((pos,c0)); pos=c1
keep.append((pos,len(a)))
f=int(0.02*sr); parts=[]
for x,y in keep:
    p=a[x:y].copy(); p[:f]*=np.linspace(0,1,f); p[-f:]*=np.linspace(1,0,f); parts.append(p)
y=np.concatenate(parts); y=y/np.abs(y).max()*0.89
sf.write(sys.argv[3],y,sr); print(len(a)/sr, len(y)/sr)
