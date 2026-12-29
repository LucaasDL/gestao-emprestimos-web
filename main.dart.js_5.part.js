((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
bxm(d,e){var x=0,w=A.o(y.f),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$bxm=A.p(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:p=b.G
o=new p.Blob(A.a([d],y.l),{type:"application/pdf"})
n=y.k
m={files:A.a([new p.File(A.a([o],n),e,{type:"application/pdf"})],n)}
l=p.window.navigator
k=null
try{k=l.canShare(m)}catch(i){k=!1}x=k?3:4
break
case 3:u=6
x=9
return A.f(A.hR(l.share(m),y.a),$async$bxm)
case 9:x=1
break
u=2
x=8
break
case 6:u=5
j=t.pop()
x=1
break
x=8
break
case 5:x=2
break
case 8:case 4:r=p.URL.createObjectURL(o)
q=p.document.createElement("a")
q.href=r
q.download=e
q.click()
p.URL.revokeObjectURL(r)
case 1:return A.m(v,w)
case 2:return A.l(t.at(-1),w)}})
return A.n($async$bxm,w)},
a01(d,e){var x=0,w=A.o(y.f),v,u,t,s
var $async$a01=A.p(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:t=e.x
if(t.a===0)t=e.gfh()
v=e.c
u=e.z
u=u!=null?"Pagamento recebido em "+A.c4(u)+".":"Pagamento recebido."
s=B
x=3
return A.f(C.bSU(d,e.e,v,u,t).jK(),$async$a01)
case 3:x=2
return A.f(s.bxm(g,"Recibo parcela "+v+".pdf"),$async$a01)
case 2:return A.m(null,w)}})
return A.n($async$a01,w)}}
A=c[0]
C=c[5]
B=a.updateHolder(c[4],B)
var z=a.updateTypes([])
var y={k:A.an("y<bT>"),l:A.an("y<pb>"),a:A.an("A?"),f:A.an("~")}};
(a=>{a["2A7yLYlS0NC3mn8DbhhCA578l3k="]=a.current})($__dart_deferred_initializers__);