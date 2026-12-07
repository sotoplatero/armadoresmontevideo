import struct, sys, json
def read_dbf(p):
    b=open(p,'rb').read()
    n=struct.unpack('<I',b[4:8])[0]; hl,rl=struct.unpack('<HH',b[8:12])
    fields=[];i=32
    while b[i]!=0x0D:
        name=b[i:i+11].split(b'\0')[0].decode(); typ=chr(b[i+11]); ln=b[i+16]
        fields.append((name,typ,ln)); i+=32
    recs=[]
    for r in range(n):
        o=hl+r*rl+1; rec={}
        for name,typ,ln in fields:
            raw=b[o:o+ln]; o+=ln
            try: v=raw.decode('utf-8').strip()
            except: v=raw.decode('latin-1').strip()
            rec[name]=v
        recs.append(rec)
    return fields,recs
def read_shp(p):
    b=open(p,'rb').read(); i=100; shapes=[]
    while i<len(b):
        num,clen=struct.unpack('>II',b[i:i+8]); i+=8; c=b[i:i+clen*2]; i+=clen*2
        st=struct.unpack('<i',c[:4])[0]
        if st==0: shapes.append([]); continue
        np_,npt=struct.unpack('<ii',c[36:44])
        parts=list(struct.unpack('<%di'%np_,c[44:44+4*np_])); off=44+4*np_
        pts=[struct.unpack('<2d',c[off+16*k:off+16*k+16]) for k in range(npt)]
        parts.append(npt)
        shapes.append([pts[parts[k]:parts[k+1]] for k in range(np_)])
    return shapes
if __name__=='__main__':
    base=sys.argv[1]
    f,r=read_dbf(base+'.dbf'); s=read_shp(base+'.shp')
    print(f); print(len(r),len(s))
    for rec,sh in zip(r,s): print(rec, len(sh), sum(len(x) for x in sh))
