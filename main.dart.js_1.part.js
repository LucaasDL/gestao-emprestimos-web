((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var E,F,A={
bRh(d,e,f,g,h){var x=null,w=B.bL1(),v=B.bEI("#6B3FA0"),u=B.bEI("#6E6E80"),t=B.c2f(!1,x,x,D.bd7.gahC(),x,x)
w.acP(new B.FL(t,new A.buP(v,d,h,f,e,g,u)))
return w},
bH2(d,e,f,g,h){return A.bRh(d,f,g,"Pagamento recebido em "+E.c4(e)+".",h).jH()},
buP:function buP(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
aaQ:function aaQ(d,e){this.a=d
this.b=e},
awE:function awE(){},
awD:function awD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a2i:function a2i(d,e,f,g,h,i,j){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.b=j
_.a=null},
ze:function ze(){},
ada:function ada(d,e,f){var _=this
_.d=d
_.e=e
_.b=f
_.a=null}},D,B,C
E=c[0]
F=c[2]
A=a.updateHolder(c[5],A)
D=c[11]
B=c[7]
C=c[9]
A.aaQ.prototype={}
A.awE.prototype={
j(d){var x,w,v,u=this,t="BorderRadius.only(",s=u.a,r=u.b
if(s===r){x=u.c
x=r===x&&x===u.d}else x=!1
if(x)if(s!==D.nw){r=s.a
w=r===s.b?"BorderRadius.circular("+F.p.a4(r,1)+")":"BorderRadius.all("+s.j(0)+")"}else w=null
else{v=s!==D.nw
s=v?t+("topLeft: "+s.j(0)):t
if(r!==D.nw){if(v)s+=", "
r=s+("topRight: "+r.j(0))
s=r
v=!0}r=u.c
if(r!==D.nw){if(v)s+=", "
r=s+("bottomLeft: "+r.j(0))
s=r
v=!0}r=u.d
if(r!==D.nw){if(v)s+=", "
r=s+("bottomRight: "+r.j(0))
s=r}s+=")"
w=s.charCodeAt(0)==0?s:s}if(w!=null)return w
return"BorderRadius.zero"}}
A.awD.prototype={
aQ(d,e){var x,w,v,u,t=this,s=d.b,r=e.a,q=e.b,p=t.c,o=p.b,n=q+o
s.lK(r,n)
p=p.a
s.tx(r,q-0.551784*o+o,r-0.551784*p+p,q,r+p,q)
p=e.c
o=r+p
x=t.d
w=x.a
s.kC(o-w,q)
x=x.b
s.tx(r+0.551784*w+p-w,q,o,q-0.551784*x+x,o,q+x)
x=e.d
w=q+x
v=t.b
u=v.b
s.kC(o,w-u)
v=v.a
s.tx(o,q+0.551784*u+x-u,r+0.551784*v+p-v,w,o-v,w)
v=t.a
o=v.a
s.kC(r+o,w)
v=v.b
s.tx(r-0.551784*o+o,w,r,q+0.551784*v+x-v,r,w-v)
s.kC(r,n)},
a1(d){return this}}
A.a2i.prototype={}
A.ze.prototype={
ir(d){this.ov(d)
this.NJ(d)}}
A.ada.prototype={}
var z=a.updateTypes(["Ea(m7)"])
A.buP.prototype={
$1(d){var x=this,w=null,v=x.a,u=new B.LE(v,2,C.jO),t=new A.aaQ(12,12)
t=B.bK_(new B.LB(u,u,u,u),new A.awD(t,t,t,t),w)
u=x.r
return B.bDk(w,new A.a2i(C.oj,C.b8d,C.D5,C.H9,C.EZ,new B.Nu(),E.a([B.r2("RECIBO DE PAGAMENTO",B.Bq(w,v,w,w,w,w,w,w,w,C.fE,w,w,18,w,C.fw,w,!0,w,w,w,w),w,w),new B.mJ(w,20,w),B.r2("Recebemos de "+x.b+" a quantia de",D.a80,w,w),new B.mJ(w,8,w),B.r2($.av().G(x.c.a/100),B.Bq(w,w,w,w,w,w,w,w,w,C.fE,w,w,26,w,C.fw,w,!0,w,w,w,w),w,w),new B.mJ(w,8,w),B.r2("referente \xe0 parcela "+x.d+", com vencimento em "+E.c4(x.e)+".",D.a80,w,w),new B.mJ(w,4,w),B.r2(x.f,B.Bq(w,u,w,w,w,w,w,w,w,C.fE,w,w,11,w,w,w,!0,w,w,w,w),w,w),new A.ada(1,C.ai5,new B.mJ(0,0,w)),B.r2("Emitido em "+E.c4(new E.U(Date.now(),0,!1)),B.Bq(w,u,w,w,w,w,w,w,w,C.fE,w,w,10,w,w,w,!0,w,w,w,w),w,w)],y.a)),w,t,D.ahp)},
$S:z+0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.buP,E.nc)
w(E.A,[A.aaQ,A.awE])
x(A.awD,A.awE)
x(A.a2i,B.Nt)
x(A.ze,B.Rz)
x(A.ada,A.ze)})()
E.arZ(b.typeUniverse,JSON.parse('{"a2i":{"fV":[],"fd":[]},"ze":{"fV":[],"fd":[]},"ada":{"ze":[],"fV":[],"fd":[]}}'))
var y={a:E.ak("y<fd>")};(function constants(){D.ahp=new B.oA(24,24,24,24)
D.bd7=new E.wh(419.5275590551181,595.275590551181,56.69291338582677,56.69291338582677,56.69291338582677,56.69291338582677)
D.nw=new A.aaQ(0,0)
D.a80=new B.x2(!0,null,null,null,null,null,C.fE,12,null,null,null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["7Tile7uDQBJooMGmBPWpHF0bzJI="]=a.current})($__dart_deferred_initializers__);