import re,json
from uy4 import *
def m(s):
    s=s.replace(' stroke="#2B1B3D"','').replace(' opacity="1"','').replace(' rx="0"','').replace(' >','>').replace(' />','/>')
    s=re.sub(r'\d+\.\d\d+',lambda q:('%.1f'%float(q[0])).rstrip('0').rstrip('.'),s)
    s=re.sub(r'(\d)\.0(?=[^\d])',r'\1',s)
    s=re.sub(r'(?<![\d.])0\.(\d)',r'.\1',s)
    s=re.sub(r'<rect x="([-\d.]+)" y="([-\d.]+)" width="([-\d.]+)" height="([-\d.]+)" fill="([^"]+)" stroke="none"/>',r'<path d="M\1 \2h\3v\4h-\3z" fill="\5" stroke="none"/>',s)
    return re.sub(r'(id="|url\(#)(e2|s5|k6|ich6|yg)\b',r'\1u\2',s)
Y=0
rs=[m(f(Y)) for f in(kirish,burchak,javon,lambda y:fikr(y,0),suhbat)]
k,ich=kutub(Y);rs.append(m(k));ich=m(ich);t=m(tom(Y))
js="""/* Kutubxona uyining xonalari: tayyor chizmalar (xona poli y=0, shifti y=-66). Qo'lda tuzatilmaydi, manbasi docs/liga-uyi/ dagi gen.py. */
var UYX=%s,UYT=%s,UYI=%s;
"""%tuple("["+",\n".join("'"+x.replace("'","\\'")+"'" for x in rs)+"]" if i==0 else "'"+v+"'" for i,v in enumerate((rs,t,ich)))
open('/home/claude/worddrop/kutubxona/src/js/33a-xonalar.js','w').write(js);print(len(js),[len(x) for x in rs])
import gzip;print(len(gzip.compress(js.encode())))
