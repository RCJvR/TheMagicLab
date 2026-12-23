import fs from 'fs'; import {createRequire} from 'module';
const {MeshoptSimplifier:S}=createRequire(process.argv[3])('meshoptimizer'); await S.ready;
const dir=process.argv[2], jobs=JSON.parse(fs.readFileSync(dir+'/jobs.json'));
for(const j of jobs){const f=n=>{const b=fs.readFileSync(dir+'/'+n);return b.buffer.slice(b.byteOffset,b.byteOffset+b.length)};
const v=new Float32Array(f(j.id+'.v')),i=new Uint32Array(f(j.id+'.i'));const t=Math.max(36,Math.floor(i.length/3*j.ratio)*3);
const [o]=S.simplify(i,v,3,t,j.err);fs.writeFileSync(dir+'/'+j.id+'.o',Buffer.from(o.buffer,o.byteOffset,o.byteLength))}
