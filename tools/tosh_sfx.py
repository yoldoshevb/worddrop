"""«Tosh» tovushlari: numpy bilan sintez, original. python3 tools/tosh_sfx.py  → fronted/tosh1/s/*.mp3
Uzluksiz tovushlar (amb_*, roll, music) davriy: 0.1 s dan P davr aylantiriladi (ToshSnd: LOOP)."""
import numpy as np, subprocess, os
from scipy.signal import butter, sosfilt, fftconvolve
SR=32000; R=np.random.default_rng(7); O="fronted/tosh1/s/"; os.makedirs(O,exist_ok=True)
def out(n,a,br="64k",pk=.8):
    a=a/max(1e-6,np.abs(a).max())*pk; subprocess.run(["ffmpeg","-y","-loglevel","error","-f","f32le","-ar",str(SR),"-ac","1","-i","-","-b:a",br,O+n+".mp3"],input=a.astype(np.float32).tobytes(),check=True)
def bp(a,lo,hi,o=2):
    lo=max(lo,20); return sosfilt(butter(o,[lo/(SR/2),min(hi,SR/2*.98)/(SR/2)],"band",output="sos"),a)
T=lambda d:np.arange(int(d*SR))/SR
def ns(P,lo,hi):           # davriy shovqin
    n=int(P*SR); f=np.fft.rfftfreq(n,1/SR); m=((f>lo)&(f<hi))/np.maximum(f,1)**.35*(1/(1+(f/hi)**4)); return np.fft.irfft(m*np.exp(1j*R.uniform(0,6.28,len(f))),n)*n**.5
def per(P,k,ph=0): return np.sin(2*np.pi*k*np.arange(int(P*SR))/int(P*SR)+ph)
def loop(n,a,br="56k",pk=.5): e=int(.3*SR); out(n,np.concatenate([a[-int(.1*SR):],a,a[:e]]),br,pk)
def add(a,b,t):            # davra bo'ylab qo'shish
    i=int(t*SR)%len(a); idx=(i+np.arange(len(b)))%len(a); np.add.at(a,idx,b)
P=16.
nz=lambda a:a/np.std(a)
# dengiz
sea=nz(ns(P,60,1400))*(.35+.65*np.clip(per(P,2)*.6+per(P,3,1)*.4,0,1)**1.5)+nz(ns(P,1200,6000))*.35*np.clip(per(P,2,-.7)*.6+per(P,3,.4)*.4,0,1)**2
def gull():
    a=np.zeros(int(.9*SR))
    for i in range(3):
        d=.2; t=T(d); f=1500-500*(t/d)+260*np.sin(np.pi*t/d); s=np.sin(2*np.pi*np.cumsum(f)/SR)+.5*np.sin(4*np.pi*np.cumsum(f)/SR); s*=np.sin(np.pi*t/d)**.7; j=int(i*.27*SR); a[j:j+len(s)]+=s*(1-.2*i)
    return a
town=sea.copy(); [add(town,gull()*g,t) for t,g in [(3.1,.28),(9.6,.18),(10.9,.1)]]; loop("amb_town",town)
# shabada + sikada
wind=lambda lo,hi,k:nz(ns(P,lo,hi))*(.45+.3*per(P,k)+.25*per(P,k+3,2))
cic=np.zeros(int(P*SR)); t=np.arange(len(cic))/SR; cic=np.sin(2*np.pi*4300*t)*(.5+.5*np.sign(np.sin(2*np.pi*38*t)))*np.clip(per(P,5)+.4,0,1); 
olive=wind(120,900,2)*.7+cic*.16
def bird(f0,n):
    a=np.zeros(int(1.2*SR))
    for i in range(n):
        d=.085; t=T(d); f=f0+700*np.sin(i*2.1)+900*np.sin(np.pi*t/d); s=np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*t/d)**2; j=int(i*.13*SR); a[j:j+len(s)]+=s
    return a
[add(olive,bird(3000,k)*.35,t) for t,k in [(1.2,5),(6.8,4),(12.3,6)]]; loop("amb_olive",olive)
loop("amb_desert",wind(90,700,2)*.9+wind(900,3200,3)*.25)
loop("amb_snow",wind(180,1100,3)+wind(700,2300,2)*.3+nz(bp(np.tile(R.normal(size=int(P*SR)),2),620,700)[int(P*SR):])*.14*np.clip(per(P,2,1),0,1))
loop("amb_cloud",wind(200,1500,2)*.8+wind(60,250,1)*.6)
down=sea*.4+wind(150,1000,2)*.4; [add(down,bird(f,k)*.5,t) for t,f,k in [(1.,2600,6),(4.4,3400,4),(8.1,2900,7),(13,3600,3)]]; loop("amb_down",down)
nig=wind(80,500,2)*.35; 
for i in range(int(P/.55)):
    d=.24; t=T(d); s=np.sin(2*np.pi*4550*t)*np.sin(np.pi*t/d)*np.clip(np.sin(2*np.pi*30*t),0,1); add(nig,s*(.55 if i%2 else .4),i*P/int(P/.55))
