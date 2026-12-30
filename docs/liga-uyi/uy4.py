from uy import lampup,teapot,piyola,W,BR,WD,WD2
from lib import *
import random,math
H=66
YG='<radialGradient id="yg"><stop offset="0" stop-color="#FFF3A8" stop-opacity=".85"/><stop offset=".5" stop-color="#FFE58A" stop-opacity=".34"/><stop offset="1" stop-color="#FFE58A" stop-opacity="0"/></radialGradient>'
X0,X1=46,344
def zina(y,dir=1,built=5,seed=1,sw=13.4,n=5):
    """kitoblardan zina: y pol, dir=1 o'ngga ko'tariladi"""
    r=random.Random(seed);o='';last=None;bh=H/n/2
    for i in range(n):
        x=(X1-4-sw*(n-i)) if dir>0 else (X0+4+sw*(n-1-i))
        hh=(i+1)*2-(1 if i==n-1 else 0)
        if i<built:
            for j in range(hh):
                c=r.choice([c for c in BK if c!=last and c!='#7A3E5C']);last=c;d=r.uniform(-1,1) if j<hh-1 else 0;yy=y-(j+1)*bh
                o+=R(round(x+d,1),round(yy,1),sw,bh,c,1.35,1)
                m='#FFE7A8' if c not in('#FFC94A','#FFF5DC','#8FD0EE','#7CC36A') else '#6F45C9'
                o+=N(f'M{x+d+3:.1f} {yy+1:.1f}v{bh-2:.1f}M{x+d+sw-3:.1f} {yy+1:.1f}v{bh-2:.1f}',1.1,m)
        else:
            o+=f'<path d="M{x+.8} {y-hh*bh}h{sw-1.6}V{y}h{-sw+1.6}z" fill="#fff" fill-opacity=".28" stroke="#fff" stroke-width="1.5" stroke-dasharray="3 2.6"/>'
    return o
def xona(y,c,pol,pc2,pat=''):
    return B(X0,y-H,X1-X0,H,c)+pat+B(X0,y-9,X1-X0,9,pol)+N(f'M{X0} {y-9}H{X1}',1.4)+N(''.join(f'M{a} {y-9}V{y}' for a in range(X0+22,X1,37)),.9,pc2)
def devor(y): return N(f'M{X0-2} {y-H}V{y}M{X1+2} {y-H}V{y}',7.6)+N(f'M{X0-2} {y-H}V{y}M{X1+2} {y-H}V{y}',3.2,W)
def kitobcha(x,y,k=1): # ochiq kitob
    return G(P('M0 0C-5 -4 -12 -4 -15 -2.500V4H15V-2.500C12 -4 5 -4 0 0Z','#fff',1.6)+N('M0 0V4M-12 .5C-8 -.8 -5 0 -3 1.500M12 .5C8 -.8 5 0 3 1.500',1),f'translate({x} {y}) scale({k})')
