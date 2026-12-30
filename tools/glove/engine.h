/* scene gives: float G(V) gold, float M(V) silver ; balls, gems */
static float G(V);static float M(V);
static V S[6000];static float SR[6000];static int SM[6000],nS=0;static void ball(V p,float r,int m){S[nS]=p;SR[nS]=r;SM[nS++]=m;}
typedef struct{V c,n,u,w;float s;V ab;int k;}Gem;static Gem GM[400];static int nG=0;
/* the five cuts, each a list of planes: 0 oval 1 pear 2 emerald 3 round 4 cushion */
static float PLS[5][64][4];static int nPS[5];static int KUT;
static void pl(float x,float y,float z,float d){float l=sqrtf(x*x+y*y+z*z);float*q=PLS[KUT][nPS[KUT]++];q[0]=x/l;q[1]=y/l;q[2]=z/l;q[3]=d/l;}
static float edge(float a){float c=cosf(a),s=sinf(a);if(KUT==0)return hypotf(.86f*c,1.1f*s);if(KUT==1)return fmaxf(.84f-.26f*s,1.18f*s);if(KUT==4){float q=3.f/2;return .98f*powf(powf(fabsf(c),q)+powf(fabsf(s),q),1/q)*1.0f;}return 1;}
static void brilliant(void){float top=.3,deep=.84;pl(0,0,1,top);
 for(int i=0;i<8;i++){float a=i*M_PI/4,h=edge(a);pl(top*cosf(a),top*sinf(a),h*.44f,top*h);}for(int i=0;i<16;i++){float a=(i+.5)*M_PI/8,h=edge(a);pl(top*cosf(a),top*sinf(a),h*.37f,top*h);}
 for(int i=0;i<8;i++){float a=(i+.5)*M_PI/4;pl(.4*cosf(a),.4*sinf(a),1,.4*edge(a)*.63+top);}
 for(int i=0;i<8;i++){float a=i*M_PI/4,h=edge(a);pl(deep*cosf(a),deep*sinf(a),-h,deep*h);}for(int i=0;i<16;i++){float a=(i+.5)*M_PI/8,h=edge(a),d=deep*1.07;pl(d*cosf(a),d*sinf(a),-h,d*h);}}
static void steps(float w,float h,float c){pl(0,0,1,.3);float U[3][3]={{0,.02,1.35},{.09,.14,.85},{.2,.235,.45}},D[3][3]={{0,-.02,1.6},{.14,-.24,1.12},{.36,-.49,.78}};
 for(int i=0;i<8;i++){float a=i*M_PI/4,r=i%4==0?w:i%2==0?h:c;for(int k=0;k<3;k++){float*q=U[k];pl(q[2]*cosf(a),q[2]*sinf(a),1,q[2]*(r-q[0])+q[1]);q=D[k];pl(q[2]*cosf(a),q[2]*sinf(a),-1,q[2]*(r-q[0])-q[1]);}}}
static void cuts(void){for(KUT=0;KUT<5;KUT++)if(KUT==2)steps(.84,1.04,1.13);else brilliant();}
/* how far a point is outside the outline of a cut stone, in stone radii */
static float outline(int k,float x,float y){float m=-1e9;for(int i=1;i<nPS[k];i++){float*q=PLS[k][i],l=hypotf(q[0],q[1]);if(l<1e-4f)continue;float d=(q[0]*x+q[1]*y-q[3])/l;if(d>m)m=d;}return m;}
static void gem(V c,V n,float s,V ab,int kut){V t=fabsf(n.y)<.9?v(0,1,0):v(1,0,0);Gem g={c,n,norm(cross(t,n)),v(0,0,0),s,ab,kut};g.w=cross(g.n,g.u);GM[nG++]=g;}
static V loc(Gem*g,V d){return v(dot(d,g->u),dot(d,g->w),dot(d,g->n));} static V wor(Gem*g,V d){return add(add(mul(g->u,d.x),mul(g->w,d.y)),mul(g->n,d.z));}
static int hitgem(Gem*g,V o,V d,float*T,V*N){float(*PL)[4]=PLS[g->k];int nP=nPS[g->k];V q=sub(o,g->c);float b=dot(q,d),c=dot(q,q)-2.1f*g->s*g->s;if(b*b-c<0)return 0;V lo=mul(loc(g,q),1/g->s),ld=loc(g,d);float ne=-1e5,fa=1e5;int k=-1;
 for(int i=0;i<nP;i++){float s=PL[i][0]*ld.x+PL[i][1]*ld.y+PL[i][2]*ld.z,t=(PL[i][3]-(PL[i][0]*lo.x+PL[i][1]*lo.y+PL[i][2]*lo.z))/s;if(s<0){if(t>ne){ne=t;k=i;}}else if(t<fa)fa=t;}
 if(ne>=fa||ne<.002f||k<0)return 0;*T=ne*g->s;*N=v(PL[k][0],PL[k][1],PL[k][2]);return 1;}
