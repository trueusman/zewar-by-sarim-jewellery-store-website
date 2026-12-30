#include "base.h"
#include "engine.h"
static V J[5][4],NR[5][3];static float R[5][4]={{.27,.225,.20,.15},{.215,.19,.17,.13},{.222,.196,.175,.135},{.212,.186,.164,.126},{.19,.162,.142,.112}};
static V KC[4],KN[4],MC,MN,MX,MY;static float KR=.180,CR=.245;static int CUTOF[4]={0,1,2,3};
static float mixf(float a,float b,float t){return a+(b-a)*t;}static V mixv(V a,V b,float t){return add(mul(a,1-t),mul(b,t));}
static void pose(float t){float bx[5]={0,-.63,-.19,.26,.67},by[5]={0,.60,.76,.68,.42},bz[5]={0,.0,.05,.03,-.05},an[5]={0,-9,-2,6,16},L[5]={0,1.42,1.6,1.46,1.14};
 float op[3]={6,10,14},sn[5][3]={{0},{8,24,16},{50,58,30},{74,88,50},{80,92,52}};
 for(int f=1;f<5;f++){float a=mixf(an[f],an[f]*.35f,t)*M_PI/180,seg[3]={.46,.3,.24},th=0;V u=v(sinf(a),cosf(a),0),z=v(0,0,1),p=v(bx[f],by[f],bz[f]);J[f][0]=p;
  for(int s=0;s<3;s++){th+=mixf(op[s],sn[f][s],t)*M_PI/180;V d=add(mul(u,cosf(th)),mul(z,-sinf(th)));NR[f][s]=add(mul(z,cosf(th)),mul(u,sinf(th)));p=add(p,mul(d,L[f]*seg[s]));J[f][s+1]=p;}}
 V o[4]={v(-.46,-.80,.0),v(-.95,-.27,.08),v(-1.29,.2,.07),v(-1.46,.62,.0)};V tip=add(add(J[2][3],mul(NR[2][2],-.29)),mul(norm(sub(J[2][3],J[2][2])),-.03));V q[4];q[0]=v(-.42,-.74,-.12);q[1]=v(-.74,-.22,-.52);V m=mixv(q[1],tip,.52);q[2]=add(m,v(-.17,-.12,-.02));q[3]=tip;
 for(int i=0;i<4;i++)J[0][i]=mixv(o[i],q[i],t);for(int s=0;s<3;s++){V d=norm(sub(J[0][s+1],J[0][s]));V z=mixv(v(-.15,0,1),v(-.8,.2,.5),t);NR[0][s]=norm(sub(z,mul(d,dot(z,d))));}}
static float fr(float x){return x-floorf(x);}
/* a finger piece made of overlapping plates */
static float lame(V p,V a,V b,float r1,float r2,int n,float ph){V pa=sub(p,a),ba=sub(b,a);float l=len(ba),hh=dot(pa,ba)/(l*l),h=cl(hh,0,1);float r=len(sub(pa,mul(ba,h)));float base=r1+(r2-r1)*h;if(r>base+.35f)return r-base-.1f;
 float f=fr(h*n+ph);float d=.012f+.030f*(1-f);d-=.013f*ss(.05,.02,fabsf(f-.16f));d*=1-ss(.97,1.,f)*.0f;return r-base-d;}
static float fingerG(V p,int f){V c=J[f][1];V q=sub(p,c);if(dot(q,q)>2.2f)return len(q)-1.1f;float d=lame(p,J[f][0],J[f][1],R[f][0],R[f][1],3,0);d=fminf(d,lame(p,J[f][1],J[f][2],R[f][1],R[f][2],2,0));d=fminf(d,lame(p,J[f][2],J[f][3],R[f][2],R[f][3],1,0));
 for(int s=1;s<3;s++){V k=add(J[f][s],mul(NR[f][s],R[f][s]*.17f));V e=sub(p,k);d=smin(d,len(e)-R[f][s]*.90f,.07f);}
 return d;}
static float palm(V p){float d=1e9;for(int f=1;f<5;f++)d=smin(d,cap(p,v(-.29+.185*(f-1),-1.02,-.05),v(J[f][0].x,J[f][0].y-.06f,J[f][0].z),.33,R[f][0]+.05),.2);
 d=smin(d,cap(p,v(0,-.75,-.16),v(.02,.2,-.16),.46,.46),.25);d=smin(d,cap(p,v(-.30,-.85,-.08),J[0][1],.36,.25),.22);return d;}
static float cuffR(float y){float t=cl((-1.05f-y)/1.35f,0,1);return .50f+.30f*t*t+.05f*t;}
static float G(V p){float b=palm(p);if(b<.4f){float s=(p.y+.16f*fabsf(p.x-.03f)*1.6f+1.4f)*2.05f,f=fr(s);float k=ss(.75,.55,p.y)*1.f;(void)k;b-=.010f+.050f*(1-f);b+=.013f*ss(.05,.02,fabsf(f-.14f));}
 float d=b*.85f;for(int f=0;f<5;f++)d=fminf(d,fingerG(p,f)*.85f);
 /* cuff */ if(p.y<-.7f){V q=v(p.x-.02f,0,(p.z+.08f)*1.18f);float r=len(q),y=p.y;float a=atan2f(q.z,q.x);float w=cuffR(y);float u=(-1.05f-y)/1.35f;float pan=0;float ff=fr(a/(2*M_PI)*14);pan=-.020f*ss(.08,.0,fminf(ff,1-ff))*ss(.22,.27,u)*ss(.86,.80,u);
  float c=(r-w-pan);c=smax(c,fabsf(y+1.72f)-.67f,.03f);c=fminf(c,smax(fabsf(r-w-.02f)-.05f,fabsf(y+1.12f)-.055f,.03f));c=fminf(c,smax(r-w-.055f,fabsf(y+2.32f)-.075f,.04f));d=fminf(d,c*.8f);}
 return d;}
