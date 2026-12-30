import re,random,cairosvg
L='#2B1B3D'
V={'red':'#E23B4E','fur':'#8E7BD6','fur2':'#6F5DB4','w2':'#D8CFE6','line':L,'violet':'#6F45C9'}
def var(s): return re.sub(r'var\(--(\w+)\)',lambda m:V.get(m[1],'#f0f'),s)
def P(d,f='none',w=2.2,s=L,x=''): return f'<path d="{d}" fill="{f}" stroke="{s}" stroke-width="{w}" {x}/>'
def S(d,f,o=1,x=''): return f'<path d="{d}" fill="{f}" stroke="none" opacity="{o}" {x}/>'
def N(d,w=1.4,s=L,o=1): return f'<path d="{d}" fill="none" stroke="{s}" stroke-width="{w}" opacity="{o}"/>'
def R(a,b,c,d,f,w=2.2,r=0,s=L,x=''): return f'<rect x="{a}" y="{b}" width="{c}" height="{d}" rx="{r}" fill="{f}" stroke="{s}" stroke-width="{w}" {x}/>'
def B(a,b,c,d,f,o=1,r=0): return f'<rect x="{a}" y="{b}" width="{c}" height="{d}" rx="{r}" fill="{f}" stroke="none" opacity="{o}"/>'
def C(x,y,r,f,w=2.2,s=L,ry=None,x2=''): return f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{ry or r}" fill="{f}" stroke="{s}" stroke-width="{w}" {x2}/>'
def D(x,y,r,f,o=1,ry=None): return f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{ry or r}" fill="{f}" stroke="none" opacity="{o}"/>'
def G(s,t='',x=''): return f'<g transform="{t}" {x}>{s}</g>' if t else f'<g {x}>{s}</g>'
def T(x,y,t,z,f=L,a='start',w=800,fam='Grandstander',x2=''): return f'<text x="{x}" y="{y}" font-family="{fam}" font-weight="{w}" font-size="{z}" fill="{f}" text-anchor="{a}" stroke="none" {x2}>{t}</text>'
AT='Atkinson Hyperlegible Next'
def clip(id,shape,s): return f'<clipPath id="{id}">{shape}</clipPath><g clip-path="url(#{id})">{s}</g>'
BK=['#E23B4E','#2F5FD0','#FFC94A','#3F9C93','#6F45C9','#FFF5DC','#F07F96','#F08A4B','#7CC36A','#7A3E5C','#8FD0EE','#C62F55']
def books(x,y,w,h,seed=1,sw=1.5,lean=True,lo=.68,bw=(5,10)):
    r=random.Random(seed);o='';p=x;last=None
    while p<x+w-bw[0]:
        q=min(r.uniform(*bw),x+w-p);
        if x+w-p-q<bw[0]*.8:q=x+w-p
        k=h*r.uniform(lo,1);c=r.choice([c for c in BK if c!=last]);last=c;m='#FFE7A8' if c not in('#FFC94A','#FFF5DC','#8FD0EE','#7CC36A') else '#6F45C9' if r.random()<.5 else '#C62F55'
        o+=R(round(p,1),round(y-k,1),round(q,1),round(k,1),c,sw,.8)
        t=r.random()
        if t<.4:o+=B(p+.8,y-k*.82,q-1.6,1.8,m)+B(p+.8,y-k*.2,q-1.6,1.8,m)
        elif t<.7:o+=B(p+.8,y-k*.72,q-1.6,k*.22,m)
        else:o+=B(p+q/2-.7,y-k*.75,1.4,k*.4,m)
        o+=B(p+q-2.2,y-k+.8,1.5,k-1.6,'#1E0A28',.2)
        p+=q
    return o
kat0=var(open('kat0.svg').read());KI=re.search(r'<svg[^>]*>(.*)</svg>',kat0,re.S)[1];_k=[0]
def cat(x,y,h,flip=False,pre='',post='',drop=()):
    """x: oyoq markazi, y: tagi, h: balandligi"""
    _k[0]+=1;s=KI
    s=re.sub(r'(id="|url\(#)(k\w+)',lambda m:m[1]+m[2]+'x'+str(_k[0]),s)
    k=h/190;f=-1 if flip else 1
    return f'<g transform="translate({x} {y}) scale({k*f} {k}) translate(-92 -193)">{pre}{s}{post}</g>'
def page(w,h,s,bg='#BDE4D4'): return f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 {w} {h}" width="{w}" height="{h}" stroke-linejoin="round" stroke-linecap="round"><rect width="{w}" height="{h}" fill="{bg}"/>{s}</svg>'
def out(n,w,h,s,z=2,bg='#BDE4D4'):
    q=page(w,h,s,bg);open(n+'.svg','w').write(q);cairosvg.svg2png(bytestring=q.encode(),write_to=n+'.png',scale=z)
def bar():
    return P('M16 15H35V43L25.500 35L16 43Z','#E23B4E',2.6)+S('M29.500 17H33.500V39L29.500 35.800Z','#1E0A28',.2)+T(45,37,'Bookshelf',22)+C(321,28,8.5,'none',3)+N('M327.500 34.500L334 41',3.4)+C(362,23,6,'none',3)+N('M351 43C351 31 373 31 373 43',3)
