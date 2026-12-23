# Builds assets/explore/body3d/heart.bin.gz from BodyParts3D 4.0 (CC BY 4.0).
# Needs src/atlas.json and src/body-{7,8,9,11,13,14}.bin from github.com/ashemag/human-atlas @1c38bf3 public/models. Run: python -I heart3d-pack.py out.bin.gz
import sys,site; sys.path.append(site.getusersitepackages())
import json,re,gzip,sys
import numpy as np
a=json.load(open('src/atlas.json')); P=a['parts']; bufs={}
def raw(p):
    c=p['chunk']
    if c not in bufs: bufs[c]=open('src/body-%d.bin'%c,'rb').read()
    b=bufs[c];n=p['vertexCount']
    v=np.frombuffer(b,'<f4',n*3,p['positions']).reshape(-1,3).astype(float)
    m=np.frombuffer(b,'<i2',n*3,p['normals']).reshape(-1,3)/32767.
    i=np.frombuffer(b,'<u4',p['indexCount'],p['indices']).reshape(-1,3)
    return np.hstack([v,m]),i.astype(int)
def find(rx,sys=None): return [p for p in P if re.search(rx,p['name']) and (not sys or p['system']==sys)]
def clip(V,I,ax,lim,sign):            # keep sign*(coord-lim) >= 0
    V=list(map(tuple,V));out=[];cut={}
    d=[sign*(v[ax]-lim) for v in V]
    def x(i,j):
        k=(min(i,j),max(i,j))
        if k not in cut:
            i,j=k;t=d[i]/(d[i]-d[j]);cut[k]=len(V);V.append(tuple(p+(q-p)*t for p,q in zip(V[i],V[j])))
        return cut[k]
    for t in I:
        poly=[]
        for k in range(3):
            i,j=t[k],t[(k+1)%3]
            if d[i]>=0: poly.append(i)
            if (d[i]>=0)!=(d[j]>=0): poly.append(x(i,j))
        for k in range(1,len(poly)-1): out.append((poly[0],poly[k],poly[k+1]))
    return np.array(V),np.array(out,int).reshape(-1,3)
def near(Q,S):
    r=np.empty(len(Q))
    for k in range(0,len(Q),400): r[k:k+400]=np.sqrt(((Q[k:k+400,None,:]-S[None])**2).sum(2).min(1))
    return r
cav={k:raw(find('^Cavity of '+n+'$')[0])[0][:,:3] for k,n in dict(lv='left ventricle',rv='right ventricle',ra='right atrium',la='left atrium').items()}
cavn={k:raw(find('^Cavity of '+n+'$')[0])[0] for k,n in dict(lv='left ventricle',rv='right ventricle',ra='right atrium',la='left atrium').items()}
G={}
def add(g,V,I,tint=None):
    if tint is None: tint=np.zeros(len(V))
    G.setdefault(g,[]).append((V,I,tint))
def tidy(t,I,small=150):              # absorb small islands of one colour into what surrounds them
    nb=[set() for _ in t]
    for a,b,c in I: nb[a]|={b,c};nb[b]|={a,c};nb[c]|={a,b}
    for _ in range(3):
        seen=np.zeros(len(t),bool)
        for v0 in range(len(t)):
            if seen[v0] or not nb[v0]: continue
            seen[v0]=True;comp=[v0];edge=[]
            for v in comp:
                for w in nb[v]:
                    if t[w]!=t[v0]: edge.append(t[w])
                    elif not seen[w]: seen[w]=True;comp.append(w)
            if len(comp)<small and edge: t[comp]=max(set(edge),key=edge.count)
    return t
def wall(V,mine):                     # 0 outside, 1 lines a right chamber, 2 lines a left chamber
    out=np.zeros(len(V));best=np.full(len(V),.009)
    for c,C in cavn.items():
        for k in range(0,len(V),400):
            d=((V[k:k+400,None,:3]-C[None,:,:3])**2).sum(2);j=d.argmin(1);r=np.sqrt(d.min(1))
            ok=(r<best[k:k+400])&((V[k:k+400,3:]*C[j,3:]).sum(1)<.15)
            out[k:k+400][ok]=1 if c[0]=='r' else 2;best[k:k+400][ok]=r[ok]
    return out