static float lamp(V d,V to,float s,float w){return ss(s-w,s+w,dot(d,norm(to)));}
static V groom(V d){float up=d.y*.5f+.5f;up*=up;V c=v(.07+.55*up,.07+.56*up,.08+.6*up);
 float a=5*lamp(d,v(-.5,.8,.7),.93,.02),b=3.5*lamp(d,v(.85,.5,.45),.95,.02),e=2.6*lamp(d,v(.1,.35,1),.972,.012),f=1.7*lamp(d,v(-.9,-.1,.5),.95,.03),h=1.5*lamp(d,v(.3,-.7,.6),.95,.03),k=2.2*lamp(d,v(.2,1,-.3),.92,.03);float t=a+b+e+f+h+k;return add(c,v(t,t,t));}
static V room(V d){float up=d.y*.5f+.5f;float g=.035+.42*up*up*up;
 float l=4.4*lamp(d,v(-.75,.6,.55),.84,.05)+2.4*lamp(d,v(.95,.3,.15),.86,.06)+1.3*lamp(d,v(.15,.3,1),.95,.03)+2.0*lamp(d,v(.15,1,-.1),.85,.06)+.7*lamp(d,v(.5,-.75,.5),.9,.06)+.9*lamp(d,v(-.95,-.25,.2),.9,.06);
 return v(g*.95+l,g*.97+l*.985,g*1.08+l*.97);}
static V refl(V d,V n){return sub(d,mul(n,2*dot(d,n)));} static int refr(V d,V n,float e,V*o){float c=-dot(d,n),k=1-e*e*(1-c*c);if(k<0)return 0;*o=add(mul(d,e),mul(n,e*c-sqrtf(k)));return 1;}
static float mir(float c){return .078+.922*powf(1-cl(c,0,1),5);}
static V gemcol(Gem*g,V o,V d,float T,V n){float(*PL)[4]=PLS[g->k];int nP=nPS[g->k];V ld=loc(g,d),at=mul(loc(g,sub(add(o,mul(d,T)),g->c)),1/g->s);float f=mir(-dot(n,ld));V col=mul(groom(wor(g,refl(ld,n))),f*.5f);V L=v(1-f,1-f,1-f),r;if(!refr(ld,n,1/1.77f,&r))return col;V k=r;
 for(int b=0;b<7;b++){float t=1e5;V m=v(0,0,1);for(int i=0;i<nP;i++){float s=PL[i][0]*k.x+PL[i][1]*k.y+PL[i][2]*k.z;if(s>1e-4f){float q=(PL[i][3]-(PL[i][0]*at.x+PL[i][1]*at.y+PL[i][2]*at.z))/s;if(q<t){t=q;m=v(PL[i][0],PL[i][1],PL[i][2]);}}}if(t<0)t=0;
  L=v(L.x*expf(-g->ab.x*t),L.y*expf(-g->ab.y*t),L.z*expf(-g->ab.z*t));at=add(at,mul(k,t));V o1;
  if(refr(k,mul(m,-1),1.755f,&o1)){float q=mir(dot(o1,m));V c=groom(wor(g,o1)),a;if(refr(k,mul(m,-1),1.72f,&a))c.x=groom(wor(g,a)).x;if(refr(k,mul(m,-1),1.79f,&a))c.z=groom(wor(g,a)).z;col=add(col,v(L.x*c.x*(1-q),L.y*c.y*(1-q),L.z*c.z*(1-q)));L=mul(L,q);}
  k=refl(k,mul(m,-1));at=sub(at,mul(m,1e-4f));}
 col=add(col,mul(L,.2f));col=mul(col,1.35f);return v(col.x*(1+col.x*.12f)/(1+col.x*.25f),col.y*(1+col.y*.12f)/(1+col.y*.25f),col.z*(1+col.z*.12f)/(1+col.z*.25f));}
