// Architmind : calcul de la lumière du rendu photo (voir lumiere122 dans index.html). Chaque ouvrier reçoit la maquette une fois,
// puis des bandes de l'image. Pour chaque point : on suit un rayon depuis l'œil, ses rebonds, et à chaque fois le soleil, le ciel, les lampes.
"use strict";
let D=null;const LIN=new Float32Array(256);for(let i=0;i<256;i++) LIN[i]=Math.pow(i/255,2.2);
const ST=new Int32Array(64),PR=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71].map(p=>Math.sqrt(p)%1);
let hT=0,hI=0,hU=0,hV=0,hTra=1,seed=1;
const rnd=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)*2.3283064365386963e-10};
// couleur d'une image de matière (r, g, b linéaires, a) à une taille donnée
const TX=new Float32Array(4);
function tex(l,u,v,lv){const x=D.X[l],k=Math.max(0,Math.min(x.L.length-1,Math.round(lv))),a=x.L[k],s=x.S>>k;u-=Math.floor(u);v-=Math.floor(v);const fx=u*s-0.5,fy=v*s-0.5,x0=Math.floor(fx),y0=Math.floor(fy),tx=fx-x0,ty=fy-y0,m=s-1,X0=x0&m,X1=(x0+1)&m,Y0=(y0&m)*s,Y1=((y0+1)&m)*s,i=(Y0+X0)*4,j=(Y0+X1)*4,p=(Y1+X0)*4,q=(Y1+X1)*4,w0=(1-tx)*(1-ty),w1=tx*(1-ty),w2=(1-tx)*ty,w3=tx*ty;
  TX[0]=LIN[a[i]]*w0+LIN[a[j]]*w1+LIN[a[p]]*w2+LIN[a[q]]*w3;TX[1]=LIN[a[i+1]]*w0+LIN[a[j+1]]*w1+LIN[a[p+1]]*w2+LIN[a[q+1]]*w3;TX[2]=LIN[a[i+2]]*w0+LIN[a[j+2]]*w1+LIN[a[p+2]]*w2+LIN[a[q+2]]*w3;TX[3]=(a[i+3]*w0+a[j+3]*w1+a[p+3]*w2+a[q+3]*w3)/255}
// premier triangle touché ; ombre : on s'arrête au premier obstacle, les vitres laissent passer
function trace(ox,oy,oz,dx,dy,dz,tm,om){const nd=D.nd,T=D.T,K=D.K,ix=1/(dx||1e-12),iy=1/(dy||1e-12),iz=1/(dz||1e-12);let sp=0,n=0;hT=tm;hI=-1;hTra=1;
  for(;;){const a=n*8,c=nd[a+7];
    if(c>0){const l=nd[a+3];for(let i=l,e=l+c;i<e;i++){const t=i*9,ax=T[t+3],ay=T[t+4],az=T[t+5],bx=T[t+6],by=T[t+7],bz=T[t+8],px=dy*bz-dz*by,py=dz*bx-dx*bz,pz=dx*by-dy*bx,q=ax*px+ay*py+az*pz;if(q<1e-12&&q>-1e-12) continue;const f=1/q,sx=ox-T[t],sy=oy-T[t+1],sz=oz-T[t+2],u=(sx*px+sy*py+sz*pz)*f;if(u<0||u>1) continue;const rx=sy*az-sz*ay,ry=sz*ax-sx*az,rz=sx*ay-sy*ax,v=(dx*rx+dy*ry+dz*rz)*f;if(v<0||u+v>1) continue;const d=(bx*rx+by*ry+bz*rz)*f;if(d<=1e-4||d>=hT) continue;
        if(K[i]){if(K[i]===1){if(om){hTra*=0.84;continue}}else{const M=D.mats,m=D.I[i]*20,w=1-u-v,U=D.U,k=i*6;let al=1;if(M[m+8]>=0){const uu=U[k]*w+U[k+2]*u+U[k+4]*v,vv=U[k+1]*w+U[k+3]*u+U[k+5]*v;tex(M[m+8],M[m+12]*uu+M[m+13]*vv+M[m+14],M[m+16]*uu+M[m+17]*vv+M[m+18],0);al=TX[3]}if(M[m+9]>0?al<M[m+9]:rnd()>al*M[m+10]) continue}}
        hT=d;hI=i;hU=u;hV=v;if(om) return true}
      if(!sp) break;n=ST[--sp];continue}
    const l=nd[a+3],p=l*8,q=p+8;let x0=(nd[p]-ox)*ix,x1=(nd[p+4]-ox)*ix,y0=(nd[p+1]-oy)*iy,y1=(nd[p+5]-oy)*iy,z0=(nd[p+2]-oz)*iz,z1=(nd[p+6]-oz)*iz,t;if(x0>x1){t=x0;x0=x1;x1=t}if(y0>y1){t=y0;y0=y1;y1=t}if(z0>z1){t=z0;z0=z1;z1=t}let na=x0>y0?x0:y0;if(z0>na) na=z0;if(na<0) na=0;let fa=x1<y1?x1:y1;if(z1<fa) fa=z1;const ha=na<=fa&&na<hT;
    x0=(nd[q]-ox)*ix;x1=(nd[q+4]-ox)*ix;y0=(nd[q+1]-oy)*iy;y1=(nd[q+5]-oy)*iy;z0=(nd[q+2]-oz)*iz;z1=(nd[q+6]-oz)*iz;if(x0>x1){t=x0;x0=x1;x1=t}if(y0>y1){t=y0;y0=y1;y1=t}if(z0>z1){t=z0;z0=z1;z1=t}let nb=x0>y0?x0:y0;if(z0>nb) nb=z0;if(nb<0) nb=0;let fb=x1<y1?x1:y1;if(z1<fb) fb=z1;const hb=nb<=fb&&nb<hT;
    if(ha&&hb){if(na<nb){ST[sp++]=l+1;n=l}else{ST[sp++]=l;n=l+1}}else if(ha) n=l;else if(hb) n=l+1;else{if(!sp) break;n=ST[--sp]}}
  return hI>=0}
