import numpy as np,cv2
from PIL import Image,ImageDraw
src=np.asarray(Image.open('canva/neon.png').convert('RGBA')).astype(np.float32)
H,W=src.shape[:2];rgb=src[...,:3]/255;al=src[...,3]
hsv=cv2.cvtColor(rgb,cv2.COLOR_RGB2HSV);h,s,v=hsv[...,0],hsv[...,1],hsv[...,2]
yy,xx=np.mgrid[0:H,0:W]
sr=np.clip((s-.62)/.14,0,1)*np.clip((v-.10)/.12,0,1);R=(((h<13)|(h>338))*1.)*sr
B=(((h>195)&(h<262))*1.)*np.clip((s-.35)/.2,0,1)*np.clip((v-.12)/.12,0,1)*(yy<420)
def pinta(o,m,c,claro=0):
    c=np.array(c)/255.;V=np.clip(v*1.04,0,1)[...,None];br=np.clip((.80-s)/.35,0,1)[...,None]*.6
    q=(c*(1-br)+br)*V;return o*(1-m[...,None])+q*m[...,None]
def poly(p,b=0):
    m=Image.new('L',(W*2,700*2));ImageDraw.Draw(m).polygon([(x*2,y*2) for x,y in p],fill=255);m=np.asarray(m.resize((W,700),Image.LANCZOS),np.float32)/255
    o=np.zeros((H,W),np.float32);o[:700]=cv2.GaussianBlur(m,(0,0),b) if b else m;return o
def suave(p,n=16):
    p=np.array(p,float);q=[];N=len(p)
    for i in range(N):
        a,b,c,d=p[i-1],p[i],p[(i+1)%N],p[(i+2)%N]
        for t in np.linspace(0,1,n,endpoint=False):q.append(tuple(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3)))
    return q
def P(pts):return [(620+x/2,y/2) for x,y in pts]   # coordenadas do recorte cn.png
COR={1:((255,34,46),(47,139,255),(47,139,255)),2:((44,98,255),(255,38,52),(255,38,52)),3:((158,56,255),(255,38,52),(47,139,255)),0:((255,168,46),)*3}
def faz(md):
    a,b1,b2=COR[md];o=rgb.copy();A=al.copy()
    if md==0:
        o,A=raspa(o,A)
        R2=R.copy();R2[:400]*=(yy[:400]>395)|((xx[:400]<700)&(yy[:400]>300))|((xx[:400]>925)&(yy[:400]>372))|OLHO[:400]
        o=np.where((R2>0)[...,None],pinta(o,R2,a),o)
    else:
        o=pinta(o,R,a);o=pinta(o,B*(xx<840),b1);o=pinta(o,B*(xx>=840),b2)
    if md==3:
        m=poly(P([(560,350),(640,350),(640,420),(560,420)]));o=pinta(o,R*m,(47,139,255));m=poly(P([(400,310),(500,310),(500,380),(400,380)]));o=pinta(o,R*m,(255,38,52))
    if md==2:o=cansa(o)
    im=np.dstack([np.clip(o,0,1)*255,A]).astype(np.uint8);Image.fromarray(im,'RGBA').save(f'corpo{md}.png')
OLHO=(poly(P([(400,315),(495,315),(495,370),(400,370)]))+poly(P([(560,360),(635,360),(635,412),(560,412)])))>.5
PELE=np.array([139,92,70])/255.
def cansa(o):
    # pálpebra baixa e sobrancelha caída
    for p,l in[([(398,322),(440,318),(480,334),(494,352),(468,345),(438,338),(412,337)],[(398,330),(414,337),(440,339),(470,346),(494,356)]),([(562,368),(596,362),(632,376),(638,387),(610,381),(584,380),(566,384)],[(564,384),(586,380),(612,381),(638,388)])]:
        m=poly(P(suave(p)));o=o*(1-m[...,None])+PELE*.9*m[...,None]
        ln=np.zeros((H,W),np.float32);cv2.polylines(ln,[np.array(P(l),np.int32)],False,1,3,cv2.LINE_AA);o=o*(1-ln[...,None])+.05*ln[...,None]
    return o