# 1
def kirish(y):
    o=xona(y,'#F6B26B','#C4713A',WD2,''.join(B(X0+4+i*16,y-H,7,H-9,'#F9C587') for i in range(19)))
    # eshik: tik turgan katta kitob, muqovasi ochiq
    a=96;b=138;t=y-58
    ins=f'<path d="M{a} {t+5}H{b}V{y-1}H{a}Z"/>'
    o+=P(f'M{a-7} {t}H{b+6}V{y}H{a-7}Z','#C62F55',2.1)+P(f'M{a-1} {t+3}H{b+3}V{y}H{a-1}Z','#FFF5DC',1.5)+N(f'M{b+.8} {t+5}V{y}M{b-1} {t+6}V{y}',.8,'#C9B79A')
    g=B(a,t,50,60,'#AEE3FA')+D(b-11,t+15,5.5,'#FFE58A')+S(f'M{a} {y-22}C{a+12} {y-30} {a+28} {y-28} {b} {y-21}V{y}H{a}Z','#8ACB6C')+S(f'M{a+22} {y-26}C{a+26} {y-18} {a+14} {y-12} {a+8} {y}H{a+34}C{a+30} {y-10} {a+26} {y-18} {a+25} {y-26}Z','#FFE7B0')+N(f'M{a+10} {y-20}v-9',2.4,WD2)+D(a+10,y-34,7,'#3F9C5A')+D(a+8,y-36,2.6,'#7CC36A')
    o+=clip('e2',f'<path d="M{a+1} {t+6}H{b-2}V{y}H{a+1}Z"/>',g)+P(f'M{a+1} {t+6}H{b-2}V{y}H{a+1}Z','none',1.6)
    o+=P(f'M{a-7} {t}L{a-33} {t+5}V{y+0}L{a-7} {y}Z','#E23B4E',2.1)+P(f'M{a-11} {t+6}L{a-29} {t+9.500}V{y-7}L{a-11} {y-6}Z','none',1.4,BR)+P(f'M{a-20} {t+22}l5.500 6.500l-5.500 7l-5.500 -6z',BR,1.2)+C(a-28.5,y-26,1.9,BR,1.2)
    # ilgakda ryukzak
    o+='<g transform="translate(-7 0)">'+R(160,y-54,46,4.5,WD,1.5,1)+C(168,y-51.7,1.6,BR,1)+C(198,y-51.7,1.6,BR,1)
    o+=N(f'M183 {y-51}V{y-45}',3.4)+P(f'M175 {y-40}C175 {y-48} 191 {y-48} 191 {y-40}V{y-22}C191 {y-19} 189 {y-18} 187 {y-18}H179C177 {y-18} 175 {y-19} 175 {y-22}Z','#2F5FD0',1.8)+R(178,y-31,10,9.5,'#5C8BEA',1.3,2)+N(f'M178 {y-37}H188',1.5,BR)+C(183,y-51.7,1.6,BR,1)+'</g>'
    # gilamcha
    o+=P(f'M222 {y-5}H272L277 {y-.5}H217Z','#3F9C93',1.6)+N(f'M228 {y-2.800}H266',1.3,'#BFEDE2')
    # soyabon
    o+='<g transform="translate(-21 0)">'+N(f'M233 {y-20}V{y-38}C233 {y-42} 238.500 {y-42} 238.500 {y-38}',2.8)+N(f'M233 {y-20}V{y-38}C233 {y-42} 238.500 {y-42} 238.500 {y-38}',1,WD)+P(f'M229 {y-16}L233 {y-35}L237.500 {y-16}Z','#6F45C9',1.5)+P(f'M225.500 {y-18}H241.500L240 {y-1}H227Z','#FFC94A',1.8)+N(f'M226 {y-13}H241',1.2,'#C98A2C')+'</g>'
    return o
