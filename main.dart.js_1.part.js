((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var E,F,A={
bQV(d,e,f,g,h){var x=null,w=B.bKE(),v=B.bEk("#6B3FA0"),u=B.bEk("#6E6E80"),t=B.c1P(!1,x,x,D.bd6.gahw(),x,x)
w.acK(new B.FG(t,new A.buv(v,d,h,f,e,g,u)))
return w},
bGG(d,e,f,g,h){return A.bQV(d,f,g,"Pagamento recebido em "+E.c4(e)+".",h).jG()},
buv:function buv(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
aaN:function aaN(d,e){this.a=d
this.b=e},
awz:function awz(){},
awy:function awy(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a2g:function a2g(d,e,f,g,h,i,j){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.b=j
_.a=null},
ze:function ze(){},
ad7:function ad7(d,e,f){var _=this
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
A.aaN.prototype={}
A.awz.prototype={
j(d){var x,w,v,u=this,t="BorderRadius.only(",s=u.a,r=u.b
if(s===r){x=u.c
x=r===x&&x===u.d}else x=!1
if(x)if(s!==D.nx){r=s.a
w=r===s.b?"BorderRadius.circular("+F.p.a6(r,1)+")":"BorderRadius.all("+s.j(0)+")"}else w=null
else{v=s!==D.nx
s=v?t+("topLeft: "+s.j(0)):t
if(r!==D.nx){if(v)s+=", "
r=s+("topRight: "+r.j(0))
s=r
v=!0}r=u.c
if(r!==D.nx){if(v)s+=", "
r=s+("bottomLeft: "+r.j(0))
s=r
v=!0}r=u.d
if(r!==D.nx){if(v)s+=", "
r=s+("bottomRight: "+r.j(0))
s=r}s+=")"
w=s.charCodeAt(0)==0?s:s}if(w!=null)return w
return"BorderRadius.zero"}}
A.awy.prototype={
aQ(d,e){var x,w,v,u,t=this,s=d.b,r=e.a,q=e.b,p=t.c,o=p.b,n=q+o
s.lJ(r,n)
p=p.a
s.tx(r,q-0.551784*o+o,r-0.551784*p+p,q,r+p,q)
p=e.c
o=r+p
x=t.d
w=x.a
s.kB(o-w,q)
x=x.b
s.tx(r+0.551784*w+p-w,q,o,q-0.551784*x+x,o,q+x)
x=e.d
w=q+x
v=t.b
u=v.b
s.kB(o,w-u)
v=v.a
s.tx(o,q+0.551784*u+x-u,r+0.551784*v+p-v,w,o-v,w)
v=t.a
o=v.a
s.kB(r+o,w)
v=v.b
s.tx(r-0.551784*o+o,w,r,q+0.551784*v+x-v,r,w-v)
s.kB(r,n)},
a3(d){return this}}
A.a2g.prototype={}
A.ze.prototype={
ip(d){this.ot(d)
this.NG(d)}}
A.ad7.prototype={}
var z=a.updateTypes(["E5(m8)"])
A.buv.prototype={
$1(d){var x=this,w=null,v=x.a,u=new B.LB(v,2,C.jQ),t=new A.aaN(12,12)
t=B.bJD(new B.Ly(u,u,u,u),new A.awy(t,t,t,t),w)
u=x.r
return B.bCY(w,new A.a2g(C.ok,C.b8b,C.D5,C.H9,C.EZ,new B.Nr(),E.b([B.r1("RECIBO DE PAGAMENTO",B.Bp(w,v,w,w,w,w,w,w,w,C.fE,w,w,18,w,C.fw,w,!0,w,w,w,w),w,w),new B.mL(w,20,w),B.r1("Recebemos de "+x.b+" a quantia de",D.a81,w,w),new B.mL(w,8,w),B.r1($.av().G(x.c.a/100),B.Bp(w,w,w,w,w,w,w,w,w,C.fE,w,w,26,w,C.fw,w,!0,w,w,w,w),w,w),new B.mL(w,8,w),B.r1("referente \xe0 parcela "+x.d+", com vencimento em "+E.c4(x.e)+".",D.a81,w,w),new B.mL(w,4,w),B.r1(x.f,B.Bp(w,u,w,w,w,w,w,w,w,C.fE,w,w,11,w,w,w,!0,w,w,w,w),w,w),new A.ad7(1,C.ai6,new B.mL(0,0,w)),B.r1("Emitido em "+E.c4(new E.U(Date.now(),0,!1)),B.Bp(w,u,w,w,w,w,w,w,w,C.fE,w,w,10,w,w,w,!0,w,w,w,w),w,w)],y.a)),w,t,D.ahq)},
$S:z+0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.buv,E.nd)
w(E.B,[A.aaN,A.awz])
x(A.awy,A.awz)
x(A.a2g,B.Nq)
x(A.ze,B.Rx)
x(A.ad7,A.ze)})()
E.arW(b.typeUniverse,JSON.parse('{"a2g":{"fX":[],"fd":[]},"ze":{"fX":[],"fd":[]},"ad7":{"ze":[],"fX":[],"fd":[]}}'))
var y={a:E.ak("y<fd>")};(function constants(){D.ahq=new B.oA(24,24,24,24)
D.bd6=new E.wi(419.5275590551181,595.275590551181,56.69291338582677,56.69291338582677,56.69291338582677,56.69291338582677)
D.nx=new A.aaN(0,0)
D.a81=new B.x3(!0,null,null,null,null,null,C.fE,12,null,null,null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["Uk9ftPOEtJ4DihzFlssM9nps+ks="]=a.current})($__dart_deferred_initializers__);