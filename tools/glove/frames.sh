# makes every picture of The Snap Edit:  bash frames.sh ../../public/images/snap
O=${1:?folder}; mkdir -p $O/s
i=0; for n in blue red green purple yellow; do ./stone $i 240 24 x.rgba; magick -size 5760x240 -depth 8 rgba:x.rgba -quality 80 $O/$n.webp; i=$((i+1)); done; rm x.rgba
one(){ magick -size 880x1240 -depth 8 rgba:$1.rgba -resize 704x -quality 80 $O/$1.webp; magick -size 880x1240 -depth 8 rgba:$1.rgba -resize 380x -quality 78 $O/s/$1.webp; rm $1.rgba; }
EMPTY=1 ./glove 0 880 1240 2 0 5 2.02 0 -.26 empty.rgba > pos.txt; one empty
for k in $(seq 0 39); do set -- $(python3 -c "s=$k/39;print(s,-50*s,5+4*s)"); ./glove $1 880 1240 2 $2 $3 2.02 0 -.26 hand$k.rgba >/dev/null; one hand$k; done