# 2
def burchak(y):
    pt=''.join(D(X0+12+i*23,y-H+10+(i%2)*16+j*32,1.8,'#7CCFC1') for i in range(13) for j in range(2))
    o=xona(y,'#4FB3A3','#C4713A',WD2,pt)
    o+=D(200,y-1.5,62,'#C62F55',1,ry=5)+C(200,y-2.5,60,'none',1.5,ry=4.6)
    # torshyer
    o+=D(236,y-48,34,'url(#yg)')+N(f'M236 {y-3}V{y-46}',3)+N(f'M236 {y-3}V{y-46}',1,BR)+P(f'M228 {y-3}H244','none',4)+P(f'M224 {y-42}L230 {y-60}H242L248 {y-42}Z','#FFC94A',1.8)+S(f'M238 {y-59}H241.500L247 {y-43}H241Z','#E0A02E')
    # kreslo
    o+=P(f'M176 {y-20}C171 {y-46} 178 {y-55} 194 {y-55}C210 {y-55} 217 {y-46} 212 {y-20}Z','#6F45C9',2)+N(f'M188 {y-43}v.1M200 {y-43}v.1M194 {y-35}v.1',2.8,'#4B2F8A')+P(f'M168 {y-25}C165 {y-33} 178 {y-36} 179 {y-27}V{y-18}H209V{y-27}C210 {y-36} 223 {y-33} 220 {y-25}V{y-5}H168Z','#8E68E6',2)+R(178,y-23,32,8,'#B9A2F5',1.7,3)+N(f'M179 {y-15}V{y-6}M209 {y-15}V{y-6}',1.3)+N(f'M173 {y-4.5}v3M215 {y-4.5}v3',3.2)
    o+=kitobcha(194,y-27,.82)
    # stolcha, krujka
    o+=N(f'M150 {y-20}V{y-2}M143 {y-2}H157',3.4)+N(f'M150 {y-20}V{y-2}',1.2,WD)+C(150,y-21,13,'#E9A25C',1.7,ry=3)+P(f'M145.500 {y-31}H153.500V{y-24}C153.500 {y-21.500} 145.500 {y-21.500} 145.500 {y-24}Z','#E23B4E',1.5)+P(f'M153.500 {y-29.500}C158 {y-30} 158 {y-24.500} 153.500 {y-25}','none',1.4)+N(f'M148 {y-34}c-2 -3 2 -4 0 -7M152 {y-34}c-2 -3 2 -4 0 -7',1.2,'#fff')
    # kalendar: har kuni o'qilgan
    cx=318
    o+=R(cx-19,y-55,38,33,'#fff',1.8,2)+P(f'M{cx-19} {y-47}V{y-53}C{cx-19} {y-54.500} {cx-18} {y-55} {cx-17} {y-55}H{cx+17}C{cx+18} {y-55} {cx+19} {y-54.500} {cx+19} {y-53}V{y-47}Z','#E23B4E',1.6)+N(f'M{cx-9} {y-58}v6M{cx+9} {y-58}v6',2.2)
    for i in range(12):
        a,b=cx-13.5+(i%4)*9,y-42+(i//4)*7.6
        o+=(N(f'M{a-2.4} {b}l1.800 2l3.200 -4',1.7,'#3F9C5A') if i<9 else D(a,b,1.3,'#CFC5DA'))
    return o
# 3
def javon(y):
    o=xona(y,'#FFD466','#C4713A',WD2,''.join(N(f'M{X0+10+i*20} {y-H}V{y-9}',1,'#F5BE45') for i in range(15)))
    # devor tokchasi, hali joyi ko'p
    a,b=62,170
    o+=P(f'M{a+10} {y-31}v6l-6 -6zM{b-10} {y-31}v6l6 -6z',WD2,1.4)
    o+=books(a+13,y-35.5,40,24,14,1.4,bw=(6,9))
    # birinchi kitob: tagida qo'yilgan, nishonli
    o+=G(R(0,-23,8.5,23,'#6F45C9',1.5,1)+B(1,-19,6.5,2,BR)+B(1,-6,6.500,2,BR),f'translate({a+61} {y-35}) rotate(-14)')
    o+=P(f'M{a+3} {y-35.500}V{y-49}C{a+3} {y-55} {a+12} {y-55} {a+12} {y-49}V{y-35.500}Z','#3F9C93',1.5)
    for i in range(3): o+=f'<path d="M{a+75+i*10} {y-57}h8v21h-8z" fill="#fff" fill-opacity=".35" stroke="#C98A2C" stroke-width="1.3" stroke-dasharray="2.600 2.200"/>'
    o+=R(a,y-35.5,b-a,5,WD,1.8,1.2)
    # tagida: quti ochilgan
    o+=P(f'M74 {y-17}H112V{y-1}H74Z','#D9A066',1.8)+G(R(0,-17,7,18,'#E23B4E',1.4,1)+R(8,-14,6,15,'#2F5FD0',1.4,1)+R(15,-18,8,19,'#7CC36A',1.4,1),f'translate(81 {y-16})')+P(f'M74 {y-17}L66 {y-11}H104L112 {y-17}Z','#EBBF85',1.8)+N(f'M74 {y-11}V{y-1}',1.2)
    o+=P(f'M126 {y-14}L123 {y-1}M148 {y-14}L151 {y-1}','none',4)+N(f'M126 {y-14}L123 {y-1}M148 {y-14}L151 {y-1}M125 {y-7}H149',1.6,WD)+R(121,y-17,32,4.5,'#E9A25C',1.7,1.5)
    # birinchi tugatilgan kitob: tik turgan, yorug'da
    cx=246
    o+=D(cx,y-34,40,'url(#yg)')+lampup(cx,y-H,'#E23B4E',2,0)
    o+=P(f'M{cx-17} {y-14}H{cx+17}L{cx+14} {y-1}H{cx-14}Z','#2F8F86',1.9)+R(cx-20,y-18,40,5,'#49AFA2',1.8,1.5)
    o+=P(f'M{cx-11} {y-47}H{cx+10}V{y-18}H{cx-11}Z','#C62F55',1.9)+N(f'M{cx-7.500} {y-46}V{y-19}',1.2)+P(f'M{cx+1.500} {y-41}l1.900 4.100l4.400 .5l-3.300 3l.9 4.400l-3.900 -2.200l-3.900 2.200l.9 -4.400l-3.300 -3l4.400 -.5z',BR,1.1)+N(f'M{cx-3} {y-24}H{cx+6}',1.4,BR)+P(f'M{cx+5} {y-18}V{y-8}l-2 -2l-2 2V{y-18}Z','#E23B4E',1.1)
    return o
# 4
def fikr(y,cat_=1):
    o=xona(y,'#3F6FD8','#C4713A',WD2,''.join(P(f'M{X0+8+i*24} {y-H}v{H-9}','none',1,'#5583E3') for i in range(13)))
    # doska: yopishtirilgan gaplar
    a=130
    o+=R(a,y-61,92,35,'#E9B97A',2,1.5)+R(a+3,y-58,86,29,'#F3CE97',1,1,'#C98A4B')
    def q(x,yy,w,h,c,r,lines=2,pin='#E23B4E'):
        s=R(-w/2,-h/2,w,h,c,1.3,.6)
        for i in range(lines): s+=N(f'M{-w/2+3} {-h/2+6+i*4}H{w/2-3-(i%2)*4}',1.1,'#6F5D80')
        return G(s+C(0,-h/2+1.5,1.7,pin,.9),f'translate({x} {yy}) rotate({r})')
    o+=N(f'M{a+15} {y-52}L{a+45} {y-54}L{a+76} {y-50}',1.2,'#E23B4E')
    o+=q(a+15,y-44,19,18,'#fff',-5,3)+q(a+76,y-42,19,17,'#BFEDE2',5,3,'#2F5FD0')
    o+=G(R(-14,-10,28,21,'#FFE9A0',1.4,.6)+''.join(P(f'M{x} 2.500C{x-3.500} 2.500 {x-4} -4.500 {x+1.500} -5.500C{x} -3.500 {x+.5} -2.500 {x+2} -1.500C{x+3.500} 0 {x+2.500} 2.500 {x} 2.500Z','#6F45C9',0,'none') for x in(-4,4))+N('M-8 6.500H8',1.1,'#6F5D80')+C(0,-8.500,1.7,'#3F9C5A',.9),f'translate({a+45} {y-43})')
    # stol
    o+=N(f'M138 {y-17}L135 {y-1}M214 {y-17}L217 {y-1}',4.6)+N(f'M138 {y-17}L135 {y-1}M214 {y-17}L217 {y-1}',1.9,WD)+R(128,y-21,96,5,'#E9A25C',1.9,1.5)+R(188,y-16,24,7,'#D9824A',1.5,1)+C(200,y-12.5,1.2,BR,.8)
    # yozuv mashinkasi
    o+=R(142,y-39,15,10,'#fff',1.5,.6)+N(f'M145 {y-36}H154',1,'#6F5D80')+R(135,y-32,29,3.6,'#5C2A33',1.4,1.6)+P(f'M138 {y-29}H161L165 {y-21}H134Z','#E23B4E',1.7)+N(f'M141 {y-26.200}H158M139.500 {y-23.500}H159.500',1.8,'#FFF5DC')
    # daftar va qalamlar
    o+=P(f'M181 {y-24}L194 {y-24}L197 {y-21}H178Z','#fff',1.4)+P(f'M205 {y-31}H214L213 {y-21}H206Z','#3F9C93',1.5)+N(f'M207.500 {y-31}l-1.500 -8M210 {y-31}v-9.500M212 {y-31}l2 -7.500',2.8)+N(f'M207.500 {y-31}l-1.500 -8',1.1,'#FFC94A')+N(f'M210 {y-31}v-9.500',1.1,'#F07F96')+N(f'M212 {y-31}l2 -7.500',1.1,'#7CC36A')
    # chiroq
    o+=lampup(236,y-H,'#FFC94A',2)
    # polda kitoblar
    for i,(x,w,c) in enumerate([(308,27,'#F07F96'),(310,23,'#FFC94A'),(307,26,'#3F9C93'),(311,20,'#FFF5DC')]): o+=R(x,y-1-(i+1)*5.6,w,5.6,c,1.4,1)+N(f'M{x+4} {y-(i+1)*5.6}v3.800M{x+w-4} {y-(i+1)*5.6}v3.800',1,'#6F45C9' if i in(1,3) else '#FFE7A8')
    # yumaloq gilamcha
    o+=D(274,y-1.5,26,'#FFC94A',1,ry=4)+C(274,y-2,25,'none',1.4,ry=3.800)
    return o
# 5
def suhbat(y):
    o=xona(y,'#E8718C','#C4713A',WD2,''.join(D(X0+14+i*26,y-H+12+(i%2)*18,2.2,'#F29BAF') for i in range(12)))
    o+='<g transform="translate(-16 0)">'
    d=lambda m:f'M{140-m} {y-54-m*.0}C{140-m} {y-59-m} {144} {y-60-m} {148} {y-60-m}H202C{206} {y-60-m} {210+m} {y-59-m} {210+m} {y-54}V{y-41}C{210+m} {y-36+m} 206 {y-35+m} 202 {y-35+m}H{163+m}L{151-m*.5} {y-25+m*1.4}L{152-m} {y-35+m}H148C144 {y-35+m} {140-m} {y-36+m} {140-m} {y-41}Z'
    o+=P(d(3.2),W,1.8)+clip('s5',f'<path d="{d(0)}"/>',B(130,y-70,90,60,'#AEE3FA')+D(196,y-50,5.5,'#FFE58A')+S(f'M130 {y-38}C150 {y-48} 180 {y-34} 215 {y-44}V{y-15}H130Z','#8ACB6C')+S(f'M148 {y-50}c0-4 6-5 7-2c4-2 6 3 2 5h-7c-3 0-4-3-2-3z','#fff'))+P(d(0),'none',1.5)
    # ikki kreslo bir-biriga qaragan
    def kr(x,f,c,c2,c3): return G(P('M-18 -18C-21 -38 -15 -43 -8 -43C-2 -43 0 -38 0 -30V-18Z',c,1.9)+P('M-19 -20H12C16 -20 16 -14 16 -12V-4H-19Z',c2,1.9)+P('M-9 -24H9C14 -24 14 -17 9 -17H-9Z',c3,1.7)+N('M-15 -3.500v3M12 -3.500v3',3),f'translate({x} {y}) scale({f} 1)')
    o+=kr(130,1,'#2F8F86','#3F9C93','#73CFC3')+kr(222,-1,'#2F5FD0','#4C7DE8','#8FB4FF')
    # stol
    o+=N(f'M176 {y-17}V{y-2}M167 {y-2}H185',3.6)+N(f'M176 {y-17}V{y-2}',1.3,WD)+C(176,y-18,21,'#E9A25C',1.8,ry=3.6)+teapot(176,y-19.5,.62)+piyola(163,y-18.5,.75)+piyola(190,y-18.5,.75)
    # yon tokcha: suhbatga olingan kitoblar
    o+=R(70,y-40,36,39,WD2,1.8,1)+B(73,y-37,30,15,'#5C2A33')+B(73,y-19,30,16,'#5C2A33')+books(73.5,y-22,29,14,31,1.2,bw=(4,7))+books(73.5,y-3,29,14.5,37,1.2,bw=(4,7))+N(f'M71 {y-20.500}H105',2)
    o+=kitobcha(88,y-44.5,.75)
    o+='</g>'+lampup(240,y-H,'#FFF5DC',2,0)
    return o
# 6: kitob-tom ostidagi katta kutubxona
def kutub(y):
    ap=y-112
    ich=f'M195 {ap+14}C150 {ap+24} 84 {y-46} 40 {y-10}V{y}H350V{y-10}C306 {y-46} 240 {ap+24} 195 {ap+14}Z'
    g=B(30,ap,330,130,'#7D67CC')
    for i in range(12): g+=N(f'M{45+i*27} {ap}V{y}',1.1,'#8F7ADB')
    # zinapoyasimon tokchalar
    def tok(x,w,rows,s):
        q='';rh=18.5;t=y-9-rows*rh
        q+=R(x,t-3,w,rows*rh+3,WD2,1.7,1)
        for j in range(rows): q+=B(x+2.5,y-9-(j+1)*rh+1,w-5,rh-3,'#5C2A33')+books(x+3,y-9-j*rh-2,w-6,rh-4.5,s+j,1.15,bw=(4,7))+N(f'M{x+1} {y-9-j*rh-.8}H{x+w-1}',1.7)
        return q+R(x-1.5,t-5.5,w+3,4,WD,1.5,1)
    g+=tok(80,28,1,41)+tok(109,28,2,44)+tok(138,28,3,51)+tok(224,28,3,61)+tok(253,28,2,66)+tok(282,28,1,70)
    # deraza: uzoqlar ko'rinadi
    cx,cy=195,y-68
    g+=C(cx,cy,20,W,1.9)+clip('k6',f'<circle cx="{cx}" cy="{cy}" r="16"/>',B(170,cy-20,50,45,'#AEE3FA')+D(203,cy-6,4.5,'#FFE58A')+S(f'M175 {cy+4}L186 {cy-5}L193 {cy+2}L201 {cy-2}L215 {cy+8}V{cy+20}H175Z','#7FA6E8')+S(f'M175 {cy+8}C185 {cy+2} 200 {cy+10} 215 {cy+5}V{cy+20}H175Z','#8ACB6C'))+C(cx,cy,16,'none',1.5)+N(f'M{cx} {cy-16}V{cy+16}M{cx-16} {cy}H{cx+16}',2.6)+N(f'M{cx} {cy-16}V{cy+16}M{cx-16} {cy}H{cx+16}',.9,W)
    g+=B(30,y-9,330,9,'#C4713A')+N(f'M30 {y-9}H360',1.4)
    # narvon
    g+=N(f'M168 {y-1}L163 {y-62}M179 {y-1}L172 {y-62}',3.4)+N(f'M168 {y-1}L163 {y-62}M179 {y-1}L172 {y-62}',1.2,BR)+N(''.join(f'M{167.3-i*.9:.1f} {y-9-i*10}h{10.8-i*.35:.1f}' for i in range(5)),2.4)
    # globus
    g+=G(P(f'M194 {y-1}H212L208 {y-6}H198Z',WD,1.5)+N(f'M203 {y-6}V{y-9}',2.6)+N(f'M194 {y-27}C187 {y-15} 196 {y-7} 206 {y-9}',3.4)+N(f'M194 {y-27}C187 {y-15} 196 {y-7} 206 {y-9}',1.3,BR)+C(204,y-20,10.5,'#4C8FE0',1.7)+S(f'M196 {y-25}c4-5 9-2 7 1c-1 3 3 4 0 7c-3 4-7 0-6-3c0-3-3-3-1-5zM207 {y-28}c4 1 6 5 5 8c-4 1-5-3-7-4z','#7CC36A'),'translate(-104 -34) scale(.96)')
    o=clip('ich6',f'<path d="{ich}"/>',g)
    return o,ich
def tom(y):
    ap=y-112
    # ochiq kitob, yuzi pastga: varaqlar va muqova
    o=''
    for f in(1,-1):
        t=f'translate(195 0) scale({f} 1)'
        s=P(f'M0 {ap+4}C46 {ap+12} 116 {y-62} 172 {y-15}L158 {y-6}C108 {y-46} 45 {ap+24} 0 {ap+16}Z','#FFF5DC',1.9)
        for k in(5,9.5): s+=N(f'M0 {ap+4+k*.95}C{46-k*.1} {ap+12+k*.95} {116-k*.6} {y-62+k*1.1} {172-k*1.1} {y-15+k*.65}',.9,'#C9B79A')
        s+=P(f'M0 {ap-6}C50 {ap+2} 128 {y-74} 186 {y-22}L178 {y-12}C122 {y-62} 48 {ap+13} 0 {ap+5}Z','#E23B4E',2.2)+N(f'M4 {ap+1.5}C52 {ap+8} 122 {y-67} 175 {y-20}',1.2,'#FFB3BB')
        s+=P(f'M186 {y-22}L178 {y-12}L172.500 {y-16.800}L180.500 {y-27}Z',BR,1.6)
        o+=G(s,t)
    o+=P(f'M180 {ap-3}C180 {ap-12} 210 {ap-12} 210 {ap-3}V{ap+5}C204 {ap+2} 186 {ap+2} 180 {ap+5}Z','#A92840',2)+N(f'M186 {ap-8}V{ap+2}M204 {ap-8}V{ap+2}',1.5,BR)
    # xatcho'p: tomdan osilgan
    return o
def muqova(i,y,nom,izoh,mine=0,off=0):
    """qavat ostidagi yotgan kitob: umurtqasida xona nomi"""
    c,t,g=[('#C62F55','#fff','#FFCF5A'),('#2F8F86','#fff','#FFCF5A'),('#6F45C9','#fff','#FFCF5A'),('#FFCF5A',L,'#C62F55'),('#2F5FD0','#fff','#FFCF5A'),('#F08A4B',L,'#FFF5DC')][i]
    if mine:c,t,g='#FFCF5A',L,'#C62F55'
    a,w=24+off,342
    o=S(f'M{a+5} {y+24}h{w-10}v3h{-w+10}z','#1E0A28',.16)+R(a,y,w,24,c,2.3,4.5)+B(a+2,y+18.5,w-4,4,'#1E0A28',.15)
    for x in(a+8,a+w-11.5): o+=B(x,y+1.3,3.5,21.400,g)
    o+=T(a+20,y+17.3,nom,16.5,t)+T(a+w-20,y+16.6,izoh,12.8,t,'end',700,AT)
    return o
NOM=['Kirish',"O'qish burchagi",'Birinchi javon','Fikrlar xonasi','Suhbat xonasi','Katta kutubxona']
IZ=['birinchi sahifa ochiladi',"o'qish odatga aylanadi",'birinchi kitob tugaydi',"o'z fikringiz tug'iladi",'kitob haqida gaplashasiz',"o'zingizniki bo'ladi"]
def house(t=4):
    o=YG+D(195,596,186,'#1E0A28',.18,ry=6)
    F=[566-i*90 for i in range(6)] # pol balandliklari
    rs=[kirish,burchak,javon,fikr,suhbat]
    for i,f in enumerate(rs):
        o+=f(F[i])
        if i+1>t:o+=B(X0,F[i]-H,X1-X0,H,'#453F9E',.5)
        o+=devor(F[i])
    k,ich=kutub(F[5]);o+=k
    if t<6:o+=f'<path d="{ich}" fill="#453F9E" opacity=".5"/>'
    o+=P(ich,'none',1.8)+tom(F[5])
    for i,off in enumerate((0,3,-3,2,-2,0)): o+=muqova(i,F[i],NOM[i],IZ[i],i+1==t,off)
    return o
if __name__=='__main__': out('uy2',390,630,G(house(4),'translate(0 16)'),3)
