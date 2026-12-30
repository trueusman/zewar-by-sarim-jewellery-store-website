/* one loose stone turning once around: a strip of N pictures.  ./stone colour size N out.rgba */
#include "base.h"
#include "engine.h"
static float G(V p){return 1;}static float M(V p){return 1;}static float TONE(V p){return 0;}
int main(int c,char**a){cuts();V col[5]={{1.9,.95,.1},{.08,2.3,1.9},{1.9,.22,.95},{.6,1.7,.14},{.02,.30,2.0}};int k=atoi(a[1]),S=atoi(a[2]),N=atoi(a[3]);unsigned char*im=calloc(S*N*S,4);const float B=1.25f;
 #pragma omp parallel for
 for(int f=0;f<N;f++){float an=2*M_PI*f/N;V n=v(sinf(an),0,cosf(an));Gem g={v(0,0,0),n,v(cosf(an),0,-sinf(an)),v(0,1,0),1,col[k],k};
  for(int y=0;y<S;y++)for(int x=0;x<S;x++){V q=v(0,0,0);int al=0;for(int i=0;i<16;i++){V o=v(((x+(i%4+.5f)/4)/S*2-1)*B,(1-(y+(i/4+.5f)/4)/S*2)*B,3),d=v(0,0,-1),m;float t;if(!hitgem(&g,o,d,&t,&m))continue;V e=mul(gemcol(&g,o,d,t,m),1.05f);e=v(e.x/(1+e.x*.3f),e.y/(1+e.y*.3f),e.z/(1+e.z*.3f));q=add(q,v(powf(cl(e.x,0,1),.4545f),powf(cl(e.y,0,1),.4545f),powf(cl(e.z,0,1),.4545f)));al++;}
   unsigned char*o=im+(y*S*N+f*S+x)*4;if(al){o[0]=q.x/al*255;o[1]=q.y/al*255;o[2]=q.z/al*255;o[3]=al*255/16;}}}
 FILE*F=fopen(a[4],"wb");fwrite(im,4,S*N*S,F);fclose(F);return 0;}
