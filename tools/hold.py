# run after cut.py: copy img/{happy,smile,sad}.png to raw/ first; PRAAN_WORK = work folder (needs raw/ img/ art/)
# draws a hand-drawn PRAAN peak flow meter into the mascot's hand: raw/<pose>.png -> img/<pose>.png
import os, subprocess
from PIL import Image
S=os.environ.get('PRAAN_WORK',os.getcwd())
CH='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
LINE='#3F63A0'
def meter(cx,top,rot=0):
    """cx = centre of the handle, top = top of the headblower tube (tube 56 high, handle below)"""
    x=cx-31
    return f'''<g transform="rotate({rot} {cx} {top+100})" stroke="{LINE}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" filter="url(#rough)">
 <path d="M{x} {top+50} Q{x} {top+40} {x+10} {top+40} L{x+52} {top+40} Q{x+62} {top+40} {x+62} {top+50} L{x+62} {top+160} Q{x+62} {top+176} {x+46} {top+176} L{x+16} {top+176} Q{x} {top+176} {x} {top+160} Z" fill="#F6F5F2"/>
 <path d="M{cx-52} {top+4} L{cx+46} {top+8} Q{cx+62} {top+30} {cx+46} {top+50} L{cx-52} {top+54} Z" fill="#FFFFFF"/>
 <path d="M{cx+16} {top+8} Q{cx+28} {top+30} {cx+16} {top+51}" fill="none" stroke-width="5"/>
 <ellipse cx="{cx-52}" cy="{top+29}" rx="14" ry="27" fill="#E3D6D4"/>
 <ellipse cx="{cx-52}" cy="{top+29}" rx="6" ry="15" fill="#8A97AD" stroke-width="4"/>
 <rect x="{cx-19}" y="{top+64}" width="38" height="54" rx="5" fill="#1D2530" stroke-width="5"/>
 <path d="M{cx-10} {top+78} h20 M{cx-10} {top+91} h14 M{cx-10} {top+104} h17" stroke="#6FDB8A" stroke-width="5" fill="none"/>
 <circle cx="{cx}" cy="{top+144}" r="14" fill="#1D2530" stroke-width="5"/>
</g>'''
def hand(x,y,rot,d=1):
    return f'''<g transform="rotate({rot} {x} {y})" fill="#000" stroke="#000" stroke-linecap="round"><ellipse cx="{x}" cy="{y}" rx="11" ry="15"/><path d="M{x+4*d} {y-6} q{12*d} -2 {14*d} 7 M{x+3*d} {y+7} q{11*d} 1 {13*d} 8" fill="none" stroke-width="8"/></g>'''
# pose: (left padding, right padding, meter cx, tube top, tilt, hand x, hand y, hand tilt) in raw-image pixels
POSE={
 'smile':(0,135, 314,160, 8, 272,278,-10),
 'happy':(0,125, 319, 80, 16, 277,201,-30),
 'sad':  (95,0,   24,348,-18,  66,392, 20),
}
for name,(pl,pr,cx,top,rot,hx,hy,hrot) in POSE.items():
    im=Image.open(f'{S}/raw/{name}.png'); W,H=im.width+pl+pr,im.height+40
    html=f'''<!doctype html><meta charset="utf-8"><style>html,body{{margin:0;background:transparent;overflow:hidden}}</style>
<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="{-pl} 0 {W} {H}">
<defs><filter id="rough" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="4" xChannelSelector="R" yChannelSelector="G"/></filter></defs>
<image href="{name}.png" x="0" y="0" width="{im.width}" height="{im.height}"/>{meter(cx,top,rot)}{hand(hx,hy,hrot,-1 if name=='sad' else 1)}</svg>'''
    p=f'{S}/raw/{name}.html'; open(p,'w').write(html); out=f'{S}/raw/{name}_shot.png'
    subprocess.run([CH,'--headless=new','--disable-gpu',f'--user-data-dir={S}/chrome-prof','--allow-file-access-from-files','--hide-scrollbars','--default-background-color=00000000','--virtual-time-budget=3000',f'--window-size={max(W,600)},{H+40}',f'--screenshot={out}','file://'+p],capture_output=True,timeout=60,check=True)
    s=Image.open(out).convert('RGBA').crop((0,0,W,H))
    s=s.crop(s.getchannel('A').point(lambda v:255 if v>10 else 0).getbbox()); s.save(f'{S}/img/{name}.png',optimize=True); print(name,s.size)
sheet=Image.new('RGB',(1300,620),(222,234,242)); x=15
for n in POSE:
    a=Image.open(f'{S}/img/{n}.png'); sheet.paste(a,(x,15),a); x+=a.width+40
sheet.crop((0,0,x,620)).save(f'{S}/art/held.png')
