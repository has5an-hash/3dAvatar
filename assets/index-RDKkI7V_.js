(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const c of l.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function jg(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Zc={exports:{}},Qa={},Jc={exports:{}},gt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tm;function Mv(){if(Tm)return gt;Tm=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),c=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),v=Symbol.iterator;function g(I){return I===null||typeof I!="object"?null:(I=v&&I[v]||I["@@iterator"],typeof I=="function"?I:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,T={};function x(I,ie,xe){this.props=I,this.context=ie,this.refs=T,this.updater=xe||M}x.prototype.isReactComponent={},x.prototype.setState=function(I,ie){if(typeof I!="object"&&typeof I!="function"&&I!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,I,ie,"setState")},x.prototype.forceUpdate=function(I){this.updater.enqueueForceUpdate(this,I,"forceUpdate")};function y(){}y.prototype=x.prototype;function F(I,ie,xe){this.props=I,this.context=ie,this.refs=T,this.updater=xe||M}var B=F.prototype=new y;B.constructor=F,S(B,x.prototype),B.isPureReactComponent=!0;var R=Array.isArray,L=Object.prototype.hasOwnProperty,C={current:null},D={key:!0,ref:!0,__self:!0,__source:!0};function w(I,ie,xe){var ze,Fe={},N=null,U=null;if(ie!=null)for(ze in ie.ref!==void 0&&(U=ie.ref),ie.key!==void 0&&(N=""+ie.key),ie)L.call(ie,ze)&&!D.hasOwnProperty(ze)&&(Fe[ze]=ie[ze]);var K=arguments.length-2;if(K===1)Fe.children=xe;else if(1<K){for(var pe=Array(K),Te=0;Te<K;Te++)pe[Te]=arguments[Te+2];Fe.children=pe}if(I&&I.defaultProps)for(ze in K=I.defaultProps,K)Fe[ze]===void 0&&(Fe[ze]=K[ze]);return{$$typeof:s,type:I,key:N,ref:U,props:Fe,_owner:C.current}}function P(I,ie){return{$$typeof:s,type:I.type,key:ie,ref:I.ref,props:I.props,_owner:I._owner}}function z(I){return typeof I=="object"&&I!==null&&I.$$typeof===s}function H(I){var ie={"=":"=0",":":"=2"};return"$"+I.replace(/[=:]/g,function(xe){return ie[xe]})}var X=/\/+/g;function se(I,ie){return typeof I=="object"&&I!==null&&I.key!=null?H(""+I.key):ie.toString(36)}function J(I,ie,xe,ze,Fe){var N=typeof I;(N==="undefined"||N==="boolean")&&(I=null);var U=!1;if(I===null)U=!0;else switch(N){case"string":case"number":U=!0;break;case"object":switch(I.$$typeof){case s:case e:U=!0}}if(U)return U=I,Fe=Fe(U),I=ze===""?"."+se(U,0):ze,R(Fe)?(xe="",I!=null&&(xe=I.replace(X,"$&/")+"/"),J(Fe,ie,xe,"",function(Te){return Te})):Fe!=null&&(z(Fe)&&(Fe=P(Fe,xe+(!Fe.key||U&&U.key===Fe.key?"":(""+Fe.key).replace(X,"$&/")+"/")+I)),ie.push(Fe)),1;if(U=0,ze=ze===""?".":ze+":",R(I))for(var K=0;K<I.length;K++){N=I[K];var pe=ze+se(N,K);U+=J(N,ie,xe,pe,Fe)}else if(pe=g(I),typeof pe=="function")for(I=pe.call(I),K=0;!(N=I.next()).done;)N=N.value,pe=ze+se(N,K++),U+=J(N,ie,xe,pe,Fe);else if(N==="object")throw ie=String(I),Error("Objects are not valid as a React child (found: "+(ie==="[object Object]"?"object with keys {"+Object.keys(I).join(", ")+"}":ie)+"). If you meant to render a collection of children, use an array instead.");return U}function te(I,ie,xe){if(I==null)return I;var ze=[],Fe=0;return J(I,ze,"","",function(N){return ie.call(xe,N,Fe++)}),ze}function j(I){if(I._status===-1){var ie=I._result;ie=ie(),ie.then(function(xe){(I._status===0||I._status===-1)&&(I._status=1,I._result=xe)},function(xe){(I._status===0||I._status===-1)&&(I._status=2,I._result=xe)}),I._status===-1&&(I._status=0,I._result=ie)}if(I._status===1)return I._result.default;throw I._result}var G={current:null},Y={transition:null},V={ReactCurrentDispatcher:G,ReactCurrentBatchConfig:Y,ReactCurrentOwner:C};function Z(){throw Error("act(...) is not supported in production builds of React.")}return gt.Children={map:te,forEach:function(I,ie,xe){te(I,function(){ie.apply(this,arguments)},xe)},count:function(I){var ie=0;return te(I,function(){ie++}),ie},toArray:function(I){return te(I,function(ie){return ie})||[]},only:function(I){if(!z(I))throw Error("React.Children.only expected to receive a single React element child.");return I}},gt.Component=x,gt.Fragment=t,gt.Profiler=o,gt.PureComponent=F,gt.StrictMode=r,gt.Suspense=h,gt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=V,gt.act=Z,gt.cloneElement=function(I,ie,xe){if(I==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+I+".");var ze=S({},I.props),Fe=I.key,N=I.ref,U=I._owner;if(ie!=null){if(ie.ref!==void 0&&(N=ie.ref,U=C.current),ie.key!==void 0&&(Fe=""+ie.key),I.type&&I.type.defaultProps)var K=I.type.defaultProps;for(pe in ie)L.call(ie,pe)&&!D.hasOwnProperty(pe)&&(ze[pe]=ie[pe]===void 0&&K!==void 0?K[pe]:ie[pe])}var pe=arguments.length-2;if(pe===1)ze.children=xe;else if(1<pe){K=Array(pe);for(var Te=0;Te<pe;Te++)K[Te]=arguments[Te+2];ze.children=K}return{$$typeof:s,type:I.type,key:Fe,ref:N,props:ze,_owner:U}},gt.createContext=function(I){return I={$$typeof:c,_currentValue:I,_currentValue2:I,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},I.Provider={$$typeof:l,_context:I},I.Consumer=I},gt.createElement=w,gt.createFactory=function(I){var ie=w.bind(null,I);return ie.type=I,ie},gt.createRef=function(){return{current:null}},gt.forwardRef=function(I){return{$$typeof:f,render:I}},gt.isValidElement=z,gt.lazy=function(I){return{$$typeof:_,_payload:{_status:-1,_result:I},_init:j}},gt.memo=function(I,ie){return{$$typeof:p,type:I,compare:ie===void 0?null:ie}},gt.startTransition=function(I){var ie=Y.transition;Y.transition={};try{I()}finally{Y.transition=ie}},gt.unstable_act=Z,gt.useCallback=function(I,ie){return G.current.useCallback(I,ie)},gt.useContext=function(I){return G.current.useContext(I)},gt.useDebugValue=function(){},gt.useDeferredValue=function(I){return G.current.useDeferredValue(I)},gt.useEffect=function(I,ie){return G.current.useEffect(I,ie)},gt.useId=function(){return G.current.useId()},gt.useImperativeHandle=function(I,ie,xe){return G.current.useImperativeHandle(I,ie,xe)},gt.useInsertionEffect=function(I,ie){return G.current.useInsertionEffect(I,ie)},gt.useLayoutEffect=function(I,ie){return G.current.useLayoutEffect(I,ie)},gt.useMemo=function(I,ie){return G.current.useMemo(I,ie)},gt.useReducer=function(I,ie,xe){return G.current.useReducer(I,ie,xe)},gt.useRef=function(I){return G.current.useRef(I)},gt.useState=function(I){return G.current.useState(I)},gt.useSyncExternalStore=function(I,ie,xe){return G.current.useSyncExternalStore(I,ie,xe)},gt.useTransition=function(){return G.current.useTransition()},gt.version="18.3.1",gt}var bm;function zd(){return bm||(bm=1,Jc.exports=Mv()),Jc.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Am;function Ev(){if(Am)return Qa;Am=1;var s=zd(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function c(f,h,p){var _,v={},g=null,M=null;p!==void 0&&(g=""+p),h.key!==void 0&&(g=""+h.key),h.ref!==void 0&&(M=h.ref);for(_ in h)r.call(h,_)&&!l.hasOwnProperty(_)&&(v[_]=h[_]);if(f&&f.defaultProps)for(_ in h=f.defaultProps,h)v[_]===void 0&&(v[_]=h[_]);return{$$typeof:e,type:f,key:g,ref:M,props:v,_owner:o.current}}return Qa.Fragment=t,Qa.jsx=c,Qa.jsxs=c,Qa}var Cm;function wv(){return Cm||(Cm=1,Zc.exports=Ev()),Zc.exports}var he=wv(),It=zd();const Tv=jg(It);var Rl={},Qc={exports:{}},Wn={},ef={exports:{}},tf={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rm;function bv(){return Rm||(Rm=1,(function(s){function e(Y,V){var Z=Y.length;Y.push(V);e:for(;0<Z;){var I=Z-1>>>1,ie=Y[I];if(0<o(ie,V))Y[I]=V,Y[Z]=ie,Z=I;else break e}}function t(Y){return Y.length===0?null:Y[0]}function r(Y){if(Y.length===0)return null;var V=Y[0],Z=Y.pop();if(Z!==V){Y[0]=Z;e:for(var I=0,ie=Y.length,xe=ie>>>1;I<xe;){var ze=2*(I+1)-1,Fe=Y[ze],N=ze+1,U=Y[N];if(0>o(Fe,Z))N<ie&&0>o(U,Fe)?(Y[I]=U,Y[N]=Z,I=N):(Y[I]=Fe,Y[ze]=Z,I=ze);else if(N<ie&&0>o(U,Z))Y[I]=U,Y[N]=Z,I=N;else break e}}return V}function o(Y,V){var Z=Y.sortIndex-V.sortIndex;return Z!==0?Z:Y.id-V.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var c=Date,f=c.now();s.unstable_now=function(){return c.now()-f}}var h=[],p=[],_=1,v=null,g=3,M=!1,S=!1,T=!1,x=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,F=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function B(Y){for(var V=t(p);V!==null;){if(V.callback===null)r(p);else if(V.startTime<=Y)r(p),V.sortIndex=V.expirationTime,e(h,V);else break;V=t(p)}}function R(Y){if(T=!1,B(Y),!S)if(t(h)!==null)S=!0,j(L);else{var V=t(p);V!==null&&G(R,V.startTime-Y)}}function L(Y,V){S=!1,T&&(T=!1,y(w),w=-1),M=!0;var Z=g;try{for(B(V),v=t(h);v!==null&&(!(v.expirationTime>V)||Y&&!H());){var I=v.callback;if(typeof I=="function"){v.callback=null,g=v.priorityLevel;var ie=I(v.expirationTime<=V);V=s.unstable_now(),typeof ie=="function"?v.callback=ie:v===t(h)&&r(h),B(V)}else r(h);v=t(h)}if(v!==null)var xe=!0;else{var ze=t(p);ze!==null&&G(R,ze.startTime-V),xe=!1}return xe}finally{v=null,g=Z,M=!1}}var C=!1,D=null,w=-1,P=5,z=-1;function H(){return!(s.unstable_now()-z<P)}function X(){if(D!==null){var Y=s.unstable_now();z=Y;var V=!0;try{V=D(!0,Y)}finally{V?se():(C=!1,D=null)}}else C=!1}var se;if(typeof F=="function")se=function(){F(X)};else if(typeof MessageChannel<"u"){var J=new MessageChannel,te=J.port2;J.port1.onmessage=X,se=function(){te.postMessage(null)}}else se=function(){x(X,0)};function j(Y){D=Y,C||(C=!0,se())}function G(Y,V){w=x(function(){Y(s.unstable_now())},V)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(Y){Y.callback=null},s.unstable_continueExecution=function(){S||M||(S=!0,j(L))},s.unstable_forceFrameRate=function(Y){0>Y||125<Y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<Y?Math.floor(1e3/Y):5},s.unstable_getCurrentPriorityLevel=function(){return g},s.unstable_getFirstCallbackNode=function(){return t(h)},s.unstable_next=function(Y){switch(g){case 1:case 2:case 3:var V=3;break;default:V=g}var Z=g;g=V;try{return Y()}finally{g=Z}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(Y,V){switch(Y){case 1:case 2:case 3:case 4:case 5:break;default:Y=3}var Z=g;g=Y;try{return V()}finally{g=Z}},s.unstable_scheduleCallback=function(Y,V,Z){var I=s.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?I+Z:I):Z=I,Y){case 1:var ie=-1;break;case 2:ie=250;break;case 5:ie=1073741823;break;case 4:ie=1e4;break;default:ie=5e3}return ie=Z+ie,Y={id:_++,callback:V,priorityLevel:Y,startTime:Z,expirationTime:ie,sortIndex:-1},Z>I?(Y.sortIndex=Z,e(p,Y),t(h)===null&&Y===t(p)&&(T?(y(w),w=-1):T=!0,G(R,Z-I))):(Y.sortIndex=ie,e(h,Y),S||M||(S=!0,j(L))),Y},s.unstable_shouldYield=H,s.unstable_wrapCallback=function(Y){var V=g;return function(){var Z=g;g=V;try{return Y.apply(this,arguments)}finally{g=Z}}}})(tf)),tf}var Pm;function Av(){return Pm||(Pm=1,ef.exports=bv()),ef.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lm;function Cv(){if(Lm)return Wn;Lm=1;var s=zd(),e=Av();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){c(n,i),c(n+"Capture",i)}function c(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var f=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,_={},v={};function g(n){return h.call(v,n)?!0:h.call(_,n)?!1:p.test(n)?v[n]=!0:(_[n]=!0,!1)}function M(n,i,a,u){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return u?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function S(n,i,a,u){if(i===null||typeof i>"u"||M(n,i,a,u))return!0;if(u)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function T(n,i,a,u,d,m,b){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=u,this.attributeNamespace=d,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=m,this.removeEmptyString=b}var x={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){x[n]=new T(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];x[i]=new T(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){x[n]=new T(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){x[n]=new T(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){x[n]=new T(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){x[n]=new T(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){x[n]=new T(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){x[n]=new T(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){x[n]=new T(n,5,!1,n.toLowerCase(),null,!1,!1)});var y=/[\-:]([a-z])/g;function F(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(y,F);x[i]=new T(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(y,F);x[i]=new T(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(y,F);x[i]=new T(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){x[n]=new T(n,1,!1,n.toLowerCase(),null,!1,!1)}),x.xlinkHref=new T("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){x[n]=new T(n,1,!1,n.toLowerCase(),null,!0,!0)});function B(n,i,a,u){var d=x.hasOwnProperty(i)?x[i]:null;(d!==null?d.type!==0:u||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(S(i,a,d,u)&&(a=null),u||d===null?g(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):d.mustUseProperty?n[d.propertyName]=a===null?d.type===3?!1:"":a:(i=d.attributeName,u=d.attributeNamespace,a===null?n.removeAttribute(i):(d=d.type,a=d===3||d===4&&a===!0?"":""+a,u?n.setAttributeNS(u,i,a):n.setAttribute(i,a))))}var R=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,L=Symbol.for("react.element"),C=Symbol.for("react.portal"),D=Symbol.for("react.fragment"),w=Symbol.for("react.strict_mode"),P=Symbol.for("react.profiler"),z=Symbol.for("react.provider"),H=Symbol.for("react.context"),X=Symbol.for("react.forward_ref"),se=Symbol.for("react.suspense"),J=Symbol.for("react.suspense_list"),te=Symbol.for("react.memo"),j=Symbol.for("react.lazy"),G=Symbol.for("react.offscreen"),Y=Symbol.iterator;function V(n){return n===null||typeof n!="object"?null:(n=Y&&n[Y]||n["@@iterator"],typeof n=="function"?n:null)}var Z=Object.assign,I;function ie(n){if(I===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);I=i&&i[1]||""}return`
`+I+n}var xe=!1;function ze(n,i){if(!n||xe)return"";xe=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(de){var u=de}Reflect.construct(n,[],i)}else{try{i.call()}catch(de){u=de}n.call(i.prototype)}else{try{throw Error()}catch(de){u=de}n()}}catch(de){if(de&&u&&typeof de.stack=="string"){for(var d=de.stack.split(`
`),m=u.stack.split(`
`),b=d.length-1,k=m.length-1;1<=b&&0<=k&&d[b]!==m[k];)k--;for(;1<=b&&0<=k;b--,k--)if(d[b]!==m[k]){if(b!==1||k!==1)do if(b--,k--,0>k||d[b]!==m[k]){var W=`
`+d[b].replace(" at new "," at ");return n.displayName&&W.includes("<anonymous>")&&(W=W.replace("<anonymous>",n.displayName)),W}while(1<=b&&0<=k);break}}}finally{xe=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?ie(n):""}function Fe(n){switch(n.tag){case 5:return ie(n.type);case 16:return ie("Lazy");case 13:return ie("Suspense");case 19:return ie("SuspenseList");case 0:case 2:case 15:return n=ze(n.type,!1),n;case 11:return n=ze(n.type.render,!1),n;case 1:return n=ze(n.type,!0),n;default:return""}}function N(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case D:return"Fragment";case C:return"Portal";case P:return"Profiler";case w:return"StrictMode";case se:return"Suspense";case J:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case H:return(n.displayName||"Context")+".Consumer";case z:return(n._context.displayName||"Context")+".Provider";case X:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case te:return i=n.displayName||null,i!==null?i:N(n.type)||"Memo";case j:i=n._payload,n=n._init;try{return N(n(i))}catch{}}return null}function U(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return N(i);case 8:return i===w?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function K(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function pe(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Te(n){var i=pe(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),u=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var d=a.get,m=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return d.call(this)},set:function(b){u=""+b,m.call(this,b)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return u},setValue:function(b){u=""+b},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function we(n){n._valueTracker||(n._valueTracker=Te(n))}function tt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),u="";return n&&(u=pe(n)?n.checked?"true":"false":n.value),n=u,n!==a?(i.setValue(n),!0):!1}function Dt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function lt(n,i){var a=i.checked;return Z({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function mt(n,i){var a=i.defaultValue==null?"":i.defaultValue,u=i.checked!=null?i.checked:i.defaultChecked;a=K(i.value!=null?i.value:a),n._wrapperState={initialChecked:u,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function Ut(n,i){i=i.checked,i!=null&&B(n,"checked",i,!1)}function ft(n,i){Ut(n,i);var a=K(i.value),u=i.type;if(a!=null)u==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(u==="submit"||u==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Zt(n,i.type,a):i.hasOwnProperty("defaultValue")&&Zt(n,i.type,K(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Bt(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var u=i.type;if(!(u!=="submit"&&u!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function Zt(n,i,a){(i!=="number"||Dt(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var nn=Array.isArray;function Nt(n,i,a,u){if(n=n.options,i){i={};for(var d=0;d<a.length;d++)i["$"+a[d]]=!0;for(a=0;a<n.length;a++)d=i.hasOwnProperty("$"+n[a].value),n[a].selected!==d&&(n[a].selected=d),d&&u&&(n[a].defaultSelected=!0)}else{for(a=""+K(a),i=null,d=0;d<n.length;d++){if(n[d].value===a){n[d].selected=!0,u&&(n[d].defaultSelected=!0);return}i!==null||n[d].disabled||(i=n[d])}i!==null&&(i.selected=!0)}}function Xt(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return Z({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Q(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(nn(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:K(a)}}function an(n,i){var a=K(i.value),u=K(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),u!=null&&(n.defaultValue=""+u)}function bt(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function O(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function E(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?O(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var ne,ce=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,u,d){MSApp.execUnsafeLocalFunction(function(){return n(i,a,u,d)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(ne=ne||document.createElement("div"),ne.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=ne.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function me(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var be={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Re=["Webkit","ms","Moz","O"];Object.keys(be).forEach(function(n){Re.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),be[i]=be[n]})});function ge(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||be.hasOwnProperty(n)&&be[n]?(""+i).trim():i+"px"}function ve(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var u=a.indexOf("--")===0,d=ge(a,i[a],u);a==="float"&&(a="cssFloat"),u?n.setProperty(a,d):n[a]=d}}var Ne=Z({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ke(n,i){if(i){if(Ne[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function Ie(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ce=null;function je(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var et=null,rt=null,q=null;function Pe(n){if(n=ka(n)){if(typeof et!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Wo(i),et(n.stateNode,n.type,i))}}function _e(n){rt?q?q.push(n):q=[n]:rt=n}function Le(){if(rt){var n=rt,i=q;if(q=rt=null,Pe(n),i)for(n=0;n<i.length;n++)Pe(i[n])}}function Be(n,i){return n(i)}function ye(){}var Je=!1;function qe(n,i,a){if(Je)return n(i,a);Je=!0;try{return Be(n,i,a)}finally{Je=!1,(rt!==null||q!==null)&&(ye(),Le())}}function At(n,i){var a=n.stateNode;if(a===null)return null;var u=Wo(a);if(u===null)return null;a=u[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(u=!u.disabled)||(n=n.type,u=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!u;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var wt=!1;if(f)try{var xn={};Object.defineProperty(xn,"passive",{get:function(){wt=!0}}),window.addEventListener("test",xn,xn),window.removeEventListener("test",xn,xn)}catch{wt=!1}function ni(n,i,a,u,d,m,b,k,W){var de=Array.prototype.slice.call(arguments,3);try{i.apply(a,de)}catch(Me){this.onError(Me)}}var Vr=!1,xs=null,Gr=!1,Wr=null,yu={onError:function(n){Vr=!0,xs=n}};function bo(n,i,a,u,d,m,b,k,W){Vr=!1,xs=null,ni.apply(yu,arguments)}function Ao(n,i,a,u,d,m,b,k,W){if(bo.apply(this,arguments),Vr){if(Vr){var de=xs;Vr=!1,xs=null}else throw Error(t(198));Gr||(Gr=!0,Wr=de)}}function Dn(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function ys(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function _a(n){if(Dn(n)!==n)throw Error(t(188))}function Co(n){var i=n.alternate;if(!i){if(i=Dn(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,u=i;;){var d=a.return;if(d===null)break;var m=d.alternate;if(m===null){if(u=d.return,u!==null){a=u;continue}break}if(d.child===m.child){for(m=d.child;m;){if(m===a)return _a(d),n;if(m===u)return _a(d),i;m=m.sibling}throw Error(t(188))}if(a.return!==u.return)a=d,u=m;else{for(var b=!1,k=d.child;k;){if(k===a){b=!0,a=d,u=m;break}if(k===u){b=!0,u=d,a=m;break}k=k.sibling}if(!b){for(k=m.child;k;){if(k===a){b=!0,a=m,u=d;break}if(k===u){b=!0,u=m,a=d;break}k=k.sibling}if(!b)throw Error(t(189))}}if(a.alternate!==u)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function Xr(n){return n=Co(n),n!==null?va(n):null}function va(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=va(n);if(i!==null)return i;n=n.sibling}return null}var Yr=e.unstable_scheduleCallback,xa=e.unstable_cancelCallback,Ro=e.unstable_shouldYield,Su=e.unstable_requestPaint,$t=e.unstable_now,Mu=e.unstable_getCurrentPriorityLevel,ya=e.unstable_ImmediatePriority,Sa=e.unstable_UserBlockingPriority,A=e.unstable_NormalPriority,$=e.unstable_LowPriority,fe=e.unstable_IdlePriority,ae=null,re=null;function Oe(n){if(re&&typeof re.onCommitFiberRoot=="function")try{re.onCommitFiberRoot(ae,n,void 0,(n.current.flags&128)===128)}catch{}}var De=Math.clz32?Math.clz32:Ze,Ue=Math.log,Xe=Math.LN2;function Ze(n){return n>>>=0,n===0?32:31-(Ue(n)/Xe|0)|0}var ot=64,ct=4194304;function Ge(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function xt(n,i){var a=n.pendingLanes;if(a===0)return 0;var u=0,d=n.suspendedLanes,m=n.pingedLanes,b=a&268435455;if(b!==0){var k=b&~d;k!==0?u=Ge(k):(m&=b,m!==0&&(u=Ge(m)))}else b=a&~d,b!==0?u=Ge(b):m!==0&&(u=Ge(m));if(u===0)return 0;if(i!==0&&i!==u&&(i&d)===0&&(d=u&-u,m=i&-i,d>=m||d===16&&(m&4194240)!==0))return i;if((u&4)!==0&&(u|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=u;0<i;)a=31-De(i),d=1<<a,u|=n[a],i&=~d;return u}function Jt(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function zt(n,i){for(var a=n.suspendedLanes,u=n.pingedLanes,d=n.expirationTimes,m=n.pendingLanes;0<m;){var b=31-De(m),k=1<<b,W=d[b];W===-1?((k&a)===0||(k&u)!==0)&&(d[b]=Jt(k,i)):W<=i&&(n.expiredLanes|=k),m&=~k}}function Lt(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function on(){var n=ot;return ot<<=1,(ot&4194240)===0&&(ot=64),n}function He(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function en(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-De(i),n[i]=a}function yt(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var u=n.eventTimes;for(n=n.expirationTimes;0<a;){var d=31-De(a),m=1<<d;i[d]=0,u[d]=-1,n[d]=-1,a&=~m}}function wn(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var u=31-De(a),d=1<<u;d&i|n[u]&i&&(n[u]|=i),a&=~d}}var dt=0;function pi(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Xi,Ct,Yt,mi,Ft,ii=!1,gi=[],_i=null,pr=null,mr=null,Ma=new Map,Ea=new Map,gr=[],W0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function lh(n,i){switch(n){case"focusin":case"focusout":_i=null;break;case"dragenter":case"dragleave":pr=null;break;case"mouseover":case"mouseout":mr=null;break;case"pointerover":case"pointerout":Ma.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ea.delete(i.pointerId)}}function wa(n,i,a,u,d,m){return n===null||n.nativeEvent!==m?(n={blockedOn:i,domEventName:a,eventSystemFlags:u,nativeEvent:m,targetContainers:[d]},i!==null&&(i=ka(i),i!==null&&Ct(i)),n):(n.eventSystemFlags|=u,i=n.targetContainers,d!==null&&i.indexOf(d)===-1&&i.push(d),n)}function X0(n,i,a,u,d){switch(i){case"focusin":return _i=wa(_i,n,i,a,u,d),!0;case"dragenter":return pr=wa(pr,n,i,a,u,d),!0;case"mouseover":return mr=wa(mr,n,i,a,u,d),!0;case"pointerover":var m=d.pointerId;return Ma.set(m,wa(Ma.get(m)||null,n,i,a,u,d)),!0;case"gotpointercapture":return m=d.pointerId,Ea.set(m,wa(Ea.get(m)||null,n,i,a,u,d)),!0}return!1}function uh(n){var i=qr(n.target);if(i!==null){var a=Dn(i);if(a!==null){if(i=a.tag,i===13){if(i=ys(a),i!==null){n.blockedOn=i,Ft(n.priority,function(){Yt(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Po(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=wu(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var u=new a.constructor(a.type,a);Ce=u,a.target.dispatchEvent(u),Ce=null}else return i=ka(a),i!==null&&Ct(i),n.blockedOn=a,!1;i.shift()}return!0}function ch(n,i,a){Po(n)&&a.delete(i)}function Y0(){ii=!1,_i!==null&&Po(_i)&&(_i=null),pr!==null&&Po(pr)&&(pr=null),mr!==null&&Po(mr)&&(mr=null),Ma.forEach(ch),Ea.forEach(ch)}function Ta(n,i){n.blockedOn===i&&(n.blockedOn=null,ii||(ii=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Y0)))}function ba(n){function i(d){return Ta(d,n)}if(0<gi.length){Ta(gi[0],n);for(var a=1;a<gi.length;a++){var u=gi[a];u.blockedOn===n&&(u.blockedOn=null)}}for(_i!==null&&Ta(_i,n),pr!==null&&Ta(pr,n),mr!==null&&Ta(mr,n),Ma.forEach(i),Ea.forEach(i),a=0;a<gr.length;a++)u=gr[a],u.blockedOn===n&&(u.blockedOn=null);for(;0<gr.length&&(a=gr[0],a.blockedOn===null);)uh(a),a.blockedOn===null&&gr.shift()}var Ss=R.ReactCurrentBatchConfig,Lo=!0;function q0(n,i,a,u){var d=dt,m=Ss.transition;Ss.transition=null;try{dt=1,Eu(n,i,a,u)}finally{dt=d,Ss.transition=m}}function $0(n,i,a,u){var d=dt,m=Ss.transition;Ss.transition=null;try{dt=4,Eu(n,i,a,u)}finally{dt=d,Ss.transition=m}}function Eu(n,i,a,u){if(Lo){var d=wu(n,i,a,u);if(d===null)Hu(n,i,u,No,a),lh(n,u);else if(X0(d,n,i,a,u))u.stopPropagation();else if(lh(n,u),i&4&&-1<W0.indexOf(n)){for(;d!==null;){var m=ka(d);if(m!==null&&Xi(m),m=wu(n,i,a,u),m===null&&Hu(n,i,u,No,a),m===d)break;d=m}d!==null&&u.stopPropagation()}else Hu(n,i,u,null,a)}}var No=null;function wu(n,i,a,u){if(No=null,n=je(u),n=qr(n),n!==null)if(i=Dn(n),i===null)n=null;else if(a=i.tag,a===13){if(n=ys(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return No=n,null}function fh(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Mu()){case ya:return 1;case Sa:return 4;case A:case $:return 16;case fe:return 536870912;default:return 16}default:return 16}}var _r=null,Tu=null,Io=null;function dh(){if(Io)return Io;var n,i=Tu,a=i.length,u,d="value"in _r?_r.value:_r.textContent,m=d.length;for(n=0;n<a&&i[n]===d[n];n++);var b=a-n;for(u=1;u<=b&&i[a-u]===d[m-u];u++);return Io=d.slice(n,1<u?1-u:void 0)}function Do(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function Uo(){return!0}function hh(){return!1}function qn(n){function i(a,u,d,m,b){this._reactName=a,this._targetInst=d,this.type=u,this.nativeEvent=m,this.target=b,this.currentTarget=null;for(var k in n)n.hasOwnProperty(k)&&(a=n[k],this[k]=a?a(m):m[k]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?Uo:hh,this.isPropagationStopped=hh,this}return Z(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Uo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Uo)},persist:function(){},isPersistent:Uo}),i}var Ms={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},bu=qn(Ms),Aa=Z({},Ms,{view:0,detail:0}),K0=qn(Aa),Au,Cu,Ca,Fo=Z({},Aa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Pu,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ca&&(Ca&&n.type==="mousemove"?(Au=n.screenX-Ca.screenX,Cu=n.screenY-Ca.screenY):Cu=Au=0,Ca=n),Au)},movementY:function(n){return"movementY"in n?n.movementY:Cu}}),ph=qn(Fo),j0=Z({},Fo,{dataTransfer:0}),Z0=qn(j0),J0=Z({},Aa,{relatedTarget:0}),Ru=qn(J0),Q0=Z({},Ms,{animationName:0,elapsedTime:0,pseudoElement:0}),e_=qn(Q0),t_=Z({},Ms,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),n_=qn(t_),i_=Z({},Ms,{data:0}),mh=qn(i_),r_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},s_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},a_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function o_(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=a_[n])?!!i[n]:!1}function Pu(){return o_}var l_=Z({},Aa,{key:function(n){if(n.key){var i=r_[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Do(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?s_[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Pu,charCode:function(n){return n.type==="keypress"?Do(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Do(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),u_=qn(l_),c_=Z({},Fo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),gh=qn(c_),f_=Z({},Aa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Pu}),d_=qn(f_),h_=Z({},Ms,{propertyName:0,elapsedTime:0,pseudoElement:0}),p_=qn(h_),m_=Z({},Fo,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),g_=qn(m_),__=[9,13,27,32],Lu=f&&"CompositionEvent"in window,Ra=null;f&&"documentMode"in document&&(Ra=document.documentMode);var v_=f&&"TextEvent"in window&&!Ra,_h=f&&(!Lu||Ra&&8<Ra&&11>=Ra),vh=" ",xh=!1;function yh(n,i){switch(n){case"keyup":return __.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Sh(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Es=!1;function x_(n,i){switch(n){case"compositionend":return Sh(i);case"keypress":return i.which!==32?null:(xh=!0,vh);case"textInput":return n=i.data,n===vh&&xh?null:n;default:return null}}function y_(n,i){if(Es)return n==="compositionend"||!Lu&&yh(n,i)?(n=dh(),Io=Tu=_r=null,Es=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return _h&&i.locale!=="ko"?null:i.data;default:return null}}var S_={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Mh(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!S_[n.type]:i==="textarea"}function Eh(n,i,a,u){_e(u),i=Ho(i,"onChange"),0<i.length&&(a=new bu("onChange","change",null,a,u),n.push({event:a,listeners:i}))}var Pa=null,La=null;function M_(n){Hh(n,0)}function Oo(n){var i=Cs(n);if(tt(i))return n}function E_(n,i){if(n==="change")return i}var wh=!1;if(f){var Nu;if(f){var Iu="oninput"in document;if(!Iu){var Th=document.createElement("div");Th.setAttribute("oninput","return;"),Iu=typeof Th.oninput=="function"}Nu=Iu}else Nu=!1;wh=Nu&&(!document.documentMode||9<document.documentMode)}function bh(){Pa&&(Pa.detachEvent("onpropertychange",Ah),La=Pa=null)}function Ah(n){if(n.propertyName==="value"&&Oo(La)){var i=[];Eh(i,La,n,je(n)),qe(M_,i)}}function w_(n,i,a){n==="focusin"?(bh(),Pa=i,La=a,Pa.attachEvent("onpropertychange",Ah)):n==="focusout"&&bh()}function T_(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Oo(La)}function b_(n,i){if(n==="click")return Oo(i)}function A_(n,i){if(n==="input"||n==="change")return Oo(i)}function C_(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var vi=typeof Object.is=="function"?Object.is:C_;function Na(n,i){if(vi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),u=Object.keys(i);if(a.length!==u.length)return!1;for(u=0;u<a.length;u++){var d=a[u];if(!h.call(i,d)||!vi(n[d],i[d]))return!1}return!0}function Ch(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Rh(n,i){var a=Ch(n);n=0;for(var u;a;){if(a.nodeType===3){if(u=n+a.textContent.length,n<=i&&u>=i)return{node:a,offset:i-n};n=u}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Ch(a)}}function Ph(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?Ph(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function Lh(){for(var n=window,i=Dt();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=Dt(n.document)}return i}function Du(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function R_(n){var i=Lh(),a=n.focusedElem,u=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&Ph(a.ownerDocument.documentElement,a)){if(u!==null&&Du(a)){if(i=u.start,n=u.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var d=a.textContent.length,m=Math.min(u.start,d);u=u.end===void 0?m:Math.min(u.end,d),!n.extend&&m>u&&(d=u,u=m,m=d),d=Rh(a,m);var b=Rh(a,u);d&&b&&(n.rangeCount!==1||n.anchorNode!==d.node||n.anchorOffset!==d.offset||n.focusNode!==b.node||n.focusOffset!==b.offset)&&(i=i.createRange(),i.setStart(d.node,d.offset),n.removeAllRanges(),m>u?(n.addRange(i),n.extend(b.node,b.offset)):(i.setEnd(b.node,b.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var P_=f&&"documentMode"in document&&11>=document.documentMode,ws=null,Uu=null,Ia=null,Fu=!1;function Nh(n,i,a){var u=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Fu||ws==null||ws!==Dt(u)||(u=ws,"selectionStart"in u&&Du(u)?u={start:u.selectionStart,end:u.selectionEnd}:(u=(u.ownerDocument&&u.ownerDocument.defaultView||window).getSelection(),u={anchorNode:u.anchorNode,anchorOffset:u.anchorOffset,focusNode:u.focusNode,focusOffset:u.focusOffset}),Ia&&Na(Ia,u)||(Ia=u,u=Ho(Uu,"onSelect"),0<u.length&&(i=new bu("onSelect","select",null,i,a),n.push({event:i,listeners:u}),i.target=ws)))}function ko(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var Ts={animationend:ko("Animation","AnimationEnd"),animationiteration:ko("Animation","AnimationIteration"),animationstart:ko("Animation","AnimationStart"),transitionend:ko("Transition","TransitionEnd")},Ou={},Ih={};f&&(Ih=document.createElement("div").style,"AnimationEvent"in window||(delete Ts.animationend.animation,delete Ts.animationiteration.animation,delete Ts.animationstart.animation),"TransitionEvent"in window||delete Ts.transitionend.transition);function Bo(n){if(Ou[n])return Ou[n];if(!Ts[n])return n;var i=Ts[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in Ih)return Ou[n]=i[a];return n}var Dh=Bo("animationend"),Uh=Bo("animationiteration"),Fh=Bo("animationstart"),Oh=Bo("transitionend"),kh=new Map,Bh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function vr(n,i){kh.set(n,i),l(i,[n])}for(var ku=0;ku<Bh.length;ku++){var Bu=Bh[ku],L_=Bu.toLowerCase(),N_=Bu[0].toUpperCase()+Bu.slice(1);vr(L_,"on"+N_)}vr(Dh,"onAnimationEnd"),vr(Uh,"onAnimationIteration"),vr(Fh,"onAnimationStart"),vr("dblclick","onDoubleClick"),vr("focusin","onFocus"),vr("focusout","onBlur"),vr(Oh,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Da="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),I_=new Set("cancel close invalid load scroll toggle".split(" ").concat(Da));function zh(n,i,a){var u=n.type||"unknown-event";n.currentTarget=a,Ao(u,i,void 0,n),n.currentTarget=null}function Hh(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var u=n[a],d=u.event;u=u.listeners;e:{var m=void 0;if(i)for(var b=u.length-1;0<=b;b--){var k=u[b],W=k.instance,de=k.currentTarget;if(k=k.listener,W!==m&&d.isPropagationStopped())break e;zh(d,k,de),m=W}else for(b=0;b<u.length;b++){if(k=u[b],W=k.instance,de=k.currentTarget,k=k.listener,W!==m&&d.isPropagationStopped())break e;zh(d,k,de),m=W}}}if(Gr)throw n=Wr,Gr=!1,Wr=null,n}function Vt(n,i){var a=i[qu];a===void 0&&(a=i[qu]=new Set);var u=n+"__bubble";a.has(u)||(Vh(i,n,2,!1),a.add(u))}function zu(n,i,a){var u=0;i&&(u|=4),Vh(a,n,u,i)}var zo="_reactListening"+Math.random().toString(36).slice(2);function Ua(n){if(!n[zo]){n[zo]=!0,r.forEach(function(a){a!=="selectionchange"&&(I_.has(a)||zu(a,!1,n),zu(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[zo]||(i[zo]=!0,zu("selectionchange",!1,i))}}function Vh(n,i,a,u){switch(fh(i)){case 1:var d=q0;break;case 4:d=$0;break;default:d=Eu}a=d.bind(null,i,a,n),d=void 0,!wt||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(d=!0),u?d!==void 0?n.addEventListener(i,a,{capture:!0,passive:d}):n.addEventListener(i,a,!0):d!==void 0?n.addEventListener(i,a,{passive:d}):n.addEventListener(i,a,!1)}function Hu(n,i,a,u,d){var m=u;if((i&1)===0&&(i&2)===0&&u!==null)e:for(;;){if(u===null)return;var b=u.tag;if(b===3||b===4){var k=u.stateNode.containerInfo;if(k===d||k.nodeType===8&&k.parentNode===d)break;if(b===4)for(b=u.return;b!==null;){var W=b.tag;if((W===3||W===4)&&(W=b.stateNode.containerInfo,W===d||W.nodeType===8&&W.parentNode===d))return;b=b.return}for(;k!==null;){if(b=qr(k),b===null)return;if(W=b.tag,W===5||W===6){u=m=b;continue e}k=k.parentNode}}u=u.return}qe(function(){var de=m,Me=je(a),Ee=[];e:{var Se=kh.get(n);if(Se!==void 0){var Ve=bu,Ye=n;switch(n){case"keypress":if(Do(a)===0)break e;case"keydown":case"keyup":Ve=u_;break;case"focusin":Ye="focus",Ve=Ru;break;case"focusout":Ye="blur",Ve=Ru;break;case"beforeblur":case"afterblur":Ve=Ru;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ve=ph;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ve=Z0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ve=d_;break;case Dh:case Uh:case Fh:Ve=e_;break;case Oh:Ve=p_;break;case"scroll":Ve=K0;break;case"wheel":Ve=g_;break;case"copy":case"cut":case"paste":Ve=n_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ve=gh}var $e=(i&4)!==0,tn=!$e&&n==="scroll",oe=$e?Se!==null?Se+"Capture":null:Se;$e=[];for(var ee=de,ue;ee!==null;){ue=ee;var Ae=ue.stateNode;if(ue.tag===5&&Ae!==null&&(ue=Ae,oe!==null&&(Ae=At(ee,oe),Ae!=null&&$e.push(Fa(ee,Ae,ue)))),tn)break;ee=ee.return}0<$e.length&&(Se=new Ve(Se,Ye,null,a,Me),Ee.push({event:Se,listeners:$e}))}}if((i&7)===0){e:{if(Se=n==="mouseover"||n==="pointerover",Ve=n==="mouseout"||n==="pointerout",Se&&a!==Ce&&(Ye=a.relatedTarget||a.fromElement)&&(qr(Ye)||Ye[Yi]))break e;if((Ve||Se)&&(Se=Me.window===Me?Me:(Se=Me.ownerDocument)?Se.defaultView||Se.parentWindow:window,Ve?(Ye=a.relatedTarget||a.toElement,Ve=de,Ye=Ye?qr(Ye):null,Ye!==null&&(tn=Dn(Ye),Ye!==tn||Ye.tag!==5&&Ye.tag!==6)&&(Ye=null)):(Ve=null,Ye=de),Ve!==Ye)){if($e=ph,Ae="onMouseLeave",oe="onMouseEnter",ee="mouse",(n==="pointerout"||n==="pointerover")&&($e=gh,Ae="onPointerLeave",oe="onPointerEnter",ee="pointer"),tn=Ve==null?Se:Cs(Ve),ue=Ye==null?Se:Cs(Ye),Se=new $e(Ae,ee+"leave",Ve,a,Me),Se.target=tn,Se.relatedTarget=ue,Ae=null,qr(Me)===de&&($e=new $e(oe,ee+"enter",Ye,a,Me),$e.target=ue,$e.relatedTarget=tn,Ae=$e),tn=Ae,Ve&&Ye)t:{for($e=Ve,oe=Ye,ee=0,ue=$e;ue;ue=bs(ue))ee++;for(ue=0,Ae=oe;Ae;Ae=bs(Ae))ue++;for(;0<ee-ue;)$e=bs($e),ee--;for(;0<ue-ee;)oe=bs(oe),ue--;for(;ee--;){if($e===oe||oe!==null&&$e===oe.alternate)break t;$e=bs($e),oe=bs(oe)}$e=null}else $e=null;Ve!==null&&Gh(Ee,Se,Ve,$e,!1),Ye!==null&&tn!==null&&Gh(Ee,tn,Ye,$e,!0)}}e:{if(Se=de?Cs(de):window,Ve=Se.nodeName&&Se.nodeName.toLowerCase(),Ve==="select"||Ve==="input"&&Se.type==="file")var Qe=E_;else if(Mh(Se))if(wh)Qe=A_;else{Qe=T_;var nt=w_}else(Ve=Se.nodeName)&&Ve.toLowerCase()==="input"&&(Se.type==="checkbox"||Se.type==="radio")&&(Qe=b_);if(Qe&&(Qe=Qe(n,de))){Eh(Ee,Qe,a,Me);break e}nt&&nt(n,Se,de),n==="focusout"&&(nt=Se._wrapperState)&&nt.controlled&&Se.type==="number"&&Zt(Se,"number",Se.value)}switch(nt=de?Cs(de):window,n){case"focusin":(Mh(nt)||nt.contentEditable==="true")&&(ws=nt,Uu=de,Ia=null);break;case"focusout":Ia=Uu=ws=null;break;case"mousedown":Fu=!0;break;case"contextmenu":case"mouseup":case"dragend":Fu=!1,Nh(Ee,a,Me);break;case"selectionchange":if(P_)break;case"keydown":case"keyup":Nh(Ee,a,Me)}var it;if(Lu)e:{switch(n){case"compositionstart":var at="onCompositionStart";break e;case"compositionend":at="onCompositionEnd";break e;case"compositionupdate":at="onCompositionUpdate";break e}at=void 0}else Es?yh(n,a)&&(at="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(at="onCompositionStart");at&&(_h&&a.locale!=="ko"&&(Es||at!=="onCompositionStart"?at==="onCompositionEnd"&&Es&&(it=dh()):(_r=Me,Tu="value"in _r?_r.value:_r.textContent,Es=!0)),nt=Ho(de,at),0<nt.length&&(at=new mh(at,n,null,a,Me),Ee.push({event:at,listeners:nt}),it?at.data=it:(it=Sh(a),it!==null&&(at.data=it)))),(it=v_?x_(n,a):y_(n,a))&&(de=Ho(de,"onBeforeInput"),0<de.length&&(Me=new mh("onBeforeInput","beforeinput",null,a,Me),Ee.push({event:Me,listeners:de}),Me.data=it))}Hh(Ee,i)})}function Fa(n,i,a){return{instance:n,listener:i,currentTarget:a}}function Ho(n,i){for(var a=i+"Capture",u=[];n!==null;){var d=n,m=d.stateNode;d.tag===5&&m!==null&&(d=m,m=At(n,a),m!=null&&u.unshift(Fa(n,m,d)),m=At(n,i),m!=null&&u.push(Fa(n,m,d))),n=n.return}return u}function bs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Gh(n,i,a,u,d){for(var m=i._reactName,b=[];a!==null&&a!==u;){var k=a,W=k.alternate,de=k.stateNode;if(W!==null&&W===u)break;k.tag===5&&de!==null&&(k=de,d?(W=At(a,m),W!=null&&b.unshift(Fa(a,W,k))):d||(W=At(a,m),W!=null&&b.push(Fa(a,W,k)))),a=a.return}b.length!==0&&n.push({event:i,listeners:b})}var D_=/\r\n?/g,U_=/\u0000|\uFFFD/g;function Wh(n){return(typeof n=="string"?n:""+n).replace(D_,`
`).replace(U_,"")}function Vo(n,i,a){if(i=Wh(i),Wh(n)!==i&&a)throw Error(t(425))}function Go(){}var Vu=null,Gu=null;function Wu(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Xu=typeof setTimeout=="function"?setTimeout:void 0,F_=typeof clearTimeout=="function"?clearTimeout:void 0,Xh=typeof Promise=="function"?Promise:void 0,O_=typeof queueMicrotask=="function"?queueMicrotask:typeof Xh<"u"?function(n){return Xh.resolve(null).then(n).catch(k_)}:Xu;function k_(n){setTimeout(function(){throw n})}function Yu(n,i){var a=i,u=0;do{var d=a.nextSibling;if(n.removeChild(a),d&&d.nodeType===8)if(a=d.data,a==="/$"){if(u===0){n.removeChild(d),ba(i);return}u--}else a!=="$"&&a!=="$?"&&a!=="$!"||u++;a=d}while(a);ba(i)}function xr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function Yh(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var As=Math.random().toString(36).slice(2),Ni="__reactFiber$"+As,Oa="__reactProps$"+As,Yi="__reactContainer$"+As,qu="__reactEvents$"+As,B_="__reactListeners$"+As,z_="__reactHandles$"+As;function qr(n){var i=n[Ni];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Yi]||a[Ni]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=Yh(n);n!==null;){if(a=n[Ni])return a;n=Yh(n)}return i}n=a,a=n.parentNode}return null}function ka(n){return n=n[Ni]||n[Yi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Cs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Wo(n){return n[Oa]||null}var $u=[],Rs=-1;function yr(n){return{current:n}}function Gt(n){0>Rs||(n.current=$u[Rs],$u[Rs]=null,Rs--)}function Ht(n,i){Rs++,$u[Rs]=n.current,n.current=i}var Sr={},Tn=yr(Sr),Bn=yr(!1),$r=Sr;function Ps(n,i){var a=n.type.contextTypes;if(!a)return Sr;var u=n.stateNode;if(u&&u.__reactInternalMemoizedUnmaskedChildContext===i)return u.__reactInternalMemoizedMaskedChildContext;var d={},m;for(m in a)d[m]=i[m];return u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=d),d}function zn(n){return n=n.childContextTypes,n!=null}function Xo(){Gt(Bn),Gt(Tn)}function qh(n,i,a){if(Tn.current!==Sr)throw Error(t(168));Ht(Tn,i),Ht(Bn,a)}function $h(n,i,a){var u=n.stateNode;if(i=i.childContextTypes,typeof u.getChildContext!="function")return a;u=u.getChildContext();for(var d in u)if(!(d in i))throw Error(t(108,U(n)||"Unknown",d));return Z({},a,u)}function Yo(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Sr,$r=Tn.current,Ht(Tn,n),Ht(Bn,Bn.current),!0}function Kh(n,i,a){var u=n.stateNode;if(!u)throw Error(t(169));a?(n=$h(n,i,$r),u.__reactInternalMemoizedMergedChildContext=n,Gt(Bn),Gt(Tn),Ht(Tn,n)):Gt(Bn),Ht(Bn,a)}var qi=null,qo=!1,Ku=!1;function jh(n){qi===null?qi=[n]:qi.push(n)}function H_(n){qo=!0,jh(n)}function Mr(){if(!Ku&&qi!==null){Ku=!0;var n=0,i=dt;try{var a=qi;for(dt=1;n<a.length;n++){var u=a[n];do u=u(!0);while(u!==null)}qi=null,qo=!1}catch(d){throw qi!==null&&(qi=qi.slice(n+1)),Yr(ya,Mr),d}finally{dt=i,Ku=!1}}return null}var Ls=[],Ns=0,$o=null,Ko=0,ri=[],si=0,Kr=null,$i=1,Ki="";function jr(n,i){Ls[Ns++]=Ko,Ls[Ns++]=$o,$o=n,Ko=i}function Zh(n,i,a){ri[si++]=$i,ri[si++]=Ki,ri[si++]=Kr,Kr=n;var u=$i;n=Ki;var d=32-De(u)-1;u&=~(1<<d),a+=1;var m=32-De(i)+d;if(30<m){var b=d-d%5;m=(u&(1<<b)-1).toString(32),u>>=b,d-=b,$i=1<<32-De(i)+d|a<<d|u,Ki=m+n}else $i=1<<m|a<<d|u,Ki=n}function ju(n){n.return!==null&&(jr(n,1),Zh(n,1,0))}function Zu(n){for(;n===$o;)$o=Ls[--Ns],Ls[Ns]=null,Ko=Ls[--Ns],Ls[Ns]=null;for(;n===Kr;)Kr=ri[--si],ri[si]=null,Ki=ri[--si],ri[si]=null,$i=ri[--si],ri[si]=null}var $n=null,Kn=null,qt=!1,xi=null;function Jh(n,i){var a=ui(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function Qh(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,$n=n,Kn=xr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,$n=n,Kn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Kr!==null?{id:$i,overflow:Ki}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=ui(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,$n=n,Kn=null,!0):!1;default:return!1}}function Ju(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Qu(n){if(qt){var i=Kn;if(i){var a=i;if(!Qh(n,i)){if(Ju(n))throw Error(t(418));i=xr(a.nextSibling);var u=$n;i&&Qh(n,i)?Jh(u,a):(n.flags=n.flags&-4097|2,qt=!1,$n=n)}}else{if(Ju(n))throw Error(t(418));n.flags=n.flags&-4097|2,qt=!1,$n=n}}}function ep(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;$n=n}function jo(n){if(n!==$n)return!1;if(!qt)return ep(n),qt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Wu(n.type,n.memoizedProps)),i&&(i=Kn)){if(Ju(n))throw tp(),Error(t(418));for(;i;)Jh(n,i),i=xr(i.nextSibling)}if(ep(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){Kn=xr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}Kn=null}}else Kn=$n?xr(n.stateNode.nextSibling):null;return!0}function tp(){for(var n=Kn;n;)n=xr(n.nextSibling)}function Is(){Kn=$n=null,qt=!1}function ec(n){xi===null?xi=[n]:xi.push(n)}var V_=R.ReactCurrentBatchConfig;function Ba(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var u=a.stateNode}if(!u)throw Error(t(147,n));var d=u,m=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===m?i.ref:(i=function(b){var k=d.refs;b===null?delete k[m]:k[m]=b},i._stringRef=m,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function Zo(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function np(n){var i=n._init;return i(n._payload)}function ip(n){function i(oe,ee){if(n){var ue=oe.deletions;ue===null?(oe.deletions=[ee],oe.flags|=16):ue.push(ee)}}function a(oe,ee){if(!n)return null;for(;ee!==null;)i(oe,ee),ee=ee.sibling;return null}function u(oe,ee){for(oe=new Map;ee!==null;)ee.key!==null?oe.set(ee.key,ee):oe.set(ee.index,ee),ee=ee.sibling;return oe}function d(oe,ee){return oe=Pr(oe,ee),oe.index=0,oe.sibling=null,oe}function m(oe,ee,ue){return oe.index=ue,n?(ue=oe.alternate,ue!==null?(ue=ue.index,ue<ee?(oe.flags|=2,ee):ue):(oe.flags|=2,ee)):(oe.flags|=1048576,ee)}function b(oe){return n&&oe.alternate===null&&(oe.flags|=2),oe}function k(oe,ee,ue,Ae){return ee===null||ee.tag!==6?(ee=Xc(ue,oe.mode,Ae),ee.return=oe,ee):(ee=d(ee,ue),ee.return=oe,ee)}function W(oe,ee,ue,Ae){var Qe=ue.type;return Qe===D?Me(oe,ee,ue.props.children,Ae,ue.key):ee!==null&&(ee.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===j&&np(Qe)===ee.type)?(Ae=d(ee,ue.props),Ae.ref=Ba(oe,ee,ue),Ae.return=oe,Ae):(Ae=Sl(ue.type,ue.key,ue.props,null,oe.mode,Ae),Ae.ref=Ba(oe,ee,ue),Ae.return=oe,Ae)}function de(oe,ee,ue,Ae){return ee===null||ee.tag!==4||ee.stateNode.containerInfo!==ue.containerInfo||ee.stateNode.implementation!==ue.implementation?(ee=Yc(ue,oe.mode,Ae),ee.return=oe,ee):(ee=d(ee,ue.children||[]),ee.return=oe,ee)}function Me(oe,ee,ue,Ae,Qe){return ee===null||ee.tag!==7?(ee=rs(ue,oe.mode,Ae,Qe),ee.return=oe,ee):(ee=d(ee,ue),ee.return=oe,ee)}function Ee(oe,ee,ue){if(typeof ee=="string"&&ee!==""||typeof ee=="number")return ee=Xc(""+ee,oe.mode,ue),ee.return=oe,ee;if(typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case L:return ue=Sl(ee.type,ee.key,ee.props,null,oe.mode,ue),ue.ref=Ba(oe,null,ee),ue.return=oe,ue;case C:return ee=Yc(ee,oe.mode,ue),ee.return=oe,ee;case j:var Ae=ee._init;return Ee(oe,Ae(ee._payload),ue)}if(nn(ee)||V(ee))return ee=rs(ee,oe.mode,ue,null),ee.return=oe,ee;Zo(oe,ee)}return null}function Se(oe,ee,ue,Ae){var Qe=ee!==null?ee.key:null;if(typeof ue=="string"&&ue!==""||typeof ue=="number")return Qe!==null?null:k(oe,ee,""+ue,Ae);if(typeof ue=="object"&&ue!==null){switch(ue.$$typeof){case L:return ue.key===Qe?W(oe,ee,ue,Ae):null;case C:return ue.key===Qe?de(oe,ee,ue,Ae):null;case j:return Qe=ue._init,Se(oe,ee,Qe(ue._payload),Ae)}if(nn(ue)||V(ue))return Qe!==null?null:Me(oe,ee,ue,Ae,null);Zo(oe,ue)}return null}function Ve(oe,ee,ue,Ae,Qe){if(typeof Ae=="string"&&Ae!==""||typeof Ae=="number")return oe=oe.get(ue)||null,k(ee,oe,""+Ae,Qe);if(typeof Ae=="object"&&Ae!==null){switch(Ae.$$typeof){case L:return oe=oe.get(Ae.key===null?ue:Ae.key)||null,W(ee,oe,Ae,Qe);case C:return oe=oe.get(Ae.key===null?ue:Ae.key)||null,de(ee,oe,Ae,Qe);case j:var nt=Ae._init;return Ve(oe,ee,ue,nt(Ae._payload),Qe)}if(nn(Ae)||V(Ae))return oe=oe.get(ue)||null,Me(ee,oe,Ae,Qe,null);Zo(ee,Ae)}return null}function Ye(oe,ee,ue,Ae){for(var Qe=null,nt=null,it=ee,at=ee=0,gn=null;it!==null&&at<ue.length;at++){it.index>at?(gn=it,it=null):gn=it.sibling;var Rt=Se(oe,it,ue[at],Ae);if(Rt===null){it===null&&(it=gn);break}n&&it&&Rt.alternate===null&&i(oe,it),ee=m(Rt,ee,at),nt===null?Qe=Rt:nt.sibling=Rt,nt=Rt,it=gn}if(at===ue.length)return a(oe,it),qt&&jr(oe,at),Qe;if(it===null){for(;at<ue.length;at++)it=Ee(oe,ue[at],Ae),it!==null&&(ee=m(it,ee,at),nt===null?Qe=it:nt.sibling=it,nt=it);return qt&&jr(oe,at),Qe}for(it=u(oe,it);at<ue.length;at++)gn=Ve(it,oe,at,ue[at],Ae),gn!==null&&(n&&gn.alternate!==null&&it.delete(gn.key===null?at:gn.key),ee=m(gn,ee,at),nt===null?Qe=gn:nt.sibling=gn,nt=gn);return n&&it.forEach(function(Lr){return i(oe,Lr)}),qt&&jr(oe,at),Qe}function $e(oe,ee,ue,Ae){var Qe=V(ue);if(typeof Qe!="function")throw Error(t(150));if(ue=Qe.call(ue),ue==null)throw Error(t(151));for(var nt=Qe=null,it=ee,at=ee=0,gn=null,Rt=ue.next();it!==null&&!Rt.done;at++,Rt=ue.next()){it.index>at?(gn=it,it=null):gn=it.sibling;var Lr=Se(oe,it,Rt.value,Ae);if(Lr===null){it===null&&(it=gn);break}n&&it&&Lr.alternate===null&&i(oe,it),ee=m(Lr,ee,at),nt===null?Qe=Lr:nt.sibling=Lr,nt=Lr,it=gn}if(Rt.done)return a(oe,it),qt&&jr(oe,at),Qe;if(it===null){for(;!Rt.done;at++,Rt=ue.next())Rt=Ee(oe,Rt.value,Ae),Rt!==null&&(ee=m(Rt,ee,at),nt===null?Qe=Rt:nt.sibling=Rt,nt=Rt);return qt&&jr(oe,at),Qe}for(it=u(oe,it);!Rt.done;at++,Rt=ue.next())Rt=Ve(it,oe,at,Rt.value,Ae),Rt!==null&&(n&&Rt.alternate!==null&&it.delete(Rt.key===null?at:Rt.key),ee=m(Rt,ee,at),nt===null?Qe=Rt:nt.sibling=Rt,nt=Rt);return n&&it.forEach(function(Sv){return i(oe,Sv)}),qt&&jr(oe,at),Qe}function tn(oe,ee,ue,Ae){if(typeof ue=="object"&&ue!==null&&ue.type===D&&ue.key===null&&(ue=ue.props.children),typeof ue=="object"&&ue!==null){switch(ue.$$typeof){case L:e:{for(var Qe=ue.key,nt=ee;nt!==null;){if(nt.key===Qe){if(Qe=ue.type,Qe===D){if(nt.tag===7){a(oe,nt.sibling),ee=d(nt,ue.props.children),ee.return=oe,oe=ee;break e}}else if(nt.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===j&&np(Qe)===nt.type){a(oe,nt.sibling),ee=d(nt,ue.props),ee.ref=Ba(oe,nt,ue),ee.return=oe,oe=ee;break e}a(oe,nt);break}else i(oe,nt);nt=nt.sibling}ue.type===D?(ee=rs(ue.props.children,oe.mode,Ae,ue.key),ee.return=oe,oe=ee):(Ae=Sl(ue.type,ue.key,ue.props,null,oe.mode,Ae),Ae.ref=Ba(oe,ee,ue),Ae.return=oe,oe=Ae)}return b(oe);case C:e:{for(nt=ue.key;ee!==null;){if(ee.key===nt)if(ee.tag===4&&ee.stateNode.containerInfo===ue.containerInfo&&ee.stateNode.implementation===ue.implementation){a(oe,ee.sibling),ee=d(ee,ue.children||[]),ee.return=oe,oe=ee;break e}else{a(oe,ee);break}else i(oe,ee);ee=ee.sibling}ee=Yc(ue,oe.mode,Ae),ee.return=oe,oe=ee}return b(oe);case j:return nt=ue._init,tn(oe,ee,nt(ue._payload),Ae)}if(nn(ue))return Ye(oe,ee,ue,Ae);if(V(ue))return $e(oe,ee,ue,Ae);Zo(oe,ue)}return typeof ue=="string"&&ue!==""||typeof ue=="number"?(ue=""+ue,ee!==null&&ee.tag===6?(a(oe,ee.sibling),ee=d(ee,ue),ee.return=oe,oe=ee):(a(oe,ee),ee=Xc(ue,oe.mode,Ae),ee.return=oe,oe=ee),b(oe)):a(oe,ee)}return tn}var Ds=ip(!0),rp=ip(!1),Jo=yr(null),Qo=null,Us=null,tc=null;function nc(){tc=Us=Qo=null}function ic(n){var i=Jo.current;Gt(Jo),n._currentValue=i}function rc(n,i,a){for(;n!==null;){var u=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,u!==null&&(u.childLanes|=i)):u!==null&&(u.childLanes&i)!==i&&(u.childLanes|=i),n===a)break;n=n.return}}function Fs(n,i){Qo=n,tc=Us=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Hn=!0),n.firstContext=null)}function ai(n){var i=n._currentValue;if(tc!==n)if(n={context:n,memoizedValue:i,next:null},Us===null){if(Qo===null)throw Error(t(308));Us=n,Qo.dependencies={lanes:0,firstContext:n}}else Us=Us.next=n;return i}var Zr=null;function sc(n){Zr===null?Zr=[n]:Zr.push(n)}function sp(n,i,a,u){var d=i.interleaved;return d===null?(a.next=a,sc(i)):(a.next=d.next,d.next=a),i.interleaved=a,ji(n,u)}function ji(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var Er=!1;function ac(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function ap(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Zi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function wr(n,i,a){var u=n.updateQueue;if(u===null)return null;if(u=u.shared,(Tt&2)!==0){var d=u.pending;return d===null?i.next=i:(i.next=d.next,d.next=i),u.pending=i,ji(n,a)}return d=u.interleaved,d===null?(i.next=i,sc(u)):(i.next=d.next,d.next=i),u.interleaved=i,ji(n,a)}function el(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var u=i.lanes;u&=n.pendingLanes,a|=u,i.lanes=a,wn(n,a)}}function op(n,i){var a=n.updateQueue,u=n.alternate;if(u!==null&&(u=u.updateQueue,a===u)){var d=null,m=null;if(a=a.firstBaseUpdate,a!==null){do{var b={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};m===null?d=m=b:m=m.next=b,a=a.next}while(a!==null);m===null?d=m=i:m=m.next=i}else d=m=i;a={baseState:u.baseState,firstBaseUpdate:d,lastBaseUpdate:m,shared:u.shared,effects:u.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function tl(n,i,a,u){var d=n.updateQueue;Er=!1;var m=d.firstBaseUpdate,b=d.lastBaseUpdate,k=d.shared.pending;if(k!==null){d.shared.pending=null;var W=k,de=W.next;W.next=null,b===null?m=de:b.next=de,b=W;var Me=n.alternate;Me!==null&&(Me=Me.updateQueue,k=Me.lastBaseUpdate,k!==b&&(k===null?Me.firstBaseUpdate=de:k.next=de,Me.lastBaseUpdate=W))}if(m!==null){var Ee=d.baseState;b=0,Me=de=W=null,k=m;do{var Se=k.lane,Ve=k.eventTime;if((u&Se)===Se){Me!==null&&(Me=Me.next={eventTime:Ve,lane:0,tag:k.tag,payload:k.payload,callback:k.callback,next:null});e:{var Ye=n,$e=k;switch(Se=i,Ve=a,$e.tag){case 1:if(Ye=$e.payload,typeof Ye=="function"){Ee=Ye.call(Ve,Ee,Se);break e}Ee=Ye;break e;case 3:Ye.flags=Ye.flags&-65537|128;case 0:if(Ye=$e.payload,Se=typeof Ye=="function"?Ye.call(Ve,Ee,Se):Ye,Se==null)break e;Ee=Z({},Ee,Se);break e;case 2:Er=!0}}k.callback!==null&&k.lane!==0&&(n.flags|=64,Se=d.effects,Se===null?d.effects=[k]:Se.push(k))}else Ve={eventTime:Ve,lane:Se,tag:k.tag,payload:k.payload,callback:k.callback,next:null},Me===null?(de=Me=Ve,W=Ee):Me=Me.next=Ve,b|=Se;if(k=k.next,k===null){if(k=d.shared.pending,k===null)break;Se=k,k=Se.next,Se.next=null,d.lastBaseUpdate=Se,d.shared.pending=null}}while(!0);if(Me===null&&(W=Ee),d.baseState=W,d.firstBaseUpdate=de,d.lastBaseUpdate=Me,i=d.shared.interleaved,i!==null){d=i;do b|=d.lane,d=d.next;while(d!==i)}else m===null&&(d.shared.lanes=0);es|=b,n.lanes=b,n.memoizedState=Ee}}function lp(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var u=n[i],d=u.callback;if(d!==null){if(u.callback=null,u=a,typeof d!="function")throw Error(t(191,d));d.call(u)}}}var za={},Ii=yr(za),Ha=yr(za),Va=yr(za);function Jr(n){if(n===za)throw Error(t(174));return n}function oc(n,i){switch(Ht(Va,i),Ht(Ha,n),Ht(Ii,za),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:E(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=E(i,n)}Gt(Ii),Ht(Ii,i)}function Os(){Gt(Ii),Gt(Ha),Gt(Va)}function up(n){Jr(Va.current);var i=Jr(Ii.current),a=E(i,n.type);i!==a&&(Ht(Ha,n),Ht(Ii,a))}function lc(n){Ha.current===n&&(Gt(Ii),Gt(Ha))}var Kt=yr(0);function nl(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var uc=[];function cc(){for(var n=0;n<uc.length;n++)uc[n]._workInProgressVersionPrimary=null;uc.length=0}var il=R.ReactCurrentDispatcher,fc=R.ReactCurrentBatchConfig,Qr=0,jt=null,ln=null,pn=null,rl=!1,Ga=!1,Wa=0,G_=0;function bn(){throw Error(t(321))}function dc(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!vi(n[a],i[a]))return!1;return!0}function hc(n,i,a,u,d,m){if(Qr=m,jt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,il.current=n===null||n.memoizedState===null?q_:$_,n=a(u,d),Ga){m=0;do{if(Ga=!1,Wa=0,25<=m)throw Error(t(301));m+=1,pn=ln=null,i.updateQueue=null,il.current=K_,n=a(u,d)}while(Ga)}if(il.current=ol,i=ln!==null&&ln.next!==null,Qr=0,pn=ln=jt=null,rl=!1,i)throw Error(t(300));return n}function pc(){var n=Wa!==0;return Wa=0,n}function Di(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return pn===null?jt.memoizedState=pn=n:pn=pn.next=n,pn}function oi(){if(ln===null){var n=jt.alternate;n=n!==null?n.memoizedState:null}else n=ln.next;var i=pn===null?jt.memoizedState:pn.next;if(i!==null)pn=i,ln=n;else{if(n===null)throw Error(t(310));ln=n,n={memoizedState:ln.memoizedState,baseState:ln.baseState,baseQueue:ln.baseQueue,queue:ln.queue,next:null},pn===null?jt.memoizedState=pn=n:pn=pn.next=n}return pn}function Xa(n,i){return typeof i=="function"?i(n):i}function mc(n){var i=oi(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var u=ln,d=u.baseQueue,m=a.pending;if(m!==null){if(d!==null){var b=d.next;d.next=m.next,m.next=b}u.baseQueue=d=m,a.pending=null}if(d!==null){m=d.next,u=u.baseState;var k=b=null,W=null,de=m;do{var Me=de.lane;if((Qr&Me)===Me)W!==null&&(W=W.next={lane:0,action:de.action,hasEagerState:de.hasEagerState,eagerState:de.eagerState,next:null}),u=de.hasEagerState?de.eagerState:n(u,de.action);else{var Ee={lane:Me,action:de.action,hasEagerState:de.hasEagerState,eagerState:de.eagerState,next:null};W===null?(k=W=Ee,b=u):W=W.next=Ee,jt.lanes|=Me,es|=Me}de=de.next}while(de!==null&&de!==m);W===null?b=u:W.next=k,vi(u,i.memoizedState)||(Hn=!0),i.memoizedState=u,i.baseState=b,i.baseQueue=W,a.lastRenderedState=u}if(n=a.interleaved,n!==null){d=n;do m=d.lane,jt.lanes|=m,es|=m,d=d.next;while(d!==n)}else d===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function gc(n){var i=oi(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var u=a.dispatch,d=a.pending,m=i.memoizedState;if(d!==null){a.pending=null;var b=d=d.next;do m=n(m,b.action),b=b.next;while(b!==d);vi(m,i.memoizedState)||(Hn=!0),i.memoizedState=m,i.baseQueue===null&&(i.baseState=m),a.lastRenderedState=m}return[m,u]}function cp(){}function fp(n,i){var a=jt,u=oi(),d=i(),m=!vi(u.memoizedState,d);if(m&&(u.memoizedState=d,Hn=!0),u=u.queue,_c(pp.bind(null,a,u,n),[n]),u.getSnapshot!==i||m||pn!==null&&pn.memoizedState.tag&1){if(a.flags|=2048,Ya(9,hp.bind(null,a,u,d,i),void 0,null),mn===null)throw Error(t(349));(Qr&30)!==0||dp(a,i,d)}return d}function dp(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=jt.updateQueue,i===null?(i={lastEffect:null,stores:null},jt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function hp(n,i,a,u){i.value=a,i.getSnapshot=u,mp(i)&&gp(n)}function pp(n,i,a){return a(function(){mp(i)&&gp(n)})}function mp(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!vi(n,a)}catch{return!0}}function gp(n){var i=ji(n,1);i!==null&&Ei(i,n,1,-1)}function _p(n){var i=Di();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Xa,lastRenderedState:n},i.queue=n,n=n.dispatch=Y_.bind(null,jt,n),[i.memoizedState,n]}function Ya(n,i,a,u){return n={tag:n,create:i,destroy:a,deps:u,next:null},i=jt.updateQueue,i===null?(i={lastEffect:null,stores:null},jt.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(u=a.next,a.next=n,n.next=u,i.lastEffect=n)),n}function vp(){return oi().memoizedState}function sl(n,i,a,u){var d=Di();jt.flags|=n,d.memoizedState=Ya(1|i,a,void 0,u===void 0?null:u)}function al(n,i,a,u){var d=oi();u=u===void 0?null:u;var m=void 0;if(ln!==null){var b=ln.memoizedState;if(m=b.destroy,u!==null&&dc(u,b.deps)){d.memoizedState=Ya(i,a,m,u);return}}jt.flags|=n,d.memoizedState=Ya(1|i,a,m,u)}function xp(n,i){return sl(8390656,8,n,i)}function _c(n,i){return al(2048,8,n,i)}function yp(n,i){return al(4,2,n,i)}function Sp(n,i){return al(4,4,n,i)}function Mp(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Ep(n,i,a){return a=a!=null?a.concat([n]):null,al(4,4,Mp.bind(null,i,n),a)}function vc(){}function wp(n,i){var a=oi();i=i===void 0?null:i;var u=a.memoizedState;return u!==null&&i!==null&&dc(i,u[1])?u[0]:(a.memoizedState=[n,i],n)}function Tp(n,i){var a=oi();i=i===void 0?null:i;var u=a.memoizedState;return u!==null&&i!==null&&dc(i,u[1])?u[0]:(n=n(),a.memoizedState=[n,i],n)}function bp(n,i,a){return(Qr&21)===0?(n.baseState&&(n.baseState=!1,Hn=!0),n.memoizedState=a):(vi(a,i)||(a=on(),jt.lanes|=a,es|=a,n.baseState=!0),i)}function W_(n,i){var a=dt;dt=a!==0&&4>a?a:4,n(!0);var u=fc.transition;fc.transition={};try{n(!1),i()}finally{dt=a,fc.transition=u}}function Ap(){return oi().memoizedState}function X_(n,i,a){var u=Cr(n);if(a={lane:u,action:a,hasEagerState:!1,eagerState:null,next:null},Cp(n))Rp(i,a);else if(a=sp(n,i,a,u),a!==null){var d=Fn();Ei(a,n,u,d),Pp(a,i,u)}}function Y_(n,i,a){var u=Cr(n),d={lane:u,action:a,hasEagerState:!1,eagerState:null,next:null};if(Cp(n))Rp(i,d);else{var m=n.alternate;if(n.lanes===0&&(m===null||m.lanes===0)&&(m=i.lastRenderedReducer,m!==null))try{var b=i.lastRenderedState,k=m(b,a);if(d.hasEagerState=!0,d.eagerState=k,vi(k,b)){var W=i.interleaved;W===null?(d.next=d,sc(i)):(d.next=W.next,W.next=d),i.interleaved=d;return}}catch{}finally{}a=sp(n,i,d,u),a!==null&&(d=Fn(),Ei(a,n,u,d),Pp(a,i,u))}}function Cp(n){var i=n.alternate;return n===jt||i!==null&&i===jt}function Rp(n,i){Ga=rl=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function Pp(n,i,a){if((a&4194240)!==0){var u=i.lanes;u&=n.pendingLanes,a|=u,i.lanes=a,wn(n,a)}}var ol={readContext:ai,useCallback:bn,useContext:bn,useEffect:bn,useImperativeHandle:bn,useInsertionEffect:bn,useLayoutEffect:bn,useMemo:bn,useReducer:bn,useRef:bn,useState:bn,useDebugValue:bn,useDeferredValue:bn,useTransition:bn,useMutableSource:bn,useSyncExternalStore:bn,useId:bn,unstable_isNewReconciler:!1},q_={readContext:ai,useCallback:function(n,i){return Di().memoizedState=[n,i===void 0?null:i],n},useContext:ai,useEffect:xp,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,sl(4194308,4,Mp.bind(null,i,n),a)},useLayoutEffect:function(n,i){return sl(4194308,4,n,i)},useInsertionEffect:function(n,i){return sl(4,2,n,i)},useMemo:function(n,i){var a=Di();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var u=Di();return i=a!==void 0?a(i):i,u.memoizedState=u.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},u.queue=n,n=n.dispatch=X_.bind(null,jt,n),[u.memoizedState,n]},useRef:function(n){var i=Di();return n={current:n},i.memoizedState=n},useState:_p,useDebugValue:vc,useDeferredValue:function(n){return Di().memoizedState=n},useTransition:function(){var n=_p(!1),i=n[0];return n=W_.bind(null,n[1]),Di().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var u=jt,d=Di();if(qt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),mn===null)throw Error(t(349));(Qr&30)!==0||dp(u,i,a)}d.memoizedState=a;var m={value:a,getSnapshot:i};return d.queue=m,xp(pp.bind(null,u,m,n),[n]),u.flags|=2048,Ya(9,hp.bind(null,u,m,a,i),void 0,null),a},useId:function(){var n=Di(),i=mn.identifierPrefix;if(qt){var a=Ki,u=$i;a=(u&~(1<<32-De(u)-1)).toString(32)+a,i=":"+i+"R"+a,a=Wa++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=G_++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},$_={readContext:ai,useCallback:wp,useContext:ai,useEffect:_c,useImperativeHandle:Ep,useInsertionEffect:yp,useLayoutEffect:Sp,useMemo:Tp,useReducer:mc,useRef:vp,useState:function(){return mc(Xa)},useDebugValue:vc,useDeferredValue:function(n){var i=oi();return bp(i,ln.memoizedState,n)},useTransition:function(){var n=mc(Xa)[0],i=oi().memoizedState;return[n,i]},useMutableSource:cp,useSyncExternalStore:fp,useId:Ap,unstable_isNewReconciler:!1},K_={readContext:ai,useCallback:wp,useContext:ai,useEffect:_c,useImperativeHandle:Ep,useInsertionEffect:yp,useLayoutEffect:Sp,useMemo:Tp,useReducer:gc,useRef:vp,useState:function(){return gc(Xa)},useDebugValue:vc,useDeferredValue:function(n){var i=oi();return ln===null?i.memoizedState=n:bp(i,ln.memoizedState,n)},useTransition:function(){var n=gc(Xa)[0],i=oi().memoizedState;return[n,i]},useMutableSource:cp,useSyncExternalStore:fp,useId:Ap,unstable_isNewReconciler:!1};function yi(n,i){if(n&&n.defaultProps){i=Z({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function xc(n,i,a,u){i=n.memoizedState,a=a(u,i),a=a==null?i:Z({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var ll={isMounted:function(n){return(n=n._reactInternals)?Dn(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var u=Fn(),d=Cr(n),m=Zi(u,d);m.payload=i,a!=null&&(m.callback=a),i=wr(n,m,d),i!==null&&(Ei(i,n,d,u),el(i,n,d))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var u=Fn(),d=Cr(n),m=Zi(u,d);m.tag=1,m.payload=i,a!=null&&(m.callback=a),i=wr(n,m,d),i!==null&&(Ei(i,n,d,u),el(i,n,d))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Fn(),u=Cr(n),d=Zi(a,u);d.tag=2,i!=null&&(d.callback=i),i=wr(n,d,u),i!==null&&(Ei(i,n,u,a),el(i,n,u))}};function Lp(n,i,a,u,d,m,b){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(u,m,b):i.prototype&&i.prototype.isPureReactComponent?!Na(a,u)||!Na(d,m):!0}function Np(n,i,a){var u=!1,d=Sr,m=i.contextType;return typeof m=="object"&&m!==null?m=ai(m):(d=zn(i)?$r:Tn.current,u=i.contextTypes,m=(u=u!=null)?Ps(n,d):Sr),i=new i(a,m),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=ll,n.stateNode=i,i._reactInternals=n,u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=d,n.__reactInternalMemoizedMaskedChildContext=m),i}function Ip(n,i,a,u){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,u),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,u),i.state!==n&&ll.enqueueReplaceState(i,i.state,null)}function yc(n,i,a,u){var d=n.stateNode;d.props=a,d.state=n.memoizedState,d.refs={},ac(n);var m=i.contextType;typeof m=="object"&&m!==null?d.context=ai(m):(m=zn(i)?$r:Tn.current,d.context=Ps(n,m)),d.state=n.memoizedState,m=i.getDerivedStateFromProps,typeof m=="function"&&(xc(n,i,m,a),d.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(i=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),i!==d.state&&ll.enqueueReplaceState(d,d.state,null),tl(n,a,d,u),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308)}function ks(n,i){try{var a="",u=i;do a+=Fe(u),u=u.return;while(u);var d=a}catch(m){d=`
Error generating stack: `+m.message+`
`+m.stack}return{value:n,source:i,stack:d,digest:null}}function Sc(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function Mc(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var j_=typeof WeakMap=="function"?WeakMap:Map;function Dp(n,i,a){a=Zi(-1,a),a.tag=3,a.payload={element:null};var u=i.value;return a.callback=function(){ml||(ml=!0,Oc=u),Mc(n,i)},a}function Up(n,i,a){a=Zi(-1,a),a.tag=3;var u=n.type.getDerivedStateFromError;if(typeof u=="function"){var d=i.value;a.payload=function(){return u(d)},a.callback=function(){Mc(n,i)}}var m=n.stateNode;return m!==null&&typeof m.componentDidCatch=="function"&&(a.callback=function(){Mc(n,i),typeof u!="function"&&(br===null?br=new Set([this]):br.add(this));var b=i.stack;this.componentDidCatch(i.value,{componentStack:b!==null?b:""})}),a}function Fp(n,i,a){var u=n.pingCache;if(u===null){u=n.pingCache=new j_;var d=new Set;u.set(i,d)}else d=u.get(i),d===void 0&&(d=new Set,u.set(i,d));d.has(a)||(d.add(a),n=cv.bind(null,n,i,a),i.then(n,n))}function Op(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function kp(n,i,a,u,d){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Zi(-1,1),i.tag=2,wr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=d,n)}var Z_=R.ReactCurrentOwner,Hn=!1;function Un(n,i,a,u){i.child=n===null?rp(i,null,a,u):Ds(i,n.child,a,u)}function Bp(n,i,a,u,d){a=a.render;var m=i.ref;return Fs(i,d),u=hc(n,i,a,u,m,d),a=pc(),n!==null&&!Hn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,Ji(n,i,d)):(qt&&a&&ju(i),i.flags|=1,Un(n,i,u,d),i.child)}function zp(n,i,a,u,d){if(n===null){var m=a.type;return typeof m=="function"&&!Wc(m)&&m.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=m,Hp(n,i,m,u,d)):(n=Sl(a.type,null,u,i,i.mode,d),n.ref=i.ref,n.return=i,i.child=n)}if(m=n.child,(n.lanes&d)===0){var b=m.memoizedProps;if(a=a.compare,a=a!==null?a:Na,a(b,u)&&n.ref===i.ref)return Ji(n,i,d)}return i.flags|=1,n=Pr(m,u),n.ref=i.ref,n.return=i,i.child=n}function Hp(n,i,a,u,d){if(n!==null){var m=n.memoizedProps;if(Na(m,u)&&n.ref===i.ref)if(Hn=!1,i.pendingProps=u=m,(n.lanes&d)!==0)(n.flags&131072)!==0&&(Hn=!0);else return i.lanes=n.lanes,Ji(n,i,d)}return Ec(n,i,a,u,d)}function Vp(n,i,a){var u=i.pendingProps,d=u.children,m=n!==null?n.memoizedState:null;if(u.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ht(zs,jn),jn|=a;else{if((a&1073741824)===0)return n=m!==null?m.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Ht(zs,jn),jn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},u=m!==null?m.baseLanes:a,Ht(zs,jn),jn|=u}else m!==null?(u=m.baseLanes|a,i.memoizedState=null):u=a,Ht(zs,jn),jn|=u;return Un(n,i,d,a),i.child}function Gp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function Ec(n,i,a,u,d){var m=zn(a)?$r:Tn.current;return m=Ps(i,m),Fs(i,d),a=hc(n,i,a,u,m,d),u=pc(),n!==null&&!Hn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,Ji(n,i,d)):(qt&&u&&ju(i),i.flags|=1,Un(n,i,a,d),i.child)}function Wp(n,i,a,u,d){if(zn(a)){var m=!0;Yo(i)}else m=!1;if(Fs(i,d),i.stateNode===null)cl(n,i),Np(i,a,u),yc(i,a,u,d),u=!0;else if(n===null){var b=i.stateNode,k=i.memoizedProps;b.props=k;var W=b.context,de=a.contextType;typeof de=="object"&&de!==null?de=ai(de):(de=zn(a)?$r:Tn.current,de=Ps(i,de));var Me=a.getDerivedStateFromProps,Ee=typeof Me=="function"||typeof b.getSnapshotBeforeUpdate=="function";Ee||typeof b.UNSAFE_componentWillReceiveProps!="function"&&typeof b.componentWillReceiveProps!="function"||(k!==u||W!==de)&&Ip(i,b,u,de),Er=!1;var Se=i.memoizedState;b.state=Se,tl(i,u,b,d),W=i.memoizedState,k!==u||Se!==W||Bn.current||Er?(typeof Me=="function"&&(xc(i,a,Me,u),W=i.memoizedState),(k=Er||Lp(i,a,k,u,Se,W,de))?(Ee||typeof b.UNSAFE_componentWillMount!="function"&&typeof b.componentWillMount!="function"||(typeof b.componentWillMount=="function"&&b.componentWillMount(),typeof b.UNSAFE_componentWillMount=="function"&&b.UNSAFE_componentWillMount()),typeof b.componentDidMount=="function"&&(i.flags|=4194308)):(typeof b.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=u,i.memoizedState=W),b.props=u,b.state=W,b.context=de,u=k):(typeof b.componentDidMount=="function"&&(i.flags|=4194308),u=!1)}else{b=i.stateNode,ap(n,i),k=i.memoizedProps,de=i.type===i.elementType?k:yi(i.type,k),b.props=de,Ee=i.pendingProps,Se=b.context,W=a.contextType,typeof W=="object"&&W!==null?W=ai(W):(W=zn(a)?$r:Tn.current,W=Ps(i,W));var Ve=a.getDerivedStateFromProps;(Me=typeof Ve=="function"||typeof b.getSnapshotBeforeUpdate=="function")||typeof b.UNSAFE_componentWillReceiveProps!="function"&&typeof b.componentWillReceiveProps!="function"||(k!==Ee||Se!==W)&&Ip(i,b,u,W),Er=!1,Se=i.memoizedState,b.state=Se,tl(i,u,b,d);var Ye=i.memoizedState;k!==Ee||Se!==Ye||Bn.current||Er?(typeof Ve=="function"&&(xc(i,a,Ve,u),Ye=i.memoizedState),(de=Er||Lp(i,a,de,u,Se,Ye,W)||!1)?(Me||typeof b.UNSAFE_componentWillUpdate!="function"&&typeof b.componentWillUpdate!="function"||(typeof b.componentWillUpdate=="function"&&b.componentWillUpdate(u,Ye,W),typeof b.UNSAFE_componentWillUpdate=="function"&&b.UNSAFE_componentWillUpdate(u,Ye,W)),typeof b.componentDidUpdate=="function"&&(i.flags|=4),typeof b.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof b.componentDidUpdate!="function"||k===n.memoizedProps&&Se===n.memoizedState||(i.flags|=4),typeof b.getSnapshotBeforeUpdate!="function"||k===n.memoizedProps&&Se===n.memoizedState||(i.flags|=1024),i.memoizedProps=u,i.memoizedState=Ye),b.props=u,b.state=Ye,b.context=W,u=de):(typeof b.componentDidUpdate!="function"||k===n.memoizedProps&&Se===n.memoizedState||(i.flags|=4),typeof b.getSnapshotBeforeUpdate!="function"||k===n.memoizedProps&&Se===n.memoizedState||(i.flags|=1024),u=!1)}return wc(n,i,a,u,m,d)}function wc(n,i,a,u,d,m){Gp(n,i);var b=(i.flags&128)!==0;if(!u&&!b)return d&&Kh(i,a,!1),Ji(n,i,m);u=i.stateNode,Z_.current=i;var k=b&&typeof a.getDerivedStateFromError!="function"?null:u.render();return i.flags|=1,n!==null&&b?(i.child=Ds(i,n.child,null,m),i.child=Ds(i,null,k,m)):Un(n,i,k,m),i.memoizedState=u.state,d&&Kh(i,a,!0),i.child}function Xp(n){var i=n.stateNode;i.pendingContext?qh(n,i.pendingContext,i.pendingContext!==i.context):i.context&&qh(n,i.context,!1),oc(n,i.containerInfo)}function Yp(n,i,a,u,d){return Is(),ec(d),i.flags|=256,Un(n,i,a,u),i.child}var Tc={dehydrated:null,treeContext:null,retryLane:0};function bc(n){return{baseLanes:n,cachePool:null,transitions:null}}function qp(n,i,a){var u=i.pendingProps,d=Kt.current,m=!1,b=(i.flags&128)!==0,k;if((k=b)||(k=n!==null&&n.memoizedState===null?!1:(d&2)!==0),k?(m=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(d|=1),Ht(Kt,d&1),n===null)return Qu(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(b=u.children,n=u.fallback,m?(u=i.mode,m=i.child,b={mode:"hidden",children:b},(u&1)===0&&m!==null?(m.childLanes=0,m.pendingProps=b):m=Ml(b,u,0,null),n=rs(n,u,a,null),m.return=i,n.return=i,m.sibling=n,i.child=m,i.child.memoizedState=bc(a),i.memoizedState=Tc,n):Ac(i,b));if(d=n.memoizedState,d!==null&&(k=d.dehydrated,k!==null))return J_(n,i,b,u,k,d,a);if(m){m=u.fallback,b=i.mode,d=n.child,k=d.sibling;var W={mode:"hidden",children:u.children};return(b&1)===0&&i.child!==d?(u=i.child,u.childLanes=0,u.pendingProps=W,i.deletions=null):(u=Pr(d,W),u.subtreeFlags=d.subtreeFlags&14680064),k!==null?m=Pr(k,m):(m=rs(m,b,a,null),m.flags|=2),m.return=i,u.return=i,u.sibling=m,i.child=u,u=m,m=i.child,b=n.child.memoizedState,b=b===null?bc(a):{baseLanes:b.baseLanes|a,cachePool:null,transitions:b.transitions},m.memoizedState=b,m.childLanes=n.childLanes&~a,i.memoizedState=Tc,u}return m=n.child,n=m.sibling,u=Pr(m,{mode:"visible",children:u.children}),(i.mode&1)===0&&(u.lanes=a),u.return=i,u.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=u,i.memoizedState=null,u}function Ac(n,i){return i=Ml({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function ul(n,i,a,u){return u!==null&&ec(u),Ds(i,n.child,null,a),n=Ac(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function J_(n,i,a,u,d,m,b){if(a)return i.flags&256?(i.flags&=-257,u=Sc(Error(t(422))),ul(n,i,b,u)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(m=u.fallback,d=i.mode,u=Ml({mode:"visible",children:u.children},d,0,null),m=rs(m,d,b,null),m.flags|=2,u.return=i,m.return=i,u.sibling=m,i.child=u,(i.mode&1)!==0&&Ds(i,n.child,null,b),i.child.memoizedState=bc(b),i.memoizedState=Tc,m);if((i.mode&1)===0)return ul(n,i,b,null);if(d.data==="$!"){if(u=d.nextSibling&&d.nextSibling.dataset,u)var k=u.dgst;return u=k,m=Error(t(419)),u=Sc(m,u,void 0),ul(n,i,b,u)}if(k=(b&n.childLanes)!==0,Hn||k){if(u=mn,u!==null){switch(b&-b){case 4:d=2;break;case 16:d=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:d=32;break;case 536870912:d=268435456;break;default:d=0}d=(d&(u.suspendedLanes|b))!==0?0:d,d!==0&&d!==m.retryLane&&(m.retryLane=d,ji(n,d),Ei(u,n,d,-1))}return Gc(),u=Sc(Error(t(421))),ul(n,i,b,u)}return d.data==="$?"?(i.flags|=128,i.child=n.child,i=fv.bind(null,n),d._reactRetry=i,null):(n=m.treeContext,Kn=xr(d.nextSibling),$n=i,qt=!0,xi=null,n!==null&&(ri[si++]=$i,ri[si++]=Ki,ri[si++]=Kr,$i=n.id,Ki=n.overflow,Kr=i),i=Ac(i,u.children),i.flags|=4096,i)}function $p(n,i,a){n.lanes|=i;var u=n.alternate;u!==null&&(u.lanes|=i),rc(n.return,i,a)}function Cc(n,i,a,u,d){var m=n.memoizedState;m===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:u,tail:a,tailMode:d}:(m.isBackwards=i,m.rendering=null,m.renderingStartTime=0,m.last=u,m.tail=a,m.tailMode=d)}function Kp(n,i,a){var u=i.pendingProps,d=u.revealOrder,m=u.tail;if(Un(n,i,u.children,a),u=Kt.current,(u&2)!==0)u=u&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&$p(n,a,i);else if(n.tag===19)$p(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}u&=1}if(Ht(Kt,u),(i.mode&1)===0)i.memoizedState=null;else switch(d){case"forwards":for(a=i.child,d=null;a!==null;)n=a.alternate,n!==null&&nl(n)===null&&(d=a),a=a.sibling;a=d,a===null?(d=i.child,i.child=null):(d=a.sibling,a.sibling=null),Cc(i,!1,d,a,m);break;case"backwards":for(a=null,d=i.child,i.child=null;d!==null;){if(n=d.alternate,n!==null&&nl(n)===null){i.child=d;break}n=d.sibling,d.sibling=a,a=d,d=n}Cc(i,!0,a,null,m);break;case"together":Cc(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function cl(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Ji(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),es|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=Pr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=Pr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function Q_(n,i,a){switch(i.tag){case 3:Xp(i),Is();break;case 5:up(i);break;case 1:zn(i.type)&&Yo(i);break;case 4:oc(i,i.stateNode.containerInfo);break;case 10:var u=i.type._context,d=i.memoizedProps.value;Ht(Jo,u._currentValue),u._currentValue=d;break;case 13:if(u=i.memoizedState,u!==null)return u.dehydrated!==null?(Ht(Kt,Kt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?qp(n,i,a):(Ht(Kt,Kt.current&1),n=Ji(n,i,a),n!==null?n.sibling:null);Ht(Kt,Kt.current&1);break;case 19:if(u=(a&i.childLanes)!==0,(n.flags&128)!==0){if(u)return Kp(n,i,a);i.flags|=128}if(d=i.memoizedState,d!==null&&(d.rendering=null,d.tail=null,d.lastEffect=null),Ht(Kt,Kt.current),u)break;return null;case 22:case 23:return i.lanes=0,Vp(n,i,a)}return Ji(n,i,a)}var jp,Rc,Zp,Jp;jp=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Rc=function(){},Zp=function(n,i,a,u){var d=n.memoizedProps;if(d!==u){n=i.stateNode,Jr(Ii.current);var m=null;switch(a){case"input":d=lt(n,d),u=lt(n,u),m=[];break;case"select":d=Z({},d,{value:void 0}),u=Z({},u,{value:void 0}),m=[];break;case"textarea":d=Xt(n,d),u=Xt(n,u),m=[];break;default:typeof d.onClick!="function"&&typeof u.onClick=="function"&&(n.onclick=Go)}Ke(a,u);var b;a=null;for(de in d)if(!u.hasOwnProperty(de)&&d.hasOwnProperty(de)&&d[de]!=null)if(de==="style"){var k=d[de];for(b in k)k.hasOwnProperty(b)&&(a||(a={}),a[b]="")}else de!=="dangerouslySetInnerHTML"&&de!=="children"&&de!=="suppressContentEditableWarning"&&de!=="suppressHydrationWarning"&&de!=="autoFocus"&&(o.hasOwnProperty(de)?m||(m=[]):(m=m||[]).push(de,null));for(de in u){var W=u[de];if(k=d?.[de],u.hasOwnProperty(de)&&W!==k&&(W!=null||k!=null))if(de==="style")if(k){for(b in k)!k.hasOwnProperty(b)||W&&W.hasOwnProperty(b)||(a||(a={}),a[b]="");for(b in W)W.hasOwnProperty(b)&&k[b]!==W[b]&&(a||(a={}),a[b]=W[b])}else a||(m||(m=[]),m.push(de,a)),a=W;else de==="dangerouslySetInnerHTML"?(W=W?W.__html:void 0,k=k?k.__html:void 0,W!=null&&k!==W&&(m=m||[]).push(de,W)):de==="children"?typeof W!="string"&&typeof W!="number"||(m=m||[]).push(de,""+W):de!=="suppressContentEditableWarning"&&de!=="suppressHydrationWarning"&&(o.hasOwnProperty(de)?(W!=null&&de==="onScroll"&&Vt("scroll",n),m||k===W||(m=[])):(m=m||[]).push(de,W))}a&&(m=m||[]).push("style",a);var de=m;(i.updateQueue=de)&&(i.flags|=4)}},Jp=function(n,i,a,u){a!==u&&(i.flags|=4)};function qa(n,i){if(!qt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var u=null;a!==null;)a.alternate!==null&&(u=a),a=a.sibling;u===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:u.sibling=null}}function An(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,u=0;if(i)for(var d=n.child;d!==null;)a|=d.lanes|d.childLanes,u|=d.subtreeFlags&14680064,u|=d.flags&14680064,d.return=n,d=d.sibling;else for(d=n.child;d!==null;)a|=d.lanes|d.childLanes,u|=d.subtreeFlags,u|=d.flags,d.return=n,d=d.sibling;return n.subtreeFlags|=u,n.childLanes=a,i}function ev(n,i,a){var u=i.pendingProps;switch(Zu(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return An(i),null;case 1:return zn(i.type)&&Xo(),An(i),null;case 3:return u=i.stateNode,Os(),Gt(Bn),Gt(Tn),cc(),u.pendingContext&&(u.context=u.pendingContext,u.pendingContext=null),(n===null||n.child===null)&&(jo(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,xi!==null&&(zc(xi),xi=null))),Rc(n,i),An(i),null;case 5:lc(i);var d=Jr(Va.current);if(a=i.type,n!==null&&i.stateNode!=null)Zp(n,i,a,u,d),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!u){if(i.stateNode===null)throw Error(t(166));return An(i),null}if(n=Jr(Ii.current),jo(i)){u=i.stateNode,a=i.type;var m=i.memoizedProps;switch(u[Ni]=i,u[Oa]=m,n=(i.mode&1)!==0,a){case"dialog":Vt("cancel",u),Vt("close",u);break;case"iframe":case"object":case"embed":Vt("load",u);break;case"video":case"audio":for(d=0;d<Da.length;d++)Vt(Da[d],u);break;case"source":Vt("error",u);break;case"img":case"image":case"link":Vt("error",u),Vt("load",u);break;case"details":Vt("toggle",u);break;case"input":mt(u,m),Vt("invalid",u);break;case"select":u._wrapperState={wasMultiple:!!m.multiple},Vt("invalid",u);break;case"textarea":Q(u,m),Vt("invalid",u)}Ke(a,m),d=null;for(var b in m)if(m.hasOwnProperty(b)){var k=m[b];b==="children"?typeof k=="string"?u.textContent!==k&&(m.suppressHydrationWarning!==!0&&Vo(u.textContent,k,n),d=["children",k]):typeof k=="number"&&u.textContent!==""+k&&(m.suppressHydrationWarning!==!0&&Vo(u.textContent,k,n),d=["children",""+k]):o.hasOwnProperty(b)&&k!=null&&b==="onScroll"&&Vt("scroll",u)}switch(a){case"input":we(u),Bt(u,m,!0);break;case"textarea":we(u),bt(u);break;case"select":case"option":break;default:typeof m.onClick=="function"&&(u.onclick=Go)}u=d,i.updateQueue=u,u!==null&&(i.flags|=4)}else{b=d.nodeType===9?d:d.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=O(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=b.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof u.is=="string"?n=b.createElement(a,{is:u.is}):(n=b.createElement(a),a==="select"&&(b=n,u.multiple?b.multiple=!0:u.size&&(b.size=u.size))):n=b.createElementNS(n,a),n[Ni]=i,n[Oa]=u,jp(n,i,!1,!1),i.stateNode=n;e:{switch(b=Ie(a,u),a){case"dialog":Vt("cancel",n),Vt("close",n),d=u;break;case"iframe":case"object":case"embed":Vt("load",n),d=u;break;case"video":case"audio":for(d=0;d<Da.length;d++)Vt(Da[d],n);d=u;break;case"source":Vt("error",n),d=u;break;case"img":case"image":case"link":Vt("error",n),Vt("load",n),d=u;break;case"details":Vt("toggle",n),d=u;break;case"input":mt(n,u),d=lt(n,u),Vt("invalid",n);break;case"option":d=u;break;case"select":n._wrapperState={wasMultiple:!!u.multiple},d=Z({},u,{value:void 0}),Vt("invalid",n);break;case"textarea":Q(n,u),d=Xt(n,u),Vt("invalid",n);break;default:d=u}Ke(a,d),k=d;for(m in k)if(k.hasOwnProperty(m)){var W=k[m];m==="style"?ve(n,W):m==="dangerouslySetInnerHTML"?(W=W?W.__html:void 0,W!=null&&ce(n,W)):m==="children"?typeof W=="string"?(a!=="textarea"||W!=="")&&me(n,W):typeof W=="number"&&me(n,""+W):m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&m!=="autoFocus"&&(o.hasOwnProperty(m)?W!=null&&m==="onScroll"&&Vt("scroll",n):W!=null&&B(n,m,W,b))}switch(a){case"input":we(n),Bt(n,u,!1);break;case"textarea":we(n),bt(n);break;case"option":u.value!=null&&n.setAttribute("value",""+K(u.value));break;case"select":n.multiple=!!u.multiple,m=u.value,m!=null?Nt(n,!!u.multiple,m,!1):u.defaultValue!=null&&Nt(n,!!u.multiple,u.defaultValue,!0);break;default:typeof d.onClick=="function"&&(n.onclick=Go)}switch(a){case"button":case"input":case"select":case"textarea":u=!!u.autoFocus;break e;case"img":u=!0;break e;default:u=!1}}u&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return An(i),null;case 6:if(n&&i.stateNode!=null)Jp(n,i,n.memoizedProps,u);else{if(typeof u!="string"&&i.stateNode===null)throw Error(t(166));if(a=Jr(Va.current),Jr(Ii.current),jo(i)){if(u=i.stateNode,a=i.memoizedProps,u[Ni]=i,(m=u.nodeValue!==a)&&(n=$n,n!==null))switch(n.tag){case 3:Vo(u.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Vo(u.nodeValue,a,(n.mode&1)!==0)}m&&(i.flags|=4)}else u=(a.nodeType===9?a:a.ownerDocument).createTextNode(u),u[Ni]=i,i.stateNode=u}return An(i),null;case 13:if(Gt(Kt),u=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(qt&&Kn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)tp(),Is(),i.flags|=98560,m=!1;else if(m=jo(i),u!==null&&u.dehydrated!==null){if(n===null){if(!m)throw Error(t(318));if(m=i.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(t(317));m[Ni]=i}else Is(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;An(i),m=!1}else xi!==null&&(zc(xi),xi=null),m=!0;if(!m)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(u=u!==null,u!==(n!==null&&n.memoizedState!==null)&&u&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Kt.current&1)!==0?un===0&&(un=3):Gc())),i.updateQueue!==null&&(i.flags|=4),An(i),null);case 4:return Os(),Rc(n,i),n===null&&Ua(i.stateNode.containerInfo),An(i),null;case 10:return ic(i.type._context),An(i),null;case 17:return zn(i.type)&&Xo(),An(i),null;case 19:if(Gt(Kt),m=i.memoizedState,m===null)return An(i),null;if(u=(i.flags&128)!==0,b=m.rendering,b===null)if(u)qa(m,!1);else{if(un!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(b=nl(n),b!==null){for(i.flags|=128,qa(m,!1),u=b.updateQueue,u!==null&&(i.updateQueue=u,i.flags|=4),i.subtreeFlags=0,u=a,a=i.child;a!==null;)m=a,n=u,m.flags&=14680066,b=m.alternate,b===null?(m.childLanes=0,m.lanes=n,m.child=null,m.subtreeFlags=0,m.memoizedProps=null,m.memoizedState=null,m.updateQueue=null,m.dependencies=null,m.stateNode=null):(m.childLanes=b.childLanes,m.lanes=b.lanes,m.child=b.child,m.subtreeFlags=0,m.deletions=null,m.memoizedProps=b.memoizedProps,m.memoizedState=b.memoizedState,m.updateQueue=b.updateQueue,m.type=b.type,n=b.dependencies,m.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Ht(Kt,Kt.current&1|2),i.child}n=n.sibling}m.tail!==null&&$t()>Hs&&(i.flags|=128,u=!0,qa(m,!1),i.lanes=4194304)}else{if(!u)if(n=nl(b),n!==null){if(i.flags|=128,u=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),qa(m,!0),m.tail===null&&m.tailMode==="hidden"&&!b.alternate&&!qt)return An(i),null}else 2*$t()-m.renderingStartTime>Hs&&a!==1073741824&&(i.flags|=128,u=!0,qa(m,!1),i.lanes=4194304);m.isBackwards?(b.sibling=i.child,i.child=b):(a=m.last,a!==null?a.sibling=b:i.child=b,m.last=b)}return m.tail!==null?(i=m.tail,m.rendering=i,m.tail=i.sibling,m.renderingStartTime=$t(),i.sibling=null,a=Kt.current,Ht(Kt,u?a&1|2:a&1),i):(An(i),null);case 22:case 23:return Vc(),u=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==u&&(i.flags|=8192),u&&(i.mode&1)!==0?(jn&1073741824)!==0&&(An(i),i.subtreeFlags&6&&(i.flags|=8192)):An(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function tv(n,i){switch(Zu(i),i.tag){case 1:return zn(i.type)&&Xo(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Os(),Gt(Bn),Gt(Tn),cc(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return lc(i),null;case 13:if(Gt(Kt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Is()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Gt(Kt),null;case 4:return Os(),null;case 10:return ic(i.type._context),null;case 22:case 23:return Vc(),null;case 24:return null;default:return null}}var fl=!1,Cn=!1,nv=typeof WeakSet=="function"?WeakSet:Set,We=null;function Bs(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(u){Qt(n,i,u)}else a.current=null}function Pc(n,i,a){try{a()}catch(u){Qt(n,i,u)}}var Qp=!1;function iv(n,i){if(Vu=Lo,n=Lh(),Du(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var u=a.getSelection&&a.getSelection();if(u&&u.rangeCount!==0){a=u.anchorNode;var d=u.anchorOffset,m=u.focusNode;u=u.focusOffset;try{a.nodeType,m.nodeType}catch{a=null;break e}var b=0,k=-1,W=-1,de=0,Me=0,Ee=n,Se=null;t:for(;;){for(var Ve;Ee!==a||d!==0&&Ee.nodeType!==3||(k=b+d),Ee!==m||u!==0&&Ee.nodeType!==3||(W=b+u),Ee.nodeType===3&&(b+=Ee.nodeValue.length),(Ve=Ee.firstChild)!==null;)Se=Ee,Ee=Ve;for(;;){if(Ee===n)break t;if(Se===a&&++de===d&&(k=b),Se===m&&++Me===u&&(W=b),(Ve=Ee.nextSibling)!==null)break;Ee=Se,Se=Ee.parentNode}Ee=Ve}a=k===-1||W===-1?null:{start:k,end:W}}else a=null}a=a||{start:0,end:0}}else a=null;for(Gu={focusedElem:n,selectionRange:a},Lo=!1,We=i;We!==null;)if(i=We,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,We=n;else for(;We!==null;){i=We;try{var Ye=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Ye!==null){var $e=Ye.memoizedProps,tn=Ye.memoizedState,oe=i.stateNode,ee=oe.getSnapshotBeforeUpdate(i.elementType===i.type?$e:yi(i.type,$e),tn);oe.__reactInternalSnapshotBeforeUpdate=ee}break;case 3:var ue=i.stateNode.containerInfo;ue.nodeType===1?ue.textContent="":ue.nodeType===9&&ue.documentElement&&ue.removeChild(ue.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ae){Qt(i,i.return,Ae)}if(n=i.sibling,n!==null){n.return=i.return,We=n;break}We=i.return}return Ye=Qp,Qp=!1,Ye}function $a(n,i,a){var u=i.updateQueue;if(u=u!==null?u.lastEffect:null,u!==null){var d=u=u.next;do{if((d.tag&n)===n){var m=d.destroy;d.destroy=void 0,m!==void 0&&Pc(i,a,m)}d=d.next}while(d!==u)}}function dl(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var u=a.create;a.destroy=u()}a=a.next}while(a!==i)}}function Lc(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function em(n){var i=n.alternate;i!==null&&(n.alternate=null,em(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Ni],delete i[Oa],delete i[qu],delete i[B_],delete i[z_])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function tm(n){return n.tag===5||n.tag===3||n.tag===4}function nm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||tm(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Nc(n,i,a){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=Go));else if(u!==4&&(n=n.child,n!==null))for(Nc(n,i,a),n=n.sibling;n!==null;)Nc(n,i,a),n=n.sibling}function Ic(n,i,a){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(u!==4&&(n=n.child,n!==null))for(Ic(n,i,a),n=n.sibling;n!==null;)Ic(n,i,a),n=n.sibling}var yn=null,Si=!1;function Tr(n,i,a){for(a=a.child;a!==null;)im(n,i,a),a=a.sibling}function im(n,i,a){if(re&&typeof re.onCommitFiberUnmount=="function")try{re.onCommitFiberUnmount(ae,a)}catch{}switch(a.tag){case 5:Cn||Bs(a,i);case 6:var u=yn,d=Si;yn=null,Tr(n,i,a),yn=u,Si=d,yn!==null&&(Si?(n=yn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):yn.removeChild(a.stateNode));break;case 18:yn!==null&&(Si?(n=yn,a=a.stateNode,n.nodeType===8?Yu(n.parentNode,a):n.nodeType===1&&Yu(n,a),ba(n)):Yu(yn,a.stateNode));break;case 4:u=yn,d=Si,yn=a.stateNode.containerInfo,Si=!0,Tr(n,i,a),yn=u,Si=d;break;case 0:case 11:case 14:case 15:if(!Cn&&(u=a.updateQueue,u!==null&&(u=u.lastEffect,u!==null))){d=u=u.next;do{var m=d,b=m.destroy;m=m.tag,b!==void 0&&((m&2)!==0||(m&4)!==0)&&Pc(a,i,b),d=d.next}while(d!==u)}Tr(n,i,a);break;case 1:if(!Cn&&(Bs(a,i),u=a.stateNode,typeof u.componentWillUnmount=="function"))try{u.props=a.memoizedProps,u.state=a.memoizedState,u.componentWillUnmount()}catch(k){Qt(a,i,k)}Tr(n,i,a);break;case 21:Tr(n,i,a);break;case 22:a.mode&1?(Cn=(u=Cn)||a.memoizedState!==null,Tr(n,i,a),Cn=u):Tr(n,i,a);break;default:Tr(n,i,a)}}function rm(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new nv),i.forEach(function(u){var d=dv.bind(null,n,u);a.has(u)||(a.add(u),u.then(d,d))})}}function Mi(n,i){var a=i.deletions;if(a!==null)for(var u=0;u<a.length;u++){var d=a[u];try{var m=n,b=i,k=b;e:for(;k!==null;){switch(k.tag){case 5:yn=k.stateNode,Si=!1;break e;case 3:yn=k.stateNode.containerInfo,Si=!0;break e;case 4:yn=k.stateNode.containerInfo,Si=!0;break e}k=k.return}if(yn===null)throw Error(t(160));im(m,b,d),yn=null,Si=!1;var W=d.alternate;W!==null&&(W.return=null),d.return=null}catch(de){Qt(d,i,de)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)sm(i,n),i=i.sibling}function sm(n,i){var a=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Mi(i,n),Ui(n),u&4){try{$a(3,n,n.return),dl(3,n)}catch($e){Qt(n,n.return,$e)}try{$a(5,n,n.return)}catch($e){Qt(n,n.return,$e)}}break;case 1:Mi(i,n),Ui(n),u&512&&a!==null&&Bs(a,a.return);break;case 5:if(Mi(i,n),Ui(n),u&512&&a!==null&&Bs(a,a.return),n.flags&32){var d=n.stateNode;try{me(d,"")}catch($e){Qt(n,n.return,$e)}}if(u&4&&(d=n.stateNode,d!=null)){var m=n.memoizedProps,b=a!==null?a.memoizedProps:m,k=n.type,W=n.updateQueue;if(n.updateQueue=null,W!==null)try{k==="input"&&m.type==="radio"&&m.name!=null&&Ut(d,m),Ie(k,b);var de=Ie(k,m);for(b=0;b<W.length;b+=2){var Me=W[b],Ee=W[b+1];Me==="style"?ve(d,Ee):Me==="dangerouslySetInnerHTML"?ce(d,Ee):Me==="children"?me(d,Ee):B(d,Me,Ee,de)}switch(k){case"input":ft(d,m);break;case"textarea":an(d,m);break;case"select":var Se=d._wrapperState.wasMultiple;d._wrapperState.wasMultiple=!!m.multiple;var Ve=m.value;Ve!=null?Nt(d,!!m.multiple,Ve,!1):Se!==!!m.multiple&&(m.defaultValue!=null?Nt(d,!!m.multiple,m.defaultValue,!0):Nt(d,!!m.multiple,m.multiple?[]:"",!1))}d[Oa]=m}catch($e){Qt(n,n.return,$e)}}break;case 6:if(Mi(i,n),Ui(n),u&4){if(n.stateNode===null)throw Error(t(162));d=n.stateNode,m=n.memoizedProps;try{d.nodeValue=m}catch($e){Qt(n,n.return,$e)}}break;case 3:if(Mi(i,n),Ui(n),u&4&&a!==null&&a.memoizedState.isDehydrated)try{ba(i.containerInfo)}catch($e){Qt(n,n.return,$e)}break;case 4:Mi(i,n),Ui(n);break;case 13:Mi(i,n),Ui(n),d=n.child,d.flags&8192&&(m=d.memoizedState!==null,d.stateNode.isHidden=m,!m||d.alternate!==null&&d.alternate.memoizedState!==null||(Fc=$t())),u&4&&rm(n);break;case 22:if(Me=a!==null&&a.memoizedState!==null,n.mode&1?(Cn=(de=Cn)||Me,Mi(i,n),Cn=de):Mi(i,n),Ui(n),u&8192){if(de=n.memoizedState!==null,(n.stateNode.isHidden=de)&&!Me&&(n.mode&1)!==0)for(We=n,Me=n.child;Me!==null;){for(Ee=We=Me;We!==null;){switch(Se=We,Ve=Se.child,Se.tag){case 0:case 11:case 14:case 15:$a(4,Se,Se.return);break;case 1:Bs(Se,Se.return);var Ye=Se.stateNode;if(typeof Ye.componentWillUnmount=="function"){u=Se,a=Se.return;try{i=u,Ye.props=i.memoizedProps,Ye.state=i.memoizedState,Ye.componentWillUnmount()}catch($e){Qt(u,a,$e)}}break;case 5:Bs(Se,Se.return);break;case 22:if(Se.memoizedState!==null){lm(Ee);continue}}Ve!==null?(Ve.return=Se,We=Ve):lm(Ee)}Me=Me.sibling}e:for(Me=null,Ee=n;;){if(Ee.tag===5){if(Me===null){Me=Ee;try{d=Ee.stateNode,de?(m=d.style,typeof m.setProperty=="function"?m.setProperty("display","none","important"):m.display="none"):(k=Ee.stateNode,W=Ee.memoizedProps.style,b=W!=null&&W.hasOwnProperty("display")?W.display:null,k.style.display=ge("display",b))}catch($e){Qt(n,n.return,$e)}}}else if(Ee.tag===6){if(Me===null)try{Ee.stateNode.nodeValue=de?"":Ee.memoizedProps}catch($e){Qt(n,n.return,$e)}}else if((Ee.tag!==22&&Ee.tag!==23||Ee.memoizedState===null||Ee===n)&&Ee.child!==null){Ee.child.return=Ee,Ee=Ee.child;continue}if(Ee===n)break e;for(;Ee.sibling===null;){if(Ee.return===null||Ee.return===n)break e;Me===Ee&&(Me=null),Ee=Ee.return}Me===Ee&&(Me=null),Ee.sibling.return=Ee.return,Ee=Ee.sibling}}break;case 19:Mi(i,n),Ui(n),u&4&&rm(n);break;case 21:break;default:Mi(i,n),Ui(n)}}function Ui(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(tm(a)){var u=a;break e}a=a.return}throw Error(t(160))}switch(u.tag){case 5:var d=u.stateNode;u.flags&32&&(me(d,""),u.flags&=-33);var m=nm(n);Ic(n,m,d);break;case 3:case 4:var b=u.stateNode.containerInfo,k=nm(n);Nc(n,k,b);break;default:throw Error(t(161))}}catch(W){Qt(n,n.return,W)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function rv(n,i,a){We=n,am(n)}function am(n,i,a){for(var u=(n.mode&1)!==0;We!==null;){var d=We,m=d.child;if(d.tag===22&&u){var b=d.memoizedState!==null||fl;if(!b){var k=d.alternate,W=k!==null&&k.memoizedState!==null||Cn;k=fl;var de=Cn;if(fl=b,(Cn=W)&&!de)for(We=d;We!==null;)b=We,W=b.child,b.tag===22&&b.memoizedState!==null?um(d):W!==null?(W.return=b,We=W):um(d);for(;m!==null;)We=m,am(m),m=m.sibling;We=d,fl=k,Cn=de}om(n)}else(d.subtreeFlags&8772)!==0&&m!==null?(m.return=d,We=m):om(n)}}function om(n){for(;We!==null;){var i=We;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Cn||dl(5,i);break;case 1:var u=i.stateNode;if(i.flags&4&&!Cn)if(a===null)u.componentDidMount();else{var d=i.elementType===i.type?a.memoizedProps:yi(i.type,a.memoizedProps);u.componentDidUpdate(d,a.memoizedState,u.__reactInternalSnapshotBeforeUpdate)}var m=i.updateQueue;m!==null&&lp(i,m,u);break;case 3:var b=i.updateQueue;if(b!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}lp(i,b,a)}break;case 5:var k=i.stateNode;if(a===null&&i.flags&4){a=k;var W=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":W.autoFocus&&a.focus();break;case"img":W.src&&(a.src=W.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var de=i.alternate;if(de!==null){var Me=de.memoizedState;if(Me!==null){var Ee=Me.dehydrated;Ee!==null&&ba(Ee)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Cn||i.flags&512&&Lc(i)}catch(Se){Qt(i,i.return,Se)}}if(i===n){We=null;break}if(a=i.sibling,a!==null){a.return=i.return,We=a;break}We=i.return}}function lm(n){for(;We!==null;){var i=We;if(i===n){We=null;break}var a=i.sibling;if(a!==null){a.return=i.return,We=a;break}We=i.return}}function um(n){for(;We!==null;){var i=We;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{dl(4,i)}catch(W){Qt(i,a,W)}break;case 1:var u=i.stateNode;if(typeof u.componentDidMount=="function"){var d=i.return;try{u.componentDidMount()}catch(W){Qt(i,d,W)}}var m=i.return;try{Lc(i)}catch(W){Qt(i,m,W)}break;case 5:var b=i.return;try{Lc(i)}catch(W){Qt(i,b,W)}}}catch(W){Qt(i,i.return,W)}if(i===n){We=null;break}var k=i.sibling;if(k!==null){k.return=i.return,We=k;break}We=i.return}}var sv=Math.ceil,hl=R.ReactCurrentDispatcher,Dc=R.ReactCurrentOwner,li=R.ReactCurrentBatchConfig,Tt=0,mn=null,rn=null,Sn=0,jn=0,zs=yr(0),un=0,Ka=null,es=0,pl=0,Uc=0,ja=null,Vn=null,Fc=0,Hs=1/0,Qi=null,ml=!1,Oc=null,br=null,gl=!1,Ar=null,_l=0,Za=0,kc=null,vl=-1,xl=0;function Fn(){return(Tt&6)!==0?$t():vl!==-1?vl:vl=$t()}function Cr(n){return(n.mode&1)===0?1:(Tt&2)!==0&&Sn!==0?Sn&-Sn:V_.transition!==null?(xl===0&&(xl=on()),xl):(n=dt,n!==0||(n=window.event,n=n===void 0?16:fh(n.type)),n)}function Ei(n,i,a,u){if(50<Za)throw Za=0,kc=null,Error(t(185));en(n,a,u),((Tt&2)===0||n!==mn)&&(n===mn&&((Tt&2)===0&&(pl|=a),un===4&&Rr(n,Sn)),Gn(n,u),a===1&&Tt===0&&(i.mode&1)===0&&(Hs=$t()+500,qo&&Mr()))}function Gn(n,i){var a=n.callbackNode;zt(n,i);var u=xt(n,n===mn?Sn:0);if(u===0)a!==null&&xa(a),n.callbackNode=null,n.callbackPriority=0;else if(i=u&-u,n.callbackPriority!==i){if(a!=null&&xa(a),i===1)n.tag===0?H_(fm.bind(null,n)):jh(fm.bind(null,n)),O_(function(){(Tt&6)===0&&Mr()}),a=null;else{switch(pi(u)){case 1:a=ya;break;case 4:a=Sa;break;case 16:a=A;break;case 536870912:a=fe;break;default:a=A}a=xm(a,cm.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function cm(n,i){if(vl=-1,xl=0,(Tt&6)!==0)throw Error(t(327));var a=n.callbackNode;if(Vs()&&n.callbackNode!==a)return null;var u=xt(n,n===mn?Sn:0);if(u===0)return null;if((u&30)!==0||(u&n.expiredLanes)!==0||i)i=yl(n,u);else{i=u;var d=Tt;Tt|=2;var m=hm();(mn!==n||Sn!==i)&&(Qi=null,Hs=$t()+500,ns(n,i));do try{lv();break}catch(k){dm(n,k)}while(!0);nc(),hl.current=m,Tt=d,rn!==null?i=0:(mn=null,Sn=0,i=un)}if(i!==0){if(i===2&&(d=Lt(n),d!==0&&(u=d,i=Bc(n,d))),i===1)throw a=Ka,ns(n,0),Rr(n,u),Gn(n,$t()),a;if(i===6)Rr(n,u);else{if(d=n.current.alternate,(u&30)===0&&!av(d)&&(i=yl(n,u),i===2&&(m=Lt(n),m!==0&&(u=m,i=Bc(n,m))),i===1))throw a=Ka,ns(n,0),Rr(n,u),Gn(n,$t()),a;switch(n.finishedWork=d,n.finishedLanes=u,i){case 0:case 1:throw Error(t(345));case 2:is(n,Vn,Qi);break;case 3:if(Rr(n,u),(u&130023424)===u&&(i=Fc+500-$t(),10<i)){if(xt(n,0)!==0)break;if(d=n.suspendedLanes,(d&u)!==u){Fn(),n.pingedLanes|=n.suspendedLanes&d;break}n.timeoutHandle=Xu(is.bind(null,n,Vn,Qi),i);break}is(n,Vn,Qi);break;case 4:if(Rr(n,u),(u&4194240)===u)break;for(i=n.eventTimes,d=-1;0<u;){var b=31-De(u);m=1<<b,b=i[b],b>d&&(d=b),u&=~m}if(u=d,u=$t()-u,u=(120>u?120:480>u?480:1080>u?1080:1920>u?1920:3e3>u?3e3:4320>u?4320:1960*sv(u/1960))-u,10<u){n.timeoutHandle=Xu(is.bind(null,n,Vn,Qi),u);break}is(n,Vn,Qi);break;case 5:is(n,Vn,Qi);break;default:throw Error(t(329))}}}return Gn(n,$t()),n.callbackNode===a?cm.bind(null,n):null}function Bc(n,i){var a=ja;return n.current.memoizedState.isDehydrated&&(ns(n,i).flags|=256),n=yl(n,i),n!==2&&(i=Vn,Vn=a,i!==null&&zc(i)),n}function zc(n){Vn===null?Vn=n:Vn.push.apply(Vn,n)}function av(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var u=0;u<a.length;u++){var d=a[u],m=d.getSnapshot;d=d.value;try{if(!vi(m(),d))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Rr(n,i){for(i&=~Uc,i&=~pl,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-De(i),u=1<<a;n[a]=-1,i&=~u}}function fm(n){if((Tt&6)!==0)throw Error(t(327));Vs();var i=xt(n,0);if((i&1)===0)return Gn(n,$t()),null;var a=yl(n,i);if(n.tag!==0&&a===2){var u=Lt(n);u!==0&&(i=u,a=Bc(n,u))}if(a===1)throw a=Ka,ns(n,0),Rr(n,i),Gn(n,$t()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,is(n,Vn,Qi),Gn(n,$t()),null}function Hc(n,i){var a=Tt;Tt|=1;try{return n(i)}finally{Tt=a,Tt===0&&(Hs=$t()+500,qo&&Mr())}}function ts(n){Ar!==null&&Ar.tag===0&&(Tt&6)===0&&Vs();var i=Tt;Tt|=1;var a=li.transition,u=dt;try{if(li.transition=null,dt=1,n)return n()}finally{dt=u,li.transition=a,Tt=i,(Tt&6)===0&&Mr()}}function Vc(){jn=zs.current,Gt(zs)}function ns(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,F_(a)),rn!==null)for(a=rn.return;a!==null;){var u=a;switch(Zu(u),u.tag){case 1:u=u.type.childContextTypes,u!=null&&Xo();break;case 3:Os(),Gt(Bn),Gt(Tn),cc();break;case 5:lc(u);break;case 4:Os();break;case 13:Gt(Kt);break;case 19:Gt(Kt);break;case 10:ic(u.type._context);break;case 22:case 23:Vc()}a=a.return}if(mn=n,rn=n=Pr(n.current,null),Sn=jn=i,un=0,Ka=null,Uc=pl=es=0,Vn=ja=null,Zr!==null){for(i=0;i<Zr.length;i++)if(a=Zr[i],u=a.interleaved,u!==null){a.interleaved=null;var d=u.next,m=a.pending;if(m!==null){var b=m.next;m.next=d,u.next=b}a.pending=u}Zr=null}return n}function dm(n,i){do{var a=rn;try{if(nc(),il.current=ol,rl){for(var u=jt.memoizedState;u!==null;){var d=u.queue;d!==null&&(d.pending=null),u=u.next}rl=!1}if(Qr=0,pn=ln=jt=null,Ga=!1,Wa=0,Dc.current=null,a===null||a.return===null){un=1,Ka=i,rn=null;break}e:{var m=n,b=a.return,k=a,W=i;if(i=Sn,k.flags|=32768,W!==null&&typeof W=="object"&&typeof W.then=="function"){var de=W,Me=k,Ee=Me.tag;if((Me.mode&1)===0&&(Ee===0||Ee===11||Ee===15)){var Se=Me.alternate;Se?(Me.updateQueue=Se.updateQueue,Me.memoizedState=Se.memoizedState,Me.lanes=Se.lanes):(Me.updateQueue=null,Me.memoizedState=null)}var Ve=Op(b);if(Ve!==null){Ve.flags&=-257,kp(Ve,b,k,m,i),Ve.mode&1&&Fp(m,de,i),i=Ve,W=de;var Ye=i.updateQueue;if(Ye===null){var $e=new Set;$e.add(W),i.updateQueue=$e}else Ye.add(W);break e}else{if((i&1)===0){Fp(m,de,i),Gc();break e}W=Error(t(426))}}else if(qt&&k.mode&1){var tn=Op(b);if(tn!==null){(tn.flags&65536)===0&&(tn.flags|=256),kp(tn,b,k,m,i),ec(ks(W,k));break e}}m=W=ks(W,k),un!==4&&(un=2),ja===null?ja=[m]:ja.push(m),m=b;do{switch(m.tag){case 3:m.flags|=65536,i&=-i,m.lanes|=i;var oe=Dp(m,W,i);op(m,oe);break e;case 1:k=W;var ee=m.type,ue=m.stateNode;if((m.flags&128)===0&&(typeof ee.getDerivedStateFromError=="function"||ue!==null&&typeof ue.componentDidCatch=="function"&&(br===null||!br.has(ue)))){m.flags|=65536,i&=-i,m.lanes|=i;var Ae=Up(m,k,i);op(m,Ae);break e}}m=m.return}while(m!==null)}mm(a)}catch(Qe){i=Qe,rn===a&&a!==null&&(rn=a=a.return);continue}break}while(!0)}function hm(){var n=hl.current;return hl.current=ol,n===null?ol:n}function Gc(){(un===0||un===3||un===2)&&(un=4),mn===null||(es&268435455)===0&&(pl&268435455)===0||Rr(mn,Sn)}function yl(n,i){var a=Tt;Tt|=2;var u=hm();(mn!==n||Sn!==i)&&(Qi=null,ns(n,i));do try{ov();break}catch(d){dm(n,d)}while(!0);if(nc(),Tt=a,hl.current=u,rn!==null)throw Error(t(261));return mn=null,Sn=0,un}function ov(){for(;rn!==null;)pm(rn)}function lv(){for(;rn!==null&&!Ro();)pm(rn)}function pm(n){var i=vm(n.alternate,n,jn);n.memoizedProps=n.pendingProps,i===null?mm(n):rn=i,Dc.current=null}function mm(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=ev(a,i,jn),a!==null){rn=a;return}}else{if(a=tv(a,i),a!==null){a.flags&=32767,rn=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{un=6,rn=null;return}}if(i=i.sibling,i!==null){rn=i;return}rn=i=n}while(i!==null);un===0&&(un=5)}function is(n,i,a){var u=dt,d=li.transition;try{li.transition=null,dt=1,uv(n,i,a,u)}finally{li.transition=d,dt=u}return null}function uv(n,i,a,u){do Vs();while(Ar!==null);if((Tt&6)!==0)throw Error(t(327));a=n.finishedWork;var d=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var m=a.lanes|a.childLanes;if(yt(n,m),n===mn&&(rn=mn=null,Sn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||gl||(gl=!0,xm(A,function(){return Vs(),null})),m=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||m){m=li.transition,li.transition=null;var b=dt;dt=1;var k=Tt;Tt|=4,Dc.current=null,iv(n,a),sm(a,n),R_(Gu),Lo=!!Vu,Gu=Vu=null,n.current=a,rv(a),Su(),Tt=k,dt=b,li.transition=m}else n.current=a;if(gl&&(gl=!1,Ar=n,_l=d),m=n.pendingLanes,m===0&&(br=null),Oe(a.stateNode),Gn(n,$t()),i!==null)for(u=n.onRecoverableError,a=0;a<i.length;a++)d=i[a],u(d.value,{componentStack:d.stack,digest:d.digest});if(ml)throw ml=!1,n=Oc,Oc=null,n;return(_l&1)!==0&&n.tag!==0&&Vs(),m=n.pendingLanes,(m&1)!==0?n===kc?Za++:(Za=0,kc=n):Za=0,Mr(),null}function Vs(){if(Ar!==null){var n=pi(_l),i=li.transition,a=dt;try{if(li.transition=null,dt=16>n?16:n,Ar===null)var u=!1;else{if(n=Ar,Ar=null,_l=0,(Tt&6)!==0)throw Error(t(331));var d=Tt;for(Tt|=4,We=n.current;We!==null;){var m=We,b=m.child;if((We.flags&16)!==0){var k=m.deletions;if(k!==null){for(var W=0;W<k.length;W++){var de=k[W];for(We=de;We!==null;){var Me=We;switch(Me.tag){case 0:case 11:case 15:$a(8,Me,m)}var Ee=Me.child;if(Ee!==null)Ee.return=Me,We=Ee;else for(;We!==null;){Me=We;var Se=Me.sibling,Ve=Me.return;if(em(Me),Me===de){We=null;break}if(Se!==null){Se.return=Ve,We=Se;break}We=Ve}}}var Ye=m.alternate;if(Ye!==null){var $e=Ye.child;if($e!==null){Ye.child=null;do{var tn=$e.sibling;$e.sibling=null,$e=tn}while($e!==null)}}We=m}}if((m.subtreeFlags&2064)!==0&&b!==null)b.return=m,We=b;else e:for(;We!==null;){if(m=We,(m.flags&2048)!==0)switch(m.tag){case 0:case 11:case 15:$a(9,m,m.return)}var oe=m.sibling;if(oe!==null){oe.return=m.return,We=oe;break e}We=m.return}}var ee=n.current;for(We=ee;We!==null;){b=We;var ue=b.child;if((b.subtreeFlags&2064)!==0&&ue!==null)ue.return=b,We=ue;else e:for(b=ee;We!==null;){if(k=We,(k.flags&2048)!==0)try{switch(k.tag){case 0:case 11:case 15:dl(9,k)}}catch(Qe){Qt(k,k.return,Qe)}if(k===b){We=null;break e}var Ae=k.sibling;if(Ae!==null){Ae.return=k.return,We=Ae;break e}We=k.return}}if(Tt=d,Mr(),re&&typeof re.onPostCommitFiberRoot=="function")try{re.onPostCommitFiberRoot(ae,n)}catch{}u=!0}return u}finally{dt=a,li.transition=i}}return!1}function gm(n,i,a){i=ks(a,i),i=Dp(n,i,1),n=wr(n,i,1),i=Fn(),n!==null&&(en(n,1,i),Gn(n,i))}function Qt(n,i,a){if(n.tag===3)gm(n,n,a);else for(;i!==null;){if(i.tag===3){gm(i,n,a);break}else if(i.tag===1){var u=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof u.componentDidCatch=="function"&&(br===null||!br.has(u))){n=ks(a,n),n=Up(i,n,1),i=wr(i,n,1),n=Fn(),i!==null&&(en(i,1,n),Gn(i,n));break}}i=i.return}}function cv(n,i,a){var u=n.pingCache;u!==null&&u.delete(i),i=Fn(),n.pingedLanes|=n.suspendedLanes&a,mn===n&&(Sn&a)===a&&(un===4||un===3&&(Sn&130023424)===Sn&&500>$t()-Fc?ns(n,0):Uc|=a),Gn(n,i)}function _m(n,i){i===0&&((n.mode&1)===0?i=1:(i=ct,ct<<=1,(ct&130023424)===0&&(ct=4194304)));var a=Fn();n=ji(n,i),n!==null&&(en(n,i,a),Gn(n,a))}function fv(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),_m(n,a)}function dv(n,i){var a=0;switch(n.tag){case 13:var u=n.stateNode,d=n.memoizedState;d!==null&&(a=d.retryLane);break;case 19:u=n.stateNode;break;default:throw Error(t(314))}u!==null&&u.delete(i),_m(n,a)}var vm;vm=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||Bn.current)Hn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return Hn=!1,Q_(n,i,a);Hn=(n.flags&131072)!==0}else Hn=!1,qt&&(i.flags&1048576)!==0&&Zh(i,Ko,i.index);switch(i.lanes=0,i.tag){case 2:var u=i.type;cl(n,i),n=i.pendingProps;var d=Ps(i,Tn.current);Fs(i,a),d=hc(null,i,u,n,d,a);var m=pc();return i.flags|=1,typeof d=="object"&&d!==null&&typeof d.render=="function"&&d.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,zn(u)?(m=!0,Yo(i)):m=!1,i.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,ac(i),d.updater=ll,i.stateNode=d,d._reactInternals=i,yc(i,u,n,a),i=wc(null,i,u,!0,m,a)):(i.tag=0,qt&&m&&ju(i),Un(null,i,d,a),i=i.child),i;case 16:u=i.elementType;e:{switch(cl(n,i),n=i.pendingProps,d=u._init,u=d(u._payload),i.type=u,d=i.tag=pv(u),n=yi(u,n),d){case 0:i=Ec(null,i,u,n,a);break e;case 1:i=Wp(null,i,u,n,a);break e;case 11:i=Bp(null,i,u,n,a);break e;case 14:i=zp(null,i,u,yi(u.type,n),a);break e}throw Error(t(306,u,""))}return i;case 0:return u=i.type,d=i.pendingProps,d=i.elementType===u?d:yi(u,d),Ec(n,i,u,d,a);case 1:return u=i.type,d=i.pendingProps,d=i.elementType===u?d:yi(u,d),Wp(n,i,u,d,a);case 3:e:{if(Xp(i),n===null)throw Error(t(387));u=i.pendingProps,m=i.memoizedState,d=m.element,ap(n,i),tl(i,u,null,a);var b=i.memoizedState;if(u=b.element,m.isDehydrated)if(m={element:u,isDehydrated:!1,cache:b.cache,pendingSuspenseBoundaries:b.pendingSuspenseBoundaries,transitions:b.transitions},i.updateQueue.baseState=m,i.memoizedState=m,i.flags&256){d=ks(Error(t(423)),i),i=Yp(n,i,u,a,d);break e}else if(u!==d){d=ks(Error(t(424)),i),i=Yp(n,i,u,a,d);break e}else for(Kn=xr(i.stateNode.containerInfo.firstChild),$n=i,qt=!0,xi=null,a=rp(i,null,u,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Is(),u===d){i=Ji(n,i,a);break e}Un(n,i,u,a)}i=i.child}return i;case 5:return up(i),n===null&&Qu(i),u=i.type,d=i.pendingProps,m=n!==null?n.memoizedProps:null,b=d.children,Wu(u,d)?b=null:m!==null&&Wu(u,m)&&(i.flags|=32),Gp(n,i),Un(n,i,b,a),i.child;case 6:return n===null&&Qu(i),null;case 13:return qp(n,i,a);case 4:return oc(i,i.stateNode.containerInfo),u=i.pendingProps,n===null?i.child=Ds(i,null,u,a):Un(n,i,u,a),i.child;case 11:return u=i.type,d=i.pendingProps,d=i.elementType===u?d:yi(u,d),Bp(n,i,u,d,a);case 7:return Un(n,i,i.pendingProps,a),i.child;case 8:return Un(n,i,i.pendingProps.children,a),i.child;case 12:return Un(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(u=i.type._context,d=i.pendingProps,m=i.memoizedProps,b=d.value,Ht(Jo,u._currentValue),u._currentValue=b,m!==null)if(vi(m.value,b)){if(m.children===d.children&&!Bn.current){i=Ji(n,i,a);break e}}else for(m=i.child,m!==null&&(m.return=i);m!==null;){var k=m.dependencies;if(k!==null){b=m.child;for(var W=k.firstContext;W!==null;){if(W.context===u){if(m.tag===1){W=Zi(-1,a&-a),W.tag=2;var de=m.updateQueue;if(de!==null){de=de.shared;var Me=de.pending;Me===null?W.next=W:(W.next=Me.next,Me.next=W),de.pending=W}}m.lanes|=a,W=m.alternate,W!==null&&(W.lanes|=a),rc(m.return,a,i),k.lanes|=a;break}W=W.next}}else if(m.tag===10)b=m.type===i.type?null:m.child;else if(m.tag===18){if(b=m.return,b===null)throw Error(t(341));b.lanes|=a,k=b.alternate,k!==null&&(k.lanes|=a),rc(b,a,i),b=m.sibling}else b=m.child;if(b!==null)b.return=m;else for(b=m;b!==null;){if(b===i){b=null;break}if(m=b.sibling,m!==null){m.return=b.return,b=m;break}b=b.return}m=b}Un(n,i,d.children,a),i=i.child}return i;case 9:return d=i.type,u=i.pendingProps.children,Fs(i,a),d=ai(d),u=u(d),i.flags|=1,Un(n,i,u,a),i.child;case 14:return u=i.type,d=yi(u,i.pendingProps),d=yi(u.type,d),zp(n,i,u,d,a);case 15:return Hp(n,i,i.type,i.pendingProps,a);case 17:return u=i.type,d=i.pendingProps,d=i.elementType===u?d:yi(u,d),cl(n,i),i.tag=1,zn(u)?(n=!0,Yo(i)):n=!1,Fs(i,a),Np(i,u,d),yc(i,u,d,a),wc(null,i,u,!0,n,a);case 19:return Kp(n,i,a);case 22:return Vp(n,i,a)}throw Error(t(156,i.tag))};function xm(n,i){return Yr(n,i)}function hv(n,i,a,u){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=u,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ui(n,i,a,u){return new hv(n,i,a,u)}function Wc(n){return n=n.prototype,!(!n||!n.isReactComponent)}function pv(n){if(typeof n=="function")return Wc(n)?1:0;if(n!=null){if(n=n.$$typeof,n===X)return 11;if(n===te)return 14}return 2}function Pr(n,i){var a=n.alternate;return a===null?(a=ui(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function Sl(n,i,a,u,d,m){var b=2;if(u=n,typeof n=="function")Wc(n)&&(b=1);else if(typeof n=="string")b=5;else e:switch(n){case D:return rs(a.children,d,m,i);case w:b=8,d|=8;break;case P:return n=ui(12,a,i,d|2),n.elementType=P,n.lanes=m,n;case se:return n=ui(13,a,i,d),n.elementType=se,n.lanes=m,n;case J:return n=ui(19,a,i,d),n.elementType=J,n.lanes=m,n;case G:return Ml(a,d,m,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case z:b=10;break e;case H:b=9;break e;case X:b=11;break e;case te:b=14;break e;case j:b=16,u=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ui(b,a,i,d),i.elementType=n,i.type=u,i.lanes=m,i}function rs(n,i,a,u){return n=ui(7,n,u,i),n.lanes=a,n}function Ml(n,i,a,u){return n=ui(22,n,u,i),n.elementType=G,n.lanes=a,n.stateNode={isHidden:!1},n}function Xc(n,i,a){return n=ui(6,n,null,i),n.lanes=a,n}function Yc(n,i,a){return i=ui(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function mv(n,i,a,u,d){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=He(0),this.expirationTimes=He(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=He(0),this.identifierPrefix=u,this.onRecoverableError=d,this.mutableSourceEagerHydrationData=null}function qc(n,i,a,u,d,m,b,k,W){return n=new mv(n,i,a,k,W),i===1?(i=1,m===!0&&(i|=8)):i=0,m=ui(3,null,null,i),n.current=m,m.stateNode=n,m.memoizedState={element:u,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},ac(m),n}function gv(n,i,a){var u=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:C,key:u==null?null:""+u,children:n,containerInfo:i,implementation:a}}function ym(n){if(!n)return Sr;n=n._reactInternals;e:{if(Dn(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(zn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(zn(a))return $h(n,a,i)}return i}function Sm(n,i,a,u,d,m,b,k,W){return n=qc(a,u,!0,n,d,m,b,k,W),n.context=ym(null),a=n.current,u=Fn(),d=Cr(a),m=Zi(u,d),m.callback=i??null,wr(a,m,d),n.current.lanes=d,en(n,d,u),Gn(n,u),n}function El(n,i,a,u){var d=i.current,m=Fn(),b=Cr(d);return a=ym(a),i.context===null?i.context=a:i.pendingContext=a,i=Zi(m,b),i.payload={element:n},u=u===void 0?null:u,u!==null&&(i.callback=u),n=wr(d,i,b),n!==null&&(Ei(n,d,b,m),el(n,d,b)),b}function wl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Mm(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function $c(n,i){Mm(n,i),(n=n.alternate)&&Mm(n,i)}function _v(){return null}var Em=typeof reportError=="function"?reportError:function(n){console.error(n)};function Kc(n){this._internalRoot=n}Tl.prototype.render=Kc.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));El(n,i,null,null)},Tl.prototype.unmount=Kc.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;ts(function(){El(null,n,null,null)}),i[Yi]=null}};function Tl(n){this._internalRoot=n}Tl.prototype.unstable_scheduleHydration=function(n){if(n){var i=mi();n={blockedOn:null,target:n,priority:i};for(var a=0;a<gr.length&&i!==0&&i<gr[a].priority;a++);gr.splice(a,0,n),a===0&&uh(n)}};function jc(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function bl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function wm(){}function vv(n,i,a,u,d){if(d){if(typeof u=="function"){var m=u;u=function(){var de=wl(b);m.call(de)}}var b=Sm(i,u,n,0,null,!1,!1,"",wm);return n._reactRootContainer=b,n[Yi]=b.current,Ua(n.nodeType===8?n.parentNode:n),ts(),b}for(;d=n.lastChild;)n.removeChild(d);if(typeof u=="function"){var k=u;u=function(){var de=wl(W);k.call(de)}}var W=qc(n,0,!1,null,null,!1,!1,"",wm);return n._reactRootContainer=W,n[Yi]=W.current,Ua(n.nodeType===8?n.parentNode:n),ts(function(){El(i,W,a,u)}),W}function Al(n,i,a,u,d){var m=a._reactRootContainer;if(m){var b=m;if(typeof d=="function"){var k=d;d=function(){var W=wl(b);k.call(W)}}El(i,b,n,d)}else b=vv(a,i,n,d,u);return wl(b)}Xi=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=Ge(i.pendingLanes);a!==0&&(wn(i,a|1),Gn(i,$t()),(Tt&6)===0&&(Hs=$t()+500,Mr()))}break;case 13:ts(function(){var u=ji(n,1);if(u!==null){var d=Fn();Ei(u,n,1,d)}}),$c(n,1)}},Ct=function(n){if(n.tag===13){var i=ji(n,134217728);if(i!==null){var a=Fn();Ei(i,n,134217728,a)}$c(n,134217728)}},Yt=function(n){if(n.tag===13){var i=Cr(n),a=ji(n,i);if(a!==null){var u=Fn();Ei(a,n,i,u)}$c(n,i)}},mi=function(){return dt},Ft=function(n,i){var a=dt;try{return dt=n,i()}finally{dt=a}},et=function(n,i,a){switch(i){case"input":if(ft(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var u=a[i];if(u!==n&&u.form===n.form){var d=Wo(u);if(!d)throw Error(t(90));tt(u),ft(u,d)}}}break;case"textarea":an(n,a);break;case"select":i=a.value,i!=null&&Nt(n,!!a.multiple,i,!1)}},Be=Hc,ye=ts;var xv={usingClientEntryPoint:!1,Events:[ka,Cs,Wo,_e,Le,Hc]},Ja={findFiberByHostInstance:qr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},yv={bundleType:Ja.bundleType,version:Ja.version,rendererPackageName:Ja.rendererPackageName,rendererConfig:Ja.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:R.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Xr(n),n===null?null:n.stateNode},findFiberByHostInstance:Ja.findFiberByHostInstance||_v,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Cl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Cl.isDisabled&&Cl.supportsFiber)try{ae=Cl.inject(yv),re=Cl}catch{}}return Wn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=xv,Wn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!jc(i))throw Error(t(200));return gv(n,i,null,a)},Wn.createRoot=function(n,i){if(!jc(n))throw Error(t(299));var a=!1,u="",d=Em;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(u=i.identifierPrefix),i.onRecoverableError!==void 0&&(d=i.onRecoverableError)),i=qc(n,1,!1,null,null,a,!1,u,d),n[Yi]=i.current,Ua(n.nodeType===8?n.parentNode:n),new Kc(i)},Wn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=Xr(i),n=n===null?null:n.stateNode,n},Wn.flushSync=function(n){return ts(n)},Wn.hydrate=function(n,i,a){if(!bl(i))throw Error(t(200));return Al(null,n,i,!0,a)},Wn.hydrateRoot=function(n,i,a){if(!jc(n))throw Error(t(405));var u=a!=null&&a.hydratedSources||null,d=!1,m="",b=Em;if(a!=null&&(a.unstable_strictMode===!0&&(d=!0),a.identifierPrefix!==void 0&&(m=a.identifierPrefix),a.onRecoverableError!==void 0&&(b=a.onRecoverableError)),i=Sm(i,null,n,1,a??null,d,!1,m,b),n[Yi]=i.current,Ua(n),u)for(n=0;n<u.length;n++)a=u[n],d=a._getVersion,d=d(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,d]:i.mutableSourceEagerHydrationData.push(a,d);return new Tl(i)},Wn.render=function(n,i,a){if(!bl(i))throw Error(t(200));return Al(null,n,i,!1,a)},Wn.unmountComponentAtNode=function(n){if(!bl(n))throw Error(t(40));return n._reactRootContainer?(ts(function(){Al(null,null,n,!1,function(){n._reactRootContainer=null,n[Yi]=null})}),!0):!1},Wn.unstable_batchedUpdates=Hc,Wn.unstable_renderSubtreeIntoContainer=function(n,i,a,u){if(!bl(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Al(n,i,a,!1,u)},Wn.version="18.3.1-next-f1338f8080-20240426",Wn}var Nm;function Rv(){if(Nm)return Qc.exports;Nm=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Qc.exports=Cv(),Qc.exports}var Im;function Pv(){if(Im)return Rl;Im=1;var s=Rv();return Rl.createRoot=s.createRoot,Rl.hydrateRoot=s.hydrateRoot,Rl}var Lv=Pv();const Nv=jg(Lv);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iv=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Zg=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Dv={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uv=It.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:l,iconNode:c,...f},h)=>It.createElement("svg",{ref:h,...Dv,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:Zg("lucide",o),...f},[...c.map(([p,_])=>It.createElement(p,_)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const En=(s,e)=>{const t=It.forwardRef(({className:r,...o},l)=>It.createElement(Uv,{ref:l,iconNode:e,className:Zg(`lucide-${Iv(s)}`,r),...o}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fv=En("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ov=En("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kv=En("Droplets",[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",key:"1ptgy4"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",key:"1sl1rz"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dm=En("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bv=En("Footprints",[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z",key:"1dudjm"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z",key:"l2t8xc"}],["path",{d:"M16 17h4",key:"1dejxt"}],["path",{d:"M4 13h4",key:"1bwh8b"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Um=En("Hand",[["path",{d:"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2",key:"1fvzgz"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2",key:"1kc0my"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8",key:"10h0bg"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15",key:"1s1gnw"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zv=En("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hv=En("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fm=En("Save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qf=En("ScanFace",[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2",key:"1y1vjs"}],["path",{d:"M9 9h.01",key:"1q5me6"}],["path",{d:"M15 9h.01",key:"x1ddxp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vv=En("Scissors",[["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["path",{d:"M8.12 8.12 12 12",key:"1alkpv"}],["path",{d:"M20 4 8.12 15.88",key:"xgtan2"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M14.8 14.8 20 20",key:"ptml3r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gv=En("Shirt",[["path",{d:"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z",key:"1wgbhj"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wv=En("Smile",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2",key:"1y1vjs"}],["line",{x1:"9",x2:"9.01",y1:"9",y2:"9",key:"yxxnd0"}],["line",{x1:"15",x2:"15.01",y1:"9",y2:"9",key:"1p4y9e"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cs=En("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mo=En("UserRound",[["circle",{cx:"12",cy:"8",r:"5",key:"1hypcn"}],["path",{d:"M20 21a8 8 0 0 0-16 0",key:"rfgkzh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xv=En("ZoomIn",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yv=En("ZoomOut",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Hd="186",qv=0,Om=1,$v=2,iu=1,Kv=2,fo=3,zr=0,kn=1,Ri=2,ur=0,go=1,km=2,Bm=3,zm=4,jv=5,sa=100,Zv=101,Jv=102,Qv=103,ex=104,tx=200,nx=201,ix=202,rx=203,Jg=204,Qg=205,sx=206,ax=207,ox=208,lx=209,ux=210,cx=211,fx=212,dx=213,hx=214,$f=0,Kf=1,jf=2,xo=3,Zf=4,Jf=5,Qf=6,ed=7,Vd=0,px=1,mx=2,zi=0,e0=1,t0=2,n0=3,Gd=4,i0=5,r0=6,s0=7,Hm="attached",gx="detached",a0=300,ps=301,fa=302,nf=303,rf=304,gu=306,fs=1e3,lr=1001,td=1002,Mn=1003,_x=1004,Pl=1005,Nn=1006,sf=1007,ds=1008,ei=1009,o0=1010,l0=1011,yo=1012,Wd=1013,Hi=1014,di=1015,Vi=1016,Xd=1017,Yd=1018,So=1020,u0=35902,c0=35899,f0=1021,d0=1022,hi=1023,dr=1026,hs=1027,qd=1028,$d=1029,ms=1030,Kd=1031,jd=1033,ru=33776,su=33777,au=33778,ou=33779,nd=35840,id=35841,rd=35842,sd=35843,ad=36196,od=37492,ld=37496,ud=37488,cd=37489,uu=37490,fd=37491,dd=37808,hd=37809,pd=37810,md=37811,gd=37812,_d=37813,vd=37814,xd=37815,yd=37816,Sd=37817,Md=37818,Ed=37819,wd=37820,Td=37821,bd=36492,Ad=36494,Cd=36495,Rd=36283,Pd=36284,cu=36285,Ld=36286,vx=3200,fu=0,xx=1,Br="",Yn="srgb",du="srgb-linear",hu="linear",Ot="srgb",af=7680,yx=519,Sx=512,Mx=513,Ex=514,Zd=515,wx=516,Tx=517,Jd=518,bx=519,Ax=35044,Vm="300 es",Bi=2e3,Mo=2001;function Cx(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Eo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Rx(){const s=Eo("canvas");return s.style.display="block",s}const Gm={};function Wm(...s){const e="THREE."+s.shift();console.log(e,...s)}function h0(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function st(...s){s=h0(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Pt(...s){s=h0(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function ua(...s){const e=s.join(" ");e in Gm||(Gm[e]=!0,st(...s))}function Px(s,e,t){return new Promise(function(r,o){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}const Lx={[$f]:Kf,[jf]:Qf,[Zf]:ed,[xo]:Jf,[Kf]:$f,[Qf]:jf,[ed]:Zf,[Jf]:xo};class gs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){const r=this._listeners;if(r===void 0)return;const o=r[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const r=t[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,c=o.length;l<c;l++)o[l].call(this,e);e.target=null}}}const Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],of=Math.PI/180,Nd=180/Math.PI;function ha(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Rn[s&255]+Rn[s>>8&255]+Rn[s>>16&255]+Rn[s>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[r&255]+Rn[r>>8&255]+Rn[r>>16&255]+Rn[r>>24&255]).toLowerCase()}function Mt(s,e,t){return Math.max(e,Math.min(t,s))}function Nx(s,e){return(s%e+e)%e}function lf(s,e,t){return(1-t)*s+t*e}function eo(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:case Uint8ClampedArray:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Xn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}class Et{static{Et.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Mt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Mt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,c=this.y-e.y;return this.x=l*r-c*o+e.x,this.y=l*o+c*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _s{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,c,f){let h=r[o+0],p=r[o+1],_=r[o+2],v=r[o+3],g=l[c+0],M=l[c+1],S=l[c+2],T=l[c+3];if(v!==T||h!==g||p!==M||_!==S){let x=h*g+p*M+_*S+v*T;x<0&&(g=-g,M=-M,S=-S,T=-T,x=-x);let y=1-f;if(x<.9995){const F=Math.acos(x),B=Math.sin(F);y=Math.sin(y*F)/B,f=Math.sin(f*F)/B,h=h*y+g*f,p=p*y+M*f,_=_*y+S*f,v=v*y+T*f}else{h=h*y+g*f,p=p*y+M*f,_=_*y+S*f,v=v*y+T*f;const F=1/Math.sqrt(h*h+p*p+_*_+v*v);h*=F,p*=F,_*=F,v*=F}}e[t]=h,e[t+1]=p,e[t+2]=_,e[t+3]=v}static multiplyQuaternionsFlat(e,t,r,o,l,c){const f=r[o],h=r[o+1],p=r[o+2],_=r[o+3],v=l[c],g=l[c+1],M=l[c+2],S=l[c+3];return e[t]=f*S+_*v+h*M-p*g,e[t+1]=h*S+_*g+p*v-f*M,e[t+2]=p*S+_*M+f*g-h*v,e[t+3]=_*S-f*v-h*g-p*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,c=e._order,f=Math.cos,h=Math.sin,p=f(r/2),_=f(o/2),v=f(l/2),g=h(r/2),M=h(o/2),S=h(l/2);switch(c){case"XYZ":this._x=g*_*v+p*M*S,this._y=p*M*v-g*_*S,this._z=p*_*S+g*M*v,this._w=p*_*v-g*M*S;break;case"YXZ":this._x=g*_*v+p*M*S,this._y=p*M*v-g*_*S,this._z=p*_*S-g*M*v,this._w=p*_*v+g*M*S;break;case"ZXY":this._x=g*_*v-p*M*S,this._y=p*M*v+g*_*S,this._z=p*_*S+g*M*v,this._w=p*_*v-g*M*S;break;case"ZYX":this._x=g*_*v-p*M*S,this._y=p*M*v+g*_*S,this._z=p*_*S-g*M*v,this._w=p*_*v+g*M*S;break;case"YZX":this._x=g*_*v+p*M*S,this._y=p*M*v+g*_*S,this._z=p*_*S-g*M*v,this._w=p*_*v-g*M*S;break;case"XZY":this._x=g*_*v-p*M*S,this._y=p*M*v-g*_*S,this._z=p*_*S+g*M*v,this._w=p*_*v+g*M*S;break;default:st("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],c=t[1],f=t[5],h=t[9],p=t[2],_=t[6],v=t[10],g=r+f+v;if(g>0){const M=.5/Math.sqrt(g+1);this._w=.25/M,this._x=(_-h)*M,this._y=(l-p)*M,this._z=(c-o)*M}else if(r>f&&r>v){const M=2*Math.sqrt(1+r-f-v);this._w=(_-h)/M,this._x=.25*M,this._y=(o+c)/M,this._z=(l+p)/M}else if(f>v){const M=2*Math.sqrt(1+f-r-v);this._w=(l-p)/M,this._x=(o+c)/M,this._y=.25*M,this._z=(h+_)/M}else{const M=2*Math.sqrt(1+v-r-f);this._w=(c-o)/M,this._x=(l+p)/M,this._y=(h+_)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,c=e._w,f=t._x,h=t._y,p=t._z,_=t._w;return this._x=r*_+c*f+o*p-l*h,this._y=o*_+c*h+l*f-r*p,this._z=l*_+c*p+r*h-o*f,this._w=c*_-r*f-o*h-l*p,this._onChangeCallback(),this}slerp(e,t){let r=e._x,o=e._y,l=e._z,c=e._w,f=this.dot(e);f<0&&(r=-r,o=-o,l=-l,c=-c,f=-f);let h=1-t;if(f<.9995){const p=Math.acos(f),_=Math.sin(p);h=Math.sin(h*p)/_,t=Math.sin(t*p)/_,this._x=this._x*h+r*t,this._y=this._y*h+o*t,this._z=this._z*h+l*t,this._w=this._w*h+c*t,this._onChangeCallback()}else this._x=this._x*h+r*t,this._y=this._y*h+o*t,this._z=this._z*h+l*t,this._w=this._w*h+c*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class le{static{le.prototype.isVector3=!0}constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,c=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*c,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*c,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*c,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,c=e.y,f=e.z,h=e.w,p=2*(c*o-f*r),_=2*(f*t-l*o),v=2*(l*r-c*t);return this.x=t+h*p+c*v-f*_,this.y=r+h*_+f*p-l*v,this.z=o+h*v+l*_-c*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Mt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,c=t.x,f=t.y,h=t.z;return this.x=o*h-l*f,this.y=l*c-r*h,this.z=r*f-o*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return uf.copy(this).projectOnVector(e),this.sub(uf)}reflect(e){return this.sub(uf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Mt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const uf=new le,Xm=new _s;class ut{static{ut.prototype.isMatrix3=!0}constructor(e,t,r,o,l,c,f,h,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,c,f,h,p)}set(e,t,r,o,l,c,f,h,p){const _=this.elements;return _[0]=e,_[1]=o,_[2]=f,_[3]=t,_[4]=l,_[5]=h,_[6]=r,_[7]=c,_[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,c=r[0],f=r[3],h=r[6],p=r[1],_=r[4],v=r[7],g=r[2],M=r[5],S=r[8],T=o[0],x=o[3],y=o[6],F=o[1],B=o[4],R=o[7],L=o[2],C=o[5],D=o[8];return l[0]=c*T+f*F+h*L,l[3]=c*x+f*B+h*C,l[6]=c*y+f*R+h*D,l[1]=p*T+_*F+v*L,l[4]=p*x+_*B+v*C,l[7]=p*y+_*R+v*D,l[2]=g*T+M*F+S*L,l[5]=g*x+M*B+S*C,l[8]=g*y+M*R+S*D,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],c=e[4],f=e[5],h=e[6],p=e[7],_=e[8];return t*c*_-t*f*p-r*l*_+r*f*h+o*l*p-o*c*h}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],c=e[4],f=e[5],h=e[6],p=e[7],_=e[8],v=_*c-f*p,g=f*h-_*l,M=p*l-c*h,S=t*v+r*g+o*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/S;return e[0]=v*T,e[1]=(o*p-_*r)*T,e[2]=(f*r-o*c)*T,e[3]=g*T,e[4]=(_*t-o*h)*T,e[5]=(o*l-f*t)*T,e[6]=M*T,e[7]=(r*h-p*t)*T,e[8]=(c*t-r*l)*T,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,c,f){const h=Math.cos(l),p=Math.sin(l);return this.set(r*h,r*p,-r*(h*c+p*f)+c+e,-o*p,o*h,-o*(-p*c+h*f)+f+t,0,0,1),this}scale(e,t){return ua("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cf.makeScale(e,t)),this}rotate(e){return ua("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cf.makeRotation(-e)),this}translate(e,t){return ua("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const cf=new ut,Ym=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qm=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ix(){const s={enabled:!0,workingColorSpace:du,spaces:{},convert:function(o,l,c){return this.enabled===!1||l===c||!l||!c||(this.spaces[l].transfer===Ot&&(o.r=cr(o.r),o.g=cr(o.g),o.b=cr(o.b)),this.spaces[l].primaries!==this.spaces[c].primaries&&(o.applyMatrix3(this.spaces[l].toXYZ),o.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===Ot&&(o.r=ca(o.r),o.g=ca(o.g),o.b=ca(o.b))),o},workingToColorSpace:function(o,l){return this.convert(o,this.workingColorSpace,l)},colorSpaceToWorking:function(o,l){return this.convert(o,l,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Br?hu:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,l=this.workingColorSpace){return o.fromArray(this.spaces[l].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,l,c){return o.copy(this.spaces[l].toXYZ).multiply(this.spaces[c].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,l){return ua("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(o,l)},toWorkingColorSpace:function(o,l){return ua("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(o,l)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[du]:{primaries:e,whitePoint:r,transfer:hu,toXYZ:Ym,fromXYZ:qm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yn},outputColorSpaceConfig:{drawingBufferColorSpace:Yn}},[Yn]:{primaries:e,whitePoint:r,transfer:Ot,toXYZ:Ym,fromXYZ:qm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yn}}}),s}const St=Ix();function cr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ca(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Gs;class Dx{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Gs===void 0&&(Gs=Eo("canvas")),Gs.width=e.width,Gs.height=e.height;const o=Gs.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),r=Gs}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Eo("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let c=0;c<l.length;c++)l[c]=cr(l[c]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(cr(t[r]/255)*255):t[r]=cr(t[r]);return{data:t,width:e.width,height:e.height}}else return st("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ux=0;class Qd{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ux++}),this.uuid=ha(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let c=0,f=o.length;c<f;c++)o[c].isDataTexture?l.push(ff(o[c].image)):l.push(ff(o[c]))}else l=ff(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function ff(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Dx.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(st("Texture: Unable to serialize Texture."),{})}let Fx=0;const df=new le;class In extends gs{constructor(e=In.DEFAULT_IMAGE,t=In.DEFAULT_MAPPING,r=lr,o=lr,l=Nn,c=ds,f=hi,h=ei,p=In.DEFAULT_ANISOTROPY,_=Br){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=ha(),this.name="",this.source=new Qd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=c,this.anisotropy=p,this.format=f,this.internalFormat=null,this.type=h,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(df).x}get height(){return this.source.getSize(df).y}get depth(){return this.source.getSize(df).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const r=e[t];if(r===void 0){st(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){st(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&r&&o.isVector2&&r.isVector2||o&&r&&o.isVector3&&r.isVector3||o&&r&&o.isMatrix3&&r.isMatrix3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==a0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fs:e.x=e.x-Math.floor(e.x);break;case lr:e.x=e.x<0?0:1;break;case td:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fs:e.y=e.y-Math.floor(e.y);break;case lr:e.y=e.y<0?0:1;break;case td:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=a0;In.DEFAULT_ANISOTROPY=1;class kt{static{kt.prototype.isVector4=!0}constructor(e=0,t=0,r=0,o=1){this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,c=e.elements;return this.x=c[0]*t+c[4]*r+c[8]*o+c[12]*l,this.y=c[1]*t+c[5]*r+c[9]*o+c[13]*l,this.z=c[2]*t+c[6]*r+c[10]*o+c[14]*l,this.w=c[3]*t+c[7]*r+c[11]*o+c[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const h=e.elements,p=h[0],_=h[4],v=h[8],g=h[1],M=h[5],S=h[9],T=h[2],x=h[6],y=h[10];if(Math.abs(_-g)<.01&&Math.abs(v-T)<.01&&Math.abs(S-x)<.01){if(Math.abs(_+g)<.1&&Math.abs(v+T)<.1&&Math.abs(S+x)<.1&&Math.abs(p+M+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const B=(p+1)/2,R=(M+1)/2,L=(y+1)/2,C=(_+g)/4,D=(v+T)/4,w=(S+x)/4;return B>R&&B>L?B<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(B),o=C/r,l=D/r):R>L?R<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(R),r=C/o,l=w/o):L<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(L),r=D/l,o=w/l),this.set(r,o,l,t),this}let F=Math.sqrt((x-S)*(x-S)+(v-T)*(v-T)+(g-_)*(g-_));return Math.abs(F)<.001&&(F=1),this.x=(x-S)/F,this.y=(v-T)/F,this.z=(g-_)/F,this.w=Math.acos((p+M+y-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Mt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ox extends gs{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];const o={width:e,height:t,depth:r.depth},l=new In(o),c=r.count;for(let f=0;f<c;f++)this.textures[f]=l.clone(),this.textures[f].isRenderTargetTexture=!0,this.textures[f].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new Qd(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Li extends Ox{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class p0 extends In{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class kx extends In{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class vt{static{vt.prototype.isMatrix4=!0}constructor(e,t,r,o,l,c,f,h,p,_,v,g,M,S,T,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,c,f,h,p,_,v,g,M,S,T,x)}set(e,t,r,o,l,c,f,h,p,_,v,g,M,S,T,x){const y=this.elements;return y[0]=e,y[4]=t,y[8]=r,y[12]=o,y[1]=l,y[5]=c,y[9]=f,y[13]=h,y[2]=p,y[6]=_,y[10]=v,y[14]=g,y[3]=M,y[7]=S,y[11]=T,y[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,r=e.elements,o=1/Ws.setFromMatrixColumn(e,0).length(),l=1/Ws.setFromMatrixColumn(e,1).length(),c=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*c,t[9]=r[9]*c,t[10]=r[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,c=Math.cos(r),f=Math.sin(r),h=Math.cos(o),p=Math.sin(o),_=Math.cos(l),v=Math.sin(l);if(e.order==="XYZ"){const g=c*_,M=c*v,S=f*_,T=f*v;t[0]=h*_,t[4]=-h*v,t[8]=p,t[1]=M+S*p,t[5]=g-T*p,t[9]=-f*h,t[2]=T-g*p,t[6]=S+M*p,t[10]=c*h}else if(e.order==="YXZ"){const g=h*_,M=h*v,S=p*_,T=p*v;t[0]=g+T*f,t[4]=S*f-M,t[8]=c*p,t[1]=c*v,t[5]=c*_,t[9]=-f,t[2]=M*f-S,t[6]=T+g*f,t[10]=c*h}else if(e.order==="ZXY"){const g=h*_,M=h*v,S=p*_,T=p*v;t[0]=g-T*f,t[4]=-c*v,t[8]=S+M*f,t[1]=M+S*f,t[5]=c*_,t[9]=T-g*f,t[2]=-c*p,t[6]=f,t[10]=c*h}else if(e.order==="ZYX"){const g=c*_,M=c*v,S=f*_,T=f*v;t[0]=h*_,t[4]=S*p-M,t[8]=g*p+T,t[1]=h*v,t[5]=T*p+g,t[9]=M*p-S,t[2]=-p,t[6]=f*h,t[10]=c*h}else if(e.order==="YZX"){const g=c*h,M=c*p,S=f*h,T=f*p;t[0]=h*_,t[4]=T-g*v,t[8]=S*v+M,t[1]=v,t[5]=c*_,t[9]=-f*_,t[2]=-p*_,t[6]=M*v+S,t[10]=g-T*v}else if(e.order==="XZY"){const g=c*h,M=c*p,S=f*h,T=f*p;t[0]=h*_,t[4]=-v,t[8]=p*_,t[1]=g*v+T,t[5]=c*_,t[9]=M*v-S,t[2]=S*v-M,t[6]=f*_,t[10]=T*v+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bx,e,zx)}lookAt(e,t,r){const o=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Nr.crossVectors(r,Zn),Nr.lengthSq()===0&&(Math.abs(r.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Nr.crossVectors(r,Zn)),Nr.normalize(),Ll.crossVectors(Zn,Nr),o[0]=Nr.x,o[4]=Ll.x,o[8]=Zn.x,o[1]=Nr.y,o[5]=Ll.y,o[9]=Zn.y,o[2]=Nr.z,o[6]=Ll.z,o[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,c=r[0],f=r[4],h=r[8],p=r[12],_=r[1],v=r[5],g=r[9],M=r[13],S=r[2],T=r[6],x=r[10],y=r[14],F=r[3],B=r[7],R=r[11],L=r[15],C=o[0],D=o[4],w=o[8],P=o[12],z=o[1],H=o[5],X=o[9],se=o[13],J=o[2],te=o[6],j=o[10],G=o[14],Y=o[3],V=o[7],Z=o[11],I=o[15];return l[0]=c*C+f*z+h*J+p*Y,l[4]=c*D+f*H+h*te+p*V,l[8]=c*w+f*X+h*j+p*Z,l[12]=c*P+f*se+h*G+p*I,l[1]=_*C+v*z+g*J+M*Y,l[5]=_*D+v*H+g*te+M*V,l[9]=_*w+v*X+g*j+M*Z,l[13]=_*P+v*se+g*G+M*I,l[2]=S*C+T*z+x*J+y*Y,l[6]=S*D+T*H+x*te+y*V,l[10]=S*w+T*X+x*j+y*Z,l[14]=S*P+T*se+x*G+y*I,l[3]=F*C+B*z+R*J+L*Y,l[7]=F*D+B*H+R*te+L*V,l[11]=F*w+B*X+R*j+L*Z,l[15]=F*P+B*se+R*G+L*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],c=e[1],f=e[5],h=e[9],p=e[13],_=e[2],v=e[6],g=e[10],M=e[14],S=e[3],T=e[7],x=e[11],y=e[15],F=h*M-p*g,B=f*M-p*v,R=f*g-h*v,L=c*M-p*_,C=c*g-h*_,D=c*v-f*_;return t*(T*F-x*B+y*R)-r*(S*F-x*L+y*C)+o*(S*B-T*L+y*D)-l*(S*R-T*C+x*D)}determinantAffine(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[1],c=e[5],f=e[9],h=e[2],p=e[6],_=e[10];return t*(c*_-f*p)-r*(l*_-f*h)+o*(l*p-c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],c=e[4],f=e[5],h=e[6],p=e[7],_=e[8],v=e[9],g=e[10],M=e[11],S=e[12],T=e[13],x=e[14],y=e[15],F=t*f-r*c,B=t*h-o*c,R=t*p-l*c,L=r*h-o*f,C=r*p-l*f,D=o*p-l*h,w=_*T-v*S,P=_*x-g*S,z=_*y-M*S,H=v*x-g*T,X=v*y-M*T,se=g*y-M*x,J=F*se-B*X+R*H+L*z-C*P+D*w;if(J===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const te=1/J;return e[0]=(f*se-h*X+p*H)*te,e[1]=(o*X-r*se-l*H)*te,e[2]=(T*D-x*C+y*L)*te,e[3]=(g*C-v*D-M*L)*te,e[4]=(h*z-c*se-p*P)*te,e[5]=(t*se-o*z+l*P)*te,e[6]=(x*R-S*D-y*B)*te,e[7]=(_*D-g*R+M*B)*te,e[8]=(c*X-f*z+p*w)*te,e[9]=(r*z-t*X-l*w)*te,e[10]=(S*C-T*R+y*F)*te,e[11]=(v*R-_*C-M*F)*te,e[12]=(f*P-c*H-h*w)*te,e[13]=(t*H-r*P+o*w)*te,e[14]=(T*B-S*L-x*F)*te,e[15]=(_*L-v*B+g*F)*te,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,c=e.x,f=e.y,h=e.z,p=l*c,_=l*f;return this.set(p*c+r,p*f-o*h,p*h+o*f,0,p*f+o*h,_*f+r,_*h-o*c,0,p*h-o*f,_*h+o*c,l*h*h+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,c){return this.set(1,r,l,0,e,1,c,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,c=t._y,f=t._z,h=t._w,p=l+l,_=c+c,v=f+f,g=l*p,M=l*_,S=l*v,T=c*_,x=c*v,y=f*v,F=h*p,B=h*_,R=h*v,L=r.x,C=r.y,D=r.z;return o[0]=(1-(T+y))*L,o[1]=(M+R)*L,o[2]=(S-B)*L,o[3]=0,o[4]=(M-R)*C,o[5]=(1-(g+y))*C,o[6]=(x+F)*C,o[7]=0,o[8]=(S+B)*D,o[9]=(x-F)*D,o[10]=(1-(g+T))*D,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const l=this.determinantAffine();if(l===0)return r.set(1,1,1),t.identity(),this;let c=Ws.set(o[0],o[1],o[2]).length();const f=Ws.set(o[4],o[5],o[6]).length(),h=Ws.set(o[8],o[9],o[10]).length();l<0&&(c=-c),wi.copy(this);const p=1/c,_=1/f,v=1/h;return wi.elements[0]*=p,wi.elements[1]*=p,wi.elements[2]*=p,wi.elements[4]*=_,wi.elements[5]*=_,wi.elements[6]*=_,wi.elements[8]*=v,wi.elements[9]*=v,wi.elements[10]*=v,t.setFromRotationMatrix(wi),r.x=c,r.y=f,r.z=h,this}makePerspective(e,t,r,o,l,c,f=Bi,h=!1){const p=this.elements,_=2*l/(t-e),v=2*l/(r-o),g=(t+e)/(t-e),M=(r+o)/(r-o);let S,T;if(h)S=l/(c-l),T=c*l/(c-l);else if(f===Bi)S=-(c+l)/(c-l),T=-2*c*l/(c-l);else if(f===Mo)S=-c/(c-l),T=-c*l/(c-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return p[0]=_,p[4]=0,p[8]=g,p[12]=0,p[1]=0,p[5]=v,p[9]=M,p[13]=0,p[2]=0,p[6]=0,p[10]=S,p[14]=T,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,t,r,o,l,c,f=Bi,h=!1){const p=this.elements,_=2/(t-e),v=2/(r-o),g=-(t+e)/(t-e),M=-(r+o)/(r-o);let S,T;if(h)S=1/(c-l),T=c/(c-l);else if(f===Bi)S=-2/(c-l),T=-(c+l)/(c-l);else if(f===Mo)S=-1/(c-l),T=-l/(c-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return p[0]=_,p[4]=0,p[8]=0,p[12]=g,p[1]=0,p[5]=v,p[9]=0,p[13]=M,p[2]=0,p[6]=0,p[10]=S,p[14]=T,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const Ws=new le,wi=new vt,Bx=new le(0,0,0),zx=new le(1,1,1),Nr=new le,Ll=new le,Zn=new le,$m=new vt,Km=new _s;class hr{constructor(e=0,t=0,r=0,o=hr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],c=o[4],f=o[8],h=o[1],p=o[5],_=o[9],v=o[2],g=o[6],M=o[10];switch(t){case"XYZ":this._y=Math.asin(Mt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-_,M),this._z=Math.atan2(-c,l)):(this._x=Math.atan2(g,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(f,M),this._z=Math.atan2(h,p)):(this._y=Math.atan2(-v,l),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-v,M),this._z=Math.atan2(-c,p)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-Mt(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(g,M),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-c,p));break;case"YZX":this._z=Math.asin(Mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-_,p),this._y=Math.atan2(-v,l)):(this._x=0,this._y=Math.atan2(f,M));break;case"XZY":this._z=Math.asin(-Mt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(g,p),this._y=Math.atan2(f,l)):(this._x=Math.atan2(-_,M),this._y=0);break;default:st("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return $m.makeRotationFromQuaternion(e),this.setFromRotationMatrix($m,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Km.setFromEuler(this),this.setFromQuaternion(Km,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hr.DEFAULT_ORDER="XYZ";class m0{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Hx=0;const jm=new le,Xs=new _s,er=new vt,Nl=new le,to=new le,Vx=new le,Gx=new _s,Zm=new le(1,0,0),Jm=new le(0,1,0),Qm=new le(0,0,1),eg={type:"added"},Wx={type:"removed"},Ys={type:"childadded",child:null},hf={type:"childremoved",child:null};class fn extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hx++}),this.uuid=ha(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fn.DEFAULT_UP.clone();const e=new le,t=new hr,r=new _s,o=new le(1,1,1);function l(){r.setFromEuler(t,!1)}function c(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new vt},normalMatrix:{value:new ut}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=fn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new m0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(Zm,e)}rotateY(e){return this.rotateOnAxis(Jm,e)}rotateZ(e){return this.rotateOnAxis(Qm,e)}translateOnAxis(e,t){return jm.copy(e).applyQuaternion(this.quaternion),this.position.add(jm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zm,e)}translateY(e){return this.translateOnAxis(Jm,e)}translateZ(e){return this.translateOnAxis(Qm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(er.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?Nl.copy(e):Nl.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),to.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?er.lookAt(to,Nl,this.up):er.lookAt(Nl,to,this.up),this.quaternion.setFromRotationMatrix(er),o&&(er.extractRotation(o.matrixWorld),Xs.setFromRotationMatrix(er),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(eg),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null):Pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wx),hf.child=e,this.dispatchEvent(hf),hf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),er.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),er.multiply(e.parent.matrixWorld)),e.applyMatrix4(er),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(eg),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const c=this.children[r].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,c=o.length;l<c;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,e,Vx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,Gx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,r=e.y,o=e.z,l=this.matrix.elements;l[12]+=t-l[0]*t-l[4]*r-l[8]*o,l[13]+=r-l[1]*t-l[5]*r-l[9]*o,l[14]+=o-l[2]*t-l[6]*r-l[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t,r=!1){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),t===!0){const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].updateWorldMatrix(!1,!0,r)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(f=>({...f,boundingBox:f.boundingBox?f.boundingBox.toJSON():void 0,boundingSphere:f.boundingSphere?f.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(f=>({...f})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function l(f,h){return f[h.uuid]===void 0&&(f[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){const h=f.shapes;if(Array.isArray(h))for(let p=0,_=h.length;p<_;p++){const v=h[p];l(e.shapes,v)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const f=[];for(let h=0,p=this.material.length;h<p;h++)f.push(l(e.materials,this.material[h]));o.material=f}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let f=0;f<this.children.length;f++)o.children.push(this.children[f].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let f=0;f<this.animations.length;f++){const h=this.animations[f];o.animations.push(l(e.animations,h))}}if(t){const f=c(e.geometries),h=c(e.materials),p=c(e.textures),_=c(e.images),v=c(e.shapes),g=c(e.skeletons),M=c(e.animations),S=c(e.nodes);f.length>0&&(r.geometries=f),h.length>0&&(r.materials=h),p.length>0&&(r.textures=p),_.length>0&&(r.images=_),v.length>0&&(r.shapes=v),g.length>0&&(r.skeletons=g),M.length>0&&(r.animations=M),S.length>0&&(r.nodes=S)}return r.object=o,r;function c(f){const h=[];for(const p in f){const _=f[p];delete _.metadata,h.push(_)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}fn.DEFAULT_UP=new le(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ho extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xx={type:"move"};class pf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ho,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ho,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new le,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new le),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ho,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new le,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new le,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,c=null;const f=this._targetRay,h=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){c=!0;for(const T of e.hand.values()){const x=t.getJointPose(T,r),y=this._getHandJoint(p,T);x!==null&&(y.matrix.fromArray(x.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=x.radius),y.visible=x!==null}const _=p.joints["index-finger-tip"],v=p.joints["thumb-tip"],g=_.position.distanceTo(v.position),M=.02,S=.005;p.inputState.pinching&&g>M+S?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&g<=M-S&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));f!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(Xx)))}return f!==null&&(f.visible=o!==null),h!==null&&(h.visible=l!==null),p!==null&&(p.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new ho;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const g0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ir={h:0,s:0,l:0},Il={h:0,s:0,l:0};function mf(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class _t{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,r,o=St.workingColorSpace){return this.r=e,this.g=t,this.b=r,St.colorSpaceToWorking(this,o),this}setHSL(e,t,r,o=St.workingColorSpace){if(e=Nx(e,1),t=Mt(t,0,1),r=Mt(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,c=2*r-l;this.r=mf(c,l,e+1/3),this.g=mf(c,l,e),this.b=mf(c,l,e-1/3)}return St.colorSpaceToWorking(this,o),this}setStyle(e,t=Yn){function r(l){l!==void 0&&parseFloat(l)<1&&st("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const c=o[1],f=o[2];switch(c){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:st("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],c=l.length;if(c===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(l,16),t);st("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yn){const r=g0[e.toLowerCase()];return r!==void 0?this.setHex(r,t):st("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}copyLinearToSRGB(e){return this.r=ca(e.r),this.g=ca(e.g),this.b=ca(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yn){return St.workingToColorSpace(Pn.copy(this),e),Math.round(Mt(Pn.r*255,0,255))*65536+Math.round(Mt(Pn.g*255,0,255))*256+Math.round(Mt(Pn.b*255,0,255))}getHexString(e=Yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(Pn.copy(this),t);const r=Pn.r,o=Pn.g,l=Pn.b,c=Math.max(r,o,l),f=Math.min(r,o,l);let h,p;const _=(f+c)/2;if(f===c)h=0,p=0;else{const v=c-f;switch(p=_<=.5?v/(c+f):v/(2-c-f),c){case r:h=(o-l)/v+(o<l?6:0);break;case o:h=(l-r)/v+2;break;case l:h=(r-o)/v+4;break}h/=6}return e.h=h,e.s=p,e.l=_,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=Yn){St.workingToColorSpace(Pn.copy(this),e);const t=Pn.r,r=Pn.g,o=Pn.b;return e!==Yn?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Ir),this.setHSL(Ir.h+e,Ir.s+t,Ir.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Ir),e.getHSL(Il);const r=lf(Ir.h,Il.h,t),o=lf(Ir.s,Il.s,t),l=lf(Ir.l,Il.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pn=new _t;_t.NAMES=g0;class _0 extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hr,this.environmentIntensity=1,this.environmentRotation=new hr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ti=new le,tr=new le,gf=new le,nr=new le,qs=new le,$s=new le,tg=new le,_f=new le,vf=new le,xf=new le,yf=new kt,Sf=new kt,Mf=new kt;class Pi{constructor(e=new le,t=new le,r=new le){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),Ti.subVectors(e,t),o.cross(Ti);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){Ti.subVectors(o,t),tr.subVectors(r,t),gf.subVectors(e,t);const c=Ti.dot(Ti),f=Ti.dot(tr),h=Ti.dot(gf),p=tr.dot(tr),_=tr.dot(gf),v=c*p-f*f;if(v===0)return l.set(0,0,0),null;const g=1/v,M=(p*h-f*_)*g,S=(c*_-f*h)*g;return l.set(1-M-S,S,M)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,nr)===null?!1:nr.x>=0&&nr.y>=0&&nr.x+nr.y<=1}static getInterpolation(e,t,r,o,l,c,f,h){return this.getBarycoord(e,t,r,o,nr)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,nr.x),h.addScaledVector(c,nr.y),h.addScaledVector(f,nr.z),h)}static getInterpolatedAttribute(e,t,r,o,l,c){return yf.setScalar(0),Sf.setScalar(0),Mf.setScalar(0),yf.fromBufferAttribute(e,t),Sf.fromBufferAttribute(e,r),Mf.fromBufferAttribute(e,o),c.setScalar(0),c.addScaledVector(yf,l.x),c.addScaledVector(Sf,l.y),c.addScaledVector(Mf,l.z),c}static isFrontFacing(e,t,r,o){return Ti.subVectors(r,t),tr.subVectors(e,t),Ti.cross(tr).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),tr.subVectors(this.a,this.b),Ti.cross(tr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Pi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Pi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return Pi.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return Pi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Pi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let c,f;qs.subVectors(o,r),$s.subVectors(l,r),_f.subVectors(e,r);const h=qs.dot(_f),p=$s.dot(_f);if(h<=0&&p<=0)return t.copy(r);vf.subVectors(e,o);const _=qs.dot(vf),v=$s.dot(vf);if(_>=0&&v<=_)return t.copy(o);const g=h*v-_*p;if(g<=0&&h>=0&&_<=0)return c=h/(h-_),t.copy(r).addScaledVector(qs,c);xf.subVectors(e,l);const M=qs.dot(xf),S=$s.dot(xf);if(S>=0&&M<=S)return t.copy(l);const T=M*p-h*S;if(T<=0&&p>=0&&S<=0)return f=p/(p-S),t.copy(r).addScaledVector($s,f);const x=_*S-M*v;if(x<=0&&v-_>=0&&M-S>=0)return tg.subVectors(l,o),f=(v-_)/(v-_+(M-S)),t.copy(o).addScaledVector(tg,f);const y=1/(x+T+g);return c=T*y,f=g*y,t.copy(r).addScaledVector(qs,c).addScaledVector($s,f)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Hr{constructor(e=new le(1/0,1/0,1/0),t=new le(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let c=0,f=l.count;c<f;c++)e.isMesh===!0?e.getVertexPosition(c,bi):bi.fromBufferAttribute(l,c),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Dl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Dl.copy(r.boundingBox)),Dl.applyMatrix4(e.matrixWorld),this.union(Dl)}const o=e.children;for(let l=0,c=o.length;l<c;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(no),Ul.subVectors(this.max,no),Ks.subVectors(e.a,no),js.subVectors(e.b,no),Zs.subVectors(e.c,no),Dr.subVectors(js,Ks),Ur.subVectors(Zs,js),ss.subVectors(Ks,Zs);let t=[0,-Dr.z,Dr.y,0,-Ur.z,Ur.y,0,-ss.z,ss.y,Dr.z,0,-Dr.x,Ur.z,0,-Ur.x,ss.z,0,-ss.x,-Dr.y,Dr.x,0,-Ur.y,Ur.x,0,-ss.y,ss.x,0];return!Ef(t,Ks,js,Zs,Ul)||(t=[1,0,0,0,1,0,0,0,1],!Ef(t,Ks,js,Zs,Ul))?!1:(Fl.crossVectors(Dr,Ur),t=[Fl.x,Fl.y,Fl.z],Ef(t,Ks,js,Zs,Ul))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ir[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ir[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ir[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ir[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ir[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ir[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ir[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ir[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ir),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ir=[new le,new le,new le,new le,new le,new le,new le,new le],bi=new le,Dl=new Hr,Ks=new le,js=new le,Zs=new le,Dr=new le,Ur=new le,ss=new le,no=new le,Ul=new le,Fl=new le,as=new le;function Ef(s,e,t,r,o){for(let l=0,c=s.length-3;l<=c;l+=3){as.fromArray(s,l);const f=o.x*Math.abs(as.x)+o.y*Math.abs(as.y)+o.z*Math.abs(as.z),h=e.dot(as),p=t.dot(as),_=r.dot(as);if(Math.max(-Math.max(h,p,_),Math.min(h,p,_))>f)return!1}return!0}const sn=new le,Ol=new Et;let Yx=0;class vn extends gs{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Ax,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Ol.fromBufferAttribute(this,t),Ol.applyMatrix3(e),this.setXY(t,Ol.x,Ol.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=eo(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Xn(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=eo(t,this.array)),t}setX(e,t){return this.normalized&&(t=Xn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=eo(t,this.array)),t}setY(e,t){return this.normalized&&(t=Xn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=eo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Xn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=eo(t,this.array)),t}setW(e,t){return this.normalized&&(t=Xn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Xn(t,this.array),r=Xn(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=Xn(t,this.array),r=Xn(r,this.array),o=Xn(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=Xn(t,this.array),r=Xn(r,this.array),o=Xn(o,this.array),l=Xn(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class v0 extends vn{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class x0 extends vn{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class fr extends vn{constructor(e,t,r){super(new Float32Array(e),t,r)}}const qx=new Hr,io=new le,wf=new le;class vs{constructor(e=new le,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):qx.setFromPoints(e).getCenter(r);let o=0;for(let l=0,c=e.length;l<c;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;io.subVectors(e,this.center);const t=io.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(io,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(io.copy(e.center).add(wf)),this.expandByPoint(io.copy(e.center).sub(wf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let $x=0;const ci=new vt,Tf=new fn,Js=new le,Jn=new Hr,ro=new Hr,_n=new le;class Wi extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=ha(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cx(e)?x0:v0)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new ut().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,t,r){return ci.makeTranslation(e,t,r),this.applyMatrix4(ci),this}scale(e,t,r){return ci.makeScale(e,t,r),this.applyMatrix4(ci),this}lookAt(e){return Tf.lookAt(e),Tf.updateMatrix(),this.applyMatrix4(Tf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];r.push(c.x,c.y,c.z||0)}this.setAttribute("position",new fr(r,3))}else{const r=Math.min(e.length,t.count);for(let o=0;o<r;o++){const l=e[o];t.setXYZ(o,l.x,l.y,l.z||0)}e.length>t.count&&st("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new le(-1/0,-1/0,-1/0),new le(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];Jn.setFromBufferAttribute(l),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new le,1/0);return}if(e){const r=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let l=0,c=t.length;l<c;l++){const f=t[l];ro.setFromBufferAttribute(f),this.morphTargetsRelative?(_n.addVectors(Jn.min,ro.min),Jn.expandByPoint(_n),_n.addVectors(Jn.max,ro.max),Jn.expandByPoint(_n)):(Jn.expandByPoint(ro.min),Jn.expandByPoint(ro.max))}Jn.getCenter(r);let o=0;for(let l=0,c=e.count;l<c;l++)_n.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(_n));if(t)for(let l=0,c=t.length;l<c;l++){const f=t[l],h=this.morphTargetsRelative;for(let p=0,_=f.count;p<_;p++)_n.fromBufferAttribute(f,p),h&&(Js.fromBufferAttribute(e,p),_n.add(Js)),o=Math.max(o,r.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;let c=this.getAttribute("tangent");(c===void 0||c.count!==r.count)&&(c=new vn(new Float32Array(4*r.count),4),this.setAttribute("tangent",c));const f=[],h=[];for(let w=0;w<r.count;w++)f[w]=new le,h[w]=new le;const p=new le,_=new le,v=new le,g=new Et,M=new Et,S=new Et,T=new le,x=new le;function y(w,P,z){p.fromBufferAttribute(r,w),_.fromBufferAttribute(r,P),v.fromBufferAttribute(r,z),g.fromBufferAttribute(l,w),M.fromBufferAttribute(l,P),S.fromBufferAttribute(l,z),_.sub(p),v.sub(p),M.sub(g),S.sub(g);const H=1/(M.x*S.y-S.x*M.y);isFinite(H)&&(T.copy(_).multiplyScalar(S.y).addScaledVector(v,-M.y).multiplyScalar(H),x.copy(v).multiplyScalar(M.x).addScaledVector(_,-S.x).multiplyScalar(H),f[w].add(T),f[P].add(T),f[z].add(T),h[w].add(x),h[P].add(x),h[z].add(x))}let F=this.groups;F.length===0&&(F=[{start:0,count:e.count}]);for(let w=0,P=F.length;w<P;++w){const z=F[w],H=z.start,X=z.count;for(let se=H,J=H+X;se<J;se+=3)y(e.getX(se+0),e.getX(se+1),e.getX(se+2))}const B=new le,R=new le,L=new le,C=new le;function D(w){L.fromBufferAttribute(o,w),C.copy(L);const P=f[w];B.copy(P),B.sub(L.multiplyScalar(L.dot(P))).normalize(),R.crossVectors(C,P);const H=R.dot(h[w])<0?-1:1;c.setXYZW(w,B.x,B.y,B.z,H)}for(let w=0,P=F.length;w<P;++w){const z=F[w],H=z.start,X=z.count;for(let se=H,J=H+X;se<J;se+=3)D(e.getX(se+0)),D(e.getX(se+1)),D(e.getX(se+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==t.count)r=new vn(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let g=0,M=r.count;g<M;g++)r.setXYZ(g,0,0,0);const o=new le,l=new le,c=new le,f=new le,h=new le,p=new le,_=new le,v=new le;if(e)for(let g=0,M=e.count;g<M;g+=3){const S=e.getX(g+0),T=e.getX(g+1),x=e.getX(g+2);o.fromBufferAttribute(t,S),l.fromBufferAttribute(t,T),c.fromBufferAttribute(t,x),_.subVectors(c,l),v.subVectors(o,l),_.cross(v),f.fromBufferAttribute(r,S),h.fromBufferAttribute(r,T),p.fromBufferAttribute(r,x),f.add(_),h.add(_),p.add(_),r.setXYZ(S,f.x,f.y,f.z),r.setXYZ(T,h.x,h.y,h.z),r.setXYZ(x,p.x,p.y,p.z)}else for(let g=0,M=t.count;g<M;g+=3)o.fromBufferAttribute(t,g+0),l.fromBufferAttribute(t,g+1),c.fromBufferAttribute(t,g+2),_.subVectors(c,l),v.subVectors(o,l),_.cross(v),r.setXYZ(g+0,_.x,_.y,_.z),r.setXYZ(g+1,_.x,_.y,_.z),r.setXYZ(g+2,_.x,_.y,_.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)_n.fromBufferAttribute(e,t),_n.normalize(),e.setXYZ(t,_n.x,_n.y,_n.z)}toNonIndexed(){function e(f,h){const p=f.array,_=f.itemSize,v=f.normalized,g=new p.constructor(h.length*_);let M=0,S=0;for(let T=0,x=h.length;T<x;T++){f.isInterleavedBufferAttribute?M=h[T]*f.data.stride+f.offset:M=h[T]*_;for(let y=0;y<_;y++)g[S++]=p[M++]}return new vn(g,_,v)}if(this.index===null)return st("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Wi,r=this.index.array,o=this.attributes;for(const f in o){const h=o[f],p=e(h,r);t.setAttribute(f,p)}const l=this.morphAttributes;for(const f in l){const h=[],p=l[f];for(let _=0,v=p.length;_<v;_++){const g=p[_],M=e(g,r);h.push(M)}t.morphAttributes[f]=h}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let f=0,h=c.length;f<h;f++){const p=c[f];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const h=this.parameters;for(const p in h)h[p]!==void 0&&(e[p]=h[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const h in r){const p=r[h];e.data.attributes[h]=p.toJSON(e.data)}const o={};let l=!1;for(const h in this.morphAttributes){const p=this.morphAttributes[h],_=[];for(let v=0,g=p.length;v<g;v++){const M=p[v];_.push(M.toJSON(e.data))}_.length>0&&(o[h]=_,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const f=this.boundingSphere;return f!==null&&(e.data.boundingSphere=f.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const o=e.attributes;for(const p in o){const _=o[p];this.setAttribute(p,_.clone(t))}const l=e.morphAttributes;for(const p in l){const _=[],v=l[p];for(let g=0,M=v.length;g<M;g++)_.push(v[g].clone(t));this.morphAttributes[p]=_}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let p=0,_=c.length;p<_;p++){const v=c[p];this.addGroup(v.start,v.count,v.materialIndex)}const f=e.boundingBox;f!==null&&(this.boundingBox=f.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bf=new le,Kx=new le,jx=new ut;class kr{constructor(e=new le(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=bf.subVectors(r,t).cross(Kx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){const o=e.delta(bf),l=this.normal.dot(o);if(l===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return r===!0&&(c<0||c>1)?null:t.copy(e.start).addScaledVector(o,c)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||jx.getNormalMatrix(e),o=this.coplanarPoint(bf).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Zx=0;class pa extends gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zx++}),this.uuid=ha(),this.name="",this.type="Material",this.blending=go,this.side=zr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jg,this.blendDst=Qg,this.blendEquation=sa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=xo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=af,this.stencilZFail=af,this.stencilZPass=af,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){st(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){st(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector2&&r&&r.isVector2||o&&o.isEuler&&r&&r.isEuler||o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(l=>l.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const c=[];for(const f in l){const h=l[f];delete h.metadata,c.push(h)}return c}if(t){const l=o(e.textures),c=o(e.images);l.length>0&&(r.textures=l),c.length>0&&(r.images=c)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new _t().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new kr().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new Et().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const rr=new le,Af=new le,kl=new le,Bl=new le;class y0{constructor(e=new le,t=new le(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=rr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rr.copy(this.origin).addScaledVector(this.direction,t),rr.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){Af.copy(e).add(t).multiplyScalar(.5),kl.copy(t).sub(e).normalize(),Bl.copy(this.origin).sub(Af);const l=e.distanceTo(t)*.5,c=-this.direction.dot(kl),f=Bl.dot(this.direction),h=-Bl.dot(kl),p=Bl.lengthSq(),_=Math.abs(1-c*c);let v,g,M,S;if(_>0)if(v=c*h-f,g=c*f-h,S=l*_,v>=0)if(g>=-S)if(g<=S){const T=1/_;v*=T,g*=T,M=v*(v+c*g+2*f)+g*(c*v+g+2*h)+p}else g=l,v=Math.max(0,-(c*g+f)),M=-v*v+g*(g+2*h)+p;else g=-l,v=Math.max(0,-(c*g+f)),M=-v*v+g*(g+2*h)+p;else g<=-S?(v=Math.max(0,-(-c*l+f)),g=v>0?-l:Math.min(Math.max(-l,-h),l),M=-v*v+g*(g+2*h)+p):g<=S?(v=0,g=Math.min(Math.max(-l,-h),l),M=g*(g+2*h)+p):(v=Math.max(0,-(c*l+f)),g=v>0?l:Math.min(Math.max(-l,-h),l),M=-v*v+g*(g+2*h)+p);else g=c>0?-l:l,v=Math.max(0,-(c*g+f)),M=-v*v+g*(g+2*h)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,v),o&&o.copy(Af).addScaledVector(kl,g),M}intersectSphere(e,t){if(e.radius<0)return null;rr.subVectors(e.center,this.origin);const r=rr.dot(this.direction),o=rr.dot(rr)-r*r,l=e.radius*e.radius;if(o>l)return null;const c=Math.sqrt(l-o),f=r-c,h=r+c;return h<0?null:f<0?this.at(h,t):this.at(f,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,c,f,h;const p=1/this.direction.x,_=1/this.direction.y,v=1/this.direction.z,g=this.origin;return p>=0?(r=(e.min.x-g.x)*p,o=(e.max.x-g.x)*p):(r=(e.max.x-g.x)*p,o=(e.min.x-g.x)*p),_>=0?(l=(e.min.y-g.y)*_,c=(e.max.y-g.y)*_):(l=(e.max.y-g.y)*_,c=(e.min.y-g.y)*_),r>c||l>o||((l>r||isNaN(r))&&(r=l),(c<o||isNaN(o))&&(o=c),v>=0?(f=(e.min.z-g.z)*v,h=(e.max.z-g.z)*v):(f=(e.max.z-g.z)*v,h=(e.min.z-g.z)*v),r>h||f>o)||((f>r||r!==r)&&(r=f),(h<o||o!==o)&&(o=h),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,rr)!==null}intersectTriangle(e,t,r,o,l){const c=this.origin,f=this.direction,h=f.x,p=f.y,_=f.z,v=e.x-c.x,g=e.y-c.y,M=e.z-c.z,S=t.x-c.x,T=t.y-c.y,x=t.z-c.z,y=r.x-c.x,F=r.y-c.y,B=r.z-c.z,R=Math.abs(h),L=Math.abs(p),C=Math.abs(_);let D,w,P,z,H,X,se,J,te,j,G,Y;if(R>=L&&R>=C?(P=h,X=v,te=S,Y=y,h>=0?(D=p,w=_,z=g,H=M,se=T,J=x,j=F,G=B):(D=_,w=p,z=M,H=g,se=x,J=T,j=B,G=F)):L>=C?(P=p,X=g,te=T,Y=F,p>=0?(D=_,w=h,z=M,H=v,se=x,J=S,j=B,G=y):(D=h,w=_,z=v,H=M,se=S,J=x,j=y,G=B)):(P=_,X=M,te=x,Y=B,_>=0?(D=h,w=p,z=v,H=g,se=S,J=T,j=y,G=F):(D=p,w=h,z=g,H=v,se=T,J=S,j=F,G=y)),P===0)return null;const V=D/P,Z=w/P,I=1/P,ie=z-V*X,xe=H-Z*X,ze=se-V*te,Fe=J-Z*te,N=j-V*Y,U=G-Z*Y,K=N*Fe-U*ze,pe=ie*U-xe*N,Te=ze*xe-Fe*ie;if(o){if(K<0||pe<0||Te<0)return null}else if((K<0||pe<0||Te<0)&&(K>0||pe>0||Te>0))return null;const we=K+pe+Te;if(we===0)return null;const tt=I*(K*X+pe*te+Te*Y);return(we>0?tt<0:tt>0)?null:this.at(tt/we,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class S0 extends pa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hr,this.combine=Vd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ng=new vt,os=new y0,zl=new vs,ig=new le,Hl=new le,Vl=new le,Gl=new le,Cf=new le,Wl=new le,rg=new le,Xl=new le;class cn extends fn{constructor(e=new Wi,t=new S0){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=o.length;l<c;l++){const f=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,l=r.morphAttributes.position,c=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const f=this.morphTargetInfluences;if(l&&f){Wl.set(0,0,0);for(let h=0,p=l.length;h<p;h++){const _=f[h],v=l[h];_!==0&&(Cf.fromBufferAttribute(v,e),c?Wl.addScaledVector(Cf,_):Wl.addScaledVector(Cf.sub(t),_))}t.add(Wl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),zl.copy(r.boundingSphere),zl.applyMatrix4(l),os.copy(e.ray).recast(e.near),!(zl.containsPoint(os.origin)===!1&&(os.intersectSphere(zl,ig)===null||os.origin.distanceToSquared(ig)>(e.far-e.near)**2))&&(ng.copy(l).invert(),os.copy(e.ray).applyMatrix4(ng),!(r.boundingBox!==null&&os.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,os)))}_computeIntersections(e,t,r){let o;const l=this.geometry,c=this.material,f=l.index,h=l.attributes.position,p=l.attributes.uv,_=l.attributes.uv1,v=l.attributes.normal,g=l.groups,M=l.drawRange;if(f!==null)if(Array.isArray(c))for(let S=0,T=g.length;S<T;S++){const x=g[S],y=c[x.materialIndex],F=Math.max(x.start,M.start),B=Math.min(f.count,Math.min(x.start+x.count,M.start+M.count));for(let R=F,L=B;R<L;R+=3){const C=f.getX(R),D=f.getX(R+1),w=f.getX(R+2);o=Yl(this,y,e,r,p,_,v,C,D,w),o&&(o.faceIndex=Math.floor(R/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{const S=Math.max(0,M.start),T=Math.min(f.count,M.start+M.count);for(let x=S,y=T;x<y;x+=3){const F=f.getX(x),B=f.getX(x+1),R=f.getX(x+2);o=Yl(this,c,e,r,p,_,v,F,B,R),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}else if(h!==void 0)if(Array.isArray(c))for(let S=0,T=g.length;S<T;S++){const x=g[S],y=c[x.materialIndex],F=Math.max(x.start,M.start),B=Math.min(h.count,Math.min(x.start+x.count,M.start+M.count));for(let R=F,L=B;R<L;R+=3){const C=R,D=R+1,w=R+2;o=Yl(this,y,e,r,p,_,v,C,D,w),o&&(o.faceIndex=Math.floor(R/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{const S=Math.max(0,M.start),T=Math.min(h.count,M.start+M.count);for(let x=S,y=T;x<y;x+=3){const F=x,B=x+1,R=x+2;o=Yl(this,c,e,r,p,_,v,F,B,R),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}}}function Jx(s,e,t,r,o,l,c,f){let h;if(e.side===kn?h=r.intersectTriangle(c,l,o,!0,f):h=r.intersectTriangle(o,l,c,e.side===zr,f),h===null)return null;Xl.copy(f),Xl.applyMatrix4(s.matrixWorld);const p=t.ray.origin.distanceTo(Xl);return p<t.near||p>t.far?null:{distance:p,point:Xl.clone(),object:s}}function Yl(s,e,t,r,o,l,c,f,h,p){s.getVertexPosition(f,Hl),s.getVertexPosition(h,Vl),s.getVertexPosition(p,Gl);const _=Jx(s,e,t,r,Hl,Vl,Gl,rg);if(_){const v=new le;Pi.getBarycoord(rg,Hl,Vl,Gl,v),o&&(_.uv=Pi.getInterpolatedAttribute(o,f,h,p,v,new Et)),l&&(_.uv1=Pi.getInterpolatedAttribute(l,f,h,p,v,new Et)),c&&(_.normal=Pi.getInterpolatedAttribute(c,f,h,p,v,new le),_.normal.dot(r.direction)>0&&_.normal.multiplyScalar(-1));const g={a:f,b:h,c:p,normal:new le,materialIndex:0};Pi.getNormal(Hl,Vl,Gl,g.normal),_.face=g,_.barycoord=v}return _}const so=new kt,sg=new kt,ag=new kt,Qx=new kt,og=new vt,ql=new le,Rf=new vs,lg=new vt,Pf=new y0;class Lf extends cn{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Hm,this.bindMatrix=new vt,this.bindMatrixInverse=new vt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Hr),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let r=0;r<t.count;r++)this.getVertexPosition(r,ql),this.boundingBox.expandByPoint(ql)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vs),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let r=0;r<t.count;r++)this.getVertexPosition(r,ql),this.boundingSphere.expandByPoint(ql)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const r=this.material,o=this.matrixWorld;r!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rf.copy(this.boundingSphere),Rf.applyMatrix4(o),e.ray.intersectsSphere(Rf)!==!1&&(lg.copy(o).invert(),Pf.copy(e.ray).applyMatrix4(lg),!(this.boundingBox!==null&&Pf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Pf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new kt,t=this.geometry.attributes.skinWeight;for(let r=0,o=t.count;r<o;r++){e.fromBufferAttribute(t,r);const l=1/e.manhattanLength();l!==1/0?e.multiplyScalar(l):e.set(1,0,0,0),t.setXYZW(r,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Hm?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===gx?this.bindMatrixInverse.copy(this.bindMatrix).invert():st("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const r=this.skeleton,o=this.geometry;sg.fromBufferAttribute(o.attributes.skinIndex,e),ag.fromBufferAttribute(o.attributes.skinWeight,e),t.isVector4?(so.copy(t),t.set(0,0,0,0)):(so.set(...t,1),t.set(0,0,0)),so.applyMatrix4(this.bindMatrix);for(let l=0;l<4;l++){const c=ag.getComponent(l);if(c!==0){const f=sg.getComponent(l);og.multiplyMatrices(r.bones[f].matrixWorld,r.boneInverses[f]),t.addScaledVector(Qx.copy(so).applyMatrix4(og),c)}}return t.isVector4&&(t.w=so.w),t.applyMatrix4(this.bindMatrixInverse)}}class M0 extends fn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class eh extends In{constructor(e=null,t=1,r=1,o,l,c,f,h,p=Mn,_=Mn,v,g){super(null,c,f,h,p,_,o,l,v,g),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ug=new vt,ey=new vt;class th{constructor(e=[],t=[]){this.uuid=ha(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){st("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let r=0,o=this.bones.length;r<o;r++)this.boneInverses.push(new vt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const r=new vt;this.bones[e]&&r.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(r)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const r=this.bones[e];r&&r.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const r=this.bones[e];r&&(r.parent&&r.parent.isBone?(r.matrix.copy(r.parent.matrixWorld).invert(),r.matrix.multiply(r.matrixWorld)):r.matrix.copy(r.matrixWorld),r.matrix.decompose(r.position,r.quaternion,r.scale))}}update(){const e=this.bones,t=this.boneInverses,r=this.boneMatrices,o=this.boneTexture;for(let l=0,c=e.length;l<c;l++){const f=e[l]?e[l].matrixWorld:ey;ug.multiplyMatrices(f,t[l]),ug.toArray(r,l*16)}o!==null&&(o.needsUpdate=!0)}clone(){return new th(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const r=new eh(t,e,e,hi,di);return r.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=r,this}getBoneByName(e){for(let t=0,r=this.bones.length;t<r;t++){const o=this.bones[t];if(o.name===e)return o}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let r=0,o=e.bones.length;r<o;r++){const l=e.bones[r];let c=t[l];c===void 0&&(st("Skeleton: No bone found with UUID:",l),c=new M0),this.bones.push(c),this.boneInverses.push(new vt().fromArray(e.boneInverses[r]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,r=this.boneInverses;for(let o=0,l=t.length;o<l;o++){const c=t[o];e.bones.push(c.uuid);const f=r[o];e.boneInverses.push(f.toArray())}return e}}class cg extends vn{constructor(e,t,r,o=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Qs=new vt,fg=new vt,$l=[],dg=new Hr,ty=new vt,ao=new cn,oo=new vs;class ny extends cn{constructor(e,t,r){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cg(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<r;o++)this.setMatrixAt(o,ty)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Hr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,Qs),dg.copy(e.boundingBox).applyMatrix4(Qs),this.boundingBox.union(dg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,Qs),oo.copy(e.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(oo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const r=t.morphTargetInfluences,o=this.morphTexture.source.data.data,l=r.length+1,c=e*l+1;for(let f=0;f<r.length;f++)r[f]=o[c+f]}raycast(e,t){const r=this.matrixWorld,o=this.count;if(ao.geometry=this.geometry,ao.material=this.material,ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oo.copy(this.boundingSphere),oo.applyMatrix4(r),e.ray.intersectsSphere(oo)!==!1))for(let l=0;l<o;l++){this.getMatrixAt(l,Qs),fg.multiplyMatrices(r,Qs),ao.matrixWorld=fg,ao.raycast(e,$l);for(let c=0,f=$l.length;c<f;c++){const h=$l[c];h.instanceId=l,h.object=this,t.push(h)}$l.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new cg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const r=t.morphTargetInfluences,o=r.length+1;this.morphTexture===null&&(this.morphTexture=new eh(new Float32Array(o*this.count),o,this.count,qd,di));const l=this.morphTexture.source.data.data;let c=0;for(let p=0;p<r.length;p++)c+=r[p];const f=this.geometry.morphTargetsRelative?1:1-c,h=o*e;return l[h]=f,l.set(r,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ls=new vs,iy=new Et(.5,.5),Kl=new le;class nh{constructor(e=new kr,t=new kr,r=new kr,o=new kr,l=new kr,c=new kr){this.planes=[e,t,r,o,l,c]}set(e,t,r,o,l,c){const f=this.planes;return f[0].copy(e),f[1].copy(t),f[2].copy(r),f[3].copy(o),f[4].copy(l),f[5].copy(c),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Bi,r=!1){const o=this.planes,l=e.elements,c=l[0],f=l[1],h=l[2],p=l[3],_=l[4],v=l[5],g=l[6],M=l[7],S=l[8],T=l[9],x=l[10],y=l[11],F=l[12],B=l[13],R=l[14],L=l[15];if(o[0].setComponents(p-c,M-_,y-S,L-F).normalize(),o[1].setComponents(p+c,M+_,y+S,L+F).normalize(),o[2].setComponents(p+f,M+v,y+T,L+B).normalize(),o[3].setComponents(p-f,M-v,y-T,L-B).normalize(),r)o[4].setComponents(h,g,x,R).normalize(),o[5].setComponents(p-h,M-g,y-x,L-R).normalize();else if(o[4].setComponents(p-h,M-g,y-x,L-R).normalize(),t===Bi)o[5].setComponents(p+h,M+g,y+x,L+R).normalize();else if(t===Mo)o[5].setComponents(h,g,x,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(e){ls.center.set(0,0,0);const t=iy.distanceTo(e.center);return ls.radius=.7071067811865476+t,ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(Kl.x=o.normal.x>0?e.max.x:e.min.x,Kl.y=o.normal.y>0?e.max.y:e.min.y,Kl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Kl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class E0 extends In{constructor(e=[],t=ps,r,o,l,c,f,h,p,_){super(e,t,r,o,l,c,f,h,p,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class wo extends In{constructor(e,t,r=Hi,o,l,c,f=Mn,h=Mn,p,_=dr,v=1){if(_!==dr&&_!==hs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const g={width:e,height:t,depth:v};super(g,o,l,c,f,h,_,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qd(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class ry extends wo{constructor(e,t=Hi,r=ps,o,l,c=Mn,f=Mn,h,p=dr){const _={width:e,height:e,depth:1},v=[_,_,_,_,_,_];super(e,e,t,r,o,l,c,f,h,p),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class w0 extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ma extends Wi{constructor(e=1,t=1,r=1,o=1,l=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:c};const f=this;o=Math.floor(o),l=Math.floor(l),c=Math.floor(c);const h=[],p=[],_=[],v=[];let g=0,M=0;S("z","y","x",-1,-1,r,t,e,c,l,0),S("z","y","x",1,-1,r,t,-e,c,l,1),S("x","z","y",1,1,e,r,t,o,c,2),S("x","z","y",1,-1,e,r,-t,o,c,3),S("x","y","z",1,-1,e,t,r,o,l,4),S("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(h),this.setAttribute("position",new fr(p,3)),this.setAttribute("normal",new fr(_,3)),this.setAttribute("uv",new fr(v,2));function S(T,x,y,F,B,R,L,C,D,w,P){const z=R/D,H=L/w,X=R/2,se=L/2,J=C/2,te=D+1,j=w+1;let G=0,Y=0;const V=new le;for(let Z=0;Z<j;Z++){const I=Z*H-se;for(let ie=0;ie<te;ie++){const xe=ie*z-X;V[T]=xe*F,V[x]=I*B,V[y]=J,p.push(V.x,V.y,V.z),V[T]=0,V[x]=0,V[y]=C>0?1:-1,_.push(V.x,V.y,V.z),v.push(ie/D),v.push(1-Z/w),G+=1}}for(let Z=0;Z<w;Z++)for(let I=0;I<D;I++){const ie=g+I+te*Z,xe=g+I+te*(Z+1),ze=g+(I+1)+te*(Z+1),Fe=g+(I+1)+te*Z;h.push(ie,xe,Fe),h.push(xe,ze,Fe),Y+=6}f.addGroup(M,Y,P),M+=Y,g+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ma(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class _u extends Wi{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,c=t/2,f=Math.floor(r),h=Math.floor(o),p=f+1,_=h+1,v=e/f,g=t/h,M=[],S=[],T=[],x=[];for(let y=0;y<_;y++){const F=y*g-c;for(let B=0;B<p;B++){const R=B*v-l;S.push(R,-F,0),T.push(0,0,1),x.push(B/f),x.push(1-y/h)}}for(let y=0;y<h;y++)for(let F=0;F<f;F++){const B=F+p*y,R=F+p*(y+1),L=F+1+p*(y+1),C=F+1+p*y;M.push(B,R,C),M.push(R,L,C)}this.setIndex(M),this.setAttribute("position",new fr(S,3)),this.setAttribute("normal",new fr(T,3)),this.setAttribute("uv",new fr(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _u(e.width,e.height,e.widthSegments,e.heightSegments)}}function da(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];if(hg(o))o.isRenderTargetTexture?(st("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone();else if(Array.isArray(o))if(hg(o[0])){const l=[];for(let c=0,f=o.length;c<f;c++)l[c]=o[c].clone();e[t][r]=l}else e[t][r]=o.slice();else e[t][r]=o}}return e}function On(s){const e={};for(let t=0;t<s.length;t++){const r=da(s[t]);for(const o in r)e[o]=r[o]}return e}function hg(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function sy(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function T0(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}const ay={clone:da,merge:On};var oy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ly=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gi extends pa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=oy,this.fragmentShader=ly,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=da(e.uniforms),this.uniformsGroups=sy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const c=this.uniforms[o].value;c&&c.isTexture?t.uniforms[o]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[o]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[o]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[o]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[o]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[o]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[o]={type:"m4",value:c.toArray()}:t.uniforms[o]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const r in e.uniforms){const o=e.uniforms[r];switch(this.uniforms[r]={},o.type){case"t":this.uniforms[r].value=t[o.value]||null;break;case"c":this.uniforms[r].value=new _t().setHex(o.value);break;case"v2":this.uniforms[r].value=new Et().fromArray(o.value);break;case"v3":this.uniforms[r].value=new le().fromArray(o.value);break;case"v4":this.uniforms[r].value=new kt().fromArray(o.value);break;case"m3":this.uniforms[r].value=new ut().fromArray(o.value);break;case"m4":this.uniforms[r].value=new vt().fromArray(o.value);break;default:this.uniforms[r].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class uy extends Gi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class pu extends pa{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fu,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class cy extends pa{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fu,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hr,this.combine=Vd,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class fy extends pa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class dy extends pa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Nf={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(pg(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!pg(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function pg(s){try{const e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class hy{constructor(e,t,r){const o=this;let l=!1,c=0,f=0,h;const p=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this._abortController=null,this.itemStart=function(_){f++,l===!1&&o.onStart!==void 0&&o.onStart(_,c,f),l=!0},this.itemEnd=function(_){c++,o.onProgress!==void 0&&o.onProgress(_,c,f),c===f&&(l=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(_){o.onError!==void 0&&o.onError(_)},this.resolveURL=function(_){return _=_.normalize("NFC"),h?h(_):_},this.setURLModifier=function(_){return h=_,this},this.addHandler=function(_,v){return p.push(_,v),this},this.removeHandler=function(_){const v=p.indexOf(_);return v!==-1&&p.splice(v,2),this},this.getHandler=function(_){for(let v=0,g=p.length;v<g;v+=2){const M=p[v],S=p[v+1];if(M.global&&(M.lastIndex=0),M.test(_))return S}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const py=new hy;class ih{constructor(e){this.manager=e!==void 0?e:py,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const r=this;return new Promise(function(o,l){r.load(e,o,t,l)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}ih.DEFAULT_MATERIAL_NAME="__DEFAULT";const ea=new WeakMap;class my extends ih{constructor(e){super(e)}load(e,t,r,o){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const l=this,c=Nf.get(`image:${e}`);if(c!==void 0){if(c.complete===!0)l.manager.itemStart(e),setTimeout(function(){t&&t(c),l.manager.itemEnd(e)},0);else{let v=ea.get(c);v===void 0&&(v=[],ea.set(c,v)),v.push({onLoad:t,onError:o})}return c}const f=Eo("img");function h(){_(),t&&t(this);const v=ea.get(this)||[];for(let g=0;g<v.length;g++){const M=v[g];M.onLoad&&M.onLoad(this)}ea.delete(this),l.manager.itemEnd(e)}function p(v){_(),o&&o(v),Nf.remove(`image:${e}`);const g=ea.get(this)||[];for(let M=0;M<g.length;M++){const S=g[M];S.onError&&S.onError(v)}ea.delete(this),l.manager.itemError(e),l.manager.itemEnd(e)}function _(){f.removeEventListener("load",h,!1),f.removeEventListener("error",p,!1)}return f.addEventListener("load",h,!1),f.addEventListener("error",p,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(f.crossOrigin=this.crossOrigin),Nf.add(`image:${e}`,f),l.manager.itemStart(e),f.src=e,f}}class gy extends ih{constructor(e){super(e)}load(e,t,r,o){const l=new In,c=new my(this.manager);return c.setCrossOrigin(this.crossOrigin),c.setPath(this.path),c.load(e,function(f){l.image=f,l.needsUpdate=!0,t!==void 0&&t(l)},r,o),l}}class rh extends fn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class _y extends rh{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const If=new vt,mg=new le,gg=new le;class b0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nh,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;mg.setFromMatrixPosition(e.matrixWorld),t.position.copy(mg),gg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,r,o){If.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(If,e.coordinateSystem,e.reversedDepth);const l=this._frameExtents,c=o?o.z/l.x:1,f=o?o.w/l.y:1,h=o?o.x/l.x:0,p=o?o.y/l.y:0;e.coordinateSystem===Mo||e.reversedDepth?t.set(.5*c,0,0,.5*c+h,0,.5*f,0,.5*f+p,0,0,1,0,0,0,0,1):t.set(.5*c,0,0,.5*c+h,0,.5*f,0,.5*f+p,0,0,.5,.5,0,0,0,1),t.multiply(If)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const jl=new le,Zl=new _s,Fi=new le;class A0 extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(jl,Zl,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jl,Zl,Fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){super.updateWorldMatrix(e,t,r),this.matrixWorld.decompose(jl,Zl,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jl,Zl,Fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Fr=new le,_g=new Et,vg=new Et;class Qn extends A0{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Nd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(of*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Nd*2*Math.atan(Math.tan(of*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Fr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fr.x,Fr.y).multiplyScalar(-e/Fr.z),Fr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Fr.x,Fr.y).multiplyScalar(-e/Fr.z)}getViewSize(e,t){return this.getViewBounds(e,_g,vg),t.subVectors(vg,_g)}setViewOffset(e,t,r,o,l,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(of*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const c=this.view;if(this.view!==null&&this.view.enabled){const h=c.fullWidth,p=c.fullHeight;l+=c.offsetX*o/h,t-=c.offsetY*r/p,o*=c.width/h,r*=c.height/p}const f=this.filmOffset;f!==0&&(l+=e*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class vy extends b0{constructor(){super(new Qn(90,1,.5,500)),this.isPointLightShadow=!0}}class xy extends rh{constructor(e,t,r=0,o=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=o,this.shadow=new vy}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class sh extends A0{constructor(e=-1,t=1,r=1,o=-1,l=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,c=r+e,f=o+t,h=o-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=p*this.view.offsetX,c=l+p*this.view.width,f-=_*this.view.offsetY,h=f-_*this.view.height}this.projectionMatrix.makeOrthographic(l,c,f,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class yy extends b0{constructor(){super(new sh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Df extends rh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new yy}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const ta=-90,na=1;class Sy extends fn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Qn(ta,na,e,t);o.layers=this.layers,this.add(o);const l=new Qn(ta,na,e,t);l.layers=this.layers,this.add(l);const c=new Qn(ta,na,e,t);c.layers=this.layers,this.add(c);const f=new Qn(ta,na,e,t);f.layers=this.layers,this.add(f);const h=new Qn(ta,na,e,t);h.layers=this.layers,this.add(h);const p=new Qn(ta,na,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,c,f,h]=t;for(const p of t)this.remove(p);if(e===Bi)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Mo)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,c,f,h,p,_]=this.children,v=e.getRenderTarget(),g=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),S=e.xr.enabled;e.xr.enabled=!1;const T=r.texture.generateMipmaps;r.texture.generateMipmaps=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(r,0,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(r,1,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(r,2,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(r,3,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(r,4,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),r.texture.generateMipmaps=T,e.setRenderTarget(r,5,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,_),e.setRenderTarget(v,g,M),e.xr.enabled=S,r.texture.needsPMREMUpdate=!0}}class My extends Qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class C0{static{C0.prototype.isMatrix2=!0}constructor(e,t,r,o){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,r,o)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let r=0;r<4;r++)this.elements[r]=e[r+t];return this}set(e,t,r,o){const l=this.elements;return l[0]=e,l[2]=t,l[1]=r,l[3]=o,this}}function xg(s,e,t,r){const o=Ey(r);switch(t){case f0:return s*e;case qd:return s*e/o.components*o.byteLength;case $d:return s*e/o.components*o.byteLength;case ms:return s*e*2/o.components*o.byteLength;case Kd:return s*e*2/o.components*o.byteLength;case d0:return s*e*3/o.components*o.byteLength;case hi:return s*e*4/o.components*o.byteLength;case jd:return s*e*4/o.components*o.byteLength;case ru:case su:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case au:case ou:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case id:case sd:return Math.max(s,16)*Math.max(e,8)/4;case nd:case rd:return Math.max(s,8)*Math.max(e,8)/2;case ad:case od:case ud:case cd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ld:case uu:case fd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case dd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case hd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case pd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case md:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case gd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case _d:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case vd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case xd:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case yd:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Sd:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Md:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ed:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case wd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Td:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case bd:case Ad:case Cd:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Rd:case Pd:return Math.ceil(s/4)*Math.ceil(e/4)*8;case cu:case Ld:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ey(s){switch(s){case ei:case o0:return{byteLength:1,components:1};case yo:case l0:case Vi:return{byteLength:2,components:1};case Xd:case Yd:return{byteLength:2,components:4};case Hi:case Wd:case di:return{byteLength:4,components:1};case u0:case c0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hd}}));typeof window<"u"&&(window.__THREE__?st("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hd);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function R0(){let s=null,e=!1,t=null,r=null;function o(l,c){r=s.requestAnimationFrame(o),t(l,c)}return{start:function(){e!==!0&&t!==null&&s!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function wy(s){const e=new WeakMap;function t(f,h){const p=f.array,_=f.usage,v=p.byteLength,g=s.createBuffer();s.bindBuffer(h,g),s.bufferData(h,p,_),f.onUploadCallback();let M;if(p instanceof Float32Array)M=s.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)M=s.HALF_FLOAT;else if(p instanceof Uint16Array)f.isFloat16BufferAttribute?M=s.HALF_FLOAT:M=s.UNSIGNED_SHORT;else if(p instanceof Int16Array)M=s.SHORT;else if(p instanceof Uint32Array)M=s.UNSIGNED_INT;else if(p instanceof Int32Array)M=s.INT;else if(p instanceof Int8Array)M=s.BYTE;else if(p instanceof Uint8Array)M=s.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)M=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:g,type:M,bytesPerElement:p.BYTES_PER_ELEMENT,version:f.version,size:v}}function r(f,h,p){const _=h.array,v=h.updateRanges;if(s.bindBuffer(p,f),v.length===0)s.bufferSubData(p,0,_);else{v.sort((M,S)=>M.start-S.start);let g=0;for(let M=1;M<v.length;M++){const S=v[g],T=v[M];T.start<=S.start+S.count+1?S.count=Math.max(S.count,T.start+T.count-S.start):(++g,v[g]=T)}v.length=g+1;for(let M=0,S=v.length;M<S;M++){const T=v[M];s.bufferSubData(p,T.start*_.BYTES_PER_ELEMENT,_,T.start,T.count)}h.clearUpdateRanges()}h.onUploadCallback()}function o(f){return f.isInterleavedBufferAttribute&&(f=f.data),e.get(f)}function l(f){f.isInterleavedBufferAttribute&&(f=f.data);const h=e.get(f);h&&(s.deleteBuffer(h.buffer),e.delete(f))}function c(f,h){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const _=e.get(f);(!_||_.version<f.version)&&e.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const p=e.get(f);if(p===void 0)e.set(f,t(f,h));else if(p.version<f.version){if(p.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,f,h),p.version=f.version}}return{get:o,remove:l,update:c}}var Ty=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,by=`#ifdef USE_ALPHAHASH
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
#endif`,Ay=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ry=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Py=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ly=`#ifdef USE_AOMAP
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
#endif`,Ny=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Iy=`#ifdef USE_BATCHING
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
#endif`,Dy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Oy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ky=`#ifdef USE_IRIDESCENCE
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
#endif`,By=`#ifdef USE_BUMPMAP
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
#endif`,zy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$y=`#define PI 3.141592653589793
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
} // validated`,Ky=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jy=`vec3 transformedNormal = objectNormal;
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
#endif`,Zy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tS="gl_FragColor = linearToOutputTexel( gl_FragColor );",nS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,iS=`#ifdef USE_ENVMAP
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
#endif`,rS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,sS=`#ifdef USE_ENVMAP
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
#endif`,aS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,oS=`#ifdef USE_ENVMAP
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
#endif`,lS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dS=`#ifdef USE_GRADIENTMAP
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
}`,hS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gS=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_S=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,SS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,MS=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,ES=`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,wS=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,TS=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,bS=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,AS=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,CS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,RS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,PS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,LS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,NS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,IS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,DS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,US=`#if defined( USE_POINTS_UV )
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
#endif`,FS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,OS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,BS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,HS=`#ifdef USE_MORPHTARGETS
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
#endif`,VS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,GS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,WS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,XS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,YS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$S=`#ifdef USE_NORMALMAP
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
#endif`,KS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ZS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,JS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,QS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,aM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,oM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,lM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cM=`float getShadowMask() {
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
}`,fM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dM=`#ifdef USE_SKINNING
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
#endif`,hM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pM=`#ifdef USE_SKINNING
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
#endif`,mM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_M=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xM=`#ifdef USE_TRANSMISSION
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
#endif`,yM=`#ifdef USE_TRANSMISSION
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
#endif`,SM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,EM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const TM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bM=`uniform sampler2D t2D;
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
}`,AM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CM=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,PM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LM=`#include <common>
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
}`,NM=`#if DEPTH_PACKING == 3200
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
}`,IM=`#define DISTANCE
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
}`,DM=`#define DISTANCE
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
}`,UM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,FM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OM=`uniform float scale;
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
}`,kM=`uniform vec3 diffuse;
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
}`,BM=`#include <common>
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
}`,zM=`uniform vec3 diffuse;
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
}`,HM=`#define LAMBERT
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
}`,VM=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,GM=`#define MATCAP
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
}`,WM=`#define MATCAP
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
}`,XM=`#define NORMAL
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
}`,YM=`#define NORMAL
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
}`,qM=`#define PHONG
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
}`,$M=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,KM=`#define STANDARD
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
}`,jM=`#define STANDARD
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
}`,ZM=`#define TOON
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
}`,JM=`#define TOON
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
}`,QM=`uniform float size;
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
}`,eE=`uniform vec3 diffuse;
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
}`,tE=`#include <common>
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
}`,nE=`uniform vec3 color;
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
}`,iE=`uniform float rotation;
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
}`,rE=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:Ty,alphahash_pars_fragment:by,alphamap_fragment:Ay,alphamap_pars_fragment:Cy,alphatest_fragment:Ry,alphatest_pars_fragment:Py,aomap_fragment:Ly,aomap_pars_fragment:Ny,batching_pars_vertex:Iy,batching_vertex:Dy,begin_vertex:Uy,beginnormal_vertex:Fy,bsdfs:Oy,iridescence_fragment:ky,bumpmap_pars_fragment:By,clipping_planes_fragment:zy,clipping_planes_pars_fragment:Hy,clipping_planes_pars_vertex:Vy,clipping_planes_vertex:Gy,color_fragment:Wy,color_pars_fragment:Xy,color_pars_vertex:Yy,color_vertex:qy,common:$y,cube_uv_reflection_fragment:Ky,defaultnormal_vertex:jy,displacementmap_pars_vertex:Zy,displacementmap_vertex:Jy,emissivemap_fragment:Qy,emissivemap_pars_fragment:eS,colorspace_fragment:tS,colorspace_pars_fragment:nS,envmap_fragment:iS,envmap_common_pars_fragment:rS,envmap_pars_fragment:sS,envmap_pars_vertex:aS,envmap_physical_pars_fragment:_S,envmap_vertex:oS,fog_vertex:lS,fog_pars_vertex:uS,fog_fragment:cS,fog_pars_fragment:fS,gradientmap_pars_fragment:dS,lightmap_pars_fragment:hS,lights_lambert_fragment:pS,lights_lambert_pars_fragment:mS,lights_pars_begin:gS,lights_toon_fragment:vS,lights_toon_pars_fragment:xS,lights_phong_fragment:yS,lights_phong_pars_fragment:SS,lights_physical_fragment:MS,lights_physical_pars_fragment:ES,lights_fragment_begin:wS,lights_fragment_maps:TS,lights_fragment_end:bS,lightprobes_pars_fragment:AS,logdepthbuf_fragment:CS,logdepthbuf_pars_fragment:RS,logdepthbuf_pars_vertex:PS,logdepthbuf_vertex:LS,map_fragment:NS,map_pars_fragment:IS,map_particle_fragment:DS,map_particle_pars_fragment:US,metalnessmap_fragment:FS,metalnessmap_pars_fragment:OS,morphinstance_vertex:kS,morphcolor_vertex:BS,morphnormal_vertex:zS,morphtarget_pars_vertex:HS,morphtarget_vertex:VS,normal_fragment_begin:GS,normal_fragment_maps:WS,normal_pars_fragment:XS,normal_pars_vertex:YS,normal_vertex:qS,normalmap_pars_fragment:$S,clearcoat_normal_fragment_begin:KS,clearcoat_normal_fragment_maps:jS,clearcoat_pars_fragment:ZS,iridescence_pars_fragment:JS,opaque_fragment:QS,packing:eM,premultiplied_alpha_fragment:tM,project_vertex:nM,dithering_fragment:iM,dithering_pars_fragment:rM,roughnessmap_fragment:sM,roughnessmap_pars_fragment:aM,shadowmap_pars_fragment:oM,shadowmap_pars_vertex:lM,shadowmap_vertex:uM,shadowmask_pars_fragment:cM,skinbase_vertex:fM,skinning_pars_vertex:dM,skinning_vertex:hM,skinnormal_vertex:pM,specularmap_fragment:mM,specularmap_pars_fragment:gM,tonemapping_fragment:_M,tonemapping_pars_fragment:vM,transmission_fragment:xM,transmission_pars_fragment:yM,uv_pars_fragment:SM,uv_pars_vertex:MM,uv_vertex:EM,worldpos_vertex:wM,background_vert:TM,background_frag:bM,backgroundCube_vert:AM,backgroundCube_frag:CM,cube_vert:RM,cube_frag:PM,depth_vert:LM,depth_frag:NM,distance_vert:IM,distance_frag:DM,equirect_vert:UM,equirect_frag:FM,linedashed_vert:OM,linedashed_frag:kM,meshbasic_vert:BM,meshbasic_frag:zM,meshlambert_vert:HM,meshlambert_frag:VM,meshmatcap_vert:GM,meshmatcap_frag:WM,meshnormal_vert:XM,meshnormal_frag:YM,meshphong_vert:qM,meshphong_frag:$M,meshphysical_vert:KM,meshphysical_frag:jM,meshtoon_vert:ZM,meshtoon_frag:JM,points_vert:QM,points_frag:eE,shadow_vert:tE,shadow_frag:nE,sprite_vert:iE,sprite_frag:rE},ke={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new le},probesMax:{value:new le},probesResolution:{value:new le}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},ki={basic:{uniforms:On([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:On([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new _t(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:On([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:On([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:On([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new _t(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:On([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:On([ke.points,ke.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:On([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:On([ke.common,ke.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:On([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:On([ke.sprite,ke.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:On([ke.common,ke.displacementmap,{referencePosition:{value:new le},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:On([ke.lights,ke.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};ki.physical={uniforms:On([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};const Jl={r:0,b:0,g:0},sE=new vt,P0=new ut;P0.set(-1,0,0,0,1,0,0,0,1);function aE(s,e,t,r,o,l){const c=new _t(0);let f=o===!0?0:1,h,p,_=null,v=0,g=null;function M(F){let B=F.isScene===!0?F.background:null;if(B&&B.isTexture){const R=F.backgroundBlurriness>0;B=e.get(B,R)}return B}function S(F){let B=!1;const R=M(F);R===null?x(c,f):R&&R.isColor&&(x(R,1),B=!0);const L=s.xr.getEnvironmentBlendMode();L==="additive"?t.buffers.color.setClear(0,0,0,1,l):L==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,l),(s.autoClear||B)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function T(F,B){const R=M(B);R&&(R.isCubeTexture||R.mapping===gu)?(p===void 0&&(p=new cn(new ma(1,1,1),new Gi({name:"BackgroundCubeMaterial",uniforms:da(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(L,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),p.material.uniforms.envMap.value=R,p.material.uniforms.backgroundBlurriness.value=B.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(sE.makeRotationFromEuler(B.backgroundRotation)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(P0),p.material.toneMapped=St.getTransfer(R.colorSpace)!==Ot,(_!==R||v!==R.version||g!==s.toneMapping)&&(p.material.needsUpdate=!0,_=R,v=R.version,g=s.toneMapping),p.layers.enableAll(),F.unshift(p,p.geometry,p.material,0,0,null)):R&&R.isTexture&&(h===void 0&&(h=new cn(new _u(2,2),new Gi({name:"BackgroundMaterial",uniforms:da(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:zr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=R,h.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,h.material.toneMapped=St.getTransfer(R.colorSpace)!==Ot,R.matrixAutoUpdate===!0&&R.updateMatrix(),h.material.uniforms.uvTransform.value.copy(R.matrix),(_!==R||v!==R.version||g!==s.toneMapping)&&(h.material.needsUpdate=!0,_=R,v=R.version,g=s.toneMapping),h.layers.enableAll(),F.unshift(h,h.geometry,h.material,0,0,null))}function x(F,B){F.getRGB(Jl,T0(s)),t.buffers.color.setClear(Jl.r,Jl.g,Jl.b,B,l)}function y(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return c},setClearColor:function(F,B=1){c.set(F),f=B,x(c,f)},getClearAlpha:function(){return f},setClearAlpha:function(F){f=F,x(c,f)},render:S,addToRenderList:T,dispose:y}}function oE(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=g(null);let l=o,c=!1;function f(H,X,se,J,te){let j=!1;const G=v(H,J,se,X);l!==G&&(l=G,p(l.object)),j=M(H,J,se,te),j&&S(H,J,se,te),te!==null&&e.update(te,s.ELEMENT_ARRAY_BUFFER),(j||c)&&(c=!1,R(H,X,se,J),te!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(te).buffer))}function h(){return s.createVertexArray()}function p(H){return s.bindVertexArray(H)}function _(H){return s.deleteVertexArray(H)}function v(H,X,se,J){const te=J.wireframe===!0;let j=r[X.id];j===void 0&&(j={},r[X.id]=j);const G=H.isInstancedMesh===!0?H.id:0;let Y=j[G];Y===void 0&&(Y={},j[G]=Y);let V=Y[se.id];V===void 0&&(V={},Y[se.id]=V);let Z=V[te];return Z===void 0&&(Z=g(h()),V[te]=Z),Z}function g(H){const X=[],se=[],J=[];for(let te=0;te<t;te++)X[te]=0,se[te]=0,J[te]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:se,attributeDivisors:J,object:H,attributes:{},index:null}}function M(H,X,se,J){const te=l.attributes,j=X.attributes;let G=0;const Y=se.getAttributes();for(const V in Y)if(Y[V].location>=0){const I=te[V];let ie=j[V];if(ie===void 0&&(V==="instanceMatrix"&&H.instanceMatrix&&(ie=H.instanceMatrix),V==="instanceColor"&&H.instanceColor&&(ie=H.instanceColor)),I===void 0||I.attribute!==ie||ie&&I.data!==ie.data)return!0;G++}return l.attributesNum!==G||l.index!==J}function S(H,X,se,J){const te={},j=X.attributes;let G=0;const Y=se.getAttributes();for(const V in Y)if(Y[V].location>=0){let I=j[V];I===void 0&&(V==="instanceMatrix"&&H.instanceMatrix&&(I=H.instanceMatrix),V==="instanceColor"&&H.instanceColor&&(I=H.instanceColor));const ie={};ie.attribute=I,I&&I.data&&(ie.data=I.data),te[V]=ie,G++}l.attributes=te,l.attributesNum=G,l.index=J}function T(){const H=l.newAttributes;for(let X=0,se=H.length;X<se;X++)H[X]=0}function x(H){y(H,0)}function y(H,X){const se=l.newAttributes,J=l.enabledAttributes,te=l.attributeDivisors;se[H]=1,J[H]===0&&(s.enableVertexAttribArray(H),J[H]=1),te[H]!==X&&(s.vertexAttribDivisor(H,X),te[H]=X)}function F(){const H=l.newAttributes,X=l.enabledAttributes;for(let se=0,J=X.length;se<J;se++)X[se]!==H[se]&&(s.disableVertexAttribArray(se),X[se]=0)}function B(H,X,se,J,te,j,G){G===!0?s.vertexAttribIPointer(H,X,se,te,j):s.vertexAttribPointer(H,X,se,J,te,j)}function R(H,X,se,J){T();const te=J.attributes,j=se.getAttributes(),G=X.defaultAttributeValues;for(const Y in j){const V=j[Y];if(V.location>=0){let Z=te[Y];if(Z===void 0&&(Y==="instanceMatrix"&&H.instanceMatrix&&(Z=H.instanceMatrix),Y==="instanceColor"&&H.instanceColor&&(Z=H.instanceColor)),Z!==void 0){const I=Z.normalized,ie=Z.itemSize,xe=e.get(Z);if(xe===void 0)continue;const ze=xe.buffer,Fe=xe.type,N=xe.bytesPerElement,U=Fe===s.INT||Fe===s.UNSIGNED_INT||Z.gpuType===Wd;if(Z.isInterleavedBufferAttribute){const K=Z.data,pe=K.stride,Te=Z.offset;if(K.isInstancedInterleavedBuffer){for(let we=0;we<V.locationSize;we++)y(V.location+we,K.meshPerAttribute);H.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let we=0;we<V.locationSize;we++)x(V.location+we);s.bindBuffer(s.ARRAY_BUFFER,ze);for(let we=0;we<V.locationSize;we++)B(V.location+we,ie/V.locationSize,Fe,I,pe*N,(Te+ie/V.locationSize*we)*N,U)}else{if(Z.isInstancedBufferAttribute){for(let K=0;K<V.locationSize;K++)y(V.location+K,Z.meshPerAttribute);H.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let K=0;K<V.locationSize;K++)x(V.location+K);s.bindBuffer(s.ARRAY_BUFFER,ze);for(let K=0;K<V.locationSize;K++)B(V.location+K,ie/V.locationSize,Fe,I,ie*N,ie/V.locationSize*K*N,U)}}else if(G!==void 0){const I=G[Y];if(I!==void 0)switch(I.length){case 2:s.vertexAttrib2fv(V.location,I);break;case 3:s.vertexAttrib3fv(V.location,I);break;case 4:s.vertexAttrib4fv(V.location,I);break;default:s.vertexAttrib1fv(V.location,I)}}}}F()}function L(){P();for(const H in r){const X=r[H];for(const se in X){const J=X[se];for(const te in J){const j=J[te];for(const G in j)_(j[G].object),delete j[G];delete J[te]}}delete r[H]}}function C(H){if(r[H.id]===void 0)return;const X=r[H.id];for(const se in X){const J=X[se];for(const te in J){const j=J[te];for(const G in j)_(j[G].object),delete j[G];delete J[te]}}delete r[H.id]}function D(H){for(const X in r){const se=r[X];for(const J in se){const te=se[J];if(te[H.id]===void 0)continue;const j=te[H.id];for(const G in j)_(j[G].object),delete j[G];delete te[H.id]}}}function w(H){for(const X in r){const se=r[X],J=H.isInstancedMesh===!0?H.id:0,te=se[J];if(te!==void 0){for(const j in te){const G=te[j];for(const Y in G)_(G[Y].object),delete G[Y];delete te[j]}delete se[J],Object.keys(se).length===0&&delete r[X]}}}function P(){z(),c=!0,l!==o&&(l=o,p(l.object))}function z(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:f,reset:P,resetDefaultState:z,dispose:L,releaseStatesOfGeometry:C,releaseStatesOfObject:w,releaseStatesOfProgram:D,initAttributes:T,enableAttribute:x,disableUnusedAttributes:F}}function lE(s,e,t){let r;function o(h){r=h}function l(h,p){s.drawArrays(r,h,p),t.update(p,r,1)}function c(h,p,_){_!==0&&(s.drawArraysInstanced(r,h,p,_),t.update(p,r,_))}function f(h,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,h,0,p,0,_);let g=0;for(let M=0;M<_;M++)g+=p[M];t.update(g,r,1)}this.setMode=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function uE(s,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const D=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(D){return!(D!==hi&&r.convert(D)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(D){const w=D===Vi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==ei&&D!==di&&!w&&r.convert(D)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function h(D){if(D==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const _=h(p);_!==p&&(st("WebGLRenderer:",p,"not supported, using",_,"instead."),p=_);const v=t.logarithmicDepthBuffer===!0,g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&g===!1&&st("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const M=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),S=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),y=s.getParameter(s.MAX_VERTEX_ATTRIBS),F=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),B=s.getParameter(s.MAX_VARYING_VECTORS),R=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=s.getParameter(s.MAX_SAMPLES),C=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:c,textureTypeReadable:f,precision:p,logarithmicDepthBuffer:v,reversedDepthBuffer:g,maxTextures:M,maxVertexTextures:S,maxTextureSize:T,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:F,maxVaryings:B,maxFragmentUniforms:R,maxSamples:L,samples:C}}function cE(s){const e=this;let t=null,r=0,o=!1,l=!1;const c=new kr,f=new ut,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(v,g){const M=v.length!==0||g||r!==0||o;return o=g,r=v.length,M},this.beginShadows=function(){l=!0,_(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(v,g){t=_(v,g,0)},this.setState=function(v,g,M){const S=v.clippingPlanes,T=v.clipIntersection,x=v.clipShadows,y=s.get(v);if(!o||S===null||S.length===0||l&&!x)l?_(null):p();else{const F=l?0:r,B=F*4;let R=y.clippingState||null;h.value=R,R=_(S,g,B,M);for(let L=0;L!==B;++L)R[L]=t[L];y.clippingState=R,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=F}};function p(){h.value!==t&&(h.value=t,h.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function _(v,g,M,S){const T=v!==null?v.length:0;let x=null;if(T!==0){if(x=h.value,S!==!0||x===null){const y=M+T*4,F=g.matrixWorldInverse;f.getNormalMatrix(F),(x===null||x.length<y)&&(x=new Float32Array(y));for(let B=0,R=M;B!==T;++B,R+=4)c.copy(v[B]).applyMatrix4(F,f),c.normal.toArray(x,R),x[R+3]=c.constant}h.value=x,h.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,x}}const aa=4,fE=6,dE=20,hE=256,lo=new sh,yg=new _t;let Uf=null,Ff=0,Of=0,kf=!1;const pE=new le,us=new le;class Id{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,r=.1,o=100,l={}){const{size:c=256,position:f=pE}=l;Uf=this._renderer.getRenderTarget(),Ff=this._renderer.getActiveCubeFace(),Of=this._renderer.getActiveMipmapLevel(),kf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(c);const h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,r,o,h,f),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Uf,Ff,Of),this._renderer.xr.enabled=kf,e.scissorTest=!1,ia(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ps||e.mapping===fa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uf=this._renderer.getRenderTarget(),Ff=this._renderer.getActiveCubeFace(),Of=this._renderer.getActiveMipmapLevel(),kf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:Vi,format:hi,colorSpace:du,depthBuffer:!1},o=Sg(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sg(e,t,r);const{_lodMax:l}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=mE(l)),this._blurMaterial=_E(l,e,t),this._ggxMaterial=gE(l,e,t)}return o}_compileMaterial(e){const t=new cn(new Wi,e);this._renderer.compile(t,lo)}_sceneToCubeUV(e,t,r,o,l){const h=new Qn(90,1,t,r),p=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],v=this._renderer,g=v.autoClear,M=v.toneMapping;v.getClearColor(yg),v.toneMapping=zi,v.autoClear=!1,v.state.buffers.depth.getReversed()&&(v.setRenderTarget(o),v.clearDepth(),v.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new cn(new ma,new S0({name:"PMREM.Background",side:kn,depthWrite:!1,depthTest:!1})));const T=this._backgroundBox,x=T.material;let y=!1;const F=e.background;F?F.isColor&&(x.color.copy(F),e.background=null,y=!0):(x.color.copy(yg),y=!0);for(let B=0;B<6;B++){const R=B%3;R===0?(h.up.set(0,p[B],0),h.position.set(l.x,l.y,l.z),h.lookAt(l.x+_[B],l.y,l.z)):R===1?(h.up.set(0,0,p[B]),h.position.set(l.x,l.y,l.z),h.lookAt(l.x,l.y+_[B],l.z)):(h.up.set(0,p[B],0),h.position.set(l.x,l.y,l.z),h.lookAt(l.x,l.y,l.z+_[B]));const L=this._cubeSize;ia(o,R*L,B>2?L:0,L,L),v.setRenderTarget(o),y&&v.render(T,h),v.render(e,h)}v.toneMapping=M,v.autoClear=g,e.background=F}_textureToCubeUV(e,t){const r=this._renderer,o=e.mapping===ps||e.mapping===fa;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mg());const l=o?this._cubemapMaterial:this._equirectMaterial,c=this._lodMeshes[0];c.material=l;const f=l.uniforms;f.envMap.value=e;const h=this._cubeSize;ia(t,0,0,3*h,2*h),r.setRenderTarget(t),r.render(c,lo)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const o=this._lodMeshes.length;for(let l=1;l<o;l++)this._applyGGXFilter(e,l-1,l);t.autoClear=r}_applyGGXFilter(e,t,r){const o=this._renderer,l=this._pingPongRenderTarget,c=this._ggxMaterial,f=this._lodMeshes[r];f.material=c;const h=c.uniforms,p=r/(this._lodMeshes.length-1),_=t/(this._lodMeshes.length-1),v=Math.sqrt(p*p-_*_),g=p*1.25,M=v*g,{_lodMax:S}=this,T=this._sizeLods[r],x=3*T*(r>S-aa?r-S+aa:0),y=4*(this._cubeSize-T);h.envMap.value=e.texture,h.roughness.value=M,h.mipInt.value=S-t,ia(l,x,y,3*T,2*T),o.setRenderTarget(l),o.render(f,lo),h.envMap.value=l.texture,h.roughness.value=0,h.mipInt.value=S-r,ia(e,x,y,3*T,2*T),o.setRenderTarget(e),o.render(f,lo)}_blur(e,t,r,o){const l=this._pingPongRenderTarget,c=Math.min(o,Math.PI)/Math.SQRT2;this._blurPass(e,l,t,r,c),this._blurPass(l,e,r,r,c)}_blurPass(e,t,r,o,l){const c=this._renderer,f=this._blurMaterial,h=this._lodMeshes[o];h.material=f;const p=f.uniforms;p.envMap.value=e.texture,p.sigma.value=l,p.mipInt.value=this._lodMax-r;const _=this._sizeLods[o],v=3*_*(o>this._lodMax-aa?o-this._lodMax+aa:0),g=4*(this._cubeSize-_);ia(t,v,g,3*_,2*_),c.setRenderTarget(t),c.render(h,lo)}}function mE(s){const e=[],t=[];let r=s;const o=s-aa+1+fE;for(let l=0;l<o;l++){const c=Math.pow(2,r);e.push(c);const f=1/(c-2),h=-f,p=1+f,_=[h,h,p,h,p,p,h,h,p,p,h,p],v=6,g=6,M=3,S=new Float32Array(M*g*v),T=new Float32Array(M*g*v);for(let y=0;y<v;y++){const F=y%3*2/3-1,B=y>2?0:-1,R=[F,B,0,F+2/3,B,0,F+2/3,B+1,0,F,B,0,F+2/3,B+1,0,F,B+1,0];S.set(R,M*g*y);for(let L=0;L<g;L++){const C=_[L*2]*2-1,D=_[L*2+1]*2-1;y===0?us.set(1,D,C):y===1?us.set(-C,1,-D):y===2?us.set(-C,D,1):y===3?us.set(-1,D,-C):y===4?us.set(-C,-1,D):us.set(C,D,-1),us.toArray(T,(y*g+L)*M)}}const x=new Wi;x.setAttribute("position",new vn(S,M)),x.setAttribute("outputDirection",new vn(T,M)),t.push(new cn(x,null)),r>aa&&r--}return{lodMeshes:t,sizeLods:e}}function Sg(s,e,t){const r=new Li(s,e,t);return r.texture.mapping=gu,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function ia(s,e,t,r,o){s.viewport.set(e,t,r,o),s.scissor.set(e,t,r,o)}function gE(s,e,t){return new Gi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:hE,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:vu(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ur,depthTest:!1,depthWrite:!1})}function _E(s,e,t){return new Gi({name:"SphericalGaussianBlur",defines:{SAMPLES:dE,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:vu(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:ur,depthTest:!1,depthWrite:!1})}function Mg(){return new Gi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vu(),fragmentShader:`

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
		`,blending:ur,depthTest:!1,depthWrite:!1})}function Eg(){return new Gi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ur,depthTest:!1,depthWrite:!1})}function vu(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class L0 extends Li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new E0(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new ma(5,5,5),l=new Gi({name:"CubemapFromEquirect",uniforms:da(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:kn,blending:ur});l.uniforms.tEquirect.value=t;const c=new cn(o,l),f=t.minFilter;return t.minFilter===ds&&(t.minFilter=Nn),new Sy(1,10,this).update(e,c),t.minFilter=f,c.geometry.dispose(),c.material.dispose(),this}clear(e,t=!0,r=!0,o=!0){const l=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,r,o);e.setRenderTarget(l)}}function vE(s){let e=new WeakMap,t=new WeakMap,r=null;function o(g,M=!1){return g==null?null:M?c(g):l(g)}function l(g){if(g&&g.isTexture){const M=g.mapping;if(M===nf||M===rf)if(e.has(g)){const S=e.get(g).texture;return f(S,g.mapping)}else{const S=g.image;if(S&&S.height>0){const T=new L0(S.height);return T.fromEquirectangularTexture(s,g),e.set(g,T),g.addEventListener("dispose",p),f(T.texture,g.mapping)}else return null}}return g}function c(g){if(g&&g.isTexture){const M=g.mapping,S=M===nf||M===rf,T=M===ps||M===fa;if(S||T){let x=t.get(g);const y=x!==void 0?x.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==y)return r===null&&(r=new Id(s)),x=S?r.fromEquirectangular(g,x):r.fromCubemap(g,x),x.texture.pmremVersion=g.pmremVersion,t.set(g,x),x.texture;if(x!==void 0)return x.texture;{const F=g.image;return S&&F&&F.height>0||T&&F&&h(F)?(r===null&&(r=new Id(s)),x=S?r.fromEquirectangular(g):r.fromCubemap(g),x.texture.pmremVersion=g.pmremVersion,t.set(g,x),g.addEventListener("dispose",_),x.texture):null}}}return g}function f(g,M){return M===nf?g.mapping=ps:M===rf&&(g.mapping=fa),g}function h(g){let M=0;const S=6;for(let T=0;T<S;T++)g[T]!==void 0&&M++;return M===S}function p(g){const M=g.target;M.removeEventListener("dispose",p);const S=e.get(M);S!==void 0&&(e.delete(M),S.dispose())}function _(g){const M=g.target;M.removeEventListener("dispose",_);const S=t.get(M);S!==void 0&&(t.delete(M),S.dispose())}function v(){e=new WeakMap,t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:o,dispose:v}}function xE(s){const e={};function t(r){if(e[r]!==void 0)return e[r];const o=s.getExtension(r);return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&ua("WebGLRenderer: "+r+" extension not supported."),o}}}function yE(s,e,t,r){const o={},l=new WeakMap;function c(v){const g=v.target;g.index!==null&&e.remove(g.index);for(const S in g.attributes)e.remove(g.attributes[S]);g.removeEventListener("dispose",c),delete o[g.id];const M=l.get(g);M&&(e.remove(M),l.delete(g)),r.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function f(v,g){return o[g.id]===!0||(g.addEventListener("dispose",c),o[g.id]=!0,t.memory.geometries++),g}function h(v){const g=v.attributes;for(const M in g)e.update(g[M],s.ARRAY_BUFFER)}function p(v){const g=[],M=v.index,S=v.attributes.position;let T=0;if(S===void 0)return;if(M!==null){const F=M.array;T=M.version;for(let B=0,R=F.length;B<R;B+=3){const L=F[B+0],C=F[B+1],D=F[B+2];g.push(L,C,C,D,D,L)}}else{const F=S.array;T=S.version;for(let B=0,R=F.length/3-1;B<R;B+=3){const L=B+0,C=B+1,D=B+2;g.push(L,C,C,D,D,L)}}const x=new(S.count>=65535?x0:v0)(g,1);x.version=T;const y=l.get(v);y&&e.remove(y),l.set(v,x)}function _(v){const g=l.get(v);if(g){const M=v.index;M!==null&&g.version<M.version&&p(v)}else p(v);return l.get(v)}return{get:f,update:h,getWireframeAttribute:_}}function SE(s,e,t){let r;function o(v){r=v}let l,c;function f(v){l=v.type,c=v.bytesPerElement}function h(v,g){s.drawElements(r,g,l,v*c),t.update(g,r,1)}function p(v,g,M){M!==0&&(s.drawElementsInstanced(r,g,l,v*c,M),t.update(g,r,M))}function _(v,g,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,g,0,l,v,0,M);let T=0;for(let x=0;x<M;x++)T+=g[x];t.update(T,r,1)}this.setMode=o,this.setIndex=f,this.render=h,this.renderInstances=p,this.renderMultiDraw=_}function ME(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,c,f){switch(t.calls++,c){case s.TRIANGLES:t.triangles+=f*(l/3);break;case s.LINES:t.lines+=f*(l/2);break;case s.LINE_STRIP:t.lines+=f*(l-1);break;case s.LINE_LOOP:t.lines+=f*l;break;case s.POINTS:t.points+=f*l;break;default:Pt("WebGLInfo: Unknown draw mode:",c);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function EE(s,e,t){const r=new WeakMap,o=new kt;function l(c,f,h){const p=c.morphTargetInfluences,_=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,v=_!==void 0?_.length:0;let g=r.get(f);if(g===void 0||g.count!==v){let z=function(){w.dispose(),r.delete(f),f.removeEventListener("dispose",z)};var M=z;g!==void 0&&g.texture.dispose();const S=f.morphAttributes.position!==void 0,T=f.morphAttributes.normal!==void 0,x=f.morphAttributes.color!==void 0,y=f.morphAttributes.position||[],F=f.morphAttributes.normal||[],B=f.morphAttributes.color||[];let R=0;S===!0&&(R=1),T===!0&&(R=2),x===!0&&(R=3);let L=f.attributes.position.count*R,C=1;L>e.maxTextureSize&&(C=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);const D=new Float32Array(L*C*4*v),w=new p0(D,L,C,v);w.type=di,w.needsUpdate=!0;const P=R*4;for(let H=0;H<v;H++){const X=y[H],se=F[H],J=B[H],te=L*C*4*H;for(let j=0;j<X.count;j++){const G=j*P;S===!0&&(o.fromBufferAttribute(X,j),D[te+G+0]=o.x,D[te+G+1]=o.y,D[te+G+2]=o.z,D[te+G+3]=0),T===!0&&(o.fromBufferAttribute(se,j),D[te+G+4]=o.x,D[te+G+5]=o.y,D[te+G+6]=o.z,D[te+G+7]=0),x===!0&&(o.fromBufferAttribute(J,j),D[te+G+8]=o.x,D[te+G+9]=o.y,D[te+G+10]=o.z,D[te+G+11]=J.itemSize===4?o.w:1)}}g={count:v,texture:w,size:new Et(L,C)},r.set(f,g),f.addEventListener("dispose",z)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",c.morphTexture,t);else{let S=0;for(let x=0;x<p.length;x++)S+=p[x];const T=f.morphTargetsRelative?1:1-S;h.getUniforms().setValue(s,"morphTargetBaseInfluence",T),h.getUniforms().setValue(s,"morphTargetInfluences",p)}h.getUniforms().setValue(s,"morphTargetsTexture",g.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",g.size)}return{update:l}}function wE(s,e,t,r,o){let l=new WeakMap;function c(p){const _=o.render.frame,v=p.geometry,g=e.get(p,v);if(l.get(g)!==_&&(e.update(g),l.set(g,_)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),l.get(p)!==_&&(t.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,s.ARRAY_BUFFER),l.set(p,_))),p.isSkinnedMesh){const M=p.skeleton;l.get(M)!==_&&(M.update(),l.set(M,_))}return g}function f(){l=new WeakMap}function h(p){const _=p.target;_.removeEventListener("dispose",h),r.releaseStatesOfObject(_),t.remove(_.instanceMatrix),_.instanceColor!==null&&t.remove(_.instanceColor)}return{update:c,dispose:f}}const TE={[e0]:"LINEAR_TONE_MAPPING",[t0]:"REINHARD_TONE_MAPPING",[n0]:"CINEON_TONE_MAPPING",[Gd]:"ACES_FILMIC_TONE_MAPPING",[r0]:"AGX_TONE_MAPPING",[s0]:"NEUTRAL_TONE_MAPPING",[i0]:"CUSTOM_TONE_MAPPING"};function bE(s,e,t,r,o,l){const c=new Li(e,t,{type:s,depthBuffer:o,stencilBuffer:l,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let f=null,h=null;const p=new Wi;p.setAttribute("position",new fr([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new fr([0,2,0,0,2,0],2));const _=new uy({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new cn(p,_),g=new sh(-1,1,1,-1,0,1);let M=null,S=null,T=!1,x,y=null,F=[],B=!1;this.setSize=function(R,L){c.setSize(R,L),f!==null&&f.setSize(R,L),h!==null&&h.setSize(R,L);for(let C=0;C<F.length;C++){const D=F[C];D.setSize&&D.setSize(R,L)}},this.setEffects=function(R){F=R,B=F.length>0&&F[0].isRenderPass===!0;const L=c.width,C=c.height;F.length>0&&f===null&&(f=new Li(L,C,{type:Vi,depthBuffer:!1,stencilBuffer:!1}),h=new Li(L,C,{type:Vi,depthBuffer:!1,stencilBuffer:!1}));for(let D=0;D<F.length;D++){const w=F[D];w.setSize&&w.setSize(L,C)}},this.begin=function(R,L){if(T||R.toneMapping===zi&&F.length===0)return!1;if(y=L,L!==null){const C=L.width,D=L.height;(c.width!==C||c.height!==D)&&this.setSize(C,D)}return B===!1&&R.setRenderTarget(c),x=R.toneMapping,R.toneMapping=zi,!0},this.hasRenderPass=function(){return B},this.end=function(R,L){R.toneMapping=x,T=!0;let C=c,D=f;for(let w=0;w<F.length;w++){const P=F[w];P.enabled!==!1&&(P.render(R,D,C,L),P.needsSwap!==!1&&(C=D,D=D===f?h:f))}if(M!==R.outputColorSpace||S!==R.toneMapping){M=R.outputColorSpace,S=R.toneMapping,_.defines={},St.getTransfer(M)===Ot&&(_.defines.SRGB_TRANSFER="");const w=TE[S];w&&(_.defines[w]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=C.texture,R.setRenderTarget(y),R.render(v,g),y=null,T=!1},this.isCompositing=function(){return T},this.dispose=function(){c.dispose(),f!==null&&f.dispose(),h!==null&&h.dispose(),p.dispose(),_.dispose()}}const N0=new In,Dd=new wo(1,1),I0=new p0,D0=new kx,U0=new E0,wg=[],Tg=[],bg=new Float32Array(16),Ag=new Float32Array(9),Cg=new Float32Array(4);function ga(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let l=wg[o];if(l===void 0&&(l=new Float32Array(o),wg[o]=l),e!==0){r.toArray(l,0);for(let c=1,f=0;c!==e;++c)f+=t,s[c].toArray(l,f)}return l}function dn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function hn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function xu(s,e){let t=Tg[e];t===void 0&&(t=new Int32Array(e),Tg[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function AE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function CE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;s.uniform2fv(this.addr,e),hn(t,e)}}function RE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;s.uniform3fv(this.addr,e),hn(t,e)}}function PE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;s.uniform4fv(this.addr,e),hn(t,e)}}function LE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(dn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(dn(t,r))return;Cg.set(r),s.uniformMatrix2fv(this.addr,!1,Cg),hn(t,r)}}function NE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(dn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(dn(t,r))return;Ag.set(r),s.uniformMatrix3fv(this.addr,!1,Ag),hn(t,r)}}function IE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(dn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(dn(t,r))return;bg.set(r),s.uniformMatrix4fv(this.addr,!1,bg),hn(t,r)}}function DE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function UE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;s.uniform2iv(this.addr,e),hn(t,e)}}function FE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;s.uniform3iv(this.addr,e),hn(t,e)}}function OE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;s.uniform4iv(this.addr,e),hn(t,e)}}function kE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function BE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;s.uniform2uiv(this.addr,e),hn(t,e)}}function zE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;s.uniform3uiv(this.addr,e),hn(t,e)}}function HE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;s.uniform4uiv(this.addr,e),hn(t,e)}}function VE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?(Dd.compareFunction=t.isReversedDepthBuffer()?Jd:Zd,l=Dd):l=N0,t.setTexture2D(e||l,o)}function GE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||D0,o)}function WE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(e||U0,o)}function XE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||I0,o)}function YE(s){switch(s){case 5126:return AE;case 35664:return CE;case 35665:return RE;case 35666:return PE;case 35674:return LE;case 35675:return NE;case 35676:return IE;case 5124:case 35670:return DE;case 35667:case 35671:return UE;case 35668:case 35672:return FE;case 35669:case 35673:return OE;case 5125:return kE;case 36294:return BE;case 36295:return zE;case 36296:return HE;case 35678:case 36198:case 36298:case 36306:case 35682:return VE;case 35679:case 36299:case 36307:return GE;case 35680:case 36300:case 36308:case 36293:return WE;case 36289:case 36303:case 36311:case 36292:return XE}}function qE(s,e){s.uniform1fv(this.addr,e)}function $E(s,e){const t=ga(e,this.size,2);s.uniform2fv(this.addr,t)}function KE(s,e){const t=ga(e,this.size,3);s.uniform3fv(this.addr,t)}function jE(s,e){const t=ga(e,this.size,4);s.uniform4fv(this.addr,t)}function ZE(s,e){const t=ga(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function JE(s,e){const t=ga(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function QE(s,e){const t=ga(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function e1(s,e){s.uniform1iv(this.addr,e)}function t1(s,e){s.uniform2iv(this.addr,e)}function n1(s,e){s.uniform3iv(this.addr,e)}function i1(s,e){s.uniform4iv(this.addr,e)}function r1(s,e){s.uniform1uiv(this.addr,e)}function s1(s,e){s.uniform2uiv(this.addr,e)}function a1(s,e){s.uniform3uiv(this.addr,e)}function o1(s,e){s.uniform4uiv(this.addr,e)}function l1(s,e,t){const r=this.cache,o=e.length,l=xu(t,o);dn(r,l)||(s.uniform1iv(this.addr,l),hn(r,l));let c;this.type===s.SAMPLER_2D_SHADOW?c=Dd:c=N0;for(let f=0;f!==o;++f)t.setTexture2D(e[f]||c,l[f])}function u1(s,e,t){const r=this.cache,o=e.length,l=xu(t,o);dn(r,l)||(s.uniform1iv(this.addr,l),hn(r,l));for(let c=0;c!==o;++c)t.setTexture3D(e[c]||D0,l[c])}function c1(s,e,t){const r=this.cache,o=e.length,l=xu(t,o);dn(r,l)||(s.uniform1iv(this.addr,l),hn(r,l));for(let c=0;c!==o;++c)t.setTextureCube(e[c]||U0,l[c])}function f1(s,e,t){const r=this.cache,o=e.length,l=xu(t,o);dn(r,l)||(s.uniform1iv(this.addr,l),hn(r,l));for(let c=0;c!==o;++c)t.setTexture2DArray(e[c]||I0,l[c])}function d1(s){switch(s){case 5126:return qE;case 35664:return $E;case 35665:return KE;case 35666:return jE;case 35674:return ZE;case 35675:return JE;case 35676:return QE;case 5124:case 35670:return e1;case 35667:case 35671:return t1;case 35668:case 35672:return n1;case 35669:case 35673:return i1;case 5125:return r1;case 36294:return s1;case 36295:return a1;case 36296:return o1;case 35678:case 36198:case 36298:case 36306:case 35682:return l1;case 35679:case 36299:case 36307:return u1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return f1}}class h1{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=YE(t.type)}}class p1{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=d1(t.type)}}class m1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,c=o.length;l!==c;++l){const f=o[l];f.setValue(e,t[f.id],r)}}}const Bf=/(\w+)(\])?(\[|\.)?/g;function Rg(s,e){s.seq.push(e),s.map[e.id]=e}function g1(s,e,t){const r=s.name,o=r.length;for(Bf.lastIndex=0;;){const l=Bf.exec(r),c=Bf.lastIndex;let f=l[1];const h=l[2]==="]",p=l[3];if(h&&(f=f|0),p===void 0||p==="["&&c+2===o){Rg(t,p===void 0?new h1(f,s,e):new p1(f,s,e));break}else{let v=t.map[f];v===void 0&&(v=new m1(f),Rg(t,v)),t=v}}}class lu{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let c=0;c<r;++c){const f=e.getActiveUniform(t,c),h=e.getUniformLocation(t,f.name);g1(f,h,this)}const o=[],l=[];for(const c of this.seq)c.type===e.SAMPLER_2D_SHADOW||c.type===e.SAMPLER_CUBE_SHADOW||c.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(c):l.push(c);o.length>0&&(this.seq=o.concat(l))}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,c=t.length;l!==c;++l){const f=t[l],h=r[f.id];h.needsUpdate!==!1&&f.setValue(e,h.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const c=e[o];c.id in t&&r.push(c)}return r}}function Pg(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const _1=37297;let v1=0;function x1(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let c=o;c<l;c++){const f=c+1;r.push(`${f===e?">":" "} ${f}: ${t[c]}`)}return r.join(`
`)}const Lg=new ut;function y1(s){St._getMatrix(Lg,St.workingColorSpace,s);const e=`mat3( ${Lg.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(s)){case hu:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return st("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Ng(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),l=(s.getShaderInfoLog(e)||"").trim();if(r&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const f=parseInt(c[1]);return t.toUpperCase()+`

`+l+`

`+x1(s.getShaderSource(e),f)}else return l}function S1(s,e){const t=y1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const M1={[e0]:"Linear",[t0]:"Reinhard",[n0]:"Cineon",[Gd]:"ACESFilmic",[r0]:"AgX",[s0]:"Neutral",[i0]:"Custom"};function E1(s,e){const t=M1[e];return t===void 0?(st("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ql=new le;function w1(){St.getLuminanceCoefficients(Ql);const s=Ql.x.toFixed(4),e=Ql.y.toFixed(4),t=Ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function b1(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function A1(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=s.getActiveAttrib(e,o),c=l.name;let f=1;l.type===s.FLOAT_MAT2&&(f=2),l.type===s.FLOAT_MAT3&&(f=3),l.type===s.FLOAT_MAT4&&(f=4),t[c]={type:l.type,location:s.getAttribLocation(e,c),locationSize:f}}return t}function po(s){return s!==""}function Ig(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const C1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ud(s){return s.replace(C1,P1)}const R1=new Map;function P1(s,e){let t=pt[e];if(t===void 0){const r=R1.get(e);if(r!==void 0)t=pt[r],st('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Ud(t)}const L1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ug(s){return s.replace(L1,N1)}function N1(s,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function Fg(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const I1={[iu]:"SHADOWMAP_TYPE_PCF",[fo]:"SHADOWMAP_TYPE_VSM"};function D1(s){return I1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const U1={[ps]:"ENVMAP_TYPE_CUBE",[fa]:"ENVMAP_TYPE_CUBE",[gu]:"ENVMAP_TYPE_CUBE_UV"};function F1(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":U1[s.envMapMode]||"ENVMAP_TYPE_CUBE"}const O1={[fa]:"ENVMAP_MODE_REFRACTION"};function k1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":O1[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const B1={[Vd]:"ENVMAP_BLENDING_MULTIPLY",[px]:"ENVMAP_BLENDING_MIX",[mx]:"ENVMAP_BLENDING_ADD"};function z1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":B1[s.combine]||"ENVMAP_BLENDING_NONE"}function H1(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function V1(s,e,t,r){const o=s.getContext(),l=t.defines;let c=t.vertexShader,f=t.fragmentShader;const h=D1(t),p=F1(t),_=k1(t),v=z1(t),g=H1(t),M=T1(t),S=b1(l),T=o.createProgram();let x,y,F=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(po).join(`
`),x.length>0&&(x+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(po).join(`
`),y.length>0&&(y+=`
`)):(x=[Fg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+_:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),y=[Fg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+_:"",t.envMap?"#define "+v:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?pt.tonemapping_pars_fragment:"",t.toneMapping!==zi?E1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,S1("linearToOutputTexel",t.outputColorSpace),w1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(po).join(`
`)),c=Ud(c),c=Ig(c,t),c=Dg(c,t),f=Ud(f),f=Ig(f,t),f=Dg(f,t),c=Ug(c),f=Ug(f),t.isRawShaderMaterial!==!0&&(F=`#version 300 es
`,x=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,y=["#define varying in",t.glslVersion===Vm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const B=F+x+c,R=F+y+f,L=Pg(o,o.VERTEX_SHADER,B),C=Pg(o,o.FRAGMENT_SHADER,R);o.attachShader(T,L),o.attachShader(T,C),t.index0AttributeName!==void 0?o.bindAttribLocation(T,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(T,0,"position"),o.linkProgram(T);function D(H){if(s.debug.checkShaderErrors){const X=o.getProgramInfoLog(T)||"",se=o.getShaderInfoLog(L)||"",J=o.getShaderInfoLog(C)||"",te=X.trim(),j=se.trim(),G=J.trim();let Y=!0,V=!0;if(o.getProgramParameter(T,o.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,T,L,C);else{const Z=Ng(o,L,"vertex"),I=Ng(o,C,"fragment");Pt("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(T,o.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+te+`
`+Z+`
`+I)}else te!==""?st("WebGLProgram: Program Info Log:",te):(j===""||G==="")&&(V=!1);V&&(H.diagnostics={runnable:Y,programLog:te,vertexShader:{log:j,prefix:x},fragmentShader:{log:G,prefix:y}})}o.deleteShader(L),o.deleteShader(C),w=new lu(o,T),P=A1(o,T)}let w;this.getUniforms=function(){return w===void 0&&D(this),w};let P;this.getAttributes=function(){return P===void 0&&D(this),P};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=o.getProgramParameter(T,_1)),z},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(T),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=v1++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=L,this.fragmentShader=C,this}let G1=0;class W1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){const o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new X1(e),t.set(e,r)),r}}class X1{constructor(e){this.id=G1++,this.code=e,this.usedTimes=0}}function Y1(s){return s===ms||s===uu||s===cu}function q1(s,e,t,r,o,l){const c=new m0,f=new W1,h=new Set,p=[],_=new Map,v=r.logarithmicDepthBuffer;let g=r.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(w){return h.add(w),w===0?"uv":`uv${w}`}function T(w,P,z,H,X,se){const J=H.fog,te=X.geometry,j=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?H.environment:null,G=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,Y=e.get(w.envMap||j,G),V=Y&&Y.mapping===gu?Y.image.height:null,Z=M[w.type];w.precision!==null&&(g=r.getMaxPrecision(w.precision),g!==w.precision&&st("WebGLProgram.getParameters:",w.precision,"not supported, using",g,"instead."));const I=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,ie=I!==void 0?I.length:0;let xe=0;te.morphAttributes.position!==void 0&&(xe=1),te.morphAttributes.normal!==void 0&&(xe=2),te.morphAttributes.color!==void 0&&(xe=3);let ze,Fe,N,U;if(Z){const At=ki[Z];ze=At.vertexShader,Fe=At.fragmentShader}else{ze=w.vertexShader,Fe=w.fragmentShader;const At=f.getVertexShaderStage(w),wt=f.getFragmentShaderStage(w);f.update(w,At,wt),N=At.id,U=wt.id}const K=s.getRenderTarget(),pe=s.state.buffers.depth.getReversed(),Te=X.isInstancedMesh===!0,we=X.isBatchedMesh===!0,tt=!!w.map,Dt=!!w.matcap,lt=!!Y,mt=!!w.aoMap,Ut=!!w.lightMap,ft=!!w.bumpMap&&w.wireframe===!1,Bt=!!w.normalMap,Zt=!!w.displacementMap,nn=!!w.emissiveMap,Nt=!!w.metalnessMap,Xt=!!w.roughnessMap,Q=w.anisotropy>0,an=w.clearcoat>0,bt=w.dispersion>0,O=w.retroreflectivity>0,E=w.iridescence>0,ne=w.sheen>0,ce=w.transmission>0,me=Q&&!!w.anisotropyMap,be=an&&!!w.clearcoatMap,Re=an&&!!w.clearcoatNormalMap,ge=an&&!!w.clearcoatRoughnessMap,ve=E&&!!w.iridescenceMap,Ne=E&&!!w.iridescenceThicknessMap,Ke=ne&&!!w.sheenColorMap,Ie=ne&&!!w.sheenRoughnessMap,Ce=!!w.specularMap,je=!!w.specularColorMap,et=!!w.specularIntensityMap,rt=ce&&!!w.transmissionMap,q=ce&&!!w.thicknessMap,Pe=!!w.gradientMap,_e=!!w.alphaMap,Le=w.alphaTest>0,Be=!!w.alphaHash,ye=!!w.extensions;let Je=zi;w.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Je=s.toneMapping);const qe={shaderID:Z,shaderType:w.type,shaderName:w.name,vertexShader:ze,fragmentShader:Fe,defines:w.defines,customVertexShaderID:N,customFragmentShaderID:U,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:g,batching:we,batchingColor:we&&X._colorsTexture!==null,instancing:Te,instancingColor:Te&&X.instanceColor!==null,instancingMorph:Te&&X.morphTexture!==null,outputColorSpace:K===null?s.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!w.alphaToCoverage,map:tt,matcap:Dt,envMap:lt,envMapMode:lt&&Y.mapping,envMapCubeUVHeight:V,aoMap:mt,lightMap:Ut,bumpMap:ft,normalMap:Bt,displacementMap:Zt,emissiveMap:nn,normalMapObjectSpace:Bt&&w.normalMapType===xx,normalMapTangentSpace:Bt&&w.normalMapType===fu,packedNormalMap:Bt&&w.normalMapType===fu&&Y1(w.normalMap.format),metalnessMap:Nt,roughnessMap:Xt,anisotropy:Q,anisotropyMap:me,clearcoat:an,clearcoatMap:be,clearcoatNormalMap:Re,clearcoatRoughnessMap:ge,dispersion:bt,retroreflection:O,iridescence:E,iridescenceMap:ve,iridescenceThicknessMap:Ne,sheen:ne,sheenColorMap:Ke,sheenRoughnessMap:Ie,specularMap:Ce,specularColorMap:je,specularIntensityMap:et,transmission:ce,transmissionMap:rt,thicknessMap:q,gradientMap:Pe,opaque:w.transparent===!1&&w.blending===go&&w.alphaToCoverage===!1,alphaMap:_e,alphaTest:Le,alphaHash:Be,combine:w.combine,mapUv:tt&&S(w.map.channel),aoMapUv:mt&&S(w.aoMap.channel),lightMapUv:Ut&&S(w.lightMap.channel),bumpMapUv:ft&&S(w.bumpMap.channel),normalMapUv:Bt&&S(w.normalMap.channel),displacementMapUv:Zt&&S(w.displacementMap.channel),emissiveMapUv:nn&&S(w.emissiveMap.channel),metalnessMapUv:Nt&&S(w.metalnessMap.channel),roughnessMapUv:Xt&&S(w.roughnessMap.channel),anisotropyMapUv:me&&S(w.anisotropyMap.channel),clearcoatMapUv:be&&S(w.clearcoatMap.channel),clearcoatNormalMapUv:Re&&S(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&S(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&S(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&S(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ke&&S(w.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&S(w.sheenRoughnessMap.channel),specularMapUv:Ce&&S(w.specularMap.channel),specularColorMapUv:je&&S(w.specularColorMap.channel),specularIntensityMapUv:et&&S(w.specularIntensityMap.channel),transmissionMapUv:rt&&S(w.transmissionMap.channel),thicknessMapUv:q&&S(w.thicknessMap.channel),alphaMapUv:_e&&S(w.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(Bt||Q),vertexNormals:!!te.attributes.normal,vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!te.attributes.uv&&(tt||_e),fog:!!J,useFog:w.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:w.wireframe===!1&&(w.flatShading===!0||te.attributes.normal===void 0&&Bt===!1&&(w.isMeshLambertMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isMeshPhysicalMaterial)),sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:pe,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:te.attributes.position!==void 0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:xe,numSunLights:P.sun.length,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numSunLightShadows:P.sunShadowMap.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numLightProbeGrids:se.length,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:Je,decodeVideoTexture:tt&&w.map.isVideoTexture===!0&&St.getTransfer(w.map.colorSpace)===Ot,decodeVideoTextureEmissive:nn&&w.emissiveMap.isVideoTexture===!0&&St.getTransfer(w.emissiveMap.colorSpace)===Ot,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ri,flipSided:w.side===kn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ye&&w.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&w.extensions.multiDraw===!0||we)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return qe.vertexUv1s=h.has(1),qe.vertexUv2s=h.has(2),qe.vertexUv3s=h.has(3),h.clear(),qe}function x(w){const P=[];if(w.shaderID?P.push(w.shaderID):(P.push(w.customVertexShaderID),P.push(w.customFragmentShaderID)),w.defines!==void 0)for(const z in w.defines)P.push(z),P.push(w.defines[z]);return w.isRawShaderMaterial===!1&&(y(P,w),F(P,w),P.push(s.outputColorSpace)),P.push(w.customProgramCacheKey),P.join()}function y(w,P){w.push(P.precision),w.push(P.outputColorSpace),w.push(P.envMapMode),w.push(P.envMapCubeUVHeight),w.push(P.mapUv),w.push(P.alphaMapUv),w.push(P.lightMapUv),w.push(P.aoMapUv),w.push(P.bumpMapUv),w.push(P.normalMapUv),w.push(P.displacementMapUv),w.push(P.emissiveMapUv),w.push(P.metalnessMapUv),w.push(P.roughnessMapUv),w.push(P.anisotropyMapUv),w.push(P.clearcoatMapUv),w.push(P.clearcoatNormalMapUv),w.push(P.clearcoatRoughnessMapUv),w.push(P.iridescenceMapUv),w.push(P.iridescenceThicknessMapUv),w.push(P.sheenColorMapUv),w.push(P.sheenRoughnessMapUv),w.push(P.specularMapUv),w.push(P.specularColorMapUv),w.push(P.specularIntensityMapUv),w.push(P.transmissionMapUv),w.push(P.thicknessMapUv),w.push(P.combine),w.push(P.fogExp2),w.push(P.sizeAttenuation),w.push(P.morphTargetsCount),w.push(P.morphAttributeCount),w.push(P.numSunLights),w.push(P.numDirLights),w.push(P.numPointLights),w.push(P.numSpotLights),w.push(P.numSpotLightMaps),w.push(P.numHemiLights),w.push(P.numRectAreaLights),w.push(P.numSunLightShadows),w.push(P.numDirLightShadows),w.push(P.numPointLightShadows),w.push(P.numSpotLightShadows),w.push(P.numSpotLightShadowsWithMaps),w.push(P.numLightProbes),w.push(P.shadowMapType),w.push(P.toneMapping),w.push(P.numClippingPlanes),w.push(P.numClipIntersection),w.push(P.depthPacking)}function F(w,P){c.disableAll(),P.instancing&&c.enable(0),P.instancingColor&&c.enable(1),P.instancingMorph&&c.enable(2),P.matcap&&c.enable(3),P.envMap&&c.enable(4),P.normalMapObjectSpace&&c.enable(5),P.normalMapTangentSpace&&c.enable(6),P.clearcoat&&c.enable(7),P.iridescence&&c.enable(8),P.alphaTest&&c.enable(9),P.vertexColors&&c.enable(10),P.vertexAlphas&&c.enable(11),P.vertexUv1s&&c.enable(12),P.vertexUv2s&&c.enable(13),P.vertexUv3s&&c.enable(14),P.vertexTangents&&c.enable(15),P.anisotropy&&c.enable(16),P.alphaHash&&c.enable(17),P.batching&&c.enable(18),P.dispersion&&c.enable(19),P.retroreflection&&c.enable(24),P.batchingColor&&c.enable(20),P.gradientMap&&c.enable(21),P.packedNormalMap&&c.enable(22),P.vertexNormals&&c.enable(23),w.push(c.mask),c.disableAll(),P.fog&&c.enable(0),P.useFog&&c.enable(1),P.flatShading&&c.enable(2),P.logarithmicDepthBuffer&&c.enable(3),P.reversedDepthBuffer&&c.enable(4),P.skinning&&c.enable(5),P.morphTargets&&c.enable(6),P.morphNormals&&c.enable(7),P.morphColors&&c.enable(8),P.premultipliedAlpha&&c.enable(9),P.shadowMapEnabled&&c.enable(10),P.doubleSided&&c.enable(11),P.flipSided&&c.enable(12),P.useDepthPacking&&c.enable(13),P.dithering&&c.enable(14),P.transmission&&c.enable(15),P.sheen&&c.enable(16),P.opaque&&c.enable(17),P.pointsUvs&&c.enable(18),P.decodeVideoTexture&&c.enable(19),P.decodeVideoTextureEmissive&&c.enable(20),P.alphaToCoverage&&c.enable(21),P.numLightProbeGrids>0&&c.enable(22),P.hasPositionAttribute&&c.enable(23),w.push(c.mask)}function B(w){const P=M[w.type];let z;if(P){const H=ki[P];z=ay.clone(H.uniforms)}else z=w.uniforms;return z}function R(w,P){let z=_.get(P);return z!==void 0?++z.usedTimes:(z=new V1(s,P,w,o),p.push(z),_.set(P,z)),z}function L(w){if(--w.usedTimes===0){const P=p.indexOf(w);p[P]=p[p.length-1],p.pop(),_.delete(w.cacheKey),w.destroy()}}function C(w){f.remove(w)}function D(){f.dispose()}return{getParameters:T,getProgramCacheKey:x,getUniforms:B,acquireProgram:R,releaseProgram:L,releaseShaderCache:C,programs:p,dispose:D}}function $1(){let s=new WeakMap;function e(c){return s.has(c)}function t(c){let f=s.get(c);return f===void 0&&(f={},s.set(c,f)),f}function r(c){s.delete(c)}function o(c,f,h){s.get(c)[f]=h}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function K1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Og(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function kg(){const s=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function c(g){let M=0;return g.isInstancedMesh&&(M+=2),g.isSkinnedMesh&&(M+=1),M}function f(g,M,S,T,x,y){let F=s[e];return F===void 0?(F={id:g.id,object:g,geometry:M,material:S,materialVariant:c(g),groupOrder:T,renderOrder:g.renderOrder,z:x,group:y},s[e]=F):(F.id=g.id,F.object=g,F.geometry=M,F.material=S,F.materialVariant=c(g),F.groupOrder=T,F.renderOrder=g.renderOrder,F.z=x,F.group=y),e++,F}function h(g,M,S,T,x,y,F){F.reversedDepth===!0&&(x=-x);const B=f(g,M,S,T,x,y);S.transmission>0?r.push(B):S.transparent===!0?o.push(B):t.push(B)}function p(g,M,S,T,x,y){const F=f(g,M,S,T,x,y);S.transmission>0?r.unshift(F):S.transparent===!0?o.unshift(F):t.unshift(F)}function _(g,M){t.length>1&&t.sort(g||K1),r.length>1&&r.sort(M||Og),o.length>1&&o.sort(M||Og)}function v(){for(let g=e,M=s.length;g<M;g++){const S=s[g];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:h,unshift:p,finish:v,sort:_}}function j1(){let s=new WeakMap;function e(r,o){const l=s.get(r);let c;return l===void 0?(c=new kg,s.set(r,[c])):o>=l.length?(c=new kg,l.push(c)):c=l[o],c}function t(){s=new WeakMap}return{get:e,dispose:t}}function Z1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new le,color:new _t};break;case"SpotLight":t={position:new le,direction:new le,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new le,color:new _t,distance:0,decay:0};break;case"HemisphereLight":t={direction:new le,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":t={color:new _t,position:new le,halfWidth:new le,halfHeight:new le};break}return s[e.id]=t,t}}}function J1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Q1=0;function ew(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function tw(s){const e=new Z1,t=J1(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new le);const o=new le,l=new vt,c=new vt;function f(p){let _=0,v=0,g=0;for(let X=0;X<9;X++)r.probe[X].set(0,0,0);let M=0,S=0,T=0,x=0,y=0,F=0,B=0,R=0,L=0,C=0,D=0,w=0,P=0,z=0;p.sort(ew);for(let X=0,se=p.length;X<se;X++){const J=p[X],te=J.color,j=J.intensity,G=J.distance;let Y=null;if(J.shadow&&J.shadow.map&&(J.shadow.map.texture.format===ms?Y=J.shadow.map.texture:Y=J.shadow.map.depthTexture||J.shadow.map.texture),J.isAmbientLight)_+=te.r*j,v+=te.g*j,g+=te.b*j;else if(J.isLightProbe){for(let V=0;V<9;V++)r.probe[V].addScaledVector(J.sh.coefficients[V],j);z++}else if(J.isSunLight){const V=e.get(J);if(V.color.copy(J.color).multiplyScalar(J.intensity),J.castShadow){const Z=J.shadow,I=t.get(J);I.shadowIntensity=Z.intensity,I.shadowBias=Z.bias,I.shadowNormalBias=Z.normalBias,I.shadowRadius=Z.radius,I.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),r.sunShadow[S]=I,r.sunShadowMap[S]=Y;const ie=Z.getViewportCount();for(let xe=0;xe<ie;xe++)r.sunShadowMatrix[T+xe]=Z.getMatrix(xe),r.sunShadowCascade[T+xe]=Z._cascadeData[xe];T+=ie,S++}r.sun[M]=V,M++}else if(J.isDirectionalLight){const V=e.get(J);if(V.color.copy(J.color).multiplyScalar(J.intensity),J.castShadow){const Z=J.shadow,I=t.get(J);I.shadowIntensity=Z.intensity,I.shadowBias=Z.bias,I.shadowNormalBias=Z.normalBias,I.shadowRadius=Z.radius,I.shadowMapSize=Z.mapSize,r.directionalShadow[x]=I,r.directionalShadowMap[x]=Y,r.directionalShadowMatrix[x]=J.shadow.matrix,L++}r.directional[x]=V,x++}else if(J.isSpotLight){const V=e.get(J);V.position.setFromMatrixPosition(J.matrixWorld),V.color.copy(te).multiplyScalar(j),V.distance=G,V.coneCos=Math.cos(J.angle),V.penumbraCos=Math.cos(J.angle*(1-J.penumbra)),V.decay=J.decay,r.spot[F]=V;const Z=J.shadow;if(J.map&&(r.spotLightMap[w]=J.map,w++,Z.updateMatrices(J),J.castShadow&&P++),r.spotLightMatrix[F]=Z.matrix,J.castShadow){const I=t.get(J);I.shadowIntensity=Z.intensity,I.shadowBias=Z.bias,I.shadowNormalBias=Z.normalBias,I.shadowRadius=Z.radius,I.shadowMapSize=Z.mapSize,r.spotShadow[F]=I,r.spotShadowMap[F]=Y,D++}F++}else if(J.isRectAreaLight){const V=e.get(J);V.color.copy(te).multiplyScalar(j),V.halfWidth.set(J.width*.5,0,0),V.halfHeight.set(0,J.height*.5,0),r.rectArea[B]=V,B++}else if(J.isPointLight){const V=e.get(J);if(V.color.copy(J.color).multiplyScalar(J.intensity),V.distance=J.distance,V.decay=J.decay,J.castShadow){const Z=J.shadow,I=t.get(J);I.shadowIntensity=Z.intensity,I.shadowBias=Z.bias,I.shadowNormalBias=Z.normalBias,I.shadowRadius=Z.radius,I.shadowMapSize=Z.mapSize,I.shadowCameraNear=Z.camera.near,I.shadowCameraFar=Z.camera.far,r.pointShadow[y]=I,r.pointShadowMap[y]=Y,r.pointShadowMatrix[y]=J.shadow.matrix,C++}r.point[y]=V,y++}else if(J.isHemisphereLight){const V=e.get(J);V.skyColor.copy(J.color).multiplyScalar(j),V.groundColor.copy(J.groundColor).multiplyScalar(j),r.hemi[R]=V,R++}}B>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ke.LTC_FLOAT_1,r.rectAreaLTC2=ke.LTC_FLOAT_2):(r.rectAreaLTC1=ke.LTC_HALF_1,r.rectAreaLTC2=ke.LTC_HALF_2)),r.ambient[0]=_,r.ambient[1]=v,r.ambient[2]=g;const H=r.hash;(H.sunLength!==M||H.directionalLength!==x||H.pointLength!==y||H.spotLength!==F||H.rectAreaLength!==B||H.hemiLength!==R||H.numSunShadows!==S||H.numDirectionalShadows!==L||H.numPointShadows!==C||H.numSpotShadows!==D||H.numSpotMaps!==w||H.numLightProbes!==z)&&(r.sun.length=M,r.directional.length=x,r.spot.length=F,r.rectArea.length=B,r.point.length=y,r.hemi.length=R,r.sunShadow.length=S,r.sunShadowMap.length=S,r.sunShadowMatrix.length=T,r.sunShadowCascade.length=T,r.directionalShadow.length=L,r.directionalShadowMap.length=L,r.directionalShadowMatrix.length=L,r.pointShadow.length=C,r.pointShadowMap.length=C,r.pointShadowMatrix.length=C,r.spotShadow.length=D,r.spotShadowMap.length=D,r.spotLightMatrix.length=D+w-P,r.spotLightMap.length=w,r.numSpotLightShadowsWithMaps=P,r.numLightProbes=z,H.sunLength=M,H.directionalLength=x,H.pointLength=y,H.spotLength=F,H.rectAreaLength=B,H.hemiLength=R,H.numSunShadows=S,H.numDirectionalShadows=L,H.numPointShadows=C,H.numSpotShadows=D,H.numSpotMaps=w,H.numLightProbes=z,r.version=Q1++)}function h(p,_){let v=0,g=0,M=0,S=0,T=0,x=0;const y=_.matrixWorldInverse;for(let F=0,B=p.length;F<B;F++){const R=p[F];if(R.isSunLight){const L=r.sun[v];L.direction.setFromMatrixPosition(R.matrixWorld),L.direction.transformDirection(y),v++}else if(R.isDirectionalLight){const L=r.directional[g];L.direction.setFromMatrixPosition(R.matrixWorld),o.setFromMatrixPosition(R.target.matrixWorld),L.direction.sub(o),L.direction.transformDirection(y),g++}else if(R.isSpotLight){const L=r.spot[S];L.position.setFromMatrixPosition(R.matrixWorld),L.position.applyMatrix4(y),L.direction.setFromMatrixPosition(R.matrixWorld),o.setFromMatrixPosition(R.target.matrixWorld),L.direction.sub(o),L.direction.transformDirection(y),S++}else if(R.isRectAreaLight){const L=r.rectArea[T];L.position.setFromMatrixPosition(R.matrixWorld),L.position.applyMatrix4(y),c.identity(),l.copy(R.matrixWorld),l.premultiply(y),c.extractRotation(l),L.halfWidth.set(R.width*.5,0,0),L.halfHeight.set(0,R.height*.5,0),L.halfWidth.applyMatrix4(c),L.halfHeight.applyMatrix4(c),T++}else if(R.isPointLight){const L=r.point[M];L.position.setFromMatrixPosition(R.matrixWorld),L.position.applyMatrix4(y),M++}else if(R.isHemisphereLight){const L=r.hemi[x];L.direction.setFromMatrixPosition(R.matrixWorld),L.direction.transformDirection(y),x++}}}return{setup:f,setupView:h,state:r}}function Bg(s){const e=new tw(s),t=[],r=[],o=[];function l(g){v.camera=g,t.length=0,r.length=0,o.length=0}function c(g){t.push(g)}function f(g){r.push(g)}function h(g){o.push(g)}function p(){e.setup(t)}function _(g){e.setupView(t,g)}const v={lightsArray:t,shadowsArray:r,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:l,state:v,setupLights:p,setupLightsView:_,pushLight:c,pushShadow:f,pushLightProbeGrid:h}}function nw(s){let e=new WeakMap;function t(o,l=0){const c=e.get(o);let f;return c===void 0?(f=new Bg(s),e.set(o,[f])):l>=c.length?(f=new Bg(s),c.push(f)):f=c[l],f}function r(){e=new WeakMap}return{get:t,dispose:r}}const iw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rw=`uniform sampler2D shadow_pass;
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
}`,sw=[new le(1,0,0),new le(-1,0,0),new le(0,1,0),new le(0,-1,0),new le(0,0,1),new le(0,0,-1)],aw=[new le(0,-1,0),new le(0,-1,0),new le(0,0,1),new le(0,0,-1),new le(0,-1,0),new le(0,-1,0)],zg=new vt,uo=new le,zf=new le;function ow(s,e,t){let r=new nh;const o=new Et,l=new Et,c=new kt,f=new fy,h=new dy,p={},_=t.maxTextureSize,v={[zr]:kn,[kn]:zr,[Ri]:Ri},g=new Gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:iw,fragmentShader:rw}),M=g.clone();M.defines.HORIZONTAL_PASS=1;const S=new Wi;S.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new cn(S,g),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=iu;let y=this.type;this.render=function(C,D,w){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||C.length===0)return;this.type===Kv&&(st("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=iu);const P=s.getRenderTarget(),z=s.getActiveCubeFace(),H=s.getActiveMipmapLevel(),X=s.state;X.setBlending(ur),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const se=y!==this.type;se&&D.traverse(function(J){J.material&&(Array.isArray(J.material)?J.material.forEach(te=>te.needsUpdate=!0):J.material.needsUpdate=!0)});for(let J=0,te=C.length;J<te;J++){const j=C[J],G=j.shadow;if(G===void 0){st("WebGLShadowMap:",j,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;o.copy(G.mapSize);const Y=G.getFrameExtents();o.multiply(Y),l.copy(G.mapSize),(o.x>_||o.y>_)&&(o.x>_&&(l.x=Math.floor(_/Y.x),o.x=l.x*Y.x,G.mapSize.x=l.x),o.y>_&&(l.y=Math.floor(_/Y.y),o.y=l.y*Y.y,G.mapSize.y=l.y));const V=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=V,G.map===null||se===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===fo){if(j.isPointLight){st("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Li(o.x,o.y,{format:ms,type:Vi,minFilter:Nn,magFilter:Nn,generateMipmaps:!1}),G.map.texture.name=j.name+".shadowMap",G.map.depthTexture=new wo(o.x,o.y,di),G.map.depthTexture.name=j.name+".shadowMapDepth",G.map.depthTexture.format=dr,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Mn,G.map.depthTexture.magFilter=Mn}else j.isPointLight?(G.map=new L0(o.x),G.map.depthTexture=new ry(o.x,Hi)):(G.map=new Li(o.x,o.y),G.map.depthTexture=new wo(o.x,o.y,Hi)),G.map.depthTexture.name=j.name+".shadowMap",G.map.depthTexture.format=dr,this.type===iu?(G.map.depthTexture.compareFunction=V?Jd:Zd,G.map.depthTexture.minFilter=Nn,G.map.depthTexture.magFilter=Nn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Mn,G.map.depthTexture.magFilter=Mn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==o.x||G.map.height!==o.y)&&G.map.setSize(o.x,o.y);const Z=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();j.isPointLight!==!0&&G.updateMatrices(j,w);for(let I=0;I<Z;I++){const ie=G.getCamera(I);if(j.isPointLight){const xe=G.camera,ze=G.matrix,Fe=j.distance||xe.far;Fe!==xe.far&&(xe.far=Fe,xe.updateProjectionMatrix()),uo.setFromMatrixPosition(j.matrixWorld),xe.position.copy(uo),zf.copy(xe.position),zf.add(sw[I]),xe.up.copy(aw[I]),xe.lookAt(zf),xe.updateMatrixWorld(),ze.makeTranslation(-uo.x,-uo.y,-uo.z),zg.multiplyMatrices(xe.projectionMatrix,xe.matrixWorldInverse),G._frustum.setFromProjectionMatrix(zg,xe.coordinateSystem,xe.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,I),s.clear();else{I===0&&(s.setRenderTarget(G.map),s.clear());const xe=G.getViewport(I);c.set(l.x*xe.x,l.y*xe.y,l.x*xe.z,l.y*xe.w),X.viewport(c)}r=G.getFrustum(I),R(D,w,ie,j,this.type)}G.isPointLightShadow!==!0&&this.type===fo&&F(G,w),G.needsUpdate=!1}y=this.type,x.needsUpdate=!1,s.setRenderTarget(P,z,H)};function F(C,D){const w=e.update(T);g.defines.VSM_SAMPLES!==C.blurSamples&&(g.defines.VSM_SAMPLES=C.blurSamples,M.defines.VSM_SAMPLES=C.blurSamples,g.needsUpdate=!0,M.needsUpdate=!0),C.mapPass===null?C.mapPass=new Li(o.x,o.y,{format:ms,type:Vi}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),g.uniforms.shadow_pass.value=C.map.depthTexture,g.uniforms.resolution.value.set(C.map.width,C.map.height),g.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(D,null,w,g,T,null),M.uniforms.shadow_pass.value=C.mapPass.texture,M.uniforms.resolution.value.set(C.map.width,C.map.height),M.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(D,null,w,M,T,null)}function B(C,D,w,P){let z=null;const H=w.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(H!==void 0)z=H;else if(z=w.isPointLight===!0?h:f,s.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){const X=z.uuid,se=D.uuid;let J=p[X];J===void 0&&(J={},p[X]=J);let te=J[se];te===void 0&&(te=z.clone(),J[se]=te,D.addEventListener("dispose",L)),z=te}if(z.visible=D.visible,z.wireframe=D.wireframe,P===fo?z.side=D.shadowSide!==null?D.shadowSide:D.side:z.side=D.shadowSide!==null?D.shadowSide:v[D.side],z.alphaMap=D.alphaMap,z.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,z.map=D.map,z.clipShadows=D.clipShadows,z.clippingPlanes=D.clippingPlanes,z.clipIntersection=D.clipIntersection,z.displacementMap=D.displacementMap,z.displacementScale=D.displacementScale,z.displacementBias=D.displacementBias,z.wireframeLinewidth=D.wireframeLinewidth,z.linewidth=D.linewidth,w.isPointLight===!0&&z.isMeshDistanceMaterial===!0){const X=s.properties.get(z);X.light=w}return z}function R(C,D,w,P,z){if(C.visible===!1)return;if(C.layers.test(D.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&z===fo)&&(!C.frustumCulled||C.intersectsFrustum(r))){C.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,C.matrixWorld);const se=e.update(C),J=C.material;if(Array.isArray(J)){const te=se.groups;for(let j=0,G=te.length;j<G;j++){const Y=te[j],V=J[Y.materialIndex];if(V&&V.visible){const Z=B(C,V,P,z);C.onBeforeShadow(s,C,D,w,se,Z,Y),s.renderBufferDirect(w,null,se,Z,C,Y),C.onAfterShadow(s,C,D,w,se,Z,Y)}}}else if(J.visible){const te=B(C,J,P,z);C.onBeforeShadow(s,C,D,w,se,te,null),s.renderBufferDirect(w,null,se,te,C,null),C.onAfterShadow(s,C,D,w,se,te,null)}}const X=C.children;for(let se=0,J=X.length;se<J;se++)R(X[se],D,w,P,z)}function L(C){C.target.removeEventListener("dispose",L);for(const w in p){const P=p[w],z=C.target.uuid;z in P&&(P[z].dispose(),delete P[z])}}}function lw(s,e){function t(){let q=!1;const Pe=new kt;let _e=null;const Le=new kt(0,0,0,0);return{setMask:function(Be){_e!==Be&&!q&&(s.colorMask(Be,Be,Be,Be),_e=Be)},setLocked:function(Be){q=Be},setClear:function(Be,ye,Je,qe,At){At===!0&&(Be*=qe,ye*=qe,Je*=qe),Pe.set(Be,ye,Je,qe),Le.equals(Pe)===!1&&(s.clearColor(Be,ye,Je,qe),Le.copy(Pe))},reset:function(){q=!1,_e=null,Le.set(-1,0,0,0)}}}function r(){let q=!1,Pe=!1,_e=null,Le=null,Be=null;return{setReversed:function(ye){if(Pe!==ye){const Je=e.get("EXT_clip_control");ye?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),Pe=ye;const qe=Be;Be=null,this.setClear(qe)}},getReversed:function(){return Pe},setTest:function(ye){ye?K(s.DEPTH_TEST):pe(s.DEPTH_TEST)},setMask:function(ye){_e!==ye&&!q&&(s.depthMask(ye),_e=ye)},setFunc:function(ye){if(Pe&&(ye=Lx[ye]),Le!==ye){switch(ye){case $f:s.depthFunc(s.NEVER);break;case Kf:s.depthFunc(s.ALWAYS);break;case jf:s.depthFunc(s.LESS);break;case xo:s.depthFunc(s.LEQUAL);break;case Zf:s.depthFunc(s.EQUAL);break;case Jf:s.depthFunc(s.GEQUAL);break;case Qf:s.depthFunc(s.GREATER);break;case ed:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Le=ye}},setLocked:function(ye){q=ye},setClear:function(ye){Be!==ye&&(Be=ye,Pe&&(ye=1-ye),s.clearDepth(ye))},reset:function(){q=!1,_e=null,Le=null,Be=null,Pe=!1}}}function o(){let q=!1,Pe=null,_e=null,Le=null,Be=null,ye=null,Je=null,qe=null,At=null;return{setTest:function(wt){q||(wt?K(s.STENCIL_TEST):pe(s.STENCIL_TEST))},setMask:function(wt){Pe!==wt&&!q&&(s.stencilMask(wt),Pe=wt)},setFunc:function(wt,xn,ni){(_e!==wt||Le!==xn||Be!==ni)&&(s.stencilFunc(wt,xn,ni),_e=wt,Le=xn,Be=ni)},setOp:function(wt,xn,ni){(ye!==wt||Je!==xn||qe!==ni)&&(s.stencilOp(wt,xn,ni),ye=wt,Je=xn,qe=ni)},setLocked:function(wt){q=wt},setClear:function(wt){At!==wt&&(s.clearStencil(wt),At=wt)},reset:function(){q=!1,Pe=null,_e=null,Le=null,Be=null,ye=null,Je=null,qe=null,At=null}}}const l=new t,c=new r,f=new o,h=new WeakMap,p=new WeakMap;let _={},v={},g={},M=new WeakMap,S=[],T=null,x=!1,y=null,F=null,B=null,R=null,L=null,C=null,D=null,w=new _t(0,0,0),P=0,z=!1,H=null,X=null,se=null,J=null,te=null;const j=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,Y=0;const V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=Y>=1):V.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=Y>=2);let Z=null,I={};const ie=s.getParameter(s.SCISSOR_BOX),xe=s.getParameter(s.VIEWPORT),ze=new kt().fromArray(ie),Fe=new kt().fromArray(xe);function N(q,Pe,_e,Le){const Be=new Uint8Array(4),ye=s.createTexture();s.bindTexture(q,ye),s.texParameteri(q,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(q,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Je=0;Je<_e;Je++)q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?s.texImage3D(Pe,0,s.RGBA,1,1,Le,0,s.RGBA,s.UNSIGNED_BYTE,Be):s.texImage2D(Pe+Je,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Be);return ye}const U={};U[s.TEXTURE_2D]=N(s.TEXTURE_2D,s.TEXTURE_2D,1),U[s.TEXTURE_CUBE_MAP]=N(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[s.TEXTURE_2D_ARRAY]=N(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),U[s.TEXTURE_3D]=N(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),f.setClear(0),K(s.DEPTH_TEST),c.setFunc(xo),ft(!1),Bt(Om),K(s.CULL_FACE),mt(ur);function K(q){_[q]!==!0&&(s.enable(q),_[q]=!0)}function pe(q){_[q]!==!1&&(s.disable(q),_[q]=!1)}function Te(q,Pe){return g[q]!==Pe?(s.bindFramebuffer(q,Pe),g[q]=Pe,q===s.DRAW_FRAMEBUFFER&&(g[s.FRAMEBUFFER]=Pe),q===s.FRAMEBUFFER&&(g[s.DRAW_FRAMEBUFFER]=Pe),!0):!1}function we(q,Pe){let _e=S,Le=!1;if(q){_e=M.get(Pe),_e===void 0&&(_e=[],M.set(Pe,_e));const Be=q.textures;if(_e.length!==Be.length||_e[0]!==s.COLOR_ATTACHMENT0){for(let ye=0,Je=Be.length;ye<Je;ye++)_e[ye]=s.COLOR_ATTACHMENT0+ye;_e.length=Be.length,Le=!0}}else _e[0]!==s.BACK&&(_e[0]=s.BACK,Le=!0);Le&&s.drawBuffers(_e)}function tt(q){return T!==q?(s.useProgram(q),T=q,!0):!1}const Dt={[sa]:s.FUNC_ADD,[Zv]:s.FUNC_SUBTRACT,[Jv]:s.FUNC_REVERSE_SUBTRACT};Dt[Qv]=s.MIN,Dt[ex]=s.MAX;const lt={[tx]:s.ZERO,[nx]:s.ONE,[ix]:s.SRC_COLOR,[Jg]:s.SRC_ALPHA,[ux]:s.SRC_ALPHA_SATURATE,[ox]:s.DST_COLOR,[sx]:s.DST_ALPHA,[rx]:s.ONE_MINUS_SRC_COLOR,[Qg]:s.ONE_MINUS_SRC_ALPHA,[lx]:s.ONE_MINUS_DST_COLOR,[ax]:s.ONE_MINUS_DST_ALPHA,[cx]:s.CONSTANT_COLOR,[fx]:s.ONE_MINUS_CONSTANT_COLOR,[dx]:s.CONSTANT_ALPHA,[hx]:s.ONE_MINUS_CONSTANT_ALPHA};function mt(q,Pe,_e,Le,Be,ye,Je,qe,At,wt){if(q===ur){x===!0&&(pe(s.BLEND),x=!1);return}if(x===!1&&(K(s.BLEND),x=!0),q!==jv){if(q!==y||wt!==z){if((F!==sa||L!==sa)&&(s.blendEquation(s.FUNC_ADD),F=sa,L=sa),wt)switch(q){case go:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case km:s.blendFunc(s.ONE,s.ONE);break;case Bm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case zm:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Pt("WebGLState: Invalid blending: ",q);break}else switch(q){case go:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case km:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Bm:Pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zm:Pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pt("WebGLState: Invalid blending: ",q);break}B=null,R=null,C=null,D=null,w.set(0,0,0),P=0,y=q,z=wt}return}Be=Be||Pe,ye=ye||_e,Je=Je||Le,(Pe!==F||Be!==L)&&(s.blendEquationSeparate(Dt[Pe],Dt[Be]),F=Pe,L=Be),(_e!==B||Le!==R||ye!==C||Je!==D)&&(s.blendFuncSeparate(lt[_e],lt[Le],lt[ye],lt[Je]),B=_e,R=Le,C=ye,D=Je),(qe.equals(w)===!1||At!==P)&&(s.blendColor(qe.r,qe.g,qe.b,At),w.copy(qe),P=At),y=q,z=!1}function Ut(q,Pe){q.side===Ri?pe(s.CULL_FACE):K(s.CULL_FACE);let _e=q.side===kn;Pe&&(_e=!_e),ft(_e),q.blending===go&&q.transparent===!1?mt(ur):mt(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),c.setFunc(q.depthFunc),c.setTest(q.depthTest),c.setMask(q.depthWrite),l.setMask(q.colorWrite);const Le=q.stencilWrite;f.setTest(Le),Le&&(f.setMask(q.stencilWriteMask),f.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),f.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),nn(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?K(s.SAMPLE_ALPHA_TO_COVERAGE):pe(s.SAMPLE_ALPHA_TO_COVERAGE)}function ft(q){H!==q&&(q?s.frontFace(s.CW):s.frontFace(s.CCW),H=q)}function Bt(q){q!==qv?(K(s.CULL_FACE),q!==X&&(q===Om?s.cullFace(s.BACK):q===$v?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):pe(s.CULL_FACE),X=q}function Zt(q){q!==se&&(G&&s.lineWidth(q),se=q)}function nn(q,Pe,_e){q?(K(s.POLYGON_OFFSET_FILL),(J!==Pe||te!==_e)&&(J=Pe,te=_e,c.getReversed()&&(Pe=-Pe),s.polygonOffset(Pe,_e))):pe(s.POLYGON_OFFSET_FILL)}function Nt(q){q?K(s.SCISSOR_TEST):pe(s.SCISSOR_TEST)}function Xt(q){q===void 0&&(q=s.TEXTURE0+j-1),Z!==q&&(s.activeTexture(q),Z=q)}function Q(q,Pe,_e){_e===void 0&&(Z===null?_e=s.TEXTURE0+j-1:_e=Z);let Le=I[_e];Le===void 0&&(Le={type:void 0,texture:void 0},I[_e]=Le),(Le.type!==q||Le.texture!==Pe)&&(Z!==_e&&(s.activeTexture(_e),Z=_e),s.bindTexture(q,Pe||U[q]),Le.type=q,Le.texture=Pe)}function an(){const q=I[Z];q!==void 0&&q.type!==void 0&&(s.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function bt(){try{s.compressedTexImage2D(...arguments)}catch(q){Pt("WebGLState:",q)}}function O(){try{s.compressedTexImage3D(...arguments)}catch(q){Pt("WebGLState:",q)}}function E(){try{s.texSubImage2D(...arguments)}catch(q){Pt("WebGLState:",q)}}function ne(){try{s.texSubImage3D(...arguments)}catch(q){Pt("WebGLState:",q)}}function ce(){try{s.compressedTexSubImage2D(...arguments)}catch(q){Pt("WebGLState:",q)}}function me(){try{s.compressedTexSubImage3D(...arguments)}catch(q){Pt("WebGLState:",q)}}function be(){try{s.texStorage2D(...arguments)}catch(q){Pt("WebGLState:",q)}}function Re(){try{s.texStorage3D(...arguments)}catch(q){Pt("WebGLState:",q)}}function ge(){try{s.texImage2D(...arguments)}catch(q){Pt("WebGLState:",q)}}function ve(){try{s.texImage3D(...arguments)}catch(q){Pt("WebGLState:",q)}}function Ne(q){return v[q]!==void 0?v[q]:s.getParameter(q)}function Ke(q,Pe){v[q]!==Pe&&(s.pixelStorei(q,Pe),v[q]=Pe)}function Ie(q){ze.equals(q)===!1&&(s.scissor(q.x,q.y,q.z,q.w),ze.copy(q))}function Ce(q){Fe.equals(q)===!1&&(s.viewport(q.x,q.y,q.z,q.w),Fe.copy(q))}function je(q,Pe){let _e=p.get(Pe);_e===void 0&&(_e=new WeakMap,p.set(Pe,_e));let Le=_e.get(q);Le===void 0&&(Le=s.getUniformBlockIndex(Pe,q.name),_e.set(q,Le))}function et(q,Pe){const Le=p.get(Pe).get(q);h.get(Pe)!==Le&&(s.uniformBlockBinding(Pe,Le,q.__bindingPointIndex),h.set(Pe,Le))}function rt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),c.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),_={},v={},Z=null,I={},g={},M=new WeakMap,S=[],T=null,x=!1,y=null,F=null,B=null,R=null,L=null,C=null,D=null,w=new _t(0,0,0),P=0,z=!1,H=null,X=null,se=null,J=null,te=null,ze.set(0,0,s.canvas.width,s.canvas.height),Fe.set(0,0,s.canvas.width,s.canvas.height),l.reset(),c.reset(),f.reset()}return{buffers:{color:l,depth:c,stencil:f},enable:K,disable:pe,bindFramebuffer:Te,drawBuffers:we,useProgram:tt,setBlending:mt,setMaterial:Ut,setFlipSided:ft,setCullFace:Bt,setLineWidth:Zt,setPolygonOffset:nn,setScissorTest:Nt,activeTexture:Xt,bindTexture:Q,unbindTexture:an,compressedTexImage2D:bt,compressedTexImage3D:O,texImage2D:ge,texImage3D:ve,pixelStorei:Ke,getParameter:Ne,updateUBOMapping:je,uniformBlockBinding:et,texStorage2D:be,texStorage3D:Re,texSubImage2D:E,texSubImage3D:ne,compressedTexSubImage2D:ce,compressedTexSubImage3D:me,scissor:Ie,viewport:Ce,reset:rt}}function uw(s,e,t,r,o,l,c){const f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Et,_=new WeakMap,v=new Set;let g;const M=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(O,E){return S?new OffscreenCanvas(O,E):Eo("canvas")}function x(O,E,ne){let ce=1;const me=bt(O);if((me.width>ne||me.height>ne)&&(ce=ne/Math.max(me.width,me.height)),ce<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const be=Math.floor(ce*me.width),Re=Math.floor(ce*me.height);g===void 0&&(g=T(be,Re));const ge=E?T(be,Re):g;return ge.width=be,ge.height=Re,ge.getContext("2d").drawImage(O,0,0,be,Re),st("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+be+"x"+Re+")."),ge}else return"data"in O&&st("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),O;return O}function y(O){return O.generateMipmaps}function F(O){s.generateMipmap(O)}function B(O){return O.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?s.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function R(O,E,ne,ce,me,be=!1){if(O!==null){if(s[O]!==void 0)return s[O];st("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let Re;ce&&(Re=e.get("EXT_texture_norm16"),Re||st("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ge=E;if(E===s.RED&&(ne===s.FLOAT&&(ge=s.R32F),ne===s.HALF_FLOAT&&(ge=s.R16F),ne===s.UNSIGNED_BYTE&&(ge=s.R8),ne===s.UNSIGNED_SHORT&&Re&&(ge=Re.R16_EXT),ne===s.SHORT&&Re&&(ge=Re.R16_SNORM_EXT)),E===s.RED_INTEGER&&(ne===s.UNSIGNED_BYTE&&(ge=s.R8UI),ne===s.UNSIGNED_SHORT&&(ge=s.R16UI),ne===s.UNSIGNED_INT&&(ge=s.R32UI),ne===s.BYTE&&(ge=s.R8I),ne===s.SHORT&&(ge=s.R16I),ne===s.INT&&(ge=s.R32I)),E===s.RG&&(ne===s.FLOAT&&(ge=s.RG32F),ne===s.HALF_FLOAT&&(ge=s.RG16F),ne===s.UNSIGNED_BYTE&&(ge=s.RG8),ne===s.UNSIGNED_SHORT&&Re&&(ge=Re.RG16_EXT),ne===s.SHORT&&Re&&(ge=Re.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(ne===s.UNSIGNED_BYTE&&(ge=s.RG8UI),ne===s.UNSIGNED_SHORT&&(ge=s.RG16UI),ne===s.UNSIGNED_INT&&(ge=s.RG32UI),ne===s.BYTE&&(ge=s.RG8I),ne===s.SHORT&&(ge=s.RG16I),ne===s.INT&&(ge=s.RG32I)),E===s.RGB_INTEGER&&(ne===s.UNSIGNED_BYTE&&(ge=s.RGB8UI),ne===s.UNSIGNED_SHORT&&(ge=s.RGB16UI),ne===s.UNSIGNED_INT&&(ge=s.RGB32UI),ne===s.BYTE&&(ge=s.RGB8I),ne===s.SHORT&&(ge=s.RGB16I),ne===s.INT&&(ge=s.RGB32I)),E===s.RGBA_INTEGER&&(ne===s.UNSIGNED_BYTE&&(ge=s.RGBA8UI),ne===s.UNSIGNED_SHORT&&(ge=s.RGBA16UI),ne===s.UNSIGNED_INT&&(ge=s.RGBA32UI),ne===s.BYTE&&(ge=s.RGBA8I),ne===s.SHORT&&(ge=s.RGBA16I),ne===s.INT&&(ge=s.RGBA32I)),E===s.RGB&&(ne===s.UNSIGNED_SHORT&&Re&&(ge=Re.RGB16_EXT),ne===s.SHORT&&Re&&(ge=Re.RGB16_SNORM_EXT),ne===s.UNSIGNED_INT_5_9_9_9_REV&&(ge=s.RGB9_E5),ne===s.UNSIGNED_INT_10F_11F_11F_REV&&(ge=s.R11F_G11F_B10F)),E===s.RGBA){const ve=be?hu:St.getTransfer(me);ne===s.FLOAT&&(ge=s.RGBA32F),ne===s.HALF_FLOAT&&(ge=s.RGBA16F),ne===s.UNSIGNED_BYTE&&(ge=ve===Ot?s.SRGB8_ALPHA8:s.RGBA8),ne===s.UNSIGNED_SHORT&&Re&&(ge=Re.RGBA16_EXT),ne===s.SHORT&&Re&&(ge=Re.RGBA16_SNORM_EXT),ne===s.UNSIGNED_SHORT_4_4_4_4&&(ge=s.RGBA4),ne===s.UNSIGNED_SHORT_5_5_5_1&&(ge=s.RGB5_A1)}return(ge===s.R16F||ge===s.R32F||ge===s.RG16F||ge===s.RG32F||ge===s.RGBA16F||ge===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function L(O,E){let ne;return O?E===null||E===Hi||E===So?ne=s.DEPTH24_STENCIL8:E===di?ne=s.DEPTH32F_STENCIL8:E===yo&&(ne=s.DEPTH24_STENCIL8,st("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Hi||E===So?ne=s.DEPTH_COMPONENT24:E===di?ne=s.DEPTH_COMPONENT32F:E===yo&&(ne=s.DEPTH_COMPONENT16),ne}function C(O,E){return y(O)===!0||O.isFramebufferTexture&&O.minFilter!==Mn&&O.minFilter!==Nn?Math.log2(Math.max(E.width,E.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?E.mipmaps.length:1}function D(O){const E=O.target;E.removeEventListener("dispose",D),P(E),E.isVideoTexture&&_.delete(E),E.isHTMLTexture&&v.delete(E)}function w(O){const E=O.target;E.removeEventListener("dispose",w),H(E)}function P(O){const E=r.get(O);if(E.__webglInit===void 0)return;const ne=O.source,ce=M.get(ne);if(ce){const me=ce[E.__cacheKey];me.usedTimes--,me.usedTimes===0&&z(O),Object.keys(ce).length===0&&M.delete(ne)}r.remove(O)}function z(O){const E=r.get(O);s.deleteTexture(E.__webglTexture);const ne=O.source,ce=M.get(ne);delete ce[E.__cacheKey],c.memory.textures--}function H(O){const E=r.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),r.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(E.__webglFramebuffer[ce]))for(let me=0;me<E.__webglFramebuffer[ce].length;me++)s.deleteFramebuffer(E.__webglFramebuffer[ce][me]);else s.deleteFramebuffer(E.__webglFramebuffer[ce]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[ce])}else{if(Array.isArray(E.__webglFramebuffer))for(let ce=0;ce<E.__webglFramebuffer.length;ce++)s.deleteFramebuffer(E.__webglFramebuffer[ce]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ce=0;ce<E.__webglColorRenderbuffer.length;ce++)E.__webglColorRenderbuffer[ce]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[ce]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const ne=O.textures;for(let ce=0,me=ne.length;ce<me;ce++){const be=r.get(ne[ce]);be.__webglTexture&&(s.deleteTexture(be.__webglTexture),c.memory.textures--),r.remove(ne[ce])}r.remove(O)}let X=0;function se(){X=0}function J(){return X}function te(O){X=O}function j(){const O=X;return O>=o.maxTextures&&st("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+o.maxTextures),X+=1,O}function G(O){const E=[];return E.push(O.wrapS),E.push(O.wrapT),E.push(O.wrapR||0),E.push(O.magFilter),E.push(O.minFilter),E.push(O.anisotropy),E.push(O.internalFormat),E.push(O.format),E.push(O.type),E.push(O.generateMipmaps),E.push(O.premultiplyAlpha),E.push(O.flipY),E.push(O.unpackAlignment),E.push(O.colorSpace),E.join()}function Y(O,E){const ne=r.get(O);if(O.isVideoTexture&&Q(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&ne.__version!==O.version){const ce=O.image;if(ce===null)st("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)st("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(ne,O,E);return}}else O.isExternalTexture&&(ne.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,ne.__webglTexture,s.TEXTURE0+E)}function V(O,E){const ne=r.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&ne.__version!==O.version){pe(ne,O,E);return}else O.isExternalTexture&&(ne.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,ne.__webglTexture,s.TEXTURE0+E)}function Z(O,E){const ne=r.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&ne.__version!==O.version){pe(ne,O,E);return}t.bindTexture(s.TEXTURE_3D,ne.__webglTexture,s.TEXTURE0+E)}function I(O,E){const ne=r.get(O);if(O.isCubeDepthTexture!==!0&&O.version>0&&ne.__version!==O.version){Te(ne,O,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture,s.TEXTURE0+E)}const ie={[fs]:s.REPEAT,[lr]:s.CLAMP_TO_EDGE,[td]:s.MIRRORED_REPEAT},xe={[Mn]:s.NEAREST,[_x]:s.NEAREST_MIPMAP_NEAREST,[Pl]:s.NEAREST_MIPMAP_LINEAR,[Nn]:s.LINEAR,[sf]:s.LINEAR_MIPMAP_NEAREST,[ds]:s.LINEAR_MIPMAP_LINEAR},ze={[Sx]:s.NEVER,[bx]:s.ALWAYS,[Mx]:s.LESS,[Zd]:s.LEQUAL,[Ex]:s.EQUAL,[Jd]:s.GEQUAL,[wx]:s.GREATER,[Tx]:s.NOTEQUAL};function Fe(O,E){if(E.type===di&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Nn||E.magFilter===sf||E.magFilter===Pl||E.magFilter===ds||E.minFilter===Nn||E.minFilter===sf||E.minFilter===Pl||E.minFilter===ds)&&st("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(O,s.TEXTURE_WRAP_S,ie[E.wrapS]),s.texParameteri(O,s.TEXTURE_WRAP_T,ie[E.wrapT]),(O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY)&&s.texParameteri(O,s.TEXTURE_WRAP_R,ie[E.wrapR]),s.texParameteri(O,s.TEXTURE_MAG_FILTER,xe[E.magFilter]),s.texParameteri(O,s.TEXTURE_MIN_FILTER,xe[E.minFilter]),E.compareFunction&&(s.texParameteri(O,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(O,s.TEXTURE_COMPARE_FUNC,ze[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Mn||E.minFilter!==Pl&&E.minFilter!==ds||E.type===di&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||r.get(E).__currentAnisotropy){const ne=e.get("EXT_texture_filter_anisotropic");s.texParameterf(O,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,o.getMaxAnisotropy())),r.get(E).__currentAnisotropy=E.anisotropy}}}function N(O,E){let ne=!1;O.__webglInit===void 0&&(O.__webglInit=!0,E.addEventListener("dispose",D));const ce=E.source;let me=M.get(ce);me===void 0&&(me={},M.set(ce,me));const be=G(E);if(be!==O.__cacheKey){me[be]===void 0&&(me[be]={texture:s.createTexture(),usedTimes:0},c.memory.textures++,ne=!0),me[be].usedTimes++;const Re=me[O.__cacheKey];Re!==void 0&&(me[O.__cacheKey].usedTimes--,Re.usedTimes===0&&z(E)),O.__cacheKey=be,O.__webglTexture=me[be].texture}return ne}function U(O,E,ne){return Math.floor(Math.floor(O/ne)/E)}function K(O,E,ne,ce){const be=O.updateRanges;if(be.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,ne,ce,E.data);else{be.sort((Ke,Ie)=>Ke.start-Ie.start);let Re=0;for(let Ke=1;Ke<be.length;Ke++){const Ie=be[Re],Ce=be[Ke],je=Ie.start+Ie.count,et=U(Ce.start,E.width,4),rt=U(Ie.start,E.width,4);Ce.start<=je+1&&et===rt&&U(Ce.start+Ce.count-1,E.width,4)===et?Ie.count=Math.max(Ie.count,Ce.start+Ce.count-Ie.start):(++Re,be[Re]=Ce)}be.length=Re+1;const ge=t.getParameter(s.UNPACK_ROW_LENGTH),ve=t.getParameter(s.UNPACK_SKIP_PIXELS),Ne=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let Ke=0,Ie=be.length;Ke<Ie;Ke++){const Ce=be[Ke],je=Math.floor(Ce.start/4),et=Math.ceil(Ce.count/4),rt=je%E.width,q=Math.floor(je/E.width),Pe=et,_e=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,rt),t.pixelStorei(s.UNPACK_SKIP_ROWS,q),t.texSubImage2D(s.TEXTURE_2D,0,rt,q,Pe,_e,ne,ce,E.data)}O.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ge),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ne)}}function pe(O,E,ne){let ce=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ce=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ce=s.TEXTURE_3D);const me=N(O,E),be=E.source;t.bindTexture(ce,O.__webglTexture,s.TEXTURE0+ne);const Re=r.get(be);if(be.version!==Re.__version||me===!0){if(t.activeTexture(s.TEXTURE0+ne),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const _e=St.getPrimaries(St.workingColorSpace),Le=E.colorSpace===Br?null:St.getPrimaries(E.colorSpace),Be=E.colorSpace===Br||_e===Le?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let ve=x(E.image,!1,o.maxTextureSize);ve=an(E,ve);const Ne=l.convert(E.format,E.colorSpace),Ke=l.convert(E.type);let Ie=R(E.internalFormat,Ne,Ke,E.normalized,E.colorSpace,E.isVideoTexture);Fe(ce,E);let Ce;const je=E.mipmaps,et=E.isVideoTexture!==!0,rt=Re.__version===void 0||me===!0,q=be.dataReady,Pe=C(E,ve);if(E.isDepthTexture)Ie=L(E.format===hs,E.type),rt&&(et?t.texStorage2D(s.TEXTURE_2D,1,Ie,ve.width,ve.height):t.texImage2D(s.TEXTURE_2D,0,Ie,ve.width,ve.height,0,Ne,Ke,null));else if(E.isDataTexture)if(je.length>0){et&&rt&&t.texStorage2D(s.TEXTURE_2D,Pe,Ie,je[0].width,je[0].height);for(let _e=0,Le=je.length;_e<Le;_e++)Ce=je[_e],et?q&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,Ce.width,Ce.height,Ne,Ke,Ce.data):t.texImage2D(s.TEXTURE_2D,_e,Ie,Ce.width,Ce.height,0,Ne,Ke,Ce.data);E.generateMipmaps=!1}else et?(rt&&t.texStorage2D(s.TEXTURE_2D,Pe,Ie,ve.width,ve.height),q&&K(E,ve,Ne,Ke)):t.texImage2D(s.TEXTURE_2D,0,Ie,ve.width,ve.height,0,Ne,Ke,ve.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){et&&rt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,Ie,je[0].width,je[0].height,ve.depth);for(let _e=0,Le=je.length;_e<Le;_e++)if(Ce=je[_e],E.format!==hi)if(Ne!==null)if(et){if(q)if(E.layerUpdates.size>0){const Be=xg(Ce.width,Ce.height,E.format,E.type);for(const ye of E.layerUpdates){const Je=Ce.data.subarray(ye*Be/Ce.data.BYTES_PER_ELEMENT,(ye+1)*Be/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,ye,Ce.width,Ce.height,1,Ne,Je)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,0,Ce.width,Ce.height,ve.depth,Ne,Ce.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,_e,Ie,Ce.width,Ce.height,ve.depth,0,Ce.data,0,0);else st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?q&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,0,Ce.width,Ce.height,ve.depth,Ne,Ke,Ce.data):t.texImage3D(s.TEXTURE_2D_ARRAY,_e,Ie,Ce.width,Ce.height,ve.depth,0,Ne,Ke,Ce.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{et&&rt&&t.texStorage2D(s.TEXTURE_2D,Pe,Ie,je[0].width,je[0].height);for(let _e=0,Le=je.length;_e<Le;_e++)Ce=je[_e],E.format!==hi?Ne!==null?et?q&&t.compressedTexSubImage2D(s.TEXTURE_2D,_e,0,0,Ce.width,Ce.height,Ne,Ce.data):t.compressedTexImage2D(s.TEXTURE_2D,_e,Ie,Ce.width,Ce.height,0,Ce.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?q&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,Ce.width,Ce.height,Ne,Ke,Ce.data):t.texImage2D(s.TEXTURE_2D,_e,Ie,Ce.width,Ce.height,0,Ne,Ke,Ce.data)}else if(E.isDataArrayTexture)if(et){if(rt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,Ie,ve.width,ve.height,ve.depth),q)if(E.layerUpdates.size>0){const _e=xg(ve.width,ve.height,E.format,E.type);for(const Le of E.layerUpdates){const Be=ve.data.subarray(Le*_e/ve.data.BYTES_PER_ELEMENT,(Le+1)*_e/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Le,ve.width,ve.height,1,Ne,Ke,Be)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Ne,Ke,ve.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ie,ve.width,ve.height,ve.depth,0,Ne,Ke,ve.data);else if(E.isData3DTexture)et?(rt&&t.texStorage3D(s.TEXTURE_3D,Pe,Ie,ve.width,ve.height,ve.depth),q&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Ne,Ke,ve.data)):t.texImage3D(s.TEXTURE_3D,0,Ie,ve.width,ve.height,ve.depth,0,Ne,Ke,ve.data);else if(E.isFramebufferTexture){if(rt)if(et)t.texStorage2D(s.TEXTURE_2D,Pe,Ie,ve.width,ve.height);else{let _e=ve.width,Le=ve.height;for(let Be=0;Be<Pe;Be++)t.texImage2D(s.TEXTURE_2D,Be,Ie,_e,Le,0,Ne,Ke,null),_e>>=1,Le>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in s){const _e=s.canvas;if(_e.hasAttribute("layoutsubtree")||_e.setAttribute("layoutsubtree","true"),ve.parentNode!==_e){_e.appendChild(ve),v.add(E),_e.onpaint=Le=>{const Be=Le.changedElements;for(const ye of v)Be.includes(ye.image)&&(ye.needsUpdate=!0)},_e.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ve);else{const Be=s.RGBA,ye=s.RGBA,Je=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Be,ye,Je,ve)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(je.length>0){if(et&&rt){const _e=bt(je[0]);t.texStorage2D(s.TEXTURE_2D,Pe,Ie,_e.width,_e.height)}for(let _e=0,Le=je.length;_e<Le;_e++)Ce=je[_e],et?q&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,Ne,Ke,Ce):t.texImage2D(s.TEXTURE_2D,_e,Ie,Ne,Ke,Ce);E.generateMipmaps=!1}else if(et){if(rt){const _e=bt(ve);t.texStorage2D(s.TEXTURE_2D,Pe,Ie,_e.width,_e.height)}q&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ne,Ke,ve)}else t.texImage2D(s.TEXTURE_2D,0,Ie,Ne,Ke,ve);y(E)&&F(ce),Re.__version=be.version,E.onUpdate&&E.onUpdate(E)}O.__version=E.version}function Te(O,E,ne){if(E.image.length!==6)return;const ce=N(O,E),me=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+ne);const be=r.get(me);if(me.version!==be.__version||ce===!0){t.activeTexture(s.TEXTURE0+ne);const Re=St.getPrimaries(St.workingColorSpace),ge=E.colorSpace===Br?null:St.getPrimaries(E.colorSpace),ve=E.colorSpace===Br||Re===ge?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const Ne=E.isCompressedTexture||E.image[0].isCompressedTexture,Ke=E.image[0]&&E.image[0].isDataTexture,Ie=[];for(let ye=0;ye<6;ye++)!Ne&&!Ke?Ie[ye]=x(E.image[ye],!0,o.maxCubemapSize):Ie[ye]=Ke?E.image[ye].image:E.image[ye],Ie[ye]=an(E,Ie[ye]);const Ce=Ie[0],je=l.convert(E.format,E.colorSpace),et=l.convert(E.type),rt=R(E.internalFormat,je,et,E.normalized,E.colorSpace),q=E.isVideoTexture!==!0,Pe=be.__version===void 0||ce===!0,_e=me.dataReady;let Le=C(E,Ce);Fe(s.TEXTURE_CUBE_MAP,E);let Be;if(Ne){q&&Pe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,rt,Ce.width,Ce.height);for(let ye=0;ye<6;ye++){Be=Ie[ye].mipmaps;for(let Je=0;Je<Be.length;Je++){const qe=Be[Je];E.format!==hi?je!==null?q?_e&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Je,0,0,qe.width,qe.height,je,qe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Je,rt,qe.width,qe.height,0,qe.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Je,0,0,qe.width,qe.height,je,et,qe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Je,rt,qe.width,qe.height,0,je,et,qe.data)}}}else{if(Be=E.mipmaps,q&&Pe){Be.length>0&&Le++;const ye=bt(Ie[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,rt,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Ke){q?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Ie[ye].width,Ie[ye].height,je,et,Ie[ye].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,rt,Ie[ye].width,Ie[ye].height,0,je,et,Ie[ye].data);for(let Je=0;Je<Be.length;Je++){const At=Be[Je].image[ye].image;q?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Je+1,0,0,At.width,At.height,je,et,At.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Je+1,rt,At.width,At.height,0,je,et,At.data)}}else{q?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,je,et,Ie[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,rt,je,et,Ie[ye]);for(let Je=0;Je<Be.length;Je++){const qe=Be[Je];q?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Je+1,0,0,je,et,qe.image[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Je+1,rt,je,et,qe.image[ye])}}}y(E)&&F(s.TEXTURE_CUBE_MAP),be.__version=me.version,E.onUpdate&&E.onUpdate(E)}O.__version=E.version}function we(O,E,ne,ce,me,be){const Re=l.convert(ne.format,ne.colorSpace),ge=l.convert(ne.type),ve=R(ne.internalFormat,Re,ge,ne.normalized,ne.colorSpace),Ne=r.get(E),Ke=r.get(ne);if(Ke.__renderTarget=E,!Ne.__hasExternalTextures){const Ie=Math.max(1,E.width>>be),Ce=Math.max(1,E.height>>be);me===s.TEXTURE_3D||me===s.TEXTURE_2D_ARRAY?t.texImage3D(me,be,ve,Ie,Ce,E.depth,0,Re,ge,null):t.texImage2D(me,be,ve,Ie,Ce,0,Re,ge,null)}t.bindFramebuffer(s.FRAMEBUFFER,O),Xt(E)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ce,me,Ke.__webglTexture,0,Nt(E)):(me===s.TEXTURE_2D||me>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ce,me,Ke.__webglTexture,be),t.bindFramebuffer(s.FRAMEBUFFER,null)}function tt(O,E,ne){if(s.bindRenderbuffer(s.RENDERBUFFER,O),E.depthBuffer){const ce=E.depthTexture,me=ce&&ce.isDepthTexture?ce.type:null,be=L(E.stencilBuffer,me),Re=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Xt(E)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Nt(E),be,E.width,E.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,Nt(E),be,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,be,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Re,s.RENDERBUFFER,O)}else{const ce=E.textures;for(let me=0;me<ce.length;me++){const be=ce[me],Re=l.convert(be.format,be.colorSpace),ge=l.convert(be.type),ve=R(be.internalFormat,Re,ge,be.normalized,be.colorSpace);Xt(E)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Nt(E),ve,E.width,E.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,Nt(E),ve,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ve,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Dt(O,E,ne){const ce=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,O),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const me=r.get(E.depthTexture);if(me.__renderTarget=E,(!me.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),ce){if(me.__webglInit===void 0&&(me.__webglInit=!0,E.depthTexture.addEventListener("dispose",D)),me.__webglTexture===void 0){me.__webglTexture=s.createTexture(),t.bindTexture(s.TEXTURE_CUBE_MAP,me.__webglTexture),Fe(s.TEXTURE_CUBE_MAP,E.depthTexture);const Ne=l.convert(E.depthTexture.format),Ke=l.convert(E.depthTexture.type);let Ie;E.depthTexture.format===dr?Ie=s.DEPTH_COMPONENT24:E.depthTexture.format===hs&&(Ie=s.DEPTH24_STENCIL8);for(let Ce=0;Ce<6;Ce++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ie,E.width,E.height,0,Ne,Ke,null)}}else Y(E.depthTexture,0);const be=me.__webglTexture,Re=Nt(E),ge=ce?s.TEXTURE_CUBE_MAP_POSITIVE_X+ne:s.TEXTURE_2D,ve=E.depthTexture.format===hs?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===dr)Xt(E)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ve,ge,be,0,Re):s.framebufferTexture2D(s.FRAMEBUFFER,ve,ge,be,0);else if(E.depthTexture.format===hs)Xt(E)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ve,ge,be,0,Re):s.framebufferTexture2D(s.FRAMEBUFFER,ve,ge,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(O){const E=r.get(O),ne=O.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==O.depthTexture){const ce=O.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ce){const me=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ce.removeEventListener("dispose",me)};ce.addEventListener("dispose",me),E.__depthDisposeCallback=me}E.__boundDepthTexture=ce}if(O.depthTexture&&!E.__autoAllocateDepthBuffer)if(ne)for(let ce=0;ce<6;ce++)Dt(E.__webglFramebuffer[ce],O,ce);else{const ce=O.texture.mipmaps;ce&&ce.length>0?Dt(E.__webglFramebuffer[0],O,0):Dt(E.__webglFramebuffer,O,0)}else if(ne){E.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[ce]),E.__webglDepthbuffer[ce]===void 0)E.__webglDepthbuffer[ce]=s.createRenderbuffer(),tt(E.__webglDepthbuffer[ce],O,!1);else{const me=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=E.__webglDepthbuffer[ce];s.bindRenderbuffer(s.RENDERBUFFER,be),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,be)}}else{const ce=O.texture.mipmaps;if(ce&&ce.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),tt(E.__webglDepthbuffer,O,!1);else{const me=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,be),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,be)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function mt(O,E,ne){const ce=r.get(O);E!==void 0&&we(ce.__webglFramebuffer,O,O.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ne!==void 0&&lt(O)}function Ut(O){const E=O.texture,ne=r.get(O),ce=r.get(E);O.addEventListener("dispose",w);const me=O.textures,be=O.isWebGLCubeRenderTarget===!0,Re=me.length>1;if(Re||(ce.__webglTexture===void 0&&(ce.__webglTexture=s.createTexture()),ce.__version=E.version,c.memory.textures++),be){ne.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(E.mipmaps&&E.mipmaps.length>0){ne.__webglFramebuffer[ge]=[];for(let ve=0;ve<E.mipmaps.length;ve++)ne.__webglFramebuffer[ge][ve]=s.createFramebuffer()}else ne.__webglFramebuffer[ge]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){ne.__webglFramebuffer=[];for(let ge=0;ge<E.mipmaps.length;ge++)ne.__webglFramebuffer[ge]=s.createFramebuffer()}else ne.__webglFramebuffer=s.createFramebuffer();if(Re)for(let ge=0,ve=me.length;ge<ve;ge++){const Ne=r.get(me[ge]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=s.createTexture(),c.memory.textures++)}if(O.samples>0&&Xt(O)===!1){ne.__webglMultisampledFramebuffer=s.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let ge=0;ge<me.length;ge++){const ve=me[ge];ne.__webglColorRenderbuffer[ge]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ne.__webglColorRenderbuffer[ge]);const Ne=l.convert(ve.format,ve.colorSpace),Ke=l.convert(ve.type),Ie=R(ve.internalFormat,Ne,Ke,ve.normalized,ve.colorSpace,O.isXRRenderTarget===!0),Ce=Nt(O);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ce,Ie,O.width,O.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,ne.__webglColorRenderbuffer[ge])}s.bindRenderbuffer(s.RENDERBUFFER,null),O.depthBuffer&&(ne.__webglDepthRenderbuffer=s.createRenderbuffer(),tt(ne.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(be){t.bindTexture(s.TEXTURE_CUBE_MAP,ce.__webglTexture),Fe(s.TEXTURE_CUBE_MAP,E);for(let ge=0;ge<6;ge++)if(E.mipmaps&&E.mipmaps.length>0)for(let ve=0;ve<E.mipmaps.length;ve++)we(ne.__webglFramebuffer[ge][ve],O,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ve);else we(ne.__webglFramebuffer[ge],O,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);y(E)&&F(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let ge=0,ve=me.length;ge<ve;ge++){const Ne=me[ge],Ke=r.get(Ne);let Ie=s.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ie=O.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ie,Ke.__webglTexture),Fe(Ie,Ne),we(ne.__webglFramebuffer,O,Ne,s.COLOR_ATTACHMENT0+ge,Ie,0),y(Ne)&&F(Ie)}t.unbindTexture()}else{let ge=s.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ge=O.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ge,ce.__webglTexture),Fe(ge,E),E.mipmaps&&E.mipmaps.length>0)for(let ve=0;ve<E.mipmaps.length;ve++)we(ne.__webglFramebuffer[ve],O,E,s.COLOR_ATTACHMENT0,ge,ve);else we(ne.__webglFramebuffer,O,E,s.COLOR_ATTACHMENT0,ge,0);y(E)&&F(ge),t.unbindTexture()}O.depthBuffer&&lt(O)}function ft(O){const E=O.textures;for(let ne=0,ce=E.length;ne<ce;ne++){const me=E[ne];if(y(me)){const be=B(O),Re=r.get(me).__webglTexture;t.bindTexture(be,Re),F(be),t.unbindTexture()}}}const Bt=[],Zt=[];function nn(O){if(O.samples>0){if(Xt(O)===!1){const E=O.textures,ne=O.width,ce=O.height;let me=s.COLOR_BUFFER_BIT;const be=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=r.get(O),ge=E.length>1;if(ge)for(let Ne=0;Ne<E.length;Ne++)t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);const ve=O.texture.mipmaps;ve&&ve.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ne=0;Ne<E.length;Ne++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(me|=s.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(me|=s.STENCIL_BUFFER_BIT)),ge){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Re.__webglColorRenderbuffer[Ne]);const Ke=r.get(E[Ne]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ke,0)}s.blitFramebuffer(0,0,ne,ce,0,0,ne,ce,me,s.NEAREST),h===!0&&(Bt.length=0,Zt.length=0,Bt.push(s.COLOR_ATTACHMENT0+Ne),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&(Bt.push(be),Zt.push(be),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Zt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Bt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ge)for(let Ne=0;Ne<E.length;Ne++){t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,Re.__webglColorRenderbuffer[Ne]);const Ke=r.get(E[Ne]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,Ke,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&h){const E=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function Nt(O){return Math.min(o.maxSamples,O.samples)}function Xt(O){const E=r.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Q(O){const E=c.render.frame;_.get(O)!==E&&(_.set(O,E),O.update())}function an(O,E){const ne=O.colorSpace,ce=O.format,me=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||ne!==du&&ne!==Br&&(St.getTransfer(ne)===Ot?(ce!==hi||me!==ei)&&st("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pt("WebGLTextures: Unsupported texture color space:",ne)),E}function bt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(p.width=O.naturalWidth||O.width,p.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(p.width=O.displayWidth,p.height=O.displayHeight):(p.width=O.width,p.height=O.height),p}this.allocateTextureUnit=j,this.resetTextureUnits=se,this.getTextureUnits=J,this.setTextureUnits=te,this.setTexture2D=Y,this.setTexture2DArray=V,this.setTexture3D=Z,this.setTextureCube=I,this.rebindTextures=mt,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=nn,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Xt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function cw(s,e){function t(r,o=Br){let l;const c=St.getTransfer(o);if(r===ei)return s.UNSIGNED_BYTE;if(r===Xd)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Yd)return s.UNSIGNED_SHORT_5_5_5_1;if(r===u0)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===c0)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===o0)return s.BYTE;if(r===l0)return s.SHORT;if(r===yo)return s.UNSIGNED_SHORT;if(r===Wd)return s.INT;if(r===Hi)return s.UNSIGNED_INT;if(r===di)return s.FLOAT;if(r===Vi)return s.HALF_FLOAT;if(r===f0)return s.ALPHA;if(r===d0)return s.RGB;if(r===hi)return s.RGBA;if(r===dr)return s.DEPTH_COMPONENT;if(r===hs)return s.DEPTH_STENCIL;if(r===qd)return s.RED;if(r===$d)return s.RED_INTEGER;if(r===ms)return s.RG;if(r===Kd)return s.RG_INTEGER;if(r===jd)return s.RGBA_INTEGER;if(r===ru||r===su||r===au||r===ou)if(c===Ot)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===ru)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===su)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===au)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ou)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===ru)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===su)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===au)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ou)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===nd||r===id||r===rd||r===sd)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===nd)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===id)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===rd)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===sd)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ad||r===od||r===ld||r===ud||r===cd||r===uu||r===fd)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===ad||r===od)return c===Ot?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===ld)return c===Ot?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC;if(r===ud)return l.COMPRESSED_R11_EAC;if(r===cd)return l.COMPRESSED_SIGNED_R11_EAC;if(r===uu)return l.COMPRESSED_RG11_EAC;if(r===fd)return l.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===dd||r===hd||r===pd||r===md||r===gd||r===_d||r===vd||r===xd||r===yd||r===Sd||r===Md||r===Ed||r===wd||r===Td)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===dd)return c===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===hd)return c===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===pd)return c===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===md)return c===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===gd)return c===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===_d)return c===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===vd)return c===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===xd)return c===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===yd)return c===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Sd)return c===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Md)return c===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ed)return c===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===wd)return c===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Td)return c===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===bd||r===Ad||r===Cd)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===bd)return c===Ot?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Ad)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Cd)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Rd||r===Pd||r===cu||r===Ld)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===Rd)return l.COMPRESSED_RED_RGTC1_EXT;if(r===Pd)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===cu)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ld)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===So?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}const fw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dw=`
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

}`;class hw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const r=new w0(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new Gi({vertexShader:fw,fragmentShader:dw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new cn(new _u(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class pw extends gs{constructor(e,t){super();const r=this;let o=null,l=1,c=null,f="local-floor",h=1,p=null,_=null,v=null,g=null,M=null,S=null;const T=typeof XRWebGLBinding<"u",x=new hw,y={},F=t.getContextAttributes();let B=null,R=null;const L=[],C=[],D=new Et;let w=null,P=null;const z=new Qn;z.viewport=new kt;const H=new Qn;H.viewport=new kt;const X=[z,H],se=new My;let J=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let K=L[U];return K===void 0&&(K=new pf,L[U]=K),K.getTargetRaySpace()},this.getControllerGrip=function(U){let K=L[U];return K===void 0&&(K=new pf,L[U]=K),K.getGripSpace()},this.getHand=function(U){let K=L[U];return K===void 0&&(K=new pf,L[U]=K),K.getHandSpace()};function j(U){const K=C.indexOf(U.inputSource);if(K===-1)return;const pe=L[K];pe!==void 0&&(pe.update(U.inputSource,U.frame,p||c),pe.dispatchEvent({type:U.type,data:U.inputSource}))}function G(){o.removeEventListener("select",j),o.removeEventListener("selectstart",j),o.removeEventListener("selectend",j),o.removeEventListener("squeeze",j),o.removeEventListener("squeezestart",j),o.removeEventListener("squeezeend",j),o.removeEventListener("end",G),o.removeEventListener("inputsourceschange",Y);for(let U=0;U<L.length;U++){const K=C[U];K!==null&&(C[U]=null,L[U].disconnect(K))}J=null,te=null,x.reset();for(const U in y)delete y[U];if(e.setRenderTarget(B),M=null,g=null,v=null,o=null,R=null,N.stop(),r.isPresenting=!1,e.setPixelRatio(w),e.setSize(D.width,D.height,!1),P!==null){const U=P.camera;U.fov=P.fov,U.zoom=P.zoom,U.updateProjectionMatrix(),P=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){l=U,r.isPresenting===!0&&st("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){f=U,r.isPresenting===!0&&st("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||c},this.setReferenceSpace=function(U){p=U},this.getBaseLayer=function(){return g!==null?g:M},this.getBinding=function(){return v===null&&T&&(v=new XRWebGLBinding(o,t)),v},this.getFrame=function(){return S},this.getSession=function(){return o},this.setSession=async function(U){if(o=U,o!==null){if(B=e.getRenderTarget(),o.addEventListener("select",j),o.addEventListener("selectstart",j),o.addEventListener("selectend",j),o.addEventListener("squeeze",j),o.addEventListener("squeezestart",j),o.addEventListener("squeezeend",j),o.addEventListener("end",G),o.addEventListener("inputsourceschange",Y),F.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(D),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Te=null,we=null;F.depth&&(we=F.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=F.stencil?hs:dr,Te=F.stencil?So:Hi);const tt={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:l};v=this.getBinding(),g=v.createProjectionLayer(tt),o.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),R=new Li(g.textureWidth,g.textureHeight,{format:hi,type:ei,depthTexture:new wo(g.textureWidth,g.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:F.stencil,colorSpace:e.outputColorSpace,samples:F.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{const pe={antialias:F.antialias,alpha:!0,depth:F.depth,stencil:F.stencil,framebufferScaleFactor:l};M=new XRWebGLLayer(o,t,pe),o.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),R=new Li(M.framebufferWidth,M.framebufferHeight,{format:hi,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:F.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1,storeMultisampledDepthBuffer:M.ignoreDepthValues===!1,storeMultisampledStencilBuffer:M.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(h),p=null,c=await o.requestReferenceSpace(f),N.setContext(o),N.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Y(U){for(let K=0;K<U.removed.length;K++){const pe=U.removed[K],Te=C.indexOf(pe);Te>=0&&(C[Te]=null,L[Te].disconnect(pe))}for(let K=0;K<U.added.length;K++){const pe=U.added[K];let Te=C.indexOf(pe);if(Te===-1){for(let tt=0;tt<L.length;tt++)if(tt>=C.length){C.push(pe),Te=tt;break}else if(C[tt]===null){C[tt]=pe,Te=tt;break}if(Te===-1)break}const we=L[Te];we&&we.connect(pe)}}const V=new le,Z=new le;function I(U,K,pe){V.setFromMatrixPosition(K.matrixWorld),Z.setFromMatrixPosition(pe.matrixWorld);const Te=V.distanceTo(Z),we=K.projectionMatrix.elements,tt=pe.projectionMatrix.elements,Dt=we[14]/(we[10]-1),lt=we[14]/(we[10]+1),mt=(we[9]+1)/we[5],Ut=(we[9]-1)/we[5],ft=(we[8]-1)/we[0],Bt=(tt[8]+1)/tt[0],Zt=Dt*ft,nn=Dt*Bt,Nt=Te/(-ft+Bt),Xt=Nt*-ft;if(K.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(Xt),U.translateZ(Nt),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),we[10]===-1)U.projectionMatrix.copy(K.projectionMatrix),U.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const Q=Dt+Nt,an=lt+Nt,bt=Zt-Xt,O=nn+(Te-Xt),E=mt*lt/an*Q,ne=Ut*lt/an*Q;U.projectionMatrix.makePerspective(bt,O,E,ne,Q,an),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function ie(U,K){K===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(K.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(o===null)return;let K=U.near,pe=U.far;x.texture!==null&&(x.depthNear>0&&(K=x.depthNear),x.depthFar>0&&(pe=x.depthFar)),se.near=H.near=z.near=K,se.far=H.far=z.far=pe,(J!==se.near||te!==se.far)&&(o.updateRenderState({depthNear:se.near,depthFar:se.far}),J=se.near,te=se.far),se.layers.mask=U.layers.mask|6,z.layers.mask=se.layers.mask&-5,H.layers.mask=se.layers.mask&-3;const Te=U.parent,we=se.cameras;ie(se,Te);for(let tt=0;tt<we.length;tt++)ie(we[tt],Te);we.length===2?I(se,z,H):se.projectionMatrix.copy(z.projectionMatrix),P===null&&U.isPerspectiveCamera&&(P={camera:U,fov:U.fov,zoom:U.zoom}),xe(U,se,Te)};function xe(U,K,pe){pe===null?U.matrix.copy(K.matrixWorld):(U.matrix.copy(pe.matrixWorld),U.matrix.invert(),U.matrix.multiply(K.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(K.projectionMatrix),U.projectionMatrixInverse.copy(K.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Nd*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return se},this.getFoveation=function(){if(!(g===null&&M===null))return h},this.setFoveation=function(U){h=U,g!==null&&(g.fixedFoveation=U),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=U)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(se)},this.getCameraTexture=function(U){return y[U]};let ze=null;function Fe(U,K){if(_=K.getViewerPose(p||c),S=K,_!==null){const pe=_.views;M!==null&&(e.setRenderTargetFramebuffer(R,M.framebuffer),e.setRenderTarget(R));let Te=!1;pe.length!==se.cameras.length&&(se.cameras.length=0,Te=!0);for(let lt=0;lt<pe.length;lt++){const mt=pe[lt];let Ut=null;if(M!==null)Ut=M.getViewport(mt);else{const Bt=v.getViewSubImage(g,mt);Ut=Bt.viewport,lt===0&&(e.setRenderTargetTextures(R,Bt.colorTexture,Bt.depthStencilTexture),e.setRenderTarget(R))}let ft=X[lt];ft===void 0&&(ft=new Qn,ft.layers.enable(lt),ft.viewport=new kt,X[lt]=ft),ft.matrix.fromArray(mt.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(mt.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),lt===0&&(se.matrix.copy(ft.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale)),Te===!0&&se.cameras.push(ft)}const we=o.enabledFeatures;if(we&&we.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&T){v=r.getBinding();const lt=v.getDepthInformation(pe[0]);lt&&lt.isValid&&lt.texture&&x.init(lt,o.renderState)}if(we&&we.includes("camera-access")&&T){e.state.unbindTexture(),v=r.getBinding();for(let lt=0;lt<pe.length;lt++){const mt=pe[lt].camera;if(mt){let Ut=y[mt];Ut||(Ut=new w0,y[mt]=Ut);const ft=v.getCameraImage(mt);Ut.sourceTexture=ft}}}}for(let pe=0;pe<L.length;pe++){const Te=C[pe],we=L[pe];Te!==null&&we!==void 0&&we.update(Te,K,p||c)}ze&&ze(U,K),K.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:K}),S=null}const N=new R0;N.setAnimationLoop(Fe),this.setAnimationLoop=function(U){ze=U},this.dispose=function(){}}}const mw=new vt,F0=new ut;F0.set(-1,0,0,0,1,0,0,0,1);function gw(s,e){function t(x,y){x.matrixAutoUpdate===!0&&x.updateMatrix(),y.value.copy(x.matrix)}function r(x,y){y.color.getRGB(x.fogColor.value,T0(s)),y.isFog?(x.fogNear.value=y.near,x.fogFar.value=y.far):y.isFogExp2&&(x.fogDensity.value=y.density)}function o(x,y,F,B,R){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?l(x,y):y.isMeshLambertMaterial?(l(x,y),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(l(x,y),v(x,y)):y.isMeshPhongMaterial?(l(x,y),_(x,y),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(l(x,y),g(x,y),y.isMeshPhysicalMaterial&&M(x,y,R)):y.isMeshMatcapMaterial?(l(x,y),S(x,y)):y.isMeshDepthMaterial?l(x,y):y.isMeshDistanceMaterial?(l(x,y),T(x,y)):y.isMeshNormalMaterial?l(x,y):y.isLineBasicMaterial?(c(x,y),y.isLineDashedMaterial&&f(x,y)):y.isPointsMaterial?h(x,y,F,B):y.isSpriteMaterial?p(x,y):y.isShadowMaterial?(x.color.value.copy(y.color),x.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function l(x,y){x.opacity.value=y.opacity,y.color&&x.diffuse.value.copy(y.color),y.emissive&&x.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(x.map.value=y.map,t(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.bumpMap&&(x.bumpMap.value=y.bumpMap,t(y.bumpMap,x.bumpMapTransform),x.bumpScale.value=y.bumpScale,y.side===kn&&(x.bumpScale.value*=-1)),y.normalMap&&(x.normalMap.value=y.normalMap,t(y.normalMap,x.normalMapTransform),x.normalScale.value.copy(y.normalScale),y.side===kn&&x.normalScale.value.negate()),y.displacementMap&&(x.displacementMap.value=y.displacementMap,t(y.displacementMap,x.displacementMapTransform),x.displacementScale.value=y.displacementScale,x.displacementBias.value=y.displacementBias),y.emissiveMap&&(x.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,x.emissiveMapTransform)),y.specularMap&&(x.specularMap.value=y.specularMap,t(y.specularMap,x.specularMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest);const F=e.get(y),B=F.envMap,R=F.envMapRotation;B&&(x.envMap.value=B,x.envMapRotation.value.setFromMatrix4(mw.makeRotationFromEuler(R)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(F0),x.reflectivity.value=y.reflectivity,x.ior.value=y.ior,x.refractionRatio.value=y.refractionRatio),y.lightMap&&(x.lightMap.value=y.lightMap,x.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,x.lightMapTransform)),y.aoMap&&(x.aoMap.value=y.aoMap,x.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,x.aoMapTransform))}function c(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,y.map&&(x.map.value=y.map,t(y.map,x.mapTransform))}function f(x,y){x.dashSize.value=y.dashSize,x.totalSize.value=y.dashSize+y.gapSize,x.scale.value=y.scale}function h(x,y,F,B){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.size.value=y.size*F,x.scale.value=B*.5,y.map&&(x.map.value=y.map,t(y.map,x.uvTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function p(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.rotation.value=y.rotation,y.map&&(x.map.value=y.map,t(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function _(x,y){x.specular.value.copy(y.specular),x.shininess.value=Math.max(y.shininess,1e-4)}function v(x,y){y.gradientMap&&(x.gradientMap.value=y.gradientMap)}function g(x,y){x.metalness.value=y.metalness,y.metalnessMap&&(x.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,x.metalnessMapTransform)),x.roughness.value=y.roughness,y.roughnessMap&&(x.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,x.roughnessMapTransform)),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)}function M(x,y,F){x.ior.value=y.ior,y.sheen>0&&(x.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),x.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(x.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,x.sheenColorMapTransform)),y.sheenRoughnessMap&&(x.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,x.sheenRoughnessMapTransform))),y.clearcoat>0&&(x.clearcoat.value=y.clearcoat,x.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(x.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,x.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(x.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===kn&&x.clearcoatNormalScale.value.negate())),y.dispersion>0&&(x.dispersion.value=y.dispersion),y.retroreflectivity>0&&(x.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(x.iridescence.value=y.iridescence,x.iridescenceIOR.value=y.iridescenceIOR,x.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(x.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,x.iridescenceMapTransform)),y.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),y.transmission>0&&(x.transmission.value=y.transmission,x.transmissionSamplerMap.value=F.texture,x.transmissionSamplerSize.value.set(F.width,F.height),y.transmissionMap&&(x.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,x.transmissionMapTransform)),x.thickness.value=y.thickness,y.thicknessMap&&(x.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=y.attenuationDistance,x.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(x.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(x.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=y.specularIntensity,x.specularColor.value.copy(y.specularColor),y.specularColorMap&&(x.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,x.specularColorMapTransform)),y.specularIntensityMap&&(x.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,x.specularIntensityMapTransform))}function S(x,y){y.matcap&&(x.matcap.value=y.matcap)}function T(x,y){const F=e.get(y).light;x.referencePosition.value.setFromMatrixPosition(F.matrixWorld),x.nearDistance.value=F.shadow.camera.near,x.farDistance.value=F.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function _w(s,e,t,r){let o={},l={},c=[];const f=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function h(R,L){const C=L.program;r.uniformBlockBinding(R,C)}function p(R,L){let C=o[R.id];C===void 0&&(x(R),C=_(R),o[R.id]=C,R.addEventListener("dispose",F));const D=L.program;r.updateUBOMapping(R,D);const w=e.render.frame;l[R.id]!==w&&(g(R),l[R.id]=w)}function _(R){const L=v();R.__bindingPointIndex=L;const C=s.createBuffer(),D=R.__size,w=R.usage;return s.bindBuffer(s.UNIFORM_BUFFER,C),s.bufferData(s.UNIFORM_BUFFER,D,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,L,C),C}function v(){for(let R=0;R<f;R++)if(c.indexOf(R)===-1)return c.push(R),R;return Pt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(R){const L=o[R.id],C=R.uniforms,D=R.__cache;s.bindBuffer(s.UNIFORM_BUFFER,L);for(let w=0,P=C.length;w<P;w++){const z=C[w];if(Array.isArray(z))for(let H=0,X=z.length;H<X;H++)M(z[H],w,H,D);else M(z,w,0,D)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function M(R,L,C,D){if(T(R,L,C,D)===!0){const w=R.__offset,P=R.value;if(Array.isArray(P)){let z=0;for(let H=0;H<P.length;H++){const X=P[H],se=y(X);S(X,R.__data,z),typeof X!="number"&&typeof X!="boolean"&&!X.isMatrix3&&!ArrayBuffer.isView(X)&&(z+=se.storage/Float32Array.BYTES_PER_ELEMENT)}}else S(P,R.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,R.__data)}}function S(R,L,C){typeof R=="number"||typeof R=="boolean"?L[0]=R:R.isMatrix3?(L[0]=R.elements[0],L[1]=R.elements[1],L[2]=R.elements[2],L[3]=0,L[4]=R.elements[3],L[5]=R.elements[4],L[6]=R.elements[5],L[7]=0,L[8]=R.elements[6],L[9]=R.elements[7],L[10]=R.elements[8],L[11]=0):ArrayBuffer.isView(R)?L.set(new R.constructor(R.buffer,R.byteOffset,L.length)):R.toArray(L,C)}function T(R,L,C,D){const w=R.value,P=L+"_"+C;if(D[P]===void 0)return typeof w=="number"||typeof w=="boolean"?D[P]=w:ArrayBuffer.isView(w)?D[P]=w.slice():D[P]=w.clone(),!0;{const z=D[P];if(typeof w=="number"||typeof w=="boolean"){if(z!==w)return D[P]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(z.equals(w)===!1)return z.copy(w),!0}}return!1}function x(R){const L=R.uniforms;let C=0;const D=16;for(let P=0,z=L.length;P<z;P++){const H=Array.isArray(L[P])?L[P]:[L[P]];for(let X=0,se=H.length;X<se;X++){const J=H[X],te=Array.isArray(J.value)?J.value:[J.value];for(let j=0,G=te.length;j<G;j++){const Y=te[j],V=y(Y),Z=C%D,I=Z%V.boundary,ie=Z+I;C+=I,ie!==0&&D-ie<V.storage&&(C+=D-ie),J.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=C,C+=V.storage}}}const w=C%D;return w>0&&(C+=D-w),R.__size=C,R.__cache={},this}function y(R){const L={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(L.boundary=4,L.storage=4):R.isVector2?(L.boundary=8,L.storage=8):R.isVector3||R.isColor?(L.boundary=16,L.storage=12):R.isVector4?(L.boundary=16,L.storage=16):R.isMatrix3?(L.boundary=48,L.storage=48):R.isMatrix4?(L.boundary=64,L.storage=64):R.isTexture?st("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(L.boundary=16,L.storage=R.byteLength):st("WebGLRenderer: Unsupported uniform value type.",R),L}function F(R){const L=R.target;L.removeEventListener("dispose",F);const C=c.indexOf(L.__bindingPointIndex);c.splice(C,1),s.deleteBuffer(o[L.id]),delete o[L.id],delete l[L.id]}function B(){for(const R in o)s.deleteBuffer(o[R]);c=[],o={},l={}}return{bind:h,update:p,dispose:B}}const vw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Oi=null;function xw(){return Oi===null&&(Oi=new eh(vw,16,16,ms,Vi),Oi.name="DFG_LUT",Oi.minFilter=Nn,Oi.magFilter=Nn,Oi.wrapS=lr,Oi.wrapT=lr,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}class yw{constructor(e={}){const{canvas:t=Rx(),context:r=null,depth:o=!0,stencil:l=!1,alpha:c=!1,antialias:f=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:p=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:g=!1,outputBufferType:M=ei}=e;this.isWebGLRenderer=!0;let S;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=r.getContextAttributes().alpha}else S=c;const T=M,x=new Set([jd,Kd,$d]),y=new Set([ei,Hi,yo,So,Xd,Yd]),F=new Uint32Array(4),B=new Int32Array(4),R=new le;let L=null,C=null;const D=[],w=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const z=this;let H=!1,X=null,se=null,J=null,te=null;this._outputColorSpace=Yn;let j=0,G=0,Y=null,V=-1,Z=null;const I=new kt,ie=new kt;let xe=null;const ze=new _t(0);let Fe=0,N=t.width,U=t.height,K=1,pe=null,Te=null;const we=new kt(0,0,N,U),tt=new kt(0,0,N,U);let Dt=!1;const lt=new nh;let mt=!1,Ut=!1;const ft=new vt,Bt=new le,Zt=new kt,nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Nt=!1;function Xt(){return Y===null?K:1}let Q=r;function an(A,$){return t.getContext(A,$)}let bt,O,E,ne,ce,me,be,Re,ge,ve,Ne,Ke,Ie,Ce,je,et,rt,q,Pe,_e,Le,Be,ye;try{const A={alpha:!0,depth:o,stencil:l,antialias:f,premultipliedAlpha:h,preserveDrawingBuffer:p,powerPreference:_,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Hd}`),t.addEventListener("webglcontextlost",At,!1),t.addEventListener("webglcontextrestored",wt,!1),t.addEventListener("webglcontextcreationerror",xn,!1),Q===null){const $="webgl2";if(Q=an($,A),Q===null)throw an($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(A){throw t.removeEventListener("webglcontextlost",At,!1),t.removeEventListener("webglcontextrestored",wt,!1),t.removeEventListener("webglcontextcreationerror",xn,!1),Pt("WebGLRenderer: "+A.message),A}function Je(){bt=new xE(Q),bt.init(),Le=new cw(Q,bt),O=new uE(Q,bt,e,Le),E=new lw(Q,bt),O.reversedDepthBuffer&&g&&E.buffers.depth.setReversed(!0),se=Q.createFramebuffer(),J=Q.createFramebuffer(),te=Q.createFramebuffer(),ne=new ME(Q),ce=new $1,me=new uw(Q,bt,E,ce,O,Le,ne),be=new vE(z),Re=new wy(Q),Be=new oE(Q,Re),ge=new yE(Q,Re,ne,Be),ve=new wE(Q,ge,Re,Be,ne),q=new EE(Q,O,me),je=new cE(ce),Ne=new q1(z,be,bt,O,Be,je),Ke=new gw(z,ce),Ie=new j1,Ce=new nw(bt),rt=new aE(z,be,E,ve,S,h),et=new ow(z,ve,O),ye=new _w(Q,ne,O,E),Pe=new lE(Q,bt,ne),_e=new SE(Q,bt,ne),ne.programs=Ne.programs,z.capabilities=O,z.extensions=bt,z.properties=ce,z.renderLists=Ie,z.shadowMap=et,z.state=E,z.info=ne}T!==ei&&(P=new bE(T,t.width,t.height,f,o,l));const qe=new pw(z,Q);this.xr=qe,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){const A=bt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=bt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(A){A!==void 0&&(K=A,this.setSize(N,U,!1))},this.getSize=function(A){return A.set(N,U)},this.setSize=function(A,$,fe=!0){if(qe.isPresenting){st("WebGLRenderer: Can't change size while VR device is presenting.");return}N=A,U=$,t.width=Math.floor(A*K),t.height=Math.floor($*K),fe===!0&&(t.style.width=A+"px",t.style.height=$+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,$)},this.getDrawingBufferSize=function(A){return A.set(N*K,U*K).floor()},this.setDrawingBufferSize=function(A,$,fe){N=A,U=$,K=fe,t.width=Math.floor(A*fe),t.height=Math.floor($*fe),this.setViewport(0,0,A,$)},this.setEffects=function(A){if(T===ei){Pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let $=0;$<A.length;$++)if(A[$].isOutputPass===!0){st("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(I)},this.getViewport=function(A){return A.copy(we)},this.setViewport=function(A,$,fe,ae){A.isVector4?we.set(A.x,A.y,A.z,A.w):we.set(A,$,fe,ae),E.viewport(I.copy(we).multiplyScalar(K).round())},this.getScissor=function(A){return A.copy(tt)},this.setScissor=function(A,$,fe,ae){A.isVector4?tt.set(A.x,A.y,A.z,A.w):tt.set(A,$,fe,ae),E.scissor(ie.copy(tt).multiplyScalar(K).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(A){E.setScissorTest(Dt=A)},this.setOpaqueSort=function(A){pe=A},this.setTransparentSort=function(A){Te=A},this.getClearColor=function(A){return A.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor(...arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha(...arguments)},this.clear=function(A=!0,$=!0,fe=!0){let ae=0;if(A){let re=!1;if(Y!==null){const Oe=Y.texture.format;re=x.has(Oe)}if(re){const Oe=Y.texture.type,De=y.has(Oe),Ue=rt.getClearColor(),Xe=rt.getClearAlpha(),Ze=Ue.r,ot=Ue.g,ct=Ue.b;De?(F[0]=Ze,F[1]=ot,F[2]=ct,F[3]=Xe,Q.clearBufferuiv(Q.COLOR,0,F)):(B[0]=Ze,B[1]=ot,B[2]=ct,B[3]=Xe,Q.clearBufferiv(Q.COLOR,0,B))}else ae|=Q.COLOR_BUFFER_BIT}$&&(ae|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),fe&&(ae|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&Q.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),X=A},this.dispose=function(){t.removeEventListener("webglcontextlost",At,!1),t.removeEventListener("webglcontextrestored",wt,!1),t.removeEventListener("webglcontextcreationerror",xn,!1),rt.dispose(),Ie.dispose(),Ce.dispose(),ce.dispose(),be.dispose(),ve.dispose(),Be.dispose(),ye.dispose(),Ne.dispose(),qe.dispose(),qe.removeEventListener("sessionstart",bo),qe.removeEventListener("sessionend",Ao),Dn.stop()};function At(A){A.preventDefault(),Wm("WebGLRenderer: Context Lost."),H=!0}function wt(){Wm("WebGLRenderer: Context Restored."),H=!1;const A=ne.autoReset,$=et.enabled,fe=et.autoUpdate,ae=et.needsUpdate,re=et.type;Je(),ne.autoReset=A,et.enabled=$,et.autoUpdate=fe,et.needsUpdate=ae,et.type=re}function xn(A){Pt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ni(A){const $=A.target;$.removeEventListener("dispose",ni),Vr($)}function Vr(A){xs(A),ce.remove(A)}function xs(A){const $=ce.get(A).programs;$!==void 0&&($.forEach(function(fe){Ne.releaseProgram(fe)}),A.isShaderMaterial&&Ne.releaseShaderCache(A))}this.renderBufferDirect=function(A,$,fe,ae,re,Oe){$===null&&($=nn);const De=re.isMesh&&re.matrixWorld.determinantAffine()<0,Ue=$t(A,$,fe,ae,re);E.setMaterial(ae,De);let Xe=fe.index,Ze=1;if(ae.wireframe===!0){if(Xe=ge.getWireframeAttribute(fe),Xe===void 0)return;Ze=2}const ot=fe.drawRange,ct=fe.attributes.position;let Ge=ot.start*Ze,xt=(ot.start+ot.count)*Ze;Oe!==null&&(Ge=Math.max(Ge,Oe.start*Ze),xt=Math.min(xt,(Oe.start+Oe.count)*Ze)),Xe!==null?(Ge=Math.max(Ge,0),xt=Math.min(xt,Xe.count)):ct!=null&&(Ge=Math.max(Ge,0),xt=Math.min(xt,ct.count));const Jt=xt-Ge;if(Jt<0||Jt===1/0)return;Be.setup(re,ae,Ue,fe,Xe);let zt,Lt=Pe;if(Xe!==null&&(zt=Re.get(Xe),Lt=_e,Lt.setIndex(zt)),re.isMesh)ae.wireframe===!0?(E.setLineWidth(ae.wireframeLinewidth*Xt()),Lt.setMode(Q.LINES)):Lt.setMode(Q.TRIANGLES);else if(re.isLine){let on=ae.linewidth;on===void 0&&(on=1),E.setLineWidth(on*Xt()),re.isLineSegments?Lt.setMode(Q.LINES):re.isLineLoop?Lt.setMode(Q.LINE_LOOP):Lt.setMode(Q.LINE_STRIP)}else re.isPoints?Lt.setMode(Q.POINTS):re.isSprite&&Lt.setMode(Q.TRIANGLES);if(re.isBatchedMesh)if(bt.get("WEBGL_multi_draw"))Lt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{const on=re._multiDrawStarts,He=re._multiDrawCounts,en=re._multiDrawCount,yt=Xe?Re.get(Xe).bytesPerElement:1,wn=ce.get(ae).currentProgram.getUniforms();for(let dt=0;dt<en;dt++)wn.setValue(Q,"_gl_DrawID",dt),Lt.render(on[dt]/yt,He[dt])}else if(re.isInstancedMesh)Lt.renderInstances(Ge,Jt,re.count);else if(fe.isInstancedBufferGeometry){const on=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,He=Math.min(fe.instanceCount,on);Lt.renderInstances(Ge,Jt,He)}else Lt.render(Ge,Jt)};function Gr(A,$,fe,ae){X!==null&&A.isNodeMaterial&&X.setObject(ae,A),mt===!0&&je.setState(A,fe,!1),A.transparent===!0&&A.side===Ri&&A.forceSinglePass===!1?(A.side=kn,A.needsUpdate=!0,Yr(A,$,ae),A.side=zr,A.needsUpdate=!0,Yr(A,$,ae),A.side=Ri):Yr(A,$,ae)}this.compile=function(A,$,fe=null){fe===null&&(fe=A),X!==null&&X.renderStart(A,$,fe),C=Ce.get(fe),C.init($),w.push(C),fe.traverseVisible(function(re){re.isLight&&re.layers.test($.layers)&&(C.pushLight(re),re.castShadow&&C.pushShadow(re))}),A!==fe&&A.traverseVisible(function(re){re.isLight&&re.layers.test($.layers)&&(C.pushLight(re),re.castShadow&&C.pushShadow(re))}),C.setupLights(),X!==null&&X.updateLights(C.state.lightsArray),Ut=this.localClippingEnabled,mt=je.init(this.clippingPlanes,Ut),mt===!0&&je.setGlobalState(this.clippingPlanes,$),X!==null&&et.render(C.state.shadowsArray,fe,$);const ae=new Set;return A.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;const Oe=re.material;if(Oe)if(Array.isArray(Oe))for(let De=0;De<Oe.length;De++){const Ue=Oe[De];Gr(Ue,fe,$,re),ae.add(Ue)}else Gr(Oe,fe,$,re),ae.add(Oe)}),C=w.pop(),X!==null&&X.renderEnd(),ae},this.compileAsync=function(A,$,fe=null){const ae=this.compile(A,$,fe);return new Promise(re=>{function Oe(){if(ae.forEach(function(De){const Xe=ce.get(De).currentProgram;(Xe===void 0||Xe.isReady())&&ae.delete(De)}),ae.size===0){re(A);return}setTimeout(Oe,10)}bt.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let Wr=null;function yu(A){Wr&&Wr(A)}function bo(){Dn.stop()}function Ao(){Dn.start()}const Dn=new R0;Dn.setAnimationLoop(yu),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(A){Wr=A,qe.setAnimationLoop(A),A===null?Dn.stop():Dn.start()},qe.addEventListener("sessionstart",bo),qe.addEventListener("sessionend",Ao),this.render=function(A,$){if($!==void 0&&$.isCamera!==!0){Pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;X!==null&&X.renderStart(A,$);const fe=qe.enabled===!0&&qe.isPresenting===!0,ae=P!==null&&(Y===null||fe)&&P.begin(z,Y);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),qe.enabled===!0&&qe.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(qe.cameraAutoUpdate===!0&&qe.updateCamera($),$=qe.getCamera()),A.isScene===!0&&A.onBeforeRender(z,A,$,Y),C=Ce.get(A,w.length),C.init($),C.state.textureUnits=me.getTextureUnits(),w.push(C),ft.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),lt.setFromProjectionMatrix(ft,Bi,$.reversedDepth),Ut=this.localClippingEnabled,mt=je.init(this.clippingPlanes,Ut),L=Ie.get(A,D.length),L.init(),D.push(L),qe.enabled===!0&&qe.isPresenting===!0){const De=z.xr.getDepthSensingMesh();De!==null&&ys(De,$,-1/0,z.sortObjects)}ys(A,$,0,z.sortObjects),L.finish(),X!==null&&X.updateLights(C.state.lightsArray),z.sortObjects===!0&&L.sort(pe,Te),Nt=qe.enabled===!1||qe.isPresenting===!1||qe.hasDepthSensing()===!1,Nt&&rt.addToRenderList(L,A),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),mt===!0&&je.beginShadows();const re=C.state.shadowsArray;if(et.render(re,A,$),mt===!0&&je.endShadows(),(ae&&P.hasRenderPass())===!1){const De=L.opaque,Ue=L.transmissive;if(C.setupLights(),$.isArrayCamera){const Xe=$.cameras;if(Ue.length>0)for(let Ze=0,ot=Xe.length;Ze<ot;Ze++){const ct=Xe[Ze];Co(De,Ue,A,ct)}Nt&&rt.render(A);for(let Ze=0,ot=Xe.length;Ze<ot;Ze++){const ct=Xe[Ze];_a(L,A,ct,ct.viewport)}}else Ue.length>0&&Co(De,Ue,A,$),Nt&&rt.render(A),_a(L,A,$)}Y!==null&&G===0&&(me.updateMultisampleRenderTarget(Y),me.updateRenderTargetMipmap(Y)),ae&&P.end(z),A.isScene===!0&&A.onAfterRender(z,A,$),Be.resetDefaultState(),V=-1,Z=null,w.pop(),w.length>0?(C=w[w.length-1],me.setTextureUnits(C.state.textureUnits),mt===!0&&je.setGlobalState(z.clippingPlanes,C.state.camera)):C=null,D.pop(),D.length>0?L=D[D.length-1]:L=null,X!==null&&X.renderEnd()};function ys(A,$,fe,ae){if(A.visible===!1)return;if(A.layers.test($.layers)){if(A.isGroup)fe=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update($);else if(A.isLightProbeGrid)C.pushLightProbeGrid(A);else if(A.isLight)C.pushLight(A),A.castShadow&&C.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||A.intersectsFrustum(lt)){ae&&Zt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ft);const De=ve.update(A),Ue=A.material;Ue.visible&&L.push(A,De,Ue,fe,Zt.z,null,$)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||A.intersectsFrustum(lt))){const De=ve.update(A),Ue=A.material;if(ae&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Zt.copy(A.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Zt.copy(De.boundingSphere.center)),Zt.applyMatrix4(A.matrixWorld).applyMatrix4(ft)),Array.isArray(Ue)){const Xe=De.groups;for(let Ze=0,ot=Xe.length;Ze<ot;Ze++){const ct=Xe[Ze],Ge=Ue[ct.materialIndex];Ge&&Ge.visible&&L.push(A,De,Ge,fe,Zt.z,ct,$)}}else Ue.visible&&L.push(A,De,Ue,fe,Zt.z,null,$)}}const Oe=A.children;for(let De=0,Ue=Oe.length;De<Ue;De++)ys(Oe[De],$,fe,ae)}function _a(A,$,fe,ae){const{opaque:re,transmissive:Oe,transparent:De}=A;C.setupLightsView(fe),mt===!0&&je.setGlobalState(z.clippingPlanes,fe),ae&&E.viewport(I.copy(ae)),re.length>0&&Xr(re,$,fe),Oe.length>0&&Xr(Oe,$,fe),De.length>0&&Xr(De,$,fe),E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),E.setPolygonOffset(!1)}function Co(A,$,fe,ae){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[ae.id]===void 0){const Ge=bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[ae.id]=new Li(1,1,{generateMipmaps:!0,type:Ge?Vi:ei,minFilter:ds,samples:Math.max(4,O.samples),stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}const Oe=C.state.transmissionRenderTarget[ae.id],De=ae.viewport||I;Oe.setSize(De.z*z.transmissionResolutionScale,De.w*z.transmissionResolutionScale);const Ue=z.getRenderTarget(),Xe=z.getActiveCubeFace(),Ze=z.getActiveMipmapLevel();z.setRenderTarget(Oe),z.getClearColor(ze),Fe=z.getClearAlpha(),Fe<1&&z.setClearColor(16777215,.5),z.clear(),Nt&&rt.render(fe);const ot=z.toneMapping;z.toneMapping=zi;const ct=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),C.setupLightsView(ae),mt===!0&&je.setGlobalState(z.clippingPlanes,ae),Xr(A,fe,ae),me.updateMultisampleRenderTarget(Oe),me.updateRenderTargetMipmap(Oe),bt.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let xt=0,Jt=$.length;xt<Jt;xt++){const zt=$[xt],{object:Lt,geometry:on,material:He,group:en}=zt;if(He.side===Ri&&Lt.layers.test(ae.layers)){const yt=He.side;He.side=kn,He.needsUpdate=!0,va(Lt,fe,ae,on,He,en),He.side=yt,He.needsUpdate=!0,Ge=!0}}Ge===!0&&(me.updateMultisampleRenderTarget(Oe),me.updateRenderTargetMipmap(Oe))}z.setRenderTarget(Ue,Xe,Ze),z.setClearColor(ze,Fe),ct!==void 0&&(ae.viewport=ct),z.toneMapping=ot}function Xr(A,$,fe){const ae=$.isScene===!0?$.overrideMaterial:null;for(let re=0,Oe=A.length;re<Oe;re++){const De=A[re],{object:Ue,geometry:Xe,group:Ze}=De;let ot=De.material;ot.allowOverride===!0&&ae!==null&&(ot=ae),Ue.layers.test(fe.layers)&&va(Ue,$,fe,Xe,ot,Ze)}}function va(A,$,fe,ae,re,Oe){X!==null&&re.isNodeMaterial&&X.setObject(A,re),A.onBeforeRender(z,$,fe,ae,re,Oe),A.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),re.onBeforeRender(z,$,fe,ae,A,Oe),re.transparent===!0&&re.side===Ri&&re.forceSinglePass===!1?(re.side=kn,re.needsUpdate=!0,z.renderBufferDirect(fe,$,ae,re,A,Oe),re.side=zr,re.needsUpdate=!0,z.renderBufferDirect(fe,$,ae,re,A,Oe),re.side=Ri):z.renderBufferDirect(fe,$,ae,re,A,Oe),A.onAfterRender(z,$,fe,ae,re,Oe)}function Yr(A,$,fe){$.isScene!==!0&&($=nn);const ae=ce.get(A),re=C.state.lights,Oe=C.state.shadowsArray,De=re.state.version,Ue=Ne.getParameters(A,re.state,Oe,$,fe,C.state.lightProbeGridArray),Xe=Ne.getProgramCacheKey(Ue);let Ze=ae.programs;ae.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?$.environment:null,ae.fog=$.fog;const ot=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ae.envMap=be.get(A.envMap||ae.environment,ot),ae.envMapRotation=ae.environment!==null&&A.envMap===null?$.environmentRotation:A.envMapRotation,Ze===void 0&&(A.addEventListener("dispose",ni),Ze=new Map,ae.programs=Ze);let ct=Ze.get(Xe);if(ct!==void 0){if(ae.currentProgram===ct&&ae.lightsStateVersion===De)return Ro(A,Ue),ct}else Ue.uniforms=Ne.getUniforms(A),X!==null&&A.isNodeMaterial&&X.build(A,fe,Ue),A.onBeforeCompile(Ue,z),ct=Ne.acquireProgram(Ue,Xe),Ze.set(Xe,ct),ae.uniforms=Ue.uniforms;const Ge=ae.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ge.clippingPlanes=je.uniform),Ro(A,Ue),ae.needsLights=ya(A),ae.lightsStateVersion=De,ae.needsLights&&(Ge.ambientLightColor.value=re.state.ambient,Ge.lightProbe.value=re.state.probe,Ge.sunLights.value=re.state.sun,Ge.sunLightShadows.value=re.state.sunShadow,Ge.directionalLights.value=re.state.directional,Ge.directionalLightShadows.value=re.state.directionalShadow,Ge.spotLights.value=re.state.spot,Ge.spotLightShadows.value=re.state.spotShadow,Ge.rectAreaLights.value=re.state.rectArea,Ge.ltc_1.value=re.state.rectAreaLTC1,Ge.ltc_2.value=re.state.rectAreaLTC2,Ge.pointLights.value=re.state.point,Ge.pointLightShadows.value=re.state.pointShadow,Ge.hemisphereLights.value=re.state.hemi,Ge.sunShadowMatrix.value=re.state.sunShadowMatrix,Ge.sunShadowCascade.value=re.state.sunShadowCascade,Ge.directionalShadowMatrix.value=re.state.directionalShadowMatrix,Ge.spotLightMatrix.value=re.state.spotLightMatrix,Ge.spotLightMap.value=re.state.spotLightMap,Ge.pointShadowMatrix.value=re.state.pointShadowMatrix),ae.lightProbeGrid=C.state.lightProbeGridArray.length>0,ae.currentProgram=ct,ae.uniformsList=null,ct}function xa(A){if(A.uniformsList===null){const $=A.currentProgram.getUniforms();A.uniformsList=lu.seqWithValue($.seq,A.uniforms)}return A.uniformsList}function Ro(A,$){const fe=ce.get(A);fe.outputColorSpace=$.outputColorSpace,fe.batching=$.batching,fe.batchingColor=$.batchingColor,fe.instancing=$.instancing,fe.instancingColor=$.instancingColor,fe.instancingMorph=$.instancingMorph,fe.skinning=$.skinning,fe.morphTargets=$.morphTargets,fe.morphNormals=$.morphNormals,fe.morphColors=$.morphColors,fe.morphTargetsCount=$.morphTargetsCount,fe.numClippingPlanes=$.numClippingPlanes,fe.numIntersection=$.numClipIntersection,fe.vertexAlphas=$.vertexAlphas,fe.vertexTangents=$.vertexTangents,fe.toneMapping=$.toneMapping}function Su(A,$){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;R.setFromMatrixPosition($.matrixWorld);for(let fe=0,ae=A.length;fe<ae;fe++){const re=A[fe];if(re.texture!==null&&re.boundingBox.containsPoint(R))return re}return null}function $t(A,$,fe,ae,re){$.isScene!==!0&&($=nn),me.resetTextureUnits();const Oe=$.fog,De=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial?$.environment:null,Ue=Y===null?z.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:St.workingColorSpace,Xe=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial&&!ae.envMap||ae.isMeshPhongMaterial&&!ae.envMap,Ze=be.get(ae.envMap||De,Xe),ot=ae.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,ct=!!fe.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Ge=!!fe.morphAttributes.position,xt=!!fe.morphAttributes.normal,Jt=!!fe.morphAttributes.color;let zt=zi;ae.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(zt=z.toneMapping);const Lt=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,on=Lt!==void 0?Lt.length:0,He=ce.get(ae),en=C.state.lights;if(mt===!0&&(Ut===!0||A!==Z)){const Ft=A===Z&&ae.id===V;je.setState(ae,A,Ft)}let yt=!1;ae.version===He.__version?(He.needsLights&&He.lightsStateVersion!==en.state.version||He.outputColorSpace!==Ue||re.isBatchedMesh&&He.batching===!1||!re.isBatchedMesh&&He.batching===!0||re.isBatchedMesh&&He.batchingColor===!0&&re._colorsTexture===null||re.isBatchedMesh&&He.batchingColor===!1&&re._colorsTexture!==null||re.isInstancedMesh&&He.instancing===!1||!re.isInstancedMesh&&He.instancing===!0||re.isSkinnedMesh&&He.skinning===!1||!re.isSkinnedMesh&&He.skinning===!0||re.isInstancedMesh&&He.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&He.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&He.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&He.instancingMorph===!1&&re.morphTexture!==null||He.envMap!==Ze||ae.fog===!0&&He.fog!==Oe||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==je.numPlanes||He.numIntersection!==je.numIntersection)||He.vertexAlphas!==ot||He.vertexTangents!==ct||He.morphTargets!==Ge||He.morphNormals!==xt||He.morphColors!==Jt||He.toneMapping!==zt||He.morphTargetsCount!==on||!!He.lightProbeGrid!=C.state.lightProbeGridArray.length>0)&&(yt=!0):(yt=!0,He.__version=ae.version);let wn=He.currentProgram;yt===!0&&(wn=Yr(ae,$,re),X&&ae.isNodeMaterial&&X.onUpdateProgram(ae,wn,He));let dt=!1,pi=!1,Xi=!1;const Ct=wn.getUniforms(),Yt=He.uniforms;if(E.useProgram(wn.program)&&(dt=!0,pi=!0,Xi=!0),ae.id!==V&&(V=ae.id,pi=!0),He.needsLights){const Ft=Su(C.state.lightProbeGridArray,re);He.lightProbeGrid!==Ft&&(He.lightProbeGrid=Ft,pi=!0)}if(dt||Z!==A){E.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ct.setValue(Q,"projectionMatrix",A.projectionMatrix),Ct.setValue(Q,"viewMatrix",A.matrixWorldInverse);const ii=Ct.map.cameraPosition;ii!==void 0&&ii.setValue(Q,Bt.setFromMatrixPosition(A.matrixWorld)),O.logarithmicDepthBuffer&&Ct.setValue(Q,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Ct.setValue(Q,"isOrthographic",A.isOrthographicCamera===!0),Z!==A&&(Z=A,pi=!0,Xi=!0)}if(He.needsLights&&(en.state.sunShadowMap.length>0&&Ct.setValue(Q,"sunShadowMap",en.state.sunShadowMap,me),en.state.directionalShadowMap.length>0&&Ct.setValue(Q,"directionalShadowMap",en.state.directionalShadowMap,me),en.state.spotShadowMap.length>0&&Ct.setValue(Q,"spotShadowMap",en.state.spotShadowMap,me),en.state.pointShadowMap.length>0&&Ct.setValue(Q,"pointShadowMap",en.state.pointShadowMap,me)),re.isSkinnedMesh){Ct.setOptional(Q,re,"bindMatrix"),Ct.setOptional(Q,re,"bindMatrixInverse");const Ft=re.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),Ct.setValue(Q,"boneTexture",Ft.boneTexture,me))}re.isBatchedMesh&&(Ct.setOptional(Q,re,"batchingTexture"),Ct.setValue(Q,"batchingTexture",re._matricesTexture,me),Ct.setOptional(Q,re,"batchingIdTexture"),Ct.setValue(Q,"batchingIdTexture",re._indirectTexture,me),Ct.setOptional(Q,re,"batchingColorTexture"),re._colorsTexture!==null&&Ct.setValue(Q,"batchingColorTexture",re._colorsTexture,me));const mi=fe.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&q.update(re,fe,wn),(pi||He.receiveShadow!==re.receiveShadow)&&(He.receiveShadow=re.receiveShadow,Ct.setValue(Q,"receiveShadow",re.receiveShadow)),(ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial)&&ae.envMap===null&&$.environment!==null&&(Yt.envMapIntensity.value=$.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=xw()),pi){if(Ct.setValue(Q,"toneMappingExposure",z.toneMappingExposure),He.needsLights&&Mu(Yt,Xi),Oe&&ae.fog===!0&&Ke.refreshFogUniforms(Yt,Oe),Ke.refreshMaterialUniforms(Yt,ae,K,U,C.state.transmissionRenderTarget[A.id]),He.needsLights&&He.lightProbeGrid){const Ft=He.lightProbeGrid;Yt.probesSH.value=Ft.texture,Yt.probesMin.value.copy(Ft.boundingBox.min),Yt.probesMax.value.copy(Ft.boundingBox.max),Yt.probesResolution.value.copy(Ft.resolution)}lu.upload(Q,xa(He),Yt,me)}if(ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(lu.upload(Q,xa(He),Yt,me),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Ct.setValue(Q,"center",re.center),Ct.setValue(Q,"modelViewMatrix",re.modelViewMatrix),Ct.setValue(Q,"normalMatrix",re.normalMatrix),Ct.setValue(Q,"modelMatrix",re.matrixWorld),ae.uniformsGroups!==void 0){const Ft=ae.uniformsGroups;for(let ii=0,gi=Ft.length;ii<gi;ii++){const _i=Ft[ii];ye.update(_i,wn),ye.bind(_i,wn)}}return wn}function Mu(A,$){A.ambientLightColor.needsUpdate=$,A.lightProbe.needsUpdate=$,A.sunLights.needsUpdate=$,A.sunLightShadows.needsUpdate=$,A.directionalLights.needsUpdate=$,A.directionalLightShadows.needsUpdate=$,A.pointLights.needsUpdate=$,A.pointLightShadows.needsUpdate=$,A.spotLights.needsUpdate=$,A.spotLightShadows.needsUpdate=$,A.rectAreaLights.needsUpdate=$,A.hemisphereLights.needsUpdate=$}function ya(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(A,$,fe){const ae=ce.get(A);ae.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),ce.get(A.texture).__webglTexture=$,ce.get(A.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:fe,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,$){const fe=ce.get(A);fe.__webglFramebuffer=$,fe.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(A,$=0,fe=0){Y=A,j=$,G=fe;let ae=null,re=!1,Oe=!1;if(A){const Ue=ce.get(A);if(Ue.__useDefaultFramebuffer!==void 0){E.bindFramebuffer(Q.FRAMEBUFFER,Ue.__webglFramebuffer),I.copy(A.viewport),ie.copy(A.scissor),xe=A.scissorTest,E.viewport(I),E.scissor(ie),E.setScissorTest(xe),V=-1;return}else if(Ue.__webglFramebuffer===void 0)me.setupRenderTarget(A);else if(Ue.__hasExternalTextures)me.rebindTextures(A,ce.get(A.texture).__webglTexture,ce.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const ot=A.depthTexture;if(Ue.__boundDepthTexture!==ot){if(ot!==null&&ce.has(ot)&&(A.width!==ot.image.width||A.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(A)}}const Xe=A.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Oe=!0);const Ze=ce.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ze[$])?ae=Ze[$][fe]:ae=Ze[$],re=!0):A.samples>0&&me.useMultisampledRTT(A)===!1?ae=ce.get(A).__webglMultisampledFramebuffer:Array.isArray(Ze)?ae=Ze[fe]:ae=Ze,I.copy(A.viewport),ie.copy(A.scissor),xe=A.scissorTest}else I.copy(we).multiplyScalar(K).floor(),ie.copy(tt).multiplyScalar(K).floor(),xe=Dt;if(fe!==0&&(ae=se),E.bindFramebuffer(Q.FRAMEBUFFER,ae)&&E.drawBuffers(A,ae),E.viewport(I),E.scissor(ie),E.setScissorTest(xe),re){const Ue=ce.get(A.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ue.__webglTexture,fe)}else if(Oe){const Ue=$;for(let Xe=0;Xe<A.textures.length;Xe++){const Ze=ce.get(A.textures[Xe]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+Xe,Ze.__webglTexture,fe,Ue)}}else if(A!==null&&fe!==0){const Ue=ce.get(A.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Ue.__webglTexture,fe)}V=-1};function Sa(A){const $=ce.get(A);return($.__readFormat!==A.format||$.__readType!==A.type)&&($.__readFormat=A.format,$.__readType=A.type,$.__formatReadable=O.textureFormatReadable(A.format),$.__typeReadable=O.textureTypeReadable(A.type)),$}this.readRenderTargetPixels=function(A,$,fe,ae,re,Oe,De,Ue=0){if(!(A&&A.isWebGLRenderTarget)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=ce.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(Xe=Xe[De]),Xe){E.bindFramebuffer(Q.FRAMEBUFFER,Xe);try{const Ze=A.textures[Ue],ot=Ze.format,ct=Ze.type;A.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Ue);const Ge=Sa(Ze);if(Ge.__formatReadable===!1){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=A.width-ae&&fe>=0&&fe<=A.height-re&&Q.readPixels($,fe,ae,re,Le.convert(ot),Le.convert(ct),Oe)}finally{const Ze=Y!==null?ce.get(Y).__webglFramebuffer:null;E.bindFramebuffer(Q.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(A,$,fe,ae,re,Oe,De,Ue=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=ce.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(Xe=Xe[De]),Xe)if($>=0&&$<=A.width-ae&&fe>=0&&fe<=A.height-re){E.bindFramebuffer(Q.FRAMEBUFFER,Xe);const Ze=A.textures[Ue],ot=Ze.format,ct=Ze.type;A.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Ue);const Ge=Sa(Ze);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const xt=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,xt),Q.bufferData(Q.PIXEL_PACK_BUFFER,Oe.byteLength,Q.STREAM_READ),Q.readPixels($,fe,ae,re,Le.convert(ot),Le.convert(ct),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null);const Jt=Y!==null?ce.get(Y).__webglFramebuffer:null;E.bindFramebuffer(Q.FRAMEBUFFER,Jt);const zt=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await Px(Q,zt,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,xt),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,Oe),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(xt),Q.deleteSync(zt),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,$=null,fe=0){const ae=Math.pow(2,-fe),re=Math.floor(A.image.width*ae),Oe=Math.floor(A.image.height*ae),De=$!==null?$.x:0,Ue=$!==null?$.y:0;me.setTexture2D(A,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,fe,0,0,De,Ue,re,Oe),E.unbindTexture()},this.copyTextureToTexture=function(A,$,fe=null,ae=null,re=0,Oe=0){let De,Ue,Xe,Ze,ot,ct,Ge,xt,Jt;const zt=A.isCompressedTexture?A.mipmaps[Oe]:A.image;if(fe!==null)De=fe.max.x-fe.min.x,Ue=fe.max.y-fe.min.y,Xe=fe.isBox3?fe.max.z-fe.min.z:1,Ze=fe.min.x,ot=fe.min.y,ct=fe.isBox3?fe.min.z:0;else{const Yt=Math.pow(2,-re);De=Math.floor(zt.width*Yt),Ue=Math.floor(zt.height*Yt),A.isDataArrayTexture?Xe=zt.depth:A.isData3DTexture?Xe=Math.floor(zt.depth*Yt):Xe=1,Ze=0,ot=0,ct=0}ae!==null?(Ge=ae.x,xt=ae.y,Jt=ae.z):(Ge=0,xt=0,Jt=0);const Lt=Le.convert($.format),on=Le.convert($.type);let He;$.isData3DTexture?(me.setTexture3D($,0),He=Q.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(me.setTexture2DArray($,0),He=Q.TEXTURE_2D_ARRAY):(me.setTexture2D($,0),He=Q.TEXTURE_2D),E.activeTexture(Q.TEXTURE0),E.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,$.flipY),E.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),E.pixelStorei(Q.UNPACK_ALIGNMENT,$.unpackAlignment);const en=E.getParameter(Q.UNPACK_ROW_LENGTH),yt=E.getParameter(Q.UNPACK_IMAGE_HEIGHT),wn=E.getParameter(Q.UNPACK_SKIP_PIXELS),dt=E.getParameter(Q.UNPACK_SKIP_ROWS),pi=E.getParameter(Q.UNPACK_SKIP_IMAGES);E.pixelStorei(Q.UNPACK_ROW_LENGTH,zt.width),E.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,zt.height),E.pixelStorei(Q.UNPACK_SKIP_PIXELS,Ze),E.pixelStorei(Q.UNPACK_SKIP_ROWS,ot),E.pixelStorei(Q.UNPACK_SKIP_IMAGES,ct);const Xi=A.isDataArrayTexture||A.isData3DTexture,Ct=$.isDataArrayTexture||$.isData3DTexture;if(A.isDepthTexture){const Yt=ce.get(A),mi=ce.get($),Ft=ce.get(Yt.__renderTarget),ii=ce.get(mi.__renderTarget);E.bindFramebuffer(Q.READ_FRAMEBUFFER,Ft.__webglFramebuffer),E.bindFramebuffer(Q.DRAW_FRAMEBUFFER,ii.__webglFramebuffer);for(let gi=0;gi<Xe;gi++)Xi&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,ce.get(A).__webglTexture,re,ct+gi),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,ce.get($).__webglTexture,Oe,Jt+gi)),Q.blitFramebuffer(Ze,ot,De,Ue,Ge,xt,De,Ue,Q.DEPTH_BUFFER_BIT,Q.NEAREST);E.bindFramebuffer(Q.READ_FRAMEBUFFER,null),E.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(re!==0||A.isRenderTargetTexture||ce.has(A)){const Yt=ce.get(A),mi=ce.get($);E.bindFramebuffer(Q.READ_FRAMEBUFFER,J),E.bindFramebuffer(Q.DRAW_FRAMEBUFFER,te);for(let Ft=0;Ft<Xe;Ft++)Xi?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Yt.__webglTexture,re,ct+Ft):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Yt.__webglTexture,re),Ct?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,mi.__webglTexture,Oe,Jt+Ft):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,mi.__webglTexture,Oe),re!==0?Q.blitFramebuffer(Ze,ot,De,Ue,Ge,xt,De,Ue,Q.COLOR_BUFFER_BIT,Q.NEAREST):Ct?Q.copyTexSubImage3D(He,Oe,Ge,xt,Jt+Ft,Ze,ot,De,Ue):Q.copyTexSubImage2D(He,Oe,Ge,xt,Ze,ot,De,Ue);E.bindFramebuffer(Q.READ_FRAMEBUFFER,null),E.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else Ct?A.isDataTexture||A.isData3DTexture?Q.texSubImage3D(He,Oe,Ge,xt,Jt,De,Ue,Xe,Lt,on,zt.data):$.isCompressedArrayTexture?Q.compressedTexSubImage3D(He,Oe,Ge,xt,Jt,De,Ue,Xe,Lt,zt.data):Q.texSubImage3D(He,Oe,Ge,xt,Jt,De,Ue,Xe,Lt,on,zt):A.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,Oe,Ge,xt,De,Ue,Lt,on,zt.data):A.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,Oe,Ge,xt,zt.width,zt.height,Lt,zt.data):Q.texSubImage2D(Q.TEXTURE_2D,Oe,Ge,xt,De,Ue,Lt,on,zt);E.pixelStorei(Q.UNPACK_ROW_LENGTH,en),E.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,yt),E.pixelStorei(Q.UNPACK_SKIP_PIXELS,wn),E.pixelStorei(Q.UNPACK_SKIP_ROWS,dt),E.pixelStorei(Q.UNPACK_SKIP_IMAGES,pi),Oe===0&&$.generateMipmaps&&Q.generateMipmap(He),E.unbindTexture()},this.initRenderTarget=function(A){ce.get(A).__webglFramebuffer===void 0&&me.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?me.setTextureCube(A,0):A.isData3DTexture?me.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?me.setTexture2DArray(A,0):me.setTexture2D(A,0),E.unbindTexture()},this.resetState=function(){j=0,G=0,Y=null,E.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}}var ti=Uint8Array,oa=Uint16Array,Sw=Int32Array,O0=new ti([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),k0=new ti([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Mw=new ti([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),B0=function(s,e){for(var t=new oa(31),r=0;r<31;++r)t[r]=e+=1<<s[r-1];for(var o=new Sw(t[30]),r=1;r<30;++r)for(var l=t[r];l<t[r+1];++l)o[l]=l-t[r]<<5|r;return{b:t,r:o}},z0=B0(O0,2),H0=z0.b,Ew=z0.r;H0[28]=258,Ew[258]=28;var ww=B0(k0,0),Tw=ww.b,Fd=new oa(32768);for(var Wt=0;Wt<32768;++Wt){var Or=(Wt&43690)>>1|(Wt&21845)<<1;Or=(Or&52428)>>2|(Or&13107)<<2,Or=(Or&61680)>>4|(Or&3855)<<4,Fd[Wt]=((Or&65280)>>8|(Or&255)<<8)>>1}var _o=(function(s,e,t){for(var r=s.length,o=0,l=new oa(e);o<r;++o)s[o]&&++l[s[o]-1];var c=new oa(e);for(o=1;o<e;++o)c[o]=c[o-1]+l[o-1]<<1;var f;if(t){f=new oa(1<<e);var h=15-e;for(o=0;o<r;++o)if(s[o])for(var p=o<<4|s[o],_=e-s[o],v=c[s[o]-1]++<<_,g=v|(1<<_)-1;v<=g;++v)f[Fd[v]>>h]=p}else for(f=new oa(r),o=0;o<r;++o)s[o]&&(f[o]=Fd[c[s[o]-1]++]>>15-s[o]);return f}),To=new ti(288);for(var Wt=0;Wt<144;++Wt)To[Wt]=8;for(var Wt=144;Wt<256;++Wt)To[Wt]=9;for(var Wt=256;Wt<280;++Wt)To[Wt]=7;for(var Wt=280;Wt<288;++Wt)To[Wt]=8;var V0=new ti(32);for(var Wt=0;Wt<32;++Wt)V0[Wt]=5;var bw=_o(To,9,1),Aw=_o(V0,5,1),Hf=function(s){for(var e=s[0],t=1;t<s.length;++t)s[t]>e&&(e=s[t]);return e},Ai=function(s,e,t){var r=e/8|0;return(s[r]|s[r+1]<<8)>>(e&7)&t},Vf=function(s,e){var t=e/8|0;return(s[t]|s[t+1]<<8|s[t+2]<<16)>>(e&7)},Cw=function(s){return(s+7)/8|0},Rw=function(s,e,t){return(t==null||t>s.length)&&(t=s.length),new ti(s.subarray(e,t))},Pw=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Ci=function(s,e,t){var r=new Error(e||Pw[s]);if(r.code=s,Error.captureStackTrace&&Error.captureStackTrace(r,Ci),!t)throw r;return r},Lw=function(s,e,t,r){var o=s.length,l=0;if(!o||e.f&&!e.l)return t||new ti(0);var c=!t,f=c||e.i!=2,h=e.i;c&&(t=new ti(o*3));var p=function(we){var tt=t.length;if(we>tt){var Dt=new ti(Math.max(tt*2,we));Dt.set(t),t=Dt}},_=e.f||0,v=e.p||0,g=e.b||0,M=e.l,S=e.d,T=e.m,x=e.n,y=o*8;do{if(!M){_=Ai(s,v,1);var F=Ai(s,v+1,3);if(v+=3,F)if(F==1)M=bw,S=Aw,T=9,x=5;else if(F==2){var C=Ai(s,v,31)+257,D=Ai(s,v+10,15)+4,w=C+Ai(s,v+5,31)+1;v+=14;for(var P=new ti(w),z=new ti(19),H=0;H<D;++H)z[Mw[H]]=Ai(s,v+H*3,7);v+=D*3;for(var X=Hf(z),se=(1<<X)-1,J=_o(z,X,1),H=0;H<w;){var te=J[Ai(s,v,se)];v+=te&15;var B=te>>4;if(B<16)P[H++]=B;else{var j=0,G=0;for(B==16?(G=3+Ai(s,v,3),v+=2,j=P[H-1]):B==17?(G=3+Ai(s,v,7),v+=3):B==18&&(G=11+Ai(s,v,127),v+=7);G--;)P[H++]=j}}var Y=P.subarray(0,C),V=P.subarray(C);T=Hf(Y),x=Hf(V),M=_o(Y,T,1),S=_o(V,x,1)}else Ci(1);else{var B=Cw(v)+4,R=s[B-4]|s[B-3]<<8,L=B+R;if(L>o){h&&Ci(0);break}f&&p(g+R),t.set(s.subarray(B,L),g),e.b=g+=R,e.p=v=L*8,e.f=_;continue}if(v>y){h&&Ci(0);break}}f&&p(g+131072);for(var Z=(1<<T)-1,I=(1<<x)-1,ie=v;;ie=v){var j=M[Vf(s,v)&Z],xe=j>>4;if(v+=j&15,v>y){h&&Ci(0);break}if(j||Ci(2),xe<256)t[g++]=xe;else if(xe==256){ie=v,M=null;break}else{var ze=xe-254;if(xe>264){var H=xe-257,Fe=O0[H];ze=Ai(s,v,(1<<Fe)-1)+H0[H],v+=Fe}var N=S[Vf(s,v)&I],U=N>>4;N||Ci(3),v+=N&15;var V=Tw[U];if(U>3){var Fe=k0[U];V+=Vf(s,v)&(1<<Fe)-1,v+=Fe}if(v>y){h&&Ci(0);break}f&&p(g+131072);var K=g+ze;if(g<V){var pe=l-V,Te=Math.min(V,K);for(pe+g<0&&Ci(3);g<Te;++g)t[g]=r[pe+g]}for(;g<K;++g)t[g]=t[g-V]}}e.l=M,e.p=ie,e.b=g,e.f=_,M&&(_=1,e.m=T,e.d=S,e.n=x)}while(!_);return g!=t.length&&c?Rw(t,0,g):t.subarray(0,g)},Nw=new ti(0),Iw=function(s){(s[0]!=31||s[1]!=139||s[2]!=8)&&Ci(6,"invalid gzip data");var e=s[3],t=10;e&4&&(t+=(s[10]|s[11]<<8)+2);for(var r=(e>>3&1)+(e>>4&1);r>0;r-=!s[t++]);return t+(e&2)},Dw=function(s){var e=s.length;return(s[e-4]|s[e-3]<<8|s[e-2]<<16|s[e-1]<<24)>>>0};function Uw(s,e){var t=Iw(s);return t+8>s.length&&Ci(6,"invalid gzip data"),Lw(s.subarray(t,-8),{i:2},new ti(Dw(s)),e)}var Fw=typeof TextDecoder<"u"&&new TextDecoder,Ow=0;try{Fw.decode(Nw,{stream:!0}),Ow=1}catch{}const Od=(s,e)=>[`${s}/l-${e}`,`${s}/r-${e}`],ht=(s,e,t,r,o,l="decr",c="incr")=>({id:s,label:e,group:t,neg:[`${r}/${o}-${l}`],pos:[`${r}/${o}-${c}`]}),fi=(s,e,t,r,o,l="decr",c="incr")=>({id:s,label:e,group:t,neg:Od(r,`${o}-${l}`),pos:Od(r,`${o}-${c}`)}),eu=(s,e,t,r)=>({id:s,label:e,group:t,neg:[],pos:[r]}),ar=[ht("headWidth","Head width","head","head","head-scale-horiz"),ht("headHeight","Head height","head","head","head-scale-vert"),ht("headDepth","Head depth","head","head","head-scale-depth"),ht("faceFat","Face fullness","head","head","head-fat"),eu("headOval","Oval face","head","head/head-oval"),eu("headRound","Round face","head","head/head-round"),eu("headSquare","Square face","head","head/head-square"),eu("headHeart","Heart face","head","head/head-invertedtriangular"),ht("foreheadHeight","Forehead height","head","forehead","forehead-scale-vert"),ht("foreheadSlope","Forehead slope","head","forehead","forehead-trans","backward","forward"),ht("jaw","Jaw width","head","chin","chin-bones"),ht("chinWidth","Chin width","head","chin","chin-width"),ht("chinHeight","Chin height","head","chin","chin-height"),ht("chinProminence","Chin prominence","head","chin","chin-prominent"),ht("chinCleft","Chin cleft","head","chin","chin-cleft"),fi("cheekBones","Cheekbones","head","cheek","cheek-bones"),fi("cheekVolume","Cheek volume","head","cheek","cheek-volume"),fi("eyeSize","Eye size","eyes","eyes","eye-scale"),fi("eyeOpening","Eye opening","eyes","eyes","eye-height2"),fi("eyeSpacing","Eye spacing","eyes","eyes","eye-trans","in","out"),fi("eyeHeight","Eye height","eyes","eyes","eye-trans","down","up"),fi("eyeTilt","Eye tilt","eyes","eyes","eye-corner1","down","up"),fi("eyeFold","Eyelid fold","eyes","eyes","eye-epicanthus","in","out"),fi("eyeBags","Eye bags","eyes","eyes","eye-bag"),ht("browHeight","Brow height","eyes","eyebrows","eyebrows-trans","down","up"),ht("browAngle","Brow angle","eyes","eyebrows","eyebrows-angle","down","up"),ht("browDepth","Brow ridge","eyes","eyebrows","eyebrows-trans","backward","forward"),ht("noseWidth","Nose width","nose","nose","nose-scale-horiz"),ht("noseLength","Nose length","nose","nose","nose-scale-vert"),ht("noseDepth","Nose projection","nose","nose","nose-scale-depth"),ht("noseBridge","Bridge width","nose","nose","nose-width1"),ht("noseHump","Nose hump","nose","nose","nose-hump"),ht("noseTip","Tip up/down","nose","nose","nose-point","down","up"),ht("noseTipWidth","Tip width","nose","nose","nose-point-width"),ht("nostrils","Nostril width","nose","nose","nose-nostrils-width"),ht("noseFlare","Nostril flare","nose","nose","nose-flaring"),ht("mouthWidth","Mouth width","mouth","mouth","mouth-scale-horiz"),ht("mouthHeight","Mouth position","mouth","mouth","mouth-trans","down","up"),ht("upperLip","Upper lip","mouth","mouth","mouth-upperlip-volume"),ht("lowerLip","Lower lip","mouth","mouth","mouth-lowerlip-volume"),ht("cupidsBow","Cupid's bow","mouth","mouth","mouth-cupidsbow"),ht("mouthCorners","Mouth corners","mouth","mouth","mouth-angles","down","up"),ht("mouthDepth","Mouth depth","mouth","mouth","mouth-scale-depth"),ht("dimples","Dimples","mouth","mouth","mouth-dimples","in","out"),fi("earSize","Ear size","ears","ears","ear-scale"),fi("earAngle","Ear angle","ears","ears","ear-rot","backward","forward"),fi("earLobe","Ear lobe","ears","ears","ear-lobe"),{id:"earPointed",label:"Pointed ears",group:"ears",neg:[],pos:Od("ears","ear-shape-pointed")},ht("neckWidth","Neck width","body","neck","neck-scale-horiz"),ht("neckLength","Neck length","body","neck","neck-scale-vert"),ht("shoulders","Shoulders","body","torso","measure-shoulder-dist"),ht("chest","Chest","body","torso","measure-bust-circ"),ht("waist","Waist","body","torso","measure-waist-circ"),ht("hips","Hips","body","torso","measure-hips-circ"),ht("vShape","V-shape","body","torso","torso-vshape"),ht("belly","Belly","body","stomach","stomach-pregnant"),ht("buttocks","Buttocks","body","buttocks","buttocks-volume")],kw={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Bw={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16};function zw(s){let e="";for(let t=0;t<s.length;t+=8192)e+=String.fromCharCode(...s.subarray(t,t+8192));return e}function G0(s){const e=new DataView(s);if(e.getUint32(0,!0)!==1179937895)throw new Error("not a GLB");const t=e.getUint32(12,!0),r=JSON.parse(decodeURIComponent(escape(zw(new Uint8Array(s,20,t))))),o=20+t+8,l=p=>{const _=r.accessors[p],v=r.bufferViews[_.bufferView],g=kw[_.componentType],M=Bw[_.type],S=new g(_.count*M),T=o+(v.byteOffset??0)+(_.byteOffset??0),x=v.byteStride??M*g.BYTES_PER_ELEMENT;if(x===M*g.BYTES_PER_ELEMENT&&T%g.BYTES_PER_ELEMENT===0)S.set(new g(s,T,_.count*M));else{const y={5120:"getInt8",5121:"getUint8",5122:"getInt16",5123:"getUint16",5125:"getUint32",5126:"getFloat32"}[_.componentType];for(let F=0;F<_.count;F++)for(let B=0;B<M;B++)S[F*M+B]=e[y](T+F*x+B*g.BYTES_PER_ELEMENT,!0)}return{array:S,itemSize:M,normalized:!!_.normalized}},c=r.meshes[0].primitives[0],f={};for(const[p,_]of Object.entries(c.attributes))f[p]=l(_);const h=l(c.indices).array;return{attributes:f,index:h}}function vo(s){if(s.array instanceof Float32Array)return s.array;const e=new Float32Array(s.array.length),t=s.normalized?s.array instanceof Uint8Array?255:s.array instanceof Uint16Array?65535:s.array instanceof Int8Array?127:s.array instanceof Int16Array?32767:1:1;for(let r=0;r<e.length;r++)e[r]=s.normalized&&t!==1?Math.max(-1,s.array[r]/t):s.array[r];return e}const Hw={long01:{label:"Long straight",fit:"female"},ponytail01:{label:"Ponytail",fit:"female"},bob02:{label:"Bob",fit:"female"},bob01:{label:"Swept bob",fit:"female"},braid01:{label:"Braid",fit:"female"},afro01:{label:"Afro",fit:"unisex"},short01:{label:"Short textured",fit:"unisex"},short02:{label:"Short tousled",fit:"male"},short03:{label:"Side fringe",fit:"unisex"},short04:{label:"Slicked back",fit:"male"},toigo_blunt_bob:{label:"Blunt bob",fit:"female"},toigo_blunt_bob_with_bangs:{label:"Blunt bob with bangs",fit:"female"},toigo_curled_under_bob:{label:"Curled bob",fit:"female"},toigo_inverted_bob_with_bangs:{label:"Inverted bob with bangs",fit:"female"},cortu_straight_bangs:{label:"Straight with bangs",fit:"female"},culturalibre_hair_01:{label:"Long sleek",fit:"female"},sonntag78_junglebook_hair:{label:"Shoulder layers",fit:"female"},rehmanpolanski_hair_bun_brown:{label:"Bun",fit:"female"},culturalibre_hair_02:{label:"Short side part",fit:"male"}},Hg={female_casualsuit01:{label:"Casual tee",fit:"female",slot:"outfit"},female_casualsuit02:{label:"Casual layers",fit:"female",slot:"outfit"},female_elegantsuit01:{label:"Elegant",fit:"female",slot:"outfit"},female_sportsuit01:{label:"Sport",fit:"female",slot:"outfit"},male_casualsuit01:{label:"Casual 1",fit:"male",slot:"outfit"},male_casualsuit02:{label:"Casual 2",fit:"male",slot:"outfit"},male_casualsuit03:{label:"Casual 3",fit:"male",slot:"outfit"},male_casualsuit04:{label:"Casual 4",fit:"male",slot:"outfit"},male_casualsuit05:{label:"Casual 5",fit:"male",slot:"outfit"},male_casualsuit06:{label:"Casual 6",fit:"male",slot:"outfit"},male_elegantsuit01:{label:"Suit",fit:"male",slot:"outfit"},male_worksuit01:{label:"Workwear",fit:"male",slot:"outfit"},toigo_camisole_dress_with_full_skirt:{label:"Camisole dress",fit:"female",slot:"outfit"},toigo_halter_dress_knee_length:{label:"Halter dress",fit:"female",slot:"outfit"},toigo_halter_dress_midi:{label:"Halter midi",fit:"female",slot:"outfit"},toigo_halter_dress_with_fluted_skirt:{label:"Halter gown",fit:"female",slot:"outfit"},toigo_shift_dress:{label:"Shift dress",fit:"female",slot:"outfit"},toigo_keyhole_neck_dress:{label:"Keyhole dress",fit:"female",slot:"outfit"},toigo_dress_with_tiered_skirt:{label:"Tiered dress",fit:"female",slot:"outfit"},toigo_bodice_dress_with_lace_ruffle_skirt:{label:"Lace ruffle dress",fit:"female",slot:"outfit"},toigo_strapless_ruffle_top_dress:{label:"Strapless dress",fit:"female",slot:"outfit"},toigo_cut_out_dress:{label:"Cut-out dress",fit:"female",slot:"outfit"},toigo_female_suit:{label:"Skirt suit",fit:"female",slot:"outfit"},toigo_female_suit_2:{label:"Trouser suit",fit:"female",slot:"outfit"},"toigo_female_double-breasted_suit":{label:"Double-breasted suit",fit:"female",slot:"outfit"},toigo_male_suit_3:{label:"Suit and tie",fit:"male",slot:"outfit"},"toigo_male_double-breasted_suit":{label:"Double-breasted suit",fit:"male",slot:"outfit"},toigo_suit_with_dinner_jacket:{label:"Dinner jacket",fit:"male",slot:"outfit"},shoes01:{label:"Shoes 1",fit:"unisex",slot:"shoes"},shoes02:{label:"Shoes 2",fit:"unisex",slot:"shoes"},shoes03:{label:"Shoes 3",fit:"unisex",slot:"shoes"},shoes04:{label:"Shoes 4",fit:"unisex",slot:"shoes"},shoes05:{label:"Shoes 5",fit:"unisex",slot:"shoes"},shoes06:{label:"Shoes 6",fit:"unisex",slot:"shoes"},fedora01:{label:"Fedora",fit:"unisex",slot:"hat"},fedora_cocked:{label:"Fedora (tilted)",fit:"unisex",slot:"hat"},abaya01:{label:"Abaya",fit:"female",slot:"outfit"},jalabiya01:{label:"Jalabiya",fit:"female",slot:"outfit"},dress_knee01:{label:"Day dress",fit:"female",slot:"outfit"},dress_maxi01:{label:"Maxi dress",fit:"female",slot:"outfit"},gown01:{label:"Evening gown",fit:"female",slot:"outfit"},hijab01:{label:"Hijab",fit:"female",slot:"headwear"},amira01:{label:"Al-amira",fit:"female",slot:"headwear"}},Vw=[{id:"black",label:"Black",color:"#1b1b1f"},{id:"charcoal",label:"Charcoal",color:"#3a3c42"},{id:"navy",label:"Navy",color:"#1f3a5f"},{id:"slate",label:"Slate blue",color:"#3f5e8c"},{id:"teal",label:"Teal",color:"#1f6f6b"},{id:"emerald",label:"Emerald",color:"#1e6b45"},{id:"olive",label:"Olive",color:"#6b6a3a"},{id:"mocha",label:"Mocha",color:"#6b4f3f"},{id:"sand",label:"Sand",color:"#cbb89a"},{id:"ivory",label:"Ivory",color:"#e9e2d6"},{id:"white",label:"White",color:"#f4f3ef"},{id:"blush",label:"Blush",color:"#d9a7a0"},{id:"rose",label:"Dusty rose",color:"#b56f7b"},{id:"terracotta",label:"Terracotta",color:"#b85c4a"},{id:"burgundy",label:"Burgundy",color:"#7c2945"},{id:"plum",label:"Plum",color:"#5b3a5e"},{id:"lavender",label:"Lavender",color:"#a79bc4"},{id:"sky",label:"Sky",color:"#8fb3d1"}],Gw={brown:"Dark brown",brownlight:"Brown",green:"Green",blue:"Blue",deepblue:"Deep blue",lightblue:"Light blue",bluegreen:"Blue-green",grey:"Grey",ice:"Ice"},Ww={brown:"#3b1d0e",brownlight:"#6b4a22",green:"#3f6a3a",blue:"#2f5f74",deepblue:"#38376a",lightblue:"#6aa3b8",bluegreen:"#5f9a8a",grey:"#86928a",ice:"#9ab8a8"},Xw=[{id:"black",label:"Black",color:"#1a1412"},{id:"darkbrown",label:"Dark brown",color:"#3d2618"},{id:"brown",label:"Brown",color:"#6b4428"},{id:"lightbrown",label:"Light brown",color:"#9a6a40"},{id:"auburn",label:"Auburn",color:"#8e3b1f"},{id:"copper",label:"Copper",color:"#c0602c"},{id:"darkblonde",label:"Dark blonde",color:"#b88c55"},{id:"blonde",label:"Blonde",color:"#e6c88a"},{id:"platinum",label:"Platinum",color:"#f2ead8"},{id:"grey",label:"Grey",color:"#a8a39c"},{id:"white",label:"White",color:"#f4f2ee"}],Yw=[{id:"porcelain",base:"caucasian2",tint:"#ffffff"},{id:"fair",base:"caucasian",tint:"#ffffff"},{id:"light",base:"caucasian",tint:"#f4e2cf"},{id:"beige",base:"asian",tint:"#ffffff"},{id:"warm",base:"asian",tint:"#f2dcc2"},{id:"olive",base:"asian",tint:"#e0c4a2"},{id:"tan",base:"caucasian",tint:"#d4ad86"},{id:"caramel",base:"asian",tint:"#c99f78"},{id:"chestnut",base:"asian",tint:"#ab7f5c"},{id:"mocha",base:"asian",tint:"#8d6649"},{id:"brown",base:"african",tint:"#ffffff"},{id:"deep",base:"african",tint:"#d2bcaa"},{id:"ebony",base:"african",tint:"#a99383"}];function la(s){const e=s.includes("caucasian")?"caucasian":s.includes("african")?"african":s.includes("asian")?"asian":"caucasian";return e==="caucasian"&&/2$/.test(s)?"caucasian2":e}function Vg(s,e,t,r){const o=e.replace(/2$/,""),l=e.endsWith("2")?"2":"",c=r<.5?"female":"male",f=t<.24?["young","middleage","old"]:t<.52?["middleage","young","old"]:["old","middleage","young"];for(const h of f)for(const p of[l,""]){const _=`${h}_${o}_${c}${p}`;if(s.includes(_))return _}return s.find(h=>la(h)===e)??s.find(h=>la(h).replace(/2$/,"")===o)??null}const mu=s=>[1,3,5].map(e=>parseInt(s.slice(e,e+2),16)/255),qw=s=>"#"+s.map(e=>Math.round(Math.max(0,Math.min(1,e))*255).toString(16).padStart(2,"0")).join(""),$w=(s,e)=>{const t=mu(s),r=mu(e);return qw(t.map((o,l)=>o*r[l]))},Gg=(s,e)=>{const t=mu(s),r=mu(e);return Math.hypot(t[0]-r[0],t[1]-r[1],t[2]-r[2])},ah=s=>s.replace(/_/g," ").replace(/(\d+)$/," $1").replace(/\s+/g," ").trim(),oh=s=>s.charAt(0).toUpperCase()+s.slice(1);function Wg(s){return Hw[s]??{label:oh(ah(s)),fit:"unisex"}}function or(s){if(Hg[s])return Hg[s];const e=s.startsWith("shoes")?"shoes":/hijab|amira|shayla|scarf|turban/.test(s)?"headwear":/hat|fedora|cap|helmet/.test(s)?"hat":"outfit",t=s.startsWith("female")?"female":s.startsWith("male")?"male":"unisex";return{label:oh(ah(s.replace(/^(fe)?male_/,""))),fit:t,slot:e}}function Kw(s,e){const t=e.some(c=>c.startsWith("female"))?"female":e.some(c=>c.startsWith("male"))?"male":"unisex",r=e.includes("young")?"Young":e.includes("middleage")?"Middle-aged":e.includes("old")?"Older":"",o=e.includes("african")?"African":e.includes("asian")?"Asian":e.includes("caucasian")?"European":"",l=/2$/.test(s)?" 2":"";return{label:[r,o].filter(Boolean).join(" ")+l||oh(ah(s)),fit:t}}const Gf=(s,e)=>e==="any"||s==="unisex"||s===e,jw=["neutral","smiling","joy","excited","sad","angry","surprised","scared","thoughtful","confident"],Zw="neutral",Jw={happy:"smiling",smile:"smiling",joyful:"joy",mad:"angry",fear:"scared",afraid:"scared",shocked:"surprised"};function Qw(s){return typeof s=="string"&&jw.includes(s)}function eT(s,e=Zw){if(typeof s!="string")return e;const t=s.trim().toLowerCase();return Qw(t)?t:Jw[t]??e}const tT={neutral:{},smiling:{mouthSmile:.6,mouthDimple:.2,eyeSquintLeft:.15,eyeSquintRight:.15},joy:{mouthSmile:1,mouthDimple:.35,mouthUpperUp:.2,jawOpen:.22,eyeSquintLeft:.5,eyeSquintRight:.5,browUpLeft:.2,browUpRight:.2},excited:{mouthSmile:.85,jawOpen:.5,mouthUpperUp:.15,eyeWideLeft:.45,eyeWideRight:.45,browUpLeft:.55,browUpRight:.55,browInnerUpLeft:.3,browInnerUpRight:.3},sad:{mouthFrown:.75,mouthPress:.2,browInnerUpLeft:.85,browInnerUpRight:.85,eyeBlinkLeft:.18,eyeBlinkRight:.18,eyeSquintLeft:.1,eyeSquintRight:.1},angry:{browDownLeft:1,browDownRight:1,eyeSquintLeft:.4,eyeSquintRight:.4,noseSneerLeft:.5,noseSneerRight:.5,nostrilFlareLeft:.4,nostrilFlareRight:.4,mouthPress:.45,mouthFrown:.4,neckTense:.3},surprised:{browUpLeft:.9,browUpRight:.9,browInnerUpLeft:.5,browInnerUpRight:.5,eyeWideLeft:.8,eyeWideRight:.8,jawOpen:.55,mouthFunnel:.3},scared:{browInnerUpLeft:1,browInnerUpRight:1,browUpLeft:.4,browUpRight:.4,eyeWideLeft:.9,eyeWideRight:.9,mouthStretch:.6,jawOpen:.2,mouthFrown:.2,neckTense:.4},thoughtful:{browUpRight:.45,browDownLeft:.2,eyeSquintLeft:.2,eyeSquintRight:.2,mouthPress:.3,mouthLeft:.3,mouthPucker:.15},confident:{mouthSmile:.35,mouthDimple:.25,mouthLeft:.15,eyeSquintLeft:.2,eyeSquintRight:.2,browOuterUpRight:.3}};function nT(s,e=1,t){const r=Math.max(0,Math.min(1,e)),o={};for(const[l,c]of Object.entries(tT[eT(s)]))o[l]=c*r;return t?{...o,...t}:o}const kd={gender:.5,age:.15,muscle:.5,weight:.5,height:.5,proportions:.5,cupSize:.5,firmness:.5,african:1/3,asian:1/3,caucasian:1/3,detail:{},skin:"young_caucasian_female",skinTint:"#ffffff",eyes:"brownlight",eyebrows:"eyebrow001",eyebrowColor:"#3b2a1e",eyelashes:"eyelashes01",hair:"bob02",hairColor:"#3b2a1e",clothes:["female_casualsuit01","shoes01"]},iT={512:512,"1k":1024,"2k":2048},rT=s=>s>=2048?"2k":s>=1024?"1k":"512",sT=async s=>new gy().loadAsync(s);function Wf(s,e,t,r){const o=r?new Int16Array(t):new Uint16Array(t);let l=0;for(let c=0;c<t;c++)l=l+(s[e+c]|s[e+t+c]<<8)&65535,o[c]=l;return o}function aT(s,e,t){const r=new Int16Array(t);let o=0;for(let l=0;l<t;l++)o=o+s[e+l]&255,r[l]=o>127?o-256:o;return r}async function oT(s,e={}){const t=s.replace(/\/$/,""),r=e.fetch??(async C=>(await fetch(C)).arrayBuffer()),o=async C=>{const D=new Uint8Array(await r(C)),w=C.endsWith(".gz")&&D[0]===31&&D[1]===139?Uw(D):D;return w.buffer.slice(w.byteOffset,w.byteOffset+w.byteLength)},l=new Uint8Array(await r(`${t}/manifest.json`));let c="";for(let C=0;C<l.length;C+=8192)c+=String.fromCharCode(...l.subarray(C,C+8192));const f=JSON.parse(c),[h,p]=await Promise.all([o(`${t}/${f.shapes.file}`),o(`${t}/${f.body.file}`)]),_=new Uint8Array(h),v=f.vertexCount,g=f.shapes,M=new Float32Array(v*3);for(let C=0;C<3;C++){const D=Wf(_,g.baseOffset+C*v*2,v,!1);for(let w=0;w<v;w++)M[w*3+C]=g.baseMin[C]+D[w]*g.baseScale[C]}const S=new Map;for(const C of g.morphs){const D=Wf(_,C.offset,C.count,!1),w=new Int16Array(C.count*3);let P=C.offset+C.count*2;for(let z=0;z<3;z++){const H=C.bits===8?aT(_,P,C.count):Wf(_,P,C.count,!0);P+=C.count*(C.bits===8?1:2);for(let X=0;X<C.count;X++)w[X*3+z]=H[X]}S.set(C.name,{idx:D,d:w,scale:C.scale})}const T=e.loadTexture??sT,x=f.mobileTextures,y=e.textureFormat==="mobile"&&x?"mobile":"webp";e.textureFormat==="mobile"&&!x&&console.warn("humanforge: this asset package has no mobile texture pack (npm run build:mobile); using WebP");const F=(e.mobileBaseUrl??x?.baseUrl??`${t}/${x?.dir??"mobile"}`).replace(/\/$/,""),B=new Map,R=(C,D,w)=>{const P=y==="mobile"?x.files[C]:void 0;if(P){const z=Math.min(iT[D],P.max,w);return{url:`${F}/${C}_${rT(z)}.${P.ext}`,size:z}}return C.startsWith("skins/")?D==="2k"?{url:`${t}/${C}_2k.webp`,size:f.textureSizes.skin2k}:{url:`${t}/${C}_1k.webp`,size:f.textureSizes.skin1k}:{url:`${t}/${C}.webp`,size:w}},L=(C,D,w)=>{const{url:P,size:z}=R(C,D,w);let H=B.get(P);return H||(H=T(P,z).then(X=>(X.colorSpace=C.endsWith("_n")?"":Yn,X.flipY=!1,X.needsUpdate=!0,X)),B.set(P,H),H.catch(()=>B.delete(P))),H};return{baseUrl:t,manifest:f,base:M,morphs:S,body:G0(p),loadTexture:T,fetchBinary:o,proxyCache:new Map,textureCache:B,textureFormat:y,resolveTexture:R,getTexture:L}}const tu=s=>s.replace(/\.(webp|png|jpe?g)$/,""),nu=s=>Math.min(1,Math.max(0,s));function lT(s){const e={},t=nu(s.gender);e["macro/sexF"]=Math.max(0,1-2*t),e["macro/sexM"]=Math.max(0,2*t-1);const r=(c,f,h)=>{const p=nu(c),[_,v]=p>=.5?[f,2*p-1]:[h,1-2*p];e[`macro/${_}F`]=(e[`macro/${_}F`]??0)+v*(1-t),e[`macro/${_}M`]=(e[`macro/${_}M`]??0)+v*t};r(s.muscle,"muscleUp","muscleDown"),r(s.weight,"weightUp","weightDown"),r(.5+(nu(s.height)-.5)*.36,"heightUp","heightDown"),r(s.proportions,"proportionsUp","proportionsDown"),r(s.cupSize,"cupUp","cupDown"),r(s.firmness,"firmUp","firmDown");const o=18+72*nu(s.age);if(o<25){const c=(25-o)/7;e["macro/ageYoungF"]=c*(1-t),e["macro/ageYoungM"]=c*t}else{const c=(o-25)/65;e["macro/ageOldF"]=c*(1-t),e["macro/ageOldM"]=c*t}const l=s.african+s.asian+s.caucasian||1;for(const c of["african","asian","caucasian"]){const f=s[c]/l;e[`macro/${c}F`]=f*(1-t),e[`macro/${c}M`]=f*t}return e}function uT(s,e,t=new Float32Array(s.base.length)){t.set(s.base);const r=(o,l)=>{const c=s.morphs.get(o);if(!c||Math.abs(l)<1e-4)return;const f=c.scale*l;for(let h=0;h<c.idx.length;h++){const p=c.idx[h]*3;t[p]+=c.d[h*3]*f,t[p+1]+=c.d[h*3+1]*f,t[p+2]+=c.d[h*3+2]*f}};for(const[o,l]of Object.entries(lT(e)))r(o,l);for(const o of ar){const l=e.detail[o.id]??0;l>0?o.pos.forEach(c=>r(c,l)):l<0&&o.neg.forEach(c=>r(c,-l))}return t}function cT(s,e){const t=s.morphs.get(e);if(!t)return null;const r=new Float32Array(s.base.length);for(let o=0;o<t.idx.length;o++){const l=t.idx[o]*3;r[l]=t.d[o*3]*t.scale,r[l+1]=t.d[o*3+1]*t.scale,r[l+2]=t.d[o*3+2]*t.scale}return r}const Ln=new le,sr=new le,Xg=new le,Bd=s=>s.array instanceof Uint16Array?s.array:Uint16Array.from(s.array);function Yg(s,e,t){const r=new Wi,o=s.attributes.POSITION.array.length/3;return r.setAttribute("position",new vn(new Float32Array(o*3),3)),r.setAttribute("normal",new vn(new Float32Array(o*3),3)),r.setAttribute("uv",new vn(vo(s.attributes.TEXCOORD_0),2)),r.setAttribute("skinIndex",new vn(Bd(s.attributes[e]),4)),r.setAttribute("skinWeight",new vn(vo(s.attributes[t]),4)),r.setIndex(new vn(s.index,1)),s.attributes.COLOR_0&&r.setAttribute("color",new vn(vo(s.attributes.COLOR_0),s.attributes.COLOR_0.itemSize)),r}function fT(s,e,t){const r=new Map,o=[];for(let l=0;l<s.length/3;l++){let c="";for(let h=0;h<3;h++)c+=`${s[l*3+h]},${Math.round(e[l*3+h]*1e4)},${Math.round(t[l*3+h]*1e5)},`;const f=r.get(c);f===void 0?r.set(c,l):o.push(l,f)}return Uint32Array.from(o)}function qg(s){s.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
	diffuseColor.rgb *= mix(0.35, 1.0, smoothstep(0.05, 0.85, diffuseColor.a));`)},s.customProgramCacheKey=()=>"humanforge-hair"}class dT{constructor(e){this.group=new ho,this.proxies=new Map,this.config={...kd},this.version=0,this.textureSize="2k",this.anisotropy=4,this.normalMaps=!0,this.pkg=e;const t=Yg(e.body,"JOINTS_0","WEIGHTS_0");this.mh=Bd(e.body.attributes._MH),this.fullIndex=e.body.index.slice();const r=e.manifest.bones.map(o=>Object.assign(new M0,{name:o.name}));e.manifest.bones.forEach((o,l)=>{o.parent>=0&&r[o.parent].add(r[l])}),this.skeleton=new th(r),this.skinMat=new pu({roughness:.55,metalness:0}),this.body=new Lf(t,this.skinMat),this.body.name="body",this.body.frustumCulled=!1,this.body.add(r[0]),this.group.add(this.body),this.positions=new Float32Array(e.base.length),this.exprNames=Object.keys(e.manifest.expressions).filter(o=>e.morphs.has(`expr/${o}`)),this.exprDeltas=this.exprNames.map(o=>cT(e,`expr/${o}`)),this.attachMorphs(t,(o,l)=>this.mh[o]*3+l),this.body.updateMorphTargets(),this.body.morphTargetDictionary=Object.fromEntries(this.exprNames.map((o,l)=>[this.alias(o),l]))}get bones(){return this.skeleton.bones}alias(e){return this.pkg.manifest.expressions[e]??e}attachMorphs(e,t,r){const o=e.getAttribute("position").count;e.morphAttributes.position=this.exprDeltas.map(l=>{const c=new Float32Array(o*3);for(let f=0;f<o;f++)for(let h=0;h<3;h++)c[f*3+h]=r?r.w[f*3]*l[r.r[f*3]*3+h]+r.w[f*3+1]*l[r.r[f*3+1]*3+h]+r.w[f*3+2]*l[r.r[f*3+2]*3+h]:l[t(f,h)];return new vn(c,3)}),e.morphTargetsRelative=!0}async setConfig(e){const t=this.config,r=this.config={...t,...e,detail:{...t.detail,...e.detail??{}}},o=++this.version,l=new Map;l.set("eyes","eyes-high-poly"),r.eyebrows&&l.set("eyebrows",`eyebrows-${r.eyebrows}`),r.eyelashes&&l.set("eyelashes",`eyelashes-${r.eyelashes}`),l.set("teeth","teeth-teeth_base"),l.set("tongue","tongue-tongue01");const c=S=>this.pkg.manifest.proxies.find(T=>T.kind==="clothes"&&T.id===S);r.hair&&!r.clothes.some(S=>c(S)?.hidesHair)&&l.set("hair",`hair-${r.hair}`),r.clothes.forEach(S=>l.set(`clothes:${S}`,`clothes-${S}`));const f=[...l.entries()].map(async([S,T])=>{const x=this.proxies.get(S);return x&&`${x.meta.kind}-${x.meta.id}`===T?null:[S,await this.loadProxy(T)]}),h=this.pkg.manifest.textureSizes,p=this.texture(`skins/${r.skin}`,h.skin2k),_=this.texture(`eyes/${r.eyes}`,h.eyes),v=await Promise.all(f),[g,M]=await Promise.all([p,_]);if(o===this.version){for(const S of[...this.proxies.keys()])l.has(S)||this.removeProxy(S);for(const S of v)!S||!S[1]||(this.removeProxy(S[0]),this.proxies.set(S[0],S[1]),this.group.add(S[1].mesh),S[1].soft&&this.group.add(S[1].soft));this.skinMat.map!==g&&(this.skinMat.map||(this.skinMat.needsUpdate=!0),this.skinMat.map=g),this.skinMat.color.set(r.skinTint);for(const[S,T]of this.proxies){const x=T.mesh.material;S==="hair"&&(x.color.set(r.hairColor),T.soft?.material?.color.set(r.hairColor)),S==="eyebrows"&&x.color.set(r.eyebrowColor),S==="eyes"&&x.map!==M&&(x.map||(x.needsUpdate=!0),x.map=M),T.meta.kind==="clothes"&&T.meta.tintable&&x.color.set(r.garmentColors?.[or(T.meta.id).slot]??T.meta.color??"#ffffff")}this.reshape()}}getConfig(){return this.config}async reloadTextures(){const e=this.config,t=this.pkg.manifest.textureSizes,r=this.version,[o,l]=await Promise.all([this.texture(`skins/${e.skin}`,t.skin2k),this.texture(`eyes/${e.eyes}`,t.eyes)]),c=await Promise.all([...this.proxies.values()].map(async f=>[f,f.meta.texture?await this.texture(tu(f.meta.texture),f.meta.textureSize):null,f.meta.normalTexture&&this.normalMaps?await this.texture(tu(f.meta.normalTexture),1024):null]));if(r===this.version){this.skinMat.map=o;for(const[f,h,p]of c)for(const _ of[f.mesh.material,f.soft?.material].filter(Boolean)){const v=!!_.normalMap!=!!p;if(f.meta.tileable)for(const g of[h,p])g&&g.wrapS!==fs&&(g.wrapS=g.wrapT=fs,g.needsUpdate=!0);f.meta.kind==="eyes"?_.map=l:h&&(_.map=h),_.normalMap=p,v&&(_.needsUpdate=!0)}}}setExpression(e,t){const r=this.exprNames.findIndex(o=>o===e||this.alias(o)===e);if(!(r<0))for(const o of[this.body,...[...this.proxies.values()].map(l=>l.mesh)])o.morphTargetInfluences&&r<o.morphTargetInfluences.length&&(o.morphTargetInfluences[r]=t)}get expressionNames(){return this.exprNames.map(e=>this.alias(e))}setMood(e,t=1,r){const o=nT(e,t,r);for(const l of this.expressionNames)this.setExpression(l,o[l]??0)}texture(e,t){return this.pkg.getTexture(e,this.textureSize,t).then(r=>(r.anisotropy!==this.anisotropy&&(r.anisotropy=this.anisotropy,r.needsUpdate=!0),r))}async loadProxy(e){const t=this.pkg.manifest.proxies.find(T=>`${T.kind}-${T.id}`===e);if(!t)return null;let r=this.pkg.proxyCache.get(e);r||(r=this.pkg.fetchBinary(`${this.pkg.baseUrl}/${t.file}`).then(G0),this.pkg.proxyCache.set(e,r));const[o,l,c]=await Promise.all([r,t.texture?this.texture(tu(t.texture),t.textureSize):null,t.normalTexture&&this.normalMaps?this.texture(tu(t.normalTexture),1024):null]),f=Yg(o,"_JOINTS","_WEIGHTS"),h=Bd(o.attributes._REFS),p=vo(o.attributes._REFW),_=vo(o.attributes._OFFS),v=new pu({map:l,normalMap:c,metalness:0,roughness:t.roughness??(t.kind==="eyes"?.15:t.kind==="hair"?.55:.8),side:t.doubleSided?Ri:zr,vertexColors:!!f.getAttribute("color")});if(t.tileable)for(const T of[l,c])T&&T.wrapS!==fs&&(T.wrapS=T.wrapT=fs,T.needsUpdate=!0);let g;if(t.kind==="hair"){v.alphaTest=.5,v.alphaToCoverage=!0,v.side=Ri,qg(v);const T=v.clone();qg(T),T.alphaTest=.04,T.alphaToCoverage=!1,T.transparent=!0,T.depthWrite=!1,g=new Lf(f,T),g.name=`${e}-tips`,g.userData.softPass=!0,g.frustumCulled=!1,g.renderOrder=3}else t.transparent&&(v.transparent=!0,v.depthWrite=!1);const M=new Lf(f,v);M.name=e,M.frustumCulled=!1,M.renderOrder=t.transparent?2+t.zDepth/100:0,["eyebrows","eyelashes","teeth","tongue"].includes(t.kind)&&(this.attachMorphs(f,()=>0,{r:h,w:p}),M.updateMorphTargets(),M.morphTargetDictionary=this.body.morphTargetDictionary,M.morphTargetInfluences=[...this.body.morphTargetInfluences??[]]);const S=t.kind==="clothes"?fT(h,p,_):void 0;return{meta:t,mesh:M,soft:g,refs:h,refw:p,offs:_,seams:S?.length?S:void 0}}removeProxy(e){const t=this.proxies.get(e);t&&(this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose(),t.soft&&(this.group.remove(t.soft),t.soft.material.dispose()),this.proxies.delete(e))}reshape(){const e=uT(this.pkg,this.config,this.positions),t=this.pkg.manifest;let r=0;for(const T of t.groundVerts)r+=e[T*3+1];r/=t.groundVerts.length;for(let T=1;T<e.length;T+=3)e[T]-=r;const o=this.body.geometry,l=o.getAttribute("position"),c=this.mh;for(let T=0;T<c.length;T++)l.setXYZ(T,e[c[T]*3],e[c[T]*3+1],e[c[T]*3+2]);l.needsUpdate=!0;const f=new Uint8Array(t.vertexCount);for(const T of this.proxies.values())T.meta.deleteVerts?.forEach(([x,y])=>f.fill(1,x,y+1));const h=this.fullIndex,p=[],_=new Float32Array(e.length);for(let T=0;T<h.length;T+=3){const x=c[h[T]],y=c[h[T+1]],F=c[h[T+2]];f[x]||f[y]||f[F]||p.push(h[T],h[T+1],h[T+2]),Ln.fromArray(e,x*3),sr.fromArray(e,y*3).sub(Ln),Xg.fromArray(e,F*3).sub(Ln),sr.cross(Xg);for(const B of[x,y,F])_[B*3]+=sr.x,_[B*3+1]+=sr.y,_[B*3+2]+=sr.z}o.setIndex(p);const v=o.getAttribute("normal");for(let T=0;T<c.length;T++)Ln.fromArray(_,c[T]*3).normalize(),v.setXYZ(T,Ln.x,Ln.y,Ln.z);v.needsUpdate=!0,o.computeBoundingSphere();for(const T of this.proxies.values()){const x=T.meta.scale.map(([C,D,w],P)=>Math.abs(e[C*3+P]-e[D*3+P])/w),y=T.mesh.geometry,F=y.getAttribute("position"),B=T.refs,R=T.refw,L=T.offs;for(let C=0;C<F.count;C++){const D=B[C*3]*3,w=B[C*3+1]*3,P=B[C*3+2]*3,z=R[C*3],H=R[C*3+1],X=R[C*3+2];F.setXYZ(C,z*e[D]+H*e[w]+X*e[P]+L[C*3]*x[0],z*e[D+1]+H*e[w+1]+X*e[P+1]+L[C*3+1]*x[1],z*e[D+2]+H*e[w+2]+X*e[P+2]+L[C*3+2]*x[2])}if(F.needsUpdate=!0,y.computeVertexNormals(),T.seams){const C=y.getAttribute("normal"),D=T.seams;for(let w=0;w<D.length;w+=2)Ln.fromBufferAttribute(C,D[w]),sr.fromBufferAttribute(C,D[w+1]).add(Ln),C.setXYZ(D[w+1],sr.x,sr.y,sr.z);for(let w=D.length-2;w>=0;w-=2)Ln.fromBufferAttribute(C,D[w+1]).normalize(),C.setXYZ(D[w+1],Ln.x,Ln.y,Ln.z),C.setXYZ(D[w],Ln.x,Ln.y,Ln.z)}y.computeBoundingSphere()}const g=(T,x)=>{x.set(0,0,0);for(const y of T)x.x+=e[y*3],x.y+=e[y*3+1],x.z+=e[y*3+2];return x.divideScalar(T.length)},M=t.bones.map(T=>{const x=g(T.head,new le),y=g(T.tail,new le),F=new _s().setFromUnitVectors(new le(0,1,0),y.sub(x).normalize());return new vt().compose(x,F,new le(1,1,1))}),S=this.skeleton.bones;t.bones.forEach((T,x)=>{(T.parent<0?M[x].clone():M[T.parent].clone().invert().multiply(M[x])).decompose(S[x].position,S[x].quaternion,S[x].scale)}),this.group.updateMatrixWorld(!0),this.body.bind(this.skeleton);for(const T of this.proxies.values())T.mesh.bind(this.skeleton,this.body.bindMatrix),T.soft?.bind(this.skeleton,this.body.bindMatrix)}metrics(){const e=this.skeleton.bones.find(o=>/Head$/.test(o.name)),t=e?e.getWorldPosition(new le):new le(0,1.5,0);this.body.geometry.computeBoundingBox();const r=this.body.geometry.boundingBox;return{headY:t.y+.1,height:r.max.y}}dispose(){for(const e of[...this.proxies.keys()])this.removeProxy(e);this.body.geometry.dispose(),this.skinMat.dispose()}}const hT=["face","skin","eyes","brows","nose","mouth","ears","hair","headwear","body","outfit","shoes","hat"],pT={body:"Body",face:"Face",skin:"Skin",eyes:"Eyes",brows:"Brows",nose:"Nose",mouth:"Mouth",ears:"Ears",hair:"Hair",headwear:"Headwear",outfit:"Outfit",shoes:"Shoes",hat:"Hat"},mT=["face","skin","eyes","brows","nose","mouth","ears","hair","headwear","hat"],gT={hat:"headwear",headwear:"hat"},$g=["browHeight","browAngle","browDepth"],_T={female:{gender:0,skin:"young_caucasian_female",hair:"long01",hairColor:"#6b4428",eyebrows:"eyebrow002",eyebrowColor:"#3d2618",eyelashes:"eyelashes02",clothes:["female_casualsuit02","shoes02"]},male:{gender:1,skin:"young_caucasian_male",hair:"short02",hairColor:"#3d2618",eyebrows:"eyebrow001",eyebrowColor:"#2a1c14",eyelashes:"eyelashes01",clothes:["male_casualsuit02","shoes01"]}},vT=(s,e,t)=>({...s,detail:{...s.detail,[e]:t}});function xT(s,e={}){const t="manifest"in s?s.manifest:s,r="manifest"in s?s.baseUrl.replace(/\/$/,"")+"/":"",o=N=>N?r+N:void 0,l=(N,U)=>o(t.proxies.find(K=>K.kind===N&&K.id===U)?.preview),c=e.gender??"any",f=new Set(e.exclude??[]),h=e.include?new Set(e.include):null,p=Math.min(1,Math.max(0,e.detailRange??1)),_=(N,U)=>e.labels?.[N]??U,v={hat:!0,headwear:!0,eyebrows:!0,hair:!1,shoes:!1,...e.optional},g=(N,U)=>{const K=e.items?.[N];return K?U.filter(pe=>K.includes(pe)):U},M=t.proxies.filter(N=>N.kind==="clothes").map(N=>N.id),S=N=>M.filter(U=>or(U).slot===N&&Gf(or(U).fit,c)),T={hair:g("hair",t.proxies.filter(N=>N.kind==="hair").map(N=>N.id).filter(N=>Gf(Wg(N).fit,c))),headwear:g("headwear",S("headwear")),outfit:g("outfit",S("outfit")),shoes:g("shoes",S("shoes")),hat:g("hat",S("hat")),skin:g("skin",t.skins.filter(N=>Gf(Kw(N.id,N.tags).fit,c)).map(N=>N.id)),eyes:g("eyes",t.eyes),eyebrows:g("eyebrows",t.proxies.filter(N=>N.kind==="eyebrows").map(N=>N.id)),eyelashes:g("eyelashes",t.proxies.filter(N=>N.kind==="eyelashes").map(N=>N.id))};T.hair.sort((N,U)=>Kg(N)-Kg(U));const x=e.colors?.hair??Xw.map(N=>N.color),y=e.colors?.eyebrows??x,F=T.skin,B=N=>{const U=t.skins.filter(pe=>la(pe.id)===N&&pe.swatch&&F.includes(pe.id)).map(pe=>pe.swatch);return U.length?"#"+[1,3,5].map(pe=>U.reduce((Te,we)=>Te+parseInt(we.slice(pe,pe+2),16),0)/U.length).map(pe=>Math.round(pe).toString(16).padStart(2,"0")).join(""):null},R=N=>.299*parseInt(N.slice(1,3),16)+.587*parseInt(N.slice(3,5),16)+.114*parseInt(N.slice(5,7),16),L=Yw.filter(N=>(!e.skinTones||e.skinTones.includes(N.id))&&F.some(U=>la(U)===N.base)).map(N=>({...N,swatch:$w(B(N.base)??"#c9a58a",N.tint)}));e.skinTones||L.sort((N,U)=>R(U.swatch)-R(N.swatch));const C=N=>{const U=la(N.skin),K=L.filter(Te=>Te.base===U),pe=K.length?K:L;return pe.reduce((Te,we)=>Gg(we.tint,N.skinTint)<Gg(Te.tint,N.skinTint)?we:Te,pe[0])},D=e.colors?.garments??Vw.map(N=>N.color),w=N=>!!t.proxies.find(U=>U.kind==="clothes"&&U.id===N)?.tintable,P=N=>t.proxies.find(U=>U.kind==="clothes"&&U.id===N)?.color,z=(N,U)=>!f.has(N)&&!f.has(`${N}.${U}`)&&!f.has(U)&&(!h||h.has(`${N}.${U}`)||h.has(U)),H=(N,U,K=0,pe=1)=>({kind:"slider",id:N,label:_(N,U),min:K,max:pe,step:.01,value:Te=>Te[N],apply:(Te,we)=>({...Te,[N]:we})}),X=N=>{const U=ar.find(K=>K.id===N);return{kind:"slider",id:N,label:_(N,U.label),min:U.neg.length?-p:0,max:p,step:.01,value:K=>K.detail[N]??0,apply:(K,pe)=>vT(K,N,pe)}},se=(N,U,K,pe,Te,we="image")=>({kind:"choice",id:N,label:_(N,U),display:we,options:K,value:pe,apply:Te}),J=(N,U,K,pe,Te)=>({kind:"color",id:N,label:_(N,U),colors:K,value:pe,apply:Te}),te=N=>N?[{id:null,label:_("none","None")}]:[],j=(N,U)=>N.clothes.find(K=>or(K).slot===U),G=(N,U,K)=>se("style",U,[...te(K),...T[N].map(pe=>({id:pe,label:_(pe,or(pe).label),preview:l("clothes",pe)}))],pe=>j(pe,N)??null,(pe,Te)=>({...pe,clothes:[...pe.clothes.filter(we=>or(we).slot!==N&&!(Te&&or(we).slot===gT[N])),...Te?[Te]:[]]})),Y=N=>T[N].some(w)?[J("color","Color",D,U=>U.garmentColors?.[N]??P(j(U,N))??D[0],(U,K)=>({...U,garmentColors:{...U.garmentColors,[N]:K}}))]:[],V={face:()=>[...e.featureSliders?["african","asian","caucasian"].map(N=>H(N,{african:"African features",asian:"Asian features",caucasian:"European features"}[N])):[],...ar.filter(N=>N.group==="head").map(N=>X(N.id))],skin:()=>[se("tone","Skin tone",L.map(N=>({id:N.id,label:_(N.id,N.id.charAt(0).toUpperCase()+N.id.slice(1)),swatch:N.swatch})),N=>C(N)?.id??null,(N,U)=>{const K=L.find(pe=>pe.id===U);return K?{...N,skin:Vg(F,K.base,N.age,N.gender)??N.skin,skinTint:K.tint}:N},"swatch")],eyes:()=>[se("color","Eye color",T.eyes.map(N=>({id:N,label:_(N,Gw[N]??N),swatch:t.eyeOptions?.[N]?.swatch??Ww[N],preview:o(t.eyeOptions?.[N]?.preview)})),N=>N.eyes,(N,U)=>({...N,eyes:U??N.eyes}),"swatch"),se("lashes","Lashes",[...te(!0),...T.eyelashes.map((N,U)=>({id:N,label:_(N,`Lashes ${U+1}`),preview:l("eyelashes",N)}))],N=>N.eyelashes,(N,U)=>({...N,eyelashes:U})),...ar.filter(N=>N.group==="eyes"&&!$g.includes(N.id)).map(N=>X(N.id))],brows:()=>[se("style","Brows",[...te(v.eyebrows),...T.eyebrows.map((N,U)=>({id:N,label:_(N,`Brows ${U+1}`),preview:l("eyebrows",N)}))],N=>N.eyebrows,(N,U)=>({...N,eyebrows:U})),J("color","Brow color",y,N=>N.eyebrowColor,(N,U)=>({...N,eyebrowColor:U})),...$g.map(X)],nose:()=>ar.filter(N=>N.group==="nose").map(N=>X(N.id)),mouth:()=>ar.filter(N=>N.group==="mouth").map(N=>X(N.id)),ears:()=>ar.filter(N=>N.group==="ears").map(N=>X(N.id)),hair:()=>[se("style","Hairstyle",[...te(v.hair),...T.hair.map(N=>({id:N,label:_(N,Wg(N).label),preview:l("hair",N)}))],N=>N.hair,(N,U)=>({...N,hair:U})),J("color","Hair color",x,N=>N.hairColor,(N,U)=>({...N,hairColor:U}))],body:()=>[...c==="any"?[H("gender","Gender")]:[],H("age","Age"),H("weight","Weight"),H("muscle","Muscle"),H("height","Height"),H("proportions","Proportions"),...c!=="male"?[H("cupSize","Bust"),H("firmness","Firmness")]:[],...ar.filter(N=>N.group==="body").map(N=>X(N.id))],headwear:()=>[G("headwear","Headwear",v.headwear),...Y("headwear")],outfit:()=>[G("outfit","Outfit",!1),...Y("outfit")],shoes:()=>[G("shoes","Shoes",v.shoes)],hat:()=>[G("hat","Hat",v.hat)]},Z=[];for(const N of e.sections??hT){if(f.has(N))continue;const U=V[N]().filter(K=>z(N,K.id)).filter(K=>K.kind!=="choice"||K.options.length>1||K.options[0]?.id!==null);(N==="outfit"||N==="shoes"||N==="hat"||N==="headwear")&&!T[N].length||U.length&&Z.push({id:N,label:_(N,pT[N]),framing:mT.includes(N)?"face":"body",controls:U})}const I=c==="any"?{}:_T[c],ie={...kd,...I,...e.defaults,detail:{...kd.detail,...e.defaults?.detail}},xe=(N,U,K)=>N&&U.includes(N)?N:K&&U.includes(K)?K:U[0]??null;function ze(N){const U={...ie,...N,...e.locked,detail:{...ie.detail,...N?.detail,...e.locked?.detail}};c!=="any"&&(U.gender=e.locked?.gender??(c==="female"?Math.min(U.gender,.3):Math.max(U.gender,.7)));for(const[Te,we]of Object.entries(U.detail))U.detail[Te]=Math.max(-p,Math.min(p,we));U.skin=Vg(T.skin,la(U.skin),U.age,U.gender)??xe(U.skin,T.skin,ST(U.skin,T.skin,t)??ie.skin)??U.skin,U.eyes=xe(U.eyes,T.eyes,ie.eyes)??U.eyes,U.hair=U.hair===null&&v.hair?null:xe(U.hair,T.hair,ie.hair),U.eyebrows=U.eyebrows===null&&v.eyebrows?null:xe(U.eyebrows,T.eyebrows,ie.eyebrows),U.eyelashes=U.eyelashes===null?null:xe(U.eyelashes,T.eyelashes,ie.eyelashes);const K=(Te,we)=>{const tt=U.clothes.find(mt=>or(mt).slot===Te),Dt=ie.clothes.find(mt=>or(mt).slot===Te);if(!tt&&we)return[];const lt=xe(tt,T[Te],Dt);return lt?[lt]:[]},pe=K("headwear",!0);return U.clothes=[...K("outfit",!1),...K("shoes",v.shoes),...pe,...pe.length?[]:K("hat",!0)],U.garmentColors&&(U.garmentColors=Object.fromEntries(Object.entries(U.garmentColors).filter(([,Te])=>typeof Te=="string"))),U}function Fe(N=Math.random){const U=tt=>tt[Math.floor(N()*tt.length)],K=ze(),pe=[N(),N(),N()],Te=pe[0]+pe[1]+pe[2],we={};for(const tt of ar)tt.group!=="body"&&(we[tt.id]=tt.neg.length?(N()*2-1)*.35*p:N()*.25*p);return ze({...K,detail:we,african:pe[0]/Te,asian:pe[1]/Te,caucasian:pe[2]/Te,age:N()*.45,weight:.35+N()*.3,muscle:.35+N()*.3,height:.3+N()*.4,skin:U(T.skin)??K.skin,eyes:U(T.eyes)??K.eyes,hair:U(T.hair)??K.hair,hairColor:U(x),eyebrows:U(T.eyebrows)??K.eyebrows,clothes:[U(T.outfit),U(T.shoes)].filter(Boolean)})}return{options:e,sections:Z,initial:ze(),normalize:ze,randomize:Fe,allowed:T}}const yT=["long01","culturalibre_hair_01","cortu_straight_bangs","sonntag78_junglebook_hair","ponytail01","rehmanpolanski_hair_bun_brown","toigo_blunt_bob","toigo_blunt_bob_with_bangs","toigo_curled_under_bob","toigo_inverted_bob_with_bangs","bob02","afro01","short02","culturalibre_hair_02","short01","short04","bob01","braid01","short03"],Kg=s=>{const e=yT.indexOf(s);return e<0?100:e};function ST(s,e,t){const r=t.skins.find(c=>c.id===s)?.tags??[];let o=null,l=-1;for(const c of e){const h=(t.skins.find(p=>p.id===c)?.tags??[]).filter(p=>r.includes(p)).length;h>l&&(l=h,o=c)}return o}class MT extends _0{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new ma;e.deleteAttribute("uv");const t=new pu({side:kn}),r=new pu,o=new xy(16777215,900,28,2);o.position.set(.418,16.199,.3),this.add(o);const l=new cn(e,t);l.position.set(-.757,13.219,.717),l.scale.set(31.713,28.305,28.591),this.add(l);const c=new ny(e,r,6),f=new fn;f.position.set(-10.906,2.009,1.846),f.rotation.set(0,-.195,0),f.scale.set(2.328,7.905,4.651),f.updateMatrix(),c.setMatrixAt(0,f.matrix),f.position.set(-5.607,-.754,-.758),f.rotation.set(0,.994,0),f.scale.set(1.97,1.534,3.955),f.updateMatrix(),c.setMatrixAt(1,f.matrix),f.position.set(6.167,.857,7.803),f.rotation.set(0,.561,0),f.scale.set(3.927,6.285,3.687),f.updateMatrix(),c.setMatrixAt(2,f.matrix),f.position.set(-2.017,.018,6.124),f.rotation.set(0,.333,0),f.scale.set(2.002,4.566,2.064),f.updateMatrix(),c.setMatrixAt(3,f.matrix),f.position.set(2.291,-.756,-2.621),f.rotation.set(0,-.286,0),f.scale.set(1.546,1.552,1.496),f.updateMatrix(),c.setMatrixAt(4,f.matrix),f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),f.updateMatrix(),c.setMatrixAt(5,f.matrix),this.add(c);const h=new cn(e,ra(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const p=new cn(e,ra(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const _=new cn(e,ra(17));_.position.set(14.904,12.198,-1.832),_.scale.set(.15,4.265,6.331),this.add(_);const v=new cn(e,ra(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const g=new cn(e,ra(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);const M=new cn(e,ra(100));M.position.set(0,20,0),M.scale.set(1,.1,1),this.add(M)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function ra(s){return new cy({color:0,emissive:16777215,emissiveIntensity:s})}const co=(s,e,t)=>Math.max(e,Math.min(t,s)),ET={Thumb:"Thumb",Index:"Index",Middle:"Middle",Ring:"Ring",Pinky:"Pinky"},wT=It.forwardRef(function({pkg:e,config:t,focus:r,onReady:o,onError:l},c){const f=It.useRef(null),h=It.useRef(null),p=It.useRef(()=>{}),_=It.useRef(o);_.current=o;const v=S=>{if(!S.ready)return;S.avatar.group.updateMatrixWorld(!0);const T=S.avatar.metrics();let x=new le(0,T.height*.52,0),y=T.height*1.12;if(S.focus==="face"){const R=S.avatar.bones.find(L=>/Head$/.test(L.name));R&&(x=R.getWorldPosition(new le)),x.y-=.08,y=.42}else if(S.focus==="leftHand"||S.focus==="rightHand"||S.focus==="leftNails"||S.focus==="rightNails"){const R=S.focus.startsWith("right")?"Right":"Left",L=S.avatar.bones.find(C=>C.name==="mixamorig:"+R+"Hand");L&&(x=L.getWorldPosition(new le)),x.y+=.035,y=S.focus.endsWith("Nails")?.3:.4}else if(S.focus!=="body"){const R=S.focus.match(/^(left|right)(Thumb|Index|Middle|Ring|Pinky)$/);if(R){const L=R[1]==="right"?"Right":"Left",C=ET[R[2]],D="mixamorig:"+L+"Hand"+C+"3",w=S.avatar.bones.find(P=>P.name===D);w&&(x=w.getWorldPosition(new le)),x.y+=.012,y=.17}}const F=y/2/Math.tan(S.camera.fov*Math.PI/360)/Math.min(1,S.camera.aspect*1.1)/S.zoom,B=F*Math.cos(S.pitch);S.camera.position.set(x.x+Math.sin(S.yaw)*B,x.y+Math.sin(S.pitch)*F,x.z+Math.cos(S.yaw)*B),S.camera.lookAt(x),S.renderer.render(S.scene,S.camera)},g=()=>{const S=h.current;!S||!S.ready||S.frame||(S.frame=requestAnimationFrame(()=>{S.frame=0,v(S)}))};p.current=g,It.useEffect(()=>{const S=f.current;if(!S)return;let T;try{T=new yw({antialias:!0,alpha:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"})}catch{l?.("مرورگر یا دستگاه فعلی امکان اجرای WebGL را فراهم نکرد.");return}T.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),T.outputColorSpace=Yn,T.toneMapping=Gd,Object.assign(T.domElement.style,{width:"100%",height:"100%",display:"block",touchAction:"none",cursor:"grab",outline:"none"}),S.appendChild(T.domElement);const x=new _0;x.background=new _t("#111827");const y=new Id(T),F=y.fromScene(new MT,.04);x.environment=F.texture,x.environmentIntensity=.7;const B=new Df("#fff1df",2);B.position.set(1.6,2.5,3.2);const R=new Df("#c6d9ff",.75);R.position.set(-2.5,1.4,1.8);const L=new Df("#b7c9ff",1.05);L.position.set(-1.5,2.8,-2.5),x.add(B,R,L,new _y("#ffffff","#a7a0a0",.55));const C=new dT(e);C.textureSize="1k",C.anisotropy=4,C.normalMaps=!0,x.add(C.group);const D={renderer:T,scene:x,camera:new Qn(24,1,.05,100),avatar:C,pmrem:y,environment:F,yaw:0,pitch:0,zoom:1,focus:r,frame:0,ready:!1};h.current=D;const w=()=>{const G=Math.max(1,S.clientWidth),Y=Math.max(1,S.clientHeight);T.setSize(G,Y,!1),D.camera.aspect=G/Y,D.camera.updateProjectionMatrix(),p.current()},P=new ResizeObserver(w);P.observe(S),w();const z=new Map;let H=0;const X=T.domElement,se=G=>{if(z.set(G.pointerId,{x:G.clientX,y:G.clientY}),X.setPointerCapture(G.pointerId),X.style.cursor="grabbing",z.size===2){const Y=Array.from(z.values());H=Math.hypot(Y[0].x-Y[1].x,Y[0].y-Y[1].y)}},J=G=>{const Y=z.get(G.pointerId);if(Y){if(z.size===1)D.yaw-=(G.clientX-Y.x)*.008,D.pitch=co(D.pitch+(G.clientY-Y.y)*.005,-.65,.65);else if(z.size>=2){z.set(G.pointerId,{x:G.clientX,y:G.clientY});const V=Array.from(z.values()),Z=Math.hypot(V[0].x-V[1].x,V[0].y-V[1].y);H>0&&(D.zoom=co(D.zoom*Z/H,.55,3.2)),H=Z,p.current();return}z.set(G.pointerId,{x:G.clientX,y:G.clientY}),p.current()}},te=G=>{z.delete(G.pointerId),z.size<2&&(H=0),X.style.cursor=z.size?"grabbing":"grab"},j=G=>{G.preventDefault(),D.zoom=co(D.zoom*(G.deltaY>0?.9:1.1),.55,3.2),p.current()};return X.addEventListener("pointerdown",se),X.addEventListener("pointermove",J),X.addEventListener("pointerup",te),X.addEventListener("pointercancel",te),X.addEventListener("wheel",j,{passive:!1}),()=>{P.disconnect(),X.removeEventListener("pointerdown",se),X.removeEventListener("pointermove",J),X.removeEventListener("pointerup",te),X.removeEventListener("pointercancel",te),X.removeEventListener("wheel",j),D.frame&&cancelAnimationFrame(D.frame),C.dispose(),F.texture.dispose(),y.dispose(),T.dispose(),X.remove(),h.current=null}},[e]);const M=JSON.stringify(t);return It.useEffect(()=>{const S=h.current;if(!S)return;let T=!0;return S.avatar.setConfig(t).then(()=>{T&&(S.ready=!0,S.avatar.group.updateMatrixWorld(!0),p.current(),_.current?.())}).catch(x=>{T&&l?.(x instanceof Error?x.message:"خطا در ساخت آواتار سه‌بعدی")}),()=>{T=!1}},[M,e]),It.useEffect(()=>{const S=h.current;S&&(S.focus=r,S.zoom=1,S.pitch=0,r==="leftHand"||r==="leftNails"||r.startsWith("left")?S.yaw=-.22:r==="rightHand"||r==="rightNails"||r.startsWith("right")?S.yaw=.22:S.yaw=0,p.current())},[r]),It.useImperativeHandle(c,()=>({snapshot(){const S=h.current;return!S||!S.ready?null:(v(S),S.renderer.domElement.toDataURL("image/png"))},zoomIn(){const S=h.current;S&&(S.zoom=co(S.zoom*1.18,.55,3.2),p.current())},zoomOut(){const S=h.current;S&&(S.zoom=co(S.zoom/1.18,.55,3.2),p.current())},resetView(){const S=h.current;S&&(S.zoom=1,S.pitch=0,S.yaw=0,p.current())}}),[]),he.jsx("div",{ref:f,className:"avatar-stage-canvas"})}),TT="b629cbc9106f0565c909c4fa15cd91e5c98b38cf",bT="https://cdn.jsdelivr.net/gh/abdulrehman043/humanforge@"+TT+"/assets/human",Xf="avatar-studio-phase1-config-v1",AT={face:"فرم صورت",skin:"پوست",eyes:"چشم‌ها",brows:"ابروها",nose:"بینی",mouth:"لب و دهان",ears:"گوش‌ها",hair:"مو",headwear:"پوشش سر",body:"اندام",outfit:"لباس",shoes:"کفش",hat:"کلاه",tone:"رنگ پوست",style:"مدل",color:"رنگ",lashes:"مژه‌ها",none:"بدون",headWidth:"عرض سر",headHeight:"ارتفاع سر",headDepth:"عمق سر",faceFat:"پُری صورت",headOval:"فرم بیضی",headRound:"فرم گرد",headSquare:"فرم مربعی",headHeart:"فرم قلبی",foreheadHeight:"ارتفاع پیشانی",foreheadSlope:"شیب پیشانی",jaw:"عرض فک",chinWidth:"عرض چانه",chinHeight:"ارتفاع چانه",chinProminence:"برجستگی چانه",chinCleft:"چال چانه",cheekBones:"برجستگی گونه",cheekVolume:"حجم گونه",eyeSize:"اندازه چشم",eyeOpening:"بازشدگی چشم",eyeSpacing:"فاصله چشم‌ها",eyeHeight:"ارتفاع چشم",eyeTilt:"زاویه چشم",eyeFold:"چین پلک",eyeBags:"گودی زیر چشم",browHeight:"ارتفاع ابرو",browAngle:"زاویه ابرو",browDepth:"برجستگی ابرو",noseWidth:"عرض بینی",noseLength:"طول بینی",noseDepth:"برجستگی بینی",noseBridge:"عرض پل بینی",noseHump:"قوس بینی",noseTip:"زاویه نوک بینی",noseTipWidth:"عرض نوک بینی",nostrils:"عرض پره‌های بینی",noseFlare:"بازشدگی پره‌ها",mouthWidth:"عرض دهان",mouthHeight:"موقعیت دهان",upperLip:"حجم لب بالا",lowerLip:"حجم لب پایین",cupidsBow:"قوس لب بالا",mouthCorners:"زاویه گوشه لب",mouthDepth:"عمق دهان",dimples:"چال گونه",neckWidth:"عرض گردن",neckLength:"طول گردن",shoulders:"عرض شانه",chest:"حجم سینه",waist:"عرض کمر",hips:"عرض لگن",vShape:"فرم V بالاتنه",belly:"حجم شکم",buttocks:"حجم باسن",age:"سن ظاهری",muscle:"حجم عضلات",weight:"وزن",height:"قد",proportions:"تناسب اندام",cupSize:"حجم سینه",firmness:"استحکام بدن"},CT={long01:"بلند و صاف",ponytail01:"دم‌اسبی",bob02:"باب کوتاه",bob01:"باب یک‌طرفه",braid01:"بافته",afro01:"فر حجیم",short01:"کوتاه بافت‌دار",short02:"کوتاه نامرتب",short03:"چتری کناری",short04:"به عقب شانه‌شده",culturalibre_hair_01:"بلند و یکدست",culturalibre_hair_02:"کوتاه فرق‌دار",cortu_straight_bangs:"چتری صاف",rehmanpolanski_hair_bun_brown:"جمع‌شده",sonntag78_junglebook_hair:"لایه‌ای",toigo_blunt_bob:"باب صاف",toigo_blunt_bob_with_bangs:"باب چتری",toigo_curled_under_bob:"باب حالت‌دار",toigo_inverted_bob_with_bangs:"باب زاویه‌دار",male_casualsuit01:"روزمره ۱",male_casualsuit02:"روزمره ۲",male_casualsuit03:"روزمره ۳",male_casualsuit04:"روزمره ۴",male_casualsuit05:"روزمره ۵",male_casualsuit06:"روزمره ۶",male_elegantsuit01:"کت‌وشلوار رسمی",male_worksuit01:"لباس کار",toigo_male_suit_3:"کت‌وشلوار و کراوات","toigo_male_double-breasted_suit":"کت‌وشلوار دکمه‌دوبل",toigo_suit_with_dinner_jacket:"کت رسمی شب",shoes01:"کفش ۱",shoes02:"کفش ۲",shoes03:"کفش ۳",shoes04:"کفش ۴",shoes05:"کفش ۵",shoes06:"کفش ۶",eyebrow001:"ابرو ۱",eyebrow002:"ابرو ۲",eyebrow003:"ابرو ۳",eyebrow004:"ابرو ۴",eyebrow005:"ابرو ۵",eyebrow006:"ابرو ۶",eyebrow007:"ابرو ۷",eyebrow008:"ابرو ۸",eyebrow009:"ابرو ۹",eyebrow010:"ابرو ۱۰",eyebrow011:"ابرو ۱۱",eyebrow012:"ابرو ۱۲",brown:"قهوه‌ای تیره",brownlight:"قهوه‌ای",green:"سبز",blue:"آبی",deepblue:"آبی تیره",lightblue:"آبی روشن",bluegreen:"آبی‌سبز",grey:"خاکستری",ice:"یخی"},RT={face:qf,skin:kv,eyes:Dm,brows:Dm,nose:qf,mouth:Wv,ears:mo,hair:Vv,headwear:cs,body:mo,outfit:Gv,shoes:Bv,hat:cs},PT=["face","skin","eyes","brows","nose","mouth","ears","hair","headwear","body","outfit","shoes","hat"],LT=[{id:"Thumb",label:"شست"},{id:"Index",label:"اشاره"},{id:"Middle",label:"میانی"},{id:"Ring",label:"حلقه"},{id:"Pinky",label:"کوچک"}];function Yf(s){return new Intl.NumberFormat("fa-IR",{maximumFractionDigits:2}).format(s)}function NT(s){return s.id===null?"بدون":CT[s.id]||s.label}function IT(){const[s,e]=It.useState(null),[t,r]=It.useState(""),[o,l]=It.useState("male"),[c,f]=It.useState(null),[h,p]=It.useState("hair"),[_,v]=It.useState("body"),[g,M]=It.useState(!1),[S,T]=It.useState(""),[x,y]=It.useState("idle"),F=It.useRef(null),[B]=It.useState(()=>{try{const j=window.localStorage.getItem(Xf);return j?JSON.parse(j):null}catch{return null}});It.useEffect(()=>{let j=!0;return oT(bT).then(G=>{j&&e(G)}).catch(G=>{j&&r(G instanceof Error?G.message:"دریافت مدل سه‌بعدی ناموفق بود.")}),()=>{j=!1}},[]);const R=It.useMemo(()=>s?xT(s,{gender:o,sections:PT,detailRange:1,labels:AT,optional:{hair:!0,shoes:!0,eyebrows:!0,headwear:!0,hat:!0}}):null,[s,o]);It.useEffect(()=>{R&&f(j=>R.normalize(j??B??R.initial))},[R]),It.useEffect(()=>{if(c)try{window.localStorage.setItem(Xf,JSON.stringify(c))}catch{}},[c]);const L=R?.sections.find(j=>j.id===h)||R?.sections[0],C=_!=="body"&&_!=="face",D=_.startsWith("right")?"right":"left",w=(j,G)=>{R&&(f(Y=>Y&&R.normalize(j.apply(Y,G))),y("idle"))},P=j=>{v(j)},z=()=>{R&&(f(R.initial),v("body"),p("hair"),y("idle"))},H=()=>{R&&(f(R.randomize()),y("idle"))},X=()=>{if(c)try{window.localStorage.setItem(Xf,JSON.stringify(c)),y("saved")}catch{y("idle")}},se=()=>{const j=F.current?.snapshot();if(!j)return;const G=document.createElement("a");G.href=j,G.download="my-3d-avatar.png",G.click()},J=j=>{j!==o&&(l(j),v("body"),y("idle"))},te=j=>{if(!c)return null;if(j.kind==="slider"){const V=j.value(c);return he.jsxs("div",{className:"slider-control",children:[he.jsxs("div",{className:"control-heading",children:[he.jsx("span",{children:j.label}),he.jsx("strong",{children:Yf(V)})]}),he.jsx("input",{type:"range",min:j.min,max:j.max,step:j.step,value:V,onChange:Z=>w(j,Number(Z.target.value))})]},j.id)}if(j.kind==="color"){const V=j.value(c);return he.jsxs("div",{className:"option-control",children:[he.jsxs("div",{className:"control-heading",children:[he.jsx("span",{children:j.label}),he.jsx("span",{className:"current-color",style:{background:V}})]}),he.jsx("div",{className:"color-options",children:j.colors.map(Z=>he.jsx("button",{type:"button",className:"color-dot"+(Z.toLowerCase()===V.toLowerCase()?" selected":""),style:{background:Z},"aria-label":Z,title:Z,onClick:()=>w(j,Z)},Z))})]},j.id)}const G=j.value(c),Y=j.display==="swatch";return he.jsxs("div",{className:"option-control",children:[he.jsxs("div",{className:"control-heading",children:[he.jsx("span",{children:j.label}),he.jsxs("span",{className:"control-count",children:[Yf(j.options.length)," گزینه"]})]}),he.jsx("div",{className:Y?"swatch-options":"choice-options",children:j.options.map(V=>{const Z=V.id===G,I=NT(V),ie={};return Y&&(ie.backgroundColor=V.swatch||"#d7dbe4",V.preview&&(ie.backgroundImage="url("+V.preview+")")),he.jsxs("button",{type:"button",className:(Y?"swatch-choice":"image-choice")+(Z?" selected":""),onClick:()=>w(j,V.id),title:I,"aria-label":I,children:[he.jsxs("span",{className:"choice-art",style:ie,children:[!Y&&V.preview?he.jsx("img",{src:V.preview,alt:"",loading:"lazy",draggable:!1}):null,!V.preview&&V.id===null?he.jsx("span",{className:"none-mark",children:"×"}):null]}),Y?null:he.jsx("span",{className:"choice-label",children:I})]},V.id??"none")})})]},j.id)};return t?he.jsx("main",{className:"loading-screen",children:he.jsxs("div",{className:"loading-card",children:[he.jsx("div",{className:"loading-mark",children:"A"}),he.jsx("h1",{children:"بارگذاری مدل ناموفق بود"}),he.jsx("p",{children:t}),he.jsx("button",{type:"button",className:"primary-button",onClick:()=>window.location.reload(),children:"تلاش دوباره"})]})}):!s||!R||!c?he.jsx("main",{className:"loading-screen",children:he.jsxs("div",{className:"loading-card",children:[he.jsx("div",{className:"loading-mark",children:he.jsx(cs,{size:26})}),he.jsx("div",{className:"loading-spinner"}),he.jsx("h1",{children:"در حال آماده‌سازی آواتار"}),he.jsx("p",{children:"مدل سه‌بعدی و اجزای اولیه در حال بارگذاری هستند."}),he.jsx("div",{className:"loading-track",children:he.jsx("span",{})}),he.jsx("small",{children:"این مرحله فقط در اولین بار ممکن است کمی زمان ببرد."})]})}):he.jsxs("main",{className:"app-shell",dir:"rtl",children:[he.jsxs("header",{className:"topbar",children:[he.jsxs("div",{className:"brand-lockup",children:[he.jsx("div",{className:"brand-symbol",children:he.jsx(cs,{size:20})}),he.jsxs("div",{children:[he.jsx("div",{className:"brand-title",children:"استودیو آواتار"}),he.jsx("div",{className:"brand-subtitle",children:"3D AVATAR STUDIO"})]}),he.jsx("span",{className:"version-pill",children:"آزمایشی ۰.۱"})]}),he.jsxs("div",{className:"topbar-actions",children:[he.jsxs("span",{className:"save-indicator"+(x==="saved"?" is-saved":""),children:[x==="saved"?he.jsx(Ov,{size:14}):he.jsx("span",{className:"status-dot"}),x==="saved"?"ذخیره شد":"ذخیره محلی خودکار"]}),he.jsxs("button",{type:"button",className:"top-action secondary",onClick:z,children:[he.jsx(Hv,{size:16}),he.jsx("span",{children:"بازنشانی"})]}),he.jsxs("button",{type:"button",className:"top-action primary",onClick:X,children:[he.jsx(Fm,{size:16}),he.jsx("span",{children:"ذخیره آواتار"})]})]})]}),he.jsxs("div",{className:"workspace",children:[he.jsxs("section",{className:"viewer-column",dir:"ltr",children:[he.jsxs("div",{className:"viewer-topline",dir:"rtl",children:[he.jsxs("div",{className:"viewer-title-group",children:[he.jsx("span",{className:"live-dot"}),he.jsxs("div",{children:[he.jsx("strong",{children:"پیش‌نمایش زنده"}),he.jsx("small",{children:g?"مدل سه‌بعدی آماده است":"در حال آماده‌سازی مدل..."})]})]}),he.jsxs("div",{className:"viewer-tools",children:[he.jsx("button",{type:"button",onClick:()=>F.current?.zoomOut(),title:"کوچک‌نمایی",children:he.jsx(Yv,{size:17})}),he.jsx("button",{type:"button",onClick:()=>F.current?.zoomIn(),title:"بزرگ‌نمایی",children:he.jsx(Xv,{size:17})}),he.jsx("button",{type:"button",onClick:()=>F.current?.resetView(),title:"بازنشانی زاویه",children:he.jsx(zv,{size:17})}),he.jsx("button",{type:"button",onClick:se,title:"خروجی تصویر",children:he.jsx(Fv,{size:17})})]})]}),he.jsxs("div",{className:"stage-shell",children:[he.jsx("div",{className:"stage-glow"}),he.jsx(wT,{ref:F,pkg:s,config:c,focus:_,onReady:()=>M(!0),onError:T}),he.jsx("div",{className:"stage-corner stage-corner-top",children:"۳۶۰°"}),he.jsxs("div",{className:"stage-hint",children:[he.jsx("span",{className:"hint-orbit",children:"↔"})," برای چرخش بکشید ",he.jsx("i",{})," برای زوم اسکرول یا دو انگشت"]}),S?he.jsx("div",{className:"stage-warning",children:S}):null]}),he.jsxs("div",{className:"focus-dock",dir:"rtl",children:[he.jsxs("button",{type:"button",className:_==="body"?"active":"",onClick:()=>P("body"),children:[he.jsx(mo,{size:16}),he.jsx("span",{children:"تمام‌قد"})]}),he.jsxs("button",{type:"button",className:_==="face"?"active":"",onClick:()=>P("face"),children:[he.jsx(qf,{size:16}),he.jsx("span",{children:"صورت"})]}),he.jsxs("button",{type:"button",className:_==="leftHand"?"active":"",onClick:()=>P("leftHand"),children:[he.jsx(Um,{size:16}),he.jsx("span",{children:"دست چپ"})]}),he.jsxs("button",{type:"button",className:_==="rightHand"?"active":"",onClick:()=>P("rightHand"),children:[he.jsx(Um,{size:16}),he.jsx("span",{children:"دست راست"})]}),he.jsxs("button",{type:"button",className:_==="leftNails"||_==="rightNails"?"active":"",onClick:()=>P(D==="right"?"rightNails":"leftNails"),children:[he.jsx(cs,{size:16}),he.jsx("span",{children:"نمای ناخن"})]})]}),C?he.jsxs("div",{className:"finger-dock",dir:"rtl",children:[he.jsx("span",{className:"finger-dock-title",children:"نمای نزدیک انگشتان"}),he.jsxs("div",{className:"finger-buttons",children:[he.jsx("button",{type:"button",className:_===D+"Hand"?"active":"",onClick:()=>P(D+"Hand"),children:"کل دست"}),LT.map(j=>he.jsx("button",{type:"button",className:_===D+j.id?"active":"",onClick:()=>P(D+j.id),children:j.label},j.id)),he.jsx("button",{type:"button",className:_===D+"Nails"?"active":"",onClick:()=>P(D+"Nails"),children:"ناخن‌ها"})]}),he.jsx("p",{children:"در این نسخه، زوم و بررسی سه‌بعدی دست و انگشتان فعال است؛ ابزار طراحی و رنگ ناخن در مرحله توسعه بعدی اضافه می‌شود."})]}):null]}),he.jsxs("aside",{className:"editor-panel",dir:"rtl",children:[he.jsxs("div",{className:"editor-heading",children:[he.jsxs("div",{children:[he.jsx("span",{className:"eyebrow",children:"AVATAR CUSTOMIZER"}),he.jsx("h1",{children:"شخصی‌سازی آواتار"}),he.jsx("p",{children:"ظاهر کاراکتر را مرحله‌به‌مرحله بسازید."})]}),he.jsx("button",{type:"button",className:"random-button",onClick:H,title:"ساخت ظاهر تصادفی",children:he.jsx(cs,{size:17})})]}),he.jsxs("div",{className:"gender-switch",children:[he.jsxs("button",{type:"button",className:o==="male"?"active":"",onClick:()=>J("male"),children:[he.jsx(mo,{size:16})," مردانه"]}),he.jsxs("button",{type:"button",className:o==="female"?"active":"",onClick:()=>J("female"),children:[he.jsx(mo,{size:16})," زنانه"]})]}),he.jsx("div",{className:"section-tabs",children:R.sections.map(j=>{const G=RT[j.id]||cs;return he.jsxs("button",{type:"button",className:L?.id===j.id?"active":"",onClick:()=>{p(j.id),["face","skin","eyes","brows","nose","mouth","ears","hair","headwear","hat"].includes(j.id)?v("face"):v("body")},children:[he.jsx(G,{size:16}),he.jsx("span",{children:j.label})]},j.id)})}),he.jsxs("div",{className:"controls-header",children:[he.jsxs("div",{children:[he.jsx("span",{className:"controls-kicker",children:"EDITING"}),he.jsx("h2",{children:L?.label||"شخصی‌سازی"})]}),he.jsxs("span",{className:"control-total",children:[Yf(L?.controls.length||0)," تنظیم"]})]}),he.jsxs("div",{className:"controls-scroll",children:[L?.controls.map(te),L?.controls.length===0?he.jsx("p",{className:"empty-controls",children:"برای این بخش هنوز گزینه‌ای تعریف نشده است."}):null]}),he.jsxs("div",{className:"editor-footer",children:[he.jsxs("span",{children:[he.jsx("span",{className:"footer-dot"})," تغییرات به‌صورت محلی نگهداری می‌شوند"]}),he.jsxs("button",{type:"button",onClick:X,children:[he.jsx(Fm,{size:15})," ذخیره"]})]})]})]}),he.jsxs("footer",{className:"app-footer",children:[he.jsx("span",{children:"نمونه اولیه فاز اول • بدون بارگذاری عکس شخصی"}),he.jsx("span",{children:"مدل سه‌بعدی با HumanForge و دارایی‌های CC0"})]})]})}Nv.createRoot(document.getElementById("root")).render(he.jsx(Tv.StrictMode,{children:he.jsx(IT,{})}));
