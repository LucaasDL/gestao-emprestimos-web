((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var E,F,A={
bSX(d,e,f,g,h){var x=null,w=B.bME(),v=B.bGd("#6B3FA0"),u=B.bGd("#6E6E80"),t=B.c42(!1,x,x,D.bds.gai1(),x,x)
w.adc(new B.G2(t,new A.bvQ(v,d,h,f,e,g,u)))
return w},
bIB(d,e,f,g,h){return A.bSX(d,f,g,"Pagamento recebido em "+E.c4(e)+".",h).jK()},
bvQ:function bvQ(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
abg:function abg(d,e){this.a=d
this.b=e},
axa:function axa(){},
ax9:function ax9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a2K:function a2K(d,e,f,g,h,i,j){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.b=j
_.a=null},
zp:function zp(){},
adD:function adD(d,e,f){var _=this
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
A.abg.prototype={}
A.axa.prototype={
j(d){var x,w,v,u=this,t="BorderRadius.only(",s=u.a,r=u.b
if(s===r){x=u.c
x=r===x&&x===u.d}else x=!1
if(x)if(s!==D.ny){r=s.a
w=r===s.b?"BorderRadius.circular("+F.p.a4(r,1)+")":"BorderRadius.all("+s.j(0)+")"}else w=null
else{v=s!==D.ny
s=v?t+("topLeft: "+s.j(0)):t
if(r!==D.ny){if(v)s+=", "
r=s+("topRight: "+r.j(0))
s=r
v=!0}r=u.c
if(r!==D.ny){if(v)s+=", "
r=s+("bottomLeft: "+r.j(0))
s=r
v=!0}r=u.d
if(r!==D.ny){if(v)s+=", "
r=s+("bottomRight: "+r.j(0))
s=r}s+=")"
w=s.charCodeAt(0)==0?s:s}if(w!=null)return w
return"BorderRadius.zero"}}
A.ax9.prototype={
aP(d,e){var x,w,v,u,t=this,s=d.b,r=e.a,q=e.b,p=t.c,o=p.b,n=q+o
s.lN(r,n)
p=p.a
s.tB(r,q-0.551784*o+o,r-0.551784*p+p,q,r+p,q)
p=e.c
o=r+p
x=t.d
w=x.a
s.kD(o-w,q)
x=x.b
s.tB(r+0.551784*w+p-w,q,o,q-0.551784*x+x,o,q+x)
x=e.d
w=q+x
v=t.b
u=v.b
s.kD(o,w-u)
v=v.a
s.tB(o,q+0.551784*u+x-u,r+0.551784*v+p-v,w,o-v,w)
v=t.a
o=v.a
s.kD(r+o,w)
v=v.b
s.tB(r-0.551784*o+o,w,r,q+0.551784*v+x-v,r,w-v)
s.kD(r,n)},
a1(d){return this}}
A.a2K.prototype={}
A.zp.prototype={
is(d){this.oB(d)
this.NZ(d)}}
A.adD.prototype={}
var z=a.updateTypes(["Em(mb)"])
A.bvQ.prototype={
$1(d){var x=this,w=null,v=x.a,u=new B.M6(v,2,C.jR),t=new A.abg(12,12)
t=B.bLC(new B.M3(u,u,u,u),new A.ax9(t,t,t,t),w)
u=x.r
return B.bEQ(w,new A.a2K(C.ol,C.b8y,C.Dc,C.Hi,C.F6,new B.NX(),E.a([B.rb("RECIBO DE PAGAMENTO",B.BA(w,v,w,w,w,w,w,w,w,C.fG,w,w,18,w,C.fy,w,!0,w,w,w,w),w,w),new B.mO(w,20,w),B.rb("Recebemos de "+x.b+" a quantia de",D.a87,w,w),new B.mO(w,8,w),B.rb($.as().G(x.c.a/100),B.BA(w,w,w,w,w,w,w,w,w,C.fG,w,w,26,w,C.fy,w,!0,w,w,w,w),w,w),new B.mO(w,8,w),B.rb("referente \xe0 parcela "+x.d+", com vencimento em "+E.c4(x.e)+".",D.a87,w,w),new B.mO(w,4,w),B.rb(x.f,B.BA(w,u,w,w,w,w,w,w,w,C.fG,w,w,11,w,w,w,!0,w,w,w,w),w,w),new A.adD(1,C.ail,new B.mO(0,0,w)),B.rb("Emitido em "+E.c4(new E.T(Date.now(),0,!1)),B.BA(w,u,w,w,w,w,w,w,w,C.fG,w,w,10,w,w,w,!0,w,w,w,w),w,w)],y.a)),w,t,D.ahE)},
$S:z+0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.bvQ,E.ni)
w(E.A,[A.abg,A.axa])
x(A.ax9,A.axa)
x(A.a2K,B.NW)
x(A.zp,B.RY)
x(A.adD,A.zp)})()
E.asv(b.typeUniverse,JSON.parse('{"a2K":{"fY":[],"fg":[]},"zp":{"fY":[],"fg":[]},"adD":{"zp":[],"fY":[],"fg":[]}}'))
var y={a:E.am("y<fg>")};(function constants(){D.ahE=new B.oK(24,24,24,24)
D.bds=new E.wq(419.5275590551181,595.275590551181,56.69291338582677,56.69291338582677,56.69291338582677,56.69291338582677)
D.ny=new A.abg(0,0)
D.a87=new B.xd(!0,null,null,null,null,null,C.fG,12,null,null,null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["v62GeypgcXK9pOSrMyqLiMKjkOM="]=a.current})($__dart_deferred_initializers__);