static float TONE(V p);static float hs(int x,int y,int z){unsigned h=x*374761393u+y*668265263u+z*2147483647u;h=(h^(h>>13))*1274126177u;return ((h^(h>>16))&0xffff)/65535.f;}
static float noise(V p){int x=floorf(p.x),y=floorf(p.y),z=floorf(p.z);float a=p.x-x,b=p.y-y,c=p.z-z;a=a*a*(3-2*a);b=b*b*(3-2*b);c=c*c*(3-2*c);float r=0;for(int i=0;i<8;i++)r+=hs(x+(i&1),y+(i>>1&1),z+(i>>2))*((i&1)?a:1-a)*((i>>1&1)?b:1-b)*((i>>2)?c:1-c);return r;}
static V gradf(float(*f)(V),V p){float e=.0012;return norm(v(f(v(p.x+e,p.y,p.z))-f(v(p.x-e,p.y,p.z)),f(v(p.x,p.y+e,p.z))-f(v(p.x,p.y-e,p.z)),f(v(p.x,p.y,p.z+e))-f(v(p.x,p.y,p.z-e))));}
static float STEP=.7,FARD=14;static V FLOORN={0,0,1};static float FLOORH=-99;
static V BG0,BG1;
/* ids: 1 gold 2 silver 3 ball 4 gem 5 floor */
static int trace(V o,V d,float*T,V*N,int*ix){float t=1e9;int id=0,bi=-1;
 for(int i=0;i<nS;i++){V q=sub(o,S[i]);float b=dot(q,d);if(b>0)continue;float c=dot(q,q)-SR[i]*SR[i],h=b*b-c;if(h>0){h=-b-sqrtf(h);if(h>.002f&&h<t){t=h;id=3;bi=i;}}}
 V gn=v(0,0,1);for(int i=0;i<nG;i++){float q;V n;if(hitgem(&GM[i],o,d,&q,&n)&&q<t){t=q;id=4;bi=i;gn=n;}}
 if(FLOORH>-90){float s=dot(d,FLOORN);if(s<-1e-4f){float q=(FLOORH-dot(o,FLOORN))/s;if(q>.002f&&q<t){t=q;id=5;}}}
 float s=.004;for(int i=0;i<260&&s<t&&s<FARD;i++){V p=add(o,mul(d,s));float a=G(p),b=M(p),m=fminf(a,b);if(m<.0009f){t=s;id=a<=b?1:2;bi=-1;break;}s+=m*STEP;}
 if(!id)return 0;*T=t;*ix=bi;V p=add(o,mul(d,t));*N=id==3?norm(sub(p,S[bi])):id==4?gn:id==5?FLOORN:gradf(id==1?G:M,p);return id;}
static float shadow(V o,V d){for(int i=0;i<nS;i++){V q=sub(o,S[i]);float b=dot(q,d),c=dot(q,q)-SR[i]*SR[i],h=b*b-c;if(b<0&&h>0&&-b-sqrtf(h)>.004f)return 0;}
 float gs=1;for(int i=0;i<nG;i++){float q;V n;if(hitgem(&GM[i],o,d,&q,&n))gs=.4;}
 float s=.02,k=1;for(int i=0;i<70&&s<4;i++){V p=add(o,mul(d,s));float m=fminf(G(p),M(p));if(m<.0012f)return 0;k=fminf(k,8*m/s);s+=fmaxf(m*.8f,.01f);}return k*gs;}
