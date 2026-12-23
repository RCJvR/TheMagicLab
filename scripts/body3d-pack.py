# Builds assets/explore/body3d/<id>.bin.gz from BodyParts3D 4.0 (CC BY 4.0).
# Needs src/atlas.json + src/body-0..14.bin (github.com/ashemag/human-atlas @1c38bf3, public/models) and
# tool/node_modules/meshoptimizer. Run: python -I body3d-pack.py outdir [id ...]
import sys,site; sys.path.append(site.getusersitepackages())
import json,re,gzip,subprocess,os
import numpy as np
A=json.load(open('src/atlas.json')); P=A['parts']; bufs={}
def raw(p):
    c=p['chunk']
    if c not in bufs: bufs[c]=open('src/body-%d.bin'%c,'rb').read()
    b=bufs[c];n=p['vertexCount']
    v=np.frombuffer(b,'<f4',n*3,p['positions']).reshape(-1,3).astype(float)
    m=np.frombuffer(b,'<i2',n*3,p['normals']).reshape(-1,3)/32767.
    i=np.frombuffer(b,'<u4',p['indexCount'],p['indices']).reshape(-1,3).astype(int)
    u,r=np.unique(np.round(v*1e6).astype(np.int64),axis=0,return_inverse=True); r=r.reshape(-1)   # weld
    N=np.zeros((len(u),3));np.add.at(N,r,m);V=np.zeros((len(u),3));V[r]=v;i=r[i]
    i=i[(i[:,0]!=i[:,1])&(i[:,1]!=i[:,2])&(i[:,0]!=i[:,2])]
    return np.hstack([V,N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9)]),i