loop("amb_night",nig)
rain=nz(ns(P,500,9000))*.7+nz(ns(P,100,500))*.3
for i in range(500):
    d=.02; t=T(d); add(rain,np.sin(2*np.pi*R.uniform(900,2600)*t)*np.exp(-t*220)*R.uniform(.5,2.2),R.uniform(0,P))
loop("amb_rain",rain)
# tosh dumalashi
Q=4.; roll=nz(ns(Q,30,240))*(.8+.2*per(Q,7))+nz(ns(Q,300,2400))*.12
for i in range(90):
    d=.05; t=T(d); s=bp(R.normal(size=len(t)+200),R.uniform(200,700),R.uniform(1200,3600))[:len(t)]*np.exp(-t*R.uniform(60,160)); add(roll,s*R.uniform(1,6),R.uniform(0,Q))
for i in range(9): t=T(.18); add(roll,np.sin(2*np.pi*R.uniform(48,75)*t)*np.exp(-t*22)*R.uniform(1,2.2),i*Q/9+R.uniform(0,.1))
loop("roll",roll,"64k",.75)
# qadam: tuproq, qor
for i in range(3):
    n=int(.2*SR); t=np.arange(n)/SR; g=np.zeros(n)
    for j in range(26): k=int(R.uniform(0,.1)**1.*SR); m=min(n-k,int(.02*SR)); g[k:k+m]+=R.normal(size=m)*np.exp(-np.arange(m)/SR*R.uniform(200,500))*R.uniform(.2,1)
    out(f"step{i}",bp(g,350,4200)+np.sin(2*np.pi*85*t)*np.exp(-t*45)*.35,"48k",.5)
    g=bp(R.normal(size=n),900,5200)*np.exp(-((t-.05)/.035)**2)*(.6+.4*np.sign(np.sin(2*np.pi*(70+i*9)*t))); out(f"snow{i}",g+bp(R.normal(size=n),150,500)*np.exp(-t*30)*.6,"48k",.45)
# urilish
t=T(1.1); th=np.sin(2*np.pi*(46+34*np.exp(-t*22))*t)*np.exp(-t*7)+bp(R.normal(size=len(t)),120,1400)*np.exp(-t*24)*.7
for i in range(14): k=int((.08+R.uniform(0,.6))*SR); m=int(.05*SR); th[k:k+m]+=bp(R.normal(size=m+100),600,4000)[:m]*np.exp(-np.arange(m)/SR*120)*R.uniform(.1,.4)
out("thud",th,"64k",.85)
# torli cholg'u (Karplus–Strong)
def pl(f,d,b=.5,dc=.996):
    n=int(d*SR); p=SR/f; N=int(p-.5); fr=p-.5-N; g=(1-fr)/(1+fr); buf=R.uniform(-1,1,N); 
    for _ in range(int(2+6*(1-b))): buf=(buf+np.roll(buf,1))/2
    buf=buf/np.abs(buf).max(); y=np.empty(n); lp=0.; ax=0.; ay=0.; bl=buf.tolist()
    for i in range(n):
        v=bl[i%N]; y[i]=v; w=.5*(v+lp)*dc; lp=v; z=g*w+ax-g*ay; ax=w; ay=z; bl[i%N]=z
    return y*np.minimum(1,np.arange(n)/60)*np.minimum(1,(n-np.arange(n))/(.05*SR))
irn=int(1.6*SR); ir=R.normal(size=irn)*np.exp(-np.arange(irn)/SR*4.2); ir=bp(ir,200,5000); ir/=np.sqrt((ir**2).sum())
wet=lambda a,w=.35:np.concatenate([a,np.zeros(irn-1)])+w*fftconvolve(a,ir)
N=lambda m:440*2**((m-69)/12)
def arp(ms,st,d,g=1.):
    a=np.zeros(int((st*len(ms)+d)*SR))
    for i,m in enumerate(ms): s=pl(N(m),d); k=int(i*st*SR); a[k:k+len(s)]+=s*g
    return a
