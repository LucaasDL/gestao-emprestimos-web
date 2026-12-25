((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var E,F,A={
bRF(d,e,f,g,h){var x=null,w=B.bLp(),v=B.bF4("#6B3FA0"),u=B.bF4("#6E6E80"),t=B.c2F(!1,x,x,D.bda.gahJ(),x,x)
w.acW(new B.FP(t,new A.buX(v,d,h,f,e,g,u)))
return w},
bHp(d,e,f,g,h){return A.bRF(d,f,g,"Pagamento recebido em "+E.c5(e)+".",h).jI()},
buX:function buX(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
aaZ:function aaZ(d,e){this.a=d
this.b=e},
awK:function awK(){},
awJ:function awJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a2r:function a2r(d,e,f,g,h,i,j){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.b=j
_.a=null},
zh:function zh(){},
adk:function adk(d,e,f){var _=this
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
A.aaZ.prototype={}
A.awK.prototype={
j(d){var x,w,v,u=this,t="BorderRadius.only(",s=u.a,r=u.b
if(s===r){x=u.c
x=r===x&&x===u.d}else x=!1
if(x)if(s!==D.nx){r=s.a
w=r===s.b?"BorderRadius.circular("+F.p.a4(r,1)+")":"BorderRadius.all("+s.j(0)+")"}else w=null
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
A.awJ.prototype={
aQ(d,e){var x,w,v,u,t=this,s=d.b,r=e.a,q=e.b,p=t.c,o=p.b,n=q+o
s.lK(r,n)
p=p.a
s.ty(r,q-0.551784*o+o,r-0.551784*p+p,q,r+p,q)
p=e.c
o=r+p
x=t.d
w=x.a
s.kD(o-w,q)
x=x.b
s.ty(r+0.551784*w+p-w,q,o,q-0.551784*x+x,o,q+x)
x=e.d
w=q+x
v=t.b
u=v.b
s.kD(o,w-u)
v=v.a
s.ty(o,q+0.551784*u+x-u,r+0.551784*v+p-v,w,o-v,w)
v=t.a
o=v.a
s.kD(r+o,w)
v=v.b
s.ty(r-0.551784*o+o,w,r,q+0.551784*v+x-v,r,w-v)
s.kD(r,n)},
a1(d){return this}}
A.a2r.prototype={}
A.zh.prototype={
is(d){this.ow(d)
this.NP(d)}}
A.adk.prototype={}
var z=a.updateTypes(["Ee(m8)"])
A.buX.prototype={
$1(d){var x=this,w=null,v=x.a,u=new B.LK(v,2,C.jQ),t=new A.aaZ(12,12)
t=B.bKn(new B.LH(u,u,u,u),new A.awJ(t,t,t,t),w)
u=x.r
return B.bDH(w,new A.a2r(C.ok,C.b8g,C.D8,C.Hd,C.F2,new B.NA(),E.a([B.r4("RECIBO DE PAGAMENTO",B.Bt(w,v,w,w,w,w,w,w,w,C.fF,w,w,18,w,C.fx,w,!0,w,w,w,w),w,w),new B.mL(w,20,w),B.r4("Recebemos de "+x.b+" a quantia de",D.a83,w,w),new B.mL(w,8,w),B.r4($.av().G(x.c.a/100),B.Bt(w,w,w,w,w,w,w,w,w,C.fF,w,w,26,w,C.fx,w,!0,w,w,w,w),w,w),new B.mL(w,8,w),B.r4("referente \xe0 parcela "+x.d+", com vencimento em "+E.c5(x.e)+".",D.a83,w,w),new B.mL(w,4,w),B.r4(x.f,B.Bt(w,u,w,w,w,w,w,w,w,C.fF,w,w,11,w,w,w,!0,w,w,w,w),w,w),new A.adk(1,C.ai8,new B.mL(0,0,w)),B.r4("Emitido em "+E.c5(new E.T(Date.now(),0,!1)),B.Bt(w,u,w,w,w,w,w,w,w,C.fF,w,w,10,w,w,w,!0,w,w,w,w),w,w)],y.a)),w,t,D.ahs)},
$S:z+0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.buX,E.ne)
w(E.A,[A.aaZ,A.awK])
x(A.awJ,A.awK)
x(A.a2r,B.Nz)
x(A.zh,B.RF)
x(A.adk,A.zh)})()
E.as7(b.typeUniverse,JSON.parse('{"a2r":{"fV":[],"fe":[]},"zh":{"fV":[],"fe":[]},"adk":{"zh":[],"fV":[],"fe":[]}}'))
var y={a:E.am("y<fe>")};(function constants(){D.ahs=new B.oE(24,24,24,24)
D.bda=new E.wj(419.5275590551181,595.275590551181,56.69291338582677,56.69291338582677,56.69291338582677,56.69291338582677)
D.nx=new A.aaZ(0,0)
D.a83=new B.x6(!0,null,null,null,null,null,C.fF,12,null,null,null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["CTM1heaZubywT8sRSQXyA7w4JcA="]=a.current})($__dart_deferred_initializers__);