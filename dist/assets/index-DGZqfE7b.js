var wM=Object.defineProperty;var RM=(o,e,i)=>e in o?wM(o,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[e]=i;var De=(o,e,i)=>RM(o,typeof e!="symbol"?e+"":e,i);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();var sd={exports:{}},hl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $_;function CM(){if($_)return hl;$_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,f){var h=null;if(f!==void 0&&(h=""+f),l.key!==void 0&&(h=""+l.key),"key"in l){f={};for(var d in l)d!=="key"&&(f[d]=l[d])}else f=l;return l=f.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:f}}return hl.Fragment=e,hl.jsx=i,hl.jsxs=i,hl}var tv;function DM(){return tv||(tv=1,sd.exports=CM()),sd.exports}var ut=DM(),od={exports:{}},ae={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ev;function UM(){if(ev)return ae;ev=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),_=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),M=Symbol.iterator;function E(C){return C===null||typeof C!="object"?null:(C=M&&C[M]||C["@@iterator"],typeof C=="function"?C:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,y={};function I(C,Y,mt){this.props=C,this.context=Y,this.refs=y,this.updater=mt||A}I.prototype.isReactComponent={},I.prototype.setState=function(C,Y){if(typeof C!="object"&&typeof C!="function"&&C!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,C,Y,"setState")},I.prototype.forceUpdate=function(C){this.updater.enqueueForceUpdate(this,C,"forceUpdate")};function L(){}L.prototype=I.prototype;function U(C,Y,mt){this.props=C,this.context=Y,this.refs=y,this.updater=mt||A}var X=U.prototype=new L;X.constructor=U,S(X,I.prototype),X.isPureReactComponent=!0;var H=Array.isArray;function O(){}var z={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function w(C,Y,mt){var ht=mt.ref;return{$$typeof:o,type:C,key:Y,ref:ht!==void 0?ht:null,props:mt}}function B(C,Y){return w(C.type,Y,C.props)}function et(C){return typeof C=="object"&&C!==null&&C.$$typeof===o}function nt(C){var Y={"=":"=0",":":"=2"};return"$"+C.replace(/[=:]/g,function(mt){return Y[mt]})}var ct=/\/+/g;function lt(C,Y){return typeof C=="object"&&C!==null&&C.key!=null?nt(""+C.key):Y.toString(36)}function F(C){switch(C.status){case"fulfilled":return C.value;case"rejected":throw C.reason;default:switch(typeof C.status=="string"?C.then(O,O):(C.status="pending",C.then(function(Y){C.status==="pending"&&(C.status="fulfilled",C.value=Y)},function(Y){C.status==="pending"&&(C.status="rejected",C.reason=Y)})),C.status){case"fulfilled":return C.value;case"rejected":throw C.reason}}throw C}function it(C,Y,mt,ht,Tt){var kt=typeof C;(kt==="undefined"||kt==="boolean")&&(C=null);var Dt=!1;if(C===null)Dt=!0;else switch(kt){case"bigint":case"string":case"number":Dt=!0;break;case"object":switch(C.$$typeof){case o:case e:Dt=!0;break;case v:return Dt=C._init,it(Dt(C._payload),Y,mt,ht,Tt)}}if(Dt)return Tt=Tt(C),Dt=ht===""?"."+lt(C,0):ht,H(Tt)?(mt="",Dt!=null&&(mt=Dt.replace(ct,"$&/")+"/"),it(Tt,Y,mt,"",function(se){return se})):Tt!=null&&(et(Tt)&&(Tt=B(Tt,mt+(Tt.key==null||C&&C.key===Tt.key?"":(""+Tt.key).replace(ct,"$&/")+"/")+Dt)),Y.push(Tt)),1;Dt=0;var wt=ht===""?".":ht+":";if(H(C))for(var Bt=0;Bt<C.length;Bt++)ht=C[Bt],kt=wt+lt(ht,Bt),Dt+=it(ht,Y,mt,kt,Tt);else if(Bt=E(C),typeof Bt=="function")for(C=Bt.call(C),Bt=0;!(ht=C.next()).done;)ht=ht.value,kt=wt+lt(ht,Bt++),Dt+=it(ht,Y,mt,kt,Tt);else if(kt==="object"){if(typeof C.then=="function")return it(F(C),Y,mt,ht,Tt);throw Y=String(C),Error("Objects are not valid as a React child (found: "+(Y==="[object Object]"?"object with keys {"+Object.keys(C).join(", ")+"}":Y)+"). If you meant to render a collection of children, use an array instead.")}return Dt}function Z(C,Y,mt){if(C==null)return C;var ht=[],Tt=0;return it(C,ht,"","",function(kt){return Y.call(mt,kt,Tt++)}),ht}function _t(C){if(C._status===-1){var Y=C._result,mt=Y();mt.then(function(ht){(C._status===0||C._status===-1)&&(C._status=1,C._result=ht,mt.status===void 0&&(mt.status="fulfilled",mt.value=ht))},function(ht){(C._status===0||C._status===-1)&&(C._status=2,C._result=ht,mt.status===void 0&&(mt.status="rejected",mt.reason=ht))}),C._status===-1&&(C._status=0,C._result=mt)}if(C._status===1)return C._result.default;throw C._result}var St=typeof reportError=="function"?reportError:function(C){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Y=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof C=="object"&&C!==null&&typeof C.message=="string"?String(C.message):String(C),error:C});if(!window.dispatchEvent(Y))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",C);return}console.error(C)};function Ft(C){var Y=z.T,mt={};mt.types=Y!==null?Y.types:null,z.T=mt;try{var ht=C(),Tt=z.S;Tt!==null&&Tt(mt,ht),typeof ht=="object"&&ht!==null&&typeof ht.then=="function"&&ht.then(O,St)}catch(kt){St(kt)}finally{Y!==null&&mt.types!==null&&(Y.types=mt.types),z.T=Y}}function Wt(C){var Y=z.T;if(Y!==null){var mt=Y.types;mt===null?Y.types=[C]:mt.indexOf(C)===-1&&mt.push(C)}else Ft(Wt.bind(null,C))}var Kt={map:Z,forEach:function(C,Y,mt){Z(C,function(){Y.apply(this,arguments)},mt)},count:function(C){var Y=0;return Z(C,function(){Y++}),Y},toArray:function(C){return Z(C,function(Y){return Y})||[]},only:function(C){if(!et(C))throw Error("React.Children.only expected to receive a single React element child.");return C}};return ae.Activity=p,ae.Children=Kt,ae.Component=I,ae.Fragment=i,ae.Profiler=l,ae.PureComponent=U,ae.StrictMode=s,ae.Suspense=m,ae.ViewTransition=x,ae.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=z,ae.__COMPILER_RUNTIME={__proto__:null,c:function(C){return z.H.useMemoCache(C)}},ae.addTransitionType=Wt,ae.cache=function(C){return function(){return C.apply(null,arguments)}},ae.cacheSignal=function(){return null},ae.cloneElement=function(C,Y,mt){if(C==null)throw Error("The argument must be a React element, but you passed "+C+".");var ht=S({},C.props),Tt=C.key;if(Y!=null)for(kt in Y.key!==void 0&&(Tt=""+Y.key),Y)!D.call(Y,kt)||kt==="key"||kt==="__self"||kt==="__source"||kt==="ref"&&Y.ref===void 0||(ht[kt]=Y[kt]);var kt=arguments.length-2;if(kt===1)ht.children=mt;else if(1<kt){for(var Dt=Array(kt),wt=0;wt<kt;wt++)Dt[wt]=arguments[wt+2];ht.children=Dt}return w(C.type,Tt,ht)},ae.createContext=function(C){return C={$$typeof:h,_currentValue:C,_currentValue2:C,_threadCount:0,Provider:null,Consumer:null},C.Provider=C,C.Consumer={$$typeof:f,_context:C},C},ae.createElement=function(C,Y,mt){var ht,Tt={},kt=null;if(Y!=null)for(ht in Y.key!==void 0&&(kt=""+Y.key),Y)D.call(Y,ht)&&ht!=="key"&&ht!=="__self"&&ht!=="__source"&&(Tt[ht]=Y[ht]);var Dt=arguments.length-2;if(Dt===1)Tt.children=mt;else if(1<Dt){for(var wt=Array(Dt),Bt=0;Bt<Dt;Bt++)wt[Bt]=arguments[Bt+2];Tt.children=wt}if(C&&C.defaultProps)for(ht in Dt=C.defaultProps,Dt)Tt[ht]===void 0&&(Tt[ht]=Dt[ht]);return w(C,kt,Tt)},ae.createRef=function(){return{current:null}},ae.forwardRef=function(C){return{$$typeof:d,render:C}},ae.isValidElement=et,ae.lazy=function(C){return{$$typeof:v,_payload:{_status:-1,_result:C},_init:_t}},ae.memo=function(C,Y){return{$$typeof:_,type:C,compare:Y===void 0?null:Y}},ae.startTransition=Ft,ae.unstable_useCacheRefresh=function(){return z.H.useCacheRefresh()},ae.use=function(C){return z.H.use(C)},ae.useActionState=function(C,Y,mt){return z.H.useActionState(C,Y,mt)},ae.useCallback=function(C,Y){return z.H.useCallback(C,Y)},ae.useContext=function(C){return z.H.useContext(C)},ae.useDebugValue=function(){},ae.useDeferredValue=function(C,Y){return z.H.useDeferredValue(C,Y)},ae.useEffect=function(C,Y){return z.H.useEffect(C,Y)},ae.useEffectEvent=function(C){return z.H.useEffectEvent(C)},ae.useId=function(){return z.H.useId()},ae.useImperativeHandle=function(C,Y,mt){return z.H.useImperativeHandle(C,Y,mt)},ae.useInsertionEffect=function(C,Y){return z.H.useInsertionEffect(C,Y)},ae.useLayoutEffect=function(C,Y){return z.H.useLayoutEffect(C,Y)},ae.useMemo=function(C,Y){return z.H.useMemo(C,Y)},ae.useOptimistic=function(C,Y){return z.H.useOptimistic(C,Y)},ae.useReducer=function(C,Y,mt){return z.H.useReducer(C,Y,mt)},ae.useRef=function(C){return z.H.useRef(C)},ae.useState=function(C){return z.H.useState(C)},ae.useSyncExternalStore=function(C,Y,mt){return z.H.useSyncExternalStore(C,Y,mt)},ae.useTransition=function(){return z.H.useTransition()},ae.version="19.3.1",ae}var nv;function Cp(){return nv||(nv=1,od.exports=UM()),od.exports}var le=Cp(),ld={exports:{}},dl={},cd={exports:{}},ud={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var iv;function NM(){return iv||(iv=1,(function(o){function e(F,it){var Z=F.length;F.push(it);t:for(;0<Z;){var _t=Z-1>>>1,St=F[_t];if(0<l(St,it))F[_t]=it,F[Z]=St,Z=_t;else break t}}function i(F){return F.length===0?null:F[0]}function s(F){if(F.length===0)return null;var it=F[0],Z=F.pop();if(Z!==it){F[0]=Z;t:for(var _t=0,St=F.length,Ft=St>>>1;_t<Ft;){var Wt=2*(_t+1)-1,Kt=F[Wt],C=Wt+1,Y=F[C];if(0>l(Kt,Z))C<St&&0>l(Y,Kt)?(F[_t]=Y,F[C]=Z,_t=C):(F[_t]=Kt,F[Wt]=Z,_t=Wt);else if(C<St&&0>l(Y,Z))F[_t]=Y,F[C]=Z,_t=C;else break t}}return it}function l(F,it){var Z=F.sortIndex-it.sortIndex;return Z!==0?Z:F.id-it.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var m=[],_=[],v=1,p=null,x=3,M=!1,E=!1,A=!1,S=!1,y=typeof setTimeout=="function"?setTimeout:null,I=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function U(F){for(var it=i(_);it!==null;){if(it.callback===null)s(_);else if(it.startTime<=F)s(_),it.sortIndex=it.expirationTime,e(m,it);else break;it=i(_)}}function X(F){if(A=!1,U(F),!E)if(i(m)!==null)E=!0,H||(H=!0,et());else{var it=i(_);it!==null&&lt(X,it.startTime-F)}}var H=!1,O=-1,z=5,D=-1;function w(){return S?!0:!(o.unstable_now()-D<z)}function B(){if(S=!1,H){var F=o.unstable_now();D=F;var it=!0;try{t:{E=!1,A&&(A=!1,I(O),O=-1),M=!0;var Z=x;try{e:{for(U(F),p=i(m);p!==null&&!(p.expirationTime>F&&w());){var _t=p.callback;if(typeof _t=="function"){p.callback=null,x=p.priorityLevel;var St=_t(p.expirationTime<=F);if(F=o.unstable_now(),typeof St=="function"){p.callback=St,U(F),it=!0;break e}p===i(m)&&s(m),U(F)}else s(m);p=i(m)}if(p!==null)it=!0;else{var Ft=i(_);Ft!==null&&lt(X,Ft.startTime-F),it=!1}}break t}finally{p=null,x=Z,M=!1}it=void 0}}finally{it?et():H=!1}}}var et;if(typeof L=="function")et=function(){L(B)};else if(typeof MessageChannel<"u"){var nt=new MessageChannel,ct=nt.port2;nt.port1.onmessage=B,et=function(){ct.postMessage(null)}}else et=function(){y(B,0)};function lt(F,it){O=y(function(){F(o.unstable_now())},it)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(F){F.callback=null},o.unstable_forceFrameRate=function(F){0>F||125<F?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):z=0<F?Math.floor(1e3/F):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(F){switch(x){case 1:case 2:case 3:var it=3;break;default:it=x}var Z=x;x=it;try{return F()}finally{x=Z}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(F,it){switch(F){case 1:case 2:case 3:case 4:case 5:break;default:F=3}var Z=x;x=F;try{return it()}finally{x=Z}},o.unstable_scheduleCallback=function(F,it,Z){var _t=o.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?_t+Z:_t):Z=_t,F){case 1:var St=-1;break;case 2:St=250;break;case 5:St=1073741823;break;case 4:St=1e4;break;default:St=5e3}return St=Z+St,F={id:v++,callback:it,priorityLevel:F,startTime:Z,expirationTime:St,sortIndex:-1},Z>_t?(F.sortIndex=Z,e(_,F),i(m)===null&&F===i(_)&&(A?(I(O),O=-1):A=!0,lt(X,Z-_t))):(F.sortIndex=St,e(m,F),E||M||(E=!0,H||(H=!0,et()))),F},o.unstable_shouldYield=w,o.unstable_wrapCallback=function(F){var it=x;return function(){var Z=x;x=it;try{return F.apply(this,arguments)}finally{x=Z}}}})(ud)),ud}var av;function LM(){return av||(av=1,cd.exports=NM()),cd.exports}var fd={exports:{}},On={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rv;function OM(){if(rv)return On;rv=1;var o=Cp();function e(v){var p="https://react.dev/errors/"+v;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)p+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+v+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,p,x){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:M==null?null:M===h?h:""+M,children:v,containerInfo:p,implementation:x}}var m=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function _(v,p){if(v==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return On.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,On.browser=function(v){return{$$typeof:f,_reason:v}},On.createPortal=function(v,p){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return d(v,p,null,x)},On.flushSync=function(v){var p=m.T,x=s.p;try{if(m.T=null,s.p=2,v)return v()}finally{m.T=p,s.p=x,s.d.f()}},On.preconnect=function(v,p){typeof v=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(v,p))},On.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},On.preinit=function(v,p){if(typeof v=="string"&&p&&typeof p.as=="string"){var x=p.as,M=_(x,p.crossOrigin),E=typeof p.integrity=="string"?p.integrity:void 0,A=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;x==="style"?s.d.S(v,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:M,integrity:E,fetchPriority:A}):x==="script"&&s.d.X(v,{crossOrigin:M,integrity:E,fetchPriority:A,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},On.preinitModule=function(v,p){if(typeof v=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var x=_(p.as,p.crossOrigin);s.d.M(v,{crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&s.d.M(v)},On.preload=function(v,p){if(typeof v=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var x=p.as,M=_(x,p.crossOrigin);s.d.L(v,x,{crossOrigin:M,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},On.preloadModule=function(v,p){if(typeof v=="string")if(p){var x=_(p.as,p.crossOrigin);s.d.m(v,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else s.d.m(v)},On.requestFormReset=function(v){s.d.r(v)},On.unstable_batchedUpdates=function(v,p){return v(p)},On.useFormState=function(v,p,x){return m.H.useFormState(v,p,x)},On.useFormStatus=function(){return m.H.useHostTransitionStatus()},On.version="19.3.1",On}var sv;function PM(){if(sv)return fd.exports;sv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),fd.exports=OM(),fd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ov;function zM(){if(ov)return dl;ov=1;var o=LM(),e=Cp(),i=PM();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(f(t)!==t)throw Error(s(188))}function _(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var c=a.return;if(c===null)break;var u=c.alternate;if(u===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===a)return m(c),t;if(u===r)return m(c),n;u=u.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=u;else{for(var g=!1,b=c.child;b;){if(b===a){g=!0,a=c,r=u;break}if(b===r){g=!0,r=c,a=u;break}b=b.sibling}if(!g){for(b=u.child;b;){if(b===a){g=!0,a=u,r=c;break}if(b===r){g=!0,r=u,a=c;break}b=b.sibling}if(!g)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function p(t,n,a,r,c,u){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,c,u)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&p(t.child,n,a,r,c,u))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=x(t);return a===null||A(n,t,a.child,{foundSelf:!1}),n}function A(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&A(t,n,a.child,r))return!0;a=a.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var y=null,I=null;function L(t,n,a){return t===a?!0:t===n?(y=t,!0):!1}function U(t,n,a){return t===a?(I=t,!1):t===n?(I!==null&&(y=t),!0):!1}function X(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function H(t,n,a){for(var r=0,c=t;c;c=a(c))r++;c=0;for(var u=n;u;u=a(u))c++;for(;0<r-c;)t=a(t),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var O=Object.assign,z=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),w=Symbol.for("react.portal"),B=Symbol.for("react.fragment"),et=Symbol.for("react.strict_mode"),nt=Symbol.for("react.profiler"),ct=Symbol.for("react.consumer"),lt=Symbol.for("react.context"),F=Symbol.for("react.forward_ref"),it=Symbol.for("react.suspense"),Z=Symbol.for("react.suspense_list"),_t=Symbol.for("react.memo"),St=Symbol.for("react.lazy"),Ft=Symbol.for("react.activity"),Wt=Symbol.for("react.legacy_hidden"),Kt=Symbol.for("react.memo_cache_sentinel"),C=Symbol.for("react.view_transition"),Y=Symbol.for("react.recoverable"),mt=Symbol.iterator;function ht(t){return t===null||typeof t!="object"?null:(t=mt&&t[mt]||t["@@iterator"],typeof t=="function"?t:null)}var Tt=Symbol.for("react.client.reference");function kt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Tt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case B:return"Fragment";case nt:return"Profiler";case et:return"StrictMode";case it:return"Suspense";case Z:return"SuspenseList";case Ft:return"Activity";case C:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case w:return"Portal";case lt:return t.displayName||"Context";case ct:return(t._context.displayName||"Context")+".Consumer";case F:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case _t:return n=t.displayName||null,n!==null?n:kt(t.type)||"Memo";case St:n=t._payload,t=t._init;try{return kt(t(n))}catch{}}return null}var Dt=Array.isArray,wt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Bt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,se={pending:!1,data:null,method:null,action:null},V=[],pn=-1;function re(t){return{current:t}}function Jt(t){0>pn||(t.current=V[pn],V[pn]=null,pn--)}function Rt(t,n){pn++,V[pn]=t.current,t.current=n}var Se=re(null),Yt=re(null),N=re(null),T=re(null);function at(t,n){switch(Rt(N,n),Rt(Yt,t),Rt(Se,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?l_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=l_(n),t=c_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Jt(Se),Rt(Se,t)}function vt(){Jt(Se),Jt(Yt),Jt(N)}function yt(t){var n=t.memoizedState;n!==null&&(Bs._currentValue=n.memoizedState,Rt(T,t)),n=Se.current;var a=c_(n,t.type);n!==a&&(Rt(Yt,t),Rt(Se,a))}function gt(t){Yt.current===t&&(Jt(Se),Jt(Yt)),T.current===t&&(Jt(T),Bs._currentValue=se)}var qt,Lt;function zt(t){if(qt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);qt=n&&n[1]||"",Lt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+qt+t+Lt}var _e=!1;function Et(t,n){if(!t||_e)return"";_e=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var pt=function(){throw Error()};if(Object.defineProperty(pt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(pt,[])}catch(Ct){var W=Ct}Reflect.construct(t,[],pt)}else{try{pt.call()}catch(Ct){W=Ct}pt=!1;try{var tt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),pt=!0,new t}finally{pt&&(tt!==void 0?Object.defineProperty(t.prototype,"props",tt):delete t.prototype.props)}}}else{try{throw Error()}catch(Ct){W=Ct}(pt=t())&&typeof pt.catch=="function"&&pt.catch(function(){})}}catch(Ct){if(Ct&&W&&typeof Ct.stack=="string")return[Ct.stack,W.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=r.DetermineComponentFrameRoot(),g=u[0],b=u[1];if(g&&b){var P=g.split(`
`),j=b.split(`
`);for(c=r=0;r<P.length&&!P[r].includes("DetermineComponentFrameRoot");)r++;for(;c<j.length&&!j[c].includes("DetermineComponentFrameRoot");)c++;if(r===P.length||c===j.length)for(r=P.length-1,c=j.length-1;1<=r&&0<=c&&P[r]!==j[c];)c--;for(;1<=r&&0<=c;r--,c--)if(P[r]!==j[c]){if(r!==1||c!==1)do if(r--,c--,0>c||P[r]!==j[c]){var rt=`
`+P[r].replace(" at new "," at ");return t.displayName&&rt.includes("<anonymous>")&&(rt=rt.replace("<anonymous>",t.displayName)),rt}while(1<=r&&0<=c);break}}}finally{_e=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?zt(a):""}function Vt(t,n){switch(t.tag){case 26:case 27:case 5:return zt(t.type);case 16:return zt("Lazy");case 13:return t.child!==n&&n!==null?zt("Suspense Fallback"):zt("Suspense");case 19:return zt("SuspenseList");case 0:case 15:return Et(t.type,!1);case 11:return Et(t.type.render,!1);case 1:return Et(t.type,!0);case 31:return zt("Activity");case 30:return zt("ViewTransition");default:return""}}function te(t){try{var n="",a=null;do n+=Vt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var ne=Object.prototype.hasOwnProperty,Gt=o.unstable_scheduleCallback,ge=o.unstable_cancelCallback,ce=o.unstable_shouldYield,He=o.unstable_requestPaint,k=o.unstable_now,Ot=o.unstable_getCurrentPriorityLevel,ft=o.unstable_ImmediatePriority,xt=o.unstable_UserBlockingPriority,Pt=o.unstable_NormalPriority,It=o.unstable_LowPriority,oe=o.unstable_IdlePriority,$e=o.log,xn=o.unstable_setDisableYieldValue,Ae=null,Ke=null;function yn(t){if(typeof $e=="function"&&xn(t),Ke&&typeof Ke.setStrictMode=="function")try{Ke.setStrictMode(Ae,t)}catch{}}var In=Math.clz32?Math.clz32:So,Rl=Math.log,ea=Math.LN2;function So(t){return t>>>=0,t===0?32:31-(Rl(t)/ea|0)|0}var _r=256,vr=262144,na=4194304;function Bi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ia(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var c=0,u=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var b=r&134217727;return b!==0?(r=b&~u,r!==0?c=Bi(r):(g&=b,g!==0?c=Bi(g):a||(a=b&~t,a!==0&&(c=Bi(a))))):(b=r&~u,b!==0?c=Bi(b):g!==0?c=Bi(g):a||(a=r&~t,a!==0&&(c=Bi(a)))),c===0?0:n!==0&&n!==c&&(n&u)===0&&(u=c&-c,a=n&-n,u>=a||u===32&&(a&4194048)!==0)?n:c}function Da(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Mo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-In(a),c=1<<r;n|=t[r],a&=~c}return n}function Lu(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Cl(){var t=na;return na<<=1,(na&62914560)===0&&(na=4194304),t}function Eo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function xr(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Ou(t,n,a,r,c,u){var g=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,P=t.expirationTimes,j=t.hiddenUpdates;for(a=g&~a;0<a;){var rt=31-In(a),pt=1<<rt;b[rt]=0,P[rt]=-1;var W=j[rt];if(W!==null)for(j[rt]=null,rt=0;rt<W.length;rt++){var tt=W[rt];tt!==null&&(tt.lane&=-536870913)}a&=~pt}r!==0&&Dl(t,r,0),u!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=u&~(g&~n))}function Dl(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-In(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function R(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-In(a),c=1<<r;c&n|t[r]&n&&(t[r]|=n),a&=~c}}function K(t,n){var a=n&-n;return a=(a&42)!==0?1:st(a),(a&(t.suspendedLanes|n))!==0?0:a}function st(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ot(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Q(){var t=Bt.p;return t!==0?t:(t=window.event,t===void 0?32:Y_(t.type))}function Mt(t,n){var a=Bt.p;try{return Bt.p=t,n()}finally{Bt.p=a}}var At=Math.random().toString(36).slice(2),bt="__reactFiber$"+At,Ut="__reactProps$"+At,$t="__reactContainer$"+At,ie="__reactEvents$"+At,Qt="__reactListeners$"+At,we="__reactHandles$"+At,Ue="__reactResources$"+At,qe="__reactMarker$"+At,Xe="__reactLoad$"+At;function ve(t){delete t[bt],delete t[Ut],delete t[Qt],delete t[we]}function jt(t){var n;if(n=t[bt])return n;for(var a=t.parentNode;a;){if(n=a[$t]||a[bt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=A_(t);t!==null;){if(a=t[bt])return a;t=A_(t)}return n}t=a,a=t.parentNode}return null}function tn(t){if(t=t[bt]||t[$t]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Me(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Sn(t){var n=t[Ue];return n||(n=t[Ue]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Qe(t){t[qe]=!0}function Bn(t){t[Xe]=void 0}var Ua=new Set,We={};function ln(t,n){mn(t,n),mn(t+"Capture",n)}function mn(t,n){for(We[t]=n,t=0;t<n.length;t++)Ua.add(n[t])}var wn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Rn={},es={};function aa(t){return ne.call(es,t)?!0:ne.call(Rn,t)?!1:wn.test(t)?es[t]=!0:(Rn[t]=!0,!1)}var Le=!1;function jp(){var t=Le;return Le=!1,t}function Ul(t,n,a){if(aa(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Nl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ra(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function ni(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Zp(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function qx(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,u=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(g){a=""+g,u.call(this,g)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(g){a=""+g},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Pu(t){if(!t._valueTracker){var n=Zp(t)?"checked":"value";t._valueTracker=qx(t,n,""+t[n])}}function Kp(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=Zp(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var jx=/[\n"\\]/g;function di(t){return t.replace(jx,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function zu(t,n,a,r,c,u,g,b){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),n!=null?g==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ni(n)):t.value!==""+ni(n)&&(t.value=""+ni(n)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),n!=null?g==="number"&&t.value==n?Iu(t,ni(t.value)):Iu(t,ni(n)):a!=null?Iu(t,ni(a)):r!=null&&t.removeAttribute("value"),c==null&&u!=null&&(t.defaultChecked=!!u),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+ni(b):t.removeAttribute("name")}function Qp(t,n,a,r,c,u,g,b){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),n!=null||a!=null){if(!(u!=="submit"&&u!=="reset"||n!=null)){Pu(t);return}a=a!=null?""+ni(a):"",n=n!=null?""+ni(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=b?t.checked:!!r,t.defaultChecked=!!r,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),Pu(t)}function Iu(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function ns(t,n,a,r){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&r&&(t[a].defaultSelected=!0)}else{for(a=""+ni(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,r&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function Jp(t,n,a){if(n!=null&&(n=""+ni(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ni(a):""}function $p(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Dt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ni(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),Pu(t)}function is(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Zx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function tm(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||Zx.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function em(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Le=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(tm(t,c,r),Le=!0)}else for(var u in n)n.hasOwnProperty(u)&&tm(t,u,n[u])}function Bu(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Kx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Qx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ll(t){return Qx.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Fi(){}var Fu=null;function Hu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var as=null,rs=null;function nm(t){var n=tn(t);if(n&&(t=n.stateNode)){var a=t[Ut]||null;t:switch(t=n.stateNode,n.type){case"input":if(zu(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+di(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var c=r[Ut]||null;if(!c)throw Error(s(90));zu(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&Kp(r)}break t;case"textarea":Jp(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&ns(t,!!a.multiple,n,!1)}}}var Gu=!1;function im(t,n,a){if(Gu)return t(n,a);Gu=!0;try{var r=t(n);return r}finally{if(Gu=!1,(as!==null||rs!==null)&&(Lc(),as&&(n=as,t=rs,rs=as=null,nm(n),t)))for(n=0;n<t.length;n++)nm(t[n])}}function bo(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Ut]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var sa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Vu=!1;if(sa)try{var To={};Object.defineProperty(To,"passive",{get:function(){Vu=!0}}),window.addEventListener("test",To,To),window.removeEventListener("test",To,To)}catch{Vu=!1}var Na=null,ku=null,Ol=null;function am(){if(Ol)return Ol;var t,n=ku,a=n.length,r,c="value"in Na?Na.value:Na.textContent,u=c.length;for(t=0;t<a&&n[t]===c[t];t++);var g=a-t;for(r=1;r<=g&&n[a-r]===c[u-r];r++);return Ol=c.slice(t,1<r?1-r:void 0)}function Pl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function zl(){return!0}function rm(){return!1}function kn(t){function n(a,r,c,u,g){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=u,this.target=g,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(u):u[b]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?zl:rm,this.isPropagationStopped=rm,this}return O(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=zl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=zl)},persist:function(){},isPersistent:zl}),n}var La={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Il=kn(La),Ao=O({},La,{view:0,detail:0}),Jx=kn(Ao),Xu,Wu,wo,Bl=O({},Ao,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:qu,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==wo&&(wo&&t.type==="mousemove"?(Xu=t.screenX-wo.screenX,Wu=t.screenY-wo.screenY):Wu=Xu=0,wo=t),Xu)},movementY:function(t){return"movementY"in t?t.movementY:Wu}}),sm=kn(Bl),$x=O({},Bl,{dataTransfer:0}),ty=kn($x),ey=O({},Ao,{relatedTarget:0}),Yu=kn(ey),ny=O({},La,{animationName:0,elapsedTime:0,pseudoElement:0}),iy=kn(ny),ay=O({},La,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),ry=kn(ay),sy=O({},La,{data:0}),om=kn(sy),oy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ly={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},cy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function uy(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=cy[t])?!!n[t]:!1}function qu(){return uy}var fy=O({},Ao,{key:function(t){if(t.key){var n=oy[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Pl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?ly[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:qu,charCode:function(t){return t.type==="keypress"?Pl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Pl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),hy=kn(fy),dy=O({},Bl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),lm=kn(dy),py=O({},La,{submitter:0}),my=kn(py),gy=O({},Ao,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:qu}),_y=kn(gy),vy=O({},La,{propertyName:0,elapsedTime:0,pseudoElement:0}),xy=kn(vy),yy=O({},Bl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Sy=kn(yy),My=O({},La,{newState:0,oldState:0,source:0}),Ey=kn(My),by=[9,13,27,32],ju=sa&&"CompositionEvent"in window,Ro=null;sa&&"documentMode"in document&&(Ro=document.documentMode);var Ty=sa&&"TextEvent"in window&&!Ro,cm=sa&&(!ju||Ro&&8<Ro&&11>=Ro),um=" ",fm=!1;function hm(t,n){switch(t){case"keyup":return by.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function dm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ss=!1;function Ay(t,n){switch(t){case"compositionend":return dm(n);case"keypress":return n.which!==32?null:(fm=!0,um);case"textInput":return t=n.data,t===um&&fm?null:t;default:return null}}function wy(t,n){if(ss)return t==="compositionend"||!ju&&hm(t,n)?(t=am(),Ol=ku=Na=null,ss=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return cm&&n.locale!=="ko"?null:n.data;default:return null}}var Ry={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function pm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Ry[t.type]:n==="textarea"}function mm(t,n,a,r){as?rs?rs.push(r):rs=[r]:as=r,n=Fc(n,"onChange"),0<n.length&&(a=new Il("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Co=null,Do=null;function Cy(t){n_(t,0)}function Fl(t){var n=Me(t);if(Kp(n))return t}function gm(t,n){if(t==="change")return n}var _m=!1;if(sa){var Zu;if(sa){var Ku="oninput"in document;if(!Ku){var vm=document.createElement("div");vm.setAttribute("oninput","return;"),Ku=typeof vm.oninput=="function"}Zu=Ku}else Zu=!1;_m=Zu&&(!document.documentMode||9<document.documentMode)}function xm(){Co&&(Co.detachEvent("onpropertychange",ym),Do=Co=null)}function ym(t){if(t.propertyName==="value"&&Fl(Do)){var n=[];mm(n,Do,t,Hu(t)),im(Cy,n)}}function Dy(t,n,a){t==="focusin"?(xm(),Co=n,Do=a,Co.attachEvent("onpropertychange",ym)):t==="focusout"&&xm()}function Uy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Fl(Do)}function Ny(t,n){if(t==="click")return Fl(n)}function Ly(t,n){if(t==="input"||t==="change")return Fl(n)}function Oy(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ii=typeof Object.is=="function"?Object.is:Oy;function Uo(t,n){if(ii(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!ne.call(n,c)||!ii(t[c],n[c]))return!1}return!0}function Qu(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Sm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Mm(t,n){var a=Sm(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Sm(a)}}function Em(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Em(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function bm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Qu(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Qu(t.document)}return n}function Ju(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var Py=sa&&"documentMode"in document&&11>=document.documentMode,os=null,$u=null,No=null,tf=!1;function Tm(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;tf||os==null||os!==Qu(r)||(r=os,"selectionStart"in r&&Ju(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),No&&Uo(No,r)||(No=r,r=Fc($u,"onSelect"),0<r.length&&(n=new Il("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=os)))}function yr(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var ls={animationend:yr("Animation","AnimationEnd"),animationiteration:yr("Animation","AnimationIteration"),animationstart:yr("Animation","AnimationStart"),transitionrun:yr("Transition","TransitionRun"),transitionstart:yr("Transition","TransitionStart"),transitioncancel:yr("Transition","TransitionCancel"),transitionend:yr("Transition","TransitionEnd")},ef={},Am={};sa&&(Am=document.createElement("div").style,"AnimationEvent"in window||(delete ls.animationend.animation,delete ls.animationiteration.animation,delete ls.animationstart.animation),"TransitionEvent"in window||delete ls.transitionend.transition);function Sr(t){if(ef[t])return ef[t];if(!ls[t])return t;var n=ls[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Am)return ef[t]=n[a];return t}var wm=Sr("animationend"),Rm=Sr("animationiteration"),Cm=Sr("animationstart"),zy=Sr("transitionrun"),Iy=Sr("transitionstart"),By=Sr("transitioncancel"),Dm=Sr("transitionend"),Um=new Map,nf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");nf.push("scrollEnd");function bi(t,n){Um.set(t,n),ln(n,[t])}var Fy=0;function oa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ri.identifierPrefix;var a=Fy++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Nm(t){if(t==null||typeof t=="string")return t;var n=null,a=Rs;if(a!==null)for(var r=0;r<a.length;r++){var c=t[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function la(t,n){return t=Nm(t),n=Nm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Hl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},pi=[],cs=0,af=0;function Gl(){for(var t=cs,n=af=cs=0;n<t;){var a=pi[n];pi[n++]=null;var r=pi[n];pi[n++]=null;var c=pi[n];pi[n++]=null;var u=pi[n];if(pi[n++]=null,r!==null&&c!==null){var g=r.pending;g===null?c.next=c:(c.next=g.next,g.next=c),r.pending=c}u!==0&&Lm(a,c,u)}}function Vl(t,n,a,r){pi[cs++]=t,pi[cs++]=n,pi[cs++]=a,pi[cs++]=r,af|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function rf(t,n,a,r){return Vl(t,n,a,r),kl(t)}function Mr(t,n){return Vl(t,null,null,n),kl(t)}function Lm(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var c=!1,u=t.return;u!==null;)u.childLanes|=a,r=u.alternate,r!==null&&(r.childLanes|=a),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(c=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,c&&n!==null&&(c=31-In(a),t=u.hiddenUpdates,r=t[c],r===null?t[c]=[n]:r.push(n),n.lane=a|536870912),u):null}function kl(t){if(50<tl)throw tl=0,Nc=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var us={};function Hy(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Zn(t,n,a,r){return new Hy(t,n,a,r)}function sf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ca(t,n){var a=t.alternate;return a===null?(a=Zn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Om(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Xl(t,n,a,r,c,u){var g=0;if(r=t,typeof r=="function")sf(r)&&(g=1);else if(typeof r=="string")g=pM(t,a,Se.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Ft:return t=Zn(31,a,n,c),t.elementType=Ft,t.lanes=u,t;case B:return Er(a.children,c,u,n);case et:g=8,c|=24;break;case nt:return t=Zn(12,a,n,c|2),t.elementType=nt,t.lanes=u,t;case it:return t=Zn(13,a,n,c),t.elementType=it,t.lanes=u,t;case Z:return t=Zn(19,a,n,c),t.elementType=Z,t.lanes=u,t;case Wt:case C:return t=c|32,t=Zn(30,a,n,t),t.elementType=C,t.lanes=u,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case lt:g=10;break t;case ct:g=9;break t;case F:g=11;break t;case _t:g=14;break t;case St:g=16,r=null;break t}g=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Zn(g,a,n,c),n.elementType=t,n.type=r,n.lanes=u,n}function Er(t,n,a,r){return t=Zn(7,t,r,n),t.lanes=a,t}function of(t,n,a){return t=Zn(6,t,null,n),t.lanes=a,t}function Pm(t){var n=Zn(18,null,null,0);return n.stateNode=t,n}function lf(t,n,a){return n=Zn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var zm=new WeakMap;function mi(t,n){if(typeof t=="object"&&t!==null){var a=zm.get(t);return a!==void 0?a:(n={value:t,source:n,stack:te(n)},zm.set(t,n),n)}return{value:t,source:n,stack:te(n)}}var fs=[],hs=0,Wl=null,Lo=0,gi=[],_i=0,Oa=null,Hi=1,Gi="";function ua(t,n){fs[hs++]=Lo,fs[hs++]=Wl,Wl=t,Lo=n}function Im(t,n,a){gi[_i++]=Hi,gi[_i++]=Gi,gi[_i++]=Oa,Oa=t;var r=Hi;t=Gi;var c=32-In(r)-1;r&=~(1<<c),a+=1;var u=32-In(n)+c;if(30<u){var g=c-c%5;u=(r&(1<<g)-1).toString(32),r>>=g,c-=g,Hi=1<<32-In(n)+c|a<<c|r,Gi=u+t}else Hi=1<<u|a<<c|r,Gi=t}function Yl(t){t.return!==null&&(ua(t,1),Im(t,1,0))}function cf(t){for(;t===Wl;)Wl=fs[--hs],fs[hs]=null,Lo=fs[--hs],fs[hs]=null;for(;t===Oa;)Oa=gi[--_i],gi[_i]=null,Gi=gi[--_i],gi[_i]=null,Hi=gi[--_i],gi[_i]=null}function Bm(t,n){gi[_i++]=Hi,gi[_i++]=Gi,gi[_i++]=Oa,Hi=n.id,Gi=n.overflow,Oa=t}var Mn=null,je=null,me=!1,Pa=null,vi=!1,uf=Error(s(519));function za(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Oo(mi(n,t)),uf}function Fm(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[bt]=t,n[Ut]=r,a){case"dialog":ye("cancel",n),ye("close",n);break;case"iframe":case"object":case"embed":ye("load",n);break;case"video":case"audio":for(a=0;a<nl.length;a++)ye(nl[a],n);break;case"source":ye("error",n);break;case"img":case"image":case"link":ye("error",n),ye("load",n);break;case"details":ye("toggle",n);break;case"input":ye("invalid",n),Qp(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":ye("invalid",n);break;case"textarea":ye("invalid",n),$p(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||s_(n.textContent,a)?(r.popover!=null&&(ye("beforetoggle",n),ye("toggle",n)),r.onScroll!=null&&ye("scroll",n),r.onScrollEnd!=null&&ye("scrollend",n),r.onClick!=null&&(n.onclick=Fi),n=!0):n=!1,n||za(t,!0)}function ql(t){for(Mn=t.return;Mn;)switch(Mn.tag){case 5:case 31:case 13:vi=!1;return;case 27:case 3:vi=!0;return;default:Mn=Mn.return}}function ds(t){if(t!==Mn)return!1;if(!me)return ql(t),me=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Hh(t.type,t.memoizedProps)),a=!a),a&&je&&za(t),ql(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));je=T_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));je=T_(t)}else n===27?(n=je,Ja(t.type)?(t=Zh,Zh=null,je=t):je=n):je=Mn?yi(t.stateNode.nextSibling):null;return!0}function br(){je=Mn=null,me=!1}function ff(){var t=Pa;return t!==null&&(Jn===null?Jn=t:Jn.push.apply(Jn,t),Pa=null),t}function Oo(t){Pa===null?Pa=[t]:Pa.push(t)}var hf=re(null),Tr=null,fa=null;function Ia(t,n,a){Rt(hf,n._currentValue),n._currentValue=a}function ha(t){t._currentValue=hf.current,Jt(hf)}function jl(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function df(t,n,a,r){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var u=c.dependencies;if(u!==null){var g=c.child;u=u.firstContext;t:for(;u!==null;){var b=u;u=c;for(var P=0;P<n.length;P++)if(b.context===n[P]){u.lanes|=a,b=u.alternate,b!==null&&(b.lanes|=a),jl(u.return,a,t),r||(g=null);break t}u=b.next}}else if(c.tag===18){if(g=c.return,g===null)throw Error(s(341));g.lanes|=a,u=g.alternate,u!==null&&(u.lanes|=a),jl(g,a,t),g=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,g=c.alternate,g!==null&&(g.lanes|=a),jl(c.return,a,t),g=c.child,g=g!==null?g.sibling:null):g=c.child;if(g!==null)g.return=c;else for(g=c;g!==null;){if(g===t){g=null;break}if(c=g.sibling,c!==null){c.return=g.return,g=c;break}g=g.return}c=g}}function Ar(t,n,a,r){t=null;for(var c=n,u=!1;c!==null;){if(!u){if((c.flags&524288)!==0)u=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var g=c.alternate;if(g===null)throw Error(s(387));if(g=g.memoizedProps,g!==null){var b=c.type;ii(c.pendingProps.value,g.value)||(t!==null?t.push(b):t=[b])}}else if(c===T.current){if(g=c.alternate,g===null)throw Error(s(387));g.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(Bs):t=[Bs])}c=c.return}return t!==null&&df(n,t,a,r),n.flags|=262144,t!==null}function Zl(t){for(t=t.firstContext;t!==null;){if(!ii(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function wr(t){Tr=t,fa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Cn(t){return Hm(Tr,t)}function Kl(t,n){return Tr===null&&wr(t),Hm(t,n)}function Hm(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},fa===null){if(t===null)throw Error(s(308));fa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else fa=fa.next=n;return a}var Gy=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},Vy=o.unstable_scheduleCallback,ky=o.unstable_NormalPriority,cn={$$typeof:lt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function pf(){return{controller:new Gy,data:new Map,refCount:0}}function Po(t){t.refCount--,t.refCount===0&&Vy(ky,function(){t.controller.abort()})}function Gm(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var zo=null;function Xy(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Io=null,mf=0,Rr=0,ps=null;function Wy(t,n){if(Io===null){var a=Io=[];mf=0,Rr=Uh(),ps={status:"pending",value:void 0,then:function(r){a.push(r)}}}return mf++,n.then(Vm,Vm),n}function Vm(){if(--mf===0&&(zo=null,Io!==null)){ps!==null&&(ps.status="fulfilled");var t=Io;Io=null,Rr=0,ps=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function Yy(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var km=wt.S;wt.S=function(t,n){if(P0=k(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Wy(t,n),zo!==null)for(var a=Ns;a!==null;)Gm(a,zo),a=a.next;if(a=t.types,a!==null){for(var r=Ns;r!==null;)Gm(r,a),r=r.next;if(Rr!==0){r=zo,r===null&&(r=zo=[]);for(var c=0;c<a.length;c++){var u=a[c];r.indexOf(u)===-1&&r.push(u)}}}km!==null&&km(t,n)};var Cr=re(null);function gf(){var t=Cr.current;return t!==null?t:Ye.pooledCache}function Ql(t,n){n===null?Rt(Cr,Cr.current):Rt(Cr,n.pool)}function Xm(){var t=gf();return t===null?null:{parent:cn._currentValue,pool:t}}var ms=Error(s(460)),_f=Error(s(474)),Jl=Error(s(542)),$l={then:function(){}};function Wm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Ym(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Fi,Fi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,jm(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Fi,Fi);else{if(t=Ye,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,jm(t),t}throw Ur=n,ms}}function Dr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ur=a,ms):a}}var Ur=null;function qm(){if(Ur===null)throw Error(s(459));var t=Ur;return Ur=null,t}function jm(t){if(t===ms||t===Jl)throw Error(s(483))}var gs=null,Bo=0;function tc(t){var n=Bo;return Bo+=1,gs===null&&(gs=[]),Ym(gs,t,n)}function Ba(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function ec(t,n){throw n.$$typeof===z?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Zm(t){function n(q,G){if(t){var J=q.deletions;J===null?(q.deletions=[G],q.flags|=16):J.push(G)}}function a(q,G){if(!t)return null;for(;G!==null;)n(q,G),G=G.sibling;return null}function r(q){for(var G=new Map;q!==null;)q.key===null?G.set(q.index,q):G.set(q.key,q),q=q.sibling;return G}function c(q,G){return q=ca(q,G),q.index=0,q.sibling=null,q}function u(q,G,J){return q.index=J,t?(J=q.alternate,J!==null?(J=J.index,J<G?(q.flags|=2,G):J):(q.flags|=134217730,G)):(q.flags|=1048576,G)}function g(q){return t&&q.alternate===null&&(q.flags|=134217730),q}function b(q,G,J,dt){return G===null||G.tag!==6?(G=of(J,q.mode,dt),G.return=q,G):(G=c(G,J),G.return=q,G)}function P(q,G,J,dt){var Ht=J.type;return Ht===B?(q=rt(q,G,J.props.children,dt,J.key),Ba(q,J),q):G!==null&&(G.elementType===Ht||typeof Ht=="object"&&Ht!==null&&Ht.$$typeof===St&&Dr(Ht)===G.type)?(G=c(G,J.props),Ba(G,J),G.return=q,G):(G=Xl(J.type,J.key,J.props,null,q.mode,dt),Ba(G,J),G.return=q,G)}function j(q,G,J,dt){return G===null||G.tag!==4||G.stateNode.containerInfo!==J.containerInfo||G.stateNode.implementation!==J.implementation?(G=lf(J,q.mode,dt),G.return=q,G):(G=c(G,J.children||[]),G.return=q,G)}function rt(q,G,J,dt,Ht){return G===null||G.tag!==7?(G=Er(J,q.mode,dt,Ht),G.return=q,G):(G=c(G,J),G.return=q,G)}function pt(q,G,J){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=of(""+G,q.mode,J),G.return=q,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case D:return J=Xl(G.type,G.key,G.props,null,q.mode,J),Ba(J,G),J.return=q,J;case w:return G=lf(G,q.mode,J),G.return=q,G;case St:return G=Dr(G),pt(q,G,J)}if(Dt(G)||ht(G))return G=Er(G,q.mode,J,null),G.return=q,G;if(typeof G.then=="function")return pt(q,tc(G),J);if(G.$$typeof===lt)return pt(q,Kl(q,G),J);ec(q,G)}return null}function W(q,G,J,dt){var Ht=G!==null?G.key:null;if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return Ht!==null?null:b(q,G,""+J,dt);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case D:return J.key===Ht?P(q,G,J,dt):null;case w:return J.key===Ht?j(q,G,J,dt):null;case St:return J=Dr(J),W(q,G,J,dt)}if(Dt(J)||ht(J))return Ht!==null?null:rt(q,G,J,dt,null);if(typeof J.then=="function")return W(q,G,tc(J),dt);if(J.$$typeof===lt)return W(q,G,Kl(q,J),dt);ec(q,J)}return null}function tt(q,G,J,dt,Ht){if(typeof dt=="string"&&dt!==""||typeof dt=="number"||typeof dt=="bigint")return q=q.get(J)||null,b(G,q,""+dt,Ht);if(typeof dt=="object"&&dt!==null){switch(dt.$$typeof){case D:return q=q.get(dt.key===null?J:dt.key)||null,P(G,q,dt,Ht);case w:return q=q.get(dt.key===null?J:dt.key)||null,j(G,q,dt,Ht);case St:return dt=Dr(dt),tt(q,G,J,dt,Ht)}if(Dt(dt)||ht(dt))return q=q.get(J)||null,rt(G,q,dt,Ht,null);if(typeof dt.then=="function")return tt(q,G,J,tc(dt),Ht);if(dt.$$typeof===lt)return tt(q,G,J,Kl(G,dt),Ht);ec(G,dt)}return null}function Ct(q,G,J,dt){for(var Ht=null,be=null,Zt=G,ee=G=0,hn=null;Zt!==null&&ee<J.length;ee++){Zt.index>ee?(hn=Zt,Zt=null):hn=Zt.sibling;var Ce=W(q,Zt,J[ee],dt);if(Ce===null){Zt===null&&(Zt=hn);break}t&&Zt&&Ce.alternate===null&&n(q,Zt),G=u(Ce,G,ee),be===null?Ht=Ce:be.sibling=Ce,be=Ce,Zt=hn}if(ee===J.length)return a(q,Zt),me&&ua(q,ee),Ht;if(Zt===null){for(;ee<J.length;ee++)Zt=pt(q,J[ee],dt),Zt!==null&&(G=u(Zt,G,ee),be===null?Ht=Zt:be.sibling=Zt,be=Zt);return me&&ua(q,ee),Ht}for(Zt=r(Zt);ee<J.length;ee++)hn=tt(Zt,q,ee,J[ee],dt),hn!==null&&(t&&(Ce=hn.alternate,Ce!==null&&Zt.delete(Ce.key===null?ee:Ce.key)),G=u(hn,G,ee),be===null?Ht=hn:be.sibling=hn,be=hn);return t&&Zt.forEach(function(ir){return n(q,ir)}),me&&ua(q,ee),Ht}function Xt(q,G,J,dt){if(J==null)throw Error(s(151));for(var Ht=null,be=null,Zt=G,ee=G=0,hn=null,Ce=J.next();Zt!==null&&!Ce.done;ee++,Ce=J.next()){Zt.index>ee?(hn=Zt,Zt=null):hn=Zt.sibling;var ir=W(q,Zt,Ce.value,dt);if(ir===null){Zt===null&&(Zt=hn);break}t&&Zt&&ir.alternate===null&&n(q,Zt),G=u(ir,G,ee),be===null?Ht=ir:be.sibling=ir,be=ir,Zt=hn}if(Ce.done)return a(q,Zt),me&&ua(q,ee),Ht;if(Zt===null){for(;!Ce.done;ee++,Ce=J.next())Ce=pt(q,Ce.value,dt),Ce!==null&&(G=u(Ce,G,ee),be===null?Ht=Ce:be.sibling=Ce,be=Ce);return me&&ua(q,ee),Ht}for(Zt=r(Zt);!Ce.done;ee++,Ce=J.next())Ce=tt(Zt,q,ee,Ce.value,dt),Ce!==null&&(t&&(hn=Ce.alternate,hn!==null&&Zt.delete(hn.key===null?ee:hn.key)),G=u(Ce,G,ee),be===null?Ht=Ce:be.sibling=Ce,be=Ce);return t&&Zt.forEach(function(AM){return n(q,AM)}),me&&ua(q,ee),Ht}function fe(q,G,J,dt){if(typeof J=="object"&&J!==null&&J.type===B&&J.key===null&&J.props.ref===void 0&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case D:t:{for(var Ht=J.key;G!==null;){if(G.key===Ht){if(Ht=J.type,Ht===B){if(G.tag===7){a(q,G.sibling),dt=c(G,J.props.children),Ba(dt,J),dt.return=q,q=dt;break t}}else if(G.elementType===Ht||typeof Ht=="object"&&Ht!==null&&Ht.$$typeof===St&&Dr(Ht)===G.type){a(q,G.sibling),dt=c(G,J.props),Ba(dt,J),dt.return=q,q=dt;break t}a(q,G);break}else n(q,G);G=G.sibling}J.type===B?(dt=Er(J.props.children,q.mode,dt,J.key),Ba(dt,J),dt.return=q,q=dt):(dt=Xl(J.type,J.key,J.props,null,q.mode,dt),Ba(dt,J),dt.return=q,q=dt)}return g(q);case w:t:{for(Ht=J.key;G!==null;){if(G.key===Ht)if(G.tag===4&&G.stateNode.containerInfo===J.containerInfo&&G.stateNode.implementation===J.implementation){a(q,G.sibling),dt=c(G,J.children||[]),dt.return=q,q=dt;break t}else{a(q,G);break}else n(q,G);G=G.sibling}dt=lf(J,q.mode,dt),dt.return=q,q=dt}return g(q);case St:return J=Dr(J),fe(q,G,J,dt)}if(Dt(J))return Ct(q,G,J,dt);if(ht(J)){if(Ht=ht(J),typeof Ht!="function")throw Error(s(150));return J=Ht.call(J),Xt(q,G,J,dt)}if(typeof J.then=="function")return fe(q,G,tc(J),dt);if(J.$$typeof===lt)return fe(q,G,Kl(q,J),dt);ec(q,J)}return typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint"?(J=""+J,G!==null&&G.tag===6?(a(q,G.sibling),dt=c(G,J),dt.return=q,q=dt):(a(q,G),dt=of(J,q.mode,dt),dt.return=q,q=dt),g(q)):a(q,G)}return function(q,G,J,dt){try{Bo=0;var Ht=fe(q,G,J,dt);return gs=null,Ht}catch(Zt){if(Zt===ms||Zt===Jl)throw Zt;var be=Zn(29,Zt,null,q.mode);return be.lanes=dt,be.return=q,be}finally{}}}var Nr=Zm(!0),Km=Zm(!1),Fa=!1;function vf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function xf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ha(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ga(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Pe&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=kl(t),Lm(t,null,a),n}return Vl(t,r,n,a),kl(t)}function Fo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,R(t,a)}}function yf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var g={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?c=u=g:u=u.next=g,a=a.next}while(a!==null);u===null?c=u=n:u=u.next=n}else c=u=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Sf=!1;function Ho(){if(Sf){var t=ps;if(t!==null)throw t}}function Go(t,n,a,r){Sf=!1;var c=t.updateQueue;Fa=!1;var u=c.firstBaseUpdate,g=c.lastBaseUpdate,b=c.shared.pending;if(b!==null){c.shared.pending=null;var P=b,j=P.next;P.next=null,g===null?u=j:g.next=j,g=P;var rt=t.alternate;rt!==null&&(rt=rt.updateQueue,b=rt.lastBaseUpdate,b!==g&&(b===null?rt.firstBaseUpdate=j:b.next=j,rt.lastBaseUpdate=P))}if(u!==null){var pt=c.baseState;g=0,rt=j=P=null,b=u;do{var W=b.lane&-536870913,tt=W!==b.lane;if(tt?(Ee&W)===W:(r&W)===W){W!==0&&W===Rr&&(Sf=!0),rt!==null&&(rt=rt.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var Ct=t,Xt=b;W=n;var fe=a;switch(Xt.tag){case 1:if(Ct=Xt.payload,typeof Ct=="function"){pt=Ct.call(fe,pt,W);break t}pt=Ct;break t;case 3:Ct.flags=Ct.flags&-65537|128;case 0:if(Ct=Xt.payload,W=typeof Ct=="function"?Ct.call(fe,pt,W):Ct,W==null)break t;pt=O({},pt,W);break t;case 2:Fa=!0}}W=b.callback,W!==null&&(t.flags|=64,tt&&(t.flags|=8192),tt=c.callbacks,tt===null?c.callbacks=[W]:tt.push(W))}else tt={lane:W,tag:b.tag,payload:b.payload,callback:b.callback,next:null},rt===null?(j=rt=tt,P=pt):rt=rt.next=tt,g|=W;if(b=b.next,b===null){if(b=c.shared.pending,b===null)break;tt=b,b=tt.next,tt.next=null,c.lastBaseUpdate=tt,c.shared.pending=null}}while(!0);rt===null&&(P=pt),c.baseState=P,c.firstBaseUpdate=j,c.lastBaseUpdate=rt,u===null&&(c.shared.lanes=0),ja|=g,t.lanes=g,t.memoizedState=pt}}function Qm(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function Jm(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Qm(a[t],n)}var Va=re(null),nc=re(0);function $m(t,n){t=_a,Rt(nc,t),Rt(Va,n),_a=t|n.baseLanes}function Mf(){Rt(nc,_a),Rt(Va,Va.current)}function Ef(){_a=nc.current,Jt(Va),Jt(nc)}var Dn=re(null),Fn=null;function ka(t){var n=t.alternate;Rt(Un,Un.current&1),Rt(Dn,t),Fn===null&&(n===null||Va.current!==null||n.memoizedState!==null)&&(Fn=t)}function bf(t){Rt(Un,Un.current),Rt(Dn,t),Fn===null&&(Fn=t)}function tg(t){t.tag===22?(Rt(Un,Un.current),Rt(Dn,t),Fn===null&&(Fn=t)):Xa()}function Xa(){Rt(Un,Un.current),Rt(Dn,Dn.current)}function ai(t){Jt(Dn),Fn===t&&(Fn=null),Jt(Un)}var Un=re(0);function Vo(t,n){Rt(Dn,Dn.current),Rt(Un,n)}function Tf(t){Jt(Un),Jt(Dn),Fn===t&&(Fn=null)}function ic(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||qh(a)||jh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var da=0,ue=null,Ge=null,un=null,ac=!1,_s=!1,Lr=!1,rc=0,ko=0,vs=null,qy=0;function an(){throw Error(s(321))}function Af(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ii(t[a],n[a]))return!1;return!0}function wf(t,n,a,r,c,u){return da=u,ue=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,wt.H=t===null||t.memoizedState===null?Ig:Bg,Lr=!1,u=a(r,c),Lr=!1,_s&&(u=ng(n,a,r,c)),eg(t),u}function eg(t){wt.H=hc;var n=Ge!==null&&Ge.next!==null;if(da=0,un=Ge=ue=null,ac=!1,ko=0,vs=null,n)throw Error(s(300));t===null||fn||(t=t.dependencies,t!==null&&Zl(t)&&(fn=!0))}function ng(t,n,a,r){ue=t;var c=0;do{if(_s&&(vs=null),ko=0,_s=!1,25<=c)throw Error(s(301));if(c+=1,un=Ge=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}wt.H=eS,u=n(a,r)}while(_s);return u}function jy(){var t=wt.H,n=t.useState()[0];return n=typeof n.then=="function"?Xo(n):n,t=t.useState()[0],(Ge!==null?Ge.memoizedState:null)!==t&&(ue.flags|=1024),n}function Rf(){var t=rc!==0;return rc=0,t}function Cf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Df(t){if(ac){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}ac=!1}da=0,un=Ge=ue=null,_s=!1,ko=rc=0,vs=null}function Xn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?ue.memoizedState=un=t:un=un.next=t,un}function on(){if(Ge===null){var t=ue.alternate;t=t!==null?t.memoizedState:null}else t=Ge.next;var n=un===null?ue.memoizedState:un.next;if(n!==null)un=n,Ge=t;else{if(t===null)throw ue.alternate===null?Error(s(467)):Error(s(310));Ge=t,t={memoizedState:Ge.memoizedState,baseState:Ge.baseState,baseQueue:Ge.baseQueue,queue:Ge.queue,next:null},un===null?ue.memoizedState=un=t:un=un.next=t}return un}function sc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Xo(t){var n=ko;return ko+=1,vs===null&&(vs=[]),t=Ym(vs,t,n),n=ue,(un===null?n.memoizedState:un.next)===null&&(n=n.alternate,wt.H=n===null||n.memoizedState===null?Ig:Bg),t}function oc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Xo(t);if(t.$$typeof===Y)return;if(t.$$typeof===lt)return Cn(t)}throw Error(s(438,String(t)))}function Uf(t){var n=null,a=ue.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=ue.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=sc(),ue.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=Kt;return n.index++,a}function pa(t,n){return typeof n=="function"?n(t):n}function lc(t){var n=on();return Nf(n,Ge,t)}function Nf(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=t.baseQueue,u=r.pending;if(u!==null){if(c!==null){var g=c.next;c.next=u.next,u.next=g}n.baseQueue=c=u,r.pending=null}if(u=t.baseState,c===null)t.memoizedState=u;else{n=c.next;var b=g=null,P=null,j=n,rt=!1;do{var pt=j.lane&-536870913;if(pt!==j.lane?(Ee&pt)===pt:(da&pt)===pt){var W=j.revertLane;if(W===0)P!==null&&(P=P.next={lane:0,revertLane:0,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null}),pt===Rr&&(rt=!0);else if((da&W)===W){j=j.next,W===Rr&&(rt=!0);continue}else pt={lane:0,revertLane:j.revertLane,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},P===null?(b=P=pt,g=u):P=P.next=pt,ue.lanes|=W,ja|=W;pt=j.action,Lr&&a(u,pt),u=j.hasEagerState?j.eagerState:a(u,pt)}else W={lane:pt,revertLane:j.revertLane,gesture:j.gesture,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},P===null?(b=P=W,g=u):P=P.next=W,ue.lanes|=pt,ja|=pt;j=j.next}while(j!==null&&j!==n);if(P===null?g=u:P.next=b,!ii(u,t.memoizedState)&&(fn=!0,rt&&(a=ps,a!==null)))throw a;t.memoizedState=u,t.baseState=g,t.baseQueue=P,r.lastRenderedState=u}return c===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Lf(t){var n=on(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,c=a.pending,u=n.memoizedState;if(c!==null){a.pending=null;var g=c=c.next;do u=t(u,g.action),g=g.next;while(g!==c);ii(u,n.memoizedState)||(fn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),a.lastRenderedState=u}return[u,r]}function ig(t,n,a){var r=ue,c=on(),u=me;if(u){if(a===void 0)throw Error(s(407));a=a()}else a=n();var g=!ii((Ge||c).memoizedState,a);if(g&&(c.memoizedState=a,fn=!0),c=c.queue,zf(sg.bind(null,r,c,t),[t]),t=c.getSnapshot!==n||g||un!==null&&(un.memoizedState.tag&1)!==0,xs(t?9:8,{destroy:void 0},rg.bind(null,r,c,a,n),null),t){if(r.flags|=2048,Ye===null)throw Error(s(349));u||(da&127)!==0||ag(r,n,a)}return a}function ag(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=ue.updateQueue,n===null?(n=sc(),ue.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function rg(t,n,a,r){n.value=a,n.getSnapshot=r,og(n)&&lg(t)}function sg(t,n,a){return a(function(){og(n)&&lg(t)})}function og(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ii(t,a)}catch{return!0}}function lg(t){var n=Mr(t,2);n!==null&&$n(n,t,2)}function Of(t){var n=Xn();if(typeof t=="function"){var a=t;if(t=a(),Lr){yn(!0);try{a()}finally{yn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:t},n}function cg(t,n,a,r){return t.baseState=a,Nf(t,Ge,typeof r=="function"?r:pa)}function Zy(t,n,a,r,c){if(fc(t))throw Error(s(485));if(t=n.action,t!==null){var u={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){u.listeners.push(g)}};wt.T!==null?a(!0):u.isTransition=!1,r(u),a=n.pending,a===null?(u.next=n.pending=u,ug(n,u)):(u.next=a.next,n.pending=a.next=u)}}function ug(t,n){var a=n.action,r=n.payload,c=t.state;if(n.isTransition){var u=wt.T,g={};g.types=u!==null?u.types:null,wt.T=g;try{var b=a(c,r),P=wt.S;P!==null&&P(g,b),fg(t,n,b)}catch(j){Pf(t,n,j)}finally{u!==null&&g.types!==null&&(u.types=g.types),wt.T=u}}else try{u=a(c,r),fg(t,n,u)}catch(j){Pf(t,n,j)}}function fg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){hg(t,n,r)},function(r){return Pf(t,n,r)}):hg(t,n,a)}function hg(t,n,a){n.status="fulfilled",n.value=a,dg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,ug(t,a)))}function Pf(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,dg(n),n=n.next;while(n!==r)}t.action=null}function dg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function pg(t,n){return n}function mg(t,n){if(me){var a=Ye.formState;if(a!==null){t:{var r=ue;if(me){if(je){e:{for(var c=je,u=vi;c.nodeType!==8;){if(!u){c=null;break e}if(c=yi(c.nextSibling),c===null){c=null;break e}}u=c.data,c=u==="F!"||u==="F"?c:null}if(c){je=yi(c.nextSibling),r=c.data==="F!";break t}}za(r)}r=!1}r&&(n=a[0])}}return a=Xn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:pg,lastRenderedState:n},a.queue=r,a=Og.bind(null,ue,r),r.dispatch=a,r=Of(!1),u=Gf.bind(null,ue,!1,r.queue),r=Xn(),c={state:n,dispatch:null,action:t,pending:null},r.queue=c,a=Zy.bind(null,ue,c,u,a),c.dispatch=a,r.memoizedState=t,[n,a,!1]}function gg(t){var n=on();return _g(n,Ge,t)}function _g(t,n,a){if(n=Nf(t,n,pg)[0],t=lc(pa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Xo(n)}catch(g){throw g===ms?Jl:g}else r=n;n=on();var c=n.queue,u=c.dispatch;return a!==n.memoizedState&&(ue.flags|=2048,xs(9,{destroy:void 0},Ky.bind(null,c,a),null)),[r,u,t]}function Ky(t,n){t.action=n}function vg(t){var n=on(),a=Ge;if(a!==null)return _g(n,a,t);on(),n=n.memoizedState,a=on();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function xs(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=ue.updateQueue,n===null&&(n=sc(),ue.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function xg(){return on().memoizedState}function cc(t,n,a,r){var c=Xn();ue.flags|=t,c.memoizedState=xs(1|n,{destroy:void 0},a,r===void 0?null:r)}function uc(t,n,a,r){var c=on();r=r===void 0?null:r;var u=c.memoizedState.inst;Ge!==null&&r!==null&&Af(r,Ge.memoizedState.deps)?c.memoizedState=xs(n,u,a,r):(ue.flags|=t,c.memoizedState=xs(1|n,u,a,r))}function yg(t,n){cc(8390656,8,t,n)}function zf(t,n){uc(2048,8,t,n)}function Qy(t){ue.flags|=4;var n=ue.updateQueue;if(n===null)n=sc(),ue.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Sg(t){var n=on().memoizedState;return Qy({ref:n,nextImpl:t}),function(){if((Pe&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Mg(t,n){return uc(4,2,t,n)}function Eg(t,n){return uc(4,4,t,n)}function bg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Tg(t,n,a){a=a!=null?a.concat([t]):null,uc(4,4,bg.bind(null,n,t),a)}function If(){}function Ag(t,n){var a=on();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Af(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function wg(t,n){var a=on();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Af(n,r[1]))return r[0];if(r=t(),Lr){yn(!0);try{t()}finally{yn(!1)}}return a.memoizedState=[r,n],r}function Bf(t,n,a){return a===void 0||(da&1073741824)!==0&&(Ee&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=I0(),ue.lanes|=t,ja|=t,a)}function Rg(t,n,a,r){return ii(a,n)?a:Va.current!==null?(t=Bf(t,a,r),ii(t,n)||(fn=!0),t):(da&106)===0||(da&1073741824)!==0&&(Ee&261930)===0?(fn=!0,t.memoizedState=a):(t=I0(),ue.lanes|=t,ja|=t,n)}function Cg(t,n,a,r,c){var u=Bt.p;Bt.p=u!==0&&8>u?u:8;var g=wt.T,b={};b.types=g!==null?g.types:null,wt.T=b,Gf(t,!1,n,a);try{var P=c(),j=wt.S;if(j!==null&&j(b,P),P!==null&&typeof P=="object"&&typeof P.then=="function"){var rt=Yy(P,r);Wo(t,n,rt,li(t))}else Wo(t,n,r,li(t))}catch(pt){Wo(t,n,{then:function(){},status:"rejected",reason:pt},li())}finally{Bt.p=u,g!==null&&b.types!==null&&(g.types=b.types),wt.T=g}}function Jy(){}function Ff(t,n,a,r){if(t.tag!==5)throw Error(s(476));var c=Dg(t).queue;Cg(t,c,n,se,a===null?Jy:function(){return Ug(t),a(r)})}function Dg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:se,baseState:se,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:se},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Ug(t){var n=Dg(t);n.next===null&&(n=t.alternate.memoizedState),Wo(t,n.next.queue,{},li())}function Hf(){return Cn(Bs)}function Ng(){return on().memoizedState}function Lg(){return on().memoizedState}function $y(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=li();t=Ha(a);var r=Ga(n,t,a);r!==null&&($n(r,n,a),Fo(r,n,a)),n={cache:pf()},t.payload=n;return}n=n.return}}function tS(t,n,a){var r=li();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},fc(t)?Pg(n,a):(a=rf(t,n,a,r),a!==null&&($n(a,t,r),zg(a,n,r)))}function Og(t,n,a){var r=li();Wo(t,n,a,r)}function Wo(t,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(fc(t))Pg(n,c);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var g=n.lastRenderedState,b=u(g,a);if(c.hasEagerState=!0,c.eagerState=b,ii(b,g))return Vl(t,n,c,0),Ye===null&&Gl(),!1}catch{}finally{}if(a=rf(t,n,c,r),a!==null)return $n(a,t,r),zg(a,n,r),!0}return!1}function Gf(t,n,a,r){if(r={lane:2,revertLane:Uh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},fc(t)){if(n)throw Error(s(479))}else n=rf(t,a,r,2),n!==null&&$n(n,t,2)}function fc(t){var n=t.alternate;return t===ue||n!==null&&n===ue}function Pg(t,n){_s=ac=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function zg(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,R(t,a)}}var hc={readContext:Cn,use:oc,useCallback:an,useContext:an,useEffect:an,useImperativeHandle:an,useLayoutEffect:an,useInsertionEffect:an,useMemo:an,useReducer:an,useRef:an,useState:an,useDebugValue:an,useDeferredValue:an,useTransition:an,useSyncExternalStore:an,useId:an,useHostTransitionStatus:an,useFormState:an,useActionState:an,useOptimistic:an,useMemoCache:an,useCacheRefresh:an,useEffectEvent:an},Ig={readContext:Cn,use:oc,useCallback:function(t,n){return Xn().memoizedState=[t,n===void 0?null:n],t},useContext:Cn,useEffect:yg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,cc(4194308,4,bg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return cc(4194308,4,t,n)},useInsertionEffect:function(t,n){cc(4,2,t,n)},useMemo:function(t,n){var a=Xn();n=n===void 0?null:n;var r=t();if(Lr){yn(!0);try{t()}finally{yn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Xn();if(a!==void 0){var c=a(n);if(Lr){yn(!0);try{a(n)}finally{yn(!1)}}}else c=n;return r.memoizedState=r.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},r.queue=t,t=t.dispatch=tS.bind(null,ue,t),[r.memoizedState,t]},useRef:function(t){var n=Xn();return t={current:t},n.memoizedState=t},useState:function(t){t=Of(t);var n=t.queue,a=Og.bind(null,ue,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:If,useDeferredValue:function(t,n){var a=Xn();return Bf(a,t,n)},useTransition:function(){var t=Of(!1);return t=Cg.bind(null,ue,t.queue,!0,!1),Xn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=ue,c=Xn();if(me){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Ye===null)throw Error(s(349));(Ee&127)!==0||ag(r,n,a)}c.memoizedState=a;var u={value:a,getSnapshot:n};return c.queue=u,yg(sg.bind(null,r,u,t),[t]),r.flags|=2048,xs(9,{destroy:void 0},rg.bind(null,r,u,a,n),null),a},useId:function(){var t=Xn(),n=Ye.identifierPrefix;if(me){var a=Gi,r=Hi;a=(r&~(1<<32-In(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=rc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=qy++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Hf,useFormState:mg,useActionState:mg,useOptimistic:function(t){var n=Xn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Gf.bind(null,ue,!0,a),a.dispatch=n,[t,n]},useMemoCache:Uf,useCacheRefresh:function(){return Xn().memoizedState=$y.bind(null,ue)},useEffectEvent:function(t){var n=Xn(),a={impl:t};return n.memoizedState=a,function(){if((Pe&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},Bg={readContext:Cn,use:oc,useCallback:Ag,useContext:Cn,useEffect:zf,useImperativeHandle:Tg,useInsertionEffect:Mg,useLayoutEffect:Eg,useMemo:wg,useReducer:lc,useRef:xg,useState:function(){return lc(pa)},useDebugValue:If,useDeferredValue:function(t,n){var a=on();return Rg(a,Ge.memoizedState,t,n)},useTransition:function(){var t=lc(pa)[0],n=on().memoizedState;return[typeof t=="boolean"?t:Xo(t),n]},useSyncExternalStore:ig,useId:Ng,useHostTransitionStatus:Hf,useFormState:gg,useActionState:gg,useOptimistic:function(t,n){var a=on();return cg(a,Ge,t,n)},useMemoCache:Uf,useCacheRefresh:Lg,useEffectEvent:Sg},eS={readContext:Cn,use:oc,useCallback:Ag,useContext:Cn,useEffect:zf,useImperativeHandle:Tg,useInsertionEffect:Mg,useLayoutEffect:Eg,useMemo:wg,useReducer:Lf,useRef:xg,useState:function(){return Lf(pa)},useDebugValue:If,useDeferredValue:function(t,n){var a=on();return Ge===null?Bf(a,t,n):Rg(a,Ge.memoizedState,t,n)},useTransition:function(){var t=Lf(pa)[0],n=on().memoizedState;return[typeof t=="boolean"?t:Xo(t),n]},useSyncExternalStore:ig,useId:Ng,useHostTransitionStatus:Hf,useFormState:vg,useActionState:vg,useOptimistic:function(t,n){var a=on();return Ge!==null?cg(a,Ge,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Uf,useCacheRefresh:Lg,useEffectEvent:Sg};function Vf(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:O({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var kf={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=li(),c=Ha(r);c.payload=n,a!=null&&(c.callback=a),n=Ga(t,c,r),n!==null&&($n(n,t,r),Fo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=li(),c=Ha(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=Ga(t,c,r),n!==null&&($n(n,t,r),Fo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=li(),r=Ha(a);r.tag=2,n!=null&&(r.callback=n),n=Ga(t,r,a),n!==null&&($n(n,t,a),Fo(n,t,a))}};function Fg(t,n,a,r,c,u,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,u,g):n.prototype&&n.prototype.isPureReactComponent?!Uo(a,r)||!Uo(c,u):!0}function Hg(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&kf.enqueueReplaceState(n,n.state,null)}function Or(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=O({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function Gg(t){Hl(t)}function Vg(t){console.error(t)}function kg(t){Hl(t)}function dc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function Xg(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function Xf(t,n,a){return a=Ha(a),a.tag=3,a.payload={element:null},a.callback=function(){dc(t,n)},a}function Wg(t){return t=Ha(t),t.tag=3,t}function Yg(t,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var u=r.value;t.payload=function(){return c(u)},t.callback=function(){Xg(n,a,r)}}var g=a.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){Xg(n,a,r),typeof c!="function"&&(Za===null?Za=new Set([this]):Za.add(this));var b=r.stack;this.componentDidCatch(r.value,{componentStack:b!==null?b:""})})}function nS(t,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Ar(n,a,c,!0),a=Dn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Fn===null?Oc():a.alternate===null&&rn===0&&(rn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===$l?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Rh(t,r,c)),!1;case 22:return a.flags|=65536,r===$l?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Rh(t,r,c)),!1}throw Error(s(435,a.tag))}return Rh(t,r,c),Oc(),!1}if(me)return n=Dn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==uf&&(t=Error(s(422),{cause:r}),Oo(mi(t,a)))):(r!==uf&&(n=Error(s(423),{cause:r}),Oo(mi(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,r=mi(r,a),c=Xf(t.stateNode,r,c),yf(t,c),rn!==4&&(rn=2)),!1;var u=Error(s(520),{cause:r});if(u=mi(u,a),$o===null?$o=[u]:$o.push(u),rn!==4&&(rn=2),n===null)return!0;r=mi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=Xf(a.stateNode,r,t),yf(a,t),!1;case 1:if(n=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(Za===null||!Za.has(u))))return a.flags|=65536,c&=-c,a.lanes|=c,c=Wg(c),Yg(c,t,a,r),yf(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Wf=Error(s(461)),fn=!1;function gn(t,n,a,r){n.child=t===null?Km(n,null,a,r):Nr(n,t.child,a,r)}function qg(t,n,a,r,c){a=a.render;var u=n.ref;if("ref"in r){var g={};for(var b in r)b!=="ref"&&(g[b]=r[b])}else g=r;return wr(n),r=wf(t,n,a,g,u,c),b=Rf(),t!==null&&!fn?(Cf(t,n,c),ma(t,n,c)):(me&&b&&Yl(n),n.flags|=1,gn(t,n,r,c),n.child)}function jg(t,n,a,r,c){if(t===null){var u=a.type;return typeof u=="function"&&!sf(u)&&u.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=u,Zg(t,n,u,r,c)):(t=Xl(a.type,null,r,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,!$f(t,c)){var g=u.memoizedProps;if(a=a.compare,a=a!==null?a:Uo,a(g,r)&&t.ref===n.ref)return ma(t,n,c)}return n.flags|=1,t=ca(u,r),t.ref=n.ref,t.return=n,n.child=t}function Zg(t,n,a,r,c){if(t!==null){var u=t.memoizedProps;if(Uo(u,r)&&t.ref===n.ref)if(fn=!1,n.pendingProps=r=u,$f(t,c))(t.flags&131072)!==0&&(fn=!0);else return n.lanes=t.lanes,ma(t,n,c)}return Yf(t,n,a,r,c)}function Kg(t,n,a,r){var c=r.children,u=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,t!==null){for(r=n.child=t.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~u}else r=0,n.child=null;return Qg(t,n,u,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Ql(n,u!==null?u.cachePool:null),u!==null?$m(n,u):Mf(),tg(n);else return r=n.lanes=536870912,Qg(t,n,u!==null?u.baseLanes|a:a,a,r)}else u!==null?(Ql(n,u.cachePool),$m(n,u),Xa(),n.memoizedState=null):(t!==null&&Ql(n,null),Mf(),Xa());return gn(t,n,c,a),n.child}function Yo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Qg(t,n,a,r,c){var u=gf();return u=u===null?null:{parent:cn._currentValue,pool:u},n.memoizedState={baseLanes:a,cachePool:u},t!==null&&Ql(n,null),Mf(),tg(n),t!==null&&Ar(t,n,r,!0),n.childLanes=c,null}function pc(t,n){return n=mc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Jg(t,n,a){return Nr(n,t.child,null,a),t=pc(n,n.pendingProps),t.flags|=2,ai(n),n.memoizedState=null,t}function iS(t,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(me){if(r.mode==="hidden")return t=pc(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Yo(null,t);if(bf(n),(t=je)?(t=b_(t,vi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Oa!==null?{id:Hi,overflow:Gi}:null,retryLane:536870912,hydrationErrors:null},a=Pm(t),a.return=n,n.child=a,Mn=n,je=null)):t=null,t===null)throw za(n);return n.lanes=536870912,null}return pc(n,r)}var u=t.memoizedState;if(u!==null){var g=u.dehydrated;if(bf(n),c)if(n.flags&256)n.flags&=-257,n=Jg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(fn||Ar(t,n,a,!1),c=(a&t.childLanes)!==0,fn||c){if(Va.current===null){if(r=Ye,r!==null&&(g=K(r,a),g!==0&&g!==u.retryLane))throw u.retryLane=g,Mr(t,g),$n(r,t,g),Wf;Oc()}n=Jg(t,n,a)}else t=u.treeContext,je=yi(g.nextSibling),Mn=n,me=!0,Pa=null,vi=!1,t!==null&&Bm(n,t),n=pc(n,r),n.flags|=134221824;return n}return t=ca(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function ys(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Yf(t,n,a,r,c){return wr(n),a=wf(t,n,a,r,void 0,c),r=Rf(),t!==null&&!fn?(Cf(t,n,c),ma(t,n,c)):(me&&r&&Yl(n),n.flags|=1,gn(t,n,a,c),n.child)}function $g(t,n,a,r,c,u){return wr(n),n.updateQueue=null,a=ng(n,r,a,c),eg(t),r=Rf(),t!==null&&!fn?(Cf(t,n,u),ma(t,n,u)):(me&&r&&Yl(n),n.flags|=1,gn(t,n,a,u),n.child)}function t0(t,n,a,r,c){if(wr(n),n.stateNode===null){var u=us,g=a.contextType;typeof g=="object"&&g!==null&&(u=Cn(g)),u=new a(r,u),n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=kf,n.stateNode=u,u._reactInternals=n,u=n.stateNode,u.props=r,u.state=n.memoizedState,u.refs={},vf(n),g=a.contextType,u.context=typeof g=="object"&&g!==null?Cn(g):us,u.state=n.memoizedState,g=a.getDerivedStateFromProps,typeof g=="function"&&(Vf(n,a,g,r),u.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(g=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),g!==u.state&&kf.enqueueReplaceState(u,u.state,null),Go(n,r,u,c),Ho(),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){u=n.stateNode;var b=n.memoizedProps,P=Or(a,b);u.props=P;var j=u.context,rt=a.contextType;g=us,typeof rt=="object"&&rt!==null&&(g=Cn(rt));var pt=a.getDerivedStateFromProps;rt=typeof pt=="function"||typeof u.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,rt||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(b||j!==g)&&Hg(n,u,r,g),Fa=!1;var W=n.memoizedState;u.state=W,Go(n,r,u,c),Ho(),j=n.memoizedState,b||W!==j||Fa?(typeof pt=="function"&&(Vf(n,a,pt,r),j=n.memoizedState),(P=Fa||Fg(n,a,P,r,W,j,g))?(rt||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=j),u.props=r,u.state=j,u.context=g,r=P):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{u=n.stateNode,xf(t,n),g=n.memoizedProps,rt=Or(a,g),u.props=rt,pt=n.pendingProps,W=u.context,j=a.contextType,P=us,typeof j=="object"&&j!==null&&(P=Cn(j)),b=a.getDerivedStateFromProps,(j=typeof b=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(g!==pt||W!==P)&&Hg(n,u,r,P),Fa=!1,W=n.memoizedState,u.state=W,Go(n,r,u,c),Ho();var tt=n.memoizedState;g!==pt||W!==tt||Fa||t!==null&&t.dependencies!==null&&Zl(t.dependencies)?(typeof b=="function"&&(Vf(n,a,b,r),tt=n.memoizedState),(rt=Fa||Fg(n,a,rt,r,W,tt,P)||t!==null&&t.dependencies!==null&&Zl(t.dependencies))?(j||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(r,tt,P),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(r,tt,P)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=tt),u.props=r,u.state=tt,u.context=P,r=rt):(typeof u.componentDidUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),r=!1)}return u=r,ys(t,n),r=(n.flags&128)!==0,u||r?(u=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:u.render(),n.flags|=1,t!==null&&r?(n.child=Nr(n,t.child,null,c),n.child=Nr(n,null,a,c)):gn(t,n,a,c),n.memoizedState=u.state,t=n.child):t=ma(t,n,c),t}function e0(t,n,a,r){return br(),n.flags|=256,gn(t,n,a,r),n.child}var qf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function jf(t){return{baseLanes:t,cachePool:Xm()}}function Zf(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=oi),t}function n0(t,n,a){var r=n.pendingProps,c=!1,u=(n.flags&128)!==0,g;if((g=u)||(g=t!==null&&t.memoizedState===null?!1:(Un.current&2)!==0),g&&(c=!0,n.flags&=-129),g=(n.flags&32)!==0,n.flags&=-33,t===null){if(me){if(c?ka(n):Xa(),(t=je)?(t=b_(t,vi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Oa!==null?{id:Hi,overflow:Gi}:null,retryLane:536870912,hydrationErrors:null},a=Pm(t),a.return=n,n.child=a,Mn=n,je=null)):t=null,t===null)throw za(n);return jh(t)?n.lanes=32:n.lanes=536870912,null}return u=r.children,r=r.fallback,c?(Xa(),c=n.mode,u=mc({mode:"hidden",children:u},c),r=Er(r,c,a,null),u.return=n,r.return=n,u.sibling=r,n.child=u,r=n.child,r.memoizedState=jf(a),r.childLanes=Zf(t,g,a),n.memoizedState=qf,Yo(null,r)):(ka(n),Kf(n,u))}var b=t.memoizedState;if(b!==null){var P=b.dehydrated;if(P!==null)return aS(t,n,u,g,r,P,b,a)}return c?(Xa(),c=r.fallback,u=n.mode,b=t.child,P=b.sibling,r=ca(b,{mode:"hidden",children:r.children}),r.subtreeFlags=b.subtreeFlags&1206910976,P!==null?c=ca(P,c):(c=Er(c,u,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,Yo(null,r),r=n.child,c=t.child.memoizedState,c===null?c=jf(a):(u=c.cachePool,u!==null?(b=cn._currentValue,u=u.parent!==b?{parent:b,pool:b}:u):u=Xm(),c={baseLanes:c.baseLanes|a,cachePool:u}),r.memoizedState=c,r.childLanes=Zf(t,g,a),n.memoizedState=qf,Yo(t.child,r)):(ka(n),a=t.child,t=a.sibling,a=ca(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(g=n.deletions,g===null?(n.deletions=[t],n.flags|=16):g.push(t)),n.child=a,n.memoizedState=null,a)}function Kf(t,n){return n=mc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function mc(t,n){return t=Zn(22,t,null,n),t.lanes=0,t}function gc(t,n,a){return Nr(n,t.child,null,a),t=Kf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function aS(t,n,a,r,c,u,g,b){if(a)return n.flags&256?(ka(n),n.flags&=-257,gc(t,n,b)):n.memoizedState!==null?(Xa(),n.child=t.child,n.flags|=128,null):(Xa(),u=c.fallback,g=n.mode,c=mc({mode:"visible",children:c.children},g),u=Er(u,g,b,null),u.flags|=2,c.return=n,u.return=n,c.sibling=u,n.child=c,Nr(n,t.child,null,b),c=n.child,c.memoizedState=jf(b),c.childLanes=Zf(t,r,b),n.memoizedState=qf,Yo(null,c));if(ka(n),jh(u)){if(r=u.nextSibling&&u.nextSibling.dataset,r)var P=r.dgst;return r=P,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,Oo({value:c,source:null,stack:null})),gc(t,n,b)}if(fn||Ar(t,n,b,!1),r=(b&t.childLanes)!==0,fn||r){if(Va.current!==null)return gc(t,n,b);if(r=Ye,r!==null&&(c=K(r,b),c!==0&&c!==g.retryLane))throw g.retryLane=c,Mr(t,c),$n(r,t,c),Wf;return qh(u)||Oc(),gc(t,n,b)}return qh(u)?(n.flags|=192,n.child=t.child,null):(t=g.treeContext,je=yi(u.nextSibling),Mn=n,me=!0,Pa=null,vi=!1,t!==null&&Bm(n,t),n=Kf(n,c.children),n.flags|=134221824,n)}function i0(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),jl(t.return,n,a)}function a0(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&ic(a)===null&&(n=t),t=t.sibling}return n}function _c(t,n,a,r,c,u){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:u}:(g.isBackwards=n,g.rendering=null,g.renderingStartTime=0,g.last=r,g.tail=a,g.tailMode=c,g.treeForkCount=u)}function Qf(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function Jf(t,n,a){var r=n.pendingProps,c=r.revealOrder,u=r.tail;r=r.children;var g=Un.current;if(n.flags&128)return Vo(n,g),null;var b=(g&2)!==0;if(b?(g=g&1|2,n.flags|=128):g&=1,Vo(n,g),c==="backwards"&&t!==null?(Qf(t),gn(t,n,r,a),Qf(t)):gn(t,n,r,a),r=me?Lo:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&i0(t,a,n);else if(t.tag===19)i0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=a0(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,Qf(n)),_c(n,!0,c,null,u,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&ic(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}_c(n,!0,a,null,u,r);break;case"together":_c(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=a0(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),_c(n,!1,c,a,u,r)}return n.child}function r0(t,n,a){var r=n.pendingProps;return Ia(n,n.type,r.value),gn(t,n,r.children,a),n.child}function ma(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),ja|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Ar(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=ca(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ca(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function $f(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Zl(t)))}function rS(t,n,a){switch(n.tag){case 3:at(n,n.stateNode.containerInfo),Ia(n,cn,t.memoizedState.cache),br();break;case 27:case 5:yt(n);break;case 4:at(n,n.stateNode.containerInfo);break;case 10:Ia(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,bf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return ka(n),n.flags|=128,null;r=Ar(t,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?n0(t,n,a):(ka(n),t=ma(t,n,a),t!==null?t.sibling:null)}ka(n);break;case 19:if(n.flags&128)return Jf(t,n,a);if(c=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Ar(t,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return Jf(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Vo(n,Un.current),r)break;return null;case 22:return n.lanes=0,Kg(t,n,a,n.pendingProps);case 24:Ia(n,cn,t.memoizedState.cache)}return ma(t,n,a)}function s0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)fn=!0;else{if(!$f(t,a)&&(n.flags&128)===0)return fn=!1,rS(t,n,a);fn=(t.flags&131072)!==0}else fn=!1,me&&(n.flags&1048576)!==0&&Im(n,Lo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Dr(n.elementType),n.type=t,typeof t=="function")sf(t)?(r=Or(t,r),n.tag=1,n=t0(null,n,t,r,a)):(n.tag=0,n=Yf(null,n,t,r,a));else{if(t!=null){var c=t.$$typeof;if(c===F){n.tag=11,n=qg(null,n,t,r,a);break t}else if(c===_t){n.tag=14,n=jg(null,n,t,r,a);break t}else if(c===lt){n.tag=10,n.type=t,n=r0(null,n,a);break t}}throw n=kt(t)||t,Error(s(306,n,""))}}return n;case 0:return Yf(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=Or(r,n.pendingProps),t0(t,n,r,c,a);case 3:t:{if(at(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var u=n.memoizedState;c=u.element,xf(t,n),Go(n,r,null,a);var g=n.memoizedState;if(r=g.cache,Ia(n,cn,r),r!==u.cache&&df(n,[cn],a,!0),Ho(),r=g.element,u.isDehydrated)if(u={element:r,isDehydrated:!1,cache:g.cache},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){n=e0(t,n,r,a);break t}else if(r!==c){c=mi(Error(s(424)),n),Oo(c),n=e0(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(je=yi(t.firstChild),Mn=n,me=!0,Pa=null,vi=!0,a=Km(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(br(),r===c){n=ma(t,n,a);break t}gn(t,n,r,a)}n=n.child}return n;case 26:return ys(t,n),t===null?(a=U_(n.type,null,n.pendingProps,null))?n.memoizedState=a:me||(n.stateNode=u_(n.type,n.pendingProps,N.current,n)):n.memoizedState=U_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return yt(n),t===null&&me&&(r=n.stateNode=w_(n.type,n.pendingProps,N.current),Mn=n,vi=!0,c=je,Ja(n.type)?(Zh=c,je=yi(r.firstChild)):je=c),gn(t,n,n.pendingProps.children,a),ys(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&me&&((c=r=je)&&(r=$S(r,n.type,n.pendingProps,vi),r!==null?(n.stateNode=r,Mn=n,je=yi(r.firstChild),vi=!1,c=!0):c=!1),c||za(n)),yt(n),c=n.type,u=n.pendingProps,g=t!==null?t.memoizedProps:null,r=u.children,Hh(c,u)?r=null:g!==null&&Hh(c,g)&&(n.flags|=32),n.memoizedState!==null&&(c=wf(t,n,jy,null,null,a),Bs._currentValue=c),ys(t,n),gn(t,n,r,a),n.child;case 6:return t===null&&me&&((t=a=je)&&(a=tM(a,n.pendingProps,vi),a!==null?(n.stateNode=a,Mn=n,je=null,t=!0):t=!1),t||za(n)),null;case 13:return n0(t,n,a);case 4:return at(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Nr(n,null,r,a):gn(t,n,r,a),n.child;case 11:return qg(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,ys(t,n),gn(t,n,r,a),n.child;case 8:return gn(t,n,n.pendingProps.children,a),n.child;case 12:return gn(t,n,n.pendingProps.children,a),n.child;case 10:return r0(t,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,wr(n),c=Cn(c),r=r(c),n.flags|=1,gn(t,n,r,a),n.child;case 14:return jg(t,n,n.type,n.pendingProps,a);case 15:return Zg(t,n,n.type,n.pendingProps,a);case 19:return Jf(t,n,a);case 31:return iS(t,n,a);case 22:return Kg(t,n,a,n.pendingProps);case 24:return wr(n),r=Cn(cn),t===null?(c=gf(),c===null&&(c=Ye,u=pf(),c.pooledCache=u,u.refCount++,u!==null&&(c.pooledCacheLanes|=a),c=u),n.memoizedState={parent:r,cache:c},vf(n),Ia(n,cn,c)):((t.lanes&a)!==0&&(xf(t,n),Go(n,null,null,a),Ho()),c=t.memoizedState,u=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Ia(n,cn,r)):(r=u.cache,Ia(n,cn,r),r!==c.cache&&df(n,[cn],a,!0))),gn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:me&&Yl(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:ys(t,n),gn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function ga(t){t.flags|=4}function th(t,n,a,r,c){var u;if((u=(t.mode&32)!==0)&&(u=a===null?P_(n,r):P_(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),u){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(G0())t.flags|=8192;else throw Ur=$l,_f}else t.flags&=-16777217}function o0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!z_(n))if(G0())t.flags|=8192;else throw Ur=$l,_f}function vc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Cl():536870912,t.lanes|=n,Ts|=n)}function qo(t,n){if(!me)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Ze(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function sS(t,n,a){var r=n.pendingProps;switch(cf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ze(n),null;case 1:return Ze(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ha(cn),vt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(ds(n)?ga(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,ff())),Ze(n),null;case 26:var c=n.type,u=n.memoizedState;return t===null?(ga(n),u!==null?(Ze(n),o0(n,u)):(Ze(n),th(n,c,null,r,a))):u?u!==t.memoizedState?(ga(n),Ze(n),o0(n,u)):(Ze(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&ga(n),Ze(n),th(n,c,t,r,a)),null;case 27:if(gt(n),a=N.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&ga(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Ze(n),n.subtreeFlags&=-33554433,null}t=Se.current,ds(n)?Fm(n):(t=w_(c,r,a),n.stateNode=t,ga(n))}return Ze(n),n.subtreeFlags&=-33554433,null;case 5:if(gt(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&ga(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Ze(n),n.subtreeFlags&=-33554433,null}if(u=Se.current,ds(n))Fm(n);else{var g=al(N.current);switch(u){case 1:u=g.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:u=g.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":u=g.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":u=g.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":u=g.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof r.is=="string"?g.createElement("select",{is:r.is}):g.createElement("select"),r.multiple?u.multiple=!0:r.size&&(u.size=r.size);break;default:u=typeof r.is=="string"?g.createElement(c,{is:r.is}):g.createElement(c)}}u[bt]=n,u[Ut]=r;t:for(g=n.child;g!==null;){if(g.tag===5||g.tag===6)u.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===n)break t;for(;g.sibling===null;){if(g.return===null||g.return===n)break t;g=g.return}g.sibling.return=g.return,g=g.sibling}n.stateNode=u;t:switch(Ln(u,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&ga(n)}}return Ze(n),n.subtreeFlags&=-33554433,th(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&ga(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=N.current,ds(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,c=Mn,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}t[bt]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||s_(t.nodeValue,a)),t||za(n,!0)}else t=al(t).createTextNode(r),t[bt]=n,n.stateNode=t}return Ze(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=ds(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[bt]=n}else br(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ze(n),t=!1}else a=ff(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ai(n),n):(ai(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Ze(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=ds(n),r!==null&&r.dehydrated!==null){if(t===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[bt]=n}else br(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ze(n),c=!1}else c=ff(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(ai(n),n):(ai(n),null)}return ai(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),u=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(u=r.memoizedState.cachePool.pool),u!==c&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),vc(n,n.updateQueue),Ze(n),null);case 4:return vt(),t===null&&Ph(n.stateNode.containerInfo),n.flags|=67108864,Ze(n),null;case 10:return ha(n.type),Ze(n),null;case 19:if(Tf(n),r=n.memoizedState,r===null)return Ze(n),null;if(c=(n.flags&128)!==0,u=r.rendering,u===null)if(c)qo(r,!1);else{if(rn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(u=ic(t),u!==null){for(n.flags|=128,qo(r,!1),t=u.updateQueue,n.updateQueue=t,vc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Om(a,t),a=a.sibling;return Vo(n,Un.current&1|2),me&&ua(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&k()>Dc&&(n.flags|=128,c=!0,qo(r,!1),n.lanes=4194304)}else{if(!c)if(t=ic(u),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,vc(n,t),qo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!u.alternate&&!me)return Ze(n),null}else 2*k()-r.renderingStartTime>Dc&&a!==536870912&&(n.flags|=128,c=!0,qo(r,!1),n.lanes=4194304);r.isBackwards?(u.sibling=n.child,n.child=u):(t=r.last,t!==null?t.sibling=u:n.child=u,r.last=u)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=k(),t.sibling=null,u=Un.current,u=c?u&1|2:u&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||me?Vo(n,u):(a=u,Rt(Dn,n),Rt(Un,a),Fn===null&&(Fn=n)),me&&ua(n,r.treeForkCount),t}return Ze(n),null;case 22:case 23:return ai(n),Ef(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Ze(n),n.subtreeFlags&6&&(n.flags|=8192)):Ze(n),a=n.updateQueue,a!==null&&vc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Jt(Cr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ha(cn),Ze(n),null;case 25:return null;case 30:return n.flags|=33554432,Ze(n),null}throw Error(s(156,n.tag))}function oS(t,n){switch(cf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ha(cn),vt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return gt(n),null;case 31:if(n.memoizedState!==null){if(ai(n),n.alternate===null)throw Error(s(340));br()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ai(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));br()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Tf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return vt(),null;case 10:return ha(n.type),null;case 22:case 23:return ai(n),Ef(),t!==null&&Jt(Cr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ha(cn),null;case 25:return null;default:return null}}function l0(t,n){switch(cf(n),n.tag){case 3:ha(cn),vt();break;case 26:case 27:case 5:gt(n);break;case 4:vt();break;case 31:n.memoizedState!==null&&ai(n);break;case 13:ai(n);break;case 19:Tf(n);break;case 10:ha(n.type);break;case 22:case 23:ai(n),Ef(),t!==null&&Jt(Cr);break;case 24:ha(cn)}}function jo(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&t)===t){r=void 0;var u=a.create,g=a.inst;r=u(),g.destroy=r}a=a.next}while(a!==c)}}catch(b){Be(n,n.return,b)}}function Wa(t,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var u=c.next;r=u;do{if((r.tag&t)===t){var g=r.inst,b=g.destroy;if(b!==void 0){g.destroy=void 0,c=n;var P=a,j=b;try{j()}catch(rt){Be(c,P,rt)}}}r=r.next}while(r!==u)}}catch(rt){Be(n,n.return,rt)}}function c0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Jm(n,a)}catch(r){Be(t,t.return,r)}}}function u0(t,n,a){a.props=Or(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Be(t,n,r)}}function Vi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var c=t.stateNode,u=oa(t.memoizedProps,c);(c.ref===null||c.ref.name!==u)&&(c.ref=__(u)),r=c.ref;break;case 7:if(t.stateNode===null){var g=new ci(t);p(t.child,!1,QS,g,void 0,void 0),t.stateNode=g}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(b){Be(t,n,b)}}function Nn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){Be(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Be(t,n,c)}else a.current=null}function xc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)E_(t.stateNode,n[a])}function f0(t){for(var n=t.return;n!==null&&(nh(n)&&E_(t.stateNode,n.stateNode),!eh(n));)n=n.return}function Zo(t){for(var n=t.return;n!==null&&(nh(n)&&JS(t.stateNode,n.stateNode),!eh(n));)n=n.return}function eh(t){return t.tag===5||t.tag===3||t.tag===27}function nh(t){return t&&t.tag===7&&t.stateNode!==null}function ih(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){Be(t,t.return,c)}}function ah(t,n,a){try{var r=t.stateNode;LS(r,t.type,a,n),r[Ut]=n}catch(c){Be(t,t.return,c)}}function h0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Ja(t.type)||t.tag===4}function rh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||h0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Ja(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function sh(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Fi)),xc(t,r),Le=!0;else if(c!==4&&(c===27&&(xc(t,r),r=null,Ja(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(sh(t,n,a,r),t=t.sibling;t!==null;)sh(t,n,a,r),t=t.sibling}function yc(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),xc(t,r),Le=!0;else if(c!==4&&(c===27&&(xc(t,r),r=null,Ja(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(yc(t,n,a,r),t=t.sibling;t!==null;)yc(t,n,a,r),t=t.sibling}function d0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Ln(n,r,a),n[bt]=t,n[Ut]=a}catch(u){Be(t,t.return,u)}}var Sc=!1,ri=null;function p0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Sc=!0)}var ki=null;function m0(){var t=ki;return ki=null,t}var Kn=0;function Ss(t,n,a,r,c){return Kn=0,g0(t.child,n,a,r,c)}function g0(t,n,a,r,c){for(var u=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(r!==null){var b=kh(g);r.push(b),b.view&&(u=!0)}else u||kh(g).view&&(u=!0);Sc=!0,m_(g,Kn===0?n:n+"_"+Kn,a),Kn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||g0(t.child,n,a,r,c)&&(u=!0));t=t.sibling}return u}function Xi(t,n){for(;t!==null;)t.tag===5?g_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Xi(t.child,n)),t=t.sibling}function Mc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Mc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=la(n.default,n.share),n!=="none"&&(Ss(t,a,n,null,!1)||Xi(t.child,!1))}t=t.sibling}}function oh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,c=oa(r,a),u=la(r.default,a.paired?r.share:r.enter);u!=="none"?Ss(t,c,u,null,!1)?(Mc(t),a.paired||n||Cs(t,r.onEnter)):Xi(t.child,!1):Mc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)oh(t,n),t=t.sibling;else Mc(t)}function lh(t){if(ri!==null&&ri.size!==0){var n=ri;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var u=la(a.default,a.share);if(u!=="none"&&(Ss(t,r,u,null,!1)?(u=t.stateNode,c.paired=u,u.paired=c,Cs(t,a.onShare)):Xi(t.child,!1)),n.delete(r),n.size===0)break}}}lh(t)}t=t.sibling}}}function ch(t){if(t.tag===30){var n=t.memoizedProps,a=oa(n,t.stateNode),r=ri!==null?ri.get(a):void 0,c=la(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(Ss(t,a,c,null,!1)?r!==void 0?(c=t.stateNode,r.paired=c,c.paired=r,ri.delete(a),Cs(t,n.onShare)):Cs(t,n.onExit):Xi(t.child,!1)),ri!==null&&lh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ch(t),t=t.sibling;else ri!==null&&lh(t)}function _0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=oa(n,t.stateNode);n=la(n.default,n.update),t.flags&=-5,n!=="none"&&Ss(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&_0(t);t=t.sibling}}function uh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Xi(t.child,!1))}uh(t)}t=t.sibling}}function Ec(t){if(t.tag===30)t.stateNode.paired=null,Xi(t.child,!1),uh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Ec(t),t=t.sibling;else uh(t)}function v0(t){for(t=t.child;t!==null;)t.tag===30?Xi(t.child,!1):(t.subtreeFlags&33554432)!==0&&v0(t),t=t.sibling}function fh(t,n,a,r,c,u,g){for(var b=!1;n!==null;){if(n.tag===5){var P=n.stateNode;if(u!==null&&Kn<u.length){var j=u[Kn],rt=kh(P);(j.view||rt.view)&&(b=!0);var pt;if(pt=(t.flags&4)===0)if(rt.clip)pt=!0;else{pt=j.rect;var W=rt.rect;pt=pt.y!==W.y||pt.x!==W.x||pt.height!==W.height||pt.width!==W.width}pt&&(t.flags|=4),rt.abs?rt=!j.abs:(j=j.rect,rt=rt.rect,rt=j.height!==rt.height||j.width!==rt.width),rt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&m_(P,Kn===0?a:a+"_"+Kn,c),b&&(t.flags&4)!==0||(ki===null&&(ki=[]),ki.push(P,Kn===0?r:r+"_"+Kn,n.memoizedProps)),Kn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&g?t.flags|=n.flags&32:fh(t,n.child,a,r,c,u,g)&&(b=!0));n=n.sibling}return b}function x0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,c=oa(a,r),u=la(a.default,a.update),g;g=t.memoizedState,t.memoizedState=null,r=t;var b=t.child;Kn=0,c=fh(r,b,c,c,u,g,!1),(t.flags&4)!==0&&c&&Cs(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&x0(t);t=t.sibling}}var En=!1,ze=!1,Wi=!1,hh=!1,y0=typeof WeakSet=="function"?WeakSet:Set,bn=null,Yi=!1,Ko=!1,bc=!1,dh=!1;function lS(t,n,a){if(t=t.containerInfo,Bh=Fs,t=bm(t),Ju(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var u=c.anchorOffset,g=c.focusNode;c=c.focusOffset;try{r.nodeType,g.nodeType}catch{r=null;break t}var b=0,P=-1,j=-1,rt=0,pt=0,W=t,tt=null;e:for(;;){for(var Ct;W!==r||u!==0&&W.nodeType!==3||(P=b+u),W!==g||c!==0&&W.nodeType!==3||(j=b+c),W.nodeType===3&&(b+=W.nodeValue.length),(Ct=W.firstChild)!==null;)tt=W,W=Ct;for(;;){if(W===t)break e;if(tt===r&&++rt===u&&(P=b),tt===g&&++pt===c&&(j=b),(Ct=W.nextSibling)!==null)break;W=tt,tt=W.parentNode}W=Ct}r=P===-1||j===-1?null:{start:P,end:j}}else r=null}r=r||{start:0,end:0}}else r=null;for(Fh={focusedElem:t,selectionRange:r},Fs=!1,a=(a&335544064)===a,bn=n,n=a?9270:1024;bn!==null;){if(t=bn,a&&(r=t.deletions,r!==null))for(u=0;u<r.length;u++)a&&ch(r[u]);if(t.alternate===null&&(t.flags&2)!==0)a&&p0(t),Tc(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&ch(r),Tc(a);continue}else if(r!==null&&r.memoizedState!==null){a&&p0(t),Tc(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,bn=r):(a&&_0(t),Tc(a))}}ri=null}function Tc(t){for(;bn!==null;){var n=bn,a=t,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var u=n.stateNode;try{var g=Or(n.type,c);a=u.getSnapshotBeforeUpdate(g,r),u.__reactInternalSnapshotBeforeUpdate=a}catch(b){Be(n,n.return,b)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)Yh(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Yh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=oa(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=la(c.default,c.update),c!=="none"&&Ss(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,bn=r;break}bn=n.return}}function S0(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:qi(t,a),r&4&&jo(5,a);break;case 1:if(qi(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(g){Be(a,a.return,g)}else{var c=Or(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(g){Be(a,a.return,g)}}r&64&&c0(a),r&512&&Vi(a,a.return);break;case 3:if(qi(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Jm(t,n)}catch(g){Be(a,a.return,g)}}break;case 27:n===null&&r&4&&d0(a);case 26:case 5:qi(t,a),n===null&&r&4&&ih(a),r&512&&Vi(a,a.return);break;case 12:qi(t,a);break;case 31:qi(t,a),r&4&&T0(t,a);break;case 13:qi(t,a),r&4&&A0(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=yS.bind(null,a),eM(t,a))));break;case 22:if(r=a.memoizedState!==null||En,!r){var u=n!==null&&n.memoizedState!==null||ze;n=En,c=ze,En=r,(ze=u)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),wi(t,a,r)):qi(t,a),En=n,ze=c}break;case 30:qi(t,a),r&512&&Vi(a,a.return);break;case 7:r&512&&Vi(a,a.return);default:qi(t,a)}}function ph(t,n){for(t=t.child;t!==null;)M0(t,n),t=t.sibling}function M0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=t.stateNode,u=t.memoizedProps.style,g=u!=null&&u.hasOwnProperty("display")?u.display:null;c.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(P){Be(t,t.return,P)}mh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Le=!0}catch(P){Be(t,t.return,P)}break;case 18:try{var b=t.stateNode;n?p_(b,!0):p_(t.stateNode,!1)}catch(P){Be(t,t.return,P)}break;case 22:case 23:t.memoizedState===null&&ph(t,n);break;default:ph(t,n)}}function mh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:M0(a,r);break t;case 22:a.memoizedState===null&&mh(a,r);break t;default:mh(a,r)}}t=t.sibling}}function E0(t){var n=t.alternate;n!==null&&(t.alternate=null,E0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ve(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var en=null,Qn=!1;function Ti(t,n,a){for(a=a.child;a!==null;)b0(t,n,a),a=a.sibling}function b0(t,n,a){if(Ke&&typeof Ke.onCommitFiberUnmount=="function")try{Ke.onCommitFiberUnmount(Ae,a)}catch{}switch(a.tag){case 26:ze||Nn(a,n),Ti(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!ze&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:ze||Nn(a,n),Zo(a);var r=en,c=Qn;Ja(a.type)&&(en=a.stateNode,Qn=!1),Ti(t,n,a),R_(a.stateNode,a.type,a.memoizedProps),en=r,Qn=c;break;case 5:ze||Nn(a,n),Zo(a);case 6:if(a.tag===6&&Zo(a),r=en,c=Qn,en=null,Ti(t,n,a),en=r,Qn=c,en!==null)if(Qn)try{(en.nodeType===9?en.body:en.nodeName==="HTML"?en.ownerDocument.body:en).removeChild(a.stateNode),Le=!0}catch(u){Be(a,n,u)}else try{en.removeChild(a.stateNode),Le=!0}catch(u){Be(a,n,u)}break;case 18:en!==null&&(Qn?(t=en,d_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Hs(t)):d_(en,a.stateNode));break;case 4:r=en,c=Qn,en=a.stateNode.containerInfo,Qn=!0,Ti(t,n,a),en=r,Qn=c;break;case 0:case 11:case 14:case 15:Wa(2,a,n),ze||Wa(4,a,n),Ti(t,n,a);break;case 1:ze||(Nn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&u0(a,n,r)),Ti(t,n,a);break;case 21:Ti(t,n,a);break;case 22:ze=(r=ze)||a.memoizedState!==null,Ti(t,n,a),ze=r;break;case 30:Nn(a,n),Ti(t,n,a);break;case 7:ze||Nn(a,n),Ti(t,n,a);break;default:Ti(t,n,a)}}function T0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Hs(t)}catch(a){Be(n,n.return,a)}}}function A0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Hs(t)}catch(a){Be(n,n.return,a)}}function cS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new y0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new y0),n;default:throw Error(s(435,t.tag))}}function Ac(t,n){var a=cS(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=SS.bind(null,t,r);r.then(c,c)}})}function Wn(t,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var u=r[c],g=t,b=n,P=b;t:for(;P!==null;){switch(P.tag){case 27:if(Ja(P.type)){en=P.stateNode,Qn=!1;break t}break;case 5:en=P.stateNode,Qn=!1;break t;case 3:case 4:en=P.stateNode.containerInfo,Qn=!0;break t}P=P.return}if(en===null)throw Error(s(160));b0(g,b,u),en=null,Qn=!1,g=u.alternate,g!==null&&(g.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)w0(n,t,a),n=n.sibling}var Ai=null;function w0(t,n,a){var r=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var u=0;u<r.length;u++){var g=r[u];g.ref.impl=g.nextImpl}Wn(n,t,a),Yn(t),c&4&&(Wa(3,t,t.return),jo(3,t),Wa(5,t,t.return));break;case 1:Wn(n,t,a),Yn(t),c&512&&(ze||r===null||Nn(r,r.return)),c&64&&En&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(u=Ai,Wn(n,t,a),Yn(t),c&512&&(ze||r===null||Nn(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(En)t.stateNode=u_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,c=u.ownerDocument||u;e:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[qe]||r[bt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),Ln(r,n,a),r[bt]=t,Qe(r),n=r;break t;case"link":if(u=O_("link","href",c).get(n+(a.href||""))){for(g=0;g<u.length;g++)if(r=u[g],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(g,1);break e}}r=c.createElement(n),Ln(r,n,a),c.head.appendChild(r);break;case"meta":if(u=O_("meta","content",c).get(n+(a.content||""))){for(g=0;g<u.length;g++)if(r=u[g],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(g,1);break e}}r=c.createElement(n),Ln(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[bt]=t,Qe(r),n=r}t.stateNode=n}else En||$h(u,t.type,t.stateNode);else t.stateNode=L_(u,a,t.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||ze||n.parentNode.removeChild(n)):c.count--,a===null?En||$h(u,t.type,t.stateNode):L_(u,a,t.memoizedProps)):a===null&&t.stateNode!==null&&ah(t,t.memoizedProps,r.memoizedProps);break;case 27:Wn(n,t,a),Yn(t),c&512&&(ze||r===null||Nn(r,r.return)),r!==null&&c&4&&ah(t,t.memoizedProps,r.memoizedProps);break;case 5:if(u=Wi,Wi=!1,Wn(n,t,a),Wi=u,Yn(t),c&512&&(ze||r===null||Nn(r,r.return)),t.flags&32){n=t.stateNode;try{is(n,""),Le=!0}catch(rt){Be(t,t.return,rt)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,ah(t,n,r!==null?r.memoizedProps:n)),c&1024&&(hh=!0);break;case 6:if(Wn(n,t,a),Yn(t),c&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Le=!0}catch(rt){Be(t,t.return,rt)}}break;case 3:if(Le=!1,Gc=null,u=Ai,Ai=rl(n.containerInfo),Wn(n,t,a),Ai=u,Yn(t),c&4&&r!==null&&r.memoizedState.isDehydrated)try{Hs(n.containerInfo)}catch(rt){Be(t,t.return,rt)}hh&&(hh=!1,R0(t)),Le=!1;break;case 4:c=Wi,Wi=En,r=jp(),u=Ai,Ai=rl(t.stateNode.containerInfo),Wn(n,t,a),Yn(t),Ai=u,Le&&Ko&&(bc=!0),Le=r,Wi=c;break;case 12:Wn(n,t,a),Yn(t);break;case 31:Wn(n,t,a),Yn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Ac(t,n)));break;case 13:Wn(n,t,a),Yn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Cc=k()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Ac(t,n)));break;case 22:u=t.memoizedState!==null,g=r!==null&&r.memoizedState!==null;var b=En,P=ze,j=Wi;En=b||u,Wi=j||u,ze=P||g,Wn(n,t,a),ze=P,Wi=j,En=b,Yn(t),c&8192&&(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,!u||r===null||g||En||ze||(n=g||ze,a=En,r=ze,En=u||En,ze=n,Ya(t,2),En=a,ze=r),!u&&Wi||ph(t,u)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Ac(t,a))));break;case 19:Wn(n,t,a),Yn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Ac(t,n)));break;case 30:c&512&&(ze||r===null||Nn(r,r.return)),c=jp(),u=Ko,g=(a&335544064)===a,b=t.memoizedProps,Ko=g&&la(b.default,b.update)!=="none",Wn(n,t,a),Yn(t),g&&r!==null&&Le&&(t.flags|=4),Ko=u,Le=c;break;case 21:break;case 7:c&512&&(ze||r===null||Nn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Wn(n,t,a),Yn(t)}}function Yn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(h0(r)){a=r;break}r=r.return}r=null;for(var c=t.return;c!==null;){if(nh(c)){var u=c.stateNode;r===null?r=[u]:r.push(u)}if(eh(c))break;c=c.return}var g=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var b=a.stateNode,P=rh(t);yc(t,P,b,g);break;case 5:var j=a.stateNode;a.flags&32&&(is(j,""),a.flags&=-33);var rt=rh(t);yc(t,rt,j,g);break;case 3:case 4:var pt=a.stateNode.containerInfo,W=rh(t);sh(t,W,pt,g);break;default:throw Error(s(161))}}catch(tt){Be(t,t.return,tt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function R0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;R0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Fs=!0,n.reset(),Fs=!1),t=t.sibling}}function Ms(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)C0(n,t),n=n.sibling;else x0(n)}function C0(t,n){var a=t.alternate;if(a===null)oh(t,!1);else switch(t.tag){case 3:if(dh=Yi=!1,m0(),Ms(n,t),!Yi&&!bc){if(t=ki,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var c=t[r+1];g_(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),dh=!0}ki=null;break;case 5:Ms(n,t);break;case 4:r=Yi,Yi=!1,Ms(n,t),Yi&&(bc=!0),Yi=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?oh(t,!1):Ms(n,t));break;case 30:r=Yi,c=m0(),Yi=!1,Ms(n,t),Yi&&(t.flags|=4);var u=t.memoizedProps,g=t.stateNode;n=oa(u,g),g=oa(a.memoizedProps,g);var b=la(u.default,u.update);b==="none"?n=!1:(u=a.memoizedState,a.memoizedState=null,a=t.child,Kn=0,n=fh(t,a,n,g,b,u,!0),Kn!==(u===null?0:u.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Cs(t,t.memoizedProps.onUpdate),ki=c):c!==null&&(c.push.apply(c,ki),ki=c),Yi=(t.flags&32)!==0?!0:r;break;default:Ms(n,t)}}function qi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)S0(t,n.alternate,n),n=n.sibling}function Ya(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:Wa(4,a,a.return),Ya(a,r);break;case 1:Nn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&u0(a,a.return,c),Ya(a,r);break;case 27:(r&2)!==0&&R_(a.stateNode,a.type,a.memoizedProps);case 5:Nn(a,a.return),a.tag!==5&&a.tag!==27||Zo(a),Ya(a,r);break;case 6:Zo(a);break;case 26:Nn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||ze||c.parentNode.removeChild(c),Ya(a,r);break;case 22:a.memoizedState===null&&Ya(a,r);break;case 30:Nn(a,a.return),Ya(a,r);break;case 7:Nn(a,a.return);default:Ya(a,r)}t=t.sibling}}function wi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=t,u=n,g=u.flags,b=(a&1)!==0;switch(u.tag){case 0:case 11:case 15:wi(c,u,a),jo(4,u);break;case 1:if(wi(c,u,a),r=u,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(rt){Be(r,r.return,rt)}if(r=u,c=r.updateQueue,c!==null){var P=r.stateNode;try{var j=c.shared.hiddenCallbacks;if(j!==null)for(c.shared.hiddenCallbacks=null,c=0;c<j.length;c++)Qm(j[c],P)}catch(rt){Be(r,r.return,rt)}}b&&g&64&&c0(u),Vi(u,u.return);break;case 27:(a&2)!==0&&d0(u);case 5:u.tag!==5&&u.tag!==27||f0(u),wi(c,u,a),b&&r===null&&g&4&&ih(u),Vi(u,u.return);break;case 6:f0(u);break;case 26:P=u.stateNode,u.memoizedState!==null||P===null||En||$h(rl(P.ownerDocument),u.type,P),wi(c,u,a),b&&r===null&&g&4&&ih(u),Vi(u,u.return);break;case 12:wi(c,u,a);break;case 31:wi(c,u,a),b&&g&4&&T0(c,u);break;case 13:wi(c,u,a),b&&g&4&&A0(c,u);break;case 22:u.memoizedState===null&&wi(c,u,a),Vi(u,u.return);break;case 30:wi(c,u,a),Vi(u,u.return);break;case 7:Vi(u,u.return);default:wi(c,u,a)}n=n.sibling}}function gh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Po(a))}function _h(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Po(t))}function xi(t,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)D0(t,n,a,r),n=n.sibling;else c&&v0(n)}function D0(t,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Ec(n);var u=n.flags;switch(n.tag){case 0:case 11:case 15:xi(t,n,a,r),u&2048&&jo(9,n);break;case 1:xi(t,n,a,r);break;case 3:xi(t,n,a,r),c&&dh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),u&2048&&(u=null,n.alternate!==null&&(u=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==u&&(n.refCount++,u!=null&&Po(u)));break;case 12:if(u&2048){xi(t,n,a,r),u=n.stateNode;try{var g=n.memoizedProps,b=g.id,P=g.onPostCommit;typeof P=="function"&&P(b,n.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(j){Be(n,n.return,j)}}else xi(t,n,a,r);break;case 31:xi(t,n,a,r);break;case 13:xi(t,n,a,r);break;case 23:break;case 22:g=n.stateNode,b=n.alternate,n.memoizedState!==null?(c&&b!==null&&b.memoizedState===null&&Ec(b),g._visibility&2?xi(t,n,a,r):Qo(t,n)):(c&&b!==null&&b.memoizedState!==null&&Ec(n),g._visibility&2?xi(t,n,a,r):(g._visibility|=2,Es(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),u&2048&&gh(b,n);break;case 24:xi(t,n,a,r),u&2048&&_h(n.alternate,n);break;case 30:c&&(u=n.alternate,u!==null&&(Xi(u.child,!0),Xi(n.child,!0))),xi(t,n,a,r);break;default:xi(t,n,a,r)}}function Es(t,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var u=t,g=n,b=a,P=r,j=g.flags;switch(g.tag){case 0:case 11:case 15:Es(u,g,b,P,c),jo(8,g);break;case 23:break;case 22:var rt=g.stateNode;g.memoizedState!==null?rt._visibility&2?Es(u,g,b,P,c):Qo(u,g):(rt._visibility|=2,Es(u,g,b,P,c)),c&&j&2048&&gh(g.alternate,g);break;case 24:Es(u,g,b,P,c),c&&j&2048&&_h(g.alternate,g);break;default:Es(u,g,b,P,c)}n=n.sibling}}function Qo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,c=r.flags;switch(r.tag){case 22:Qo(a,r),c&2048&&gh(r.alternate,r);break;case 24:Qo(a,r),c&2048&&_h(r.alternate,r);break;default:Qo(a,r)}n=n.sibling}}var Pr=8192;function zr(t,n,a){if(t.subtreeFlags&Pr)for(t=t.child;t!==null;)U0(t,n,a),t=t.sibling}function U0(t,n,a){switch(t.tag){case 26:zr(t,n,a),t.flags&Pr&&(t.memoizedState!==null?mM(a,Ai,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&B_(a,t)));break;case 5:zr(t,n,a),t.flags&Pr&&(t=t.stateNode,(n&335544128)===n&&B_(a,t));break;case 3:case 4:var r=Ai;Ai=rl(t.stateNode.containerInfo),zr(t,n,a),Ai=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Pr,Pr=16777216,zr(t,n,a),Pr=r):zr(t,n,a));break;case 30:if((t.flags&Pr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var c=t.stateNode;c.paired=null,ri===null&&(ri=new Map),ri.set(r,c)}zr(t,n,a);break;default:zr(t,n,a)}}function N0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Jo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];bn=r,O0(r,t)}N0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)L0(t),t=t.sibling}function L0(t){switch(t.tag){case 0:case 11:case 15:Jo(t),t.flags&2048&&Wa(9,t,t.return);break;case 3:Jo(t);break;case 12:Jo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,wc(t)):Jo(t);break;default:Jo(t)}}function wc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];bn=r,O0(r,t)}N0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Wa(8,n,n.return),wc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,wc(n));break;default:wc(n)}t=t.sibling}}function O0(t,n){for(;bn!==null;){var a=bn;switch(a.tag){case 0:case 11:case 15:Wa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Po(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,bn=r;else t:for(a=t;bn!==null;){r=bn;var c=r.sibling,u=r.return;if(E0(r),r===a){bn=null;break t}if(c!==null){c.return=u,bn=c;break t}bn=u}}}var uS={getCacheForType:function(t){var n=Cn(cn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Cn(cn).controller.signal}},fS=typeof WeakMap=="function"?WeakMap:Map,Pe=0,Ye=null,xe=null,Ee=0,Ie=0,si=null,qa=!1,bs=!1,vh=!1,_a=0,rn=0,ja=0,Ir=0,Rc=0,oi=0,Ts=0,$o=null,Jn=null,xh=!1,Cc=0,P0=0,Dc=1/0,Uc=null,Za=null,nn=0,Ri=null,Br=null,ji=0,yh=0,Sh=null,z0=null,As=null,ws=null,Rs=null,tl=0,Nc=null;function li(){return(Pe&2)!==0&&Ee!==0?Ee&-Ee:wt.T!==null?Uh():Q()}function I0(){if(oi===0)if((Ee&536870912)===0||me){var t=vr;vr<<=1,(vr&3932160)===0&&(vr=262144),oi=t}else oi=536870912;return t=Dn.current,t!==null&&(t.flags|=32),oi}function Cs(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=__(oa(t.memoizedProps,a))),ws===null&&(ws=[]),ws.push(n.bind(null,r))}}function $n(t,n,a){(t===Ye&&(Ie===2||Ie===9)||t.cancelPendingCommit!==null)&&(Ds(t,0),Ka(t,Ee,oi,!1)),xr(t,a),((Pe&2)===0||t!==Ye)&&(t===Ye&&((Pe&2)===0&&(Ir|=a),rn===4&&Ka(t,Ee,oi,!1)),Zi(t))}function B0(t,n,a){if((Pe&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Da(t,n),c=r?pS(t,n):Eh(t,n,!0),u=r;do{if(c===0){bs&&!r&&Ka(t,n,0,!1);break}else{if(a=t.current.alternate,u&&!hS(a)){c=Eh(t,n,!1),u=!1;continue}if(c===2){if(u=n,t.errorRecoveryDisabledLanes&u)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){n=g;t:{var b=t;c=$o;var P=b.current.memoizedState.isDehydrated;if(P&&(Ds(b,g).flags|=256),g=Eh(b,g,!1),g!==2&&g!==6){if(vh&&!P){b.errorRecoveryDisabledLanes|=u,Ir|=u,c=4;break t}u=Jn,Jn=c,u!==null&&(Jn===null?Jn=u:Jn.push.apply(Jn,u))}c=g}if(u=!1,c!==2)continue}}if(c===1){Ds(t,0),Ka(t,n,0,!0);break}t:{switch(r=t,u=c,u){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Ka(r,n,oi,!qa);break t;case 2:Jn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=Cc+300-k(),10<c)){if(Ka(r,n,oi,!qa),ia(r,0,!0)!==0)break t;ji=n,r.timeoutHandle=Vh(F0.bind(null,r,a,Jn,Uc,xh,n,oi,Ir,Ts,qa,u,"Throttled",-0,0),c);break t}F0(r,a,Jn,Uc,xh,n,oi,Ir,Ts,qa,u,null,-0,0)}}break}while(!0);Zi(t)}function F0(t,n,a,r,c,u,g,b,P,j,rt,pt,W,tt){t.timeoutHandle=-1;var Ct=n.subtreeFlags,Xt=(u&335544064)===u;if(pt=null,(Xt||Ct&8192||(Ct&16785408)===16785408)&&(pt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Fi},ri=null,U0(n,u,pt),Xt&&(Ct=pt,Xt=t.containerInfo,Xt=(Xt.nodeType===9?Xt:Xt.ownerDocument).__reactViewTransition,Xt!=null&&(Ct.count++,Ct.waitingForViewTransition=!0,Ct=ll.bind(Ct),Xt.finished.then(Ct,Ct))),Ct=(u&62914560)===u?Cc-k():(u&4194048)===u?P0-k():0,Ct=gM(pt,Ct),Ct!==null)){ji=u,t.cancelPendingCommit=Ct(q0.bind(null,t,n,u,a,r,c,g,b,P,j,rt,pt,null,W,tt)),Ka(t,u,g,!j);return}q0(t,n,u,a,r,c,g,b,P,j,rt,pt)}function hS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],u=c.getSnapshot;c=c.value;try{if(!ii(u(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ka(t,n,a,r){n=Mo(t,n),n&=~Rc,n&=~Ir,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var c=n;0<c;){var u=31-In(c),g=1<<u;r[u]=-1,c&=~g}a!==0&&Dl(t,a,n)}function Lc(){return(Pe&6)===0?(el(0),!1):!0}function Mh(){if(xe!==null){if(Ie===0)var t=xe.return;else t=xe,fa=Tr=null,Df(t),gs=null,Bo=0,t=xe;for(;t!==null;)l0(t.alternate,t),t=t.return;xe=null}}function Ds(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,zS(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ji=0,Mh(),Ye=t,xe=a=ca(t.current,null),Ee=n,Ie=0,si=null,qa=!1,bs=Da(t,n),vh=!1,Ts=oi=Rc=Ir=ja=rn=0,Jn=$o=null,xh=!1,_a=Mo(t,n),Gl(),a}function H0(t,n){ue=null,wt.H=hc,n===ms||n===Jl?(n=qm(),Ie=3):n===_f?(n=qm(),Ie=4):Ie=n===Wf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,si=n,xe===null&&(rn=1,dc(t,mi(n,t.current)))}function G0(){var t=Dn.current;return t===null?!0:(Ee&4194048)===Ee?Fn===null:(Ee&62914560)===Ee||(Ee&536870912)!==0?t===Fn:!1}function V0(){var t=wt.H;return wt.H=hc,t===null?hc:t}function k0(){var t=wt.A;return wt.A=uS,t}function Oc(){rn=4,qa||(Ee&4194048)!==Ee&&Dn.current!==null||(bs=!0),(ja&134217727)===0&&(Ir&134217727)===0||Ye===null||Ka(Ye,Ee,oi,!1)}function Eh(t,n,a){var r=Pe;Pe|=2;var c=V0(),u=k0();(Ye!==t||Ee!==n)&&(Uc=null,Ds(t,n)),n=!1;var g=rn;t:do try{if(Ie!==0&&xe!==null){var b=xe,P=si;switch(Ie){case 8:Mh(),g=6;break t;case 3:case 2:case 9:case 6:Dn.current===null&&(n=!0);var j=Ie;if(Ie=0,si=null,Us(t,b,P,j),a&&bs){g=0;break t}break;default:j=Ie,Ie=0,si=null,Us(t,b,P,j)}}dS(),g=rn;break}catch(rt){H0(t,rt)}while(!0);return n&&t.shellSuspendCounter++,fa=Tr=null,Pe=r,wt.H=c,wt.A=u,xe===null&&(Ye=null,Ee=0,Gl()),g}function dS(){for(;xe!==null;)X0(xe)}function pS(t,n){var a=Pe;Pe|=2;var r=V0(),c=k0();Ye!==t||Ee!==n?(Uc=null,Dc=k()+500,Ds(t,n)):bs=Da(t,n);t:do try{if(Ie!==0&&xe!==null){n=xe;var u=si;e:switch(Ie){case 1:Ie=0,si=null,Us(t,n,u,1);break;case 2:case 9:if(Wm(u)){Ie=0,si=null,W0(n);break}n=function(){Ie!==2&&Ie!==9||Ye!==t||(Ie=7),Zi(t)},u.then(n,n);break t;case 3:Ie=7;break t;case 4:Ie=5;break t;case 7:Wm(u)?(Ie=0,si=null,W0(n)):(Ie=0,si=null,Us(t,n,u,7));break;case 5:var g=null;switch(xe.tag){case 26:g=xe.memoizedState;case 5:case 27:var b=xe;if(g?z_(g):b.stateNode.complete){Ie=0,si=null;var P=b.sibling;if(P!==null)xe=P;else{var j=b.return;j!==null?(xe=j,Pc(j)):xe=null}break e}}Ie=0,si=null,Us(t,n,u,5);break;case 6:Ie=0,si=null,Us(t,n,u,6);break;case 8:Mh(),rn=6;break t;default:throw Error(s(462))}}mS();break}catch(rt){H0(t,rt)}while(!0);return fa=Tr=null,wt.H=r,wt.A=c,Pe=a,xe!==null?0:(Ye=null,Ee=0,Gl(),rn)}function mS(){for(;xe!==null&&!ce();)X0(xe)}function X0(t){var n=s0(t.alternate,t,_a);t.memoizedProps=t.pendingProps,n===null?Pc(t):xe=n}function W0(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=$g(a,n,n.pendingProps,n.type,void 0,Ee);break;case 11:n=$g(a,n,n.pendingProps,n.type.render,n.ref,Ee);break;case 5:Df(n);var r=n;r===Mn&&(me?(ql(r),r.tag===5&&r.stateNode!=null&&(je=r.stateNode)):(ql(r),me=!0));default:l0(a,n),n=xe=Om(n,_a),n=s0(a,n,_a)}t.memoizedProps=t.pendingProps,n===null?Pc(t):xe=n}function Us(t,n,a,r){fa=Tr=null,Df(n),gs=null,Bo=0;var c=n.return;try{if(nS(t,c,n,a,Ee)){rn=1,dc(t,mi(a,t.current)),xe=null;return}}catch(u){if(c!==null)throw xe=c,u;rn=1,dc(t,mi(a,t.current)),xe=null;return}n.flags&32768?(me||r===1?t=!0:bs||(Ee&536870912)!==0?t=!1:(qa=t=!0,(r===2||r===9||r===3||r===6)&&(r=Dn.current,r!==null&&r.tag===13&&(r.flags|=16384))),Y0(n,t)):Pc(n)}function Pc(t){var n=t;do{if((n.flags&32768)!==0){Y0(n,qa);return}t=n.return;var a=sS(n.alternate,n,_a);if(a!==null){xe=a;return}if(n=n.sibling,n!==null){xe=n;return}xe=n=t}while(n!==null);rn===0&&(rn=5)}function Y0(t,n){do{var a=oS(t.alternate,t);if(a!==null){a.flags&=32767,xe=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){xe=t;return}xe=t=a}while(t!==null);rn=6,xe=null}function q0(t,n,a,r,c,u,g,b,P,j,rt,pt){t.cancelPendingCommit=null;do zc();while(nn!==0);if((Pe&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===Ye&&(xe=Ye=null,Ee=0),Br=n,Ri=t,ji=a,Sh=c,z0=r,gS(t,n,a,g,b,P,pt)}}function gS(t,n,a,r,c,u,g){var b=n.lanes|n.childLanes;if(yh=b,b|=af,Ou(t,a,b,r,c,u),ws=null,(a&335544064)===a?(Rs=Xy(t),r=10262):(Rs=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,MS(Pt,function(){return wh(),null})):(t.callbackNode=null,t.callbackPriority=0),Sc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=wt.T,wt.T=null,c=Bt.p,Bt.p=2,u=Pe,Pe|=4;try{lS(t,n,a)}finally{Pe=u,Bt.p=c,wt.T=r}}nn=1,Sc?As=VS(g,t.containerInfo,Rs,bh,Th,vS,Ah,wh,_S):(bh(),Th(),Ah())}function _S(t){if(nn!==0){var n=Ri.onRecoverableError;n(t,{componentStack:null})}}function vS(){nn===3&&(nn=0,C0(Br,Ri),nn=4)}function bh(){if(nn===1){nn=0;var t=Ri,n=Br,a=ji,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=wt.T,wt.T=null;var c=Bt.p;Bt.p=2;var u=Pe;Pe|=4;try{Ko=bc=!1,w0(n,t,a),a=Fh;var g=bm(t.containerInfo),b=a.focusedElem,P=a.selectionRange;if(g!==b&&b&&b.ownerDocument&&Em(b.ownerDocument.documentElement,b)){if(P!==null&&Ju(b)){var j=P.start,rt=P.end;if(rt===void 0&&(rt=j),"selectionStart"in b)b.selectionStart=j,b.selectionEnd=Math.min(rt,b.value.length);else{var pt=b.ownerDocument||document,W=pt&&pt.defaultView||window;if(W.getSelection){var tt=W.getSelection(),Ct=b.textContent.length,Xt=Math.min(P.start,Ct),fe=P.end===void 0?Xt:Math.min(P.end,Ct);!tt.extend&&Xt>fe&&(g=fe,fe=Xt,Xt=g);var q=Mm(b,Xt),G=Mm(b,fe);if(q&&G&&(tt.rangeCount!==1||tt.anchorNode!==q.node||tt.anchorOffset!==q.offset||tt.focusNode!==G.node||tt.focusOffset!==G.offset)){var J=pt.createRange();J.setStart(q.node,q.offset),tt.removeAllRanges(),Xt>fe?(tt.addRange(J),tt.extend(G.node,G.offset)):(J.setEnd(G.node,G.offset),tt.addRange(J))}}}}for(pt=[],tt=b;tt=tt.parentNode;)tt.nodeType===1&&pt.push({element:tt,left:tt.scrollLeft,top:tt.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<pt.length;b++){var dt=pt[b];dt.element.scrollLeft=dt.left,dt.element.scrollTop=dt.top}}Fs=!!Bh,Fh=Bh=null}finally{Pe=u,Bt.p=c,wt.T=r}}t.current=n,nn=2}}function Th(){if(nn===2){nn=0;var t=Ri,n=Br,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=wt.T,wt.T=null;var r=Bt.p;Bt.p=2;var c=Pe;Pe|=4;try{S0(t,n.alternate,n)}finally{Pe=c,Bt.p=r,wt.T=a}}nn=3}}function Ah(){if(nn===4||nn===3){nn=0;var t=As;As=null,He();var n=Ri,a=Br,r=ji,c=z0,u=(r&335544064)===r?10262:10256;if((a.subtreeFlags&u)!==0||(a.flags&u)!==0?nn=5:(nn=0,Br=Ri=null,j0(n,n.pendingLanes)),u=n.pendingLanes,u===0&&(Za=null),ot(r),a=a.stateNode,Ke&&typeof Ke.onCommitFiberRoot=="function")try{Ke.onCommitFiberRoot(Ae,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=wt.T,u=Bt.p,Bt.p=2,wt.T=null;try{for(var g=n.onRecoverableError,b=0;b<c.length;b++){var P=c[b];g(P.value,{componentStack:P.stack})}}finally{wt.T=a,Bt.p=u}}if(c=ws,g=Rs,Rs=null,c!==null&&(ws=null,g===null&&(g=[]),t!==null))for(P=0;P<c.length;P++)a=(0,c[P])(g),a!==void 0&&t.finished.finally(a);(ji&3)!==0&&zc(),Zi(n),u=n.pendingLanes,(r&261930)!==0&&(u&42)!==0?n===Nc?tl++:(tl=0,Nc=n):(tl=0,Nc=null),el(0)}}function j0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Po(n)))}function zc(){return As!==null&&(As.skipTransition(),As=null),bh(),Th(),Ah(),wh()}function wh(){if(nn!==5)return!1;var t=Ri,n=yh;yh=0;var a=ot(ji),r=wt.T,c=Bt.p;try{Bt.p=32>a?32:a,wt.T=null,a=Sh,Sh=null;var u=Ri,g=ji;if(nn=0,Br=Ri=null,ji=0,(Pe&6)!==0)throw Error(s(331));var b=Pe;if(Pe|=4,L0(u.current),D0(u,u.current,g,a),Pe=b,el(0,!1),Ke&&typeof Ke.onPostCommitFiberRoot=="function")try{Ke.onPostCommitFiberRoot(Ae,u)}catch{}return!0}finally{Bt.p=c,wt.T=r,j0(t,n)}}function Z0(t,n,a){n=mi(a,n),n=Xf(t.stateNode,n,2),t=Ga(t,n,2),t!==null&&(xr(t,2),Zi(t))}function Be(t,n,a){if(t.tag===3)Z0(t,t,a);else for(;n!==null;){if(n.tag===3){Z0(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Za===null||!Za.has(r))){t=mi(a,t),a=Wg(2),r=Ga(n,a,2),r!==null&&(Yg(a,r,n,t),xr(r,2),Zi(r));break}}n=n.return}}function Rh(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new fS;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(vh=!0,c.add(a),t=xS.bind(null,t,n,a),n.then(t,t))}function xS(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ye===t&&(Ee&a)===a&&((rn===4||rn===3&&(Ee&62914560)===Ee&&300>k()-Cc)&&(Pe&2)===0?Ds(t,0):Rc|=a,Ts===Ee&&(Ts=0)),Zi(t)}function K0(t,n){n===0&&(n=Cl()),t=Mr(t,n),t!==null&&(xr(t,n),Zi(t))}function yS(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),K0(t,a)}function SS(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),K0(t,a)}function MS(t,n){return Gt(t,n)}var Ns=null,Ls=null,Ch=!1,Ic=!1,Dh=!1,Qa=0;function Zi(t){t!==Ls&&t.next===null&&(Ls===null?Ns=Ls=t:Ls=Ls.next=t),Ic=!0,Ch||(Ch=!0,bS())}function el(t,n){if(!Dh&&Ic){Dh=!0;do for(var a=!1,r=Ns;r!==null;){if(t!==0){var c=r.pendingLanes;if(c===0)var u=0;else{var g=r.suspendedLanes,b=r.pingedLanes;u=(1<<31-In(42|t)+1)-1,u&=c&~(g&~b),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,t_(r,u))}else u=Ee,u=ia(r,r===Ye?u:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(u&3)===0||Da(r,u)||(a=!0,t_(r,u));r=r.next}while(a);Dh=!1}}function ES(){Q0()}function Q0(){Ic=Ch=!1;var t=0;Qa!==0&&PS()&&(t=Qa);for(var n=k(),a=null,r=Ns;r!==null;){var c=r.next,u=J0(r,n);u===0?(r.next=null,a===null?Ns=c:a.next=c,c===null&&(Ls=a)):(a=r,(t!==0||(u&3)!==0)&&(Ic=!0)),r=c}nn!==0&&nn!==5||el(t),Qa!==0&&(Qa=0)}function J0(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,c=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var g=31-In(u),b=1<<g,P=c[g];P===-1?((b&a)===0||(b&r)!==0)&&(c[g]=Lu(b,n)):P<=n&&(t.expiredLanes|=b),u&=~b}if(n=Ye,a=Ee,a=ia(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Ie===2||Ie===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&ge(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Da(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&ge(r),ot(a)){case 2:case 8:a=xt;break;case 32:a=Pt;break;case 268435456:a=oe;break;default:a=Pt}return r=$0.bind(null,t),a=Gt(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&ge(r),t.callbackPriority=2,t.callbackNode=null,2}function $0(t,n){if(nn!==0&&nn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(zc()&&t.callbackNode!==a)return null;var r=Ee;return r=ia(t,t===Ye?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(B0(t,r,n),J0(t,k()),t.callbackNode!=null&&t.callbackNode===a?$0.bind(null,t):null)}function t_(t,n){if(zc())return null;B0(t,n,!0)}function bS(){IS(function(){(Pe&6)!==0?Gt(ft,ES):Q0()})}function Uh(){if(Qa===0){var t=Rr;t===0&&(t=_r,_r<<=1,(_r&261888)===0&&(_r=256)),Qa=t}return Qa}function e_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Ll(t)}function TS(t,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var u=e_((c[Ut]||null).action),g=r.submitter;g&&(n=(n=g[Ut]||null)?e_(n.formAction):g.getAttribute("formAction"),n!==null&&(u=n,g=null));var b=new Il("action","action",null,r,c);t.push({event:b,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Qa!==0){var P=new FormData(c,g);Ff(a,{pending:!0,data:P,method:c.method,action:u},null,P)}}else typeof u=="function"&&(b.preventDefault(),P=new FormData(c,g),Ff(a,{pending:!0,data:P,method:c.method,action:u},u,P))},currentTarget:c}]})}}for(var Nh=0;Nh<nf.length;Nh++){var Lh=nf[Nh],AS=Lh.toLowerCase(),wS=Lh[0].toUpperCase()+Lh.slice(1);bi(AS,"on"+wS)}bi(wm,"onAnimationEnd"),bi(Rm,"onAnimationIteration"),bi(Cm,"onAnimationStart"),bi("dblclick","onDoubleClick"),bi("focusin","onFocus"),bi("focusout","onBlur"),bi(zy,"onTransitionRun"),bi(Iy,"onTransitionStart"),bi(By,"onTransitionCancel"),bi(Dm,"onTransitionEnd"),mn("onMouseEnter",["mouseout","mouseover"]),mn("onMouseLeave",["mouseout","mouseover"]),mn("onPointerEnter",["pointerout","pointerover"]),mn("onPointerLeave",["pointerout","pointerover"]),ln("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ln("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ln("onBeforeInput",["compositionend","keypress","textInput","paste"]),ln("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var nl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),RS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(nl));function n_(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],c=r.event;r=r.listeners;t:{var u=void 0;if(n)for(var g=r.length-1;0<=g;g--){var b=r[g],P=b.instance,j=b.currentTarget;if(b=b.listener,P!==u&&c.isPropagationStopped())break t;u=b,c.currentTarget=j;try{u(c)}catch(rt){Hl(rt)}c.currentTarget=null,u=P}else for(g=0;g<r.length;g++){if(b=r[g],P=b.instance,j=b.currentTarget,b=b.listener,P!==u&&c.isPropagationStopped())break t;u=b,c.currentTarget=j;try{u(c)}catch(rt){Hl(rt)}c.currentTarget=null,u=P}}}}function ye(t,n){var a=n[ie];a===void 0&&(a=n[ie]=new Set);var r=t+"__bubble";a.has(r)||(i_(n,t,2,!1),a.add(r))}function Oh(t,n,a){var r=0;n&&(r|=4),i_(a,t,r,n)}var Bc="_reactListening"+Math.random().toString(36).slice(2);function Ph(t){if(!t[Bc]){t[Bc]=!0,Ua.forEach(function(a){a!=="selectionchange"&&(RS.has(a)||Oh(a,!1,t),Oh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Bc]||(n[Bc]=!0,Oh("selectionchange",!1,n))}}function i_(t,n,a,r){switch(Y_(n)){case 2:var c=yM;break;case 8:c=SM;break;default:c=ed}a=c.bind(null,n,a,t),c=void 0,!Vu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function zh(t,n,a,r,c){var u=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var g=r.tag;if(g===3||g===4){var b=r.stateNode.containerInfo;if(b===c)break;if(g===4)for(g=r.return;g!==null;){var P=g.tag;if((P===3||P===4)&&g.stateNode.containerInfo===c)return;g=g.return}for(;b!==null;){if(g=jt(b),g===null)return;if(P=g.tag,P===5||P===6||P===26||P===27){r=u=g;continue t}b=b.parentNode}}r=r.return}im(function(){var j=u,rt=Hu(a),pt=[];t:{var W=Um.get(t);if(W!==void 0){var tt=Il,Ct=t;switch(t){case"keypress":if(Pl(a)===0)break t;case"keydown":case"keyup":tt=hy;break;case"focusin":Ct="focus",tt=Yu;break;case"focusout":Ct="blur",tt=Yu;break;case"beforeblur":case"afterblur":tt=Yu;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":tt=sm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":tt=ty;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":tt=_y;break;case wm:case Rm:case Cm:tt=iy;break;case Dm:tt=xy;break;case"scroll":case"scrollend":tt=Jx;break;case"wheel":tt=Sy;break;case"copy":case"cut":case"paste":tt=ry;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":tt=lm;break;case"submit":tt=my;break;case"toggle":case"beforetoggle":tt=Ey}var Xt=(n&4)!==0,fe=!Xt&&(t==="scroll"||t==="scrollend"),q=Xt?W!==null?W+"Capture":null:W;Xt=[];for(var G=j,J;G!==null;){var dt=G;if(J=dt.stateNode,dt=dt.tag,dt!==5&&dt!==26&&dt!==27||J===null||q===null||(dt=bo(G,q),dt!=null&&Xt.push(il(G,dt,J))),fe)break;G=G.return}0<Xt.length&&(W=new tt(W,Ct,null,a,rt),pt.push({event:W,listeners:Xt}))}}if((n&7)===0){t:{if(tt=t==="mouseover"||t==="pointerover",W=t==="mouseout"||t==="pointerout",tt&&a!==Fu&&(Ct=a.relatedTarget||a.fromElement)&&(jt(Ct)||Ct[$t]))break t;(W||tt)&&(Ct=rt.window===rt?rt:(tt=rt.ownerDocument)?tt.defaultView||tt.parentWindow:window,W?(tt=a.relatedTarget||a.toElement,W=j,tt=tt?jt(tt):null,tt!==null&&(fe=f(tt),Xt=tt.tag,tt!==fe||Xt!==5&&Xt!==27&&Xt!==6)&&(tt=null)):(W=null,tt=j),W!==tt&&(Xt=sm,dt="onMouseLeave",q="onMouseEnter",G="mouse",(t==="pointerout"||t==="pointerover")&&(Xt=lm,dt="onPointerLeave",q="onPointerEnter",G="pointer"),fe=W==null?Ct:Me(W),J=tt==null?Ct:Me(tt),Ct=new Xt(dt,G+"leave",W,a,rt),Ct.target=fe,Ct.relatedTarget=J,dt=null,jt(rt)===j&&(Xt=new Xt(q,G+"enter",tt,a,rt),Xt.target=J,Xt.relatedTarget=fe,dt=Xt),fe=dt,Xt=W&&tt?H(W,tt,CS):null,W!==null&&a_(pt,Ct,W,Xt,!1),tt!==null&&fe!==null&&a_(pt,fe,tt,Xt,!0)))}t:{if(W=j?Me(j):window,tt=W.nodeName&&W.nodeName.toLowerCase(),tt==="select"||tt==="input"&&W.type==="file")var Ht=gm;else if(pm(W))if(_m)Ht=Ly;else{Ht=Uy;var be=Dy}else tt=W.nodeName,!tt||tt.toLowerCase()!=="input"||W.type!=="checkbox"&&W.type!=="radio"?j&&Bu(j.elementType)&&(Ht=gm):Ht=Ny;if(Ht&&(Ht=Ht(t,j))){mm(pt,Ht,a,rt);break t}be&&be(t,W,j)}switch(be=j?Me(j):window,t){case"focusin":(pm(be)||be.contentEditable==="true")&&(os=be,$u=j,No=null);break;case"focusout":No=$u=os=null;break;case"mousedown":tf=!0;break;case"contextmenu":case"mouseup":case"dragend":tf=!1,Tm(pt,a,rt);break;case"selectionchange":if(Py)break;case"keydown":case"keyup":Tm(pt,a,rt)}var Zt;if(ju)t:{switch(t){case"compositionstart":var ee="onCompositionStart";break t;case"compositionend":ee="onCompositionEnd";break t;case"compositionupdate":ee="onCompositionUpdate";break t}ee=void 0}else ss?hm(t,a)&&(ee="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ee="onCompositionStart");ee&&(cm&&a.locale!=="ko"&&(ss||ee!=="onCompositionStart"?ee==="onCompositionEnd"&&ss&&(Zt=am()):(Na=rt,ku="value"in Na?Na.value:Na.textContent,ss=!0)),be=Fc(j,ee),0<be.length&&(ee=new om(ee,t,null,a,rt),pt.push({event:ee,listeners:be}),Zt?ee.data=Zt:(Zt=dm(a),Zt!==null&&(ee.data=Zt)))),(Zt=Ty?Ay(t,a):wy(t,a))&&(ee=Fc(j,"onBeforeInput"),0<ee.length&&(be=new om("onBeforeInput","beforeinput",null,a,rt),pt.push({event:be,listeners:ee}),be.data=Zt)),TS(pt,t,j,a,rt)}n_(pt,n)})}function il(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Fc(t,n){for(var a=n+"Capture",r=[];t!==null;){var c=t,u=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||u===null||(c=bo(t,a),c!=null&&r.unshift(il(t,c,u)),c=bo(t,n),c!=null&&r.push(il(t,c,u))),t.tag===3)return r;t=t.return}return[]}function CS(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function a_(t,n,a,r,c){for(var u=n._reactName,g=[];a!==null&&a!==r;){var b=a,P=b.alternate,j=b.stateNode;if(b=b.tag,P!==null&&P===r)break;b!==5&&b!==26&&b!==27||j===null||(P=j,c?(j=bo(a,u),j!=null&&g.unshift(il(a,j,P))):c||(j=bo(a,u),j!=null&&g.push(il(a,j,P)))),a=a.return}g.length!==0&&t.push({event:n,listeners:g})}var DS=/\r\n?/g,US=/\u0000|\uFFFD/g;function r_(t){return(typeof t=="string"?t:""+t).replace(DS,`
`).replace(US,"")}function s_(t,n){return n=r_(n),r_(t)===n}function Fe(t,n,a,r,c,u){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||is(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&is(t,""+r);else return;break;case"className":Nl(t,"class",r);break;case"tabIndex":Nl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Nl(t,a,r);break;case"style":em(t,r,u);return;case"data":if(n!=="object"){Nl(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Ll(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(a==="formAction"?(n!=="input"&&Fe(t,n,"name",c.name,c,null),Fe(t,n,"formEncType",c.formEncType,c,null),Fe(t,n,"formMethod",c.formMethod,c,null),Fe(t,n,"formTarget",c.formTarget,c,null)):(Fe(t,n,"encType",c.encType,c,null),Fe(t,n,"method",c.method,c,null),Fe(t,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Ll(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Fi);return;case"onScroll":r!=null&&ye("scroll",t);return;case"onScrollEnd":r!=null&&ye("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(u!=null?u.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Ll(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":ye("beforetoggle",t),ye("toggle",t),Ul(t,"popover",r);break;case"xlinkActuate":ra(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ra(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ra(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ra(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ra(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ra(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ra(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ra(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ra(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Ul(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Kx.get(a)||a,Ul(t,a,r);else return}Le=!0}function Ih(t,n,a,r,c,u){switch(a){case"style":em(t,r,u);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(u!=null?u.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")is(t,r);else if(typeof r=="number"||typeof r=="bigint")is(t,""+r);else return;break;case"onScroll":r!=null&&ye("scroll",t);return;case"onScrollEnd":r!=null&&ye("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Fi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!We.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),u=a.slice(2,c?a.length-7:void 0),n=t[Ut]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(u,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(u,r,c);break t}Le=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):Ul(t,a,r)}return}Le=!0}function Ln(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ye("error",t),ye("load",t);var r=!1,c=!1,u;for(u in a)if(a.hasOwnProperty(u)){var g=a[u];if(g!=null)switch(u){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Fe(t,n,u,g,a,null)}}c&&Fe(t,n,"srcSet",a.srcSet,a,null),r&&Fe(t,n,"src",a.src,a,null);return;case"input":ye("invalid",t);var b=u=g=c=null,P=null,j=null;for(r in a)if(a.hasOwnProperty(r)){var rt=a[r];if(rt!=null)switch(r){case"name":c=rt;break;case"type":g=rt;break;case"checked":P=rt;break;case"defaultChecked":j=rt;break;case"value":u=rt;break;case"defaultValue":b=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(s(137,n));break;default:Fe(t,n,r,rt,a,null)}}Qp(t,u,b,P,j,g,c,!1);return;case"select":ye("invalid",t),r=g=u=null;for(c in a)if(a.hasOwnProperty(c)&&(b=a[c],b!=null))switch(c){case"value":u=b;break;case"defaultValue":g=b;break;case"multiple":r=b;default:Fe(t,n,c,b,a,null)}n=u,a=g,t.multiple=!!r,n!=null?ns(t,!!r,n,!1):a!=null&&ns(t,!!r,a,!0);return;case"textarea":ye("invalid",t),u=c=r=null;for(g in a)if(a.hasOwnProperty(g)&&(b=a[g],b!=null))switch(g){case"value":r=b;break;case"defaultValue":c=b;break;case"children":u=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(s(91));break;default:Fe(t,n,g,b,a,null)}$p(t,r,c,u);return;case"option":for(P in a)if(a.hasOwnProperty(P)&&(r=a[P],r!=null))switch(P){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Fe(t,n,P,r,a,null)}return;case"dialog":ye("beforetoggle",t),ye("toggle",t),ye("cancel",t),ye("close",t);break;case"iframe":case"object":ye("load",t);break;case"video":case"audio":for(r=0;r<nl.length;r++)ye(nl[r],t);break;case"image":ye("error",t),ye("load",t);break;case"details":ye("toggle",t);break;case"embed":case"source":case"link":ye("error",t),ye("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(j in a)if(a.hasOwnProperty(j)&&(r=a[j],r!=null))switch(j){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Fe(t,n,j,r,a,null)}return;default:if(Bu(n)){for(rt in a)a.hasOwnProperty(rt)&&(r=a[rt],r!==void 0&&Ih(t,n,rt,r,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(r=a[b],r!=null&&Fe(t,n,b,r,a,null))}var NS={};function LS(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,u=null,g=null,b=null,P=null,j=null,rt=null;for(tt in a){var pt=a[tt];if(a.hasOwnProperty(tt)&&pt!=null)switch(tt){case"checked":break;case"value":break;case"defaultValue":P=pt;default:r.hasOwnProperty(tt)||Fe(t,n,tt,null,r,pt)}}for(var W in r){var tt=r[W];if(pt=a[W],r.hasOwnProperty(W)&&(tt!=null||pt!=null))switch(W){case"type":tt!==pt&&(Le=!0),u=tt;break;case"name":tt!==pt&&(Le=!0),c=tt;break;case"checked":tt!==pt&&(Le=!0),j=tt;break;case"defaultChecked":tt!==pt&&(Le=!0),rt=tt;break;case"value":tt!==pt&&(Le=!0),g=tt;break;case"defaultValue":tt!==pt&&(Le=!0),b=tt;break;case"children":case"dangerouslySetInnerHTML":if(tt!=null)throw Error(s(137,n));break;default:tt!==pt&&Fe(t,n,W,tt,r,pt)}}zu(t,g,b,P,j,rt,u,c);return;case"select":tt=g=b=W=null;for(u in a)if(P=a[u],a.hasOwnProperty(u)&&P!=null)switch(u){case"value":break;case"multiple":tt=P;default:r.hasOwnProperty(u)||Fe(t,n,u,null,r,P)}for(c in r)if(u=r[c],P=a[c],r.hasOwnProperty(c)&&(u!=null||P!=null))switch(c){case"value":u!==P&&(Le=!0),W=u;break;case"defaultValue":u!==P&&(Le=!0),b=u;break;case"multiple":u!==P&&(Le=!0),g=u;default:u!==P&&Fe(t,n,c,u,r,P)}n=b,a=g,r=tt,W!=null?ns(t,!!a,W,!1):!!r!=!!a&&(n!=null?ns(t,!!a,n,!0):ns(t,!!a,a?[]:"",!1));return;case"textarea":tt=W=null;for(b in a)if(c=a[b],a.hasOwnProperty(b)&&c!=null&&!r.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:Fe(t,n,b,null,r,c)}for(g in r)if(c=r[g],u=a[g],r.hasOwnProperty(g)&&(c!=null||u!=null))switch(g){case"value":c!==u&&(Le=!0),W=c;break;case"defaultValue":c!==u&&(Le=!0),tt=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==u&&Fe(t,n,g,c,r,u)}Jp(t,W,tt);return;case"option":for(var Ct in a)if(W=a[Ct],a.hasOwnProperty(Ct)&&W!=null&&!r.hasOwnProperty(Ct))switch(Ct){case"selected":t.selected=!1;break;default:Fe(t,n,Ct,null,r,W)}for(P in r)if(W=r[P],tt=a[P],r.hasOwnProperty(P)&&W!==tt&&(W!=null||tt!=null))switch(P){case"selected":W!==tt&&(Le=!0),t.selected=W&&typeof W!="function"&&typeof W!="symbol";break;default:Fe(t,n,P,W,r,tt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Xt in a)W=a[Xt],a.hasOwnProperty(Xt)&&W!=null&&!r.hasOwnProperty(Xt)&&Fe(t,n,Xt,null,r,W);for(j in r)if(W=r[j],tt=a[j],r.hasOwnProperty(j)&&W!==tt&&(W!=null||tt!=null))switch(j){case"children":case"dangerouslySetInnerHTML":if(W!=null)throw Error(s(137,n));break;default:Fe(t,n,j,W,r,tt)}return;default:if(Bu(n)){for(var fe in a)W=a[fe],a.hasOwnProperty(fe)&&W!==void 0&&!r.hasOwnProperty(fe)&&Ih(t,n,fe,void 0,r,W);for(rt in r)W=r[rt],tt=a[rt],!r.hasOwnProperty(rt)||W===tt||W===void 0&&tt===void 0||Ih(t,n,rt,W,r,tt);return}}for(var q in a)W=a[q],a.hasOwnProperty(q)&&W!=null&&!r.hasOwnProperty(q)&&Fe(t,n,q,null,r,W);for(pt in r)W=r[pt],tt=a[pt],!r.hasOwnProperty(pt)||W===tt||W==null&&tt==null||Fe(t,n,pt,W,r,tt)}function o_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function OS(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],u=c.transferSize,g=c.initiatorType,b=c.duration;if(u&&b&&o_(g)){for(g=0,b=c.responseEnd,r+=1;r<a.length;r++){var P=a[r],j=P.startTime;if(j>b)break;var rt=P.transferSize,pt=P.initiatorType;rt&&o_(pt)&&(P=P.responseEnd,g+=rt*(P<b?1:(b-j)/(P-j)))}if(--r,n+=8*(u+g)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Bh=null,Fh=null;function al(t){return t.nodeType===9?t:t.ownerDocument}function l_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function c_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function u_(t,n,a,r){return a=al(a).createElement(t),a[bt]=r,a[Ut]=n,Ln(a,t,n),Qe(a),a}function Hh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Gh=null;function PS(){var t=window.event;return t&&t.type==="popstate"?t===Gh?!1:(Gh=t,!0):(Gh=null,!1)}var Vh=typeof setTimeout=="function"?setTimeout:void 0,zS=typeof clearTimeout=="function"?clearTimeout:void 0,f_=typeof Promise=="function"?Promise:void 0,h_=typeof requestAnimationFrame=="function"?requestAnimationFrame:Vh,IS=typeof queueMicrotask=="function"?queueMicrotask:typeof f_<"u"?function(t){return f_.resolve(null).then(t).catch(BS)}:Vh;function BS(t){setTimeout(function(){throw t})}function Ja(t){return t==="head"}function d_(t,n){var a=n,r=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(c),Hs(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")Kh(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Kh(a);for(var u=a.firstChild;u;){var g=u.nextSibling,b=u.nodeName;u[qe]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=g}}else a==="body"&&Kh(t.ownerDocument.body);a=c}while(a);Hs(n)}function p_(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function m_(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var u=n[c];0<u.width&&0<u.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function g_(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function FS(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function kh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return FS(n,a,t)}function HS(t){return t.documentElement.clientHeight}function GS(t){this.addEventListener("load",t),this.addEventListener("error",t)}function VS(t,n,a,r,c,u,g,b,P){var j=n.nodeType===9?n:n.ownerDocument;try{var rt=j.startViewTransition({update:function(){var W=j.defaultView,tt=W.navigation&&W.navigation.transition,Ct=j.fonts.status;r();var Xt=[];if(Ct==="loaded"&&(HS(j),j.fonts.status==="loading"&&Xt.push(j.fonts.ready)),Ct=Xt.length,t!==null)for(var fe=t.suspenseyImages,q=0,G=0;G<fe.length;G++){var J=fe[G];if(!J.complete){var dt=J.getBoundingClientRect();if(0<dt.bottom&&0<dt.right&&dt.top<W.innerHeight&&dt.left<W.innerWidth){if(q+=I_(J),q>Vc){Xt.length=Ct;break}J=new Promise(GS.bind(J)),Xt.push(J)}}}if(0<Xt.length)return W=Promise.race([Promise.all(Xt),new Promise(function(Ht){return setTimeout(Ht,500)})]).then(c,c),(tt?Promise.allSettled([tt.finished,W]):W).then(u,u);if(c(),tt)return tt.finished.then(u,u);u()},types:a});j.__reactViewTransition=rt;var pt=[];return rt.ready.then(function(){for(var W=j.documentElement.getAnimations({subtree:!0}),tt=0;tt<W.length;tt++){var Ct=W[tt],Xt=Ct.effect,fe=Xt.pseudoElement;if(fe!=null&&fe.startsWith("::view-transition")){pt.push(Ct),Ct=Xt.getKeyframes();for(var q=fe=void 0,G=!0,J=0;J<Ct.length;J++){var dt=Ct[J],Ht=dt.width;if(fe===void 0)fe=Ht;else if(fe!==Ht){G=!1;break}if(Ht=dt.height,q===void 0)q=Ht;else if(q!==Ht){G=!1;break}delete dt.width,delete dt.height,dt.transform==="none"&&delete dt.transform}G&&fe!==void 0&&q!==void 0&&(Xt.setKeyframes(Ct),G=getComputedStyle(Xt.target,Xt.pseudoElement),G.width!==fe||G.height!==q)&&(G=Ct[0],G.width=fe,G.height=q,G=Ct[Ct.length-1],G.width=fe,G.height=q,Xt.setKeyframes(Ct))}}g()},function(W){j.__reactViewTransition===rt&&(j.__reactViewTransition=null);try{if(typeof W=="object"&&W!==null)switch(W.name){case"InvalidStateError":(W.message==="View transition was skipped because document visibility state is hidden."||W.message==="Skipping view transition because document visibility state has become hidden."||W.message==="Skipping view transition because viewport size changed."||W.message==="Transition was aborted because of invalid state")&&(W=null)}W!==null&&P(W)}finally{r(),c(),g()}}),rt.finished.finally(function(){for(var W=0;W<pt.length;W++)pt[W].cancel();j.__reactViewTransition===rt&&(j.__reactViewTransition=null),b()}),rt}catch{return r(),c(),g(),null}}function Fr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Fr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:O({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Fr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var u=a[c].effect;u!==null&&u.target===t&&u.pseudoElement===n&&r.push(a[c])}return r},Fr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function __(t){return{name:t,group:new Fr("group",t),imagePair:new Fr("image-pair",t),old:new Fr("old",t),new:new Fr("new",t)}}function ci(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ci.prototype.addEventListener=function(t,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(x_(u,t,n,a)===-1){var g=this,b=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(b=function(P){g.removeEventListener(t,n,a),typeof n=="function"?n.call(this,P):n.handleEvent(P)}),r!==null&&(c=g.removeEventListener.bind(g,t,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=Os(a),u.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:b,cleanup:c}),p(this._fragmentFiber.child,!1,kS,t,b,r)}this._eventListeners=u}};function kS(t,n,a,r){return S(t).addEventListener(n,a,r),!1}ci.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=x_(r,t,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var u=c.cleanup;c=Os(c.optionsOrUseCapture),p(this._fragmentFiber.child,!1,XS,t,a,c),r.splice(n,1),u!==null&&u()}};function XS(t,n,a,r){return S(t).removeEventListener(n,a,r),!1}function Os(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function v_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function x_(t,n,a,r){if(t.length===0)return-1;r=v_(r);for(var c=0;c<t.length;c++){var u=t[c];if(u.type===n&&u.listener===a&&v_(u.optionsOrUseCapture)===r)return c}return-1}ci.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=S(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var u=a[c];r.addEventListener(u.type,u.attachedListener,Os(u.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(c=0;c<a.length;c++)u=a[c],r.removeEventListener(u.type,u.attachedListener,Os(u.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},ci.prototype.focus=function(t){p(this._fragmentFiber.child,!0,y_,t,void 0,void 0)};function y_(t,n){return t.tag===6?!1:(t=S(t),nM(t,n))}ci.prototype.focusLast=function(t){var n=[];p(this._fragmentFiber.child,!0,Xh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!y_(n[a],t);a--);};function Xh(t,n){return n.push(t),!1}ci.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=S(t),t=al(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,WS,t,void 0,void 0))};function WS(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ci.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,YS,t,void 0,void 0)};function YS(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}ci.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),p(this._fragmentFiber.child,!1,qS,t,void 0,void 0);for(var a=n=0;a<Ci.length;a++){var r=Ci[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Ci[n++]=r}Ci.length=n}};function qS(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var Ci=[],Wh=!1;function jS(t,n,a){Ci.push({fragmentInstance:t,observer:n,instance:a}),Wh||(Wh=!0,iM(function(){Wh=!1;var r=Ci;Ci=[];for(var c=0;c<r.length;c++){var u=r[c];u.observer.unobserve(u.instance)}}))}ci.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,ZS,t,void 0,void 0),t};function ZS(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}ci.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},ci.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];p(this._fragmentFiber.child,!1,Xh,a,void 0,void 0);var r=S(n);if(a.length===0){if(a=r,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=S(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(a[0]),c=S(a[a.length-1]);var u=M(this._fragmentFiber)?n.parentElement:r;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=n.compareDocumentPosition(t),b=c.compareDocumentPosition(t),P=g&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=r&&u&&g&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||u&&c===t||P||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!u&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||KS(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function KS(t,n,a,r,c){var u=jt(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!u)t:{for(;u!==null;){if(u.tag===7&&(u===n||u.alternate===n)){a=!0;break t}u=u.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=c.ownerDocument,c===u||c===u.documentElement||c===u.body;t:{for(u=n,n=x(n);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==n&&u.alternate!==n)){u=!0;break t}u=u.return}u=!1}return u}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!u)&&!(n=u===a)&&(n=H(a,u,X),n===null?n=!1:(p(n,!0,L,u,a),u=y,y=null,n=u!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!u)&&!(n=u===r)&&(n=H(r,u,X),n===null?n=!1:(p(n,!0,U,u,r),u=y,I=y=null,n=u!==null)),n):!1}function S_(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ci.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];p(this._fragmentFiber.child,!1,Xh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=E(this._fragmentFiber);if(r=a?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=S(r),S_(t,a);return}if(r=S(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=S(c),S_(c,a)):S(c).scrollIntoView(t),r+=a?-1:1}};function QS(t,n){return t=S(t),M_(t,n),!1}function M_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function E_(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.addEventListener(c.type,c.attachedListener,Os(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){for(var g=0,b=0;b<Ci.length;b++){var P=Ci[b];(P.fragmentInstance!==n||P.observer!==u||P.instance!==t)&&(Ci[g++]=P)}Ci.length=g,u.observe(t)}),M_(t,n))}function JS(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.removeEventListener(c.type,c.attachedListener,Os(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){typeof u.rootMargin=="string"?jS(n,u,t):u.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Yh(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Yh(a),ve(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function $S(t,n,a,r){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[qe])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var u=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=yi(t.nextSibling),t===null)break}return null}function tM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=yi(t.nextSibling),t===null))return null;return t}function b_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=yi(t.nextSibling),t===null))return null;return t}function qh(t){return t.data==="$?"||t.data==="$~"}function jh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function eM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function yi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Zh=null;function T_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return yi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function A_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function nM(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function iM(t){h_(function(){h_(function(n){return t(n)})})}function w_(t,n,a){switch(n=al(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function R_(t,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&Fe(t,n,r,null,NS,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Fi&&(t.onclick=null),ve(t)}function Kh(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ve(t)}var Si=new Map,C_=new Set;function rl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var va=Bt.d;Bt.d={f:aM,r:rM,D:sM,C:oM,L:lM,m:cM,X:fM,S:uM,M:hM};function aM(){var t=va.f(),n=Lc();return t||n}function rM(t){var n=tn(t);n!==null&&n.tag===5&&n.type==="form"?Ug(n):va.r(t)}var Ps=typeof document>"u"?null:document;function D_(t,n,a){var r=Ps;if(r&&typeof n=="string"&&n){var c=di(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),C_.has(c)||(C_.add(c),t={rel:t,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),Ln(n,"link",t),Qe(n),r.head.appendChild(n)))}}function sM(t){va.D(t),D_("dns-prefetch",t,null)}function oM(t,n){va.C(t,n),D_("preconnect",t,n)}function lM(t,n,a){va.L(t,n,a);var r=Ps;if(r&&t&&n){var c='link[rel="preload"][as="'+di(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+di(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+di(a.imageSizes)+'"]')):c+='[href="'+di(t)+'"]';var u=c;switch(n){case"style":u=zs(t);break;case"script":u=Is(t)}if(!(Si.has(u)||(t=O({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Si.set(u,t),r.querySelector(c)!==null||n==="style"&&r.querySelector(sl(u))||n==="script"&&r.querySelector(ol(u))))){var g=r.createElement("link");Ln(g,"link",t),n==="style"&&(g[Xe]=!0,g.onload=g.onerror=function(){Bn(g)}),Qe(g),r.head.appendChild(g)}}}function cM(t,n){va.m(t,n);var a=Ps;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+di(r)+'"][href="'+di(t)+'"]',u=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Is(t)}if(!Si.has(u)&&(t=O({rel:"modulepreload",href:t},n),Si.set(u,t),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(ol(u)))return}r=a.createElement("link"),Ln(r,"link",t),Qe(r),a.head.appendChild(r)}}}function uM(t,n,a){va.S(t,n,a);var r=Ps;if(r&&t){var c=Sn(r).hoistableStyles,u=zs(t);n=n||"default";var g=c.get(u);if(!g){var b={loading:0,preload:null};if(g=r.querySelector(sl(u)))b.loading=5;else{t=O({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Si.get(u))&&Qh(t,a);var P=g=r.createElement("link");Qe(P),Ln(P,"link",t),P._p=new Promise(function(j,rt){P.onload=j,P.onerror=rt}),P.addEventListener("load",function(){b.loading|=1}),P.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Hc(g,n,r)}g={type:"stylesheet",instance:g,count:1,state:b},c.set(u,g)}}}function fM(t,n){va.X(t,n);var a=Ps;if(a&&t){var r=Sn(a).hoistableScripts,c=Is(t),u=r.get(c);u||(u=a.querySelector(ol(c)),u||(t=O({src:t,async:!0},n),(n=Si.get(c))&&Jh(t,n),u=a.createElement("script"),Qe(u),Ln(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(c,u))}}function hM(t,n){va.M(t,n);var a=Ps;if(a&&t){var r=Sn(a).hoistableScripts,c=Is(t),u=r.get(c);u||(u=a.querySelector(ol(c)),u||(t=O({src:t,async:!0,type:"module"},n),(n=Si.get(c))&&Jh(t,n),u=a.createElement("script"),Qe(u),Ln(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(c,u))}}function U_(t,n,a,r){var c=(c=N.current)?rl(c):null;if(!c)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=zs(a.href),n=Sn(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=zs(a.href);var u=Sn(c).hoistableStyles,g=u.get(t);if(g||(c=c.ownerDocument||c,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,g),(u=c.querySelector(sl(t)))?u._p||(g.instance=u,g.state.loading=5):(u=Si.get(t),u||(u={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Si.set(t,u)),dM(c,t,u,g.state))),n&&r===null)throw Error(s(528,""));return g}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Is(a),n=Sn(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function zs(t){return'href="'+di(t)+'"'}function sl(t){return'link[rel="stylesheet"]['+t+"]"}function N_(t){return O({},t,{"data-precedence":t.precedence,precedence:null})}function dM(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Xe]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Xe]=!0,n.onload=n.onerror=Bn.bind(null,n),Ln(n,"link",a),Qe(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Is(t){return'[src="'+di(t)+'"]'}function ol(t){return"script[async]"+t}function L_(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+di(a.href)+'"]');if(r)return n.instance=r,Qe(r),r;var c=O({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Qe(r),Ln(r,"style",c),Hc(r,a.precedence,t),n.instance=r;case"stylesheet":c=zs(a.href);var u=t.querySelector(sl(c));if(u)return n.state.loading|=4,n.instance=u,Qe(u),u;r=N_(a),(c=Si.get(c))&&Qh(r,c),u=(t.ownerDocument||t).createElement("link"),Qe(u);var g=u;return g._p=new Promise(function(b,P){g.onload=b,g.onerror=P}),Ln(u,"link",r),n.state.loading|=4,Hc(u,a.precedence,t),n.instance=u;case"script":return u=Is(a.src),(c=t.querySelector(ol(u)))?(n.instance=c,Qe(c),c):(r=a,(c=Si.get(u))&&(r=O({},a),Jh(r,c)),t=t.ownerDocument||t,c=t.createElement("script"),Qe(c),Ln(c,"link",r),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Hc(r,a.precedence,t));return n.instance}function Hc(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,u=c,g=0;g<r.length;g++){var b=r[g];if(b.dataset.precedence===n)u=b;else if(u!==c)break}u?u.parentNode.insertBefore(t,u.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Qh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Jh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Gc=null;function O_(t,n,a){if(Gc===null){var r=new Map,c=Gc=new Map;c.set(a,r)}else c=Gc,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var u=a[c];if(!(u[qe]||u[bt]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var g=u.getAttribute(n)||"";g=t+g;var b=r.get(g);b?b.push(u):r.set(g,[u])}}return r}function $h(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function pM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function P_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function z_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function I_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function B_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=I_(n),t.suspenseyImages.push(n)),t=_M.bind(t),n.decode().then(t,t))}function mM(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=zs(r.href),u=n.querySelector(sl(c));if(u){n=u._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=ll.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=u,Qe(u);return}u=n.ownerDocument||n,r=N_(r),(c=Si.get(c))&&Qh(r,c),u=u.createElement("link"),Qe(u);var g=u;g._p=new Promise(function(b,P){g.onload=b,g.onerror=P}),Ln(u,"link",r),a.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=ll.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Vc=0;function gM(t,n){return t.stylesheets&&t.count===0&&Xc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&Xc(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+n);0<t.imgBytes&&Vc===0&&(Vc=62500*OS());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Xc(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>Vc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function F_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Xc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function ll(){this.count--,F_(this)}function _M(){this.imgCount--,F_(this)}var kc=null;function Xc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,kc=new Map,n.forEach(vM,t),kc=null,ll.call(t))}function vM(t,n){if(!(n.state.loading&4)){var a=kc.get(t);if(a)var r=a.get(null);else{a=new Map,kc.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<c.length;u++){var g=c[u];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(a.set(g.dataset.precedence,g),r=g)}r&&a.set(null,r)}c=n.instance,g=c.getAttribute("data-precedence"),u=a.get(g)||r,u===r&&a.set(null,c),a.set(g,c),this.count++,r=ll.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),u?u.parentNode.insertBefore(c,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var Bs={$$typeof:lt,Provider:null,Consumer:null,_currentValue:se,_currentValue2:se,_threadCount:0};function xM(t,n,a,r,c,u,g,b,P){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Eo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Eo(0),this.hiddenUpdates=Eo(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=u,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=P,this.transitionTypes=null,this.incompleteTransitions=new Map}function H_(t,n,a,r,c,u,g,b,P,j,rt,pt){return t=new xM(t,n,a,g,P,j,rt,pt,b),n=1,u===!0&&(n|=24),u=Zn(3,null,null,n),t.current=u,u.stateNode=t,n=pf(),n.refCount++,t.pooledCache=n,n.refCount++,u.memoizedState={element:r,isDehydrated:a,cache:n},vf(u),t}function G_(t){return t?(t=us,t):us}function V_(t,n,a,r,c,u){c=G_(c),r.context===null?r.context=c:r.pendingContext=c,r=Ha(n),r.payload={element:a},u=u===void 0?null:u,u!==null&&(r.callback=u),a=Ga(t,r,n),a!==null&&($n(a,t,n),Fo(a,t,n))}function k_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function td(t,n){k_(t,n),(t=t.alternate)&&k_(t,n)}function X_(t){if(t.tag===13||t.tag===31){var n=Mr(t,67108864);n!==null&&$n(n,t,67108864),td(t,67108864)}}function W_(t){if(t.tag===13||t.tag===31){var n=li();n=st(n);var a=Mr(t,n);a!==null&&$n(a,t,n),td(t,n)}}var Fs=!0;function yM(t,n,a,r){var c=wt.T;wt.T=null;var u=Bt.p;try{Bt.p=2,ed(t,n,a,r)}finally{Bt.p=u,wt.T=c}}function SM(t,n,a,r){var c=wt.T;wt.T=null;var u=Bt.p;try{Bt.p=8,ed(t,n,a,r)}finally{Bt.p=u,wt.T=c}}function ed(t,n,a,r){if(Fs){var c=nd(r);if(c===null)zh(t,n,r,Wc,a),q_(t,r);else if(EM(c,t,n,a,r))r.stopPropagation();else if(q_(t,r),n&4&&-1<MM.indexOf(t)){for(;c!==null;){var u=tn(c);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var g=Bi(u.pendingLanes);if(g!==0){var b=u;for(b.pendingLanes|=2,b.entangledLanes|=2;g;){var P=1<<31-In(g);b.entanglements[1]|=P,g&=~P}Zi(u),(Pe&6)===0&&(Dc=k()+500,el(0))}}break;case 31:case 13:b=Mr(u,2),b!==null&&$n(b,u,2),Lc(),td(u,2)}if(u=nd(r),u===null&&zh(t,n,r,Wc,a),u===c)break;c=u}c!==null&&r.stopPropagation()}else zh(t,n,r,null,a)}}function nd(t){return t=Hu(t),id(t)}var Wc=null;function id(t){if(Wc=null,t=jt(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Wc=t,null}function Y_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ot()){case ft:return 2;case xt:return 8;case Pt:case It:return 32;case oe:return 268435456;default:return 32}default:return 32}}var ad=!1,$a=null,tr=null,er=null,cl=new Map,ul=new Map,nr=[],MM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function q_(t,n){switch(t){case"focusin":case"focusout":$a=null;break;case"dragenter":case"dragleave":tr=null;break;case"mouseover":case"mouseout":er=null;break;case"pointerover":case"pointerout":cl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ul.delete(n.pointerId)}}function fl(t,n,a,r,c,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:u,targetContainers:[c]},n!==null&&(n=tn(n),n!==null&&X_(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function EM(t,n,a,r,c){switch(n){case"focusin":return $a=fl($a,t,n,a,r,c),!0;case"dragenter":return tr=fl(tr,t,n,a,r,c),!0;case"mouseover":return er=fl(er,t,n,a,r,c),!0;case"pointerover":var u=c.pointerId;return cl.set(u,fl(cl.get(u)||null,t,n,a,r,c)),!0;case"gotpointercapture":return u=c.pointerId,ul.set(u,fl(ul.get(u)||null,t,n,a,r,c)),!0}return!1}function j_(t){var n=jt(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Mt(t.priority,function(){W_(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Mt(t.priority,function(){W_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Yc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=nd(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);Fu=r,a.target.dispatchEvent(r),Fu=null}else return n=tn(a),n!==null&&X_(n),t.blockedOn=a,!1;n.shift()}return!0}function Z_(t,n,a){Yc(t)&&a.delete(n)}function bM(){ad=!1,$a!==null&&Yc($a)&&($a=null),tr!==null&&Yc(tr)&&(tr=null),er!==null&&Yc(er)&&(er=null),cl.forEach(Z_),ul.forEach(Z_)}function qc(t,n){t.blockedOn===n&&(t.blockedOn=null,ad||(ad=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,bM)))}var jc=null;function K_(t){jc!==t&&(jc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){jc===t&&(jc=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],c=t[n+2];if(typeof r!="function"){if(id(r||a)===null)continue;break}var u=tn(a);u!==null&&(t.splice(n,3),n-=3,Ff(u,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function Hs(t){function n(P){return qc(P,t)}$a!==null&&qc($a,t),tr!==null&&qc(tr,t),er!==null&&qc(er,t),cl.forEach(n),ul.forEach(n);for(var a=0;a<nr.length;a++){var r=nr[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<nr.length&&(a=nr[0],a.blockedOn===null);)j_(a),a.blockedOn===null&&nr.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],u=a[r+1],g=c[Ut]||null;if(typeof u=="function")g||K_(a);else if(g){var b=null;if(u&&u.hasAttribute("formAction")){if(c=u,g=u[Ut]||null)b=g.formAction;else if(id(c)!==null)continue}else b=g.action;typeof b=="function"?a[r+1]=b:(a.splice(r,3),r-=3),K_(a)}}}function Q_(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(g){return c=g})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function rd(t){this._internalRoot=t}Zc.prototype.render=rd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=li();V_(a,r,t,n,null,null)},Zc.prototype.unmount=rd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;V_(t.current,2,null,t,null,null),Lc(),n[$t]=null}};function Zc(t){this._internalRoot=t}Zc.prototype.unstable_scheduleHydration=function(t){if(t){var n=Q();t={blockedOn:null,target:t,priority:n};for(var a=0;a<nr.length&&n!==0&&n<nr[a].priority;a++);nr.splice(a,0,t),a===0&&j_(t)}};var J_=e.version;if(J_!=="19.3.1")throw Error(s(527,J_,"19.3.1"));Bt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=_(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var TM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:wt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Kc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Kc.isDisabled&&Kc.supportsFiber)try{Ae=Kc.inject(TM),Ke=Kc}catch{}}return dl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",c=Gg,u=Vg,g=kg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(g=n.onRecoverableError)),n=H_(t,1,!1,null,null,a,r,null,c,u,g,Q_),t[$t]=n.current,Ph(t),new rd(n)},dl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,c="",u=Gg,g=Vg,b=kg,P=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(g=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(P=a.formState)),n=H_(t,1,!0,n,a??null,r,c,P,u,g,b,Q_),n.context=G_(null),a=n.current,r=li(),r=st(r),c=Ha(r),c.callback=null,Ga(a,c,r),a=r,n.current.lanes=a,xr(n,a),Zi(n),t[$t]=n.current,Ph(t),new Zc(n)},dl.version="19.3.1",dl}var lv;function IM(){if(lv)return ld.exports;lv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),ld.exports=zM(),ld.exports}var BM=IM();const FM=JSON.parse('[{"id":"work-01-sunflower-field","number":"01","label":"Work 01","sourceFile":"1.jpeg","src":"/artwork/work-01-sunflower-field.jpg","thumbSrc":"/artwork/thumbs/work-01-sunflower-field.jpg","alt":"Hand-painted landscape with two figures reaching across golden sunflowers beneath a blue sky, green hills, and calligraphic lettering","room":"featured","frame":"gold","mediumNote":"Painted surface","width":1306,"height":904,"aspectRatio":1.4447,"orientation":"Landscape","palette":["#9f9e62","#698f96","#3d7156","#235134"],"wallPos":{"x":0,"y":2.15,"z":-3.49,"rotY":0,"maxH":2.42,"maxW":3.55}},{"id":"work-02-cultural-map","number":"02","label":"Work 02","sourceFile":"WhatsApp Image 2026-12-19 at 18.30.31 (1).jpeg","src":"/artwork/work-02-cultural-map.jpg","thumbSrc":"/artwork/thumbs/work-02-cultural-map.jpg","alt":"Colored pencil map collage depicting monuments, dancers, lotus, tiger, tricolor flag, and handwritten Hindi lettering","room":"featured","frame":"brass-thin","mediumNote":"Colored pencil on paper","width":1280,"height":960,"aspectRatio":1.3333,"orientation":"Landscape","palette":["#c6c8c8","#b7b7b7","#9d9d90","#7c6553"],"wallPos":{"x":6.72,"y":2.08,"z":-0.3,"rotY":-1.5708,"maxH":2.18,"maxW":3.05}},{"id":"work-03-devotional-crimson","number":"03","label":"Work 03","sourceFile":"WhatsApp Image 2026-12-19 at 18.29.25.jpeg","src":"/artwork/work-03-devotional-crimson.jpg","thumbSrc":"/artwork/thumbs/work-03-devotional-crimson.jpg","alt":"Charcoal, crimson, and gold devotional drawing depicting a multi-armed goddess behind a meditating figure with hand-lettered poster text","room":"sacred","frame":"gold","mediumNote":"Graphite, crimson & gold on paper","width":960,"height":1280,"aspectRatio":0.75,"orientation":"Portrait","palette":["#b78b5c","#87613e","#6c4429","#3e291b"],"wallPos":{"x":-6.72,"y":2.08,"z":-10,"rotY":1.5708,"maxH":2.38,"maxW":1.9},"alternateState":{"label":"Earlier unlettered state","src":"/artwork/work-03-alt-unlettered.jpg","width":960,"height":1280}},{"id":"work-04-cerulean-lingam","number":"04","label":"Work 04","sourceFile":"WhatsApp Image 2026-12-19 at 18.34.20.jpeg","src":"/artwork/work-04-cerulean-lingam.jpg","thumbSrc":"/artwork/thumbs/work-04-cerulean-lingam.jpg","alt":"Cerulean blue and charcoal pastel drawing of a Shiva Lingam beneath a luminous blue moon, hanging temple bells, and water reflection","room":"sacred","frame":"charcoal","mediumNote":"Pastel on paper","width":1049,"height":1280,"aspectRatio":0.8195,"orientation":"Portrait","palette":["#5bb1c5","#0a9dbf","#2a728d","#3b4649"],"wallPos":{"x":6.72,"y":2.08,"z":-10,"rotY":-1.5708,"maxH":2.32,"maxW":1.95}},{"id":"work-05-five-faced-deity","number":"05","label":"Work 05","sourceFile":"WhatsApp Image 2026-12-19 at 18.30.26 (1).jpeg","src":"/artwork/work-05-five-faced-deity.jpg","thumbSrc":"/artwork/thumbs/work-05-five-faced-deity.jpg","alt":"Detailed graphite drawing of a five-faced goddess seated on a lotus blossom holding traditional emblems","room":"sacred","frame":"walnut","mediumNote":"Graphite on paper","width":960,"height":1280,"aspectRatio":0.75,"orientation":"Portrait","palette":["#c4ccd2","#959598","#6c6056","#4e3d2e"],"wallPos":{"x":-6.72,"y":2.08,"z":-13.7,"rotY":1.5708,"maxH":2.36,"maxW":1.85}},{"id":"work-06-seated-deity","number":"06","label":"Work 06","sourceFile":"WhatsApp Image 2026-12-19 at 18.30.27.jpeg","src":"/artwork/work-06-seated-deity.jpg","thumbSrc":"/artwork/thumbs/work-06-seated-deity.jpg","alt":"Graphite drawing of a four-armed goddess seated on a lotus holding prayer beads and a manuscript","room":"sacred","frame":"walnut","mediumNote":"Graphite on paper","width":960,"height":1280,"aspectRatio":0.75,"orientation":"Portrait","palette":["#c4cfd9","#a2a1a4","#715f4f","#463527"],"wallPos":{"x":6.72,"y":2.08,"z":-13.7,"rotY":-1.5708,"maxH":2.36,"maxW":1.85}},{"id":"work-07-crowned-deity","number":"07","label":"Work 07","sourceFile":"WhatsApp Image 2026-12-19 at 18.30.25.jpeg","src":"/artwork/work-07-crowned-deity.jpg","thumbSrc":"/artwork/thumbs/work-07-crowned-deity.jpg","alt":"Detailed colored and graphite drawing of an ornate crowned deity with ochre face, red lips, and intricate jeweled ornaments","room":"sacred","frame":"gold","mediumNote":"Color & graphite on paper","width":540,"height":719,"aspectRatio":0.751,"orientation":"Portrait","palette":["#c4c5c2","#a29178","#8f7c65","#5e5149"],"wallPos":{"x":-6.72,"y":2.08,"z":-17.4,"rotY":1.5708,"maxH":2.35,"maxW":1.85}},{"id":"work-08-clay-sculpture","number":"08","label":"Work 08","sourceFile":"WhatsApp Image 2026-12-19 at 18.30.27 (1).jpeg","src":"/artwork/work-08-clay-sculpture.jpg","thumbSrc":"/artwork/thumbs/work-08-clay-sculpture.jpg","alt":"Photograph of a hand-sculpted dark clay Ganesha figure accented with golden ochre and vermilion markings","room":"sacred","frame":"charcoal","mediumNote":"Hand-sculpted clay (photograph)","width":959,"height":1280,"aspectRatio":0.7492,"orientation":"Portrait","palette":["#c2ccc0","#a1927d","#795f4d","#473b36"],"wallPos":{"x":6.72,"y":2.08,"z":-17.4,"rotY":-1.5708,"maxH":2.35,"maxW":1.85}},{"id":"work-09-saree-portrait","number":"09","label":"Work 09","sourceFile":"WhatsApp Image 2026-12-19 at 18.30.25 (1).jpeg","src":"/artwork/work-09-saree-portrait.jpg","thumbSrc":"/artwork/thumbs/work-09-saree-portrait.jpg","alt":"Mixed-media portrait combining a graphite-shaded woman with a crimson, royal blue, and gold painted saree beside a floral garland","room":"portraits","frame":"gold","mediumNote":"Graphite & paint on paper","width":960,"height":1280,"aspectRatio":0.75,"orientation":"Portrait","palette":["#cabdb3","#be987e","#846852","#4c1d2c"],"wallPos":{"x":-6.72,"y":2.08,"z":-23.6,"rotY":1.5708,"maxH":2.35,"maxW":1.85}},{"id":"work-10-color-portrait","number":"10","label":"Work 10","sourceFile":"WhatsApp Image 2026-12-19 at 18.29.27 (1).jpeg","src":"/artwork/work-10-color-portrait.jpg","thumbSrc":"/artwork/thumbs/work-10-color-portrait.jpg","alt":"Colored drawing portrait of a smiling bearded man wearing a dark shirt and wristwatch, resting his chin on his hand","room":"portraits","frame":"walnut","mediumNote":"Color drawing on sketchbook paper","width":918,"height":1280,"aspectRatio":0.7172,"orientation":"Portrait","palette":["#cbcaca","#b78a7b","#5b4946","#252427"],"wallPos":{"x":6.72,"y":2.08,"z":-23.6,"rotY":-1.5708,"maxH":2.35,"maxW":1.85}},{"id":"work-11-framed-profile","number":"11","label":"Work 11","sourceFile":"WhatsApp Image 2026-12-19 at 18.30.28.jpeg","src":"/artwork/work-11-framed-profile.jpg","thumbSrc":"/artwork/thumbs/work-11-framed-profile.jpg","alt":"Photograph of a framed graphite portrait of a bearded man in profile beside a plant and warm lantern","room":"portraits","frame":"brass-thin","mediumNote":"Graphite portrait (framed photograph)","width":1049,"height":1280,"aspectRatio":0.8195,"orientation":"Portrait","palette":["#e1cbb5","#b78f64","#71461f","#352411"],"wallPos":{"x":-6.72,"y":2.08,"z":-27.4,"rotY":1.5708,"maxH":2.32,"maxW":1.95}},{"id":"work-12-smiling-portrait","number":"12","label":"Work 12","sourceFile":"WhatsApp Image 2026-12-19 at 18.30.29 (1).jpeg","src":"/artwork/work-12-smiling-portrait.jpg","thumbSrc":"/artwork/thumbs/work-12-smiling-portrait.jpg","alt":"Graphite portrait of a smiling woman wearing a necklace with a small pendant","room":"portraits","frame":"walnut","mediumNote":"Graphite on paper","width":720,"height":1280,"aspectRatio":0.5625,"orientation":"Portrait","palette":["#c5bcb6","#bab1ab","#91877e","#3e322a"],"wallPos":{"x":6.72,"y":2.08,"z":-27.4,"rotY":-1.5708,"maxH":2.38,"maxW":1.62}},{"id":"work-13-double-portrait","number":"13","label":"Work 13","sourceFile":"WhatsApp Image 2026-12-19 at 18.30.29.jpeg","src":"/artwork/work-13-double-portrait.jpg","thumbSrc":"/artwork/thumbs/work-13-double-portrait.jpg","alt":"Graphite portrait depicting a man holding a young child","room":"portraits","frame":"walnut","mediumNote":"Graphite on paper","width":959,"height":1280,"aspectRatio":0.7492,"orientation":"Portrait","palette":["#ccbfb8","#ad9f9b","#7c6d66","#352924"],"wallPos":{"x":-6.72,"y":2.08,"z":-31.2,"rotY":1.5708,"maxH":2.35,"maxW":1.85}},{"id":"work-14-couple-portrait","number":"14","label":"Work 14","sourceFile":"WhatsApp Image 2026-12-19 at 18.30.30.jpeg","src":"/artwork/work-14-couple-portrait.jpg","thumbSrc":"/artwork/thumbs/work-14-couple-portrait.jpg","alt":"Photograph of a framed graphite portrait of a couple standing side by side","room":"portraits","frame":"charcoal","mediumNote":"Graphite portrait (framed photograph)","width":960,"height":1280,"aspectRatio":0.75,"orientation":"Portrait","palette":["#d8d8db","#b0afaf","#80756c","#2e2c2c"],"wallPos":{"x":6.72,"y":2.08,"z":-31.2,"rotY":-1.5708,"maxH":2.35,"maxW":1.85}},{"id":"work-15-swan-botanical","number":"15","label":"Work 15","sourceFile":"WhatsApp Image 2026-12-19 at 18.30.26.jpeg","src":"/artwork/work-15-swan-botanical.jpg","thumbSrc":"/artwork/thumbs/work-15-swan-botanical.jpg","alt":"Hand-painted magenta swan and crimson lilies on woven fabric stretched inside a wooden embroidery hoop","room":"mixed","frame":"gold","mediumNote":"Fabric painting on hoop","width":965,"height":1034,"aspectRatio":0.9333,"orientation":"Near-square","palette":["#c8c3c0","#b6a698","#8e7774","#7c4155"],"wallPos":{"x":-6.72,"y":2.08,"z":-38.2,"rotY":1.5708,"maxH":2.24,"maxW":2.24}},{"id":"work-16-bougainvillea-dress","number":"16","label":"Work 16","sourceFile":"WhatsApp Image 2026-12-19 at 18.29.20.jpeg","src":"/artwork/work-16-bougainvillea-dress.jpg","thumbSrc":"/artwork/thumbs/work-16-bougainvillea-dress.jpg","alt":"Pencil illustration of a smiling figure in a tiara dressed with real magenta bougainvillea petals photographed over greenery","room":"mixed","frame":"brass-thin","mediumNote":"Pencil & real petals (photograph)","width":960,"height":1280,"aspectRatio":0.75,"orientation":"Portrait","palette":["#b7a7a2","#7a6d48","#814245","#343422"],"wallPos":{"x":6.72,"y":2.08,"z":-38.2,"rotY":-1.5708,"maxH":2.35,"maxW":1.85}},{"id":"work-17-fabric-hoop","number":"17","label":"Work 17","sourceFile":"WhatsApp Image 2026-12-19 at 18.30.24.jpeg","src":"/artwork/work-17-fabric-hoop.jpg","thumbSrc":"/artwork/thumbs/work-17-fabric-hoop.jpg","alt":"Hand-painted red and blue comic character illustration on white ribbed fabric mounted in a wooden embroidery hoop","room":"mixed","frame":"charcoal","mediumNote":"Paint on ribbed fabric","width":960,"height":1280,"aspectRatio":0.75,"orientation":"Portrait","palette":["#bbc8d4","#b3b7b9","#9d958c","#4d3147"],"wallPos":{"x":-6.72,"y":2.08,"z":-42.4,"rotY":1.5708,"maxH":2.32,"maxW":1.85}},{"id":"work-18-painted-garment","number":"18","label":"Work 18","sourceFile":"WhatsApp Image 2026-12-19 at 18.30.22.jpeg","src":"/artwork/work-18-painted-garment.jpg","thumbSrc":"/artwork/thumbs/work-18-painted-garment.jpg","alt":"Two-view collage showing front and back of a white polo shirt hand-painted with web motifs and a spider emblem","room":"mixed","frame":"charcoal","mediumNote":"Wearable fabric painting (collage)","width":1024,"height":1279,"aspectRatio":0.8006,"orientation":"Portrait","palette":["#c8d0d3","#b8c0c2","#a19d95","#6b4237"],"wallPos":{"x":6.72,"y":2.08,"z":-42.4,"rotY":-1.5708,"maxH":2.32,"maxW":1.95}},{"id":"work-19-mandala-study","number":"19","label":"Work 19","sourceFile":"WhatsApp Image 2026-12-19 at 18.30.23.jpeg","src":"/artwork/work-19-mandala-study.jpg","thumbSrc":"/artwork/thumbs/work-19-mandala-study.jpg","alt":"Intricate concentric graphite mandala drawing photographed beside warm lights, dried flowers, and pencils","room":"studies","frame":"gold","mediumNote":"Graphite on paper","width":960,"height":1280,"aspectRatio":0.75,"orientation":"Portrait","palette":["#b4997b","#907965","#7b6551","#4f3c25"],"wallPos":{"x":-6.72,"y":2.08,"z":-49,"rotY":1.5708,"maxH":2.35,"maxW":1.85}},{"id":"work-20-ink-guitar","number":"20","label":"Work 20","sourceFile":"WhatsApp Image 2026-12-19 at 18.30.30 (1).jpeg","src":"/artwork/work-20-ink-guitar.jpg","thumbSrc":"/artwork/thumbs/work-20-ink-guitar.jpg","alt":"Intricate black-ink patterned guitar surrounded by floral motifs and a musical staff with notes","room":"studies","frame":"charcoal","mediumNote":"Black ink on paper","width":960,"height":1280,"aspectRatio":0.75,"orientation":"Portrait","palette":["#bb9b80","#9b7559","#7a604f","#52433a"],"wallPos":{"x":6.72,"y":2.08,"z":-49,"rotY":-1.5708,"maxH":2.35,"maxW":1.85}},{"id":"work-21-eye-study","number":"21","label":"Work 21","sourceFile":"WhatsApp Image 2026-12-19 at 18.30.28 (1).jpeg","src":"/artwork/work-21-eye-study.jpg","thumbSrc":"/artwork/thumbs/work-21-eye-study.jpg","alt":"Close-up graphite study of expressive eyes with a teardrop bindi, floral brow ornaments, and hair detailing","room":"studies","frame":"walnut","mediumNote":"Graphite on paper","width":1280,"height":959,"aspectRatio":1.3347,"orientation":"Landscape","palette":["#e0dcdb","#d4d0cf","#a39f9e","#4a4644"],"wallPos":{"x":-6.72,"y":2.08,"z":-53,"rotY":1.5708,"maxH":2.05,"maxW":2.75}},{"id":"work-22-calligraphy-eyes","number":"22","label":"Work 22","sourceFile":"WhatsApp Image 2026-12-19 at 18.30.31.jpeg","src":"/artwork/work-22-calligraphy-eyes.jpg","thumbSrc":"/artwork/thumbs/work-22-calligraphy-eyes.jpg","alt":"Graphite sketch of expressive eyes and a diamond bindi paired with handwritten Telugu calligraphy","room":"studies","frame":"walnut","mediumNote":"Graphite & ink on paper","width":1280,"height":960,"aspectRatio":1.3333,"orientation":"Landscape","palette":["#f7e2d8","#d7b7ac","#b9a095","#92776d"],"wallPos":{"x":6.72,"y":2.08,"z":-53,"rotY":-1.5708,"maxH":2.05,"maxW":2.75}},{"id":"work-23-narrative-montage","number":"23","label":"Work 23","sourceFile":"WhatsApp Image 2026-12-19 at 18.30.22 (1).jpeg","src":"/artwork/work-23-narrative-montage.jpg","thumbSrc":"/artwork/thumbs/work-23-narrative-montage.jpg","alt":"Pencil sketchbook montage featuring Telugu calligraphy surrounded by silhouette figure vignettes and expressive hands","room":"studies","frame":"walnut","mediumNote":"Graphite on sketchbook paper","width":960,"height":1280,"aspectRatio":0.75,"orientation":"Portrait","palette":["#b4b5b3","#9c9c9a","#828281","#4a4442"],"wallPos":{"x":-6.72,"y":2.08,"z":-56.8,"rotY":1.5708,"maxH":2.28,"maxW":1.75}},{"id":"work-24-campus-sketchbook","number":"24","label":"Work 24","sourceFile":"WhatsApp Image 2026-12-19 at 18.29.27.jpeg","src":"/artwork/work-24-campus-sketchbook.jpg","thumbSrc":"/artwork/thumbs/work-24-campus-sketchbook.jpg","alt":"Pencil sketchbook page collage depicting a sleeping figure, classroom, computer lab, bus, and trees","room":"studies","frame":"walnut","mediumNote":"Graphite on sketchbook paper","width":720,"height":1280,"aspectRatio":0.5625,"orientation":"Portrait","palette":["#bbb6b2","#9e9b96","#55473d","#0a090a"],"wallPos":{"x":6.72,"y":2.08,"z":-56.8,"rotY":-1.5708,"maxH":2.28,"maxW":1.42}},{"id":"work-25-final-centerpiece","number":"25","label":"Work 25","sourceFile":"final.jpeg","src":"/artwork/work-25-final-centerpiece.jpg","thumbSrc":"/artwork/thumbs/work-25-final-centerpiece.jpg","alt":"Graphite and color devotional drawing depicting a man holding a smiling child with a red, yellow, and green garland, dark and gold attire, and Telugu lettering","room":"featured","frame":"gold","mediumNote":"Graphite & color on paper","width":940,"height":1280,"aspectRatio":0.7344,"orientation":"Portrait","palette":["#ded3cf","#c8bdb9","#9f8c6c","#5b4535"],"wallPos":{"x":0,"y":2.38,"z":-59.375,"rotY":0,"maxH":2.85,"maxW":2.25}}]'),Ta=[{id:"featured",numeral:"Room I",label:"Featured Hall",subtitle:"Threshold & Color Landscapes",wallTone:"#223328",description:"An opening architectural hall pairing warm limestone with deep forest olive, anchoring the exhibition around large-scale painted and illustrated color compositions.",scrollStop:0},{id:"sacred",numeral:"Room II",label:"Sacred & Devotional",subtitle:"Mythology, Form & Iconography",wallTone:"#282c2a",description:"Charcoal, cerulean pastel, graphite lotus compositions, an ornate crowned deity study, and a hand-sculpted clay form framed against quiet mineral walls.",scrollStop:.25},{id:"portraits",numeral:"Room III",label:"Portraiture",subtitle:"Graphite, Color & Presence",wallTone:"#e8e0d2",description:"Six observational portraits spanning warm monochrome graphite, mixed-media painted drapery, and framed presentation studies.",scrollStop:.49},{id:"mixed",numeral:"Room IV",label:"Botanicals & Form",subtitle:"Textile, Petals & Wearable Work",wallTone:"#dfe3da",description:"Painted fabric stretched in wooden hoops, real bougainvillea petals combined with pencil linework, and a painted textile garment collage.",scrollStop:.69},{id:"studies",numeral:"Room V",label:"Studies & Narrative",subtitle:"Pattern, Ink & Sketchbooks",wallTone:"#ebe4d6",description:"Concentric graphite mandala linework, patterned black ink, close-up eye studies, Telugu calligraphy, and narrative sketchbook pages.",scrollStop:.87}],Gs=FM;function HM(o){return Ta.find(e=>e.id===o)??Ta[0]}const GM=({activeSection:o,overHero:e,scrollProgress:i,onNavigate:s,onOpenInspect:l})=>ut.jsxs(ut.Fragment,{children:[ut.jsx("div",{className:"scroll-progress-track","aria-hidden":"true",children:ut.jsx("div",{className:"scroll-progress-bar",style:{width:`${Math.min(100,Math.max(0,i*100))}%`}})}),ut.jsxs("nav",{className:`museum-nav ${e?"museum-nav--over-hero":"museum-nav--scrolled"}`,"aria-label":"Exhibition navigation",children:[ut.jsxs("ul",{className:"museum-nav__links",children:[ut.jsx("li",{children:ut.jsx("button",{type:"button",className:`museum-nav__link ${o==="gallery"?"museum-nav__link--active":""}`,onClick:()=>s("gallery"),children:"Gallery"})}),ut.jsx("li",{children:ut.jsx("button",{type:"button",className:`museum-nav__link ${o==="collection"?"museum-nav__link--active":""}`,onClick:()=>s("collection"),children:"Collection"})}),ut.jsx("li",{children:ut.jsx("button",{type:"button",className:`museum-nav__link ${o==="beyond"?"museum-nav__link--active":""}`,onClick:()=>s("beyond"),"aria-label":"Beyond the Lines",children:"Beyond"})})]}),ut.jsx("button",{type:"button",className:"museum-nav__inspect",onClick:l,children:"Inspect"})]})]});/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Dp="174",VM=0,cv=1,kM=2,px=1,mx=2,ba=3,mr=0,ei=1,Qi=2,hr=0,ao=1,Au=2,uv=3,fv=4,XM=5,Kr=100,WM=101,YM=102,qM=103,jM=104,ZM=200,KM=201,QM=202,JM=203,Vd=204,kd=205,$M=206,tE=207,eE=208,nE=209,iE=210,aE=211,rE=212,sE=213,oE=214,Xd=0,Wd=1,Yd=2,lo=3,qd=4,jd=5,Zd=6,Kd=7,gx=0,lE=1,cE=2,dr=0,uE=1,fE=2,hE=3,_x=4,dE=5,pE=6,mE=7,vx=300,co=301,uo=302,Qd=303,Jd=304,Du=306,hi=1e3,Jr=1001,$d=1002,zi=1003,gE=1004,Qc=1005,Oi=1006,hd=1007,fr=1008,Ca=1009,xx=1010,yx=1011,El=1012,Up=1013,$r=1014,Aa=1015,Tl=1016,Np=1017,Lp=1018,fo=1020,Sx=35902,Mx=1021,Ex=1022,Pi=1023,bx=1024,Tx=1025,ro=1026,ho=1027,Ax=1028,Op=1029,wx=1030,Pp=1031,zp=1033,yu=33776,Su=33777,Mu=33778,Eu=33779,tp=35840,ep=35841,np=35842,ip=35843,ap=36196,rp=37492,sp=37496,op=37808,lp=37809,cp=37810,up=37811,fp=37812,hp=37813,dp=37814,pp=37815,mp=37816,gp=37817,_p=37818,vp=37819,xp=37820,yp=37821,bu=36492,Sp=36494,Mp=36495,Rx=36283,Ep=36284,bp=36285,Tp=36286,_E=3200,vE=3201,Cx=0,xE=1,ur="",zn="srgb",po="srgb-linear",wu="linear",Ve="srgb",Vs=7680,hv=519,yE=512,SE=513,ME=514,Dx=515,EE=516,bE=517,TE=518,AE=519,dv=35044,pv="300 es",wa=2e3,Ru=2001;class _o{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let f=0,h=l.length;f<h;f++)l[f].call(this,e);e.target=null}}}const Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let mv=1234567;const Sl=Math.PI/180,mo=180/Math.PI;function vo(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Hn[o&255]+Hn[o>>8&255]+Hn[o>>16&255]+Hn[o>>24&255]+"-"+Hn[e&255]+Hn[e>>8&255]+"-"+Hn[e>>16&15|64]+Hn[e>>24&255]+"-"+Hn[i&63|128]+Hn[i>>8&255]+"-"+Hn[i>>16&255]+Hn[i>>24&255]+Hn[s&255]+Hn[s>>8&255]+Hn[s>>16&255]+Hn[s>>24&255]).toLowerCase()}function Te(o,e,i){return Math.max(e,Math.min(i,o))}function Ip(o,e){return(o%e+e)%e}function wE(o,e,i,s,l){return s+(o-e)*(l-s)/(i-e)}function RE(o,e,i){return o!==e?(i-o)/(e-o):0}function Ml(o,e,i){return(1-i)*o+i*e}function CE(o,e,i,s){return Ml(o,e,1-Math.exp(-i*s))}function DE(o,e=1){return e-Math.abs(Ip(o,e*2)-e)}function UE(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function NE(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function LE(o,e){return o+Math.floor(Math.random()*(e-o+1))}function OE(o,e){return o+Math.random()*(e-o)}function PE(o){return o*(.5-Math.random())}function zE(o){o!==void 0&&(mv=o);let e=mv+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function IE(o){return o*Sl}function BE(o){return o*mo}function FE(o){return(o&o-1)===0&&o!==0}function HE(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function GE(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function VE(o,e,i,s,l){const f=Math.cos,h=Math.sin,d=f(i/2),m=h(i/2),_=f((e+s)/2),v=h((e+s)/2),p=f((e-s)/2),x=h((e-s)/2),M=f((s-e)/2),E=h((s-e)/2);switch(l){case"XYX":o.set(d*v,m*p,m*x,d*_);break;case"YZY":o.set(m*x,d*v,m*p,d*_);break;case"ZXZ":o.set(m*p,m*x,d*v,d*_);break;case"XZX":o.set(d*v,m*E,m*M,d*_);break;case"YXY":o.set(m*M,d*v,m*E,d*_);break;case"ZYZ":o.set(m*E,m*M,d*v,d*_);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function no(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function qn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const so={DEG2RAD:Sl,RAD2DEG:mo,generateUUID:vo,clamp:Te,euclideanModulo:Ip,mapLinear:wE,inverseLerp:RE,lerp:Ml,damp:CE,pingpong:DE,smoothstep:UE,smootherstep:NE,randInt:LE,randFloat:OE,randFloatSpread:PE,seededRandom:zE,degToRad:IE,radToDeg:BE,isPowerOfTwo:FE,ceilPowerOfTwo:HE,floorPowerOfTwo:GE,setQuaternionFromProperEuler:VE,normalize:qn,denormalize:no};class Ne{constructor(e=0,i=0){Ne.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Te(this.x,e.x,i.x),this.y=Te(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Te(this.x,e,i),this.y=Te(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Te(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Te(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*s-h*l+e.x,this.y=f*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class he{constructor(e,i,s,l,f,h,d,m,_){he.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,h,d,m,_)}set(e,i,s,l,f,h,d,m,_){const v=this.elements;return v[0]=e,v[1]=l,v[2]=d,v[3]=i,v[4]=f,v[5]=m,v[6]=s,v[7]=h,v[8]=_,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,h=s[0],d=s[3],m=s[6],_=s[1],v=s[4],p=s[7],x=s[2],M=s[5],E=s[8],A=l[0],S=l[3],y=l[6],I=l[1],L=l[4],U=l[7],X=l[2],H=l[5],O=l[8];return f[0]=h*A+d*I+m*X,f[3]=h*S+d*L+m*H,f[6]=h*y+d*U+m*O,f[1]=_*A+v*I+p*X,f[4]=_*S+v*L+p*H,f[7]=_*y+v*U+p*O,f[2]=x*A+M*I+E*X,f[5]=x*S+M*L+E*H,f[8]=x*y+M*U+E*O,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],m=e[6],_=e[7],v=e[8];return i*h*v-i*d*_-s*f*v+s*d*m+l*f*_-l*h*m}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],m=e[6],_=e[7],v=e[8],p=v*h-d*_,x=d*m-v*f,M=_*f-h*m,E=i*p+s*x+l*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/E;return e[0]=p*A,e[1]=(l*_-v*s)*A,e[2]=(d*s-l*h)*A,e[3]=x*A,e[4]=(v*i-l*m)*A,e[5]=(l*f-d*i)*A,e[6]=M*A,e[7]=(s*m-_*i)*A,e[8]=(h*i-s*f)*A,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,f,h,d){const m=Math.cos(f),_=Math.sin(f);return this.set(s*m,s*_,-s*(m*h+_*d)+h+e,-l*_,l*m,-l*(-_*h+m*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(dd.makeScale(e,i)),this}rotate(e){return this.premultiply(dd.makeRotation(-e)),this}translate(e,i){return this.premultiply(dd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const dd=new he;function Ux(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function bl(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function kE(){const o=bl("canvas");return o.style.display="block",o}const gv={};function qr(o){o in gv||(gv[o]=!0,console.warn(o))}function XE(o,e,i){return new Promise(function(s,l){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:s()}}setTimeout(f,i)})}function WE(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function YE(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const _v=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vv=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qE(){const o={enabled:!0,workingColorSpace:po,spaces:{},convert:function(l,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===Ve&&(l.r=Ra(l.r),l.g=Ra(l.g),l.b=Ra(l.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[f].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Ve&&(l.r=oo(l.r),l.g=oo(l.g),l.b=oo(l.b))),l},fromWorkingColorSpace:function(l,f){return this.convert(l,this.workingColorSpace,f)},toWorkingColorSpace:function(l,f){return this.convert(l,f,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===ur?wu:this.spaces[l].transfer},getLuminanceCoefficients:function(l,f=this.workingColorSpace){return l.fromArray(this.spaces[f].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,f,h){return l.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[po]:{primaries:e,whitePoint:s,transfer:wu,toXYZ:_v,fromXYZ:vv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:zn},outputColorSpaceConfig:{drawingBufferColorSpace:zn}},[zn]:{primaries:e,whitePoint:s,transfer:Ve,toXYZ:_v,fromXYZ:vv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:zn}}}),o}const Oe=qE();function Ra(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function oo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let ks;class jE{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ks===void 0&&(ks=bl("canvas")),ks.width=e.width,ks.height=e.height;const s=ks.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ks}return i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=bl("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),f=l.data;for(let h=0;h<f.length;h++)f[h]=Ra(f[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Ra(i[s]/255)*255):i[s]=Ra(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ZE=0;class Bp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ZE++}),this.uuid=vo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?f.push(pd(l[h].image)):f.push(pd(l[h]))}else f=pd(l);s.url=f}return i||(e.images[this.uuid]=s),s}}function pd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?jE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let KE=0;class Vn extends _o{constructor(e=Vn.DEFAULT_IMAGE,i=Vn.DEFAULT_MAPPING,s=Jr,l=Jr,f=Oi,h=fr,d=Pi,m=Ca,_=Vn.DEFAULT_ANISOTROPY,v=ur){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:KE++}),this.uuid=vo(),this.name="",this.source=new Bp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=f,this.minFilter=h,this.anisotropy=_,this.format=d,this.internalFormat=null,this.type=m,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hi:e.x=e.x-Math.floor(e.x);break;case Jr:e.x=e.x<0?0:1;break;case $d:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hi:e.y=e.y-Math.floor(e.y);break;case Jr:e.y=e.y<0?0:1;break;case $d:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=vx;Vn.DEFAULT_ANISOTROPY=1;class ke{constructor(e=0,i=0,s=0,l=1){ke.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*f,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*f,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*f,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,f;const m=e.elements,_=m[0],v=m[4],p=m[8],x=m[1],M=m[5],E=m[9],A=m[2],S=m[6],y=m[10];if(Math.abs(v-x)<.01&&Math.abs(p-A)<.01&&Math.abs(E-S)<.01){if(Math.abs(v+x)<.1&&Math.abs(p+A)<.1&&Math.abs(E+S)<.1&&Math.abs(_+M+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const L=(_+1)/2,U=(M+1)/2,X=(y+1)/2,H=(v+x)/4,O=(p+A)/4,z=(E+S)/4;return L>U&&L>X?L<.01?(s=0,l=.707106781,f=.707106781):(s=Math.sqrt(L),l=H/s,f=O/s):U>X?U<.01?(s=.707106781,l=0,f=.707106781):(l=Math.sqrt(U),s=H/l,f=z/l):X<.01?(s=.707106781,l=.707106781,f=0):(f=Math.sqrt(X),s=O/f,l=z/f),this.set(s,l,f,i),this}let I=Math.sqrt((S-E)*(S-E)+(p-A)*(p-A)+(x-v)*(x-v));return Math.abs(I)<.001&&(I=1),this.x=(S-E)/I,this.y=(p-A)/I,this.z=(x-v)/I,this.w=Math.acos((_+M+y-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Te(this.x,e.x,i.x),this.y=Te(this.y,e.y,i.y),this.z=Te(this.z,e.z,i.z),this.w=Te(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Te(this.x,e,i),this.y=Te(this.y,e,i),this.z=Te(this.z,e,i),this.w=Te(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Te(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class QE extends _o{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new ke(0,0,e,i),this.scissorTest=!1,this.viewport=new ke(0,0,e,i);const l={width:e,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const f=new Vn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);f.flipY=!1,f.generateMipmaps=s.generateMipmaps,f.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,f=this.textures.length;l<f;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new Bp(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ts extends QE{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class Nx extends Vn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=zi,this.minFilter=zi,this.wrapR=Jr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class JE extends Vn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=zi,this.minFilter=zi,this.wrapR=Jr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Al{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,f,h,d){let m=s[l+0],_=s[l+1],v=s[l+2],p=s[l+3];const x=f[h+0],M=f[h+1],E=f[h+2],A=f[h+3];if(d===0){e[i+0]=m,e[i+1]=_,e[i+2]=v,e[i+3]=p;return}if(d===1){e[i+0]=x,e[i+1]=M,e[i+2]=E,e[i+3]=A;return}if(p!==A||m!==x||_!==M||v!==E){let S=1-d;const y=m*x+_*M+v*E+p*A,I=y>=0?1:-1,L=1-y*y;if(L>Number.EPSILON){const X=Math.sqrt(L),H=Math.atan2(X,y*I);S=Math.sin(S*H)/X,d=Math.sin(d*H)/X}const U=d*I;if(m=m*S+x*U,_=_*S+M*U,v=v*S+E*U,p=p*S+A*U,S===1-d){const X=1/Math.sqrt(m*m+_*_+v*v+p*p);m*=X,_*=X,v*=X,p*=X}}e[i]=m,e[i+1]=_,e[i+2]=v,e[i+3]=p}static multiplyQuaternionsFlat(e,i,s,l,f,h){const d=s[l],m=s[l+1],_=s[l+2],v=s[l+3],p=f[h],x=f[h+1],M=f[h+2],E=f[h+3];return e[i]=d*E+v*p+m*M-_*x,e[i+1]=m*E+v*x+_*p-d*M,e[i+2]=_*E+v*M+d*x-m*p,e[i+3]=v*E-d*p-m*x-_*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,f=e._z,h=e._order,d=Math.cos,m=Math.sin,_=d(s/2),v=d(l/2),p=d(f/2),x=m(s/2),M=m(l/2),E=m(f/2);switch(h){case"XYZ":this._x=x*v*p+_*M*E,this._y=_*M*p-x*v*E,this._z=_*v*E+x*M*p,this._w=_*v*p-x*M*E;break;case"YXZ":this._x=x*v*p+_*M*E,this._y=_*M*p-x*v*E,this._z=_*v*E-x*M*p,this._w=_*v*p+x*M*E;break;case"ZXY":this._x=x*v*p-_*M*E,this._y=_*M*p+x*v*E,this._z=_*v*E+x*M*p,this._w=_*v*p-x*M*E;break;case"ZYX":this._x=x*v*p-_*M*E,this._y=_*M*p+x*v*E,this._z=_*v*E-x*M*p,this._w=_*v*p+x*M*E;break;case"YZX":this._x=x*v*p+_*M*E,this._y=_*M*p+x*v*E,this._z=_*v*E-x*M*p,this._w=_*v*p-x*M*E;break;case"XZY":this._x=x*v*p-_*M*E,this._y=_*M*p-x*v*E,this._z=_*v*E+x*M*p,this._w=_*v*p+x*M*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],f=i[8],h=i[1],d=i[5],m=i[9],_=i[2],v=i[6],p=i[10],x=s+d+p;if(x>0){const M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(v-m)*M,this._y=(f-_)*M,this._z=(h-l)*M}else if(s>d&&s>p){const M=2*Math.sqrt(1+s-d-p);this._w=(v-m)/M,this._x=.25*M,this._y=(l+h)/M,this._z=(f+_)/M}else if(d>p){const M=2*Math.sqrt(1+d-s-p);this._w=(f-_)/M,this._x=(l+h)/M,this._y=.25*M,this._z=(m+v)/M}else{const M=2*Math.sqrt(1+p-s-d);this._w=(h-l)/M,this._x=(f+_)/M,this._y=(m+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Te(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,f=e._z,h=e._w,d=i._x,m=i._y,_=i._z,v=i._w;return this._x=s*v+h*d+l*_-f*m,this._y=l*v+h*m+f*d-s*_,this._z=f*v+h*_+s*m-l*d,this._w=h*v-s*d-l*m-f*_,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,f=this._z,h=this._w;let d=h*e._w+s*e._x+l*e._y+f*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=l,this._z=f,this;const m=1-d*d;if(m<=Number.EPSILON){const M=1-i;return this._w=M*h+i*this._w,this._x=M*s+i*this._x,this._y=M*l+i*this._y,this._z=M*f+i*this._z,this.normalize(),this}const _=Math.sqrt(m),v=Math.atan2(_,d),p=Math.sin((1-i)*v)/_,x=Math.sin(i*v)/_;return this._w=h*p+this._w*x,this._x=s*p+this._x*x,this._y=l*p+this._y*x,this._z=f*p+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ${constructor(e=0,i=0,s=0){$.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(xv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(xv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[3]*s+f[6]*l,this.y=f[1]*i+f[4]*s+f[7]*l,this.z=f[2]*i+f[5]*s+f[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=e.elements,h=1/(f[3]*i+f[7]*s+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*s+f[8]*l+f[12])*h,this.y=(f[1]*i+f[5]*s+f[9]*l+f[13])*h,this.z=(f[2]*i+f[6]*s+f[10]*l+f[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,f=e.x,h=e.y,d=e.z,m=e.w,_=2*(h*l-d*s),v=2*(d*i-f*l),p=2*(f*s-h*i);return this.x=i+m*_+h*p-d*v,this.y=s+m*v+d*_-f*p,this.z=l+m*p+f*v-h*_,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[4]*s+f[8]*l,this.y=f[1]*i+f[5]*s+f[9]*l,this.z=f[2]*i+f[6]*s+f[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Te(this.x,e.x,i.x),this.y=Te(this.y,e.y,i.y),this.z=Te(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Te(this.x,e,i),this.y=Te(this.y,e,i),this.z=Te(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Te(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,f=e.z,h=i.x,d=i.y,m=i.z;return this.x=l*m-f*d,this.y=f*h-s*m,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return md.copy(this).projectOnVector(e),this.sub(md)}reflect(e){return this.sub(md.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Te(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const md=new $,xv=new Al;class wl{constructor(e=new $(1/0,1/0,1/0),i=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Di.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Di.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Di.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const f=s.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Di):Di.fromBufferAttribute(f,h),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jc.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Jc.copy(s.boundingBox)),Jc.applyMatrix4(e.matrixWorld),this.union(Jc)}const l=e.children;for(let f=0,h=l.length;f<h;f++)this.expandByObject(l[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pl),$c.subVectors(this.max,pl),Xs.subVectors(e.a,pl),Ws.subVectors(e.b,pl),Ys.subVectors(e.c,pl),ar.subVectors(Ws,Xs),rr.subVectors(Ys,Ws),Hr.subVectors(Xs,Ys);let i=[0,-ar.z,ar.y,0,-rr.z,rr.y,0,-Hr.z,Hr.y,ar.z,0,-ar.x,rr.z,0,-rr.x,Hr.z,0,-Hr.x,-ar.y,ar.x,0,-rr.y,rr.x,0,-Hr.y,Hr.x,0];return!gd(i,Xs,Ws,Ys,$c)||(i=[1,0,0,0,1,0,0,0,1],!gd(i,Xs,Ws,Ys,$c))?!1:(tu.crossVectors(ar,rr),i=[tu.x,tu.y,tu.z],gd(i,Xs,Ws,Ys,$c))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const xa=[new $,new $,new $,new $,new $,new $,new $,new $],Di=new $,Jc=new wl,Xs=new $,Ws=new $,Ys=new $,ar=new $,rr=new $,Hr=new $,pl=new $,$c=new $,tu=new $,Gr=new $;function gd(o,e,i,s,l){for(let f=0,h=o.length-3;f<=h;f+=3){Gr.fromArray(o,f);const d=l.x*Math.abs(Gr.x)+l.y*Math.abs(Gr.y)+l.z*Math.abs(Gr.z),m=e.dot(Gr),_=i.dot(Gr),v=s.dot(Gr);if(Math.max(-Math.max(m,_,v),Math.min(m,_,v))>d)return!1}return!0}const $E=new wl,ml=new $,_d=new $;class Uu{constructor(e=new $,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):$E.setFromPoints(e).getCenter(s);let l=0;for(let f=0,h=e.length;f<h;f++)l=Math.max(l,s.distanceToSquared(e[f]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ml.subVectors(e,this.center);const i=ml.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(ml,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_d.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ml.copy(e.center).add(_d)),this.expandByPoint(ml.copy(e.center).sub(_d))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ya=new $,vd=new $,eu=new $,sr=new $,xd=new $,nu=new $,yd=new $;class Fp{constructor(e=new $,i=new $(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ya)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ya.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ya.copy(this.origin).addScaledVector(this.direction,i),ya.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){vd.copy(e).add(i).multiplyScalar(.5),eu.copy(i).sub(e).normalize(),sr.copy(this.origin).sub(vd);const f=e.distanceTo(i)*.5,h=-this.direction.dot(eu),d=sr.dot(this.direction),m=-sr.dot(eu),_=sr.lengthSq(),v=Math.abs(1-h*h);let p,x,M,E;if(v>0)if(p=h*m-d,x=h*d-m,E=f*v,p>=0)if(x>=-E)if(x<=E){const A=1/v;p*=A,x*=A,M=p*(p+h*x+2*d)+x*(h*p+x+2*m)+_}else x=f,p=Math.max(0,-(h*x+d)),M=-p*p+x*(x+2*m)+_;else x=-f,p=Math.max(0,-(h*x+d)),M=-p*p+x*(x+2*m)+_;else x<=-E?(p=Math.max(0,-(-h*f+d)),x=p>0?-f:Math.min(Math.max(-f,-m),f),M=-p*p+x*(x+2*m)+_):x<=E?(p=0,x=Math.min(Math.max(-f,-m),f),M=x*(x+2*m)+_):(p=Math.max(0,-(h*f+d)),x=p>0?f:Math.min(Math.max(-f,-m),f),M=-p*p+x*(x+2*m)+_);else x=h>0?-f:f,p=Math.max(0,-(h*x+d)),M=-p*p+x*(x+2*m)+_;return s&&s.copy(this.origin).addScaledVector(this.direction,p),l&&l.copy(vd).addScaledVector(eu,x),M}intersectSphere(e,i){ya.subVectors(e.center,this.origin);const s=ya.dot(this.direction),l=ya.dot(ya)-s*s,f=e.radius*e.radius;if(l>f)return null;const h=Math.sqrt(f-l),d=s-h,m=s+h;return m<0?null:d<0?this.at(m,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,f,h,d,m;const _=1/this.direction.x,v=1/this.direction.y,p=1/this.direction.z,x=this.origin;return _>=0?(s=(e.min.x-x.x)*_,l=(e.max.x-x.x)*_):(s=(e.max.x-x.x)*_,l=(e.min.x-x.x)*_),v>=0?(f=(e.min.y-x.y)*v,h=(e.max.y-x.y)*v):(f=(e.max.y-x.y)*v,h=(e.min.y-x.y)*v),s>h||f>l||((f>s||isNaN(s))&&(s=f),(h<l||isNaN(l))&&(l=h),p>=0?(d=(e.min.z-x.z)*p,m=(e.max.z-x.z)*p):(d=(e.max.z-x.z)*p,m=(e.min.z-x.z)*p),s>m||d>l)||((d>s||s!==s)&&(s=d),(m<l||l!==l)&&(l=m),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,ya)!==null}intersectTriangle(e,i,s,l,f){xd.subVectors(i,e),nu.subVectors(s,e),yd.crossVectors(xd,nu);let h=this.direction.dot(yd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;sr.subVectors(this.origin,e);const m=d*this.direction.dot(nu.crossVectors(sr,nu));if(m<0)return null;const _=d*this.direction.dot(xd.cross(sr));if(_<0||m+_>h)return null;const v=-d*sr.dot(yd);return v<0?null:this.at(v/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Je{constructor(e,i,s,l,f,h,d,m,_,v,p,x,M,E,A,S){Je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,h,d,m,_,v,p,x,M,E,A,S)}set(e,i,s,l,f,h,d,m,_,v,p,x,M,E,A,S){const y=this.elements;return y[0]=e,y[4]=i,y[8]=s,y[12]=l,y[1]=f,y[5]=h,y[9]=d,y[13]=m,y[2]=_,y[6]=v,y[10]=p,y[14]=x,y[3]=M,y[7]=E,y[11]=A,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Je().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/qs.setFromMatrixColumn(e,0).length(),f=1/qs.setFromMatrixColumn(e,1).length(),h=1/qs.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*f,i[5]=s[5]*f,i[6]=s[6]*f,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,f=e.z,h=Math.cos(s),d=Math.sin(s),m=Math.cos(l),_=Math.sin(l),v=Math.cos(f),p=Math.sin(f);if(e.order==="XYZ"){const x=h*v,M=h*p,E=d*v,A=d*p;i[0]=m*v,i[4]=-m*p,i[8]=_,i[1]=M+E*_,i[5]=x-A*_,i[9]=-d*m,i[2]=A-x*_,i[6]=E+M*_,i[10]=h*m}else if(e.order==="YXZ"){const x=m*v,M=m*p,E=_*v,A=_*p;i[0]=x+A*d,i[4]=E*d-M,i[8]=h*_,i[1]=h*p,i[5]=h*v,i[9]=-d,i[2]=M*d-E,i[6]=A+x*d,i[10]=h*m}else if(e.order==="ZXY"){const x=m*v,M=m*p,E=_*v,A=_*p;i[0]=x-A*d,i[4]=-h*p,i[8]=E+M*d,i[1]=M+E*d,i[5]=h*v,i[9]=A-x*d,i[2]=-h*_,i[6]=d,i[10]=h*m}else if(e.order==="ZYX"){const x=h*v,M=h*p,E=d*v,A=d*p;i[0]=m*v,i[4]=E*_-M,i[8]=x*_+A,i[1]=m*p,i[5]=A*_+x,i[9]=M*_-E,i[2]=-_,i[6]=d*m,i[10]=h*m}else if(e.order==="YZX"){const x=h*m,M=h*_,E=d*m,A=d*_;i[0]=m*v,i[4]=A-x*p,i[8]=E*p+M,i[1]=p,i[5]=h*v,i[9]=-d*v,i[2]=-_*v,i[6]=M*p+E,i[10]=x-A*p}else if(e.order==="XZY"){const x=h*m,M=h*_,E=d*m,A=d*_;i[0]=m*v,i[4]=-p,i[8]=_*v,i[1]=x*p+A,i[5]=h*v,i[9]=M*p-E,i[2]=E*p-M,i[6]=d*v,i[10]=A*p+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tb,e,eb)}lookAt(e,i,s){const l=this.elements;return ui.subVectors(e,i),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),or.crossVectors(s,ui),or.lengthSq()===0&&(Math.abs(s.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),or.crossVectors(s,ui)),or.normalize(),iu.crossVectors(ui,or),l[0]=or.x,l[4]=iu.x,l[8]=ui.x,l[1]=or.y,l[5]=iu.y,l[9]=ui.y,l[2]=or.z,l[6]=iu.z,l[10]=ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,h=s[0],d=s[4],m=s[8],_=s[12],v=s[1],p=s[5],x=s[9],M=s[13],E=s[2],A=s[6],S=s[10],y=s[14],I=s[3],L=s[7],U=s[11],X=s[15],H=l[0],O=l[4],z=l[8],D=l[12],w=l[1],B=l[5],et=l[9],nt=l[13],ct=l[2],lt=l[6],F=l[10],it=l[14],Z=l[3],_t=l[7],St=l[11],Ft=l[15];return f[0]=h*H+d*w+m*ct+_*Z,f[4]=h*O+d*B+m*lt+_*_t,f[8]=h*z+d*et+m*F+_*St,f[12]=h*D+d*nt+m*it+_*Ft,f[1]=v*H+p*w+x*ct+M*Z,f[5]=v*O+p*B+x*lt+M*_t,f[9]=v*z+p*et+x*F+M*St,f[13]=v*D+p*nt+x*it+M*Ft,f[2]=E*H+A*w+S*ct+y*Z,f[6]=E*O+A*B+S*lt+y*_t,f[10]=E*z+A*et+S*F+y*St,f[14]=E*D+A*nt+S*it+y*Ft,f[3]=I*H+L*w+U*ct+X*Z,f[7]=I*O+L*B+U*lt+X*_t,f[11]=I*z+L*et+U*F+X*St,f[15]=I*D+L*nt+U*it+X*Ft,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],f=e[12],h=e[1],d=e[5],m=e[9],_=e[13],v=e[2],p=e[6],x=e[10],M=e[14],E=e[3],A=e[7],S=e[11],y=e[15];return E*(+f*m*p-l*_*p-f*d*x+s*_*x+l*d*M-s*m*M)+A*(+i*m*M-i*_*x+f*h*x-l*h*M+l*_*v-f*m*v)+S*(+i*_*p-i*d*M-f*h*p+s*h*M+f*d*v-s*_*v)+y*(-l*d*v-i*m*p+i*d*x+l*h*p-s*h*x+s*m*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],m=e[6],_=e[7],v=e[8],p=e[9],x=e[10],M=e[11],E=e[12],A=e[13],S=e[14],y=e[15],I=p*S*_-A*x*_+A*m*M-d*S*M-p*m*y+d*x*y,L=E*x*_-v*S*_-E*m*M+h*S*M+v*m*y-h*x*y,U=v*A*_-E*p*_+E*d*M-h*A*M-v*d*y+h*p*y,X=E*p*m-v*A*m-E*d*x+h*A*x+v*d*S-h*p*S,H=i*I+s*L+l*U+f*X;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/H;return e[0]=I*O,e[1]=(A*x*f-p*S*f-A*l*M+s*S*M+p*l*y-s*x*y)*O,e[2]=(d*S*f-A*m*f+A*l*_-s*S*_-d*l*y+s*m*y)*O,e[3]=(p*m*f-d*x*f-p*l*_+s*x*_+d*l*M-s*m*M)*O,e[4]=L*O,e[5]=(v*S*f-E*x*f+E*l*M-i*S*M-v*l*y+i*x*y)*O,e[6]=(E*m*f-h*S*f-E*l*_+i*S*_+h*l*y-i*m*y)*O,e[7]=(h*x*f-v*m*f+v*l*_-i*x*_-h*l*M+i*m*M)*O,e[8]=U*O,e[9]=(E*p*f-v*A*f-E*s*M+i*A*M+v*s*y-i*p*y)*O,e[10]=(h*A*f-E*d*f+E*s*_-i*A*_-h*s*y+i*d*y)*O,e[11]=(v*d*f-h*p*f-v*s*_+i*p*_+h*s*M-i*d*M)*O,e[12]=X*O,e[13]=(v*A*l-E*p*l+E*s*x-i*A*x-v*s*S+i*p*S)*O,e[14]=(E*d*l-h*A*l-E*s*m+i*A*m+h*s*S-i*d*S)*O,e[15]=(h*p*l-v*d*l+v*s*m-i*p*m-h*s*x+i*d*x)*O,this}scale(e){const i=this.elements,s=e.x,l=e.y,f=e.z;return i[0]*=s,i[4]*=l,i[8]*=f,i[1]*=s,i[5]*=l,i[9]*=f,i[2]*=s,i[6]*=l,i[10]*=f,i[3]*=s,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),f=1-s,h=e.x,d=e.y,m=e.z,_=f*h,v=f*d;return this.set(_*h+s,_*d-l*m,_*m+l*d,0,_*d+l*m,v*d+s,v*m-l*h,0,_*m-l*d,v*m+l*h,f*m*m+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,f,h){return this.set(1,s,f,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,f=i._x,h=i._y,d=i._z,m=i._w,_=f+f,v=h+h,p=d+d,x=f*_,M=f*v,E=f*p,A=h*v,S=h*p,y=d*p,I=m*_,L=m*v,U=m*p,X=s.x,H=s.y,O=s.z;return l[0]=(1-(A+y))*X,l[1]=(M+U)*X,l[2]=(E-L)*X,l[3]=0,l[4]=(M-U)*H,l[5]=(1-(x+y))*H,l[6]=(S+I)*H,l[7]=0,l[8]=(E+L)*O,l[9]=(S-I)*O,l[10]=(1-(x+A))*O,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let f=qs.set(l[0],l[1],l[2]).length();const h=qs.set(l[4],l[5],l[6]).length(),d=qs.set(l[8],l[9],l[10]).length();this.determinant()<0&&(f=-f),e.x=l[12],e.y=l[13],e.z=l[14],Ui.copy(this);const _=1/f,v=1/h,p=1/d;return Ui.elements[0]*=_,Ui.elements[1]*=_,Ui.elements[2]*=_,Ui.elements[4]*=v,Ui.elements[5]*=v,Ui.elements[6]*=v,Ui.elements[8]*=p,Ui.elements[9]*=p,Ui.elements[10]*=p,i.setFromRotationMatrix(Ui),s.x=f,s.y=h,s.z=d,this}makePerspective(e,i,s,l,f,h,d=wa){const m=this.elements,_=2*f/(i-e),v=2*f/(s-l),p=(i+e)/(i-e),x=(s+l)/(s-l);let M,E;if(d===wa)M=-(h+f)/(h-f),E=-2*h*f/(h-f);else if(d===Ru)M=-h/(h-f),E=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=_,m[4]=0,m[8]=p,m[12]=0,m[1]=0,m[5]=v,m[9]=x,m[13]=0,m[2]=0,m[6]=0,m[10]=M,m[14]=E,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,s,l,f,h,d=wa){const m=this.elements,_=1/(i-e),v=1/(s-l),p=1/(h-f),x=(i+e)*_,M=(s+l)*v;let E,A;if(d===wa)E=(h+f)*p,A=-2*p;else if(d===Ru)E=f*p,A=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=2*_,m[4]=0,m[8]=0,m[12]=-x,m[1]=0,m[5]=2*v,m[9]=0,m[13]=-M,m[2]=0,m[6]=0,m[10]=A,m[14]=-E,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const qs=new $,Ui=new Je,tb=new $(0,0,0),eb=new $(1,1,1),or=new $,iu=new $,ui=new $,yv=new Je,Sv=new Al;class $i{constructor(e=0,i=0,s=0,l=$i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,f=l[0],h=l[4],d=l[8],m=l[1],_=l[5],v=l[9],p=l[2],x=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(Te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(x,_),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(m,_)):(this._y=Math.atan2(-p,f),this._z=0);break;case"ZXY":this._x=Math.asin(Te(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-p,M),this._z=Math.atan2(-h,_)):(this._y=0,this._z=Math.atan2(m,f));break;case"ZYX":this._y=Math.asin(-Te(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(m,f)):(this._x=0,this._z=Math.atan2(-h,_));break;case"YZX":this._z=Math.asin(Te(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-v,_),this._y=Math.atan2(-p,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(x,_),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return yv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yv,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Sv.setFromEuler(this),this.setFromQuaternion(Sv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$i.DEFAULT_ORDER="XYZ";class Hp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let nb=0;const Mv=new $,js=new Al,Sa=new Je,au=new $,gl=new $,ib=new $,ab=new Al,Ev=new $(1,0,0),bv=new $(0,1,0),Tv=new $(0,0,1),Av={type:"added"},rb={type:"removed"},Zs={type:"childadded",child:null},Sd={type:"childremoved",child:null};class An extends _o{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nb++}),this.uuid=vo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=An.DEFAULT_UP.clone();const e=new $,i=new $i,s=new Al,l=new $(1,1,1);function f(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(f),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Je},normalMatrix:{value:new he}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=An.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return js.setFromAxisAngle(e,i),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,i){return js.setFromAxisAngle(e,i),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(Ev,e)}rotateY(e){return this.rotateOnAxis(bv,e)}rotateZ(e){return this.rotateOnAxis(Tv,e)}translateOnAxis(e,i){return Mv.copy(e).applyQuaternion(this.quaternion),this.position.add(Mv.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Ev,e)}translateY(e){return this.translateOnAxis(bv,e)}translateZ(e){return this.translateOnAxis(Tv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sa.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?au.copy(e):au.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),gl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sa.lookAt(gl,au,this.up):Sa.lookAt(au,gl,this.up),this.quaternion.setFromRotationMatrix(Sa),l&&(Sa.extractRotation(l.matrixWorld),js.setFromRotationMatrix(Sa),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Av),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(rb),Sd.child=e,this.dispatchEvent(Sd),Sd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sa.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Av),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,e,ib),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,ab,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function f(d,m){return d[m.uuid]===void 0&&(d[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const m=d.shapes;if(Array.isArray(m))for(let _=0,v=m.length;_<v;_++){const p=m[_];f(e.shapes,p)}else f(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let m=0,_=this.material.length;m<_;m++)d.push(f(e.materials,this.material[m]));l.material=d}else l.material=f(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const m=this.animations[d];l.animations.push(f(e.animations,m))}}if(i){const d=h(e.geometries),m=h(e.materials),_=h(e.textures),v=h(e.images),p=h(e.shapes),x=h(e.skeletons),M=h(e.animations),E=h(e.nodes);d.length>0&&(s.geometries=d),m.length>0&&(s.materials=m),_.length>0&&(s.textures=_),v.length>0&&(s.images=v),p.length>0&&(s.shapes=p),x.length>0&&(s.skeletons=x),M.length>0&&(s.animations=M),E.length>0&&(s.nodes=E)}return s.object=l,s;function h(d){const m=[];for(const _ in d){const v=d[_];delete v.metadata,m.push(v)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}An.DEFAULT_UP=new $(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ni=new $,Ma=new $,Md=new $,Ea=new $,Ks=new $,Qs=new $,wv=new $,Ed=new $,bd=new $,Td=new $,Ad=new ke,wd=new ke,Rd=new ke;class Li{constructor(e=new $,i=new $,s=new $){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Ni.subVectors(e,i),l.cross(Ni);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(e,i,s,l,f){Ni.subVectors(l,i),Ma.subVectors(s,i),Md.subVectors(e,i);const h=Ni.dot(Ni),d=Ni.dot(Ma),m=Ni.dot(Md),_=Ma.dot(Ma),v=Ma.dot(Md),p=h*_-d*d;if(p===0)return f.set(0,0,0),null;const x=1/p,M=(_*m-d*v)*x,E=(h*v-d*m)*x;return f.set(1-M-E,E,M)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,Ea)===null?!1:Ea.x>=0&&Ea.y>=0&&Ea.x+Ea.y<=1}static getInterpolation(e,i,s,l,f,h,d,m){return this.getBarycoord(e,i,s,l,Ea)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(f,Ea.x),m.addScaledVector(h,Ea.y),m.addScaledVector(d,Ea.z),m)}static getInterpolatedAttribute(e,i,s,l,f,h){return Ad.setScalar(0),wd.setScalar(0),Rd.setScalar(0),Ad.fromBufferAttribute(e,i),wd.fromBufferAttribute(e,s),Rd.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(Ad,f.x),h.addScaledVector(wd,f.y),h.addScaledVector(Rd,f.z),h}static isFrontFacing(e,i,s,l){return Ni.subVectors(s,i),Ma.subVectors(e,i),Ni.cross(Ma).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),Ma.subVectors(this.a,this.b),Ni.cross(Ma).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Li.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,f){return Li.getInterpolation(e,this.a,this.b,this.c,i,s,l,f)}containsPoint(e){return Li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,f=this.c;let h,d;Ks.subVectors(l,s),Qs.subVectors(f,s),Ed.subVectors(e,s);const m=Ks.dot(Ed),_=Qs.dot(Ed);if(m<=0&&_<=0)return i.copy(s);bd.subVectors(e,l);const v=Ks.dot(bd),p=Qs.dot(bd);if(v>=0&&p<=v)return i.copy(l);const x=m*p-v*_;if(x<=0&&m>=0&&v<=0)return h=m/(m-v),i.copy(s).addScaledVector(Ks,h);Td.subVectors(e,f);const M=Ks.dot(Td),E=Qs.dot(Td);if(E>=0&&M<=E)return i.copy(f);const A=M*_-m*E;if(A<=0&&_>=0&&E<=0)return d=_/(_-E),i.copy(s).addScaledVector(Qs,d);const S=v*E-M*p;if(S<=0&&p-v>=0&&M-E>=0)return wv.subVectors(f,l),d=(p-v)/(p-v+(M-E)),i.copy(l).addScaledVector(wv,d);const y=1/(S+A+x);return h=A*y,d=x*y,i.copy(s).addScaledVector(Ks,h).addScaledVector(Qs,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Lx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},lr={h:0,s:0,l:0},ru={h:0,s:0,l:0};function Cd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Re{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=zn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Oe.toWorkingColorSpace(this,i),this}setRGB(e,i,s,l=Oe.workingColorSpace){return this.r=e,this.g=i,this.b=s,Oe.toWorkingColorSpace(this,l),this}setHSL(e,i,s,l=Oe.workingColorSpace){if(e=Ip(e,1),i=Te(i,0,1),s=Te(s,0,1),i===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+i):s+i-s*i,h=2*s-f;this.r=Cd(h,f,e+1/3),this.g=Cd(h,f,e),this.b=Cd(h,f,e-1/3)}return Oe.toWorkingColorSpace(this,l),this}setStyle(e,i=zn){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=l[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=zn){const s=Lx[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ra(e.r),this.g=Ra(e.g),this.b=Ra(e.b),this}copyLinearToSRGB(e){return this.r=oo(e.r),this.g=oo(e.g),this.b=oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zn){return Oe.fromWorkingColorSpace(Gn.copy(this),e),Math.round(Te(Gn.r*255,0,255))*65536+Math.round(Te(Gn.g*255,0,255))*256+Math.round(Te(Gn.b*255,0,255))}getHexString(e=zn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Oe.workingColorSpace){Oe.fromWorkingColorSpace(Gn.copy(this),i);const s=Gn.r,l=Gn.g,f=Gn.b,h=Math.max(s,l,f),d=Math.min(s,l,f);let m,_;const v=(d+h)/2;if(d===h)m=0,_=0;else{const p=h-d;switch(_=v<=.5?p/(h+d):p/(2-h-d),h){case s:m=(l-f)/p+(l<f?6:0);break;case l:m=(f-s)/p+2;break;case f:m=(s-l)/p+4;break}m/=6}return e.h=m,e.s=_,e.l=v,e}getRGB(e,i=Oe.workingColorSpace){return Oe.fromWorkingColorSpace(Gn.copy(this),i),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=zn){Oe.fromWorkingColorSpace(Gn.copy(this),e);const i=Gn.r,s=Gn.g,l=Gn.b;return e!==zn?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(lr),this.setHSL(lr.h+e,lr.s+i,lr.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(lr),e.getHSL(ru);const s=Ml(lr.h,ru.h,i),l=Ml(lr.s,ru.s,i),f=Ml(lr.l,ru.l,i);return this.setHSL(s,l,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,f=e.elements;return this.r=f[0]*i+f[3]*s+f[6]*l,this.g=f[1]*i+f[4]*s+f[7]*l,this.b=f[2]*i+f[5]*s+f[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gn=new Re;Re.NAMES=Lx;let sb=0;class xo extends _o{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sb++}),this.uuid=vo(),this.name="",this.type="Material",this.blending=ao,this.side=mr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vd,this.blendDst=kd,this.blendEquation=Kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=lo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vs,this.stencilZFail=Vs,this.stencilZPass=Vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==ao&&(s.blending=this.blending),this.side!==mr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Vd&&(s.blendSrc=this.blendSrc),this.blendDst!==kd&&(s.blendDst=this.blendDst),this.blendEquation!==Kr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==lo&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hv&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vs&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Vs&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Vs&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(f){const h=[];for(const d in f){const m=f[d];delete m.metadata,h.push(m)}return h}if(i){const f=l(e.textures),h=l(e.images);f.length>0&&(s.textures=f),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let f=0;f!==l;++f)s[f]=i[f].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Cu extends xo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=gx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const dn=new $,su=new Ne;let ob=0;class Ii{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ob++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=dv,this.updateRanges=[],this.gpuType=Aa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)su.fromBufferAttribute(this,i),su.applyMatrix3(e),this.setXY(i,su.x,su.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)dn.fromBufferAttribute(this,i),dn.applyMatrix3(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)dn.fromBufferAttribute(this,i),dn.applyMatrix4(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)dn.fromBufferAttribute(this,i),dn.applyNormalMatrix(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)dn.fromBufferAttribute(this,i),dn.transformDirection(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=no(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=qn(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=no(i,this.array)),i}setX(e,i){return this.normalized&&(i=qn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=no(i,this.array)),i}setY(e,i){return this.normalized&&(i=qn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=no(i,this.array)),i}setZ(e,i){return this.normalized&&(i=qn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=no(i,this.array)),i}setW(e,i){return this.normalized&&(i=qn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=qn(i,this.array),s=qn(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=qn(i,this.array),s=qn(s,this.array),l=qn(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,f){return e*=this.itemSize,this.normalized&&(i=qn(i,this.array),s=qn(s,this.array),l=qn(l,this.array),f=qn(f,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==dv&&(e.usage=this.usage),e}}class Ox extends Ii{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class Px extends Ii{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class Ji extends Ii{constructor(e,i,s){super(new Float32Array(e),i,s)}}let lb=0;const Mi=new Je,Dd=new An,Js=new $,fi=new wl,_l=new wl,Tn=new $;class ta extends _o{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lb++}),this.uuid=vo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ux(e)?Px:Ox)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new he().getNormalMatrix(e);s.applyNormalMatrix(f),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,i,s){return Mi.makeTranslation(e,i,s),this.applyMatrix4(Mi),this}scale(e,i,s){return Mi.makeScale(e,i,s),this.applyMatrix4(Mi),this}lookAt(e){return Dd.lookAt(e),Dd.updateMatrix(),this.applyMatrix4(Dd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,f=e.length;l<f;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Ji(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const f=e[l];i.setXYZ(l,f.x,f.y,f.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const f=i[s];fi.setFromBufferAttribute(f),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Uu);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){const s=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];_l.setFromBufferAttribute(d),this.morphTargetsRelative?(Tn.addVectors(fi.min,_l.min),fi.expandByPoint(Tn),Tn.addVectors(fi.max,_l.max),fi.expandByPoint(Tn)):(fi.expandByPoint(_l.min),fi.expandByPoint(_l.max))}fi.getCenter(s);let l=0;for(let f=0,h=e.count;f<h;f++)Tn.fromBufferAttribute(e,f),l=Math.max(l,s.distanceToSquared(Tn));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],m=this.morphTargetsRelative;for(let _=0,v=d.count;_<v;_++)Tn.fromBufferAttribute(d,_),m&&(Js.fromBufferAttribute(e,_),Tn.add(Js)),l=Math.max(l,s.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ii(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],m=[];for(let z=0;z<s.count;z++)d[z]=new $,m[z]=new $;const _=new $,v=new $,p=new $,x=new Ne,M=new Ne,E=new Ne,A=new $,S=new $;function y(z,D,w){_.fromBufferAttribute(s,z),v.fromBufferAttribute(s,D),p.fromBufferAttribute(s,w),x.fromBufferAttribute(f,z),M.fromBufferAttribute(f,D),E.fromBufferAttribute(f,w),v.sub(_),p.sub(_),M.sub(x),E.sub(x);const B=1/(M.x*E.y-E.x*M.y);isFinite(B)&&(A.copy(v).multiplyScalar(E.y).addScaledVector(p,-M.y).multiplyScalar(B),S.copy(p).multiplyScalar(M.x).addScaledVector(v,-E.x).multiplyScalar(B),d[z].add(A),d[D].add(A),d[w].add(A),m[z].add(S),m[D].add(S),m[w].add(S))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let z=0,D=I.length;z<D;++z){const w=I[z],B=w.start,et=w.count;for(let nt=B,ct=B+et;nt<ct;nt+=3)y(e.getX(nt+0),e.getX(nt+1),e.getX(nt+2))}const L=new $,U=new $,X=new $,H=new $;function O(z){X.fromBufferAttribute(l,z),H.copy(X);const D=d[z];L.copy(D),L.sub(X.multiplyScalar(X.dot(D))).normalize(),U.crossVectors(H,D);const B=U.dot(m[z])<0?-1:1;h.setXYZW(z,L.x,L.y,L.z,B)}for(let z=0,D=I.length;z<D;++z){const w=I[z],B=w.start,et=w.count;for(let nt=B,ct=B+et;nt<ct;nt+=3)O(e.getX(nt+0)),O(e.getX(nt+1)),O(e.getX(nt+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Ii(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let x=0,M=s.count;x<M;x++)s.setXYZ(x,0,0,0);const l=new $,f=new $,h=new $,d=new $,m=new $,_=new $,v=new $,p=new $;if(e)for(let x=0,M=e.count;x<M;x+=3){const E=e.getX(x+0),A=e.getX(x+1),S=e.getX(x+2);l.fromBufferAttribute(i,E),f.fromBufferAttribute(i,A),h.fromBufferAttribute(i,S),v.subVectors(h,f),p.subVectors(l,f),v.cross(p),d.fromBufferAttribute(s,E),m.fromBufferAttribute(s,A),_.fromBufferAttribute(s,S),d.add(v),m.add(v),_.add(v),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(A,m.x,m.y,m.z),s.setXYZ(S,_.x,_.y,_.z)}else for(let x=0,M=i.count;x<M;x+=3)l.fromBufferAttribute(i,x+0),f.fromBufferAttribute(i,x+1),h.fromBufferAttribute(i,x+2),v.subVectors(h,f),p.subVectors(l,f),v.cross(p),s.setXYZ(x+0,v.x,v.y,v.z),s.setXYZ(x+1,v.x,v.y,v.z),s.setXYZ(x+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Tn.fromBufferAttribute(e,i),Tn.normalize(),e.setXYZ(i,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(d,m){const _=d.array,v=d.itemSize,p=d.normalized,x=new _.constructor(m.length*v);let M=0,E=0;for(let A=0,S=m.length;A<S;A++){d.isInterleavedBufferAttribute?M=m[A]*d.data.stride+d.offset:M=m[A]*v;for(let y=0;y<v;y++)x[E++]=_[M++]}return new Ii(x,v,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ta,s=this.index.array,l=this.attributes;for(const d in l){const m=l[d],_=e(m,s);i.setAttribute(d,_)}const f=this.morphAttributes;for(const d in f){const m=[],_=f[d];for(let v=0,p=_.length;v<p;v++){const x=_[v],M=e(x,s);m.push(M)}i.morphAttributes[d]=m}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,m=h.length;d<m;d++){const _=h[d];i.addGroup(_.start,_.count,_.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const _ in m)m[_]!==void 0&&(e[_]=m[_]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const m in s){const _=s[m];e.data.attributes[m]=_.toJSON(e.data)}const l={};let f=!1;for(const m in this.morphAttributes){const _=this.morphAttributes[m],v=[];for(let p=0,x=_.length;p<x;p++){const M=_[p];v.push(M.toJSON(e.data))}v.length>0&&(l[m]=v,f=!0)}f&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(i));const l=e.attributes;for(const _ in l){const v=l[_];this.setAttribute(_,v.clone(i))}const f=e.morphAttributes;for(const _ in f){const v=[],p=f[_];for(let x=0,M=p.length;x<M;x++)v.push(p[x].clone(i));this.morphAttributes[_]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let _=0,v=h.length;_<v;_++){const p=h[_];this.addGroup(p.start,p.count,p.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Rv=new Je,Vr=new Fp,ou=new Uu,Cv=new $,lu=new $,cu=new $,uu=new $,Ud=new $,fu=new $,Dv=new $,hu=new $;class pe extends An{constructor(e=new ta,i=new Cu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,f=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(f&&d){fu.set(0,0,0);for(let m=0,_=f.length;m<_;m++){const v=d[m],p=f[m];v!==0&&(Ud.fromBufferAttribute(p,e),h?fu.addScaledVector(Ud,v):fu.addScaledVector(Ud.sub(i),v))}i.add(fu)}return i}raycast(e,i){const s=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),ou.copy(s.boundingSphere),ou.applyMatrix4(f),Vr.copy(e.ray).recast(e.near),!(ou.containsPoint(Vr.origin)===!1&&(Vr.intersectSphere(ou,Cv)===null||Vr.origin.distanceToSquared(Cv)>(e.far-e.near)**2))&&(Rv.copy(f).invert(),Vr.copy(e.ray).applyMatrix4(Rv),!(s.boundingBox!==null&&Vr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Vr)))}_computeIntersections(e,i,s){let l;const f=this.geometry,h=this.material,d=f.index,m=f.attributes.position,_=f.attributes.uv,v=f.attributes.uv1,p=f.attributes.normal,x=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,A=x.length;E<A;E++){const S=x[E],y=h[S.materialIndex],I=Math.max(S.start,M.start),L=Math.min(d.count,Math.min(S.start+S.count,M.start+M.count));for(let U=I,X=L;U<X;U+=3){const H=d.getX(U),O=d.getX(U+1),z=d.getX(U+2);l=du(this,y,e,s,_,v,p,H,O,z),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const E=Math.max(0,M.start),A=Math.min(d.count,M.start+M.count);for(let S=E,y=A;S<y;S+=3){const I=d.getX(S),L=d.getX(S+1),U=d.getX(S+2);l=du(this,h,e,s,_,v,p,I,L,U),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(h))for(let E=0,A=x.length;E<A;E++){const S=x[E],y=h[S.materialIndex],I=Math.max(S.start,M.start),L=Math.min(m.count,Math.min(S.start+S.count,M.start+M.count));for(let U=I,X=L;U<X;U+=3){const H=U,O=U+1,z=U+2;l=du(this,y,e,s,_,v,p,H,O,z),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const E=Math.max(0,M.start),A=Math.min(m.count,M.start+M.count);for(let S=E,y=A;S<y;S+=3){const I=S,L=S+1,U=S+2;l=du(this,h,e,s,_,v,p,I,L,U),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function cb(o,e,i,s,l,f,h,d){let m;if(e.side===ei?m=s.intersectTriangle(h,f,l,!0,d):m=s.intersectTriangle(l,f,h,e.side===mr,d),m===null)return null;hu.copy(d),hu.applyMatrix4(o.matrixWorld);const _=i.ray.origin.distanceTo(hu);return _<i.near||_>i.far?null:{distance:_,point:hu.clone(),object:o}}function du(o,e,i,s,l,f,h,d,m,_){o.getVertexPosition(d,lu),o.getVertexPosition(m,cu),o.getVertexPosition(_,uu);const v=cb(o,e,i,s,lu,cu,uu,Dv);if(v){const p=new $;Li.getBarycoord(Dv,lu,cu,uu,p),l&&(v.uv=Li.getInterpolatedAttribute(l,d,m,_,p,new Ne)),f&&(v.uv1=Li.getInterpolatedAttribute(f,d,m,_,p,new Ne)),h&&(v.normal=Li.getInterpolatedAttribute(h,d,m,_,p,new $),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const x={a:d,b:m,c:_,normal:new $,materialIndex:0};Li.getNormal(lu,cu,uu,x.normal),v.face=x,v.barycoord=p}return v}class sn extends ta{constructor(e=1,i=1,s=1,l=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:f,depthSegments:h};const d=this;l=Math.floor(l),f=Math.floor(f),h=Math.floor(h);const m=[],_=[],v=[],p=[];let x=0,M=0;E("z","y","x",-1,-1,s,i,e,h,f,0),E("z","y","x",1,-1,s,i,-e,h,f,1),E("x","z","y",1,1,e,s,i,l,h,2),E("x","z","y",1,-1,e,s,-i,l,h,3),E("x","y","z",1,-1,e,i,s,l,f,4),E("x","y","z",-1,-1,e,i,-s,l,f,5),this.setIndex(m),this.setAttribute("position",new Ji(_,3)),this.setAttribute("normal",new Ji(v,3)),this.setAttribute("uv",new Ji(p,2));function E(A,S,y,I,L,U,X,H,O,z,D){const w=U/O,B=X/z,et=U/2,nt=X/2,ct=H/2,lt=O+1,F=z+1;let it=0,Z=0;const _t=new $;for(let St=0;St<F;St++){const Ft=St*B-nt;for(let Wt=0;Wt<lt;Wt++){const Kt=Wt*w-et;_t[A]=Kt*I,_t[S]=Ft*L,_t[y]=ct,_.push(_t.x,_t.y,_t.z),_t[A]=0,_t[S]=0,_t[y]=H>0?1:-1,v.push(_t.x,_t.y,_t.z),p.push(Wt/O),p.push(1-St/z),it+=1}}for(let St=0;St<z;St++)for(let Ft=0;Ft<O;Ft++){const Wt=x+Ft+lt*St,Kt=x+Ft+lt*(St+1),C=x+(Ft+1)+lt*(St+1),Y=x+(Ft+1)+lt*St;m.push(Wt,Kt,Y),m.push(Kt,C,Y),Z+=6}d.addGroup(M,Z,D),M+=Z,x+=it}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function go(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function jn(o){const e={};for(let i=0;i<o.length;i++){const s=go(o[i]);for(const l in s)e[l]=s[l]}return e}function ub(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function zx(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Oe.workingColorSpace}const fb={clone:go,merge:jn};var hb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,db=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gr extends xo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hb,this.fragmentShader=db,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=go(e.uniforms),this.uniformsGroups=ub(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class Ix extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=wa}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const cr=new $,Uv=new Ne,Nv=new Ne;class ti extends Ix{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=mo*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Sl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mo*2*Math.atan(Math.tan(Sl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cr.x,cr.y).multiplyScalar(-e/cr.z),cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(cr.x,cr.y).multiplyScalar(-e/cr.z)}getViewSize(e,i){return this.getViewBounds(e,Uv,Nv),i.subVectors(Nv,Uv)}setViewOffset(e,i,s,l,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Sl*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,f=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const m=h.fullWidth,_=h.fullHeight;f+=h.offsetX*l/m,i-=h.offsetY*s/_,l*=h.width/m,s*=h.height/_}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const $s=-90,to=1;class pb extends An{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new ti($s,to,e,i);l.layers=this.layers,this.add(l);const f=new ti($s,to,e,i);f.layers=this.layers,this.add(f);const h=new ti($s,to,e,i);h.layers=this.layers,this.add(h);const d=new ti($s,to,e,i);d.layers=this.layers,this.add(d);const m=new ti($s,to,e,i);m.layers=this.layers,this.add(m);const _=new ti($s,to,e,i);_.layers=this.layers,this.add(_)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,f,h,d,m]=i;for(const _ of i)this.remove(_);if(e===wa)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Ru)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const _ of i)this.add(_),_.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,m,_,v]=this.children,p=e.getRenderTarget(),x=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const A=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,f),e.setRenderTarget(s,1,l),e.render(i,h),e.setRenderTarget(s,2,l),e.render(i,d),e.setRenderTarget(s,3,l),e.render(i,m),e.setRenderTarget(s,4,l),e.render(i,_),s.texture.generateMipmaps=A,e.setRenderTarget(s,5,l),e.render(i,v),e.setRenderTarget(p,x,M),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class Bx extends Vn{constructor(e,i,s,l,f,h,d,m,_,v){e=e!==void 0?e:[],i=i!==void 0?i:co,super(e,i,s,l,f,h,d,m,_,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class mb extends ts{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new Bx(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Oi}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new sn(5,5,5),f=new gr({name:"CubemapFromEquirect",uniforms:go(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ei,blending:hr});f.uniforms.tEquirect.value=i;const h=new pe(l,f),d=i.minFilter;return i.minFilter===fr&&(i.minFilter=Oi),new pb(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i,s,l){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(f)}}class xl extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gb={type:"move"};class Nd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,f=null,h=null;const d=this._targetRay,m=this._grip,_=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(_&&e.hand){h=!0;for(const A of e.hand.values()){const S=i.getJointPose(A,s),y=this._getHandJoint(_,A);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}const v=_.joints["index-finger-tip"],p=_.joints["thumb-tip"],x=v.position.distanceTo(p.position),M=.02,E=.005;_.inputState.pinching&&x>M+E?(_.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!_.inputState.pinching&&x<=M-E&&(_.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,s),f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,f.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(f.linearVelocity)):m.hasLinearVelocity=!1,f.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(f.angularVelocity)):m.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&f!==null&&(l=f),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(gb)))}return d!==null&&(d.visible=l!==null),m!==null&&(m.visible=f!==null),_!==null&&(_.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new xl;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class Gp{constructor(e,i=1,s=1e3){this.isFog=!0,this.name="",this.color=new Re(e),this.near=i,this.far=s}clone(){return new Gp(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class _b extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Ld=new $,vb=new $,xb=new he;class jr{constructor(e=new $(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=Ld.subVectors(s,i).cross(vb.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(Ld),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/l;return f<0||f>1?null:i.copy(e.start).addScaledVector(s,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||xb.getNormalMatrix(e),l=this.coplanarPoint(Ld).applyMatrix4(e),f=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const kr=new Uu,pu=new $;class Vp{constructor(e=new jr,i=new jr,s=new jr,l=new jr,f=new jr,h=new jr){this.planes=[e,i,s,l,f,h]}set(e,i,s,l,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=wa){const s=this.planes,l=e.elements,f=l[0],h=l[1],d=l[2],m=l[3],_=l[4],v=l[5],p=l[6],x=l[7],M=l[8],E=l[9],A=l[10],S=l[11],y=l[12],I=l[13],L=l[14],U=l[15];if(s[0].setComponents(m-f,x-_,S-M,U-y).normalize(),s[1].setComponents(m+f,x+_,S+M,U+y).normalize(),s[2].setComponents(m+h,x+v,S+E,U+I).normalize(),s[3].setComponents(m-h,x-v,S-E,U-I).normalize(),s[4].setComponents(m-d,x-p,S-A,U-L).normalize(),i===wa)s[5].setComponents(m+d,x+p,S+A,U+L).normalize();else if(i===Ru)s[5].setComponents(d,p,A,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),kr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),kr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(kr)}intersectsSprite(e){return kr.center.set(0,0,0),kr.radius=.7071067811865476,kr.applyMatrix4(e.matrixWorld),this.intersectsSphere(kr)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(pu.x=l.normal.x>0?e.max.x:e.min.x,pu.y=l.normal.y>0?e.max.y:e.min.y,pu.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(pu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Fx extends xo{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Lv=new Je,Ap=new Fp,mu=new Uu,gu=new $;class yb extends An{constructor(e=new ta,i=new Fx){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){const s=this.geometry,l=this.matrixWorld,f=e.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),mu.copy(s.boundingSphere),mu.applyMatrix4(l),mu.radius+=f,e.ray.intersectsSphere(mu)===!1)return;Lv.copy(l).invert(),Ap.copy(e.ray).applyMatrix4(Lv);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),m=d*d,_=s.index,p=s.attributes.position;if(_!==null){const x=Math.max(0,h.start),M=Math.min(_.count,h.start+h.count);for(let E=x,A=M;E<A;E++){const S=_.getX(E);gu.fromBufferAttribute(p,S),Ov(gu,S,m,l,e,i,this)}}else{const x=Math.max(0,h.start),M=Math.min(p.count,h.start+h.count);for(let E=x,A=M;E<A;E++)gu.fromBufferAttribute(p,E),Ov(gu,E,m,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function Ov(o,e,i,s,l,f,h){const d=Ap.distanceSqToPoint(o);if(d<i){const m=new $;Ap.closestPointToPoint(o,m),m.applyMatrix4(s);const _=l.ray.origin.distanceTo(m);if(_<l.near||_>l.far)return;f.push({distance:_,distanceToRay:Math.sqrt(d),point:m,index:e,face:null,faceIndex:null,barycoord:null,object:h})}}class pr extends Vn{constructor(e,i,s,l,f,h,d,m,_){super(e,i,s,l,f,h,d,m,_),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Hx extends Vn{constructor(e,i,s,l,f,h,d,m,_,v=ro){if(v!==ro&&v!==ho)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&v===ro&&(s=$r),s===void 0&&v===ho&&(s=fo),super(null,l,f,h,d,m,v,s,_),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=d!==void 0?d:zi,this.minFilter=m!==void 0?m:zi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class kp extends ta{constructor(e=1,i=1,s=1,l=32,f=1,h=!1,d=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:f,openEnded:h,thetaStart:d,thetaLength:m};const _=this;l=Math.floor(l),f=Math.floor(f);const v=[],p=[],x=[],M=[];let E=0;const A=[],S=s/2;let y=0;I(),h===!1&&(e>0&&L(!0),i>0&&L(!1)),this.setIndex(v),this.setAttribute("position",new Ji(p,3)),this.setAttribute("normal",new Ji(x,3)),this.setAttribute("uv",new Ji(M,2));function I(){const U=new $,X=new $;let H=0;const O=(i-e)/s;for(let z=0;z<=f;z++){const D=[],w=z/f,B=w*(i-e)+e;for(let et=0;et<=l;et++){const nt=et/l,ct=nt*m+d,lt=Math.sin(ct),F=Math.cos(ct);X.x=B*lt,X.y=-w*s+S,X.z=B*F,p.push(X.x,X.y,X.z),U.set(lt,O,F).normalize(),x.push(U.x,U.y,U.z),M.push(nt,1-w),D.push(E++)}A.push(D)}for(let z=0;z<l;z++)for(let D=0;D<f;D++){const w=A[D][z],B=A[D+1][z],et=A[D+1][z+1],nt=A[D][z+1];(e>0||D!==0)&&(v.push(w,B,nt),H+=3),(i>0||D!==f-1)&&(v.push(B,et,nt),H+=3)}_.addGroup(y,H,0),y+=H}function L(U){const X=E,H=new Ne,O=new $;let z=0;const D=U===!0?e:i,w=U===!0?1:-1;for(let et=1;et<=l;et++)p.push(0,S*w,0),x.push(0,w,0),M.push(.5,.5),E++;const B=E;for(let et=0;et<=l;et++){const ct=et/l*m+d,lt=Math.cos(ct),F=Math.sin(ct);O.x=D*F,O.y=S*w,O.z=D*lt,p.push(O.x,O.y,O.z),x.push(0,w,0),H.x=lt*.5+.5,H.y=F*.5*w+.5,M.push(H.x,H.y),E++}for(let et=0;et<l;et++){const nt=X+et,ct=B+et;U===!0?v.push(ct,ct+1,nt):v.push(ct+1,ct,nt),z+=3}_.addGroup(y,z,U===!0?1:2),y+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kp(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Xp extends kp{constructor(e=1,i=1,s=32,l=1,f=!1,h=0,d=Math.PI*2){super(0,e,i,s,l,f,h,d),this.type="ConeGeometry",this.parameters={radius:e,height:i,radialSegments:s,heightSegments:l,openEnded:f,thetaStart:h,thetaLength:d}}static fromJSON(e){return new Xp(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ei extends ta{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const f=e/2,h=i/2,d=Math.floor(s),m=Math.floor(l),_=d+1,v=m+1,p=e/d,x=i/m,M=[],E=[],A=[],S=[];for(let y=0;y<v;y++){const I=y*x-h;for(let L=0;L<_;L++){const U=L*p-f;E.push(U,-I,0),A.push(0,0,1),S.push(L/d),S.push(1-y/m)}}for(let y=0;y<m;y++)for(let I=0;I<d;I++){const L=I+_*y,U=I+_*(y+1),X=I+1+_*(y+1),H=I+1+_*y;M.push(L,U,H),M.push(U,X,H)}this.setIndex(M),this.setAttribute("position",new Ji(E,3)),this.setAttribute("normal",new Ji(A,3)),this.setAttribute("uv",new Ji(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ei(e.width,e.height,e.widthSegments,e.heightSegments)}}class Pn extends xo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cx,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Sb extends xo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_E,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Mb extends xo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Pv={enabled:!1,files:{},add:function(o,e){this.enabled!==!1&&(this.files[o]=e)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class Eb{constructor(e,i,s){const l=this;let f=!1,h=0,d=0,m;const _=[];this.onStart=void 0,this.onLoad=e,this.onProgress=i,this.onError=s,this.itemStart=function(v){d++,f===!1&&l.onStart!==void 0&&l.onStart(v,h,d),f=!0},this.itemEnd=function(v){h++,l.onProgress!==void 0&&l.onProgress(v,h,d),h===d&&(f=!1,l.onLoad!==void 0&&l.onLoad())},this.itemError=function(v){l.onError!==void 0&&l.onError(v)},this.resolveURL=function(v){return m?m(v):v},this.setURLModifier=function(v){return m=v,this},this.addHandler=function(v,p){return _.push(v,p),this},this.removeHandler=function(v){const p=_.indexOf(v);return p!==-1&&_.splice(p,2),this},this.getHandler=function(v){for(let p=0,x=_.length;p<x;p+=2){const M=_[p],E=_[p+1];if(M.global&&(M.lastIndex=0),M.test(v))return E}return null}}}const bb=new Eb;class Wp{constructor(e){this.manager=e!==void 0?e:bb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,i){const s=this;return new Promise(function(l,f){s.load(e,l,i,f)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Wp.DEFAULT_MATERIAL_NAME="__DEFAULT";class Tb extends Wp{constructor(e){super(e)}load(e,i,s,l){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const f=this,h=Pv.get(e);if(h!==void 0)return f.manager.itemStart(e),setTimeout(function(){i&&i(h),f.manager.itemEnd(e)},0),h;const d=bl("img");function m(){v(),Pv.add(e,this),i&&i(this),f.manager.itemEnd(e)}function _(p){v(),l&&l(p),f.manager.itemError(e),f.manager.itemEnd(e)}function v(){d.removeEventListener("load",m,!1),d.removeEventListener("error",_,!1)}return d.addEventListener("load",m,!1),d.addEventListener("error",_,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(d.crossOrigin=this.crossOrigin),f.manager.itemStart(e),d.src=e,d}}class Ab extends Wp{constructor(e){super(e)}load(e,i,s,l){const f=new Vn,h=new Tb(this.manager);return h.setCrossOrigin(this.crossOrigin),h.setPath(this.path),h.load(e,function(d){f.image=d,f.needsUpdate=!0,i!==void 0&&i(f)},s,l),f}}class Yp extends An{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class wb extends Yp{constructor(e,i,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const Od=new Je,zv=new $,Iv=new $;class Gx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vp,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,s=this.matrix;zv.setFromMatrixPosition(e.matrixWorld),i.position.copy(zv),Iv.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(Iv),i.updateMatrixWorld(),Od.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Od),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Od)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Rb extends Gx{constructor(){super(new ti(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const i=this.camera,s=mo*2*e.angle*this.focus,l=this.mapSize.width/this.mapSize.height,f=e.distance||i.far;(s!==i.fov||l!==i.aspect||f!==i.far)&&(i.fov=s,i.aspect=l,i.far=f,i.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Cb extends Yp{constructor(e,i,s=0,l=Math.PI/3,f=0,h=2){super(e,i),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.distance=s,this.angle=l,this.penumbra=f,this.decay=h,this.map=null,this.shadow=new Rb}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Bv=new Je,vl=new $,Pd=new $;class Db extends Gx{constructor(){super(new ti(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ne(4,2),this._viewportCount=6,this._viewports=[new ke(2,1,1,1),new ke(0,1,1,1),new ke(3,1,1,1),new ke(1,1,1,1),new ke(3,0,1,1),new ke(1,0,1,1)],this._cubeDirections=[new $(1,0,0),new $(-1,0,0),new $(0,0,1),new $(0,0,-1),new $(0,1,0),new $(0,-1,0)],this._cubeUps=[new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,0,1),new $(0,0,-1)]}updateMatrices(e,i=0){const s=this.camera,l=this.matrix,f=e.distance||s.far;f!==s.far&&(s.far=f,s.updateProjectionMatrix()),vl.setFromMatrixPosition(e.matrixWorld),s.position.copy(vl),Pd.copy(s.position),Pd.add(this._cubeDirections[i]),s.up.copy(this._cubeUps[i]),s.lookAt(Pd),s.updateMatrixWorld(),l.makeTranslation(-vl.x,-vl.y,-vl.z),Bv.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bv)}}class Ub extends Yp{constructor(e,i,s=0,l=2){super(e,i),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=l,this.shadow=new Db}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Nb extends Ix{constructor(e=-1,i=1,s=1,l=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=s-e,h=s+e,d=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const _=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=_*this.view.offsetX,h=f+_*this.view.width,d-=v*this.view.offsetY,m=d-v*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,m,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class Lb extends ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}const Fv=new Je;class Ob{constructor(e,i,s=0,l=1/0){this.ray=new Fp(e,i),this.near=s,this.far=l,this.camera=null,this.layers=new Hp,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return Fv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fv),this}intersectObject(e,i=!0,s=[]){return wp(e,this,s,i),s.sort(Hv),s}intersectObjects(e,i=!0,s=[]){for(let l=0,f=e.length;l<f;l++)wp(e[l],this,s,i);return s.sort(Hv),s}}function Hv(o,e){return o.distance-e.distance}function wp(o,e,i,s){let l=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(l=!1),l===!0&&s===!0){const f=o.children;for(let h=0,d=f.length;h<d;h++)wp(f[h],e,i,!0)}}function Gv(o,e,i,s){const l=Pb(s);switch(i){case Mx:return o*e;case bx:return o*e;case Tx:return o*e*2;case Ax:return o*e/l.components*l.byteLength;case Op:return o*e/l.components*l.byteLength;case wx:return o*e*2/l.components*l.byteLength;case Pp:return o*e*2/l.components*l.byteLength;case Ex:return o*e*3/l.components*l.byteLength;case Pi:return o*e*4/l.components*l.byteLength;case zp:return o*e*4/l.components*l.byteLength;case yu:case Su:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Mu:case Eu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case ep:case ip:return Math.max(o,16)*Math.max(e,8)/4;case tp:case np:return Math.max(o,8)*Math.max(e,8)/2;case ap:case rp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case sp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case op:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case lp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case cp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case up:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case fp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case hp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case dp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case pp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case mp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case gp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case _p:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case vp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case xp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case yp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case bu:case Sp:case Mp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Rx:case Ep:return Math.ceil(o/4)*Math.ceil(e/4)*8;case bp:case Tp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Pb(o){switch(o){case Ca:case xx:return{byteLength:1,components:1};case El:case yx:case Tl:return{byteLength:2,components:1};case Np:case Lp:return{byteLength:2,components:4};case $r:case Up:case Aa:return{byteLength:4,components:1};case Sx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Dp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Dp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Vx(){let o=null,e=!1,i=null,s=null;function l(f,h){i(f,h),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function zb(o){const e=new WeakMap;function i(d,m){const _=d.array,v=d.usage,p=_.byteLength,x=o.createBuffer();o.bindBuffer(m,x),o.bufferData(m,_,v),d.onUploadCallback();let M;if(_ instanceof Float32Array)M=o.FLOAT;else if(_ instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(_ instanceof Int16Array)M=o.SHORT;else if(_ instanceof Uint32Array)M=o.UNSIGNED_INT;else if(_ instanceof Int32Array)M=o.INT;else if(_ instanceof Int8Array)M=o.BYTE;else if(_ instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(_ instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+_);return{buffer:x,type:M,bytesPerElement:_.BYTES_PER_ELEMENT,version:d.version,size:p}}function s(d,m,_){const v=m.array,p=m.updateRanges;if(o.bindBuffer(_,d),p.length===0)o.bufferSubData(_,0,v);else{p.sort((M,E)=>M.start-E.start);let x=0;for(let M=1;M<p.length;M++){const E=p[x],A=p[M];A.start<=E.start+E.count+1?E.count=Math.max(E.count,A.start+A.count-E.start):(++x,p[x]=A)}p.length=x+1;for(let M=0,E=p.length;M<E;M++){const A=p[M];o.bufferSubData(_,A.start*v.BYTES_PER_ELEMENT,v,A.start,A.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const m=e.get(d);m&&(o.deleteBuffer(m.buffer),e.delete(d))}function h(d,m){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const _=e.get(d);if(_===void 0)e.set(d,i(d,m));else if(_.version<d.version){if(_.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(_.buffer,d,m),_.version=d.version}}return{get:l,remove:f,update:h}}var Ib=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bb=`#ifdef USE_ALPHAHASH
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
#endif`,Fb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kb=`#ifdef USE_AOMAP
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
#endif`,Xb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wb=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Yb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kb=`#ifdef USE_IRIDESCENCE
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
#endif`,Qb=`#ifdef USE_BUMPMAP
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
#endif`,Jb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$b=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,eT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,iT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,aT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rT=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,sT=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,oT=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,lT=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,cT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dT="gl_FragColor = linearToOutputTexel( gl_FragColor );",pT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,gT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_T=`#ifdef USE_ENVMAP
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
#endif`,vT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,yT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ST=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,MT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ET=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bT=`#ifdef USE_GRADIENTMAP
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
}`,TT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,AT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,RT=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,CT=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,DT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,UT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,NT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,LT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,OT=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,PT=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,zT=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,IT=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,BT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,FT=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,HT=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GT=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,VT=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,XT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,WT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,YT=`#if defined( USE_POINTS_UV )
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
#endif`,qT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ZT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,KT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,QT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,JT=`#ifdef USE_MORPHTARGETS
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
#endif`,$T=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,e1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,n1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,r1=`#ifdef USE_NORMALMAP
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
#endif`,s1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,h1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,x1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,y1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,S1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,M1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E1=`#ifdef USE_SKINNING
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
#endif`,b1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T1=`#ifdef USE_SKINNING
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
#endif`,A1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D1=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,U1=`#ifdef USE_TRANSMISSION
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
#endif`,N1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const z1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I1=`uniform sampler2D t2D;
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
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V1=`#include <common>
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
}`,k1=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,X1=`#define DISTANCE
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
}`,W1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j1=`uniform float scale;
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
}`,Z1=`uniform vec3 diffuse;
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
}`,K1=`#include <common>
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
}`,Q1=`uniform vec3 diffuse;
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
}`,J1=`#define LAMBERT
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
}`,$1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,tA=`#define MATCAP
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
}`,eA=`#define MATCAP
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
}`,nA=`#define NORMAL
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
}`,iA=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,aA=`#define PHONG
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
}`,rA=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,sA=`#define STANDARD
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
}`,oA=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,lA=`#define TOON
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
}`,cA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,uA=`uniform float size;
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
}`,fA=`uniform vec3 diffuse;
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
}`,hA=`#include <common>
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
}`,dA=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,pA=`uniform float rotation;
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
}`,mA=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:Ib,alphahash_pars_fragment:Bb,alphamap_fragment:Fb,alphamap_pars_fragment:Hb,alphatest_fragment:Gb,alphatest_pars_fragment:Vb,aomap_fragment:kb,aomap_pars_fragment:Xb,batching_pars_vertex:Wb,batching_vertex:Yb,begin_vertex:qb,beginnormal_vertex:jb,bsdfs:Zb,iridescence_fragment:Kb,bumpmap_pars_fragment:Qb,clipping_planes_fragment:Jb,clipping_planes_pars_fragment:$b,clipping_planes_pars_vertex:tT,clipping_planes_vertex:eT,color_fragment:nT,color_pars_fragment:iT,color_pars_vertex:aT,color_vertex:rT,common:sT,cube_uv_reflection_fragment:oT,defaultnormal_vertex:lT,displacementmap_pars_vertex:cT,displacementmap_vertex:uT,emissivemap_fragment:fT,emissivemap_pars_fragment:hT,colorspace_fragment:dT,colorspace_pars_fragment:pT,envmap_fragment:mT,envmap_common_pars_fragment:gT,envmap_pars_fragment:_T,envmap_pars_vertex:vT,envmap_physical_pars_fragment:CT,envmap_vertex:xT,fog_vertex:yT,fog_pars_vertex:ST,fog_fragment:MT,fog_pars_fragment:ET,gradientmap_pars_fragment:bT,lightmap_pars_fragment:TT,lights_lambert_fragment:AT,lights_lambert_pars_fragment:wT,lights_pars_begin:RT,lights_toon_fragment:DT,lights_toon_pars_fragment:UT,lights_phong_fragment:NT,lights_phong_pars_fragment:LT,lights_physical_fragment:OT,lights_physical_pars_fragment:PT,lights_fragment_begin:zT,lights_fragment_maps:IT,lights_fragment_end:BT,logdepthbuf_fragment:FT,logdepthbuf_pars_fragment:HT,logdepthbuf_pars_vertex:GT,logdepthbuf_vertex:VT,map_fragment:kT,map_pars_fragment:XT,map_particle_fragment:WT,map_particle_pars_fragment:YT,metalnessmap_fragment:qT,metalnessmap_pars_fragment:jT,morphinstance_vertex:ZT,morphcolor_vertex:KT,morphnormal_vertex:QT,morphtarget_pars_vertex:JT,morphtarget_vertex:$T,normal_fragment_begin:t1,normal_fragment_maps:e1,normal_pars_fragment:n1,normal_pars_vertex:i1,normal_vertex:a1,normalmap_pars_fragment:r1,clearcoat_normal_fragment_begin:s1,clearcoat_normal_fragment_maps:o1,clearcoat_pars_fragment:l1,iridescence_pars_fragment:c1,opaque_fragment:u1,packing:f1,premultiplied_alpha_fragment:h1,project_vertex:d1,dithering_fragment:p1,dithering_pars_fragment:m1,roughnessmap_fragment:g1,roughnessmap_pars_fragment:_1,shadowmap_pars_fragment:v1,shadowmap_pars_vertex:x1,shadowmap_vertex:y1,shadowmask_pars_fragment:S1,skinbase_vertex:M1,skinning_pars_vertex:E1,skinning_vertex:b1,skinnormal_vertex:T1,specularmap_fragment:A1,specularmap_pars_fragment:w1,tonemapping_fragment:R1,tonemapping_pars_fragment:C1,transmission_fragment:D1,transmission_pars_fragment:U1,uv_pars_fragment:N1,uv_pars_vertex:L1,uv_vertex:O1,worldpos_vertex:P1,background_vert:z1,background_frag:I1,backgroundCube_vert:B1,backgroundCube_frag:F1,cube_vert:H1,cube_frag:G1,depth_vert:V1,depth_frag:k1,distanceRGBA_vert:X1,distanceRGBA_frag:W1,equirect_vert:Y1,equirect_frag:q1,linedashed_vert:j1,linedashed_frag:Z1,meshbasic_vert:K1,meshbasic_frag:Q1,meshlambert_vert:J1,meshlambert_frag:$1,meshmatcap_vert:tA,meshmatcap_frag:eA,meshnormal_vert:nA,meshnormal_frag:iA,meshphong_vert:aA,meshphong_frag:rA,meshphysical_vert:sA,meshphysical_frag:oA,meshtoon_vert:lA,meshtoon_frag:cA,points_vert:uA,points_frag:fA,shadow_vert:hA,shadow_frag:dA,sprite_vert:pA,sprite_frag:mA},Nt={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},Ki={basic:{uniforms:jn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:jn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Re(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:jn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:jn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:jn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Re(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:jn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:jn([Nt.points,Nt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:jn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:jn([Nt.common,Nt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:jn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:jn([Nt.sprite,Nt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:jn([Nt.common,Nt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:jn([Nt.lights,Nt.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Ki.physical={uniforms:jn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};const _u={r:0,b:0,g:0},Xr=new $i,gA=new Je;function _A(o,e,i,s,l,f,h){const d=new Re(0);let m=f===!0?0:1,_,v,p=null,x=0,M=null;function E(L){let U=L.isScene===!0?L.background:null;return U&&U.isTexture&&(U=(L.backgroundBlurriness>0?i:e).get(U)),U}function A(L){let U=!1;const X=E(L);X===null?y(d,m):X&&X.isColor&&(y(X,1),U=!0);const H=o.xr.getEnvironmentBlendMode();H==="additive"?s.buffers.color.setClear(0,0,0,1,h):H==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||U)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(L,U){const X=E(U);X&&(X.isCubeTexture||X.mapping===Du)?(v===void 0&&(v=new pe(new sn(1,1,1),new gr({name:"BackgroundCubeMaterial",uniforms:go(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(H,O,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),Xr.copy(U.backgroundRotation),Xr.x*=-1,Xr.y*=-1,Xr.z*=-1,X.isCubeTexture&&X.isRenderTargetTexture===!1&&(Xr.y*=-1,Xr.z*=-1),v.material.uniforms.envMap.value=X,v.material.uniforms.flipEnvMap.value=X.isCubeTexture&&X.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(gA.makeRotationFromEuler(Xr)),v.material.toneMapped=Oe.getTransfer(X.colorSpace)!==Ve,(p!==X||x!==X.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,p=X,x=X.version,M=o.toneMapping),v.layers.enableAll(),L.unshift(v,v.geometry,v.material,0,0,null)):X&&X.isTexture&&(_===void 0&&(_=new pe(new Ei(2,2),new gr({name:"BackgroundMaterial",uniforms:go(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:mr,depthTest:!1,depthWrite:!1,fog:!1})),_.geometry.deleteAttribute("normal"),Object.defineProperty(_.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(_)),_.material.uniforms.t2D.value=X,_.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,_.material.toneMapped=Oe.getTransfer(X.colorSpace)!==Ve,X.matrixAutoUpdate===!0&&X.updateMatrix(),_.material.uniforms.uvTransform.value.copy(X.matrix),(p!==X||x!==X.version||M!==o.toneMapping)&&(_.material.needsUpdate=!0,p=X,x=X.version,M=o.toneMapping),_.layers.enableAll(),L.unshift(_,_.geometry,_.material,0,0,null))}function y(L,U){L.getRGB(_u,zx(o)),s.buffers.color.setClear(_u.r,_u.g,_u.b,U,h)}function I(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0)}return{getClearColor:function(){return d},setClearColor:function(L,U=1){d.set(L),m=U,y(d,m)},getClearAlpha:function(){return m},setClearAlpha:function(L){m=L,y(d,m)},render:A,addToRenderList:S,dispose:I}}function vA(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=x(null);let f=l,h=!1;function d(w,B,et,nt,ct){let lt=!1;const F=p(nt,et,B);f!==F&&(f=F,_(f.object)),lt=M(w,nt,et,ct),lt&&E(w,nt,et,ct),ct!==null&&e.update(ct,o.ELEMENT_ARRAY_BUFFER),(lt||h)&&(h=!1,U(w,B,et,nt),ct!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ct).buffer))}function m(){return o.createVertexArray()}function _(w){return o.bindVertexArray(w)}function v(w){return o.deleteVertexArray(w)}function p(w,B,et){const nt=et.wireframe===!0;let ct=s[w.id];ct===void 0&&(ct={},s[w.id]=ct);let lt=ct[B.id];lt===void 0&&(lt={},ct[B.id]=lt);let F=lt[nt];return F===void 0&&(F=x(m()),lt[nt]=F),F}function x(w){const B=[],et=[],nt=[];for(let ct=0;ct<i;ct++)B[ct]=0,et[ct]=0,nt[ct]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:et,attributeDivisors:nt,object:w,attributes:{},index:null}}function M(w,B,et,nt){const ct=f.attributes,lt=B.attributes;let F=0;const it=et.getAttributes();for(const Z in it)if(it[Z].location>=0){const St=ct[Z];let Ft=lt[Z];if(Ft===void 0&&(Z==="instanceMatrix"&&w.instanceMatrix&&(Ft=w.instanceMatrix),Z==="instanceColor"&&w.instanceColor&&(Ft=w.instanceColor)),St===void 0||St.attribute!==Ft||Ft&&St.data!==Ft.data)return!0;F++}return f.attributesNum!==F||f.index!==nt}function E(w,B,et,nt){const ct={},lt=B.attributes;let F=0;const it=et.getAttributes();for(const Z in it)if(it[Z].location>=0){let St=lt[Z];St===void 0&&(Z==="instanceMatrix"&&w.instanceMatrix&&(St=w.instanceMatrix),Z==="instanceColor"&&w.instanceColor&&(St=w.instanceColor));const Ft={};Ft.attribute=St,St&&St.data&&(Ft.data=St.data),ct[Z]=Ft,F++}f.attributes=ct,f.attributesNum=F,f.index=nt}function A(){const w=f.newAttributes;for(let B=0,et=w.length;B<et;B++)w[B]=0}function S(w){y(w,0)}function y(w,B){const et=f.newAttributes,nt=f.enabledAttributes,ct=f.attributeDivisors;et[w]=1,nt[w]===0&&(o.enableVertexAttribArray(w),nt[w]=1),ct[w]!==B&&(o.vertexAttribDivisor(w,B),ct[w]=B)}function I(){const w=f.newAttributes,B=f.enabledAttributes;for(let et=0,nt=B.length;et<nt;et++)B[et]!==w[et]&&(o.disableVertexAttribArray(et),B[et]=0)}function L(w,B,et,nt,ct,lt,F){F===!0?o.vertexAttribIPointer(w,B,et,ct,lt):o.vertexAttribPointer(w,B,et,nt,ct,lt)}function U(w,B,et,nt){A();const ct=nt.attributes,lt=et.getAttributes(),F=B.defaultAttributeValues;for(const it in lt){const Z=lt[it];if(Z.location>=0){let _t=ct[it];if(_t===void 0&&(it==="instanceMatrix"&&w.instanceMatrix&&(_t=w.instanceMatrix),it==="instanceColor"&&w.instanceColor&&(_t=w.instanceColor)),_t!==void 0){const St=_t.normalized,Ft=_t.itemSize,Wt=e.get(_t);if(Wt===void 0)continue;const Kt=Wt.buffer,C=Wt.type,Y=Wt.bytesPerElement,mt=C===o.INT||C===o.UNSIGNED_INT||_t.gpuType===Up;if(_t.isInterleavedBufferAttribute){const ht=_t.data,Tt=ht.stride,kt=_t.offset;if(ht.isInstancedInterleavedBuffer){for(let Dt=0;Dt<Z.locationSize;Dt++)y(Z.location+Dt,ht.meshPerAttribute);w.isInstancedMesh!==!0&&nt._maxInstanceCount===void 0&&(nt._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Dt=0;Dt<Z.locationSize;Dt++)S(Z.location+Dt);o.bindBuffer(o.ARRAY_BUFFER,Kt);for(let Dt=0;Dt<Z.locationSize;Dt++)L(Z.location+Dt,Ft/Z.locationSize,C,St,Tt*Y,(kt+Ft/Z.locationSize*Dt)*Y,mt)}else{if(_t.isInstancedBufferAttribute){for(let ht=0;ht<Z.locationSize;ht++)y(Z.location+ht,_t.meshPerAttribute);w.isInstancedMesh!==!0&&nt._maxInstanceCount===void 0&&(nt._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let ht=0;ht<Z.locationSize;ht++)S(Z.location+ht);o.bindBuffer(o.ARRAY_BUFFER,Kt);for(let ht=0;ht<Z.locationSize;ht++)L(Z.location+ht,Ft/Z.locationSize,C,St,Ft*Y,Ft/Z.locationSize*ht*Y,mt)}}else if(F!==void 0){const St=F[it];if(St!==void 0)switch(St.length){case 2:o.vertexAttrib2fv(Z.location,St);break;case 3:o.vertexAttrib3fv(Z.location,St);break;case 4:o.vertexAttrib4fv(Z.location,St);break;default:o.vertexAttrib1fv(Z.location,St)}}}}I()}function X(){z();for(const w in s){const B=s[w];for(const et in B){const nt=B[et];for(const ct in nt)v(nt[ct].object),delete nt[ct];delete B[et]}delete s[w]}}function H(w){if(s[w.id]===void 0)return;const B=s[w.id];for(const et in B){const nt=B[et];for(const ct in nt)v(nt[ct].object),delete nt[ct];delete B[et]}delete s[w.id]}function O(w){for(const B in s){const et=s[B];if(et[w.id]===void 0)continue;const nt=et[w.id];for(const ct in nt)v(nt[ct].object),delete nt[ct];delete et[w.id]}}function z(){D(),h=!0,f!==l&&(f=l,_(f.object))}function D(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:z,resetDefaultState:D,dispose:X,releaseStatesOfGeometry:H,releaseStatesOfProgram:O,initAttributes:A,enableAttribute:S,disableUnusedAttributes:I}}function xA(o,e,i){let s;function l(_){s=_}function f(_,v){o.drawArrays(s,_,v),i.update(v,s,1)}function h(_,v,p){p!==0&&(o.drawArraysInstanced(s,_,v,p),i.update(v,s,p))}function d(_,v,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,_,0,v,0,p);let M=0;for(let E=0;E<p;E++)M+=v[E];i.update(M,s,1)}function m(_,v,p,x){if(p===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let E=0;E<_.length;E++)h(_[E],v[E],x[E]);else{M.multiDrawArraysInstancedWEBGL(s,_,0,v,0,x,0,p);let E=0;for(let A=0;A<p;A++)E+=v[A]*x[A];i.update(E,s,1)}}this.setMode=l,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=m}function yA(o,e,i,s){let l;function f(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(O){return!(O!==Pi&&s.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(O){const z=O===Tl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==Ca&&s.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Aa&&!z)}function m(O){if(O==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let _=i.precision!==void 0?i.precision:"highp";const v=m(_);v!==_&&(console.warn("THREE.WebGLRenderer:",_,"not supported, using",v,"instead."),_=v);const p=i.logarithmicDepthBuffer===!0,x=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),I=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),L=o.getParameter(o.MAX_VARYING_VECTORS),U=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),X=E>0,H=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:m,textureFormatReadable:h,textureTypeReadable:d,precision:_,logarithmicDepthBuffer:p,reverseDepthBuffer:x,maxTextures:M,maxVertexTextures:E,maxTextureSize:A,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:I,maxVaryings:L,maxFragmentUniforms:U,vertexTextures:X,maxSamples:H}}function SA(o){const e=this;let i=null,s=0,l=!1,f=!1;const h=new jr,d=new he,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(p,x){const M=p.length!==0||x||s!==0||l;return l=x,s=p.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(p,x){i=v(p,x,0)},this.setState=function(p,x,M){const E=p.clippingPlanes,A=p.clipIntersection,S=p.clipShadows,y=o.get(p);if(!l||E===null||E.length===0||f&&!S)f?v(null):_();else{const I=f?0:s,L=I*4;let U=y.clippingState||null;m.value=U,U=v(E,x,L,M);for(let X=0;X!==L;++X)U[X]=i[X];y.clippingState=U,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=I}};function _(){m.value!==i&&(m.value=i,m.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(p,x,M,E){const A=p!==null?p.length:0;let S=null;if(A!==0){if(S=m.value,E!==!0||S===null){const y=M+A*4,I=x.matrixWorldInverse;d.getNormalMatrix(I),(S===null||S.length<y)&&(S=new Float32Array(y));for(let L=0,U=M;L!==A;++L,U+=4)h.copy(p[L]).applyMatrix4(I,d),h.normal.toArray(S,U),S[U+3]=h.constant}m.value=S,m.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,S}}function MA(o){let e=new WeakMap;function i(h,d){return d===Qd?h.mapping=co:d===Jd&&(h.mapping=uo),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===Qd||d===Jd)if(e.has(h)){const m=e.get(h).texture;return i(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const _=new mb(m.height);return _.fromEquirectangularTexture(o,h),e.set(h,_),h.addEventListener("dispose",l),i(_.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(){e=new WeakMap}return{get:s,dispose:f}}const io=4,Vv=[.125,.215,.35,.446,.526,.582],Qr=20,zd=new Nb,kv=new Re;let Id=null,Bd=0,Fd=0,Hd=!1;const Zr=(1+Math.sqrt(5))/2,eo=1/Zr,Xv=[new $(-Zr,eo,0),new $(Zr,eo,0),new $(-eo,0,Zr),new $(eo,0,Zr),new $(0,Zr,-eo),new $(0,Zr,eo),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)],EA=new $;class Wv{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100,f={}){const{size:h=256,position:d=EA}=f;Id=this._renderer.getRenderTarget(),Bd=this._renderer.getActiveCubeFace(),Fd=this._renderer.getActiveMipmapLevel(),Hd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,s,l,m,d),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Id,Bd,Fd),this._renderer.xr.enabled=Hd,e.scissorTest=!1,vu(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===co||e.mapping===uo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Id=this._renderer.getRenderTarget(),Bd=this._renderer.getActiveCubeFace(),Fd=this._renderer.getActiveMipmapLevel(),Hd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Oi,minFilter:Oi,generateMipmaps:!1,type:Tl,format:Pi,colorSpace:po,depthBuffer:!1},l=Yv(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yv(e,i,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bA(f)),this._blurMaterial=TA(f,e,i)}return l}_compileMaterial(e){const i=new pe(this._lodPlanes[0],e);this._renderer.compile(i,zd)}_sceneToCubeUV(e,i,s,l,f){const m=new ti(90,1,i,s),_=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],p=this._renderer,x=p.autoClear,M=p.toneMapping;p.getClearColor(kv),p.toneMapping=dr,p.autoClear=!1;const E=new Cu({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1}),A=new pe(new sn,E);let S=!1;const y=e.background;y?y.isColor&&(E.color.copy(y),e.background=null,S=!0):(E.color.copy(kv),S=!0);for(let I=0;I<6;I++){const L=I%3;L===0?(m.up.set(0,_[I],0),m.position.set(f.x,f.y,f.z),m.lookAt(f.x+v[I],f.y,f.z)):L===1?(m.up.set(0,0,_[I]),m.position.set(f.x,f.y,f.z),m.lookAt(f.x,f.y+v[I],f.z)):(m.up.set(0,_[I],0),m.position.set(f.x,f.y,f.z),m.lookAt(f.x,f.y,f.z+v[I]));const U=this._cubeSize;vu(l,L*U,I>2?U:0,U,U),p.setRenderTarget(l),S&&p.render(A,m),p.render(e,m)}A.geometry.dispose(),A.material.dispose(),p.toneMapping=M,p.autoClear=x,e.background=y}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===co||e.mapping===uo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=jv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qv());const f=l?this._cubemapMaterial:this._equirectMaterial,h=new pe(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=e;const m=this._cubeSize;vu(i,0,0,3*m,2*m),s.setRenderTarget(i),s.render(h,zd)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let f=1;f<l;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=Xv[(l-f-1)%Xv.length];this._blur(e,f-1,f,h,d)}i.autoClear=s}_blur(e,i,s,l,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,l,"latitudinal",f),this._halfBlur(h,e,s,s,l,"longitudinal",f)}_halfBlur(e,i,s,l,f,h,d){const m=this._renderer,_=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,p=new pe(this._lodPlanes[l],_),x=_.uniforms,M=this._sizeLods[s]-1,E=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Qr-1),A=f/E,S=isFinite(f)?1+Math.floor(v*A):Qr;S>Qr&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Qr}`);const y=[];let I=0;for(let O=0;O<Qr;++O){const z=O/A,D=Math.exp(-z*z/2);y.push(D),O===0?I+=D:O<S&&(I+=2*D)}for(let O=0;O<y.length;O++)y[O]=y[O]/I;x.envMap.value=e.texture,x.samples.value=S,x.weights.value=y,x.latitudinal.value=h==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:L}=this;x.dTheta.value=E,x.mipInt.value=L-s;const U=this._sizeLods[l],X=3*U*(l>L-io?l-L+io:0),H=4*(this._cubeSize-U);vu(i,X,H,3*U,2*U),m.setRenderTarget(i),m.render(p,zd)}}function bA(o){const e=[],i=[],s=[];let l=o;const f=o-io+1+Vv.length;for(let h=0;h<f;h++){const d=Math.pow(2,l);i.push(d);let m=1/d;h>o-io?m=Vv[h-o+io-1]:h===0&&(m=0),s.push(m);const _=1/(d-2),v=-_,p=1+_,x=[v,v,p,v,p,p,v,v,p,p,v,p],M=6,E=6,A=3,S=2,y=1,I=new Float32Array(A*E*M),L=new Float32Array(S*E*M),U=new Float32Array(y*E*M);for(let H=0;H<M;H++){const O=H%3*2/3-1,z=H>2?0:-1,D=[O,z,0,O+2/3,z,0,O+2/3,z+1,0,O,z,0,O+2/3,z+1,0,O,z+1,0];I.set(D,A*E*H),L.set(x,S*E*H);const w=[H,H,H,H,H,H];U.set(w,y*E*H)}const X=new ta;X.setAttribute("position",new Ii(I,A)),X.setAttribute("uv",new Ii(L,S)),X.setAttribute("faceIndex",new Ii(U,y)),e.push(X),l>io&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function Yv(o,e,i){const s=new ts(o,e,i);return s.texture.mapping=Du,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function vu(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function TA(o,e,i){const s=new Float32Array(Qr),l=new $(0,1,0);return new gr({name:"SphericalGaussianBlur",defines:{n:Qr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:qp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:hr,depthTest:!1,depthWrite:!1})}function qv(){return new gr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:hr,depthTest:!1,depthWrite:!1})}function jv(){return new gr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hr,depthTest:!1,depthWrite:!1})}function qp(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function AA(o){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const m=d.mapping,_=m===Qd||m===Jd,v=m===co||m===uo;if(_||v){let p=e.get(d);const x=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new Wv(o)),p=_?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{const M=d.image;return _&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new Wv(o)),p=_?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",f),p.texture):null}}}return d}function l(d){let m=0;const _=6;for(let v=0;v<_;v++)d[v]!==void 0&&m++;return m===_}function f(d){const m=d.target;m.removeEventListener("dispose",f);const _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function wA(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&qr("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function RA(o,e,i,s){const l={},f=new WeakMap;function h(p){const x=p.target;x.index!==null&&e.remove(x.index);for(const E in x.attributes)e.remove(x.attributes[E]);x.removeEventListener("dispose",h),delete l[x.id];const M=f.get(x);M&&(e.remove(M),f.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function d(p,x){return l[x.id]===!0||(x.addEventListener("dispose",h),l[x.id]=!0,i.memory.geometries++),x}function m(p){const x=p.attributes;for(const M in x)e.update(x[M],o.ARRAY_BUFFER)}function _(p){const x=[],M=p.index,E=p.attributes.position;let A=0;if(M!==null){const I=M.array;A=M.version;for(let L=0,U=I.length;L<U;L+=3){const X=I[L+0],H=I[L+1],O=I[L+2];x.push(X,H,H,O,O,X)}}else if(E!==void 0){const I=E.array;A=E.version;for(let L=0,U=I.length/3-1;L<U;L+=3){const X=L+0,H=L+1,O=L+2;x.push(X,H,H,O,O,X)}}else return;const S=new(Ux(x)?Px:Ox)(x,1);S.version=A;const y=f.get(p);y&&e.remove(y),f.set(p,S)}function v(p){const x=f.get(p);if(x){const M=p.index;M!==null&&x.version<M.version&&_(p)}else _(p);return f.get(p)}return{get:d,update:m,getWireframeAttribute:v}}function CA(o,e,i){let s;function l(x){s=x}let f,h;function d(x){f=x.type,h=x.bytesPerElement}function m(x,M){o.drawElements(s,M,f,x*h),i.update(M,s,1)}function _(x,M,E){E!==0&&(o.drawElementsInstanced(s,M,f,x*h,E),i.update(M,s,E))}function v(x,M,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,x,0,E);let S=0;for(let y=0;y<E;y++)S+=M[y];i.update(S,s,1)}function p(x,M,E,A){if(E===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let y=0;y<x.length;y++)_(x[y]/h,M[y],A[y]);else{S.multiDrawElementsInstancedWEBGL(s,M,0,f,x,0,A,0,E);let y=0;for(let I=0;I<E;I++)y+=M[I]*A[I];i.update(y,s,1)}}this.setMode=l,this.setIndex=d,this.render=m,this.renderInstances=_,this.renderMultiDraw=v,this.renderMultiDrawInstances=p}function DA(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function UA(o,e,i){const s=new WeakMap,l=new ke;function f(h,d,m){const _=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,p=v!==void 0?v.length:0;let x=s.get(d);if(x===void 0||x.count!==p){let w=function(){z.dispose(),s.delete(d),d.removeEventListener("dispose",w)};var M=w;x!==void 0&&x.texture.dispose();const E=d.morphAttributes.position!==void 0,A=d.morphAttributes.normal!==void 0,S=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],I=d.morphAttributes.normal||[],L=d.morphAttributes.color||[];let U=0;E===!0&&(U=1),A===!0&&(U=2),S===!0&&(U=3);let X=d.attributes.position.count*U,H=1;X>e.maxTextureSize&&(H=Math.ceil(X/e.maxTextureSize),X=e.maxTextureSize);const O=new Float32Array(X*H*4*p),z=new Nx(O,X,H,p);z.type=Aa,z.needsUpdate=!0;const D=U*4;for(let B=0;B<p;B++){const et=y[B],nt=I[B],ct=L[B],lt=X*H*4*B;for(let F=0;F<et.count;F++){const it=F*D;E===!0&&(l.fromBufferAttribute(et,F),O[lt+it+0]=l.x,O[lt+it+1]=l.y,O[lt+it+2]=l.z,O[lt+it+3]=0),A===!0&&(l.fromBufferAttribute(nt,F),O[lt+it+4]=l.x,O[lt+it+5]=l.y,O[lt+it+6]=l.z,O[lt+it+7]=0),S===!0&&(l.fromBufferAttribute(ct,F),O[lt+it+8]=l.x,O[lt+it+9]=l.y,O[lt+it+10]=l.z,O[lt+it+11]=ct.itemSize===4?l.w:1)}}x={count:p,texture:z,size:new Ne(X,H)},s.set(d,x),d.addEventListener("dispose",w)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let E=0;for(let S=0;S<_.length;S++)E+=_[S];const A=d.morphTargetsRelative?1:1-E;m.getUniforms().setValue(o,"morphTargetBaseInfluence",A),m.getUniforms().setValue(o,"morphTargetInfluences",_)}m.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),m.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:f}}function NA(o,e,i,s){let l=new WeakMap;function f(m){const _=s.render.frame,v=m.geometry,p=e.get(m,v);if(l.get(p)!==_&&(e.update(p),l.set(p,_)),m.isInstancedMesh&&(m.hasEventListener("dispose",d)===!1&&m.addEventListener("dispose",d),l.get(m)!==_&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),l.set(m,_))),m.isSkinnedMesh){const x=m.skeleton;l.get(x)!==_&&(x.update(),l.set(x,_))}return p}function h(){l=new WeakMap}function d(m){const _=m.target;_.removeEventListener("dispose",d),i.remove(_.instanceMatrix),_.instanceColor!==null&&i.remove(_.instanceColor)}return{update:f,dispose:h}}const kx=new Vn,Zv=new Hx(1,1),Xx=new Nx,Wx=new JE,Yx=new Bx,Kv=[],Qv=[],Jv=new Float32Array(16),$v=new Float32Array(9),tx=new Float32Array(4);function yo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let f=Kv[l];if(f===void 0&&(f=new Float32Array(l),Kv[l]=f),e!==0){s.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function _n(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function vn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function Nu(o,e){let i=Qv[e];i===void 0&&(i=new Int32Array(e),Qv[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function LA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function OA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2fv(this.addr,e),vn(i,e)}}function PA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(_n(i,e))return;o.uniform3fv(this.addr,e),vn(i,e)}}function zA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4fv(this.addr,e),vn(i,e)}}function IA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),vn(i,e)}else{if(_n(i,s))return;tx.set(s),o.uniformMatrix2fv(this.addr,!1,tx),vn(i,s)}}function BA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),vn(i,e)}else{if(_n(i,s))return;$v.set(s),o.uniformMatrix3fv(this.addr,!1,$v),vn(i,s)}}function FA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),vn(i,e)}else{if(_n(i,s))return;Jv.set(s),o.uniformMatrix4fv(this.addr,!1,Jv),vn(i,s)}}function HA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function GA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2iv(this.addr,e),vn(i,e)}}function VA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3iv(this.addr,e),vn(i,e)}}function kA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4iv(this.addr,e),vn(i,e)}}function XA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function WA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2uiv(this.addr,e),vn(i,e)}}function YA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3uiv(this.addr,e),vn(i,e)}}function qA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4uiv(this.addr,e),vn(i,e)}}function jA(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?(Zv.compareFunction=Dx,f=Zv):f=kx,i.setTexture2D(e||f,l)}function ZA(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||Wx,l)}function KA(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||Yx,l)}function QA(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||Xx,l)}function JA(o){switch(o){case 5126:return LA;case 35664:return OA;case 35665:return PA;case 35666:return zA;case 35674:return IA;case 35675:return BA;case 35676:return FA;case 5124:case 35670:return HA;case 35667:case 35671:return GA;case 35668:case 35672:return VA;case 35669:case 35673:return kA;case 5125:return XA;case 36294:return WA;case 36295:return YA;case 36296:return qA;case 35678:case 36198:case 36298:case 36306:case 35682:return jA;case 35679:case 36299:case 36307:return ZA;case 35680:case 36300:case 36308:case 36293:return KA;case 36289:case 36303:case 36311:case 36292:return QA}}function $A(o,e){o.uniform1fv(this.addr,e)}function t2(o,e){const i=yo(e,this.size,2);o.uniform2fv(this.addr,i)}function e2(o,e){const i=yo(e,this.size,3);o.uniform3fv(this.addr,i)}function n2(o,e){const i=yo(e,this.size,4);o.uniform4fv(this.addr,i)}function i2(o,e){const i=yo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function a2(o,e){const i=yo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function r2(o,e){const i=yo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function s2(o,e){o.uniform1iv(this.addr,e)}function o2(o,e){o.uniform2iv(this.addr,e)}function l2(o,e){o.uniform3iv(this.addr,e)}function c2(o,e){o.uniform4iv(this.addr,e)}function u2(o,e){o.uniform1uiv(this.addr,e)}function f2(o,e){o.uniform2uiv(this.addr,e)}function h2(o,e){o.uniform3uiv(this.addr,e)}function d2(o,e){o.uniform4uiv(this.addr,e)}function p2(o,e,i){const s=this.cache,l=e.length,f=Nu(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||kx,f[h])}function m2(o,e,i){const s=this.cache,l=e.length,f=Nu(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||Wx,f[h])}function g2(o,e,i){const s=this.cache,l=e.length,f=Nu(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||Yx,f[h])}function _2(o,e,i){const s=this.cache,l=e.length,f=Nu(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||Xx,f[h])}function v2(o){switch(o){case 5126:return $A;case 35664:return t2;case 35665:return e2;case 35666:return n2;case 35674:return i2;case 35675:return a2;case 35676:return r2;case 5124:case 35670:return s2;case 35667:case 35671:return o2;case 35668:case 35672:return l2;case 35669:case 35673:return c2;case 5125:return u2;case 36294:return f2;case 36295:return h2;case 36296:return d2;case 35678:case 36198:case 36298:case 36306:case 35682:return p2;case 35679:case 36299:case 36307:return m2;case 35680:case 36300:case 36308:case 36293:return g2;case 36289:case 36303:case 36311:case 36292:return _2}}class x2{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=JA(i.type)}}class y2{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=v2(i.type)}}class S2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let f=0,h=l.length;f!==h;++f){const d=l[f];d.setValue(e,i[d.id],s)}}}const Gd=/(\w+)(\])?(\[|\.)?/g;function ex(o,e){o.seq.push(e),o.map[e.id]=e}function M2(o,e,i){const s=o.name,l=s.length;for(Gd.lastIndex=0;;){const f=Gd.exec(s),h=Gd.lastIndex;let d=f[1];const m=f[2]==="]",_=f[3];if(m&&(d=d|0),_===void 0||_==="["&&h+2===l){ex(i,_===void 0?new x2(d,o,e):new y2(d,o,e));break}else{let p=i.map[d];p===void 0&&(p=new S2(d),ex(i,p)),i=p}}}class Tu{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const f=e.getActiveUniform(i,l),h=e.getUniformLocation(i,f.name);M2(f,h,this)}}setValue(e,i,s,l){const f=this.map[i];f!==void 0&&f.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let f=0,h=i.length;f!==h;++f){const d=i[f],m=s[d.id];m.needsUpdate!==!1&&d.setValue(e,m.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,f=e.length;l!==f;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function nx(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const E2=37297;let b2=0;function T2(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=l;h<f;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const ix=new he;function A2(o){Oe._getMatrix(ix,Oe.workingColorSpace,o);const e=`mat3( ${ix.elements.map(i=>i.toFixed(4))} )`;switch(Oe.getTransfer(o)){case wu:return[e,"LinearTransferOETF"];case Ve:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function ax(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(s&&l==="")return"";const f=/ERROR: 0:(\d+)/.exec(l);if(f){const h=parseInt(f[1]);return i.toUpperCase()+`

`+l+`

`+T2(o.getShaderSource(e),h)}else return l}function w2(o,e){const i=A2(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function R2(o,e){let i;switch(e){case uE:i="Linear";break;case fE:i="Reinhard";break;case hE:i="Cineon";break;case _x:i="ACESFilmic";break;case pE:i="AgX";break;case mE:i="Neutral";break;case dE:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const xu=new $;function C2(){Oe.getLuminanceCoefficients(xu);const o=xu.x.toFixed(4),e=xu.y.toFixed(4),i=xu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D2(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yl).join(`
`)}function U2(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function N2(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const f=o.getActiveAttrib(e,l),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function yl(o){return o!==""}function rx(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const L2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rp(o){return o.replace(L2,P2)}const O2=new Map;function P2(o,e){let i=de[e];if(i===void 0){const s=O2.get(e);if(s!==void 0)i=de[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return Rp(i)}const z2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ox(o){return o.replace(z2,I2)}function I2(o,e,i,s){let l="";for(let f=parseInt(e);f<parseInt(i);f++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function lx(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function B2(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===px?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===mx?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===ba&&(e="SHADOWMAP_TYPE_VSM"),e}function F2(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case co:case uo:e="ENVMAP_TYPE_CUBE";break;case Du:e="ENVMAP_TYPE_CUBE_UV";break}return e}function H2(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case uo:e="ENVMAP_MODE_REFRACTION";break}return e}function G2(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case gx:e="ENVMAP_BLENDING_MULTIPLY";break;case lE:e="ENVMAP_BLENDING_MIX";break;case cE:e="ENVMAP_BLENDING_ADD";break}return e}function V2(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function k2(o,e,i,s){const l=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const m=B2(i),_=F2(i),v=H2(i),p=G2(i),x=V2(i),M=D2(i),E=U2(f),A=l.createProgram();let S,y,I=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(yl).join(`
`),S.length>0&&(S+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(yl).join(`
`),y.length>0&&(y+=`
`)):(S=[lx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yl).join(`
`),y=[lx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.envMap?"#define "+v:"",i.envMap?"#define "+p:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==dr?"#define TONE_MAPPING":"",i.toneMapping!==dr?de.tonemapping_pars_fragment:"",i.toneMapping!==dr?R2("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,w2("linearToOutputTexel",i.outputColorSpace),C2(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(yl).join(`
`)),h=Rp(h),h=rx(h,i),h=sx(h,i),d=Rp(d),d=rx(d,i),d=sx(d,i),h=ox(h),d=ox(d),i.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,y=["#define varying in",i.glslVersion===pv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===pv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const L=I+S+h,U=I+y+d,X=nx(l,l.VERTEX_SHADER,L),H=nx(l,l.FRAGMENT_SHADER,U);l.attachShader(A,X),l.attachShader(A,H),i.index0AttributeName!==void 0?l.bindAttribLocation(A,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(A,0,"position"),l.linkProgram(A);function O(B){if(o.debug.checkShaderErrors){const et=l.getProgramInfoLog(A).trim(),nt=l.getShaderInfoLog(X).trim(),ct=l.getShaderInfoLog(H).trim();let lt=!0,F=!0;if(l.getProgramParameter(A,l.LINK_STATUS)===!1)if(lt=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,A,X,H);else{const it=ax(l,X,"vertex"),Z=ax(l,H,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(A,l.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+et+`
`+it+`
`+Z)}else et!==""?console.warn("THREE.WebGLProgram: Program Info Log:",et):(nt===""||ct==="")&&(F=!1);F&&(B.diagnostics={runnable:lt,programLog:et,vertexShader:{log:nt,prefix:S},fragmentShader:{log:ct,prefix:y}})}l.deleteShader(X),l.deleteShader(H),z=new Tu(l,A),D=N2(l,A)}let z;this.getUniforms=function(){return z===void 0&&O(this),z};let D;this.getAttributes=function(){return D===void 0&&O(this),D};let w=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=l.getProgramParameter(A,E2)),w},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(A),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=b2++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=X,this.fragmentShader=H,this}let X2=0;class W2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),f=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new Y2(e),i.set(e,s)),s}}class Y2{constructor(e){this.id=X2++,this.code=e,this.usedTimes=0}}function q2(o,e,i,s,l,f,h){const d=new Hp,m=new W2,_=new Set,v=[],p=l.logarithmicDepthBuffer,x=l.vertexTextures;let M=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(D){return _.add(D),D===0?"uv":`uv${D}`}function S(D,w,B,et,nt){const ct=et.fog,lt=nt.geometry,F=D.isMeshStandardMaterial?et.environment:null,it=(D.isMeshStandardMaterial?i:e).get(D.envMap||F),Z=it&&it.mapping===Du?it.image.height:null,_t=E[D.type];D.precision!==null&&(M=l.getMaxPrecision(D.precision),M!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",M,"instead."));const St=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Ft=St!==void 0?St.length:0;let Wt=0;lt.morphAttributes.position!==void 0&&(Wt=1),lt.morphAttributes.normal!==void 0&&(Wt=2),lt.morphAttributes.color!==void 0&&(Wt=3);let Kt,C,Y,mt;if(_t){const Ae=Ki[_t];Kt=Ae.vertexShader,C=Ae.fragmentShader}else Kt=D.vertexShader,C=D.fragmentShader,m.update(D),Y=m.getVertexShaderID(D),mt=m.getFragmentShaderID(D);const ht=o.getRenderTarget(),Tt=o.state.buffers.depth.getReversed(),kt=nt.isInstancedMesh===!0,Dt=nt.isBatchedMesh===!0,wt=!!D.map,Bt=!!D.matcap,se=!!it,V=!!D.aoMap,pn=!!D.lightMap,re=!!D.bumpMap,Jt=!!D.normalMap,Rt=!!D.displacementMap,Se=!!D.emissiveMap,Yt=!!D.metalnessMap,N=!!D.roughnessMap,T=D.anisotropy>0,at=D.clearcoat>0,vt=D.dispersion>0,yt=D.iridescence>0,gt=D.sheen>0,qt=D.transmission>0,Lt=T&&!!D.anisotropyMap,zt=at&&!!D.clearcoatMap,_e=at&&!!D.clearcoatNormalMap,Et=at&&!!D.clearcoatRoughnessMap,Vt=yt&&!!D.iridescenceMap,te=yt&&!!D.iridescenceThicknessMap,ne=gt&&!!D.sheenColorMap,Gt=gt&&!!D.sheenRoughnessMap,ge=!!D.specularMap,ce=!!D.specularColorMap,He=!!D.specularIntensityMap,k=qt&&!!D.transmissionMap,Ot=qt&&!!D.thicknessMap,ft=!!D.gradientMap,xt=!!D.alphaMap,Pt=D.alphaTest>0,It=!!D.alphaHash,oe=!!D.extensions;let $e=dr;D.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&($e=o.toneMapping);const xn={shaderID:_t,shaderType:D.type,shaderName:D.name,vertexShader:Kt,fragmentShader:C,defines:D.defines,customVertexShaderID:Y,customFragmentShaderID:mt,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:M,batching:Dt,batchingColor:Dt&&nt._colorsTexture!==null,instancing:kt,instancingColor:kt&&nt.instanceColor!==null,instancingMorph:kt&&nt.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:ht===null?o.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:po,alphaToCoverage:!!D.alphaToCoverage,map:wt,matcap:Bt,envMap:se,envMapMode:se&&it.mapping,envMapCubeUVHeight:Z,aoMap:V,lightMap:pn,bumpMap:re,normalMap:Jt,displacementMap:x&&Rt,emissiveMap:Se,normalMapObjectSpace:Jt&&D.normalMapType===xE,normalMapTangentSpace:Jt&&D.normalMapType===Cx,metalnessMap:Yt,roughnessMap:N,anisotropy:T,anisotropyMap:Lt,clearcoat:at,clearcoatMap:zt,clearcoatNormalMap:_e,clearcoatRoughnessMap:Et,dispersion:vt,iridescence:yt,iridescenceMap:Vt,iridescenceThicknessMap:te,sheen:gt,sheenColorMap:ne,sheenRoughnessMap:Gt,specularMap:ge,specularColorMap:ce,specularIntensityMap:He,transmission:qt,transmissionMap:k,thicknessMap:Ot,gradientMap:ft,opaque:D.transparent===!1&&D.blending===ao&&D.alphaToCoverage===!1,alphaMap:xt,alphaTest:Pt,alphaHash:It,combine:D.combine,mapUv:wt&&A(D.map.channel),aoMapUv:V&&A(D.aoMap.channel),lightMapUv:pn&&A(D.lightMap.channel),bumpMapUv:re&&A(D.bumpMap.channel),normalMapUv:Jt&&A(D.normalMap.channel),displacementMapUv:Rt&&A(D.displacementMap.channel),emissiveMapUv:Se&&A(D.emissiveMap.channel),metalnessMapUv:Yt&&A(D.metalnessMap.channel),roughnessMapUv:N&&A(D.roughnessMap.channel),anisotropyMapUv:Lt&&A(D.anisotropyMap.channel),clearcoatMapUv:zt&&A(D.clearcoatMap.channel),clearcoatNormalMapUv:_e&&A(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&A(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Vt&&A(D.iridescenceMap.channel),iridescenceThicknessMapUv:te&&A(D.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&A(D.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&A(D.sheenRoughnessMap.channel),specularMapUv:ge&&A(D.specularMap.channel),specularColorMapUv:ce&&A(D.specularColorMap.channel),specularIntensityMapUv:He&&A(D.specularIntensityMap.channel),transmissionMapUv:k&&A(D.transmissionMap.channel),thicknessMapUv:Ot&&A(D.thicknessMap.channel),alphaMapUv:xt&&A(D.alphaMap.channel),vertexTangents:!!lt.attributes.tangent&&(Jt||T),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,pointsUvs:nt.isPoints===!0&&!!lt.attributes.uv&&(wt||xt),fog:!!ct,useFog:D.fog===!0,fogExp2:!!ct&&ct.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:Tt,skinning:nt.isSkinnedMesh===!0,morphTargets:lt.morphAttributes.position!==void 0,morphNormals:lt.morphAttributes.normal!==void 0,morphColors:lt.morphAttributes.color!==void 0,morphTargetsCount:Ft,morphTextureStride:Wt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:D.dithering,shadowMapEnabled:o.shadowMap.enabled&&B.length>0,shadowMapType:o.shadowMap.type,toneMapping:$e,decodeVideoTexture:wt&&D.map.isVideoTexture===!0&&Oe.getTransfer(D.map.colorSpace)===Ve,decodeVideoTextureEmissive:Se&&D.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(D.emissiveMap.colorSpace)===Ve,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===Qi,flipSided:D.side===ei,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:oe&&D.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&D.extensions.multiDraw===!0||Dt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return xn.vertexUv1s=_.has(1),xn.vertexUv2s=_.has(2),xn.vertexUv3s=_.has(3),_.clear(),xn}function y(D){const w=[];if(D.shaderID?w.push(D.shaderID):(w.push(D.customVertexShaderID),w.push(D.customFragmentShaderID)),D.defines!==void 0)for(const B in D.defines)w.push(B),w.push(D.defines[B]);return D.isRawShaderMaterial===!1&&(I(w,D),L(w,D),w.push(o.outputColorSpace)),w.push(D.customProgramCacheKey),w.join()}function I(D,w){D.push(w.precision),D.push(w.outputColorSpace),D.push(w.envMapMode),D.push(w.envMapCubeUVHeight),D.push(w.mapUv),D.push(w.alphaMapUv),D.push(w.lightMapUv),D.push(w.aoMapUv),D.push(w.bumpMapUv),D.push(w.normalMapUv),D.push(w.displacementMapUv),D.push(w.emissiveMapUv),D.push(w.metalnessMapUv),D.push(w.roughnessMapUv),D.push(w.anisotropyMapUv),D.push(w.clearcoatMapUv),D.push(w.clearcoatNormalMapUv),D.push(w.clearcoatRoughnessMapUv),D.push(w.iridescenceMapUv),D.push(w.iridescenceThicknessMapUv),D.push(w.sheenColorMapUv),D.push(w.sheenRoughnessMapUv),D.push(w.specularMapUv),D.push(w.specularColorMapUv),D.push(w.specularIntensityMapUv),D.push(w.transmissionMapUv),D.push(w.thicknessMapUv),D.push(w.combine),D.push(w.fogExp2),D.push(w.sizeAttenuation),D.push(w.morphTargetsCount),D.push(w.morphAttributeCount),D.push(w.numDirLights),D.push(w.numPointLights),D.push(w.numSpotLights),D.push(w.numSpotLightMaps),D.push(w.numHemiLights),D.push(w.numRectAreaLights),D.push(w.numDirLightShadows),D.push(w.numPointLightShadows),D.push(w.numSpotLightShadows),D.push(w.numSpotLightShadowsWithMaps),D.push(w.numLightProbes),D.push(w.shadowMapType),D.push(w.toneMapping),D.push(w.numClippingPlanes),D.push(w.numClipIntersection),D.push(w.depthPacking)}function L(D,w){d.disableAll(),w.supportsVertexTextures&&d.enable(0),w.instancing&&d.enable(1),w.instancingColor&&d.enable(2),w.instancingMorph&&d.enable(3),w.matcap&&d.enable(4),w.envMap&&d.enable(5),w.normalMapObjectSpace&&d.enable(6),w.normalMapTangentSpace&&d.enable(7),w.clearcoat&&d.enable(8),w.iridescence&&d.enable(9),w.alphaTest&&d.enable(10),w.vertexColors&&d.enable(11),w.vertexAlphas&&d.enable(12),w.vertexUv1s&&d.enable(13),w.vertexUv2s&&d.enable(14),w.vertexUv3s&&d.enable(15),w.vertexTangents&&d.enable(16),w.anisotropy&&d.enable(17),w.alphaHash&&d.enable(18),w.batching&&d.enable(19),w.dispersion&&d.enable(20),w.batchingColor&&d.enable(21),D.push(d.mask),d.disableAll(),w.fog&&d.enable(0),w.useFog&&d.enable(1),w.flatShading&&d.enable(2),w.logarithmicDepthBuffer&&d.enable(3),w.reverseDepthBuffer&&d.enable(4),w.skinning&&d.enable(5),w.morphTargets&&d.enable(6),w.morphNormals&&d.enable(7),w.morphColors&&d.enable(8),w.premultipliedAlpha&&d.enable(9),w.shadowMapEnabled&&d.enable(10),w.doubleSided&&d.enable(11),w.flipSided&&d.enable(12),w.useDepthPacking&&d.enable(13),w.dithering&&d.enable(14),w.transmission&&d.enable(15),w.sheen&&d.enable(16),w.opaque&&d.enable(17),w.pointsUvs&&d.enable(18),w.decodeVideoTexture&&d.enable(19),w.decodeVideoTextureEmissive&&d.enable(20),w.alphaToCoverage&&d.enable(21),D.push(d.mask)}function U(D){const w=E[D.type];let B;if(w){const et=Ki[w];B=fb.clone(et.uniforms)}else B=D.uniforms;return B}function X(D,w){let B;for(let et=0,nt=v.length;et<nt;et++){const ct=v[et];if(ct.cacheKey===w){B=ct,++B.usedTimes;break}}return B===void 0&&(B=new k2(o,w,D,f),v.push(B)),B}function H(D){if(--D.usedTimes===0){const w=v.indexOf(D);v[w]=v[v.length-1],v.pop(),D.destroy()}}function O(D){m.remove(D)}function z(){m.dispose()}return{getParameters:S,getProgramCacheKey:y,getUniforms:U,acquireProgram:X,releaseProgram:H,releaseShaderCache:O,programs:v,dispose:z}}function j2(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,m){o.get(h)[d]=m}function f(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:f}}function Z2(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function cx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function ux(){const o=[];let e=0;const i=[],s=[],l=[];function f(){e=0,i.length=0,s.length=0,l.length=0}function h(p,x,M,E,A,S){let y=o[e];return y===void 0?(y={id:p.id,object:p,geometry:x,material:M,groupOrder:E,renderOrder:p.renderOrder,z:A,group:S},o[e]=y):(y.id=p.id,y.object=p,y.geometry=x,y.material=M,y.groupOrder=E,y.renderOrder=p.renderOrder,y.z=A,y.group=S),e++,y}function d(p,x,M,E,A,S){const y=h(p,x,M,E,A,S);M.transmission>0?s.push(y):M.transparent===!0?l.push(y):i.push(y)}function m(p,x,M,E,A,S){const y=h(p,x,M,E,A,S);M.transmission>0?s.unshift(y):M.transparent===!0?l.unshift(y):i.unshift(y)}function _(p,x){i.length>1&&i.sort(p||Z2),s.length>1&&s.sort(x||cx),l.length>1&&l.sort(x||cx)}function v(){for(let p=e,x=o.length;p<x;p++){const M=o[p];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:s,transparent:l,init:f,push:d,unshift:m,finish:v,sort:_}}function K2(){let o=new WeakMap;function e(s,l){const f=o.get(s);let h;return f===void 0?(h=new ux,o.set(s,[h])):l>=f.length?(h=new ux,f.push(h)):h=f[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function Q2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new $,color:new Re};break;case"SpotLight":i={position:new $,direction:new $,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new $,color:new Re,distance:0,decay:0};break;case"HemisphereLight":i={direction:new $,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":i={color:new Re,position:new $,halfWidth:new $,halfHeight:new $};break}return o[e.id]=i,i}}}function J2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let $2=0;function tw(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function ew(o){const e=new Q2,i=J2(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let _=0;_<9;_++)s.probe.push(new $);const l=new $,f=new Je,h=new Je;function d(_){let v=0,p=0,x=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let M=0,E=0,A=0,S=0,y=0,I=0,L=0,U=0,X=0,H=0,O=0;_.sort(tw);for(let D=0,w=_.length;D<w;D++){const B=_[D],et=B.color,nt=B.intensity,ct=B.distance,lt=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)v+=et.r*nt,p+=et.g*nt,x+=et.b*nt;else if(B.isLightProbe){for(let F=0;F<9;F++)s.probe[F].addScaledVector(B.sh.coefficients[F],nt);O++}else if(B.isDirectionalLight){const F=e.get(B);if(F.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const it=B.shadow,Z=i.get(B);Z.shadowIntensity=it.intensity,Z.shadowBias=it.bias,Z.shadowNormalBias=it.normalBias,Z.shadowRadius=it.radius,Z.shadowMapSize=it.mapSize,s.directionalShadow[M]=Z,s.directionalShadowMap[M]=lt,s.directionalShadowMatrix[M]=B.shadow.matrix,I++}s.directional[M]=F,M++}else if(B.isSpotLight){const F=e.get(B);F.position.setFromMatrixPosition(B.matrixWorld),F.color.copy(et).multiplyScalar(nt),F.distance=ct,F.coneCos=Math.cos(B.angle),F.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),F.decay=B.decay,s.spot[A]=F;const it=B.shadow;if(B.map&&(s.spotLightMap[X]=B.map,X++,it.updateMatrices(B),B.castShadow&&H++),s.spotLightMatrix[A]=it.matrix,B.castShadow){const Z=i.get(B);Z.shadowIntensity=it.intensity,Z.shadowBias=it.bias,Z.shadowNormalBias=it.normalBias,Z.shadowRadius=it.radius,Z.shadowMapSize=it.mapSize,s.spotShadow[A]=Z,s.spotShadowMap[A]=lt,U++}A++}else if(B.isRectAreaLight){const F=e.get(B);F.color.copy(et).multiplyScalar(nt),F.halfWidth.set(B.width*.5,0,0),F.halfHeight.set(0,B.height*.5,0),s.rectArea[S]=F,S++}else if(B.isPointLight){const F=e.get(B);if(F.color.copy(B.color).multiplyScalar(B.intensity),F.distance=B.distance,F.decay=B.decay,B.castShadow){const it=B.shadow,Z=i.get(B);Z.shadowIntensity=it.intensity,Z.shadowBias=it.bias,Z.shadowNormalBias=it.normalBias,Z.shadowRadius=it.radius,Z.shadowMapSize=it.mapSize,Z.shadowCameraNear=it.camera.near,Z.shadowCameraFar=it.camera.far,s.pointShadow[E]=Z,s.pointShadowMap[E]=lt,s.pointShadowMatrix[E]=B.shadow.matrix,L++}s.point[E]=F,E++}else if(B.isHemisphereLight){const F=e.get(B);F.skyColor.copy(B.color).multiplyScalar(nt),F.groundColor.copy(B.groundColor).multiplyScalar(nt),s.hemi[y]=F,y++}}S>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Nt.LTC_FLOAT_1,s.rectAreaLTC2=Nt.LTC_FLOAT_2):(s.rectAreaLTC1=Nt.LTC_HALF_1,s.rectAreaLTC2=Nt.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=p,s.ambient[2]=x;const z=s.hash;(z.directionalLength!==M||z.pointLength!==E||z.spotLength!==A||z.rectAreaLength!==S||z.hemiLength!==y||z.numDirectionalShadows!==I||z.numPointShadows!==L||z.numSpotShadows!==U||z.numSpotMaps!==X||z.numLightProbes!==O)&&(s.directional.length=M,s.spot.length=A,s.rectArea.length=S,s.point.length=E,s.hemi.length=y,s.directionalShadow.length=I,s.directionalShadowMap.length=I,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=U,s.spotShadowMap.length=U,s.directionalShadowMatrix.length=I,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=U+X-H,s.spotLightMap.length=X,s.numSpotLightShadowsWithMaps=H,s.numLightProbes=O,z.directionalLength=M,z.pointLength=E,z.spotLength=A,z.rectAreaLength=S,z.hemiLength=y,z.numDirectionalShadows=I,z.numPointShadows=L,z.numSpotShadows=U,z.numSpotMaps=X,z.numLightProbes=O,s.version=$2++)}function m(_,v){let p=0,x=0,M=0,E=0,A=0;const S=v.matrixWorldInverse;for(let y=0,I=_.length;y<I;y++){const L=_[y];if(L.isDirectionalLight){const U=s.directional[p];U.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(S),p++}else if(L.isSpotLight){const U=s.spot[M];U.position.setFromMatrixPosition(L.matrixWorld),U.position.applyMatrix4(S),U.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(S),M++}else if(L.isRectAreaLight){const U=s.rectArea[E];U.position.setFromMatrixPosition(L.matrixWorld),U.position.applyMatrix4(S),h.identity(),f.copy(L.matrixWorld),f.premultiply(S),h.extractRotation(f),U.halfWidth.set(L.width*.5,0,0),U.halfHeight.set(0,L.height*.5,0),U.halfWidth.applyMatrix4(h),U.halfHeight.applyMatrix4(h),E++}else if(L.isPointLight){const U=s.point[x];U.position.setFromMatrixPosition(L.matrixWorld),U.position.applyMatrix4(S),x++}else if(L.isHemisphereLight){const U=s.hemi[A];U.direction.setFromMatrixPosition(L.matrixWorld),U.direction.transformDirection(S),A++}}}return{setup:d,setupView:m,state:s}}function fx(o){const e=new ew(o),i=[],s=[];function l(v){_.camera=v,i.length=0,s.length=0}function f(v){i.push(v)}function h(v){s.push(v)}function d(){e.setup(i)}function m(v){e.setupView(i,v)}const _={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:_,setupLights:d,setupLightsView:m,pushLight:f,pushShadow:h}}function nw(o){let e=new WeakMap;function i(l,f=0){const h=e.get(l);let d;return h===void 0?(d=new fx(o),e.set(l,[d])):f>=h.length?(d=new fx(o),h.push(d)):d=h[f],d}function s(){e=new WeakMap}return{get:i,dispose:s}}const iw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,aw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function rw(o,e,i){let s=new Vp;const l=new Ne,f=new Ne,h=new ke,d=new Sb({depthPacking:vE}),m=new Mb,_={},v=i.maxTextureSize,p={[mr]:ei,[ei]:mr,[Qi]:Qi},x=new gr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:iw,fragmentShader:aw}),M=x.clone();M.defines.HORIZONTAL_PASS=1;const E=new ta;E.setAttribute("position",new Ii(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new pe(E,x),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=px;let y=this.type;this.render=function(H,O,z){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||H.length===0)return;const D=o.getRenderTarget(),w=o.getActiveCubeFace(),B=o.getActiveMipmapLevel(),et=o.state;et.setBlending(hr),et.buffers.color.setClear(1,1,1,1),et.buffers.depth.setTest(!0),et.setScissorTest(!1);const nt=y!==ba&&this.type===ba,ct=y===ba&&this.type!==ba;for(let lt=0,F=H.length;lt<F;lt++){const it=H[lt],Z=it.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;l.copy(Z.mapSize);const _t=Z.getFrameExtents();if(l.multiply(_t),f.copy(Z.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(f.x=Math.floor(v/_t.x),l.x=f.x*_t.x,Z.mapSize.x=f.x),l.y>v&&(f.y=Math.floor(v/_t.y),l.y=f.y*_t.y,Z.mapSize.y=f.y)),Z.map===null||nt===!0||ct===!0){const Ft=this.type!==ba?{minFilter:zi,magFilter:zi}:{};Z.map!==null&&Z.map.dispose(),Z.map=new ts(l.x,l.y,Ft),Z.map.texture.name=it.name+".shadowMap",Z.camera.updateProjectionMatrix()}o.setRenderTarget(Z.map),o.clear();const St=Z.getViewportCount();for(let Ft=0;Ft<St;Ft++){const Wt=Z.getViewport(Ft);h.set(f.x*Wt.x,f.y*Wt.y,f.x*Wt.z,f.y*Wt.w),et.viewport(h),Z.updateMatrices(it,Ft),s=Z.getFrustum(),U(O,z,Z.camera,it,this.type)}Z.isPointLightShadow!==!0&&this.type===ba&&I(Z,z),Z.needsUpdate=!1}y=this.type,S.needsUpdate=!1,o.setRenderTarget(D,w,B)};function I(H,O){const z=e.update(A);x.defines.VSM_SAMPLES!==H.blurSamples&&(x.defines.VSM_SAMPLES=H.blurSamples,M.defines.VSM_SAMPLES=H.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),H.mapPass===null&&(H.mapPass=new ts(l.x,l.y)),x.uniforms.shadow_pass.value=H.map.texture,x.uniforms.resolution.value=H.mapSize,x.uniforms.radius.value=H.radius,o.setRenderTarget(H.mapPass),o.clear(),o.renderBufferDirect(O,null,z,x,A,null),M.uniforms.shadow_pass.value=H.mapPass.texture,M.uniforms.resolution.value=H.mapSize,M.uniforms.radius.value=H.radius,o.setRenderTarget(H.map),o.clear(),o.renderBufferDirect(O,null,z,M,A,null)}function L(H,O,z,D){let w=null;const B=z.isPointLight===!0?H.customDistanceMaterial:H.customDepthMaterial;if(B!==void 0)w=B;else if(w=z.isPointLight===!0?m:d,o.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){const et=w.uuid,nt=O.uuid;let ct=_[et];ct===void 0&&(ct={},_[et]=ct);let lt=ct[nt];lt===void 0&&(lt=w.clone(),ct[nt]=lt,O.addEventListener("dispose",X)),w=lt}if(w.visible=O.visible,w.wireframe=O.wireframe,D===ba?w.side=O.shadowSide!==null?O.shadowSide:O.side:w.side=O.shadowSide!==null?O.shadowSide:p[O.side],w.alphaMap=O.alphaMap,w.alphaTest=O.alphaTest,w.map=O.map,w.clipShadows=O.clipShadows,w.clippingPlanes=O.clippingPlanes,w.clipIntersection=O.clipIntersection,w.displacementMap=O.displacementMap,w.displacementScale=O.displacementScale,w.displacementBias=O.displacementBias,w.wireframeLinewidth=O.wireframeLinewidth,w.linewidth=O.linewidth,z.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const et=o.properties.get(w);et.light=z}return w}function U(H,O,z,D,w){if(H.visible===!1)return;if(H.layers.test(O.layers)&&(H.isMesh||H.isLine||H.isPoints)&&(H.castShadow||H.receiveShadow&&w===ba)&&(!H.frustumCulled||s.intersectsObject(H))){H.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,H.matrixWorld);const nt=e.update(H),ct=H.material;if(Array.isArray(ct)){const lt=nt.groups;for(let F=0,it=lt.length;F<it;F++){const Z=lt[F],_t=ct[Z.materialIndex];if(_t&&_t.visible){const St=L(H,_t,D,w);H.onBeforeShadow(o,H,O,z,nt,St,Z),o.renderBufferDirect(z,null,nt,St,H,Z),H.onAfterShadow(o,H,O,z,nt,St,Z)}}}else if(ct.visible){const lt=L(H,ct,D,w);H.onBeforeShadow(o,H,O,z,nt,lt,null),o.renderBufferDirect(z,null,nt,lt,H,null),H.onAfterShadow(o,H,O,z,nt,lt,null)}}const et=H.children;for(let nt=0,ct=et.length;nt<ct;nt++)U(et[nt],O,z,D,w)}function X(H){H.target.removeEventListener("dispose",X);for(const z in _){const D=_[z],w=H.target.uuid;w in D&&(D[w].dispose(),delete D[w])}}}const sw={[Xd]:Wd,[Yd]:Zd,[qd]:Kd,[lo]:jd,[Wd]:Xd,[Zd]:Yd,[Kd]:qd,[jd]:lo};function ow(o,e){function i(){let k=!1;const Ot=new ke;let ft=null;const xt=new ke(0,0,0,0);return{setMask:function(Pt){ft!==Pt&&!k&&(o.colorMask(Pt,Pt,Pt,Pt),ft=Pt)},setLocked:function(Pt){k=Pt},setClear:function(Pt,It,oe,$e,xn){xn===!0&&(Pt*=$e,It*=$e,oe*=$e),Ot.set(Pt,It,oe,$e),xt.equals(Ot)===!1&&(o.clearColor(Pt,It,oe,$e),xt.copy(Ot))},reset:function(){k=!1,ft=null,xt.set(-1,0,0,0)}}}function s(){let k=!1,Ot=!1,ft=null,xt=null,Pt=null;return{setReversed:function(It){if(Ot!==It){const oe=e.get("EXT_clip_control");Ot?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT);const $e=Pt;Pt=null,this.setClear($e)}Ot=It},getReversed:function(){return Ot},setTest:function(It){It?ht(o.DEPTH_TEST):Tt(o.DEPTH_TEST)},setMask:function(It){ft!==It&&!k&&(o.depthMask(It),ft=It)},setFunc:function(It){if(Ot&&(It=sw[It]),xt!==It){switch(It){case Xd:o.depthFunc(o.NEVER);break;case Wd:o.depthFunc(o.ALWAYS);break;case Yd:o.depthFunc(o.LESS);break;case lo:o.depthFunc(o.LEQUAL);break;case qd:o.depthFunc(o.EQUAL);break;case jd:o.depthFunc(o.GEQUAL);break;case Zd:o.depthFunc(o.GREATER);break;case Kd:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}xt=It}},setLocked:function(It){k=It},setClear:function(It){Pt!==It&&(Ot&&(It=1-It),o.clearDepth(It),Pt=It)},reset:function(){k=!1,ft=null,xt=null,Pt=null,Ot=!1}}}function l(){let k=!1,Ot=null,ft=null,xt=null,Pt=null,It=null,oe=null,$e=null,xn=null;return{setTest:function(Ae){k||(Ae?ht(o.STENCIL_TEST):Tt(o.STENCIL_TEST))},setMask:function(Ae){Ot!==Ae&&!k&&(o.stencilMask(Ae),Ot=Ae)},setFunc:function(Ae,Ke,yn){(ft!==Ae||xt!==Ke||Pt!==yn)&&(o.stencilFunc(Ae,Ke,yn),ft=Ae,xt=Ke,Pt=yn)},setOp:function(Ae,Ke,yn){(It!==Ae||oe!==Ke||$e!==yn)&&(o.stencilOp(Ae,Ke,yn),It=Ae,oe=Ke,$e=yn)},setLocked:function(Ae){k=Ae},setClear:function(Ae){xn!==Ae&&(o.clearStencil(Ae),xn=Ae)},reset:function(){k=!1,Ot=null,ft=null,xt=null,Pt=null,It=null,oe=null,$e=null,xn=null}}}const f=new i,h=new s,d=new l,m=new WeakMap,_=new WeakMap;let v={},p={},x=new WeakMap,M=[],E=null,A=!1,S=null,y=null,I=null,L=null,U=null,X=null,H=null,O=new Re(0,0,0),z=0,D=!1,w=null,B=null,et=null,nt=null,ct=null;const lt=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,it=0;const Z=o.getParameter(o.VERSION);Z.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(Z)[1]),F=it>=1):Z.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),F=it>=2);let _t=null,St={};const Ft=o.getParameter(o.SCISSOR_BOX),Wt=o.getParameter(o.VIEWPORT),Kt=new ke().fromArray(Ft),C=new ke().fromArray(Wt);function Y(k,Ot,ft,xt){const Pt=new Uint8Array(4),It=o.createTexture();o.bindTexture(k,It),o.texParameteri(k,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(k,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let oe=0;oe<ft;oe++)k===o.TEXTURE_3D||k===o.TEXTURE_2D_ARRAY?o.texImage3D(Ot,0,o.RGBA,1,1,xt,0,o.RGBA,o.UNSIGNED_BYTE,Pt):o.texImage2D(Ot+oe,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Pt);return It}const mt={};mt[o.TEXTURE_2D]=Y(o.TEXTURE_2D,o.TEXTURE_2D,1),mt[o.TEXTURE_CUBE_MAP]=Y(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[o.TEXTURE_2D_ARRAY]=Y(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),mt[o.TEXTURE_3D]=Y(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ht(o.DEPTH_TEST),h.setFunc(lo),re(!1),Jt(cv),ht(o.CULL_FACE),V(hr);function ht(k){v[k]!==!0&&(o.enable(k),v[k]=!0)}function Tt(k){v[k]!==!1&&(o.disable(k),v[k]=!1)}function kt(k,Ot){return p[k]!==Ot?(o.bindFramebuffer(k,Ot),p[k]=Ot,k===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=Ot),k===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=Ot),!0):!1}function Dt(k,Ot){let ft=M,xt=!1;if(k){ft=x.get(Ot),ft===void 0&&(ft=[],x.set(Ot,ft));const Pt=k.textures;if(ft.length!==Pt.length||ft[0]!==o.COLOR_ATTACHMENT0){for(let It=0,oe=Pt.length;It<oe;It++)ft[It]=o.COLOR_ATTACHMENT0+It;ft.length=Pt.length,xt=!0}}else ft[0]!==o.BACK&&(ft[0]=o.BACK,xt=!0);xt&&o.drawBuffers(ft)}function wt(k){return E!==k?(o.useProgram(k),E=k,!0):!1}const Bt={[Kr]:o.FUNC_ADD,[WM]:o.FUNC_SUBTRACT,[YM]:o.FUNC_REVERSE_SUBTRACT};Bt[qM]=o.MIN,Bt[jM]=o.MAX;const se={[ZM]:o.ZERO,[KM]:o.ONE,[QM]:o.SRC_COLOR,[Vd]:o.SRC_ALPHA,[iE]:o.SRC_ALPHA_SATURATE,[eE]:o.DST_COLOR,[$M]:o.DST_ALPHA,[JM]:o.ONE_MINUS_SRC_COLOR,[kd]:o.ONE_MINUS_SRC_ALPHA,[nE]:o.ONE_MINUS_DST_COLOR,[tE]:o.ONE_MINUS_DST_ALPHA,[aE]:o.CONSTANT_COLOR,[rE]:o.ONE_MINUS_CONSTANT_COLOR,[sE]:o.CONSTANT_ALPHA,[oE]:o.ONE_MINUS_CONSTANT_ALPHA};function V(k,Ot,ft,xt,Pt,It,oe,$e,xn,Ae){if(k===hr){A===!0&&(Tt(o.BLEND),A=!1);return}if(A===!1&&(ht(o.BLEND),A=!0),k!==XM){if(k!==S||Ae!==D){if((y!==Kr||U!==Kr)&&(o.blendEquation(o.FUNC_ADD),y=Kr,U=Kr),Ae)switch(k){case ao:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Au:o.blendFunc(o.ONE,o.ONE);break;case uv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case fv:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case ao:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Au:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case uv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case fv:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}I=null,L=null,X=null,H=null,O.set(0,0,0),z=0,S=k,D=Ae}return}Pt=Pt||Ot,It=It||ft,oe=oe||xt,(Ot!==y||Pt!==U)&&(o.blendEquationSeparate(Bt[Ot],Bt[Pt]),y=Ot,U=Pt),(ft!==I||xt!==L||It!==X||oe!==H)&&(o.blendFuncSeparate(se[ft],se[xt],se[It],se[oe]),I=ft,L=xt,X=It,H=oe),($e.equals(O)===!1||xn!==z)&&(o.blendColor($e.r,$e.g,$e.b,xn),O.copy($e),z=xn),S=k,D=!1}function pn(k,Ot){k.side===Qi?Tt(o.CULL_FACE):ht(o.CULL_FACE);let ft=k.side===ei;Ot&&(ft=!ft),re(ft),k.blending===ao&&k.transparent===!1?V(hr):V(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),h.setFunc(k.depthFunc),h.setTest(k.depthTest),h.setMask(k.depthWrite),f.setMask(k.colorWrite);const xt=k.stencilWrite;d.setTest(xt),xt&&(d.setMask(k.stencilWriteMask),d.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),d.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Se(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ht(o.SAMPLE_ALPHA_TO_COVERAGE):Tt(o.SAMPLE_ALPHA_TO_COVERAGE)}function re(k){w!==k&&(k?o.frontFace(o.CW):o.frontFace(o.CCW),w=k)}function Jt(k){k!==VM?(ht(o.CULL_FACE),k!==B&&(k===cv?o.cullFace(o.BACK):k===kM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Tt(o.CULL_FACE),B=k}function Rt(k){k!==et&&(F&&o.lineWidth(k),et=k)}function Se(k,Ot,ft){k?(ht(o.POLYGON_OFFSET_FILL),(nt!==Ot||ct!==ft)&&(o.polygonOffset(Ot,ft),nt=Ot,ct=ft)):Tt(o.POLYGON_OFFSET_FILL)}function Yt(k){k?ht(o.SCISSOR_TEST):Tt(o.SCISSOR_TEST)}function N(k){k===void 0&&(k=o.TEXTURE0+lt-1),_t!==k&&(o.activeTexture(k),_t=k)}function T(k,Ot,ft){ft===void 0&&(_t===null?ft=o.TEXTURE0+lt-1:ft=_t);let xt=St[ft];xt===void 0&&(xt={type:void 0,texture:void 0},St[ft]=xt),(xt.type!==k||xt.texture!==Ot)&&(_t!==ft&&(o.activeTexture(ft),_t=ft),o.bindTexture(k,Ot||mt[k]),xt.type=k,xt.texture=Ot)}function at(){const k=St[_t];k!==void 0&&k.type!==void 0&&(o.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function vt(){try{o.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function yt(){try{o.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function gt(){try{o.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function qt(){try{o.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Lt(){try{o.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function zt(){try{o.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _e(){try{o.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Et(){try{o.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Vt(){try{o.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function te(){try{o.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ne(k){Kt.equals(k)===!1&&(o.scissor(k.x,k.y,k.z,k.w),Kt.copy(k))}function Gt(k){C.equals(k)===!1&&(o.viewport(k.x,k.y,k.z,k.w),C.copy(k))}function ge(k,Ot){let ft=_.get(Ot);ft===void 0&&(ft=new WeakMap,_.set(Ot,ft));let xt=ft.get(k);xt===void 0&&(xt=o.getUniformBlockIndex(Ot,k.name),ft.set(k,xt))}function ce(k,Ot){const xt=_.get(Ot).get(k);m.get(Ot)!==xt&&(o.uniformBlockBinding(Ot,xt,k.__bindingPointIndex),m.set(Ot,xt))}function He(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},_t=null,St={},p={},x=new WeakMap,M=[],E=null,A=!1,S=null,y=null,I=null,L=null,U=null,X=null,H=null,O=new Re(0,0,0),z=0,D=!1,w=null,B=null,et=null,nt=null,ct=null,Kt.set(0,0,o.canvas.width,o.canvas.height),C.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:ht,disable:Tt,bindFramebuffer:kt,drawBuffers:Dt,useProgram:wt,setBlending:V,setMaterial:pn,setFlipSided:re,setCullFace:Jt,setLineWidth:Rt,setPolygonOffset:Se,setScissorTest:Yt,activeTexture:N,bindTexture:T,unbindTexture:at,compressedTexImage2D:vt,compressedTexImage3D:yt,texImage2D:Vt,texImage3D:te,updateUBOMapping:ge,uniformBlockBinding:ce,texStorage2D:_e,texStorage3D:Et,texSubImage2D:gt,texSubImage3D:qt,compressedTexSubImage2D:Lt,compressedTexSubImage3D:zt,scissor:ne,viewport:Gt,reset:He}}function lw(o,e,i,s,l,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),_=new Ne,v=new WeakMap;let p;const x=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(N,T){return M?new OffscreenCanvas(N,T):bl("canvas")}function A(N,T,at){let vt=1;const yt=Yt(N);if((yt.width>at||yt.height>at)&&(vt=at/Math.max(yt.width,yt.height)),vt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const gt=Math.floor(vt*yt.width),qt=Math.floor(vt*yt.height);p===void 0&&(p=E(gt,qt));const Lt=T?E(gt,qt):p;return Lt.width=gt,Lt.height=qt,Lt.getContext("2d").drawImage(N,0,0,gt,qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+gt+"x"+qt+")."),Lt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),N;return N}function S(N){return N.generateMipmaps}function y(N){o.generateMipmap(N)}function I(N){return N.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?o.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function L(N,T,at,vt,yt=!1){if(N!==null){if(o[N]!==void 0)return o[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let gt=T;if(T===o.RED&&(at===o.FLOAT&&(gt=o.R32F),at===o.HALF_FLOAT&&(gt=o.R16F),at===o.UNSIGNED_BYTE&&(gt=o.R8)),T===o.RED_INTEGER&&(at===o.UNSIGNED_BYTE&&(gt=o.R8UI),at===o.UNSIGNED_SHORT&&(gt=o.R16UI),at===o.UNSIGNED_INT&&(gt=o.R32UI),at===o.BYTE&&(gt=o.R8I),at===o.SHORT&&(gt=o.R16I),at===o.INT&&(gt=o.R32I)),T===o.RG&&(at===o.FLOAT&&(gt=o.RG32F),at===o.HALF_FLOAT&&(gt=o.RG16F),at===o.UNSIGNED_BYTE&&(gt=o.RG8)),T===o.RG_INTEGER&&(at===o.UNSIGNED_BYTE&&(gt=o.RG8UI),at===o.UNSIGNED_SHORT&&(gt=o.RG16UI),at===o.UNSIGNED_INT&&(gt=o.RG32UI),at===o.BYTE&&(gt=o.RG8I),at===o.SHORT&&(gt=o.RG16I),at===o.INT&&(gt=o.RG32I)),T===o.RGB_INTEGER&&(at===o.UNSIGNED_BYTE&&(gt=o.RGB8UI),at===o.UNSIGNED_SHORT&&(gt=o.RGB16UI),at===o.UNSIGNED_INT&&(gt=o.RGB32UI),at===o.BYTE&&(gt=o.RGB8I),at===o.SHORT&&(gt=o.RGB16I),at===o.INT&&(gt=o.RGB32I)),T===o.RGBA_INTEGER&&(at===o.UNSIGNED_BYTE&&(gt=o.RGBA8UI),at===o.UNSIGNED_SHORT&&(gt=o.RGBA16UI),at===o.UNSIGNED_INT&&(gt=o.RGBA32UI),at===o.BYTE&&(gt=o.RGBA8I),at===o.SHORT&&(gt=o.RGBA16I),at===o.INT&&(gt=o.RGBA32I)),T===o.RGB&&at===o.UNSIGNED_INT_5_9_9_9_REV&&(gt=o.RGB9_E5),T===o.RGBA){const qt=yt?wu:Oe.getTransfer(vt);at===o.FLOAT&&(gt=o.RGBA32F),at===o.HALF_FLOAT&&(gt=o.RGBA16F),at===o.UNSIGNED_BYTE&&(gt=qt===Ve?o.SRGB8_ALPHA8:o.RGBA8),at===o.UNSIGNED_SHORT_4_4_4_4&&(gt=o.RGBA4),at===o.UNSIGNED_SHORT_5_5_5_1&&(gt=o.RGB5_A1)}return(gt===o.R16F||gt===o.R32F||gt===o.RG16F||gt===o.RG32F||gt===o.RGBA16F||gt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),gt}function U(N,T){let at;return N?T===null||T===$r||T===fo?at=o.DEPTH24_STENCIL8:T===Aa?at=o.DEPTH32F_STENCIL8:T===El&&(at=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===$r||T===fo?at=o.DEPTH_COMPONENT24:T===Aa?at=o.DEPTH_COMPONENT32F:T===El&&(at=o.DEPTH_COMPONENT16),at}function X(N,T){return S(N)===!0||N.isFramebufferTexture&&N.minFilter!==zi&&N.minFilter!==Oi?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function H(N){const T=N.target;T.removeEventListener("dispose",H),z(T),T.isVideoTexture&&v.delete(T)}function O(N){const T=N.target;T.removeEventListener("dispose",O),w(T)}function z(N){const T=s.get(N);if(T.__webglInit===void 0)return;const at=N.source,vt=x.get(at);if(vt){const yt=vt[T.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&D(N),Object.keys(vt).length===0&&x.delete(at)}s.remove(N)}function D(N){const T=s.get(N);o.deleteTexture(T.__webglTexture);const at=N.source,vt=x.get(at);delete vt[T.__cacheKey],h.memory.textures--}function w(N){const T=s.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),s.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(T.__webglFramebuffer[vt]))for(let yt=0;yt<T.__webglFramebuffer[vt].length;yt++)o.deleteFramebuffer(T.__webglFramebuffer[vt][yt]);else o.deleteFramebuffer(T.__webglFramebuffer[vt]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[vt])}else{if(Array.isArray(T.__webglFramebuffer))for(let vt=0;vt<T.__webglFramebuffer.length;vt++)o.deleteFramebuffer(T.__webglFramebuffer[vt]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let vt=0;vt<T.__webglColorRenderbuffer.length;vt++)T.__webglColorRenderbuffer[vt]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[vt]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const at=N.textures;for(let vt=0,yt=at.length;vt<yt;vt++){const gt=s.get(at[vt]);gt.__webglTexture&&(o.deleteTexture(gt.__webglTexture),h.memory.textures--),s.remove(at[vt])}s.remove(N)}let B=0;function et(){B=0}function nt(){const N=B;return N>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+l.maxTextures),B+=1,N}function ct(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function lt(N,T){const at=s.get(N);if(N.isVideoTexture&&Rt(N),N.isRenderTargetTexture===!1&&N.version>0&&at.__version!==N.version){const vt=N.image;if(vt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{C(at,N,T);return}}i.bindTexture(o.TEXTURE_2D,at.__webglTexture,o.TEXTURE0+T)}function F(N,T){const at=s.get(N);if(N.version>0&&at.__version!==N.version){C(at,N,T);return}i.bindTexture(o.TEXTURE_2D_ARRAY,at.__webglTexture,o.TEXTURE0+T)}function it(N,T){const at=s.get(N);if(N.version>0&&at.__version!==N.version){C(at,N,T);return}i.bindTexture(o.TEXTURE_3D,at.__webglTexture,o.TEXTURE0+T)}function Z(N,T){const at=s.get(N);if(N.version>0&&at.__version!==N.version){Y(at,N,T);return}i.bindTexture(o.TEXTURE_CUBE_MAP,at.__webglTexture,o.TEXTURE0+T)}const _t={[hi]:o.REPEAT,[Jr]:o.CLAMP_TO_EDGE,[$d]:o.MIRRORED_REPEAT},St={[zi]:o.NEAREST,[gE]:o.NEAREST_MIPMAP_NEAREST,[Qc]:o.NEAREST_MIPMAP_LINEAR,[Oi]:o.LINEAR,[hd]:o.LINEAR_MIPMAP_NEAREST,[fr]:o.LINEAR_MIPMAP_LINEAR},Ft={[yE]:o.NEVER,[AE]:o.ALWAYS,[SE]:o.LESS,[Dx]:o.LEQUAL,[ME]:o.EQUAL,[TE]:o.GEQUAL,[EE]:o.GREATER,[bE]:o.NOTEQUAL};function Wt(N,T){if(T.type===Aa&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Oi||T.magFilter===hd||T.magFilter===Qc||T.magFilter===fr||T.minFilter===Oi||T.minFilter===hd||T.minFilter===Qc||T.minFilter===fr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(N,o.TEXTURE_WRAP_S,_t[T.wrapS]),o.texParameteri(N,o.TEXTURE_WRAP_T,_t[T.wrapT]),(N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY)&&o.texParameteri(N,o.TEXTURE_WRAP_R,_t[T.wrapR]),o.texParameteri(N,o.TEXTURE_MAG_FILTER,St[T.magFilter]),o.texParameteri(N,o.TEXTURE_MIN_FILTER,St[T.minFilter]),T.compareFunction&&(o.texParameteri(N,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(N,o.TEXTURE_COMPARE_FUNC,Ft[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===zi||T.minFilter!==Qc&&T.minFilter!==fr||T.type===Aa&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const at=e.get("EXT_texture_filter_anisotropic");o.texParameterf(N,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function Kt(N,T){let at=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",H));const vt=T.source;let yt=x.get(vt);yt===void 0&&(yt={},x.set(vt,yt));const gt=ct(T);if(gt!==N.__cacheKey){yt[gt]===void 0&&(yt[gt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,at=!0),yt[gt].usedTimes++;const qt=yt[N.__cacheKey];qt!==void 0&&(yt[N.__cacheKey].usedTimes--,qt.usedTimes===0&&D(T)),N.__cacheKey=gt,N.__webglTexture=yt[gt].texture}return at}function C(N,T,at){let vt=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(vt=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(vt=o.TEXTURE_3D);const yt=Kt(N,T),gt=T.source;i.bindTexture(vt,N.__webglTexture,o.TEXTURE0+at);const qt=s.get(gt);if(gt.version!==qt.__version||yt===!0){i.activeTexture(o.TEXTURE0+at);const Lt=Oe.getPrimaries(Oe.workingColorSpace),zt=T.colorSpace===ur?null:Oe.getPrimaries(T.colorSpace),_e=T.colorSpace===ur||Lt===zt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let Et=A(T.image,!1,l.maxTextureSize);Et=Se(T,Et);const Vt=f.convert(T.format,T.colorSpace),te=f.convert(T.type);let ne=L(T.internalFormat,Vt,te,T.colorSpace,T.isVideoTexture);Wt(vt,T);let Gt;const ge=T.mipmaps,ce=T.isVideoTexture!==!0,He=qt.__version===void 0||yt===!0,k=gt.dataReady,Ot=X(T,Et);if(T.isDepthTexture)ne=U(T.format===ho,T.type),He&&(ce?i.texStorage2D(o.TEXTURE_2D,1,ne,Et.width,Et.height):i.texImage2D(o.TEXTURE_2D,0,ne,Et.width,Et.height,0,Vt,te,null));else if(T.isDataTexture)if(ge.length>0){ce&&He&&i.texStorage2D(o.TEXTURE_2D,Ot,ne,ge[0].width,ge[0].height);for(let ft=0,xt=ge.length;ft<xt;ft++)Gt=ge[ft],ce?k&&i.texSubImage2D(o.TEXTURE_2D,ft,0,0,Gt.width,Gt.height,Vt,te,Gt.data):i.texImage2D(o.TEXTURE_2D,ft,ne,Gt.width,Gt.height,0,Vt,te,Gt.data);T.generateMipmaps=!1}else ce?(He&&i.texStorage2D(o.TEXTURE_2D,Ot,ne,Et.width,Et.height),k&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Et.width,Et.height,Vt,te,Et.data)):i.texImage2D(o.TEXTURE_2D,0,ne,Et.width,Et.height,0,Vt,te,Et.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ce&&He&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Ot,ne,ge[0].width,ge[0].height,Et.depth);for(let ft=0,xt=ge.length;ft<xt;ft++)if(Gt=ge[ft],T.format!==Pi)if(Vt!==null)if(ce){if(k)if(T.layerUpdates.size>0){const Pt=Gv(Gt.width,Gt.height,T.format,T.type);for(const It of T.layerUpdates){const oe=Gt.data.subarray(It*Pt/Gt.data.BYTES_PER_ELEMENT,(It+1)*Pt/Gt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,It,Gt.width,Gt.height,1,Vt,oe)}T.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,0,Gt.width,Gt.height,Et.depth,Vt,Gt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ft,ne,Gt.width,Gt.height,Et.depth,0,Gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?k&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,0,Gt.width,Gt.height,Et.depth,Vt,te,Gt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ft,ne,Gt.width,Gt.height,Et.depth,0,Vt,te,Gt.data)}else{ce&&He&&i.texStorage2D(o.TEXTURE_2D,Ot,ne,ge[0].width,ge[0].height);for(let ft=0,xt=ge.length;ft<xt;ft++)Gt=ge[ft],T.format!==Pi?Vt!==null?ce?k&&i.compressedTexSubImage2D(o.TEXTURE_2D,ft,0,0,Gt.width,Gt.height,Vt,Gt.data):i.compressedTexImage2D(o.TEXTURE_2D,ft,ne,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?k&&i.texSubImage2D(o.TEXTURE_2D,ft,0,0,Gt.width,Gt.height,Vt,te,Gt.data):i.texImage2D(o.TEXTURE_2D,ft,ne,Gt.width,Gt.height,0,Vt,te,Gt.data)}else if(T.isDataArrayTexture)if(ce){if(He&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Ot,ne,Et.width,Et.height,Et.depth),k)if(T.layerUpdates.size>0){const ft=Gv(Et.width,Et.height,T.format,T.type);for(const xt of T.layerUpdates){const Pt=Et.data.subarray(xt*ft/Et.data.BYTES_PER_ELEMENT,(xt+1)*ft/Et.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,xt,Et.width,Et.height,1,Vt,te,Pt)}T.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,Vt,te,Et.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ne,Et.width,Et.height,Et.depth,0,Vt,te,Et.data);else if(T.isData3DTexture)ce?(He&&i.texStorage3D(o.TEXTURE_3D,Ot,ne,Et.width,Et.height,Et.depth),k&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,Vt,te,Et.data)):i.texImage3D(o.TEXTURE_3D,0,ne,Et.width,Et.height,Et.depth,0,Vt,te,Et.data);else if(T.isFramebufferTexture){if(He)if(ce)i.texStorage2D(o.TEXTURE_2D,Ot,ne,Et.width,Et.height);else{let ft=Et.width,xt=Et.height;for(let Pt=0;Pt<Ot;Pt++)i.texImage2D(o.TEXTURE_2D,Pt,ne,ft,xt,0,Vt,te,null),ft>>=1,xt>>=1}}else if(ge.length>0){if(ce&&He){const ft=Yt(ge[0]);i.texStorage2D(o.TEXTURE_2D,Ot,ne,ft.width,ft.height)}for(let ft=0,xt=ge.length;ft<xt;ft++)Gt=ge[ft],ce?k&&i.texSubImage2D(o.TEXTURE_2D,ft,0,0,Vt,te,Gt):i.texImage2D(o.TEXTURE_2D,ft,ne,Vt,te,Gt);T.generateMipmaps=!1}else if(ce){if(He){const ft=Yt(Et);i.texStorage2D(o.TEXTURE_2D,Ot,ne,ft.width,ft.height)}k&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Vt,te,Et)}else i.texImage2D(o.TEXTURE_2D,0,ne,Vt,te,Et);S(T)&&y(vt),qt.__version=gt.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Y(N,T,at){if(T.image.length!==6)return;const vt=Kt(N,T),yt=T.source;i.bindTexture(o.TEXTURE_CUBE_MAP,N.__webglTexture,o.TEXTURE0+at);const gt=s.get(yt);if(yt.version!==gt.__version||vt===!0){i.activeTexture(o.TEXTURE0+at);const qt=Oe.getPrimaries(Oe.workingColorSpace),Lt=T.colorSpace===ur?null:Oe.getPrimaries(T.colorSpace),zt=T.colorSpace===ur||qt===Lt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);const _e=T.isCompressedTexture||T.image[0].isCompressedTexture,Et=T.image[0]&&T.image[0].isDataTexture,Vt=[];for(let xt=0;xt<6;xt++)!_e&&!Et?Vt[xt]=A(T.image[xt],!0,l.maxCubemapSize):Vt[xt]=Et?T.image[xt].image:T.image[xt],Vt[xt]=Se(T,Vt[xt]);const te=Vt[0],ne=f.convert(T.format,T.colorSpace),Gt=f.convert(T.type),ge=L(T.internalFormat,ne,Gt,T.colorSpace),ce=T.isVideoTexture!==!0,He=gt.__version===void 0||vt===!0,k=yt.dataReady;let Ot=X(T,te);Wt(o.TEXTURE_CUBE_MAP,T);let ft;if(_e){ce&&He&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Ot,ge,te.width,te.height);for(let xt=0;xt<6;xt++){ft=Vt[xt].mipmaps;for(let Pt=0;Pt<ft.length;Pt++){const It=ft[Pt];T.format!==Pi?ne!==null?ce?k&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Pt,0,0,It.width,It.height,ne,It.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Pt,ge,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?k&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Pt,0,0,It.width,It.height,ne,Gt,It.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Pt,ge,It.width,It.height,0,ne,Gt,It.data)}}}else{if(ft=T.mipmaps,ce&&He){ft.length>0&&Ot++;const xt=Yt(Vt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Ot,ge,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Et){ce?k&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Vt[xt].width,Vt[xt].height,ne,Gt,Vt[xt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ge,Vt[xt].width,Vt[xt].height,0,ne,Gt,Vt[xt].data);for(let Pt=0;Pt<ft.length;Pt++){const oe=ft[Pt].image[xt].image;ce?k&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Pt+1,0,0,oe.width,oe.height,ne,Gt,oe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Pt+1,ge,oe.width,oe.height,0,ne,Gt,oe.data)}}else{ce?k&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,ne,Gt,Vt[xt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ge,ne,Gt,Vt[xt]);for(let Pt=0;Pt<ft.length;Pt++){const It=ft[Pt];ce?k&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Pt+1,0,0,ne,Gt,It.image[xt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Pt+1,ge,ne,Gt,It.image[xt])}}}S(T)&&y(o.TEXTURE_CUBE_MAP),gt.__version=yt.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function mt(N,T,at,vt,yt,gt){const qt=f.convert(at.format,at.colorSpace),Lt=f.convert(at.type),zt=L(at.internalFormat,qt,Lt,at.colorSpace),_e=s.get(T),Et=s.get(at);if(Et.__renderTarget=T,!_e.__hasExternalTextures){const Vt=Math.max(1,T.width>>gt),te=Math.max(1,T.height>>gt);yt===o.TEXTURE_3D||yt===o.TEXTURE_2D_ARRAY?i.texImage3D(yt,gt,zt,Vt,te,T.depth,0,qt,Lt,null):i.texImage2D(yt,gt,zt,Vt,te,0,qt,Lt,null)}i.bindFramebuffer(o.FRAMEBUFFER,N),Jt(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,vt,yt,Et.__webglTexture,0,re(T)):(yt===o.TEXTURE_2D||yt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,vt,yt,Et.__webglTexture,gt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function ht(N,T,at){if(o.bindRenderbuffer(o.RENDERBUFFER,N),T.depthBuffer){const vt=T.depthTexture,yt=vt&&vt.isDepthTexture?vt.type:null,gt=U(T.stencilBuffer,yt),qt=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Lt=re(T);Jt(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Lt,gt,T.width,T.height):at?o.renderbufferStorageMultisample(o.RENDERBUFFER,Lt,gt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,gt,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,qt,o.RENDERBUFFER,N)}else{const vt=T.textures;for(let yt=0;yt<vt.length;yt++){const gt=vt[yt],qt=f.convert(gt.format,gt.colorSpace),Lt=f.convert(gt.type),zt=L(gt.internalFormat,qt,Lt,gt.colorSpace),_e=re(T);at&&Jt(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,_e,zt,T.width,T.height):Jt(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,_e,zt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,zt,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Tt(N,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const vt=s.get(T.depthTexture);vt.__renderTarget=T,(!vt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),lt(T.depthTexture,0);const yt=vt.__webglTexture,gt=re(T);if(T.depthTexture.format===ro)Jt(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,yt,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,yt,0);else if(T.depthTexture.format===ho)Jt(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,yt,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,yt,0);else throw new Error("Unknown depthTexture format")}function kt(N){const T=s.get(N),at=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const vt=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),vt){const yt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,vt.removeEventListener("dispose",yt)};vt.addEventListener("dispose",yt),T.__depthDisposeCallback=yt}T.__boundDepthTexture=vt}if(N.depthTexture&&!T.__autoAllocateDepthBuffer){if(at)throw new Error("target.depthTexture not supported in Cube render targets");Tt(T.__webglFramebuffer,N)}else if(at){T.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[vt]),T.__webglDepthbuffer[vt]===void 0)T.__webglDepthbuffer[vt]=o.createRenderbuffer(),ht(T.__webglDepthbuffer[vt],N,!1);else{const yt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,gt=T.__webglDepthbuffer[vt];o.bindRenderbuffer(o.RENDERBUFFER,gt),o.framebufferRenderbuffer(o.FRAMEBUFFER,yt,o.RENDERBUFFER,gt)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),ht(T.__webglDepthbuffer,N,!1);else{const vt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,yt=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,yt),o.framebufferRenderbuffer(o.FRAMEBUFFER,vt,o.RENDERBUFFER,yt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Dt(N,T,at){const vt=s.get(N);T!==void 0&&mt(vt.__webglFramebuffer,N,N.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),at!==void 0&&kt(N)}function wt(N){const T=N.texture,at=s.get(N),vt=s.get(T);N.addEventListener("dispose",O);const yt=N.textures,gt=N.isWebGLCubeRenderTarget===!0,qt=yt.length>1;if(qt||(vt.__webglTexture===void 0&&(vt.__webglTexture=o.createTexture()),vt.__version=T.version,h.memory.textures++),gt){at.__webglFramebuffer=[];for(let Lt=0;Lt<6;Lt++)if(T.mipmaps&&T.mipmaps.length>0){at.__webglFramebuffer[Lt]=[];for(let zt=0;zt<T.mipmaps.length;zt++)at.__webglFramebuffer[Lt][zt]=o.createFramebuffer()}else at.__webglFramebuffer[Lt]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){at.__webglFramebuffer=[];for(let Lt=0;Lt<T.mipmaps.length;Lt++)at.__webglFramebuffer[Lt]=o.createFramebuffer()}else at.__webglFramebuffer=o.createFramebuffer();if(qt)for(let Lt=0,zt=yt.length;Lt<zt;Lt++){const _e=s.get(yt[Lt]);_e.__webglTexture===void 0&&(_e.__webglTexture=o.createTexture(),h.memory.textures++)}if(N.samples>0&&Jt(N)===!1){at.__webglMultisampledFramebuffer=o.createFramebuffer(),at.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let Lt=0;Lt<yt.length;Lt++){const zt=yt[Lt];at.__webglColorRenderbuffer[Lt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,at.__webglColorRenderbuffer[Lt]);const _e=f.convert(zt.format,zt.colorSpace),Et=f.convert(zt.type),Vt=L(zt.internalFormat,_e,Et,zt.colorSpace,N.isXRRenderTarget===!0),te=re(N);o.renderbufferStorageMultisample(o.RENDERBUFFER,te,Vt,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.RENDERBUFFER,at.__webglColorRenderbuffer[Lt])}o.bindRenderbuffer(o.RENDERBUFFER,null),N.depthBuffer&&(at.__webglDepthRenderbuffer=o.createRenderbuffer(),ht(at.__webglDepthRenderbuffer,N,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(gt){i.bindTexture(o.TEXTURE_CUBE_MAP,vt.__webglTexture),Wt(o.TEXTURE_CUBE_MAP,T);for(let Lt=0;Lt<6;Lt++)if(T.mipmaps&&T.mipmaps.length>0)for(let zt=0;zt<T.mipmaps.length;zt++)mt(at.__webglFramebuffer[Lt][zt],N,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,zt);else mt(at.__webglFramebuffer[Lt],N,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0);S(T)&&y(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(qt){for(let Lt=0,zt=yt.length;Lt<zt;Lt++){const _e=yt[Lt],Et=s.get(_e);i.bindTexture(o.TEXTURE_2D,Et.__webglTexture),Wt(o.TEXTURE_2D,_e),mt(at.__webglFramebuffer,N,_e,o.COLOR_ATTACHMENT0+Lt,o.TEXTURE_2D,0),S(_e)&&y(o.TEXTURE_2D)}i.unbindTexture()}else{let Lt=o.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Lt=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Lt,vt.__webglTexture),Wt(Lt,T),T.mipmaps&&T.mipmaps.length>0)for(let zt=0;zt<T.mipmaps.length;zt++)mt(at.__webglFramebuffer[zt],N,T,o.COLOR_ATTACHMENT0,Lt,zt);else mt(at.__webglFramebuffer,N,T,o.COLOR_ATTACHMENT0,Lt,0);S(T)&&y(Lt),i.unbindTexture()}N.depthBuffer&&kt(N)}function Bt(N){const T=N.textures;for(let at=0,vt=T.length;at<vt;at++){const yt=T[at];if(S(yt)){const gt=I(N),qt=s.get(yt).__webglTexture;i.bindTexture(gt,qt),y(gt),i.unbindTexture()}}}const se=[],V=[];function pn(N){if(N.samples>0){if(Jt(N)===!1){const T=N.textures,at=N.width,vt=N.height;let yt=o.COLOR_BUFFER_BIT;const gt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,qt=s.get(N),Lt=T.length>1;if(Lt)for(let zt=0;zt<T.length;zt++)i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,qt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let zt=0;zt<T.length;zt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(yt|=o.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(yt|=o.STENCIL_BUFFER_BIT)),Lt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,qt.__webglColorRenderbuffer[zt]);const _e=s.get(T[zt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,_e,0)}o.blitFramebuffer(0,0,at,vt,0,0,at,vt,yt,o.NEAREST),m===!0&&(se.length=0,V.length=0,se.push(o.COLOR_ATTACHMENT0+zt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(se.push(gt),V.push(gt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,V)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,se))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Lt)for(let zt=0;zt<T.length;zt++){i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.RENDERBUFFER,qt.__webglColorRenderbuffer[zt]);const _e=s.get(T[zt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.TEXTURE_2D,_e,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&m){const T=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function re(N){return Math.min(l.maxSamples,N.samples)}function Jt(N){const T=s.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Rt(N){const T=h.render.frame;v.get(N)!==T&&(v.set(N,T),N.update())}function Se(N,T){const at=N.colorSpace,vt=N.format,yt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||at!==po&&at!==ur&&(Oe.getTransfer(at)===Ve?(vt!==Pi||yt!==Ca)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",at)),T}function Yt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(_.width=N.naturalWidth||N.width,_.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(_.width=N.displayWidth,_.height=N.displayHeight):(_.width=N.width,_.height=N.height),_}this.allocateTextureUnit=nt,this.resetTextureUnits=et,this.setTexture2D=lt,this.setTexture2DArray=F,this.setTexture3D=it,this.setTextureCube=Z,this.rebindTextures=Dt,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=Bt,this.updateMultisampleRenderTarget=pn,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Jt}function cw(o,e){function i(s,l=ur){let f;const h=Oe.getTransfer(l);if(s===Ca)return o.UNSIGNED_BYTE;if(s===Np)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Lp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===Sx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===xx)return o.BYTE;if(s===yx)return o.SHORT;if(s===El)return o.UNSIGNED_SHORT;if(s===Up)return o.INT;if(s===$r)return o.UNSIGNED_INT;if(s===Aa)return o.FLOAT;if(s===Tl)return o.HALF_FLOAT;if(s===Mx)return o.ALPHA;if(s===Ex)return o.RGB;if(s===Pi)return o.RGBA;if(s===bx)return o.LUMINANCE;if(s===Tx)return o.LUMINANCE_ALPHA;if(s===ro)return o.DEPTH_COMPONENT;if(s===ho)return o.DEPTH_STENCIL;if(s===Ax)return o.RED;if(s===Op)return o.RED_INTEGER;if(s===wx)return o.RG;if(s===Pp)return o.RG_INTEGER;if(s===zp)return o.RGBA_INTEGER;if(s===yu||s===Su||s===Mu||s===Eu)if(h===Ve)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===yu)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Su)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Mu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Eu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===yu)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Su)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Mu)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Eu)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===tp||s===ep||s===np||s===ip)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===tp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===ep)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===np)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===ip)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===ap||s===rp||s===sp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(s===ap||s===rp)return h===Ve?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===sp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===op||s===lp||s===cp||s===up||s===fp||s===hp||s===dp||s===pp||s===mp||s===gp||s===_p||s===vp||s===xp||s===yp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(s===op)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===lp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===cp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===up)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===fp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===hp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===dp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===pp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===mp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===gp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===_p)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===vp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===xp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===yp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===bu||s===Sp||s===Mp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(s===bu)return h===Ve?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Sp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Mp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Rx||s===Ep||s===bp||s===Tp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(s===bu)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Ep)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===bp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Tp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===fo?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const uw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fw=`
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

}`;class hw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const l=new Vn,f=e.properties.get(l);f.__webglTexture=i.texture,(i.depthNear!==s.depthNear||i.depthFar!==s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new gr({vertexShader:uw,fragmentShader:fw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new pe(new Ei(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dw extends _o{constructor(e,i){super();const s=this;let l=null,f=1,h=null,d="local-floor",m=1,_=null,v=null,p=null,x=null,M=null,E=null;const A=new hw,S=i.getContextAttributes();let y=null,I=null;const L=[],U=[],X=new Ne;let H=null;const O=new ti;O.viewport=new ke;const z=new ti;z.viewport=new ke;const D=[O,z],w=new Lb;let B=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let Y=L[C];return Y===void 0&&(Y=new Nd,L[C]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(C){let Y=L[C];return Y===void 0&&(Y=new Nd,L[C]=Y),Y.getGripSpace()},this.getHand=function(C){let Y=L[C];return Y===void 0&&(Y=new Nd,L[C]=Y),Y.getHandSpace()};function nt(C){const Y=U.indexOf(C.inputSource);if(Y===-1)return;const mt=L[Y];mt!==void 0&&(mt.update(C.inputSource,C.frame,_||h),mt.dispatchEvent({type:C.type,data:C.inputSource}))}function ct(){l.removeEventListener("select",nt),l.removeEventListener("selectstart",nt),l.removeEventListener("selectend",nt),l.removeEventListener("squeeze",nt),l.removeEventListener("squeezestart",nt),l.removeEventListener("squeezeend",nt),l.removeEventListener("end",ct),l.removeEventListener("inputsourceschange",lt);for(let C=0;C<L.length;C++){const Y=U[C];Y!==null&&(U[C]=null,L[C].disconnect(Y))}B=null,et=null,A.reset(),e.setRenderTarget(y),M=null,x=null,p=null,l=null,I=null,Kt.stop(),s.isPresenting=!1,e.setPixelRatio(H),e.setSize(X.width,X.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){f=C,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){d=C,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return _||h},this.setReferenceSpace=function(C){_=C},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return p},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(C){if(l=C,l!==null){if(y=e.getRenderTarget(),l.addEventListener("select",nt),l.addEventListener("selectstart",nt),l.addEventListener("selectend",nt),l.addEventListener("squeeze",nt),l.addEventListener("squeezestart",nt),l.addEventListener("squeezeend",nt),l.addEventListener("end",ct),l.addEventListener("inputsourceschange",lt),S.xrCompatible!==!0&&await i.makeXRCompatible(),H=e.getPixelRatio(),e.getSize(X),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,ht=null,Tt=null;S.depth&&(Tt=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,mt=S.stencil?ho:ro,ht=S.stencil?fo:$r);const kt={colorFormat:i.RGBA8,depthFormat:Tt,scaleFactor:f};p=new XRWebGLBinding(l,i),x=p.createProjectionLayer(kt),l.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),I=new ts(x.textureWidth,x.textureHeight,{format:Pi,type:Ca,depthTexture:new Hx(x.textureWidth,x.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const mt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(l,i,mt),l.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),I=new ts(M.framebufferWidth,M.framebufferHeight,{format:Pi,type:Ca,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(m),_=null,h=await l.requestReferenceSpace(d),Kt.setContext(l),Kt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function lt(C){for(let Y=0;Y<C.removed.length;Y++){const mt=C.removed[Y],ht=U.indexOf(mt);ht>=0&&(U[ht]=null,L[ht].disconnect(mt))}for(let Y=0;Y<C.added.length;Y++){const mt=C.added[Y];let ht=U.indexOf(mt);if(ht===-1){for(let kt=0;kt<L.length;kt++)if(kt>=U.length){U.push(mt),ht=kt;break}else if(U[kt]===null){U[kt]=mt,ht=kt;break}if(ht===-1)break}const Tt=L[ht];Tt&&Tt.connect(mt)}}const F=new $,it=new $;function Z(C,Y,mt){F.setFromMatrixPosition(Y.matrixWorld),it.setFromMatrixPosition(mt.matrixWorld);const ht=F.distanceTo(it),Tt=Y.projectionMatrix.elements,kt=mt.projectionMatrix.elements,Dt=Tt[14]/(Tt[10]-1),wt=Tt[14]/(Tt[10]+1),Bt=(Tt[9]+1)/Tt[5],se=(Tt[9]-1)/Tt[5],V=(Tt[8]-1)/Tt[0],pn=(kt[8]+1)/kt[0],re=Dt*V,Jt=Dt*pn,Rt=ht/(-V+pn),Se=Rt*-V;if(Y.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(Se),C.translateZ(Rt),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert(),Tt[10]===-1)C.projectionMatrix.copy(Y.projectionMatrix),C.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const Yt=Dt+Rt,N=wt+Rt,T=re-Se,at=Jt+(ht-Se),vt=Bt*wt/N*Yt,yt=se*wt/N*Yt;C.projectionMatrix.makePerspective(T,at,vt,yt,Yt,N),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()}}function _t(C,Y){Y===null?C.matrixWorld.copy(C.matrix):C.matrixWorld.multiplyMatrices(Y.matrixWorld,C.matrix),C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(l===null)return;let Y=C.near,mt=C.far;A.texture!==null&&(A.depthNear>0&&(Y=A.depthNear),A.depthFar>0&&(mt=A.depthFar)),w.near=z.near=O.near=Y,w.far=z.far=O.far=mt,(B!==w.near||et!==w.far)&&(l.updateRenderState({depthNear:w.near,depthFar:w.far}),B=w.near,et=w.far),O.layers.mask=C.layers.mask|2,z.layers.mask=C.layers.mask|4,w.layers.mask=O.layers.mask|z.layers.mask;const ht=C.parent,Tt=w.cameras;_t(w,ht);for(let kt=0;kt<Tt.length;kt++)_t(Tt[kt],ht);Tt.length===2?Z(w,O,z):w.projectionMatrix.copy(O.projectionMatrix),St(C,w,ht)};function St(C,Y,mt){mt===null?C.matrix.copy(Y.matrixWorld):(C.matrix.copy(mt.matrixWorld),C.matrix.invert(),C.matrix.multiply(Y.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(Y.projectionMatrix),C.projectionMatrixInverse.copy(Y.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=mo*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(x===null&&M===null))return m},this.setFoveation=function(C){m=C,x!==null&&(x.fixedFoveation=C),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=C)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(w)};let Ft=null;function Wt(C,Y){if(v=Y.getViewerPose(_||h),E=Y,v!==null){const mt=v.views;M!==null&&(e.setRenderTargetFramebuffer(I,M.framebuffer),e.setRenderTarget(I));let ht=!1;mt.length!==w.cameras.length&&(w.cameras.length=0,ht=!0);for(let Dt=0;Dt<mt.length;Dt++){const wt=mt[Dt];let Bt=null;if(M!==null)Bt=M.getViewport(wt);else{const V=p.getViewSubImage(x,wt);Bt=V.viewport,Dt===0&&(e.setRenderTargetTextures(I,V.colorTexture,x.ignoreDepthValues?void 0:V.depthStencilTexture),e.setRenderTarget(I))}let se=D[Dt];se===void 0&&(se=new ti,se.layers.enable(Dt),se.viewport=new ke,D[Dt]=se),se.matrix.fromArray(wt.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(wt.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),Dt===0&&(w.matrix.copy(se.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),ht===!0&&w.cameras.push(se)}const Tt=l.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&p){const Dt=p.getDepthInformation(mt[0]);Dt&&Dt.isValid&&Dt.texture&&A.init(e,Dt,l.renderState)}}for(let mt=0;mt<L.length;mt++){const ht=U[mt],Tt=L[mt];ht!==null&&Tt!==void 0&&Tt.update(ht,Y,_||h)}Ft&&Ft(C,Y),Y.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:Y}),E=null}const Kt=new Vx;Kt.setAnimationLoop(Wt),this.setAnimationLoop=function(C){Ft=C},this.dispose=function(){}}}const Wr=new $i,pw=new Je;function mw(o,e){function i(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function s(S,y){y.color.getRGB(S.fogColor.value,zx(o)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function l(S,y,I,L,U){y.isMeshBasicMaterial||y.isMeshLambertMaterial?f(S,y):y.isMeshToonMaterial?(f(S,y),p(S,y)):y.isMeshPhongMaterial?(f(S,y),v(S,y)):y.isMeshStandardMaterial?(f(S,y),x(S,y),y.isMeshPhysicalMaterial&&M(S,y,U)):y.isMeshMatcapMaterial?(f(S,y),E(S,y)):y.isMeshDepthMaterial?f(S,y):y.isMeshDistanceMaterial?(f(S,y),A(S,y)):y.isMeshNormalMaterial?f(S,y):y.isLineBasicMaterial?(h(S,y),y.isLineDashedMaterial&&d(S,y)):y.isPointsMaterial?m(S,y,I,L):y.isSpriteMaterial?_(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function f(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,i(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,i(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===ei&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,i(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===ei&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,i(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,i(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);const I=e.get(y),L=I.envMap,U=I.envMapRotation;L&&(S.envMap.value=L,Wr.copy(U),Wr.x*=-1,Wr.y*=-1,Wr.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Wr.y*=-1,Wr.z*=-1),S.envMapRotation.value.setFromMatrix4(pw.makeRotationFromEuler(Wr)),S.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,S.aoMapTransform))}function h(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,i(y.map,S.mapTransform))}function d(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function m(S,y,I,L){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*I,S.scale.value=L*.5,y.map&&(S.map.value=y.map,i(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function _(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,i(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function v(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function p(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function x(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function M(S,y,I){S.ior.value=y.ior,y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ei&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=I.texture,S.transmissionSamplerSize.value.set(I.width,I.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,S.specularIntensityMapTransform))}function E(S,y){y.matcap&&(S.matcap.value=y.matcap)}function A(S,y){const I=e.get(y).light;S.referencePosition.value.setFromMatrixPosition(I.matrixWorld),S.nearDistance.value=I.shadow.camera.near,S.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function gw(o,e,i,s){let l={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function m(I,L){const U=L.program;s.uniformBlockBinding(I,U)}function _(I,L){let U=l[I.id];U===void 0&&(E(I),U=v(I),l[I.id]=U,I.addEventListener("dispose",S));const X=L.program;s.updateUBOMapping(I,X);const H=e.render.frame;f[I.id]!==H&&(x(I),f[I.id]=H)}function v(I){const L=p();I.__bindingPointIndex=L;const U=o.createBuffer(),X=I.__size,H=I.usage;return o.bindBuffer(o.UNIFORM_BUFFER,U),o.bufferData(o.UNIFORM_BUFFER,X,H),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,L,U),U}function p(){for(let I=0;I<d;I++)if(h.indexOf(I)===-1)return h.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(I){const L=l[I.id],U=I.uniforms,X=I.__cache;o.bindBuffer(o.UNIFORM_BUFFER,L);for(let H=0,O=U.length;H<O;H++){const z=Array.isArray(U[H])?U[H]:[U[H]];for(let D=0,w=z.length;D<w;D++){const B=z[D];if(M(B,H,D,X)===!0){const et=B.__offset,nt=Array.isArray(B.value)?B.value:[B.value];let ct=0;for(let lt=0;lt<nt.length;lt++){const F=nt[lt],it=A(F);typeof F=="number"||typeof F=="boolean"?(B.__data[0]=F,o.bufferSubData(o.UNIFORM_BUFFER,et+ct,B.__data)):F.isMatrix3?(B.__data[0]=F.elements[0],B.__data[1]=F.elements[1],B.__data[2]=F.elements[2],B.__data[3]=0,B.__data[4]=F.elements[3],B.__data[5]=F.elements[4],B.__data[6]=F.elements[5],B.__data[7]=0,B.__data[8]=F.elements[6],B.__data[9]=F.elements[7],B.__data[10]=F.elements[8],B.__data[11]=0):(F.toArray(B.__data,ct),ct+=it.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,et,B.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(I,L,U,X){const H=I.value,O=L+"_"+U;if(X[O]===void 0)return typeof H=="number"||typeof H=="boolean"?X[O]=H:X[O]=H.clone(),!0;{const z=X[O];if(typeof H=="number"||typeof H=="boolean"){if(z!==H)return X[O]=H,!0}else if(z.equals(H)===!1)return z.copy(H),!0}return!1}function E(I){const L=I.uniforms;let U=0;const X=16;for(let O=0,z=L.length;O<z;O++){const D=Array.isArray(L[O])?L[O]:[L[O]];for(let w=0,B=D.length;w<B;w++){const et=D[w],nt=Array.isArray(et.value)?et.value:[et.value];for(let ct=0,lt=nt.length;ct<lt;ct++){const F=nt[ct],it=A(F),Z=U%X,_t=Z%it.boundary,St=Z+_t;U+=_t,St!==0&&X-St<it.storage&&(U+=X-St),et.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),et.__offset=U,U+=it.storage}}}const H=U%X;return H>0&&(U+=X-H),I.__size=U,I.__cache={},this}function A(I){const L={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(L.boundary=4,L.storage=4):I.isVector2?(L.boundary=8,L.storage=8):I.isVector3||I.isColor?(L.boundary=16,L.storage=12):I.isVector4?(L.boundary=16,L.storage=16):I.isMatrix3?(L.boundary=48,L.storage=48):I.isMatrix4?(L.boundary=64,L.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),L}function S(I){const L=I.target;L.removeEventListener("dispose",S);const U=h.indexOf(L.__bindingPointIndex);h.splice(U,1),o.deleteBuffer(l[L.id]),delete l[L.id],delete f[L.id]}function y(){for(const I in l)o.deleteBuffer(l[I]);h=[],l={},f={}}return{bind:m,update:_,dispose:y}}class _w{constructor(e={}){const{canvas:i=kE(),context:s=null,depth:l=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:_=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=h;const E=new Uint32Array(4),A=new Int32Array(4);let S=null,y=null;const I=[],L=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=zn,this.toneMapping=dr,this.toneMappingExposure=1;const U=this;let X=!1,H=0,O=0,z=null,D=-1,w=null;const B=new ke,et=new ke;let nt=null;const ct=new Re(0);let lt=0,F=i.width,it=i.height,Z=1,_t=null,St=null;const Ft=new ke(0,0,F,it),Wt=new ke(0,0,F,it);let Kt=!1;const C=new Vp;let Y=!1,mt=!1;this.transmissionResolutionScale=1;const ht=new Je,Tt=new Je,kt=new $,Dt=new ke,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Bt=!1;function se(){return z===null?Z:1}let V=s;function pn(R,K){return i.getContext(R,K)}try{const R={alpha:!0,depth:l,stencil:f,antialias:d,premultipliedAlpha:m,preserveDrawingBuffer:_,powerPreference:v,failIfMajorPerformanceCaveat:p};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Dp}`),i.addEventListener("webglcontextlost",xt,!1),i.addEventListener("webglcontextrestored",Pt,!1),i.addEventListener("webglcontextcreationerror",It,!1),V===null){const K="webgl2";if(V=pn(K,R),V===null)throw pn(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let re,Jt,Rt,Se,Yt,N,T,at,vt,yt,gt,qt,Lt,zt,_e,Et,Vt,te,ne,Gt,ge,ce,He,k;function Ot(){re=new wA(V),re.init(),ce=new cw(V,re),Jt=new yA(V,re,e,ce),Rt=new ow(V,re),Jt.reverseDepthBuffer&&x&&Rt.buffers.depth.setReversed(!0),Se=new DA(V),Yt=new j2,N=new lw(V,re,Rt,Yt,Jt,ce,Se),T=new MA(U),at=new AA(U),vt=new zb(V),He=new vA(V,vt),yt=new RA(V,vt,Se,He),gt=new NA(V,yt,vt,Se),ne=new UA(V,Jt,N),Et=new SA(Yt),qt=new q2(U,T,at,re,Jt,He,Et),Lt=new mw(U,Yt),zt=new K2,_e=new nw(re),te=new _A(U,T,at,Rt,gt,M,m),Vt=new rw(U,gt,Jt),k=new gw(V,Se,Jt,Rt),Gt=new xA(V,re,Se),ge=new CA(V,re,Se),Se.programs=qt.programs,U.capabilities=Jt,U.extensions=re,U.properties=Yt,U.renderLists=zt,U.shadowMap=Vt,U.state=Rt,U.info=Se}Ot();const ft=new dw(U,V);this.xr=ft,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const R=re.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=re.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(R){R!==void 0&&(Z=R,this.setSize(F,it,!1))},this.getSize=function(R){return R.set(F,it)},this.setSize=function(R,K,st=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=R,it=K,i.width=Math.floor(R*Z),i.height=Math.floor(K*Z),st===!0&&(i.style.width=R+"px",i.style.height=K+"px"),this.setViewport(0,0,R,K)},this.getDrawingBufferSize=function(R){return R.set(F*Z,it*Z).floor()},this.setDrawingBufferSize=function(R,K,st){F=R,it=K,Z=st,i.width=Math.floor(R*st),i.height=Math.floor(K*st),this.setViewport(0,0,R,K)},this.getCurrentViewport=function(R){return R.copy(B)},this.getViewport=function(R){return R.copy(Ft)},this.setViewport=function(R,K,st,ot){R.isVector4?Ft.set(R.x,R.y,R.z,R.w):Ft.set(R,K,st,ot),Rt.viewport(B.copy(Ft).multiplyScalar(Z).round())},this.getScissor=function(R){return R.copy(Wt)},this.setScissor=function(R,K,st,ot){R.isVector4?Wt.set(R.x,R.y,R.z,R.w):Wt.set(R,K,st,ot),Rt.scissor(et.copy(Wt).multiplyScalar(Z).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(R){Rt.setScissorTest(Kt=R)},this.setOpaqueSort=function(R){_t=R},this.setTransparentSort=function(R){St=R},this.getClearColor=function(R){return R.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor(...arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha(...arguments)},this.clear=function(R=!0,K=!0,st=!0){let ot=0;if(R){let Q=!1;if(z!==null){const Mt=z.texture.format;Q=Mt===zp||Mt===Pp||Mt===Op}if(Q){const Mt=z.texture.type,At=Mt===Ca||Mt===$r||Mt===El||Mt===fo||Mt===Np||Mt===Lp,bt=te.getClearColor(),Ut=te.getClearAlpha(),$t=bt.r,ie=bt.g,Qt=bt.b;At?(E[0]=$t,E[1]=ie,E[2]=Qt,E[3]=Ut,V.clearBufferuiv(V.COLOR,0,E)):(A[0]=$t,A[1]=ie,A[2]=Qt,A[3]=Ut,V.clearBufferiv(V.COLOR,0,A))}else ot|=V.COLOR_BUFFER_BIT}K&&(ot|=V.DEPTH_BUFFER_BIT),st&&(ot|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",xt,!1),i.removeEventListener("webglcontextrestored",Pt,!1),i.removeEventListener("webglcontextcreationerror",It,!1),te.dispose(),zt.dispose(),_e.dispose(),Yt.dispose(),T.dispose(),at.dispose(),gt.dispose(),He.dispose(),k.dispose(),qt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",In),ft.removeEventListener("sessionend",Rl),ea.stop()};function xt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),X=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),X=!1;const R=Se.autoReset,K=Vt.enabled,st=Vt.autoUpdate,ot=Vt.needsUpdate,Q=Vt.type;Ot(),Se.autoReset=R,Vt.enabled=K,Vt.autoUpdate=st,Vt.needsUpdate=ot,Vt.type=Q}function It(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function oe(R){const K=R.target;K.removeEventListener("dispose",oe),$e(K)}function $e(R){xn(R),Yt.remove(R)}function xn(R){const K=Yt.get(R).programs;K!==void 0&&(K.forEach(function(st){qt.releaseProgram(st)}),R.isShaderMaterial&&qt.releaseShaderCache(R))}this.renderBufferDirect=function(R,K,st,ot,Q,Mt){K===null&&(K=wt);const At=Q.isMesh&&Q.matrixWorld.determinant()<0,bt=Lu(R,K,st,ot,Q);Rt.setMaterial(ot,At);let Ut=st.index,$t=1;if(ot.wireframe===!0){if(Ut=yt.getWireframeAttribute(st),Ut===void 0)return;$t=2}const ie=st.drawRange,Qt=st.attributes.position;let we=ie.start*$t,Ue=(ie.start+ie.count)*$t;Mt!==null&&(we=Math.max(we,Mt.start*$t),Ue=Math.min(Ue,(Mt.start+Mt.count)*$t)),Ut!==null?(we=Math.max(we,0),Ue=Math.min(Ue,Ut.count)):Qt!=null&&(we=Math.max(we,0),Ue=Math.min(Ue,Qt.count));const qe=Ue-we;if(qe<0||qe===1/0)return;He.setup(Q,ot,bt,st,Ut);let Xe,ve=Gt;if(Ut!==null&&(Xe=vt.get(Ut),ve=ge,ve.setIndex(Xe)),Q.isMesh)ot.wireframe===!0?(Rt.setLineWidth(ot.wireframeLinewidth*se()),ve.setMode(V.LINES)):ve.setMode(V.TRIANGLES);else if(Q.isLine){let jt=ot.linewidth;jt===void 0&&(jt=1),Rt.setLineWidth(jt*se()),Q.isLineSegments?ve.setMode(V.LINES):Q.isLineLoop?ve.setMode(V.LINE_LOOP):ve.setMode(V.LINE_STRIP)}else Q.isPoints?ve.setMode(V.POINTS):Q.isSprite&&ve.setMode(V.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)qr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))ve.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const jt=Q._multiDrawStarts,tn=Q._multiDrawCounts,Me=Q._multiDrawCount,Sn=Ut?vt.get(Ut).bytesPerElement:1,Qe=Yt.get(ot).currentProgram.getUniforms();for(let Bn=0;Bn<Me;Bn++)Qe.setValue(V,"_gl_DrawID",Bn),ve.render(jt[Bn]/Sn,tn[Bn])}else if(Q.isInstancedMesh)ve.renderInstances(we,qe,Q.count);else if(st.isInstancedBufferGeometry){const jt=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,tn=Math.min(st.instanceCount,jt);ve.renderInstances(we,qe,tn)}else ve.render(we,qe)};function Ae(R,K,st){R.transparent===!0&&R.side===Qi&&R.forceSinglePass===!1?(R.side=ei,R.needsUpdate=!0,ia(R,K,st),R.side=mr,R.needsUpdate=!0,ia(R,K,st),R.side=Qi):ia(R,K,st)}this.compile=function(R,K,st=null){st===null&&(st=R),y=_e.get(st),y.init(K),L.push(y),st.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(y.pushLight(Q),Q.castShadow&&y.pushShadow(Q))}),R!==st&&R.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(y.pushLight(Q),Q.castShadow&&y.pushShadow(Q))}),y.setupLights();const ot=new Set;return R.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Mt=Q.material;if(Mt)if(Array.isArray(Mt))for(let At=0;At<Mt.length;At++){const bt=Mt[At];Ae(bt,st,Q),ot.add(bt)}else Ae(Mt,st,Q),ot.add(Mt)}),y=L.pop(),ot},this.compileAsync=function(R,K,st=null){const ot=this.compile(R,K,st);return new Promise(Q=>{function Mt(){if(ot.forEach(function(At){Yt.get(At).currentProgram.isReady()&&ot.delete(At)}),ot.size===0){Q(R);return}setTimeout(Mt,10)}re.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Ke=null;function yn(R){Ke&&Ke(R)}function In(){ea.stop()}function Rl(){ea.start()}const ea=new Vx;ea.setAnimationLoop(yn),typeof self<"u"&&ea.setContext(self),this.setAnimationLoop=function(R){Ke=R,ft.setAnimationLoop(R),R===null?ea.stop():ea.start()},ft.addEventListener("sessionstart",In),ft.addEventListener("sessionend",Rl),this.render=function(R,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(K),K=ft.getCamera()),R.isScene===!0&&R.onBeforeRender(U,R,K,z),y=_e.get(R,L.length),y.init(K),L.push(y),Tt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),C.setFromProjectionMatrix(Tt),mt=this.localClippingEnabled,Y=Et.init(this.clippingPlanes,mt),S=zt.get(R,I.length),S.init(),I.push(S),ft.enabled===!0&&ft.isPresenting===!0){const Mt=U.xr.getDepthSensingMesh();Mt!==null&&So(Mt,K,-1/0,U.sortObjects)}So(R,K,0,U.sortObjects),S.finish(),U.sortObjects===!0&&S.sort(_t,St),Bt=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Bt&&te.addToRenderList(S,R),this.info.render.frame++,Y===!0&&Et.beginShadows();const st=y.state.shadowsArray;Vt.render(st,R,K),Y===!0&&Et.endShadows(),this.info.autoReset===!0&&this.info.reset();const ot=S.opaque,Q=S.transmissive;if(y.setupLights(),K.isArrayCamera){const Mt=K.cameras;if(Q.length>0)for(let At=0,bt=Mt.length;At<bt;At++){const Ut=Mt[At];vr(ot,Q,R,Ut)}Bt&&te.render(R);for(let At=0,bt=Mt.length;At<bt;At++){const Ut=Mt[At];_r(S,R,Ut,Ut.viewport)}}else Q.length>0&&vr(ot,Q,R,K),Bt&&te.render(R),_r(S,R,K);z!==null&&O===0&&(N.updateMultisampleRenderTarget(z),N.updateRenderTargetMipmap(z)),R.isScene===!0&&R.onAfterRender(U,R,K),He.resetDefaultState(),D=-1,w=null,L.pop(),L.length>0?(y=L[L.length-1],Y===!0&&Et.setGlobalState(U.clippingPlanes,y.state.camera)):y=null,I.pop(),I.length>0?S=I[I.length-1]:S=null};function So(R,K,st,ot){if(R.visible===!1)return;if(R.layers.test(K.layers)){if(R.isGroup)st=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(K);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||C.intersectsSprite(R)){ot&&Dt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Tt);const At=gt.update(R),bt=R.material;bt.visible&&S.push(R,At,bt,st,Dt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||C.intersectsObject(R))){const At=gt.update(R),bt=R.material;if(ot&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Dt.copy(R.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Dt.copy(At.boundingSphere.center)),Dt.applyMatrix4(R.matrixWorld).applyMatrix4(Tt)),Array.isArray(bt)){const Ut=At.groups;for(let $t=0,ie=Ut.length;$t<ie;$t++){const Qt=Ut[$t],we=bt[Qt.materialIndex];we&&we.visible&&S.push(R,At,we,st,Dt.z,Qt)}}else bt.visible&&S.push(R,At,bt,st,Dt.z,null)}}const Mt=R.children;for(let At=0,bt=Mt.length;At<bt;At++)So(Mt[At],K,st,ot)}function _r(R,K,st,ot){const Q=R.opaque,Mt=R.transmissive,At=R.transparent;y.setupLightsView(st),Y===!0&&Et.setGlobalState(U.clippingPlanes,st),ot&&Rt.viewport(B.copy(ot)),Q.length>0&&na(Q,K,st),Mt.length>0&&na(Mt,K,st),At.length>0&&na(At,K,st),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function vr(R,K,st,ot){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ot.id]===void 0&&(y.state.transmissionRenderTarget[ot.id]=new ts(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?Tl:Ca,minFilter:fr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Oe.workingColorSpace}));const Mt=y.state.transmissionRenderTarget[ot.id],At=ot.viewport||B;Mt.setSize(At.z*U.transmissionResolutionScale,At.w*U.transmissionResolutionScale);const bt=U.getRenderTarget();U.setRenderTarget(Mt),U.getClearColor(ct),lt=U.getClearAlpha(),lt<1&&U.setClearColor(16777215,.5),U.clear(),Bt&&te.render(st);const Ut=U.toneMapping;U.toneMapping=dr;const $t=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),y.setupLightsView(ot),Y===!0&&Et.setGlobalState(U.clippingPlanes,ot),na(R,st,ot),N.updateMultisampleRenderTarget(Mt),N.updateRenderTargetMipmap(Mt),re.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Qt=0,we=K.length;Qt<we;Qt++){const Ue=K[Qt],qe=Ue.object,Xe=Ue.geometry,ve=Ue.material,jt=Ue.group;if(ve.side===Qi&&qe.layers.test(ot.layers)){const tn=ve.side;ve.side=ei,ve.needsUpdate=!0,Bi(qe,st,ot,Xe,ve,jt),ve.side=tn,ve.needsUpdate=!0,ie=!0}}ie===!0&&(N.updateMultisampleRenderTarget(Mt),N.updateRenderTargetMipmap(Mt))}U.setRenderTarget(bt),U.setClearColor(ct,lt),$t!==void 0&&(ot.viewport=$t),U.toneMapping=Ut}function na(R,K,st){const ot=K.isScene===!0?K.overrideMaterial:null;for(let Q=0,Mt=R.length;Q<Mt;Q++){const At=R[Q],bt=At.object,Ut=At.geometry,$t=ot===null?At.material:ot,ie=At.group;bt.layers.test(st.layers)&&Bi(bt,K,st,Ut,$t,ie)}}function Bi(R,K,st,ot,Q,Mt){R.onBeforeRender(U,K,st,ot,Q,Mt),R.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Q.onBeforeRender(U,K,st,ot,R,Mt),Q.transparent===!0&&Q.side===Qi&&Q.forceSinglePass===!1?(Q.side=ei,Q.needsUpdate=!0,U.renderBufferDirect(st,K,ot,Q,R,Mt),Q.side=mr,Q.needsUpdate=!0,U.renderBufferDirect(st,K,ot,Q,R,Mt),Q.side=Qi):U.renderBufferDirect(st,K,ot,Q,R,Mt),R.onAfterRender(U,K,st,ot,Q,Mt)}function ia(R,K,st){K.isScene!==!0&&(K=wt);const ot=Yt.get(R),Q=y.state.lights,Mt=y.state.shadowsArray,At=Q.state.version,bt=qt.getParameters(R,Q.state,Mt,K,st),Ut=qt.getProgramCacheKey(bt);let $t=ot.programs;ot.environment=R.isMeshStandardMaterial?K.environment:null,ot.fog=K.fog,ot.envMap=(R.isMeshStandardMaterial?at:T).get(R.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&R.envMap===null?K.environmentRotation:R.envMapRotation,$t===void 0&&(R.addEventListener("dispose",oe),$t=new Map,ot.programs=$t);let ie=$t.get(Ut);if(ie!==void 0){if(ot.currentProgram===ie&&ot.lightsStateVersion===At)return Mo(R,bt),ie}else bt.uniforms=qt.getUniforms(R),R.onBeforeCompile(bt,U),ie=qt.acquireProgram(bt,Ut),$t.set(Ut,ie),ot.uniforms=bt.uniforms;const Qt=ot.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Qt.clippingPlanes=Et.uniform),Mo(R,bt),ot.needsLights=Eo(R),ot.lightsStateVersion=At,ot.needsLights&&(Qt.ambientLightColor.value=Q.state.ambient,Qt.lightProbe.value=Q.state.probe,Qt.directionalLights.value=Q.state.directional,Qt.directionalLightShadows.value=Q.state.directionalShadow,Qt.spotLights.value=Q.state.spot,Qt.spotLightShadows.value=Q.state.spotShadow,Qt.rectAreaLights.value=Q.state.rectArea,Qt.ltc_1.value=Q.state.rectAreaLTC1,Qt.ltc_2.value=Q.state.rectAreaLTC2,Qt.pointLights.value=Q.state.point,Qt.pointLightShadows.value=Q.state.pointShadow,Qt.hemisphereLights.value=Q.state.hemi,Qt.directionalShadowMap.value=Q.state.directionalShadowMap,Qt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Qt.spotShadowMap.value=Q.state.spotShadowMap,Qt.spotLightMatrix.value=Q.state.spotLightMatrix,Qt.spotLightMap.value=Q.state.spotLightMap,Qt.pointShadowMap.value=Q.state.pointShadowMap,Qt.pointShadowMatrix.value=Q.state.pointShadowMatrix),ot.currentProgram=ie,ot.uniformsList=null,ie}function Da(R){if(R.uniformsList===null){const K=R.currentProgram.getUniforms();R.uniformsList=Tu.seqWithValue(K.seq,R.uniforms)}return R.uniformsList}function Mo(R,K){const st=Yt.get(R);st.outputColorSpace=K.outputColorSpace,st.batching=K.batching,st.batchingColor=K.batchingColor,st.instancing=K.instancing,st.instancingColor=K.instancingColor,st.instancingMorph=K.instancingMorph,st.skinning=K.skinning,st.morphTargets=K.morphTargets,st.morphNormals=K.morphNormals,st.morphColors=K.morphColors,st.morphTargetsCount=K.morphTargetsCount,st.numClippingPlanes=K.numClippingPlanes,st.numIntersection=K.numClipIntersection,st.vertexAlphas=K.vertexAlphas,st.vertexTangents=K.vertexTangents,st.toneMapping=K.toneMapping}function Lu(R,K,st,ot,Q){K.isScene!==!0&&(K=wt),N.resetTextureUnits();const Mt=K.fog,At=ot.isMeshStandardMaterial?K.environment:null,bt=z===null?U.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:po,Ut=(ot.isMeshStandardMaterial?at:T).get(ot.envMap||At),$t=ot.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,ie=!!st.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Qt=!!st.morphAttributes.position,we=!!st.morphAttributes.normal,Ue=!!st.morphAttributes.color;let qe=dr;ot.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(qe=U.toneMapping);const Xe=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,ve=Xe!==void 0?Xe.length:0,jt=Yt.get(ot),tn=y.state.lights;if(Y===!0&&(mt===!0||R!==w)){const wn=R===w&&ot.id===D;Et.setState(ot,R,wn)}let Me=!1;ot.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==tn.state.version||jt.outputColorSpace!==bt||Q.isBatchedMesh&&jt.batching===!1||!Q.isBatchedMesh&&jt.batching===!0||Q.isBatchedMesh&&jt.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&jt.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&jt.instancing===!1||!Q.isInstancedMesh&&jt.instancing===!0||Q.isSkinnedMesh&&jt.skinning===!1||!Q.isSkinnedMesh&&jt.skinning===!0||Q.isInstancedMesh&&jt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&jt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&jt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&jt.instancingMorph===!1&&Q.morphTexture!==null||jt.envMap!==Ut||ot.fog===!0&&jt.fog!==Mt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==Et.numPlanes||jt.numIntersection!==Et.numIntersection)||jt.vertexAlphas!==$t||jt.vertexTangents!==ie||jt.morphTargets!==Qt||jt.morphNormals!==we||jt.morphColors!==Ue||jt.toneMapping!==qe||jt.morphTargetsCount!==ve)&&(Me=!0):(Me=!0,jt.__version=ot.version);let Sn=jt.currentProgram;Me===!0&&(Sn=ia(ot,K,Q));let Qe=!1,Bn=!1,Ua=!1;const We=Sn.getUniforms(),ln=jt.uniforms;if(Rt.useProgram(Sn.program)&&(Qe=!0,Bn=!0,Ua=!0),ot.id!==D&&(D=ot.id,Bn=!0),Qe||w!==R){Rt.buffers.depth.getReversed()?(ht.copy(R.projectionMatrix),WE(ht),YE(ht),We.setValue(V,"projectionMatrix",ht)):We.setValue(V,"projectionMatrix",R.projectionMatrix),We.setValue(V,"viewMatrix",R.matrixWorldInverse);const Rn=We.map.cameraPosition;Rn!==void 0&&Rn.setValue(V,kt.setFromMatrixPosition(R.matrixWorld)),Jt.logarithmicDepthBuffer&&We.setValue(V,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&We.setValue(V,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,Bn=!0,Ua=!0)}if(Q.isSkinnedMesh){We.setOptional(V,Q,"bindMatrix"),We.setOptional(V,Q,"bindMatrixInverse");const wn=Q.skeleton;wn&&(wn.boneTexture===null&&wn.computeBoneTexture(),We.setValue(V,"boneTexture",wn.boneTexture,N))}Q.isBatchedMesh&&(We.setOptional(V,Q,"batchingTexture"),We.setValue(V,"batchingTexture",Q._matricesTexture,N),We.setOptional(V,Q,"batchingIdTexture"),We.setValue(V,"batchingIdTexture",Q._indirectTexture,N),We.setOptional(V,Q,"batchingColorTexture"),Q._colorsTexture!==null&&We.setValue(V,"batchingColorTexture",Q._colorsTexture,N));const mn=st.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&ne.update(Q,st,Sn),(Bn||jt.receiveShadow!==Q.receiveShadow)&&(jt.receiveShadow=Q.receiveShadow,We.setValue(V,"receiveShadow",Q.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(ln.envMap.value=Ut,ln.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&K.environment!==null&&(ln.envMapIntensity.value=K.environmentIntensity),Bn&&(We.setValue(V,"toneMappingExposure",U.toneMappingExposure),jt.needsLights&&Cl(ln,Ua),Mt&&ot.fog===!0&&Lt.refreshFogUniforms(ln,Mt),Lt.refreshMaterialUniforms(ln,ot,Z,it,y.state.transmissionRenderTarget[R.id]),Tu.upload(V,Da(jt),ln,N)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Tu.upload(V,Da(jt),ln,N),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&We.setValue(V,"center",Q.center),We.setValue(V,"modelViewMatrix",Q.modelViewMatrix),We.setValue(V,"normalMatrix",Q.normalMatrix),We.setValue(V,"modelMatrix",Q.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){const wn=ot.uniformsGroups;for(let Rn=0,es=wn.length;Rn<es;Rn++){const aa=wn[Rn];k.update(aa,Sn),k.bind(aa,Sn)}}return Sn}function Cl(R,K){R.ambientLightColor.needsUpdate=K,R.lightProbe.needsUpdate=K,R.directionalLights.needsUpdate=K,R.directionalLightShadows.needsUpdate=K,R.pointLights.needsUpdate=K,R.pointLightShadows.needsUpdate=K,R.spotLights.needsUpdate=K,R.spotLightShadows.needsUpdate=K,R.rectAreaLights.needsUpdate=K,R.hemisphereLights.needsUpdate=K}function Eo(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(R,K,st){Yt.get(R.texture).__webglTexture=K,Yt.get(R.depthTexture).__webglTexture=st;const ot=Yt.get(R);ot.__hasExternalTextures=!0,ot.__autoAllocateDepthBuffer=st===void 0,ot.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ot.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,K){const st=Yt.get(R);st.__webglFramebuffer=K,st.__useDefaultFramebuffer=K===void 0};const xr=V.createFramebuffer();this.setRenderTarget=function(R,K=0,st=0){z=R,H=K,O=st;let ot=!0,Q=null,Mt=!1,At=!1;if(R){const Ut=Yt.get(R);if(Ut.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(V.FRAMEBUFFER,null),ot=!1;else if(Ut.__webglFramebuffer===void 0)N.setupRenderTarget(R);else if(Ut.__hasExternalTextures)N.rebindTextures(R,Yt.get(R.texture).__webglTexture,Yt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Qt=R.depthTexture;if(Ut.__boundDepthTexture!==Qt){if(Qt!==null&&Yt.has(Qt)&&(R.width!==Qt.image.width||R.height!==Qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(R)}}const $t=R.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(At=!0);const ie=Yt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ie[K])?Q=ie[K][st]:Q=ie[K],Mt=!0):R.samples>0&&N.useMultisampledRTT(R)===!1?Q=Yt.get(R).__webglMultisampledFramebuffer:Array.isArray(ie)?Q=ie[st]:Q=ie,B.copy(R.viewport),et.copy(R.scissor),nt=R.scissorTest}else B.copy(Ft).multiplyScalar(Z).floor(),et.copy(Wt).multiplyScalar(Z).floor(),nt=Kt;if(st!==0&&(Q=xr),Rt.bindFramebuffer(V.FRAMEBUFFER,Q)&&ot&&Rt.drawBuffers(R,Q),Rt.viewport(B),Rt.scissor(et),Rt.setScissorTest(nt),Mt){const Ut=Yt.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ut.__webglTexture,st)}else if(At){const Ut=Yt.get(R.texture),$t=K;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ut.__webglTexture,st,$t)}else if(R!==null&&st!==0){const Ut=Yt.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ut.__webglTexture,st)}D=-1},this.readRenderTargetPixels=function(R,K,st,ot,Q,Mt,At){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Yt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&At!==void 0&&(bt=bt[At]),bt){Rt.bindFramebuffer(V.FRAMEBUFFER,bt);try{const Ut=R.texture,$t=Ut.format,ie=Ut.type;if(!Jt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=R.width-ot&&st>=0&&st<=R.height-Q&&V.readPixels(K,st,ot,Q,ce.convert($t),ce.convert(ie),Mt)}finally{const Ut=z!==null?Yt.get(z).__webglFramebuffer:null;Rt.bindFramebuffer(V.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(R,K,st,ot,Q,Mt,At){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Yt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&At!==void 0&&(bt=bt[At]),bt){const Ut=R.texture,$t=Ut.format,ie=Ut.type;if(!Jt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=R.width-ot&&st>=0&&st<=R.height-Q){Rt.bindFramebuffer(V.FRAMEBUFFER,bt);const Qt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Qt),V.bufferData(V.PIXEL_PACK_BUFFER,Mt.byteLength,V.STREAM_READ),V.readPixels(K,st,ot,Q,ce.convert($t),ce.convert(ie),0);const we=z!==null?Yt.get(z).__webglFramebuffer:null;Rt.bindFramebuffer(V.FRAMEBUFFER,we);const Ue=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await XE(V,Ue,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Qt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Mt),V.deleteBuffer(Qt),V.deleteSync(Ue),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,K=null,st=0){R.isTexture!==!0&&(qr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,R=arguments[1]);const ot=Math.pow(2,-st),Q=Math.floor(R.image.width*ot),Mt=Math.floor(R.image.height*ot),At=K!==null?K.x:0,bt=K!==null?K.y:0;N.setTexture2D(R,0),V.copyTexSubImage2D(V.TEXTURE_2D,st,0,0,At,bt,Q,Mt),Rt.unbindTexture()};const Ou=V.createFramebuffer(),Dl=V.createFramebuffer();this.copyTextureToTexture=function(R,K,st=null,ot=null,Q=0,Mt=null){R.isTexture!==!0&&(qr("WebGLRenderer: copyTextureToTexture function signature has changed."),ot=arguments[0]||null,R=arguments[1],K=arguments[2],Mt=arguments[3]||0,st=null),Mt===null&&(Q!==0?(qr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Mt=Q,Q=0):Mt=0);let At,bt,Ut,$t,ie,Qt,we,Ue,qe;const Xe=R.isCompressedTexture?R.mipmaps[Mt]:R.image;if(st!==null)At=st.max.x-st.min.x,bt=st.max.y-st.min.y,Ut=st.isBox3?st.max.z-st.min.z:1,$t=st.min.x,ie=st.min.y,Qt=st.isBox3?st.min.z:0;else{const mn=Math.pow(2,-Q);At=Math.floor(Xe.width*mn),bt=Math.floor(Xe.height*mn),R.isDataArrayTexture?Ut=Xe.depth:R.isData3DTexture?Ut=Math.floor(Xe.depth*mn):Ut=1,$t=0,ie=0,Qt=0}ot!==null?(we=ot.x,Ue=ot.y,qe=ot.z):(we=0,Ue=0,qe=0);const ve=ce.convert(K.format),jt=ce.convert(K.type);let tn;K.isData3DTexture?(N.setTexture3D(K,0),tn=V.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(N.setTexture2DArray(K,0),tn=V.TEXTURE_2D_ARRAY):(N.setTexture2D(K,0),tn=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,K.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,K.unpackAlignment);const Me=V.getParameter(V.UNPACK_ROW_LENGTH),Sn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Qe=V.getParameter(V.UNPACK_SKIP_PIXELS),Bn=V.getParameter(V.UNPACK_SKIP_ROWS),Ua=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Xe.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Xe.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,$t),V.pixelStorei(V.UNPACK_SKIP_ROWS,ie),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Qt);const We=R.isDataArrayTexture||R.isData3DTexture,ln=K.isDataArrayTexture||K.isData3DTexture;if(R.isDepthTexture){const mn=Yt.get(R),wn=Yt.get(K),Rn=Yt.get(mn.__renderTarget),es=Yt.get(wn.__renderTarget);Rt.bindFramebuffer(V.READ_FRAMEBUFFER,Rn.__webglFramebuffer),Rt.bindFramebuffer(V.DRAW_FRAMEBUFFER,es.__webglFramebuffer);for(let aa=0;aa<Ut;aa++)We&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Yt.get(R).__webglTexture,Q,Qt+aa),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Yt.get(K).__webglTexture,Mt,qe+aa)),V.blitFramebuffer($t,ie,At,bt,we,Ue,At,bt,V.DEPTH_BUFFER_BIT,V.NEAREST);Rt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Q!==0||R.isRenderTargetTexture||Yt.has(R)){const mn=Yt.get(R),wn=Yt.get(K);Rt.bindFramebuffer(V.READ_FRAMEBUFFER,Ou),Rt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Dl);for(let Rn=0;Rn<Ut;Rn++)We?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,mn.__webglTexture,Q,Qt+Rn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,mn.__webglTexture,Q),ln?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,wn.__webglTexture,Mt,qe+Rn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,wn.__webglTexture,Mt),Q!==0?V.blitFramebuffer($t,ie,At,bt,we,Ue,At,bt,V.COLOR_BUFFER_BIT,V.NEAREST):ln?V.copyTexSubImage3D(tn,Mt,we,Ue,qe+Rn,$t,ie,At,bt):V.copyTexSubImage2D(tn,Mt,we,Ue,$t,ie,At,bt);Rt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ln?R.isDataTexture||R.isData3DTexture?V.texSubImage3D(tn,Mt,we,Ue,qe,At,bt,Ut,ve,jt,Xe.data):K.isCompressedArrayTexture?V.compressedTexSubImage3D(tn,Mt,we,Ue,qe,At,bt,Ut,ve,Xe.data):V.texSubImage3D(tn,Mt,we,Ue,qe,At,bt,Ut,ve,jt,Xe):R.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Mt,we,Ue,At,bt,ve,jt,Xe.data):R.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Mt,we,Ue,Xe.width,Xe.height,ve,Xe.data):V.texSubImage2D(V.TEXTURE_2D,Mt,we,Ue,At,bt,ve,jt,Xe);V.pixelStorei(V.UNPACK_ROW_LENGTH,Me),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Sn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Qe),V.pixelStorei(V.UNPACK_SKIP_ROWS,Bn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Ua),Mt===0&&K.generateMipmaps&&V.generateMipmap(tn),Rt.unbindTexture()},this.copyTextureToTexture3D=function(R,K,st=null,ot=null,Q=0){return R.isTexture!==!0&&(qr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),st=arguments[0]||null,ot=arguments[1]||null,R=arguments[2],K=arguments[3],Q=arguments[4]||0),qr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,K,st,ot,Q)},this.initRenderTarget=function(R){Yt.get(R).__webglFramebuffer===void 0&&N.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?N.setTextureCube(R,0):R.isData3DTexture?N.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?N.setTexture2DArray(R,0):N.setTexture2D(R,0),Rt.unbindTexture()},this.resetState=function(){H=0,O=0,z=null,Rt.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=Oe._getDrawingBufferColorSpace(e),i.unpackColorSpace=Oe._getUnpackColorSpace()}}function hx(o="#ece5d7",e=!0){const s=document.createElement("canvas");s.width=512,s.height=512;const l=s.getContext("2d"),f=document.createElement("canvas");f.width=512,f.height=512;const h=f.getContext("2d"),d=document.createElement("canvas");d.width=512,d.height=512;const m=d.getContext("2d");l.fillStyle=o,l.fillRect(0,0,512,512),h.fillStyle="#808080",h.fillRect(0,0,512,512),m.fillStyle="#8f8f8f",m.fillRect(0,0,512,512);for(let x=0;x<4e3;x++){const M=Math.random()*512,E=Math.random()*512,A=Math.random()*2.2+.4,S=Math.random()>.5;l.fillStyle=S?"rgba(255,252,245,0.055)":"rgba(115,103,86,0.05)",l.beginPath(),l.arc(M,E,A,0,Math.PI*2),l.fill(),h.fillStyle=S?"rgba(205,205,205,0.08)":"rgba(65,65,65,0.08)",h.fillRect(M,E,A,A*.7)}for(let x=0;x<46;x++){const M=Math.random()*512,E=Math.random()*6+1;l.fillStyle="rgba(145, 132, 112, 0.042)",l.fillRect(0,M,512,E),m.fillStyle="rgba(175, 175, 175, 0.08)",m.fillRect(0,M,512,E)}if(e){l.strokeStyle="rgba(108, 97, 81, 0.16)",l.lineWidth=2,h.strokeStyle="rgba(38, 38, 38, 0.5)",h.lineWidth=2,m.strokeStyle="rgba(220, 220, 220, 0.4)",m.lineWidth=2;for(let M=256;M<512;M+=256)l.beginPath(),l.moveTo(M,0),l.lineTo(M,512),l.moveTo(0,M),l.lineTo(512,M),l.stroke(),h.beginPath(),h.moveTo(M,0),h.lineTo(M,512),h.moveTo(0,M),h.lineTo(512,M),h.stroke(),m.beginPath(),m.moveTo(M,0),m.lineTo(M,512),m.moveTo(0,M),m.lineTo(512,M),m.stroke()}const _=new pr(s);_.colorSpace=zn,_.wrapS=hi,_.wrapT=hi;const v=new pr(f);v.wrapS=hi,v.wrapT=hi;const p=new pr(d);return p.wrapS=hi,p.wrapT=hi,{map:_,bumpMap:v,roughnessMap:p}}function vw(){const e=document.createElement("canvas");e.width=512,e.height=512;const i=e.getContext("2d");i.fillStyle="#33241b",i.fillRect(0,0,512,512);for(let l=0;l<160;l++){const f=l/160*512,h=Math.random()*3+1;i.fillStyle=l%2===0?"rgba(24, 15, 10, 0.24)":"rgba(72, 51, 37, 0.18)",i.fillRect(0,f,512,h)}const s=new pr(e);return s.colorSpace=zn,s.wrapS=hi,s.wrapT=hi,s}function xw(){const e=document.createElement("canvas");e.width=256,e.height=256;const i=e.getContext("2d");i.fillStyle="#808080",i.fillRect(0,0,256,256);for(let l=0;l<256;l+=4)i.fillStyle=l%8===0?"rgba(210,210,210,0.16)":"rgba(60,60,60,0.16)",i.fillRect(0,l,256,2);for(let l=0;l<256;l+=4)i.fillStyle=l%8===0?"rgba(210,210,210,0.14)":"rgba(60,60,60,0.14)",i.fillRect(l,0,2,256);const s=new pr(e);return s.wrapS=hi,s.wrapT=hi,s.repeat.set(14,10),s}function yw(o){const s=document.createElement("canvas");s.width=128,s.height=56;const l=s.getContext("2d");l.fillStyle="#25211c",l.fillRect(0,0,128,56),l.strokeStyle="#b49257",l.lineWidth=3,l.strokeRect(4,4,120,48),l.fillStyle="#efe7d6",l.font="500 22px Georgia, serif",l.textAlign="center",l.textBaseline="middle",l.fillText(o,128/2,56/2+1);const f=new pr(s);return f.colorSpace=zn,f}function Sw(){const e=document.createElement("canvas");e.width=128,e.height=128;const i=e.getContext("2d"),s=i.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return s.addColorStop(0,"rgba(255, 245, 224, 0.85)"),s.addColorStop(.45,"rgba(255, 240, 210, 0.25)"),s.addColorStop(1,"rgba(255, 240, 210, 0)"),i.fillStyle=s,i.fillRect(0,0,128,128),new pr(e)}function Mw(){const e=document.createElement("canvas");e.width=256,e.height=256;const i=e.getContext("2d");i.clearRect(0,0,256,256);const s=i.createRadialGradient(256/2,256/2,256*.16,256/2,256/2,256*.5);return s.addColorStop(0,"rgba(12, 10, 8, 0.52)"),s.addColorStop(.65,"rgba(12, 10, 8, 0.22)"),s.addColorStop(1,"rgba(12, 10, 8, 0)"),i.fillStyle=s,i.fillRect(0,0,256,256),new pr(e)}const Yr=[{t:0,pos:[0,1.92,9.6],yawDeg:0},{t:.08,pos:[0,2.02,5.1],yawDeg:0},{t:.13,pos:[-.08,2.08,1.65],yawDeg:0},{t:.19,pos:[2.25,2.08,1],yawDeg:64},{t:.24,pos:[4.35,2.08,-4.4],yawDeg:0},{t:.27,pos:[0,2.08,-6.9],yawDeg:0},{t:.31,pos:[-.95,2.08,-7.8],yawDeg:60},{t:.36,pos:[0,2.08,-9],yawDeg:0},{t:.41,pos:[1.65,2.08,-9.4],yawDeg:-75},{t:.47,pos:[0,2.08,-18.8],yawDeg:0},{t:.5,pos:[0,2.08,-20.8],yawDeg:0},{t:.54,pos:[-.95,2.08,-22.2],yawDeg:60},{t:.59,pos:[0,2.08,-22.6],yawDeg:0},{t:.64,pos:[1.65,2.08,-23],yawDeg:-75},{t:.68,pos:[0,2.08,-33],yawDeg:0},{t:.72,pos:[-.95,2.08,-36],yawDeg:60},{t:.76,pos:[0,2.08,-37],yawDeg:0},{t:.8,pos:[1.65,2.08,-37.5],yawDeg:-75},{t:.84,pos:[0,2.08,-45.2],yawDeg:0},{t:.875,pos:[-.95,2.08,-47.2],yawDeg:60},{t:.91,pos:[0,2.08,-47.8],yawDeg:0},{t:.94,pos:[1.65,2.08,-48.3],yawDeg:-74},{t:.975,pos:[0,2.22,-53.2],yawDeg:0},{t:1,pos:[0,2.22,-53.2],yawDeg:0}];function Ew(o){const e=Math.max(0,Math.min(1,o));return e*e*(3-2*e)}function dx(o){if(o>=1.6)return 46;const e=so.degToRad(34.2),i=so.radToDeg(2*Math.atan(Math.tan(e)/Math.max(o,.4)));return so.clamp(i,46,68)}class bw{constructor(e){De(this,"container");De(this,"renderer");De(this,"scene");De(this,"camera");De(this,"spotLight");De(this,"dustPoints");De(this,"dustPositions");De(this,"interactiveMeshes",[]);De(this,"meshToArtwork",new Map);De(this,"raycaster",new Ob);De(this,"pointerNDC",new Ne(-10,-10));De(this,"pointerDownPos",{x:0,y:0});De(this,"frameId",null);De(this,"disposed",!1);De(this,"reducedMotion");De(this,"onSelectArtwork");De(this,"onHoverArtwork");De(this,"targetProgress",0);De(this,"smoothPos",new $(0,1.92,9.6));De(this,"smoothYawRad",0);De(this,"lastFrameTime",performance.now());De(this,"lookTargetVec",new $);De(this,"smoothParallaxX",0);De(this,"smoothParallaxY",0);De(this,"rawParallaxX",0);De(this,"rawParallaxY",0);De(this,"hoveredId",null);De(this,"disposables",[]);De(this,"animate",()=>{if(this.disposed)return;this.frameId=requestAnimationFrame(this.animate);const e=performance.now(),i=Math.min(.05,Math.max(.001,(e-this.lastFrameTime)*.001));this.lastFrameTime=e;const s=this.sampleCameraPose(this.targetProgress);if(this.reducedMotion)this.smoothPos.copy(s.pos),this.smoothYawRad=s.yawRad;else{const _=1-Math.exp(-6.5*i),v=1-Math.exp(-5*i),p=1-Math.exp(-4.5*i);this.smoothPos.lerp(s.pos,_),this.smoothYawRad+=(s.yawRad-this.smoothYawRad)*v,this.smoothParallaxX+=(this.rawParallaxX-this.smoothParallaxX)*p,this.smoothParallaxY+=(this.rawParallaxY-this.smoothParallaxY)*p}const l=this.reducedMotion?0:this.smoothParallaxX*.055,f=this.reducedMotion?0:this.smoothParallaxY*.025,h=this.smoothYawRad+l;this.camera.position.set(this.smoothPos.x,this.smoothPos.y+f*.6,this.smoothPos.z);const d=10;this.lookTargetVec.set(this.camera.position.x+Math.sin(h)*d,this.camera.position.y+f*1.4,this.camera.position.z-Math.cos(h)*d),this.camera.lookAt(this.lookTargetVec);const m=this.reducedMotion?0:Math.sin(e*7e-4)*1.4;if(this.spotLight.intensity=42+m,this.dustPoints&&this.dustPositions&&!this.reducedMotion){const _=e*22e-5,v=this.dustPoints.geometry.getAttribute("position");for(let p=0;p<v.count;p++)v.setY(p,this.dustPositions[p*3+1]+Math.sin(_+p*.9)*.04);v.needsUpdate=!0}this.renderer.render(this.scene,this.camera)});De(this,"handlePointerMove",e=>{var s,l,f;const i=this.renderer.domElement.getBoundingClientRect();if(this.reducedMotion||(this.rawParallaxX=e.clientX/window.innerWidth*2-1,this.rawParallaxY=-(e.clientY/window.innerHeight*2-1)),e.clientX>=i.left&&e.clientX<=i.right&&e.clientY>=i.top&&e.clientY<=i.bottom){this.pointerNDC.x=(e.clientX-i.left)/i.width*2-1,this.pointerNDC.y=-((e.clientY-i.top)/i.height)*2+1,this.raycaster.setFromCamera(this.pointerNDC,this.camera);const h=this.raycaster.intersectObjects(this.interactiveMeshes,!1),d=h.length>0?this.meshToArtwork.get(h[0].object)??null:null;d?(this.renderer.domElement.style.cursor="pointer",this.hoveredId!==d.id&&(this.hoveredId=d.id),(s=this.onHoverArtwork)==null||s.call(this,d,e.clientX,e.clientY)):(this.renderer.domElement.style.cursor="default",this.hoveredId!==null&&(this.hoveredId=null,(l=this.onHoverArtwork)==null||l.call(this,null,0,0)))}else this.hoveredId!==null&&(this.hoveredId=null,(f=this.onHoverArtwork)==null||f.call(this,null,0,0))});De(this,"handlePointerDown",e=>{this.pointerDownPos={x:e.clientX,y:e.clientY}});De(this,"handlePointerUp",e=>{var f;if(Math.hypot(e.clientX-this.pointerDownPos.x,e.clientY-this.pointerDownPos.y)>8)return;const s=this.renderer.domElement.getBoundingClientRect();this.pointerNDC.x=(e.clientX-s.left)/s.width*2-1,this.pointerNDC.y=-((e.clientY-s.top)/s.height)*2+1,this.raycaster.setFromCamera(this.pointerNDC,this.camera);const l=this.raycaster.intersectObjects(this.interactiveMeshes,!1);if(l.length>0){const h=this.meshToArtwork.get(l[0].object);h&&((f=this.onSelectArtwork)==null||f.call(this,h))}});De(this,"handleResize",()=>{if(this.disposed)return;const e=Math.max(1,this.container.clientWidth),i=Math.max(1,this.container.clientHeight),s=e/i;this.camera.aspect=s,this.camera.fov=dx(s),this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,e<=768?1.5:2)),this.renderer.setSize(e,i)});this.container=e.container,this.reducedMotion=e.reducedMotion,this.onSelectArtwork=e.onSelectArtwork,this.onHoverArtwork=e.onHoverArtwork,this.scene=new _b,this.scene.background=new Re("#1f2420"),this.scene.fog=new Gp("#232824",18,42);const i=Math.max(1,this.container.clientWidth),s=Math.max(1,this.container.clientHeight),l=i/s;this.camera=new ti(dx(l),l,.1,75),this.camera.rotation.order="YXZ",this.camera.up.set(0,1,0),this.camera.position.set(...Yr[0].pos),this.camera.lookAt(0,2.12,-3.5),this.renderer=new _w({antialias:!0,powerPreference:"high-performance"});const f=i<=768;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,f?1.5:2)),this.renderer.setSize(i,s),this.renderer.outputColorSpace=zn,this.renderer.toneMapping=_x,this.renderer.toneMappingExposure=1.06,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=mx,this.container.appendChild(this.renderer.domElement),this.buildArchitecture(),this.buildLighting(),this.buildArtworks(e.artworks,e.onProgressReady,e.onError),this.reducedMotion||this.buildAmbientMotes(),window.addEventListener("resize",this.handleResize),window.addEventListener("pointermove",this.handlePointerMove,{passive:!0}),this.renderer.domElement.addEventListener("pointerdown",this.handlePointerDown),this.renderer.domElement.addEventListener("pointerup",this.handlePointerUp),this.animate()}track(e){return this.disposables.push(e),e}buildArchitecture(){const e=hx("#e4dcd0",!0);e.map.repeat.set(9,40),e.bumpMap.repeat.set(9,40),e.roughnessMap.repeat.set(9,40),this.track(e.map),this.track(e.bumpMap),this.track(e.roughnessMap);const i=this.track(new Pn({map:e.map,bumpMap:e.bumpMap,bumpScale:.006,roughnessMap:e.roughnessMap,roughness:.45,metalness:.04})),s=new pe(this.track(new Ei(15.2,74)),i);s.rotation.x=-Math.PI/2,s.position.set(0,0,-25),s.receiveShadow=!0,this.scene.add(s);const l=hx("#eee8dc",!1);l.map.repeat.set(10,2),l.bumpMap.repeat.set(10,2),this.track(l.map),this.track(l.bumpMap),this.track(l.roughnessMap);const f=this.track(new Pn({map:l.map,bumpMap:l.bumpMap,bumpScale:.004,roughness:.86,metalness:.02})),h=this.track(new Pn({color:"#223328",bumpMap:l.bumpMap,bumpScale:.003,roughness:.82,metalness:.03})),d=this.track(new Pn({color:"#2c3431",bumpMap:l.bumpMap,bumpScale:.003,roughness:.84})),m=this.track(new Pn({color:"#ced5c9",bumpMap:l.bumpMap,bumpScale:.003,roughness:.86})),_=vw();_.repeat.set(4,1),this.track(_);const v=this.track(new Pn({map:_,roughness:.56,metalness:.05})),p=this.track(new Pn({color:"#9c7e47",metalness:.8,roughness:.3})),x=this.track(new Pn({color:"#dfd8ca",roughness:.9})),M=this.track(new Ei(74,5.8)),E=new pe(M,f);E.position.set(-6.85,2.9,-25),E.rotation.y=Math.PI/2,E.receiveShadow=!0,this.scene.add(E);const A=new pe(M,f);A.position.set(6.85,2.9,-25),A.rotation.y=-Math.PI/2,A.receiveShadow=!0,this.scene.add(A);const S=this.track(new sn(.1,.22,74)),y=new pe(S,v);y.position.set(-6.8,.11,-25),this.scene.add(y);const I=new pe(S,v);I.position.set(6.8,.11,-25),this.scene.add(I);const L=new pe(this.track(new Ei(15,74)),x);L.position.set(0,5.6,-25),L.rotation.x=Math.PI/2,this.scene.add(L);const U=this.track(new sn(13.8,.2,.26));for(let Wt=6;Wt>=-58;Wt-=4){const Kt=new pe(U,v);Kt.position.set(0,5.48,Wt),this.scene.add(Kt)}const X=new pe(this.track(new Ei(14,5.8)),f);X.position.set(0,2.9,12),X.rotation.y=Math.PI,this.scene.add(X);const H=this.track(new sn(.85,5.6,.9));[-3.75,3.75].forEach(Wt=>{const Kt=new pe(H,f);Kt.position.set(Wt,2.8,7),Kt.castShadow=!0,Kt.receiveShadow=!0,this.scene.add(Kt)});const O=new pe(this.track(new sn(8.5,.72,.96)),f);O.position.set(0,5.24,7),this.scene.add(O);const z=new pe(this.track(new sn(5.9,5.05,.56)),h);z.position.set(0,2.525,-3.8),z.castShadow=!0,z.receiveShadow=!0,this.scene.add(z);const D=new pe(this.track(new sn(6.02,.16,.64)),v);D.position.set(0,.08,-3.8),this.scene.add(D);const w=this.track(new sn(.14,4.45,11.4)),B=new pe(w,d);B.position.set(-6.79,2.38,-13.7),B.receiveShadow=!0,this.scene.add(B);const et=new pe(w,d);et.position.set(6.79,2.38,-13.7),et.receiveShadow=!0,this.scene.add(et);const nt=this.track(new sn(.14,4.35,9)),ct=new pe(nt,m);ct.position.set(-6.79,2.34,-40.3),ct.receiveShadow=!0,this.scene.add(ct);const lt=new pe(nt,m);lt.position.set(6.79,2.34,-40.3),lt.receiveShadow=!0,this.scene.add(lt);const F=this.track(new sn(2.65,5.6,.62)),it=this.track(new sn(13.8,.85,.68));[-20.6,-34.8,-46].forEach(Wt=>{const Kt=new pe(F,f);Kt.position.set(-5.55,2.8,Wt),Kt.receiveShadow=!0,this.scene.add(Kt);const C=new pe(F,f);C.position.set(5.55,2.8,Wt),C.receiveShadow=!0,this.scene.add(C);const Y=new pe(it,f);Y.position.set(0,5.18,Wt),this.scene.add(Y);const mt=new pe(this.track(new Ei(8.4,.08)),p);mt.rotation.x=-Math.PI/2,mt.position.set(0,.008,Wt),this.scene.add(mt)});const Z=new pe(this.track(new Ei(14.2,5.8)),f);Z.position.set(0,2.9,-59.6),Z.receiveShadow=!0,this.scene.add(Z);const _t=new pe(this.track(new sn(5.6,4.4,.2)),h);_t.position.set(0,2.4,-59.48),this.scene.add(_t);const St=this.track(new sn(2.2,.09,.58)),Ft=this.track(new sn(.06,.39,.44));[1.65,-13.7,-27.4,-40.3,-53.2].forEach((Wt,Kt)=>{const C=new pe(St,v);C.position.set(0,.44,Wt),C.castShadow=Kt===0,C.receiveShadow=!0,this.scene.add(C),[-.86,.86].forEach(Y=>{const mt=new pe(Ft,p);mt.position.set(Y,.2,Wt),this.scene.add(mt)})})}buildLighting(){const e=new wb("#f9f4eb","#7e7160",1.05);this.scene.add(e),this.spotLight=new Cb("#fff3df",42,18,Math.PI*.22,.6,1.25),this.spotLight.position.set(0,4.9,-.75),this.spotLight.target.position.set(0,2.15,-3.5),this.spotLight.castShadow=!0,this.spotLight.shadow.mapSize.set(2048,2048),this.spotLight.shadow.bias=-4e-4,this.scene.add(this.spotLight),this.scene.add(this.spotLight.target);const i=this.track(new Xp(1.7,4.3,28,1,!0)),s=this.track(new Cu({color:"#fff4df",transparent:!0,opacity:.025,depthWrite:!1,side:Qi,blending:Au})),l=new pe(i,s);l.position.set(0,3.35,-2.25),l.rotation.x=Math.PI*.83,this.scene.add(l);const f=[{pos:[0,4.8,6.2],color:"#f7ecda",intensity:16,dist:16},{pos:[4.2,4.6,-1.8],color:"#fff1db",intensity:16,dist:14},{pos:[0,4.8,-10.5],color:"#f8ecda",intensity:22,dist:16},{pos:[0,4.8,-16.5],color:"#f7ecda",intensity:22,dist:16},{pos:[0,4.9,-24.5],color:"#fff6e8",intensity:28,dist:17},{pos:[0,4.9,-30.5],color:"#fff6e8",intensity:28,dist:17},{pos:[0,4.9,-39.5],color:"#fff5e6",intensity:28,dist:17},{pos:[0,4.9,-49.5],color:"#fff5e4",intensity:26,dist:17},{pos:[0,4.9,-56],color:"#fff3dd",intensity:30,dist:18}];for(const h of f){const d=new Ub(h.color,h.intensity,h.dist,1.3);d.position.set(h.pos[0],h.pos[1],h.pos[2]),this.scene.add(d)}}getFrameMaterial(e){return e==="gold"?this.track(new Pn({color:"#b49257",metalness:.78,roughness:.28})):e==="brass-thin"?this.track(new Pn({color:"#c4a66d",metalness:.82,roughness:.24})):e==="charcoal"?this.track(new Pn({color:"#242320",metalness:.25,roughness:.52})):this.track(new Pn({color:"#3b2b20",metalness:.08,roughness:.54}))}buildArtworks(e,i,s){const l=new Ab,f=this.track(xw()),h=this.track(Mw()),d=this.track(new Pn({color:"#231b15",roughness:.7})),m=this.track(new Pn({color:"#f5f0e6",roughness:.92})),_={gold:this.getFrameMaterial("gold"),walnut:this.getFrameMaterial("walnut"),charcoal:this.getFrameMaterial("charcoal"),"brass-thin":this.getFrameMaterial("brass-thin")},v=this.track(new Cu({map:h,transparent:!0,opacity:.58,depthWrite:!1})),p=e.filter(E=>!!E.wallPos);let x=0;const M=p.length;p.forEach(E=>{const A=E.wallPos;let S=A.maxH*E.aspectRatio,y=A.maxH;S>A.maxW&&(S=A.maxW,y=S/E.aspectRatio);const I=E.frame==="brass-thin",L=I?.12:.16,U=I?.02:.03,X=I?.045:.085,H=S+(L+U+X)*2,O=y+(L+U+X)*2,z=new xl;z.position.set(A.x,A.y,A.z),z.rotation.y=A.rotY;const D=new pe(this.track(new Ei(H*1.18,O*1.18)),v);D.position.set(0,-.04,.005),z.add(D);const w=new pe(this.track(new sn(H,O,.082)),_[E.frame]);w.position.z=.041,w.castShadow=E.number==="01",w.receiveShadow=!0,z.add(w);const B=S+(L+U)*2,et=y+(L+U)*2,nt=new pe(this.track(new sn(B,et,.09)),d);nt.position.z=.045,z.add(nt);const ct=S+L*2,lt=y+L*2,F=new pe(this.track(new sn(ct,lt,.096)),m);F.position.z=.048,z.add(F);const it=this.track(yw(E.number)),Z=this.track(new Pn({map:it,roughness:.45,metalness:.25})),_t=new pe(this.track(new sn(.24,.105,.018)),Z);_t.position.set(0,-O/2-.16,.012),z.add(_t);const St=E.number==="01"||E.number==="25"?E.src:E.thumbSrc,Ft=this.track(new Ei(S,y)),Wt=this.track(new Pn({color:"#e5dfd3",roughness:.85})),Kt=new pe(Ft,Wt);Kt.position.z=.099,z.add(Kt),this.interactiveMeshes.push(Kt),this.meshToArtwork.set(Kt,E),this.interactiveMeshes.push(w),this.meshToArtwork.set(w,E),l.load(St,C=>{if(this.disposed){C.dispose();return}C.colorSpace=zn,C.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),C.minFilter=fr,C.magFilter=Oi,this.track(C);const Y=this.track(new Pn({map:C,bumpMap:f,bumpScale:.0018,roughness:.78,metalness:0}));Kt.material=Y,x+=1,i==null||i(x,M)},void 0,()=>{x+=1,i==null||i(x,M),E.number==="01"&&(s==null||s())}),this.scene.add(z)})}buildAmbientMotes(){const i=new Float32Array(240);for(let h=0;h<80;h++)i[h*3]=(Math.random()-.5)*6.5,i[h*3+1]=1+Math.random()*3.4,i[h*3+2]=4-Math.random()*58;this.dustPositions=i;const s=this.track(new ta);s.setAttribute("position",new Ii(i,3));const l=this.track(Sw()),f=this.track(new Fx({size:.048,map:l,transparent:!0,opacity:.24,depthWrite:!1,blending:Au}));this.dustPoints=new yb(s,f),this.scene.add(this.dustPoints)}setScrollProgress(e){if(this.targetProgress=Math.max(0,Math.min(1,e)),this.reducedMotion){const i=this.sampleCameraPose(this.targetProgress);this.smoothPos.copy(i.pos),this.smoothYawRad=i.yawRad}}getHeadYawDegrees(){return Number(so.radToDeg(this.smoothYawRad).toFixed(1))}sampleCameraPose(e){const i=Math.max(0,Math.min(1,e)),s=Yr.length-1;let l=0;for(;l<s-1&&i>Yr[l+1].t;)l+=1;const f=Yr[l],h=Yr[l+1],d=Math.max(1e-4,h.t-f.t),m=Ew((i-f.t)/d),_=Yr[Math.max(0,l-1)],v=Yr[Math.min(s,l+2)],p=new $(..._.pos),x=new $(...f.pos),M=new $(...h.pos),E=new $(...v.pos),A=m,S=A*A,y=S*A,I=new $(.5*(2*x.x+(-p.x+M.x)*A+(2*p.x-5*x.x+4*M.x-E.x)*S+(-p.x+3*x.x-3*M.x+E.x)*y),.5*(2*x.y+(-p.y+M.y)*A+(2*p.y-5*x.y+4*M.y-E.y)*S+(-p.y+3*x.y-3*M.y+E.y)*y),.5*(2*x.z+(-p.z+M.z)*A+(2*p.z-5*x.z+4*M.z-E.z)*S+(-p.z+3*x.z-3*M.z+E.z)*y)),L=so.lerp(f.yawDeg,h.yawDeg,m);return{pos:I,yawRad:so.degToRad(L)}}dispose(){this.disposed=!0,this.frameId!==null&&cancelAnimationFrame(this.frameId),window.removeEventListener("resize",this.handleResize),window.removeEventListener("pointermove",this.handlePointerMove),this.renderer.domElement.removeEventListener("pointerdown",this.handlePointerDown),this.renderer.domElement.removeEventListener("pointerup",this.handlePointerUp);for(const e of this.disposables)e.dispose();this.disposables=[],this.renderer.dispose(),this.renderer.domElement.parentNode===this.container&&this.container.removeChild(this.renderer.domElement)}}function Tw(){try{const o=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(o.getContext("webgl")||o.getContext("experimental-webgl")))}catch{return!1}}const Aw=({artworks:o,reducedMotion:e,onSelectArtwork:i,onOpenCollection:s})=>{const l=le.useRef(null),f=le.useRef(null),h=le.useRef(null),[d,m]=le.useState(!0),[_,v]=le.useState(!1),[p,x]=le.useState(0),[M,E]=le.useState(o.length),[A,S]=le.useState(0),[y,I]=le.useState(null);le.useEffect(()=>{if(!Tw()){m(!1);return}const z=f.current;if(!z)return;const D=new bw({container:z,artworks:o,reducedMotion:e,onProgressReady:(B,et)=>{x(B),E(et)},onSelectArtwork:B=>i(B),onHoverArtwork:(B,et,nt)=>{I(B?{artwork:B,x:et,y:nt}:null)},onError:()=>v(!0)});if(h.current=D,e)return D.setScrollProgress(.02),()=>{D.dispose(),h.current=null};const w=()=>{const B=l.current;if(!B)return;const et=B.getBoundingClientRect(),nt=Math.max(1,B.offsetHeight-window.innerHeight),ct=Math.max(0,Math.min(1,-et.top/nt));S(ct),D.setScrollProgress(ct)};return w(),window.addEventListener("scroll",w,{passive:!0}),window.addEventListener("resize",w,{passive:!0}),()=>{window.removeEventListener("scroll",w),window.removeEventListener("resize",w),D.dispose(),h.current=null}},[o,e,i]);const L=[...Ta].reverse().find(z=>A>=z.scrollStop-.02)??Ta[0],U=A<.09,X=o[0],H=z=>{var et;const D=l.current;if(!D)return;if(e){S(z.scrollStop),(et=h.current)==null||et.setScrollProgress(z.scrollStop);return}const w=D.offsetHeight-window.innerHeight,B=D.offsetTop+Math.max(0,w*z.scrollStop);window.scrollTo({top:B,behavior:"smooth"})},O=()=>{const z=l.current;if(!z)return;const D=z.offsetTop+Math.min(window.innerHeight*1.15,z.offsetHeight*.14);window.scrollTo({top:D,behavior:e?"auto":"smooth"})};return ut.jsx("section",{id:"gallery",ref:l,className:`gallery-stage-wrapper ${e?"gallery-stage-wrapper--reduced":""}`,"aria-label":"Walk-through three-dimensional exhibition museum",children:ut.jsxs("div",{className:"gallery-stage-sticky",children:[d&&!_?ut.jsx("div",{ref:f,className:"gallery-canvas-container","aria-hidden":"true"}):ut.jsx("div",{className:"webgl-fallback-room",children:ut.jsx("div",{className:"webgl-fallback-frame",children:ut.jsx("div",{className:"webgl-fallback-mat",children:ut.jsx("img",{src:X.src,alt:X.alt})})})}),ut.jsx("div",{className:"gallery-stage-vignette","aria-hidden":"true"}),y&&ut.jsxs("div",{className:"canvas-hover-tooltip",style:{left:Math.min(window.innerWidth-200,Math.max(16,y.x+16)),top:Math.max(68,y.y-40)},"aria-hidden":"true",children:[ut.jsx("span",{children:y.artwork.label}),ut.jsx("span",{className:"canvas-hover-tooltip__sub",children:"Click to inspect"})]}),ut.jsxs("div",{className:"gallery-overlay",children:[ut.jsxs("div",{className:"hero-caption",style:{opacity:U?1:0,transform:U?"translateY(0)":"translateY(-16px)"},children:[ut.jsxs("p",{className:"hero-caption__eyebrow",children:["Five-Room Exhibition · ",o.length," Original Works"]}),ut.jsx("h1",{className:"hero-caption__title",children:"Step Inside the Gallery"}),ut.jsx("p",{className:"hero-caption__subtitle",children:"Scroll to walk continuously through five architectural halls, or click any framed piece on the walls for a full-resolution close-up."})]}),ut.jsxs("div",{className:"gallery-bottom-bar",children:[ut.jsxs("div",{className:"room-status-block",children:[ut.jsxs("div",{className:"act-indicator","aria-live":"polite",children:[ut.jsx("div",{className:"act-indicator__step",children:p<M&&d&&!_?`Preparing Hall · ${p}/${M}`:`${L.numeral} / ${Ta.length} Halls`}),ut.jsx("div",{className:"act-indicator__label",children:L.label}),ut.jsx("div",{className:"act-indicator__sub",children:L.subtitle})]}),ut.jsx("div",{className:"room-wayfinder",role:"group","aria-label":"Jump to exhibition room",children:Ta.map((z,D)=>ut.jsx("button",{type:"button",className:`room-wayfinder__btn ${L.id===z.id?"room-wayfinder__btn--active":""}`,onClick:()=>H(z),title:`${z.numeral}: ${z.label}`,children:D+1},z.id))})]}),ut.jsxs("div",{className:"gallery-actions",children:[A<.08&&!e&&ut.jsxs("button",{type:"button",className:"btn-enter-cue",onClick:O,children:["Walk Through",ut.jsx("span",{"aria-hidden":"true",children:"↓"})]}),ut.jsxs("button",{type:"button",className:"btn-inspect-floating",onClick:s,children:["All ",o.length," Works"]})]})]})]})]})})},ww=({artworks:o,onSelectArtwork:e,activeFilter:i,onChangeFilter:s})=>{const[l,f]=le.useState("all"),h=i??l,d=s??f,m=le.useMemo(()=>h==="all"?o:o.filter(p=>p.room===h),[o,h]),_=le.useMemo(()=>{const p={all:o.length};for(const x of Ta)p[x.id]=o.filter(M=>M.room===x.id).length;return p},[o]),v=h==="all"?null:Ta.find(p=>p.id===h)??null;return ut.jsx("section",{id:"collection",className:"exhibition-section","aria-labelledby":"collection-heading",children:ut.jsxs("div",{className:"exhibition-container",children:[ut.jsxs("header",{className:"section-header",children:[ut.jsxs("span",{className:"section-eyebrow",children:["Curated Inventory · ",o.length," Distinct Works"]}),ut.jsx("h2",{id:"collection-heading",className:"section-title",children:"The Collection"}),ut.jsx("p",{className:"section-lead",children:"Every artwork is presented in its authentic proportions inside a frame finish selected for its medium and tone. Select any work for full-resolution viewing, zoom inspection, and room navigation."})]}),ut.jsxs("div",{className:"room-filter-bar",role:"tablist","aria-label":"Filter collection by room",children:[ut.jsxs("button",{type:"button",role:"tab","aria-selected":h==="all",className:`room-filter-tab ${h==="all"?"room-filter-tab--active":""}`,onClick:()=>d("all"),children:["All Works ",ut.jsxs("span",{children:["(",_.all,")"]})]}),Ta.map(p=>ut.jsxs("button",{type:"button",role:"tab","aria-selected":h===p.id,className:`room-filter-tab ${h===p.id?"room-filter-tab--active":""}`,onClick:()=>d(p.id),children:[p.numeral,": ",p.label," ",ut.jsxs("span",{children:["(",_[p.id]??0,")"]})]},p.id))]}),v&&ut.jsxs("div",{className:"active-room-banner",children:[ut.jsx("span",{className:"active-room-banner__swatch",style:{backgroundColor:v.wallTone},"aria-hidden":"true"}),ut.jsx("p",{className:"active-room-banner__text",children:v.description})]}),ut.jsx("div",{className:"gallery-wall-masonry",children:m.map(p=>ut.jsx("article",{className:"wall-piece",children:ut.jsxs("button",{type:"button",className:"wall-piece__button",onClick:()=>e(p),"aria-label":`Inspect ${p.label}: ${p.mediumNote}`,children:[ut.jsx("div",{className:`frame-outer frame-outer--${p.frame}`,children:ut.jsx("div",{className:"frame-liner",children:ut.jsx("div",{className:"frame-mat",children:ut.jsx("img",{src:p.thumbSrc,alt:p.alt,className:"wall-piece__img",loading:"lazy",width:p.width,height:p.height,style:{aspectRatio:`${p.width} / ${p.height}`}})})})}),ut.jsxs("div",{className:"wall-piece__plaque",children:[ut.jsxs("div",{children:[ut.jsx("div",{className:"wall-piece__label",children:p.label}),ut.jsx("div",{className:"wall-piece__medium",children:p.mediumNote})]}),ut.jsxs("div",{className:"wall-piece__meta",children:[ut.jsx("div",{className:"wall-piece__swatches","aria-hidden":"true",children:p.palette.slice(0,3).map(x=>ut.jsx("span",{className:"wall-piece__dot",style:{backgroundColor:x}},x))}),ut.jsx("span",{className:"wall-piece__dims",children:p.orientation})]})]})]})},p.id))})]})})},Rw=[{id:"work-21-eye-study",pillar:"Emotion",reflection:"Light, shadow, and quiet feeling carried within a single drawn gaze."},{id:"work-16-bougainvillea-dress",pillar:"Imagination",reflection:"Pencil linework stepping beyond the page to meet natural petals."},{id:"work-19-mandala-study",pillar:"Perception",reflection:"Patience, symmetry, and focus unfolding gradually line by line."}],Cw=({artworks:o,onSelectArtwork:e})=>{const i=le.useRef(null),[s,l]=le.useState(!1);le.useEffect(()=>{const h=i.current;if(!h)return;if(typeof window>"u"||window.matchMedia("(prefers-reduced-motion: reduce)").matches||!("IntersectionObserver"in window)){l(!0);return}const d=new IntersectionObserver(m=>{m.some(_=>_.isIntersecting)&&(l(!0),d.disconnect())},{threshold:.14});return d.observe(h),()=>d.disconnect()},[]);const f=Rw.map(h=>({...h,artwork:o.find(d=>d.id===h.id)})).filter(h=>!!h.artwork);return ut.jsx("section",{id:"beyond",ref:i,className:`exhibition-section exhibition-section--limestone beyond-section ${s?"beyond-section--revealed":""}`,"aria-labelledby":"beyond-heading",children:ut.jsxs("div",{className:"exhibition-container",children:[ut.jsxs("header",{className:"beyond-header",children:[ut.jsx("span",{className:"section-eyebrow",children:"Beyond the Lines"}),ut.jsx("h2",{id:"beyond-heading",className:"section-title",children:"Every Drawing Holds a Different Perspective."}),ut.jsx("p",{className:"beyond-lead",children:"Across graphite, pigment, ink, and natural form, these original drawings translate emotion, imagination, and distinct ways of seeing the world."})]}),ut.jsx("div",{className:"beyond-grid",children:f.map(({artwork:h,pillar:d,reflection:m},_)=>ut.jsx("article",{className:"beyond-card",style:{transitionDelay:`${_*90}ms`},children:ut.jsxs("button",{type:"button",className:"beyond-card__btn",onClick:()=>e(h),"aria-label":`Inspect ${h.label} — ${d}`,children:[ut.jsx("div",{className:`frame-outer frame-outer--${h.frame}`,children:ut.jsx("div",{className:"frame-liner",children:ut.jsx("div",{className:"frame-mat",children:ut.jsx("img",{src:h.thumbSrc,alt:h.alt,className:"beyond-card__img",loading:"lazy",width:h.width,height:h.height,style:{aspectRatio:`${h.width} / ${h.height}`}})})})}),ut.jsxs("div",{className:"beyond-card__caption",children:[ut.jsxs("div",{className:"beyond-card__meta",children:[ut.jsx("span",{className:"beyond-card__pillar",children:d}),ut.jsx("span",{className:"beyond-card__num",children:h.label})]}),ut.jsx("p",{className:"beyond-card__text",children:m})]})]})},h.id))})]})})},Dw=({artworks:o,selectedIndex:e,onSelectIndex:i,onClose:s})=>{const l=e!==null&&e>=0&&e<o.length,f=l?o[e]:null,[h,d]=le.useState(1),[m,_]=le.useState({x:0,y:0}),[v,p]=le.useState(!1),[x,M]=le.useState(!1),[E,A]=le.useState(!1),S=le.useRef(null),y=le.useRef({x:0,y:0,origX:0,origY:0}),I=le.useRef(null),L=le.useCallback(()=>{d(1),_({x:0,y:0})},[]),U=le.useCallback(()=>{d(F=>Math.min(3.2,Number((F+.35).toFixed(2))))},[]),X=le.useCallback(()=>{d(F=>{const it=Math.max(1,Number((F-.35).toFixed(2)));return it===1&&_({x:0,y:0}),it})},[]),H=le.useCallback(()=>{e!==null&&i((e-1+o.length)%o.length)},[e,o.length,i]),O=le.useCallback(()=>{e!==null&&i((e+1)%o.length)},[e,o.length,i]),z=le.useCallback(()=>{const F=S.current;!F||!document.fullscreenEnabled||(document.fullscreenElement?document.exitFullscreen().catch(()=>{}):F.requestFullscreen().catch(()=>{}))},[]);if(le.useEffect(()=>{const F=()=>A(!!document.fullscreenElement);return document.addEventListener("fullscreenchange",F),()=>document.removeEventListener("fullscreenchange",F)},[]),le.useEffect(()=>{L(),M(!1)},[e,L]),le.useEffect(()=>{var Z;if(!l)return;const F=document.body.style.overflow;document.body.style.overflow="hidden",(Z=I.current)==null||Z.focus();const it=_t=>{_t.key==="Escape"?document.fullscreenElement?document.exitFullscreen().catch(()=>{}):s():_t.key==="ArrowLeft"?H():_t.key==="ArrowRight"?O():_t.key==="+"||_t.key==="="?U():_t.key==="-"?X():_t.key==="0"&&L()};return window.addEventListener("keydown",it),()=>{document.body.style.overflow=F,window.removeEventListener("keydown",it)}},[l,s,H,O,U,X,L]),!l||!f||e===null)return null;const D=HM(f.room),w=x&&f.alternateState?f.alternateState.src:f.src,B=x&&f.alternateState?f.alternateState.width:f.width,et=x&&f.alternateState?f.alternateState.height:f.height,nt=F=>{F.preventDefault(),F.deltaY<0?U():X()},ct=F=>{h<=1||(p(!0),y.current={x:F.clientX,y:F.clientY,origX:m.x,origY:m.y})},lt=F=>{!v||h<=1||_({x:y.current.origX+(F.clientX-y.current.x),y:y.current.origY+(F.clientY-y.current.y)})};return ut.jsxs("div",{ref:S,className:"closeup-modal",role:"dialog","aria-modal":"true","aria-label":`Close-up inspection of ${f.label}`,children:[ut.jsxs("div",{className:"closeup-toolbar",children:[ut.jsxs("div",{className:"closeup-toolbar__title-block",children:[ut.jsx("div",{className:"closeup-toolbar__label",children:f.label}),ut.jsxs("div",{className:"closeup-toolbar__sub",children:[D.numeral," · ",D.label," — ",f.mediumNote]})]}),ut.jsxs("div",{className:"closeup-toolbar__controls",children:[f.alternateState&&ut.jsx("button",{type:"button",className:`closeup-btn ${x?"closeup-btn--active":""}`,onClick:()=>M(F=>!F),children:x?"Finished State":f.alternateState.label}),ut.jsx("button",{type:"button",className:"closeup-btn",onClick:X,disabled:h<=1,"aria-label":"Zoom out",children:"−"}),ut.jsxs("span",{className:"closeup-zoom-readout",children:[Math.round(h*100),"%"]}),ut.jsx("button",{type:"button",className:"closeup-btn",onClick:U,disabled:h>=3.2,"aria-label":"Zoom in",children:"+"}),ut.jsx("button",{type:"button",className:"closeup-btn",onClick:L,children:"Reset"}),typeof document<"u"&&document.fullscreenEnabled&&ut.jsx("button",{type:"button",className:"closeup-btn",onClick:z,children:E?"Exit Full":"Fullscreen"}),ut.jsx("button",{ref:I,type:"button",className:"closeup-btn closeup-btn--close",onClick:s,children:"Close"})]})]}),ut.jsxs("div",{className:"closeup-viewport",onWheel:nt,onPointerDown:ct,onPointerMove:lt,onPointerUp:()=>p(!1),onPointerLeave:()=>p(!1),style:{cursor:h>1?v?"grabbing":"grab":"zoom-in"},onClick:()=>{h===1&&U()},children:[ut.jsx("button",{type:"button",className:"closeup-nav-arrow closeup-nav-arrow--prev",onClick:F=>{F.stopPropagation(),H()},"aria-label":"Previous artwork",children:"‹"}),ut.jsx("div",{className:"closeup-stage",style:{transform:`translate3d(${m.x}px, ${m.y}px, 0) scale(${h})`},children:ut.jsx("div",{className:`frame-outer frame-outer--${f.frame} closeup-frame-shadow`,children:ut.jsx("div",{className:"frame-liner",children:ut.jsx("div",{className:"frame-mat closeup-mat",children:ut.jsx("img",{src:w,alt:f.alt,className:"closeup-image",width:B,height:et})})})})}),ut.jsx("button",{type:"button",className:"closeup-nav-arrow closeup-nav-arrow--next",onClick:F=>{F.stopPropagation(),O()},"aria-label":"Next artwork",children:"›"})]}),ut.jsxs("div",{className:"closeup-footer",children:[ut.jsxs("div",{className:"closeup-footer__left",children:[ut.jsxs("span",{children:[e+1," / ",o.length]}),ut.jsx("span",{className:"closeup-footer__sep",children:"·"}),ut.jsxs("span",{children:[B," × ",et," px (",f.orientation,")"]}),ut.jsx("span",{className:"closeup-footer__sep",children:"·"}),ut.jsx("div",{className:"closeup-palette","aria-label":"Observed color tones",children:f.palette.map(F=>ut.jsx("span",{className:"closeup-palette__swatch",style:{backgroundColor:F},title:F},F))})]}),ut.jsx("span",{children:"← / → navigate · Scroll to zoom · Drag to pan · Esc close"})]})]})},Uw=()=>{const[o,e]=le.useState(null),[i,s]=le.useState("all"),[l,f]=le.useState(0),[h,d]=le.useState(!0),[m,_]=le.useState("gallery"),[v,p]=le.useState(()=>typeof window>"u"?!1:window.matchMedia("(prefers-reduced-motion: reduce)").matches);le.useEffect(()=>{const E=window.matchMedia("(prefers-reduced-motion: reduce)"),A=S=>p(S.matches);return E.addEventListener("change",A),()=>E.removeEventListener("change",A)},[]),le.useEffect(()=>{const E=()=>{const A=document.documentElement.scrollHeight-window.innerHeight,S=A>0?window.scrollY/A:0;f(S);const y=document.getElementById("gallery"),I=document.getElementById("collection"),L=document.getElementById("beyond"),U=window.innerHeight*.35;y?d(y.getBoundingClientRect().bottom>72):I&&d(I.getBoundingClientRect().top>72),L&&L.getBoundingClientRect().top<=U?_("beyond"):I&&I.getBoundingClientRect().top<=U?_("collection"):_("gallery")};return E(),window.addEventListener("scroll",E,{passive:!0}),()=>window.removeEventListener("scroll",E)},[]);const x=le.useCallback(E=>{const A=document.getElementById(E);A&&A.scrollIntoView({behavior:v?"auto":"smooth"})},[v]),M=le.useCallback(E=>{const A=Gs.findIndex(S=>S.id===E.id);e(A>=0?A:0)},[]);return ut.jsxs(ut.Fragment,{children:[ut.jsx(GM,{activeSection:m,overHero:h,scrollProgress:l,onNavigate:x,onOpenInspect:()=>e(0)}),ut.jsxs("main",{children:[ut.jsx(Aw,{artworks:Gs,reducedMotion:v,onSelectArtwork:M,onOpenCollection:()=>x("collection")}),ut.jsx(ww,{artworks:Gs,onSelectArtwork:M,activeFilter:i,onChangeFilter:s}),ut.jsx(Cw,{artworks:Gs,onSelectArtwork:M})]}),ut.jsxs("footer",{className:"museum-footer",children:[ut.jsxs("span",{className:"museum-footer__note",children:["Five-Room Digital Exhibition · ",Gs.length," Original Works · Original Proportions Preserved"]}),ut.jsx("button",{type:"button",className:"btn-return-top",onClick:()=>x("gallery"),children:"Return to Entrance ↑"})]}),ut.jsx(Dw,{artworks:Gs,selectedIndex:o,onSelectIndex:e,onClose:()=>e(null)})]})};BM.createRoot(document.getElementById("root")).render(ut.jsx(le.StrictMode,{children:ut.jsx(Uw,{})}));
