#!/bin/bash
# «Darslar» javoni rasmlari: bash tools/dars/kroyxat.sh — komiks muqovalari (c<n>), mashq rasmchalari (mt), Vera (vr). Hammasi dars rasmlaridan kesiladi.
cd "$(dirname "$0")/../../fronted/dars" || exit 1; T=$(mktemp -d)
c(){ convert $1 -crop $2 +repage -resize 400x480! -quality 82 -define webp:method=6 c$3.v1.webp; }
c 1.v1.webp 475x570+135+40 1; c 2.v1.webp 540x648+1130+215 2; c 3.v1.webp 550x660+80+0 3; c 4.v1.webp 600x720+128+40 4; c 5.v2.webp 620x744+80+40 5; c 6.v1.webp 540x648+90+17 6; c 7.v1.webp 758x910+972+20 7; c 8.v1.webp 775x930+965+0 8
t(){ convert $1 -crop $2 +repage -resize 168x168! $T/$3.png; }
t 1.v1.webp 230x230+290+170 v; t 2.v1.webp 420x420+75+385 f; t 2.v1.webp 400x400+310+0 m; t 3.v1.webp 400x400+190+40 s; t 4.v1.webp 340x340+725+560 d; t 5.v2.webp 380x380+170+70 o; t 6.v1.webp 370x370+185+90 k; t 7i1a.v1.webp 330x330+130+390 z; t 8s.v1.webp 400x400+1190+790 t; t 7.v1.webp 370x370+430+435 q; t 8s.v1.webp 250x250+975+630 x; t 8s.v1.webp 230x230+535+690 y
convert $T/{v,f,m,s,d,o,k,z,t,q,x,y}.png +append -quality 84 -define webp:method=6 mt.v1.webp; rm -r "$T"