out("ok",wet(arp([76,81],.075,.7)),"64k",.6); out("ok2",wet(arp([76,81,85],.07,.8)),"64k",.6); out("no",wet(arp([57,56],.12,.6),.2),"64k",.55)
out("win",wet(arp([57,64,69,73,76,81],.09,1.8)),"64k",.75); out("sting",wet(arp([45,52,58,63],.05,2.6),.6)+0,"64k",.8)
t=T(.5); out("coin",sum(np.sin(2*np.pi*f*t)*np.exp(-t*k)*g for f,k,g in [(2093,14,.6),(3136,11,1),(4720,18,.35),(6280,26,.2)])*np.minimum(1,t*900)+np.concatenate([np.zeros(int(.07*SR)),(np.sin(2*np.pi*4186*t)*np.exp(-t*12))[:-int(.07*SR)]])*.7,"64k",.5)
n=int(.32*SR); t=np.arange(n)/SR; out("page",bp(R.normal(size=n),700,7000)*np.exp(-((t-.12)/.07)**2)*(.7+.3*np.sin(2*np.pi*31*t))+bp(R.normal(size=n),1500,9000)*np.exp(-((t-.24)/.018)**2)*.8,"56k",.4)
def bark(d,f0):
    t=T(d); f=f0*(1+.5*np.sin(np.pi*np.minimum(1,t/d*1.3))); ph=2*np.pi*np.cumsum(f)/SR; s=np.sign(np.sin(ph))*.4+np.sin(ph)+R.normal(size=len(t))*.35; s=bp(s,380,900,1)*1.2+bp(s,1100,2400,1)*.8; return s*np.minimum(1,t*140)*np.exp(-np.maximum(0,t-d*.45)*32)
out("dog",wet(np.concatenate([bark(.17,310),np.zeros(int(.14*SR)),bark(.15,340)]),.12),"64k",.6)
t=T(.09); out("tap",(np.sin(2*np.pi*620*t)*np.exp(-t*80)+bp(R.normal(size=len(t)),900,3200)*np.exp(-t*170)*.6),"48k",.4)
for i,m in enumerate([69,71,73,76,78,81,83,85,88]): out(f"l{i}",pl(N(m),.45),"48k",.42)
# musiqa: original gitara halqasi, 8 takt, 72 bpm, A–F#m–D–E ohangida
b=60/72; L=8*4*b; mus=np.zeros(int(L*SR)); CH=[(45,[57,61,64,69]),(42,[57,61,66,69]),(38,[57,62,66,69]),(40,[56,59,64,68]),(45,[57,61,64,71]),(42,[57,61,64,69]),(38,[54,62,66,73]),(40,[56,62,64,71])]; mel={1:[(2,76),(3,73)],3:[(1.5,71),(3,68)],5:[(1,73),(2.5,76),(3.5,78)],6:[(2,81)],7:[(1,80),(2.5,76)]}
for i,(bs,c) in enumerate(CH):
    add(mus,pl(N(bs),3.2,.2)*.9,i*4*b); add(mus,pl(N(bs+7),1.6,.2)*.35,(i*4+2.5)*b)
    for j,k in enumerate([0,2,1,3,2,1,3,2]): add(mus,pl(N(c[k]),1.7)*(.5 if j%2 else .62)*R.uniform(.85,1.05),(i*4+j*.5+(.045 if j%2 else 0))*b+R.uniform(0,.012))
    for q,m in mel.get(i,[]): add(mus,pl(N(m),2.4,.7)*.55,(i*4+q)*b)
w=np.zeros_like(mus); d=fftconvolve(np.tile(mus,2),ir)[len(mus):2*len(mus)]; mus=bp(np.tile(mus+.4*d,2),70,5200,1)[len(mus):]; loop("music",mus,"72k",.6); print("L",L)

def caw(d,f0):
    t=T(d); f=f0*(1+.12*np.sin(2*np.pi*34*t)); s=np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*.5+R.normal(size=len(t))*.5; return bp(s,1300,4200)*np.sin(np.pi*np.minimum(1,t/d))**.5
out("bird",wet(np.concatenate([np.concatenate([caw(.07,900+60*i),np.zeros(int(.035*SR))]) for i in range(5)]),.12),"56k",.45)
# Otto radiosi: qor aralash shovqin (o'yinda har takrorda pasayadi)
sta=nz(ns(P,500,5200))*(.62+.22*per(P,3)+.16*per(P,7,1)); cr=np.zeros(int(P*SR))
for _ in range(90): add(cr,np.exp(-T(.012)*500)*R.choice([-1,1])*R.uniform(.5,1.6),R.uniform(0,P))
whi=np.sin(2*np.pi*np.cumsum(1250+520*per(P,1)+160*per(P,5,2))/SR)*.16*np.clip(per(P,2),0,1)
loop("static",sta*.5+cr*2+whi)
