((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
bww(d,e){var x=0,w=A.o(y.f),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$bww=A.p(function(f,g){if(f===1){t.push(g)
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
return A.f(A.hM(l.share(m),y.a),$async$bww)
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
return A.n($async$bww,w)},
a_J(d,e){var x=0,w=A.o(y.f),v,u,t,s
var $async$a_J=A.p(function(f,g){if(f===1)return A.l(g,w)
for(;;)switch(x){case 0:t=e.x
if(t.a===0)t=e.gfh()
v=e.c
u=e.z
u=u!=null?"Pagamento recebido em "+A.c5(u)+".":"Pagamento recebido."
s=B
x=3
return A.f(C.bRF(d,e.e,v,u,t).jI(),$async$a_J)
case 3:x=2
return A.f(s.bww(g,"Recibo parcela "+v+".pdf"),$async$a_J)
case 2:return A.m(null,w)}})
return A.n($async$a_J,w)}}
A=c[0]
C=c[5]
B=a.updateHolder(c[4],B)
var z=a.updateTypes([])
var y={k:A.am("y<bT>"),l:A.am("y<p3>"),a:A.am("A?"),f:A.am("~")}};
(a=>{a["5Oh7LrPbFNCzOvzrielVaYNQBQU="]=a.current})($__dart_deferred_initializers__);