def clip(V,I,ax,lim,sign):
    V=list(map(tuple,V));out=[];cut={};d=[sign*(v[ax]-lim) for v in V]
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
LR='(Left|Right) '
nth='(first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth)'
Nth='(First|Second|Third|Fourth|Fifth|Sixth|Seventh|Eighth|Ninth|Tenth|Eleventh|Twelfth)'
MOD={
 'skeleton':dict(ratio=.34,err=.02,parts=[
  ('skull',r'^(Frontal bone|Occipital bone|Sphenoid bone|Ethmoid|Vomer|'+LR+r'(parietal|temporal|zygomatic|nasal|palatine|lacrimal) bone|'+LR+r'maxilla|'+LR+r'inferior nasal concha|.* upper .*tooth)$'),
  ('jaw',r'^(Mandible|.* lower .*tooth)$'),('spine',r'^(Atlas|Axis|'+Nth+r' (cervical|thoracic|lumbar) vertebra|Sacrum|Coccyx.*)$'),('discs',r'^Intervertebral disk'),
  ('ribs',r'^'+LR+nth+r' rib$'),('cartilage',r'^'+LR+nth+r' costal cartilage$'),('sternum',r'^(Body of sternum|Manubrium|Xiphoid process)$'),
  ('clavicle',r'^'+LR+r'clavicle$'),('scapula',r'^'+LR+r'scapula$'),('humerus',r'^'+LR+r'humerus$'),('radius',r'^'+LR+r'radius$'),('ulna',r'^'+LR+r'ulna$'),
  ('carpals',r'^'+LR+r'(capitate|hamate|lunate|pisiform|scaphoid|trapezium|trapezoid|triquetral)$'),('metacarpals',r'^'+LR+nth+r' metacarpal bone$'),
  ('phalanges',r'^(Proximal|Middle|Distal) phalanx'),('pelvis',r'^'+LR+r'hip bone$'),('femur',r'^'+LR+r'femur$'),('patella',r'^'+LR+r'patella$'),
  ('tibia',r'^'+LR+r'tibia$'),('fibula',r'^'+LR+r'fibula$'),('tarsals',r'^('+LR+r'(calcaneus|talus|cuboid bone|(medial|intermediate|lateral) cuneiform bone)|Navicular bone.*)$'),('metatarsals',r'^'+LR+nth+r' metatarsal bone$')]),
 'brain':dict(ratio=.75,err=.008,parts=[
  ('frontal',r'^('+LR+r'(superior|middle|inferior) frontal gyrus|'+LR+r'precentral gyrus|Orbital gyrus)$'),('parietal',r'^('+LR+r'(postcentral|supramarginal|angular) gyrus|'+LR+r'superior parietal lobule)$'),
  ('temporal',r'^((Anterior|Posterior) part of (left|right) superior temporal gyrus|'+LR+r'((middle|inferior) temporal|fusiform|parahippocampal) gyrus)$'),('occipital',r'^'+LR+r'occipital lobe$'),
  ('white',r'^White matter of'),('callosum',r'^Corpus callosum$'),('thalamus',r'^'+LR+r'thalamus$'),('hypothalamus',r'^(Hypothalamus|Tuber cinereum|Mammillary body)$'),('pituitary',r'^Pituitary gland$'),
  ('midbrain',r'^(Midbrain|Peduncle of midbrain|'+LR+r'(superior|inferior) colliculus)$'),('pons',r'^Pons$'),('medulla',r'^Medulla oblongata$'),('cerebellum',r'^Cerebellum$')]),
 'eye':dict(clip={'nerve':[(2,.03,1)]},ratio=1,err=.0001,parts=[
  ('cornea',r'^Left cornea$'),('sclera',r'^Left sclera$'),('choroid',r'^Left choroid$',lambda p:p['bounds'][0][2]<.05),('ciliary',r'^Left choroid$',lambda p:p['bounds'][0][2]>.05),
  ('retina',r'^Optic part of left retina$'),('iris',r'^Left iris$'),('lens',r'^Left lens$'),('ligaments',r'^Suspensory ligament of left lens$'),('vitreous',r'^Left vitreous body$'),('aqueous',r'^Anterior chamber of left'),
  ('nerve',r'^Left optic nerve$',lambda p:p['chunk']==0)]),
 'airways':dict(ratio=.6,err=.01,parts=[
  ('epiglottis',r'^Epiglottis$'),('larynx',r'^(Thyroid cartilage|Cricoid cartilage)$',lambda p:p['chunk']!=8),('trachea',r'^Trachea$'),('bronchi',r'^(Left main bronchus|Right main bronchus proper)$'),
  ('bronchioles',r'bronchial tree$'),('ribs',r'^('+LR+nth+r' (rib|costal cartilage)|Body of sternum|Manubrium|Xiphoid process)$'),('diaphragm',r'^Diaphragm$')]),
 'digestive':dict(ratio=.8,err=.008,parts=[
  ('tongue',r'^Tongue$'),('salivary',r'^'+LR+r'(sublingual|submandibular) gland$'),('pharynx',r'(superior|middle|inferior) pharyngeal constrictor$'),('oesophagus',r'^Esophagus$'),('stomach',r'^Stomach$'),('liver',r'^(Hepatovenous segment|Caudate lobe of liver$)'),
  ('gall',r'^(Gallbladder|Cystic duct|Common hepatic duct)$'),('pancreas',r'^Pancreas$'),('duodenum',r'^Duodenum$'),('jejunum',r'part of jejunum$'),('ileum',r'^(.*part of ileum|Ileocecal junction)$'),
  ('colon',r'^(Ascending|Transverse|Descending) colon$'),('appendix',r'^Appendix$'),('rectum',r'^Rectum$')]),
 'urinary':dict(ratio=.9,err=.006,parts=[
  ('aorta',r'^(Descending aorta|Abdominal aorta)$'),('vena',r'^Inferior vena cava$'),('artery',r'^(Trunk|Anterior division|Posterior division) of (left|right) renal artery$'),('vein',r'^'+LR+r'renal vein$'),('kidney',r'^'+LR+r'kidney$'),('adrenal',r'^'+LR+r'adrenal gland$'),
  ('ureter',r'^'+LR+r'ureter$'),('bladder',r'^Urinary bladder$'),('urethra',r'^Urethra$')],clip={'aorta':[(1,1.03,1),(1,1.21,-1)],'vena':[(1,1.03,1),(1,1.21,-1)]}),
}
def build(mid,M,out):
    G=[];os.makedirs('job',exist_ok=True);jobs=[];n=0
    for e in M['parts']:
        g,rx=e[:2];f=e[2] if len(e)>2 else lambda p:True;seen=set()
        L=[p for p in P if re.search(rx,p['name']) and f(p)]
        for p in L:
            V,I=raw(p);k=tuple(np.round(V[:,:3].mean(0),5))
            if k in seen: continue
            seen.add(k);j='%s%d'%(mid,n);n+=1;V[:,:3].astype('<f4').tofile('job/%s.v'%j);I.astype('<u4').tofile('job/%s.i'%j)
            jobs.append(dict(id=j,ratio=min(1,max(M['ratio'],500/len(I))),err=M['err']));G.append((g,p['name'],V,j))
    json.dump(jobs,open('job/jobs.json','w'));subprocess.run(['node','body3d-simplify.mjs','job',os.path.abspath('tool')+'/x.js'],check=True)
    D={}
    for g,name,V,j in G:
        I=np.fromfile('job/%s.o'%j,'<u4').reshape(-1,3).astype(int)
        for ax,l,s in M.get('clip',{}).get(g,[]):
            if len(I): V,I=clip(V,I,ax,l,s)
        if len(I): D.setdefault(g,[]).append((V,I))
    miss=[e[0] for e in M['parts'] if e[0] not in D]; assert not miss,miss
    al=np.vstack([v[np.unique(i)][:,:3] for l in D.values() for v,i in l]);lo,hi=al.min(0),al.max(0);sc=(hi-lo).max()/65535
    k=185/((hi-lo).max()*1000)         # every model is 185 units across its longest side
    head={'v':1,'groups':[],'size':[round(float(x*1000*k),3) for x in hi-lo],'step':float(sc*1000*k)};pos=[];nor=[];idx=[];tin=[];rep=[]
    for g,l in D.items():
        vs=[];ix=[];n=0
        for V,I in l:
            u,r=np.unique(I,return_inverse=True);vs.append(V[u]);ix.append(r.reshape(-1,3)+n);n+=len(u)
        V=np.vstack(vs);I=np.vstack(ix);assert n<65536,(g,n)
        head['groups'].append({'id':g,'n':n,'i':int(I.size)});rep.append('%s:%d/%d'%(g,len(l),len(I)))
        pos.append(np.round((V[:,:3]-lo)/sc).clip(0,65535).astype('<u2').tobytes());nor.append(np.round(V[:,3:]*127).clip(-127,127).astype('i1').tobytes());tin.append(bytes(n));idx.append(I.astype('<u2').tobytes())
    h=json.dumps(head,separators=(',',':')).encode();h+=b' '*(-(4+len(h))%4)
    d=len(h).to_bytes(4,'little')+h+b''.join(pos)+b''.join(idx)+b''.join(nor)+b''.join(tin);z=gzip.compress(d,9,mtime=0)
    open('%s/%s.bin.gz'%(out,mid),'wb').write(z);print(mid,len(z)//1024,'KB size',head['size'],' '.join(rep))
for m in (sys.argv[2:] or MOD): build(m,MOD[m],sys.argv[1])