def raspa(o,A):
    # crânio: contorno novo, cabelo rapado, orelha solta
    fora=poly(P([(60,0),(760,0),(760,760),(640,760),(520,690),(500,660),(560,620),(630,520),(640,460),(662,380),(660,300),(640,220),(600,170),(520,120),(400,130),(330,200),(318,300),(310,480),(302,560),(330,610),(270,660),(210,690),(110,640),(60,590)]))
    corp=np.zeros((H,W),np.float32)
    # apaga tranças do lado de fora do rosto (capuz fica)
    cap=poly(P([(40,625),(60,618),(110,628),(215,690),(300,745),(430,840),(520,840),(500,760),(505,722),(600,745),(632,750),(660,800),(760,920),(0,920),(0,720)]))
    ros=poly(P(suave([(318,300),(330,215),(400,150),(520,135),(610,170),(648,240),(662,330),(655,420),(638,500),(600,560),(545,625),(500,665),(460,690),(410,665),(360,610),(318,555),(306,480)])))
    pes=poly(P([(304,540),(360,600),(420,660),(470,690),(508,672),(505,720),(502,760),(505,830),(440,842),(330,765),(225,695),(290,650)]))
    lug=(yy<400)&(xx<1000);A2=np.where(lug,0,A);O=o.copy()
    crn=[(292,470),(262,420),(234,340),(232,240),(262,160),(330,100),(420,72),(520,76),(600,108),(646,170),(664,250),(666,330),(640,300),(634,226),(606,186),(520,160),(420,166),(362,196),(340,250),(336,320),(322,352),(316,430)]
    0
    def cam(p,cor,ink=3,s=True):
        nonlocal O,A2
        q=P(suave(p) if s else p);m=poly(q);ln=np.zeros((H,W),np.float32);cv2.polylines(ln,[(np.array(q)*8).astype(np.int32)],True,1,ink,cv2.LINE_AA,3)
        c=np.array(cor)/255. if not callable(cor) else cor
        O=O*(1-m[...,None])+(c if not callable(c) else c())*m[...,None];O=O*(1-ln[...,None])+.045*ln[...,None];A2=np.maximum(A2,np.maximum(m,ln)*255)
    # pescoço, rosto e capuz originais, sem as tranças
    base=np.clip(ros+pes+cap,0,1);tr=np.clip(cv2.dilate(np.maximum(R,B),np.ones((9,9))),0,1)*(yy<400)
    tr*=1-np.clip(poly(P([(330,190),(600,190),(628,300),(600,480),(545,600),(470,700),(330,520)]))+(cap*(R>.3)*(xx<680)),0,1)
    fill=np.where((cap>.5)[...,None],np.array([20,19,24])/255.,PELE*.80);t=(tr>.06)[...,None];O=np.where(t,fill,O)
    A2=np.maximum(A2,base*np.where(lug,np.maximum(al,255*(base>0)),al))
    g=np.random.default_rng(3).normal(0,1,(H,W)).astype(np.float32);g=cv2.GaussianBlur(g,(0,0),.9);g/=g.std()
    gr=(np.array([38,28,27])/255.)[None,None]*(1+.22*g)[...,None]+np.clip((330-yy*2)/520,0,.09)[...,None]
    hal=np.clip(cv2.GaussianBlur((B>.2).astype(np.float32),(0,0),14)*4,0,1)*(yy<400)*(pes>.4)*(cap<.4);O=O*(1-hal[...,None])+PELE*.84*hal[...,None]
    cam([(60,618),(112,628),(214,690),(300,745),(226,722),(120,690),(40,664)],(22,21,27),3,False);cam([(506,722),(600,742),(634,752),(660,800),(600,790),(520,776)],(22,21,27),3,False)
    # pele até a linha do cabelo
    ts=poly(P(suave([(330,200),(420,160),(520,152),(606,180),(640,240),(650,330),(610,300),(560,230),(470,190),(400,220),(350,300),(330,330)])));vaz=ts*((np.maximum(R,0)>.04)|(v<.2)|(al<200));vaz=cv2.GaussianBlur(cv2.dilate(vaz.astype(np.float32),np.ones((5,5))),(0,0),1)*ts*(yy<118)
    O=O*(1-vaz[...,None])+PELE*vaz[...,None]
    q=P(suave(crn));m=poly(q);esm=cv2.GaussianBlur(m,(0,0),2.2)*np.clip(m*3,0,1);O=O*(1-esm[...,None])+gr*esm[...,None];A2=np.maximum(A2,m*255)
    ln=np.zeros((H,W),np.float32);cv2.polylines(ln,[(np.array(q[:11*16+8])*8).astype(np.int32)],False,1,4,cv2.LINE_AA,3);O=O*(1-ln[...,None])+.04*ln[...,None];A2=np.maximum(A2,ln*255)
    cam([(300,336),(272,318),(246,330),(238,372),(250,420),(272,456),(298,468),(312,440)],(134,87,66));cam([(292,356),(268,348),(256,374),(264,412),(286,436),(280,404),(290,382)],(84,50,38),2)
    # filete âmbar na nuca
    ln=np.zeros((H,W),np.float32);cv2.polylines(ln,[(np.array([(x+4,y+2) for x,y in q[16*2:16*6]])*8).astype(np.int32)],False,1,3,cv2.LINE_AA,3);O=O*(1-ln[...,None])+np.array([255,168,46])/255.*ln[...,None]
    # sem cavanhaque: fica o bigode
    m=cv2.GaussianBlur(poly(P(suave([(478,566),(500,556),(535,562),(548,580),(540,606),(505,634),(470,652),(440,640),(420,615),(452,600)]))),(0,0),1.2);O=O*(1-m[...,None])+PELE*.93*m[...,None]
    ln=np.zeros((H,W),np.float32);cv2.polylines(ln,[(np.array(P(suave([(478,572),(500,578),(526,572),(500,576)])))*8).astype(np.int32)],True,.7,3,cv2.LINE_AA,3);O=O*(1-ln[...,None])+np.array([70,42,32])/255.*ln[...,None]
    ln=np.zeros((H,W),np.float32);cv2.polylines(ln,[(np.array(P([(306,480),(320,556),(362,612),(412,664),(458,690),(502,668),(548,626),(604,556),(640,490),(654,420),(664,320)]))*8).astype(np.int32)],False,1,3,cv2.LINE_AA,3);O=O*(1-ln[...,None])+.05*ln[...,None];A2=np.maximum(A2,ln*255)
    return O,A2
if __name__=='__main__':
    F=Image.new('RGBA',(4*640,720),(150,150,160,255))
    for m in range(4):
        faz(m);i=Image.open(f'corpo{m}.png').crop((640,0,1040,450)).resize((640,720));F.alpha_composite(i,(m*640,0))
    F.convert('RGB').save('corpos.png')
