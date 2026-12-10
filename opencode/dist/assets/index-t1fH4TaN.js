(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const n of s)if(n.type==="childList")for(const i of n.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function r(s){const n={};return s.integrity&&(n.integrity=s.integrity),s.referrerPolicy&&(n.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?n.credentials="include":s.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function o(s){if(s.ep)return;s.ep=!0;const n=r(s);fetch(s.href,n)}})();const zt=typeof window<"u",lr=zt?window:null,Ee=zt?document:null,st={OBJECT:0,ATTRIBUTE:1,CSS:2,TRANSFORM:3,CSS_VAR:4},B={NUMBER:0,UNIT:1,COLOR:2,COMPLEX:3},St={NONE:0,AUTO:1,FORCE:2},Ct={replace:0,none:1,blend:2},Dr=Symbol(),pe=Symbol(),lo=Symbol(),rr=Symbol(),Po=Symbol(),F=1e-11,xr=1e12,me=1e3,_r=240,re="",Fo="var(",Re=[],co=(()=>{const t=new Map;return t.set("x","translateX"),t.set("y","translateY"),t.set("z","translateZ"),t})(),We=["perspective","translateX","translateY","translateZ","rotate","rotateX","rotateY","rotateZ","scale","scaleX","scaleY","scaleZ","skew","skewX","skewY"],Uo=We.reduce((t,e)=>({...t,[e]:e+"("}),{}),Rt=()=>{},qo=t=>t,Vo=/\)\s*[-.\d]/,Go=/(^#([\da-f]{3}){1,2}$)|(^#([\da-f]{4}){1,2}$)/i,Ho=/rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/i,Yo=/rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(-?\d+|-?\d*.\d+)\s*\)/i,Zo=/hsl\(\s*(-?\d+|-?\d*.\d+)\s*,\s*(-?\d+|-?\d*.\d+)%\s*,\s*(-?\d+|-?\d*.\d+)%\s*\)/i,Xo=/hsla\(\s*(-?\d+|-?\d*.\d+)\s*,\s*(-?\d+|-?\d*.\d+)%\s*,\s*(-?\d+|-?\d*.\d+)%\s*,\s*(-?\d+|-?\d*.\d+)\s*\)/i,Nr=/[-+]?\d*\.?\d+(?:e[-+]?\d)?/gi,uo=/^([-+]?\d*\.?\d+(?:e[-+]?\d+)?)([a-z]+|%)$/i,jo=/([a-z])([A-Z])/g,Ko=/(\*=|\+=|-=)/,zo=/var\(\s*(--[\w-]+)(?:\s*,\s*([^)]+))?\s*\)/;const Je={id:null,keyframes:null,playbackEase:null,playbackRate:1,frameRate:_r,loop:0,reversed:!1,alternate:!1,autoplay:!0,persist:!1,duration:me,delay:0,loopDelay:0,ease:"out(2)",composition:Ct.replace,modifier:qo,onBegin:Rt,onBeforeUpdate:Rt,onUpdate:Rt,onLoop:Rt,onPause:Rt,onComplete:Rt,onRender:Rt},Wo={root:Ee},pt={defaults:Je,precision:4,timeScale:1,tickThreshold:200,editor:null},fo={version:"4.5.0",engine:null};zt&&(lr.AnimeJS||(lr.AnimeJS=[]),lr.AnimeJS.push(fo));const ho=t=>t.replace(jo,"$1-$2").toLowerCase(),Gt=(t,e)=>t.indexOf(e)===0,ye=Date.now,Ht=Array.isArray,ve=t=>t&&t.constructor===Object,Ft=t=>typeof t=="number"&&!isNaN(t),jt=t=>typeof t=="string",Yt=t=>typeof t=="function",$=t=>typeof t>"u",ue=t=>$(t)||t===null,po=t=>zt&&t instanceof SVGElement,mo=t=>Go.test(t),yo=t=>Gt(t,"rgb"),go=t=>Gt(t,"hsl"),Jo=t=>mo(t)||(yo(t)||go(t))&&(t[t.length-1]===")"||!Vo.test(t)),He=t=>!pt.defaults.hasOwnProperty(t),Qo=["opacity","rotate","overflow","color"],ts=(t,e)=>{if(Qo.includes(e))return!1;if(t.getAttribute(e)||e in t){if(e==="scale"){const r=t.parentNode;return r&&r.tagName==="filter"}return!0}},cr=t=>jt(t)?parseFloat(t):t,le=Math.pow,kr=Math.sqrt,es=Math.sin,rs=Math.cos,Be=Math.abs,Ce=Math.floor,os=Math.asin,Mr=Math.PI,Pr=Math.round,Nt=(t,e,r)=>t<e?e:t>r?r:t,tt=(t,e)=>{if(e<0)return t;if(!e)return Pr(t);const r=10**e;return Pr(t*r)/r},Ye=(t,e,r)=>r===1?e:r===0?t:t+(e-t)*r,or=t=>t===1/0?xr:t===-1/0?-xr:t,fe=t=>t<=F?F:or(tt(t,11)),vt=t=>Ht(t)?[...t]:t,xo=(t,e)=>{const r={...t};for(let o in e){const s=t[o];r[o]=$(s)?e[o]:s}return r},nt=(t,e,r,o="_prev",s="_next")=>{let n=t._head,i=s;for(r&&(n=t._tail,i=o);n;){const l=n[i];e(n),n=l}},te=(t,e,r="_prev",o="_next")=>{const s=e[r],n=e[o];s?s[o]=n:t._head=n,n?n[r]=s:t._tail=s,e[r]=null,e[o]=null},ee=(t,e,r,o="_prev",s="_next")=>{let n=t._tail;for(;n&&r&&r(n,e);)n=n[o];const i=n?n[s]:t._head;n?n[s]=e:t._head=e,i?i[o]=e:t._tail=e,e[o]=n,e[s]=i};const ss=(t,e,r)=>{const o=t.style.transform;if(o){const s=t[rr];let n=0;const i=o.length;let l;for(;n<i;){for(;n<i&&o.charCodeAt(n)===32;)n++;if(n>=i)break;const a=n;for(;n<i&&o.charCodeAt(n)!==40;)n++;if(n>=i)break;const d=o.substring(a,n);let h=1;const f=n+1;let y=-1,M=-1;for(n++;n<i&&h>0;){const O=o.charCodeAt(n);O===40?h++:O===41?h--:O===44&&h===1&&(y===-1?y=n:M===-1&&(M=n)),n++}const g=n-1;d==="translate"||d==="translate3d"?(y===-1?s.translateX=o.substring(f,g).trim():(s.translateX=o.substring(f,y).trim(),M===-1?s.translateY=o.substring(y+1,g).trim():(s.translateY=o.substring(y+1,M).trim(),s.translateZ=o.substring(M+1,g).trim())),l=o.substring(f,g)):d==="scale"||d==="scale3d"?y===-1?s.scale=o.substring(f,g).trim():(s.scaleX=o.substring(f,y).trim(),M===-1?s.scaleY=o.substring(y+1,g).trim():(s.scaleY=o.substring(y+1,M).trim(),s.scaleZ=o.substring(M+1,g).trim())):s[d]=o.substring(f,g)}if(e==="translate3d"&&l)return r&&(r[e]=l),l;const c=s[e];if(!$(c))return r&&(r[e]=c),c}return e==="translate3d"?"0px, 0px, 0px":e==="rotate3d"?"0, 0, 0, 0deg":Gt(e,"scale")?"1":Gt(e,"rotate")||Gt(e,"skew")?"0deg":"0px"},_o=t=>{let e=re;for(let r=0,o=We.length;r<o;r++){const s=We[r],n=t[s];if(n!==void 0){if(s==="translateX"){const i=t.translateY;if(i!==void 0){const l=t.translateZ;l!==void 0?(e+=`translate3d(${n},${i},${l}) `,r+=2):(e+=`translate(${n},${i}) `,r+=1);continue}}if(s==="scaleX"&&t.scale===void 0){const i=t.scaleY;if(i!==void 0){const l=t.scaleZ;l!==void 0?(e+=`scale3d(${n},${i},${l}) `,r+=2):(e+=`scale(${n},${i}) `,r+=1);continue}}e+=`${Uo[s]}${n}) `}s==="rotateZ"&&t.rotate3d!==void 0&&(e+=`rotate3d(${t.rotate3d}) `)}return t.matrix!==void 0&&(e+=`matrix(${t.matrix}) `),t.matrix3d!==void 0&&(e+=`matrix3d(${t.matrix3d}) `),e};const dr=[];function ko(t,e){if(!t)return null;const r=dr.length;t:for(let o=0;o<r;o++){const s=dr[o];if(s.detect&&!s.detect(t))continue;const n=s.targetAdapters;for(let i=0,l=n.length;i<l;i++){const c=n[i];if(c.detect(t)){const a=c.props[e];if(a&&(!a.gate||a.gate(t)))return a;break t}}}for(let o=0;o<r;o++){const s=dr[o];if(s.detect&&!s.detect(t))continue;const n=s.propertyResolvers;for(let i=0,l=n.length;i<l;i++){const c=n[i](t,e);if(c)return c}}return null}const ns=t=>{const e=Ho.exec(t)||Yo.exec(t),r=$(e[4])?1:+e[4];return[+e[1],+e[2],+e[3],r]},is=t=>{const e=t.length,r=e===4||e===5;return[+("0x"+t[1]+t[r?1:2]),+("0x"+t[r?2:3]+t[r?2:4]),+("0x"+t[r?3:5]+t[r?3:6]),e===5||e===9?+(+("0x"+t[r?4:7]+t[r?4:8])/255).toFixed(3):1]},ur=(t,e,r)=>(r<0&&(r+=1),r>1&&(r-=1),r<1/6?t+(e-t)*6*r:r<1/2?e:r<2/3?t+(e-t)*(2/3-r)*6:t),as=t=>{const e=Zo.exec(t)||Xo.exec(t),r=+e[1]/360,o=+e[2]/100,s=+e[3]/100,n=$(e[4])?1:+e[4];let i,l,c;if(o===0)i=l=c=s;else{const a=s<.5?s*(1+o):s+o-s*o,d=2*s-a;i=tt(ur(d,a,r+1/3)*255,0),l=tt(ur(d,a,r)*255,0),c=tt(ur(d,a,r-1/3)*255,0)}return[i,l,c,n]},ls=t=>yo(t)?ns(t):mo(t)?is(t):go(t)?as(t):[0,0,0,1];const mt=(t,e)=>$(t)?e:t,Fr=(t,e)=>{const r=t.match(zo),o=e[pe]?e:document.documentElement;let s=getComputedStyle(o)?.getPropertyValue(r[1]);return(!s||s.trim()===re)&&r[2]&&(s=r[2].trim()),s||0},qt=(t,e,r,o,s,n)=>{if(Yt(t)){if(!s){const l=t(e,r,o,n);return isNaN(+l)?l||0:+l}const i=()=>{const l=t(e,r,o,n);return isNaN(+l)?l||0:+l};return s.func=i,i()}if(jt(t)&&Gt(t,Fo)){if(!s)return Fr(t,e);const i=()=>Fr(t,e);return s.func=i,i()}return t},bo=(t,e)=>t[pe]?t[lo]&&ts(t,e)?st.ATTRIBUTE:We.includes(e)||co.get(e)?st.TRANSFORM:Gt(e,"--")?st.CSS_VAR:e in t.style?st.CSS:e in t?st.OBJECT:st.ATTRIBUTE:st.OBJECT,Ur=(t,e,r)=>{const o=t.style[e];o&&r&&(r[e]=o);const s=o||getComputedStyle(t[Po]||t).getPropertyValue(e);return s==="auto"?"0":s},ce=(t,e,r,o)=>{const s=$(r)?bo(t,e):r,n=ko(t,e);if(n){const i=n.get(t);return i&&o&&(o[e]=i),i??0}if(s===st.OBJECT){const i=t[e];return i&&o&&(o[e]=i),i||0}if(s===st.ATTRIBUTE){const i=t.getAttribute(e);return i&&o&&(o[e]=i),i}return s===st.TRANSFORM?ss(t,e,o):s===st.CSS_VAR?Ur(t,e,o).trimStart():Ur(t,e,o)},Ze=(t,e,r)=>r==="-"?t-e:r==="+"?t+e:t*e,Lr=()=>({t:B.NUMBER,n:0,u:null,o:null,d:null,s:null}),At=(t,e)=>{if(e.t=B.NUMBER,e.n=0,e.u=null,e.o=null,e.d=null,e.s=null,!t)return e;const r=+t;if(!isNaN(r))return e.n=r,e;let o=t;o[1]==="="&&(e.o=o[0],o=o.slice(2));const s=o.includes(" ")?!1:uo.exec(o);if(s)return e.t=B.UNIT,e.n=+s[1],e.u=s[2],e;if(e.o)return e.n=+o,e;if(Jo(o))return e.t=B.COLOR,e.d=ls(o),e;{const n=o.match(Nr);return e.t=B.COMPLEX,e.d=n?n.map(Number):[],e.s=o.split(Nr)||[],e}},qr=(t,e)=>(e.t=t._valueType,e.n=t._toNumber,e.u=t._unit,e.o=null,e.d=vt(t._toNumbers),e.s=vt(t._strings),e),Dt=Lr(),Co=(t,e,r)=>{const o=t._modifier,s=t._fromNumbers,n=t._toNumbers,i=t._strings;let l=i[0];for(let c=0,a=n.length;c<a;c++){const d=o(tt(Ye(s[c],n[c],e),r)),h=i[c+1];l+=`${h?d+h:d}`,t._numbers[c]=d}return l};const Xe=(t,e,r,o,s)=>{const n=t.parent,i=t.duration,l=t.completed,c=t.iterationDuration,a=t.iterationCount,d=t._currentIteration,h=t._loopDelay,f=t._reversed,y=t._alternate,M=t._hasChildren,g=t._delay,O=t._currentTime,m=g+c,U=e-g,W=Nt(O,-g,i),T=Nt(U,-g,i),v=U-O,_=T>0,X=T>=i,J=i<=F,D=s===St.FORCE;let Q=0,dt=U,wt=0;if(a>1){const z=c+(X?0:h),q=~~(T/z);t._currentIteration=Nt(q,0,a),X&&t._currentIteration--,Q=t._currentIteration%2,dt=T-q*z||0}const C=f^(y&&Q),L=t._ease;let N=X?C?0:i:C?c-dt:dt;L&&(N=c*L(N/c)||0);const j=(n?n.backwards:U<O)?!C:!!C;if(t._currentTime=U,t._iterationTime=N,t.backwards=j,_&&!t.began?(t.began=!0,!r&&!(n&&(j||!n.began))&&t.onBegin(t)):U<=0&&(t.began=!1),!r&&!M&&_&&t._currentIteration!==d&&t.onLoop(t),D||s===St.AUTO&&(e>=(n&&g>0?0:g)&&e<=m||e<=g&&W>g||e>=m&&W!==i)||N>=m&&W!==i||N<=g&&W>0&&!X||e<=W&&W===i&&l||X&&!l&&J){if(_&&(t.computeDeltaTime(W),r||t.onBeforeUpdate(t)),!M){const z=D||(j?v*-1:v)>=pt.tickThreshold,q=tt(t._offset+(n?n._offset:0)+g+N,12);let u=t._head,S,Y,H,Tt,p=0;for(;u;){const x=u._composition,b=u._currentTime,et=u._changeDuration,k=u._absoluteStartTime+u._changeDuration,I=u._nextRep,at=u._prevRep,lt=x!==Ct.none,E=at?at._absoluteStartTime+at._changeDuration:0,Z=at&&at.parent!==u.parent,xt=!I||I._isOverridden?k:I.parent===u.parent?k+I._delay:I._absoluteStartTime<I._absoluteUpdateStartTime?I._absoluteStartTime:I._absoluteUpdateStartTime;if((z||(b!==et||q<=xt||at&&!Z&&(!I||I.parent!==u.parent))&&(b!==0||q>=u._absoluteStartTime||Z&&!u._hasFromValue&&!at._isOverridden&&q>=E||I&&!I._isOverridden&&I.parent===u.parent&&I._currentTime!==0&&N<I._startTime))&&(!at||Z||N>=u._startTime)&&(!lt||!u._isOverridden&&(!u._isOverlapped||q<=k)&&(!I||I._isOverridden||q<=xt)&&(!at||at._isOverridden||(Z?q>=u._absoluteStartTime||!u._hasFromValue&&q>=E:q>=E+u._delay)))){const _t=u._currentTime=Nt(N-u._startTime,0,et),K=u._ease(_t/u._updateDuration),it=u._modifier,yt=u._valueType,ht=u._tweenType,Et=ht===st.OBJECT,ut=yt===B.NUMBER,gt=ut&&Et||K===0||K===1?-1:pt.precision;let R,rt;if(ut)R=rt=it(tt(Ye(u._fromNumber,u._toNumber,K),gt));else if(yt===B.UNIT)rt=it(tt(Ye(u._fromNumber,u._toNumber,K),gt)),R=`${rt}${u._unit}`;else if(yt===B.COLOR){const G=u._numbers,ct=u._fromNumbers,V=u._toNumbers,kt=1-K,ft=ct[0],Zt=ct[1],Bt=ct[2],oe=V[0],Wt=V[1],ge=V[2];G[0]=it(Math.sqrt(ft*ft*kt+oe*oe*K)),G[1]=it(Math.sqrt(Zt*Zt*kt+Wt*Wt*K)),G[2]=it(Math.sqrt(Bt*Bt*kt+ge*ge*K)),G[3]=it(Ye(ct[3],V[3],K)),(!u._setter||o)&&(R=`rgba(${tt(G[0],0)},${tt(G[1],0)},${tt(G[2],0)},${G[3]})`)}else yt===B.COMPLEX&&(R=Co(u,K,gt));if(lt&&(u._number=rt),!o&&x!==Ct.blend){const G=u.property;S=u.target,u._setter?u._setter(S,rt,u):Et?S[G]=R:ht===st.ATTRIBUTE?S.setAttribute(G,R):(Y=S.style,ht===st.TRANSFORM?(S!==H&&(H=S,Tt=S[rr]),Tt[G]=R,p=1):ht===st.CSS?Y[G]=R:ht===st.CSS_VAR&&Y.setProperty(G,R)),_&&(wt=1)}else u._value=R}else b&&at&&!Z&&N<u._startTime&&(u._currentTime=0);p&&u._renderTransforms&&(Y.transform=_o(Tt),p=0),u=u._next}!r&&wt&&t.onRender(t)}!r&&_&&t.onUpdate(t)}return n&&J?!r&&(n.began&&!j&&U>0&&!l||j&&U<=F&&l)&&(t.onComplete(t),t.completed=!j):_&&X?a===1/0?t._startTime+=t.duration:t._currentIteration>=a-1&&(t.paused=!0,!l&&!M&&(t.completed=!0,!r&&!(n&&(j||!n.began))&&(t.onComplete(t),t._resolve(t)))):t.completed=!1,wt},Qt=(t,e,r,o,s)=>{const n=t._currentIteration;if(Xe(t,e,r,o,s),t._hasChildren){const i=t,l=i.backwards,c=o?e:i._iterationTime,a=ye();let d=0,h=!0;if(!o&&i._currentIteration!==n){const f=i.iterationDuration;nt(i,y=>{if(!l)!y.completed&&!y.backwards&&y._currentTime<y.iterationDuration&&Xe(y,f,r,1,St.FORCE),y.began=!1,y.completed=!1;else{const M=y.duration,g=y._offset+y._delay,O=g+M;!r&&M<=F&&(!g||O===f)&&y.onComplete(y)}}),r||i.onLoop(i)}nt(i,f=>{const y=tt((c-f._offset)*f._speed,12);if(l&&y>f._delay+f.duration)return;const M=f._fps<i._fps?f.requestTick(a):s;d+=Xe(f,y,r,o,M),!f.completed&&h&&(h=!1)},l),!r&&d&&i.onRender(i),(h||l)&&i._currentTime>=i.duration&&(i.paused=!0,i.completed||(i.completed=!0,r||(i.onComplete(i),i._resolve(i))))}};const Vr={},To=(t,e,r)=>{if(r===st.TRANSFORM){const o=co.get(t);return o||t}else if(r===st.CSS||r===st.ATTRIBUTE&&po(e)&&t in e.style){const o=Vr[t];if(o)return o;{const s=t&&ho(t);return Vr[t]=s,s}}else return t},Er=(t,e=!1)=>{if(t._hasChildren)nt(t,r=>Er(r,e),!0);else{const r=t;r.pause(),nt(r,o=>{const s=o.property,n=o.target,i=o._tweenType,l=o._inlineValue,c=ue(l)||l===re;if(o._setter){if(!e&&!c){if(At(l,Dt),Dt.d){const a=Dt.d,d=o._numbers;for(let h=0,f=a.length;h<f;h++)d[h]=a[h]}else o._number=Dt.n;o._setter(o.target,o._number,o)}}else if(i===st.OBJECT)!e&&!c&&(n[s]=l);else if(n[pe])if(i===st.ATTRIBUTE)e||(c?n.removeAttribute(s):n.setAttribute(s,l));else{const a=n.style;if(i===st.TRANSFORM){const d=n[rr];c?delete d[s]:d[s]=l,o._renderTransforms&&(Object.keys(d).length?a.transform=_o(d):a.removeProperty("transform"))}else c?a.removeProperty(ho(s)):a[s]=l}n[pe]&&r._tail===o&&r.targets.forEach(a=>{a.getAttribute&&a.getAttribute("style")===re&&a.removeAttribute("style")})})}return t};class vo{constructor(e=0){this.deltaTime=0,this._currentTime=e,this._lastTickTime=e,this._startTime=e,this._lastTime=e,this._frameDuration=me/_r,this._fps=_r,this._speed=1,this._hasChildren=!1,this._head=null,this._tail=null}get fps(){return this._fps}set fps(e){const r=+e,o=r<F?F:r,s=me/o;o>Je.frameRate&&(Je.frameRate=o),this._fps=o,this._frameDuration=s}get speed(){return this._speed}set speed(e){const r=+e;this._speed=r<F?F:r}requestTick(e){const r=this._frameDuration,o=e-this._lastTickTime,s=r*.25,n=s<4?s:4;return o+n<r?St.NONE:(this._lastTickTime=o>=r?e-o%r:e,St.AUTO)}computeDeltaTime(e){const r=e-this._lastTime;return this.deltaTime=r,this._lastTime=e,r}}const he={animation:null,update:Rt},cs=t=>{let e=he.animation;return e||(e={duration:F,computeDeltaTime:Rt,_offset:0,_delay:0,_head:null,_tail:null},he.animation=e,he.update=()=>{t.forEach(r=>{for(let o in r){const s=r[o],n=s._head;if(n){const i=n._valueType,l=i===B.COMPLEX||i===B.COLOR?vt(n._fromNumbers):null;let c=n._fromNumber,a=s._tail;for(;a&&a!==n;){if(l)for(let d=0,h=a._numbers.length;d<h;d++)l[d]+=a._numbers[d];else c+=a._number;a=a._prevAdd}n._toNumber=c,n._toNumbers=l}}}),Xe(e,1,1,0,St.FORCE)}),e};const wo=zt?requestAnimationFrame:setImmediate,ds=zt?cancelAnimationFrame:clearImmediate;class us extends vo{constructor(e){super(e),this.useDefaultMainLoop=!0,this.pauseOnDocumentHidden=!0,this.defaults=Je,this.paused=!0,this.reqId=0}update(){const e=this._currentTime=ye();if(this.requestTick(e)){this.computeDeltaTime(e);const r=this._speed,o=this._fps;let s=this._head;for(;s;){const n=s._next;s.paused?(te(this,s),this._hasChildren=!!this._tail,s._running=!1,s.completed&&!s._cancelled&&s.cancel()):Qt(s,(e-s._startTime)*s._speed*r,0,0,s._fps<o?s.requestTick(e):St.AUTO),s=n}he.update()}}wake(){return this.useDefaultMainLoop&&!this.reqId&&(this.requestTick(ye()),this.reqId=wo(Mo)),this}pause(){if(this.reqId)return this.paused=!0,fs()}resume(){if(this.paused)return this.paused=!1,nt(this,e=>e.resetTime()),this.wake()}get speed(){return this._speed*(pt.timeScale===1?1:me)}set speed(e){const r=e*pt.timeScale;this._speed!==r&&(this._speed=r,nt(this,o=>o.speed=o._speed))}get timeUnit(){return pt.timeScale===1?"ms":"s"}set timeUnit(e){const o=e==="s",s=o?.001:1;if(pt.timeScale!==s){pt.timeScale=s,pt.tickThreshold=200*s;const n=o?.001:me;this.defaults.duration*=n,this._speed*=n}}get precision(){return pt.precision}set precision(e){pt.precision=e}}const bt=(()=>{const t=new us(ye());return zt&&(fo.engine=t,Ee.addEventListener("visibilitychange",()=>{t.pauseOnDocumentHidden&&(Ee.hidden?t.pause():t.resume())})),t})(),Mo=()=>{bt._head?(bt.reqId=wo(Mo),bt.update()):bt.reqId=0},fs=()=>(ds(bt.reqId),bt.reqId=0,bt);const Qe={_rep:new WeakMap,_add:new Map},$r=(t,e,r="_rep")=>{const o=Qe[r];let s=o.get(t);return s||(s={},o.set(t,s)),s[e]?s[e]:s[e]={_head:null,_tail:null}},hs=(t,e)=>t._isOverridden||t._absoluteStartTime>e._absoluteStartTime,je=t=>{t._isOverlapped=1,t._isOverridden=1,t._changeDuration=F,t._currentTime=F},Lo=(t,e)=>{const r=t._composition;if(r===Ct.replace){const o=t._absoluteStartTime;ee(e,t,hs,"_prevRep","_nextRep");const s=t._prevRep;if(s){const n=s.parent,i=s._absoluteEndTime;if(t.parent.id!==n.id&&n.iterationCount>1&&i+(n.duration-n.iterationDuration)>o){je(s);let a=s._prevRep;for(;a&&a.parent.id===n.id;)je(a),a=a._prevRep}const l=t._absoluteUpdateStartTime;if(i>l){const a=s._startTime,d=i-(a+s._updateDuration),h=tt(l-d-a,12);s._changeDuration=h,s._currentTime=h,s._isOverlapped=1,h<F&&je(s)}const c=t.parent.parent;if(!c||c!==n.parent){let a=!0;if(nt(n,d=>{d._isOverlapped||(a=!1)}),a){const d=n.parent;if(d){let h=!0;nt(d,f=>{f!==n&&nt(f,y=>{y._isOverlapped||(h=!1)})}),h&&d.cancel()}else n.cancel()}}}}else if(r===Ct.blend){const o=$r(t.target,t.property,"_add"),s=cs(Qe._add);let n=o._head;n||(n={...t},n._composition=Ct.replace,n._updateDuration=F,n._startTime=0,n._numbers=vt(t._fromNumbers),n._number=0,n._next=null,n._prev=null,ee(o,n),ee(s,n));const i=t._toNumber;if(t._fromNumber=n._fromNumber-i,t._toNumber=0,t._numbers=vt(t._fromNumbers),t._number=0,n._fromNumber=i,t._toNumbers.length){const l=vt(t._toNumbers);l.forEach((c,a)=>{t._fromNumbers[a]=n._fromNumbers[a]-c,t._toNumbers[a]=0}),n._fromNumbers=l}ee(o,t,null,"_prevAdd","_nextAdd")}return t},Eo=t=>{const e=t._composition;if(e!==Ct.none){const r=t.target,o=t.property,i=Qe._rep.get(r)[o];if(te(i,t,"_prevRep","_nextRep"),e===Ct.blend){const l=Qe._add,c=l.get(r);if(!c)return;const a=c[o],d=he.animation;te(a,t,"_prevAdd","_nextAdd");const h=a._head;if(h&&h===a._tail){te(a,h,"_prevAdd","_nextAdd"),te(d,h);let f=!0;for(let y in c)if(c[y]._head){f=!1;break}f&&l.delete(r)}}}return t},Gr=(t,e,r)=>{let o=!1;return nt(e,s=>{const n=s.target;if(t.includes(n)){const i=s.property,l=s._tweenType,c=To(r,n,l);(!c||c&&c===i)&&(s.parent._tail===s&&s._tweenType===st.TRANSFORM&&s._prev&&s._prev._tweenType===st.TRANSFORM&&(s._prev._renderTransforms=1),te(e,s),Eo(s),o=!0)}},!0),o},$o=(t,e,r)=>{const o=e||bt;let s;if(o._hasChildren){let n=0;nt(o,i=>{if(!i._hasChildren)if(s=Gr(t,i,r),s&&!i._head)i.cancel(),te(o,i);else{const c=i._offset+i._delay+i.duration;c>n&&(n=c)}i._head?$o(t,i,r):i._hasChildren=!1},!0),$(o.iterationDuration)||(o.iterationDuration=n)}else s=Gr(t,o,r);s&&!o._head&&(o._hasChildren=!1,o.cancel&&o.cancel())};const Hr=t=>(t.paused=!0,t.began=!1,t.completed=!1,t),br=t=>(t._cancelled&&(t._hasChildren?nt(t,br):nt(t,e=>{e._composition!==Ct.none&&Lo(e,$r(e.target,e.property))}),t._cancelled=0),t);let Yr=0;const ps=(t,e)=>t._priority>e._priority;class Sr extends vo{constructor(e={},r=null,o=0){super(0),++Yr;const{id:s,delay:n,duration:i,reversed:l,alternate:c,loop:a,loopDelay:d,autoplay:h,frameRate:f,playbackRate:y,priority:M,onComplete:g,onLoop:O,onPause:m,onBegin:U,onBeforeUpdate:W,onUpdate:T}=e,v=r?0:bt._lastTickTime,_=r?r.defaults:pt.defaults,X=Yt(n)||$(n)?_.delay:+n,J=Yt(i)||$(i)?1/0:+i,D=mt(a,_.loop),Q=mt(d,_.loopDelay);let dt=D===!0||D===1/0||D<0?1/0:D+1,wt=0;r?wt=o:(bt.reqId||bt.requestTick(ye()),wt=(bt._lastTickTime-bt._startTime)*pt.timeScale),this.id=$(s)?Yr:s,this.parent=r,this.duration=or((J+Q)*dt-Q)||F,this.backwards=!1,this.paused=!0,this.began=!1,this.completed=!1,this.onBegin=U||_.onBegin,this.onBeforeUpdate=W||_.onBeforeUpdate,this.onUpdate=T||_.onUpdate,this.onLoop=O||_.onLoop,this.onPause=m||_.onPause,this.onComplete=g||_.onComplete,this.iterationDuration=J,this.iterationCount=dt,this._autoplay=r?!1:mt(h,_.autoplay),this._offset=wt,this._delay=X,this._loopDelay=Q,this._iterationTime=0,this._currentIteration=0,this._resolve=Rt,this._running=!1,this._reversed=+mt(l,_.reversed),this._reverse=this._reversed,this._cancelled=0,this._alternate=mt(c,_.alternate),this._prev=null,this._next=null,this._lastTickTime=v,this._startTime=v,this._lastTime=v,this._fps=mt(f,_.frameRate),this._speed=mt(y,_.playbackRate),this._priority=+mt(M,1)}get cancelled(){return!!this._cancelled}set cancelled(e){e?this.cancel():this.reset(!0).play()}get currentTime(){return Nt(tt(this._currentTime,pt.precision),-this._delay,this.duration)}set currentTime(e){const r=this.paused;this.pause().seek(+e),r||this.resume()}get iterationCurrentTime(){return Nt(tt(this._iterationTime,pt.precision),0,this.iterationDuration)}set iterationCurrentTime(e){this.currentTime=this.iterationDuration*this._currentIteration+e}get progress(){return Nt(tt(this._currentTime/this.duration,10),0,1)}set progress(e){this.currentTime=this.duration*e}get iterationProgress(){return Nt(tt(this._iterationTime/this.iterationDuration,10),0,1)}set iterationProgress(e){const r=this.iterationDuration;this.currentTime=r*this._currentIteration+r*e}get currentIteration(){return this._currentIteration}set currentIteration(e){this.currentTime=this.iterationDuration*Nt(+e,0,this.iterationCount-1)}get reversed(){return!!this._reversed}set reversed(e){e?this.reverse():this.play()}get speed(){return super.speed}set speed(e){super.speed=e,this.resetTime()}reset(e=!1){return br(this),this._reversed&&!this._reverse&&(this.reversed=!1),this._iterationTime=this.iterationDuration,Qt(this,0,1,~~e,St.FORCE),Hr(this),this._hasChildren&&nt(this,Hr),this}init(e=!1){this.fps=this._fps,this.speed=this._speed,!e&&this._hasChildren&&Qt(this,this.duration,1,~~e,St.FORCE),this.reset(e);const r=this._autoplay;return r===!0?this.resume():r&&!$(r.linked)&&r.link(this),this}resetTime(){const e=1/(this._speed*bt._speed);return this._startTime=ye()-(this._currentTime+this._delay)*e,this}pause(){return this.paused?this:(this.paused=!0,this.onPause(this),this)}resume(){return this.paused?(this.paused=!1,this.duration<=F&&!this._hasChildren?Qt(this,F,0,0,St.FORCE):(this._running||(ee(bt,this,ps),bt._hasChildren=!0,this._running=!0),this.resetTime(),this._startTime-=12,bt.wake()),this):this}restart(){return this.reset().resume()}seek(e,r=0,o=0){br(this),this.completed=!1;const s=this.paused;return this.paused=!0,Qt(this,e+this._delay,~~r,~~o,St.AUTO),s?this:this.resume()}alternate(){const e=this._reversed,r=this.iterationCount,o=this.iterationDuration,s=r===1/0?Ce(xr/o):r;return this._reversed=+(this._alternate&&!(s%2)?e:!e),r===1/0?this.iterationProgress=this._reversed?1-this.iterationProgress:this.iterationProgress:this.seek(o*s-this._currentTime),this.resetTime(),this}play(){return this._reversed&&this.alternate(),this.resume()}reverse(){return this._reversed||this.alternate(),this.resume()}cancel(){return this._hasChildren?nt(this,e=>e.cancel(),!0):nt(this,Eo),this._cancelled=1,this.pause()}stretch(e){const r=this.duration,o=fe(e);if(r===o)return this;const s=e/r,n=e<=F;return this.duration=n?F:o,this.iterationDuration=n?F:fe(this.iterationDuration*s),this._offset*=s,this._delay*=s,this._loopDelay*=s,this}revert(){Qt(this,0,1,0,St.AUTO);const e=this._autoplay;return e&&e.linked&&e.linked===this&&e.revert(),this.cancel()}complete(e=0){return this.seek(this.duration,e).cancel()}then(e=Rt){const r=this.then,o=()=>{this.then=null,e(this),this.then=r,this._resolve=Rt};return new Promise(s=>(this._resolve=()=>s(o()),this.completed&&this._resolve(),this))}}function Zr(t){const e=jt(t)?Wo.root.querySelectorAll(t):t;if(e instanceof NodeList||e instanceof HTMLCollection)return e}function Cr(t){if(ue(t))return[];if(!zt)return Ht(t)&&t.flat(1/0)||[t];if(Ht(t)){const r=t.flat(1/0),o=[];for(let s=0,n=r.length;s<n;s++){const i=r[s];if(!ue(i)){const l=Zr(i);if(l)for(let c=0,a=l.length;c<a;c++){const d=l[c];if(!ue(d)){let h=!1;for(let f=0,y=o.length;f<y;f++)if(o[f]===d){h=!0;break}h||o.push(d)}}else{let c=!1;for(let a=0,d=o.length;a<d;a++)if(o[a]===i){c=!0;break}c||o.push(i)}}}return o}const e=Zr(t);return e?Array.from(e):[t]}function So(t){const e=Cr(t),r=e.length;for(let o=0;o<r;o++){const s=e[o];if(!s[Dr]){s[Dr]=!0;const n=po(s);(s.nodeType||n)&&(s[pe]=!0,s[lo]=n,s[rr]={})}}return e}const fr={deg:1,rad:180/Mr,turn:360},Xr={},jr=(t,e,r,o=!1)=>{const s=e.u,n=e.n;if(e.t===B.UNIT&&s===r)return e;const i=n+s+r,l=Xr[i];if(!$(l)&&!o)e.n=l;else{let c;if(s in fr)c=n*fr[s]/fr[r];else{const d=t.cloneNode(),h=t.parentNode,f=h&&h!==Ee?h:Ee.body;f.appendChild(d);const y=d.style;y.width=100+s;const M=d.offsetWidth||100;y.width=100+r;const g=d.offsetWidth||100,O=M/g;f.removeChild(d),c=O*n}e.n=c,Xr[i]=c}return e.t,B.UNIT,e.u=r,e};const Kt=t=>t;const _e=(t=1.68)=>e=>le(e,+t),Tr={in:t=>e=>t(e),out:t=>e=>1-t(1-e),inOut:t=>e=>e<.5?t(e*2)/2:1-t(e*-2+2)/2,outIn:t=>e=>e<.5?(1-t(1-e*2))/2:(t(e*2-1)+1)/2},ms=Mr/2,Kr=Mr*2,zr={[re]:_e,Quad:_e(2),Cubic:_e(3),Quart:_e(4),Quint:_e(5),Sine:t=>1-rs(t*ms),Circ:t=>1-kr(1-t*t),Expo:t=>t?le(2,10*t-10):0,Bounce:t=>{let e,r=4;for(;t<((e=le(2,--r))-1)/11;);return 1/le(4,3-r)-7.5625*le((e*3-2)/22-t,2)},Back:(t=1.7)=>e=>(+t+1)*e*e*e-+t*e*e,Elastic:(t=1,e=.3)=>{const r=Nt(+t,1,10),o=Nt(+e,F,2),s=o/Kr*os(1/r),n=Kr/o;return i=>i===0||i===1?i:-r*le(2,-10*(1-i))*es((1-i-s)*n)}},hr=(()=>{const t={linear:Kt,none:Kt};for(let e in Tr)for(let r in zr){const o=zr[r],s=Tr[e];t[e+r]=r===re||r==="Back"||r==="Elastic"?(n,i)=>s(o(n,i)):s(o)}return t})(),Oe={linear:Kt,none:Kt},ys=t=>{if(Oe[t])return Oe[t];if(t.indexOf("(")<=-1){const r=Tr[t]||t.includes("Back")||t.includes("Elastic")?hr[t]():hr[t];return r?Oe[t]=r:Kt}else{const e=t.slice(0,-1).split("("),r=hr[e[0]];return r?Oe[t]=r(...e[1].split(",")):Kt}},Wr=["steps(","irregular(","linear(","cubicBezier("],tr=t=>{if(jt(t)){for(let r=0,o=Wr.length;r<o;r++)if(Gt(t,Wr[r]))return console.warn(`String syntax for \`ease: "${t}"\` has been removed from the core and replaced by importing and passing the easing function directly: \`ease: ${t}\``),Kt}return Yt(t)?t:jt(t)?ys(t):Kt};const w=Lr(),A=Lr(),se={},De={func:null},Ne={func:null},Pe=[null],ne=[null,null],Fe={to:null};let gs=0,Jr=0,Xt,Pt;const xs=(t,e)=>{const r={};if(Ht(t)){const o=[].concat(...t.map(s=>Object.keys(s))).filter(He);for(let s=0,n=o.length;s<n;s++){const i=o[s],l=t.map(c=>{const a={};for(let d in c){const h=c[d];He(d)?d===i&&(a.to=h):a[d]=h}return a});r[i]=l}}else{const o=mt(e.duration,pt.defaults.duration);Object.keys(t).map(n=>({o:parseFloat(n)/100,p:t[n]})).sort((n,i)=>n.o-i.o).forEach(n=>{const i=n.o,l=n.p;for(let c in l)if(He(c)){let a=r[c];a||(a=r[c]=[]);const d=i*o;let h=a.length,f=a[h-1];const y={to:l[c]};let M=0;for(let g=0;g<h;g++)M+=a[g].duration;h===1&&(y.from=f.to),l.ease&&(y.ease=l.ease),y.duration=d-(h?M:0),a.push(y)}return n});for(let n in r){const i=r[n];let l;for(let c=0,a=i.length;c<a;c++){const d=i[c],h=d.ease;d.ease=l||void 0,l=h}i[0].duration||i.shift()}}return r};class Ir extends Sr{constructor(e,r,o,s,n=!1,i=0,l){super(r,o,s),this._head,this._tail,++Jr;const c=So(e),a=c.length,d=r.keyframes,h=d?xo(xs(d,r),r):r,{id:f,delay:y,duration:M,ease:g,playbackEase:O,modifier:m,composition:U,onRender:W}=h,T=o?o.defaults:pt.defaults,v=mt(g,T.ease),_=mt(O,T.playbackEase),X=_?tr(_):null,J=!$(v.ease),D=J?v.ease:mt(g,X?"linear":T.ease),Q=J?v.settlingDuration:mt(M,T.duration),dt=mt(y,T.delay),wt=m||T.modifier,C=$(U)&&a>=me?Ct.none:$(U)?T.composition:U,L=this._offset+(o?o._offset:0);J&&(v.parent=this);let N=NaN,j=NaN,z=0,q=0;for(let u=0;u<a;u++){const S=c[u],Y=i||u,H=l||c;let Tt=NaN,p=NaN;for(let x in h)if(He(x)){const b=bo(S,x),et=ko(S,x),k=To(x,S,b);let I=h[x];const at=Ht(I);if(n&&!at&&(ne[0]=I,ne[1]=I,I=ne),at){const K=I.length,it=!ve(I[0]);K===2&&it?(Fe.to=I,Pe[0]=Fe,Xt=Pe):K>2&&it?(Xt=[],I.forEach((yt,ht)=>{ht?ht===1?(ne[1]=yt,Xt.push(ne)):Xt.push(yt):ne[0]=yt})):Xt=I}else Pe[0]=I,Xt=Pe;let lt=null,E=null,Z=NaN,xt=0,_t=0;for(let K=Xt.length;_t<K;_t++){const it=Xt[_t];ve(it)?Pt=it:(Fe.to=it,Pt=Fe),De.func=null,Ne.func=null;const yt=qt(mt(Pt.composition,C),S,Y,H,null,null),ht=Ft(yt)?yt:Ct[yt];!lt&&ht!==Ct.none&&(lt=$r(S,k));const Et=lt?lt._tail:null,ut=o&&Et&&Et.parent.parent===o?Et:E,gt=qt(Pt.to,S,Y,H,De,ut);let R;ve(gt)&&!$(gt.to)?(Pt=gt,R=gt.to):R=gt;const rt=qt(Pt.from,S,Y,H,Ne,ut),G=Pt.ease||D,ct=qt(G,S,Y,H,null,ut),V=Yt(ct)||jt(ct)?ct:G,kt=!$(V)&&!$(V.ease),ft=kt?V.ease:V,Zt=kt?V.settlingDuration:qt(mt(Pt.duration,K>1?qt(Q,S,Y,H,null,ut)/K:Q),S,Y,H,null,ut),Bt=qt(mt(Pt.delay,_t?0:dt),S,Y,H,null,ut),oe=Pt.modifier||wt,Wt=!$(rt),ge=!$(R),xe=Ht(R),Bo=xe||Wt&&ge,Oo=E?xt:0,sr=E?xt+Bt:Bt,nr=tt(L+sr,12),Do=tt(L+Oo,12);!q&&(Wt||xe)&&(q=1);let It=E;if(ht!==Ct.none){let P=lt._head;for(;P&&P._absoluteStartTime<=nr;)if(P._isOverridden||(It=P),P=P._nextRep,P&&P._absoluteStartTime>=nr)for(;P;)je(P),P=P._nextRep}if(Bo){At(xe?qt(R[0],S,Y,H,Ne,ut):rt,w),At(xe?qt(R[1],S,Y,H,De,ut):R,A);const P=ce(S,k,b,se);w.t===B.NUMBER&&(It?It._valueType===B.UNIT&&(w.t=B.UNIT,w.u=It._unit):(At(P,Dt),Dt.t===B.UNIT&&(w.t=B.UNIT,w.u=Dt.u)))}else ge?At(R,A):E?qr(E,A):At(o&&It&&It.parent.parent===o?It._value:ce(S,k,b,se),A),Wt?At(rt,w):E?qr(E,w):At(o&&It&&It.parent.parent===o?It._value:ce(S,k,b,se),w);if(w.o&&(w.n=Ze(It?It._toNumber:At(ce(S,k,b,se),Dt).n,w.n,w.o)),A.o&&(A.n=Ze(w.n,A.n,A.o)),w.t!==A.t){if(w.t===B.COMPLEX||A.t===B.COMPLEX){const P=w.t===B.COMPLEX?w:A,Mt=w.t===B.COMPLEX?A:w;Mt.t=B.COMPLEX,Mt.s=vt(P.s),Mt.d=P.d.map(()=>Mt.n)}else if(w.t===B.UNIT||A.t===B.UNIT){const P=w.t===B.UNIT?w:A,Mt=w.t===B.UNIT?A:w;Mt.t=B.UNIT,Mt.u=P.u}else if(w.t===B.COLOR||A.t===B.COLOR){const P=w.t===B.COLOR?w:A,Mt=w.t===B.COLOR?A:w;Mt.t=B.COLOR,Mt.d=P.d.map(()=>0)}}if(w.u!==A.u){let P=A.u?w:A;P=jr(S,P,A.u?A.u:w.u,!1)}if(A.d&&w.d&&A.d.length!==w.d.length){const P=w.d.length>A.d.length?w:A,Mt=P===w?A:w;Mt.d=P.d.map((Ks,Or)=>$(Mt.d[Or])?0:Mt.d[Or]),Mt.s=vt(P.s)}const ir=tt(+Zt||F,12);let Ar=se[k];ue(Ar)||(se[k]=null);const No=et?et.set:null;xt=tt(sr+ir,12);const Ae=w.d,Rr=A.d,Br=A.s,$t={parent:this,id:gs++,property:k,target:S,_value:null,_toFunc:De.func,_fromFunc:Ne.func,_ease:tr(ft),_fromNumbers:Ae?vt(Ae):Re,_toNumbers:Rr?vt(Rr):Re,_strings:Br?vt(Br):Re,_fromNumber:w.n,_toNumber:A.n,_numbers:Ae?vt(Ae):Re,_number:w.n,_unit:A.u,_modifier:oe,_currentTime:0,_startTime:sr,_delay:+Bt,_updateDuration:ir,_changeDuration:ir,_absoluteStartTime:nr,_absoluteUpdateStartTime:Do,_absoluteEndTime:tt(L+xt,12),_hasFromValue:Wt||xe?1:0,_tweenType:b,_setter:No,_valueType:A.t,_composition:ht,_isOverlapped:0,_isOverridden:0,_renderTransforms:0,_inlineValue:Ar,_prevRep:null,_nextRep:null,_prevAdd:null,_nextAdd:null,_prev:null,_next:null};ht!==Ct.none&&Lo($t,lt);const ar=$t._valueType;if(ar===B.COMPLEX)$t._value=Co($t,1,-1);else if(ar===B.UNIT)$t._value=`${oe($t._toNumber)}${$t._unit}`;else if(ar===B.COLOR){const P=A.d;$t._value=`rgba(${tt(P[0],0)},${tt(P[1],0)},${tt(P[2],0)},${P[3]})`}else $t._value=oe($t._toNumber);isNaN(Z)&&(Z=$t._startTime),E=$t,z++,ee(this,$t)}(isNaN(j)||Z<j)&&(j=Z),(isNaN(N)||xt>N)&&(N=xt),b===st.TRANSFORM&&(Tt=z-_t,p=z)}if(!isNaN(Tt)){let x=0;nt(this,b=>{x>=Tt&&x<p&&(b._renderTransforms=1,b._composition===Ct.blend&&nt(he.animation,et=>{et.id===b.id&&(et._renderTransforms=1)})),x++})}}a||console.warn("No target found. Make sure the element you're trying to animate is accessible before creating your animation."),j?(nt(this,u=>{u._startTime-u._delay||(u._delay-=j),u._startTime-=j}),N-=j):j=0,N||(N=F,this.iterationCount=0),this.targets=c,this.id=$(f)?Jr:f,this.duration=N===F?F:or((N+this._loopDelay)*this.iterationCount-this._loopDelay)||F,this.onRender=W||T.onRender,this._ease=X,this._delay=j,this.iterationDuration=N,!this._autoplay&&q&&this.onRender(this)}stretch(e){const r=this.duration;if(r===fe(e))return this;const o=e/r;return nt(this,s=>{s._updateDuration=fe(s._updateDuration*o),s._changeDuration=fe(s._changeDuration*o),s._currentTime*=o,s._delay*=o,s._startTime*=o,s._absoluteStartTime*=o,s._absoluteUpdateStartTime*=o,s._absoluteEndTime*=o}),super.stretch(e)}refresh(){return nt(this,e=>{const r=e._toFunc,o=e._fromFunc;(r||o)&&(o?(At(o(),w),w.u!==e._unit&&e.target[pe]&&jr(e.target,w,e._unit,!0),e._fromNumbers=vt(w.d),e._fromNumber=w.n):r&&(At(ce(e.target,e.property,e._tweenType),Dt),e._fromNumbers=vt(Dt.d),e._fromNumber=Dt.n),r&&(At(r(),A),e._toNumbers=vt(A.d),e._strings=vt(A.s),e._toNumber=A.o?Ze(e._fromNumber,A.n,A.o):A.n))}),this.duration===F&&this.restart(),this}revert(){return super.revert(),Er(this)}then(e){return super.then(e)}}const ot=(t,e)=>new Ir(t,e,null,0,!1).init();const _s=(t,e)=>{if(Gt(e,"<")){const r=e[1]==="<",o=t._tail,s=o?o._offset+o._delay:0;return r?s:s+o.duration}},Te=(t,e)=>{let r=t.iterationDuration;if(r===F&&(r=0),$(e))return r;if(Ft(+e))return+e;const o=e,s=t?t.labels:null,n=!ue(s),i=_s(t,o),l=!$(i),c=Ko.exec(o);if(c){const a=c[0],d=o.split(a),h=n&&d[0]?s[d[0]]:r,f=l?i:n?h:r,y=+d[1];return Ze(f,y,a[0])}else return l?i:n?$(s[o])?r:s[o]:r};function ks(t){return or((t.iterationDuration+t._loopDelay)*t.iterationCount-t._loopDelay)||F}function pr(t,e,r,o,s,n){const l=Ft(t.duration)&&t.duration<=F?r-F:r;e.composition&&Qt(e,l,1,1,St.AUTO);const c=o?new Ir(o,t,e,l,!1,s,n):new Sr(t,e,l);return e.composition&&c.init(!0),ee(e,c),nt(e,a=>{const h=a._offset+a._delay+a.duration;h>e.iterationDuration&&(e.iterationDuration=h)}),e.duration=ks(e),e}let Qr=0;class bs extends Sr{constructor(e={}){super(e,null,0),++Qr,this.id=$(e.id)?Qr:e.id,this.duration=0,this.labels={};const r=e.defaults,o=pt.defaults;this.defaults=r?xo(r,o):o,this.composition=mt(e.composition,!0),this.onRender=e.onRender||o.onRender;const s=mt(e.playbackEase,o.playbackEase);this._ease=s?tr(s):null,this.iterationDuration=0}add(e,r,o){const s=ve(r),n=ve(e);if(s||n){if(this._hasChildren=!0,s){const i=r,l=o&&o.type==="Stagger"&&pt.editor,c=Yt(o)?o:null;if(c||l){const a=Cr(e),d=this.duration,h=this.iterationDuration,f=i.id;let y=0;a.length;const M=c||pt.editor.resolveStagger(o.defaultValue);a.forEach(g=>{const O={...i};this.duration=d,this.iterationDuration=h,$(f)||(O.id=f+"-"+y);const m=Te(this,M(g,y,a,null,this));pr(O,this,m,g,y,a),y++})}else{const a=i,d=o&&o.type?o.defaultValue:o;pr(a,this,Te(this,d),e)}}else pr(e,this,Te(this,r));return this.composition&&this.init(!0),this}}sync(e,r){if($(e)||e&&$(e.pause))return this;e.pause();const o=+(e.effect?e.effect.getTiming().duration:e.duration);return!$(e)&&!$(e.persist)&&(e.persist=!0),this.add(e,{currentTime:[0,o],duration:o,delay:0,ease:"linear",playbackEase:"linear"},r)}set(e,r,o){return $(r)?this:(r.duration=F,r.composition=Ct.replace,this.add(e,r,o))}call(e,r){return $(e)||e&&!Yt(e)?this:this.add({duration:0,delay:0,onComplete:()=>e(this)},r)}label(e,r){return $(e)||e&&!jt(e)?this:(this.labels[e]=Te(this,r),this)}remove(e,r){return $o(Cr(e),this,r),this}stretch(e){const r=this.duration;if(r===fe(e))return this;const o=e/r,s=this.labels;nt(this,n=>n.stretch(n.duration*o));for(let n in s)s[n]*=o;return super.stretch(e)}refresh(){return nt(this,e=>{e.refresh&&e.refresh()}),this}revert(){return super.revert(),nt(this,e=>e.revert,!0),Er(this)}then(e){return super.then(e)}}const Cs=t=>new bs(t).init();const Ot=(t,e)=>{if(!$(e))return e.duration=F,e.composition=mt(e.composition,Ct.none),new Ir(t,e,null,0,!0).resume()};const Io=(t=0,e=1,r=0)=>{const o=10**r;return Math.floor((Math.random()*(e-t+1/o)+t)*o)/o};let Ts=0;const vs=(t,e=0,r=1,o=0)=>{let s=t===void 0?Ts++:t;return(n=e,i=r,l=o)=>{s+=1831565813,s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61);const c=10**l;return Math.floor((((s^s>>>14)>>>0)/4294967296*(i-n+1/c)+n)*c)/c}},ws=(t,e=Io)=>{let r=t.length,o,s;for(;r;)s=e(0,--r),o=t[r],t[r]=t[s],t[s]=o;return t};const Ut=(t,e={})=>{let r=[],o=0,s,n=null;const i=e.from,l=e.reversed,c=e.ease,a=!$(c),h=a&&!$(c.ease)?c.ease:a?tr(c):null,f=e.grid,y=f===!0,M=e.axis,g=e.total,O=$(i)||i===0||i==="first",m=i==="center",U=i==="last",W=i==="random",T=Ht(i),v=Ht(t),_=e.use,X=cr(v?t[0]:t),J=v?cr(t[1]):0,D=uo.exec((v?t[1]:t)+re),Q=e.start||0+(v?X:0),dt=e.seed,C=!$(dt)&&dt!==!1?vs(dt===!0?0:dt):Io,L=e.jitter,N=!$(L),j=Ht(L),z=j?L[0]:L||0,q=j?L[1]:L||0;let u=O?0:Ft(i)?i:0;return(S,Y,H,Tt,p)=>{const[x]=So(S),b=$(g)?H.length:g,et=$(_)?!1:Yt(_)?_(x,Y,b):ce(x,_),k=Ft(et)||jt(et)&&Ft(+et)?+et:Y,I=k>=0&&k<b?k:Y;if(m&&(u=(b-1)/2),U&&(u=b-1),!r.length){if(y){let E=!0,Z=!1,xt=1/0,_t=1/0,K=1/0,it=-1/0,yt=-1/0,ht=-1/0;const Et=[],ut=[],gt=[];for(let R=0;R<b;R++){const rt=H[R];let G=0,ct=0,V=0,kt=!1;if(rt&&Yt(rt.getBoundingClientRect)){const ft=rt.getBoundingClientRect();G=ft.left+ft.width/2,ct=ft.top+ft.height/2,kt=!0}else{const ft=rt;ft&&Ft(ft.x)&&Ft(ft.y)&&(G=ft.x,ct=ft.y,Ft(ft.z)&&(V=ft.z,Z=!0),kt=!0)}if(!kt){E=!1;break}Et.push(G),ut.push(ct),gt.push(V),G<xt&&(xt=G),ct<_t&&(_t=ct),V<K&&(K=V),G>it&&(it=G),ct>yt&&(yt=ct),V>ht&&(ht=V)}if(E){let R=Et[0],rt=ut[0],G=gt[0];T?(R=xt+i[0]*(it-xt),rt=_t+i[1]*(yt-_t),G=Z?K+(i.length>=3?i[2]:.5)*(ht-K):0):m?(R=(xt+it)/2,rt=(_t+yt)/2,G=(K+ht)/2):U?(R=Et[b-1],rt=ut[b-1],G=gt[b-1]):Ft(i)&&(R=Et[i],rt=ut[i],G=gt[i]);for(let V=0;V<b;V++){const kt=R-Et[V],ft=rt-ut[V],Zt=G-gt[V];let Bt=kr(kt*kt+ft*ft+(Z?Zt*Zt:0));M==="x"&&(Bt=-kt),M==="y"&&(Bt=-ft),M==="z"&&(Bt=-Zt),r.push(Bt)}let ct=1/0;for(let V=0;V<b;V++){const kt=Be(r[V]);kt>0&&kt<ct&&(ct=kt)}if(ct>0&&ct<1/0)for(let V=0;V<b;V++)r[V]=r[V]/ct}else for(let R=0;R<b;R++)r.push(Be(u-R))}else for(let E=0;E<b;E++)if(!f)r.push(Be(u-E));else{const Z=f.length,xt=f[0]*f[1];let _t,K,it;T?(_t=i[0]*(f[0]-1),K=i[1]*(f[1]-1),it=Z===3?(i.length>=3?i[2]:.5)*(f[2]-1):0):m?(_t=(f[0]-1)/2,K=(f[1]-1)/2,it=Z===3?(f[2]-1)/2:0):(_t=u%f[0],K=Ce(u/f[0])%f[1],it=Z===3?Ce(u/xt):0);const yt=E%f[0],ht=Ce(E/f[0])%f[1],Et=Z===3?Ce(E/xt):0,ut=_t-yt,gt=K-ht,R=it-Et;let rt=kr(ut*ut+gt*gt+(Z===3?R*R:0));M==="x"&&(rt=-ut),M==="y"&&(rt=-gt),M==="z"&&(rt=-R),r.push(rt)}o=r[0];for(let E=1;E<b;E++)r[E]>o&&(o=r[E]);if(h||l)for(let E=0;E<b;E++){let Z=r[E];h&&(Z=h(Z/o)*o),l&&(Z=M?-Z:Be(o-Z)),r[E]=Z}if(N){n=new Array(b);for(let E=0;E<b;E++)n[E]=C(-1,1,4)}W&&(r=ws(r,C))}const at=v?(J-X)/o:X;$(s)&&(s=p?Te(p,$(e.start)?p.iterationDuration:Q):Q);let lt=s+(at*tt(r[I],2)||0);if(N){const E=o?r[I]/o:0,Z=z+(q-z)*E;lt=lt+n[I]*Z}return e.modifier&&(lt=e.modifier(lt)),D&&(lt=`${lt}${D[2]}`),lt}},Ms=(t=5)=>Array.from({length:t},(e,r)=>r*(360/t)).map(e=>`<path d="M-7.5-26 L-3.5-66 L3.5-66 L7.5-26 Z" transform="rotate(${e})" fill="url(#SPOKE)"/>`).join(""),vr=(t,e,r=2.2)=>Array.from({length:e},(o,s)=>{const n=s/e*Math.PI*2;return`<circle cx="${(Math.cos(n)*t).toFixed(1)}" cy="${(Math.sin(n)*t).toFixed(1)}" r="${r}"/>`}).join("");function to({cx:t,cy:e,id:r,front:o=!1}){return`
  <g transform="translate(${t} ${e})">
    <circle r="104" fill="url(#${r}-tyre)"/>
    <circle r="104" fill="none" stroke="#2b312d" stroke-width="1"/>
    <circle r="96" fill="none" stroke="#0a0c0b" stroke-width="1"/>
    <circle r="108" fill="none" stroke="#333a35" stroke-width="1" stroke-dasharray="2 6" opacity=".8"/>
    <circle r="92" fill="none" stroke="#242a26" stroke-width="1"/>

    <circle r="72" fill="none" stroke="url(#${r}-rim)" stroke-width="7"/>
    <circle r="64" fill="none" stroke="#39423c" stroke-width="1" opacity=".8"/>
    <g opacity=".95">${Ms(5).replaceAll("SPOKE",`${r}-spoke`)}</g>
    <circle r="26" fill="#151a17" stroke="#3b443e" stroke-width="1.5"/>
    <circle r="18" fill="none" stroke="#2a322d" stroke-width="1"/>
    <g fill="#48524b">${vr(21,6,1.9)}</g>
    <circle r="6" fill="#8f9a91"/>

    <circle r="54" fill="none" stroke="#59645c" stroke-width="2.5"/>
    <circle r="46" fill="none" stroke="#39423b" stroke-width="7" stroke-dasharray="1.4 6.4" opacity=".9"/>
    <circle r="36" fill="none" stroke="#4c564f" stroke-width="1"/>
    <g fill="#6d786f">${vr(30,8,1.5)}</g>
    ${o?`<circle r="60" fill="none" stroke="#3c453f" stroke-width="1" opacity=".55"/>
           <circle r="41" fill="none" stroke="#3c453f" stroke-width="1" opacity=".55"/>`:'<circle r="34" fill="none" stroke="#2f3732" stroke-width="6" stroke-dasharray="2 3"/>'}
  </g>`}const Ls=(t,e,r)=>`
  <g transform="translate(${t} ${e}) rotate(${r})">
    <rect x="-17" y="-27" width="34" height="54" rx="7" fill="url(#CALIPER)" stroke="#0a0c0b" stroke-width="1"/>
    <rect x="-11" y="-19" width="22" height="38" rx="4" fill="none" stroke="#a8b3a9" stroke-width="1" opacity=".55"/>
    <text x="0" y="-4" text-anchor="middle" fill="#d7e0d5" font-family="JetBrains Mono, monospace" font-size="6" letter-spacing="1" opacity=".85">BREMBO</text>
    <rect x="-9" y="4" width="18" height="10" rx="2" fill="#141815" opacity=".6"/>
  </g>`;function Ao({id:t="bike",accent:e="#c9ff3f",compact:r=!1}={}){const o=e;return`
<svg viewBox="0 0 1200 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kawasaki Ninja H2R, side profile" preserveAspectRatio="xMidYMid meet">
  <defs>
    <linearGradient id="${t}-body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2b3330"/>
      <stop offset=".35" stop-color="#1a201d"/>
      <stop offset="1" stop-color="#0c100e"/>
    </linearGradient>
    <linearGradient id="${t}-body2" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#39423d"/>
      <stop offset=".55" stop-color="#1d2420"/>
      <stop offset="1" stop-color="#0d1210"/>
    </linearGradient>
    <linearGradient id="${t}-metal" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7d8a80"/>
      <stop offset=".45" stop-color="#4b554e"/>
      <stop offset="1" stop-color="#232a26"/>
    </linearGradient>
    <linearGradient id="${t}-rim" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#5d675f"/>
      <stop offset=".5" stop-color="#2e3631"/>
      <stop offset="1" stop-color="#59645b"/>
    </linearGradient>
    <linearGradient id="${t}-spoke" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0" stop-color="#3f4842"/>
      <stop offset=".6" stop-color="#252c27"/>
      <stop offset="1" stop-color="#414a44"/>
    </linearGradient>
    <radialGradient id="${t}-tyre" cx=".38" cy=".3" r=".85">
      <stop offset=".55" stop-color="#151917"/>
      <stop offset=".9" stop-color="#0b0e0c"/>
      <stop offset="1" stop-color="#050706"/>
    </radialGradient>
    <linearGradient id="${t}-caliper" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#2b332e"/>
      <stop offset=".5" stop-color="#525d54"/>
      <stop offset="1" stop-color="#1b211d"/>
    </linearGradient>
    <linearGradient id="${t}-carbon" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#202723"/>
      <stop offset=".5" stop-color="#121714"/>
      <stop offset="1" stop-color="#242c27"/>
    </linearGradient>
    <linearGradient id="${t}-glass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#cfe6d6" stop-opacity=".26"/>
      <stop offset="1" stop-color="#7f9c8b" stop-opacity=".05"/>
    </linearGradient>
    <linearGradient id="${t}-edge" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${o}" stop-opacity="0"/>
      <stop offset=".35" stop-color="${o}" stop-opacity=".9"/>
      <stop offset=".7" stop-color="${o}" stop-opacity=".35"/>
      <stop offset="1" stop-color="${o}" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="${t}-shadow" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#000" stop-opacity=".75"/>
      <stop offset=".6" stop-color="#000" stop-opacity=".35"/>
      <stop offset="1" stop-color="#000" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${t}-heat" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="${o}" stop-opacity=".55"/>
      <stop offset="1" stop-color="${o}" stop-opacity="0"/>
    </radialGradient>
    <filter id="${t}-blur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="6"/>
    </filter>
    <filter id="${t}-glow" x="-60%" y="-60%" width="220%" height="220%">
      <feGaussianBlur stdDeviation="2.2" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>

  <ellipse cx="600" cy="560" rx="420" ry="22" fill="url(#${t}-shadow)"/>

  <!-- rear wheel -->
  ${to({cx:300,cy:442,id:t})}

  <!-- swingarm (single-sided) -->
  <path d="M470 366 C424 392 380 416 336 430 L330 448 C378 438 430 412 474 390 Z" fill="url(#${t}-metal)" stroke="#0a0c0b" stroke-width="1"/>
  <path d="M462 374 C420 398 382 418 344 430" fill="none" stroke="#8c978d" stroke-width="1" opacity=".35"/>
  <circle cx="462" cy="382" r="17" fill="#1a201c" stroke="#4c554e" stroke-width="2"/>
  <circle cx="462" cy="382" r="6" fill="#6d786f"/>

  <!-- chain run -->
  <path d="M470 400 L322 412" fill="none" stroke="#20261f" stroke-width="3" stroke-dasharray="2 2.6"/>
  <path d="M470 430 L322 476" fill="none" stroke="#20261f" stroke-width="3" stroke-dasharray="2 2.6"/>

  <!-- rear shock -->
  <path d="M418 330 L452 388" stroke="#39423b" stroke-width="12" stroke-linecap="round"/>
  <path d="M418 330 L452 388" stroke="${o}" stroke-width="5" stroke-linecap="round" opacity=".55"/>
  <circle cx="418" cy="330" r="7" fill="#111613" stroke="#4a544c" stroke-width="1.5"/>

  <!-- engine / crankcase -->
  <path d="M548 322 L692 314 L730 340 L738 402 L712 466 L632 478 L576 456 L552 402 Z" fill="url(#${t}-metal)" stroke="#0a0c0b" stroke-width="1"/>
  <path d="M566 334 L688 326" stroke="#9aa79c" stroke-width="1" opacity=".3"/>
  <g stroke="#161c18" stroke-width="2.5" opacity=".8">
    <path d="M576 352 L700 344"/><path d="M578 364 L704 356"/><path d="M580 376 L708 368"/>
  </g>
  <circle cx="650" cy="410" r="46" fill="#1a211c" stroke="#4a544c" stroke-width="2"/>
  <circle cx="650" cy="410" r="34" fill="none" stroke="#333c36" stroke-width="1.5"/>
  <g fill="#5d685f">${vr(38,10,2)}</g>
  <circle cx="650" cy="410" r="13" fill="#0f1411" stroke="#39423b" stroke-width="1.5"/>
  <text x="650" y="452" text-anchor="middle" fill="#7f8a81" font-family="JetBrains Mono, monospace" font-size="7" letter-spacing="2">998 SC</text>

  <!-- exhaust headers + underslung canister -->
  <g fill="none" stroke="#5b665d" stroke-width="5" stroke-linecap="round" opacity=".9">
    <path d="M566 350 C540 386 546 424 588 452"/>
    <path d="M578 344 C552 388 558 430 600 462"/>
  </g>
  <path d="M596 462 C640 480 700 480 748 464 L744 448 C700 462 646 462 604 446 Z" fill="url(#${t}-metal)" stroke="#0a0c0b" stroke-width="1"/>
  <ellipse cx="752" cy="456" rx="8" ry="13" fill="#0d1210" stroke="${o}" stroke-width="1.5" opacity=".85"/>

  <!-- trellis frame -->
  <g fill="none" stroke="#6d7d3c" stroke-width="4" stroke-linecap="round" opacity=".95">
    <path d="M792 302 L706 322 L640 300 L560 334 L474 382"/>
    <path d="M706 322 L676 268 L520 262"/>
    <path d="M640 300 L610 268"/>
    <path d="M560 334 L520 300 L474 382"/>
    <path d="M474 382 L438 306 L470 268"/>
    <path d="M792 302 L748 276"/>
  </g>
  <g fill="none" stroke="${o}" stroke-width="1" stroke-linecap="round" opacity=".45">
    <path d="M792 300 L706 320 L640 298 L560 332 L474 380"/>
    <path d="M706 320 L676 266 L520 260"/>
  </g>

  <!-- tail -->
  <path d="M222 292 C214 278 220 262 236 258 L350 244 C372 241 388 252 392 272 L398 292 L470 300 L478 332 L396 332 C340 332 276 318 240 306 Z"
        fill="url(#${t}-body)" stroke="#0a0c0b" stroke-width="1"/>
  <path d="M236 262 L348 248 C364 246 376 254 379 270" fill="none" stroke="url(#${t}-edge)" stroke-width="1.5"/>
  <path d="M392 292 L470 300 L474 314 L394 306 Z" fill="#0d1210" opacity=".85"/>
  <path d="M392 292 L470 300" stroke="#4b554e" stroke-width="1"/>
  <text x="300" y="300" fill="#8b968c" font-family="JetBrains Mono, monospace" font-size="7" letter-spacing="3" opacity=".8">H2R</text>

  <!-- seat pad -->
  <path d="M396 286 C420 292 448 296 474 296 L478 314 C446 314 416 308 392 300 Z" fill="#171d19" stroke="#333b35" stroke-width="1"/>
  <path d="M404 294 C428 300 450 303 470 303" stroke="#3d463f" stroke-width="1" stroke-dasharray="2 3"/>

  <!-- tank -->
  <path d="M466 292 C470 270 486 256 508 250 L600 238 C622 235 640 239 654 248 L694 270 L702 300 L640 316 C580 322 510 312 480 302 Z"
        fill="url(#${t}-body2)" stroke="#0a0c0b" stroke-width="1"/>
  <path d="M480 284 C486 264 500 254 516 250 L600 240 C620 237 636 241 648 249" fill="none" stroke="url(#${t}-edge)" stroke-width="1.6"/>
  <path d="M500 262 C540 254 600 248 646 252" fill="none" stroke="#8e9a90" stroke-width="1" opacity=".22"/>
  <text x="556" y="286" fill="#a7b3a8" font-family="JetBrains Mono, monospace" font-size="7.5" letter-spacing="2.4" opacity=".9">KAWASAKI</text>

  <!-- side fairing -->
  <path d="M700 300 L742 252 C780 240 830 232 872 246 C918 262 962 296 988 330 C992 344 984 356 968 364 L900 392 C866 404 830 410 796 410 L720 408 C690 406 664 396 646 380 L620 356 L614 330 C614 316 620 306 632 298 Z"
        fill="url(#${t}-body)" stroke="#0a0c0b" stroke-width="1"/>
  <path d="M700 300 L742 252 C780 240 830 232 872 246 C918 262 962 296 988 330"
        fill="none" stroke="url(#${t}-edge)" stroke-width="2"/>
  <path d="M632 298 C650 286 676 276 706 272" fill="none" stroke="#4d574f" stroke-width="1" opacity=".5"/>

  <!-- ram-air intake -->
  <path d="M742 288 C776 280 812 282 840 292 L836 318 C806 308 774 306 746 312 Z" fill="#0a0e0c" stroke="#39423b" stroke-width="1"/>
  <g stroke="#2a332d" stroke-width="1.5">
    <path d="M756 288 L758 312"/><path d="M774 285 L776 310"/><path d="M792 284 L794 309"/><path d="M810 285 L812 310"/>
  </g>
  <path d="M742 288 C776 280 812 282 840 292" fill="none" stroke="${o}" stroke-width="1" opacity=".5"/>

  <!-- fairing lower + belly -->
  <path d="M646 380 L720 408 C752 414 792 414 828 406 L806 436 C774 452 730 456 700 448 L660 438 C640 432 630 418 626 400 Z"
        fill="url(#${t}-carbon)" stroke="#0a0c0b" stroke-width="1"/>
  <path d="M646 380 L720 408 C752 414 792 414 828 406" fill="none" stroke="#5f6a61" stroke-width="1" opacity=".35"/>

  <!-- winglets -->
  <g fill="url(#${t}-carbon)" stroke="#3d463f" stroke-width="1">
    <path d="M806 330 C842 320 882 330 906 350 L888 362 C862 346 832 340 802 344 Z"/>
    <path d="M796 360 C830 352 866 360 888 378 L872 390 C848 374 822 369 794 373 Z"/>
  </g>
  <path d="M806 330 C842 320 882 330 906 350" fill="none" stroke="${o}" stroke-width="1.2" opacity=".7"/>
  <path d="M796 360 C830 352 866 360 888 378" fill="none" stroke="${o}" stroke-width="1" opacity=".45"/>

  <!-- windscreen -->
  <path d="M744 250 C782 232 830 224 870 238 L890 248 C850 234 800 240 760 258 Z" fill="url(#${t}-glass)" stroke="#9db3a5" stroke-width="1" opacity=".9"/>
  <path d="M756 252 C790 238 828 232 862 242" fill="none" stroke="#e6f2e9" stroke-width="1" opacity=".35"/>

  <!-- nose detail -->
  <path d="M948 318 C962 330 972 344 976 356" fill="none" stroke="${o}" stroke-width="1.4" opacity=".65"/>
  <path d="M930 300 C948 312 962 328 970 344" fill="none" stroke="#7c887e" stroke-width="1" opacity=".3"/>

  <!-- front fork -->
  <path d="M788 300 L850 430" stroke="#1a201c" stroke-width="16" stroke-linecap="round"/>
  <path d="M796 300 L858 430" stroke="url(#${t}-metal)" stroke-width="10" stroke-linecap="round"/>
  <path d="M800 300 L862 430" stroke="#c3cec4" stroke-width="1" opacity=".35"/>
  <circle cx="850" cy="430" r="9" fill="#0e1310" stroke="#5b665d" stroke-width="1.5"/>

  <!-- front fender -->
  <path d="M752 408 A112 112 0 0 1 968 408 L950 400 A94 94 0 0 0 770 400 Z" fill="url(#${t}-body)" stroke="#0a0c0b" stroke-width="1"/>
  <path d="M756 404 A108 108 0 0 1 964 404" fill="none" stroke="url(#${t}-edge)" stroke-width="1.4"/>

  <!-- front wheel -->
  ${to({cx:860,cy:442,id:t,front:!0})}
  ${Ls(798,402,-26)}

  <!-- headlight-less nose shadow + decals -->
  <text x="836" y="368" fill="${o}" font-family="JetBrains Mono, monospace" font-size="17" font-weight="700" letter-spacing="1">H2R</text>
  <text x="838" y="382" fill="#8b968c" font-family="JetBrains Mono, monospace" font-size="6" letter-spacing="2.4">SUPERCHARGED</text>
  <path d="M832 390 L900 390" stroke="#4d574f" stroke-width="1" opacity=".5"/>

  <!-- accent glow under the body -->
  <ellipse cx="700" cy="470" rx="210" ry="40" fill="url(#${t}-heat)" filter="url(#${t}-blur)" opacity=".55"/>

  <!-- top edge light -->
  <g filter="url(#${t}-glow)" opacity=".9">
    <path d="M236 258 L350 244 C372 241 388 252 392 272" fill="none" stroke="${o}" stroke-width="1" opacity=".35"/>
    <path d="M508 250 L600 238 C622 235 640 239 654 248" fill="none" stroke="${o}" stroke-width="1" opacity=".4"/>
    <path d="M742 252 C780 240 830 232 872 246" fill="none" stroke="${o}" stroke-width="1" opacity=".5"/>
  </g>

  ${r?"":`<g opacity=".55" font-family="JetBrains Mono, monospace" fill="#6f7a70" font-size="6.5" letter-spacing="2">
    <text x="196" y="520">1,450 MM</text>
    <path d="M200 508 L200 530 M196 530 L204 530" stroke="#4a544c" stroke-width="1"/>
    <path d="M206 500 L960 500" stroke="#39423b" stroke-width="1" stroke-dasharray="1 5"/>
  </g>`}
</svg>`}const we=(t,e,r,o)=>{const s=o*Math.PI/180;return[t+Math.cos(s)*r,e+Math.sin(s)*r]},mr=(t,e,r,o,s,n=0,i=360,l="")=>{let c="";for(let a=0;a<=s;a++){const d=n+(i-n)*a/s,[h,f]=we(t,e,r,d),[y,M]=we(t,e,o,d);c+=`<line class="${l}" x1="${h.toFixed(1)}" y1="${f.toFixed(1)}" x2="${y.toFixed(1)}" y2="${M.toFixed(1)}" />`}return c},Es=(t=12)=>Array.from({length:t},(e,r)=>`<path d="M0-30 C22-44 34-68 30-98 C14-78 6-54 0-30 Z" transform="rotate(${360/t*r})" fill="currentColor" fill-opacity=".16" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2"/>`).join(""),eo={supercharger:()=>`
  <svg viewBox="0 0 400 400" aria-hidden="true">
    <circle cx="200" cy="200" r="166" fill="none" stroke="currentColor" stroke-opacity=".12" stroke-width="1"/>
    <g class="sc-ring">${mr(200,200,158,168,60,0,360,"stroke-current")}</g>
    <circle cx="200" cy="200" r="150" fill="none" stroke="currentColor" stroke-opacity=".28" stroke-width="1"/>
    <circle cx="200" cy="200" r="138" fill="none" stroke="currentColor" stroke-opacity=".14" stroke-width="1" stroke-dasharray="2 8"/>
    <g class="sc-impeller" style="transform-origin:200px 200px">
      ${Es(12)}
      <circle cx="200" cy="200" r="34" fill="none" stroke="currentColor" stroke-opacity=".7" stroke-width="1.4"/>
      <circle cx="200" cy="200" r="26" fill="currentColor" fill-opacity=".1" stroke="currentColor" stroke-opacity=".5"/>
      <circle cx="200" cy="200" r="9" fill="currentColor"/>
    </g>
    <circle cx="200" cy="200" r="108" fill="none" stroke="currentColor" stroke-opacity=".22" stroke-width="1" stroke-dasharray="1 5"/>
    <g class="sc-inlet">
      <circle cx="200" cy="200" r="118" fill="none" stroke="currentColor" stroke-opacity=".55" stroke-width="1.6" stroke-dasharray="44 26"/>
    </g>
    <path d="M200 34 L200 62 M200 338 L200 366 M34 200 L62 200 M338 200 L366 200" stroke="currentColor" stroke-opacity=".5" stroke-width="1"/>
    <text class="instrument-label" x="200" y="26" text-anchor="middle">Planetary drive</text>
    <text class="instrument-value" x="200" y="386" text-anchor="middle">130,000 RPM</text>
    <text class="instrument-label" x="200" y="374" text-anchor="middle">Impeller tip speed</text>
    <text class="instrument-label" x="76" y="200" text-anchor="middle" transform="rotate(-90 76 200)">Intake charge</text>
    <text class="instrument-label" x="324" y="200" text-anchor="middle" transform="rotate(90 324 200)">Compressed</text>
    <circle cx="200" cy="200" r="176" fill="none" stroke="currentColor" stroke-opacity=".08" stroke-width="18"/>
  </svg>`,engine:()=>`
    <svg viewBox="0 0 400 400" aria-hidden="true">
      <path d="M70 300 L330 300 L330 330 L70 330 Z" fill="currentColor" fill-opacity=".05" stroke="currentColor" stroke-opacity=".3"/>
      <g class="en-crank" style="transform-origin:200px 300px">
        <circle cx="200" cy="300" r="58" fill="none" stroke="currentColor" stroke-opacity=".55" stroke-width="1.4"/>
        <circle cx="200" cy="300" r="44" fill="none" stroke="currentColor" stroke-opacity=".2" stroke-width="8" stroke-dasharray="2 5"/>
        <circle cx="200" cy="300" r="9" fill="currentColor"/>
        <path d="M200 300 L200 256" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
      </g>
      ${[110,170,230,290].map((r,o)=>`
      <g>
        <rect x="${r-24}" y="92" width="48" height="150" rx="4" fill="currentColor" fill-opacity=".03" stroke="currentColor" stroke-opacity=".4"/>
        <path d="M${r-24} 112 L${r+24} 112" stroke="currentColor" stroke-opacity=".25"/>
        <path d="M${r-14} 92 L${r-22} 68 M${r+14} 92 L${r+22} 68" stroke="currentColor" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/>
        <g class="en-piston" style="transform-box:view-box;transform-origin:${r}px 160px">
          <rect x="${r-20}" y="140" width="40" height="34" rx="3" fill="currentColor" fill-opacity=".18" stroke="currentColor" stroke-opacity=".8"/>
          <path d="M${r-20} 150 L${r+20} 150 M${r-20} 158 L${r+20} 158" stroke="currentColor" stroke-opacity=".5"/>
          <circle cx="${r}" cy="166" r="4" fill="currentColor"/>
        </g>
        <g class="en-spark" style="transform-box:view-box;transform-origin:${r}px 76px">
          <path d="M${r} 66 L${r-6} 80 L${r+2} 80 L${r-2} 94" fill="none" stroke="currentColor" stroke-width="1.6"/>
        </g>
        <text class="instrument-label" x="${r}" y="262" text-anchor="middle">${o+1}</text>
      </g>`).join("")}
      <path d="M86 92 L314 92" stroke="currentColor" stroke-opacity=".5"/>
      <path d="M86 92 L86 242 M314 92 L314 242" stroke="currentColor" stroke-opacity=".3"/>
      <text class="instrument-label" x="200" y="356" text-anchor="middle">Inline-four · 998 cc</text>
      <text class="instrument-value" x="200" y="378" text-anchor="middle">310 PS @ 14,000</text>
      <text class="instrument-label" x="356" y="300" text-anchor="middle" transform="rotate(90 356 300)">Crank</text>
    </svg>`,frame:()=>`
    <svg viewBox="0 0 400 400" aria-hidden="true">
      <g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <path class="fr-line" pathLength="1" d="M330 92 L300 150 L270 246 L230 300 L150 260 L110 156 L210 140 L300 150"/>
        <path class="fr-line" pathLength="1" d="M300 150 L210 140 M270 246 L185 255 M150 260 L185 255 M230 300 L185 255 M110 156 L150 190 L185 255 M270 246 L300 150 M185 255 L270 246"/>
        <path class="fr-line" pathLength="1" d="M330 92 L300 150 M150 190 L210 140 M150 260 L110 156"/>
      </g>
      ${[[330,92],[300,150],[270,246],[230,300],[150,260],[110,156],[210,140],[185,255],[150,190]].map(([r,o])=>`<circle class="fr-node" cx="${r}" cy="${o}" r="4.5" fill="currentColor"/>`).join("")}
      <g class="fr-scan" opacity=".5">
        <path d="M90 120 L340 120" stroke="currentColor" stroke-width="1" stroke-dasharray="3 6"/>
      </g>
      <path d="M84 342 L344 342" stroke="currentColor" stroke-opacity=".35"/>
      <path d="M84 336 L84 348 M344 336 L344 348" stroke="currentColor" stroke-opacity=".6"/>
      <text class="instrument-label" x="214" y="334" text-anchor="middle">Wheelbase</text>
      <text class="instrument-value" x="214" y="366" text-anchor="middle">1,445 MM</text>
      <text class="instrument-label" x="330" y="72" text-anchor="middle">Headstock</text>
      <text class="instrument-label" x="96" y="250" text-anchor="end">Pivot</text>
      <text class="instrument-label" x="238" y="322" text-anchor="middle">Cradle</text>
    </svg>`,aero:()=>`
    <svg viewBox="0 0 400 400" aria-hidden="true">
      <g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" opacity=".7">
        <path class="ae-flow" pathLength="1" d="M18 148 C120 92 268 96 388 138"/>
        <path class="ae-flow" pathLength="1" d="M18 178 C126 122 270 128 390 168"/>
        <path class="ae-flow" pathLength="1" d="M18 208 C124 168 272 174 390 200"/>
        <path class="ae-flow" pathLength="1" d="M18 262 C126 286 268 292 390 272"/>
        <path class="ae-flow" pathLength="1" d="M18 292 C126 322 268 326 390 300"/>
      </g>
      <path class="ae-wing" pathLength="1" d="M42 246 C112 210 218 204 356 224 C258 238 144 246 42 246 Z"
        fill="currentColor" fill-opacity=".14" stroke="currentColor" stroke-width="2"/>
      <path d="M52 243 C130 214 226 210 332 224" fill="none" stroke="currentColor" stroke-width="1" stroke-opacity=".65"/>
      <g class="ae-arrow" stroke="currentColor" stroke-width="1.4" fill="none" style="transform-origin:300px 120px">
        <path d="M300 96 L300 156"/>
        <path d="M292 146 L300 158 L308 146"/>
      </g>
      <text class="instrument-label" x="300" y="84" text-anchor="middle">Downforce</text>
      <text class="instrument-label" x="42" y="272" text-anchor="start">Carbon winglet</text>
      <text class="instrument-value" x="42" y="296" text-anchor="start">+30% LOAD</text>
      <text class="instrument-label" x="360" y="352" text-anchor="end">400 KM/H</text>
      <path d="M300 340 L360 340" stroke="currentColor" stroke-opacity=".5"/>
      <path d="M300 336 L300 344" stroke="currentColor" stroke-opacity=".5"/>
    </svg>`,brakes:()=>`
    <svg viewBox="0 0 400 400" aria-hidden="true">
      <g class="br-disc" style="transform-origin:200px 200px">
        <circle cx="200" cy="200" r="122" fill="none" stroke="currentColor" stroke-opacity=".7" stroke-width="2"/>
        <circle cx="200" cy="200" r="112" fill="none" stroke="currentColor" stroke-opacity=".35"/>
        <circle cx="200" cy="200" r="64" fill="none" stroke="currentColor" stroke-opacity=".4"/>
        <circle cx="200" cy="200" r="30" fill="currentColor" fill-opacity=".08" stroke="currentColor" stroke-opacity=".45"/>
        ${Array.from({length:24},(e,r)=>{const[o,s]=we(200,200,86,15*r);return`<circle cx="${o.toFixed(1)}" cy="${s.toFixed(1)}" r="3.4" fill="none" stroke="currentColor" stroke-opacity=".55"/>`}).join("")}
        <g stroke="currentColor" stroke-opacity=".3">${mr(200,200,112,118,36)}</g>
        <path d="M200 138 L200 92 M200 262 L200 308 M138 200 L92 200 M262 200 L308 200" stroke="currentColor" stroke-opacity=".25"/>
      </g>
      <g class="br-caliper" style="transform-origin:312px 200px">
        <rect x="292" y="150" width="40" height="100" rx="9" fill="currentColor" fill-opacity=".1" stroke="currentColor" stroke-opacity=".85" stroke-width="1.6"/>
        <rect x="300" y="164" width="24" height="72" rx="4" fill="none" stroke="currentColor" stroke-opacity=".4"/>
        <text x="312" y="196" text-anchor="middle" class="instrument-label" transform="rotate(90 312 196)">BREMBO</text>
        <circle cx="312" cy="164" r="2.5" fill="currentColor"/>
        <circle cx="312" cy="236" r="2.5" fill="currentColor"/>
      </g>
      <text class="instrument-label" x="200" y="356" text-anchor="middle">Stylema monobloc · 4 piston</text>
      <text class="instrument-value" x="200" y="378" text-anchor="middle">330 MM × 2</text>
      <text class="instrument-label" x="74" y="200" text-anchor="middle" transform="rotate(-90 74 200)">Cornering ABS</text>
    </svg>`,electronics:()=>{const t=Array.from({length:6},(r,o)=>{const[s,n]=we(200,200,116,-90+o*60);return`<g class="el-node" style="transform-box:view-box;transform-origin:${s.toFixed(1)}px ${n.toFixed(1)}px">
        <circle cx="${s.toFixed(1)}" cy="${n.toFixed(1)}" r="9" fill="none" stroke="currentColor" stroke-opacity=".7"/>
        <circle cx="${s.toFixed(1)}" cy="${n.toFixed(1)}" r="3.4" fill="currentColor"/>
      </g>`}).join(""),e=Array.from({length:6},(r,o)=>we(200,200,116,-90+o*60)).map(([r,o],s)=>`${s===0?"M":"L"}${r.toFixed(1)} ${o.toFixed(1)}`).join(" ");return`
    <svg viewBox="0 0 400 400" aria-hidden="true">
      <g class="el-ring" style="transform-origin:200px 200px">
        <circle cx="200" cy="200" r="150" fill="none" stroke="currentColor" stroke-opacity=".2" stroke-dasharray="2 10"/>
        <circle cx="200" cy="200" r="138" fill="none" stroke="currentColor" stroke-opacity=".12"/>
        ${mr(200,200,142,150,48,0,360)}
      </g>
      <path class="el-axis" pathLength="1" d="${e} Z" fill="currentColor" fill-opacity=".04" stroke="currentColor" stroke-opacity=".65" stroke-width="1.4"/>
      <path d="M200 84 L200 316 M84 200 L316 200" stroke="currentColor" stroke-opacity=".15" stroke-dasharray="3 7"/>
      ${t}
      <circle cx="200" cy="200" r="44" fill="none" stroke="currentColor" stroke-opacity=".5"/>
      <text x="200" y="196" text-anchor="middle" class="instrument-value">6 AXIS</text>
      <text x="200" y="214" text-anchor="middle" class="instrument-label">IMU</text>
      <text class="instrument-label" x="200" y="44" text-anchor="middle">Pitch · roll · yaw</text>
      <text class="instrument-label" x="200" y="364" text-anchor="middle">KTRC · KLCM · KEBC</text>
      <text class="instrument-value" x="200" y="384" text-anchor="middle">1,000 Hz</text>
    </svg>`},suspension:()=>`
    <svg viewBox="0 0 400 400" aria-hidden="true">
      <rect x="176" y="56" width="48" height="168" rx="6" fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".55" stroke-width="1.4"/>
      <rect x="186" y="62" width="28" height="156" rx="3" fill="none" stroke="currentColor" stroke-opacity=".18"/>
      <path d="M154 56 L246 56 M154 48 L154 64 M246 48 L246 64" stroke="currentColor" stroke-opacity=".6"/>
      <g class="su-spring" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none" style="transform-origin:200px 120px">
        ${Array.from({length:11},(e,r)=>{const o=132+r*15;return`<path d="M166 ${o} L234 ${o+7}" />`}).join("")}
      </g>
      <g class="su-inner" style="transform-box:view-box;transform-origin:200px 224px">
        <rect x="184" y="218" width="32" height="110" rx="4" fill="currentColor" fill-opacity=".1" stroke="currentColor" stroke-opacity=".7"/>
        <path d="M192 224 L192 322" stroke="currentColor" stroke-opacity=".3"/>
      </g>
      <circle cx="200" cy="342" r="16" fill="none" stroke="currentColor" stroke-opacity=".65" stroke-width="1.4"/>
      <circle cx="200" cy="342" r="4" fill="currentColor"/>
      <path d="M200 358 L200 372" stroke="currentColor" stroke-opacity=".4"/>
      <text class="instrument-label" x="278" y="76" text-anchor="start">KYB AOS-II</text>
      <text class="instrument-value" x="278" y="96" text-anchor="start">43 MM</text>
      <text class="instrument-label" x="278" y="300" text-anchor="start">Öhlins TTX36</text>
      <text class="instrument-value" x="278" y="320" text-anchor="start">REAR</text>
      <path d="M262 80 L244 80 M262 100 L244 100" stroke="currentColor" stroke-opacity=".4"/>
      <text class="instrument-label" x="200" y="388" text-anchor="middle">Compression · rebound · preload</text>
    </svg>`,exhaust:()=>{const t=["M104 70 C104 150 138 210 188 252","M152 62 C152 150 172 206 194 250","M206 62 C206 150 226 206 208 250","M254 70 C254 150 262 212 216 254"],e=t.map((r,o)=>`<path class="ex-flow" pathLength="1" d="${r}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-dasharray=".06 .14" stroke-dashoffset="${o*.05}"/>`).join("");return`
    <svg viewBox="0 0 400 400" aria-hidden="true">
      <g fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="9" stroke-linecap="round">
        ${t.map(r=>`<path d="${r}"/>`).join("")}
      </g>
      <g fill="none" stroke="currentColor" stroke-opacity=".7" stroke-width="1">
        ${t.map(r=>`<path d="${r}"/>`).join("")}
      </g>
      ${e}
      <path d="M188 252 C222 274 258 284 292 284 L330 284 C348 284 358 294 358 308 C358 322 348 332 330 332 L292 332 C250 332 218 318 196 292 Z"
        fill="currentColor" fill-opacity=".08" stroke="currentColor" stroke-opacity=".7" stroke-width="1.6"/>
      <ellipse class="ex-heat" cx="352" cy="308" rx="10" ry="24" fill="currentColor" fill-opacity=".28" stroke="currentColor" stroke-opacity=".6"/>
      <path d="M292 284 L292 332 M310 284 L310 332" stroke="currentColor" stroke-opacity=".2"/>
      <text class="instrument-label" x="104" y="54" text-anchor="middle">1</text>
      <text class="instrument-label" x="152" y="46" text-anchor="middle">2</text>
      <text class="instrument-label" x="206" y="46" text-anchor="middle">3</text>
      <text class="instrument-label" x="254" y="54" text-anchor="middle">4</text>
      <text class="instrument-label" x="200" y="374" text-anchor="middle">Titanium 4-into-1 · underslung</text>
      <text class="instrument-value" x="200" y="394" text-anchor="middle">TRACK SYSTEM</text>
    </svg>`}};function $s(){document.querySelectorAll("[data-demo]").forEach(t=>{const e=t.dataset.demo;eo[e]&&(t.innerHTML=eo[e]())})}const Ke=new Map;function Ss(t,e){const r=[],o=s=>e.querySelectorAll(s);return t==="supercharger"&&(r.push(ot(o(".sc-impeller"),{rotate:360,duration:1800,ease:"linear",loop:!0,autoplay:!1})),r.push(ot(o(".sc-inlet"),{rotate:-360,duration:12e3,ease:"linear",loop:!0,autoplay:!1}))),t==="engine"&&(r.push(ot(o(".en-crank"),{rotate:360,duration:1680,ease:"linear",loop:!0,autoplay:!1})),r.push(ot(o(".en-piston"),{translateY:[0,30],duration:420,ease:"inOut(2)",loop:!0,alternate:!0,delay:Ut(105),autoplay:!1})),r.push(ot(o(".en-spark"),{opacity:[0,1,0],duration:420,ease:"out(2)",loop:!0,delay:Ut(105),autoplay:!1}))),t==="frame"&&(r.push(ot(o(".fr-line"),{strokeDashoffset:[1,0],duration:900,ease:"inOut(3)",delay:Ut(70),autoplay:!1})),r.push(ot(o(".fr-node"),{scale:[0,1],duration:420,ease:"out(3)",delay:Ut(55,{start:300}),autoplay:!1})),r.push(ot(o(".fr-scan"),{translateY:[0,190],opacity:[0,.6,0],duration:2600,ease:"inOut(2)",loop:!0,autoplay:!1}))),t==="aero"&&(r.push(ot(o(".ae-wing"),{strokeDashoffset:[1,0],duration:1100,ease:"inOut(3)",autoplay:!1})),r.push(ot(o(".ae-flow"),{strokeDashoffset:[0,-.6],duration:1500,ease:"linear",loop:!0,delay:Ut(110),autoplay:!1})),r.push(ot(o(".ae-arrow"),{translateY:[0,10],opacity:[.5,1],duration:900,ease:"inOut(2)",loop:!0,alternate:!0,autoplay:!1}))),t==="brakes"&&(r.push(ot(o(".br-disc"),{rotate:360,duration:14e3,ease:"linear",loop:!0,autoplay:!1})),r.push(ot(o(".br-caliper"),{scale:[1,1.035],duration:800,ease:"inOut(2)",loop:!0,alternate:!0,autoplay:!1}))),t==="electronics"&&(r.push(ot(o(".el-ring"),{rotate:360,duration:24e3,ease:"linear",loop:!0,autoplay:!1})),r.push(ot(o(".el-node"),{scale:[.75,1.25],opacity:[.5,1],duration:900,ease:"inOut(2)",loop:!0,alternate:!0,delay:Ut(140),autoplay:!1})),r.push(ot(o(".el-axis"),{strokeDashoffset:[1,0],duration:1200,ease:"inOut(3)",autoplay:!1}))),t==="suspension"&&(r.push(ot(o(".su-spring"),{scaleY:[1,.8],duration:700,ease:"inOut(2)",loop:!0,alternate:!0,autoplay:!1})),r.push(ot(o(".su-inner"),{translateY:[0,22],duration:700,ease:"inOut(2)",loop:!0,alternate:!0,autoplay:!1}))),t==="exhaust"&&(r.push(ot(o(".ex-flow"),{strokeDashoffset:[0,-.8],duration:1100,ease:"linear",loop:!0,delay:Ut(90),autoplay:!1})),r.push(ot(o(".ex-heat"),{opacity:[.2,.7],scale:[1,1.15],duration:600,ease:"inOut(2)",loop:!0,alternate:!0,autoplay:!1}))),r}function Is(t){const e=document.querySelector(`[data-demo="${t}"]`);e&&(Ke.has(t)||Ke.set(t,Ss(t,e)),Ke.get(t).forEach(r=>r.play()))}function As(t){const e=Ke.get(t);e&&e.forEach(r=>r.pause())}const ro={impeller:`<circle cx="80" cy="50" r="34" fill="none" stroke="currentColor"/><circle cx="80" cy="50" r="9" fill="none" stroke="currentColor"/>${Array.from({length:9},(t,e)=>`<path d="M80 50 L${(80+Math.cos(e/9*Math.PI*2)*32).toFixed(1)} ${(50+Math.sin(e/9*Math.PI*2)*32).toFixed(1)}" stroke="currentColor" opacity=".6"/>`).join("")}`,gear:`<circle cx="80" cy="50" r="26" fill="none" stroke="currentColor"/><circle cx="80" cy="50" r="9" fill="none" stroke="currentColor"/>${Array.from({length:16},(t,e)=>`<path d="M80 24 L80 16" transform="rotate(${e*22.5} 80 50)" stroke="currentColor"/>`).join("")}`,piston:'<rect x="62" y="22" width="36" height="38" rx="2" fill="none" stroke="currentColor"/><path d="M62 32 L98 32 M62 40 L98 40" stroke="currentColor" opacity=".6"/><path d="M80 60 L80 84" stroke="currentColor"/><circle cx="80" cy="84" r="6" fill="none" stroke="currentColor"/>',spring:`<path d="M62 18 L98 18 M62 82 L98 82" stroke="currentColor"/>${Array.from({length:8},(t,e)=>`<path d="M62 ${22+e*7} L98 ${28+e*7}" stroke="currentColor" opacity=".7"/>`).join("")}`,wing:'<path d="M18 58 C50 38 112 36 142 48 C108 58 56 62 18 58 Z" fill="none" stroke="currentColor"/><path d="M18 34 C56 22 110 24 142 34" fill="none" stroke="currentColor" opacity=".4"/><path d="M18 78 C56 88 110 86 142 76" fill="none" stroke="currentColor" opacity=".4"/>',disc:`<circle cx="80" cy="50" r="32" fill="none" stroke="currentColor"/><circle cx="80" cy="50" r="22" fill="none" stroke="currentColor" opacity=".6"/><circle cx="80" cy="50" r="6" fill="none" stroke="currentColor"/>${Array.from({length:10},(t,e)=>`<circle cx="${(80+Math.cos(e/10*Math.PI*2)*27).toFixed(1)}" cy="${(50+Math.sin(e/10*Math.PI*2)*27).toFixed(1)}" r="2" fill="none" stroke="currentColor" opacity=".7"/>`).join("")}`,trellis:'<path d="M132 20 L112 46 L96 78 L66 88 L40 70 L30 40 L60 32 L112 46 M96 78 L72 64 L66 88 M72 64 L40 70 M112 46 L96 78" fill="none" stroke="currentColor" stroke-linejoin="round"/>',exhaust:'<path d="M46 16 C46 44 58 66 82 78 M64 14 C64 44 72 66 84 78 M92 14 C92 44 86 66 86 78 M110 16 C110 44 100 68 88 78" fill="none" stroke="currentColor"/><rect x="82" y="74" width="46" height="16" rx="8" fill="none" stroke="currentColor"/>'};function Rs(t){return`<svg viewBox="0 0 160 100" aria-hidden="true">${ro[t]||ro.gear}</svg>`}const Bs=[{dir:"up",items:["impeller","trellis","wing","spring"]},{dir:"down",items:["disc","piston","exhaust","gear"]},{dir:"up",items:["wing","gear","impeller","trellis"]},{dir:"down",items:["spring","exhaust","disc","piston"]}],Os={impeller:"SC / Impeller",gear:"Gear / 6-speed",piston:"Piston / Forged",spring:"Fork / 43 mm",wing:"Winglet / Carbon",disc:"Disc / 330 mm",trellis:"Frame / Trellis",exhaust:"Header / Titanium"};function Ds(){const t=document.getElementById("anatomy-band");t&&(t.innerHTML=Bs.map((e,r)=>{const o=e.items.map(s=>`
        <div class="plate">
          ${Rs(s)}
          <span>${Os[s]||s}</span>
        </div>`).join("");return`<div class="anatomy-col${e.dir==="down"?" is-down":""}" style="--drift:${52+r*9}s">${o}${o}</div>`}).join(""))}function Ns(){let t=null,e=null,r=null,o=null,s=null,n=null,i=[],l=!1,c=0;const a=()=>t?t.currentTime:0;function d(){const g=window.AudioContext||window.webkitAudioContext;if(!g)return!1;t=new g,e=t.createGain(),e.gain.value=0,e.connect(t.destination),r=t.createBiquadFilter(),r.type="lowpass",r.frequency.value=700,r.Q.value=4,r.connect(e),i=[{type:"sawtooth",mult:1,gain:.17},{type:"sawtooth",mult:.5,gain:.12},{type:"triangle",mult:2.01,gain:.06},{type:"square",mult:1.5,gain:.025}].map(_=>{const X=t.createOscillator();X.type=_.type,X.frequency.value=30*_.mult;const J=t.createGain();return J.gain.value=_.gain,X.connect(J).connect(r),X.start(),{osc:X,mult:_.mult}}),o=t.createOscillator(),o.type="sine",o.frequency.value=900,s=t.createGain(),s.gain.value=0,o.connect(s).connect(e),o.start();const m=Math.floor(t.sampleRate*2),U=t.createBuffer(1,m,t.sampleRate),W=U.getChannelData(0);for(let _=0;_<m;_++)W[_]=Math.random()*2-1;const T=t.createBufferSource();T.buffer=U,T.loop=!0;const v=t.createBiquadFilter();return v.type="bandpass",v.frequency.value=1600,v.Q.value=.8,n=t.createGain(),n.gain.value=0,T.connect(v).connect(n).connect(e),T.start(),!0}function h(g){if(!t||!l)return;c=g;const O=a(),m=26+g/14e3*180;i.forEach(({osc:U,mult:W})=>{U.frequency.setTargetAtTime(m*W,O,.045)}),r.frequency.setTargetAtTime(360+g/14e3*1900,O,.08),o.frequency.setTargetAtTime(700+g/14e3*2600,O,.06),s.gain.setTargetAtTime(.008+g/14e3*.022,O,.1),n.gain.setTargetAtTime(.006+g/14e3*.03,O,.1)}function f(){if(!t&&!d())return!1;t.resume();const g=a();return e.gain.cancelScheduledValues(g),e.gain.setTargetAtTime(.22,g,.12),l=!0,h(c||1400),!0}function y(){if(!t)return!1;const g=a();return e.gain.cancelScheduledValues(g),e.gain.setTargetAtTime(1e-4,g,.08),l=!1,!1}function M(){return l?y():f()}return{enable:f,disable:y,toggle:M,setRPM:h,get enabled(){return l}}}const er=14e3,Jt=1400,Lt={x:260,y:230},Vt=180,Me=240,de=150,wr=Vt*(Me*Math.PI)/180,Le=(t,e)=>{const r=e*Math.PI/180;return[Lt.x+Math.cos(r)*t,Lt.y+Math.sin(r)*t]},ze=t=>de+t/er*Me,yr=(t,e,r)=>{const[o,s]=Le(t,e),[n,i]=Le(t,r),l=r-e>180?1:0;return`M${o.toFixed(2)} ${s.toFixed(2)} A${t} ${t} 0 ${l} 1 ${n.toFixed(2)} ${i.toFixed(2)}`};function Ps(){let t="";for(let r=0;r<=28;r++){const o=r*500,s=ze(o),n=r%2===0,[i,l]=Le(Vt,s),[c,a]=Le(n?Vt-16:Vt-8,s);t+=`<line x1="${i.toFixed(1)}" y1="${l.toFixed(1)}" x2="${c.toFixed(1)}" y2="${a.toFixed(1)}" stroke="${o>=12e3?"#ff4b4b":"var(--fg-5)"}" stroke-width="${n?1.4:1}" opacity="${n?.9:.45}"/>`}let e="";for(let r=0;r<=er;r+=2e3){const[o,s]=Le(Vt-36,ze(r));e+=`<text x="${o.toFixed(1)}" y="${s.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" class="gauge-tick">${r/1e3}</text>`}return`
    <defs>
      <linearGradient id="gauge-fade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c1)" stop-opacity="1"/>
        <stop offset="1" stop-color="var(--c1)" stop-opacity=".35"/>
      </linearGradient>
      <filter id="gauge-glow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="3" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>

    <circle cx="${Lt.x}" cy="${Lt.y}" r="${Vt+26}" fill="none" stroke="var(--bg-4)" stroke-width="1" stroke-dasharray="1 7" opacity=".6"/>
    <path d="${yr(Vt,de,de+Me)}" fill="none" stroke="var(--bg-3)" stroke-width="4" stroke-linecap="round"/>
    <path d="${yr(Vt,ze(12e3),de+Me)}" fill="none" stroke="#ff4b4b" stroke-width="4" stroke-linecap="round" opacity=".55"/>
    <path id="gauge-progress" d="${yr(Vt,de,de+Me)}" fill="none" stroke="var(--c1)" stroke-width="4" stroke-linecap="round"
      stroke-dasharray="${wr.toFixed(2)}" stroke-dashoffset="${wr.toFixed(2)}" filter="url(#gauge-glow)"/>
    ${t}
    ${e}

    <g id="gauge-needle" style="transform-origin:${Lt.x}px ${Lt.y}px">
      <path d="M257 244 L260 84 L263 244 Z" fill="var(--c1)"/>
      <path d="M260 244 L260 264" stroke="var(--c1)" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    </g>
    <circle cx="${Lt.x}" cy="${Lt.y}" r="13" fill="var(--ground-deep)" stroke="var(--c1)" stroke-width="1.5"/>
    <circle cx="${Lt.x}" cy="${Lt.y}" r="4" fill="var(--c1)"/>

    <text x="${Lt.x}" y="196" text-anchor="middle" class="gauge-label">Engine speed</text>
    <text id="gauge-value" x="${Lt.x}" y="288" text-anchor="middle" class="gauge-value">0.0</text>
    <text x="${Lt.x}" y="308" text-anchor="middle" class="gauge-label">×1000 RPM</text>
    <text id="gauge-speed" x="${Lt.x}" y="344" text-anchor="middle" class="gauge-speed">0 KM/H</text>
    <text id="gauge-gear" x="${Lt.x}" y="364" text-anchor="middle" class="gauge-label">6TH GEAR</text>
    <text x="72" y="388" text-anchor="start" class="gauge-label">998 SC</text>
    <text x="448" y="388" text-anchor="end" class="gauge-label">TRACK ONLY</text>
  `}const ie={rain:{label:"RAIN",max:8e3,color:"#3fe6d0",power:128,tc:"TC 06 · EB 03"},road:{label:"ROAD",max:11e3,color:"#b8bfb6",power:186,tc:"TC 04 · EB 02"},sport:{label:"SPORT",max:14e3,color:"#c9ff3f",power:228,tc:"TC 02 · EB 01"},race:{label:"RACE",max:14e3,color:"#ff4b4b",power:228,tc:"TC 01 · EB 00"}},ae=(t,e,r)=>Math.min(r,Math.max(e,t));function Fs({sound:t}={}){const e=document.getElementById("toolbox"),r=document.getElementById("dash-gauge"),o=document.getElementById("throttle"),s=document.getElementById("throttle-out"),n=document.getElementById("rev"),i=document.getElementById("mode-out"),l=[...document.querySelectorAll("[data-mode]")],c=document.getElementById("ro-rpm"),a=document.getElementById("ro-speed"),d=document.getElementById("ro-boost"),h=document.getElementById("ro-power");if(!e||!r||!o)return;r.innerHTML=Ps();const f=document.getElementById("gauge-needle"),y=document.getElementById("gauge-progress"),M=document.getElementById("gauge-value"),g=document.getElementById("gauge-speed"),O=document.getElementById("gauge-gear"),m={target:0,input:0,throttle:0,rpm:Jt,max:14e3,mode:"sport",rev:!1,dragging:!1,visible:!1,raf:0,lastSound:0},U=()=>ie[m.mode],W=C=>{if(C<2500)return 0;const L=ae((C-2500)/(m.max-2500),0,1);return U().power*Math.pow(L,.88)},T=C=>C<3e3?0:2.4*ae((C-3e3)/8e3,0,1),v=C=>{ie[C]&&(m.mode=C,m.max=ie[C].max,e.style.setProperty("--c1",ie[C].color),i.textContent=ie[C].label,l.forEach(L=>L.setAttribute("aria-pressed",String(L.dataset.mode===C))),document.documentElement.style.setProperty("--telemetry-accent",ie[C].color),m.rpm>m.max&&(m.rpm=m.max))};l.forEach(C=>C.addEventListener("click",()=>v(C.dataset.mode)));const _=C=>{m.target=ae(C,0,1)},X=()=>{m.input=ae(Number(o.value)/100,0,1),_(m.input)};o.addEventListener("input",()=>{X(),m.rev&&(m.rev=!1,n.classList.remove("is-held"))}),o.addEventListener("pointerdown",()=>m.dragging=!0),window.addEventListener("pointerup",()=>m.dragging=!1);const J=()=>{m.rev=!0,n.classList.add("is-held")},D=()=>{m.rev=!1,n.classList.remove("is-held")};n.addEventListener("pointerdown",C=>{C.preventDefault(),J()}),n.addEventListener("pointerup",D),n.addEventListener("pointerleave",D),n.addEventListener("pointercancel",D),window.addEventListener("keydown",C=>{if(C.code!=="Space"||C.repeat)return;const L=C.target;L instanceof HTMLElement&&(L.matches("input, textarea, select")||L.isContentEditable)||(C.preventDefault(),J())}),window.addEventListener("keyup",C=>{C.code==="Space"&&D()}),window.addEventListener("blur",D);const Q=(C,L)=>{C.dataset.last!==L&&(C.innerHTML=L,C.dataset.last=L)},dt=()=>{if(m.raf=requestAnimationFrame(dt),!m.visible)return;m.rev?_(1):_(m.input),m.throttle+=(m.target-m.throttle)*.14,Math.abs(m.target-m.throttle)<.002&&(m.throttle=m.target);let C=Jt+m.throttle*(m.max-Jt);m.throttle>.985&&(C+=Math.sin(performance.now()/38)*90),m.rpm+=(C-m.rpm)*.16;const L=ae(m.rpm,Jt,m.max);o.style.setProperty("--fill",`${(m.input*100).toFixed(0)}%`),s.textContent=`${Math.round(m.input*100)}%`;const N=L/er,j=ze(L)-270;f.style.transform=`rotate(${j.toFixed(2)}deg)`,f.setAttribute("fill",L>=12e3?"#ff4b4b":"var(--c1)"),f.querySelector("path").setAttribute("fill",L>=12e3?"#ff4b4b":"var(--c1)"),f.querySelector("path:nth-child(2)").setAttribute("stroke",L>=12e3?"#ff4b4b":"var(--c1)"),y.style.strokeDashoffset=(wr*(1-N)).toFixed(2);const z=L<Jt+150?0:Math.round(ae((L-Jt)/(er-Jt),0,1)*400),q=Math.round(W(L)),u=T(L);M.textContent=(L/1e3).toFixed(1),g.textContent=`${z} KM/H`,O.textContent=`6TH GEAR · ${U().tc}`,Q(c,`${Math.round(L).toLocaleString("en-US")}<small>rpm</small>`),Q(a,`${z}<small>km/h</small>`),Q(d,`${u.toFixed(1)}<small>bar</small>`),Q(h,`${q}<small>kW</small>`),t&&performance.now()-m.lastSound>40&&(m.lastSound=performance.now(),t.setRPM(L))};return new IntersectionObserver(([C])=>{m.visible=C.isIntersecting},{threshold:.05}).observe(e),v("sport"),dt(),{setMode:v}}const Ue=(t,e,r)=>Math.min(r,Math.max(e,t)),Us=Math.PI*2;function qs(){const t=document.getElementById("telemetry"),e=document.getElementById("telemetry-canvas");if(!t||!e)return;const r=e.getContext("2d"),o=document.getElementById("telemetry-speed"),s=document.getElementById("telemetry-gear"),n=document.getElementById("telemetry-rpm"),i=document.getElementById("telemetry-boost"),l=document.getElementById("telemetry-power"),c=document.getElementById("telemetry-gearbox"),a={progress:0,displaySpeed:0,gear:1,flash:0,visible:!1,w:0,h:0,dpr:1,raf:0,lastFrame:0},d=[0,62,128,198,268,334,400],h=["1st","2nd","3rd","4th","5th","6th"],f=Array.from({length:78},(T,v)=>{const _=Math.random();return{y:Math.random(),x:Math.random(),len:24+Math.random()*240,speed:.15+Math.random()*1.1,alpha:.02+Math.random()*.13,accent:Math.random()>.82,thick:Math.random()>.9?2:1,lane:_}}),y=T=>T*T*(3-2*T);function M(){const T=e.getBoundingClientRect();a.dpr=Math.min(window.devicePixelRatio||1,2),a.w=T.width,a.h=T.height,e.width=Math.round(T.width*a.dpr),e.height=Math.round(T.height*a.dpr),r.setTransform(a.dpr,0,0,a.dpr,0,0)}function g(){const T=t.getBoundingClientRect(),v=t.offsetHeight-window.innerHeight;a.progress=Ue(-T.top/v,0,1)}function O(T){for(let v=d.length-1;v>=0;v--)if(T>=d[v])return v+1;return 1}function m(T){if(a.raf=requestAnimationFrame(m),!a.visible)return;const{w:v,h:_}=a;if(!v||!_)return;const X=Math.min(48,T-(a.lastFrame||T));a.lastFrame=T;const J=y(a.progress)*400;a.displaySpeed+=(J-a.displaySpeed)*.14,Math.abs(J-a.displaySpeed)<.3&&(a.displaySpeed=J);const D=a.displaySpeed,Q=O(D);Q!==a.gear&&(a.gear=Q,a.flash=1);const dt=d[Q-1],wt=d[Q],C=D<2?1400:Ue(6200+(D-dt)/(wt-dt)*7800,1400,14e3),L=310*Math.pow(Ue((C-3e3)/11e3,0,1),.8),N=2.4*Ue((C-4e3)/9e3,0,1),j=Math.round(D);o.textContent!==String(j)&&(o.textContent=String(j)),s.textContent=h[Q-1],n.textContent=Math.round(C).toLocaleString("en-US"),i.textContent=N.toFixed(1),l.textContent=String(Math.round(L)),c.textContent=String(Q);const z=v/2,q=_*.48,u=Math.min(v,_)*.355,S=135,Y=270,H=k=>k*Math.PI/180;r.clearRect(0,0,v,_);const Tt=r.createRadialGradient(z,q,u*.2,z,q,Math.max(v,_)*.75);Tt.addColorStop(0,"rgba(201,255,63,0.055)"),Tt.addColorStop(.5,"rgba(10,12,10,0)"),Tt.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=Tt,r.fillRect(0,0,v,_);const p=D/400;r.save(),r.lineCap="round";for(const k of f){k.x-=(6e-4+p*.0038)*k.speed*X,k.x<-.3&&(k.x=1.25,k.y=Math.random(),k.len=24+Math.random()*240,k.alpha=.02+Math.random()*.13);const I=k.x*v,at=_*(.06+k.y*.88),lt=k.len*(.35+p*1.5),E=k.alpha*(.18+p*1.5);r.strokeStyle=k.accent?`rgba(201,255,63,${E})`:`rgba(226,235,220,${E*.7})`,r.lineWidth=k.thick,r.beginPath(),r.moveTo(I,at),r.lineTo(I+lt,at),r.stroke()}r.restore(),r.save(),r.lineCap="round",r.beginPath(),r.arc(z,q,u,H(S),H(S+Y)),r.strokeStyle="rgba(226,235,220,0.07)",r.lineWidth=1.5,r.stroke();const x=72;for(let k=0;k<=x;k++){const I=H(S+Y*k/x),at=k%6===0,lt=u-(at?16:7),E=u-2;r.beginPath(),r.moveTo(z+Math.cos(I)*lt,q+Math.sin(I)*lt),r.lineTo(z+Math.cos(I)*E,q+Math.sin(I)*E),r.strokeStyle=k/x>.82?"rgba(255,75,75,0.45)":"rgba(226,235,220,0.16)",r.lineWidth=at?1.4:1,r.stroke()}const b=S+Y*(D/400);if(r.beginPath(),r.arc(z,q,u,H(S),H(b)),r.strokeStyle=D>330?"rgba(255,75,75,0.9)":"rgba(201,255,63,0.85)",r.lineWidth=2,r.stroke(),v>720){r.font="500 9px 'JetBrains Mono', ui-monospace, monospace",r.textAlign="center",r.textBaseline="middle",r.fillStyle="rgba(226,235,220,0.32)";for(let k=0;k<=400;k+=100){const I=H(S+Y*(k/400));r.fillText(String(k),z+Math.cos(I)*(u-26),q+Math.sin(I)*(u-26))}}const et=H(b);r.beginPath(),r.arc(z+Math.cos(et)*u,q+Math.sin(et)*u,3.5,0,Us),r.fillStyle=D>330?"#ff4b4b":"#c9ff3f",r.fill(),r.beginPath(),r.arc(z,q,u*.74,H(S+Y*.82),H(S+Y)),r.strokeStyle="rgba(255,75,75,0.12)",r.lineWidth=10,r.stroke(),r.restore(),a.flash>.01&&(r.fillStyle=`rgba(226,235,220,${a.flash*.05})`,r.fillRect(0,0,v,_),a.flash*=.9)}new IntersectionObserver(([T])=>{a.visible=T.isIntersecting,a.visible&&(a.lastFrame=0)},{threshold:.01}).observe(t);const W=()=>{M(),g()};return window.addEventListener("resize",W,{passive:!0}),window.addEventListener("scroll",g,{passive:!0}),window.addEventListener("load",W),W(),requestAnimationFrame(m),a}const oo=(t,e,r)=>Math.min(r,Math.max(e,t)),Vs={intro:["00","Overview"],toolbox:["02","Instrument"],features:["03","Systems"],mass:["09","Mass"],partners:["10","Bench"],telemetry:["RUN","Telemetry"],anatomy:["11","Anatomy"],acquire:["12","Acquire"]},Gs={intro:"intro",toolbox:"toolbox",features:"features",mass:"features",partners:"features",telemetry:"telemetry",anatomy:"features",acquire:"acquire"};function Hs(){const t=window.matchMedia("(prefers-reduced-motion: reduce)").matches,e=document.getElementById("site-header"),r=()=>e&&e.classList.toggle("is-scrolled",window.scrollY>18);window.addEventListener("scroll",r,{passive:!0}),r();const o=document.getElementById("mass"),s=()=>{const p=window.scrollY>window.innerHeight*.55;if(document.body.classList.toggle("is-past-hero",p),!o)return;const x=o.getBoundingClientRect(),b=(e?.offsetHeight||80)+18;document.body.classList.toggle("over-light",x.top<b&&x.bottom>b)};window.addEventListener("scroll",s,{passive:!0}),window.addEventListener("resize",s,{passive:!0}),s();const n=document.getElementById("toggle-site-menu"),i=document.getElementById("site-menu"),l=p=>{if(document.body.classList.toggle("site-menu-open",p),!n)return;n.setAttribute("aria-expanded",String(p)),n.setAttribute("aria-label",p?"Close menu":"Open menu");const x=n.querySelector("use");x&&x.setAttribute("href",p?"#icon-close":"#icon-menu")};n&&n.addEventListener("click",()=>l(!document.body.classList.contains("site-menu-open"))),i&&i.querySelectorAll("a").forEach(p=>p.addEventListener("click",()=>l(!1))),window.addEventListener("keydown",p=>{p.key==="Escape"&&l(!1)}),document.addEventListener("pointerdown",p=>{document.body.classList.contains("site-menu-open")&&i&&!i.contains(p.target)&&!n.contains(p.target)&&l(!1)});const c=document.getElementById("chapter-hud"),a=c?.querySelector(".hud-index"),d=c?.querySelector(".hud-name"),h=(p,x)=>{!a||!d||(a.textContent!==p&&(a.textContent=p),d.textContent!==x&&(d.textContent=x))},f=p=>{document.querySelectorAll("[data-nav]").forEach(x=>{x.classList.toggle("is-active",x.dataset.nav===p)})},y=["intro","toolbox","features","mass","partners","telemetry","anatomy","acquire"],M=new IntersectionObserver(p=>{p.forEach(x=>{if(!x.isIntersecting)return;const b=x.target.id;document.body.dataset.section=b;const[et,k]=Vs[b]||["—",b];h(et,k),f(Gs[b]||b)})},{rootMargin:"-45% 0px -45% 0px",threshold:0});y.forEach(p=>{const x=document.getElementById(p);x&&M.observe(x)});const g=new IntersectionObserver(p=>{p.forEach(x=>{if(x.isIntersecting){if(g.unobserve(x.target),t){Ot(x.target,{opacity:1,translateY:0});return}ot(x.target,{opacity:[0,1],translateY:[26,0],duration:900,ease:"out(3)"})}})},{threshold:.12,rootMargin:"0px 0px -6% 0px"});document.querySelectorAll("[data-reveal]").forEach(p=>g.observe(p));const O=document.getElementById("mass");if(O){const p=new IntersectionObserver(([x])=>{if(!x.isIntersecting)return;p.disconnect();const b=document.querySelectorAll(".mass-bar"),et=document.getElementById("mass-total");if(t){b.forEach(k=>k.style.width=k.style.getPropertyValue("--w")),et&&(et.textContent="216");return}if(ot(b,{width:k=>k.style.getPropertyValue("--w")||"0%",duration:1100,delay:Ut(65),ease:"out(3)"}),et){const k={v:0};ot(k,{v:216,duration:1500,ease:"out(3)",onUpdate:()=>{et.textContent=String(Math.round(k.v))}})}},{threshold:.2});p.observe(O)}const m=[...document.querySelectorAll(".feature-section[data-chapter]")],U=document.getElementById("chapter-card"),W=document.getElementById("chapter-index"),T=document.getElementById("chapter-name"),v=document.getElementById("chapter-value"),_=document.getElementById("chapter-unit"),X=document.getElementById("chapter-note"),J=document.getElementById("chapter-bars");J&&(J.innerHTML=m.map(()=>"<i></i>").join("")),U?.classList.add("is-hidden");let D=null;const Q=(p,x)=>{if(!U)return;U.classList.remove("is-hidden"),W&&(W.textContent=String(x).padStart(2,"0")),T&&(T.textContent=p.dataset.label||""),v&&(v.textContent=p.dataset.value||""),_&&(_.textContent=p.dataset.unit||""),X&&(X.textContent=p.dataset.note||"");const b=Number(p.dataset.bars||x);J&&[...J.children].forEach((et,k)=>et.classList.toggle("on",k<b))},dt=p=>{D=p,p.classList.add("is-in-view");const x=m.indexOf(p)+1;h(String(x).padStart(2,"0"),p.dataset.label||""),f("features"),Q(p,x),Is(p.dataset.chapter),!t&&!p.dataset.seen&&(p.dataset.seen="1",ot(p.querySelectorAll(".feature-index, .section-text h2, .section-text > p, .feature-links li"),{opacity:[0,1],translateY:[18,0],duration:700,delay:Ut(55),ease:"out(3)"}))},wt=p=>{p.classList.remove("is-in-view"),As(p.dataset.chapter),D===p&&(D=null),queueMicrotask(()=>{!document.querySelector(".feature-section.is-in-view")&&U&&U.classList.add("is-hidden")})};if(m.length){t||m.forEach(x=>{Ot(x.querySelectorAll(".feature-index, .section-text h2, .section-text > p, .feature-links li"),{opacity:0})});const p=new IntersectionObserver(x=>{x.forEach(b=>{b.isIntersecting?dt(b.target):wt(b.target)})},{rootMargin:"-42% 0px -42% 0px",threshold:0});m.forEach(x=>p.observe(x))}const C=()=>{if(!c)return;if(!D){c.style.setProperty("--chapter-progress","0");return}const p=D.getBoundingClientRect(),x=oo((window.innerHeight-p.top)/(window.innerHeight+p.height),0,1);c.style.setProperty("--chapter-progress",x.toFixed(3))},L=document.getElementById("scroll-bar"),N=document.getElementById("scroll-cursor"),j=document.getElementById("scroll-cursor-ghost");let z=0,q=3,u=0,S=0;const Y=()=>{L&&(z=L.clientWidth,q=N?.offsetWidth||3)},H=()=>{const p=document.documentElement.scrollHeight-window.innerHeight,x=p>0?oo(window.scrollY/p,0,1):0;u=x*Math.max(0,z-q),L?.setAttribute("aria-valuenow",String(Math.round(x*100))),C()},Tt=()=>{S+=(u-S)*.075,N&&(N.style.transform=`translateX(${u.toFixed(2)}px)`),j&&(j.style.transform=`translateX(${S.toFixed(2)}px)`),requestAnimationFrame(Tt)};L&&N&&(Y(),H(),Tt(),window.addEventListener("resize",()=>{Y(),H()},{passive:!0}),window.addEventListener("scroll",H,{passive:!0}),window.addEventListener("load",()=>{Y(),H()})),C()}document.documentElement.classList.remove("no-js");const Ys=window.matchMedia("(prefers-reduced-motion: reduce)").matches;function Zs(){const e=(s,n)=>{const i=n*Math.PI/180;return[300+Math.cos(i)*s,300+Math.sin(i)*s]},r=(s,n,i)=>{const[l,c]=e(s,n),[a,d]=e(s,i);return`M${l.toFixed(1)} ${c.toFixed(1)} A${s} ${s} 0 ${i-n>180?1:0} 1 ${a.toFixed(1)} ${d.toFixed(1)}`};let o="";for(let s=0;s<120;s++){const n=s*3,i=s%10===0,[l,c]=e(288,n),[a,d]=e(i?268:278,n);o+=`<line class="ring-tick" x1="${l.toFixed(1)}" y1="${c.toFixed(1)}" x2="${a.toFixed(1)}" y2="${d.toFixed(1)}" opacity="${i?.55:.25}"/>`}return`
  <svg viewBox="0 0 600 600" aria-hidden="true">
    <g class="ring-rotate" style="transform-origin:300px 300px">
      <circle class="ring-dash" cx="300" cy="300" r="262"/>
      ${o}
    </g>
    <circle class="ring" cx="300" cy="300" r="288"/>
    <circle class="ring" cx="300" cy="300" r="238"/>
    <circle class="ring" cx="300" cy="300" r="196"/>
    <circle class="ring" cx="300" cy="300" r="150" opacity=".35"/>
    <path class="ring-arc" d="${r(288,202,338)}"/>
    <path class="ring-arc" d="${r(238,18,74)}" opacity=".35"/>
    <path class="ring-arc" d="${r(196,120,156)}" opacity=".25"/>
    <circle cx="300" cy="300" r="4" fill="currentColor" opacity=".5"/>
    <text class="ring-label" x="300" y="24" text-anchor="middle">998 CC · SUPERCHARGED</text>
    <text class="ring-label" x="590" y="300" text-anchor="middle" transform="rotate(90 590 300)">310 PS · 14,000 RPM</text>
    <text class="ring-label" x="300" y="588" text-anchor="middle">CLOSED COURSE · NO LIMIT</text>
    <text class="ring-label" x="10" y="300" text-anchor="middle" transform="rotate(-90 10 300)">KAWASAKI HEAVY INDUSTRIES</text>
  </svg>`}const $e=document.getElementById("hero-rings"),Se=document.getElementById("hero-bike"),so=document.getElementById("acquire-art");$e&&($e.innerHTML=Zs());Se&&(Se.innerHTML=Ao({id:"hero",accent:"#c9ff3f"}));so&&(so.innerHTML=Ao({id:"acq",accent:"#c9ff3f",compact:!0}));$s();Ds();const Ro=Ns(),Ie=document.getElementById("sound-toggle"),no=Ie?.querySelector("span"),io=Ie?.querySelector("use"),Xs=t=>{Ie&&(Ie.setAttribute("aria-pressed",String(t)),no&&(no.textContent=t?"Sound on":"Sound off"),io&&io.setAttribute("href",t?"#icon-sound":"#icon-mute"))};Ie?.addEventListener("click",()=>{const t=Ro.toggle();Xs(t)});const qe=Se?.querySelector("svg"),Ve=$e?.querySelector("svg");function js(){if(!qe||!Ve)return;if(Ys){Ot([qe,Ve],{opacity:1});return}Ot(qe,{opacity:0,translateY:34,scale:.97}),Ot(Ve,{opacity:0,scale:.94}),Ot("#hero-eyebrow",{opacity:0,translateY:12}),Ot(".hero-line",{opacity:0,translateY:38}),Ot(".hero-copy",{opacity:0,translateY:24}),Ot("#intro .cluster",{opacity:0,translateY:22}),Ot(".hero-bottom",{opacity:0,translateY:22}),Ot(".hero-scroll",{opacity:0}),Cs({defaults:{ease:"out(3)"}}).add(qe,{opacity:[0,1],translateY:[34,0],scale:[.97,1],duration:1500},0).add(Ve,{opacity:[0,1],scale:[.94,1],duration:1500},120).add("#hero-eyebrow",{opacity:[0,1],translateY:[12,0],duration:700},320).add(".hero-line",{opacity:[0,1],translateY:[38,0],duration:900,delay:Ut(90)},420).add(".hero-copy",{opacity:[0,1],translateY:[24,0],duration:800},760).add("#intro .cluster",{opacity:[0,1],translateY:[22,0],duration:800},900).add(".hero-bottom",{opacity:[0,1],translateY:[22,0],duration:800},1e3).add(".hero-scroll",{opacity:[0,1],duration:600},1250),ot(".ring-rotate",{rotate:360,duration:16e4,ease:"linear",loop:!0})}js();let gr=!1;window.addEventListener("scroll",()=>{gr||!Se||!$e||(gr=!0,requestAnimationFrame(()=>{const t=window.scrollY;t<window.innerHeight*1.4&&(Se.style.translate=`0 ${(t*.07).toFixed(1)}px`,$e.style.translate=`0 ${(t*-.045).toFixed(1)}px`),gr=!1}))},{passive:!0});Fs({sound:Ro});qs();Hs();const Ge=document.getElementById("spec-button");Ge?.addEventListener("click",()=>{const t=`NINJA H2R — SPECIFICATION SHEET
Generated ${new Date().toISOString().slice(0,10)} · Independent design study

ENGINE
  Type                998 cc, liquid-cooled, inline-four, supercharged
  Valvetrain          DOHC, 16 valve
  Bore × stroke       76.0 × 55.0 mm
  Compression         8.3:1
  Supercharger        Centrifugal, planetary gear drive
  Maximum power       228 kW (310 PS) @ 14,000 rpm
  Maximum torque      165 Nm @ 12,500 rpm
  Fuel system         Electronic fuel injection
  Exhaust             Titanium 4-into-1, underslung

CHASSIS
  Frame               High-tensile steel trellis
  Front suspension    KYB AOS-II, 43 mm, fully adjustable
  Rear suspension     Öhlins TTX36, fully adjustable
  Front brakes        Dual 330 mm discs, Brembo Stylema
  Rear brake          250 mm disc
  Tyres               Bridgestone Racing Battlax V01

DIMENSIONS
  Wheelbase           1,445 mm
  Kerb weight         216 kg
  Fuel capacity       17 litres
  Seat height         830 mm

ELECTRONICS
  IMU                 6-axis
  Systems             KTRC, KLCM, KEBC, launch control, cornering ABS
  Rider modes         Rain / Road / Sport / Race

NOTES
  Closed-course model. Not homologated for public roads.
  Figures are manufacturer claims. This document is part of a
  design study and is not affiliated with Kawasaki Motors Ltd.
`,e=new Blob([t],{type:"text/plain;charset=utf-8"}),r=URL.createObjectURL(e),o=document.createElement("a");o.href=r,o.download="ninja-h2r-specification.txt",document.body.appendChild(o),o.click(),o.remove(),URL.revokeObjectURL(r);const s=Ge.textContent;Ge.textContent="Spec sheet downloaded",window.setTimeout(()=>{Ge.textContent=s},2400)});const ke=document.getElementById("reserve-button");ke?.addEventListener("click",t=>{if(t.preventDefault(),ke.dataset.done)return;ke.dataset.done="1",ke.textContent="Request logged";const e=document.createElement("p");e.className="text-ui",e.setAttribute("role","status"),e.style.cssText="margin-top:var(--space-3);color:var(--lime)",e.textContent="A specialist will contact you. Bring a helmet and a closed circuit.",ke.parentElement?.insertAdjacentElement("afterend",e)});const ao=document.getElementById("newsletter"),be=document.getElementById("newsletter-status");ao?.addEventListener("submit",t=>{t.preventDefault();const e=document.getElementById("newsletter-email"),r=e?.value.trim()||"",o=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r);if(be){if(!o){be.textContent="That email does not look right. Try again.",be.style.color="var(--red)",e?.focus();return}be.textContent="You are on the list. Welcome to the run.",be.style.color="var(--lime)",ao?.reset()}});