static float ao(V p,V n){float o=0,w=1;for(int i=1;i<6;i++){float h=.022f*i*i*.7f;V q=add(p,mul(n,h));float d=fminf(G(q),M(q));if(i<4)for(int j=0;j<nS;j++){V e=sub(q,S[j]);float l=dot(e,e),R=SR[j]+h;if(l<R*R){l=sqrtf(l)-SR[j];if(l<d)d=l;}}o+=w*fmaxf(h-d,0);w*=.68f;}return cl(1-2.9f*o,0,1);}
static float rnd(unsigned*s){*s^=*s<<13;*s^=*s>>17;*s^=*s<<5;return (*s>>8)/16777216.f;}
static V GOLD={.50,.53,.58},SILV={.93,.95,.98},FLC={.5,.5,.53};static float HAMMER=.05,PATINA=1;
static V shade(V o,V d,float T,V n,int id,int ix,int depth,unsigned*sd){V p=add(o,mul(d,T));
 if(id==4)return gemcol(&GM[ix],o,d,T,n);
 V L=norm(v(-.62+.14*(rnd(sd)-.5),.62+.14*(rnd(sd)-.5),.62));
 if(id==5){float a=ao(p,n),k=shadow(add(p,mul(n,.004)),L);V r=refl(d,n);float w=noise(mul(p,38))*.05f+noise(mul(p,90))*.04f;float q=(.42f+.62f*k)*(.35f+.65f*a)*(.95f+w);V c=v(FLC.x*q,FLC.y*q,FLC.z*q);return c;}
 int gold=id==1||(id==3&&SM[ix]==1);V c0=gold?GOLD:SILV;if(id==1){float q=TONE(p);c0=add(mul(GOLD,1-q),mul(SILV,q));}float pat=0;
 if(id!=3){float e=.02;V q=mul(p,9),q2=mul(p,34);float a0=noise(q),b0=noise(q2);V b=v((noise(add(q,v(.12,0,0)))-a0)/.12f*HAMMER+(noise(add(q2,v(.12,0,0)))-b0)/.12f*HAMMER*.32f,(noise(add(q,v(0,.12,0)))-a0)/.12f*HAMMER+(noise(add(q2,v(0,.12,0)))-b0)/.12f*HAMMER*.32f,(noise(add(q,v(0,0,.12)))-a0)/.12f*HAMMER+(noise(add(q2,v(0,0,.12)))-b0)/.12f*HAMMER*.32f);n=norm(sub(n,b));(void)e;pat=noise(mul(p,5))*.5f+noise(mul(p,17))*.5f;}
 float c=cl(-dot(d,n),0,1);V r=refl(d,n);float rg=gold?.16:.07;r=norm(add(r,v(rg*(rnd(sd)-.5f),rg*(rnd(sd)-.5f),rg*(rnd(sd)-.5f))));V e;float t;V N;int jx,h=depth?0:trace(add(p,mul(n,.006)),r,&t,&N,&jx);
 if(h)e=mul(shade(add(p,mul(n,.006)),r,t,N,h,jx,1,sd),.9);else e=room(r);
 float a=ao(p,n),k=cl(dot(n,L),0,1);if(k>0&&!depth)k*=.25f+.75f*shadow(add(p,mul(n,.008)),L);float f=powf(1-c,5);V F=v(c0.x+(1-c0.x)*f,c0.y+(1-c0.y)*f,c0.z+(1-c0.z)*f);
 float dirt=PATINA*cl((1-a)*1.5f+(pat-.55f)*.7f,0,.85f);float g=(1-dirt)*(.25f+.75f*a);
 return v(F.x*(e.x*.80f+.20f*k)*g+.012f,F.y*(e.y*.80f+.20f*k)*g+.011f,F.z*(e.z*.80f+.20f*k)*g+.012f);}
static void render(const char*fn,int W,int H,int n,V eye,V at,float half,int solid,float expo){V f=norm(sub(at,eye)),rt=norm(cross(f,v(0,1,0))),up=cross(rt,f);float D=len(sub(at,eye)),asp=(float)H/W;unsigned char*im=malloc(W*H*4);
 #pragma omp parallel for schedule(dynamic,4)
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){V c=v(0,0,0);float al=0;unsigned sd=(y*7919u+x*104729u+1)|1;for(int i=0;i<16;i++)rnd(&sd);
  for(int i=0;i<n*n;i++){float px=((x+(i%n+rnd(&sd))/n)/W*2-1)*half,py=(1-(y+(i/n+rnd(&sd))/n)/H*2)*half*asp;V d=norm(add(mul(f,D),add(mul(rt,px),mul(up,py))));float T;V N;int ix;V o=add(eye,mul(d,D-3.4f));int id=trace(o,d,&T,&N,&ix);
   if(id||solid){V q=id?shade(o,d,T,N,id,ix,0,&sd):BG0;q=mul(q,expo);q=v(q.x/(1+q.x*.3f),q.y/(1+q.y*.3f),q.z/(1+q.z*.3f));c=add(c,v(powf(cl(q.x,0,1),.4545f),powf(cl(q.y,0,1),.4545f),powf(cl(q.z,0,1),.4545f)));al+=1;}}
  unsigned char*o=im+(y*W+x)*4;o[0]=al?c.x/al*255:0;o[1]=al?c.y/al*255:0;o[2]=al?c.z/al*255:0;o[3]=al/(n*n)*255;}
 FILE*F=fopen(fn,"wb");fwrite(im,4,W*H,F);fclose(F);free(im);}
