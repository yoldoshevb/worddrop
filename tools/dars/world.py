import json, random, math
from shapely.geometry import shape, Point, box, LineString, MultiPolygon, Polygon
from shapely.ops import unary_union
from shapely.validation import make_valid
G=lambda n: json.load(open(f'/tmp/geo/{n}.json'))['features']; r=lambda v: round(v,2)
def polys(g): return [p for p in (g.geoms if hasattr(g,'geoms') else [g]) if p.geom_type=='Polygon']
W=box(-179.9,-57,180,83)
land=unary_union([make_valid(shape(f['geometry'])) for f in G('ne_50m_land')]).intersection(W)
lakes=unary_union([make_valid(shape(f['geometry'])) for f in G('ne_50m_lakes') if shape(f['geometry']).area>.28])
L=[]
for p in polys(land.simplify(.055)):
    if p.area<.12: continue
    L.append([[[r(x),r(y)] for x,y in ring.coords[:-1]] for ring in [p.exterior,*p.interiors] if Polygon(ring).area>.12])
C={}; B=[]
for f in G('ne_50m_admin_0_countries'):
    n=f['properties'].get('NAME_LONG') or f['properties'].get('ADMIN'); a=f['properties'].get('ADMIN'); g=make_valid(shape(f['geometry'])).simplify(.05)
    if a in('Uzbekistan','United Kingdom','Netherlands','United States of America','Egypt'): C[a]=[[[r(x),r(y)] for x,y in p.exterior.coords[:-1]] for p in polys(g) if p.area>.15 and p.exterior.coords[0][1]>10 and p.exterior.coords[0][0]>-170]
bl=[make_valid(shape(f['geometry'])) for f in G('ne_50m_admin_0_countries')]
edge=unary_union([b.boundary for b in bl]).difference(land.boundary.buffer(.12)).simplify(.06)
from shapely.ops import linemerge
m=linemerge([l for l in edge.geoms if l.geom_type=='LineString']); B=[[[r(x),r(y)] for x,y in l.coords] for l in m.geoms if l.length>.8 and l.coords[0][1]>-56]
K=[[[r(x),r(y)] for x,y in p.exterior.coords[:-1]] for p in polys(lakes.intersection(W).simplify(.05)) if p.area>.28]
R=[]
for f in G('ne_50m_rivers_lake_centerlines'):
    if f['properties'].get('scalerank',9)>4 or not f['geometry']: continue
    g=shape(f['geometry']).simplify(.06)
    for l in (g.geoms if hasattr(g,'geoms') else [g]):
        if l.length>.7: R.append([f['properties']['scalerank'],1 if f['properties'].get('name') in('Nile','El Bahr el Abyad','Bahr el Jebel','Albert Nile','Victoria Nile') else 2 if f['properties'].get('name')=='Amazonas' else 0,[[r(x),r(y)] for x,y in l.coords]])
reg=[(f['properties'].get('FEATURECLA') or f['properties'].get('featurecla'),(f['properties'].get('NAME') or f['properties'].get('name') or ''),make_valid(shape(f['geometry']))) for f in G('ne_50m_geography_regions_polys')]
des=unary_union([g for c,n,g in reg if c=='Desert']+[box(-16,16,34,31),box(36,16,55,31)]).intersection(land).buffer(.8).buffer(-.8).simplify(.15)
DS=[[[r(x),r(y)] for x,y in p.exterior.coords[:-1]] for p in polys(des) if p.area>4]
random.seed(4); MT=[]; HI={'HIMALAYAS','KARAKORAM RA.','PAMIRS','TIAN SHAN','ALPS','ANDES','CAUCASUS MTS.','HINDU KUSH','KUNLUN MOUNTAINS','ROCKY MOUNTAINS','ALASKA RANGE','COAST MOUNTAINS','CORDILLERA OCCIDENTAL','CORDILLERA ORIENTAL','ALTAY MOUNTAINS','PYRENEES','KJØLEN MOUNTAINS'}
for c,n,g in reg:
    if c!='Range/mtn' or 'ntarc' in n or g.bounds[1]<-56: continue
    a,b,c2,d=g.bounds; k=0
    for _ in range(int(g.area*14)+40):
        x,y=random.uniform(a,c2),random.uniform(b,d)
        if not g.contains(Point(x,y)) or not land.contains(Point(x,y)): continue
        if any(abs(x-q[0])<1.5 and abs(y-q[1])<1.0 for q in MT): continue
        MT.append([r(x),r(y),1 if n in HI else 0])
TR=[]
def trees(bx,kind,step,p=1):
    for x in range(int(bx[0]*10),int(bx[2]*10),int(step*10)):
        for y in range(int(bx[1]*10),int(bx[3]*10),int(step*8)):
            q=(x/10+random.uniform(-.45,.45)*step,y/10+random.uniform(-.4,.4)*step)
            if random.random()<p and land.contains(Point(q)) and not des.contains(Point(q)) and not any(abs(q[0]-m[0])<1.6 and abs(q[1]-m[1])<1.2 for m in MT): TR.append([r(q[0]),r(q[1]),kind])
trees((-125,50,-60,60),0,3.2,.75); trees((30,56,135,65),0,3.4,.75); trees((8,58,30,66),0,2.4,.7); trees((-73,-11,-50,3),1,2.6,.8); trees((12,-5,29,4),1,2.6,.85); trees((96,-4,118,6),1,2.4,.8); trees((-92,31,-76,44),2,3,.5); trees((0,45,30,54),2,2.6,.35); trees((102,22,120,31),2,3,.45)
# yashil va qorli yerlar: iqlim bo'yicha katta bo'laklar
d=dict(L=L,C=C,B=B,K=K,R=R,D=DS,M=sorted(MT,key=lambda q:-q[1]),T=sorted(TR,key=lambda q:-q[1])); s=json.dumps(d,separators=(',',':'))
open('/home/claude/worddrop/tools/dars/world.js','w').write("/* Dunyo xaritasi: Natural Earth 1:50m (ommaviy mulk), soddalashtirilgan. L — quruqlik, K — ko'llar, C — davlatlar, B — chegaralar, R — daryolar [daraja, 1 Nil/2 Amazonka, nuqtalar], D — cho'llar, M — tog'lar [uz, keng, qorli], T — daraxtlar [uz, keng, tur] */\nconst WLD="+s+";\n"); print(len(s)//1024,'KB',{k:len(v) for k,v in d.items()}, sum(len(x) for p in L for x in p))
