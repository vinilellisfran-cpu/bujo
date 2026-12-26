# separa as figuras de uma folha com fundo transparente
import numpy as np
from PIL import Image
from scipy import ndimage as nd
def figuras(p,n,linhas=1,corte=40):
    im=Image.open(p).convert('RGBA');a=np.asarray(im)[...,3]
    L,k=nd.label(nd.binary_dilation(a>corte,iterations=3));sz=nd.sum(a>corte,L,range(1,k+1));bx=nd.find_objects(L)
    top=sorted(range(k),key=lambda i:-sz[i])[:n];g={i:[i] for i in top}
    cen=lambda i:((bx[i][0].start+bx[i][0].stop)/2,(bx[i][1].start+bx[i][1].stop)/2)
    for i in range(k):
        if i in g or sz[i]<60:continue
        y,x=cen(i);def_=min(top,key=lambda t:max(0,bx[t][1].start-x,x-bx[t][1].stop)+max(0,bx[t][0].start-y,y-bx[t][0].stop));g[def_].append(i)
    h=im.height/linhas;top.sort(key=lambda i:(int(cen(i)[0]//h),cen(i)[1]));A=np.asarray(im);out=[]
    for t in top:
        m=np.isin(L,[i+1 for i in g[t]]);q=A.copy();q[...,3]=q[...,3]*m;out.append(Image.fromarray(q).crop(Image.fromarray(q).getchannel('A').point(lambda v:255*(v>12)).getbbox()))
    return out
def quadro(im,W,H,pe=True,folga=.0):
    k=min(W*(1-folga)/im.width,H*(1-folga)/im.height);i=im.resize((max(1,round(im.width*k)),max(1,round(im.height*k))),Image.LANCZOS);c=Image.new('RGBA',(W,H));c.alpha_composite(i,((W-i.width)//2,H-i.height if pe else (H-i.height)//2));return c
