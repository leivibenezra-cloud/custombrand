#!/bin/sh
# Miniaturas de ideas recortadas de escenas conceptuales que ya están en el sitio (hace falta ImageMagick).
# Uso, desde sitio/: sh herramientas/recortar.sh
cd public/assets/campana || exit 1
r() { convert "$1.jpg" -crop "$3" +repage -resize '900x1125!' -quality 82 -interlace Plane "p-$2.jpg"; convert "$1.jpg" -crop "$3" +repage -resize '480x600!' -quality 80 "p-$2-s.jpg"; }
r accesorios bo01 598x748+240+20
r accesorios bo02 545x681+782+18
r accesorios es01 336x420+1195+380
r col-sobremesa es14 450x562+30+150
r col-sobremesa es15 430x538+130+0
r col-sobremesa es03 400x500+785+220
r col-sobremesa es16 340x425+435+330
r col-turno-noche tr01 520x650+500+60
r col-primer-dia ki08 752x940+400+0
r col-primer-dia es05 400x500+520+155
r mesa-merch es07 380x475+1095+389
r mesa-merch hi01 370x462+350+400
r col-prueba-de-sonido es08 380x475+850+330