const SK=[0,0,0];
function ciel(x,y,z){const s=D.sky,yy=y<0.004?0.004:y>1?1:y;let u=Math.atan2(z,x)*0.15915494+0.5,v=0.5-Math.asin(yy)*0.31830989;u-=Math.floor(u);const i=(Math.min(511,Math.floor(v*512))*1024+Math.min(1023,Math.floor(u*1024)))*4;SK[0]=LIN[s[i]]*1.15;SK[1]=LIN[s[i+1]]*1.15;SK[2]=LIN[s[i+2]]*1.15;if(y<0){const k=Math.min(1,-y*12);SK[0]+=(0.3-SK[0])*k;SK[1]+=(0.24-SK[1])*k;SK[2]+=(0.18-SK[2])*k}}
// probabilité qu'une direction ait été tirée vers une fenêtre
function pfen(ox,oy,oz,dx,dy,dz){let s=0;const P=D.PO;for(let j=0;j<P.length;j++){const p=P[j],a=p[6],c=a===0?dx:a===1?dy:dz;if(c<1e-4&&c>-1e-4) continue;const t=(p[a]-(a===0?ox:a===1?oy:oz))/c;if(t<=0) continue;if(Math.abs(ox+dx*t-p[0])<=p[3]+6e-4&&Math.abs(oy+dy*t-p[1])<=p[4]+6e-4&&Math.abs(oz+dz*t-p[2])<=p[5]+6e-4) s+=t*t/(p[7]*Math.abs(c))}return s/P.length}
function bande(y0,y1,smp){const {W,H,cam:c,N,U,C,I,mats:M,sd,se,L,PO,nb,kV,mx,T,K}=D,out=new Float32Array(W*(y1-y0)*11),soleil=se[0]+se[1]+se[2]>0.01,pxa=2*Math.hypot(c[6],c[7],c[8])/H;let o=0;
  for(let y=y0;y<y1;y++) for(let x=0;x<W;x++,o+=11){const pix=(Math.imul(x,73856093)^Math.imul(y,19349663))>>>0;let hs=(pix^0x9E3779B9)>>>0;seed=(Math.imul(pix^Math.imul(smp+1,83492791),2654435761)>>>0)||1;rnd();rnd();let dim=0;
    // suites régulières pour les premiers tirages : bien moins de grain à nombre de rayons égal
    const R=()=>{if(dim<20){hs=Math.imul(hs^(hs>>>15),0x2c1b3c6d)+0x1b873593|0;const h=((hs^(hs>>>13))>>>0)*2.3283064365386963e-10,r=h+smp*PR[dim++];return r-Math.floor(r)}return rnd()};
    const jx=(x+R())/W*2-1,jy=(y+R())/H*2-1;let ox=c[0],oy=c[1],oz=c[2],dx=c[3]*jx+c[6]*jy+c[9],dy=c[4]*jx+c[7]*jy+c[10],dz=c[5]*jx+c[8]*jy+c[11],l=1/Math.sqrt(dx*dx+dy*dy+dz*dz);dx*=l;dy*=l;dz*=l;
    let tr=1,tg=1,tb=1,lr=0,lg=0,lb=0,ar=1,ag=1,ab=1,nx0=-dx,ny0=-dy,nz0=-dz,dp=0,gb=false,vit=false;
    for(let b=0,g=0;b<nb&&g<nb+7;g++){
      if(!trace(ox,oy,oz,dx,dy,dz,1e5,false)){ciel(dx,dy,dz);const k=!gb?(vit?kV:D.kC):1;lr+=tr*SK[0]*k;lg+=tg*SK[1]*k;lb+=tb*SK[2]*k;break}
      const i=hI,t=hT,u=hU,v=hV,w=1-u-v,q=i*9,m=I[i]*20;let gx=T[q+4]*T[q+8]-T[q+5]*T[q+7],gy=T[q+5]*T[q+6]-T[q+3]*T[q+8],gz=T[q+3]*T[q+7]-T[q+4]*T[q+6];const wa=Math.sqrt(gx*gx+gy*gy+gz*gz)||1e-9;gx/=wa;gy/=wa;gz/=wa;let nx=N[q]*w+N[q+3]*u+N[q+6]*v+gx*1e-4,ny=N[q+1]*w+N[q+4]*u+N[q+7]*v+gy*1e-4,nz=N[q+2]*w+N[q+5]*u+N[q+8]*v+gz*1e-4;
      if(gx*dx+gy*dy+gz*dz>0){gx=-gx;gy=-gy;gz=-gz}if(nx*gx+ny*gy+nz*gz<0){nx=-nx;ny=-ny;nz=-nz}l=1/Math.sqrt(nx*nx+ny*ny+nz*nz);nx*=l;ny*=l;nz*=l;let nd=nx*dx+ny*dy+nz*dz;if(nd>-0.01){const k=nd+0.02;nx-=dx*k;ny-=dy*k;nz-=dz*k;l=1/Math.sqrt(nx*nx+ny*ny+nz*nz);nx*=l;ny*=l;nz*=l;nd=nx*dx+ny*dy+nz*dz}
      const px=ox+dx*t,py=oy+dy*t,pz=oz+dz*t;
      if(K[i]===1){const F=Math.min(1,1.7*(0.04+0.96*Math.pow(1-Math.min(1,Math.abs(nd)),5)));if(!gb){vit=true;const k=2*nd;ciel(dx-k*nx,dy-k*ny,dz-k*nz);lr+=tr*F*SK[0]*kV;lg+=tg*F*SK[1]*kV;lb+=tb*F*SK[2]*kV;tr*=0.94*(1-F);tg*=0.96*(1-F);tb*=0.95*(1-F);ox=px-gx*0.002;oy=py-gy*0.002;oz=pz-gz*0.002;continue}if(R()<F){dx-=2*nd*nx;dy-=2*nd*ny;dz-=2*nd*nz;ox=px+gx*0.002;oy=py+gy*0.002;oz=pz+gz*0.002;b++}else{tr*=0.9;tg*=0.95;tb*=0.94;ox=px-gx*0.002;oy=py-gy*0.002;oz=pz-gz*0.002}continue}
      let cr=M[m]*C[i*3]/255,cg=M[m+1]*C[i*3+1]/255,cb=M[m+2]*C[i*3+2]/255;if(M[m+8]>=0){const k=i*6,uu=U[k]*w+U[k+2]*u+U[k+4]*v,vv=U[k+1]*w+U[k+3]*u+U[k+5]*v,ua=Math.abs((U[k+2]-U[k])*(U[k+5]-U[k+1])-(U[k+3]-U[k+1])*(U[k+4]-U[k])),s=pxa*t*Math.sqrt(ua/wa)*Math.hypot(M[m+12],M[m+13])*D.X[M[m+8]].S/Math.sqrt(Math.max(0.06,-gx*dx-gy*dy-gz*dz));tex(M[m+8],M[m+12]*uu+M[m+13]*vv+M[m+14],M[m+16]*uu+M[m+17]*vv+M[m+18],Math.log2(Math.max(1,s))+(b?2:0));cr*=TX[0];cg*=TX[1];cb*=TX[2]}
      cr=Math.min(0.9,cr);cg=Math.min(0.9,cg);cb=Math.min(0.9,cb);const ro=M[m+3],me=M[m+7];lr+=tr*M[m+4]*1.6;lg+=tg*M[m+5]*1.6;lb+=tb*M[m+6]*1.6;
      const f5=Math.pow(1+Math.max(-1,nd),5),r1=0.04+(cr-0.04)*me,r2=0.04+(cg-0.04)*me,r3=0.04+(cb-0.04)*me,Fr=r1+(Math.max(1-ro,r1)-r1)*f5,Fg=r2+(Math.max(1-ro,r2)-r2)*f5,Fb=r3+(Math.max(1-ro,r3)-r3)*f5,er=cr*(1-me),eg=cg*(1-me),eb=cb*(1-me);
      if(!gb){gb=true;dp=t;nx0=nx;ny0=ny;nz0=nz;ar=Math.max(0.03,er+Fr*0.6);ag=Math.max(0.03,eg+Fg*0.6);ab=Math.max(0.03,eb+Fb*0.6)}
      const qx=px+gx*0.0015,qy=py+gy*0.0015,qz=pz+gz*0.0015,sg=nz>=0?1:-1,A=-1/(sg+nz),B=nx*ny*A,tx=1+sg*nx*nx*A,ty=sg*B,tz=-sg*nx,bx=B,by=sg+ny*ny*A,bz=-ny;
      // soleil
      if(soleil){const a=6.2831853*R(),r=0.009*Math.sqrt(R()),ca=Math.cos(a)*r,sa=Math.sin(a)*r;let sx=sd[0]+ca,sy=sd[1]+sa*0.6,sz=sd[2]+sa;l=1/Math.sqrt(sx*sx+sy*sy+sz*sz);sx*=l;sy*=l;sz*=l;const k=nx*sx+ny*sy+nz*sz;if(k>0&&gx*sx+gy*sy+gz*sz>0&&!trace(qx,qy,qz,sx,sy,sz,1e5,true)){let sp=0;if(ro>0.08){let hx=sx-dx,hy=sy-dy,hz=sz-dz;l=1/Math.sqrt(hx*hx+hy*hy+hz*hz);const nh=Math.max(0,(nx*hx+ny*hy+nz*hz)*l),a2=Math.pow(Math.max(0.05,ro*ro),2),d=nh*nh*(a2-1)+1;sp=Math.min(20,a2/(3.14159*d*d)*0.25)}const z=k*hTra;lr+=tr*se[0]*z*(er+Fr*sp);lg+=tg*se[1]*z*(eg+Fg*sp);lb+=tb*se[2]*z*(eb+Fb*sp)}}
      // une lampe au hasard
      if(L.length&&me<0.5){const p=L[Math.min(L.length-1,Math.floor(R()*L.length))];let vx=p[0]+0.12*(rnd()-0.5)-px,vy=p[1]+0.12*(rnd()-0.5)-py,vz=p[2]+0.12*(rnd()-0.5)-pz;const r=Math.sqrt(vx*vx+vy*vy+vz*vz);if(r<p[3]){vx/=r;vy/=r;vz/=r;const k=nx*vx+ny*vy+nz*vz;if(k>0&&gx*vx+gy*vy+gz*vz>0&&!trace(qx,qy,qz,vx,vy,vz,Math.max(0.01,r-0.12),true)){const a=1-r/p[3],z=a*a*k*hTra*L.length;lr+=tr*er*p[4]*z;lg+=tg*eg*p[5]*z;lb+=tb*eb*p[6]*z}}}
      if(++b>=nb) break;
      // direction suivante : reflet, ou lumière diffuse (dedans, une fois sur deux vers une fenêtre)
      const lF=Math.max(Fr,Fg,Fb),pS=ro>0.9&&me<0.5?0:Math.max(0.08,Math.min(0.97,lF/(lF+Math.max(er,eg,eb)+1e-4)));
      if(R()<pS){const a=ro*ro,e1=R(),e2=6.2831853*R(),co=Math.sqrt((1-e1)/(1+(a*a-1)*e1)),si=Math.sqrt(Math.max(0,1-co*co)),s1=Math.cos(e2)*si,s2=Math.sin(e2)*si,hx=tx*s1+bx*s2+nx*co,hy=ty*s1+by*s2+ny*co,hz=tz*s1+bz*s2+nz*co,k=2*(dx*hx+dy*hy+dz*hz);dx-=k*hx;dy-=k*hy;dz-=k*hz;if(dx*gx+dy*gy+dz*gz<=0) break;tr*=Fr/pS;tg*=Fg/pS;tb*=Fb/pS}
      else{let ex,ey,ez;if(PO.length&&R()<0.5){const p=PO[Math.min(PO.length-1,Math.floor(R()*PO.length))];ex=p[0]+p[3]*(R()*2-1)-px;ey=p[1]+p[4]*(R()*2-1)-py;ez=p[2]+p[5]*(rnd()*2-1)-pz;l=1/Math.sqrt(ex*ex+ey*ey+ez*ez);ex*=l;ey*=l;ez*=l}else{const e1=6.2831853*R(),e2=R(),s=Math.sqrt(e2),s1=Math.cos(e1)*s,s2=Math.sin(e1)*s,co=Math.sqrt(1-e2);ex=tx*s1+bx*s2+nx*co;ey=ty*s1+by*s2+ny*co;ez=tz*s1+bz*s2+nz*co}
        const k=nx*ex+ny*ey+nz*ez;if(k<=1e-4||gx*ex+gy*ey+gz*ez<=0) break;let z=1/(1-pS);if(PO.length) z*=k*0.31830989/(0.5*k*0.31830989+0.5*pfen(px,py,pz,ex,ey,ez));tr*=er*z;tg*=eg*z;tb*=eb*z;dx=ex;dy=ey;dz=ez}
      ox=qx;oy=qy;oz=qz;if(b>1){const k=Math.min(0.95,Math.max(tr,tg,tb));if(rnd()>k) break;tr/=k;tg/=k;tb/=k}}
    // brume au loin, comme dans la maquette
    if(D.fog&&dp>D.fog[3]){let k=Math.min(1,(dp-D.fog[3])/(D.fog[4]-D.fog[3]));k*=0.85;lr+=(D.fog[0]-lr)*k;lg+=(D.fog[1]-lg)*k;lb+=(D.fog[2]-lb)*k}
    lr=Math.min(mx,lr)/ar;lg=Math.min(mx,lg)/ag;lb=Math.min(mx,lb)/ab;if(!(lr+lg+lb<1e9)) lr=lg=lb=0;const Y=0.3*lr+0.59*lg+0.11*lb;out[o]=lr;out[o+1]=lg;out[o+2]=lb;out[o+3]=Y*Y;out[o+4]=ar;out[o+5]=ag;out[o+6]=ab;out[o+7]=nx0;out[o+8]=ny0;out[o+9]=nz0;out[o+10]=dp}
  return out}
