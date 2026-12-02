# run inside a work folder holding art/att7.png (= characters/original-sheet.png) and an empty img/
from PIL import Image, ImageDraw
from collections import deque
src=Image.open('art/att7.png').convert('RGB')
crops={
 'happy':((10,50,445,760),[(300,630,445,760)],[]),
 'smile':((400,420,725,1050),[(620,360,960,668)],[(458,778),(462,760),(455,792)]),
 'sad':((1150,445,1505,1048),[(900,0,1214,590)],[]),
}
for name,(box,wo,seeds) in crops.items():
    s=src.copy(); d=ImageDraw.Draw(s)
    for r in wo: d.rectangle(r,fill=(255,255,255))
    im=s.crop(box); w,h=im.size; px=im.load()
    bg=bytearray(w*h); q=deque()
    def light(p): return min(p)>=150 and sum(p)>=525
    for x in range(w): q.append((x,0)); q.append((x,h-1))
    for y in range(h): q.append((0,y)); q.append((w-1,y))
    for sx,sy in seeds:
        p=px[sx-box[0],sy-box[1]]
        if min(p)>235: q.append((sx-box[0],sy-box[1]))
    while q:
        x,y=q.popleft()
        if x<0 or y<0 or x>=w or y>=h or bg[y*w+x] or not light(px[x,y]): continue
        bg[y*w+x]=1; q.extend(((x+1,y),(x-1,y),(x,y+1),(x,y-1)))
    out=im.convert('RGBA'); op=out.load()
    for y in range(h):
        for x in range(w):
            if not bg[y*w+x]: continue
            r,g,b=px[x,y]; a=max(255-r,255-g,255-b)
            if a<4: op[x,y]=(255,255,255,0); continue
            k=a/255.0
            nr,ng,nb=[max(0,min(255,round((c-255*(1-k))/k))) for c in (r,g,b)]
            edge=min(x,y,w-1-x,h-1-y); op[x,y]=(nr,ng,nb,round(a*min(1.0,edge/26)))
    out=out.crop(out.getchannel('A').point(lambda v:255 if v>10 else 0).getbbox())
    out.thumbnail((420,560),Image.LANCZOS); out.save(f'img/{name}.png',optimize=True); print(name,out.size)
# face stamp: round crop of the happy face
f=src.crop((142,312,274,444)).resize((160,160),Image.LANCZOS).convert('RGBA')
m=Image.new('L',(640,640),0); ImageDraw.Draw(m).ellipse((4,4,636,636),fill=255); f.putalpha(m.resize((160,160),Image.LANCZOS)); f.save('img/stamp.png',optimize=True)
sheet=Image.new('RGB',(1100,600),(190,205,215)); x=10
for n in ['happy','smile','sad','stamp']:
    a=Image.open(f'img/{n}.png'); sheet.paste(a,(x,10),a); x+=a.width+20
sheet.save('art/sheet2.png')
