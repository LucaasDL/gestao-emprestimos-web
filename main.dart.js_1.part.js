((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var E,F,A={
bQF(d,e,f,g,h){var x=null,w=B.bKo(),v=B.bE3("#6B3FA0"),u=B.bE3("#6E6E80"),t=B.c1y(!1,x,x,D.bd2.gahr(),x,x)
w.acG(new B.FE(t,new A.buf(v,d,h,f,e,g,u)))
return w},
bGr(d,e,f,g,h){return A.bQF(d,f,g,"Pagamento recebido em "+E.c9(e)+".",h).jE()},
buf:function buf(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
aaL:function aaL(d,e){this.a=d
this.b=e},
awv:function awv(){},
awu:function awu(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a2d:function a2d(d,e,f,g,h,i,j){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.b=j
_.a=null},
zb:function zb(){},
ad5:function ad5(d,e,f){var _=this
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
A.aaL.prototype={}
A.awv.prototype={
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
A.awu.prototype={
aQ(d,e){var x,w,v,u,t=this,s=d.b,r=e.a,q=e.b,p=t.c,o=p.b,n=q+o
s.lI(r,n)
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
a1(d){return this}}
A.a2d.prototype={}
A.zb.prototype={
ip(d){this.oq(d)
this.NB(d)}}
A.ad5.prototype={}
var z=a.updateTypes(["E3(m5)"])
A.buf.prototype={
$1(d){var x=this,w=null,v=x.a,u=new B.Lz(v,2,C.jP),t=new A.aaL(12,12)
t=B.bJn(new B.Lw(u,u,u,u),new A.awu(t,t,t,t),w)
u=x.r
return B.bCH(w,new A.a2d(C.oj,C.b87,C.D4,C.H8,C.EY,new B.Np(),E.b([B.r0("RECIBO DE PAGAMENTO",B.Bo(w,v,w,w,w,w,w,w,w,C.fE,w,w,18,w,C.fw,w,!0,w,w,w,w),w,w),new B.mI(w,20,w),B.r0("Recebemos de "+x.b+" a quantia de",D.a80,w,w),new B.mI(w,8,w),B.r0($.av().I(x.c.a/100),B.Bo(w,w,w,w,w,w,w,w,w,C.fE,w,w,26,w,C.fw,w,!0,w,w,w,w),w,w),new B.mI(w,8,w),B.r0("referente \xe0 parcela "+x.d+", com vencimento em "+E.c9(x.e)+".",D.a80,w,w),new B.mI(w,4,w),B.r0(x.f,B.Bo(w,u,w,w,w,w,w,w,w,C.fE,w,w,11,w,w,w,!0,w,w,w,w),w,w),new A.ad5(1,C.ai5,new B.mI(0,0,w)),B.r0("Emitido em "+E.c9(new E.V(Date.now(),0,!1)),B.Bo(w,u,w,w,w,w,w,w,w,C.fE,w,w,10,w,w,w,!0,w,w,w,w),w,w)],y.a)),w,t,D.ahp)},
$S:z+0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.buf,E.na)
w(E.A,[A.aaL,A.awv])
x(A.awu,A.awv)
x(A.a2d,B.No)
x(A.zb,B.Rt)
x(A.ad5,A.zb)})()
E.arS(b.typeUniverse,JSON.parse('{"a2d":{"fV":[],"fc":[]},"zb":{"fV":[],"fc":[]},"ad5":{"zb":[],"fV":[],"fc":[]}}'))
var y={a:E.ak("y<fc>")};(function constants(){D.ahp=new B.oz(24,24,24,24)
D.bd2=new E.wh(419.5275590551181,595.275590551181,56.69291338582677,56.69291338582677,56.69291338582677,56.69291338582677)
D.nw=new A.aaL(0,0)
D.a80=new B.x0(!0,null,null,null,null,null,C.fE,12,null,null,null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["FcibTSDVKGc+x30GyyBVKFKfkl4="]=a.current})($__dart_deferred_initializers__);