static float TONE(V p){float q=0;if(p.y<-.95f){float y=p.y;q=fmaxf(ss(.075,.06,fabsf(y+1.12f)),ss(-2.225,-2.24,y));}
 else{float s=(p.y+.16f*fabsf(p.x-.03f)*1.6f+1.4f)*2.05f,f=fr(s);if(palm(p)<.075f)q=ss(.15,.13,f);}
 for(int f=0;f<5;f++)for(int s=1;s<3;s++){V a=J[f][s],d=norm(sub(J[f][s+(s<3)],a));float h=dot(sub(p,a),d),l=len(sub(sub(p,a),mul(d,h)));if(l<R[f][s]+.12f&&h>.0f)q=fmaxf(q,ss(.05,.035,fabsf(h-.035f)));}return q;}
static float bez(V p,V c,V n,float R0,int k){V q=sub(p,c);if(dot(q,q)>.6f)return len(q)-.45f;V U=norm(cross(v(0,1,0),n)),Wv=cross(n,U);float h=dot(q,n),r=R0*(1+outline(k,dot(q,U)/R0,dot(q,Wv)/R0));float o=smax(r-(R0+.045f+.06f*cl(-h,0,.2f)),fabsf(h+.07f)-.115f,.025f);float cup=fmaxf(r-(R0-.006f),-(h+.09f));float groove=len(v(r-(R0+.05f),h+.02f,0))-.014f;o=smax(o,-groove,.008f);return smax(o,-cup,.012f);}
static float star(V p){V q=sub(p,MC);if(dot(q,q)>1.f)return len(q)-.7f;float x=dot(q,MX),y=dot(q,MY),h=dot(q,MN)+.03f*0;float s=.335,k=.70710678f,X=(x+y)*k,Y=(x-y)*k;float a=fabsf(fmaxf(fabsf(x),fabsf(y))-s)-.024f,b=fabsf(fmaxf(fabsf(X),fabsf(Y))-s)-.024f;float fl=.35f*(x*x+y*y);return smax(fminf(a,b),fabsf(h+fl)-.045f,.018f)*.8f;}
static float M(V p){float d=1e9;for(int i=0;i<4;i++)d=fminf(d,bez(p,KC[i],KN[i],KR,CUTOF[i]));d=fminf(d,bez(p,MC,MN,CR,4));d=fminf(d,star(p));return d;}
static float surf(V o,V n){float s=0;for(int i=0;i<200;i++){float m=G(add(o,mul(n,-s)));if(m<.001f)break;s+=m*.7f;}return s;}
static float rim(int k,float a){float r=.6f;while(outline(k,r*cosf(a),r*sinf(a))<.04f)r+=.01f;return r;}
int main(int c,char**a){float t=atof(a[1]);int W=atoi(a[2]),H=atoi(a[3]),n=atoi(a[4]);float yaw=atof(a[5])*M_PI/180,pit=atof(a[6])*M_PI/180;cuts();pose(t);
 V col[5]={v(1.9,.95,.1),v(.08,2.3,1.9),v(1.9,.22,.95),v(.6,1.7,.14),v(.02,.30,2.0)};
 for(int i=0;i<4;i++){V u=v(0,.30,1);u.x=(i-1.5f)*.10f;u=norm(u);V b=add(J[i+1][0],v(0,-.02,0));V o=add(b,mul(u,1.2));float s=surf(o,u);KC[i]=add(o,mul(u,-s+.075f));KN[i]=u;gem(add(KC[i],mul(u,-.035)),u,KR,col[i],CUTOF[i]);for(int k=0;k<4;k++){V e=norm(cross(u,v(0,1,0))),g=cross(u,e);float q=M_PI/4+k*M_PI/2;ball(add(KC[i],add(mul(u,.035),mul(add(mul(e,cosf(q)),mul(g,sinf(q))),KR*rim(CUTOF[i],q)))),.024,2);}}
 MN=norm(v(0,.02,1));V o=v(0,-.33,1.5);float s=surf(o,MN);MC=add(o,mul(MN,-s+.10f));MX=norm(cross(v(0,1,0),MN));MY=cross(MN,MX);gem(add(MC,mul(MN,-.04)),MN,CR,col[4],4);
 for(int k=0;k<8;k++){float q=M_PI/8+k*M_PI/4;ball(add(MC,add(mul(MN,.035),mul(add(mul(MX,cosf(q)),mul(MY,sinf(q))),CR*rim(4,q)))),.022,2);}
 for(int i=0;i<72;i++){float q=2*M_PI*i/72,w=cuffR(-2.18)+.012;ball(v(.02+w*cosf(q),-2.18,-.08+w*sinf(q)/1.18f),.027,2);w=cuffR(-1.23)+.01;if(i%6!=5)ball(v(.02+w*cosf(q),-1.235,-.08+w*sinf(q)/1.18f),.020,2);}
 float half=atof(a[7]);V at=v(atof(a[8]),atof(a[9]),t*-.25f);V e=add(at,mul(v(sinf(yaw)*cosf(pit),sinf(pit),cosf(yaw)*cosf(pit)),11));
 {V f=norm(sub(at,e)),rt=norm(cross(f,v(0,1,0))),up=cross(rt,f);for(int i=0;i<nG;i++){V q=sub(GM[i].c,e);float z=dot(q,f)/11;printf("%.4f %.4f %.4f\n",.5f+dot(q,rt)/z/half/2,.5f-dot(q,up)/z/(half*H/W)/2,GM[i].s/z/half/2);}}
 if(getenv("EMPTY"))nG=0;render(a[10],W,H,n,e,at,half,0,1.05);return 0;}