// grain : on moyenne la lumière entre points voisins d'une même surface ; les matières et les bords restent nets
function nettoie({acc,cnt,W,H}){const n=W*H;let A=new Float32Array(n*4),B=new Float32Array(n*4);const G=new Float32Array(n*4);
  for(let y=0,i=0;y<H;y++){const k=1/Math.max(1,cnt[y]);for(let x=0;x<W;x++,i++){const a=i*11,r=acc[a]*k,g=acc[a+1]*k,b=acc[a+2]*k,Y=0.3*r+0.59*g+0.11*b;A[i*4]=r;A[i*4+1]=g;A[i*4+2]=b;A[i*4+3]=Math.max(0,acc[a+3]*k-Y*Y)*k;let nx=acc[a+7],ny=acc[a+8],nz=acc[a+9];const l=1/(Math.sqrt(nx*nx+ny*ny+nz*nz)||1);G[i*4]=nx*l;G[i*4+1]=ny*l;G[i*4+2]=nz*l;G[i*4+3]=acc[a+10]*k}}
  const ke=[0.375,0.25,0.0625];for(let p=0;p<6;p++){const s=1<<p;for(let y=0,i=0;y<H;y++) for(let x=0;x<W;x++,i++){const c=i*4,d=G[c+3];if(d<=0){B[c]=A[c];B[c+1]=A[c+1];B[c+2]=A[c+2];B[c+3]=0;continue}
        let va=0,vw=0;for(let j=-1;j<=1;j++){const yy=y+j;if(yy<0||yy>=H) continue;for(let k=-1;k<=1;k++){const xx=x+k;if(xx<0||xx>=W) continue;const w=j||k?1:2;va+=w*A[(yy*W+xx)*4+3];vw+=w}}va/=vw;
        const Y=0.3*A[c]+0.59*A[c+1]+0.11*A[c+2],sg=1/((p<3?4:5.5)*Math.sqrt(va)+0.006*Y+1e-5),nx=G[c],ny=G[c+1],nz=G[c+2];let r=0,g=0,b=0,V=0,S=0;
        for(let j=-2;j<=2;j++){const yy=y+j*s;if(yy<0||yy>=H) continue;for(let k=-2;k<=2;k++){const xx=x+k*s;if(xx<0||xx>=W) continue;const e=(yy*W+xx)*4,z=G[e+3];if(z<=0) continue;let dt=nx*G[e]+ny*G[e+1]+nz*G[e+2];if(dt<0.85) continue;dt*=dt;dt*=dt;dt*=dt;dt*=dt;dt*=dt;const Z=0.3*A[e]+0.59*A[e+1]+0.11*A[e+2],q=Math.abs(z-d)/(d*0.012*s*Math.sqrt(j*j+k*k)+1e-4)+Math.abs(Z-Y)*sg;if(q>12) continue;const w=ke[j<0?-j:j]*ke[k<0?-k:k]*dt*Math.exp(-q);r+=A[e]*w;g+=A[e+1]*w;b+=A[e+2]*w;V+=A[e+3]*w*w;S+=w}}
        // bord entre deux surfaces : aucun voisin semblable, on prend la moyenne des points qui le touchent
        if(S<0.3&&p<2){let R0=0,G0=0,B0=0,n0=0;for(let j=-1;j<=1;j++){const yy=y+j;if(yy<0||yy>=H) continue;for(let k=-1;k<=1;k++){const xx=x+k;if(xx<0||xx>=W) continue;const e=(yy*W+xx)*4,Z=0.3*A[e]+0.59*A[e+1]+0.11*A[e+2],q=(j||k?1:1.5)/(1+Z*Z*4);R0+=A[e]*q;G0+=A[e+1]*q;B0+=A[e+2]*q;n0+=q}}B[c]=R0/n0;B[c+1]=G0/n0;B[c+2]=B0/n0;B[c+3]=va*0.3;continue}
        if(S>1e-9){B[c]=r/S;B[c+1]=g/S;B[c+2]=b/S;B[c+3]=V/(S*S)}else{B[c]=A[c];B[c+1]=A[c+1];B[c+2]=A[c+2];B[c+3]=A[c+3]}}const t=A;A=B;B=t}
  const out=new Float32Array(n*3);for(let y=0,i=0;y<H;y++){const k=1/Math.max(1,cnt[y]);for(let x=0;x<W;x++,i++) for(let j=0;j<3;j++) out[i*3+j]=A[i*4+j]*acc[i*11+4+j]*k}return out}
self.onmessage=e=>{const d=e.data;if(d.net){const out=nettoie(d);self.postMessage({out},[out.buffer]);return}if(d.T){D=d;self.postMessage({pret:1});return}const a=bande(d.y0,d.y1,d.s);self.postMessage({y0:d.y0,y1:d.y1,a},[a.buffer])};