for g,n in (('la','left atrium'),('ra','right atrium')):
    V,I=raw(find('^Wall of '+n+'$')[0]); add(g,V,I,tidy(wall(V,g),I))
V,I=raw(find('^Wall of ventricle$')[0]); dl,dr=near(V[:,:3],cav['lv']),near(V[:,:3],cav['rv'])
print('LV wall',np.percentile(dl,[5,50,95]),'RV',np.percentile(dr,[5,50,95]))
c=(dl[I]-dr[I]).sum(1)<0
t=tidy(wall(V,'lv'),I); add('lv',V,I[c],t); add('rv',V,I[~c],t)
S=[('tricuspid',r'leaflet of tricuspid'),('bicuspid',r'leaflet of mitral'),('aorticv',r'cusp of aortic'),('pulmv',r'cusp of pulmonary'),
 ('papillary',r'papillary muscle'),('aorta',r'^(Ascending aorta|Arch of aorta|Descending aorta|Brachiocephalic artery|Left subclavian artery|Left common carotid artery|Right common carotid artery|Right subclavian artery)$'),
 ('pulma',r'^(Pulmonary trunk|Left pulmonary artery|Right pulmonary artery)$'),('pulmveins',r'^(Left|Right) (superior|inferior) pulmonary vein$'),
 ('vc',r'^(Superior vena cava|Inferior vena cava|Left brachiocephalic vein|Right brachiocephalic vein)$'),
 ('coronary',r'^(Trunk of (left|right) coronary|Trunk of anterior interv|Circumflex|Marginal branch of right|Posterior interventricular branch|Diagonal|First anterior ventricular)')]
for g,rx in S:
    for p in find(rx):
        V,I=raw(p)
        for ax,l,s in ((1,1.232,1),(1,1.417,-1),(0,-.052,1),(0,.092,-1)):
            if len(I): V,I=clip(V,I,ax,l,s)
        if g=='aorta' and len(I): V,I=clip(V,I,0,.036,-1)
        if len(I): add(g,V,I)
allv=np.vstack([v[np.unique(i)][:,:3] for l in G.values() for v,i,_ in l]); lo,hi=allv.min(0),allv.max(0); print('box mm',(hi-lo)*1000)
scale=(hi-lo).max()/65535; head={'v':1,'groups':[],'size':[round(float(x*1000),2) for x in hi-lo],'step':float(scale*1000)}
pos=[];nor=[];tin=[];idx=[]
for g,l in G.items():
    vs=[];ts=[];ix=[];n=0
    for V,I,t in l:
        u,r=np.unique(I,return_inverse=True); vs.append(V[u]);ts.append(t[u]);ix.append(r.reshape(-1,3)+n);n+=len(u)
    V=np.vstack(vs);I=np.vstack(ix)
    q=np.round((V[:,:3]-lo)/scale).clip(0,65535); N=V[:,3:];N=N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9)
    assert n<65536
    head['groups'].append({'id':g,'n':n,'i':int(I.size)}); print(g,n,len(I))
    pos.append(q.astype('<u2').tobytes()); nor.append(np.round(N*127).astype('i1').tobytes()); tin.append(np.round(np.concatenate(ts)).astype('u1').tobytes()); idx.append(I.astype('<u2').tobytes())
h=json.dumps(head,separators=(',',':')).encode(); 
body=b''.join(pos)+b''.join(idx)+b''.join(nor)+b''.join(tin)
h+=b' '*(-(4+len(h))%4)
d=len(h).to_bytes(4,'little')+h+body; z=gzip.compress(d,9,mtime=0); open(sys.argv[1],'wb').write(z); print('raw KB',len(d)//1024,'gz KB',len(z)//1024)
