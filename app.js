(()=>{var uv=Object.defineProperty;var fv=(s,t,e)=>t in s?uv(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var Vt=(s,t,e)=>fv(s,typeof t!="symbol"?t+"":t,e);function bs(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function Sm(s,t){s.prototype=Object.create(t.prototype),s.prototype.constructor=s,s.__proto__=t}var pi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Fa={duration:.5,overwrite:!1,delay:0},yf,Rn,Be,Oi=1e8,Re=1/Oi,ff=Math.PI*2,dv=ff/4,pv=0,Mm=Math.sqrt,mv=Math.cos,gv=Math.sin,mn=function(t){return typeof t=="string"},Je=function(t){return typeof t=="function"},Ts=function(t){return typeof t=="number"},yc=function(t){return typeof t>"u"},cs=function(t){return typeof t=="object"},di=function(t){return t!==!1},Sf=function(){return typeof window<"u"},cc=function(t){return Je(t)||mn(t)},bm=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Hn=Array.isArray,_v=/random\([^)]+\)/g,xv=/,\s*/g,dm=/(?:-?\.?\d|\.)+/gi,Mf=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Dr=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,rf=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,bf=/[+-]=-?[.\d]+/,vv=/[^,'"\[\]\s]+/gi,yv=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,We,as,df,wf,Si={},dc={},wm,Tm=function(t){return(dc=bo(t,Si))&&Gn},Sc=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},Ua=function(t,e){return!e&&console.warn(t)},Em=function(t,e){return t&&(Si[t]=e)&&dc&&(dc[t]=e)||Si},Oa=function(){return 0},Sv={suppressEvents:!0,isStart:!0,kill:!1},hc={suppressEvents:!0,kill:!1},Mv={suppressEvents:!0},Tf={},Js=[],pf={},Am,ui={},of={},pm=30,uc=[],Ef="",Af=function(t){var e=t[0],n,i;if(cs(e)||Je(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=uc.length;i--&&!uc[i].targetTest(e););n=uc[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new If(t[i],n)))||t.splice(i,1);return t},Ks=function(t){return t._gsap||Af(Bi(t))[0]._gsap},Rf=function(t,e,n){return(n=t[e])&&Je(n)?t[e]():yc(n)&&t.getAttribute&&t.getAttribute(e)||n},Qn=function(t,e){return(t=t.split(",")).forEach(e)||t},Ke=function(t){return Math.round(t*1e5)/1e5||0},Ve=function(t){return Math.round(t*1e7)/1e7||0},Nr=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},bv=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},pc=function(){var t=Js.length,e=Js.slice(0),n,i;for(pf={},Js.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Cf=function(t){return!!(t._initted||t._startAt||t.add)},Rm=function(t,e,n,i){Js.length&&!Rn&&pc(),t.render(e,n,i||!!(Rn&&e<0&&Cf(t))),Js.length&&!Rn&&pc()},Cm=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(vv).length<2?e:mn(t)?t.trim():t},Pm=function(t){return t},Mi=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},wv=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},bo=function(t,e){for(var n in e)t[n]=e[n];return t},mm=function s(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=cs(e[n])?s(t[n]||(t[n]={}),e[n]):e[n]);return t},mc=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},La=function(t){var e=t.parent||We,n=t.keyframes?wv(Hn(t.keyframes)):Mi;if(di(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},Tv=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},Im=function(t,e,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=t[i],a;if(r)for(a=e[r];o&&o[r]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},Mc=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=e._prev,o=e._next;r?r._next=o:t[n]===e&&(t[n]=o),o?o._prev=r:t[i]===e&&(t[i]=r),e._next=e._prev=e.parent=null},Qs=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Pr=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},Ev=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},mf=function(t,e,n,i){return t._startAt&&(Rn?t._startAt.revert(hc):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},Av=function s(t){return!t||t._ts&&s(t.parent)},gm=function(t){return t._repeat?wo(t._tTime,t=t.duration()+t._rDelay)*t:0},wo=function(t,e){var n=Math.floor(t=Ve(t/e));return t&&n===t?n-1:n},gc=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},bc=function(t){return t._end=Ve(t._start+(t._tDur/Math.abs(t._ts||t._rts||Re)||0))},wc=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=Ve(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),bc(t),n._dirty||Pr(n,t)),t},Lm=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=gc(t.rawTime(),e),(!e._dur||Ha(0,e.totalDuration(),n)-e._tTime>Re)&&e.render(n,!0)),Pr(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Re}},ls=function(t,e,n,i){return e.parent&&Qs(e),e._start=Ve((Ts(n)?n:!n&&_c(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==We?Ui(t,n,e):t._time)+e._delay),e._end=Ve(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Im(t,e,"_first","_last",t._sort?"_start":0),_c(e)||(t._recent=e),i||Lm(t,e),t._ts<0&&wc(t,t._tTime),t},Dm=function(t,e){return(Si.ScrollTrigger||Sc("scrollTrigger",e))&&Si.ScrollTrigger.create(e,t)},Nm=function(t,e,n,i,r){if(Nf(t,e,r),!t._initted)return 1;if(!n&&t._pt&&!Rn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&Am!==fi.frame)return Js.push(t),t._lazy=[r,i],1},Rv=function s(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||s(e))},_c=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},Cv=function(t,e,n,i){var r=t.ratio,o=e<0||!e&&(!t._start&&Rv(t)&&!(!t._initted&&_c(t))||(t._ts<0||t._dp._ts<0)&&!_c(t))?0:1,a=t._rDelay,l=0,c,h,f;if(a&&t._repeat&&(l=Ha(0,t._tDur,e),h=wo(l,a),t._yoyo&&h&1&&(o=1-o),h!==wo(t._tTime,a)&&(r=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==r||Rn||i||t._zTime===Re||!e&&t._zTime){if(!t._initted&&Nm(t,e,i,n,l))return;for(f=t._zTime,t._zTime=e||(n?Re:0),n||(n=e&&!f),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&mf(t,e,n,!0),t._onUpdate&&!n&&yi(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&yi(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&Qs(t,1),!n&&!Rn&&(yi(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},Pv=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},To=function(t,e,n,i){var r=t._repeat,o=Ve(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=r?r<0?1e10:Ve(o*(r+1)+t._rDelay*r):o,a>0&&!i&&wc(t,t._tTime=t._tDur*a),t.parent&&bc(t),n||Pr(t.parent,t),t},_m=function(t){return t instanceof kn?Pr(t):To(t,t._dur)},Iv={_start:0,endTime:Oa,totalDuration:Oa},Ui=function s(t,e,n){var i=t.labels,r=t._recent||Iv,o=t.duration()>=Oi?r.endTime(!1):t._dur,a,l,c;return mn(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?r:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(Hn(n)?n[0]:n).totalDuration()),a>1?s(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},Da=function(t,e,n){var i=Ts(e[1]),r=(i?2:1)+(t<2?0:1),o=e[r],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=di(l.vars.inherit)&&l.parent;o.immediateRender=di(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[r-1]}return new tn(e[0],o,e[r+1])},js=function(t,e){return t||t===0?e(t):e},Ha=function(t,e,n){return n<t?t:n>e?e:n},Cn=function(t,e){return!mn(t)||!(e=yv.exec(t))?"":e[1]},Lv=function(t,e,n){return js(n,function(i){return Ha(t,e,i)})},gf=[].slice,Fm=function(t,e){return t&&cs(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&cs(t[0]))&&!t.nodeType&&t!==as},Dv=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var r;return mn(i)&&!e||Fm(i,1)?(r=n).push.apply(r,Bi(i)):n.push(i)})||n},Bi=function(t,e,n){return Be&&!e&&Be.selector?Be.selector(t):mn(t)&&!n&&(df||!Eo())?gf.call((e||wf).querySelectorAll(t),0):Hn(t)?Dv(t,n):Fm(t)?gf.call(t,0):t?[t]:[]},_f=function(t){return t=Bi(t)[0]||Ua("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return Bi(e,n.querySelectorAll?n:n===t?Ua("Invalid scope")||wf.createElement("div"):t)}},Um=function(t){return t.sort(function(){return .5-Math.random()})},Om=function(t){if(Je(t))return t;var e=cs(t)?t:{each:t},n=Ir(e.ease),i=e.from||0,r=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,h=i,f=i;return mn(i)?h=f={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(h=i[0],f=i[1]),function(d,u,p){var _=(p||e).length,m=o[_],g,y,M,x,S,b,v,w,P;if(!m){if(P=e.grid==="auto"?0:(e.grid||[1,Oi])[1],!P){for(v=-Oi;v<(v=p[P++].getBoundingClientRect().left)&&P<_;);P<_&&P--}for(m=o[_]=[],g=l?Math.min(P,_)*h-.5:i%P,y=P===Oi?0:l?_*f/P-.5:i/P|0,v=0,w=Oi,b=0;b<_;b++)M=b%P-g,x=y-(b/P|0),m[b]=S=c?Math.abs(c==="y"?x:M):Mm(M*M+x*x),S>v&&(v=S),S<w&&(w=S);i==="random"&&Um(m),m.max=v-w,m.min=w,m.v=_=(parseFloat(e.amount)||parseFloat(e.each)*(P>_?_-1:c?c==="y"?_/P:P:Math.max(P,_/P))||0)*(i==="edges"?-1:1),m.b=_<0?r-_:r,m.u=Cn(e.amount||e.each)||0,n=n&&_<0?qv(n):n}return _=(m[d]-m.min)/m.max||0,Ve(m.b+(n?n(_):_)*m.v)+m.u}},xf=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=Ve(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(Ts(n)?0:Cn(n))}},Bm=function(t,e){var n=Hn(t),i,r;return!n&&cs(t)&&(i=n=t.radius||Oi,t.values?(t=Bi(t.values),(r=!Ts(t[0]))&&(i*=i)):t=xf(t.increment)),js(e,n?Je(t)?function(o){return r=t(o),Math.abs(r-o)<=i?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=Oi,h=0,f=t.length,d,u;f--;)r?(d=t[f].x-a,u=t[f].y-l,d=d*d+u*u):d=Math.abs(t[f]-a),d<c&&(c=d,h=f);return h=!i||c<=i?t[h]:o,r||h===o||Ts(o)?h:h+Cn(o)}:xf(t))},zm=function(t,e,n,i){return js(Hn(t)?!e:n===!0?!!(n=0):!i,function(){return Hn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},Nv=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(r,o){return o(r)},i)}},Fv=function(t,e){return function(n){return t(parseFloat(n))+(e||Cn(n))}},Uv=function(t,e,n){return Hm(t,e,0,1,n)},km=function(t,e,n){return js(n,function(i){return t[~~e(i)]})},Ov=function s(t,e,n){var i=e-t;return Hn(t)?km(t,s(0,t.length),e):js(n,function(r){return(i+(r-t)%i)%i+t})},Bv=function s(t,e,n){var i=e-t,r=i*2;return Hn(t)?km(t,s(0,t.length-1),e):js(n,function(o){return o=(r+(o-t)%r)%r||0,t+(o>i?r-o:o)})},Ao=function(t){return t.replace(_v,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(xv);return zm(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},Hm=function(t,e,n,i,r){var o=e-t,a=i-n;return js(r,function(l){return n+((l-t)/o*a||0)})},zv=function s(t,e,n,i){var r=isNaN(t+e)?0:function(u){return(1-u)*t+u*e};if(!r){var o=mn(t),a={},l,c,h,f,d;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(Hn(t)&&!Hn(e)){for(h=[],f=t.length,d=f-2,c=1;c<f;c++)h.push(s(t[c-1],t[c]));f--,r=function(p){p*=f;var _=Math.min(d,~~p);return h[_](p-_)},n=e}else i||(t=bo(Hn(t)?[]:{},t));if(!h){for(l in e)Lf.call(a,t,l,"get",e[l]);r=function(p){return Of(p,a)||(o?t.p:t)}}}return js(n,r)},xm=function(t,e,n){var i=t.labels,r=Oi,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},yi=function(t,e,n){var i=t.vars,r=i[e],o=Be,a=t._ctx,l,c,h;if(r)return l=i[e+"Params"],c=i.callbackScope||t,n&&Js.length&&pc(),a&&(Be=a),h=l?r.apply(c,l):r.call(c),Be=o,h},Pa=function(t){return Qs(t),t.scrollTrigger&&t.scrollTrigger.kill(!!Rn),t.progress()<1&&yi(t,"onInterrupt"),t},Mo,Gm=[],Vm=function(t){if(t)if(t=!t.name&&t.default||t,Sf()||t.headless){var e=t.name,n=Je(t),i=e&&!n&&t.init?function(){this._props=[]}:t,r={init:Oa,render:Of,add:Lf,kill:ny,modifier:ey,rawVars:0},o={targetTest:0,get:0,getSetter:Tc,aliases:{},register:0};if(Eo(),t!==i){if(ui[e])return;Mi(i,Mi(mc(t,r),o)),bo(i.prototype,bo(r,mc(t,o))),ui[i.prop=e]=i,t.targetTest&&(uc.push(i),Tf[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}Em(e,i),t.register&&t.register(Gn,i,jn)}else Gm.push(t)},Le=255,Ia={aqua:[0,Le,Le],lime:[0,Le,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Le],navy:[0,0,128],white:[Le,Le,Le],olive:[128,128,0],yellow:[Le,Le,0],orange:[Le,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Le,0,0],pink:[Le,192,203],cyan:[0,Le,Le],transparent:[Le,Le,Le,0]},af=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*Le+.5|0},Wm=function(t,e,n){var i=t?Ts(t)?[t>>16,t>>8&Le,t&Le]:0:Ia.black,r,o,a,l,c,h,f,d,u,p;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Ia[t])i=Ia[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+r+r+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&Le,i&Le,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&Le,t&Le]}else if(t.substr(0,3)==="hsl"){if(i=p=t.match(dm),!e)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,o=h<=.5?h*(c+1):h+c-h*c,r=h*2-o,i.length>3&&(i[3]*=1),i[0]=af(l+1/3,r,o),i[1]=af(l,r,o),i[2]=af(l-1/3,r,o);else if(~t.indexOf("="))return i=t.match(Mf),n&&i.length<4&&(i[3]=1),i}else i=t.match(dm)||Ia.transparent;i=i.map(Number)}return e&&!p&&(r=i[0]/Le,o=i[1]/Le,a=i[2]/Le,f=Math.max(r,o,a),d=Math.min(r,o,a),h=(f+d)/2,f===d?l=c=0:(u=f-d,c=h>.5?u/(2-f-d):u/(f+d),l=f===r?(o-a)/u+(o<a?6:0):f===o?(a-r)/u+2:(r-o)/u+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},Xm=function(t){var e=[],n=[],i=-1;return t.split(ws).forEach(function(r){var o=r.match(Dr)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},vm=function(t,e,n){var i="",r=(t+i).match(ws),o=e?"hsla(":"rgba(",a=0,l,c,h,f;if(!r)return t;if(r=r.map(function(d){return(d=Wm(d,e,1))&&o+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(h=Xm(t),l=n.c,l.join(i)!==h.c.join(i)))for(c=t.replace(ws,"1").split(Dr),f=c.length-1;a<f;a++)i+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(h.length?h:r.length?r:n).shift());if(!c)for(c=t.split(ws),f=c.length-1;a<f;a++)i+=c[a]+r[a];return i+c[f]},ws=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Ia)s+="|"+t+"\\b";return new RegExp(s+")","gi")})(),kv=/hsl[a]?\(/,Pf=function(t){var e=t.join(" "),n;if(ws.lastIndex=0,ws.test(e))return n=kv.test(e),t[1]=vm(t[1],n),t[0]=vm(t[0],n,Xm(t[1])),!0},Ba,fi=(function(){var s=Date.now,t=500,e=33,n=s(),i=n,r=1e3/240,o=r,a=[],l,c,h,f,d,u,p=function _(m){var g=s()-i,y=m===!0,M,x,S,b;if((g>t||g<0)&&(n+=g-e),i+=g,S=i-n,M=S-o,(M>0||y)&&(b=++f.frame,d=S-f.time*1e3,f.time=S=S/1e3,o+=M+(M>=r?0:r-M),x=1),y||(l=c(_)),x)for(u=0;u<a.length;u++)a[u](S,d,b,m)};return f={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return d/(1e3/(m||60))},wake:function(){wm&&(!df&&Sf()&&(as=df=window,wf=as.document||{},Si.gsap=Gn,(as.gsapVersions||(as.gsapVersions=[])).push(Gn.version),Tm(dc||as.GreenSockGlobals||!as.gsap&&as||{}),Gm.forEach(Vm)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=h||function(m){return setTimeout(m,o-f.time*1e3+1|0)},Ba=1,p(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),Ba=0,c=Oa},lagSmoothing:function(m,g){t=m||1/0,e=Math.min(g||33,t)},fps:function(m){r=1e3/(m||240),o=f.time*1e3+r},add:function(m,g,y){var M=g?function(x,S,b,v){m(x,S,b,v),f.remove(M)}:m;return f.remove(m),a[y?"unshift":"push"](M),Eo(),M},remove:function(m,g){~(g=a.indexOf(m))&&a.splice(g,1)&&u>=g&&u--},_listeners:a},f})(),Eo=function(){return!Ba&&fi.wake()},_e={},Hv=/^[\d.\-M][\d.\-,\s]/,Gv=/["']/g,Vv=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],r=1,o=n.length,a,l,c;r<o;r++)l=n[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(Gv,"").trim():+c,i=l.substr(a+1).trim();return e},Wv=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},Xv=function(t){var e=(t+"").split("("),n=_e[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[Vv(e[1])]:Wv(t).split(",").map(Cm)):_e._CE&&Hv.test(t)?_e._CE("",t):n},qv=function(t){return function(e){return 1-t(1-e)}},Ir=function(t,e){return t&&(Je(t)?t:_e[t]||Xv(t))||e},Fr=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var r={easeIn:e,easeOut:n,easeInOut:i},o;return Qn(t,function(a){_e[a]=Si[a]=r,_e[o=a.toLowerCase()]=n;for(var l in r)_e[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=_e[a+"."+l]=r[l]}),r},qm=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},lf=function s(t,e,n){var i=e>=1?e:1,r=(n||(t?.3:.45))/(e<1?e:1),o=r/ff*(Math.asin(1/i)||0),a=function(h){return h===1?1:i*Math.pow(2,-10*h)*gv((h-o)*r)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:qm(a);return r=ff/r,l.config=function(c,h){return s(t,c,h)},l},cf=function s(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(r){return 1-n(1-r)}:qm(n);return i.config=function(r){return s(t,r)},i};Qn("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,t){var e=t<5?t+1:t;Fr(s+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});_e.Linear.easeNone=_e.none=_e.Linear.easeIn;Fr("Elastic",lf("in"),lf("out"),lf());(function(s,t){var e=1/t,n=2*e,i=2.5*e,r=function(a){return a<e?s*a*a:a<n?s*Math.pow(a-1.5/t,2)+.75:a<i?s*(a-=2.25/t)*a+.9375:s*Math.pow(a-2.625/t,2)+.984375};Fr("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);Fr("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});Fr("Circ",function(s){return-(Mm(1-s*s)-1)});Fr("Sine",function(s){return s===1?1:-mv(s*dv)+1});Fr("Back",cf("in"),cf("out"),cf());_e.SteppedEase=_e.steps=Si.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),r=e?1:0,o=1-Re;return function(a){return((i*Ha(0,o,a)|0)+r)*n}}};Fa.ease=_e["quad.out"];Qn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return Ef+=s+","+s+"Params,"});var If=function(t,e){this.id=pv++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Rf,this.set=e?e.getSetter:Tc},za=(function(){function s(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,To(this,+e.duration,1,1),this.data=e.data,Be&&(this._ctx=Be,Be.data.push(this)),Ba||fi.wake()}var t=s.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,To(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(Eo(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(wc(this,n),!r._dp||r.parent||Lm(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&ls(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Re||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Rm(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+gm(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+gm(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?wo(this._tTime,r)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-Re?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?gc(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Re?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime(Ha(-Math.abs(this._delay),a,r),i!==!1),bc(this),Ev(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Eo(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==Re,o;if(r)for(this._tTime-=Re,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+Re){r=!1;break}o=o._next}this.totalTime(i,r)}return this},t.startTime=function(n){if(arguments.length){this._start=Ve(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&ls(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(di(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?gc(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=Mv);var i=Rn;return Rn=n,Cf(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Rn=i,this},t.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,_m(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,_m(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(Ui(this,n),di(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,di(i)),this._dur||(this._zTime=-Re),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Re:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Re,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-Re)},t.eventCallback=function(n,i,r){var o=this.vars;return arguments.length>1?(i?(o[n]=i,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this,r=i._prom;return new Promise(function(o){var a=Je(n)?n:Pm,l=function(){var h=i.then;i.then=null,r&&r(),Je(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=h),o(a),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){Pa(this)},s})();Mi(za.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Re,_prom:0,_ps:!1,_rts:1});var kn=(function(s){Sm(t,s);function t(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=di(n.sortChildren),We&&ls(n.parent||We,bs(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&Dm(bs(r),n.scrollTrigger),r}var e=t.prototype;return e.to=function(i,r,o){return Da(0,arguments,this),this},e.from=function(i,r,o){return Da(1,arguments,this),this},e.fromTo=function(i,r,o,a){return Da(2,arguments,this),this},e.set=function(i,r,o){return r.duration=0,r.parent=this,La(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new tn(i,r,Ui(this,o),1),this},e.call=function(i,r,o){return ls(this,tn.delayedCall(0,i,r),o)},e.staggerTo=function(i,r,o,a,l,c,h){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new tn(i,o,Ui(this,l)),this},e.staggerFrom=function(i,r,o,a,l,c,h){return o.runBackwards=1,La(o).immediateRender=di(o.immediateRender),this.staggerTo(i,r,o,a,l,c,h)},e.staggerFromTo=function(i,r,o,a,l,c,h,f){return a.startAt=o,La(a).immediateRender=di(a.immediateRender),this.staggerTo(i,r,a,l,c,h,f)},e.render=function(i,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:Ve(i),f=this._zTime<0!=i<0&&(this._initted||!c),d,u,p,_,m,g,y,M,x,S,b,v;if(this!==We&&h>l&&i>=0&&(h=l),h!==this._tTime||o||f){if(a!==this._time&&c&&(h+=this._time-a,i+=this._time-a),d=h,x=this._start,M=this._ts,g=!M,f&&(c||(a=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(b=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,r,o);if(d=Ve(h%m),h===l?(_=this._repeat,d=c):(S=Ve(h/m),_=~~S,_&&_===S&&(d=c,_--),d>c&&(d=c)),S=wo(this._tTime,m),!a&&this._tTime&&S!==_&&this._tTime-S*m-this._dur<=0&&(S=_),b&&_&1&&(d=c-d,v=1),_!==S&&!this._lock){var w=b&&S&1,P=w===(b&&_&1);if(_<S&&(w=!w),a=w?0:h%c?c:h,this._lock=1,this.render(a||(v?0:Ve(_*m)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&yi(this,"onRepeat"),this.vars.repeatRefresh&&!v&&(this.invalidate()._lock=1,S=_),a&&a!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,P&&(this._lock=2,a=w?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!v&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=Pv(this,Ve(a),Ve(d)),y&&(h-=d-(d=y._start))),this._tTime=h,this._time=d,this._act=!!M,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&h&&c&&!r&&!S&&(yi(this,"onStart"),this._tTime!==h))return this;if(d>=a&&i>=0)for(u=this._first;u;){if(p=u._next,(u._act||d>=u._start)&&u._ts&&y!==u){if(u.parent!==this)return this.render(i,r,o);if(u.render(u._ts>0?(d-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(d-u._start)*u._ts,r,o),d!==this._time||!this._ts&&!g){y=0,p&&(h+=this._zTime=-Re);break}}u=p}else{u=this._last;for(var E=i<0?i:d;u;){if(p=u._prev,(u._act||E<=u._end)&&u._ts&&y!==u){if(u.parent!==this)return this.render(i,r,o);if(u.render(u._ts>0?(E-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(E-u._start)*u._ts,r,o||Rn&&Cf(u)),d!==this._time||!this._ts&&!g){y=0,p&&(h+=this._zTime=E?-Re:Re);break}}u=p}}if(y&&!r&&(this.pause(),y.render(d>=a?0:-Re)._zTime=d>=a?1:-1,this._ts))return this._start=x,bc(this),this.render(i,r,o);this._onUpdate&&!r&&yi(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(x===this._start||Math.abs(M)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&Qs(this,1),!r&&!(i<0&&!a)&&(h||a||!l)&&(yi(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,r){var o=this;if(Ts(r)||(r=Ui(this,r,i)),!(i instanceof za)){if(Hn(i))return i.forEach(function(a){return o.add(a,r)}),this;if(mn(i))return this.addLabel(i,r);if(Je(i))i=tn.delayedCall(0,i);else return this}return this!==i?ls(this,i,r):this},e.getChildren=function(i,r,o,a){i===void 0&&(i=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-Oi);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof tn?r&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},e.getById=function(i){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===i)return r[o]},e.remove=function(i){return mn(i)?this.removeLabel(i):Je(i)?this.killTweensOf(i):(i.parent===this&&Mc(this,i),i===this._recent&&(this._recent=this._last),Pr(this))},e.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ve(fi.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},e.addLabel=function(i,r){return this.labels[i]=Ui(this,r),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,r,o){var a=tn.delayedCall(0,r||Oa,o);return a.data="isPause",this._hasPause=1,ls(this,a,Ui(this,i))},e.removePause=function(i){var r=this._first;for(i=Ui(this,i);r;)r._start===i&&r.data==="isPause"&&Qs(r),r=r._next},e.killTweensOf=function(i,r,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)Zs!==a[l]&&a[l].kill(i,r);return this},e.getTweensOf=function(i,r){for(var o=[],a=Bi(i),l=this._first,c=Ts(r),h;l;)l instanceof tn?bv(l._targets,a)&&(c?(!Zs||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(h=l.getTweensOf(a,r)).length&&o.push.apply(o,h),l=l._next;return o},e.tweenTo=function(i,r){r=r||{};var o=this,a=Ui(o,i),l=r,c=l.startAt,h=l.onStart,f=l.onStartParams,d=l.immediateRender,u,p=tn.to(o,Mi({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Re,onStart:function(){if(o.pause(),!u){var m=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());p._dur!==m&&To(p,m,0,1).render(p._time,!0,!0),u=1}h&&h.apply(p,f||[])}},r));return d?p.render(0):p},e.tweenFromTo=function(i,r,o){return this.tweenTo(r,Mi({startAt:{time:Ui(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),xm(this,Ui(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),xm(this,Ui(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Re)},e.shiftChildren=function(i,r,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=Ve(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(r)for(c in l)l[c]>=o&&(l[c]+=i);return Pr(this)},e.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Pr(this)},e.totalDuration=function(i){var r=0,o=this,a=o._last,l=Oi,c,h,f;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(f=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,ls(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(r-=h,(!f&&!o._dp||f&&f.smoothChildTiming)&&(o._start+=Ve(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=c;To(o,o===We&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(We._ts&&(Rm(We,gc(i,We)),Am=fi.frame),fi.frame>=pm){pm+=pi.autoSleep||120;var r=We._first;if((!r||!r._ts)&&pi.autoSleep&&fi._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||fi.sleep()}}},t})(za);Mi(kn.prototype,{_lock:0,_hasPause:0,_forcing:0});var Yv=function(t,e,n,i,r,o,a){var l=new jn(this._pt,t,e,0,1,Uf,null,r),c=0,h=0,f,d,u,p,_,m,g,y;for(l.b=n,l.e=i,n+="",i+="",(g=~i.indexOf("random("))&&(i=Ao(i)),o&&(y=[n,i],o(y,t,e),n=y[0],i=y[1]),d=n.match(rf)||[];f=rf.exec(i);)p=f[0],_=i.substring(c,f.index),u?u=(u+1)%5:_.substr(-5)==="rgba("&&(u=1),p!==d[h++]&&(m=parseFloat(d[h-1])||0,l._pt={_next:l._pt,p:_||h===1?_:",",s:m,c:p.charAt(1)==="="?Nr(m,p)-m:parseFloat(p)-m,m:u&&u<4?Math.round:0},c=rf.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(bf.test(i)||g)&&(l.e=0),this._pt=l,l},Lf=function(t,e,n,i,r,o,a,l,c,h){Je(i)&&(i=i(r||0,t,o));var f=t[e],d=n!=="get"?n:Je(f)?c?t[e.indexOf("set")||!Je(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():f,u=Je(f)?c?Qv:$m:Ff,p;if(mn(i)&&(~i.indexOf("random(")&&(i=Ao(i)),i.charAt(1)==="="&&(p=Nr(d,i)+(Cn(d)||0),(p||p===0)&&(i=p))),!h||d!==i||vf)return!isNaN(d*i)&&i!==""?(p=new jn(this._pt,t,e,+d||0,i-(d||0),typeof f=="boolean"?ty:Zm,0,u),c&&(p.fp=c),a&&p.modifier(a,this,t),this._pt=p):(!f&&!(e in t)&&Sc(e,i),Yv.call(this,t,e,d,i,u,l||pi.stringFilter,c))},$v=function(t,e,n,i,r){if(Je(t)&&(t=Na(t,r,e,n,i)),!cs(t)||t.style&&t.nodeType||Hn(t)||bm(t))return mn(t)?Na(t,r,e,n,i):t;var o={},a;for(a in t)o[a]=Na(t[a],r,e,n,i);return o},Df=function(t,e,n,i,r,o){var a,l,c,h;if(ui[t]&&(a=new ui[t]).init(r,a.rawVars?e[t]:$v(e[t],i,r,o,n),n,i,o)!==!1&&(n._pt=l=new jn(n._pt,r,t,0,1,a.render,a,0,a.priority),n!==Mo))for(c=n._ptLookup[n._targets.indexOf(r)],h=a._props.length;h--;)c[a._props[h]]=l;return a},Zs,vf,Nf=function s(t,e,n){var i=t.vars,r=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,f=i.yoyoEase,d=i.keyframes,u=i.autoRevert,p=t._dur,_=t._startAt,m=t._targets,g=t.parent,y=g&&g.data==="nested"?g.vars.targets:m,M=t._overwrite==="auto"&&!yf,x=t.timeline,S=i.easeReverse||f,b,v,w,P,E,D,L,N,C,O,F,B,$;if(x&&(!d||!r)&&(r="none"),t._ease=Ir(r,Fa.ease),t._rEase=S&&(Ir(S)||t._ease),t._from=!x&&!!i.runBackwards,t._from&&(t.ratio=1),!x||d&&!i.stagger){if(N=m[0]?Ks(m[0]).harness:0,B=N&&i[N.prop],b=mc(i,Tf),_&&(_._zTime<0&&_.progress(1),e<0&&h&&a&&!u?_.render(-1,!0):_.revert(h&&p?hc:Sv),_._lazy=0),o){if(Qs(t._startAt=tn.set(m,Mi({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!_&&di(l),startAt:null,delay:0,onUpdate:c&&function(){return yi(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Rn||!a&&!u)&&t._startAt.revert(hc),a&&p&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&p&&!_){if(e&&(a=!1),w=Mi({overwrite:!1,data:"isFromStart",lazy:a&&!_&&di(l),immediateRender:a,stagger:0,parent:g},b),B&&(w[N.prop]=B),Qs(t._startAt=tn.set(m,w)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Rn?t._startAt.revert(hc):t._startAt.render(-1,!0)),t._zTime=e,!a)s(t._startAt,Re,Re);else if(!e)return}for(t._pt=t._ptCache=0,l=p&&di(l)||l&&!p,v=0;v<m.length;v++){if(E=m[v],L=E._gsap||Af(m)[v]._gsap,t._ptLookup[v]=O={},pf[L.id]&&Js.length&&pc(),F=y===m?v:y.indexOf(E),N&&(C=new N).init(E,B||b,t,F,y)!==!1&&(t._pt=P=new jn(t._pt,E,C.name,0,1,C.render,C,0,C.priority),C._props.forEach(function(G){O[G]=P}),C.priority&&(D=1)),!N||B)for(w in b)ui[w]&&(C=Df(w,b,t,F,E,y))?C.priority&&(D=1):O[w]=P=Lf.call(t,E,w,"get",b[w],F,y,0,i.stringFilter);t._op&&t._op[v]&&t.kill(E,t._op[v]),M&&t._pt&&(Zs=t,We.killTweensOf(E,O,t.globalTime(e)),$=!t.parent,Zs=0),t._pt&&l&&(pf[L.id]=1)}D&&Bf(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!$,d&&e<=0&&x.render(Oi,!0,!0)},Zv=function(t,e,n,i,r,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,f,d,u;if(!c)for(c=t._ptCache[e]=[],d=t._ptLookup,u=t._targets.length;u--;){if(h=d[u][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return vf=1,t.vars[e]="+=0",Nf(t,a),vf=0,l?Ua(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(u=c.length;u--;)f=c[u],h=f._pt||f,h.s=(i||i===0)&&!r?i:h.s+(i||0)+o*h.c,h.c=n-h.s,f.e&&(f.e=Ke(n)+Cn(f.e)),f.b&&(f.b=h.s+Cn(f.b))},Jv=function(t,e){var n=t[0]?Ks(t[0]).harness:0,i=n&&n.aliases,r,o,a,l;if(!i)return e;r=bo({},e);for(o in i)if(o in r)for(l=i[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},Kv=function(t,e,n,i){var r=e.ease||i||"power1.inOut",o,a;if(Hn(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:r})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:r})},Na=function(t,e,n,i,r){return Je(t)?t.call(e,n,i,r):mn(t)&&~t.indexOf("random(")?Ao(t):t},xc=Ef+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Ym={};Qn(xc+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return Ym[s]=1});xc=xc.split(",");var tn=(function(s){Sm(t,s);function t(n,i,r,o){var a;typeof i=="number"&&(r.duration=i,i=r,r=null),a=s.call(this,o?i:La(i))||this;var l=a.vars,c=l.duration,h=l.delay,f=l.immediateRender,d=l.stagger,u=l.overwrite,p=l.keyframes,_=l.defaults,m=l.scrollTrigger,g=i.parent||We,y=(Hn(n)||bm(n)?Ts(n[0]):"length"in i)?[n]:Bi(n),M,x,S,b,v,w,P,E;if(a._targets=y.length?Af(y):Ua("GSAP target "+n+" not found. https://gsap.com",!pi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=u,p||d||cc(c)||cc(h)){i=a.vars;var D=i.easeReverse||i.yoyoEase;if(M=a.timeline=new kn({data:"nested",defaults:_||{},targets:g&&g.data==="nested"?g.vars.targets:y}),M.kill(),M.parent=M._dp=bs(a),M._start=0,d||cc(c)||cc(h)){if(b=y.length,P=d&&Om(d),cs(d))for(v in d)~xc.indexOf(v)&&(E||(E={}),E[v]=d[v]);for(x=0;x<b;x++)S=mc(i,Ym),S.stagger=0,D&&(S.easeReverse=D),E&&bo(S,E),w=y[x],S.duration=+Na(c,bs(a),x,w,y),S.delay=(+Na(h,bs(a),x,w,y)||0)-a._delay,!d&&b===1&&S.delay&&(a._delay=h=S.delay,a._start+=h,S.delay=0),M.to(w,S,P?P(x,w,y):0),M._ease=_e.none;M.duration()?c=h=0:a.timeline=0}else if(p){La(Mi(M.vars.defaults,{ease:"none"})),M._ease=Ir(p.ease||i.ease||"none");var L=0,N,C,O;if(Hn(p))p.forEach(function(F){return M.to(y,F,">")}),M.duration();else{S={};for(v in p)v==="ease"||v==="easeEach"||Kv(v,p[v],S,p.easeEach);for(v in S)for(N=S[v].sort(function(F,B){return F.t-B.t}),L=0,x=0;x<N.length;x++)C=N[x],O={ease:C.e,duration:(C.t-(x?N[x-1].t:0))/100*c},O[v]=C.v,M.to(y,O,L),L+=O.duration;M.duration()<c&&M.to({},{duration:c-M.duration()})}}c||a.duration(c=M.duration())}else a.timeline=0;return u===!0&&!yf&&(Zs=bs(a),We.killTweensOf(y),Zs=0),ls(g,bs(a),r),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(f||!c&&!p&&a._start===Ve(g._time)&&di(f)&&Av(bs(a))&&g.data!=="nested")&&(a._tTime=-Re,a.render(Math.max(0,-h)||0)),m&&Dm(bs(a),m),a}var e=t.prototype;return e.render=function(i,r,o){var a=this._time,l=this._tDur,c=this._dur,h=i<0,f=i>l-Re&&!h?l:i<Re?0:i,d,u,p,_,m,g,y,M;if(!c)Cv(this,i,r,o);else if(f!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(d=f,M=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(_*100+i,r,o);if(d=Ve(f%_),f===l?(p=this._repeat,d=c):(m=Ve(f/_),p=~~m,p&&p===m?(d=c,p--):d>c&&(d=c)),g=this._yoyo&&p&1,g&&(d=c-d),m=wo(this._tTime,_),d===a&&!o&&this._initted&&p===m)return this._tTime=f,this;p!==m&&this.vars.repeatRefresh&&!g&&!this._lock&&d!==_&&this._initted&&(this._lock=o=1,this.render(Ve(_*p),!0).invalidate()._lock=0)}if(!this._initted){if(Nm(this,h?i:d,o,r,f))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(i,r,o)}if(this._rEase){var x=d<a;if(x!==this._inv){var S=x?a:c-a;this._inv=x,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=S?(x?-1:1)/S:0,this._invScale=x?-this.ratio:1-this.ratio,this._invEase=x?this._rEase:this._ease}this.ratio=y=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=y=this._ease(d/c);if(this._from&&(this.ratio=y=1-y),this._tTime=f,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&f&&!r&&!m&&(yi(this,"onStart"),this._tTime!==f))return this;for(u=this._pt;u;)u.r(y,u.d),u=u._next;M&&M.render(i<0?i:M._dur*M._ease(d/this._dur),r,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(h&&mf(this,i,r,o),yi(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!r&&this.parent&&yi(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(h&&!this._onUpdate&&mf(this,i,!0,!0),(i||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&Qs(this,1),!r&&!(h&&!a)&&(f||a||g)&&(yi(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},e.resetTo=function(i,r,o,a,l){Ba||fi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||Nf(this,c),h=this._ease(c/this._dur),Zv(this,i,r,o,a,h,c,l)?this.resetTo(i,r,o,a,1):(wc(this,0),this.parent||Im(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Pa(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Rn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,Zs&&Zs.vars.overwrite!==!0)._first||Pa(this),this.parent&&o!==this.timeline.totalDuration()&&To(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Bi(i):a,c=this._ptLookup,h=this._pt,f,d,u,p,_,m,g;if((!r||r==="all")&&Tv(a,l))return r==="all"&&(this._pt=0),Pa(this);for(f=this._op=this._op||[],r!=="all"&&(mn(r)&&(_={},Qn(r,function(y){return _[y]=1}),r=_),r=Jv(a,r)),g=a.length;g--;)if(~l.indexOf(a[g])){d=c[g],r==="all"?(f[g]=r,p=d,u={}):(u=f[g]=f[g]||{},p=r);for(_ in p)m=d&&d[_],m&&((!("kill"in m.d)||m.d.kill(_)===!0)&&Mc(this,m,"_pt"),delete d[_]),u!=="all"&&(u[_]=1)}return this._initted&&!this._pt&&h&&Pa(this),this},t.to=function(i,r){return new t(i,r,arguments[2])},t.from=function(i,r){return Da(1,arguments)},t.delayedCall=function(i,r,o,a){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,r,o){return Da(2,arguments)},t.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(i,r)},t.killTweensOf=function(i,r,o){return We.killTweensOf(i,r,o)},t})(za);Mi(tn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Qn("staggerTo,staggerFrom,staggerFromTo",function(s){tn[s]=function(){var t=new kn,e=gf.call(arguments,0);return e.splice(s==="staggerFromTo"?5:4,0,0),t[s].apply(t,e)}});var Ff=function(t,e,n){return t[e]=n},$m=function(t,e,n){return t[e](n)},Qv=function(t,e,n,i){return t[e](i.fp,n)},jv=function(t,e,n){return t.setAttribute(e,n)},Tc=function(t,e){return Je(t[e])?$m:yc(t[e])&&t.setAttribute?jv:Ff},Zm=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},ty=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Uf=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},Of=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},ey=function(t,e,n,i){for(var r=this._pt,o;r;)o=r._next,r.p===i&&r.modifier(t,e,n),r=o},ny=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?Mc(this,e,"_pt"):e.dep||(n=1),e=i;return!n},iy=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},Bf=function(t){for(var e=t._pt,n,i,r,o;e;){for(n=e._next,i=r;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:r=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=r},jn=(function(){function s(e,n,i,r,o,a,l,c,h){this.t=n,this.s=r,this.c=o,this.p=i,this.r=a||Zm,this.d=l||this,this.set=c||Ff,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=s.prototype;return t.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=iy,this.m=n,this.mt=r,this.tween=i},s})();Qn(Ef+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return Tf[s]=1});Si.TweenMax=Si.TweenLite=tn;Si.TimelineLite=Si.TimelineMax=kn;We=new kn({sortChildren:!1,defaults:Fa,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});pi.stringFilter=Pf;var Lr=[],fc={},sy=[],ym=0,ry=0,hf=function(t){return(fc[t]||sy).map(function(e){return e()})},ka=function(){var t=Date.now(),e=[];t-ym>2&&(hf("matchMediaInit"),Lr.forEach(function(n){var i=n.queries,r=n.conditions,o,a,l,c;for(a in i)o=as.matchMedia(i[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),hf("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),ym=t,hf("matchMedia"))},Jm=(function(){function s(e,n){this.selector=n&&_f(n),this.data=[],this._r=[],this.isReverted=!1,this.id=ry++,e&&this.add(e)}var t=s.prototype;return t.add=function(n,i,r){Je(n)&&(r=i,i=n,n=Je);var o=this,a=function(){var c=Be,h=o.selector,f;return c&&c!==o&&c.data.push(o),r&&(o.selector=_f(r)),Be=o,f=i.apply(o,arguments),Je(f)&&o._r.push(f),Be=c,o.selector=h,o.isReverted=!1,f};return o.last=a,n===Je?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=Be;Be=null,n(this),Be=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof tn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var r=this;if(n?(function(){for(var a=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,f){return f.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof kn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof tn)&&c.revert&&c.revert(n);r._r.forEach(function(h){return h(n,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=Lr.length;o--;)Lr[o].id===this.id&&Lr.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(ka):a.removeEventListener("change",ka)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},s})(),oy=(function(){function s(e){this.contexts=[],this.scope=e,Be&&Be.data.push(this)}var t=s.prototype;return t.add=function(n,i,r){cs(n)||(n={matches:n});var o=new Jm(0,r||this.scope),a=o.conditions={},l,c,h;Be&&!o.selector&&(o.selector=Be.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?h=1:(l=as.matchMedia(n[c]),l&&(Lr.indexOf(o)<0&&Lr.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(ka):l.addEventListener("change",ka),(o._mqs||(o._mqs=[])).push(l)));return h&&i(o,function(f){return o.add(null,f)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),vc={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return Vm(i)})},timeline:function(t){return new kn(t)},getTweensOf:function(t,e){return We.getTweensOf(t,e)},getProperty:function(t,e,n,i){mn(t)&&(t=Bi(t)[0]);var r=Ks(t||{}).get,o=n?Pm:Cm;return n==="native"&&(n=""),t&&(e?o((ui[e]&&ui[e].get||r)(t,e,n,i)):function(a,l,c){return o((ui[a]&&ui[a].get||r)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=Bi(t),t.length>1){var i=t.map(function(h){return Gn.quickSetter(h,e,n)}),r=i.length;return function(h){for(var f=r;f--;)i[f](h)}}t=t[0]||{};var o=ui[e],a=Ks(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(h){var f=new o;Mo._pt=0,f.init(t,n?h+n:h,Mo,0,[t]),f.render(1,f),Mo._pt&&Of(1,Mo)}:a.set(t,l);return o?c:function(h){return c(t,l,n?h+n:h,a,1)}},quickTo:function(t,e,n){var i,r=Gn.to(t,Mi((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,h){return r.resetTo(e,l,c,h)};return o.tween=r,o},isTweening:function(t){return We.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Ir(t.ease,Fa.ease)),mm(Fa,t||{})},config:function(t){return mm(pi,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,r=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!ui[a]&&!Si[a]&&Ua(e+" effect requires "+a+" plugin.")}),of[e]=function(a,l,c){return n(Bi(a),Mi(l||{},r),c)},o&&(kn.prototype[e]=function(a,l,c){return this.add(of[e](a,cs(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){_e[t]=Ir(e)},parseEase:function(t,e){return arguments.length?Ir(t,e):_e},getById:function(t){return We.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new kn(t),i,r;for(n.smoothChildTiming=di(t.smoothChildTiming),We.remove(n),n._dp=0,n._time=n._tTime=We._time,i=We._first;i;)r=i._next,(e||!(!i._dur&&i instanceof tn&&i.vars.onComplete===i._targets[0]))&&ls(n,i,i._start-i._delay),i=r;return ls(We,n,0),n},context:function(t,e){return t?new Jm(t,e):Be},matchMedia:function(t){return new oy(t)},matchMediaRefresh:function(){return Lr.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||ka()},addEventListener:function(t,e){var n=fc[t]||(fc[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=fc[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:Ov,wrapYoyo:Bv,distribute:Om,random:zm,snap:Bm,normalize:Uv,getUnit:Cn,clamp:Lv,splitColor:Wm,toArray:Bi,selector:_f,mapRange:Hm,pipe:Nv,unitize:Fv,interpolate:zv,shuffle:Um},install:Tm,effects:of,ticker:fi,updateRoot:kn.updateRoot,plugins:ui,globalTimeline:We,core:{PropTween:jn,globals:Em,Tween:tn,Timeline:kn,Animation:za,getCache:Ks,_removeLinkedListItem:Mc,reverting:function(){return Rn},context:function(t){return t&&Be&&(Be.data.push(t),t._ctx=Be),Be},suppressOverwrites:function(t){return yf=t}}};Qn("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return vc[s]=tn[s]});fi.add(kn.updateRoot);Mo=vc.to({},{duration:0});var ay=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},ly=function(t,e){var n=t._targets,i,r,o;for(i in e)for(r=n.length;r--;)o=t._ptLookup[r][i],o&&(o=o.d)&&(o._pt&&(o=ay(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[r],i))},uf=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,r,o){o._onInit=function(a){var l,c;if(mn(r)&&(l={},Qn(r,function(h){return l[h]=1}),r=l),e){l={};for(c in r)l[c]=e(r[c]);r=l}ly(a,r)}}}},Gn=vc.registerPlugin({name:"attr",init:function(t,e,n,i,r){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)Rn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},uf("roundProps",xf),uf("modifiers"),uf("snap",Bm))||vc;tn.version=kn.version=Gn.version="3.15.1";wm=1;Sf()&&Eo();var cy=_e.Power0,hy=_e.Power1,uy=_e.Power2,fy=_e.Power3,dy=_e.Power4,py=_e.Linear,my=_e.Quad,gy=_e.Cubic,_y=_e.Quart,xy=_e.Quint,vy=_e.Strong,yy=_e.Elastic,Sy=_e.Back,My=_e.SteppedEase,by=_e.Bounce,wy=_e.Sine,Ty=_e.Expo,Ey=_e.Circ;var Km,tr,Co,Wf,zr,Ay,Qm,Xf,Ry=function(){return typeof window<"u"},As={},Br=180/Math.PI,Po=Math.PI/180,Ro=Math.atan2,jm=1e8,qf=/([A-Z])/g,Cy=/(left|right|width|margin|padding|x)/i,Py=/[\s,\(]\S/,hs={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},kf=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Iy=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Ly=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},Dy=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},Ny=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},a0=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},l0=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},Fy=function(t,e,n){return t.style[e]=n},Uy=function(t,e,n){return t.style.setProperty(e,n)},Oy=function(t,e,n){return t._gsap[e]=n},By=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},zy=function(t,e,n,i,r){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(r,o)},ky=function(t,e,n,i,r){var o=t._gsap;o[e]=n,o.renderTransform(r,o)},Xe="transform",mi=Xe+"Origin",Hy=function s(t,e){var n=this,i=this.target,r=i.style,o=i._gsap;if(t in As&&r){if(this.tfm=this.tfm||{},t!=="transform")t=hs[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=Es(i,a)}):this.tfm[t]=o.x?o[t]:Es(i,t),t===mi&&(this.tfm.zOrigin=o.zOrigin);else return hs.transform.split(",").forEach(function(a){return s.call(n,a,e)});if(this.props.indexOf(Xe)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(mi,e,"")),t=Xe}(r||e)&&this.props.push(t,e,r[t])},c0=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},Gy=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,r,o;for(r=0;r<t.length;r+=3)t[r+1]?t[r+1]===2?e[t[r]](t[r+2]):e[t[r]]=t[r+2]:t[r+2]?n[t[r]]=t[r+2]:n.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(qf,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=Xf(),(!r||!r.isStart)&&!n[Xe]&&(c0(n),i.zOrigin&&n[mi]&&(n[mi]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},h0=function(t,e){var n={target:t,props:[],revert:Gy,save:Hy};return t._gsap||Gn.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},u0,Hf=function(t,e){var n=tr.createElementNS?tr.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):tr.createElement(t);return n&&n.style?n:tr.createElement(t)},bi=function s(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(qf,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&s(t,Io(e)||e,1)||""},t0="O,Moz,ms,Ms,Webkit".split(","),Io=function(t,e,n){var i=e||zr,r=i.style,o=5;if(t in r&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(t0[o]+t in r););return o<0?null:(o===3?"ms":o>=0?t0[o]:"")+t},Gf=function(){Ry()&&window.document&&(Km=window,tr=Km.document,Co=tr.documentElement,zr=Hf("div")||{style:{}},Ay=Hf("div"),Xe=Io(Xe),mi=Xe+"Origin",zr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",u0=!!Io("perspective"),Xf=Gn.core.reverting,Wf=1)},e0=function(t){var e=t.ownerSVGElement,n=Hf("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),r;i.style.display="block",n.appendChild(i),Co.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),Co.removeChild(n),r},n0=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},f0=function(t){var e,n;try{e=t.getBBox()}catch{e=e0(t),n=1}return e&&(e.width||e.height)||n||(e=e0(t)),e&&!e.width&&!e.x&&!e.y?{x:+n0(t,["x","cx","x1"])||0,y:+n0(t,["y","cy","y1"])||0,width:0,height:0}:e},d0=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&f0(t))},nr=function(t,e){if(e){var n=t.style,i;e in As&&e!==mi&&(e=Xe),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(qf,"-$1").toLowerCase())):n.removeAttribute(e)}},er=function(t,e,n,i,r,o){var a=new jn(t._pt,e,n,0,1,o?l0:a0);return t._pt=a,a.b=i,a.e=r,t._props.push(n),a},i0={deg:1,rad:1,turn:1},Vy={grid:1,flex:1},ir=function s(t,e,n,i){var r=parseFloat(n)||0,o=(n+"").trim().substr((r+"").length)||"px",a=zr.style,l=Cy.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),f=100,d=i==="px",u=i==="%",p,_,m,g;if(i===o||!r||i0[i]||i0[o])return r;if(o!=="px"&&!d&&(r=s(t,e,n,"px")),g=t.getCTM&&d0(t),(u||o==="%")&&(As[e]||~e.indexOf("adius")))return p=g?t.getBBox()[l?"width":"height"]:t[h],Ke(u?r/p*f:r/100*p);if(a[l?"width":"height"]=f+(d?o:i),_=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,g&&(_=(t.ownerSVGElement||{}).parentNode),(!_||_===tr||!_.appendChild)&&(_=tr.body),m=_._gsap,m&&u&&m.width&&l&&m.time===fi.time&&!m.uncache)return Ke(r/m.width*f);if(u&&(e==="height"||e==="width")){var y=t.style[e];t.style[e]=f+i,p=t[h],y?t.style[e]=y:nr(t,e)}else(u||o==="%")&&!Vy[bi(_,"display")]&&(a.position=bi(t,"position")),_===t&&(a.position="static"),_.appendChild(zr),p=zr[h],_.removeChild(zr),a.position="absolute";return l&&u&&(m=Ks(_),m.time=fi.time,m.width=_[h]),Ke(d?p*r/f:p&&r?f/p*r:0)},Es=function(t,e,n,i){var r;return Wf||Gf(),e in hs&&e!=="transform"&&(e=hs[e],~e.indexOf(",")&&(e=e.split(",")[0])),As[e]&&e!=="transform"?(r=Wa(t,i),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:Ac(bi(t,mi))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=Ec[e]&&Ec[e](t,e,n)||bi(t,e)||Rf(t,e)||(e==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?ir(t,e,r,n)+n:r},Wy=function(t,e,n,i){if(!n||n==="none"){var r=Io(e,t,1),o=r&&bi(t,r,1);o&&o!==n?(e=r,n=o):e==="borderColor"&&(n=bi(t,"borderTopColor"))}var a=new jn(this._pt,t.style,e,0,1,Uf),l=0,c=0,h,f,d,u,p,_,m,g,y,M,x,S;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=bi(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=t.style[e],t.style[e]=i,i=bi(t,e)||i,_?t.style[e]=_:nr(t,e)),h=[n,i],Pf(h),n=h[0],i=h[1],d=n.match(Dr)||[],S=i.match(Dr)||[],S.length){for(;f=Dr.exec(i);)m=f[0],y=i.substring(l,f.index),p?p=(p+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(p=1),m!==(_=d[c++]||"")&&(u=parseFloat(_)||0,x=_.substr((u+"").length),m.charAt(1)==="="&&(m=Nr(u,m)+x),g=parseFloat(m),M=m.substr((g+"").length),l=Dr.lastIndex-M.length,M||(M=M||pi.units[e]||x,l===i.length&&(i+=M,a.e+=M)),x!==M&&(u=ir(t,e,_,M)||0),a._pt={_next:a._pt,p:y||c===1?y:",",s:u,c:g-u,m:p&&p<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?l0:a0;return bf.test(i)&&(a.e=0),this._pt=a,a},s0={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Xy=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=s0[n]||n,e[1]=s0[i]||i,e.join(" ")},qy=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,r=e.u,o=n._gsap,a,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)a=r[c],As[a]&&(l=1,a=a==="transformOrigin"?mi:Xe),nr(n,a);l&&(nr(n,Xe),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Wa(n,1),o.uncache=1,c0(i)))}},Ec={clearProps:function(t,e,n,i,r){if(r.data!=="isFromStart"){var o=t._pt=new jn(t._pt,e,n,0,0,qy);return o.u=i,o.pr=-10,o.tween=r,t._props.push(n),1}}},Va=[1,0,0,1,0,0],p0={},m0=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},r0=function(t){var e=bi(t,Xe);return m0(e)?Va:e.substr(7).match(Mf).map(Ke)},Yf=function(t,e){var n=t._gsap||Ks(t),i=t.style,r=r0(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?Va:r):(r===Va&&!t.offsetParent&&t!==Co&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,Co.appendChild(t)),r=r0(t),l?i.display=l:nr(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):Co.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Vf=function(t,e,n,i,r,o){var a=t._gsap,l=r||Yf(t,!0),c=a.xOrigin||0,h=a.yOrigin||0,f=a.xOffset||0,d=a.yOffset||0,u=l[0],p=l[1],_=l[2],m=l[3],g=l[4],y=l[5],M=e.split(" "),x=parseFloat(M[0])||0,S=parseFloat(M[1])||0,b,v,w,P;n?l!==Va&&(v=u*m-p*_)&&(w=x*(m/v)+S*(-_/v)+(_*y-m*g)/v,P=x*(-p/v)+S*(u/v)-(u*y-p*g)/v,x=w,S=P):(b=f0(t),x=b.x+(~M[0].indexOf("%")?x/100*b.width:x),S=b.y+(~(M[1]||M[0]).indexOf("%")?S/100*b.height:S)),i||i!==!1&&a.smooth?(g=x-c,y=S-h,a.xOffset=f+(g*u+y*_)-g,a.yOffset=d+(g*p+y*m)-y):a.xOffset=a.yOffset=0,a.xOrigin=x,a.yOrigin=S,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[mi]="0px 0px",o&&(er(o,a,"xOrigin",c,x),er(o,a,"yOrigin",h,S),er(o,a,"xOffset",f,a.xOffset),er(o,a,"yOffset",d,a.yOffset)),t.setAttribute("data-svg-origin",x+" "+S)},Wa=function(t,e){var n=t._gsap||new If(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,r=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=bi(t,mi)||"0",h,f,d,u,p,_,m,g,y,M,x,S,b,v,w,P,E,D,L,N,C,O,F,B,$,G,I,q,dt,At,Y,ht;return h=f=d=_=m=g=y=M=x=0,u=p=1,n.svg=!!(t.getCTM&&d0(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Xe]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Xe]!=="none"?l[Xe]:"")),i.scale=i.rotate=i.translate="none"),v=Yf(t,n.svg),n.svg&&(n.uncache?($=t.getBBox(),c=n.xOrigin-$.x+"px "+(n.yOrigin-$.y)+"px",B=""):B=!e&&t.getAttribute("data-svg-origin"),Vf(t,B||c,!!B||n.originIsAbsolute,n.smooth!==!1,v)),S=n.xOrigin||0,b=n.yOrigin||0,v!==Va&&(D=v[0],L=v[1],N=v[2],C=v[3],h=O=v[4],f=F=v[5],v.length===6?(u=Math.sqrt(D*D+L*L),p=Math.sqrt(C*C+N*N),_=D||L?Ro(L,D)*Br:0,y=N||C?Ro(N,C)*Br+_:0,y&&(p*=Math.abs(Math.cos(y*Po))),n.svg&&(h-=S-(S*D+b*N),f-=b-(S*L+b*C))):(ht=v[6],At=v[7],I=v[8],q=v[9],dt=v[10],Y=v[11],h=v[12],f=v[13],d=v[14],w=Ro(ht,dt),m=w*Br,w&&(P=Math.cos(-w),E=Math.sin(-w),B=O*P+I*E,$=F*P+q*E,G=ht*P+dt*E,I=O*-E+I*P,q=F*-E+q*P,dt=ht*-E+dt*P,Y=At*-E+Y*P,O=B,F=$,ht=G),w=Ro(-N,dt),g=w*Br,w&&(P=Math.cos(-w),E=Math.sin(-w),B=D*P-I*E,$=L*P-q*E,G=N*P-dt*E,Y=C*E+Y*P,D=B,L=$,N=G),w=Ro(L,D),_=w*Br,w&&(P=Math.cos(w),E=Math.sin(w),B=D*P+L*E,$=O*P+F*E,L=L*P-D*E,F=F*P-O*E,D=B,O=$),m&&Math.abs(m)+Math.abs(_)>359.9&&(m=_=0,g=180-g),u=Ke(Math.sqrt(D*D+L*L+N*N)),p=Ke(Math.sqrt(F*F+ht*ht)),w=Ro(O,F),y=Math.abs(w)>2e-4?w*Br:0,x=Y?1/(Y<0?-Y:Y):0),n.svg&&(B=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!m0(bi(t,Xe)),B&&t.setAttribute("transform",B))),Math.abs(y)>90&&Math.abs(y)<270&&(r?(u*=-1,y+=_<=0?180:-180,_+=_<=0?180:-180):(p*=-1,y+=y<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=f-((n.yPercent=f&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-f)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=Ke(u),n.scaleY=Ke(p),n.rotation=Ke(_)+a,n.rotationX=Ke(m)+a,n.rotationY=Ke(g)+a,n.skewX=y+a,n.skewY=M+a,n.transformPerspective=x+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[mi]=Ac(c)),n.xOffset=n.yOffset=0,n.force3D=pi.force3D,n.renderTransform=n.svg?$y:u0?g0:Yy,n.uncache=0,n},Ac=function(t){return(t=t.split(" "))[0]+" "+t[1]},zf=function(t,e,n){var i=Cn(e);return Ke(parseFloat(e)+parseFloat(ir(t,"x",n+"px",i)))+i},Yy=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,g0(t,e)},Ur="0deg",Ga="0px",Or=") ",g0=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,h=n.rotationY,f=n.rotationX,d=n.skewX,u=n.skewY,p=n.scaleX,_=n.scaleY,m=n.transformPerspective,g=n.force3D,y=n.target,M=n.zOrigin,x="",S=g==="auto"&&t&&t!==1||g===!0;if(M&&(f!==Ur||h!==Ur)){var b=parseFloat(h)*Po,v=Math.sin(b),w=Math.cos(b),P;b=parseFloat(f)*Po,P=Math.cos(b),o=zf(y,o,v*P*-M),a=zf(y,a,-Math.sin(b)*-M),l=zf(y,l,w*P*-M+M)}m!==Ga&&(x+="perspective("+m+Or),(i||r)&&(x+="translate("+i+"%, "+r+"%) "),(S||o!==Ga||a!==Ga||l!==Ga)&&(x+=l!==Ga||S?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Or),c!==Ur&&(x+="rotate("+c+Or),h!==Ur&&(x+="rotateY("+h+Or),f!==Ur&&(x+="rotateX("+f+Or),(d!==Ur||u!==Ur)&&(x+="skew("+d+", "+u+Or),(p!==1||_!==1)&&(x+="scale("+p+", "+_+Or),y.style[Xe]=x||"translate(0, 0)"},$y=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,h=n.skewY,f=n.scaleX,d=n.scaleY,u=n.target,p=n.xOrigin,_=n.yOrigin,m=n.xOffset,g=n.yOffset,y=n.forceCSS,M=parseFloat(o),x=parseFloat(a),S,b,v,w,P;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=Po,c*=Po,S=Math.cos(l)*f,b=Math.sin(l)*f,v=Math.sin(l-c)*-d,w=Math.cos(l-c)*d,c&&(h*=Po,P=Math.tan(c-h),P=Math.sqrt(1+P*P),v*=P,w*=P,h&&(P=Math.tan(h),P=Math.sqrt(1+P*P),S*=P,b*=P)),S=Ke(S),b=Ke(b),v=Ke(v),w=Ke(w)):(S=f,w=d,b=v=0),(M&&!~(o+"").indexOf("px")||x&&!~(a+"").indexOf("px"))&&(M=ir(u,"x",o,"px"),x=ir(u,"y",a,"px")),(p||_||m||g)&&(M=Ke(M+p-(p*S+_*v)+m),x=Ke(x+_-(p*b+_*w)+g)),(i||r)&&(P=u.getBBox(),M=Ke(M+i/100*P.width),x=Ke(x+r/100*P.height)),P="matrix("+S+","+b+","+v+","+w+","+M+","+x+")",u.setAttribute("transform",P),y&&(u.style[Xe]=P)},Zy=function(t,e,n,i,r){var o=360,a=mn(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?Br:1),c=l-i,h=i+c+"deg",f,d;return a&&(f=r.split("_")[1],f==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),f==="cw"&&c<0?c=(c+o*jm)%o-~~(c/o)*o:f==="ccw"&&c>0&&(c=(c-o*jm)%o-~~(c/o)*o)),t._pt=d=new jn(t._pt,e,n,i,c,Iy),d.e=h,d.u="deg",t._props.push(n),d},o0=function(t,e){for(var n in e)t[n]=e[n];return t},Jy=function(t,e,n){var i=o0({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,h,f,d,u,p;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Xe]=e,a=Wa(n,1),nr(n,Xe),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Xe],o[Xe]=e,a=Wa(n,1),o[Xe]=c);for(l in As)c=i[l],h=a[l],c!==h&&r.indexOf(l)<0&&(u=Cn(c),p=Cn(h),f=u!==p?ir(n,l,c,p):parseFloat(c),d=parseFloat(h),t._pt=new jn(t._pt,a,l,f,d-f,kf),t._pt.u=p||0,t._props.push(l));o0(a,i)};Qn("padding,margin,Width,Radius",function(s,t){var e="Top",n="Right",i="Bottom",r="Left",o=(t<3?[e,n,i,r]:[e+r,e+n,i+n,i+r]).map(function(a){return t<2?s+a:"border"+a+s});Ec[t>1?"border"+s:s]=function(a,l,c,h,f){var d,u;if(arguments.length<4)return d=o.map(function(p){return Es(a,p,c)}),u=d.join(" "),u.split(d[0]).length===5?d[0]:u;d=(h+"").split(" "),u={},o.forEach(function(p,_){return u[p]=d[_]=d[_]||d[(_-1)/2|0]}),a.init(l,u,f)}});var $f={name:"css",register:Gf,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,r){var o=this._props,a=t.style,l=n.vars.startAt,c,h,f,d,u,p,_,m,g,y,M,x,S,b,v,w,P;Wf||Gf(),this.styles=this.styles||h0(t),w=this.styles.props,this.tween=n;for(_ in e)if(_!=="autoRound"&&(h=e[_],!(ui[_]&&Df(_,e,n,i,t,r)))){if(u=typeof h,p=Ec[_],u==="function"&&(h=h.call(n,i,t,r),u=typeof h),u==="string"&&~h.indexOf("random(")&&(h=Ao(h)),p)p(this,t,_,h,n)&&(v=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(_)+"").trim(),h+="",ws.lastIndex=0,ws.test(c)||(m=Cn(c),g=Cn(h),g?m!==g&&(c=ir(t,_,c,g)+g):m&&(h+=m)),this.add(a,"setProperty",c,h,i,r,0,0,_),o.push(_),w.push(_,0,a[_]);else if(u!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,t,r):l[_],mn(c)&&~c.indexOf("random(")&&(c=Ao(c)),Cn(c+"")||c==="auto"||(c+=pi.units[_]||Cn(Es(t,_))||""),(c+"").charAt(1)==="="&&(c=Es(t,_))):c=Es(t,_),d=parseFloat(c),y=u==="string"&&h.charAt(1)==="="&&h.substr(0,2),y&&(h=h.substr(2)),f=parseFloat(h),_ in hs&&(_==="autoAlpha"&&(d===1&&Es(t,"visibility")==="hidden"&&f&&(d=0),w.push("visibility",0,a.visibility),er(this,a,"visibility",d?"inherit":"hidden",f?"inherit":"hidden",!f)),_!=="scale"&&_!=="transform"&&(_=hs[_],~_.indexOf(",")&&(_=_.split(",")[0]))),M=_ in As,M){if(this.styles.save(_),P=h,u==="string"&&h.substring(0,6)==="var(--"){if(h=bi(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var E=t.style.perspective;t.style.perspective=h,h=bi(t,"perspective"),E?t.style.perspective=E:nr(t,"perspective")}f=parseFloat(h)}if(x||(S=t._gsap,S.renderTransform&&!e.parseTransform||Wa(t,e.parseTransform),b=e.smoothOrigin!==!1&&S.smooth,x=this._pt=new jn(this._pt,a,Xe,0,1,S.renderTransform,S,0,-1),x.dep=1),_==="scale")this._pt=new jn(this._pt,S,"scaleY",S.scaleY,(y?Nr(S.scaleY,y+f):f)-S.scaleY||0,kf),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){w.push(mi,0,a[mi]),h=Xy(h),S.svg?Vf(t,h,0,b,0,this):(g=parseFloat(h.split(" ")[2])||0,g!==S.zOrigin&&er(this,S,"zOrigin",S.zOrigin,g),er(this,a,_,Ac(c),Ac(h)));continue}else if(_==="svgOrigin"){Vf(t,h,1,b,0,this);continue}else if(_ in p0){Zy(this,S,_,d,y?Nr(d,y+h):h);continue}else if(_==="smoothOrigin"){er(this,S,"smooth",S.smooth,h);continue}else if(_==="force3D"){S[_]=h;continue}else if(_==="transform"){Jy(this,h,t);continue}}else _ in a||(_=Io(_)||_);if(M||(f||f===0)&&(d||d===0)&&!Py.test(h)&&_ in a)m=(c+"").substr((d+"").length),f||(f=0),g=Cn(h)||(_ in pi.units?pi.units[_]:m),m!==g&&(d=ir(t,_,c,g)),this._pt=new jn(this._pt,M?S:a,_,d,(y?Nr(d,y+f):f)-d,!M&&(g==="px"||_==="zIndex")&&e.autoRound!==!1?Ny:kf),this._pt.u=g||0,M&&P!==h?(this._pt.b=c,this._pt.e=P,this._pt.r=Dy):m!==g&&g!=="%"&&(this._pt.b=c,this._pt.r=Ly);else if(_ in a)Wy.call(this,t,_,c,y?y+h:h);else if(_ in t)this.add(t,_,c||t[_],y?y+h:h,i,r);else if(_!=="parseTransform"){Sc(_,h);continue}M||(_ in a?w.push(_,0,a[_]):typeof t[_]=="function"?w.push(_,2,t[_]()):w.push(_,1,c||t[_])),o.push(_)}}v&&Bf(this)},render:function(t,e){if(e.tween._time||!Xf())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:Es,aliases:hs,getSetter:function(t,e,n){var i=hs[e];return i&&i.indexOf(",")<0&&(e=i),e in As&&e!==mi&&(t._gsap.x||Es(t,"x"))?n&&Qm===n?e==="scale"?By:Oy:(Qm=n||{})&&(e==="scale"?zy:ky):t.style&&!yc(t.style[e])?Fy:~e.indexOf("-")?Uy:Tc(t,e)},core:{_removeProperty:nr,_getMatrix:Yf}};Gn.utils.checkPrefix=Io;Gn.core.getStyleSaver=h0;(function(s,t,e,n){var i=Qn(s+","+t+","+e,function(r){As[r]=1});Qn(t,function(r){pi.units[r]="deg",p0[r]=1}),hs[i[13]]=s+","+t,Qn(n,function(r){var o=r.split(":");hs[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Qn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){pi.units[s]="px"});Gn.registerPlugin($f);var Pn=Gn.registerPlugin($f)||Gn,vA=Pn.core.Tween;function _0(s,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(s,n.key,n)}}function Ky(s,t,e){return t&&_0(s.prototype,t),e&&_0(s,e),s}var In,Pc,Qy,gi,sr,rr,Do,v0,kr,No,y0,Rs,Zi,S0,M0=function(){return In||typeof window<"u"&&(In=window.gsap)&&In.registerPlugin&&In},b0=1,Lo=[],ae=[],Ji=[],qa=Date.now,Zf=function(t,e){return e},jy=function(){var t=No.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,ae),i.push.apply(i,Ji),ae=n,Ji=i,Zf=function(o,a){return e[o](a)}},Ps=function(t,e){return~Ji.indexOf(t)&&Ji[Ji.indexOf(t)+1][e]},Ya=function(t){return!!~y0.indexOf(t)},ei=function(t,e,n,i,r){return t.addEventListener(e,n,{passive:i!==!1,capture:!!r})},ti=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Rc="scrollLeft",Cc="scrollTop",Jf=function(){return Rs&&Rs.isPressed||ae.cache++},Ic=function(t,e){var n=function i(r){if(r||r===0){b0&&gi.history.scrollRestoration!=="manual"&&(gi.history.scrollRestoration="manual");var o=Rs&&Rs.isPressed;r=i.v=Math.round(r)||(Rs&&Rs.iOS?1:0),t(r),i.cacheID=ae.cache,o&&Zf("ss",r)}else(e||ae.cache!==i.cacheID||Zf("ref"))&&(i.cacheID=ae.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},Vn={s:Rc,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Ic(function(s){return arguments.length?gi.scrollTo(s,an.sc()):gi.pageXOffset||sr[Rc]||rr[Rc]||Do[Rc]||0})},an={s:Cc,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Vn,sc:Ic(function(s){return arguments.length?gi.scrollTo(Vn.sc(),s):gi.pageYOffset||sr[Cc]||rr[Cc]||Do[Cc]||0})},ni=function(t,e){return(e&&e._ctx&&e._ctx.selector||In.utils.toArray)(t)[0]||(typeof t=="string"&&In.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},tS=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},Cs=function(t,e){var n=e.s,i=e.sc;Ya(t)&&(t=sr.scrollingElement||rr);var r=ae.indexOf(t),o=i===an.sc?1:2;!~r&&(r=ae.push(t)-1),ae[r+o]||ei(t,"scroll",Jf);var a=ae[r+o],l=a||(ae[r+o]=Ic(Ps(t,n),!0)||(Ya(t)?i:Ic(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,a||(l.smooth=In.getProperty(t,"scrollBehavior")==="smooth"),l},Lc=function(t,e,n){var i=t,r=t,o=qa(),a=o,l=e||50,c=Math.max(500,l*3),h=function(p,_){var m=qa();_||m-o>l?(r=i,i=p,a=o,o=m):n?i+=p:i=r+(p-r)/(m-a)*(o-a)},f=function(){r=i=n?0:i,a=o=0},d=function(p){var _=a,m=r,g=qa();return(p||p===0)&&p!==i&&h(p),o===a||g-a>c?0:(i+(n?m:-m))/((n?g:o)-_)*1e3};return{update:h,reset:f,getVelocity:d}},Xa=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},x0=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},w0=function(){No=In.core.globals().ScrollTrigger,No&&No.core&&jy()},T0=function(t){return In=t||M0(),!Pc&&In&&typeof document<"u"&&document.body&&(gi=window,sr=document,rr=sr.documentElement,Do=sr.body,y0=[gi,sr,rr,Do],Qy=In.utils.clamp,S0=In.core.context||function(){},kr="onpointerenter"in Do?"pointer":"mouse",v0=Qe.isTouch=gi.matchMedia&&gi.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in gi||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Zi=Qe.eventTypes=("ontouchstart"in rr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in rr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return b0=0},500),Pc=1),No||w0(),Pc};Vn.op=an;ae.cache=0;var Qe=(function(){function s(e){this.init(e)}var t=s.prototype;return t.init=function(n){Pc||T0(In)||console.warn("Please gsap.registerPlugin(Observer)"),No||w0();var i=n.tolerance,r=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,h=n.preventDefault,f=n.onStop,d=n.onStopDelay,u=n.ignore,p=n.wheelSpeed,_=n.event,m=n.onDragStart,g=n.onDragEnd,y=n.onDrag,M=n.onPress,x=n.onRelease,S=n.onRight,b=n.onLeft,v=n.onUp,w=n.onDown,P=n.onChangeX,E=n.onChangeY,D=n.onChange,L=n.onToggleX,N=n.onToggleY,C=n.onHover,O=n.onHoverEnd,F=n.onMove,B=n.ignoreCheck,$=n.isNormalizer,G=n.onGestureStart,I=n.onGestureEnd,q=n.onWheel,dt=n.onEnable,At=n.onDisable,Y=n.onClick,ht=n.scrollSpeed,bt=n.capture,It=n.allowClicks,_t=n.lockAxis,Dt=n.onLockAxis;this.target=a=ni(a)||rr,this.vars=n,u&&(u=In.utils.toArray(u)),i=i||1e-9,r=r||0,p=p||1,ht=ht||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(gi.getComputedStyle(Do).lineHeight)||22);var re,Bt,Gt,Rt,tt,gt,pt,V=this,nt=0,Lt=0,Mt=n.passive||!h&&n.passive!==!1,Ut=Cs(a,Vn),Jt=Cs(a,an),Zt=Ut(),k=Jt(),ee=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Zi[0]==="pointerdown",Kt=Ya(a),mt=a.ownerDocument||sr,J=[0,0,0],ft=[0,0,0],it=0,ct=function(){return it=qa()},A=function(Pt,lt){return(V.event=Pt)&&u&&tS(Pt.target,u)||lt&&ee&&Pt.pointerType!=="touch"||B&&B(Pt,lt)},T=function(){V._vx.reset(),V._vy.reset(),Bt.pause(),f&&f(V)},z=function(){var Pt=V.deltaX=x0(J),lt=V.deltaY=x0(ft),ot=Math.abs(Pt)>=i,Nt=Math.abs(lt)>=i;D&&(ot||Nt)&&D(V,Pt,lt,J,ft),ot&&(S&&V.deltaX>0&&S(V),b&&V.deltaX<0&&b(V),P&&P(V),L&&V.deltaX<0!=nt<0&&L(V),nt=V.deltaX,J[0]=J[1]=J[2]=0),Nt&&(w&&V.deltaY>0&&w(V),v&&V.deltaY<0&&v(V),E&&E(V),N&&V.deltaY<0!=Lt<0&&N(V),Lt=V.deltaY,ft[0]=ft[1]=ft[2]=0),(Rt||Gt)&&(F&&F(V),Gt&&(m&&Gt===1&&m(V),y&&y(V),Gt=0),Rt=!1),gt&&!(gt=!1)&&Dt&&Dt(V),tt&&(q(V),tt=!1),re=0},ut=function(Pt,lt,ot){J[ot]+=Pt,ft[ot]+=lt,V._vx.update(Pt),V._vy.update(lt),c?re||(re=requestAnimationFrame(z)):z()},st=function(Pt,lt){_t&&!pt&&(V.axis=pt=Math.abs(Pt)>Math.abs(lt)?"x":"y",gt=!0),pt!=="y"&&(J[2]+=Pt,V._vx.update(Pt,!0)),pt!=="x"&&(ft[2]+=lt,V._vy.update(lt,!0)),c?re||(re=requestAnimationFrame(z)):z()},xt=function(Pt){if(!A(Pt,1)){Pt=Xa(Pt,h);var lt=Pt.clientX,ot=Pt.clientY,Nt=lt-V.x,at=ot-V.y,kt=V.isDragging;V.x=lt,V.y=ot,(kt||(Nt||at)&&(Math.abs(V.startX-lt)>=r||Math.abs(V.startY-ot)>=r))&&(Gt||(Gt=kt?2:1),kt||(V.isDragging=!0),st(Nt,at))}},wt=V.onPress=function(St){A(St,1)||St&&St.button||(V.axis=pt=null,Bt.pause(),V.isPressed=!0,St=Xa(St),nt=Lt=0,V.startX=V.x=St.clientX,V.startY=V.y=St.clientY,V._vx.reset(),V._vy.reset(),ei($?a:mt,Zi[1],xt,Mt,!0),V.deltaX=V.deltaY=0,M&&M(V))},X=V.onRelease=function(St){if(!A(St,1)){ti($?a:mt,Zi[1],xt,!0);var Pt=!isNaN(V.y-V.startY),lt=V.isDragging,ot=lt&&(Math.abs(V.x-V.startX)>3||Math.abs(V.y-V.startY)>3),Nt=Xa(St);!ot&&Pt&&(V._vx.reset(),V._vy.reset(),h&&It&&In.delayedCall(.08,function(){if(qa()-it>300&&!St.defaultPrevented){if(St.target.click)St.target.click();else if(mt.createEvent){var at=mt.createEvent("MouseEvents");at.initMouseEvent("click",!0,!0,gi,1,Nt.screenX,Nt.screenY,Nt.clientX,Nt.clientY,!1,!1,!1,!1,0,null),St.target.dispatchEvent(at)}}})),V.isDragging=V.isGesturing=V.isPressed=!1,f&&lt&&!$&&Bt.restart(!0),Gt&&z(),g&&lt&&g(V),x&&x(V,ot)}},Q=function(Pt){return Pt.touches&&Pt.touches.length>1&&(V.isGesturing=!0)&&G(Pt,V.isDragging)},vt=function(){return(V.isGesturing=!1)||I(V)},U=function(Pt){if(!A(Pt)){var lt=Ut(),ot=Jt();ut((lt-Zt)*ht,(ot-k)*ht,1),Zt=lt,k=ot,f&&Bt.restart(!0)}},rt=function(Pt){if(!A(Pt)){Pt=Xa(Pt,h),q&&(tt=!0);var lt=(Pt.deltaMode===1?l:Pt.deltaMode===2?gi.innerHeight:1)*p;ut(Pt.deltaX*lt,Pt.deltaY*lt,0),f&&!$&&Bt.restart(!0)}},et=function(Pt){if(!A(Pt)){var lt=Pt.clientX,ot=Pt.clientY,Nt=lt-V.x,at=ot-V.y;V.x=lt,V.y=ot,Rt=!0,f&&Bt.restart(!0),(Nt||at)&&st(Nt,at)}},Tt=function(Pt){V.event=Pt,C(V)},yt=function(Pt){V.event=Pt,O(V)},Ct=function(Pt){return A(Pt)||Xa(Pt,h)&&Y(V)};Bt=V._dc=In.delayedCall(d||.25,T).pause(),V.deltaX=V.deltaY=0,V._vx=Lc(0,50,!0),V._vy=Lc(0,50,!0),V.scrollX=Ut,V.scrollY=Jt,V.isDragging=V.isGesturing=V.isPressed=!1,S0(this),V.enable=function(St){return V.isEnabled||(ei(Kt?mt:a,"scroll",Jf),o.indexOf("scroll")>=0&&ei(Kt?mt:a,"scroll",U,Mt,bt),o.indexOf("wheel")>=0&&ei(a,"wheel",rt,Mt,bt),(o.indexOf("touch")>=0&&v0||o.indexOf("pointer")>=0)&&(ei(a,Zi[0],wt,Mt,bt),ei(mt,Zi[2],X),ei(mt,Zi[3],X),It&&ei(a,"click",ct,!0,!0),Y&&ei(a,"click",Ct),G&&ei(mt,"gesturestart",Q),I&&ei(mt,"gestureend",vt),C&&ei(a,kr+"enter",Tt),O&&ei(a,kr+"leave",yt),F&&ei(a,kr+"move",et)),V.isEnabled=!0,V.isDragging=V.isGesturing=V.isPressed=Rt=Gt=!1,V._vx.reset(),V._vy.reset(),Zt=Ut(),k=Jt(),St&&St.type&&wt(St),dt&&dt(V)),V},V.disable=function(){V.isEnabled&&(Lo.filter(function(St){return St!==V&&Ya(St.target)}).length||ti(Kt?mt:a,"scroll",Jf),V.isPressed&&(V._vx.reset(),V._vy.reset(),ti($?a:mt,Zi[1],xt,!0)),ti(Kt?mt:a,"scroll",U,bt),ti(a,"wheel",rt,bt),ti(a,Zi[0],wt,bt),ti(mt,Zi[2],X),ti(mt,Zi[3],X),ti(a,"click",ct,!0),ti(a,"click",Ct),ti(mt,"gesturestart",Q),ti(mt,"gestureend",vt),ti(a,kr+"enter",Tt),ti(a,kr+"leave",yt),ti(a,kr+"move",et),V.isEnabled=V.isPressed=V.isDragging=!1,At&&At(V))},V.kill=V.revert=function(){V.disable();var St=Lo.indexOf(V);St>=0&&Lo.splice(St,1),Rs===V&&(Rs=0)},Lo.push(V),$&&Ya(a)&&(Rs=V),V.enable(_)},Ky(s,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),s})();Qe.version="3.15.1";Qe.create=function(s){return new Qe(s)};Qe.register=T0;Qe.getAll=function(){return Lo.slice()};Qe.getById=function(s){return Lo.filter(function(t){return t.vars.id===s})[0]};M0()&&In.registerPlugin(Qe);var Wt,Bo,he,Ee,Ei,be,hd,$c,ol,tl,Za,Dc,Wn,Kc,id,si,E0,A0,zo,V0,Kf,W0,ii,sd,X0,q0,or,rd,ud,ko,fd,ar,od,Qf,Nc=1,Xn=Date.now,jf=Xn(),Hi=0,Ja=0,R0=function(t,e,n){var i=Ti(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},C0=function(t,e){return e&&(!Ti(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},eS=function s(){return Ja&&requestAnimationFrame(s)},P0=function(){return Kc=1},I0=function(){return Kc=0},us=function(t){return t},Ka=function(t){return Math.round(t*1e5)/1e5||0},Y0=function(){return typeof window<"u"},$0=function(){return Wt||Y0()&&(Wt=window.gsap)&&Wt.registerPlugin&&Wt},qr=function(t){return!!~hd.indexOf(t)},Z0=function(t){return(t==="Height"?fd:he["inner"+t])||Ei["client"+t]||be["client"+t]},J0=function(t){return Ps(t,"getBoundingClientRect")||(qr(t)?function(){return Yc.width=he.innerWidth,Yc.height=fd,Yc}:function(){return Is(t)})},nS=function(t,e,n){var i=n.d,r=n.d2,o=n.a;return(o=Ps(t,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(e?Z0(r):t["client"+r])||0}},iS=function(t,e){return!e||~Ji.indexOf(t)?J0(t):function(){return Yc}},fs=function(t,e){var n=e.s,i=e.d2,r=e.d,o=e.a;return Math.max(0,(n="scroll"+i)&&(o=Ps(t,n))?o()-J0(t)()[r]:qr(t)?(Ei[n]||be[n])-Z0(i):t[n]-t["offset"+i])},Fc=function(t,e){for(var n=0;n<zo.length;n+=3)(!e||~e.indexOf(zo[n+1]))&&t(zo[n],zo[n+1],zo[n+2])},Ti=function(t){return typeof t=="string"},qn=function(t){return typeof t=="function"},Qa=function(t){return typeof t=="number"},Hr=function(t){return typeof t=="object"},$a=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},Fo=function(t,e,n){if(t.enabled){var i=t._ctx?t._ctx.add(function(){return e(t,n)}):e(t,n);i&&i.totalTime&&(t.callbackAnimation=i)}},Uo=Math.abs,K0="left",Q0="top",dd="right",pd="bottom",Vr="width",Wr="height",el="Right",nl="Left",il="Top",sl="Bottom",ln="padding",zi="margin",Go="Width",md="Height",gn="px",ki=function(t){return he.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},sS=function(t){var e=ki(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},L0=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Is=function(t,e){var n=e&&ki(t)[id]!=="matrix(1, 0, 0, 1, 0, 0)"&&Wt.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},Zc=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},j0=function(t){var e=[],n=t.labels,i=t.duration(),r;for(r in n)e.push(n[r]/i);return e},rS=function(t){return function(e){return Wt.utils.snap(j0(t),e)}},gd=function(t){var e=Wt.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,r){return i-r});return n?function(i,r,o){o===void 0&&(o=.001);var a;if(!r)return e(i);if(r>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,r,o){o===void 0&&(o=.001);var a=e(i);return!r||Math.abs(a-i)<o||a-i<0==r<0?a:e(r<0?i-t:i+t)}},oS=function(t){return function(e,n){return gd(j0(t))(e,n.direction)}},Uc=function(t,e,n,i){return n.split(",").forEach(function(r){return t(e,r,i)})},bn=function(t,e,n,i,r){return t.addEventListener(e,n,{passive:!i,capture:!!r})},Mn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Oc=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},D0={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Bc={toggleActions:"play",anticipatePin:0},Jc={top:0,left:0,center:.5,bottom:1,right:1},Vc=function(t,e){if(Ti(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in Jc?Jc[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},zc=function(t,e,n,i,r,o,a,l){var c=r.startColor,h=r.endColor,f=r.fontSize,d=r.indent,u=r.fontWeight,p=Ee.createElement("div"),_=qr(n)||Ps(n,"pinType")==="fixed",m=t.indexOf("scroller")!==-1,g=_?be:n.tagName==="IFRAME"?n.contentDocument.body:n,y=t.indexOf("start")!==-1,M=y?c:h,x="border-color:"+M+";font-size:"+f+";color:"+M+";font-weight:"+u+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return x+="position:"+((m||l)&&_?"fixed;":"absolute;"),(m||l||!_)&&(x+=(i===an?dd:pd)+":"+(o+parseFloat(d))+"px;"),a&&(x+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),p._isStart=y,p.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),p.style.cssText=x,p.innerText=e||e===0?t+"-"+e:t,g.children[0]?g.insertBefore(p,g.children[0]):g.appendChild(p),p._offset=p["offset"+i.op.d2],Wc(p,0,i,y),p},Wc=function(t,e,n,i){var r={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];t._isFlipped=i,r[n.a+"Percent"]=i?-100:0,r[n.a]=i?"1px":0,r["border"+o+Go]=1,r["border"+a+Go]=0,r[n.p]=e+"px",Wt.set(t,r)},ce=[],ad={},al,N0=function(){return Xn()-Hi>34&&(al||(al=requestAnimationFrame(Ls)))},Oo=function(){(!ii||!ii.isPressed||ii.startX>be.clientWidth)&&(ae.cache++,ii?al||(al=requestAnimationFrame(Ls)):Ls(),Hi||$r("scrollStart"),Hi=Xn())},td=function(){q0=he.innerWidth,X0=he.innerHeight},ja=function(t){ae.cache++,(t===!0||!Wn&&!W0&&!Ee.fullscreenElement&&!Ee.webkitFullscreenElement&&(!sd||q0!==he.innerWidth||Math.abs(he.innerHeight-X0)>he.innerHeight*.25))&&$c.restart(!0)},Yr={},aS=[],tg=function s(){return Mn(oe,"scrollEnd",s)||Gr(!0)},$r=function(t){return Yr[t]&&Yr[t].map(function(e){return e()})||aS},wi=[],eg=function(t){for(var e=0;e<wi.length;e+=5)(!t||wi[e+4]&&wi[e+4].query===t)&&(wi[e].style.cssText=wi[e+1],wi[e].getBBox&&wi[e].setAttribute("transform",wi[e+2]||""),wi[e+3].uncache=1)},ng=function(){ae.cache++,ae.forEach(function(t){return qn(t)&&(t.rec=t())})},_d=function(t,e){var n;for(si=0;si<ce.length;si++)n=ce[si],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));ar=!0,e&&eg(e),e||$r("revert")},ig=function(t,e){ae.cache++,(e||!ri)&&ae.forEach(function(n){return qn(n)&&n.cacheID++&&(n.rec=0)}),Ti(t)&&(ud=t,he.history.scrollRestoration!==t&&(he.history.scrollRestoration=t))},ri,Xr=0,F0,lS=function(){if(F0!==Xr){var t=F0=Xr;requestAnimationFrame(function(){return t===Xr&&Gr(!0)})}},sg=function(){be.appendChild(ko),fd=!ii&&ko.offsetHeight||he.innerHeight,be.removeChild(ko)},U0=function(t){return ol(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},Gr=function(t,e){if(Ei=Ee.documentElement,be=Ee.body,hd=[he,Ee,Ei,be],Hi&&!t&&!ar){bn(oe,"scrollEnd",tg);return}sg(),ri=oe.isRefreshing=!0,ar||ng();var n=$r("refreshInit");V0&&oe.sort(),e||_d(),ae.forEach(function(i){qn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),ce.slice(0).forEach(function(i){return i.refresh()}),ar=!1,ce.forEach(function(i){if(i._subPinOffset&&i.pin){var r=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[r];i.revert(!0,1),i.adjustPinSpacing(i.pin[r]-o),i.refresh()}}),od=1,U0(!0),ce.forEach(function(i){var r=fs(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>r,a=i._startClamp&&i.start>=r;(o||a)&&i.setPositions(a?r-1:i.start,o?Math.max(a?r:i.start+1,r):i.end,!0)}),U0(!1),od=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),ae.forEach(function(i){qn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),ig(ud,1),$c.pause(),Xr++,ri=2,Ls(2),ce.forEach(function(i){return qn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),ri=oe.isRefreshing=!1,$r("refresh")},ld=0,Xc=1,rl,Ls=function(t){if(t===2||!ri&&!ar){oe.isUpdating=!0,rl&&rl.update(0);var e=ce.length,n=Xn(),i=n-jf>=50,r=e&&ce[0].scroll();if(Xc=ld>r?-1:1,ri||(ld=r),i&&(Hi&&!Kc&&n-Hi>200&&(Hi=0,$r("scrollEnd")),Za=jf,jf=n),Xc<0){for(si=e;si-- >0;)ce[si]&&ce[si].update(0,i);Xc=1}else for(si=0;si<e;si++)ce[si]&&ce[si].update(0,i);oe.isUpdating=!1}al=0},cd=[K0,Q0,pd,dd,zi+sl,zi+el,zi+il,zi+nl,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],qc=cd.concat([Vr,Wr,"boxSizing","max"+Go,"max"+md,"position",zi,ln,ln+il,ln+el,ln+sl,ln+nl]),cS=function(t,e,n){Ho(n);var i=t._gsap;if(i.spacerIsNative)Ho(i.spacerState);else if(t._gsap.swappedIn){var r=e.parentNode;r&&(r.insertBefore(t,e),r.removeChild(e))}t._gsap.swappedIn=!1},ed=function(t,e,n,i){if(!t._gsap.swappedIn){for(var r=cd.length,o=e.style,a=t.style,l;r--;)l=cd[r],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[pd]=a[dd]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Vr]=Zc(t,Vn)+gn,o[Wr]=Zc(t,an)+gn,o[ln]=a[zi]=a[Q0]=a[K0]="0",Ho(i),a[Vr]=a["max"+Go]=n[Vr],a[Wr]=a["max"+md]=n[Wr],a[ln]=n[ln],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},hS=/([A-Z])/g,Ho=function(t){if(t){var e=t.t.style,n=t.length,i=0,r,o;for((t.t._gsap||Wt.core.getCache(t.t)).uncache=1;i<n;i+=2)o=t[i+1],r=t[i],o?e[r]=o:e[r]&&e.removeProperty(r.replace(hS,"-$1").toLowerCase())}},kc=function(t){for(var e=qc.length,n=t.style,i=[],r=0;r<e;r++)i.push(qc[r],n[qc[r]]);return i.t=t,i},uS=function(t,e,n){for(var i=[],r=t.length,o=n?8:0,a;o<r;o+=2)a=t[o],i.push(a,a in e?e[a]:t[o+1]);return i.t=t.t,i},Yc={left:0,top:0},O0=function(t,e,n,i,r,o,a,l,c,h,f,d,u,p){qn(t)&&(t=t(l)),Ti(t)&&t.substr(0,3)==="max"&&(t=d+(t.charAt(4)==="="?Vc("0"+t.substr(3),n):0));var _=u?u.time():0,m,g,y;if(u&&u.seek(0),isNaN(t)||(t=+t),Qa(t))u&&(t=Wt.utils.mapRange(u.scrollTrigger.start,u.scrollTrigger.end,0,d,t)),a&&Wc(a,n,i,!0);else{qn(e)&&(e=e(l));var M=(t||"0").split(" "),x,S,b,v;y=ni(e,l)||be,x=Is(y)||{},(!x||!x.left&&!x.top)&&ki(y).display==="none"&&(v=y.style.display,y.style.display="block",x=Is(y),v?y.style.display=v:y.style.removeProperty("display")),S=Vc(M[0],x[i.d]),b=Vc(M[1]||"0",n),t=x[i.p]-c[i.p]-h+S+r-b,a&&Wc(a,b,i,n-b<20||a._isStart&&b>20),n-=n-b}if(p&&(l[p]=t||-.001,t<0&&(t=0)),o){var w=t+n,P=o._isStart;m="scroll"+i.d2,Wc(o,w,i,P&&w>20||!P&&(f?Math.max(be[m],Ei[m]):o.parentNode[m])<=w+1),f&&(c=Is(a),f&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+gn))}return u&&y&&(m=Is(y),u.seek(d),g=Is(y),u._caScrollDist=m[i.p]-g[i.p],t=t/u._caScrollDist*d),u&&u.seek(_),u?t:Math.round(t)},fS=/(webkit|moz|length|cssText|inset)/i,B0=function(t,e,n,i){if(t.parentNode!==e){var r=t.style,o,a;if(e===be){t._stOrig=r.cssText,a=ki(t);for(o in a)!+o&&!fS.test(o)&&a[o]&&typeof r[o]=="string"&&o!=="0"&&(r[o]=a[o]);r.top=n,r.left=i}else r.cssText=t._stOrig;Wt.core.getCache(t).uncache=1,e.appendChild(t)}},rg=function(t,e,n){var i=e,r=i;return function(o){var a=Math.round(t());return a!==i&&a!==r&&Math.abs(a-i)>3&&Math.abs(a-r)>3&&(o=a,n&&n()),r=i,i=Math.round(o),i}},Hc=function(t,e,n){var i={};i[e.p]="+="+n,Wt.set(t,i)},z0=function(t,e){var n=Cs(t,e),i="_scroll"+e.p2,r=function o(a,l,c,h,f){var d=o.tween,u=l.onComplete,p={};c=c||n();var _=rg(n,c,function(){d.kill(),o.tween=0});return f=h&&f||0,h=h||a-c,d&&d.kill(),l[i]=a,l.inherit=!1,l.modifiers=p,p[i]=function(){return _(c+h*d.ratio+f*d.ratio*d.ratio)},l.onUpdate=function(){ae.cache++,o.tween&&Ls()},l.onComplete=function(){o.tween=0,u&&u.call(d)},d=o.tween=Wt.to(t,l),d};return t[i]=n,n.wheelHandler=function(){return r.tween&&r.tween.kill()&&(r.tween=0)},bn(t,"wheel",n.wheelHandler),oe.isTouch&&bn(t,"touchmove",n.wheelHandler),r},oe=(function(){function s(e,n){Bo||s.register(Wt)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),rd(this),this.init(e,n)}var t=s.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Ja){this.update=this.refresh=this.kill=us;return}n=L0(Ti(n)||Qa(n)||n.nodeType?{trigger:n}:n,Bc);var r=n,o=r.onUpdate,a=r.toggleClass,l=r.id,c=r.onToggle,h=r.onRefresh,f=r.scrub,d=r.trigger,u=r.pin,p=r.pinSpacing,_=r.invalidateOnRefresh,m=r.anticipatePin,g=r.onScrubComplete,y=r.onSnapComplete,M=r.once,x=r.snap,S=r.pinReparent,b=r.pinSpacer,v=r.containerAnimation,w=r.fastScrollEnd,P=r.preventOverlaps,E=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Vn:an,D=!f&&f!==0,L=ni(n.scroller||he),N=Wt.core.getCache(L),C=qr(L),O=("pinType"in n?n.pinType:Ps(L,"pinType")||C&&"fixed")==="fixed",F=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],B=D&&n.toggleActions.split(" "),$="markers"in n?n.markers:Bc.markers,G=C?0:parseFloat(ki(L)["border"+E.p2+Go])||0,I=this,q=n.onRefreshInit&&function(){return n.onRefreshInit(I)},dt=nS(L,C,E),At=iS(L,C),Y=0,ht=0,bt=0,It=Cs(L,E),_t,Dt,re,Bt,Gt,Rt,tt,gt,pt,V,nt,Lt,Mt,Ut,Jt,Zt,k,ee,Kt,mt,J,ft,it,ct,A,T,z,ut,st,xt,wt,X,Q,vt,U,rt,et,Tt,yt;if(I._startClamp=I._endClamp=!1,I._dir=E,m*=45,I.scroller=L,I.scroll=v?v.time.bind(v):It,Bt=It(),ar&&It.rec==null&&(It.rec=Bt),I.vars=n,i=i||n.animation,"refreshPriority"in n&&(V0=1,n.refreshPriority===-9999&&(rl=I)),N.tweenScroll=N.tweenScroll||{top:z0(L,an),left:z0(L,Vn)},I.tweenTo=_t=N.tweenScroll[E.p],I.scrubDuration=function(ot){Q=Qa(ot)&&ot,Q?X?X.duration(ot):X=Wt.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Q,paused:!0,onComplete:function(){return g&&g(I)}}):(X&&X.progress(1).kill(),X=0)},i&&(i.vars.lazy=!1,i._initted&&!I.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),I.animation=i.pause(),i.scrollTrigger=I,I.scrubDuration(f),xt=0,l||(l=i.vars.id)),x&&((!Hr(x)||x.push)&&(x={snapTo:x}),"scrollBehavior"in be.style&&Wt.set(C?[be,Ei]:L,{scrollBehavior:"auto"}),ae.forEach(function(ot){return qn(ot)&&ot.target===(C?Ee.scrollingElement||Ei:L)&&(ot.smooth=!1)}),re=qn(x.snapTo)?x.snapTo:x.snapTo==="labels"?rS(i):x.snapTo==="labelsDirectional"?oS(i):x.directional!==!1?function(ot,Nt){return gd(x.snapTo)(ot,Xn()-ht<500?0:Nt.direction)}:Wt.utils.snap(x.snapTo),vt=x.duration||{min:.1,max:2},vt=Hr(vt)?tl(vt.min,vt.max):tl(vt,vt),U=Wt.delayedCall(x.delay||Q/2||.1,function(){var ot=It(),Nt=Xn()-ht<500,at=_t.tween;if((Nt||Math.abs(I.getVelocity())<10)&&!at&&!Kc&&Y!==ot){var kt=(ot-Rt)/Ut,de=i&&!D?i.totalProgress():kt,ne=Nt?0:(de-wt)/(Xn()-Za)*1e3||0,Ue=Wt.utils.clamp(-kt,1-kt,Uo(ne/2)*ne/.185),sn=kt+(x.inertia===!1?0:Ue),Oe,Ce,Me=x,fn=Me.onStart,Pe=Me.onInterrupt,On=Me.onComplete;if(Oe=re(sn,I),Qa(Oe)||(Oe=sn),Ce=Math.max(0,Math.round(Rt+Oe*Ut)),ot<=tt&&ot>=Rt&&Ce!==ot){if(at&&!at._initted&&at.data<=Uo(Ce-ot))return;x.inertia===!1&&(Ue=Oe-kt),_t(Ce,{duration:vt(Uo(Math.max(Uo(sn-de),Uo(Oe-de))*.185/ne/.05||0)),ease:x.ease||"power3",data:Uo(Ce-ot),onInterrupt:function(){return U.restart(!0)&&Pe&&Fo(I,Pe)},onComplete:function(){I.update(),Y=It(),i&&!D&&(X?X.resetTo("totalProgress",Oe,i._tTime/i._tDur):i.progress(Oe)),xt=wt=i&&!D?i.totalProgress():I.progress,y&&y(I),On&&Fo(I,On)}},ot,Ue*Ut,Ce-ot-Ue*Ut),fn&&Fo(I,fn,_t.tween)}}else I.isActive&&Y!==ot&&U.restart(!0)}).pause()),l&&(ad[l]=I),d=I.trigger=ni(d||u!==!0&&u),yt=d&&d._gsap&&d._gsap.stRevert,yt&&(yt=yt(I)),u=u===!0?d:ni(u),Ti(a)&&(a={targets:d,className:a}),u&&(p===!1||p===zi||(p=!p&&u.parentNode&&u.parentNode.style&&ki(u.parentNode).display==="flex"?!1:ln),I.pin=u,Dt=Wt.core.getCache(u),Dt.spacer?Jt=Dt.pinState:(b&&(b=ni(b),b&&!b.nodeType&&(b=b.current||b.nativeElement),Dt.spacerIsNative=!!b,b&&(Dt.spacerState=kc(b))),Dt.spacer=ee=b||Ee.createElement("div"),ee.classList.add("pin-spacer"),l&&ee.classList.add("pin-spacer-"+l),Dt.pinState=Jt=kc(u)),n.force3D!==!1&&Wt.set(u,{force3D:!0}),I.spacer=ee=Dt.spacer,st=ki(u),ct=st[p+E.os2],mt=Wt.getProperty(u),J=Wt.quickSetter(u,E.a,gn),ed(u,ee,st),k=kc(u)),$){Lt=Hr($)?L0($,D0):D0,V=zc("scroller-start",l,L,E,Lt,0),nt=zc("scroller-end",l,L,E,Lt,0,V),Kt=V["offset"+E.op.d2];var Ct=ni(Ps(L,"content")||L);gt=this.markerStart=zc("start",l,Ct,E,Lt,Kt,0,v),pt=this.markerEnd=zc("end",l,Ct,E,Lt,Kt,0,v),v&&(Tt=Wt.quickSetter([gt,pt],E.a,gn)),!O&&!(Ji.length&&Ps(L,"fixedMarkers")===!0)&&(sS(C?be:L),Wt.set([V,nt],{force3D:!0}),T=Wt.quickSetter(V,E.a,gn),ut=Wt.quickSetter(nt,E.a,gn))}if(v){var St=v.vars.onUpdate,Pt=v.vars.onUpdateParams;v.eventCallback("onUpdate",function(){I.update(0,0,1),St&&St.apply(v,Pt||[])})}if(I.previous=function(){return ce[ce.indexOf(I)-1]},I.next=function(){return ce[ce.indexOf(I)+1]},I.revert=function(ot,Nt){if(!Nt)return I.kill(!0);var at=ot!==!1||!I.enabled,kt=Wn;at!==I.isReverted&&(at&&(rt=Math.max(It(),I.scroll.rec||0),bt=I.progress,et=i&&i.progress()),gt&&[gt,pt,V,nt].forEach(function(de){return de.style.display=at?"none":"block"}),at&&(Wn=I,I.update(at)),u&&(!S||!I.isActive)&&(at?cS(u,ee,Jt):ed(u,ee,ki(u),A)),at||I.update(at),Wn=kt,I.isReverted=at)},I.refresh=function(ot,Nt,at,kt){if(!((Wn||!I.enabled)&&!Nt)){if(u&&ot&&Hi){bn(s,"scrollEnd",tg);return}!ri&&q&&q(I),Wn=I,_t.tween&&!at&&(_t.tween.kill(),_t.tween=0),X&&X.pause(),_&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(Z){return Z.vars.immediateRender&&Z.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),I.isReverted||I.revert(!0,!0),I._subPinOffset=!1;var de=dt(),ne=At(),Ue=v?v.duration():fs(L,E),sn=Ut<=.01||!Ut,Oe=0,Ce=kt||0,Me=Hr(at)?at.end:n.end,fn=n.endTrigger||d,Pe=Hr(at)?at.start:n.start||(n.start===0||!d?0:u?"0 0":"0 100%"),On=I.pinnedContainer=n.pinnedContainer&&ni(n.pinnedContainer,I),xi=d&&Math.max(0,ce.indexOf(I))||0,$e=xi,rn,dn,vi,So,pn,Ze,Fi,Ca,ac,Ys,R,H,j;for($&&Hr(at)&&(H=Wt.getProperty(V,E.p),j=Wt.getProperty(nt,E.p));$e-- >0;)Ze=ce[$e],Ze.end||Ze.refresh(0,1)||(Wn=I),Fi=Ze.pin,Fi&&(Fi===d||Fi===u||Fi===On)&&!Ze.isReverted&&(Ys||(Ys=[]),Ys.unshift(Ze),Ze.revert(!0,!0)),Ze!==ce[$e]&&(xi--,$e--);for(qn(Pe)&&(Pe=Pe(I)),Pe=R0(Pe,"start",I),Rt=O0(Pe,d,de,E,It(),gt,V,I,ne,G,O,Ue,v,I._startClamp&&"_startClamp")||(u?-.001:0),qn(Me)&&(Me=Me(I)),Ti(Me)&&!Me.indexOf("+=")&&(~Me.indexOf(" ")?Me=(Ti(Pe)?Pe.split(" ")[0]:"")+Me:(Oe=Vc(Me.substr(2),de),Me=Ti(Pe)?Pe:(v?Wt.utils.mapRange(0,v.duration(),v.scrollTrigger.start,v.scrollTrigger.end,Rt):Rt)+Oe,fn=d)),Me=R0(Me,"end",I),tt=Math.max(Rt,O0(Me||(fn?"100% 0":Ue),fn,de,E,It()+Oe,pt,nt,I,ne,G,O,Ue,v,I._endClamp&&"_endClamp"))||-.001,Oe=0,$e=xi;$e--;)Ze=ce[$e]||{},Fi=Ze.pin,Fi&&Ze.start-Ze._pinPush<=Rt&&!v&&Ze.end>0&&(rn=Ze.end-(I._startClamp?Math.max(0,Ze.start):Ze.start),(Fi===d&&Ze.start-Ze._pinPush<Rt||Fi===On)&&isNaN(Pe)&&(Oe+=rn*(1-Ze.progress)),Fi===u&&(Ce+=rn));if(Rt+=Oe,tt+=Oe,I._startClamp&&(I._startClamp+=Oe),I._endClamp&&!ri&&(I._endClamp=tt||-.001,tt=Math.min(tt,fs(L,E))),Ut=tt-Rt||(Rt-=.01)&&.001,sn&&(bt=Wt.utils.clamp(0,1,Wt.utils.normalize(Rt,tt,rt))),I._pinPush=Ce,gt&&Oe&&(rn={},rn[E.a]="+="+Oe,On&&(rn[E.p]="-="+It()),Wt.set([gt,pt],rn)),u&&!(od&&I.end>=fs(L,E)))rn=ki(u),So=E===an,vi=It(),ft=parseFloat(mt(E.a))+Ce,!Ue&&tt>1&&(R=(C?Ee.scrollingElement||Ei:L).style,R={style:R,value:R["overflow"+E.a.toUpperCase()]},C&&ki(be)["overflow"+E.a.toUpperCase()]!=="scroll"&&(R.style["overflow"+E.a.toUpperCase()]="scroll")),ed(u,ee,rn),k=kc(u),dn=Is(u,!0),Ca=O&&Cs(L,So?Vn:an)(),p?(A=[p+E.os2,Ut+Ce+gn],A.t=ee,$e=p===ln?Zc(u,E)+Ut+Ce:0,$e&&(A.push(E.d,$e+gn),ee.style.flexBasis!=="auto"&&(ee.style.flexBasis=$e+gn)),Ho(A),On&&ce.forEach(function(Z){Z.pin===On&&Z.vars.pinSpacing!==!1&&(Z._subPinOffset=!0)}),O&&It(rt)):($e=Zc(u,E),$e&&ee.style.flexBasis!=="auto"&&(ee.style.flexBasis=$e+gn)),O&&(pn={top:dn.top+(So?vi-Rt:Ca)+gn,left:dn.left+(So?Ca:vi-Rt)+gn,boxSizing:"border-box",position:"fixed"},pn[Vr]=pn["max"+Go]=Math.ceil(dn.width)+gn,pn[Wr]=pn["max"+md]=Math.ceil(dn.height)+gn,pn[zi]=pn[zi+il]=pn[zi+el]=pn[zi+sl]=pn[zi+nl]="0",pn[ln]=rn[ln],pn[ln+il]=rn[ln+il],pn[ln+el]=rn[ln+el],pn[ln+sl]=rn[ln+sl],pn[ln+nl]=rn[ln+nl],Zt=uS(Jt,pn,S),ri&&It(0)),i?(ac=i._initted,Kf(1),i.render(i.duration(),!0,!0),it=mt(E.a)-ft+Ut+Ce,z=Math.abs(Ut-it)>1,O&&z&&Zt.splice(Zt.length-2,2),i.render(0,!0,!0),ac||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Kf(0)):it=Ut,R&&(R.value?R.style["overflow"+E.a.toUpperCase()]=R.value:R.style.removeProperty("overflow-"+E.a));else if(d&&It()&&!v)for(dn=d.parentNode;dn&&dn!==be;)dn._pinOffset&&(Rt-=dn._pinOffset,tt-=dn._pinOffset),dn=dn.parentNode;Ys&&Ys.forEach(function(Z){return Z.revert(!1,!0)}),I.start=Rt,I.end=tt,Bt=Gt=ri?rt:It(),!v&&!ri&&!ar&&(Bt<rt&&It(rt),I.scroll.rec=0),I.revert(!1,!0),ht=Xn(),U&&(Y=-1,U.restart(!0)),Wn=0,i&&D&&(i._initted||et)&&i.progress()!==et&&i.progress(et||0,!0).render(i.time(),!0,!0),(sn||bt!==I.progress||v||_||i&&!i._initted)&&(i&&!D&&(i._initted||bt||i.vars.immediateRender!==!1)&&i.totalProgress(v&&Rt<-.001&&!bt?Wt.utils.normalize(Rt,tt,0):bt,!0),I.progress=sn||(Bt-Rt)/Ut===bt?0:bt),u&&p&&(ee._pinOffset=Math.round(I.progress*it)),X&&X.invalidate(),isNaN(H)||(H-=Wt.getProperty(V,E.p),j-=Wt.getProperty(nt,E.p),Hc(V,E,H),Hc(gt,E,H-(kt||0)),Hc(nt,E,j),Hc(pt,E,j-(kt||0))),sn&&!ri&&I.update(),h&&!ri&&!Mt&&(Mt=!0,h(I),Mt=!1)}},I.getVelocity=function(){return(It()-Gt)/(Xn()-Za)*1e3||0},I.endAnimation=function(){$a(I.callbackAnimation),i&&(X?X.progress(1):i.paused()?D||$a(i,I.direction<0,1):$a(i,i.reversed()))},I.labelToScroll=function(ot){return i&&i.labels&&(Rt||I.refresh()||Rt)+i.labels[ot]/i.duration()*Ut||0},I.getTrailing=function(ot){var Nt=ce.indexOf(I),at=I.direction>0?ce.slice(0,Nt).reverse():ce.slice(Nt+1);return(Ti(ot)?at.filter(function(kt){return kt.vars.preventOverlaps===ot}):at).filter(function(kt){return I.direction>0?kt.end<=Rt:kt.start>=tt})},I.update=function(ot,Nt,at){if(!(v&&!at&&!ot)){var kt=ri===!0?rt:I.scroll(),de=ot?0:(kt-Rt)/Ut,ne=de<0?0:de>1?1:de||0,Ue=I.progress,sn,Oe,Ce,Me,fn,Pe,On,xi;if(Nt&&(Gt=Bt,Bt=v?It():kt,x&&(wt=xt,xt=i&&!D?i.totalProgress():ne)),m&&u&&!Wn&&!Nc&&Hi&&(!ne&&Rt<kt+(kt-Gt)/(Xn()-Za)*m?ne=1e-4:ne===1&&tt>kt+(kt-Gt)/(Xn()-Za)*m&&(ne=.9999)),ne!==Ue&&I.enabled){if(sn=I.isActive=!!ne&&ne<1,Oe=!!Ue&&Ue<1,Pe=sn!==Oe,fn=Pe||!!ne!=!!Ue,I.direction=ne>Ue?1:-1,I.progress=ne,fn&&!Wn&&(Ce=ne&&!Ue?0:ne===1?1:Ue===1?2:3,D&&(Me=!Pe&&B[Ce+1]!=="none"&&B[Ce+1]||B[Ce],xi=i&&(Me==="complete"||Me==="reset"||Me in i))),P&&(Pe||xi)&&(xi||f||!i)&&(qn(P)?P(I):I.getTrailing(P).forEach(function(vi){return vi.endAnimation()})),D||(X&&!Wn&&!Nc?(X._dp._time-X._start!==X._time&&X.render(X._dp._time-X._start),X.resetTo?X.resetTo("totalProgress",ne,i._tTime/i._tDur):(X.vars.totalProgress=ne,X.invalidate().restart())):i&&i.totalProgress(ne,!!(Wn&&(ht||ot)))),u){if(ot&&p&&(ee.style[p+E.os2]=ct),!O)J(Ka(ft+it*ne));else if(fn){if(On=!ot&&ne>Ue&&tt+1>kt&&kt+1>=fs(L,E),S)if(!ot&&(sn||On)){var $e=Is(u,!0),rn=kt-Rt;B0(u,be,$e.top+(E===an?rn:0)+gn,$e.left+(E===an?0:rn)+gn)}else B0(u,ee);Ho(sn||On?Zt:k),z&&ne<1&&sn||J(ft+(ne===1&&!On?it:0))}}x&&!_t.tween&&!Wn&&!Nc&&U.restart(!0),a&&(Pe||M&&ne&&(ne<1||!Qf))&&ol(a.targets).forEach(function(vi){return vi.classList[sn||M?"add":"remove"](a.className)}),o&&!D&&!ot&&o(I),fn&&!Wn?(D&&(xi&&(Me==="complete"?i.pause().totalProgress(1):Me==="reset"?i.restart(!0).pause():Me==="restart"?i.restart(!0):i[Me]()),o&&o(I)),(Pe||!Qf)&&(c&&Pe&&Fo(I,c),F[Ce]&&Fo(I,F[Ce]),M&&(ne===1?I.kill(!1,1):F[Ce]=0),Pe||(Ce=ne===1?1:3,F[Ce]&&Fo(I,F[Ce]))),w&&!sn&&Math.abs(I.getVelocity())>(Qa(w)?w:2500)&&($a(I.callbackAnimation),X?X.progress(1):$a(i,Me==="reverse"?1:!ne,1))):D&&o&&!Wn&&o(I)}if(ut){var dn=v?kt/v.duration()*(v._caScrollDist||0):kt;T(dn+(V._isFlipped?1:0)),ut(dn)}Tt&&Tt(-kt/v.duration()*(v._caScrollDist||0))}},I.enable=function(ot,Nt){I.enabled||(I.enabled=!0,bn(L,"resize",ja),C||bn(L,"scroll",Oo),q&&bn(s,"refreshInit",q),ot!==!1&&(I.progress=bt=0,Bt=Gt=Y=It()),Nt!==!1&&I.refresh())},I.getTween=function(ot){return ot&&_t?_t.tween:X},I.setPositions=function(ot,Nt,at,kt){if(v){var de=v.scrollTrigger,ne=v.duration(),Ue=de.end-de.start;ot=de.start+Ue*ot/ne,Nt=de.start+Ue*Nt/ne}I.refresh(!1,!1,{start:C0(ot,at&&!!I._startClamp),end:C0(Nt,at&&!!I._endClamp)},kt),I.update()},I.adjustPinSpacing=function(ot){if(A&&ot){var Nt=A.indexOf(E.d)+1;A[Nt]=parseFloat(A[Nt])+ot+gn,A[1]=parseFloat(A[1])+ot+gn,Ho(A)}},I.disable=function(ot,Nt){if(ot!==!1&&I.revert(!0,!0),I.enabled&&(I.enabled=I.isActive=!1,Nt||X&&X.pause(),rt=0,Dt&&(Dt.uncache=1),q&&Mn(s,"refreshInit",q),U&&(U.pause(),_t.tween&&_t.tween.kill()&&(_t.tween=0)),!C)){for(var at=ce.length;at--;)if(ce[at].scroller===L&&ce[at]!==I)return;Mn(L,"resize",ja),C||Mn(L,"scroll",Oo)}},I.kill=function(ot,Nt){I.disable(ot,Nt),X&&!Nt&&X.kill(),l&&delete ad[l];var at=ce.indexOf(I);at>=0&&ce.splice(at,1),at===si&&Xc>0&&si--,at=0,ce.forEach(function(kt){return kt.scroller===I.scroller&&(at=1)}),at||ri||ar||(I.scroll.rec=0),i&&(i.scrollTrigger=null,ot&&i.revert({kill:!1}),Nt||i.kill()),gt&&[gt,pt,V,nt].forEach(function(kt){return kt.parentNode&&kt.parentNode.removeChild(kt)}),rl===I&&(rl=0),u&&(Dt&&(Dt.uncache=1),at=0,ce.forEach(function(kt){return kt.pin===u&&at++}),at||(Dt.spacer=0)),n.onKill&&n.onKill(I)},ce.push(I),I.enable(!1,!1),yt&&yt(I),i&&i.add&&!Ut){var lt=I.update;I.update=function(){I.update=lt,ae.cache++,Rt||tt||I.refresh()},Wt.delayedCall(.01,I.update),Ut=.01,Rt=tt=0}else I.refresh();u&&lS()},s.register=function(n){return Bo||(Wt=n||$0(),Y0()&&window.document&&s.enable(),Bo=Ja),Bo},s.defaults=function(n){if(n)for(var i in n)Bc[i]=n[i];return Bc},s.disable=function(n,i){Ja=0,ce.forEach(function(o){return o[i?"kill":"disable"](n)}),Mn(he,"wheel",Oo),Mn(Ee,"scroll",Oo),clearInterval(Dc),Mn(Ee,"touchcancel",us),Mn(be,"touchstart",us),Uc(Mn,Ee,"pointerdown,touchstart,mousedown",P0),Uc(Mn,Ee,"pointerup,touchend,mouseup",I0),$c.kill(),Fc(Mn);for(var r=0;r<ae.length;r+=3)Oc(Mn,ae[r],ae[r+1]),Oc(Mn,ae[r],ae[r+2])},s.enable=function(){if(he=window,Ee=document,Ei=Ee.documentElement,be=Ee.body,Wt){if(ol=Wt.utils.toArray,tl=Wt.utils.clamp,rd=Wt.core.context||us,Kf=Wt.core.suppressOverwrites||us,ud=he.history.scrollRestoration||"auto",ld=he.pageYOffset||0,Wt.core.globals("ScrollTrigger",s),be){Ja=1,ko=document.createElement("div"),ko.style.height="100vh",ko.style.position="absolute",sg(),eS(),Qe.register(Wt),s.isTouch=Qe.isTouch,or=Qe.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),sd=Qe.isTouch===1,bn(he,"wheel",Oo),hd=[he,Ee,Ei,be],Wt.matchMedia?(s.matchMedia=function(h){var f=Wt.matchMedia(),d;for(d in h)f.add(d,h[d]);return f},Wt.addEventListener("matchMediaInit",function(){ng(),_d()}),Wt.addEventListener("matchMediaRevert",function(){return eg()}),Wt.addEventListener("matchMedia",function(){Gr(0,1),$r("matchMedia")}),Wt.matchMedia().add("(orientation: portrait)",function(){return td(),td})):console.warn("Requires GSAP 3.11.0 or later"),td(),bn(Ee,"scroll",Oo);var n=be.hasAttribute("style"),i=be.style,r=i.borderTopStyle,o=Wt.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=Is(be),an.m=Math.round(a.top+an.sc())||0,Vn.m=Math.round(a.left+Vn.sc())||0,r?i.borderTopStyle=r:i.removeProperty("border-top-style"),n||(be.setAttribute("style",""),be.removeAttribute("style")),Dc=setInterval(N0,250),Wt.delayedCall(.5,function(){return Nc=0}),bn(Ee,"touchcancel",us),bn(be,"touchstart",us),Uc(bn,Ee,"pointerdown,touchstart,mousedown",P0),Uc(bn,Ee,"pointerup,touchend,mouseup",I0),id=Wt.utils.checkPrefix("transform"),qc.push(id),Bo=Xn(),$c=Wt.delayedCall(.2,Gr).pause(),zo=[Ee,"visibilitychange",function(){var h=he.innerWidth,f=he.innerHeight;Ee.hidden?(E0=h,A0=f):(E0!==h||A0!==f)&&ja()},Ee,"DOMContentLoaded",Gr,he,"load",Gr,he,"resize",ja],Fc(bn),ce.forEach(function(h){return h.enable(0,1)}),l=0;l<ae.length;l+=3)Oc(Mn,ae[l],ae[l+1]),Oc(Mn,ae[l],ae[l+2])}else if(Ee){var c=function h(){s.enable(),Ee.removeEventListener("DOMContentLoaded",h)};Ee.addEventListener("DOMContentLoaded",c)}}},s.config=function(n){"limitCallbacks"in n&&(Qf=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Dc)||(Dc=i)&&setInterval(N0,i),"ignoreMobileResize"in n&&(sd=s.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Fc(Mn)||Fc(bn,n.autoRefreshEvents||"none"),W0=(n.autoRefreshEvents+"").indexOf("resize")===-1)},s.scrollerProxy=function(n,i){var r=ni(n),o=ae.indexOf(r),a=qr(r);~o&&ae.splice(o,a?6:2),i&&(a?Ji.unshift(he,i,be,i,Ei,i):Ji.unshift(r,i))},s.clearMatchMedia=function(n){ce.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},s.isInViewport=function(n,i,r){var o=(Ti(n)?ni(n):n).getBoundingClientRect(),a=o[r?Vr:Wr]*i||0;return r?o.right-a>0&&o.left+a<he.innerWidth:o.bottom-a>0&&o.top+a<he.innerHeight},s.positionInViewport=function(n,i,r){Ti(n)&&(n=ni(n));var o=n.getBoundingClientRect(),a=o[r?Vr:Wr],l=i==null?a/2:i in Jc?Jc[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return r?(o.left+l)/he.innerWidth:(o.top+l)/he.innerHeight},s.killAll=function(n){if(ce.slice(0).forEach(function(r){return r.vars.id!=="ScrollSmoother"&&r.kill()}),n!==!0){var i=Yr.killAll||[];Yr={},i.forEach(function(r){return r()})}},s})();oe.version="3.15.1";oe.saveStyles=function(s){return s?ol(s).forEach(function(t){if(t&&t.style){var e=wi.indexOf(t);e>=0&&wi.splice(e,5),wi.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),Wt.core.getCache(t),rd())}}):wi};oe.revert=function(s,t){return _d(!s,t)};oe.create=function(s,t){return new oe(s,t)};oe.refresh=function(s){return s?ja(!0):(Bo||oe.register())&&Gr(!0)};oe.update=function(s){return++ae.cache&&Ls(s===!0?2:0)};oe.clearScrollMemory=ig;oe.maxScroll=function(s,t){return fs(s,t?Vn:an)};oe.getScrollFunc=function(s,t){return Cs(ni(s),t?Vn:an)};oe.getById=function(s){return ad[s]};oe.getAll=function(){return ce.filter(function(s){return s.vars.id!=="ScrollSmoother"})};oe.isScrolling=function(){return!!Hi};oe.snapDirectional=gd;oe.addEventListener=function(s,t){var e=Yr[s]||(Yr[s]=[]);~e.indexOf(t)||e.push(t)};oe.removeEventListener=function(s,t){var e=Yr[s],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};oe.batch=function(s,t){var e=[],n={},i=t.interval||.016,r=t.batchMax||1e9,o=function(c,h){var f=[],d=[],u=Wt.delayedCall(i,function(){h(f,d),f=[],d=[]}).pause();return function(p){f.length||u.restart(!0),f.push(p.trigger),d.push(p),r<=f.length&&u.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&qn(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return qn(r)&&(r=r(),bn(oe,"refresh",function(){return r=t.batchMax()})),ol(s).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,e.push(oe.create(c))}),e};var k0=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},nd=function s(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(Qe.isTouch?" pinch-zoom":""):"none",t===Ei&&s(be,e)},Gc={auto:1,scroll:1},dS=function(t){var e=t.event,n=t.target,i=t.axis,r=(e.changedTouches?e.changedTouches[0]:e).target,o=r._gsap||Wt.core.getCache(r),a=Xn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;r&&r!==be&&(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth||!(Gc[(l=ki(r)).overflowY]||Gc[l.overflowX]));)r=r.parentNode;o._isScroll=r&&r!==n&&!qr(r)&&(Gc[(l=ki(r)).overflowY]||Gc[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},og=function(t,e,n,i){return Qe.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&dS,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&bn(Ee,Qe.eventTypes[0],G0,!1,!0)},onDisable:function(){return Mn(Ee,Qe.eventTypes[0],G0,!0)}})},pS=/(input|label|select|textarea)/i,H0,G0=function(t){var e=pS.test(t.target.tagName);(e||H0)&&(t._gsapAllow=!0,H0=e)},mS=function(t){Hr(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,r=e.allowNestedScroll,o=e.onRelease,a,l,c=ni(t.target)||Ei,h=Wt.core.globals().ScrollSmoother,f=h&&h.get(),d=or&&(t.content&&ni(t.content)||f&&t.content!==!1&&!f.smooth()&&f.content()),u=Cs(c,an),p=Cs(c,Vn),_=1,m=(Qe.isTouch&&he.visualViewport?he.visualViewport.scale*he.visualViewport.width:he.outerWidth)/he.innerWidth,g=0,y=qn(i)?function(){return i(a)}:function(){return i||2.8},M,x,S=og(c,t.type,!0,r),b=function(){return x=!1},v=us,w=us,P=function(){l=fs(c,an),w=tl(or?1:0,l),n&&(v=tl(0,fs(c,Vn))),M=Xr},E=function(){d._gsap.y=Ka(parseFloat(d._gsap.y)+u.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",u.offset=u.cacheID=0},D=function(){if(x){requestAnimationFrame(b);var $=Ka(a.deltaY/2),G=w(u.v-$);if(d&&G!==u.v+u.offset){u.offset=G-u.v;var I=Ka((parseFloat(d&&d._gsap.y)||0)-u.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+I+", 0, 1)",d._gsap.y=I+"px",u.cacheID=ae.cache,Ls()}return!0}u.offset&&E(),x=!0},L,N,C,O,F=function(){P(),L.isActive()&&L.vars.scrollY>l&&(u()>l?L.progress(1)&&u(l):L.resetTo("scrollY",l))};return d&&Wt.set(d,{y:"+=0"}),t.ignoreCheck=function(B){return or&&B.type==="touchmove"&&D(B)||_>1.05&&B.type!=="touchstart"||a.isGesturing||B.touches&&B.touches.length>1},t.onPress=function(){x=!1;var B=_;_=Ka((he.visualViewport&&he.visualViewport.scale||1)/m),L.pause(),B!==_&&nd(c,_>1.01?!0:n?!1:"x"),N=p(),C=u(),P(),M=Xr},t.onRelease=t.onGestureStart=function(B,$){if(u.offset&&E(),!$)O.restart(!0);else{ae.cache++;var G=y(),I,q;n&&(I=p(),q=I+G*.05*-B.velocityX/.227,G*=k0(p,I,q,fs(c,Vn)),L.vars.scrollX=v(q)),I=u(),q=I+G*.05*-B.velocityY/.227,G*=k0(u,I,q,fs(c,an)),L.vars.scrollY=w(q),L.invalidate().duration(G).play(.01),(or&&L.vars.scrollY>=l||I>=l-1)&&Wt.to({},{onUpdate:F,duration:G})}o&&o(B)},t.onWheel=function(){L._ts&&L.pause(),Xn()-g>1e3&&(M=0,g=Xn())},t.onChange=function(B,$,G,I,q){if(Xr!==M&&P(),$&&n&&p(v(I[2]===$?N+(B.startX-B.x):p()+$-I[1])),G){u.offset&&E();var dt=q[2]===G,At=dt?C+B.startY-B.y:u()+G-q[1],Y=w(At);dt&&At!==Y&&(C+=Y-At),u(Y)}(G||$)&&Ls()},t.onEnable=function(){nd(c,n?!1:"x"),oe.addEventListener("refresh",F),bn(he,"resize",F),u.smooth&&(u.target.style.scrollBehavior="auto",u.smooth=p.smooth=!1),S.enable()},t.onDisable=function(){nd(c,!0),Mn(he,"resize",F),oe.removeEventListener("refresh",F),S.kill()},t.lockAxis=t.lockAxis!==!1,a=new Qe(t),a.iOS=or,or&&!u()&&u(1),or&&Wt.ticker.add(us),O=a._dc,L=Wt.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:rg(u,u(),function(){return L.pause()})},onUpdate:Ls,onComplete:O.vars.onComplete}),a};oe.sort=function(s){if(qn(s))return ce.sort(s);var t=he.pageYOffset||0;return oe.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+he.innerHeight}),ce.sort(s||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};oe.observe=function(s){return new Qe(s)};oe.normalizeScroll=function(s){if(typeof s>"u")return ii;if(s===!0&&ii)return ii.enable();if(s===!1){ii&&ii.kill(),ii=s;return}var t=s instanceof Qe?s:mS(s);return ii&&ii.target===t.target&&ii.kill(),qr(t.target)&&(ii=t),t};oe.core={_getVelocityProp:Lc,_inputObserver:og,_scrollers:ae,_proxies:Ji,bridge:{ss:function(){Hi||$r("scrollStart"),Hi=Xn()},ref:function(){return Wn}}};$0()&&Wt.registerPlugin(oe);var ll,cl,ag=typeof Symbol=="function"?Symbol():"_split",vd,gS=()=>vd||th.register(window.gsap),lg=typeof Intl<"u"&&"Segmenter"in Intl?new Intl.Segmenter:0,hl=s=>s?typeof s=="string"?hl(document.querySelectorAll(s)):"length"in s?Array.from(s).reduce((t,e)=>(typeof e=="string"?t.push(...hl(e)):t.push(e),t),[]):[s]:[],cg=s=>hl(s).filter(t=>t&&t.nodeType===1),Qc=[],xd=function(){},_S={add:s=>s()},xS=/\s+/g,hg=new RegExp("\\p{RI}\\p{RI}|\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?(\\u{200D}\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?)*|.","gu"),jc={left:0,top:0,width:0,height:0},vS=(s,t)=>{for(;++t<s.length&&s[t]===jc;);return s[t]||jc},ug=({element:s,html:t,ariaL:e,ariaH:n})=>{s.innerHTML=t,e?s.setAttribute("aria-label",e):s.removeAttribute("aria-label"),n?s.setAttribute("aria-hidden",n):s.removeAttribute("aria-hidden")},fg=(s,t)=>{if(t){let e=new Set(s.join("").match(t)||Qc),n=s.length,i,r,o,a;if(e.size)for(;--n>-1;){r=s[n];for(o of e)if(o.startsWith(r)&&o.length>r.length){for(i=0,a=r;o.startsWith(a+=s[n+ ++i])&&a.length<o.length;);if(i&&a.length===o.length){s[n]=o,s.splice(n+1,i);break}}}}return s},dg=s=>window.getComputedStyle(s).display==="inline"&&(s.style.display="inline-block"),Vo=(s,t,e)=>t.insertBefore(typeof s=="string"?document.createTextNode(s):s,e),yd=(s,t,e)=>{let n=t[s+"sClass"]||"",{tag:i="div",aria:r="auto",propIndex:o=!1}=t,a=s==="line"?"block":"inline-block",l=n.indexOf("++")>-1,c=h=>{let f=document.createElement(i),d=e.length+1;return n&&(f.className=n+(l?" "+n+d:"")),o&&f.style.setProperty("--"+s,d+""),r!=="none"&&f.setAttribute("aria-hidden","true"),i!=="span"&&(f.style.position="relative",f.style.display=a),f.textContent=h,e.push(f),f};return l&&(n=n.replace("++","")),c.collection=e,c},yS=(s,t,e,n)=>{let i=yd("line",e,n),r=window.getComputedStyle(s).textAlign||"left";return(o,a)=>{let l=i("");for(l.style.textAlign=r,s.insertBefore(l,t[o]);o<a;o++)l.appendChild(t[o]);l.normalize()}},pg=(s,t,e,n,i,r,o,a,l,c)=>{var h;let f=Array.from(s.childNodes),d=0,{wordDelimiter:u,reduceWhiteSpace:p=!0,prepareText:_}=t,m=s.getBoundingClientRect(),g=m,y=!p&&window.getComputedStyle(s).whiteSpace.substring(0,3)==="pre",M=r&&c&&window.getComputedStyle(s).direction==="rtl",x=0,S=e.collection,b,v,w,P,E,D,L,N,C,O,F,B,$,G,I,q,dt,At;for(typeof u=="object"?(w=u.delimiter||u,v=u.replaceWith||""):v=u===""?"":u||" ",b=v!==" ";d<f.length;d++)if(P=f[d],P.nodeType===3){for(I=P.textContent||"",p?I=I.replace(xS," "):y&&(I=I.replace(/\n/g,v+`
`)),_&&(I=_(I,s)),P.textContent=I,E=v||w?I.split(w||v):I.match(a)||Qc,dt=E[E.length-1],N=b?dt.slice(-1)===" ":!dt,dt||E.pop(),g=m,L=b?E[0].charAt(0)===" ":!E[0],L&&Vo(" ",s,P),E[0]||E.shift(),fg(E,l),r&&c||(P.textContent=""),C=1;C<=E.length;C++)if(q=E[C-1],!p&&y&&q.charAt(0)===`
`&&((h=P.previousSibling)==null||h.remove(),Vo(document.createElement("br"),s,P),q=q.slice(1)),!p&&q==="")Vo(v,s,P);else if(q===" ")s.insertBefore(document.createTextNode(" "),P);else{if(b&&q.charAt(0)===" "&&Vo(" ",s,P),x&&C===1&&!L&&S.indexOf(x.parentNode)>-1?(D=S[S.length-1],D.appendChild(document.createTextNode(n?"":q))):(D=e(n?"":q),Vo(D,s,P),x&&C===1&&!L&&D.insertBefore(x,D.firstChild)),n){if(F=lg?fg([...lg.segment(q)].map(Y=>Y.segment),l):q.match(a)||Qc,l){let Y=q.match(l);Y&&Y.some(ht=>F.indexOf(ht)<0)&&(F=q.match(a)||Qc)}for(At=0;At<F.length;At++)D.appendChild(F[At]===" "?document.createTextNode(" "):n(F[At]))}if(r&&c){if(I=P.textContent=I.substring(q.length+1,I.length),O=D.getBoundingClientRect(),O.top>g.top&&(M?O.left>=g.left:O.left<=g.left)){for(B=s.cloneNode(),$=s.childNodes[0];$&&$!==D;)G=$,$=$.nextSibling,B.appendChild(G);s.parentNode.insertBefore(B,s),i&&dg(B)}g=O}(C<E.length||N)&&Vo(C>=E.length?" ":b&&q.slice(-1)===" "?" "+v:v,s,P)}s.removeChild(P),x=0}else P.nodeType===1&&(o&&o.indexOf(P)>-1?(S.indexOf(P.previousSibling)>-1&&S[S.length-1].appendChild(P),x=P):(pg(P,t,e,n,i,r,o,a,l,!0),x=0),i&&dg(P))},mg=class gg{constructor(t,e){this.isSplit=!1,gS(),this.elements=cg(t),this.chars=[],this.words=[],this.lines=[],this.masks=[],this.vars=e,this.elements.forEach(r=>{var o;e.overwrite!==!1&&((o=r[ag])==null||o._data.orig.filter(({element:a})=>a===r).forEach(ug)),r[ag]=this}),this._split=()=>this.isSplit&&this.split(this.vars);let n=[],i=()=>{let r=n.length,o;for(;r--;){o=n[r];let a=o.element.offsetWidth;if(a!==o.width){o.width=a,this._split();return}}};this._data={orig:n,obs:typeof ResizeObserver<"u"&&new ResizeObserver(()=>{clearTimeout(this._data.t),this._data.t=setTimeout(i,200)})},xd(this),this.split(e)}split(t){return(this._ctx||_S).add(()=>{this.isSplit&&this.revert(),this.vars=t=t||this.vars||{};let{type:e="chars,words,lines",aria:n="auto",deepSlice:i=!0,smartWrap:r,onSplit:o,autoSplit:a=!1,specialChars:l,mask:c}=this.vars,h=e.indexOf("lines")>-1,f=e.indexOf("chars")>-1,d=e.indexOf("words")>-1,u=f&&!d&&!h,p=l&&("push"in l?new RegExp("(?:"+l.join("|")+")","gu"):l),_=p?new RegExp(p.source+"|"+hg.source,"gu"):hg,m=!!t.ignore&&cg(t.ignore),{orig:g,animTime:y,obs:M}=this._data,x;(f||d||h)&&(this.elements.forEach((S,b)=>{g[b]={element:S,html:S.innerHTML,ariaL:S.getAttribute("aria-label"),ariaH:S.getAttribute("aria-hidden")},n==="auto"?S.setAttribute("aria-label",(S.textContent||"").trim()):n==="hidden"&&S.setAttribute("aria-hidden","true");let v=[],w=[],P=[],E=f?yd("char",t,v):null,D=yd("word",t,w),L,N,C,O;if(pg(S,t,D,E,u,i&&(h||u),m,_,p,!1),h){let F=hl(S.childNodes),B=yS(S,F,t,P),$,G=[],I=0,q=window.getComputedStyle(S).direction==="rtl",dt=F.map(ht=>ht.nodeType===1?ht.getBoundingClientRect():jc),At=jc,Y;for(L=0;L<F.length;L++)$=F[L],$.nodeType===1&&($.nodeName==="BR"?((!L||F[L-1].nodeName!=="BR")&&(G.push($),B(I,L+1)),I=L+1,At=vS(dt,L)):(Y=dt[L],L&&Y.top>At.top&&(q?Y.left+Y.width>At.left+1:Y.left<At.left+At.width-1)&&(B(I,L),I=L),At=Y));I<L&&B(I,L),G.forEach(ht=>{var bt;return(bt=ht.parentNode)==null?void 0:bt.removeChild(ht)})}if(!d){for(L=0;L<w.length;L++)if(N=w[L],f||!N.nextSibling||N.nextSibling.nodeType!==3)if(r&&!h){for(C=document.createElement("span"),C.style.whiteSpace="nowrap";N.firstChild;)C.appendChild(N.firstChild);N.replaceWith(C)}else N.replaceWith(...N.childNodes);else O=N.nextSibling,O&&O.nodeType===3&&(O.textContent=(N.textContent||"")+(O.textContent||""),N.remove());w.length=0,S.normalize()}this.lines.push(...P),this.words.push(...w),this.chars.push(...v)}),c&&this[c]&&this.masks.push(...this[c].map(S=>{let b=S.cloneNode();return S.replaceWith(b),b.appendChild(S),S.className&&(b.className=S.className.trim().split(" ").map(v=>v+"-mask").join(" ")),b.style.overflow="clip",b.style.verticalAlign="top",b}))),this.isSplit=!0,cl&&h&&a&&cl.addEventListener("loadingdone",this._split),(x=o&&o(this))&&x.totalTime&&(this._data.anim=y?x.totalTime(y):x),h&&a&&this.elements.forEach((S,b)=>{g[b].width=S.offsetWidth,M&&M.observe(S)})}),this}kill(){let{obs:t,t:e}=this._data;t&&t.disconnect(),clearTimeout(e),cl?.removeEventListener("loadingdone",this._split)}revert(){var t,e;if(this.isSplit){let{orig:n,anim:i}=this._data;this.kill(),n.forEach(ug),this.chars.length=this.words.length=this.lines.length=n.length=this.masks.length=0,this.isSplit=!1,i&&(this._data.animTime=i.totalTime(),i.revert()),(e=(t=this.vars).onRevert)==null||e.call(t,this)}return this}static create(t,e){return new gg(t,e)}static register(t){ll=ll||t||window.gsap,ll&&(hl=ll.utils.toArray,xd=ll.core.context||xd),!vd&&window.innerWidth>0&&(cl=document.fonts,vd=!0)}};mg.version="3.15.1";var th=mg;var _g="1.3.30";function yg(s,t,e){return Math.max(s,Math.min(t,e))}function SS(s,t,e){return(1-e)*s+e*t}function MS(s,t,e,n){return SS(s,t,1-Math.exp(-e*n))}function bS(s,t){return(s%t+t)%t}var wS=.05,TS=class{constructor(){Vt(this,"isRunning",!1);Vt(this,"value",0);Vt(this,"from",0);Vt(this,"to",0);Vt(this,"currentTime",0);Vt(this,"lerp");Vt(this,"duration");Vt(this,"easing");Vt(this,"onUpdate")}advance(s){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=s;let e=yg(0,this.currentTime/this.duration,1);t=e>=1;let n=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=MS(this.value,this.to,this.lerp*60,s),Math.abs(this.to-this.value)<wS&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(s,t,{lerp:e,duration:n,easing:i,onStart:r,onUpdate:o}){this.from=this.value=s,this.to=t,this.lerp=e,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=o}};function ES(s,t){let e;return function(...n){clearTimeout(e),e=setTimeout(()=>{e=void 0,s.apply(this,n)},t)}}var AS=class{constructor(s,t,{autoResize:e=!0,debounce:n=250}={}){Vt(this,"wrapper");Vt(this,"content");Vt(this,"width",0);Vt(this,"height",0);Vt(this,"scrollHeight",0);Vt(this,"scrollWidth",0);Vt(this,"debouncedResize");Vt(this,"wrapperResizeObserver");Vt(this,"contentResizeObserver");Vt(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Vt(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Vt(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=s,this.content=t,e&&(this.debouncedResize=ES(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Sg=class{constructor(){Vt(this,"events",{})}emit(s,...t){let e=this.events[s]||[];for(let n=0,i=e.length;n<i;n++)e[n]?.(...t)}on(s,t){return this.events[s]?this.events[s].push(t):this.events[s]=[t],()=>{this.events[s]=this.events[s]?.filter(e=>t!==e)}}off(s,t){this.events[s]=this.events[s]?.filter(e=>t!==e)}destroy(){this.events={}}},RS=100/6,lr={passive:!1};function xg(s,t){return s===1?RS:s===2?t:1}var CS=class{constructor(s,t={wheelMultiplier:1,touchMultiplier:1}){Vt(this,"element");Vt(this,"options");Vt(this,"touchStart",{x:0,y:0});Vt(this,"lastDelta",{x:0,y:0});Vt(this,"window",{width:0,height:0});Vt(this,"emitter",new Sg);Vt(this,"onTouchStart",s=>{let{clientX:t,clientY:e}=s.targetTouches?s.targetTouches[0]:s;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:s})});Vt(this,"onTouchMove",s=>{let{clientX:t,clientY:e}=s.targetTouches?s.targetTouches[0]:s,n=-(t-this.touchStart.x)*this.options.touchMultiplier,i=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:s})});Vt(this,"onTouchEnd",s=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:s})});Vt(this,"onWheel",s=>{let{deltaX:t,deltaY:e,deltaMode:n}=s,i=xg(n,this.window.width),r=xg(n,this.window.height);t*=i,e*=r,t*=this.options.wheelMultiplier,e*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:e,event:s})});Vt(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=s,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,lr),this.element.addEventListener("touchstart",this.onTouchStart,lr),this.element.addEventListener("touchmove",this.onTouchMove,lr),this.element.addEventListener("touchend",this.onTouchEnd,lr)}on(s,t){return this.emitter.on(s,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,lr),this.element.removeEventListener("touchstart",this.onTouchStart,lr),this.element.removeEventListener("touchmove",this.onTouchMove,lr),this.element.removeEventListener("touchend",this.onTouchEnd,lr)}},vg=s=>Math.min(1,1.001-2**(-10*s)),ul=new WeakMap,Mg=class bg{constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:n=t,smoothWheel:i=!0,syncTouch:r=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:h=.1,infinite:f=!1,orientation:d="vertical",gestureOrientation:u=d==="horizontal"?"both":"vertical",touchMultiplier:p=1,wheelMultiplier:_=1,autoResize:m=!0,prevent:g,virtualScroll:y,overscroll:M=!0,autoRaf:x=!1,anchors:S=!1,autoToggle:b=!1,allowNestedScroll:v=!1,__experimental__naiveDimensions:w=!1,naiveDimensions:P=w,stopInertiaOnNavigate:E=!1,respectReducedMotion:D=!0}={}){Vt(this,"_isScrolling",!1);Vt(this,"_isStopped",!1);Vt(this,"_isLocked",!1);Vt(this,"_isManuallyLocked",!1);Vt(this,"_preventNextNativeScrollEvent",!1);Vt(this,"_resetVelocityTimeout",null);Vt(this,"_rafId",null);Vt(this,"_isDraggingSelection",!1);Vt(this,"nestedInstances",new Set);Vt(this,"_nestedSweepFrame",0);Vt(this,"_adopter",null);Vt(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Vt(this,"isTouching");Vt(this,"isIos");Vt(this,"time",0);Vt(this,"userData",{});Vt(this,"lastVelocity",0);Vt(this,"velocity",0);Vt(this,"direction",0);Vt(this,"options");Vt(this,"targetScroll");Vt(this,"animatedScroll");Vt(this,"animate",new TS);Vt(this,"emitter",new Sg);Vt(this,"dimensions");Vt(this,"virtualScroll");Vt(this,"onScrollEnd",t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()});Vt(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Vt(this,"onTransitionEnd",t=>{t.propertyName?.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()});Vt(this,"onClick",t=>{let e=t.composedPath().filter(i=>i instanceof HTMLAnchorElement&&i.href).map(i=>new URL(i.href)),n=new URL(window.location.href);if(this.options.anchors){let i=e.find(r=>n.host===r.host&&n.pathname===r.pathname&&r.hash);if(i){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,o=decodeURIComponent(i.hash);this.scrollTo(o,r);return}}if(this.options.stopInertiaOnNavigate&&e.some(i=>n.host===i.host&&n.pathname!==i.pathname)){this.internalReset();return}});Vt(this,"onPointerDown",t=>{t.button===1&&this.internalReset()});Vt(this,"onVirtualScroll",t=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;let{deltaX:e,deltaY:n,event:i}=t;if(this.emitter.emit("virtual-scroll",{deltaX:e,deltaY:n,event:i}),i.ctrlKey||i.lenisStopPropagation)return;let r=i.type.includes("touch"),o=i.type.includes("wheel");if(r&&this.isIos&&(i.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(i)),this._isDraggingSelection)){i.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=i.type==="touchstart"||i.type==="touchmove";let a=e===0&&n===0;if(this.options.syncTouch&&r&&i.type==="touchstart"&&a&&!this.isStopped&&!this.isLocked){this.internalReset();return}let l=this.options.gestureOrientation==="vertical"&&n===0||this.options.gestureOrientation==="horizontal"&&e===0,c=this.options.allowNestedScroll==="smooth";if(a||l&&!c)return;let h=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical";if(this._adopter&&h!==(this.isHorizontal?"horizontal":"vertical"))return;let f=i.composedPath();f=f.slice(0,f.indexOf(this.rootElement));let d=this.options.prevent,u=x=>typeof d=="function"&&d?.(x)||x.hasAttribute?.("data-lenis-prevent")||h==="vertical"&&x.hasAttribute?.("data-lenis-prevent-vertical")||h==="horizontal"&&x.hasAttribute?.("data-lenis-prevent-horizontal")||r&&x.hasAttribute?.("data-lenis-prevent-touch")||o&&x.hasAttribute?.("data-lenis-prevent-wheel"),p=f.find(x=>x instanceof HTMLElement&&(u(x)||this.options.allowNestedScroll&&this.hasNestedScroll(x,{deltaX:e,deltaY:n})));if(p){c&&(o&&this.options.smoothWheel||r&&this.options.syncTouch)&&!f.slice(f.indexOf(p)).some(x=>x instanceof HTMLElement&&u(x))&&this.isNestedAdoptable(p)&&this.adoptNestedScroller(p,t);return}if(l)return;let _=this.options.syncTouch&&r||this.options.smoothWheel&&o,m=!_&&i.type==="touchmove"&&!i.cancelable;if(this.isStopped||this.isLocked&&!m){i.cancelable&&i.preventDefault();return}if(!_){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),i.lenisStopPropagation=!0;return}let g=n;this.options.gestureOrientation==="both"?g=Math.abs(n)>Math.abs(e)?n:e:this.options.gestureOrientation==="horizontal"&&(g=e),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?g:n)>0||this.animatedScroll===this.limit&&(this._adopter?g:n)<0))&&(i.lenisStopPropagation=!0),i.cancelable&&i.preventDefault();let y=r&&this.options.syncTouch,M=r&&i.type==="touchend";M&&(g=Math.sign(g)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+g,{programmatic:!1,...y?{lerp:M?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Vt(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});Vt(this,"raf",t=>{let e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=e,n.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=_g,window.lenis||(window.lenis={}),window.lenis.version=_g,d==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof l=="number"&&typeof c!="function"?c=vg:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:t,content:e,eventsTarget:n,smoothWheel:i,syncTouch:r,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:h,infinite:f,gestureOrientation:u,orientation:d,touchMultiplier:p,wheelMultiplier:_,autoResize:m,prevent:g,virtualScroll:y,overscroll:M,autoRaf:x,anchors:S,autoToggle:b,allowNestedScroll:v,naiveDimensions:P,stopInertiaOnNavigate:E,respectReducedMotion:D},this.dimensions=new AS(t,e,{autoResize:m}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new CS(n,{touchMultiplier:p,wheelMultiplier:_}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),ul.set(this.rootElement,this)}static get(t){return ul.get(t)}destroy(){for(let t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),ul.get(this.rootElement)===this&&ul.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}isTouchOnSelectionHandle(t){let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let n=t.targetTouches[0]??t.changedTouches[0];if(!n)return!1;let i=e.getRangeAt(0).getClientRects();if(i.length===0)return!1;let r=i[0],o=i[i.length-1],a=40,l=Math.hypot(n.clientX-r.left,n.clientY-r.top)<=a,c=Math.hypot(n.clientX-o.right,n.clientY-o.bottom)<=a;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(let t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:n=!1,lock:i=!1,programmatic:r=!0,lerp:o=r?this.options.lerp:void 0,duration:a=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:h,force:f=!1,userData:d}={}){if(this.prefersReducedMotion&&(r?n=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!f)return;let u=t,p=e;if(typeof u=="string"&&["top","left","start","#"].includes(u))u=0;else if(typeof u=="string"&&["bottom","right","end"].includes(u))u=this.limit;else{let _=null;if(typeof u=="string"?(_=u.startsWith("#")?document.getElementById(u.slice(1)):document.querySelector(u),_||(u==="#top"?u=0:console.warn("Lenis: Target not found",u))):u instanceof Element&&(_=u),_){if(this.options.wrapper!==window){let S=this.rootElement.getBoundingClientRect();p-=this.isHorizontal?S.left:S.top}let m=_.getBoundingClientRect(),g=getComputedStyle(_),y=this.isHorizontal?Number.parseFloat(g.scrollMarginLeft):Number.parseFloat(g.scrollMarginTop),M=getComputedStyle(this.rootElement),x=this.isHorizontal?Number.parseFloat(M.scrollPaddingLeft):Number.parseFloat(M.scrollPaddingTop);u=(this.isHorizontal?m.left:m.top)+this.animatedScroll-(Number.isNaN(y)?0:y)-(Number.isNaN(x)?0:x)}}if(typeof u=="number"){if(u+=p,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let _=u-this.animatedScroll;_>this.limit/2?u-=this.limit:_<-this.limit/2&&(u+=this.limit)}}else u=yg(0,u,this.limit);if(u===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=d??{},n){this.animatedScroll=this.targetScroll=u,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=u),typeof a=="number"&&typeof l!="function"?l=vg:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,u,{duration:a,easing:l,lerp:o,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(_,m)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=_-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=_,this.setScroll(this.scroll),r&&(this.targetScroll=_),m||this.emit(),m&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(ul.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){let n=getComputedStyle(t),i=["auto","overlay","scroll"].includes(n.overflowX)&&t.scrollWidth>t.clientWidth,r=["auto","overlay","scroll"].includes(n.overflowY)&&t.scrollHeight>t.clientHeight,o=i&&!r?"horizontal":"vertical",a=window.lenis?.horizontal,l=new bg({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),e.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:n}){let i=Date.now();t._lenis||(t._lenis={});let r=t._lenis,o,a,l,c,h,f,d,u,p,_;if(i-(r.time??0)>2e3){r.time=Date.now();let v=window.getComputedStyle(t);if(r.computedStyle=v,o=["auto","overlay","scroll"].includes(v.overflowX),a=["auto","overlay","scroll"].includes(v.overflowY),h=["auto"].includes(v.overscrollBehaviorX),f=["auto"].includes(v.overscrollBehaviorY),r.hasOverflowX=o,r.hasOverflowY=a,!(o||a))return!1;d=t.scrollWidth,u=t.scrollHeight,p=t.clientWidth,_=t.clientHeight,l=d>p,c=u>_,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=d,r.scrollHeight=u,r.clientWidth=p,r.clientHeight=_,r.hasOverscrollBehaviorX=h,r.hasOverscrollBehaviorY=f}else l=r.isScrollableX,c=r.isScrollableY,o=r.hasOverflowX,a=r.hasOverflowY,d=r.scrollWidth,u=r.scrollHeight,p=r.clientWidth,_=r.clientHeight,h=r.hasOverscrollBehaviorX,f=r.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let m=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical",g,y,M,x,S,b;if(m==="horizontal")g=Math.round(t.scrollLeft),y=d-p,M=e,x=o,S=l,b=h;else if(m==="vertical")g=Math.round(t.scrollTop),y=u-_,M=n,x=a,S=c,b=f;else return!1;return!b&&(g>=y||g<=0)?!0:(M>0?g<y:g>0)&&x&&S}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?bS(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(let t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};var e_=0,sp=1,n_=2;var ao=1,i_=2,ma=3,Mr=0,Nn=1,ke=2,Vs=0,ga=1,rp=2,op=3,ap=4,_a=5;var lo=100,s_=101,r_=102,o_=103,a_=104,l_=200,qi=201,c_=202,h_=203,lp=204,cp=205,u_=206,f_=207,d_=208,p_=209,m_=210,g_=211,__=212,x_=213,v_=214,Ah=0,Rh=1,Ch=2,sa=3,Ph=4,Ih=5,Lh=6,Dh=7,hp=0,y_=1,S_=2,gs=0,up=1,fp=2,dp=3,Xl=4,pp=5,mp=6,gp=7;var _p=300,co=301,xa=302,hu=303,uu=304,mr=1e3,Dn=1001,Nh=1002,Tn=1003,M_=1004;var ql=1005;var un=1006,fu=1007;var Li=1008;var _i=1009,xp=1010,vp=1011,va=1012,du=1013,is=1014,ss=1015,Di=1016,pu=1017,mu=1018,ho=1020,yp=35902,Sp=35899,Mp=1021,bp=1022,Ni=1023,zs=1026,Ws=1027,wp=1028,gu=1029,br=1030,_u=1031;var xu=1033,Yl=33776,$l=33777,Zl=33778,Jl=33779,vu=35840,yu=35841,Su=35842,Mu=35843,bu=36196,wu=37492,Tu=37496,Eu=37488,Au=37489,Kl=37490,Ru=37491,Cu=37808,Pu=37809,Iu=37810,Lu=37811,Du=37812,Nu=37813,Fu=37814,Uu=37815,Ou=37816,Bu=37817,zu=37818,ku=37819,Hu=37820,Gu=37821,Vu=36492,Wu=36494,Xu=36495,qu=36283,Yu=36284,Ql=36285,$u=36286;var vl=2300,Fh=2301,Th=2302,qd=2303,Yd=2400,$d=2401,Zd=2402;var b_=3200;var Zu=0,w_=1,rs="",Ln="srgb",yl="srgb-linear",Sl="linear",we="srgb";var Eh=7680;var T_=519,E_=512,A_=513,R_=514,Tp=515,C_=516,P_=517,Ep=518,Ap=519,I_=35044;var Rp="300 es",Vi=2e3,ra=2001;function PS(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function IS(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ml(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function L_(){let s=Ml("canvas");return s.style.display="block",s}var wg={},oa=null;function Cp(...s){let t="THREE."+s.shift();oa?oa("log",t,...s):console.log(t,...s)}function D_(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Qt(...s){s=D_(s);let t="THREE."+s.shift();if(oa)oa("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function jt(...s){s=D_(s);let t="THREE."+s.shift();if(oa)oa("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function to(...s){let t=s.join(" ");t in wg||(wg[t]=!0,Qt(...s))}function N_(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var F_={[Ah]:Ah,[Ch]:Lh,[Ph]:Ph,[sa]:Ih,[Rh]:Rh,[Lh]:Ch,[Dh]:Dh,[Ih]:sa},ps=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Sd=Math.PI/180,Uh=180/Math.PI;function ya(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yn[s&255]+Yn[s>>8&255]+Yn[s>>16&255]+Yn[s>>24&255]+"-"+Yn[t&255]+Yn[t>>8&255]+"-"+Yn[t>>16&15|64]+Yn[t>>24&255]+"-"+Yn[e&63|128]+Yn[e>>8&255]+"-"+Yn[e>>16&255]+Yn[e>>24&255]+Yn[n&255]+Yn[n>>8&255]+Yn[n>>16&255]+Yn[n>>24&255]).toLowerCase()}function ue(s,t,e){return Math.max(t,Math.min(e,s))}function LS(s,t){return(s%t+t)%t}function Md(s,t,e){return(1-e)*s+e*t}function U_(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Pp(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function DS(s,t){if(t.constructor===Float32Array)return s;let e=Pp(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function NS(s,t){if(t.constructor===Float32Array)return s;let e=Pp(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Up=class Up{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Up.prototype.isVector2=!0;var Et=Up,Wi=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],d=r[o+0],u=r[o+1],p=r[o+2],_=r[o+3];if(f!==_||l!==d||c!==u||h!==p){let m=l*d+c*u+h*p+f*_;m<0&&(d=-d,u=-u,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);g=Math.sin(g*y)/M,a=Math.sin(a*y)/M,l=l*g+d*a,c=c*g+u*a,h=h*g+p*a,f=f*g+_*a}else{l=l*g+d*a,c=c*g+u*a,h=h*g+p*a,f=f*g+_*a;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=r[o],d=r[o+1],u=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*u-c*d,t[e+1]=l*p+h*d+c*f-a*u,t[e+2]=c*p+h*u+a*d-l*f,t[e+3]=h*p-a*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),f=a(r/2),d=l(n/2),u=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"YZX":this._x=d*h*f+c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f-d*u*p;break;case"XZY":this._x=d*h*f-c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f+d*u*p;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-i)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(r-c)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-i)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Op=class Op{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tg.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tg.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=i+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bd.copy(this).projectOnVector(t),this.sub(bd)}reflect(t){return this.sub(bd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Op.prototype.isVector3=!0;var W=Op,bd=new W,Tg=new Wi,Bp=class Bp{constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],p=n[8],_=i[0],m=i[3],g=i[6],y=i[1],M=i[4],x=i[7],S=i[2],b=i[5],v=i[8];return r[0]=o*_+a*y+l*S,r[3]=o*m+a*M+l*b,r[6]=o*g+a*x+l*v,r[1]=c*_+h*y+f*S,r[4]=c*m+h*M+f*b,r[7]=c*g+h*x+f*v,r[2]=d*_+u*y+p*S,r[5]=d*m+u*M+p*b,r[8]=d*g+u*x+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*r,u=c*r-o*l,p=e*f+n*d+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=f*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=d*_,t[4]=(h*e-i*l)*_,t[5]=(i*r-a*e)*_,t[6]=u*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return to("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wd.makeScale(t,e)),this}rotate(t){return to("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wd.makeRotation(-t)),this}translate(t,e){return to("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Bp.prototype.isMatrix3=!0;var te=Bp,wd=new te,Eg=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ag=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function FS(){let s={enabled:!0,workingColorSpace:yl,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===we&&(i.r=Bs(i.r),i.g=Bs(i.g),i.b=Bs(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===we&&(i.r=ia(i.r),i.g=ia(i.g),i.b=ia(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===rs?Sl:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[yl]:{primaries:t,whitePoint:n,transfer:Sl,toXYZ:Eg,fromXYZ:Ag,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:t,whitePoint:n,transfer:we,toXYZ:Eg,fromXYZ:Ag,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),s}var ge=FS();function Bs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ia(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Wo,Oh=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Wo===void 0&&(Wo=Ml("canvas")),Wo.width=t.width,Wo.height=t.height;let i=Wo.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Wo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ml("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Bs(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bs(e[n]/255)*255):e[n]=Bs(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},US=0,aa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:US++}),this.uuid=ya(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Td(i[o].image)):r.push(Td(i[o]))}else r=Td(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Td(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Oh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var OS=0,Ed=new W,ai=class s extends ps{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Dn,i=Dn,r=un,o=Li,a=Ni,l=_i,c=s.DEFAULT_ANISOTROPY,h=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:OS++}),this.uuid=ya(),this.name="",this.source=new aa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ed).x}get height(){return this.source.getSize(Ed).y}get depth(){return this.source.getSize(Ed).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_p)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mr:t.x=t.x-Math.floor(t.x);break;case Dn:t.x=t.x<0?0:1;break;case Nh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mr:t.y=t.y-Math.floor(t.y);break;case Dn:t.y=t.y<0?0:1;break;case Nh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=_p;ai.DEFAULT_ANISOTROPY=1;var zp=class zp{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,x=(u+1)/2,S=(g+1)/2,b=(h+d)/4,v=(f+_)/4,w=(p+m)/4;return M>x&&M>S?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=b/n,r=v/n):x>S?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=b/i,r=w/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=v/r,i=w/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(f-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};zp.prototype.isVector4=!0;var ze=zp,Bh=class extends ps{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new ai({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new aa(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends Bh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},bl=class extends ai{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zh=class extends ai{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var cu=class cu{constructor(t,e,n,i,r,o,a,l,c,h,f,d,u,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,f,d,u,p,_,m)}set(t,e,n,i,r,o,a,l,c,h,f,d,u,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=d,g[3]=u,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new cu().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Xo.setFromMatrixColumn(t,0).length(),r=1/Xo.setFromMatrixColumn(t,1).length(),o=1/Xo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*f,p=a*h,_=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+p*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=p+u*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,p=c*h,_=c*f;e[0]=d+_*a,e[4]=p*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-p,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,p=c*h,_=c*f;e[0]=d-_*a,e[4]=-o*f,e[8]=p+u*a,e[1]=u+p*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,u=o*f,p=a*h,_=a*f;e[0]=l*h,e[4]=p*c-u,e[8]=d*c+_,e[1]=l*f,e[5]=_*c+d,e[9]=u*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,u=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=_-d*f,e[8]=p*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+p,e[10]=d-_*f}else if(t.order==="XZY"){let d=o*l,u=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+_,e[5]=o*h,e[9]=u*f-p,e[2]=p*f-u,e[6]=a*h,e[10]=_*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(BS,t,zS)}lookAt(t,e,n){let i=this.elements;return Ai.subVectors(t,e),Ai.lengthSq()===0&&(Ai.z=1),Ai.normalize(),cr.crossVectors(n,Ai),cr.lengthSq()===0&&(Math.abs(n.z)===1?Ai.x+=1e-4:Ai.z+=1e-4,Ai.normalize(),cr.crossVectors(n,Ai)),cr.normalize(),eh.crossVectors(Ai,cr),i[0]=cr.x,i[4]=eh.x,i[8]=Ai.x,i[1]=cr.y,i[5]=eh.y,i[9]=Ai.y,i[2]=cr.z,i[6]=eh.z,i[10]=Ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],p=n[2],_=n[6],m=n[10],g=n[14],y=n[3],M=n[7],x=n[11],S=n[15],b=i[0],v=i[4],w=i[8],P=i[12],E=i[1],D=i[5],L=i[9],N=i[13],C=i[2],O=i[6],F=i[10],B=i[14],$=i[3],G=i[7],I=i[11],q=i[15];return r[0]=o*b+a*E+l*C+c*$,r[4]=o*v+a*D+l*O+c*G,r[8]=o*w+a*L+l*F+c*I,r[12]=o*P+a*N+l*B+c*q,r[1]=h*b+f*E+d*C+u*$,r[5]=h*v+f*D+d*O+u*G,r[9]=h*w+f*L+d*F+u*I,r[13]=h*P+f*N+d*B+u*q,r[2]=p*b+_*E+m*C+g*$,r[6]=p*v+_*D+m*O+g*G,r[10]=p*w+_*L+m*F+g*I,r[14]=p*P+_*N+m*B+g*q,r[3]=y*b+M*E+x*C+S*$,r[7]=y*v+M*D+x*O+S*G,r[11]=y*w+M*L+x*F+S*I,r[15]=y*P+M*N+x*B+S*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],p=t[3],_=t[7],m=t[11],g=t[15],y=l*u-c*d,M=a*u-c*f,x=a*d-l*f,S=o*u-c*h,b=o*d-l*h,v=o*f-a*h;return e*(_*y-m*M+g*x)-n*(p*y-m*S+g*b)+i*(p*M-_*S+g*v)-r*(p*x-_*b+m*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],p=t[12],_=t[13],m=t[14],g=t[15],y=e*a-n*o,M=e*l-i*o,x=e*c-r*o,S=n*l-i*a,b=n*c-r*a,v=i*c-r*l,w=h*_-f*p,P=h*m-d*p,E=h*g-u*p,D=f*m-d*_,L=f*g-u*_,N=d*g-u*m,C=y*N-M*L+x*D+S*E-b*P+v*w;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/C;return t[0]=(a*N-l*L+c*D)*O,t[1]=(i*L-n*N-r*D)*O,t[2]=(_*v-m*b+g*S)*O,t[3]=(d*b-f*v-u*S)*O,t[4]=(l*E-o*N-c*P)*O,t[5]=(e*N-i*E+r*P)*O,t[6]=(m*x-p*v-g*M)*O,t[7]=(h*v-d*x+u*M)*O,t[8]=(o*L-a*E+c*w)*O,t[9]=(n*E-e*L-r*w)*O,t[10]=(p*b-_*x+g*y)*O,t[11]=(f*x-h*b-u*y)*O,t[12]=(a*P-o*D-l*w)*O,t[13]=(e*D-n*P+i*w)*O,t[14]=(_*M-p*S-m*y)*O,t[15]=(h*S-f*M+d*y)*O,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,d=r*c,u=r*h,p=r*f,_=o*h,m=o*f,g=a*f,y=l*c,M=l*h,x=l*f,S=n.x,b=n.y,v=n.z;return i[0]=(1-(_+g))*S,i[1]=(u+x)*S,i[2]=(p-M)*S,i[3]=0,i[4]=(u-x)*b,i[5]=(1-(d+g))*b,i[6]=(m+y)*b,i[7]=0,i[8]=(p+M)*v,i[9]=(m-y)*v,i[10]=(1-(d+_))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Xo.set(i[0],i[1],i[2]).length(),a=Xo.set(i[4],i[5],i[6]).length(),l=Xo.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Ki.copy(this);let c=1/o,h=1/a,f=1/l;return Ki.elements[0]*=c,Ki.elements[1]*=c,Ki.elements[2]*=c,Ki.elements[4]*=h,Ki.elements[5]*=h,Ki.elements[6]*=h,Ki.elements[8]*=f,Ki.elements[9]*=f,Ki.elements[10]*=f,e.setFromRotationMatrix(Ki),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=Vi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===Vi)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ra)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Vi,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-i),d=-(e+t)/(e-t),u=-(n+i)/(n-i),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===Vi)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===ra)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};cu.prototype.isMatrix4=!0;var ve=cu,Xo=new W,Ki=new ve,BS=new W(0,0,0),zS=new W(1,1,1),cr=new W,eh=new W,Ai=new W,Rg=new ve,Cg=new Wi,es=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],f=i[2],d=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rg.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rg,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cg.setFromEuler(this),this.setFromQuaternion(Cg,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};es.DEFAULT_ORDER="XYZ";var wl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kS=0,Pg=new W,qo=new Wi,Ds=new ve,nh=new W,fl=new W,HS=new W,GS=new Wi,Ig=new W(1,0,0),Lg=new W(0,1,0),Dg=new W(0,0,1),Ng={type:"added"},VS={type:"removed"},Yo={type:"childadded",child:null},Ad={type:"childremoved",child:null},Zn=class s extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kS++}),this.uuid=ya(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new W,e=new es,n=new Wi,i=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ve},normalMatrix:{value:new te}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qo.setFromAxisAngle(t,e),this.quaternion.multiply(qo),this}rotateOnWorldAxis(t,e){return qo.setFromAxisAngle(t,e),this.quaternion.premultiply(qo),this}rotateX(t){return this.rotateOnAxis(Ig,t)}rotateY(t){return this.rotateOnAxis(Lg,t)}rotateZ(t){return this.rotateOnAxis(Dg,t)}translateOnAxis(t,e){return Pg.copy(t).applyQuaternion(this.quaternion),this.position.add(Pg.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ig,t)}translateY(t){return this.translateOnAxis(Lg,t)}translateZ(t){return this.translateOnAxis(Dg,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ds.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?nh.copy(t):nh.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),fl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ds.lookAt(fl,nh,this.up):Ds.lookAt(nh,fl,this.up),this.quaternion.setFromRotationMatrix(Ds),i&&(Ds.extractRotation(i.matrixWorld),qo.setFromRotationMatrix(Ds),this.quaternion.premultiply(qo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ng),Yo.child=t,this.dispatchEvent(Yo),Yo.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(VS),Ad.child=t,this.dispatchEvent(Ad),Ad.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ds.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ds.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ds),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ng),Yo.child=t,this.dispatchEvent(Yo),Yo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fl,t,HS),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fl,GS,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Zn.DEFAULT_UP=new W(0,1,0);Zn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var en=class extends Zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},WS={type:"move"},la=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(WS)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},O_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hr={h:0,s:0,l:0},ih={h:0,s:0,l:0};function Rd(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ge.workingColorSpace){if(t=LS(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Rd(o,r,t+1/3),this.g=Rd(o,r,t),this.b=Rd(o,r,t-1/3)}return ge.colorSpaceToWorking(this,i),this}setStyle(t,e=Ln){function n(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ln){let n=O_[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}copyLinearToSRGB(t){return this.r=ia(t.r),this.g=ia(t.g),this.b=ia(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ln){return ge.workingToColorSpace($n.copy(this),t),Math.round(ue($n.r*255,0,255))*65536+Math.round(ue($n.g*255,0,255))*256+Math.round(ue($n.b*255,0,255))}getHexString(t=Ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace($n.copy(this),e);let n=$n.r,i=$n.g,r=$n.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace($n.copy(this),e),t.r=$n.r,t.g=$n.g,t.b=$n.b,t}getStyle(t=Ln){ge.workingToColorSpace($n.copy(this),t);let e=$n.r,n=$n.g,i=$n.b;return t!==Ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(hr),this.setHSL(hr.h+t,hr.s+e,hr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hr),t.getHSL(ih);let n=Md(hr.h,ih.h,e),i=Md(hr.s,ih.s,e),r=Md(hr.l,ih.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$n=new se;se.NAMES=O_;var eo=class extends Zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new es,this.environmentIntensity=1,this.environmentRotation=new es,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Qi=new W,Ns=new W,Cd=new W,Fs=new W,$o=new W,Zo=new W,Fg=new W,Pd=new W,Id=new W,Ld=new W,Dd=new ze,Nd=new ze,Fd=new ze,pr=class s{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Qi.subVectors(t,e),i.cross(Qi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Qi.subVectors(i,e),Ns.subVectors(n,e),Cd.subVectors(t,e);let o=Qi.dot(Qi),a=Qi.dot(Ns),l=Qi.dot(Cd),c=Ns.dot(Ns),h=Ns.dot(Cd),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-u-p,p,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Fs)===null?!1:Fs.x>=0&&Fs.y>=0&&Fs.x+Fs.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Fs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fs.x),l.addScaledVector(o,Fs.y),l.addScaledVector(a,Fs.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Dd.setScalar(0),Nd.setScalar(0),Fd.setScalar(0),Dd.fromBufferAttribute(t,e),Nd.fromBufferAttribute(t,n),Fd.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Dd,r.x),o.addScaledVector(Nd,r.y),o.addScaledVector(Fd,r.z),o}static isFrontFacing(t,e,n,i){return Qi.subVectors(n,e),Ns.subVectors(t,e),Qi.cross(Ns).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qi.subVectors(this.c,this.b),Ns.subVectors(this.a,this.b),Qi.cross(Ns).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;$o.subVectors(i,n),Zo.subVectors(r,n),Pd.subVectors(t,n);let l=$o.dot(Pd),c=Zo.dot(Pd);if(l<=0&&c<=0)return e.copy(n);Id.subVectors(t,i);let h=$o.dot(Id),f=Zo.dot(Id);if(h>=0&&f<=h)return e.copy(i);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector($o,o);Ld.subVectors(t,r);let u=$o.dot(Ld),p=Zo.dot(Ld);if(p>=0&&u<=p)return e.copy(r);let _=u*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Zo,a);let m=h*p-u*f;if(m<=0&&f-h>=0&&u-p>=0)return Fg.subVectors(r,i),a=(f-h)/(f-h+(u-p)),e.copy(i).addScaledVector(Fg,a);let g=1/(m+_+d);return o=_*g,a=d*g,e.copy(n).addScaledVector($o,o).addScaledVector(Zo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ms=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ji.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ji.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ji.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ji):ji.fromBufferAttribute(r,o),ji.applyMatrix4(t.matrixWorld),this.expandByPoint(ji);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sh.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sh.copy(n.boundingBox)),sh.applyMatrix4(t.matrixWorld),this.union(sh)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ji),ji.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(dl),rh.subVectors(this.max,dl),Jo.subVectors(t.a,dl),Ko.subVectors(t.b,dl),Qo.subVectors(t.c,dl),ur.subVectors(Ko,Jo),fr.subVectors(Qo,Ko),Zr.subVectors(Jo,Qo);let e=[0,-ur.z,ur.y,0,-fr.z,fr.y,0,-Zr.z,Zr.y,ur.z,0,-ur.x,fr.z,0,-fr.x,Zr.z,0,-Zr.x,-ur.y,ur.x,0,-fr.y,fr.x,0,-Zr.y,Zr.x,0];return!Ud(e,Jo,Ko,Qo,rh)||(e=[1,0,0,0,1,0,0,0,1],!Ud(e,Jo,Ko,Qo,rh))?!1:(oh.crossVectors(ur,fr),e=[oh.x,oh.y,oh.z],Ud(e,Jo,Ko,Qo,rh))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ji).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ji).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Us),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Us=[new W,new W,new W,new W,new W,new W,new W,new W],ji=new W,sh=new ms,Jo=new W,Ko=new W,Qo=new W,ur=new W,fr=new W,Zr=new W,dl=new W,rh=new W,oh=new W,Jr=new W;function Ud(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Jr.fromArray(s,r);let a=i.x*Math.abs(Jr.x)+i.y*Math.abs(Jr.y)+i.z*Math.abs(Jr.z),l=t.dot(Jr),c=e.dot(Jr),h=n.dot(Jr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var cn=new W,ah=new Et,XS=0,hn=class extends ps{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:XS++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=I_,this.updateRanges=[],this.gpuType=ss,this.version=0,this._normalizationScale=t!==void 0?Pp(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ah.fromBufferAttribute(this,e),ah.applyMatrix3(t),this.setXY(e,ah.x,ah.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):DS(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):NS(t,this.array)}};var Tl=class extends hn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var El=class extends hn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fe=class extends hn{constructor(t,e,n){super(new Float32Array(t),e,n)}},qS=new ms,pl=new W,Od=new W,no=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):qS.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pl.subVectors(t,this.center);let e=pl.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(pl,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Od.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pl.copy(t.center).add(Od)),this.expandByPoint(pl.copy(t.center).sub(Od))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},YS=0,Gi=new ve,Bd=new Zn,jo=new W,Ri=new ms,ml=new ms,wn=new W,De=class s extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:YS++}),this.uuid=ya(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(PS(t)?El:Tl)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Gi.makeRotationFromQuaternion(t),this.applyMatrix4(Gi),this}rotateX(t){return Gi.makeRotationX(t),this.applyMatrix4(Gi),this}rotateY(t){return Gi.makeRotationY(t),this.applyMatrix4(Gi),this}rotateZ(t){return Gi.makeRotationZ(t),this.applyMatrix4(Gi),this}translate(t,e,n){return Gi.makeTranslation(t,e,n),this.applyMatrix4(Gi),this}scale(t,e,n){return Gi.makeScale(t,e,n),this.applyMatrix4(Gi),this}lookAt(t){return Bd.lookAt(t),Bd.updateMatrix(),this.applyMatrix4(Bd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jo).negate(),this.translate(jo.x,jo.y,jo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Ri.setFromBufferAttribute(r),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,Ri.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new no);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(Ri.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ml.setFromBufferAttribute(a),this.morphTargetsRelative?(wn.addVectors(Ri.min,ml.min),Ri.expandByPoint(wn),wn.addVectors(Ri.max,ml.max),Ri.expandByPoint(wn)):(Ri.expandByPoint(ml.min),Ri.expandByPoint(ml.max))}Ri.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)wn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(wn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)wn.fromBufferAttribute(a,c),l&&(jo.fromBufferAttribute(t,c),wn.add(jo)),i=Math.max(i,n.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new hn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new W,l[P]=new W;let h=new W,f=new W,d=new W,u=new Et,p=new Et,_=new Et,m=new W,g=new W;function y(P,E,D){c[P]=c[E]=c[D]=1,h.fromBufferAttribute(n,P),f.fromBufferAttribute(n,E),d.fromBufferAttribute(n,D),u.fromBufferAttribute(r,P),p.fromBufferAttribute(r,E),_.fromBufferAttribute(r,D),f.sub(h),d.sub(h),p.sub(u),_.sub(u);let L=1/(p.x*_.y-_.x*p.y);isFinite(L)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(L),g.copy(d).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(L),a[P].add(m),a[E].add(m),a[D].add(m),l[P].add(g),l[E].add(g),l[D].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,E=M.length;P<E;++P){let D=M[P],L=D.start,N=D.count;for(let C=L,O=L+N;C<O;C+=3)y(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let x=new W,S=new W,b=new W,v=new W;function w(P){b.fromBufferAttribute(i,P),v.copy(b);let E=a[P];x.copy(E),x.sub(b.multiplyScalar(b.dot(E))).normalize(),S.crossVectors(v,E);let L=S.dot(l[P])<0?-1:1;o.setXYZW(P,x.x,x.y,x.z,L)}for(let P=0,E=n.count;P<E;++P)c[P]&&w(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new hn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new W,r=new W,o=new W,a=new W,l=new W,c=new W,h=new W,f=new W;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)wn.fromBufferAttribute(t,e),wn.normalize(),t.setXYZ(e,wn.x,wn.y,wn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),u=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?u=l[_]*a.data.stride+a.offset:u=l[_]*h;for(let g=0;g<h;g++)d[p++]=c[u++]}return new hn(d,h,f)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var zd=new W,$S=new W,ZS=new te,ts=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=zd.subVectors(n,e).cross($S.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(zd),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ZS.getNormalMatrix(t),i=this.coplanarPoint(zd).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},JS=0,ks=class extends ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:JS++}),this.uuid=ya(),this.name="",this.type="Material",this.blending=ga,this.side=Mr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lp,this.blendDst=cp,this.blendEquation=lo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=sa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=T_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Eh,this.stencilZFail=Eh,this.stencilZPass=Eh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ts().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Et().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Os=new W,kd=new W,lh=new W,ch=new W,Al=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Os)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Os.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Os.copy(this.origin).addScaledVector(this.direction,e),Os.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){kd.copy(t).add(e).multiplyScalar(.5),lh.copy(e).sub(t).normalize(),ch.copy(this.origin).sub(kd);let r=t.distanceTo(e)*.5,o=-this.direction.dot(lh),a=ch.dot(this.direction),l=-ch.dot(lh),c=ch.lengthSq(),h=Math.abs(1-o*o),f,d,u,p;if(h>0)if(f=o*l-a,d=o*a-l,p=r*h,f>=0)if(d>=-p)if(d<=p){let _=1/h;f*=_,d*=_,u=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(kd).addScaledVector(lh,d),u}intersectSphere(t,e){if(t.radius<0)return null;Os.subVectors(t.center,this.origin);let n=Os.dot(this.direction),i=Os.dot(Os)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Os)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,d=t.y-o.y,u=t.z-o.z,p=e.x-o.x,_=e.y-o.y,m=e.z-o.z,g=n.x-o.x,y=n.y-o.y,M=n.z-o.z,x=Math.abs(l),S=Math.abs(c),b=Math.abs(h),v,w,P,E,D,L,N,C,O,F,B,$;if(x>=S&&x>=b?(P=l,L=f,O=p,$=g,l>=0?(v=c,w=h,E=d,D=u,N=_,C=m,F=y,B=M):(v=h,w=c,E=u,D=d,N=m,C=_,F=M,B=y)):S>=b?(P=c,L=d,O=_,$=y,c>=0?(v=h,w=l,E=u,D=f,N=m,C=p,F=M,B=g):(v=l,w=h,E=f,D=u,N=p,C=m,F=g,B=M)):(P=h,L=u,O=m,$=M,h>=0?(v=l,w=c,E=f,D=d,N=p,C=_,F=g,B=y):(v=c,w=l,E=d,D=f,N=_,C=p,F=y,B=g)),P===0)return null;let G=v/P,I=w/P,q=1/P,dt=E-G*L,At=D-I*L,Y=N-G*O,ht=C-I*O,bt=F-G*$,It=B-I*$,_t=bt*ht-It*Y,Dt=dt*It-At*bt,re=Y*At-ht*dt;if(i){if(_t<0||Dt<0||re<0)return null}else if((_t<0||Dt<0||re<0)&&(_t>0||Dt>0||re>0))return null;let Bt=_t+Dt+re;if(Bt===0)return null;let Gt=q*(_t*L+Dt*O+re*$);return(Bt>0?Gt<0:Gt>0)?null:this.at(Gt/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},io=class extends ks{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.combine=hp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ug=new ve,Kr=new Al,hh=new no,Og=new W,uh=new W,fh=new W,dh=new W,Hd=new W,ph=new W,Bg=new W,mh=new W,nn=class extends Zn{constructor(t=new De,e=new io){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){ph.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Hd.fromBufferAttribute(f,t),o?ph.addScaledVector(Hd,h):ph.addScaledVector(Hd.sub(e),h))}e.add(ph)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hh.copy(n.boundingSphere),hh.applyMatrix4(r),Kr.copy(t.ray).recast(t.near),!(hh.containsPoint(Kr.origin)===!1&&(Kr.intersectSphere(hh,Og)===null||Kr.origin.distanceToSquared(Og)>(t.far-t.near)**2))&&(Ug.copy(r).invert(),Kr.copy(t.ray).applyMatrix4(Ug),!(n.boundingBox!==null&&Kr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Kr)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=o[m.materialIndex],y=Math.max(m.start,u.start),M=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let x=y,S=M;x<S;x+=3){let b=a.getX(x),v=a.getX(x+1),w=a.getX(x+2);i=gh(this,g,t,n,c,h,f,b,v,w),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let m=p,g=_;m<g;m+=3){let y=a.getX(m),M=a.getX(m+1),x=a.getX(m+2);i=gh(this,o,t,n,c,h,f,y,M,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=o[m.materialIndex],y=Math.max(m.start,u.start),M=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let x=y,S=M;x<S;x+=3){let b=x,v=x+1,w=x+2;i=gh(this,g,t,n,c,h,f,b,v,w),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let m=p,g=_;m<g;m+=3){let y=m,M=m+1,x=m+2;i=gh(this,o,t,n,c,h,f,y,M,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function KS(s,t,e,n,i,r,o,a){let l;if(t.side===Nn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Mr,a),l===null)return null;mh.copy(a),mh.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(mh);return c<e.near||c>e.far?null:{distance:c,point:mh.clone(),object:s}}function gh(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,uh),s.getVertexPosition(l,fh),s.getVertexPosition(c,dh);let h=KS(s,t,e,n,uh,fh,dh,Bg);if(h){let f=new W;pr.getBarycoord(Bg,uh,fh,dh,f),i&&(h.uv=pr.getInterpolatedAttribute(i,a,l,c,f,new Et)),r&&(h.uv1=pr.getInterpolatedAttribute(r,a,l,c,f,new Et)),o&&(h.normal=pr.getInterpolatedAttribute(o,a,l,c,f,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new W,materialIndex:0};pr.getNormal(uh,fh,dh,d.normal),h.face=d,h.barycoord=f}return h}var ca=class extends ai{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Tn,h=Tn,f,d){super(null,o,a,l,c,h,i,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qr=new no,QS=new Et(.5,.5),_h=new W,gr=class{constructor(t=new ts,e=new ts,n=new ts,i=new ts,r=new ts,o=new ts){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vi,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],p=r[8],_=r[9],m=r[10],g=r[11],y=r[12],M=r[13],x=r[14],S=r[15];if(i[0].setComponents(c-o,u-h,g-p,S-y).normalize(),i[1].setComponents(c+o,u+h,g+p,S+y).normalize(),i[2].setComponents(c+a,u+f,g+_,S+M).normalize(),i[3].setComponents(c-a,u-f,g-_,S-M).normalize(),n)i[4].setComponents(l,d,m,x).normalize(),i[5].setComponents(c-l,u-d,g-m,S-x).normalize();else if(i[4].setComponents(c-l,u-d,g-m,S-x).normalize(),e===Vi)i[5].setComponents(c+l,u+d,g+m,S+x).normalize();else if(e===ra)i[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qr)}intersectsSprite(t){Qr.center.set(0,0,0);let e=QS.distanceTo(t.center);return Qr.radius=.7071067811865476+e,Qr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qr)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(_h.x=i.normal.x>0?t.max.x:t.min.x,_h.y=i.normal.y>0?t.max.y:t.min.y,_h.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(_h)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zg=new ve,kh=class s{constructor(){this.coordinateSystem=Vi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];zg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new gr),n[i].setFromProjectionMatrix(zg,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new gr),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Hh=class extends ks{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},kg=new ve,Jd=new Al,xh=new no,vh=new W,Rl=class extends Zn{constructor(t=new De,e=new Hh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xh.copy(n.boundingSphere),xh.applyMatrix4(i),xh.radius+=r,t.ray.intersectsSphere(xh)===!1)return;kg.copy(i).invert(),Jd.copy(t.ray).applyMatrix4(kg);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let p=d,_=u;p<_;p++){let m=c.getX(p);vh.fromBufferAttribute(f,m),Hg(vh,m,l,i,t,e,this)}}else{let d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let p=d,_=u;p<_;p++)vh.fromBufferAttribute(f,p),Hg(vh,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Hg(s,t,e,n,i,r,o){let a=Jd.distanceSqToPoint(s);if(a<e){let l=new W;Jd.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Cl=class extends ai{constructor(t=[],e=co,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Pl=class extends ai{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hs=class extends ai{constructor(t,e,n=is,i,r,o,a=Tn,l=Tn,c,h=zs,f=1){if(h!==zs&&h!==Ws)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new aa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Il=class extends Hs{constructor(t,e=is,n=co,i,r,o=Tn,a=Tn,l,c=zs){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ll=class extends ai{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ci=class s extends De{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,u=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(f,2));function p(_,m,g,y,M,x,S,b,v,w,P){let E=x/v,D=S/w,L=x/2,N=S/2,C=b/2,O=v+1,F=w+1,B=0,$=0,G=new W;for(let I=0;I<F;I++){let q=I*D-N;for(let dt=0;dt<O;dt++){let At=dt*E-L;G[_]=At*y,G[m]=q*M,G[g]=C,c.push(G.x,G.y,G.z),G[_]=0,G[m]=0,G[g]=b>0?1:-1,h.push(G.x,G.y,G.z),f.push(dt/v),f.push(1-I/w),B+=1}}for(let I=0;I<w;I++)for(let q=0;q<v;q++){let dt=d+q+O*I,At=d+q+O*(I+1),Y=d+(q+1)+O*(I+1),ht=d+(q+1)+O*I;l.push(dt,At,ht),l.push(At,Y,ht),$+=6}a.addGroup(u,$,P),u+=$,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var so=class s extends De{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new W,h=new Et;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=n+f/e*i;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Gs=class s extends De{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],d=[],u=[],p=0,_=[],m=n/2,g=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new fe(f,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(u,2));function y(){let x=new W,S=new W,b=0,v=(e-t)/n;for(let w=0;w<=r;w++){let P=[],E=w/r,D=E*(e-t)+t;for(let L=0;L<=i;L++){let N=L/i,C=N*l+a,O=Math.sin(C),F=Math.cos(C);S.x=D*O,S.y=-E*n+m,S.z=D*F,f.push(S.x,S.y,S.z),x.set(O,v,F).normalize(),d.push(x.x,x.y,x.z),u.push(N,1-E),P.push(p++)}_.push(P)}for(let w=0;w<i;w++)for(let P=0;P<r;P++){let E=_[P][w],D=_[P+1][w],L=_[P+1][w+1],N=_[P][w+1];(t>0||P!==0)&&(h.push(E,D,N),b+=3),(e>0||P!==r-1)&&(h.push(D,L,N),b+=3)}c.addGroup(g,b,0),g+=b}function M(x){let S=p,b=new Et,v=new W,w=0,P=x===!0?t:e,E=x===!0?1:-1;for(let L=1;L<=i;L++)f.push(0,m*E,0),d.push(0,E,0),u.push(.5,.5),p++;let D=p;for(let L=0;L<=i;L++){let C=L/i*l+a,O=Math.cos(C),F=Math.sin(C);v.x=P*F,v.y=m*E,v.z=P*O,f.push(v.x,v.y,v.z),d.push(0,E,0),b.x=O*.5+.5,b.y=F*.5*E+.5,u.push(b.x,b.y),p++}for(let L=0;L<i;L++){let N=S+L,C=D+L;x===!0?h.push(C,C+1,N):h.push(C+1,C,N),w+=3}c.addGroup(g,w,x===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,u=(o-h)/d;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new Et:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,i=[],r=[],o=[],a=new W,l=new ve;for(let u=0;u<=t;u++){let p=u/t;i[u]=this.getTangentAt(p,new W)}r[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ue(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,p))}o[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(ue(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],u*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ha=class extends Pi{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Et){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Gh=class extends ha{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ip(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,u*=h,i(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Gg=new W,Vg=new W,Gd=new Ip,Vd=new Ip,Wd=new Ip,ua=class extends Pi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new W){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Vg.subVectors(i[0],i[1]).add(i[0]),c=Vg);let f=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Gg.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Gg),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Gd.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,p,_,m),Vd.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,p,_,m),Wd.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(Gd.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Vd.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Wd.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Gd.calc(l),Vd.calc(l),Wd.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new W().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Wg(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function jS(s,t){let e=1-s;return e*e*t}function tM(s,t){return 2*(1-s)*s*t}function eM(s,t){return s*s*t}function _l(s,t,e,n){return jS(s,t)+tM(s,e)+eM(s,n)}function nM(s,t){let e=1-s;return e*e*e*t}function iM(s,t){let e=1-s;return 3*e*e*s*t}function sM(s,t){return 3*(1-s)*s*s*t}function rM(s,t){return s*s*s*t}function xl(s,t,e,n,i){return nM(s,t)+iM(s,e)+sM(s,n)+rM(s,i)}var Dl=class extends Pi{constructor(t=new Et,e=new Et,n=new Et,i=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Et){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xl(t,i.x,r.x,o.x,a.x),xl(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vh=class extends Pi{constructor(t=new W,e=new W,n=new W,i=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new W){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xl(t,i.x,r.x,o.x,a.x),xl(t,i.y,r.y,o.y,a.y),xl(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Nl=class extends Pi{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wh=class extends Pi{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fl=class extends Pi{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(_l(t,i.x,r.x,o.x),_l(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xh=class extends Pi{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(_l(t,i.x,r.x,o.x),_l(t,i.y,r.y,o.y),_l(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ul=class extends Pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(Wg(a,l.x,c.x,h.x,f.x),Wg(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Et().fromArray(i))}return this}},Kd=Object.freeze({__proto__:null,ArcCurve:Gh,CatmullRomCurve3:ua,CubicBezierCurve:Dl,CubicBezierCurve3:Vh,EllipseCurve:ha,LineCurve:Nl,LineCurve3:Wh,QuadraticBezierCurve:Fl,QuadraticBezierCurve3:Xh,SplineCurve:Ul}),qh=class extends Pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kd[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Kd[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},ns=class extends qh{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Nl(this.currentPoint.clone(),new Et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Fl(this.currentPoint.clone(),new Et(t,e),new Et(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Dl(this.currentPoint.clone(),new Et(t,e),new Et(n,i),new Et(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ul(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new ha(t,e,n,i,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ci=class extends ns{constructor(t){super(t),this.uuid=ya(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new ns().fromJSON(i))}return this}};function oM(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=B_(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=uM(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let h=a,f=l;for(let d=e;d<i;d+=e){let u=s[d],p=s[d+1];u<a&&(a=u),p<l&&(l=p),u>h&&(h=u),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Ol(r,o,e,a,l,c,0),o}function B_(s,t,e,n,i){let r;if(i===MM(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=Xg(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Xg(o/n|0,s[o],s[o+1],r);return r&&fa(r,r.next)&&(zl(r),r=r.next),r}function ro(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(fa(e,e.next)||qe(e.prev,e,e.next)===0)){if(zl(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ol(s,t,e,n,i,r,o){if(!s)return;!o&&r&&gM(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?lM(s,n,i,r):aM(s)){t.push(l.i,s.i,c.i),zl(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=cM(ro(s),t),Ol(s,t,e,n,i,r,2)):o===2&&hM(s,t,e,n,i,r):Ol(ro(s),t,e,n,i,r,1);break}}}function aM(s){let t=s.prev,e=s,n=s.next;if(qe(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),f=Math.min(a,l,c),d=Math.max(i,r,o),u=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=f&&p.y<=u&&gl(i,a,r,l,o,c,p.x,p.y)&&qe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function lM(s,t,e,n){let i=s.prev,r=s,o=s.next;if(qe(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,f=r.y,d=o.y,u=Math.min(a,l,c),p=Math.min(h,f,d),_=Math.max(a,l,c),m=Math.max(h,f,d),g=Qd(u,p,t,e,n),y=Qd(_,m,t,e,n),M=s.prevZ,x=s.nextZ;for(;M&&M.z>=g&&x&&x.z<=y;){if(M.x>=u&&M.x<=_&&M.y>=p&&M.y<=m&&M!==i&&M!==o&&gl(a,h,l,f,c,d,M.x,M.y)&&qe(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=u&&x.x<=_&&x.y>=p&&x.y<=m&&x!==i&&x!==o&&gl(a,h,l,f,c,d,x.x,x.y)&&qe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=g;){if(M.x>=u&&M.x<=_&&M.y>=p&&M.y<=m&&M!==i&&M!==o&&gl(a,h,l,f,c,d,M.x,M.y)&&qe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=y;){if(x.x>=u&&x.x<=_&&x.y>=p&&x.y<=m&&x!==i&&x!==o&&gl(a,h,l,f,c,d,x.x,x.y)&&qe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function cM(s,t){let e=s;do{let n=e.prev,i=e.next.next;!fa(n,i)&&k_(n,e,e.next,i)&&Bl(n,i)&&Bl(i,n)&&(t.push(n.i,e.i,i.i),zl(e),zl(e.next),e=s=i),e=e.next}while(e!==s);return ro(e)}function hM(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&vM(o,a)){let l=H_(o,a);o=ro(o,o.next),l=ro(l,l.next),Ol(o,t,e,n,i,r,0),Ol(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function uM(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=B_(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(xM(c))}i.sort(fM);for(let r=0;r<i.length;r++)e=dM(i[r],e);return e}function fM(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function dM(s,t){let e=pM(s,t);if(!e)return t;let n=H_(e,s);return ro(n,n.next),ro(e,e.next)}function pM(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(fa(s,e))return e;do{if(fa(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let f=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&z_(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let f=Math.abs(i-e.y)/(n-e.x);Bl(e,s)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&mM(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function mM(s,t){return qe(s.prev,s,t.prev)<0&&qe(t.next,s,s.next)<0}function gM(s,t,e,n){let i=s;do i.z===0&&(i.z=Qd(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,_M(i)}function _M(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Qd(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function xM(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function z_(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function gl(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&z_(s,t,e,n,i,r,o,a)}function vM(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!yM(s,t)&&(Bl(s,t)&&Bl(t,s)&&SM(s,t)&&(qe(s.prev,s,t.prev)||qe(s,t.prev,t))||fa(s,t)&&qe(s.prev,s,s.next)>0&&qe(t.prev,t,t.next)>0)}function qe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function fa(s,t){return s.x===t.x&&s.y===t.y}function k_(s,t,e,n){let i=Sh(qe(s,t,e)),r=Sh(qe(s,t,n)),o=Sh(qe(e,n,s)),a=Sh(qe(e,n,t));return!!(i!==r&&o!==a||i===0&&yh(s,e,t)||r===0&&yh(s,n,t)||o===0&&yh(e,s,n)||a===0&&yh(e,t,n))}function yh(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Sh(s){return s>0?1:s<0?-1:0}function yM(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&k_(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Bl(s,t){return qe(s.prev,s,s.next)<0?qe(s,t,s.next)>=0&&qe(s,s.prev,t)>=0:qe(s,t,s.prev)<0||qe(s,s.next,t)<0}function SM(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function H_(s,t){let e=jd(s.i,s.x,s.y),n=jd(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Xg(s,t,e,n){let i=jd(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function zl(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function jd(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function MM(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var tp=class{static triangulate(t,e,n=2){return oM(t,e,n)}},jr=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];qg(t),Yg(n,t);let o=t.length;e.forEach(qg);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Yg(n,e[l]);let a=tp.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function qg(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Yg(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var kl=class s extends De{constructor(t=new ci([new Et(.5,.5),new Et(-.5,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new fe(i,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:bM,M,x=!1,S,b,v,w;if(g){M=g.getSpacedPoints(h),x=!0,d=!1;let tt=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(h,tt),b=new W,v=new W,w=new W}d||(m=0,u=0,p=0,_=0);let P=a.extractPoints(c),E=P.shape,D=P.holes;if(!jr.isClockWise(E)){E=E.reverse();for(let tt=0,gt=D.length;tt<gt;tt++){let pt=D[tt];jr.isClockWise(pt)&&(D[tt]=pt.reverse())}}function N(tt){let pt=10000000000000001e-36,V=tt[0];for(let nt=1;nt<=tt.length;nt++){let Lt=nt%tt.length,Mt=tt[Lt],Ut=Mt.x-V.x,Jt=Mt.y-V.y,Zt=Ut*Ut+Jt*Jt,k=Math.max(Math.abs(Mt.x),Math.abs(Mt.y),Math.abs(V.x),Math.abs(V.y)),ee=pt*k*k;if(Zt<=ee){tt.splice(Lt,1),nt--;continue}V=Mt}}N(E),D.forEach(N);let C=D.length,O=E;for(let tt=0;tt<C;tt++){let gt=D[tt];E=E.concat(gt)}function F(tt,gt,pt){return gt||jt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(gt,pt)}let B=E.length;function $(tt,gt,pt){let V,nt,Lt,Mt=tt.x-gt.x,Ut=tt.y-gt.y,Jt=pt.x-tt.x,Zt=pt.y-tt.y,k=Mt*Mt+Ut*Ut,ee=Mt*Zt-Ut*Jt;if(Math.abs(ee)>Number.EPSILON){let Kt=Math.sqrt(k),mt=Math.sqrt(Jt*Jt+Zt*Zt),J=gt.x-Ut/Kt,ft=gt.y+Mt/Kt,it=pt.x-Zt/mt,ct=pt.y+Jt/mt,A=((it-J)*Zt-(ct-ft)*Jt)/(Mt*Zt-Ut*Jt);V=J+Mt*A-tt.x,nt=ft+Ut*A-tt.y;let T=V*V+nt*nt;if(T<=2)return new Et(V,nt);Lt=Math.sqrt(T/2)}else{let Kt=!1;Mt>Number.EPSILON?Jt>Number.EPSILON&&(Kt=!0):Mt<-Number.EPSILON?Jt<-Number.EPSILON&&(Kt=!0):Math.sign(Ut)===Math.sign(Zt)&&(Kt=!0),Kt?(V=-Ut,nt=Mt,Lt=Math.sqrt(k)):(V=Mt,nt=Ut,Lt=Math.sqrt(k/2))}return new Et(V/Lt,nt/Lt)}let G=[];for(let tt=0,gt=O.length,pt=gt-1,V=tt+1;tt<gt;tt++,pt++,V++)pt===gt&&(pt=0),V===gt&&(V=0),G[tt]=$(O[tt],O[pt],O[V]);let I=[],q,dt=G.concat();for(let tt=0,gt=C;tt<gt;tt++){let pt=D[tt];q=[];for(let V=0,nt=pt.length,Lt=nt-1,Mt=V+1;V<nt;V++,Lt++,Mt++)Lt===nt&&(Lt=0),Mt===nt&&(Mt=0),q[V]=$(pt[V],pt[Lt],pt[Mt]);I.push(q),dt=dt.concat(q)}let At;if(m===0)At=jr.triangulateShape(O,D);else{let tt=[],gt=[];for(let pt=0;pt<m;pt++){let V=pt/m,nt=u*Math.cos(V*Math.PI/2),Lt=p*Math.sin(V*Math.PI/2)+_;for(let Mt=0,Ut=O.length;Mt<Ut;Mt++){let Jt=F(O[Mt],G[Mt],Lt);Dt(Jt.x,Jt.y,-nt),V===0&&tt.push(Jt)}for(let Mt=0,Ut=C;Mt<Ut;Mt++){let Jt=D[Mt];q=I[Mt];let Zt=[];for(let k=0,ee=Jt.length;k<ee;k++){let Kt=F(Jt[k],q[k],Lt);Dt(Kt.x,Kt.y,-nt),V===0&&Zt.push(Kt)}V===0&&gt.push(Zt)}}At=jr.triangulateShape(tt,gt)}let Y=At.length,ht=p+_;for(let tt=0;tt<B;tt++){let gt=d?F(E[tt],dt[tt],ht):E[tt];x?(v.copy(S.normals[0]).multiplyScalar(gt.x),b.copy(S.binormals[0]).multiplyScalar(gt.y),w.copy(M[0]).add(v).add(b),Dt(w.x,w.y,w.z)):Dt(gt.x,gt.y,0)}for(let tt=1;tt<=h;tt++)for(let gt=0;gt<B;gt++){let pt=d?F(E[gt],dt[gt],ht):E[gt];x?(v.copy(S.normals[tt]).multiplyScalar(pt.x),b.copy(S.binormals[tt]).multiplyScalar(pt.y),w.copy(M[tt]).add(v).add(b),Dt(w.x,w.y,w.z)):Dt(pt.x,pt.y,f/h*tt)}for(let tt=m-1;tt>=0;tt--){let gt=tt/m,pt=u*Math.cos(gt*Math.PI/2),V=p*Math.sin(gt*Math.PI/2)+_;for(let nt=0,Lt=O.length;nt<Lt;nt++){let Mt=F(O[nt],G[nt],V);Dt(Mt.x,Mt.y,f+pt)}for(let nt=0,Lt=D.length;nt<Lt;nt++){let Mt=D[nt];q=I[nt];for(let Ut=0,Jt=Mt.length;Ut<Jt;Ut++){let Zt=F(Mt[Ut],q[Ut],V);x?Dt(Zt.x,Zt.y+M[h-1].y,M[h-1].x+pt):Dt(Zt.x,Zt.y,f+pt)}}}bt(),It();function bt(){let tt=i.length/3;if(d){let gt=0,pt=B*gt;for(let V=0;V<Y;V++){let nt=At[V];re(nt[2]+pt,nt[1]+pt,nt[0]+pt)}gt=h+m*2,pt=B*gt;for(let V=0;V<Y;V++){let nt=At[V];re(nt[0]+pt,nt[1]+pt,nt[2]+pt)}}else{for(let gt=0;gt<Y;gt++){let pt=At[gt];re(pt[2],pt[1],pt[0])}for(let gt=0;gt<Y;gt++){let pt=At[gt];re(pt[0]+B*h,pt[1]+B*h,pt[2]+B*h)}}n.addGroup(tt,i.length/3-tt,0)}function It(){let tt=i.length/3,gt=0;_t(O,gt),gt+=O.length;for(let pt=0,V=D.length;pt<V;pt++){let nt=D[pt];_t(nt,gt),gt+=nt.length}n.addGroup(tt,i.length/3-tt,1)}function _t(tt,gt){let pt=tt.length;for(;--pt>=0;){let V=pt,nt=pt-1;nt<0&&(nt=tt.length-1);for(let Lt=0,Mt=h+m*2;Lt<Mt;Lt++){let Ut=B*Lt,Jt=B*(Lt+1),Zt=gt+V+Ut,k=gt+nt+Ut,ee=gt+nt+Jt,Kt=gt+V+Jt;Bt(Zt,k,ee,Kt)}}}function Dt(tt,gt,pt){l.push(tt),l.push(gt),l.push(pt)}function re(tt,gt,pt){Gt(tt),Gt(gt),Gt(pt);let V=i.length/3,nt=y.generateTopUV(n,i,V-3,V-2,V-1);Rt(nt[0]),Rt(nt[1]),Rt(nt[2])}function Bt(tt,gt,pt,V){Gt(tt),Gt(gt),Gt(V),Gt(gt),Gt(pt),Gt(V);let nt=i.length/3,Lt=y.generateSideWallUV(n,i,nt-6,nt-3,nt-2,nt-1);Rt(Lt[0]),Rt(Lt[1]),Rt(Lt[3]),Rt(Lt[1]),Rt(Lt[2]),Rt(Lt[3])}function Gt(tt){i.push(l[tt*3+0]),i.push(l[tt*3+1]),i.push(l[tt*3+2])}function Rt(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return wM(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Kd[i.type]().fromJSON(i)),new s(n,t.options)}},bM={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new Et(r,o),new Et(a,l),new Et(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],d=t[i*3],u=t[i*3+1],p=t[i*3+2],_=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Et(o,1-l),new Et(c,1-f),new Et(d,1-p),new Et(_,1-g)]:[new Et(a,1-l),new Et(h,1-f),new Et(u,1-p),new Et(m,1-g)]}};function wM(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Hl=class s extends De{constructor(t=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ue(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new W,d=new Et,u=new W,p=new W,_=new W,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,u.x=g*1,u.y=-m,u.z=g*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,u.x=g*1,u.y=-m,u.z=g*0,p.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(p)}for(let y=0;y<=e;y++){let M=n+y*h*i,x=Math.sin(M),S=Math.cos(M);for(let b=0;b<=t.length-1;b++){f.x=t[b].x*x,f.y=t[b].y,f.z=t[b].x*S,o.push(f.x,f.y,f.z),d.x=y/e,d.y=b/(t.length-1),a.push(d.x,d.y);let v=l[3*b+0]*x,w=l[3*b+1],P=l[3*b+0]*S;c.push(v,w,P)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){let x=M+y*t.length,S=x,b=x+t.length,v=x+t.length+1,w=x+1;r.push(S,b,w),r.push(v,w,b)}this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("uv",new fe(a,2)),this.setAttribute("normal",new fe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Xi=class s extends De{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,f=t/a,d=e/l,u=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let y=g*d-o;for(let M=0;M<c;M++){let x=M*f-r;p.push(x,-y,0),_.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let M=y+c*g,x=y+c*(g+1),S=y+1+c*(g+1),b=y+1+c*g;u.push(M,x,b),u.push(x,S,b)}this.setIndex(u),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var _r=class s extends De{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new W,d=new W,u=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let y=[],M=g/n,x=o+M*a,S=t*Math.cos(x),b=Math.sqrt(t*t-S*S),v=0;g===0&&o===0?v=.5/e:g===n&&l===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){let P=w/e,E=i+P*r;f.x=-b*Math.cos(E),f.y=S,f.z=b*Math.sin(E),p.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),m.push(P+v,1-M),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let M=h[g][y+1],x=h[g][y],S=h[g+1][y],b=h[g+1][y+1];(g!==0||o>0)&&u.push(M,x,b),(g!==n-1||l<Math.PI)&&u.push(x,S,b)}this.setIndex(u),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function uo(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if($g(i))i.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if($g(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Jn(s){let t={};for(let e=0;e<s.length;e++){let n=uo(s[e]);for(let i in n)t[i]=n[i]}return t}function $g(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function TM(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Lp(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var G_={clone:uo,merge:Jn},EM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,AM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hi=class extends ks{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=EM,this.fragmentShader=AM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=uo(t.uniforms),this.uniformsGroups=TM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new se().setHex(i.value);break;case"v2":this.uniforms[n].value=new Et().fromArray(i.value);break;case"v3":this.uniforms[n].value=new W().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ze().fromArray(i.value);break;case"m3":this.uniforms[n].value=new te().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ve().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Yh=class extends hi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},da=class extends ks{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zu,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Gl=class extends da{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Et(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ue(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return to('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){to('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var $h=class extends ks{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=b_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zh=class extends ks{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ta(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Mh(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var xr=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jh=class extends xr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yd,endingEnd:Yd}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case $d:r=t,a=2*e-n;break;case Zd:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $d:o=t,l=2*n-e;break;case Zd:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-e)/(i-e),_=p*p,m=_*p,g=-d*m+2*d*_-d*p,y=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,M=(-1-u)*m+(1.5+u)*_+.5*p,x=u*m-u*_;for(let S=0;S!==a;++S)r[S]=g*o[h+S]+y*o[c+S]+M*o[l+S]+x*o[f+S];return r}},Kh=class extends xr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},Qh=class extends xr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},jh=class extends xr{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(i-e),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}let d=a*2,u=t-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],g=u*d+p*2,y=f[g],M=f[g+1],x=t*d+p*2,S=h[x],b=h[x+1],v=CM(n,e,y,S,i);r[p]=V_(v,_,M,b,m)}return r}};function V_(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function RM(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function CM(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=V_(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=RM(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ii=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ta(e,this.TimeBufferType),this.values=ta(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ta(t.times,Array),values:ta(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Mh(t.settings)&&(n.settings={inTangents:ta(t.settings.inTangents,Array),outTangents:ta(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Qh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Kh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new jh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case vl:e=this.InterpolantFactoryMethodDiscrete;break;case Fh:e=this.InterpolantFactoryMethodLinear;break;case Th:e=this.InterpolantFactoryMethodSmooth;break;case qd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vl;case this.InterpolantFactoryMethodLinear:return Fh;case this.InterpolantFactoryMethodSmooth:return Th;case this.InterpolantFactoryMethodBezier:return qd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Mh(this.settings)&&(Zg(this.settings.inTangents,t),Zg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Mh(this.settings)&&(Jg(this.settings.inTangents,t),Jg(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){jt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){jt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&IS(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){jt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Th,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let f=a*n,d=f-n,u=f+n;for(let p=0;p!==n;++p){let _=e[f+p];if(_!==e[d+p]||_!==e[u+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Mh(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Zg(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Jg(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Ii.prototype.ValueTypeName="";Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=Fh;var vr=class extends Ii{constructor(t,e,n){super(t,e,n)}};vr.prototype.ValueTypeName="bool";vr.prototype.ValueBufferType=Array;vr.prototype.DefaultInterpolation=vl;vr.prototype.InterpolantFactoryMethodLinear=void 0;vr.prototype.InterpolantFactoryMethodSmooth=void 0;var tu=class extends Ii{constructor(t,e,n,i){super(t,e,n,i)}};tu.prototype.ValueTypeName="color";var eu=class extends Ii{constructor(t,e,n,i){super(t,e,n,i)}};eu.prototype.ValueTypeName="number";var nu=class extends xr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Wi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Vl=class extends Ii{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new nu(this.times,this.values,this.getValueSize(),t)}};Vl.prototype.ValueTypeName="quaternion";Vl.prototype.InterpolantFactoryMethodSmooth=void 0;var yr=class extends Ii{constructor(t,e,n){super(t,e,n)}};yr.prototype.ValueTypeName="string";yr.prototype.ValueBufferType=Array;yr.prototype.DefaultInterpolation=vl;yr.prototype.InterpolantFactoryMethodLinear=void 0;yr.prototype.InterpolantFactoryMethodSmooth=void 0;var iu=class extends Ii{constructor(t,e,n,i){super(t,e,n,i)}};iu.prototype.ValueTypeName="vector";var su=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],p=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},W_=new su,ru=class{constructor(t){this.manager=t!==void 0?t:W_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ru.DEFAULT_MATERIAL_NAME="__DEFAULT";var ou=class extends Zn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Xd=new ve,Kg=new W,Qg=new W,au=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gr,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Kg.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kg),Qg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qg),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Xd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Xd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===ra||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Xd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},bh=new W,wh=new Wi,ds=new W,Wl=class extends Zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(bh,wh,ds),ds.x===1&&ds.y===1&&ds.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bh,wh,ds.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(bh,wh,ds),ds.x===1&&ds.y===1&&ds.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bh,wh,ds.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},dr=new W,jg=new Et,t_=new Et,oi=class extends Wl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Uh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sd*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Uh*2*Math.atan(Math.tan(Sd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){dr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(dr.x,dr.y).multiplyScalar(-t/dr.z),dr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(dr.x,dr.y).multiplyScalar(-t/dr.z)}getViewSize(t,e){return this.getViewBounds(t,jg,t_),e.subVectors(t_,jg)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sd*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var oo=class extends Wl{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ep=class extends au{constructor(){super(new oo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pa=class extends ou{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zn.DEFAULT_UP),this.updateMatrix(),this.target=new Zn,this.shadow=new ep}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ea=-90,na=1,Sr=class extends Zn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new oi(ea,na,t,e);i.layers=this.layers,this.add(i);let r=new oi(ea,na,t,e);r.layers=this.layers,this.add(r);let o=new oi(ea,na,t,e);o.layers=this.layers,this.add(o);let a=new oi(ea,na,t,e);a.layers=this.layers,this.add(a);let l=new oi(ea,na,t,e);l.layers=this.layers,this.add(l);let c=new oi(ea,na,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Vi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ra)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},lu=class extends oi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Dp="\\[\\]\\.:\\/",PM=new RegExp("["+Dp+"]","g"),Np="[^"+Dp+"]",IM="[^"+Dp.replace("\\.","")+"]",LM=/((?:WC+[\/:])*)/.source.replace("WC",Np),DM=/(WCOD+)?/.source.replace("WCOD",IM),NM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Np),FM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Np),UM=new RegExp("^"+LM+DM+NM+FM+"$"),OM=["material","materials","bones","map"],np=class{constructor(t,e,n){let i=n||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Fe=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(PM,"")}static parseTrackName(t){let e=UM.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);OM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=np;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var IA=new Float32Array(1);var kp=class kp{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};kp.prototype.isMatrix2=!0;var ip=kp;function Fp(s,t,e,n){let i=BM(n);switch(e){case Mp:return s*t;case wp:return s*t/i.components*i.byteLength;case gu:return s*t/i.components*i.byteLength;case br:return s*t*2/i.components*i.byteLength;case _u:return s*t*2/i.components*i.byteLength;case bp:return s*t*3/i.components*i.byteLength;case Ni:return s*t*4/i.components*i.byteLength;case xu:return s*t*4/i.components*i.byteLength;case Yl:case $l:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Zl:case Jl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case yu:case Mu:return Math.max(s,16)*Math.max(t,8)/4;case vu:case Su:return Math.max(s,8)*Math.max(t,8)/2;case bu:case wu:case Eu:case Au:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Tu:case Kl:case Ru:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Cu:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Pu:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Iu:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Lu:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Du:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Nu:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Fu:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Uu:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ou:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Bu:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case zu:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ku:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Hu:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Gu:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Vu:case Wu:case Xu:return Math.ceil(s/4)*Math.ceil(t/4)*16;case qu:case Yu:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ql:case $u:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function BM(s){switch(s){case _i:case xp:return{byteLength:1,components:1};case va:case vp:case Di:return{byteLength:2,components:1};case pu:case mu:return{byteLength:2,components:4};case is:case du:case ss:return{byteLength:4,components:1};case yp:case Sp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function fx(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function YM(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(s.bindBuffer(c,a),f.length===0)s.bufferSubData(c,0,h);else{f.sort((u,p)=>u.start-p.start);let d=0;for(let u=1;u<f.length;u++){let p=f[d],_=f[u];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,f[d]=_)}f.length=d+1;for(let u=0,p=f.length;u<p;u++){let _=f[u];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var $M=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ZM=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,JM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,KM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,QM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,e1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,n1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,i1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,a1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,l1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,c1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,h1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,p1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,m1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,g1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,_1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,x1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,v1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,b1="gl_FragColor = linearToOutputTexel( gl_FragColor );",w1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,T1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,E1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,A1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,R1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,C1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,P1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,L1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,D1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,F1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,U1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,z1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,k1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,G1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,W1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,X1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,q1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Y1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Z1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,J1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ib=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ob=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ab=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,hb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ub=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,fb=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,db=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gb=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,_b=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,bb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Eb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ab=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Pb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ib=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Lb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Db=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Fb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ub=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ob=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Gb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Vb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Wb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Xb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,qb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$b=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jb=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,tw=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ew=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,nw=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,iw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rw=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ow=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,aw=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,lw=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cw=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hw=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uw=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,fw=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dw=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,pw=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,mw=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gw=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_w=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,xw=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vw=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yw=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sw=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Mw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bw=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ww=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Tw=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ew=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,le={alphahash_fragment:$M,alphahash_pars_fragment:ZM,alphamap_fragment:JM,alphamap_pars_fragment:KM,alphatest_fragment:QM,alphatest_pars_fragment:jM,aomap_fragment:t1,aomap_pars_fragment:e1,batching_pars_vertex:n1,batching_vertex:i1,begin_vertex:s1,beginnormal_vertex:r1,bsdfs:o1,iridescence_fragment:a1,bumpmap_pars_fragment:l1,clipping_planes_fragment:c1,clipping_planes_pars_fragment:h1,clipping_planes_pars_vertex:u1,clipping_planes_vertex:f1,color_fragment:d1,color_pars_fragment:p1,color_pars_vertex:m1,color_vertex:g1,common:_1,defaultnormal_vertex:x1,displacementmap_pars_vertex:v1,displacementmap_vertex:y1,emissivemap_fragment:S1,emissivemap_pars_fragment:M1,colorspace_fragment:b1,colorspace_pars_fragment:w1,envmap_fragment:T1,envmap_common_pars_fragment:E1,envmap_pars_fragment:A1,envmap_pars_vertex:R1,envmap_physical_pars_fragment:z1,envmap_vertex:C1,fog_vertex:P1,fog_pars_vertex:I1,fog_fragment:L1,fog_pars_fragment:D1,gradientmap_pars_fragment:N1,lightmap_pars_fragment:F1,lights_lambert_fragment:U1,lights_lambert_pars_fragment:O1,lights_pars_begin:B1,lights_toon_fragment:k1,lights_toon_pars_fragment:H1,lights_phong_fragment:G1,lights_phong_pars_fragment:V1,lights_physical_fragment:W1,lights_physical_pars_fragment:X1,lights_fragment_begin:q1,lights_fragment_maps:Y1,lights_fragment_end:$1,lightprobes_pars_fragment:Z1,logdepthbuf_fragment:J1,logdepthbuf_pars_fragment:K1,logdepthbuf_pars_vertex:Q1,logdepthbuf_vertex:j1,map_fragment:tb,map_pars_fragment:eb,map_particle_fragment:nb,map_particle_pars_fragment:ib,metalnessmap_fragment:sb,metalnessmap_pars_fragment:rb,morphinstance_vertex:ob,morphcolor_vertex:ab,morphnormal_vertex:lb,morphtarget_pars_vertex:cb,morphtarget_vertex:hb,normal_fragment_begin:ub,normal_fragment_maps:fb,normal_pars_fragment:db,normal_pars_vertex:pb,normal_vertex:mb,normalmap_pars_fragment:gb,clearcoat_normal_fragment_begin:_b,clearcoat_normal_fragment_maps:xb,clearcoat_pars_fragment:vb,iridescence_pars_fragment:yb,opaque_fragment:Sb,packing:Mb,premultiplied_alpha_fragment:bb,project_vertex:wb,dithering_fragment:Tb,dithering_pars_fragment:Eb,roughnessmap_fragment:Ab,roughnessmap_pars_fragment:Rb,shadowmap_pars_fragment:Cb,shadowmap_pars_vertex:Pb,shadowmap_vertex:Ib,shadowmask_pars_fragment:Lb,skinbase_vertex:Db,skinning_pars_vertex:Nb,skinning_vertex:Fb,skinnormal_vertex:Ub,specularmap_fragment:Ob,specularmap_pars_fragment:Bb,tonemapping_fragment:zb,tonemapping_pars_fragment:kb,transmission_fragment:Hb,transmission_pars_fragment:Gb,uv_pars_fragment:Vb,uv_pars_vertex:Wb,uv_vertex:Xb,worldpos_vertex:qb,background_vert:Yb,background_frag:$b,backgroundCube_vert:Zb,backgroundCube_frag:Jb,cube_vert:Kb,cube_frag:Qb,depth_vert:jb,depth_frag:tw,distance_vert:ew,distance_frag:nw,equirect_vert:iw,equirect_frag:sw,linedashed_vert:rw,linedashed_frag:ow,meshbasic_vert:aw,meshbasic_frag:lw,meshlambert_vert:cw,meshlambert_frag:hw,meshmatcap_vert:uw,meshmatcap_frag:fw,meshnormal_vert:dw,meshnormal_frag:pw,meshphong_vert:mw,meshphong_frag:gw,meshphysical_vert:_w,meshphysical_frag:xw,meshtoon_vert:vw,meshtoon_frag:yw,points_vert:Sw,points_frag:Mw,shadow_vert:bw,shadow_frag:ww,sprite_vert:Tw,sprite_frag:Ew},zt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},xs={basic:{uniforms:Jn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:Jn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:Jn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:Jn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:Jn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new se(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:Jn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:Jn([zt.points,zt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:Jn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:Jn([zt.common,zt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:Jn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:Jn([zt.sprite,zt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:Jn([zt.common,zt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:Jn([zt.lights,zt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};xs.physical={uniforms:Jn([xs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Ju={r:0,b:0,g:0},Aw=new ve,dx=new te;dx.set(-1,0,0,0,1,0,0,0,1);function Rw(s,t,e,n,i,r){let o=new se(0),a=i===!0?0:1,l,c,h=null,f=0,d=null;function u(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let x=y.backgroundBlurriness>0;M=t.get(M,x)}return M}function p(y){let M=!1,x=u(y);x===null?m(o,a):x&&x.isColor&&(m(x,1),M=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(y,M){let x=u(M);x&&x.isCubeTexture?(c===void 0&&(c=new nn(new Ci(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:uo(xs.backgroundCube.uniforms),vertexShader:xs.backgroundCube.vertexShader,fragmentShader:xs.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,b,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Aw.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(dx),c.material.toneMapped=ge.getTransfer(x.colorSpace)!==we,(h!==x||f!==x.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,d=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new nn(new Xi(2,2),new hi({name:"BackgroundMaterial",uniforms:uo(xs.background.uniforms),vertexShader:xs.background.vertexShader,fragmentShader:xs.background.fragmentShader,side:Mr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ge.getTransfer(x.colorSpace)!==we,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,d=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,M){y.getRGB(Ju,Lp(s)),e.buffers.color.setClear(Ju.r,Ju.g,Ju.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:_,dispose:g}}function Cw(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(D,L,N,C,O){let F=!1,B=f(D,C,N,L);r!==B&&(r=B,c(r.object)),F=u(D,C,N,O),F&&p(D,C,N,O),O!==null&&t.update(O,s.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,x(D,L,N,C),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return s.createVertexArray()}function c(D){return s.bindVertexArray(D)}function h(D){return s.deleteVertexArray(D)}function f(D,L,N,C){let O=C.wireframe===!0,F=n[L.id];F===void 0&&(F={},n[L.id]=F);let B=D.isInstancedMesh===!0?D.id:0,$=F[B];$===void 0&&($={},F[B]=$);let G=$[N.id];G===void 0&&(G={},$[N.id]=G);let I=G[O];return I===void 0&&(I=d(l()),G[O]=I),I}function d(D){let L=[],N=[],C=[];for(let O=0;O<e;O++)L[O]=0,N[O]=0,C[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:C,object:D,attributes:{},index:null}}function u(D,L,N,C){let O=r.attributes,F=L.attributes,B=0,$=N.getAttributes();for(let G in $)if($[G].location>=0){let q=O[G],dt=F[G];if(dt===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(dt=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(dt=D.instanceColor)),q===void 0||q.attribute!==dt||dt&&q.data!==dt.data)return!0;B++}return r.attributesNum!==B||r.index!==C}function p(D,L,N,C){let O={},F=L.attributes,B=0,$=N.getAttributes();for(let G in $)if($[G].location>=0){let q=F[G];q===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(q=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(q=D.instanceColor));let dt={};dt.attribute=q,q&&q.data&&(dt.data=q.data),O[G]=dt,B++}r.attributes=O,r.attributesNum=B,r.index=C}function _(){let D=r.newAttributes;for(let L=0,N=D.length;L<N;L++)D[L]=0}function m(D){g(D,0)}function g(D,L){let N=r.newAttributes,C=r.enabledAttributes,O=r.attributeDivisors;N[D]=1,C[D]===0&&(s.enableVertexAttribArray(D),C[D]=1),O[D]!==L&&(s.vertexAttribDivisor(D,L),O[D]=L)}function y(){let D=r.newAttributes,L=r.enabledAttributes;for(let N=0,C=L.length;N<C;N++)L[N]!==D[N]&&(s.disableVertexAttribArray(N),L[N]=0)}function M(D,L,N,C,O,F,B){B===!0?s.vertexAttribIPointer(D,L,N,O,F):s.vertexAttribPointer(D,L,N,C,O,F)}function x(D,L,N,C){_();let O=C.attributes,F=N.getAttributes(),B=L.defaultAttributeValues;for(let $ in F){let G=F[$];if(G.location>=0){let I=O[$];if(I===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(I=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(I=D.instanceColor)),I!==void 0){let q=I.normalized,dt=I.itemSize,At=t.get(I);if(At===void 0)continue;let Y=At.buffer,ht=At.type,bt=At.bytesPerElement,It=ht===s.INT||ht===s.UNSIGNED_INT||I.gpuType===du;if(I.isInterleavedBufferAttribute){let _t=I.data,Dt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,re=I.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Bt=0;Bt<G.locationSize;Bt++)g(G.location+Bt,_t.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Bt=0;Bt<G.locationSize;Bt++)m(G.location+Bt);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let Bt=0;Bt<G.locationSize;Bt++)M(G.location+Bt,dt/G.locationSize,ht,q,Dt*bt,(re+dt/G.locationSize*Bt)*bt,It)}else{if(I.isInstancedBufferAttribute){for(let _t=0;_t<G.locationSize;_t++)g(G.location+_t,I.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let _t=0;_t<G.locationSize;_t++)m(G.location+_t);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let _t=0;_t<G.locationSize;_t++)M(G.location+_t,dt/G.locationSize,ht,q,dt*bt,dt/G.locationSize*_t*bt,It)}}else if(B!==void 0){let q=B[$];if(q!==void 0)switch(q.length){case 2:s.vertexAttrib2fv(G.location,q);break;case 3:s.vertexAttrib3fv(G.location,q);break;case 4:s.vertexAttrib4fv(G.location,q);break;default:s.vertexAttrib1fv(G.location,q)}}}}y()}function S(){P();for(let D in n){let L=n[D];for(let N in L){let C=L[N];for(let O in C){let F=C[O];for(let B in F)h(F[B].object),delete F[B];delete C[O]}}delete n[D]}}function b(D){if(n[D.id]===void 0)return;let L=n[D.id];for(let N in L){let C=L[N];for(let O in C){let F=C[O];for(let B in F)h(F[B].object),delete F[B];delete C[O]}}delete n[D.id]}function v(D){for(let L in n){let N=n[L];for(let C in N){let O=N[C];if(O[D.id]===void 0)continue;let F=O[D.id];for(let B in F)h(F[B].object),delete F[B];delete O[D.id]}}}function w(D){for(let L in n){let N=n[L],C=D.isInstancedMesh===!0?D.id:0,O=N[C];if(O!==void 0){for(let F in O){let B=O[F];for(let $ in B)h(B[$].object),delete B[$];delete O[F]}delete N[C],Object.keys(N).length===0&&delete n[L]}}}function P(){E(),o=!0,r!==i&&(r=i,c(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function Pw(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Iw(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(v){return!(v!==Ni&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let w=v===Di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==_i&&v!==ss&&!w&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:x,maxSamples:S,samples:b}}function Lw(s){let t=this,e=null,n=0,i=!1,r=!1,o=new ts,a=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||i;return i=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let p=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,g=s.get(f);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,M=y*4,x=g.clippingState||null;l.value=x,x=h(p,d,M,u);for(let S=0;S!==M;++S)x[S]=e[S];g.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,p){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=u+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,x=u;M!==_;++M,x+=4)o.copy(f[M]).applyMatrix4(y,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var fo=class extends li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Cl(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Ci(5,5,5),r=new hi({name:"CubemapFromEquirect",uniforms:uo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nn,blending:Vs});r.uniforms.tEquirect.value=e;let o=new nn(i,r),a=e.minFilter;return e.minFilter===Li&&(e.minFilter=un),new Sr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},X_=256,Dw=3,Nw=20,px=256,mx=16,Fw=3,Uw=new W,Ow=new se,Ma=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Sr(1,10,null),this._boxMesh=new nn(new Ci(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=Uw}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Ow));let m=new Sr(n,i,h);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Y_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(X_,U_(t))}_fromTexture(t,e){t.mapping===co||t.mapping===xa?this._setSize(t.image.length===0?X_:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=q_(t,!1,!1),n=Math.log2(t)-Dw;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=q_(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===co||t.mapping===xa?(this._cubemapMaterial===null&&(this._cubemapMaterial=$_()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Y_()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Bw(),this._integrationMaterial=zw());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/mx);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-Fw)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(px*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=kw());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function q_(s,t,e){return new fo(s,{minFilter:Li,generateMipmaps:t,type:Di,colorSpace:yl,depthBuffer:e})}function ec(s,t,e){return new hi({name:s,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:Nn,blending:Vs,depthTest:!1,depthWrite:!1})}function Bw(){return ec("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${px}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function zw(){return ec("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mx}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function kw(){return ec("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Nw}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Y_(){return ec("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function $_(){return ec("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Hw(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===hu||u===uu)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new fo(p.height);return _.fromEquirectangularTexture(s,d),t.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,p=u===hu||u===uu,_=u===co||u===xa;if(p||_){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Ma(s)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new Ma(s)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,u){return u===hu?d.mapping=co:u===uu&&(d.mapping=xa),d}function l(d){let u=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&u++;return u===p}function c(d){let u=d.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function Gw(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&to("WebGLRenderer: "+n+" extension not supported."),i}}}function Vw(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return i[_.id]!==void 0||(_.addEventListener("dispose",a),i[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],s.ARRAY_BUFFER)}function f(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=_!==null?_.array.length:m.array.length/3-1,M=m.count>=65535?El:Tl,x=new M(Math.ceil(y/3)*6,1),S=x.array;if(_!==null){let v=_.array;g=_.version;for(let w=0,P=0;w<y;w+=3){let E=v[w+0],D=v[w+1],L=v[w+2];S[P++]=E,S[P++]=D,S[P++]=D,S[P++]=L,S[P++]=L,S[P++]=E}}else{g=m.version;for(let v=0,w=0;v<y;v+=3){let P=v+0,E=v+1,D=v+2;S[w++]=P,S[w++]=E,S[w++]=E,S[w++]=D,S[w++]=D,S[w++]=P}}x.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,x)}function d(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&f(p)}else f(p);return r.get(p)}function u(){for(let p in i){let _=i[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function Ww(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,u){u!==0&&(s.drawElementsInstanced(n,d,r,f*o,u),e.update(d,n,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let _=0;for(let m=0;m<u;m++)_+=d[m];e.update(_,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Xw(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:jt("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function qw(s,t,e){let n=new WeakMap,i=new ze;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let P=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;u===!0&&(M=1),p===!0&&(M=2),_===!0&&(M=3);let x=a.attributes.position.count*M,S=1;x>t.maxTextureSize&&(S=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let b=new Float32Array(x*S*4*f),v=new bl(b,x,S,f);v.type=ss,v.needsUpdate=!0;let w=M*4;for(let E=0;E<f;E++){let D=m[E],L=g[E],N=y[E],C=x*S*4*E;for(let O=0;O<D.count;O++){let F=O*w;u===!0&&(i.fromBufferAttribute(D,O),b[C+F+0]=i.x,b[C+F+1]=i.y,b[C+F+2]=i.z,b[C+F+3]=0),p===!0&&(i.fromBufferAttribute(L,O),b[C+F+4]=i.x,b[C+F+5]=i.y,b[C+F+6]=i.z,b[C+F+7]=0),_===!0&&(i.fromBufferAttribute(N,O),b[C+F+8]=i.x,b[C+F+9]=i.y,b[C+F+10]=i.z,b[C+F+11]=N.itemSize===4?i.w:1)}}d={count:f,texture:v,size:new Et(x,S)},n.set(a,d),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let p=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Yw(s,t,e,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var $w={[up]:"LINEAR_TONE_MAPPING",[fp]:"REINHARD_TONE_MAPPING",[dp]:"CINEON_TONE_MAPPING",[Xl]:"ACES_FILMIC_TONE_MAPPING",[mp]:"AGX_TONE_MAPPING",[gp]:"NEUTRAL_TONE_MAPPING",[pp]:"CUSTOM_TONE_MAPPING"};function Zw(s,t,e,n,i,r){let o=new li(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new De;h.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new fe([0,2,0,0,2,0],2));let f=new Yh({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new nn(h,f),u=new oo(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,y=null,M=[],x=!1;this.setSize=function(S,b){o.setSize(S,b),a!==null&&a.setSize(S,b),l!==null&&l.setSize(S,b);for(let v=0;v<M.length;v++){let w=M[v];w.setSize&&w.setSize(S,b)}},this.setEffects=function(S){M=S,x=M.length>0&&M[0].isRenderPass===!0;let b=o.width,v=o.height;M.length>0&&a===null&&(a=new li(b,v,{type:Di,depthBuffer:!1,stencilBuffer:!1}),l=new li(b,v,{type:Di,depthBuffer:!1,stencilBuffer:!1}));let w=i===!0&&M.some(P=>P.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new Hs(b,v),r===!0&&(c.format=Ws,c.type=ho)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let P=0;P<M.length;P++){let E=M[P];E.setSize&&E.setSize(b,v),w&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(S,b){if(m||S.toneMapping===gs&&M.length===0)return!1;if(y=b,b!==null){let v=b.width,w=b.height;(o.width!==v||o.height!==w)&&this.setSize(v,w)}return x===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=gs,!0},this.hasRenderPass=function(){return x},this.end=function(S,b){S.toneMapping=g,m=!0;let v=o,w=a;for(let P=0;P<M.length;P++){let E=M[P];E.enabled!==!1&&(E.render(S,w,v,b),E.needsSwap!==!1&&(v=w,w=w===a?l:a))}if(p!==S.outputColorSpace||_!==S.toneMapping){p=S.outputColorSpace,_=S.toneMapping,f.defines={},ge.getTransfer(p)===we&&(f.defines.SRGB_TRANSFER="");let P=$w[_];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,S.setRenderTarget(y),S.render(d,u),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var gx=new ai,_x=new Hs(1,1),xx=new Il(1),vx=new bl,yx=new zh,Sx=new Cl,Z_=[],J_=[],K_=new Float32Array(16),Q_=new Float32Array(9),j_=new Float32Array(4);function ba(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Z_[i];if(r===void 0&&(r=new Float32Array(i),Z_[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function _n(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function xn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ju(s,t){let e=J_[t];e===void 0&&(e=new Int32Array(t),J_[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Jw(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Kw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;s.uniform2fv(this.addr,t),xn(e,t)}}function Qw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_n(e,t))return;s.uniform3fv(this.addr,t),xn(e,t)}}function jw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;s.uniform4fv(this.addr,t),xn(e,t)}}function tT(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(_n(e,n))return;j_.set(n),s.uniformMatrix2fv(this.addr,!1,j_),xn(e,n)}}function eT(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(_n(e,n))return;Q_.set(n),s.uniformMatrix3fv(this.addr,!1,Q_),xn(e,n)}}function nT(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(_n(e,n))return;K_.set(n),s.uniformMatrix4fv(this.addr,!1,K_),xn(e,n)}}function iT(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function sT(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;s.uniform2iv(this.addr,t),xn(e,t)}}function rT(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;s.uniform3iv(this.addr,t),xn(e,t)}}function oT(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;s.uniform4iv(this.addr,t),xn(e,t)}}function aT(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function lT(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;s.uniform2uiv(this.addr,t),xn(e,t)}}function cT(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;s.uniform3uiv(this.addr,t),xn(e,t)}}function hT(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;s.uniform4uiv(this.addr,t),xn(e,t)}}function tf(s){return s.version===0&&(s.compareFunction=Ap,s.needsUpdate=!0),s}function uT(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=tf(_x):r=gx,e.setTexture2D(t||r,i)}function fT(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||yx,i)}function dT(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=tf(xx):r=Sx,e.setTextureCube(t||r,i)}function pT(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||vx,i)}function mT(s){switch(s){case 5126:return Jw;case 35664:return Kw;case 35665:return Qw;case 35666:return jw;case 35674:return tT;case 35675:return eT;case 35676:return nT;case 5124:case 35670:return iT;case 35667:case 35671:return sT;case 35668:case 35672:return rT;case 35669:case 35673:return oT;case 5125:return aT;case 36294:return lT;case 36295:return cT;case 36296:return hT;case 35678:case 36198:case 36298:case 36306:case 35682:return uT;case 35679:case 36299:case 36307:return fT;case 35680:case 36300:case 36308:case 36293:return dT;case 36289:case 36303:case 36311:case 36292:return pT}}function gT(s,t){s.uniform1fv(this.addr,t)}function _T(s,t){let e=ba(t,this.size,2);s.uniform2fv(this.addr,e)}function xT(s,t){let e=ba(t,this.size,3);s.uniform3fv(this.addr,e)}function vT(s,t){let e=ba(t,this.size,4);s.uniform4fv(this.addr,e)}function yT(s,t){let e=ba(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function ST(s,t){let e=ba(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function MT(s,t){let e=ba(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function bT(s,t){s.uniform1iv(this.addr,t)}function wT(s,t){s.uniform2iv(this.addr,t)}function TT(s,t){s.uniform3iv(this.addr,t)}function ET(s,t){s.uniform4iv(this.addr,t)}function AT(s,t){s.uniform1uiv(this.addr,t)}function RT(s,t){s.uniform2uiv(this.addr,t)}function CT(s,t){s.uniform3uiv(this.addr,t)}function PT(s,t){s.uniform4uiv(this.addr,t)}function IT(s,t,e){let n=this.cache,i=t.length,r=ju(e,i);_n(n,r)||(s.uniform1iv(this.addr,r),xn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=tf(_x):o=gx;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function LT(s,t,e){let n=this.cache,i=t.length,r=ju(e,i);_n(n,r)||(s.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||yx,r[o])}function DT(s,t,e){let n=this.cache,i=t.length,r=ju(e,i);_n(n,r)||(s.uniform1iv(this.addr,r),xn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=tf(xx):o=Sx;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function NT(s,t,e){let n=this.cache,i=t.length,r=ju(e,i);_n(n,r)||(s.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||vx,r[o])}function FT(s){switch(s){case 5126:return gT;case 35664:return _T;case 35665:return xT;case 35666:return vT;case 35674:return yT;case 35675:return ST;case 35676:return MT;case 5124:case 35670:return bT;case 35667:case 35671:return wT;case 35668:case 35672:return TT;case 35669:case 35673:return ET;case 5125:return AT;case 36294:return RT;case 36295:return CT;case 36296:return PT;case 35678:case 36198:case 36298:case 36306:case 35682:return IT;case 35679:case 36299:case 36307:return LT;case 35680:case 36300:case 36308:case 36293:return DT;case 36289:case 36303:case 36311:case 36292:return NT}}var Vp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=mT(e.type)}},Wp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=FT(e.type)}},Xp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Hp=/(\w+)(\])?(\[|\.)?/g;function tx(s,t){s.seq.push(t),s.map[t.id]=t}function UT(s,t,e){let n=s.name,i=n.length;for(Hp.lastIndex=0;;){let r=Hp.exec(n),o=Hp.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){tx(e,c===void 0?new Vp(a,s,t):new Wp(a,s,t));break}else{let f=e.map[a];f===void 0&&(f=new Xp(a),tx(e,f)),e=f}}}var Sa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);UT(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function ex(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var OT=37297,BT=0;function zT(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var nx=new te;function kT(s){ge._getMatrix(nx,ge.workingColorSpace,s);let t=`mat3( ${nx.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(s)){case Sl:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ix(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+zT(s.getShaderSource(t),a)}else return r}function HT(s,t){let e=kT(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var GT={[up]:"Linear",[fp]:"Reinhard",[dp]:"Cineon",[Xl]:"ACESFilmic",[mp]:"AgX",[gp]:"Neutral",[pp]:"Custom"};function VT(s,t){let e=GT[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ku=new W;function WT(){ge.getLuminanceCoefficients(Ku);let s=Ku.x.toFixed(4),t=Ku.y.toFixed(4),e=Ku.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function XT(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tc).join(`
`)}function qT(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function YT(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function tc(s){return s!==""}function sx(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function rx(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $T=/^[ \t]*#include +<([\w\d./]+)>/gm;function qp(s){return s.replace($T,ZT)}function ZT(s,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return qp(e)}var JT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ox(s){return s.replace(JT,KT)}function KT(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ax(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var QT={[ao]:"SHADOWMAP_TYPE_PCF",[ma]:"SHADOWMAP_TYPE_VSM"};function jT(s){return QT[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tE={[xa]:"ENVMAP_MODE_REFRACTION"};function eE(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":tE[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nE={[hp]:"ENVMAP_BLENDING_MULTIPLY",[y_]:"ENVMAP_BLENDING_MIX",[S_]:"ENVMAP_BLENDING_ADD"};function iE(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":nE[s.combine]||"ENVMAP_BLENDING_NONE"}function sE(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=jT(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=eE(e),f=iE(e),d=XT(e),u=qT(r),p=i.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(tc).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(tc).join(`
`),m.length>0&&(m+=`
`)):(_=[ax(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tc).join(`
`),m=[ax(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gs?"#define TONE_MAPPING":"",e.toneMapping!==gs?le.tonemapping_pars_fragment:"",e.toneMapping!==gs?VT("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,HT("linearToOutputTexel",e.outputColorSpace),WT(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(tc).join(`
`)),o=qp(o),o=sx(o,e),o=rx(o,e),a=qp(a),a=sx(a,e),a=rx(a,e),o=ox(o),a=ox(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Rp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+_+o,M=g+m+a,x=ex(i,i.VERTEX_SHADER,y),S=ex(i,i.FRAGMENT_SHADER,M);i.attachShader(p,x),i.attachShader(p,S),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function b(E){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(p)||"",L=i.getShaderInfoLog(x)||"",N=i.getShaderInfoLog(S)||"",C=D.trim(),O=L.trim(),F=N.trim(),B=!0,$=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,x,S);else{let G=ix(i,x,"vertex"),I=ix(i,S,"fragment");jt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+C+`
`+G+`
`+I)}else C!==""?Qt("WebGLProgram: Program Info Log:",C):(O===""||F==="")&&($=!1);$&&(E.diagnostics={runnable:B,programLog:C,vertexShader:{log:O,prefix:_},fragmentShader:{log:F,prefix:m}})}i.deleteShader(x),i.deleteShader(S),v=new Sa(i,p),w=YT(i,p)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(p,OT)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=BT++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=S,this}var rE=0,Yp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $p(t),e.set(t,n)),n}},$p=class{constructor(t){this.id=rE++,this.code=t,this.usedTimes=0}};function oE(s){return s===br||s===Kl||s===Ql}function aE(s,t,e,n,i,r){let o=new wl,a=new Yp,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,w,P,E,D,L){let N=E.fog,C=D.geometry,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?E.environment:null,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=t.get(v.envMap||O,F),$=d[v.type],G=n.precision;v.precision!==null&&(G=n.getMaxPrecision(v.precision),G!==v.precision&&Qt("WebGLProgram.getParameters:",v.precision,"not supported, using",G,"instead."));let I=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,q=I!==void 0?I.length:0,dt=0;C.morphAttributes.position!==void 0&&(dt=1),C.morphAttributes.normal!==void 0&&(dt=2),C.morphAttributes.color!==void 0&&(dt=3);let At,Y,ht,bt;if($){let at=xs[$];At=at.vertexShader,Y=at.fragmentShader}else{At=v.vertexShader,Y=v.fragmentShader;let at=a.getVertexShaderStage(v),kt=a.getFragmentShaderStage(v);a.update(v,at,kt),ht=at.id,bt=kt.id}let It=s.getRenderTarget(),_t=s.state.buffers.depth.getReversed(),Dt=D.isInstancedMesh===!0,re=D.isBatchedMesh===!0,Bt=!!v.map,Gt=!!v.matcap,Rt=!!B,tt=Rt&&B.isPMREMTexture===!0,gt=!!v.aoMap,pt=!!v.lightMap,V=!!v.bumpMap&&v.wireframe===!1,nt=!!v.normalMap,Lt=!!v.displacementMap,Mt=!!v.emissiveMap,Ut=!!v.metalnessMap,Jt=!!v.roughnessMap,Zt=v.anisotropy>0,k=v.clearcoat>0,ee=v.diffuseRoughness>0,Kt=v.dispersion>0,mt=v.retroreflectivity>0,J=v.iridescence>0,ft=v.sheen>0,it=v.transmission>0,ct=Zt&&!!v.anisotropyMap,A=k&&!!v.clearcoatMap,T=k&&!!v.clearcoatNormalMap,z=k&&!!v.clearcoatRoughnessMap,ut=ee&&!!v.diffuseRoughnessMap,st=J&&!!v.iridescenceMap,xt=J&&!!v.iridescenceThicknessMap,wt=ft&&!!v.sheenColorMap,X=ft&&!!v.sheenRoughnessMap,Q=!!v.specularMap,vt=!!v.specularColorMap,U=!!v.specularIntensityMap,rt=it&&!!v.transmissionMap,et=it&&!!v.thicknessMap,Tt=!!v.gradientMap,yt=!!v.alphaMap,Ct=v.alphaTest>0,St=!!v.alphaHash,Pt=!!v.extensions,lt=gs;v.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(lt=s.toneMapping);let ot=tt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Nt={shaderID:$,shaderType:v.type,shaderName:v.name,vertexShader:At,fragmentShader:Y,defines:v.defines,customVertexShaderID:ht,customFragmentShaderID:bt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:G,batching:re,batchingColor:re&&D._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&D.instanceColor!==null,instancingMorph:Dt&&D.morphTexture!==null,outputColorSpace:It===null?s.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Bt,matcap:Gt,envMap:Rt,envMapMode:Rt&&B.mapping,envMapPMREM:tt,envMapMaxLod:tt?ot.length-1:null,envMapSize:tt?ot[0].width:null,aoMap:gt,lightMap:pt,bumpMap:V,normalMap:nt,displacementMap:Lt,emissiveMap:Mt,normalMapObjectSpace:nt&&v.normalMapType===w_,normalMapTangentSpace:nt&&v.normalMapType===Zu,packedNormalMap:nt&&v.normalMapType===Zu&&oE(v.normalMap.format),metalnessMap:Ut,roughnessMap:Jt,anisotropy:Zt,anisotropyMap:ct,clearcoat:k,clearcoatMap:A,clearcoatNormalMap:T,clearcoatRoughnessMap:z,diffuseRoughness:ee,diffuseRoughnessMap:ut,dispersion:Kt,retroreflection:mt,iridescence:J,iridescenceMap:st,iridescenceThicknessMap:xt,sheen:ft,sheenColorMap:wt,sheenRoughnessMap:X,specularMap:Q,specularColorMap:vt,specularIntensityMap:U,transmission:it,transmissionMap:rt,thicknessMap:et,gradientMap:Tt,opaque:v.transparent===!1&&v.blending===ga&&v.alphaToCoverage===!1,alphaMap:yt,alphaTest:Ct,alphaHash:St,combine:v.combine,mapUv:Bt&&u(v.map.channel),aoMapUv:gt&&u(v.aoMap.channel),lightMapUv:pt&&u(v.lightMap.channel),bumpMapUv:V&&u(v.bumpMap.channel),normalMapUv:nt&&u(v.normalMap.channel),displacementMapUv:Lt&&u(v.displacementMap.channel),emissiveMapUv:Mt&&u(v.emissiveMap.channel),metalnessMapUv:Ut&&u(v.metalnessMap.channel),roughnessMapUv:Jt&&u(v.roughnessMap.channel),anisotropyMapUv:ct&&u(v.anisotropyMap.channel),clearcoatMapUv:A&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:st&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:X&&u(v.sheenRoughnessMap.channel),specularMapUv:Q&&u(v.specularMap.channel),specularColorMapUv:vt&&u(v.specularColorMap.channel),specularIntensityMapUv:U&&u(v.specularIntensityMap.channel),transmissionMapUv:rt&&u(v.transmissionMap.channel),thicknessMapUv:et&&u(v.thicknessMap.channel),alphaMapUv:yt&&u(v.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(nt||Zt),vertexNormals:!!C.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!C.attributes.uv&&(Bt||yt),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||C.attributes.normal===void 0&&nt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_t,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:dt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:L.filter(at=>at.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:lt,decodeVideoTexture:Bt&&v.map.isVideoTexture===!0&&ge.getTransfer(v.map.colorSpace)===we,decodeVideoTextureEmissive:Mt&&v.emissiveMap.isVideoTexture===!0&&ge.getTransfer(v.emissiveMap.colorSpace)===we,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ke,flipSided:v.side===Nn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Pt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&v.extensions.multiDraw===!0||re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function _(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)w.push(P),w.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(m(w,v),g(w,v),w.push(s.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function m(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function g(v,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let w=d[v.type],P;if(w){let E=xs[w];P=G_.clone(E.uniforms)}else P=v.uniforms;return P}function M(v,w){let P=h.get(w);return P!==void 0?++P.usedTimes:(P=new sE(s,w,v,i),c.push(P),h.set(w,P)),P}function x(v){if(--v.usedTimes===0){let w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function S(v){a.remove(v)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:M,releaseProgram:x,releaseShaderCache:S,programs:c,dispose:b}}function lE(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function cE(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function lx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function cx(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,p,_,m,g){let y=s[t];return y===void 0?(y={id:d.id,object:d,geometry:u,material:p,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},s[t]=y):(y.id=d.id,y.object=d,y.geometry=u,y.material=p,y.materialVariant=o(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=m,y.group=g),t++,y}function l(d,u,p,_,m,g,y){y.reversedDepth===!0&&(m=-m);let M=a(d,u,p,_,m,g);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):e.push(M)}function c(d,u,p,_,m,g){let y=a(d,u,p,_,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):e.unshift(y)}function h(d,u){e.length>1&&e.sort(d||cE),n.length>1&&n.sort(u||lx),i.length>1&&i.sort(u||lx)}function f(){for(let d=t,u=s.length;d<u;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:h}}function hE(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new cx,s.set(n,[o])):i>=r.length?(o=new cx,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function uE(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new se};break;case"SpotLight":e={position:new W,direction:new W,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new W,halfWidth:new W,halfHeight:new W};break}return s[t.id]=e,e}}}function fE(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var dE=0;function pE(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function mE(s){let t=new uE,e=fE(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);let i=new W,r=new ve,o=new ve;function a(c){let h=0,f=0,d=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let u=0,p=0,_=0,m=0,g=0,y=0,M=0,x=0,S=0,b=0,v=0,w=0,P=0,E=0;c.sort(pE);for(let L=0,N=c.length;L<N;L++){let C=c[L],O=C.color,F=C.intensity,B=C.distance,$=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===br?$=C.shadow.map.texture:$=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=O.r*F,f+=O.g*F,d+=O.b*F;else if(C.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(C.sh.coefficients[G],F);E++}else if(C.isSunLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let I=C.shadow,q=e.get(C);q.shadowIntensity=I.intensity,q.shadowBias=I.bias,q.shadowNormalBias=I.normalBias,q.shadowRadius=I.radius,q.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),n.sunShadow[p]=q,n.sunShadowMap[p]=$;let dt=I.getViewportCount();for(let At=0;At<dt;At++)n.sunShadowMatrix[_+At]=I.getMatrix(At),n.sunShadowCascade[_+At]=I._cascadeData[At];_+=dt,p++}n.sun[u]=G,u++}else if(C.isDirectionalLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let I=C.shadow,q=e.get(C);q.shadowIntensity=I.intensity,q.shadowBias=I.bias,q.shadowNormalBias=I.normalBias,q.shadowRadius=I.radius,q.shadowMapSize=I.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=$,n.directionalShadowMatrix[m]=C.shadow.matrix,S++}n.directional[m]=G,m++}else if(C.isSpotLight){let G=t.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(O).multiplyScalar(F),G.distance=B,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,n.spot[y]=G;let I=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,I.updateMatrices(C),C.castShadow&&P++),n.spotLightMatrix[y]=I.matrix,C.castShadow){let q=e.get(C);q.shadowIntensity=I.intensity,q.shadowBias=I.bias,q.shadowNormalBias=I.normalBias,q.shadowRadius=I.radius,q.shadowMapSize=I.mapSize,n.spotShadow[y]=q,n.spotShadowMap[y]=$,v++}y++}else if(C.isRectAreaLight){let G=t.get(C);G.color.copy(O).multiplyScalar(F),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),n.rectArea[M]=G,M++}else if(C.isPointLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){let I=C.shadow,q=e.get(C);q.shadowIntensity=I.intensity,q.shadowBias=I.bias,q.shadowNormalBias=I.normalBias,q.shadowRadius=I.radius,q.shadowMapSize=I.mapSize,q.shadowCameraNear=I.camera.near,q.shadowCameraFar=I.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=C.shadow.matrix,b++}n.point[g]=G,g++}else if(C.isHemisphereLight){let G=t.get(C);G.skyColor.copy(C.color).multiplyScalar(F),G.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[x]=G,x++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let D=n.hash;(D.sunLength!==u||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==y||D.rectAreaLength!==M||D.hemiLength!==x||D.numSunShadows!==p||D.numDirectionalShadows!==S||D.numPointShadows!==b||D.numSpotShadows!==v||D.numSpotMaps!==w||D.numLightProbes!==E)&&(n.sun.length=u,n.directional.length=m,n.spot.length=y,n.rectArea.length=M,n.point.length=g,n.hemi.length=x,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+w-P,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=E,D.sunLength=u,D.directionalLength=m,D.pointLength=g,D.spotLength=y,D.rectAreaLength=M,D.hemiLength=x,D.numSunShadows=p,D.numDirectionalShadows=S,D.numPointShadows=b,D.numSpotShadows=v,D.numSpotMaps=w,D.numLightProbes=E,n.version=dE++)}function l(c,h){let f=0,d=0,u=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let x=c[y];if(x.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(g),f++}else if(x.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),d++}else if(x.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),p++}else if(x.isRectAreaLight){let S=n.rectArea[_];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(x.width*.5,0,0),S.halfHeight.set(0,x.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(x.isPointLight){let S=n.point[u];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(g),u++}else if(x.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function hx(s){let t=new mE(s),e=[],n=[],i=[];function r(f){h.camera=f,e.length=0,n.length=0,i.length=0}function o(f){f.isLightProbeGrid?i.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),i.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function gE(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new hx(s),t.set(i,[a])):r>=o.length?(a=new hx(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var _E=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xE=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,vE=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],yE=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],ux=new ve,jl=new W,Gp=new W;function SE(s,t,e){let n=new gr,i=new Et,r=new Et,o=new ze,a=new $h,l=new Zh,c={},h=e.maxTextureSize,f={[Mr]:Nn,[Nn]:Mr,[ke]:ke},d=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:_E,fragmentShader:xE}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new De;p.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new nn(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ao;let g=this.type;this.render=function(b,v,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===i_&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ao);let P=s.getRenderTarget(),E=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Vs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=g!==this.type;N&&v.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(O=>O.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,O=b.length;C<O;C++){let F=b[C],B=F.shadow;if(B===void 0){Qt("WebGLShadowMap:",F,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);let $=B.getFrameExtents();i.multiply($),r.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/$.x),i.x=r.x*$.x,B.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/$.y),i.y=r.y*$.y,B.mapSize.y=r.y));let G=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=G,B.map===null||N===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===ma){if(F.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new li(i.x,i.y,{format:br,type:Di,minFilter:un,magFilter:un,generateMipmaps:!1}),B.map.texture.name=F.name+".shadowMap",B.map.depthTexture=new Hs(i.x,i.y,ss),B.map.depthTexture.name=F.name+".shadowMapDepth",B.map.depthTexture.format=zs,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Tn,B.map.depthTexture.magFilter=Tn}else F.isPointLight?(B.map=new fo(i.x),B.map.depthTexture=new Il(i.x,is)):(B.map=new li(i.x,i.y),B.map.depthTexture=new Hs(i.x,i.y,is)),B.map.depthTexture.name=F.name+".shadowMap",B.map.depthTexture.format=zs,this.type===ao?(B.map.depthTexture.compareFunction=G?Ep:Tp,B.map.depthTexture.minFilter=un,B.map.depthTexture.magFilter=un):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Tn,B.map.depthTexture.magFilter=Tn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==i.x||B.map.height!==i.y)&&B.map.setSize(i.x,i.y);let I=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();F.isPointLight!==!0&&B.updateMatrices(F,w);let q=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:w.layers;for(let dt=0;dt<I;dt++){let At=B.getCamera(dt);if(F.isPointLight){let Y=B.camera,ht=B.matrix,bt=F.distance||Y.far;bt!==Y.far&&(Y.far=bt,Y.updateProjectionMatrix()),jl.setFromMatrixPosition(F.matrixWorld),Y.position.copy(jl),Gp.copy(Y.position),Gp.add(vE[dt]),Y.up.copy(yE[dt]),Y.lookAt(Gp),Y.updateMatrixWorld(),ht.makeTranslation(-jl.x,-jl.y,-jl.z),ux.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),B._frustum.setFromProjectionMatrix(ux,Y.coordinateSystem,Y.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,dt),s.clear();else{dt===0&&(s.setRenderTarget(B.map),s.clear());let Y=B.getViewport(dt);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),L.viewport(o)}n=B.getFrustum(dt),x(v,w,At,F,q,this.type)}B.isPointLightShadow!==!0&&this.type===ma&&y(B,w),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(P,E,D)};function y(b,v){let w=t.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null?b.mapPass=new li(i.x,i.y,{format:br,type:Di}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(v,null,w,d,_,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(v,null,w,u,_,null)}function M(b,v,w,P){let E=null,D=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)E=D;else if(E=w.isPointLight===!0?l:a,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let L=E.uuid,N=v.uuid,C=c[L];C===void 0&&(C={},c[L]=C);let O=C[N];O===void 0&&(O=E.clone(),C[N]=O,v.addEventListener("dispose",S)),E=O}if(E.visible=v.visible,E.wireframe=v.wireframe,P===ma?E.side=v.shadowSide!==null?v.shadowSide:v.side:E.side=v.shadowSide!==null?v.shadowSide:f[v.side],E.alphaMap=v.alphaMap,E.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,E.map=v.map,E.clipShadows=v.clipShadows,E.clippingPlanes=v.clippingPlanes,E.clipIntersection=v.clipIntersection,E.displacementMap=v.displacementMap,E.displacementScale=v.displacementScale,E.displacementBias=v.displacementBias,E.wireframeLinewidth=v.wireframeLinewidth,E.linewidth=v.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let L=s.properties.get(E);L.light=w}return E}function x(b,v,w,P,E,D){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===ma)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let C=t.update(b),O=b.material;if(Array.isArray(O)){let F=C.groups;for(let B=0,$=F.length;B<$;B++){let G=F[B],I=O[G.materialIndex];if(I&&I.visible){let q=M(b,I,P,D);b.onBeforeShadow(s,b,v,w,C,q,G),s.renderBufferDirect(w,null,C,q,b,G),b.onAfterShadow(s,b,v,w,C,q,G)}}}else if(O.visible){let F=M(b,O,P,D);b.onBeforeShadow(s,b,v,w,C,F,null),s.renderBufferDirect(w,null,C,F,b,null),b.onAfterShadow(s,b,v,w,C,F,null)}}let N=b.children;for(let C=0,O=N.length;C<O;C++)x(N[C],v,w,P,E,D)}function S(b){b.target.removeEventListener("dispose",S);for(let w in c){let P=c[w],E=b.target.uuid;E in P&&(P[E].dispose(),delete P[E])}}}function ME(s,t){function e(){let U=!1,rt=new ze,et=null,Tt=new ze(0,0,0,0);return{setMask:function(yt){et!==yt&&!U&&(s.colorMask(yt,yt,yt,yt),et=yt)},setLocked:function(yt){U=yt},setClear:function(yt,Ct,St,Pt,lt){lt===!0&&(yt*=Pt,Ct*=Pt,St*=Pt),rt.set(yt,Ct,St,Pt),Tt.equals(rt)===!1&&(s.clearColor(yt,Ct,St,Pt),Tt.copy(rt))},reset:function(){U=!1,et=null,Tt.set(-1,0,0,0)}}}function n(){let U=!1,rt=!1,et=null,Tt=null,yt=null;return{setReversed:function(Ct){if(rt!==Ct){let St=t.get("EXT_clip_control");Ct?St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT):St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT),rt=Ct;let Pt=yt;yt=null,this.setClear(Pt)}},getReversed:function(){return rt},setTest:function(Ct){Ct?_t(s.DEPTH_TEST):Dt(s.DEPTH_TEST)},setMask:function(Ct){et!==Ct&&!U&&(s.depthMask(Ct),et=Ct)},setFunc:function(Ct){if(rt&&(Ct=F_[Ct]),Tt!==Ct){switch(Ct){case Ah:s.depthFunc(s.NEVER);break;case Rh:s.depthFunc(s.ALWAYS);break;case Ch:s.depthFunc(s.LESS);break;case sa:s.depthFunc(s.LEQUAL);break;case Ph:s.depthFunc(s.EQUAL);break;case Ih:s.depthFunc(s.GEQUAL);break;case Lh:s.depthFunc(s.GREATER);break;case Dh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Tt=Ct}},setLocked:function(Ct){U=Ct},setClear:function(Ct){yt!==Ct&&(yt=Ct,rt&&(Ct=1-Ct),s.clearDepth(Ct))},reset:function(){U=!1,et=null,Tt=null,yt=null,rt=!1}}}function i(){let U=!1,rt=null,et=null,Tt=null,yt=null,Ct=null,St=null,Pt=null,lt=null;return{setTest:function(ot){U||(ot?_t(s.STENCIL_TEST):Dt(s.STENCIL_TEST))},setMask:function(ot){rt!==ot&&!U&&(s.stencilMask(ot),rt=ot)},setFunc:function(ot,Nt,at){(et!==ot||Tt!==Nt||yt!==at)&&(s.stencilFunc(ot,Nt,at),et=ot,Tt=Nt,yt=at)},setOp:function(ot,Nt,at){(Ct!==ot||St!==Nt||Pt!==at)&&(s.stencilOp(ot,Nt,at),Ct=ot,St=Nt,Pt=at)},setLocked:function(ot){U=ot},setClear:function(ot){lt!==ot&&(s.clearStencil(ot),lt=ot)},reset:function(){U=!1,rt=null,et=null,Tt=null,yt=null,Ct=null,St=null,Pt=null,lt=null}}}let r=new e,o=new n,a=new i,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,p=[],_=null,m=!1,g=null,y=null,M=null,x=null,S=null,b=null,v=null,w=new se(0,0,0),P=0,E=!1,D=null,L=null,N=null,C=null,O=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,$=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=$>=1):G.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=$>=2);let I=null,q={},dt=s.getParameter(s.SCISSOR_BOX),At=s.getParameter(s.VIEWPORT),Y=new ze().fromArray(dt),ht=new ze().fromArray(At);function bt(U,rt,et,Tt){let yt=new Uint8Array(4),Ct=s.createTexture();s.bindTexture(U,Ct),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let St=0;St<et;St++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(rt,0,s.RGBA,1,1,Tt,0,s.RGBA,s.UNSIGNED_BYTE,yt):s.texImage2D(rt+St,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,yt);return Ct}let It={};It[s.TEXTURE_2D]=bt(s.TEXTURE_2D,s.TEXTURE_2D,1),It[s.TEXTURE_CUBE_MAP]=bt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[s.TEXTURE_2D_ARRAY]=bt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),It[s.TEXTURE_3D]=bt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_t(s.DEPTH_TEST),o.setFunc(sa),V(!1),nt(sp),_t(s.CULL_FACE),gt(Vs);function _t(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function Dt(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function re(U,rt){return d[U]!==rt?(s.bindFramebuffer(U,rt),d[U]=rt,U===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=rt),U===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=rt),!0):!1}function Bt(U,rt){let et=p,Tt=!1;if(U){et=u.get(rt),et===void 0&&(et=[],u.set(rt,et));let yt=U.textures;if(et.length!==yt.length||et[0]!==s.COLOR_ATTACHMENT0){for(let Ct=0,St=yt.length;Ct<St;Ct++)et[Ct]=s.COLOR_ATTACHMENT0+Ct;et.length=yt.length,Tt=!0}}else et[0]!==s.BACK&&(et[0]=s.BACK,Tt=!0);Tt&&s.drawBuffers(et)}function Gt(U){return _!==U?(s.useProgram(U),_=U,!0):!1}let Rt={[lo]:s.FUNC_ADD,[s_]:s.FUNC_SUBTRACT,[r_]:s.FUNC_REVERSE_SUBTRACT};Rt[o_]=s.MIN,Rt[a_]=s.MAX;let tt={[l_]:s.ZERO,[qi]:s.ONE,[c_]:s.SRC_COLOR,[lp]:s.SRC_ALPHA,[m_]:s.SRC_ALPHA_SATURATE,[d_]:s.DST_COLOR,[u_]:s.DST_ALPHA,[h_]:s.ONE_MINUS_SRC_COLOR,[cp]:s.ONE_MINUS_SRC_ALPHA,[p_]:s.ONE_MINUS_DST_COLOR,[f_]:s.ONE_MINUS_DST_ALPHA,[g_]:s.CONSTANT_COLOR,[__]:s.ONE_MINUS_CONSTANT_COLOR,[x_]:s.CONSTANT_ALPHA,[v_]:s.ONE_MINUS_CONSTANT_ALPHA};function gt(U,rt,et,Tt,yt,Ct,St,Pt,lt,ot){if(U===Vs){m===!0&&(Dt(s.BLEND),m=!1);return}if(m===!1&&(_t(s.BLEND),m=!0),U!==_a){if(U!==g||ot!==E){if((y!==lo||S!==lo)&&(s.blendEquation(s.FUNC_ADD),y=lo,S=lo),ot)switch(U){case ga:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case rp:s.blendFunc(s.ONE,s.ONE);break;case op:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ap:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:jt("WebGLState: Invalid blending: ",U);break}else switch(U){case ga:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case rp:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case op:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ap:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",U);break}M=null,x=null,b=null,v=null,w.set(0,0,0),P=0,g=U,E=ot}return}yt=yt||rt,Ct=Ct||et,St=St||Tt,(rt!==y||yt!==S)&&(s.blendEquationSeparate(Rt[rt],Rt[yt]),y=rt,S=yt),(et!==M||Tt!==x||Ct!==b||St!==v)&&(s.blendFuncSeparate(tt[et],tt[Tt],tt[Ct],tt[St]),M=et,x=Tt,b=Ct,v=St),(Pt.equals(w)===!1||lt!==P)&&(s.blendColor(Pt.r,Pt.g,Pt.b,lt),w.copy(Pt),P=lt),g=U,E=!1}function pt(U,rt){U.side===ke?Dt(s.CULL_FACE):_t(s.CULL_FACE);let et=U.side===Nn;rt&&(et=!et),V(et),U.blending===ga&&U.transparent===!1?gt(Vs):gt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Tt=U.stencilWrite;a.setTest(Tt),Tt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Mt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?_t(s.SAMPLE_ALPHA_TO_COVERAGE):Dt(s.SAMPLE_ALPHA_TO_COVERAGE)}function V(U){D!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),D=U)}function nt(U){U!==e_?(_t(s.CULL_FACE),U!==L&&(U===sp?s.cullFace(s.BACK):U===n_?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Dt(s.CULL_FACE),L=U}function Lt(U){U!==N&&(B&&s.lineWidth(U),N=U)}function Mt(U,rt,et){U?(_t(s.POLYGON_OFFSET_FILL),(C!==rt||O!==et)&&(C=rt,O=et,o.getReversed()&&(rt=-rt,et=-et),s.polygonOffset(rt,et))):Dt(s.POLYGON_OFFSET_FILL)}function Ut(U){U?_t(s.SCISSOR_TEST):Dt(s.SCISSOR_TEST)}function Jt(U){U===void 0&&(U=s.TEXTURE0+F-1),I!==U&&(s.activeTexture(U),I=U)}function Zt(U,rt,et){et===void 0&&(I===null?et=s.TEXTURE0+F-1:et=I);let Tt=q[et];Tt===void 0&&(Tt={type:void 0,texture:void 0},q[et]=Tt),(Tt.type!==U||Tt.texture!==rt)&&(I!==et&&(s.activeTexture(et),I=et),s.bindTexture(U,rt||It[U]),Tt.type=U,Tt.texture=rt)}function k(){let U=q[I];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ee(){try{s.compressedTexImage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function Kt(){try{s.compressedTexImage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function mt(){try{s.texSubImage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function J(){try{s.texSubImage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function ft(){try{s.compressedTexSubImage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function it(){try{s.compressedTexSubImage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function ct(){try{s.texStorage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function A(){try{s.texStorage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function T(){try{s.texImage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function z(){try{s.texImage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function ut(U){return f[U]!==void 0?f[U]:s.getParameter(U)}function st(U,rt){f[U]!==rt&&(s.pixelStorei(U,rt),f[U]=rt)}function xt(U){Y.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),Y.copy(U))}function wt(U){ht.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),ht.copy(U))}function X(U,rt){let et=c.get(rt);et===void 0&&(et=new WeakMap,c.set(rt,et));let Tt=et.get(U);Tt===void 0&&(Tt=s.getUniformBlockIndex(rt,U.name),s.uniformBlockBinding(rt,Tt,Tt),et.set(U,Tt))}function Q(U,rt,et){let yt=c.get(rt).get(U);l[yt]!==et&&(s.bindBufferBase(s.UNIFORM_BUFFER,yt,et),l[yt]=et)}function vt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},I=null,q={},d={},l={},u=new WeakMap,p=[],_=null,m=!1,g=null,y=null,M=null,x=null,S=null,b=null,v=null,w=new se(0,0,0),P=0,E=!1,D=null,L=null,N=null,C=null,O=null,Y.set(0,0,s.canvas.width,s.canvas.height),ht.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_t,disable:Dt,bindFramebuffer:re,drawBuffers:Bt,useProgram:Gt,setBlending:gt,setMaterial:pt,setFlipSided:V,setCullFace:nt,setLineWidth:Lt,setPolygonOffset:Mt,setScissorTest:Ut,activeTexture:Jt,bindTexture:Zt,unbindTexture:k,compressedTexImage2D:ee,compressedTexImage3D:Kt,texImage2D:T,texImage3D:z,pixelStorei:st,getParameter:ut,updateUBOMapping:X,uniformBlockBinding:Q,texStorage2D:ct,texStorage3D:A,texSubImage2D:mt,texSubImage3D:J,compressedTexSubImage2D:ft,compressedTexSubImage3D:it,scissor:xt,viewport:wt,reset:vt}}function bE(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,h=new WeakMap,f=new Set,d,u=new WeakMap,p=new Set,_=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,T){return m?new OffscreenCanvas(A,T):Ml("canvas")}function y(A,T,z){let ut=1,st=ct(A);if((st.width>z||st.height>z)&&(ut=z/Math.max(st.width,st.height)),ut<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let xt=Math.floor(ut*st.width),wt=Math.floor(ut*st.height);d===void 0&&(d=g(xt,wt));let X=T?g(xt,wt):d;return X.width=xt,X.height=wt,X.getContext("2d").drawImage(A,0,0,xt,wt),Qt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+xt+"x"+wt+")."),X}else return"data"in A&&Qt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),A;return A}function M(A){return A.generateMipmaps}function x(A){s.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(A,T,z,ut,st,xt=!1){if(A!==null){if(s[A]!==void 0)return s[A];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let wt;ut&&(wt=t.get("EXT_texture_norm16"),wt||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=T;if(T===s.RED&&(z===s.FLOAT&&(X=s.R32F),z===s.HALF_FLOAT&&(X=s.R16F),z===s.UNSIGNED_BYTE&&(X=s.R8),z===s.UNSIGNED_SHORT&&wt&&(X=wt.R16_EXT),z===s.SHORT&&wt&&(X=wt.R16_SNORM_EXT)),T===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(X=s.R8UI),z===s.UNSIGNED_SHORT&&(X=s.R16UI),z===s.UNSIGNED_INT&&(X=s.R32UI),z===s.BYTE&&(X=s.R8I),z===s.SHORT&&(X=s.R16I),z===s.INT&&(X=s.R32I)),T===s.RG&&(z===s.FLOAT&&(X=s.RG32F),z===s.HALF_FLOAT&&(X=s.RG16F),z===s.UNSIGNED_BYTE&&(X=s.RG8),z===s.UNSIGNED_SHORT&&wt&&(X=wt.RG16_EXT),z===s.SHORT&&wt&&(X=wt.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(X=s.RG8UI),z===s.UNSIGNED_SHORT&&(X=s.RG16UI),z===s.UNSIGNED_INT&&(X=s.RG32UI),z===s.BYTE&&(X=s.RG8I),z===s.SHORT&&(X=s.RG16I),z===s.INT&&(X=s.RG32I)),T===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(X=s.RGB8UI),z===s.UNSIGNED_SHORT&&(X=s.RGB16UI),z===s.UNSIGNED_INT&&(X=s.RGB32UI),z===s.BYTE&&(X=s.RGB8I),z===s.SHORT&&(X=s.RGB16I),z===s.INT&&(X=s.RGB32I)),T===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),z===s.UNSIGNED_INT&&(X=s.RGBA32UI),z===s.BYTE&&(X=s.RGBA8I),z===s.SHORT&&(X=s.RGBA16I),z===s.INT&&(X=s.RGBA32I)),T===s.RGB&&(z===s.UNSIGNED_SHORT&&wt&&(X=wt.RGB16_EXT),z===s.SHORT&&wt&&(X=wt.RGB16_SNORM_EXT),z===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),z===s.UNSIGNED_INT_10F_11F_11F_REV&&(X=s.R11F_G11F_B10F)),T===s.RGBA){let Q=xt?Sl:ge.getTransfer(st);z===s.FLOAT&&(X=s.RGBA32F),z===s.HALF_FLOAT&&(X=s.RGBA16F),z===s.UNSIGNED_BYTE&&(X=Q===we?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT&&wt&&(X=wt.RGBA16_EXT),z===s.SHORT&&wt&&(X=wt.RGBA16_SNORM_EXT),z===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function v(A,T){let z;return A?T===null||T===is||T===ho?z=s.DEPTH24_STENCIL8:T===ss?z=s.DEPTH32F_STENCIL8:T===va&&(z=s.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===is||T===ho?z=s.DEPTH_COMPONENT24:T===ss?z=s.DEPTH_COMPONENT32F:T===va&&(z=s.DEPTH_COMPONENT16),z}function w(A,T){return M(A)===!0||A.isFramebufferTexture&&A.minFilter!==Tn&&A.minFilter!==un?Math.log2(Math.max(T.width,T.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?T.mipmaps.length:1}function P(A){let T=new WeakRef(A);n.get(A).__ref=T,p.add(T),_.register(A,T,T)}function E(A){let T=n.get(A).__ref;T!==void 0&&(p.delete(T),_.unregister(T))}function D(A){N(A.target)}function L(A){C(A.target)}function N(A){A.removeEventListener("dispose",D),E(A),F(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&f.delete(A)}function C(A){A.removeEventListener("dispose",L),E(A),$(A)}function O(){for(let A of p){let T=A.deref();T!==void 0&&(T.isRenderTarget===!0?C(T):N(T))}p.clear(),f.clear()}function F(A){let T=n.get(A);if(T.__webglInit===void 0)return;let z=A.source,ut=u.get(z);if(ut){let st=ut[T.__cacheKey];st.usedTimes--,st.usedTimes===0&&B(A),Object.keys(ut).length===0&&u.delete(z)}n.remove(A)}function B(A){let T=n.get(A);s.deleteTexture(T.__webglTexture);let z=A.source,ut=u.get(z);delete ut[T.__cacheKey],o.memory.textures--}function $(A){let T=n.get(A);T.__depthDisposeCallback&&T.__depthDisposeCallback();let z=A.depthTexture;if(z&&z.renderTarget===A&&N(z),A.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(T.__webglFramebuffer[st]))for(let xt=0;xt<T.__webglFramebuffer[st].length;xt++)s.deleteFramebuffer(T.__webglFramebuffer[st][xt]);else s.deleteFramebuffer(T.__webglFramebuffer[st]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[st])}else{if(Array.isArray(T.__webglFramebuffer))for(let st=0;st<T.__webglFramebuffer.length;st++)s.deleteFramebuffer(T.__webglFramebuffer[st]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let st=0;st<T.__webglColorRenderbuffer.length;st++)T.__webglColorRenderbuffer[st]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[st]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ut=A.textures;for(let st=0,xt=ut.length;st<xt;st++){let wt=n.get(ut[st]);wt.__webglTexture&&(s.deleteTexture(wt.__webglTexture),o.memory.textures--),n.remove(ut[st])}n.remove(A)}let G=0;function I(){G=0}function q(){return G}function dt(A){G=A}function At(){let A=G;return A>=i.maxTextures&&Qt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+i.maxTextures),G+=1,A}function Y(A){let T=[];return T.push(A.wrapS),T.push(A.wrapT),T.push(A.wrapR||0),T.push(A.magFilter),T.push(A.minFilter),T.push(A.anisotropy),T.push(A.internalFormat),T.push(A.format),T.push(A.type),T.push(A.generateMipmaps),T.push(A.mipmapsAutoUpdate),T.push(A.premultiplyAlpha),T.push(A.flipY),T.push(A.unpackAlignment),T.push(A.colorSpace),T.join()}function ht(A,T){let z=n.get(A);if(A.isVideoTexture&&ft(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){let ut=A.image;if(ut===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(z,A,T);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+T)}function bt(A,T){let z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){pt(z,A,T);return}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+T)}function It(A,T){let z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){pt(z,A,T);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+T)}function _t(A,T){let z=n.get(A);if(A.version>0&&z.__version!==A.version){V(z,A,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+T)}let Dt={[mr]:s.REPEAT,[Dn]:s.CLAMP_TO_EDGE,[Nh]:s.MIRRORED_REPEAT},re={[Tn]:s.NEAREST,[M_]:s.NEAREST_MIPMAP_NEAREST,[ql]:s.NEAREST_MIPMAP_LINEAR,[un]:s.LINEAR,[fu]:s.LINEAR_MIPMAP_NEAREST,[Li]:s.LINEAR_MIPMAP_LINEAR},Bt={[E_]:s.NEVER,[Ap]:s.ALWAYS,[A_]:s.LESS,[Tp]:s.LEQUAL,[R_]:s.EQUAL,[Ep]:s.GEQUAL,[C_]:s.GREATER,[P_]:s.NOTEQUAL};function Gt(A,T){if(T.type===ss&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===un||T.magFilter===fu||T.magFilter===ql||T.magFilter===Li||T.minFilter===un||T.minFilter===fu||T.minFilter===ql||T.minFilter===Li)&&Qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,Dt[T.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,Dt[T.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,Dt[T.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,re[T.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,re[T.minFilter]),T.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Bt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Tn||T.minFilter!==ql&&T.minFilter!==Li||T.type===ss&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Rt(A,T){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,T.addEventListener("dispose",D),P(T));let ut=T.source,st=u.get(ut);st===void 0&&(st={},u.set(ut,st));let xt=Y(T);if(xt!==A.__cacheKey){st[xt]===void 0&&(st[xt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,z=!0),st[xt].usedTimes++;let wt=st[A.__cacheKey];wt!==void 0&&(st[A.__cacheKey].usedTimes--,wt.usedTimes===0&&B(T)),A.__cacheKey=xt,A.__webglTexture=st[xt].texture}return z}function tt(A,T,z){return Math.floor(Math.floor(A/z)/T)}function gt(A,T,z,ut){let xt=A.updateRanges;if(xt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,z,ut,T.data);else{xt.sort((U,rt)=>U.start-rt.start);let wt=0;for(let U=1;U<xt.length;U++){let rt=xt[wt],et=xt[U],Tt=rt.start+rt.count,yt=tt(et.start,T.width,4),Ct=tt(rt.start,T.width,4);et.start<=Tt+1&&yt===Ct&&tt(et.start+et.count-1,T.width,4)===yt?rt.count=Math.max(rt.count,et.start+et.count-rt.start):(++wt,xt[wt]=et)}xt.length=wt+1;let X=e.getParameter(s.UNPACK_ROW_LENGTH),Q=e.getParameter(s.UNPACK_SKIP_PIXELS),vt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let U=0,rt=xt.length;U<rt;U++){let et=xt[U],Tt=Math.floor(et.start/4),yt=Math.ceil(et.count/4),Ct=Tt%T.width,St=Math.floor(Tt/T.width),Pt=yt,lt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(s.UNPACK_SKIP_ROWS,St),e.texSubImage2D(s.TEXTURE_2D,0,Ct,St,Pt,lt,z,ut,T.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,X),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(s.UNPACK_SKIP_ROWS,vt)}}function pt(A,T,z){let ut=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ut=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ut=s.TEXTURE_3D);let st=Rt(A,T),xt=T.source;e.bindTexture(ut,A.__webglTexture,s.TEXTURE0+z);let wt=n.get(xt);if(xt.version!==wt.__version||st===!0){if(e.activeTexture(s.TEXTURE0+z),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let lt=ge.getPrimaries(ge.workingColorSpace),ot=T.colorSpace===rs?null:ge.getPrimaries(T.colorSpace),Nt=T.colorSpace===rs||lt===ot?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let Q=y(T.image,!1,i.maxTextureSize);Q=it(T,Q);let vt=r.convert(T.format,T.colorSpace),U=r.convert(T.type),rt=b(T.internalFormat,vt,U,T.normalized,T.colorSpace,T.isVideoTexture);Gt(ut,T);let et,Tt=T.mipmaps,yt=T.isVideoTexture!==!0,Ct=wt.__version===void 0||st===!0,St=xt.dataReady,Pt=w(T,Q);if(T.isDepthTexture)rt=v(T.format===Ws,T.type),Ct&&(yt?e.texStorage2D(s.TEXTURE_2D,1,rt,Q.width,Q.height):e.texImage2D(s.TEXTURE_2D,0,rt,Q.width,Q.height,0,vt,U,null));else if(T.isDataTexture)if(Tt.length>0){yt&&Ct&&e.texStorage2D(s.TEXTURE_2D,Pt,rt,Tt[0].width,Tt[0].height);for(let lt=0,ot=Tt.length;lt<ot;lt++)et=Tt[lt],yt?St&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,et.width,et.height,vt,U,et.data):e.texImage2D(s.TEXTURE_2D,lt,rt,et.width,et.height,0,vt,U,et.data);T.generateMipmaps=!1}else yt?(Ct&&e.texStorage2D(s.TEXTURE_2D,Pt,rt,Q.width,Q.height),St&&gt(T,Q,vt,U)):e.texImage2D(s.TEXTURE_2D,0,rt,Q.width,Q.height,0,vt,U,Q.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){yt&&Ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Pt,rt,Tt[0].width,Tt[0].height,Q.depth);for(let lt=0,ot=Tt.length;lt<ot;lt++)if(et=Tt[lt],T.format!==Ni)if(vt!==null)if(yt){if(St)if(T.layerUpdates.size>0){let Nt=Fp(et.width,et.height,T.format,T.type);for(let at of T.layerUpdates){let kt=et.data.subarray(at*Nt/et.data.BYTES_PER_ELEMENT,(at+1)*Nt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,at,et.width,et.height,1,vt,kt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,et.width,et.height,Q.depth,vt,et.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,lt,rt,et.width,et.height,Q.depth,0,et.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?St&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,et.width,et.height,Q.depth,vt,U,et.data):e.texImage3D(s.TEXTURE_2D_ARRAY,lt,rt,et.width,et.height,Q.depth,0,vt,U,et.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{yt&&Ct&&e.texStorage2D(s.TEXTURE_2D,Pt,rt,Tt[0].width,Tt[0].height);for(let lt=0,ot=Tt.length;lt<ot;lt++)et=Tt[lt],T.format!==Ni?vt!==null?yt?St&&e.compressedTexSubImage2D(s.TEXTURE_2D,lt,0,0,et.width,et.height,vt,et.data):e.compressedTexImage2D(s.TEXTURE_2D,lt,rt,et.width,et.height,0,et.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?St&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,et.width,et.height,vt,U,et.data):e.texImage2D(s.TEXTURE_2D,lt,rt,et.width,et.height,0,vt,U,et.data)}else if(T.isDataArrayTexture)if(yt){if(Ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Pt,rt,Q.width,Q.height,Q.depth),St)if(T.layerUpdates.size>0){let lt=Fp(Q.width,Q.height,T.format,T.type);for(let ot of T.layerUpdates){let Nt=Q.data.subarray(ot*lt/Q.data.BYTES_PER_ELEMENT,(ot+1)*lt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ot,Q.width,Q.height,1,vt,U,Nt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,vt,U,Q.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,rt,Q.width,Q.height,Q.depth,0,vt,U,Q.data);else if(T.isData3DTexture)yt?(Ct&&e.texStorage3D(s.TEXTURE_3D,Pt,rt,Q.width,Q.height,Q.depth),St&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,vt,U,Q.data)):e.texImage3D(s.TEXTURE_3D,0,rt,Q.width,Q.height,Q.depth,0,vt,U,Q.data);else if(T.isFramebufferTexture){if(Ct)if(yt)e.texStorage2D(s.TEXTURE_2D,Pt,rt,Q.width,Q.height);else{let lt=Q.width,ot=Q.height;for(let Nt=0;Nt<Pt;Nt++)e.texImage2D(s.TEXTURE_2D,Nt,rt,lt,ot,0,vt,U,null),lt>>=1,ot>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){let lt=s.canvas;if(lt.hasAttribute("layoutsubtree")||lt.setAttribute("layoutsubtree","true"),Q.parentNode!==lt){lt.appendChild(Q),f.add(T),lt.onpaint=ot=>{let Nt=ot.changedElements;for(let at of f)Nt.includes(at.image)&&(at.needsUpdate=!0)},lt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Q);else{let Nt=s.RGBA,at=s.RGBA,kt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Nt,at,kt,Q)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Tt.length>0){if(yt&&Ct){let lt=ct(Tt[0]);e.texStorage2D(s.TEXTURE_2D,Pt,rt,lt.width,lt.height)}for(let lt=0,ot=Tt.length;lt<ot;lt++)et=Tt[lt],yt?St&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,vt,U,et):e.texImage2D(s.TEXTURE_2D,lt,rt,vt,U,et);T.generateMipmaps=!1}else if(yt){if(Ct){let lt=ct(Q);e.texStorage2D(s.TEXTURE_2D,Pt,rt,lt.width,lt.height)}St&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,vt,U,Q)}else e.texImage2D(s.TEXTURE_2D,0,rt,vt,U,Q);M(T)&&T.mipmapsAutoUpdate===!0&&x(ut),wt.__version=xt.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function V(A,T,z){if(T.image.length!==6)return;let ut=Rt(A,T),st=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+z);let xt=n.get(st);if(st.version!==xt.__version||ut===!0){e.activeTexture(s.TEXTURE0+z);let wt=ge.getPrimaries(ge.workingColorSpace),X=T.colorSpace===rs?null:ge.getPrimaries(T.colorSpace),Q=T.colorSpace===rs||wt===X?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let vt=T.isCompressedTexture||T.image[0].isCompressedTexture,U=T.image[0]&&T.image[0].isDataTexture,rt=[];for(let at=0;at<6;at++)!vt&&!U?rt[at]=y(T.image[at],!0,i.maxCubemapSize):rt[at]=U?T.image[at].image:T.image[at],rt[at]=it(T,rt[at]);let et=rt[0],Tt=r.convert(T.format,T.colorSpace),yt=r.convert(T.type),Ct=b(T.internalFormat,Tt,yt,T.normalized,T.colorSpace),St=T.isVideoTexture!==!0,Pt=xt.__version===void 0||ut===!0,lt=st.dataReady,ot=w(T,et);Gt(s.TEXTURE_CUBE_MAP,T);let Nt;if(T.isDepthTexture){if(Ct=v(T.format===Ws,T.type),Pt)if(St)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ct,et.width,et.height);else for(let at=0;at<6;at++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Ct,et.width,et.height,0,Tt,yt,null)}else if(vt){St&&Pt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ot,Ct,et.width,et.height);for(let at=0;at<6;at++){Nt=rt[at].mipmaps;for(let kt=0;kt<Nt.length;kt++){let de=Nt[kt];T.format!==Ni?Tt!==null?St?lt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,kt,0,0,de.width,de.height,Tt,de.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,kt,Ct,de.width,de.height,0,de.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,kt,0,0,de.width,de.height,Tt,yt,de.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,kt,Ct,de.width,de.height,0,Tt,yt,de.data)}}}else{if(Nt=T.mipmaps,St&&Pt){Nt.length>0&&ot++;let at=ct(rt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ot,Ct,at.width,at.height)}for(let at=0;at<6;at++)if(U){St?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,rt[at].width,rt[at].height,Tt,yt,rt[at].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Ct,rt[at].width,rt[at].height,0,Tt,yt,rt[at].data);for(let kt=0;kt<Nt.length;kt++){let ne=Nt[kt].image[at].image;St?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,kt+1,0,0,ne.width,ne.height,Tt,yt,ne.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,kt+1,Ct,ne.width,ne.height,0,Tt,yt,ne.data)}}else{St?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Tt,yt,rt[at]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Ct,Tt,yt,rt[at]);for(let kt=0;kt<Nt.length;kt++){let de=Nt[kt];St?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,kt+1,0,0,Tt,yt,de.image[at]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,kt+1,Ct,Tt,yt,de.image[at])}}}M(T)&&T.mipmapsAutoUpdate===!0&&x(s.TEXTURE_CUBE_MAP),xt.__version=st.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function nt(A,T,z,ut,st,xt){let wt=r.convert(z.format,z.colorSpace),X=r.convert(z.type),Q=b(z.internalFormat,wt,X,z.normalized,z.colorSpace),vt=n.get(T),U=n.get(z);if(U.__renderTarget=T,!vt.__hasExternalTextures){let rt=Math.max(1,T.width>>xt),et=Math.max(1,T.height>>xt);st===s.TEXTURE_3D||st===s.TEXTURE_2D_ARRAY?e.texImage3D(st,xt,Q,rt,et,T.depth,0,wt,X,null):e.texImage2D(st,xt,Q,rt,et,0,wt,X,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),J(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ut,st,U.__webglTexture,0,mt(T)):(st===s.TEXTURE_2D||st>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ut,st,U.__webglTexture,xt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Lt(A,T,z){if(s.bindRenderbuffer(s.RENDERBUFFER,A),T.depthBuffer){let ut=T.depthTexture,st=ut&&ut.isDepthTexture?ut.type:null,xt=v(T.stencilBuffer,st),wt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;J(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,mt(T),xt,T.width,T.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,mt(T),xt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,xt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,wt,s.RENDERBUFFER,A)}else{let ut=T.textures;for(let st=0;st<ut.length;st++){let xt=ut[st],wt=r.convert(xt.format,xt.colorSpace),X=r.convert(xt.type),Q=b(xt.internalFormat,wt,X,xt.normalized,xt.colorSpace);J(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,mt(T),Q,T.width,T.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,mt(T),Q,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Q,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Mt(A,T,z){let ut=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(T.depthTexture);st.__renderTarget=T;let xt=ut?T.depthTexture.image[0]:T.depthTexture.image;(!st.__webglTexture||xt.width!==T.width||xt.height!==T.height)&&(xt.width=T.width,xt.height=T.height,T.depthTexture.needsUpdate=!0),ut?_t(T.depthTexture,0):ht(T.depthTexture,0);let wt=st.__webglTexture,X=mt(T),Q=ut?s.TEXTURE_CUBE_MAP_POSITIVE_X+z:s.TEXTURE_2D,vt=T.depthTexture.format===Ws?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===zs)J(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,vt,Q,wt,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,vt,Q,wt,0);else if(T.depthTexture.format===Ws)J(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,vt,Q,wt,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,vt,Q,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ut(A){let T=n.get(A),z=A.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==A.depthTexture){let ut=A.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ut){let st=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ut.removeEventListener("dispose",st)};ut.addEventListener("dispose",st),T.__depthDisposeCallback=st}T.__boundDepthTexture=ut}if(A.depthTexture&&!T.__autoAllocateDepthBuffer)if(z)for(let ut=0;ut<6;ut++)Mt(T.__webglFramebuffer[ut],A,ut);else A.texture.mipmaps.length>0?Mt(T.__webglFramebuffer[0],A,0):Mt(T.__webglFramebuffer,A,0);else if(z){T.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[ut]),T.__webglDepthbuffer[ut]===void 0)T.__webglDepthbuffer[ut]=s.createRenderbuffer(),Lt(T.__webglDepthbuffer[ut],A,!1);else{let st=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=T.__webglDepthbuffer[ut];s.bindRenderbuffer(s.RENDERBUFFER,xt),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,xt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Lt(T.__webglDepthbuffer,A,!1);else{let st=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,xt),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,xt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Jt(A,T,z){let ut=n.get(A);T!==void 0&&nt(ut.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&Ut(A)}function Zt(A){let T=A.texture,z=n.get(A),ut=n.get(T);A.addEventListener("dispose",L),P(A);let st=A.textures,xt=A.isWebGLCubeRenderTarget===!0,wt=st.length>1;if(wt||(ut.__webglTexture===void 0&&(ut.__webglTexture=s.createTexture()),ut.__version=T.version,o.memory.textures++),xt){z.__webglFramebuffer=[];for(let X=0;X<6;X++)if(T.mipmaps.length>0){z.__webglFramebuffer[X]=[];for(let Q=0;Q<T.mipmaps.length;Q++)z.__webglFramebuffer[X][Q]=s.createFramebuffer()}else z.__webglFramebuffer[X]=s.createFramebuffer()}else{if(T.mipmaps.length>0){z.__webglFramebuffer=[];for(let X=0;X<T.mipmaps.length;X++)z.__webglFramebuffer[X]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(wt)for(let X=0,Q=st.length;X<Q;X++){let vt=n.get(st[X]);vt.__webglTexture===void 0&&(vt.__webglTexture=s.createTexture(),o.memory.textures++)}if(A.samples>0&&J(A)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let X=0;X<st.length;X++){let Q=st[X];z.__webglColorRenderbuffer[X]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[X]);let vt=r.convert(Q.format,Q.colorSpace),U=r.convert(Q.type),rt=b(Q.internalFormat,vt,U,Q.normalized,Q.colorSpace,A.isXRRenderTarget===!0),et=mt(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,et,rt,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+X,s.RENDERBUFFER,z.__webglColorRenderbuffer[X])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),Lt(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(xt){e.bindTexture(s.TEXTURE_CUBE_MAP,ut.__webglTexture),Gt(s.TEXTURE_CUBE_MAP,T);for(let X=0;X<6;X++)if(T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)nt(z.__webglFramebuffer[X][Q],A,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+X,Q);else nt(z.__webglFramebuffer[X],A,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);M(T)?x(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let X=0,Q=st.length;X<Q;X++){let vt=st[X],U=n.get(vt),rt=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(rt=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(rt,U.__webglTexture),Gt(rt,vt),nt(z.__webglFramebuffer,A,vt,s.COLOR_ATTACHMENT0+X,rt,0),M(vt)&&x(rt)}e.unbindTexture()}else{let X=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(X=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(X,ut.__webglTexture),Gt(X,T),T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)nt(z.__webglFramebuffer[Q],A,T,s.COLOR_ATTACHMENT0,X,Q);else nt(z.__webglFramebuffer,A,T,s.COLOR_ATTACHMENT0,X,0);M(T)?x(X):T.mipmaps.length>0&&s.texParameteri(X,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Ut(A)}function k(A){let T=A.textures;for(let z=0,ut=T.length;z<ut;z++){let st=T[z];if(M(st)&&st.mipmapsAutoUpdate===!0){let xt=S(A),wt=n.get(st).__webglTexture;e.bindTexture(xt,wt),x(xt),e.unbindTexture()}}}let ee=[];function Kt(A){if(A.samples>0){if(J(A)===!1){let T=A.textures,z=A.width,ut=A.height,st=s.COLOR_BUFFER_BIT,xt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=n.get(A),X=T.length>1;if(X)for(let vt=0;vt<T.length;vt++)e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let vt=0;vt<T.length;vt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(st|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(st|=s.STENCIL_BUFFER_BIT)),X){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,wt.__webglColorRenderbuffer[vt]);let U=n.get(T[vt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,U,0)}s.blitFramebuffer(0,0,z,ut,0,0,z,ut,st,s.NEAREST),l===!0&&(ee.length=0,ee.push(s.COLOR_ATTACHMENT0+vt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&ee.push(xt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ee))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),X)for(let vt=0;vt<T.length;vt++){e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,wt.__webglColorRenderbuffer[vt]);let U=n.get(T[vt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,U,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let T=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function mt(A){return Math.min(i.maxSamples,A.samples)}function J(A){let T=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ft(A){let T=o.render.frame;h.get(A)!==T&&(h.set(A,T),A.update())}function it(A,T){let z=A.colorSpace,ut=A.format,st=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==yl&&z!==rs&&(ge.getTransfer(z)===we?(ut!==Ni||st!==_i)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",z)),T}function ct(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=At,this.resetTextureUnits=I,this.getTextureUnits=q,this.setTextureUnits=dt,this.setTexture2D=ht,this.setTexture2DArray=bt,this.setTexture3D=It,this.setTextureCube=_t,this.rebindTextures=Jt,this.setupRenderTarget=Zt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=J,this.dispose=O}function wE(s,t){function e(n,i=rs){let r,o=ge.getTransfer(i);if(n===_i)return s.UNSIGNED_BYTE;if(n===pu)return s.UNSIGNED_SHORT_4_4_4_4;if(n===mu)return s.UNSIGNED_SHORT_5_5_5_1;if(n===yp)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Sp)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===xp)return s.BYTE;if(n===vp)return s.SHORT;if(n===va)return s.UNSIGNED_SHORT;if(n===du)return s.INT;if(n===is)return s.UNSIGNED_INT;if(n===ss)return s.FLOAT;if(n===Di)return s.HALF_FLOAT;if(n===Mp)return s.ALPHA;if(n===bp)return s.RGB;if(n===Ni)return s.RGBA;if(n===zs)return s.DEPTH_COMPONENT;if(n===Ws)return s.DEPTH_STENCIL;if(n===wp)return s.RED;if(n===gu)return s.RED_INTEGER;if(n===br)return s.RG;if(n===_u)return s.RG_INTEGER;if(n===xu)return s.RGBA_INTEGER;if(n===Yl||n===$l||n===Zl||n===Jl)if(o===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$l)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$l)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vu||n===yu||n===Su||n===Mu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Su)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bu||n===wu||n===Tu||n===Eu||n===Au||n===Kl||n===Ru)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bu||n===wu)return o===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tu)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Eu)return r.COMPRESSED_R11_EAC;if(n===Au)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Kl)return r.COMPRESSED_RG11_EAC;if(n===Ru)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Cu||n===Pu||n===Iu||n===Lu||n===Du||n===Nu||n===Fu||n===Uu||n===Ou||n===Bu||n===zu||n===ku||n===Hu||n===Gu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cu)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pu)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Iu)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lu)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Du)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nu)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fu)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uu)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ou)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bu)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zu)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ku)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hu)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gu)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vu||n===Wu||n===Xu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Vu)return o===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qu||n===Yu||n===Ql||n===$u)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ql)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$u)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ho?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var TE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,EE=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Zp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ll(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new hi({vertexShader:TE,fragmentShader:EE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new nn(new Xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jp=class extends ps{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,p=null,_=typeof XRWebGLBinding<"u",m=new Zp,g={},y=e.getContextAttributes(),M=null,x=null,S=[],b=[],v=new Et,w=null,P=null,E=new oi;E.viewport=new ze;let D=new oi;D.viewport=new ze;let L=[E,D],N=new lu,C=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ht=S[Y];return ht===void 0&&(ht=new la,S[Y]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(Y){let ht=S[Y];return ht===void 0&&(ht=new la,S[Y]=ht),ht.getGripSpace()},this.getHand=function(Y){let ht=S[Y];return ht===void 0&&(ht=new la,S[Y]=ht),ht.getHandSpace()};function F(Y){let ht=b.indexOf(Y.inputSource);if(ht===-1)return;let bt=S[ht];bt!==void 0&&(bt.update(Y.inputSource,Y.frame,c||o),bt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",$);for(let Y=0;Y<S.length;Y++){let ht=b[Y];ht!==null&&(b[Y]=null,S[Y].disconnect(ht))}C=null,O=null,m.reset();for(let Y in g)delete g[Y];if(t.setRenderTarget(M),u=null,d=null,f=null,i=null,x=null,At.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(v.width,v.height,!1),P!==null){let Y=P.camera;Y.fov=P.fov,Y.zoom=P.zoom,Y.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",B),i.addEventListener("inputsourceschange",$),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,It=null,_t=null;y.depth&&(_t=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=y.stencil?Ws:zs,It=y.stencil?ho:is);let Dt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Dt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new li(d.textureWidth,d.textureHeight,{format:Ni,type:_i,depthTexture:new Hs(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let bt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,bt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new li(u.framebufferWidth,u.framebufferHeight,{format:Ni,type:_i,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),At.setContext(i),At.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(Y){for(let ht=0;ht<Y.removed.length;ht++){let bt=Y.removed[ht],It=b.indexOf(bt);It>=0&&(b[It]=null,S[It].disconnect(bt))}for(let ht=0;ht<Y.added.length;ht++){let bt=Y.added[ht],It=b.indexOf(bt);if(It===-1){for(let Dt=0;Dt<S.length;Dt++)if(Dt>=b.length){b.push(bt),It=Dt;break}else if(b[Dt]===null){b[Dt]=bt,It=Dt;break}if(It===-1)break}let _t=S[It];_t&&_t.connect(bt)}}function G(Y,ht){ht===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ht.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let ht=Y.near,bt=Y.far;m.texture!==null&&(m.depthNear>0&&(ht=m.depthNear),m.depthFar>0&&(bt=m.depthFar)),N.near=D.near=E.near=ht,N.far=D.far=E.far=bt,(C!==N.near||O!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),C=N.near,O=N.far),N.layers.mask=Y.layers.mask|6,E.layers.mask=N.layers.mask&-5,D.layers.mask=N.layers.mask&-3;let It=Y.parent,_t=N.cameras;G(N,It);for(let Dt=0;Dt<_t.length;Dt++)G(_t[Dt],It);N.projectionMatrix.copy(E.projectionMatrix),N.projectionMatrixInverse.copy(E.projectionMatrixInverse),P===null&&Y.isPerspectiveCamera&&(P={camera:Y,fov:Y.fov,zoom:Y.zoom}),I(Y,N,It)};function I(Y,ht,bt){bt===null?Y.matrix.copy(ht.matrixWorld):(Y.matrix.copy(bt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ht.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ht.projectionMatrix),Y.projectionMatrixInverse.copy(ht.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Uh*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Y){return g[Y]};let q=null;function dt(Y,ht){if(h=ht.getViewerPose(c||o),p=ht,h!==null){let bt=h.views;u!==null&&(t.setRenderTargetFramebuffer(x,u.framebuffer),t.setRenderTarget(x));let It=!1;bt.length!==N.cameras.length&&(N.cameras.length=0,It=!0);for(let Bt=0;Bt<bt.length;Bt++){let Gt=bt[Bt],Rt=null;if(u!==null)Rt=u.getViewport(Gt);else{let gt=f.getViewSubImage(d,Gt);Rt=gt.viewport,Bt===0&&(t.setRenderTargetTextures(x,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(x))}let tt=L[Bt];tt===void 0&&(tt=new oi,tt.layers.enable(Bt),tt.viewport=new ze,L[Bt]=tt),tt.matrix.fromArray(Gt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Gt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),Bt===0&&(N.matrix.copy(tt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),It===!0&&N.cameras.push(tt)}let _t=i.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Bt=f.getDepthInformation(bt[0]);Bt&&Bt.isValid&&Bt.texture&&m.init(Bt,i.renderState)}if(_t&&_t.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let Bt=0;Bt<bt.length;Bt++){let Gt=bt[Bt].camera;if(Gt){let Rt=g[Gt];Rt||(Rt=new Ll,g[Gt]=Rt);let tt=f.getCameraImage(Gt);Rt.sourceTexture=tt}}}}for(let bt=0;bt<S.length;bt++){let It=b[bt],_t=S[bt];It!==null&&_t!==void 0&&_t.update(It,ht,c||o)}q&&q(Y,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),p=null}let At=new fx;At.setAnimationLoop(dt),this.setAnimationLoop=function(Y){q=Y},this.dispose=function(){}}},AE=new ve,Mx=new te;Mx.set(-1,0,0,0,1,0,0,0,1);function RE(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Lp(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,y,M,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&u(m,g,x)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Nn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Nn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),M=y.envMap,x=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(AE.makeRotationFromEuler(x)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Mx),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Nn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function CE(s,t,e,n){let i={},r={};function o(y,M){let x=M.program;n.uniformBlockBinding(y,x,i[y.id])}function a(y,M){let x=i[y.id];x===void 0&&(p(y),x=l(y),i[y.id]=x,y.addEventListener("dispose",m));let S=M.program;n.updateUBOMapping(y,S);let b=t.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let M=s.createBuffer(),x=y.__size,S=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,x,S),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(y){let M=i[y.id],x=y.uniforms,S=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let b=0,v=x.length;b<v;b++){let w=x[b];if(Array.isArray(w))for(let P=0,E=w.length;P<E;P++)h(w[P],b,P,S);else h(w,b,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,M,x,S){if(d(y,M,x,S)===!0){let b=y.__offset,v=y.value;if(Array.isArray(v)){let w=0;for(let P=0;P<v.length;P++){let E=v[P],D=_(E,!0);f(E,y.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,y.__data)}}function f(y,M,x){typeof y=="number"||typeof y=="boolean"?M[x]=y:y.isMatrix3?(M[x]=y.elements[0],M[x+1]=y.elements[1],M[x+2]=y.elements[2],M[x+3]=0,M[x+4]=y.elements[3],M[x+5]=y.elements[4],M[x+6]=y.elements[5],M[x+7]=0,M[x+8]=y.elements[6],M[x+9]=y.elements[7],M[x+10]=y.elements[8],M[x+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-x),x):y.toArray(M,x)}function d(y,M,x,S){let b=y.value,v=M+"_"+x;if(Array.isArray(b)){S[v]===void 0&&(S[v]=[]);let w=S[v],P=!1;for(let E=0;E<b.length;E++)u(b[E],w,E)===!0&&(P=!0);return P}return u(b,S,v)}function u(y,M,x){if(M[x]===void 0)return typeof y=="number"||typeof y=="boolean"?M[x]=y:ArrayBuffer.isView(y)?M[x]=y.slice():M[x]=y.clone(),!0;{let S=M[x];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return M[x]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function p(y){let M=y.uniforms,x=0,S=16;for(let v=0,w=M.length;v<w;v++){let P=Array.isArray(M[v])?M[v]:[M[v]];for(let E=0,D=P.length;E<D;E++){let L=P[E],N=Array.isArray(L.value)?L.value:[L.value],C=Array.isArray(M[v])||Array.isArray(L.value),O=x;for(let B=0,$=N.length;B<$;B++){let G=N[B],I=_(G,C),q=x%S,dt=q%I.boundary,At=q+dt;x+=dt,At!==0&&S-At<I.storage&&(x+=S-At),B===0&&(O=x),x+=I.storage}let F=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new F((x-O)/Float32Array.BYTES_PER_ELEMENT),L.__offset=O}}let b=x%S;return b>0&&(x+=S-b),y.__size=x,y.__cache={},this}function _(y,M){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=16,x.storage=48):y.isMatrix4?(x.boundary=16,x.storage=64):y.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(x.boundary=16,x.storage=y.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(y){let M=y.target;M.removeEventListener("dispose",m),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function g(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:o,update:a,dispose:g}}var PE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_s=null;function IE(){return _s===null&&(_s=new ca(PE,16,16,br,Di),_s.name="DFG_LUT",_s.minFilter=un,_s.magFilter=un,_s.wrapS=Dn,_s.wrapT=Dn,_s.generateMipmaps=!1,_s.needsUpdate=!0),_s}var Qu=class{constructor(t={}){let{canvas:e=L_(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=_i}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=u,m=new Set([xu,_u,gu]),g=new Set([_i,is,va,ho,pu,mu]),y=new Uint32Array(4),M=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},S=null,b=null,v=[],w=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,D=!1,L=null,N=null,C=null,O=null;this._outputColorSpace=Ln;let F=0,B=0,$=null,G=-1,I=null,q=new ze,dt=new ze,At=null,Y=new se(0),ht=0,bt=e.width,It=e.height,_t=1,Dt=null,re=null,Bt=new ze(0,0,bt,It),Gt=new ze(0,0,bt,It),Rt=!1,tt=new gr,gt=new kh,pt=!1,V=!1,nt=new ve,Lt=new W,Mt=new ze,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function Zt(){return $===null?_t:1}let k=n;function ee(R,H){return e.getContext(R,H)}let Kt,mt,J,ft,it,ct,A,T,z,ut,st,xt,wt,X,Q,vt,U,rt,et,Tt,yt,Ct,St;try{let R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",at,!1),k===null){let H="webgl2";if(k=ee(H,R),k===null)throw ee(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pt()}catch(R){throw e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",at,!1),jt("WebGLRenderer: "+R.message),R}function Pt(){Kt=new Gw(k),Kt.init(),yt=new wE(k,Kt),mt=new Iw(k,Kt,t,yt),J=new ME(k,Kt),mt.reversedDepthBuffer&&d&&J.buffers.depth.setReversed(!0),N=k.createFramebuffer(),C=k.createFramebuffer(),O=k.createFramebuffer(),ft=new Xw(k),it=new lE,ct=new bE(k,Kt,J,it,mt,yt,ft),A=new Hw(E),T=new YM(k),Ct=new Cw(k,T),z=new Vw(k,T,ft,Ct),ut=new Yw(k,z,T,Ct,ft),rt=new qw(k,mt,ct),Q=new Lw(it),st=new aE(E,A,Kt,mt,Ct,Q),xt=new RE(E,it),wt=new hE,X=new gE(Kt),U=new Rw(E,A,J,ut,p,l),vt=new SE(E,ut,mt),St=new CE(k,ft,mt,J),et=new Pw(k,Kt,ft),Tt=new Ww(k,Kt,ft),ft.programs=st.programs,E.capabilities=mt,E.extensions=Kt,E.properties=it,E.renderLists=wt,E.shadowMap=vt,E.state=J,E.info=ft}_!==_i&&(P=new Zw(_,e.width,e.height,a,i,r));let lt=new Jp(E,k);this.xr=lt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let R=Kt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Kt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(R){R!==void 0&&(_t=R,this.setSize(bt,It,!1))},this.getSize=function(R){return R.set(bt,It)},this.setSize=function(R,H,j=!0){if(lt.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=R,It=H,e.width=Math.floor(R*_t),e.height=Math.floor(H*_t),j===!0&&(e.style.width=R+"px",e.style.height=H+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(bt*_t,It*_t).floor()},this.setDrawingBufferSize=function(R,H,j){bt=R,It=H,_t=j,e.width=Math.floor(R*j),e.height=Math.floor(H*j),this.setViewport(0,0,R,H)},this.setEffects=function(R){if(_===_i){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let H=0;H<R.length;H++)if(R[H].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(q)},this.getViewport=function(R){return R.copy(Bt)},this.setViewport=function(R,H,j,Z){R.isVector4?Bt.set(R.x,R.y,R.z,R.w):Bt.set(R,H,j,Z),J.viewport(q.copy(Bt).multiplyScalar(Zt()).round())},this.getScissor=function(R){return R.copy(Gt)},this.setScissor=function(R,H,j,Z){R.isVector4?Gt.set(R.x,R.y,R.z,R.w):Gt.set(R,H,j,Z),J.scissor(dt.copy(Gt).multiplyScalar(Zt()).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(R){J.setScissorTest(Rt=R)},this.setOpaqueSort=function(R){Dt=R},this.setTransparentSort=function(R){re=R},this.getClearColor=function(R){return R.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,j=!0){let Z=0;if(R){let K=!1;if($!==null){let Ot=$.texture.format;K=m.has(Ot)}if(K){let Ot=$.texture.type,Xt=g.has(Ot),Ft=U.getClearColor(),Ht=U.getClearAlpha(),$t=Ft.r,ie=Ft.g,pe=Ft.b;Xt?(y[0]=$t,y[1]=ie,y[2]=pe,y[3]=Ht,k.clearBufferuiv(k.COLOR,0,y)):(M[0]=$t,M[1]=ie,M[2]=pe,M[3]=Ht,k.clearBufferiv(k.COLOR,0,M))}else Z|=k.COLOR_BUFFER_BIT}H&&(Z|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Z|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&k.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),L=R},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",at,!1),U.dispose(),wt.dispose(),X.dispose(),ct.dispose(),it.dispose(),A.dispose(),ut.dispose(),z.dispose(),Ct.dispose(),St.dispose(),st.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Ce),lt.removeEventListener("sessionend",Me),fn.stop()};function ot(R){R.preventDefault(),Cp("WebGLRenderer: Context Lost."),D=!0}function Nt(){Cp("WebGLRenderer: Context Restored."),D=!1;let R=ft.autoReset,H=vt.enabled,j=vt.autoUpdate,Z=vt.needsUpdate,K=vt.type;Pt(),ft.autoReset=R,vt.enabled=H,vt.autoUpdate=j,vt.needsUpdate=Z,vt.type=K}function at(R){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function kt(R){let H=R.target;H.removeEventListener("dispose",kt),de(H)}function de(R){ne(R),it.remove(R)}function ne(R){let H=it.get(R).programs;H!==void 0&&(H.forEach(function(j){st.releaseProgram(j)}),R.isShaderMaterial&&st.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,j,Z,K,Ot){H===null&&(H=Ut);let Xt=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ft=Fi(R,H,j,Z,K);J.setMaterial(Z,Xt);let Ht=j.index,$t=1;if(Z.wireframe===!0){if(Ht=z.getWireframeAttribute(j),Ht===void 0)return;$t=2}let ie=j.drawRange,pe=j.attributes.position,qt=ie.start*$t,me=(ie.start+ie.count)*$t;Ot!==null&&(qt=Math.max(qt,Ot.start*$t),me=Math.min(me,(Ot.start+Ot.count)*$t)),Ht!==null?(qt=Math.max(qt,0),me=Math.min(me,Ht.count)):pe!=null&&(qt=Math.max(qt,0),me=Math.min(me,pe.count));let on=me-qt;if(on<0||on===1/0)return;Ct.setup(K,Z,Ft,j,Ht);let Ne,Ie=et;if(Ht!==null&&(Ne=T.get(Ht),Ie=Tt,Ie.setIndex(Ne)),K.isMesh)Z.wireframe===!0?(J.setLineWidth(Z.wireframeLinewidth*Zt()),Ie.setMode(k.LINES)):Ie.setMode(k.TRIANGLES);else if(K.isLine){let Bn=Z.linewidth;Bn===void 0&&(Bn=1),J.setLineWidth(Bn*Zt()),K.isLineSegments?Ie.setMode(k.LINES):K.isLineLoop?Ie.setMode(k.LINE_LOOP):Ie.setMode(k.LINE_STRIP)}else K.isPoints?Ie.setMode(k.POINTS):K.isSprite&&Ie.setMode(k.TRIANGLES);if(K.isBatchedMesh)if(Kt.get("WEBGL_multi_draw"))Ie.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Bn=K._multiDrawStarts,Yt=K._multiDrawCounts,Kn=K._multiDrawCount,Se=Ht?T.get(Ht).bytesPerElement:1,Rr=it.get(Z).currentProgram.getUniforms();for(let zn=0;zn<Kn;zn++)Rr.setValue(k,"_gl_DrawID",zn),Ie.render(Bn[zn]/Se,Yt[zn])}else if(K.isInstancedMesh)Ie.renderInstances(qt,on,K.count);else if(j.isInstancedBufferGeometry){let Bn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Yt=Math.min(j.instanceCount,Bn);Ie.renderInstances(qt,on,Yt)}else Ie.render(qt,on)};function Ue(R,H,j,Z){L!==null&&R.isNodeMaterial&&L.setObject(Z,R),pt===!0&&Q.setState(R,j,!1),R.transparent===!0&&R.side===ke&&R.forceSinglePass===!1?(R.side=Nn,R.needsUpdate=!0,vi(R,H,Z),R.side=Mr,R.needsUpdate=!0,vi(R,H,Z),R.side=ke):vi(R,H,Z)}this.compile=function(R,H,j=null){j===null&&(j=R),L!==null&&L.renderStart(R,H,j),b=X.get(j),b.init(H),w.push(b),j.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),R!==j&&R.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),b.setupLights(),L!==null&&L.updateLights(b.state.lightsArray),V=this.localClippingEnabled,pt=Q.init(this.clippingPlanes,V),pt===!0&&Q.setGlobalState(this.clippingPlanes,H),L!==null&&vt.render(b.state.shadowsArray,j,H);let Z=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ot=K.material;if(Ot)if(Array.isArray(Ot))for(let Xt=0;Xt<Ot.length;Xt++){let Ft=Ot[Xt];Ue(Ft,j,H,K),Z.add(Ft)}else Ue(Ot,j,H,K),Z.add(Ot)}),b=w.pop(),L!==null&&L.renderEnd(),Z},this.compileAsync=function(R,H,j=null){let Z=this.compile(R,H,j);return new Promise(K=>{function Ot(){if(Z.forEach(function(Xt){let Ht=it.get(Xt).currentProgram;(Ht===void 0||Ht.isReady())&&Z.delete(Xt)}),Z.size===0){K(R);return}setTimeout(Ot,10)}Kt.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let sn=null;function Oe(R){sn&&sn(R)}function Ce(){fn.stop()}function Me(){fn.start()}let fn=new fx;fn.setAnimationLoop(Oe),typeof self<"u"&&fn.setContext(self),this.setAnimationLoop=function(R){sn=R,lt.setAnimationLoop(R),R===null?fn.stop():fn.start()},lt.addEventListener("sessionstart",Ce),lt.addEventListener("sessionend",Me),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;L!==null&&L.renderStart(R,H);let j=lt.enabled===!0&&lt.isPresenting===!0,Z=P!==null&&($===null||j)&&P.begin(E,$);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(H),H=lt.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,H,$),b=X.get(R,w.length),b.init(H),b.state.textureUnits=ct.getTextureUnits(),w.push(b),nt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?gt.setFromArrayCamera(H):tt.setFromProjectionMatrix(nt,Vi,H.reversedDepth),V=this.localClippingEnabled,pt=Q.init(this.clippingPlanes,V),S=wt.get(R,v.length),S.init(),v.push(S),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let Xt=E.xr.getDepthSensingMesh();Xt!==null&&Pe(Xt,H,-1/0,E.sortObjects)}Pe(R,H,0,E.sortObjects),S.finish(),L!==null&&L.updateLights(b.state.lightsArray),E.sortObjects===!0&&S.sort(Dt,re),Jt=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Jt&&U.addToRenderList(S,R),this.info.autoReset===!0&&this.info.reset(),pt===!0&&Q.beginShadows();let K=b.state.shadowsArray;if(vt.render(K,R,H),pt===!0&&Q.endShadows(),(Z&&P.hasRenderPass())===!1){let Xt=S.opaque,Ft=S.transmissive;if(b.setupLights(),H.isArrayCamera){let Ht=H.cameras;if(Ft.length>0)for(let $t=0,ie=Ht.length;$t<ie;$t++){let pe=Ht[$t];xi(Xt,Ft,R,pe)}Jt&&U.render(R);for(let $t=0,ie=Ht.length;$t<ie;$t++){let pe=Ht[$t];On(S,R,pe,pe.viewport)}}else Ft.length>0&&xi(Xt,Ft,R,H),Jt&&U.render(R),On(S,R,H)}$!==null&&B===0&&(ct.updateMultisampleRenderTarget($),ct.updateRenderTargetMipmap($)),Z&&P.end(E),R.isScene===!0&&R.onAfterRender(E,R,H),Ct.resetDefaultState(),G=-1,I=null,w.pop(),w.length>0?(b=w[w.length-1],ct.setTextureUnits(b.state.textureUnits),pt===!0&&Q.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?S=v[v.length-1]:S=null,L!==null&&L.renderEnd()};function Pe(R,H,j,Z){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let Xt=H.isArrayCamera?gt:tt;if(!R.frustumCulled||R.intersectsFrustum(Xt)){Z&&Mt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(nt);let Ft=ut.update(R),Ht=R.material;Ht.visible&&S.push(R,Ft,Ht,j,Mt.z,null,H)}}else if(R.isMesh||R.isLine||R.isPoints){let Xt=H.isArrayCamera?gt:tt;if(!R.frustumCulled||R.intersectsFrustum(Xt)){let Ft=ut.update(R),Ht=R.material;if(Z&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Mt.copy(R.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),Mt.copy(Ft.boundingSphere.center)),Mt.applyMatrix4(R.matrixWorld).applyMatrix4(nt)),Array.isArray(Ht)){let $t=Ft.groups;for(let ie=0,pe=$t.length;ie<pe;ie++){let qt=$t[ie],me=Ht[qt.materialIndex];me&&me.visible&&S.push(R,Ft,me,j,Mt.z,qt,H)}}else Ht.visible&&S.push(R,Ft,Ht,j,Mt.z,null,H)}}}let Ot=R.children;for(let Xt=0,Ft=Ot.length;Xt<Ft;Xt++)Pe(Ot[Xt],H,j,Z)}function On(R,H,j,Z){let{opaque:K,transmissive:Ot,transparent:Xt}=R;b.setupLightsView(j),pt===!0&&Q.setGlobalState(E.clippingPlanes,j),Z&&J.viewport(q.copy(Z)),K.length>0&&$e(K,H,j),Ot.length>0&&$e(Ot,H,j),Xt.length>0&&$e(Xt,H,j),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function xi(R,H,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Z.id]===void 0){let qt=Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Z.id]=new li(1,1,{generateMipmaps:!0,type:qt?Di:_i,minFilter:Li,samples:Math.max(4,mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let Ot=b.state.transmissionRenderTarget[Z.id],Xt=Z.viewport||q;Ot.setSize(Xt.z*E.transmissionResolutionScale,Xt.w*E.transmissionResolutionScale);let Ft=E.getRenderTarget(),Ht=E.getActiveCubeFace(),$t=E.getActiveMipmapLevel();E.setRenderTarget(Ot),E.getClearColor(Y),ht=E.getClearAlpha(),ht<1&&E.setClearColor(16777215,.5),E.clear(),Jt&&U.render(j);let ie=E.toneMapping;E.toneMapping=gs;let pe=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),b.setupLightsView(Z),pt===!0&&Q.setGlobalState(E.clippingPlanes,Z),$e(R,j,Z),ct.updateMultisampleRenderTarget(Ot),ct.updateRenderTargetMipmap(Ot),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let me=0,on=H.length;me<on;me++){let Ne=H[me],{object:Ie,geometry:Bn,material:Yt,group:Kn}=Ne;if(Yt.side===ke&&Ie.layers.test(Z.layers)){let Se=Yt.side;Yt.side=Nn,Yt.needsUpdate=!0,rn(Ie,j,Z,Bn,Yt,Kn),Yt.side=Se,Yt.needsUpdate=!0,qt=!0}}qt===!0&&(ct.updateMultisampleRenderTarget(Ot),ct.updateRenderTargetMipmap(Ot))}E.setRenderTarget(Ft,Ht,$t),E.setClearColor(Y,ht),pe!==void 0&&(Z.viewport=pe),E.toneMapping=ie}function $e(R,H,j){let Z=H.isScene===!0?H.overrideMaterial:null;for(let K=0,Ot=R.length;K<Ot;K++){let Xt=R[K],{object:Ft,geometry:Ht,group:$t}=Xt,ie=Xt.material;ie.allowOverride===!0&&Z!==null&&(ie=Z),Ft.layers.test(j.layers)&&rn(Ft,H,j,Ht,ie,$t)}}function rn(R,H,j,Z,K,Ot){L!==null&&K.isNodeMaterial&&L.setObject(R,K),R.onBeforeRender(E,H,j,Z,K,Ot),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(E,H,j,Z,R,Ot),K.transparent===!0&&K.side===ke&&K.forceSinglePass===!1?(K.side=Nn,K.needsUpdate=!0,E.renderBufferDirect(j,H,Z,K,R,Ot),K.side=Mr,K.needsUpdate=!0,E.renderBufferDirect(j,H,Z,K,R,Ot),K.side=ke):E.renderBufferDirect(j,H,Z,K,R,Ot),R.onAfterRender(E,H,j,Z,K,Ot)}function dn(R){let H=0;for(let j of R)j.texture!==null&&H++;return H}function vi(R,H,j){H.isScene!==!0&&(H=Ut);let Z=it.get(R),K=b.state.lights,Ot=b.state.shadowsArray,Xt=K.state.version,Ft=st.getParameters(R,K.state,Ot,H,j,b.state.lightProbeGridArray),Ht=st.getProgramCacheKey(Ft),$t=Z.programs;Z.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?H.environment:null,Z.fog=H.fog;let ie=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Z.envMap=A.get(R.envMap||Z.environment,ie),Z.envMapRotation=Z.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,$t===void 0&&(R.addEventListener("dispose",kt),$t=new Map,Z.programs=$t,Z.programVariants=new Map);let pe=$t.get(Ht);if(pe!==void 0){if(Z.currentProgram===pe&&Z.lightsStateVersion===Xt)return Ze(R,Ft),pe}else Ft.uniforms=st.getUniforms(R),L!==null&&R.isNodeMaterial&&L.build(R,j,Ft),R.onBeforeCompile(Ft,E),pe=st.acquireProgram(Ft,Ht),$t.set(Ht,pe),Z.uniforms=Ft.uniforms;let qt=Z.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(qt.clippingPlanes=Q.uniform),Ze(R,Ft),Z.needsLights=ac(R),Z.lightsStateVersion=Xt,Z.needsLights&&(qt.ambientLightColor.value=K.state.ambient,qt.lightProbe.value=K.state.probe,qt.sunLights.value=K.state.sun,qt.sunLightShadows.value=K.state.sunShadow,qt.directionalLights.value=K.state.directional,qt.directionalLightShadows.value=K.state.directionalShadow,qt.spotLights.value=K.state.spot,qt.spotLightShadows.value=K.state.spotShadow,qt.rectAreaLights.value=K.state.rectArea,qt.ltc_1.value=K.state.rectAreaLTC1,qt.ltc_2.value=K.state.rectAreaLTC2,qt.pointLights.value=K.state.point,qt.pointLightShadows.value=K.state.pointShadow,qt.hemisphereLights.value=K.state.hemi,qt.sunShadowMatrix.value=K.state.sunShadowMatrix,qt.sunShadowCascade.value=K.state.sunShadowCascade,qt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,qt.spotLightMatrix.value=K.state.spotLightMatrix,qt.spotLightMap.value=K.state.spotLightMap,qt.pointShadowMatrix.value=K.state.pointShadowMatrix),Z.numLightProbeGrids=dn(b.state.lightProbeGridArray),Z.currentProgram=pe,Z.uniformsList=null,pe}function So(R,H,j,Z,K){let Ot=it.get(R),Xt=Ot.currentProgram.id+","+Z+","+K,Ft=Ot.programVariants.get(Xt);return Ft===void 0?(Ft=vi(R,H,j),Ot.programVariants.set(Xt,Ft)):(Ot.currentProgram=Ft,Ot.uniformsList=null,Ot.outputColorSpace=Z,Ot.toneMapping=K),Ft}function pn(R){if(R.uniformsList===null){let H=R.currentProgram.getUniforms();R.uniformsList=Sa.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function Ze(R,H){let j=it.get(R);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function Fi(R,H,j,Z,K){H.isScene!==!0&&(H=Ut),ct.resetTextureUnits();let Ot=H.fog,Xt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?H.environment:null,Ft=$===null?E.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ge.workingColorSpace,Ht=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,$t=A.get(Z.envMap||Xt,Ht),ie=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pe=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),qt=!!j.morphAttributes.position,me=!!j.morphAttributes.normal,on=!!j.morphAttributes.color,Ne=gs;Z.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ne=E.toneMapping);let Ie=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Bn=Ie!==void 0?Ie.length:0,Yt=it.get(Z),Kn=b.state.lights;if(pt===!0&&(V===!0||R!==I)){let Ge=R===I&&Z.id===G;Q.setState(Z,R,Ge)}let Se=!1,Rr=!1;Z.version===Yt.__version?Yt.needsLights&&Yt.lightsStateVersion!==Kn.state.version||K.isBatchedMesh&&Yt.batching===!1||!K.isBatchedMesh&&Yt.batching===!0||K.isBatchedMesh&&Yt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Yt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Yt.instancing===!1||!K.isInstancedMesh&&Yt.instancing===!0||K.isSkinnedMesh&&Yt.skinning===!1||!K.isSkinnedMesh&&Yt.skinning===!0||K.isInstancedMesh&&Yt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Yt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Yt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Yt.instancingMorph===!1&&K.morphTexture!==null||Yt.envMap!==$t||Z.fog===!0&&Yt.fog!==Ot||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==Q.numPlanes||Yt.numIntersection!==Q.numIntersection)||Yt.vertexAlphas!==ie||Yt.vertexTangents!==pe||Yt.morphTargets!==qt||Yt.morphNormals!==me||Yt.morphColors!==on||Yt.morphTargetsCount!==Bn||Yt.numLightProbeGrids!==dn(b.state.lightProbeGridArray)?Se=!0:(Yt.outputColorSpace!==Ft||Yt.toneMapping!==Ne)&&(Rr=!0):(Se=!0,Yt.__version=Z.version);let zn=Yt.currentProgram;(Se===!0||Rr===!0)&&(zn=Rr===!0?So(Z,H,K,Ft,Ne):vi(Z,H,K),L&&Z.isNodeMaterial&&L.onUpdateProgram(Z,zn,Yt));let lc=!1,$s=!1,Cr=!1,xe=zn.getUniforms(),An=Yt.uniforms;if(J.useProgram(zn.program)&&(lc=!0,$s=!0,Cr=!0),Z.id!==G&&(G=Z.id,$s=!0),lc||I!==R){J.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),xe.setValue(k,"projectionMatrix",R.projectionMatrix),xe.setValue(k,"viewMatrix",R.matrixWorldInverse);let Sn=xe.map.cameraPosition;Sn!==void 0&&Sn.setValue(k,Lt.setFromMatrixPosition(R.matrixWorld)),mt.logarithmicDepthBuffer&&xe.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&xe.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),I!==R&&(I=R,$s=!0,Cr=!0)}if(Yt.needsLights&&(Kn.state.sunShadowMap.length>0&&xe.setValue(k,"sunShadowMap",Kn.state.sunShadowMap,ct),Kn.state.directionalShadowMap.length>0&&xe.setValue(k,"directionalShadowMap",Kn.state.directionalShadowMap,ct),Kn.state.spotShadowMap.length>0&&xe.setValue(k,"spotShadowMap",Kn.state.spotShadowMap,ct),Kn.state.pointShadowMap.length>0&&xe.setValue(k,"pointShadowMap",Kn.state.pointShadowMap,ct)),K.isSkinnedMesh){xe.setOptional(k,K,"bindMatrix"),xe.setOptional(k,K,"bindMatrixInverse");let Ge=K.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),xe.setValue(k,"boneTexture",Ge.boneTexture,ct))}K.isBatchedMesh&&(xe.setOptional(k,K,"batchingTexture"),xe.setValue(k,"batchingTexture",K._matricesTexture,ct),xe.setOptional(k,K,"batchingIdTexture"),xe.setValue(k,"batchingIdTexture",K._indirectTexture,ct),xe.setOptional(k,K,"batchingColorTexture"),K._colorsTexture!==null&&xe.setValue(k,"batchingColorTexture",K._colorsTexture,ct));let $i=j.morphAttributes;if(($i.position!==void 0||$i.normal!==void 0||$i.color!==void 0)&&rt.update(K,j,zn),($s||Yt.receiveShadow!==K.receiveShadow)&&(Yt.receiveShadow=K.receiveShadow,xe.setValue(k,"receiveShadow",K.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&H.environment!==null&&(An.envMapIntensity.value=H.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=IE()),$s){if(xe.setValue(k,"toneMappingExposure",E.toneMappingExposure),Yt.needsLights&&Ca(An,Cr),Ot&&Z.fog===!0&&xt.refreshFogUniforms(An,Ot),xt.refreshMaterialUniforms(An,Z,_t,It,b.state.transmissionRenderTarget[R.id]),Yt.needsLights&&Yt.numLightProbeGrids>0){let Ge=x,Sn=0;for(let Ms of b.state.lightProbeGridArray)Ms.texture!==null&&(Ge.textures[Sn]=Ms.texture,Ge.min[Sn]=Ms.boundingBox.min,Ge.max[Sn]=Ms.boundingBox.max,Ge.resolution[Sn]=Ms.resolution,Sn++);for(let Ms in Ge)Ge[Ms].length=Sn;An.probesSH.value=Ge.textures,An.probesMin.value=Ge.min,An.probesMax.value=Ge.max,An.probesResolution.value=Ge.resolution}Sa.upload(k,pn(Yt),An,ct)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Sa.upload(k,pn(Yt),An,ct),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&xe.setValue(k,"center",K.center),xe.setValue(k,"modelViewMatrix",K.modelViewMatrix),xe.setValue(k,"normalMatrix",K.normalMatrix),xe.setValue(k,"modelMatrix",K.matrixWorld),Z.uniformsGroups!==void 0){let Ge=Z.uniformsGroups;for(let Sn=0,Ms=Ge.length;Sn<Ms;Sn++){let fm=Ge[Sn];St.update(fm,zn),St.bind(fm,zn)}}return zn}function Ca(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.sunLights.needsUpdate=H,R.sunLightShadows.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function ac(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(R,H,j){let Z=it.get(R);Z.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),it.get(R.texture).__webglTexture=H,it.get(R.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:j,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){let j=it.get(R);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,j=0){$=R,F=H,B=j;let Z=null,K=!1,Ot=!1;if(R){let Ft=it.get(R);if(Ft.__useDefaultFramebuffer!==void 0){J.bindFramebuffer(k.FRAMEBUFFER,Ft.__webglFramebuffer),q.copy(R.viewport),dt.copy(R.scissor),At=R.scissorTest,J.viewport(q),J.scissor(dt),J.setScissorTest(At),G=-1;return}else if(Ft.__webglFramebuffer===void 0)ct.setupRenderTarget(R);else if(Ft.__hasExternalTextures)ct.rebindTextures(R,it.get(R.texture).__webglTexture,it.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ie=R.depthTexture;if(Ft.__boundDepthTexture!==ie){if(ie!==null&&it.has(ie)&&(R.width!==ie.image.width||R.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ct.setupDepthRenderbuffer(R)}}let Ht=R.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Ot=!0);let $t=it.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray($t[H])?Z=$t[H][j]:Z=$t[H],K=!0):R.samples>0&&ct.useMultisampledRTT(R)===!1?Z=it.get(R).__webglMultisampledFramebuffer:Array.isArray($t)?Z=$t[j]:Z=$t,q.copy(R.viewport),dt.copy(R.scissor),At=R.scissorTest}else q.copy(Bt).multiplyScalar(_t).floor(),dt.copy(Gt).multiplyScalar(_t).floor(),At=Rt;if(j!==0&&(Z=N),J.bindFramebuffer(k.FRAMEBUFFER,Z)&&J.drawBuffers(R,Z),J.viewport(q),J.scissor(dt),J.setScissorTest(At),K){let Ft=it.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ft.__webglTexture,j)}else if(Ot){let Ft=H;for(let Ht=0;Ht<R.textures.length;Ht++){let $t=it.get(R.textures[Ht]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ht,$t.__webglTexture,j,Ft)}}else if(R!==null&&j!==0){let Ft=it.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ft.__webglTexture,j)}G=-1};function Ys(R){let H=it.get(R);return(H.__readFormat!==R.format||H.__readType!==R.type)&&(H.__readFormat=R.format,H.__readType=R.type,H.__formatReadable=mt.textureFormatReadable(R.format),H.__typeReadable=mt.textureTypeReadable(R.type)),H}this.readRenderTargetPixels=function(R,H,j,Z,K,Ot,Xt,Ft=0){if(!(R&&R.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=it.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xt!==void 0&&(Ht=Ht[Xt],Array.isArray(Ht)&&(Ht=Ht[0])),Ht){J.bindFramebuffer(k.FRAMEBUFFER,Ht);try{let $t=R.textures[Ft],ie=$t.format,pe=$t.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ft);let qt=Ys($t);if(qt.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qt.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-Z&&j>=0&&j<=R.height-K&&k.readPixels(H,j,Z,K,yt.convert(ie),yt.convert(pe),Ot)}finally{let $t=$!==null?it.get($).__webglFramebuffer:null;J.bindFramebuffer(k.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(R,H,j,Z,K,Ot,Xt,Ft=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=it.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xt!==void 0&&(Ht=Ht[Xt],Array.isArray(Ht)&&(Ht=Ht[0])),Ht)if(H>=0&&H<=R.width-Z&&j>=0&&j<=R.height-K){J.bindFramebuffer(k.FRAMEBUFFER,Ht);let $t=R.textures[Ft],ie=$t.format,pe=$t.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ft);let qt=Ys($t);if(qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let me=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,me),k.bufferData(k.PIXEL_PACK_BUFFER,Ot.byteLength,k.STREAM_READ),k.readPixels(H,j,Z,K,yt.convert(ie),yt.convert(pe),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let on=$!==null?it.get($).__webglFramebuffer:null;J.bindFramebuffer(k.FRAMEBUFFER,on);let Ne=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await N_(k,Ne,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,me),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ot),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(me),k.deleteSync(Ne),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,j=0){let Z=Math.pow(2,-j),K=Math.floor(R.image.width*Z),Ot=Math.floor(R.image.height*Z),Xt=H!==null?H.x:0,Ft=H!==null?H.y:0;ct.setTexture2D(R,0),k.copyTexSubImage2D(k.TEXTURE_2D,j,0,0,Xt,Ft,K,Ot),J.unbindTexture()},this.copyTextureToTexture=function(R,H,j=null,Z=null,K=0,Ot=0){let Xt,Ft,Ht,$t,ie,pe,qt,me,on,Ne=R.isCompressedTexture?R.mipmaps[Ot]:R.image;if(j!==null)Xt=j.max.x-j.min.x,Ft=j.max.y-j.min.y,Ht=j.isBox3?j.max.z-j.min.z:1,$t=j.min.x,ie=j.min.y,pe=j.isBox3?j.min.z:0;else{let xe=Math.pow(2,-K);Xt=Math.floor(Ne.width*xe),Ft=Math.floor(Ne.height*xe),R.isDataArrayTexture?Ht=Ne.depth:R.isData3DTexture?Ht=Math.floor(Ne.depth*xe):Ht=1,$t=0,ie=0,pe=0}Z!==null?(qt=Z.x,me=Z.y,on=Z.z):(qt=0,me=0,on=0);let Ie=yt.convert(H.format),Bn=yt.convert(H.type),Yt;H.isData3DTexture?(ct.setTexture3D(H,0),Yt=k.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ct.setTexture2DArray(H,0),Yt=k.TEXTURE_2D_ARRAY):(ct.setTexture2D(H,0),Yt=k.TEXTURE_2D),J.activeTexture(k.TEXTURE0),J.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,H.flipY),J.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),J.pixelStorei(k.UNPACK_ALIGNMENT,H.unpackAlignment);let Kn=J.getParameter(k.UNPACK_ROW_LENGTH),Se=J.getParameter(k.UNPACK_IMAGE_HEIGHT),Rr=J.getParameter(k.UNPACK_SKIP_PIXELS),zn=J.getParameter(k.UNPACK_SKIP_ROWS),lc=J.getParameter(k.UNPACK_SKIP_IMAGES);J.pixelStorei(k.UNPACK_ROW_LENGTH,Ne.width),J.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ne.height),J.pixelStorei(k.UNPACK_SKIP_PIXELS,$t),J.pixelStorei(k.UNPACK_SKIP_ROWS,ie),J.pixelStorei(k.UNPACK_SKIP_IMAGES,pe);let $s=R.isDataArrayTexture||R.isData3DTexture,Cr=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){let xe=it.get(R),An=it.get(H),$i=it.get(xe.__renderTarget),Ge=it.get(An.__renderTarget);J.bindFramebuffer(k.READ_FRAMEBUFFER,$i.__webglFramebuffer),J.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let Sn=0;Sn<Ht;Sn++)$s&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,it.get(R).__webglTexture,K,pe+Sn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,it.get(H).__webglTexture,Ot,on+Sn)),k.blitFramebuffer($t,ie,$t+Xt,ie+Ft,qt,me,qt+Xt,me+Ft,k.DEPTH_BUFFER_BIT,k.NEAREST);J.bindFramebuffer(k.READ_FRAMEBUFFER,null),J.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(K!==0||R.isRenderTargetTexture||it.has(R)){let xe=it.get(R),An=it.get(H);J.bindFramebuffer(k.READ_FRAMEBUFFER,C),J.bindFramebuffer(k.DRAW_FRAMEBUFFER,O);for(let $i=0;$i<Ht;$i++)$s?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,xe.__webglTexture,K,pe+$i):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,xe.__webglTexture,K),Cr?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,An.__webglTexture,Ot,on+$i):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,An.__webglTexture,Ot),K!==0?k.blitFramebuffer($t,ie,$t+Xt,ie+Ft,qt,me,qt+Xt,me+Ft,k.COLOR_BUFFER_BIT,k.NEAREST):Cr?k.copyTexSubImage3D(Yt,Ot,qt,me,on+$i,$t,ie,Xt,Ft):k.copyTexSubImage2D(Yt,Ot,qt,me,$t,ie,Xt,Ft);J.bindFramebuffer(k.READ_FRAMEBUFFER,null),J.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Cr?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(Yt,Ot,qt,me,on,Xt,Ft,Ht,Ie,Bn,Ne.data):H.isCompressedArrayTexture?k.compressedTexSubImage3D(Yt,Ot,qt,me,on,Xt,Ft,Ht,Ie,Ne.data):k.texSubImage3D(Yt,Ot,qt,me,on,Xt,Ft,Ht,Ie,Bn,Ne):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ot,qt,me,Xt,Ft,Ie,Bn,Ne.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ot,qt,me,Ne.width,Ne.height,Ie,Ne.data):k.texSubImage2D(k.TEXTURE_2D,Ot,qt,me,Xt,Ft,Ie,Bn,Ne);J.pixelStorei(k.UNPACK_ROW_LENGTH,Kn),J.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Se),J.pixelStorei(k.UNPACK_SKIP_PIXELS,Rr),J.pixelStorei(k.UNPACK_SKIP_ROWS,zn),J.pixelStorei(k.UNPACK_SKIP_IMAGES,lc),Ot===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&k.generateMipmap(Yt),J.unbindTexture()},this.initRenderTarget=function(R){it.get(R).__webglFramebuffer===void 0&&ct.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ct.setTextureCube(R,0):R.isData3DTexture?ct.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ct.setTexture2DArray(R,0):ct.setTexture2D(R,0),J.unbindTexture()},this.resetState=function(){F=0,B=0,$=null,J.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};function bx(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function vs(s,t,e=1){let n=bx(t),i=new Float32Array(s);for(let r=0;r<s;r++)i[r]=n()*2-1;for(let r=0;r<e;r++){let o=i.slice();for(let a=0;a<s;a++)i[a]=(o[(a+s-1)%s]+o[a]*2+o[(a+1)%s])/4}return i}function wa(s,t,e=!0){let n=new Uint8Array(s*s*4),i=[0,0];for(let o=0;o<s;o++)for(let a=0;a<s;a++){t((a+.5)/s,(o+.5)/s,a,o,i);let l=i[0],c=i[1],h=Math.sqrt(Math.max(.05,1-l*l-c*c)),f=(o*s+a)*4;n[f]=(l*.5+.5)*255,n[f+1]=(c*.5+.5)*255,n[f+2]=(h*.5+.5)*255,n[f+3]=255}let r=new ca(n,s,s,Ni);return r.wrapS=r.wrapT=e?mr:Dn,r.generateMipmaps=!0,r.minFilter=Li,r.magFilter=un,r.anisotropy=8,r.needsUpdate=!0,r}function wx(){let s={};{let e=vs(512,11,0),n=vs(512,12,2),i=vs(512*4,13,0);s.escovado=wa(512,(r,o,a,l,c)=>{c[0]=0,c[1]=(e[l]*.55+n[(l*3+(a>>6))%512]*.6+i[(l*4+(a>>4))%(512*4)]*.18)*.34})}{let e=vs(4096,21,0),n=vs(4096,22,3);s.circular=wa(1024,(i,r,o,a,l)=>{let c=i-.5,h=r-.5,f=Math.hypot(c,h)||1e-6,d=Math.min(4095,f*5200|0),u=(e[d]*.6+n[d]*.7)*.36;l[0]=c/f*u,l[1]=h/f*u},!1)}{let n=vs(3e3,31,0),i=vs(3e3,32,4);s.soleil=wa(1024,(r,o,a,l,c)=>{let h=r-.5,f=o-.5,d=Math.hypot(h,f)||1e-6,u=(Math.atan2(f,h)/(Math.PI*2)+1)%1*3e3|0,p=(n[u]*.5+i[u]*.9)*.4*Math.min(1,d*14);c[0]=-f/d*p,c[1]=h/d*p},!1)}{let e=vs(1024,41,0),n=vs(512,42,2);s.cotes=wa(512,(i,r,o,a,l)=>{let c=i*4%1,h=i*4|0,f=Math.sin(c*Math.PI)*.06,d=(r+f+h*.37)%1*512*2|0;l[0]=(c-.5)*.3+n[o]*.02,l[1]=e[d%(512*2)]*.16})}{let r=vs(256,51,0);s.perlage=wa(512,(o,a,l,c,h)=>{let f=-1,d=0,u=0;for(let m=-1;m<=5;m++)for(let g=-1;g<=5;g++){let y=(g+.5+(m&1)*.5)*.2,M=(m+.5)*.2,x=o-y,S=a-M;if(x-=Math.round(x),S-=Math.round(S),x*x+S*S<.164*.164){let b=(m+5)%5*5+(g+5)%5;b>f&&(f=b,d=x,u=S)}}let p=Math.hypot(d,u)||1e-6,_=r[Math.min(255,p/.164*26|0)]*.42*Math.min(1,p/.164*5);h[0]=d/p*_,h[1]=u/p*_})}{let e=bx(61);s.grao=wa(256,(n,i,r,o,a)=>{a[0]=(e()-.5)*.5,a[1]=(e()-.5)*.5})}return s}function mo(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,[e,e.getContext("2d")]}function go(s,t={}){let e=new Pl(s);return e.colorSpace=t.linear?rs:Ln,e.anisotropy=8,e.wrapS=t.wrapS??mr,e.wrapT=Dn,e}function Kp(s,t,e,n,i){let r=0;for(let a of t)r+=s.measureText(a).width+i;r-=i;let o=e-r/2;s.textAlign="left";for(let a of t)s.fillText(a,o,n),o+=s.measureText(a).width+i}function Tx(){let s={};{let[i,r]=mo(4096,192);r.fillStyle="#0d0e11",r.fillRect(0,0,4096,192);for(let o=0;o<300;o++){let a=o/300*4096,l=o%5===0,c=o%25===0;r.fillStyle=c?"#f2f3f5":l?"#c9ccd2":"#6d7178";let h=c?5:l?3:2,f=c?46:l?34:18;r.fillRect(a-h/2,12,h,f)}r.fillStyle="#0d0e11",r.fillRect(0,0,1,192),s.anel=go(i)}{let[i,r]=mo(4096,128);r.fillStyle="#08090b",r.fillRect(0,0,4096,128);for(let o=0;o<60;o++){let a=o/60*4096;r.fillStyle=o%5===0?"#e6e8ec":"#7c8088";let l=o%5===0?6:3;r.fillRect(a-l/2,34,l,o%5===0?70:44)}r.fillRect(4093,34,3,70),s.rehaut=go(i)}{let[i,r]=mo(4096,256);r.fillStyle="#ffffff",r.fillRect(0,0,4096,256),r.fillStyle="#1b1c1f",r.font="500 86px Cinzel",r.textBaseline="middle",Kp(r,"AETERNUM  \u2022  CALIBRE A\xB701  \u2022  18\u2009000 A/H  \u2022  A\xC7O 904L  \u2022  SAFIRA  \u2022  10 ATM  \u2022  N\xBA 001/100  \u2022  ",4096/2,256/2+4,17),s.fundo=go(i)}let t=(e,n,i,r,o=10,a="#fff")=>{let[l,c]=mo(i,r);return c.clearRect(0,0,i,r),c.fillStyle=a,c.font=n,c.textBaseline="middle",Kp(c,e,i/2,r/2+2,o),go(l,{wrapS:Dn})};s.marca=t("AETERNUM","500 120px Cinzel",1024,192,26),s.calibre=t("A\xB701","500 120px Cinzel",512,192,18),s.joias=t("VINTE E SETE RUBIS","600 54px Archivo",1024,96,14),s.ajuste=t("AJUSTADO EM CINCO POSI\xC7\xD5ES","600 54px Archivo",1280,96,14);{let[i,r]=mo(2048,160);r.clearRect(0,0,2048,160),r.fillStyle="#fff",r.font="500 84px Cinzel",r.textBaseline="middle",Kp(r,"AETERNUM  \u2022  OURO 22 QUILATES  \u2022  AUTOM\xC1TICO",2048/2,160/2+3,20),s.rotor=go(i,{wrapS:Dn})}{let[i,r]=mo(1024,64);r.fillStyle="#0b0c0e",r.fillRect(0,0,1024,64);for(let o=0;o<60;o++){let a=o/60*1024;r.fillStyle=o%5===0?"#f0f1f3":"#8a8e96";let l=o%5===0?5:2.5;r.fillRect(a-l/2,12,l,o%5===0?40:24)}r.fillRect(1024-2.5,12,2.5,40),s.segundos=go(i)}{let[i,r]=mo(256,1024);r.fillStyle="#0b0b0c",r.fillRect(0,0,256,1024);let o=r.createLinearGradient(0,0,256,0);o.addColorStop(0,"#000"),o.addColorStop(.12,"#16171a"),o.addColorStop(.5,"#1c1d21"),o.addColorStop(.88,"#16171a"),o.addColorStop(1,"#000"),r.fillStyle=o,r.fillRect(0,0,256,1024),r.fillStyle="#4a4d53";for(let l=0;l<40;l++){let c=l/40*1024+4;r.fillRect(24,c,3,15),r.fillRect(229,c,3,15)}let a=go(i);a.wrapT=mr,s.pulseira=a}return s}function Ex(s,t){let e=(r,o=1,a=o,l=1)=>{let c=r.clone();return c.repeat.set(o,a),c.needsUpdate=!0,{normalMap:c,normalScale:new Et(l,l)}},n=r=>new da(r),i={};return i.acoPolido=n({color:14474979,metalness:1,roughness:.06}),i.acoEscovado=n({color:13027791,metalness:1,roughness:.3,...e(s.escovado,10,1,.9),side:ke}),i.caixaPolida=n({color:14474979,metalness:1,roughness:.05,side:ke}),i.interno=n({color:789776,metalness:.7,roughness:.55,side:ke}),i.aco=n({color:14080221,metalness:1,roughness:.09}),i.ponteTopo=n({color:11054260,metalness:1,roughness:.3,...e(s.cotes,1/7.2,1/7.2,1)}),i.ponteTopo.normalMap.rotation=.42,i.ponteLado=n({color:15001322,metalness:1,roughness:.045}),i.platinaTopo=n({color:7304060,metalness:1,roughness:.3,...e(s.perlage,1/4.2,1/4.2,1)}),i.platinaLado=n({color:12567240,metalness:1,roughness:.08}),i.ouroTopo=n({color:16764032,metalness:1,roughness:.24,...e(s.circular,1,1,.8)}),i.ouroLado=n({color:16766353,metalness:1,roughness:.07}),i.ouro=n({color:16765066,metalness:1,roughness:.1}),i.tamborTopo=n({color:11449017,metalness:1,roughness:.26,...e(s.soleil,1,1,.9)}),i.rotorTopo=n({color:16237950,metalness:1,roughness:.25,...e(s.soleil,1,1,1)}),i.azul=n({color:1849008,metalness:1,roughness:.1}),i.silicio=n({color:5983200,metalness:1,roughness:.16}),i.mola=n({color:7571640,metalness:1,roughness:.14,side:ke}),i.rubi=new Gl({color:9964082,metalness:0,roughness:.04,clearcoat:1,clearcoatRoughness:.03,emissive:3801104,emissiveIntensity:.55,ior:1.76,specularIntensity:1}),i.fenda=n({color:328966,metalness:.4,roughness:.7}),i.anel=n({map:t.anel,metalness:.9,roughness:.38}),i.anelCorpo=n({color:1381914,metalness:1,roughness:.3}),i.rehaut=n({map:t.rehaut,metalness:.75,roughness:.3}),i.segundos=n({map:t.segundos,metalness:.85,roughness:.35}),i.lume=n({color:15199718,metalness:0,roughness:.62,emissive:5822207,emissiveIntensity:0}),i.gravOuro=n({map:t.marca,color:15976576,metalness:1,roughness:.2,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),i.fundoAnel=n({map:t.fundo,color:13685720,metalness:1,roughness:.24}),i.pulseira=n({map:t.pulseira,color:10132122,metalness:0,roughness:.7,...e(s.grao,6,24,.55)}),i.grav=(r,o=15976576)=>n({map:r,color:o,metalness:o===15976576?1:.5,roughness:.3,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),i}function Ax(s){return new hi({uniforms:{env:{value:s},envRot:{value:new te},forca:{value:1},apagado:{value:1}},vertexShader:`
      varying vec3 vN; varying vec3 vV;
      void main(){ vec4 wp = modelMatrix * vec4(position,1.0); vN = normalize(mat3(modelMatrix) * normal); vV = cameraPosition - wp.xyz; gl_Position = projectionMatrix * viewMatrix * wp; }`,fragmentShader:`
      uniform samplerCube env; uniform mat3 envRot; uniform float forca; uniform float apagado;
      varying vec3 vN; varying vec3 vV;
      void main(){
        vec3 n = normalize(vN); vec3 v = normalize(vV); if(!gl_FrontFacing) n = -n;
        float f = pow(1.0 - max(dot(n, v), 0.0), 4.0);
        vec3 r = envRot * reflect(-v, n);
        vec3 c = textureCube(env, r).rgb;
        c = c / (1.0 + c * 0.22);
        vec3 tint = mix(vec3(0.42, 0.56, 1.0), vec3(1.0), f);
        float k = (0.028 + 0.9 * f) * forca * apagado;
        gl_FragColor = vec4(c * tint * k, min(1.0, dot(c, vec3(0.33)) * k));
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,blending:_a,blendSrc:qi,blendDst:qi,blendSrcAlpha:qi,blendDstAlpha:qi,side:ke,toneMapped:!1})}function Cx(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new De;l.morphTargetsRelative=a;let c=0;for(let h=0;h<s.length;++h){let f=s[h],d=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,f=[];for(let d=0;d<s.length;++d){let u=s[d].index;for(let p=0;p<u.count;++p)f.push(u.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Rx(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let _=0;_<o[h].length;++_)u.push(o[h][_][d]);let p=Rx(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Rx(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new hn(o,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let d=0,u=h.count;d<u;d++)for(let p=0;p<e;p++){let _=h.getComponent(d,p);a.setComponent(d+f,p,_)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function Qp(s,t=Math.PI/3){let e=s.index?s.toNonIndexed():s,n=e.attributes.position,i=n.count,r;if(n.isBufferAttribute===!0&&n.itemSize===3&&n.normalized===!1)r=n.array;else{r=new Float64Array(i*3);for(let x=0;x<i;x++)r[3*x+0]=n.getX(x),r[3*x+1]=n.getY(x),r[3*x+2]=n.getZ(x)}let o=Math.cos(t),a=(1+1e-10)*100,l=i/3,c=new Float64Array(l*3);for(let x=0;x<l;x++){let S=9*x,b=r[S+0],v=r[S+1],w=r[S+2],P=r[S+3],E=r[S+4],D=r[S+5],L=r[S+6],N=r[S+7],C=r[S+8],O=L-P,F=N-E,B=C-D,$=b-P,G=v-E,I=w-D,q=F*I-B*G,dt=B*$-O*I,At=O*G-F*$,Y=1/(Math.sqrt(q*q+dt*dt+At*At)||1);c[3*x+0]=q*Y,c[3*x+1]=dt*Y,c[3*x+2]=At*Y}let h=new Int32Array(i),f=new Float64Array(i*3),d=1;for(;d<i*2;)d<<=1;let u=d-1,p=new Int32Array(d),_=0;for(let x=0;x<i;x++){let S=3*x,b=Math.trunc(r[S+0]*a),v=Math.trunc(r[S+1]*a),w=Math.trunc(r[S+2]*a),P=(Math.imul(b,73856093)^Math.imul(v,19349663)^Math.imul(w,83492791))&u;for(;;){let E=p[P];if(E===0){let L=3*_;f[L+0]=b,f[L+1]=v,f[L+2]=w,p[P]=_+1,h[x]=_++;break}let D=3*(E-1);if(f[D+0]===b&&f[D+1]===v&&f[D+2]===w){h[x]=E-1;break}P=P+1&u}}let m=new Int32Array(_+1);for(let x=0;x<i;x++)m[h[x]+1]++;for(let x=0;x<_;x++)m[x+1]+=m[x];let g=new Int32Array(i),y=m.slice(0,_);for(let x=0;x<l;x++){let S=3*x;g[y[h[S+0]]++]=x,g[y[h[S+1]]++]=x,g[y[h[S+2]]++]=x}let M=new Float32Array(i*3);for(let x=0;x<l;x++){let S=3*x,b=c[S+0],v=c[S+1],w=c[S+2];for(let P=0;P<3;P++){let E=S+P,D=h[E],L=0,N=0,C=0;for(let F=m[D],B=m[D+1];F<B;F++){let $=3*g[F],G=c[$+0],I=c[$+1],q=c[$+2];b*G+v*I+w*q>o&&(L+=G,N+=I,C+=q)}let O=1/(Math.sqrt(L*L+N*N+C*C)||1);M[3*E+0]=L*O,M[3*E+1]=N*O,M[3*E+2]=C*O}}return e.setAttribute("normal",new hn(M,3,!1)),e}var je=Math.PI*2,wr=(s,t)=>new Et(s,t);function LE(s,t,e={}){let{add:n=1,ded:i=1.3,thick:r=.5}=e,o=t*s/2,a=o+n*t,l=o-i*t,c=je/s,h=r*c/2,f=[[l,-h*1.3],[l+(o-l)*.6,-h*1.04],[o,-h],[o+(a-o)*.55,-h*.76],[o+(a-o)*.9,-h*.36],[a,0]],d=[];for(let u=0;u<s;u++){let p=u*c;for(let _=0;_<f.length;_++)d.push(wr(Math.cos(p+f[_][1])*f[_][0],Math.sin(p+f[_][1])*f[_][0]));for(let _=f.length-2;_>=0;_--)d.push(wr(Math.cos(p-f[_][1])*f[_][0],Math.sin(p-f[_][1])*f[_][0]))}return{pts:d,rp:o,ra:a,rf:l}}function ef(s,t,e,n,i=0){let r=[];for(let a=0;a<s;a++){let l=i+a*je/s,c=i+(a+1)*je/s,h=Math.asin(Math.min(.9,n/2/e)),f=Math.asin(Math.min(.9,n/2/t)),d=new ns,u=[];for(let _=0;_<=14;_++){let m=l+h+(c-l-2*h)*_/14;u.push(wr(Math.cos(m)*e,Math.sin(m)*e))}let p=6;for(let _=p;_>=0;_--){let m=l+f+(c-l-2*f)*_/p;u.push(wr(Math.cos(m)*t,Math.sin(m)*t))}d.setFromPoints(u.reverse()),d.closePath(),r.push(d)}return r}function Tr(s,t,e={}){let n=LE(s,t,e),i=new ci(n.pts);if(e.spokes){let r=n.rf-(e.rim??t*2.2);for(let o of ef(e.spokes,e.hub??r*.3,r,e.spokeW??r*.2,e.spokeRot??0))i.holes.push(o)}return Object.assign(i,{rp:n.rp,ra:n.ra,rf:n.rf})}function Lx(s=15,t=2.3,e=1.52){let n=[],i=je/s,r=[[e,-.3],[t-.34,0],[t-.2,-.11],[t-.045,-.13],[t,.25],[t-.2,.205],[t-.36,.15],[e,-.1]];for(let a=0;a<s;a++){let l=a*i;for(let[c,h]of r){let f=l+h/c;n.push(wr(Math.cos(f)*c,Math.sin(f)*c))}}let o=new ci(n);for(let a of ef(5,.42,e-.24,.2,.3))o.holes.push(a);return o}var ye={circle:(s,t,e,n,i)=>Math.hypot(s-e,t-n)-i,capsule:(s,t,e,n,i,r,o,a=o)=>{let l=s-e,c=t-n,h=i-e,f=r-n,d=Math.max(0,Math.min(1,(l*h+c*f)/(h*h+f*f)));return Math.hypot(l-h*d,c-f*d)-(o+(a-o)*d)},smin:(s,t,e)=>{let n=Math.max(e-Math.abs(s-t),0)/e;return Math.min(s,t)-n*n*e*.25},smax:(s,t,e)=>-ye.smin(-s,-t,e)};function DE(s,t,e,n,i,r){let o=Math.ceil((n-t)/r),a=Math.ceil((i-e)/r),l=o+1,c=a+1,h=new Float32Array(l*c);for(let y=0;y<c;y++)for(let M=0;M<l;M++){let x=M===0||y===0||M===l-1||y===c-1;h[y*l+M]=x?1:s(t+M*r,e+y*r)}let f=new Map,d=new Map,u=(y,M)=>(M*l+y)*2,p=(y,M)=>(M*l+y)*2+1,_=(y,M,x,S)=>{let b=h[M*l+y],v=h[S*l+x],w=b/(b-v);return[t+(y+(x-y)*w)*r,e+(M+(S-M)*w)*r]};for(let y=0;y<a;y++)for(let M=0;M<o;M++){let x=h[y*l+M]<0,S=h[y*l+M+1]<0,b=h[(y+1)*l+M+1]<0,v=h[(y+1)*l+M]<0,w=(x?1:0)|(S?2:0)|(b?4:0)|(v?8:0);if(w===0||w===15)continue;let P=u(M,y),E=p(M+1,y),D=u(M,y+1),L=p(M,y),N=O=>{d.has(O)||d.set(O,O===P?_(M,y,M+1,y):O===E?_(M+1,y,M+1,y+1):O===D?_(M,y+1,M+1,y+1):_(M,y,M,y+1))},C=(O,F)=>{N(O),N(F),f.set(O,F)};switch(w){case 1:C(P,L);break;case 2:C(E,P);break;case 4:C(D,E);break;case 8:C(L,D);break;case 3:C(E,L);break;case 6:C(D,P);break;case 12:C(L,E);break;case 9:C(P,D);break;case 14:C(L,P);break;case 13:C(P,E);break;case 11:C(E,D);break;case 7:C(D,L);break;case 5:C(P,L),C(D,E);break;case 10:C(E,P),C(L,D);break}}let m=[],g=new Set;for(let y of f.keys()){if(g.has(y))continue;let M=[],x=y,S=0;for(;!g.has(x)&&S++<1e6&&(g.add(x),M.push(d.get(x)),x=f.get(x),x!==void 0););M.length>5&&m.push(M)}return m}function Px(s){let t=0;for(let e=0,n=s.length;e<n;e++){let i=s[e],r=s[(e+1)%n];t+=i[0]*r[1]-r[0]*i[1]}return t/2}function NE(s,t){let e=!1;for(let n=0,i=t.length-1;n<t.length;i=n++){let r=t[n],o=t[i];r[1]>s[1]!=o[1]>s[1]&&s[0]<(o[0]-r[0])*(s[1]-r[1])/(o[1]-r[1])+r[0]&&(e=!e)}return e}function Ix(s,t){if(s.length<3)return s;let e=new Uint8Array(s.length);e[0]=e[s.length-1]=1;let n=[[0,s.length-1]];for(;n.length;){let[i,r]=n.pop(),o=0,a=-1,l=s[i][0],c=s[i][1],h=s[r][0]-l,f=s[r][1]-c,d=Math.hypot(h,f)||1e-9;for(let u=i+1;u<r;u++){let p=Math.abs((s[u][0]-l)*f-(s[u][1]-c)*h)/d;p>o&&(o=p,a=u)}o>t&&(e[a]=1,n.push([i,a],[a,r]))}return s.filter((i,r)=>e[r])}function FE(s,t){let e=s.length>>1,n=Ix(s.slice(0,e+1),t),i=Ix(s.slice(e).concat([s[0]]),t);return n.slice(0,-1).concat(i.slice(0,-1))}function nc(s,t,e=.07,n=.012){let i=DE(s,t[0],t[1],t[2],t[3],e).map(l=>FE(l,n)),r=[],o=[];for(let l of i)(Px(l)>0?r:o).push(l);let a=r.map(l=>({l,a:Px(l),s:new ci(l.map(c=>wr(c[0],c[1])))}));a.sort((l,c)=>l.a-c.a);for(let l of o){let c=a.find(h=>NE(l[0],h.l));c&&c.s.holes.push(new ns(l.map(h=>wr(h[0],h[1]))))}return a.map(l=>l.s)}function He(s,t,e=.06,n={}){let i=Math.min(e,t*.45),r=new kl(s,{depth:t-2*i,bevelEnabled:i>0,bevelThickness:i,bevelSize:i,bevelOffset:-i,bevelSegments:n.bevelSegments??1,curveSegments:n.curveSegments??28,steps:1});return r.translate(0,0,i),Qp(r,n.crease??.42),r}function Xs(s,t=1,e=.5,n=.5){let i=s.attributes.position,r=s.attributes.uv;for(let o=0;o<i.count;o++)r.setXY(o,i.getX(o)*t+e,i.getY(o)*t+n);return r.needsUpdate=!0,s}function vn(s,t=128,e=.42){let n=new Hl(s.map(([i,r])=>wr(i,r)),t);return n.rotateX(Math.PI/2),Qp(n,e)}function jp({r0:s,r1:t,turns:e,height:n,thick:i,seg:r=56,a0:o=0}){let a=Math.round(e*r),l=[],c=[],h=[],f=[],d=_=>{let m=_/a,g=o+m*e*je,y=s+(t-s)*m,M=Math.cos(g),x=Math.sin(g);return{t:m,cx:M,cy:x,ri:y-i/2,ro:y+i/2}},u=[_=>[[_.ro,0,_.cx,_.cy,0],[_.ro,n,_.cx,_.cy,0]],_=>[[_.ri,n,-_.cx,-_.cy,0],[_.ri,0,-_.cx,-_.cy,0]],_=>[[_.ro,n,0,0,1],[_.ri,n,0,0,1]],_=>[[_.ri,0,0,0,-1],[_.ro,0,0,0,-1]]];for(let _ of u){let m=l.length/3;for(let g=0;g<=a;g++){let y=d(g);for(let[M,x,S,b,v]of _(y))l.push(y.cx*M,y.cy*M,x),c.push(S,b,v),h.push(y.t)}for(let g=0;g<a;g++){let y=m+g*2;f.push(y,y+2,y+1,y+1,y+2,y+3)}}let p=new De;return p.setAttribute("position",new fe(l,3)),p.setAttribute("normal",new fe(c,3)),p.setAttribute("aT",new fe(h,1)),p.setIndex(f),p}function Dx(s,t,e){let n=new ci,i=-s/2,r=-t/2;return n.moveTo(i+e,r),n.lineTo(i+s-e,r),n.absarc(i+s-e,r+e,e,-Math.PI/2,0),n.lineTo(i+s,r+t-e),n.absarc(i+s-e,r+t-e,e,0,Math.PI/2),n.lineTo(i+e,r+t),n.absarc(i+e,r+t-e,e,Math.PI/2,Math.PI),n.lineTo(i,r+e),n.absarc(i+e,r+e,e,Math.PI,Math.PI*1.5),n}function Ta(s,t,e=96){let n=new ci;n.absarc(0,0,s,0,je,!1);let i=new ns;return i.absarc(0,0,t,0,je,!0),n.holes.push(i),n}function Ea(s){let t=new ci;return t.absarc(0,0,s,0,je,!1),t}function _o(s,t,e=0,n=0,i=180){let r=[],o=[],a=[];for(let c=0;c<=i;c++){let h=c/i,f=Math.PI/2-h*je;r.push(Math.cos(f)*s,Math.sin(f)*s,e,Math.cos(f)*t,Math.sin(f)*t,n),o.push(h,0,h,1)}for(let c=0;c<i;c++){let h=c*2;a.push(h,h+2,h+1,h+2,h+3,h+1)}let l=new De;return l.setAttribute("position",new fe(r,3)),l.setAttribute("uv",new fe(o,2)),l.setIndex(a),l.computeVertexNormals(),l}var yn=Math.PI/180,En=(s,t)=>[Math.cos(t*yn)*s,Math.sin(t*yn)*s],tm=(s,t)=>[s[0]+t[0],s[1]+t[1]],Te=(()=>{let s=[0,0],t=[0,-7.6],e=40,n=2.3,i=n/Math.cos(30*yn),r=tm(t,En(3.3,e)),o=tm(r,En(i,e)),a=.14,l=.115,c=.1,h=.085,f=tm(o,En(h*77/2,70)),d=l*72/2,u=c*68/2,p=Math.hypot(f[0],f[1]),_=Math.atan2(f[1],f[0]),m=Math.acos((d*d+p*p-u*u)/(2*d*p)),g=[Math.cos(_+m)*d,Math.sin(_+m)*d],y=En(a*90/2,118),M=En(.1*48/2,200),x={b1:En(11.6,150),b2:En(11.6,86),t1:En(11.6,55),t2:En(11.6,8),p1:[8.6,-4.3],l:[-8.9,-7.6],r:[8.9,-7.6]},S=Math.atan2(x.b2[1]-y[1],x.b2[0]-y[0]),b=[y[0]+Math.cos(S)*3.85,y[1]+Math.sin(S)*3.85];return{C:s,BAL:t,P:r,E:o,F:f,T:g,B:y,MW:M,CW:b,feet:x,m1:a,m2:l,m3:c,m4:h,R_ESC:n,dirEsc:e,AMP:255*yn,PIN:.75,FORK:2.55,PHI:7.5*yn}})(),xo=(s,t,e,n,i)=>{let r=Math.atan2(e[1]-t[1],e[0]-t[0]);return r+Math.PI+Math.PI/i-(s-r)*n/i};function Nx(s,t=0){let e=Math.round(s),i=Math.max(0,Math.min(1,(s-e)/.07+.5));i=i*i*(3-2*i);let r=t+12*yn*(e-.5+i),o=xo(r,Te.E,Te.F,7,70),a=xo(o,Te.F,Te.T,8,60),l=xo(a,Te.T,Te.C,8,64),c=xo(l,Te.C,Te.B,10,80);return{thE:r,thF:o,thT:a,thC:l,thB:c}}async function Fx(s,t,e=async()=>{}){let n={},i=(mt,J)=>{let ft=new en;return ft.name=mt,ft.userData.ex=J,n[mt]=ft,ft},r=(mt,J,ft,it=0,ct=0,A=0)=>{let T=new nn(mt,J);return T.position.set(it,ct,A),T.castShadow=T.receiveShadow=!0,ft.add(T),T},o=(mt,J)=>{let ft=new en;return ft.position.set(J[0],J[1],0),mt.add(ft),ft},a=(mt,J,ft=24)=>new Gs(mt,mt,J,ft).rotateX(Math.PI/2).translate(0,0,J/2),l=7,c=()=>(l=l*16807%2147483647,l/2147483647),h=vn([[0,0],[.47,0],[.47,.1],[.37,.17],[0,.17]],28),f=new Ci(.8,.1,.05),d=(mt,J,ft,it,ct=1,A=s.azul,T=!1)=>{let z=new en;return z.position.set(J,ft,it),z.scale.setScalar(ct),r(h,A,z),r(f,s.fenda,z,0,0,.152).castShadow=!1,z.rotation.set(T?Math.PI:0,0,c()*Math.PI),mt.add(z),z},u=vn([[.3,-.04],[.6,-.04],[.6,.03],[.52,.09],[.35,.09],[.3,.03]],32),p=new _r(.33,22,10,0,je,0,Math.PI/2).rotateX(Math.PI/2).scale(1,1,.42).translate(0,0,0),_=new so(.07,12),m=(mt,J,ft,it,ct=1,A=!1,T=!0)=>{let z=new en;return z.position.set(J,ft,it),z.scale.setScalar(ct),A&&(z.rotation.x=Math.PI),T&&r(u,s.ouro,z),r(p,s.rubi,z,0,0,.02),r(_,s.fenda,z,0,0,.165).castShadow=!1,mt.add(z),z},g=(mt,J,ft,it,ct,A={})=>{let T=Tr(it,ft,{spokes:A.spokes??5,hub:A.hub,rim:A.rim,spokeW:A.spokeW,spokeRot:.2,thick:A.tooth??.5}),z=Xs(He(T,ct,A.bevel??.04),1/(2*T.ra));return r(z,A.mat??[s.ouroTopo,s.ouroLado],mt,0,0,J)},y=(mt,J,ft,it,ct)=>r(He(Tr(it,ft,{thick:.44,add:.95,ded:1.15}),ct,.03),s.aco,mt,0,0,J),M=(mt,J,ft,it,ct)=>new nn(He(nc(mt,J),ft,it),ct),x=(mt,...J)=>J.reduce((ft,it)=>ye.smin(ft,it,mt)),S=(mt,J,ft,it,ct,A)=>ye.capsule(mt,J,ft[0],ft[1],it[0],it[1],ct,A??ct),b=(mt,J,ft,it)=>ye.circle(mt,J,ft[0],ft[1],it),{C:v,BAL:w,P,E,F:D,T:L,B:N,MW:C,CW:O,feet:F}=Te,B=i("platina",[0,0,11]);{let J=M((ct,A)=>{let T=Math.abs(Math.hypot(ct,A)-13.75)-1.15,z=x(.9,T,S(ct,A,v,En(13,118),.8,.62),b(ct,A,N,1.75),b(ct,A,v,1.95),S(ct,A,v,En(13,29),.7,.6),b(ct,A,L,1.25),b(ct,A,D,1.35),S(ct,A,L,D,.5),S(ct,A,D,En(13,-7),.6),S(ct,A,D,E,.45),b(ct,A,E,.95),S(ct,A,E,P,.4),b(ct,A,P,.8),b(ct,A,w,1.15),S(ct,A,w,En(13,-90),.62),S(ct,A,P,w,.36),S(ct,A,v,En(13,200),.62),b(ct,A,C,.95));for(let ut in F){let st=F[ut],xt=Math.atan2(st[1],st[0])/yn;z=ye.smin(z,ye.smin(b(ct,A,st,1.3),S(ct,A,st,En(13,xt),.62),.5),.9)}return z},[-15.6,-15.6,15.6,15.6],1.2,.13,[s.platinaTopo,s.platinaLado]);J.position.z=-1.2,J.castShadow=J.receiveShadow=!0,B.add(J);for(let ct of[L,D,E,P])m(B,ct[0],ct[1],-1.2,.85,!0);m(B,w[0],w[1],-1.2,1.25,!0);for(let ct of[35,155,275]){let A=En(13.7,ct);d(B,A[0],A[1],-1.2,1.15,s.azul,!0)}for(let[ct,A]of[["b1",2.9],["b2",2.9],["t1",2.9],["t2",2.9],["p1",1.9],["l",3.8],["r",3.8]])r(a(.82,A,28),s.aco,B,F[ct][0],F[ct][1],0);let ft=_o(13,14.5,0,0,120);ft.rotateY(Math.PI),ft.rotateZ(Math.PI);let it=r(ft,s.grav(t.ajuste),B,0,0,-1.205);it.castShadow=!1,it.material.side=ke,it.material.map.repeat.set(3.2,1),it.material.map.offset.set(-1.1,0),it.material.map.wrapS=Dn}await e();let $=i("tambor",[0,0,17]),G=o($,N);{let mt=Tr(80,Te.m1,{});r(Xs(He(mt,.3,.04),1/(2*mt.ra)),[s.tamborTopo,s.ponteLado],G,0,0,.35),r(He(Ta(5.22,4.95),1.4,.04),s.platinaLado,G,0,0,.2),r(He(Ea(5.2),.08,0),s.interno,G,0,0,.2);let J=Ea(5.22);for(let ft of ef(5,1.5,4.3,1.05,.4))J.holes.push(ft);r(Xs(He(J,.16,.05),1/10.44),[s.tamborTopo,s.ponteLado],G,0,0,1.44),r(jp({r0:1.2,r1:4.8,turns:11,height:.95,thick:.075}),s.mola,G,0,0,.36),r(a(.95,2.7,28),s.aco,G,0,0,.2)}await e();let I=i("trem",[0,0,26]),q=o(I,v),dt=o(I,L),At=o(I,D);g(q,1.85,Te.m2,64,.22,{hub:.85,spokeW:.5}),y(q,.3,Te.m1,10,.6),r(a(.3,3.5),s.aco,q),g(dt,2.4,Te.m3,60,.2,{hub:.6,spokeW:.38}),y(dt,1.74,Te.m2,8,.45),r(a(.16,2.95),s.aco,dt),g(At,1.05,Te.m4,70,.2,{hub:.6,spokeW:.36}),y(At,2.28,Te.m3,8,.45),r(a(.13,3.78),s.aco,At);let Y=new en;At.add(Y);{let J=M((ft,it)=>x(.1,ye.circle(ft,it,0,0,.3),ye.capsule(ft,it,0,0,0,2.25,.085,.03),ye.capsule(ft,it,0,0,0,-.8,.1,.16)),[-.6,-1.2,.6,2.5],.09,.02,s.azul);J.position.z=3.7,J.castShadow=!0,Y.add(J)}await e();let ht=i("escape",[0,0,21]),bt=o(ht,E),It=o(ht,P);r(He(Lx(15,Te.R_ESC),.16,.03),s.silicio,bt,0,0,1.5),y(bt,1,Te.m4,7,.36),r(a(.1,1.95),s.aco,bt);{let mt=-(Te.R_ESC/Math.cos(30*yn))+Te.R_ESC*Math.cos(30*yn),J=Te.R_ESC*Math.sin(30*yn),it=M((A,T)=>{let z=x(.16,ye.circle(A,T,0,0,.32),ye.capsule(A,T,0,0,mt,J,.2,.17),ye.capsule(A,T,0,0,mt,-J,.2,.17),ye.capsule(A,T,0,0,2.3,0,.2,.13),ye.capsule(A,T,2.3,0,2.74,.24,.1,.07),ye.capsule(A,T,2.3,0,2.74,-.24,.1,.07));return Math.max(z,-ye.capsule(A,T,2.52,0,3,0,.125))},[-1.6,-1.8,3.2,1.8],.14,.03,s.aco);it.position.z=1.5,it.castShadow=!0,It.add(it);let ct=new Ci(.56,.2,.24);for(let A of[1,-1]){let T=r(ct,s.rubi,It,mt-.1,A*(J-.03),1.57);T.rotation.z=Math.atan2(-A*J,-(Te.R_ESC*Math.cos(30*yn)))+A*.2}r(a(.09,1.95),s.aco,It)}{let J=M((ft,it)=>x(.4,b(ft,it,E,.8),b(ft,it,P,.7),S(ft,it,E,P,.42),S(ft,it,E,F.p1,.42,.55),b(ft,it,F.p1,1.05)),[0,-8,11,-1],.4,.09,[s.ponteTopo,s.ponteLado]);J.position.z=1.9,J.castShadow=J.receiveShadow=!0,ht.add(J),m(ht,E[0],E[1],2.3,.72),m(ht,P[0],P[1],2.3,.66),d(ht,F.p1[0],F.p1[1],2.3,1)}await e();let _t=i("balanco",[0,0,41]),Dt=o(_t,w);{let mt=new ci;mt.absarc(0,0,5,0,je,!1);let J=4.42,ft=.3,it=Math.asin(ft/J);for(let T of[1,-1]){let z=new ns,ut=[];for(let st=0;st<=40;st++){let xt=it+(Math.PI-2*it)*st/40;ut.push(new Et(Math.cos(xt)*J,T*Math.sin(xt)*J))}T===1&&ut.reverse(),z.setFromPoints(ut),z.closePath(),mt.holes.push(z)}let ct=r(Xs(He(mt,.5,.1,{curveSegments:64}),1/10),[s.ouroTopo,s.ouroLado],Dt,0,0,2.6);ct.rotation.z=55*yn,r(He(Ea(.82),.62,.08),s.ouroLado,Dt,0,0,2.54);let A=new Gs(.2,.2,.34,14).rotateZ(Math.PI/2);for(let T=0;T<12;T++){let z=T/12*je+55*yn+je/24,ut=r(A,s.ouro,Dt,Math.cos(z)*5.14,Math.sin(z)*5.14,2.85);ut.rotation.z=z,T%3===0&&ut.scale.set(1.25,1.3,1.3)}r(a(.13,3.7),s.aco,Dt,0,0,.1),r(He(Ea(.92),.14,.03),s.aco,Dt,0,0,1.42),r(a(.11,.44,14),s.rubi,Dt,Te.PIN,0,1.3),r(He(Ta(.44,.2),.26,.04),s.ouro,Dt,0,0,3.2)}let re=s.azul.clone();re.side=ke;let Bt={value:0};re.onBeforeCompile=mt=>{mt.uniforms.uAng=Bt,mt.vertexShader=`attribute float aT; uniform float uAng;
mat2 hrot(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
`+mt.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal.xy = hrot(uAng * (1.0 - aT)) * objectNormal.xy;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.xy = hrot(uAng * (1.0 - aT)) * transformed.xy * (1.0 - 0.013 * uAng * sin(3.14159 * aT));`)};{let mt=r(jp({r0:.44,r1:3.5,turns:12.5,height:.2,thick:.05,seg:64}),re,_t,w[0],w[1],3.24);mt.castShadow=!1,mt.frustumCulled=!1,r(new Ci(.34,.34,.62),s.ouro,_t,w[0]-3.5,w[1],3.5)}await e();let Gt=i("ponteBal",[0,0,47]);{let J=M((T,z)=>x(.7,S(T,z,F.l,F.r,.78),b(T,z,w,1.5),b(T,z,F.l,1.3),b(T,z,F.r,1.3)),[-11,-10,11,-5],.6,.14,[s.ponteTopo,s.ponteLado]);J.position.z=3.8,J.castShadow=J.receiveShadow=!0,Gt.add(J),m(Gt,w[0],w[1],4.4,1.5),d(Gt,F.l[0],F.l[1],4.4,1.3),d(Gt,F.r[0],F.r[1],4.4,1.3);let ft=r(new Xi(4.3,.8),s.grav(t.marca,791088),Gt,-4.55,w[1],4.404);ft.castShadow=!1;let it=r(new Xi(1.75,.66),s.grav(t.calibre,791088),Gt,4.3,w[1],4.404);it.castShadow=!1;let ct=(T,z)=>x(.2,ye.circle(T,z,0,0,.95),ye.capsule(T,z,0,0,0,2.6,.3,.12)),A=M((T,z)=>Math.max(ct(T,z),-ye.circle(T,z,0,0,.66)),[-1.2,-1.2,1.2,3],.12,.03,s.aco);A.position.set(w[0],w[1],4.4),A.rotation.z=62*yn,A.castShadow=!0,Gt.add(A)}await e();let Rt=i("pontes",[0,0,34]),tt=o(Rt,N),gt=o(Rt,O),pt=o(Rt,C),V=o(Rt,v),nt=o(Rt,v);{let J=M((A,T)=>Math.max(x(.6,b(A,T,N,1.6),b(A,T,v,1.5),S(A,T,N,v,.66),b(A,T,C,.8),S(A,T,v,C,.52),S(A,T,N,F.b1,.66,.72),S(A,T,N,F.b2,.66,.72),b(A,T,F.b1,1.22),b(A,T,F.b2,1.22)),-b(A,T,v,.72)),[-12.5,-3,3.5,13.5],.6,.13,[s.ponteTopo,s.ponteLado]);J.position.z=2.9,J.castShadow=J.receiveShadow=!0,Rt.add(J),d(Rt,F.b1[0],F.b1[1],3.5,1.2),d(Rt,F.b2[0],F.b2[1],3.5,1.2);let ft=r(new Xi(4.5,.42),s.grav(t.joias,791088),Rt,(N[0]+F.b1[0])/2-.6,(N[1]+F.b1[1])/2,3.504);ft.rotation.z=Math.atan2(F.b1[1]-N[1],F.b1[0]-N[0])+Math.PI,ft.castShadow=!1;let it=Tr(46,.11,{thick:.56,add:.85,ded:1.1});r(Xs(He(it,.22,.045),1/(2*it.ra)),[s.tamborTopo,s.ponteLado],tt,0,0,3.52),d(tt,0,0,3.74,1.7,s.acoPolido);let ct=Tr(24,.11,{thick:.56,add:.85,ded:1.1});r(Xs(He(ct,.22,.045),1/(2*ct.ra)),[s.tamborTopo,s.ponteLado],gt,0,0,3.52),d(gt,0,0,3.74,1.15,s.azul)}{let J=M((ft,it)=>Math.max(x(.55,b(ft,it,L,1.15),b(ft,it,D,1.3),S(ft,it,L,D,.56),S(ft,it,L,F.t1,.56,.7),S(ft,it,D,F.t2,.56,.7),b(ft,it,F.t1,1.22),b(ft,it,F.t2,1.22)),-b(ft,it,D,.28)),[1,-3.5,13.5,11.5],.6,.13,[s.ponteTopo,s.ponteLado]);J.position.z=2.9,J.castShadow=J.receiveShadow=!0,Rt.add(J),m(Rt,L[0],L[1],3.5,1),d(Rt,F.t1[0],F.t1[1],3.5,1.2),d(Rt,F.t2[0],F.t2[1],3.5,1.2),r(He(Ta(2.62,1.86),.1,.03),s.anelCorpo,Rt,D[0],D[1],3.5),r(_o(1.9,2.58),s.segundos,Rt,D[0],D[1],3.603).castShadow=!1,r(vn([[.3,0],[.5,0],[.5,.06],[.42,.1],[.3,.1]],24),s.ouro,Rt,D[0],D[1],3.5)}g(pt,3.55,.1,36,.14,{spokes:4,hub:.5,spokeW:.3,bevel:.03}),y(pt,3.69,.096,10,.34),r(a(.14,.6),s.aco,pt,0,0,3.5),g(V,3.9,.096,40,.14,{spokes:4,hub:.75,spokeW:.32,bevel:.03}),r(a(.56,.9,28),s.aco,V,0,0,3.9),y(nt,3.52,.1,12,.33),r(a(.36,1.75,24),s.aco,nt,0,0,3.5),await e();let Lt=i("rotor",[0,0,-12]),Mt=o(Lt,v);{let mt=(X,Q,vt,U,rt,et=.5)=>{let Tt=Math.hypot(X,Q),yt=Math.abs(Math.atan2(Q,X));return ye.smax(Math.abs(Tt-(vt+U)/2)-(U-vt)/2,(yt-rt*yn)*Tt,et)},ft=M((X,Q)=>x(1.1,ye.circle(X,Q,0,0,2.2),ye.capsule(X,Q,0,0,...En(10.4,58),.9,.75),ye.capsule(X,Q,0,0,...En(10.4,-58),.9,.75),ye.capsule(X,Q,0,0,10.4,0,.9,.75),mt(X,Q,9.9,11.2,96,.3)),[-4,-12.5,12.5,12.5],.4,.1,[s.rotorTopo,s.ouroLado]);Xs(ft.geometry,1/29),ft.position.z=-2.05,ft.castShadow=ft.receiveShadow=!0,Mt.add(ft);let it=M((X,Q)=>mt(X,Q,10.6,14.45,97,.7),[-4,-15,15,15],1.25,.17,[s.rotorTopo,s.ouroLado]);Xs(it.geometry,1/29),it.position.z=-2.9,it.castShadow=it.receiveShadow=!0,Mt.add(it),r(He(Ea(1.55),.72,.1),s.aco,Mt,0,0,-2.36);let ct=new _r(.17,12,8);for(let X=0;X<7;X++){let Q=X/7*je;r(ct,s.rubi,Mt,Math.cos(Q)*1.05,Math.sin(Q)*1.05,-2.37)}d(Mt,0,0,-2.36,1.25,s.azul,!0);let A=[],T=[],z=[],ut=90,st=74*yn;for(let X=0;X<=ut;X++){let Q=X/ut,vt=st-Q*2*st;A.push(Math.cos(vt)*11.75,Math.sin(vt)*11.75,0,Math.cos(vt)*13.35,Math.sin(vt)*13.35,0),T.push(Q,0,Q,1)}for(let X=0;X<ut;X++){let Q=X*2;z.push(Q,Q+1,Q+2,Q+2,Q+1,Q+3)}let xt=new De;xt.setAttribute("position",new fe(A,3)),xt.setAttribute("uv",new fe(T,2)),xt.setIndex(z),xt.computeVertexNormals();let wt=s.grav(t.rotor,4862996);wt.side=ke,wt.roughness=.5,r(xt,wt,Mt,0,0,-2.906).castShadow=!1}let Ut=4.2*yn,Jt=Nx(0,Ut);Y.rotation.z=-Jt.thF;let Zt=(Te.dirEsc+180)*yn,k=Te.dirEsc*yn,ee={theta:0};function Kt(mt,J,ft,it){let ct=Te.AMP*Math.sin(Math.PI*mt);ee.theta=ct,Dt.rotation.z=k+ct,Bt.value=ct,It.rotation.z=Zt+Math.max(-Te.PHI,Math.min(Te.PHI,-(Te.PIN/Te.FORK)*ct));let A=Nx(mt,Ut);bt.rotation.z=A.thE,At.rotation.z=A.thF,dt.rotation.z=A.thT,q.rotation.z=A.thC,G.rotation.z=A.thB;let T=Math.PI/2-je*J;nt.rotation.z=T;let z=xo(T,v,C,12,36);pt.rotation.z=z,V.rotation.z=xo(z,C,v,10,40),Mt.rotation.z=ft,tt.rotation.z=it,gt.rotation.z=xo(it,N,O,46,24)}return{parts:n,update:Kt,st:ee}}var Z2=Math.PI/180;function Ux(s,t,e){let n={},i=(E,D)=>{let L=new en;return L.name=E,L.userData.ex=D,n[E]=L,L},r=(E,D,L,N=0,C=0,O=0)=>{let F=new nn(E,D);return F.position.set(N,C,O),F.castShadow=F.receiveShadow=!0,L.add(F),F},o=(E,...D)=>D.reduce((L,N)=>ye.smin(L,N,E)),a=i("caixa",[0,0,0]);r(vn([[16.2,-3.65],[18.6,-3.65]],160),s.acoEscovado,a),r(vn([[18.6,-3.65],[19.62,-3.28],[20,-2.4]],160),s.caixaPolida,a),r(vn([[20,-2.4],[20,3.62]],160),s.acoEscovado,a),r(vn([[20,3.62],[19.72,4.42],[18.72,5]],160),s.caixaPolida,a),r(vn([[18.72,5],[15.9,5]],160),s.acoEscovado,a),r(vn([[15,-3.6],[15,4.2]],96),s.interno,a).castShadow=!1;let l=[s.caixaPolida,s.acoEscovado],c=new ve().makeBasis(new W(0,1,0),new W(0,0,1),new W(1,0,0));for(let E of[1,-1])for(let D of[10.3,-13.8]){let L=[[14.5,4.35],[18.7,4.42],[21.7,3.35],[23.95,.95],[24.95,-1.9],[24.65,-3.45],[23.3,-3.72],[21.4,-3.35],[14.5,-3.3]].map(([O,F])=>new Et(O*E,F)),N=new ci;E<0&&(L=L.reverse()),N.moveTo(L[0].x,L[0].y),N.splineThru(L.slice(1)),N.closePath();let C=He(N,3.5,.24,{curveSegments:40});C.applyMatrix4(c),C.translate(D,0,0),r(C,l,a)}for(let E of[1,-1])r(new Gs(.5,.5,20.6,16).rotateZ(Math.PI/2),s.caixaPolida,a,0,22.4*E,-1.3);let h=i("coroa",[10,0,0]);{let E=Tr(40,.165,{thick:.52,add:.55,ded:.75}),D=He(E,3.1,.32,{bevelSegments:2});D.rotateY(Math.PI/2),r(D,s.caixaPolida,h,20.75,0,.6),r(new Gs(2.05,2.05,1.3,40).rotateZ(Math.PI/2),s.acoEscovado,h,20.3,0,.6);let L=vn([[0,0],[2.6,0],[2.6,.12],[2.2,.3],[0,.42]],48);L.rotateY(Math.PI/2),r(L,s.caixaPolida,h,23.85,0,.6)}let f=E=>{let D=[[20.2,-.75],[23.2,-1.5],[26.9,-4.2],[29.8,-9.6],[31.2,-17],[31.5,-25.5],[31,-34]].map(([G,I])=>new W(0,G*E,I)),L=new ua(D,!1,"catmullrom",.5),N=70,C=28,O=[],F=[],B=[];for(let G=0;G<=N;G++){let I=G/N,q=L.getPointAt(I),dt=L.getTangentAt(I),At=new W(0,-dt.z,dt.y).multiplyScalar(E).normalize(),Y=Math.min(1,(1-I)*9),ht=(19.6-2.4*Math.min(1,I*1.6))*(.55+.45*Math.sqrt(Y)),bt=3.3-1.3*Math.min(1,I*2.2);for(let It=0;It<=C;It++){let _t=It/C*je,Dt=Math.cos(_t),re=Math.sin(_t),Bt=ht/2*Math.sign(Dt)*Math.pow(Math.abs(Dt),.32),Gt=bt/2*Math.sign(re)*Math.pow(Math.abs(re),.6);O.push(Bt,q.y+At.y*Gt,q.z+At.z*Gt),F.push(Bt/ht+.5,I*5.2)}}for(let G=0;G<N;G++)for(let I=0;I<C;I++){let q=G*(C+1)+I,dt=q+C+1;E>0?B.push(q,q+1,dt,dt,q+1,dt+1):B.push(q,dt,q+1,dt,dt+1,q+1)}let $=new De;return $.setAttribute("position",new fe(O,3)),$.setAttribute("uv",new fe(F,2)),$.setIndex(B),$.computeVertexNormals(),$},d=i("pulseiraA",[0,12,0]),u=r(f(1),s.pulseira,d);u.material.side=ke;let p=i("pulseiraB",[0,-12,0]);r(f(-1),s.pulseira,p);let _=i("fundo",[0,0,-24]);r(vn([[14,-4],[14,-4.45],[18.3,-4.45],[19.3,-3.8],[19.3,-3.55]],160),s.caixaPolida,_);{let E=_o(14.35,16.7,0,0,200);E.rotateY(Math.PI),r(E,s.fundoAnel,_,0,0,-4.455).castShadow=!1}{let E=vn([[0,0],[.62,0],[.62,.1],[.5,.16],[0,.16]],24),D=new Ci(1.05,.13,.05);for(let L=0;L<6;L++){let N=L/6*je+.26,C=new en;C.position.set(Math.cos(N)*17.5,Math.sin(N)*17.5,-4.45),C.rotation.set(Math.PI,0,L*1.3),r(E,s.acoPolido,C),r(D,s.fenda,C,0,0,.14).castShadow=!1,_.add(C)}}let m=r(new so(14,96),e,_,0,0,-4.15);m.castShadow=m.receiveShadow=!1,m.renderOrder=5;let g=i("anel",[0,0,56]);r(He(Ta(14.98,12.85),.28,.08,{curveSegments:96}),[s.anelCorpo,s.ponteLado],g,0,0,3.92),r(_o(12.96,14.92,0,0,240),s.anel,g,0,0,4.203).castShadow=!1,r(_o(14.95,15.72,0,1.32,240),s.rehaut,g,0,0,4.2).castShadow=!1;{let E=He(Dx(.6,1.62,.07),.36,.09),D=new Ci(.28,1.14,.05),L=(N,C)=>{let O=new en;O.rotation.z=N-Math.PI/2;let F=13.74;O.position.set(Math.cos(N)*F,Math.sin(N)*F,4.2),r(E,s.acoPolido,O,C,0,0),r(D,s.lume,O,C,0,.365).castShadow=!1,g.add(O)};for(let N=0;N<12;N++){let C=Math.PI/2-N/12*je;N===0?(L(C,-.42),L(C,.42)):L(C,0)}}let y=i("ponteiros",[0,0,64]),M=(E,D,L,N)=>{let C=($,G)=>o(.3,ye.circle($,G,0,0,.84),ye.capsule($,G,0,-1.9,0,.6*E,D,L),ye.capsule($,G,0,.6*E,0,E-.06,L,.05)),O=($,G)=>o(.1,ye.capsule($,G,0,.24*E,0,.59*E,.1,L-.25),ye.capsule($,G,0,.59*E,0,.84*E,L-.25,.04)),F=new en;F.position.z=N;let B=[-1.2,-2.5,1.2,E+.3];return r(He(nc(($,G)=>Math.max(C($,G),-O($,G)),B,.045,.008),.17,.05),s.acoPolido,F),r(He(nc(($,G)=>O($,G)-.03,B,.045,.008),.1,0),s.lume,F,0,0,.035).castShadow=!1,y.add(F),F},x=M(8.3,.36,.68,4.74),S=M(12.55,.31,.53,5.04);r(vn([[0,0],[.62,0],[.62,.16],[.42,.3],[0,.34]],32),s.acoPolido,y,0,0,5.21);let b=i("cristal",[0,0,74]);r(vn([[18.76,5],[18.76,5.3],[18.12,5.98]],160),s.caixaPolida,b),r(vn([[18.12,5.98],[16.32,6.3]],160),s.acoEscovado,b),r(vn([[16.32,6.3],[15.76,5.5]],160),s.caixaPolida,b);let v=[];for(let E=0;E<=26;E++){let D=15.76*E/26;v.push([D,5.62+1.5*(1-Math.pow(D/15.76,2.3))])}v.push([15.76,5.45]);let w=r(vn(v,120,3),e,b);return w.castShadow=w.receiveShadow=!1,w.renderOrder=6,{parts:n,update:E=>{x.rotation.z=-je*E/12,S.rotation.z=-je*E}}}var em=["position","normal","uv"];function UE(s){for(let t of Object.keys(s.attributes))em.includes(t)||s.deleteAttribute(t);if(s.attributes.normal||s.computeVertexNormals(),s.attributes.uv||s.setAttribute("uv",new hn(new Float32Array(s.attributes.position.count*2),2)),!s.index){let t=s.attributes.position.count,e=t>65535?new Uint32Array(t):new Uint16Array(t);for(let n=0;n<t;n++)e[n]=n;s.setIndex(new hn(e,1))}return s.clearGroups(),s.morphAttributes={},s}function OE(s,t,e){let n=new De;if(s.index){for(let i of em)s.attributes[i]&&n.setAttribute(i,s.attributes[i].clone());n.setIndex(Array.from(s.index.array.slice(t,t+e)))}else for(let i of em){let r=s.attributes[i];r&&n.setAttribute(i,new hn(r.array.slice(t*r.itemSize,(t+e)*r.itemSize),r.itemSize))}return n}function Ox(s,t){let e=[];for(let l in s)s[l].traverse(c=>e.push(c));t(0);let n=e.map(l=>(l.updateMatrix(),l.matrix.clone()));t(1);let i=new Set;e.forEach((l,c)=>{l.updateMatrix(),l.matrix.equals(n[c])||i.add(l)});let r=0,o=0,a=new ve;for(let l in s){let c=s[l];c.updateMatrixWorld(!0);let h=[];c.traverse(u=>{if(!u.isMesh||u===c||i.has(u)||u.children.length||u.userData.solto)return;let p=Array.isArray(u.material)?u.material:[u.material];if(p.some(g=>!g.isMeshStandardMaterial||g.transparent||g.userData.solto)||u.geometry.attributes.aT)return;let _=u.parent;for(;_!==c&&!i.has(_);)_=_.parent;let m=Array.isArray(u.material)?u.geometry.groups.map(g=>[g,p[g.materialIndex]]):[[null,u.material]];h.push({o:u,dono:_,pecas:m.map(([g,y])=>({gr:g,mat:y,chave:_.uuid+y.uuid+(u.castShadow?1:0)+(u.receiveShadow?1:0)}))})});let f=new Map;for(let u of h)for(let p of u.pecas)f.set(p.chave,(f.get(p.chave)||0)+1);let d=new Map;for(let u of h){if(!u.pecas.some(_=>f.get(_.chave)>1))continue;let p=a.copy(u.dono.matrixWorld).invert().multiply(u.o.matrixWorld).clone();for(let _ of u.pecas){let m=UE(_.gr?OE(u.o.geometry,_.gr.start,_.gr.count):u.o.geometry.clone()).applyMatrix4(p);if(p.determinant()<0){let g=m.index.array;for(let y=0;y<g.length;y+=3){let M=g[y];g[y]=g[y+1],g[y+1]=M}}d.has(_.chave)||d.set(_.chave,{dono:u.dono,mat:_.mat,geos:[],cast:u.o.castShadow,recv:u.o.receiveShadow}),d.get(_.chave).geos.push(m)}u.o.parent.remove(u.o),r++}for(let u of d.values()){let p=Cx(u.geos,!1);u.geos.forEach(m=>m.dispose());let _=new nn(p,u.mat);_.castShadow=u.cast,_.receiveShadow=u.recv,u.dono.add(_),o++}}return{tiradas:r,criadas:o,vivos:i.size}}function BE(){let s=new eo;s.add(new nn(new _r(90,32,16),new io({color:658447,side:Nn})));let t=(e,n,i,r,o)=>{let a=new nn(new Xi(e,n),new io({color:r,side:ke}));return a.material.color.multiplyScalar(o),a.position.set(i[0],i[1],i[2]),a.lookAt(0,0,0),s.add(a),a};return t(44,26,[-24,28,32],16777215,8.5),t(70,30,[4,46,34],16054271,3),t(5,60,[42,2,14],14543103,7),t(56,5,[0,46,-12],16777215,4.5),t(16,16,[-38,-14,-16],16765600,2.8),t(46,12,[8,-38,26],9676489,1.3),t(8,34,[-46,6,4],13621480,2.2),t(90,70,[0,0,74],4541010,1),s}async function Bx(s,t={}){let e=!!t.mobile,n=[],i=nt=>(n.push([nt,Math.round(performance.now())]),t.onProgress&&t.onProgress(nt),new Promise(Lt=>{let Mt=!1,Ut=()=>{Mt||(Mt=!0,Lt())};requestAnimationFrame(()=>setTimeout(Ut,0)),setTimeout(Ut,80)})),r=new Qu({canvas:s,antialias:t.aa===!0,alpha:!0,powerPreference:"high-performance"});r.setClearColor(0,0),r.toneMapping=Xl,r.toneMappingExposure=1.18,r.shadowMap.enabled=!e,r.shadowMap.type=ao,r.shadowMap.autoUpdate=!1;let o=e?2:1.5,a=Math.min(window.devicePixelRatio||1,o);r.setPixelRatio(a);let l=!e&&t.aa!==!0&&t.fxaa!==!1?(()=>{let nt=new li(4,4,{depthBuffer:!0,colorSpace:Ln,minFilter:un,magFilter:un,generateMipmaps:!1});nt.isXRRenderTarget=!0;let Lt=new hi({uniforms:{tD:{value:nt.texture},px:{value:new Et(1,1)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D tD; uniform vec2 px; varying vec2 vUv;
        void main(){
          vec4 m = texture2D(tD, vUv);
          vec4 nw = texture2D(tD, vUv - px), ne = texture2D(tD, vUv + vec2(px.x, -px.y)), sw = texture2D(tD, vUv + vec2(-px.x, px.y)), se = texture2D(tD, vUv + px);
          const vec3 L = vec3(0.299, 0.587, 0.114);
          float lM = dot(m.rgb, L), lNW = dot(nw.rgb, L), lNE = dot(ne.rgb, L), lSW = dot(sw.rgb, L), lSE = dot(se.rgb, L);
          float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE))), lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
          if (lMax - lMin < max(0.03, lMax * 0.09)) { gl_FragColor = m; return; }
          vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), (lNW + lSW) - (lNE + lSE));
          float red = max((lNW + lNE + lSW + lSE) * 0.03125, 0.0078125);
          dir = clamp(dir / (min(abs(dir.x), abs(dir.y)) + red), -8.0, 8.0) * px;
          vec4 a = 0.5 * (texture2D(tD, vUv + dir * -0.16666667) + texture2D(tD, vUv + dir * 0.16666667));
          vec4 b = a * 0.5 + 0.25 * (texture2D(tD, vUv + dir * -0.5) + texture2D(tD, vUv + dir * 0.5));
          float lB = dot(b.rgb, L);
          gl_FragColor = (lB < lMin || lB > lMax) ? a : b;
        }`,depthTest:!1,depthWrite:!1,blending:Vs,toneMapped:!1}),Mt=new eo,Ut=new nn(new Xi(2,2),Lt);return Ut.frustumCulled=!1,Mt.add(Ut),{rt:nt,mat:Lt,cena:Mt,cam:new oo(-1,1,1,-1,0,1)}})():null;r.info.autoReset=!1,n.push(["renderer",Math.round(performance.now())]);let c=new eo,h=new oi(26,1,4,900),f=BE(),d=new Ma(r);c.environment=d.fromScene(f,.03).texture,n.push(["pmrem",Math.round(performance.now())]);let u=new fo(256,{type:Di,generateMipmaps:!0,minFilter:Li});new Sr(1,300,u).update(r,f),d.dispose(),await i(.14);let p=new pa(16777215,2.3);if(p.position.set(-20,26,40),!e){p.castShadow=!0,p.shadow.mapSize.set(2048,2048);let nt=p.shadow.camera;nt.left=nt.bottom=-34,nt.right=nt.top=34,nt.near=5,nt.far=160,p.shadow.bias=-5e-4,p.shadow.normalBias=.03,p.shadow.radius=2.5}let _=new pa(12374271,.9);_.position.set(30,8,-14),c.add(p,p.target,_);let m=wx();await i(.3);let g=Tx();await i(.4);let y=Ex(m,g),M=Ax(u.texture),x=0,S=await Fx(y,g,()=>i(.44+.04*x++));await i(.74);let b=Ux(y,g,M);await i(.9);let v={...S.parts,...b.parts},w=t.fundir===!1?null:Ox(v,nt=>{nt?(S.update(777.3,7.37,1.3,2.1),b.update(7.37)):(S.update(0,0,0,0),b.update(0))}),P=new en,E=new en;for(let nt in v)E.add(v[nt]);P.add(E),c.add(P),P.rotation.order="YXZ";let D=e?70:190,L=(()=>{let nt=new De,Lt=new Float32Array(D*3),Mt=new Float32Array(D*2);for(let Zt=0;Zt<D;Zt++)Lt[Zt*3]=(Math.random()-.5)*150,Lt[Zt*3+1]=(Math.random()-.5)*110,Lt[Zt*3+2]=(Math.random()-.5)*120,Mt[Zt*2]=Math.random()*6.28,Mt[Zt*2+1]=.4+Math.random();nt.setAttribute("position",new hn(Lt,3)),nt.setAttribute("aS",new hn(Mt,2));let Ut=new hi({uniforms:{uT:{value:0},uK:{value:1},uPx:{value:1}},vertexShader:`attribute vec2 aS; uniform float uT, uPx; varying float vA;
        void main(){ vec3 p = position; p.x += sin(uT*0.11*aS.y + aS.x)*5.0; p.y += mod(uT*0.55*aS.y + aS.x*9.0, 110.0) - 0.0; p.y = mod(p.y + 55.0, 110.0) - 55.0; p.z += cos(uT*0.09 + aS.x*2.0)*4.0;
          vec4 mv = modelViewMatrix * vec4(p,1.0); gl_Position = projectionMatrix * mv; float d = -mv.z; gl_PointSize = uPx * aS.y * 150.0 / d; vA = (0.25 + 0.75*abs(sin(uT*0.4 + aS.x*3.0))) * smoothstep(20.0, 70.0, d); }`,fragmentShader:"uniform float uK; varying float vA; void main(){ float r = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.05, r); a *= a; gl_FragColor = vec4(vec3(1.0, 0.94, 0.84) * a * vA * 0.42 * uK, a * vA * 0.2 * uK); }",transparent:!0,depthWrite:!1,blending:_a,blendSrc:qi,blendDst:qi,blendSrcAlpha:qi,blendDstAlpha:qi}),Jt=new Rl(nt,Ut);return Jt.frustumCulled=!1,c.add(Jt),Ut})(),N={rx:0,ry:0,rz:0,dist:190,fx:0,fy:0,fz:1,ox:0,oy:0,explode:0,abre:0,dark:0,env:0,slow:0,mx:0,my:0,spin:0,lumeColor:new se(5822207)},C={vis:null,lag:0,rotor:-Math.PI/2,rotorV:0,corda:0,last:performance.now(),t:0,osc:0,running:!0,frames:0},O={pontes:[22,26],ponteBal:[22,26],anel:[26,33],ponteiros:[29,38],cristal:[34,46]},F=new W,B=new Wi,$=new W,G=new es,I=new ve;function q(){let nt=s.clientWidth||window.innerWidth,Lt=s.clientHeight||window.innerHeight;if(r.setPixelRatio(a),r.setSize(nt,Lt,!1),h.aspect=nt/Lt,h.updateProjectionMatrix(),l){let Mt=Math.max(2,Math.round(nt*a)),Ut=Math.max(2,Math.round(Lt*a));l.rt.setSize(Mt,Ut),l.mat.uniforms.px.value.set(1/Mt,1/Ut)}L.uniforms.uPx.value=Lt*a/900}let dt=()=>{let nt=new Date;return nt.getHours()*3600+nt.getMinutes()*60+nt.getSeconds()+nt.getMilliseconds()/1e3},At=dt(),Y=null,ht={};function bt(nt){let Lt=Math.min(.05,nt);C.t+=Lt;let Mt=Y??dt(),Ut=Mt*5;C.vis===null&&(C.vis=Ut);let Zt=1+(1/14-1)*N.slow;if(N.slow<.02){let ct=Ut-C.vis;ct-=Math.round(ct/300)*300,Zt=1+Math.max(-.6,Math.min(2.2,ct*.5)),Math.abs(ct)<.02&&(C.vis+=ct,Zt=1)}C.vis+=Lt*5*Zt,Y!==null&&(C.vis=Ut),C.osc=(Mt-At+86400)%86400*2.5,P.rotation.set(N.rx+N.my*.05,N.ry+N.mx*.07,N.rz);let k=N.explode;for(let ct in v){let A=v[ct].userData.ex,T=O[ct];v[ct].position.set(A[0]*k,A[1]*k+(T?T[0]*N.abre:0),A[2]*k+(T?T[1]*N.abre:0))}P.updateMatrixWorld(!0),F.set(N.fx,N.fy,N.fz).applyMatrix4(P.matrixWorld);let ee=2*N.dist*Math.tan(h.fov*Math.PI/360),Kt=ee*h.aspect;h.position.set(F.x-N.ox*Kt,F.y-N.oy*ee,F.z+N.dist),h.rotation.set(0,0,0),p.target.position.set(0,0,k*20),B.copy(P.quaternion).invert(),$.set(0,-1,0).applyQuaternion(B);let mt=Math.hypot($.x,$.y),J=Math.atan2($.y,$.x),ft=C.rotor-J;ft=Math.atan2(Math.sin(ft),Math.cos(ft)),C.rotorV+=(-9.5*mt*Math.sin(ft)-1.15*C.rotorV)*Lt+N.spin,N.spin=0,C.rotorV=Math.max(-14,Math.min(14,C.rotorV)),C.rotor+=C.rotorV*Lt,C.corda-=Math.abs(C.rotorV)*Lt*.06,S.update(C.vis,Mt/3600,C.rotor,C.corda),b.update(Mt/3600);let it=N.dark;c.environmentIntensity=1-.985*it,c.environmentRotation.set(0,N.env,0),G.set(0,-N.env,0),I.makeRotationFromEuler(G),M.uniforms.envRot.value.setFromMatrix4(I),M.uniforms.apagado.value=1-.93*it,p.intensity=2.3*(1-.99*it),_.intensity=.9*(1-.97*it),y.lume.emissive.copy(N.lumeColor),y.lume.emissiveIntensity=it*1.55,y.rubi.emissiveIntensity=.26*(1-it),L.uniforms.uT.value=C.t,L.uniforms.uK.value=1-.8*it,(C.frames&1)===0&&(r.shadowMap.needsUpdate=!0),r.info.reset(),l?(r.setRenderTarget(l.rt),r.render(c,h),r.setRenderTarget(null),r.render(l.cena,l.cam)):r.render(c,h),C.frames++}let It=0,_t=0,Dt=0;function re(nt){if(Dt>0){Dt-=nt;return}if(It+=nt,_t++,_t>=45){let Lt=It/_t;It=0,_t=0,Lt>1/40&&a>.8?(a=Math.max(.8,a-.2),q(),Dt=1):Lt<1/57&&a<Math.min(window.devicePixelRatio||1,o)&&(a=Math.min(Math.min(window.devicePixelRatio||1,o),a+.1),q(),Dt=2.5)}}let Bt=0,Gt=!1;function Rt(nt){Bt=requestAnimationFrame(Rt);let Lt=(nt-C.last)/1e3;if(C.last=nt,!(Lt>.25)){if(ht.onBefore&&ht.onBefore(Lt),ht.skip){Gt=!0;return}Gt&&(Gt=!1,C.vis=null),bt(Lt),ht.noAdapt||re(Lt),ht.onAfter&&ht.onAfter(Lt)}}function tt(){Bt||(C.last=performance.now(),Bt=requestAnimationFrame(Rt))}function gt(){cancelAnimationFrame(Bt),Bt=0}document.addEventListener("visibilitychange",()=>document.hidden?gt():C.running&&tt());let pt=new W;function V(nt,Lt,Mt){let Ut=v[nt];return pt.set(Lt[0],Lt[1],Lt[2]).applyMatrix4(Ut.matrixWorld).project(h),Mt.x=(pt.x*.5+.5)*s.clientWidth,Mt.y=(-pt.y*.5+.5)*s.clientHeight,Mt.v=pt.z<1,Mt}return q(),l&&r.setRenderTarget(l.rt),await r.compileAsync(c,h),l&&(r.setRenderTarget(null),await r.compileAsync(l.cena,l.cam)),t.onProgress&&t.onProgress(1),n.push([1,Math.round(performance.now())]),Object.assign(ht,{tempos:n,key:p,fusao:w,renderer:r,scene:c,camera:h,rig:P,parts:v,M:y,S:N,sim:C,glass:M,resize:q,start:tt,stop:gt,frame:bt,project:V,setFixedTime:nt=>{Y=nt},getDpr:()=>a,setDpr:nt=>{a=nt,q()}}),ht}Pn.registerPlugin(oe,th);var Ye=(s,t=document)=>t.querySelector(s),qs=(s,t=document)=>[...t.querySelectorAll(s)],Ra=document.documentElement,sc=matchMedia("(prefers-reduced-motion: reduce)").matches,zE=matchMedia("(hover:hover) and (pointer:fine)").matches,oc=()=>innerWidth<=860,os=(s,t=0,e=1)=>Math.min(e,Math.max(t,s)),Ar=Math.PI,Un=Ar*2,Aa=s=>String(s).padStart(2,"0"),nf="http://www.w3.org/2000/svg",kE=Ye("#carga"),HE=Ye("#cargaArco");{let s=Ye("#cargaMarcas");for(let t=0;t<60;t++){let e=document.createElementNS(nf,"line"),n=t/60*Un,i=t%5===0,r=i?78:83,o=87;e.setAttribute("x1",(100+Math.sin(n)*r).toFixed(2)),e.setAttribute("y1",(100-Math.cos(n)*r).toFixed(2)),e.setAttribute("x2",(100+Math.sin(n)*o).toFixed(2)),e.setAttribute("y2",(100-Math.cos(n)*o).toFixed(2)),i&&e.setAttribute("class","g"),s.appendChild(e)}}var zx=s=>{HE.style.strokeDashoffset=String(100-s*100)},GE=Ye("#hora"),VE=Ye("#horaH"),kx=Ye("#horaM"),WE=Ye("#cargaHora"),Hx=-1;function cm(){let s=new Date,t=s.getSeconds();if(t===Hx)return;Hx=t;let e=`${Aa(s.getHours())}:${Aa(s.getMinutes())}`,n=`${e}:${Aa(t)}`;GE.textContent=n,WE.textContent=n,kx.textContent!==Aa(s.getMinutes())&&(VE.textContent=Aa(s.getHours()),kx.textContent=Aa(s.getMinutes()))}cm();var sf={rx:0,ry:0,rz:0,dist:190,fx:0,fy:0,fz:1,ox:0,oy:0,explode:0,abre:0,dark:0,env:0,slow:0},rv=Object.keys(sf),Yi=(s,t,e,n,i)=>({rx:-.62,ry:-.3,dist:e,fx:s,fy:t,fz:1.2,ox:.2,abre:1,w:n,env:.4,...i}),Gx={rx:-.06,ry:Un-.1,dist:138,ox:.2,env:Un,dark:1,w:52},Vx={rx:-.24,ry:Un+.5,rz:-.08,dist:172,ox:.2,env:Un,w:60},Wx={rx:-.2,ry:Un-.15,rz:.04,dist:160,ox:.2,env:Un+.6,w:58},Xx={rx:-.1,ry:Un,dist:205,oy:.05,env:Un,w:64},qx={abertura:[[0,{rx:-.2,ry:.42,rz:-.1,dist:180,oy:-.015,w:60},{oy:-.03,w:54}]],agora:[[0,{rx:-.46,ry:-.5,rz:.08,dist:92,fy:-5.4,fz:2,ox:.2,w:46,env:.3},{w:30}],[.34,{rx:-.5,ry:-.4,rz:.1,dist:86,fy:-5.6,fz:2,ox:.2,w:44,env:.5},{w:28}],[.62,{rx:-.62,ry:-.2,rz:.3,dist:38,fx:2.5,fy:-5.6,fz:1.4,ox:.2,slow:1,abre:1,w:15,env:.5},{w:13}],[1,{rx:-.56,ry:-.06,rz:.36,dist:34,fx:2.8,fy:-5.3,fz:1.4,ox:.2,slow:1,abre:1,w:14,env:.8},{w:12}]],trem:[[0,{rx:-.6,ry:-.36,dist:172,fy:7,fz:4,ox:.2,abre:1,w:60,env:.6},{w:52}],[.1,{rx:-.62,ry:-.32,dist:160,fy:6,fz:4,ox:.2,abre:1,w:58,env:.4},{w:50}],[.19,Yi(-2.96,5.56,62,20),{}],[.25,Yi(-2.96,5.56,60,19,{ry:-.26}),{}],[.33,Yi(0,0,58,18,{ry:-.2}),{}],[.39,Yi(0,0,56,17,{ry:-.16}),{}],[.47,Yi(3.62,2.01,46,15,{ry:-.1}),{}],[.53,Yi(3.62,2.01,44,14,{ry:-.06}),{}],[.61,Yi(5.68,-.7,40,13,{ry:0}),{}],[.67,Yi(5.68,-.7,38,12,{ry:.04}),{}],[.75,Yi(4.56,-3.77,30,10,{ry:.1,rx:-.56}),{}],[.81,Yi(4.56,-3.77,28,9.5,{ry:.14,rx:-.56}),{}],[.89,Yi(0,-7.6,46,15,{ry:.22,rx:-.7}),{}],[1,Yi(0,-7.6,44,14,{ry:.3,rx:-.72}),{}]],anatomia:[[0,{rx:-.95,ry:.5,dist:250,fz:4,abre:1,ox:.05},{ox:-.2,oy:-.02,w:96}],[.5,{rx:-1.05,ry:.55,dist:300,fz:25,explode:1,ox:.04},{ox:-.23,oy:-.04,w:104}],[.86,{rx:-1.02,ry:.2,dist:300,fz:25,explode:1,ox:.04},{ox:-.23,oy:-.04,w:104}],[1,{rx:-.8,ry:.1,dist:240,fz:2,ox:0},{oy:0,w:70}]],materia:[[0,{rx:-.8,ry:.55,rz:-.2,dist:34,fx:-6.5,fy:-7.4,fz:4.2,env:-.5,oy:.1,w:16},{w:12}],[.2,{rx:-.8,ry:.4,rz:-.2,dist:32,fx:-6.5,fy:-7.4,fz:4.2,env:.5,oy:.1,w:15},{w:11}],[.3,{rx:-.55,ry:-.45,rz:.2,dist:38,fx:-5,fy:7.5,fz:3.6,env:.2,oy:.1,w:18},{w:12}],[.46,{rx:-.55,ry:-.3,rz:.2,dist:36,fx:-5,fy:7.5,fz:3.6,env:1.2,oy:.1,w:17},{w:11}],[.56,{rx:-.72,ry:-.55,rz:.1,dist:25,fx:6.2,fy:-7.2,fz:4.2,env:1,oy:.1,w:11},{w:8.5}],[.72,{rx:-.72,ry:-.4,rz:.1,dist:23,fx:6.6,fy:-7.3,fz:4.2,env:1.7,oy:.1,w:10},{w:8}],[.84,{rx:.5,ry:Ar-.4,dist:36,fx:-7,fy:8,fz:-1,env:2.6,oy:.1,w:16},{w:12}],[1,{rx:.5,ry:Ar-.22,dist:34,fx:-7,fy:8,fz:-1,env:3.4,oy:.1,w:15},{w:11}]],verso:[[0,{rx:.32,ry:Ar+.5,rz:.06,dist:150,fz:-1,ox:-.2,env:4.2,w:56},{w:50}],[1,{rx:.4,ry:Ar-.2,rz:-.06,dist:128,fz:-1,ox:-.2,env:5.2,w:52},{w:46}]],escuro:[[0,{rx:-.16,ry:Un-.34,dist:170,ox:.2,env:Un,w:58},{w:54}],[.3,{rx:-.1,ry:Un-.24,dist:150,ox:.2,env:Un,dark:1,w:54},{w:50}],[1,Gx,{w:48}]],ficha:[[0,Gx,{w:48}],[1,Vx,{w:56}]],colecao:[[0,Vx,{w:56}],[1,Wx,{w:54}]],casa:[[0,Wx,{w:54}],[1,Xx,{oy:.1}]],fim:[[0,Xx,{oy:.1}]]},yo=innerHeight,hm=1,Ss={},ys=[],ov=[];function nm(){yo=innerHeight;for(let n of qs("[data-s]")){let i=n.offsetTop,r=n.offsetHeight;Ss[n.dataset.s]={el:n,top:i,h:r,a:i,b:i+Math.max(0,r-yo)}}hm=Math.max(1,Ra.scrollHeight-yo),ov=qs(".folha, .casa, .rodape").map(n=>[n.offsetTop,n.offsetTop+n.offsetHeight]);let s=oc(),t=innerWidth/innerHeight,e=s?Math.min(1,Math.max(.6,1/t/2.164)):1;ys=[];for(let n in qx){let i=Ss[n];if(i)for(let[r,o,a]of qx[n]){let l={...sf,...o,...s?{ox:0,oy:.17,...a}:null};l.w&&(l.dist=Math.max(l.dist,l.w/e/(.4617*t))),ys.push({y:i.a+r*(i.b-i.a),o:l})}}ys.sort((n,i)=>n.y-i.y)}var Yx={...sf};function XE(s){let t=ys.length,e=ys[0],n=e,i=0;if(s>=ys[t-1].y)e=n=ys[t-1];else if(s>e.y){let r=0;for(;r<t-2&&s>=ys[r+1].y;)r++;e=ys[r],n=ys[r+1],i=os((s-e.y)/Math.max(1,n.y-e.y)),i=i*i*(3-2*i)}for(let r of rv)Yx[r]=e.o[r]+(n.o[r]-e.o[r])*i;return Yx}var im=(s,t)=>{let e=Ss[s];return os((t-e.a)/Math.max(1,e.b-e.a))},qE=s=>ov.some(([t,e])=>t<=s+1&&e>=s+yo-1),um=new Mg({autoRaf:!1,lerp:.11,anchors:!1});um.on("scroll",oe.update);Pn.ticker.add(s=>um.raf(s*1e3));Pn.ticker.lagSmoothing(0);function av(s){let t=s.id==="abertura"?0:s.offsetTop;um.scrollTo(t,{duration:os(Math.abs(t-scrollY)/2600,.9,2.6),easing:e=>1-Math.pow(1-e,4)}),s.hasAttribute("tabindex")||s.setAttribute("tabindex","-1"),s.focus({preventScroll:!0})}document.addEventListener("click",s=>{let t=s.target.closest('a[href^="#"]');if(!t)return;let e=Ye(t.getAttribute("href"));e&&(s.preventDefault(),av(e))});var lv=Ye("#regua"),YE=Ye("#reguaCursor"),$E=[["abertura","In\xEDcio"],["agora","Agora"],["trem","Calibre"],["anatomia","Anatomia"],["materia","Mat\xE9ria"],["verso","Verso"],["escuro","No escuro"],["ficha","Ficha t\xE9cnica"],["colecao","Cole\xE7\xE3o"],["casa","A casa"],["fim","Contato"]],ZE=$E.map(([s,t])=>{let e=document.createElement("button");return e.type="button",e.innerHTML=`<span>${t}</span>`,e.setAttribute("aria-label","Ir para "+t),e.addEventListener("click",()=>av(Ss[s].el)),lv.appendChild(e),[s,e]});function sm(){for(let[s,t]of ZE)t.style.top=(os(Ss[s].top/hm)*100).toFixed(2)+"%"}var $x=null;function Zx(){let s=oc();if($x===s)return;$x=s;let t=s?86:104,e=s?150:80,[n,i]=s?[44.5,43]:[35,41],[r,o]=s?[42,118]:[84,41],a=0,l=[],c=x=>+x.toFixed(2),h=(x,S="t")=>l.push(`<path class="${S}" pathLength="1" style="--i:${a++}" d="${x}"/>`),f=(x,S="")=>l.push(`<path class="c" d="${x}" ${S}/>`),d=(x,S,b,v)=>l.push(`<text x="${c(x)}" y="${c(S)}" text-anchor="middle"${v?` transform="rotate(-90 ${c(x)} ${c(S)})"`:""}>${b}</text>`),u=(x,S,b)=>`M${c(x-b)} ${c(S)}a${b} ${b} 0 1 0 ${2*b} 0a${b} ${b} 0 1 0 ${-2*b} 0`,p=(x,S)=>`${c(n+x)} ${c(i-S)}`;h(u(n,i,20)),h(u(n,i,16.3),"t f"),h(u(n,i,15),"t f");for(let x of[1,-1])for(let S of[1,-1])h(`M${p(x*10,S*17.32)}L${p(x*10,S*23.6)}Q${p(x*10,S*24.95)} ${p(x*11.4,S*24.95)}L${p(x*12.6,S*24.95)}Q${p(x*13.9,S*24.95)} ${p(x*14.1,S*23.4)}L${p(x*14.6,S*13.67)}`);for(let x of[1,-1])h(`M${p(-10,x*22.4)}L${p(10,x*22.4)}`,"t f");h(`M${p(19.6,2.1)}L${p(23.9,2.1)}L${p(23.9,-2.1)}L${p(19.6,-2.1)}`);for(let x of[-1.05,0,1.05])h(`M${p(20.6,x)}L${p(23.9,x)}`,"t f");{let x="";for(let S=0;S<12;S++){let b=S/12*Un;x+=`M${p(Math.sin(b)*12.7,Math.cos(b)*12.7)}L${p(Math.sin(b)*14.7,Math.cos(b)*14.7)}`}h(x)}h(u(n,i,12.4),"t f");for(let[x,S,b]of[[-2.96,5.56,5.6],[0,0,3.68],[3.62,2.01,3],[5.68,-.7,2.98],[4.56,-3.77,2.3],[0,-7.6,4.6]])h(u(n+x,i-S,b),"t f");h(`M${p(-8.9,-6.6)}L${p(8.9,-6.6)}M${p(-8.9,-8.6)}L${p(8.9,-8.6)}`,"t f");let _=(x,S,b)=>{let v=Math.sin(x),w=Math.cos(x);return`M${p(-w*b-v*1.6,v*b-w*1.6)}L${p(v*S,w*S)}L${p(w*b-v*1.6,-v*b-w*1.6)}Z`};h(_(304*Ar/180,8.3,.75)),h(_(48*Ar/180,12.55,.6)),h(u(n,i,.62)),f(`M${c(n-28)} ${i}H${c(n+28)}M${n} ${c(i-28)}V${c(i+28)}`,'stroke-dasharray="2.4 .7 .5 .7"');let m=(x,S)=>`M${c(x-.7)} ${c(S+.7)}l1.4 -1.4`;f(`M${c(n-20)} ${c(i+24)}V${c(i+33)}M${c(n+20)} ${c(i+24)}V${c(i+33)}M${c(n-20)} ${c(i+31.5)}H${c(n+20)}${m(n-20,i+31.5)}${m(n+20,i+31.5)}`),d(n,i+35.8,"\xD8 40,0"),f(`M${c(n-9)} ${c(i-24.95)}H${c(n-29)}M${c(n-9)} ${c(i+24.95)}H${c(n-29)}M${c(n-27.5)} ${c(i-24.95)}V${c(i+24.95)}${m(n-27.5,i-24.95)}${m(n-27.5,i+24.95)}`),d(n-29.4,i,"49,9",!0),f(`M${c(n-10)} ${c(i-25.6)}V${c(i-31)}M${c(n+10)} ${c(i-25.6)}V${c(i-31)}M${c(n-10)} ${c(i-29.5)}H${c(n+10)}${m(n-10,i-29.5)}${m(n+10,i-29.5)}`),d(n,i-30.7,"20,0");let g=(x,S)=>`${c(r+x)} ${c(o-S)}`,y=[[-3.65,18.6],[-3.28,19.62],[-2.4,20],[3.62,20],[4.42,19.72],[5,18.72]];h("M"+y.map(x=>g(x[0],x[1])).join("L")+"L"+y.slice().reverse().map(x=>g(x[0],-x[1])).join("L")+"Z");let M=[[5,18.76],[5.3,18.76],[5.98,18.12],[6.3,16.32]];h("M"+M.map(x=>g(x[0],x[1])).join("L")+"L"+M.slice().reverse().map(x=>g(x[0],-x[1])).join("L")),h(`M${g(6.1,15.9)}Q${g(8.6,0)} ${g(6.1,-15.9)}`),h(`M${g(-3.65,18.3)}L${g(-4.45,17.6)}L${g(-4.45,-17.6)}L${g(-3.65,-18.3)}`);for(let x of[1,-1])h(`M${g(3.2,x*15.5)}Q${g(2.6,x*22)} ${g(-1.2,x*24.6)}L${g(-3,x*24.95)}L${g(-3.5,x*23.5)}L${g(-3.2,x*17)}`);h(u(r+.6,o,3.1)),h(u(r+.6,o,2.05),"t f"),f(`M${c(r-9)} ${o}H${c(r+12)}`,'stroke-dasharray="2.4 .7 .5 .7"'),f(`M${c(r-4.45)} ${c(o-21)}V${c(o-31)}M${c(r+7.35)} ${c(o-17)}V${c(o-31)}M${c(r-4.45)} ${c(o-29.5)}H${c(r+7.35)}${m(r-4.45,o-29.5)}${m(r+7.35,o-29.5)}`),d(r+1.45,o-30.7,"11,8"),Ye("#desenho").innerHTML=`<svg viewBox="0 0 ${t} ${e}" aria-hidden="true" style="--fs:${s?3:2.1}px;--sw:${s?.3:.2}">${l.join("")}</svg>`}{let s="M106 100";for(let e=0;e<=420;e++){let n=e/420,i=n*Un*8.5,r=6+27*n;s+="L"+(100+Math.cos(i)*r).toFixed(2)+" "+(100+Math.sin(i)*r).toFixed(2)}let t="";for(let e=0;e<12;e++){let n=e/12*Un+.26;t+=`<rect x="-1.6" y="-49.6" width="3.2" height="3.4" transform="rotate(${(n*180/Ar).toFixed(1)} 100 100) translate(100 100)"/>`}Ye("#batida").innerHTML=`<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="60" class="b0"/><g class="roda"><circle cx="100" cy="100" r="46"/><circle cx="100" cy="100" r="40.5"/><path d="M59.5 100H94M106 100H140.5"/><circle cx="100" cy="100" r="6"/><circle cx="100" cy="100" r="1.8"/>${t}</g><path class="mola" d="${s}"/><path class="b0" d="M100 30V22M100 170V178M30 100H22M170 100H178"/></svg>`}var rc={};function Jx(s,t){if(rc[s]!==t){rc[s]=t;for(let e of qs(".passo",Ss[s].el))e.classList.toggle("on",+e.dataset.passo===t)}}var JE=qs("#tremLista li"),KE=qs(".trem__conta span"),QE=qs("#materiaPontos li"),jE=qs(".topo__nav a").map(s=>[s.getAttribute("href").slice(1),s]),tA=Ye("#osc"),eA=Ye("#voltas"),nA=performance.now(),Kx=-1,cv=0,Qx="",rm="",jx=null,tv=null,Ae=null,Fn={...sf},Er={dark:1,dist:80,env:-1.7,ry:-.6,rx:.08},hv={ry:0},ev=!0,nv=scrollY;function iA(s){let t=scrollY,e=XE(t),n=ev?1:1-Math.exp(-s*5.5);ev=!1;for(let l of rv)Fn[l]+=(e[l]-Fn[l])*n;let i=Ae.S,r=Ae.sim.t,o=1-.7*Fn.slow;i.rx=Fn.rx+Er.rx+Math.sin(r*.23+1)*.012*o,i.ry=Fn.ry+Er.ry+hv.ry+Math.sin(r*.31)*.028*o,i.rz=Fn.rz,i.dist=Fn.dist+Er.dist,i.fx=Fn.fx,i.fy=Fn.fy,i.fz=Fn.fz,i.ox=Fn.ox,i.oy=Fn.oy,i.explode=Fn.explode,i.abre=Fn.abre,i.slow=Fn.slow,i.dark=os(Fn.dark+Er.dark),i.env=Fn.env+Er.env;let a=t-nv;nv=t,a&&(i.spin+=os(a*.0042,-.55,.55)*(rm==="verso"?1:.22)),cv+=Math.abs(Ae.sim.rotorV)*s/Un,Ae.skip=qE(t)}var sA=[["cristal","Safira abaulada",1,17.4,0],["ponteiros","Ponteiros",-1,-.6,0],["anel","Anel das horas",1,15,0],["ponteBal","Ponte do balan\xE7o",-1,-8.9,-7.6],["balanco","Balan\xE7o e espiral",1,4.6,-7.6],["pontes","Pontes e corda",-1,-10.5,5.8],["trem","Rodagem",1,8.6,-.7],["escape","Escape",1,6.9,-3.8],["tambor","Tambor",-1,-8.5,5.56],["platina","Platina",-1,-15.2,0],["caixa","Caixa",1,20,0],["rotor","Rotor de ouro",-1,-13.5,0],["fundo","Fundo de safira",1,18.6,0]],vo=null;function rA(){let s=Ye("#rotulos"),t=document.createElementNS(nf,"svg");s.appendChild(t);let e=new ms;vo=sA.map(([n,i,r,o,a])=>{e.setFromObject(Ae.parts[n]);let l=(e.min.z+e.max.z)/2,c=document.createElementNS(nf,"path"),h=document.createElementNS(nf,"circle");h.setAttribute("r","2.5"),t.append(c,h);let f=document.createElement("span");return f.className="rotulo",f.textContent=i,s.appendChild(f),{parte:n,lado:r,loc:[o,a,l],path:c,dot:h,el:f,p:{x:0,y:0},ty:0,op:-1}}),am()}var om=150;function am(){vo&&(om=Math.max(...vo.map(s=>s.el.offsetWidth)))}function oA(){let s=Ae.S.explode;if(s<.4){if(vo[0].op!==0)for(let i of vo)i.op=0,i.el.style.opacity=i.path.style.opacity=i.dot.style.opacity="0";return}let t=oc(),e=innerWidth,n=t?20:24;for(let i of vo)Ae.project(i.parte,i.loc,i.p);for(let i of[1,-1]){let r=vo.filter(a=>(t?1:a.lado)===i).sort((a,l)=>a.p.y-l.p.y);if(!r.length)continue;let o=i>0?Math.max(...r.map(a=>a.p.x))+(t?22:os(e*.06,54,110)):Math.min(...r.map(a=>a.p.x))-os(e*.06,54,110);i>0?o=Math.min(o,e-om-22):o=Math.max(o,om+22),r.forEach((a,l)=>{a.ty=l?Math.max(a.p.y,r[l-1].ty+n):a.p.y}),r.forEach((a,l)=>{let c=os((s-.52-l*.022)/.14),h=Math.abs(a.ty-a.p.y),f=i>0?Math.min(a.p.x+h,o):Math.max(a.p.x-h,o);a.path.setAttribute("d",`M${a.p.x.toFixed(1)} ${a.p.y.toFixed(1)}L${f.toFixed(1)} ${a.ty.toFixed(1)}L${o.toFixed(1)} ${a.ty.toFixed(1)}`),a.dot.setAttribute("cx",a.p.x.toFixed(1)),a.dot.setAttribute("cy",a.p.y.toFixed(1)),a.el.style.transform=i>0?`translate(${(o+9).toFixed(1)}px,${a.ty.toFixed(1)}px) translateY(-50%)`:`translate(${(o-9).toFixed(1)}px,${a.ty.toFixed(1)}px) translate(-100%,-50%)`,a.op=c,a.el.style.opacity=String(c),a.path.style.opacity=String(c*.75),a.dot.style.opacity=String(c)})}}var iv={aco:{pol:14474979,esc:13027791,rPol:.05,rEsc:.3,lume:5822207,couro:10132122,css:"#74e0ff"},ouro:{pol:15774860,esc:14918780,rPol:.06,rEsc:.3,lume:8257456,couro:11831912,css:"#86ffc1"},noite:{pol:2829618,esc:2040101,rPol:.2,rEsc:.42,lume:8257456,couro:7237230,css:"#86ffc1"}},aA={aco:"A\xB701 A\xE7o",ouro:"A\xB701 Ouro",noite:"A\xB701 Noite"},ic=qs("#opcoes button");function lm(s,t=!0){for(let a of ic){let l=a.dataset.v===s;a.setAttribute("aria-checked",l),a.tabIndex=l?0:-1}if(Ra.style.setProperty("--lume",iv[s].css),Ye("#zap").href="https://wa.me/5535997532881?text="+encodeURIComponent(`Ol\xE1, NH Digital! Vi o conceito AETERNUM (${aA[s]}) e quero conversar sobre um site.`),!Ae)return;let e=iv[s],n=Ae.M,i=t?.9:0,r=new se,o=(a,l)=>{r.set(l),Pn.to(a,{r:r.r,g:r.g,b:r.b,duration:i,ease:"power2.out",overwrite:!0})};o(n.caixaPolida.color,e.pol),o(n.acoEscovado.color,e.esc),o(n.pulseira.color,e.couro),o(Ae.S.lumeColor,e.lume),Pn.to(n.caixaPolida,{roughness:e.rPol,duration:i,overwrite:!0}),Pn.to(n.acoEscovado,{roughness:e.rEsc,duration:i,overwrite:!0}),t&&Pn.fromTo(hv,{ry:-.9},{ry:0,duration:1.5,ease:"power3.out",overwrite:!0})}ic.forEach((s,t)=>{s.addEventListener("click",()=>lm(s.dataset.v)),s.addEventListener("keydown",e=>{let n=e.key==="ArrowDown"||e.key==="ArrowRight"?1:e.key==="ArrowUp"||e.key==="ArrowLeft"?-1:0;if(!n)return;e.preventDefault();let i=ic[(t+n+ic.length)%ic.length];i.focus(),lm(i.dataset.v)})});lm("aco",!1);function lA(){cm();let s=scrollY,t="abertura";for(let h in Ss)s+yo*.5>=Ss[h].top&&(t=h);if(t!==rm){rm=t;for(let[h,f]of jE)f.setAttribute("aria-current",h===t?"true":"false")}Jx("agora",im("agora",s)<.47?0:1);let e=im("materia",s),n=e<.25?0:e<.52?1:e<.78?2:3;rc.materia!==n&&(Jx("materia",n),QE.forEach((h,f)=>h.classList.toggle("on",f===n)));let i=os(Math.floor((im("trem",s)-.15)/.14),0,5);rc.tremI!==i&&(rc.tremI=i,JE.forEach((h,f)=>h.classList.toggle("on",f===i)),KE.forEach((h,f)=>h.classList.toggle("on",f===i-1)));let r=Math.floor(Ae?Ae.sim.osc:(performance.now()-nA)/1e3*2.5);r!==Kx&&(Kx=r,tA.textContent=r.toLocaleString("pt-BR"));let o=cv.toFixed(1).replace(".",",");o!==Qx&&(Qx=o,eA.textContent=o);let a=Ss.ficha,l=s+44>=a.top&&s+44<=a.top+a.h,c=s+yo*.5>=a.top&&s+yo*.5<=a.top+a.h;l!==jx&&(jx=l,Ra.classList.toggle("claro",l)),c!==tv&&(tv=c,Ra.classList.toggle("claro2",c)),YE.style.transform=`translateY(${(os(s/hm)*lv.clientHeight).toFixed(1)}px)`}function cA(){let s=[["trem",".trem__cab .texto, .trem__lista li, .trem__conta"],["anatomia",".anatomia__cab .texto"],["materia",".materia__abre"],["verso",".verso .texto, .verso__leitura"],["escuro",".escuro .texto"],["ficha",".folha__cab .texto, .folha__dados > div"],["colecao",".colecao header .texto, .colecao__opcoes button, .colecao > .botao"],["casa",".casa__batida, .casa__cols .texto"],["fim",".fim .texto, .fim__acoes .botao"]];for(let[t,e]of s){let n=Ss[t].el,i={trigger:n,start:"top 60%",toggleActions:"play none none reverse"},r=Ye(".titulo",n);r&&!r.closest(".passo")&&th.create(r,{type:"lines",autoSplit:!0,onSplit:a=>Pn.from(a.lines,{opacity:0,yPercent:sc?0:42,duration:1.1,ease:"power4.out",stagger:.1,scrollTrigger:i})});let o=qs(e,n);o.length&&Pn.from(o,{opacity:0,y:sc?0:22,duration:.75,ease:"power3.out",stagger:{each:.06,ease:"power1.in"},delay:.14,scrollTrigger:i}),t==="casa"&&oe.create({trigger:"#batida",start:"top bottom",end:"bottom top",onToggle:a=>Ye("#batida").classList.toggle("on",a.isActive)}),t==="ficha"&&oe.create({trigger:"#desenho",start:"top 72%",onEnter:()=>Ye("#desenho").classList.add("visto"),onLeaveBack:()=>Ye("#desenho").classList.remove("visto")})}sc||(Pn.to("#monumento",{yPercent:-22,opacity:.25,ease:"none",scrollTrigger:{trigger:"#abertura",start:"top top",end:"bottom top",scrub:!0}}),Pn.fromTo("#horaGrande",{scale:1.16},{scale:1,ease:"none",scrollTrigger:{trigger:"#contato",start:"top bottom",end:"top top",scrub:!0}}))}function hA(){kE.classList.add("fim"),Ra.classList.add("pronto");let s=Pn.timeline({delay:.2});Ae&&s.to(Er,{dist:0,ry:0,rx:0,duration:3.4,ease:"power3.out"},0).to(Er,{dark:0,duration:2.1,ease:"power2.inOut"},1).to(Er,{env:0,duration:3.2,ease:"power2.out"},1);let t=Ae?1.5:.1;s.from("#monumento span",{opacity:0,yPercent:sc?0:55,duration:1.6,ease:"power4.out",stagger:{each:.075,from:"center"}},t).from("[data-intro]",{opacity:0,y:sc?0:14,duration:.9,ease:"power3.out",stagger:.14},t+.9)}function sv(){Ra.classList.add("sem-webgl"),Ye("#sem3d").hidden=!1,Ye("#gl").style.display="none",Ae&&(Ae.stop(),Ae.sim.running=!1)}(async()=>{try{await Promise.all([document.fonts.load("500 40px Cinzel"),document.fonts.load("600 40px Archivo"),document.fonts.load("500 40px Archivo")])}catch{}Zx(),nm(),sm();let s=Ye("#gl");try{let n=performance.now(),i=document.createElement("canvas").getContext("webgl2");if(!i)throw new Error("WebGL 2 indispon\xEDvel");let r=i.getExtension("WEBGL_lose_context");r&&r.loseContext(),Ae=await Bx(s,{mobile:oc(),aa:/[?&]aa=1/.test(location.search)?!0:void 0,fxaa:!/[?&]fxaa=0/.test(location.search),fundir:!/[?&]fundir=0/.test(location.search),onProgress:o=>{zx(o),cm()}}),Ae.buildMs=performance.now()-n,Ae.onBefore=iA,Ae.onAfter=oA,rA(),s.addEventListener("webglcontextlost",o=>{o.preventDefault(),sv()}),window.__AE=Ae}catch(n){Ae=null,sv(),console.info("Sem WebGL: a p\xE1gina segue com a imagem de reserva.",n&&n.message)}if(zx(1),cA(),Pn.ticker.add(lA),Ae){if(zE){let n=Pn.quickTo(Ae.S,"mx",{duration:1.2,ease:"power3.out"}),i=Pn.quickTo(Ae.S,"my",{duration:1.2,ease:"power3.out"});addEventListener("pointermove",r=>{n(r.clientX/innerWidth*2-1),i(r.clientY/innerHeight*2-1)},{passive:!0})}Ae.start()}let t=innerWidth,e=0;addEventListener("resize",()=>{Ae&&Ae.resize(),clearTimeout(e),e=setTimeout(()=>{(innerWidth!==t||!oc())&&(t=innerWidth,Zx(),nm(),sm(),am(),oe.refresh())},160)}),document.fonts.ready.then(()=>{nm(),sm(),am(),oe.refresh()}),requestAnimationFrame(()=>requestAnimationFrame(hA))})();})();
/*! Bundled license information:

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.1
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/Observer.js:
  (*!
   * Observer 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/ScrollTrigger.js:
  (*!
   * ScrollTrigger 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/SplitText.js:
  (*!
   * SplitText 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle
  *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
