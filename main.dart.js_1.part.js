((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var E,F,A={
bMI(d,e,f,g,h){var x=null,w=B.bGt(),v=B.bAb("#6B3FA0"),u=B.bAb("#6E6E80"),t=B.bYw(!1,x,x,D.bbU.gagS(),x,x)
w.ac9(new B.F7(t,new A.bqU(v,d,h,f,e,g,u)))
return w},
bCA(d,e,f,g,h){return A.bMI(d,f,g,"Pagamento recebido em "+E.c9(e)+".",h).jz()},
bqU:function bqU(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
a9W:function a9W(d,e){this.a=d
this.b=e},
avm:function avm(){},
avl:function avl(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a1n:function a1n(d,e,f,g,h,i,j){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.b=j
_.a=null},
yP:function yP(){},
acg:function acg(d,e,f){var _=this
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
A.a9W.prototype={}
A.avm.prototype={
j(d){var x,w,v,u=this,t="BorderRadius.only(",s=u.a,r=u.b
if(s===r){x=u.c
x=r===x&&x===u.d}else x=!1
if(x)if(s!==D.nq){r=s.a
w=r===s.b?"BorderRadius.circular("+F.p.a6(r,1)+")":"BorderRadius.all("+s.j(0)+")"}else w=null
else{v=s!==D.nq
s=v?t+("topLeft: "+s.j(0)):t
if(r!==D.nq){if(v)s+=", "
r=s+("topRight: "+r.j(0))
s=r
v=!0}r=u.c
if(r!==D.nq){if(v)s+=", "
r=s+("bottomLeft: "+r.j(0))
s=r
v=!0}r=u.d
if(r!==D.nq){if(v)s+=", "
r=s+("bottomRight: "+r.j(0))
s=r}s+=")"
w=s.charCodeAt(0)==0?s:s}if(w!=null)return w
return"BorderRadius.zero"}}
A.avl.prototype={
aO(d,e){var x,w,v,u,t=this,s=d.b,r=e.a,q=e.b,p=t.c,o=p.b,n=q+o
s.lE(r,n)
p=p.a
s.tp(r,q-0.551784*o+o,r-0.551784*p+p,q,r+p,q)
p=e.c
o=r+p
x=t.d
w=x.a
s.kv(o-w,q)
x=x.b
s.tp(r+0.551784*w+p-w,q,o,q-0.551784*x+x,o,q+x)
x=e.d
w=q+x
v=t.b
u=v.b
s.kv(o,w-u)
v=v.a
s.tp(o,q+0.551784*u+x-u,r+0.551784*v+p-v,w,o-v,w)
v=t.a
o=v.a
s.kv(r+o,w)
v=v.b
s.tp(r-0.551784*o+o,w,r,q+0.551784*v+x-v,r,w-v)
s.kv(r,n)},
Z(d){return this}}
A.a1n.prototype={}
A.yP.prototype={
ij(d){this.ol(d)
this.Ne(d)}}
A.acg.prototype={}
var z=a.updateTypes(["DA(lU)"])
A.bqU.prototype={
$1(d){var x=this,w=null,v=x.a,u=new B.KW(v,2,C.jF),t=new A.a9W(12,12)
t=B.bFv(new B.KT(u,u,u,u),new A.avl(t,t,t,t),w)
u=x.r
return B.byQ(w,new A.a1n(C.oc,C.b6Y,C.CS,C.GS,C.EJ,new B.MK(),E.b([B.qK("RECIBO DE PAGAMENTO",B.B1(w,v,w,w,w,w,w,w,w,C.fB,w,w,18,w,C.ft,w,!0,w,w,w,w),w,w),new B.mw(w,20,w),B.qK("Recebemos de "+x.b+" a quantia de",D.a7y,w,w),new B.mw(w,8,w),B.qK($.aC().P(x.c.a/100),B.B1(w,w,w,w,w,w,w,w,w,C.fB,w,w,26,w,C.ft,w,!0,w,w,w,w),w,w),new B.mw(w,8,w),B.qK("referente \xe0 parcela "+x.d+", com vencimento em "+E.c9(x.e)+".",D.a7y,w,w),new B.mw(w,4,w),B.qK(x.f,B.B1(w,u,w,w,w,w,w,w,w,C.fB,w,w,11,w,w,w,!0,w,w,w,w),w,w),new A.acg(1,C.ahv,new B.mw(0,0,w)),B.qK("Emitido em "+E.c9(new E.W(Date.now(),0,!1)),B.B1(w,u,w,w,w,w,w,w,w,C.fB,w,w,10,w,w,w,!0,w,w,w,w),w,w)],y.a)),w,t,D.agS)},
$S:z+0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.bqU,E.mX)
w(E.A,[A.a9W,A.avm])
x(A.avl,A.avm)
x(A.a1n,B.MJ)
x(A.yP,B.QP)
x(A.acg,A.yP)})()
E.aqN(b.typeUniverse,JSON.parse('{"a1n":{"fK":[],"f4":[]},"yP":{"fK":[],"f4":[]},"acg":{"yP":[],"fK":[],"f4":[]}}'))
var y={a:E.aj("y<f4>")};(function constants(){D.agS=new B.oi(24,24,24,24)
D.bbU=new E.vY(419.5275590551181,595.275590551181,56.69291338582677,56.69291338582677,56.69291338582677,56.69291338582677)
D.nq=new A.a9W(0,0)
D.a7y=new B.wI(!0,null,null,null,null,null,C.fB,12,null,null,null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["NdEQkxpegb+RvB5Qfj6iHItpipU="]=a.current})($__dart_deferred_initializers__);