import sys, json, subprocess, numpy as np
from faster_whisper import WhisperModel
raw=subprocess.run(['ffmpeg','-v','quiet','-i',sys.argv[1],'-f','f32le','-ac','1','-ar','16000','-'],capture_output=True).stdout
a=np.frombuffer(raw,np.float32)
m=WhisperModel('small.en',compute_type='int8')
segs,_=m.transcribe(a,word_timestamps=True,initial_prompt="nose")
W=[]
for s in segs:
    for w in s.words: W.append([w.word.strip(),round(w.start,2),round(w.end,2),round(w.probability,2)])
json.dump([w[:3] for w in W],open(sys.argv[2],'w'))
print(' '.join(f"{w[0]}" for w in W)); print([w for w in W if w[3]<0.6])
