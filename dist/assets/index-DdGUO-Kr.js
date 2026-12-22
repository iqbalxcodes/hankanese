function bf(l,a){for(var s=0;s<a.length;s++){const u=a[s];if(typeof u!="string"&&!Array.isArray(u)){for(const f in u)if(f!=="default"&&!(f in l)){const h=Object.getOwnPropertyDescriptor(u,f);h&&Object.defineProperty(l,f,h.get?h:{enumerable:!0,get:()=>u[f]})}}}return Object.freeze(Object.defineProperty(l,Symbol.toStringTag,{value:"Module"}))}(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const f of document.querySelectorAll('link[rel="modulepreload"]'))u(f);new MutationObserver(f=>{for(const h of f)if(h.type==="childList")for(const d of h.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&u(d)}).observe(document,{childList:!0,subtree:!0});function s(f){const h={};return f.integrity&&(h.integrity=f.integrity),f.referrerPolicy&&(h.referrerPolicy=f.referrerPolicy),f.crossOrigin==="use-credentials"?h.credentials="include":f.crossOrigin==="anonymous"?h.credentials="omit":h.credentials="same-origin",h}function u(f){if(f.ep)return;f.ep=!0;const h=s(f);fetch(f.href,h)}})();function Yf(l){return l&&l.__esModule&&Object.prototype.hasOwnProperty.call(l,"default")?l.default:l}var cs={exports:{}},Ql={},fs={exports:{}},Ne={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var df;function op(){if(df)return Ne;df=1;var l=Symbol.for("react.element"),a=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),u=Symbol.for("react.strict_mode"),f=Symbol.for("react.profiler"),h=Symbol.for("react.provider"),d=Symbol.for("react.context"),m=Symbol.for("react.forward_ref"),v=Symbol.for("react.suspense"),S=Symbol.for("react.memo"),D=Symbol.for("react.lazy"),P=Symbol.iterator;function V(k){return k===null||typeof k!="object"?null:(k=P&&k[P]||k["@@iterator"],typeof k=="function"?k:null)}var I={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},H=Object.assign,T={};function L(k,M,he){this.props=k,this.context=M,this.refs=T,this.updater=he||I}L.prototype.isReactComponent={},L.prototype.setState=function(k,M){if(typeof k!="object"&&typeof k!="function"&&k!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,k,M,"setState")},L.prototype.forceUpdate=function(k){this.updater.enqueueForceUpdate(this,k,"forceUpdate")};function oe(){}oe.prototype=L.prototype;function K(k,M,he){this.props=k,this.context=M,this.refs=T,this.updater=he||I}var Q=K.prototype=new oe;Q.constructor=K,H(Q,L.prototype),Q.isPureReactComponent=!0;var q=Array.isArray,pe=Object.prototype.hasOwnProperty,De={current:null},R={key:!0,ref:!0,__self:!0,__source:!0};function le(k,M,he){var ge,me={},ye=null,Ee=null;if(M!=null)for(ge in M.ref!==void 0&&(Ee=M.ref),M.key!==void 0&&(ye=""+M.key),M)pe.call(M,ge)&&!R.hasOwnProperty(ge)&&(me[ge]=M[ge]);var Pe=arguments.length-2;if(Pe===1)me.children=he;else if(1<Pe){for(var Je=Array(Pe),yn=0;yn<Pe;yn++)Je[yn]=arguments[yn+2];me.children=Je}if(k&&k.defaultProps)for(ge in Pe=k.defaultProps,Pe)me[ge]===void 0&&(me[ge]=Pe[ge]);return{$$typeof:l,type:k,key:ye,ref:Ee,props:me,_owner:De.current}}function xe(k,M){return{$$typeof:l,type:k.type,key:M,ref:k.ref,props:k.props,_owner:k._owner}}function fe(k){return typeof k=="object"&&k!==null&&k.$$typeof===l}function _e(k){var M={"=":"=0",":":"=2"};return"$"+k.replace(/[=:]/g,function(he){return M[he]})}var Ve=/\/+/g;function Ie(k,M){return typeof k=="object"&&k!==null&&k.key!=null?_e(""+k.key):M.toString(36)}function Ue(k,M,he,ge,me){var ye=typeof k;(ye==="undefined"||ye==="boolean")&&(k=null);var Ee=!1;if(k===null)Ee=!0;else switch(ye){case"string":case"number":Ee=!0;break;case"object":switch(k.$$typeof){case l:case a:Ee=!0}}if(Ee)return Ee=k,me=me(Ee),k=ge===""?"."+Ie(Ee,0):ge,q(me)?(he="",k!=null&&(he=k.replace(Ve,"$&/")+"/"),Ue(me,M,he,"",function(yn){return yn})):me!=null&&(fe(me)&&(me=xe(me,he+(!me.key||Ee&&Ee.key===me.key?"":(""+me.key).replace(Ve,"$&/")+"/")+k)),M.push(me)),1;if(Ee=0,ge=ge===""?".":ge+":",q(k))for(var Pe=0;Pe<k.length;Pe++){ye=k[Pe];var Je=ge+Ie(ye,Pe);Ee+=Ue(ye,M,he,Je,me)}else if(Je=V(k),typeof Je=="function")for(k=Je.call(k),Pe=0;!(ye=k.next()).done;)ye=ye.value,Je=ge+Ie(ye,Pe++),Ee+=Ue(ye,M,he,Je,me);else if(ye==="object")throw M=String(k),Error("Objects are not valid as a React child (found: "+(M==="[object Object]"?"object with keys {"+Object.keys(k).join(", ")+"}":M)+"). If you meant to render a collection of children, use an array instead.");return Ee}function qe(k,M,he){if(k==null)return k;var ge=[],me=0;return Ue(k,ge,"","",function(ye){return M.call(he,ye,me++)}),ge}function nn(k){if(k._status===-1){var M=k._result;M=M(),M.then(function(he){(k._status===0||k._status===-1)&&(k._status=1,k._result=he)},function(he){(k._status===0||k._status===-1)&&(k._status=2,k._result=he)}),k._status===-1&&(k._status=0,k._result=M)}if(k._status===1)return k._result.default;throw k._result}var Oe={current:null},J={transition:null},ae={ReactCurrentDispatcher:Oe,ReactCurrentBatchConfig:J,ReactCurrentOwner:De};function b(){throw Error("act(...) is not supported in production builds of React.")}return Ne.Children={map:qe,forEach:function(k,M,he){qe(k,function(){M.apply(this,arguments)},he)},count:function(k){var M=0;return qe(k,function(){M++}),M},toArray:function(k){return qe(k,function(M){return M})||[]},only:function(k){if(!fe(k))throw Error("React.Children.only expected to receive a single React element child.");return k}},Ne.Component=L,Ne.Fragment=s,Ne.Profiler=f,Ne.PureComponent=K,Ne.StrictMode=u,Ne.Suspense=v,Ne.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ae,Ne.act=b,Ne.cloneElement=function(k,M,he){if(k==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+k+".");var ge=H({},k.props),me=k.key,ye=k.ref,Ee=k._owner;if(M!=null){if(M.ref!==void 0&&(ye=M.ref,Ee=De.current),M.key!==void 0&&(me=""+M.key),k.type&&k.type.defaultProps)var Pe=k.type.defaultProps;for(Je in M)pe.call(M,Je)&&!R.hasOwnProperty(Je)&&(ge[Je]=M[Je]===void 0&&Pe!==void 0?Pe[Je]:M[Je])}var Je=arguments.length-2;if(Je===1)ge.children=he;else if(1<Je){Pe=Array(Je);for(var yn=0;yn<Je;yn++)Pe[yn]=arguments[yn+2];ge.children=Pe}return{$$typeof:l,type:k.type,key:me,ref:ye,props:ge,_owner:Ee}},Ne.createContext=function(k){return k={$$typeof:d,_currentValue:k,_currentValue2:k,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},k.Provider={$$typeof:h,_context:k},k.Consumer=k},Ne.createElement=le,Ne.createFactory=function(k){var M=le.bind(null,k);return M.type=k,M},Ne.createRef=function(){return{current:null}},Ne.forwardRef=function(k){return{$$typeof:m,render:k}},Ne.isValidElement=fe,Ne.lazy=function(k){return{$$typeof:D,_payload:{_status:-1,_result:k},_init:nn}},Ne.memo=function(k,M){return{$$typeof:S,type:k,compare:M===void 0?null:M}},Ne.startTransition=function(k){var M=J.transition;J.transition={};try{k()}finally{J.transition=M}},Ne.unstable_act=b,Ne.useCallback=function(k,M){return Oe.current.useCallback(k,M)},Ne.useContext=function(k){return Oe.current.useContext(k)},Ne.useDebugValue=function(){},Ne.useDeferredValue=function(k){return Oe.current.useDeferredValue(k)},Ne.useEffect=function(k,M){return Oe.current.useEffect(k,M)},Ne.useId=function(){return Oe.current.useId()},Ne.useImperativeHandle=function(k,M,he){return Oe.current.useImperativeHandle(k,M,he)},Ne.useInsertionEffect=function(k,M){return Oe.current.useInsertionEffect(k,M)},Ne.useLayoutEffect=function(k,M){return Oe.current.useLayoutEffect(k,M)},Ne.useMemo=function(k,M){return Oe.current.useMemo(k,M)},Ne.useReducer=function(k,M,he){return Oe.current.useReducer(k,M,he)},Ne.useRef=function(k){return Oe.current.useRef(k)},Ne.useState=function(k){return Oe.current.useState(k)},Ne.useSyncExternalStore=function(k,M,he){return Oe.current.useSyncExternalStore(k,M,he)},Ne.useTransition=function(){return Oe.current.useTransition()},Ne.version="18.3.1",Ne}var hf;function Rs(){return hf||(hf=1,fs.exports=op()),fs.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var pf;function ap(){if(pf)return Ql;pf=1;var l=Rs(),a=Symbol.for("react.element"),s=Symbol.for("react.fragment"),u=Object.prototype.hasOwnProperty,f=l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,h={key:!0,ref:!0,__self:!0,__source:!0};function d(m,v,S){var D,P={},V=null,I=null;S!==void 0&&(V=""+S),v.key!==void 0&&(V=""+v.key),v.ref!==void 0&&(I=v.ref);for(D in v)u.call(v,D)&&!h.hasOwnProperty(D)&&(P[D]=v[D]);if(m&&m.defaultProps)for(D in v=m.defaultProps,v)P[D]===void 0&&(P[D]=v[D]);return{$$typeof:a,type:m,key:V,ref:I,props:P,_owner:f.current}}return Ql.Fragment=s,Ql.jsx=d,Ql.jsxs=d,Ql}var mf;function sp(){return mf||(mf=1,cs.exports=ap()),cs.exports}var w=sp(),z=Rs();const up=Yf(z),cp=bf({__proto__:null,default:up},[z]);var go={},ds={exports:{}},Cn={},hs={exports:{}},ps={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vf;function fp(){return vf||(vf=1,(function(l){function a(J,ae){var b=J.length;J.push(ae);e:for(;0<b;){var k=b-1>>>1,M=J[k];if(0<f(M,ae))J[k]=ae,J[b]=M,b=k;else break e}}function s(J){return J.length===0?null:J[0]}function u(J){if(J.length===0)return null;var ae=J[0],b=J.pop();if(b!==ae){J[0]=b;e:for(var k=0,M=J.length,he=M>>>1;k<he;){var ge=2*(k+1)-1,me=J[ge],ye=ge+1,Ee=J[ye];if(0>f(me,b))ye<M&&0>f(Ee,me)?(J[k]=Ee,J[ye]=b,k=ye):(J[k]=me,J[ge]=b,k=ge);else if(ye<M&&0>f(Ee,b))J[k]=Ee,J[ye]=b,k=ye;else break e}}return ae}function f(J,ae){var b=J.sortIndex-ae.sortIndex;return b!==0?b:J.id-ae.id}if(typeof performance=="object"&&typeof performance.now=="function"){var h=performance;l.unstable_now=function(){return h.now()}}else{var d=Date,m=d.now();l.unstable_now=function(){return d.now()-m}}var v=[],S=[],D=1,P=null,V=3,I=!1,H=!1,T=!1,L=typeof setTimeout=="function"?setTimeout:null,oe=typeof clearTimeout=="function"?clearTimeout:null,K=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Q(J){for(var ae=s(S);ae!==null;){if(ae.callback===null)u(S);else if(ae.startTime<=J)u(S),ae.sortIndex=ae.expirationTime,a(v,ae);else break;ae=s(S)}}function q(J){if(T=!1,Q(J),!H)if(s(v)!==null)H=!0,nn(pe);else{var ae=s(S);ae!==null&&Oe(q,ae.startTime-J)}}function pe(J,ae){H=!1,T&&(T=!1,oe(le),le=-1),I=!0;var b=V;try{for(Q(ae),P=s(v);P!==null&&(!(P.expirationTime>ae)||J&&!_e());){var k=P.callback;if(typeof k=="function"){P.callback=null,V=P.priorityLevel;var M=k(P.expirationTime<=ae);ae=l.unstable_now(),typeof M=="function"?P.callback=M:P===s(v)&&u(v),Q(ae)}else u(v);P=s(v)}if(P!==null)var he=!0;else{var ge=s(S);ge!==null&&Oe(q,ge.startTime-ae),he=!1}return he}finally{P=null,V=b,I=!1}}var De=!1,R=null,le=-1,xe=5,fe=-1;function _e(){return!(l.unstable_now()-fe<xe)}function Ve(){if(R!==null){var J=l.unstable_now();fe=J;var ae=!0;try{ae=R(!0,J)}finally{ae?Ie():(De=!1,R=null)}}else De=!1}var Ie;if(typeof K=="function")Ie=function(){K(Ve)};else if(typeof MessageChannel<"u"){var Ue=new MessageChannel,qe=Ue.port2;Ue.port1.onmessage=Ve,Ie=function(){qe.postMessage(null)}}else Ie=function(){L(Ve,0)};function nn(J){R=J,De||(De=!0,Ie())}function Oe(J,ae){le=L(function(){J(l.unstable_now())},ae)}l.unstable_IdlePriority=5,l.unstable_ImmediatePriority=1,l.unstable_LowPriority=4,l.unstable_NormalPriority=3,l.unstable_Profiling=null,l.unstable_UserBlockingPriority=2,l.unstable_cancelCallback=function(J){J.callback=null},l.unstable_continueExecution=function(){H||I||(H=!0,nn(pe))},l.unstable_forceFrameRate=function(J){0>J||125<J?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):xe=0<J?Math.floor(1e3/J):5},l.unstable_getCurrentPriorityLevel=function(){return V},l.unstable_getFirstCallbackNode=function(){return s(v)},l.unstable_next=function(J){switch(V){case 1:case 2:case 3:var ae=3;break;default:ae=V}var b=V;V=ae;try{return J()}finally{V=b}},l.unstable_pauseExecution=function(){},l.unstable_requestPaint=function(){},l.unstable_runWithPriority=function(J,ae){switch(J){case 1:case 2:case 3:case 4:case 5:break;default:J=3}var b=V;V=J;try{return ae()}finally{V=b}},l.unstable_scheduleCallback=function(J,ae,b){var k=l.unstable_now();switch(typeof b=="object"&&b!==null?(b=b.delay,b=typeof b=="number"&&0<b?k+b:k):b=k,J){case 1:var M=-1;break;case 2:M=250;break;case 5:M=1073741823;break;case 4:M=1e4;break;default:M=5e3}return M=b+M,J={id:D++,callback:ae,priorityLevel:J,startTime:b,expirationTime:M,sortIndex:-1},b>k?(J.sortIndex=b,a(S,J),s(v)===null&&J===s(S)&&(T?(oe(le),le=-1):T=!0,Oe(q,b-k))):(J.sortIndex=M,a(v,J),H||I||(H=!0,nn(pe))),J},l.unstable_shouldYield=_e,l.unstable_wrapCallback=function(J){var ae=V;return function(){var b=V;V=ae;try{return J.apply(this,arguments)}finally{V=b}}}})(ps)),ps}var gf;function dp(){return gf||(gf=1,hs.exports=fp()),hs.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yf;function hp(){if(yf)return Cn;yf=1;var l=Rs(),a=dp();function s(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,t=1;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var u=new Set,f={};function h(e,n){d(e,n),d(e+"Capture",n)}function d(e,n){for(f[e]=n,e=0;e<n.length;e++)u.add(n[e])}var m=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),v=Object.prototype.hasOwnProperty,S=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,D={},P={};function V(e){return v.call(P,e)?!0:v.call(D,e)?!1:S.test(e)?P[e]=!0:(D[e]=!0,!1)}function I(e,n,t,r){if(t!==null&&t.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return r?!1:t!==null?!t.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function H(e,n,t,r){if(n===null||typeof n>"u"||I(e,n,t,r))return!0;if(r)return!1;if(t!==null)switch(t.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function T(e,n,t,r,i,o,c){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=t,this.propertyName=e,this.type=n,this.sanitizeURL=o,this.removeEmptyString=c}var L={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){L[e]=new T(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];L[n]=new T(n,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){L[e]=new T(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){L[e]=new T(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){L[e]=new T(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){L[e]=new T(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){L[e]=new T(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){L[e]=new T(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){L[e]=new T(e,5,!1,e.toLowerCase(),null,!1,!1)});var oe=/[\-:]([a-z])/g;function K(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(oe,K);L[n]=new T(n,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(oe,K);L[n]=new T(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(oe,K);L[n]=new T(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){L[e]=new T(e,1,!1,e.toLowerCase(),null,!1,!1)}),L.xlinkHref=new T("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){L[e]=new T(e,1,!1,e.toLowerCase(),null,!0,!0)});function Q(e,n,t,r){var i=L.hasOwnProperty(n)?L[n]:null;(i!==null?i.type!==0:r||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(H(n,t,i,r)&&(t=null),r||i===null?V(n)&&(t===null?e.removeAttribute(n):e.setAttribute(n,""+t)):i.mustUseProperty?e[i.propertyName]=t===null?i.type===3?!1:"":t:(n=i.attributeName,r=i.attributeNamespace,t===null?e.removeAttribute(n):(i=i.type,t=i===3||i===4&&t===!0?"":""+t,r?e.setAttributeNS(r,n,t):e.setAttribute(n,t))))}var q=l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,pe=Symbol.for("react.element"),De=Symbol.for("react.portal"),R=Symbol.for("react.fragment"),le=Symbol.for("react.strict_mode"),xe=Symbol.for("react.profiler"),fe=Symbol.for("react.provider"),_e=Symbol.for("react.context"),Ve=Symbol.for("react.forward_ref"),Ie=Symbol.for("react.suspense"),Ue=Symbol.for("react.suspense_list"),qe=Symbol.for("react.memo"),nn=Symbol.for("react.lazy"),Oe=Symbol.for("react.offscreen"),J=Symbol.iterator;function ae(e){return e===null||typeof e!="object"?null:(e=J&&e[J]||e["@@iterator"],typeof e=="function"?e:null)}var b=Object.assign,k;function M(e){if(k===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);k=n&&n[1]||""}return`
`+k+e}var he=!1;function ge(e,n){if(!e||he)return"";he=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(A){var r=A}Reflect.construct(e,[],n)}else{try{n.call()}catch(A){r=A}e.call(n.prototype)}else{try{throw Error()}catch(A){r=A}e()}}catch(A){if(A&&r&&typeof A.stack=="string"){for(var i=A.stack.split(`
`),o=r.stack.split(`
`),c=i.length-1,p=o.length-1;1<=c&&0<=p&&i[c]!==o[p];)p--;for(;1<=c&&0<=p;c--,p--)if(i[c]!==o[p]){if(c!==1||p!==1)do if(c--,p--,0>p||i[c]!==o[p]){var y=`
`+i[c].replace(" at new "," at ");return e.displayName&&y.includes("<anonymous>")&&(y=y.replace("<anonymous>",e.displayName)),y}while(1<=c&&0<=p);break}}}finally{he=!1,Error.prepareStackTrace=t}return(e=e?e.displayName||e.name:"")?M(e):""}function me(e){switch(e.tag){case 5:return M(e.type);case 16:return M("Lazy");case 13:return M("Suspense");case 19:return M("SuspenseList");case 0:case 2:case 15:return e=ge(e.type,!1),e;case 11:return e=ge(e.type.render,!1),e;case 1:return e=ge(e.type,!0),e;default:return""}}function ye(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case R:return"Fragment";case De:return"Portal";case xe:return"Profiler";case le:return"StrictMode";case Ie:return"Suspense";case Ue:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case _e:return(e.displayName||"Context")+".Consumer";case fe:return(e._context.displayName||"Context")+".Provider";case Ve:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case qe:return n=e.displayName||null,n!==null?n:ye(e.type)||"Memo";case nn:n=e._payload,e=e._init;try{return ye(e(n))}catch{}}return null}function Ee(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ye(n);case 8:return n===le?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function Pe(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Je(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function yn(e){var n=Je(e)?"checked":"value",t=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),r=""+e[n];if(!e.hasOwnProperty(n)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var i=t.get,o=t.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return i.call(this)},set:function(c){r=""+c,o.call(this,c)}}),Object.defineProperty(e,n,{enumerable:t.enumerable}),{getValue:function(){return r},setValue:function(c){r=""+c},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Sr(e){e._valueTracker||(e._valueTracker=yn(e))}function an(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),r="";return e&&(r=Je(e)?e.checked?"true":"false":e.value),e=r,e!==t?(n.setValue(e),!0):!1}function Bn(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Er(e,n){var t=n.checked;return b({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??e._wrapperState.initialChecked})}function ii(e,n){var t=n.defaultValue==null?"":n.defaultValue,r=n.checked!=null?n.checked:n.defaultChecked;t=Pe(n.value!=null?n.value:t),e._wrapperState={initialChecked:r,initialValue:t,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function qn(e,n){n=n.checked,n!=null&&Q(e,"checked",n,!1)}function il(e,n){qn(e,n);var t=Pe(n.value),r=n.type;if(t!=null)r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+t):e.value!==""+t&&(e.value=""+t);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?Pr(e,n.type,t):n.hasOwnProperty("defaultValue")&&Pr(e,n.type,Pe(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function oi(e,n,t){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var r=n.type;if(!(r!=="submit"&&r!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,t||n===e.value||(e.value=n),e.defaultValue=n}t=e.name,t!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,t!==""&&(e.name=t)}function Pr(e,n,t){(n!=="number"||Bn(e.ownerDocument)!==e)&&(t==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+t&&(e.defaultValue=""+t))}var er=Array.isArray;function St(e,n,t,r){if(e=e.options,n){n={};for(var i=0;i<t.length;i++)n["$"+t[i]]=!0;for(t=0;t<e.length;t++)i=n.hasOwnProperty("$"+e[t].value),e[t].selected!==i&&(e[t].selected=i),i&&r&&(e[t].defaultSelected=!0)}else{for(t=""+Pe(t),n=null,i=0;i<e.length;i++){if(e[i].value===t){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}n!==null||e[i].disabled||(n=e[i])}n!==null&&(n.selected=!0)}}function ol(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(s(91));return b({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function ai(e,n){var t=n.value;if(t==null){if(t=n.children,n=n.defaultValue,t!=null){if(n!=null)throw Error(s(92));if(er(t)){if(1<t.length)throw Error(s(93));t=t[0]}n=t}n==null&&(n=""),t=n}e._wrapperState={initialValue:Pe(t)}}function $n(e,n){var t=Pe(n.value),r=Pe(n.defaultValue);t!=null&&(t=""+t,t!==e.value&&(e.value=t),n.defaultValue==null&&e.defaultValue!==t&&(e.defaultValue=t)),r!=null&&(e.defaultValue=""+r)}function Et(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function al(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function nr(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?al(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var An,zn=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,t,r,i){MSApp.execUnsafeLocalFunction(function(){return e(n,t,r,i)})}:e})(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(An=An||document.createElement("div"),An.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=An.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function Pt(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var et={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ro=["Webkit","ms","Moz","O"];Object.keys(et).forEach(function(e){Ro.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),et[n]=et[e]})});function Hn(e,n,t){return n==null||typeof n=="boolean"||n===""?"":t||typeof n!="number"||n===0||et.hasOwnProperty(e)&&et[e]?(""+n).trim():n+"px"}function sl(e,n){e=e.style;for(var t in n)if(n.hasOwnProperty(t)){var r=t.indexOf("--")===0,i=Hn(t,n[t],r);t==="float"&&(t="cssFloat"),r?e.setProperty(t,i):e[t]=i}}var si=b({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Cr(e,n){if(n){if(si[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(s(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(s(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(s(61))}if(n.style!=null&&typeof n.style!="object")throw Error(s(62))}}function ul(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Dr=null;function Ct(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ar=null,nt=null,tt=null;function ui(e){if(e=Tl(e)){if(typeof Ar!="function")throw Error(s(280));var n=e.stateNode;n&&(n=Ti(n),Ar(e.stateNode,e.type,n))}}function cl(e){nt?tt?tt.push(e):tt=[e]:nt=e}function ci(){if(nt){var e=nt,n=tt;if(tt=nt=null,ui(e),n)for(e=0;e<n.length;e++)ui(n[e])}}function fl(e,n){return e(n)}function tr(){}var Dt=!1;function fi(e,n,t){if(Dt)return e(n,t);Dt=!0;try{return fl(e,n,t)}finally{Dt=!1,(nt!==null||tt!==null)&&(tr(),ci())}}function rr(e,n){var t=e.stateNode;if(t===null)return null;var r=Ti(t);if(r===null)return null;t=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(s(231,n,typeof t));return t}var g=!1;if(m)try{var x={};Object.defineProperty(x,"passive",{get:function(){g=!0}}),window.addEventListener("test",x,x),window.removeEventListener("test",x,x)}catch{g=!1}function j(e,n,t,r,i,o,c,p,y){var A=Array.prototype.slice.call(arguments,3);try{n.apply(t,A)}catch(_){this.onError(_)}}var O=!1,W=null,ie=!1,ce=null,$={onError:function(e){O=!0,W=e}};function ne(e,n,t,r,i,o,c,p,y){O=!1,W=null,j.apply($,arguments)}function X(e,n,t,r,i,o,c,p,y){if(ne.apply(this,arguments),O){if(O){var A=W;O=!1,W=null}else throw Error(s(198));ie||(ie=!0,ce=A)}}function G(e){var n=e,t=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(t=n.return),e=n.return;while(e)}return n.tag===3?t:null}function ve(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function ke(e){if(G(e)!==e)throw Error(s(188))}function tn(e){var n=e.alternate;if(!n){if(n=G(e),n===null)throw Error(s(188));return n!==e?null:e}for(var t=e,r=n;;){var i=t.return;if(i===null)break;var o=i.alternate;if(o===null){if(r=i.return,r!==null){t=r;continue}break}if(i.child===o.child){for(o=i.child;o;){if(o===t)return ke(i),e;if(o===r)return ke(i),n;o=o.sibling}throw Error(s(188))}if(t.return!==r.return)t=i,r=o;else{for(var c=!1,p=i.child;p;){if(p===t){c=!0,t=i,r=o;break}if(p===r){c=!0,r=i,t=o;break}p=p.sibling}if(!c){for(p=o.child;p;){if(p===t){c=!0,t=o,r=i;break}if(p===r){c=!0,r=o,t=i;break}p=p.sibling}if(!c)throw Error(s(189))}}if(t.alternate!==r)throw Error(s(190))}if(t.tag!==3)throw Error(s(188));return t.stateNode.current===t?e:n}function Le(e){return e=tn(e),e!==null?Ce(e):null}function Ce(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=Ce(e);if(n!==null)return n;e=e.sibling}return null}var He=a.unstable_scheduleCallback,st=a.unstable_cancelCallback,lr=a.unstable_shouldYield,Wn=a.unstable_requestPaint,Re=a.unstable_now,dl=a.unstable_getCurrentPriorityLevel,ut=a.unstable_ImmediatePriority,rt=a.unstable_UserBlockingPriority,ct=a.unstable_NormalPriority,Rr=a.unstable_LowPriority,Se=a.unstable_IdlePriority,Fe=null,fn=null;function ir(e){if(fn&&typeof fn.onCommitFiberRoot=="function")try{fn.onCommitFiberRoot(Fe,e,void 0,(e.current.flags&128)===128)}catch{}}var je=Math.clz32?Math.clz32:jo,At=Math.log,di=Math.LN2;function jo(e){return e>>>=0,e===0?32:31-(At(e)/di|0)|0}var hi=64,pi=4194304;function hl(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function mi(e,n){var t=e.pendingLanes;if(t===0)return 0;var r=0,i=e.suspendedLanes,o=e.pingedLanes,c=t&268435455;if(c!==0){var p=c&~i;p!==0?r=hl(p):(o&=c,o!==0&&(r=hl(o)))}else c=t&~i,c!==0?r=hl(c):o!==0&&(r=hl(o));if(r===0)return 0;if(n!==0&&n!==r&&(n&i)===0&&(i=r&-r,o=n&-n,i>=o||i===16&&(o&4194240)!==0))return n;if((r&4)!==0&&(r|=t&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=r;0<n;)t=31-je(n),i=1<<t,r|=e[t],n&=~i;return r}function Pd(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Cd(e,n){for(var t=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,o=e.pendingLanes;0<o;){var c=31-je(o),p=1<<c,y=i[c];y===-1?((p&t)===0||(p&r)!==0)&&(i[c]=Pd(p,n)):y<=n&&(e.expiredLanes|=p),o&=~p}}function To(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Bs(){var e=hi;return hi<<=1,(hi&4194240)===0&&(hi=64),e}function Vo(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function pl(e,n,t){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-je(n),e[n]=t}function Dd(e,n){var t=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<t;){var i=31-je(t),o=1<<i;n[i]=0,r[i]=-1,e[i]=-1,t&=~o}}function Lo(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var r=31-je(t),i=1<<r;i&n|e[r]&n&&(e[r]|=n),t&=~i}}var Me=0;function Hs(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Ws,Mo,Ks,Qs,bs,zo=!1,vi=[],Rt=null,jt=null,Tt=null,ml=new Map,vl=new Map,Vt=[],Ad="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ys(e,n){switch(e){case"focusin":case"focusout":Rt=null;break;case"dragenter":case"dragleave":jt=null;break;case"mouseover":case"mouseout":Tt=null;break;case"pointerover":case"pointerout":ml.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":vl.delete(n.pointerId)}}function gl(e,n,t,r,i,o){return e===null||e.nativeEvent!==o?(e={blockedOn:n,domEventName:t,eventSystemFlags:r,nativeEvent:o,targetContainers:[i]},n!==null&&(n=Tl(n),n!==null&&Mo(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,i!==null&&n.indexOf(i)===-1&&n.push(i),e)}function Rd(e,n,t,r,i){switch(n){case"focusin":return Rt=gl(Rt,e,n,t,r,i),!0;case"dragenter":return jt=gl(jt,e,n,t,r,i),!0;case"mouseover":return Tt=gl(Tt,e,n,t,r,i),!0;case"pointerover":var o=i.pointerId;return ml.set(o,gl(ml.get(o)||null,e,n,t,r,i)),!0;case"gotpointercapture":return o=i.pointerId,vl.set(o,gl(vl.get(o)||null,e,n,t,r,i)),!0}return!1}function Xs(e){var n=or(e.target);if(n!==null){var t=G(n);if(t!==null){if(n=t.tag,n===13){if(n=ve(t),n!==null){e.blockedOn=n,bs(e.priority,function(){Ks(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function gi(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=Oo(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(t===null){t=e.nativeEvent;var r=new t.constructor(t.type,t);Dr=r,t.target.dispatchEvent(r),Dr=null}else return n=Tl(t),n!==null&&Mo(n),e.blockedOn=t,!1;n.shift()}return!0}function Zs(e,n,t){gi(e)&&t.delete(n)}function jd(){zo=!1,Rt!==null&&gi(Rt)&&(Rt=null),jt!==null&&gi(jt)&&(jt=null),Tt!==null&&gi(Tt)&&(Tt=null),ml.forEach(Zs),vl.forEach(Zs)}function yl(e,n){e.blockedOn===n&&(e.blockedOn=null,zo||(zo=!0,a.unstable_scheduleCallback(a.unstable_NormalPriority,jd)))}function Nl(e){function n(i){return yl(i,e)}if(0<vi.length){yl(vi[0],e);for(var t=1;t<vi.length;t++){var r=vi[t];r.blockedOn===e&&(r.blockedOn=null)}}for(Rt!==null&&yl(Rt,e),jt!==null&&yl(jt,e),Tt!==null&&yl(Tt,e),ml.forEach(n),vl.forEach(n),t=0;t<Vt.length;t++)r=Vt[t],r.blockedOn===e&&(r.blockedOn=null);for(;0<Vt.length&&(t=Vt[0],t.blockedOn===null);)Xs(t),t.blockedOn===null&&Vt.shift()}var jr=q.ReactCurrentBatchConfig,yi=!0;function Td(e,n,t,r){var i=Me,o=jr.transition;jr.transition=null;try{Me=1,Io(e,n,t,r)}finally{Me=i,jr.transition=o}}function Vd(e,n,t,r){var i=Me,o=jr.transition;jr.transition=null;try{Me=4,Io(e,n,t,r)}finally{Me=i,jr.transition=o}}function Io(e,n,t,r){if(yi){var i=Oo(e,n,t,r);if(i===null)ea(e,n,r,Ni,t),Ys(e,r);else if(Rd(i,e,n,t,r))r.stopPropagation();else if(Ys(e,r),n&4&&-1<Ad.indexOf(e)){for(;i!==null;){var o=Tl(i);if(o!==null&&Ws(o),o=Oo(e,n,t,r),o===null&&ea(e,n,r,Ni,t),o===i)break;i=o}i!==null&&r.stopPropagation()}else ea(e,n,r,null,t)}}var Ni=null;function Oo(e,n,t,r){if(Ni=null,e=Ct(r),e=or(e),e!==null)if(n=G(e),n===null)e=null;else if(t=n.tag,t===13){if(e=ve(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return Ni=e,null}function Gs(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(dl()){case ut:return 1;case rt:return 4;case ct:case Rr:return 16;case Se:return 536870912;default:return 16}default:return 16}}var Lt=null,Fo=null,wi=null;function qs(){if(wi)return wi;var e,n=Fo,t=n.length,r,i="value"in Lt?Lt.value:Lt.textContent,o=i.length;for(e=0;e<t&&n[e]===i[e];e++);var c=t-e;for(r=1;r<=c&&n[t-r]===i[o-r];r++);return wi=i.slice(e,1<r?1-r:void 0)}function ki(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function xi(){return!0}function $s(){return!1}function Rn(e){function n(t,r,i,o,c){this._reactName=t,this._targetInst=i,this.type=r,this.nativeEvent=o,this.target=c,this.currentTarget=null;for(var p in e)e.hasOwnProperty(p)&&(t=e[p],this[p]=t?t(o):o[p]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?xi:$s,this.isPropagationStopped=$s,this}return b(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=xi)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=xi)},persist:function(){},isPersistent:xi}),n}var Tr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},_o=Rn(Tr),wl=b({},Tr,{view:0,detail:0}),Ld=Rn(wl),Uo,Jo,kl,Si=b({},wl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ho,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==kl&&(kl&&e.type==="mousemove"?(Uo=e.screenX-kl.screenX,Jo=e.screenY-kl.screenY):Jo=Uo=0,kl=e),Uo)},movementY:function(e){return"movementY"in e?e.movementY:Jo}}),eu=Rn(Si),Md=b({},Si,{dataTransfer:0}),zd=Rn(Md),Id=b({},wl,{relatedTarget:0}),Bo=Rn(Id),Od=b({},Tr,{animationName:0,elapsedTime:0,pseudoElement:0}),Fd=Rn(Od),_d=b({},Tr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Ud=Rn(_d),Jd=b({},Tr,{data:0}),nu=Rn(Jd),Bd={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Hd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Wd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Kd(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Wd[e])?!!n[e]:!1}function Ho(){return Kd}var Qd=b({},wl,{key:function(e){if(e.key){var n=Bd[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=ki(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Hd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ho,charCode:function(e){return e.type==="keypress"?ki(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ki(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),bd=Rn(Qd),Yd=b({},Si,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),tu=Rn(Yd),Xd=b({},wl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ho}),Zd=Rn(Xd),Gd=b({},Tr,{propertyName:0,elapsedTime:0,pseudoElement:0}),qd=Rn(Gd),$d=b({},Si,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),eh=Rn($d),nh=[9,13,27,32],Wo=m&&"CompositionEvent"in window,xl=null;m&&"documentMode"in document&&(xl=document.documentMode);var th=m&&"TextEvent"in window&&!xl,ru=m&&(!Wo||xl&&8<xl&&11>=xl),lu=" ",iu=!1;function ou(e,n){switch(e){case"keyup":return nh.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function au(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Vr=!1;function rh(e,n){switch(e){case"compositionend":return au(n);case"keypress":return n.which!==32?null:(iu=!0,lu);case"textInput":return e=n.data,e===lu&&iu?null:e;default:return null}}function lh(e,n){if(Vr)return e==="compositionend"||!Wo&&ou(e,n)?(e=qs(),wi=Fo=Lt=null,Vr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return ru&&n.locale!=="ko"?null:n.data;default:return null}}var ih={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function su(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!ih[e.type]:n==="textarea"}function uu(e,n,t,r){cl(r),n=Ai(n,"onChange"),0<n.length&&(t=new _o("onChange","change",null,t,r),e.push({event:t,listeners:n}))}var Sl=null,El=null;function oh(e){Du(e,0)}function Ei(e){var n=Or(e);if(an(n))return e}function ah(e,n){if(e==="change")return n}var cu=!1;if(m){var Ko;if(m){var Qo="oninput"in document;if(!Qo){var fu=document.createElement("div");fu.setAttribute("oninput","return;"),Qo=typeof fu.oninput=="function"}Ko=Qo}else Ko=!1;cu=Ko&&(!document.documentMode||9<document.documentMode)}function du(){Sl&&(Sl.detachEvent("onpropertychange",hu),El=Sl=null)}function hu(e){if(e.propertyName==="value"&&Ei(El)){var n=[];uu(n,El,e,Ct(e)),fi(oh,n)}}function sh(e,n,t){e==="focusin"?(du(),Sl=n,El=t,Sl.attachEvent("onpropertychange",hu)):e==="focusout"&&du()}function uh(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ei(El)}function ch(e,n){if(e==="click")return Ei(n)}function fh(e,n){if(e==="input"||e==="change")return Ei(n)}function dh(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Kn=typeof Object.is=="function"?Object.is:dh;function Pl(e,n){if(Kn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var i=t[r];if(!v.call(n,i)||!Kn(e[i],n[i]))return!1}return!0}function pu(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function mu(e,n){var t=pu(e);e=0;for(var r;t;){if(t.nodeType===3){if(r=e+t.textContent.length,e<=n&&r>=n)return{node:t,offset:n-e};e=r}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=pu(t)}}function vu(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?vu(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function gu(){for(var e=window,n=Bn();n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=Bn(e.document)}return n}function bo(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function hh(e){var n=gu(),t=e.focusedElem,r=e.selectionRange;if(n!==t&&t&&t.ownerDocument&&vu(t.ownerDocument.documentElement,t)){if(r!==null&&bo(t)){if(n=r.start,e=r.end,e===void 0&&(e=n),"selectionStart"in t)t.selectionStart=n,t.selectionEnd=Math.min(e,t.value.length);else if(e=(n=t.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var i=t.textContent.length,o=Math.min(r.start,i);r=r.end===void 0?o:Math.min(r.end,i),!e.extend&&o>r&&(i=r,r=o,o=i),i=mu(t,o);var c=mu(t,r);i&&c&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==c.node||e.focusOffset!==c.offset)&&(n=n.createRange(),n.setStart(i.node,i.offset),e.removeAllRanges(),o>r?(e.addRange(n),e.extend(c.node,c.offset)):(n.setEnd(c.node,c.offset),e.addRange(n)))}}for(n=[],e=t;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<n.length;t++)e=n[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var ph=m&&"documentMode"in document&&11>=document.documentMode,Lr=null,Yo=null,Cl=null,Xo=!1;function yu(e,n,t){var r=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Xo||Lr==null||Lr!==Bn(r)||(r=Lr,"selectionStart"in r&&bo(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Cl&&Pl(Cl,r)||(Cl=r,r=Ai(Yo,"onSelect"),0<r.length&&(n=new _o("onSelect","select",null,n,t),e.push({event:n,listeners:r}),n.target=Lr)))}function Pi(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var Mr={animationend:Pi("Animation","AnimationEnd"),animationiteration:Pi("Animation","AnimationIteration"),animationstart:Pi("Animation","AnimationStart"),transitionend:Pi("Transition","TransitionEnd")},Zo={},Nu={};m&&(Nu=document.createElement("div").style,"AnimationEvent"in window||(delete Mr.animationend.animation,delete Mr.animationiteration.animation,delete Mr.animationstart.animation),"TransitionEvent"in window||delete Mr.transitionend.transition);function Ci(e){if(Zo[e])return Zo[e];if(!Mr[e])return e;var n=Mr[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in Nu)return Zo[e]=n[t];return e}var wu=Ci("animationend"),ku=Ci("animationiteration"),xu=Ci("animationstart"),Su=Ci("transitionend"),Eu=new Map,Pu="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Mt(e,n){Eu.set(e,n),h(n,[e])}for(var Go=0;Go<Pu.length;Go++){var qo=Pu[Go],mh=qo.toLowerCase(),vh=qo[0].toUpperCase()+qo.slice(1);Mt(mh,"on"+vh)}Mt(wu,"onAnimationEnd"),Mt(ku,"onAnimationIteration"),Mt(xu,"onAnimationStart"),Mt("dblclick","onDoubleClick"),Mt("focusin","onFocus"),Mt("focusout","onBlur"),Mt(Su,"onTransitionEnd"),d("onMouseEnter",["mouseout","mouseover"]),d("onMouseLeave",["mouseout","mouseover"]),d("onPointerEnter",["pointerout","pointerover"]),d("onPointerLeave",["pointerout","pointerover"]),h("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),h("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),h("onBeforeInput",["compositionend","keypress","textInput","paste"]),h("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),h("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),h("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Dl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),gh=new Set("cancel close invalid load scroll toggle".split(" ").concat(Dl));function Cu(e,n,t){var r=e.type||"unknown-event";e.currentTarget=t,X(r,n,void 0,e),e.currentTarget=null}function Du(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var r=e[t],i=r.event;r=r.listeners;e:{var o=void 0;if(n)for(var c=r.length-1;0<=c;c--){var p=r[c],y=p.instance,A=p.currentTarget;if(p=p.listener,y!==o&&i.isPropagationStopped())break e;Cu(i,p,A),o=y}else for(c=0;c<r.length;c++){if(p=r[c],y=p.instance,A=p.currentTarget,p=p.listener,y!==o&&i.isPropagationStopped())break e;Cu(i,p,A),o=y}}}if(ie)throw e=ce,ie=!1,ce=null,e}function We(e,n){var t=n[oa];t===void 0&&(t=n[oa]=new Set);var r=e+"__bubble";t.has(r)||(Au(n,e,2,!1),t.add(r))}function $o(e,n,t){var r=0;n&&(r|=4),Au(t,e,r,n)}var Di="_reactListening"+Math.random().toString(36).slice(2);function Al(e){if(!e[Di]){e[Di]=!0,u.forEach(function(t){t!=="selectionchange"&&(gh.has(t)||$o(t,!1,e),$o(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Di]||(n[Di]=!0,$o("selectionchange",!1,n))}}function Au(e,n,t,r){switch(Gs(n)){case 1:var i=Td;break;case 4:i=Vd;break;default:i=Io}t=i.bind(null,n,t,e),i=void 0,!g||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(i=!0),r?i!==void 0?e.addEventListener(n,t,{capture:!0,passive:i}):e.addEventListener(n,t,!0):i!==void 0?e.addEventListener(n,t,{passive:i}):e.addEventListener(n,t,!1)}function ea(e,n,t,r,i){var o=r;if((n&1)===0&&(n&2)===0&&r!==null)e:for(;;){if(r===null)return;var c=r.tag;if(c===3||c===4){var p=r.stateNode.containerInfo;if(p===i||p.nodeType===8&&p.parentNode===i)break;if(c===4)for(c=r.return;c!==null;){var y=c.tag;if((y===3||y===4)&&(y=c.stateNode.containerInfo,y===i||y.nodeType===8&&y.parentNode===i))return;c=c.return}for(;p!==null;){if(c=or(p),c===null)return;if(y=c.tag,y===5||y===6){r=o=c;continue e}p=p.parentNode}}r=r.return}fi(function(){var A=o,_=Ct(t),U=[];e:{var F=Eu.get(e);if(F!==void 0){var Y=_o,ee=e;switch(e){case"keypress":if(ki(t)===0)break e;case"keydown":case"keyup":Y=bd;break;case"focusin":ee="focus",Y=Bo;break;case"focusout":ee="blur",Y=Bo;break;case"beforeblur":case"afterblur":Y=Bo;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Y=eu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Y=zd;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Y=Zd;break;case wu:case ku:case xu:Y=Fd;break;case Su:Y=qd;break;case"scroll":Y=Ld;break;case"wheel":Y=eh;break;case"copy":case"cut":case"paste":Y=Ud;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Y=tu}var te=(n&4)!==0,Ge=!te&&e==="scroll",E=te?F!==null?F+"Capture":null:F;te=[];for(var N=A,C;N!==null;){C=N;var B=C.stateNode;if(C.tag===5&&B!==null&&(C=B,E!==null&&(B=rr(N,E),B!=null&&te.push(Rl(N,B,C)))),Ge)break;N=N.return}0<te.length&&(F=new Y(F,ee,null,t,_),U.push({event:F,listeners:te}))}}if((n&7)===0){e:{if(F=e==="mouseover"||e==="pointerover",Y=e==="mouseout"||e==="pointerout",F&&t!==Dr&&(ee=t.relatedTarget||t.fromElement)&&(or(ee)||ee[ft]))break e;if((Y||F)&&(F=_.window===_?_:(F=_.ownerDocument)?F.defaultView||F.parentWindow:window,Y?(ee=t.relatedTarget||t.toElement,Y=A,ee=ee?or(ee):null,ee!==null&&(Ge=G(ee),ee!==Ge||ee.tag!==5&&ee.tag!==6)&&(ee=null)):(Y=null,ee=A),Y!==ee)){if(te=eu,B="onMouseLeave",E="onMouseEnter",N="mouse",(e==="pointerout"||e==="pointerover")&&(te=tu,B="onPointerLeave",E="onPointerEnter",N="pointer"),Ge=Y==null?F:Or(Y),C=ee==null?F:Or(ee),F=new te(B,N+"leave",Y,t,_),F.target=Ge,F.relatedTarget=C,B=null,or(_)===A&&(te=new te(E,N+"enter",ee,t,_),te.target=C,te.relatedTarget=Ge,B=te),Ge=B,Y&&ee)n:{for(te=Y,E=ee,N=0,C=te;C;C=zr(C))N++;for(C=0,B=E;B;B=zr(B))C++;for(;0<N-C;)te=zr(te),N--;for(;0<C-N;)E=zr(E),C--;for(;N--;){if(te===E||E!==null&&te===E.alternate)break n;te=zr(te),E=zr(E)}te=null}else te=null;Y!==null&&Ru(U,F,Y,te,!1),ee!==null&&Ge!==null&&Ru(U,Ge,ee,te,!0)}}e:{if(F=A?Or(A):window,Y=F.nodeName&&F.nodeName.toLowerCase(),Y==="select"||Y==="input"&&F.type==="file")var re=ah;else if(su(F))if(cu)re=fh;else{re=uh;var se=sh}else(Y=F.nodeName)&&Y.toLowerCase()==="input"&&(F.type==="checkbox"||F.type==="radio")&&(re=ch);if(re&&(re=re(e,A))){uu(U,re,t,_);break e}se&&se(e,F,A),e==="focusout"&&(se=F._wrapperState)&&se.controlled&&F.type==="number"&&Pr(F,"number",F.value)}switch(se=A?Or(A):window,e){case"focusin":(su(se)||se.contentEditable==="true")&&(Lr=se,Yo=A,Cl=null);break;case"focusout":Cl=Yo=Lr=null;break;case"mousedown":Xo=!0;break;case"contextmenu":case"mouseup":case"dragend":Xo=!1,yu(U,t,_);break;case"selectionchange":if(ph)break;case"keydown":case"keyup":yu(U,t,_)}var ue;if(Wo)e:{switch(e){case"compositionstart":var de="onCompositionStart";break e;case"compositionend":de="onCompositionEnd";break e;case"compositionupdate":de="onCompositionUpdate";break e}de=void 0}else Vr?ou(e,t)&&(de="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(de="onCompositionStart");de&&(ru&&t.locale!=="ko"&&(Vr||de!=="onCompositionStart"?de==="onCompositionEnd"&&Vr&&(ue=qs()):(Lt=_,Fo="value"in Lt?Lt.value:Lt.textContent,Vr=!0)),se=Ai(A,de),0<se.length&&(de=new nu(de,e,null,t,_),U.push({event:de,listeners:se}),ue?de.data=ue:(ue=au(t),ue!==null&&(de.data=ue)))),(ue=th?rh(e,t):lh(e,t))&&(A=Ai(A,"onBeforeInput"),0<A.length&&(_=new nu("onBeforeInput","beforeinput",null,t,_),U.push({event:_,listeners:A}),_.data=ue))}Du(U,n)})}function Rl(e,n,t){return{instance:e,listener:n,currentTarget:t}}function Ai(e,n){for(var t=n+"Capture",r=[];e!==null;){var i=e,o=i.stateNode;i.tag===5&&o!==null&&(i=o,o=rr(e,t),o!=null&&r.unshift(Rl(e,o,i)),o=rr(e,n),o!=null&&r.push(Rl(e,o,i))),e=e.return}return r}function zr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Ru(e,n,t,r,i){for(var o=n._reactName,c=[];t!==null&&t!==r;){var p=t,y=p.alternate,A=p.stateNode;if(y!==null&&y===r)break;p.tag===5&&A!==null&&(p=A,i?(y=rr(t,o),y!=null&&c.unshift(Rl(t,y,p))):i||(y=rr(t,o),y!=null&&c.push(Rl(t,y,p)))),t=t.return}c.length!==0&&e.push({event:n,listeners:c})}var yh=/\r\n?/g,Nh=/\u0000|\uFFFD/g;function ju(e){return(typeof e=="string"?e:""+e).replace(yh,`
`).replace(Nh,"")}function Ri(e,n,t){if(n=ju(n),ju(e)!==n&&t)throw Error(s(425))}function ji(){}var na=null,ta=null;function ra(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var la=typeof setTimeout=="function"?setTimeout:void 0,wh=typeof clearTimeout=="function"?clearTimeout:void 0,Tu=typeof Promise=="function"?Promise:void 0,kh=typeof queueMicrotask=="function"?queueMicrotask:typeof Tu<"u"?function(e){return Tu.resolve(null).then(e).catch(xh)}:la;function xh(e){setTimeout(function(){throw e})}function ia(e,n){var t=n,r=0;do{var i=t.nextSibling;if(e.removeChild(t),i&&i.nodeType===8)if(t=i.data,t==="/$"){if(r===0){e.removeChild(i),Nl(n);return}r--}else t!=="$"&&t!=="$?"&&t!=="$!"||r++;t=i}while(t);Nl(n)}function zt(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function Vu(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"){if(n===0)return e;n--}else t==="/$"&&n++}e=e.previousSibling}return null}var Ir=Math.random().toString(36).slice(2),lt="__reactFiber$"+Ir,jl="__reactProps$"+Ir,ft="__reactContainer$"+Ir,oa="__reactEvents$"+Ir,Sh="__reactListeners$"+Ir,Eh="__reactHandles$"+Ir;function or(e){var n=e[lt];if(n)return n;for(var t=e.parentNode;t;){if(n=t[ft]||t[lt]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=Vu(e);e!==null;){if(t=e[lt])return t;e=Vu(e)}return n}e=t,t=e.parentNode}return null}function Tl(e){return e=e[lt]||e[ft],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Or(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(s(33))}function Ti(e){return e[jl]||null}var aa=[],Fr=-1;function It(e){return{current:e}}function Ke(e){0>Fr||(e.current=aa[Fr],aa[Fr]=null,Fr--)}function Be(e,n){Fr++,aa[Fr]=e.current,e.current=n}var Ot={},pn=It(Ot),kn=It(!1),ar=Ot;function _r(e,n){var t=e.type.contextTypes;if(!t)return Ot;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===n)return r.__reactInternalMemoizedMaskedChildContext;var i={},o;for(o in t)i[o]=n[o];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=i),i}function xn(e){return e=e.childContextTypes,e!=null}function Vi(){Ke(kn),Ke(pn)}function Lu(e,n,t){if(pn.current!==Ot)throw Error(s(168));Be(pn,n),Be(kn,t)}function Mu(e,n,t){var r=e.stateNode;if(n=n.childContextTypes,typeof r.getChildContext!="function")return t;r=r.getChildContext();for(var i in r)if(!(i in n))throw Error(s(108,Ee(e)||"Unknown",i));return b({},t,r)}function Li(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Ot,ar=pn.current,Be(pn,e),Be(kn,kn.current),!0}function zu(e,n,t){var r=e.stateNode;if(!r)throw Error(s(169));t?(e=Mu(e,n,ar),r.__reactInternalMemoizedMergedChildContext=e,Ke(kn),Ke(pn),Be(pn,e)):Ke(kn),Be(kn,t)}var dt=null,Mi=!1,sa=!1;function Iu(e){dt===null?dt=[e]:dt.push(e)}function Ph(e){Mi=!0,Iu(e)}function Ft(){if(!sa&&dt!==null){sa=!0;var e=0,n=Me;try{var t=dt;for(Me=1;e<t.length;e++){var r=t[e];do r=r(!0);while(r!==null)}dt=null,Mi=!1}catch(i){throw dt!==null&&(dt=dt.slice(e+1)),He(ut,Ft),i}finally{Me=n,sa=!1}}return null}var Ur=[],Jr=0,zi=null,Ii=0,In=[],On=0,sr=null,ht=1,pt="";function ur(e,n){Ur[Jr++]=Ii,Ur[Jr++]=zi,zi=e,Ii=n}function Ou(e,n,t){In[On++]=ht,In[On++]=pt,In[On++]=sr,sr=e;var r=ht;e=pt;var i=32-je(r)-1;r&=~(1<<i),t+=1;var o=32-je(n)+i;if(30<o){var c=i-i%5;o=(r&(1<<c)-1).toString(32),r>>=c,i-=c,ht=1<<32-je(n)+i|t<<i|r,pt=o+e}else ht=1<<o|t<<i|r,pt=e}function ua(e){e.return!==null&&(ur(e,1),Ou(e,1,0))}function ca(e){for(;e===zi;)zi=Ur[--Jr],Ur[Jr]=null,Ii=Ur[--Jr],Ur[Jr]=null;for(;e===sr;)sr=In[--On],In[On]=null,pt=In[--On],In[On]=null,ht=In[--On],In[On]=null}var jn=null,Tn=null,Qe=!1,Qn=null;function Fu(e,n){var t=Jn(5,null,null,0);t.elementType="DELETED",t.stateNode=n,t.return=e,n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)}function _u(e,n){switch(e.tag){case 5:var t=e.type;return n=n.nodeType!==1||t.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,jn=e,Tn=zt(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,jn=e,Tn=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(t=sr!==null?{id:ht,overflow:pt}:null,e.memoizedState={dehydrated:n,treeContext:t,retryLane:1073741824},t=Jn(18,null,null,0),t.stateNode=n,t.return=e,e.child=t,jn=e,Tn=null,!0):!1;default:return!1}}function fa(e){return(e.mode&1)!==0&&(e.flags&128)===0}function da(e){if(Qe){var n=Tn;if(n){var t=n;if(!_u(e,n)){if(fa(e))throw Error(s(418));n=zt(t.nextSibling);var r=jn;n&&_u(e,n)?Fu(r,t):(e.flags=e.flags&-4097|2,Qe=!1,jn=e)}}else{if(fa(e))throw Error(s(418));e.flags=e.flags&-4097|2,Qe=!1,jn=e}}}function Uu(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;jn=e}function Oi(e){if(e!==jn)return!1;if(!Qe)return Uu(e),Qe=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!ra(e.type,e.memoizedProps)),n&&(n=Tn)){if(fa(e))throw Ju(),Error(s(418));for(;n;)Fu(e,n),n=zt(n.nextSibling)}if(Uu(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"){if(n===0){Tn=zt(e.nextSibling);break e}n--}else t!=="$"&&t!=="$!"&&t!=="$?"||n++}e=e.nextSibling}Tn=null}}else Tn=jn?zt(e.stateNode.nextSibling):null;return!0}function Ju(){for(var e=Tn;e;)e=zt(e.nextSibling)}function Br(){Tn=jn=null,Qe=!1}function ha(e){Qn===null?Qn=[e]:Qn.push(e)}var Ch=q.ReactCurrentBatchConfig;function Vl(e,n,t){if(e=t.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(s(309));var r=t.stateNode}if(!r)throw Error(s(147,e));var i=r,o=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===o?n.ref:(n=function(c){var p=i.refs;c===null?delete p[o]:p[o]=c},n._stringRef=o,n)}if(typeof e!="string")throw Error(s(284));if(!t._owner)throw Error(s(290,e))}return e}function Fi(e,n){throw e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function Bu(e){var n=e._init;return n(e._payload)}function Hu(e){function n(E,N){if(e){var C=E.deletions;C===null?(E.deletions=[N],E.flags|=16):C.push(N)}}function t(E,N){if(!e)return null;for(;N!==null;)n(E,N),N=N.sibling;return null}function r(E,N){for(E=new Map;N!==null;)N.key!==null?E.set(N.key,N):E.set(N.index,N),N=N.sibling;return E}function i(E,N){return E=Qt(E,N),E.index=0,E.sibling=null,E}function o(E,N,C){return E.index=C,e?(C=E.alternate,C!==null?(C=C.index,C<N?(E.flags|=2,N):C):(E.flags|=2,N)):(E.flags|=1048576,N)}function c(E){return e&&E.alternate===null&&(E.flags|=2),E}function p(E,N,C,B){return N===null||N.tag!==6?(N=ls(C,E.mode,B),N.return=E,N):(N=i(N,C),N.return=E,N)}function y(E,N,C,B){var re=C.type;return re===R?_(E,N,C.props.children,B,C.key):N!==null&&(N.elementType===re||typeof re=="object"&&re!==null&&re.$$typeof===nn&&Bu(re)===N.type)?(B=i(N,C.props),B.ref=Vl(E,N,C),B.return=E,B):(B=so(C.type,C.key,C.props,null,E.mode,B),B.ref=Vl(E,N,C),B.return=E,B)}function A(E,N,C,B){return N===null||N.tag!==4||N.stateNode.containerInfo!==C.containerInfo||N.stateNode.implementation!==C.implementation?(N=is(C,E.mode,B),N.return=E,N):(N=i(N,C.children||[]),N.return=E,N)}function _(E,N,C,B,re){return N===null||N.tag!==7?(N=gr(C,E.mode,B,re),N.return=E,N):(N=i(N,C),N.return=E,N)}function U(E,N,C){if(typeof N=="string"&&N!==""||typeof N=="number")return N=ls(""+N,E.mode,C),N.return=E,N;if(typeof N=="object"&&N!==null){switch(N.$$typeof){case pe:return C=so(N.type,N.key,N.props,null,E.mode,C),C.ref=Vl(E,null,N),C.return=E,C;case De:return N=is(N,E.mode,C),N.return=E,N;case nn:var B=N._init;return U(E,B(N._payload),C)}if(er(N)||ae(N))return N=gr(N,E.mode,C,null),N.return=E,N;Fi(E,N)}return null}function F(E,N,C,B){var re=N!==null?N.key:null;if(typeof C=="string"&&C!==""||typeof C=="number")return re!==null?null:p(E,N,""+C,B);if(typeof C=="object"&&C!==null){switch(C.$$typeof){case pe:return C.key===re?y(E,N,C,B):null;case De:return C.key===re?A(E,N,C,B):null;case nn:return re=C._init,F(E,N,re(C._payload),B)}if(er(C)||ae(C))return re!==null?null:_(E,N,C,B,null);Fi(E,C)}return null}function Y(E,N,C,B,re){if(typeof B=="string"&&B!==""||typeof B=="number")return E=E.get(C)||null,p(N,E,""+B,re);if(typeof B=="object"&&B!==null){switch(B.$$typeof){case pe:return E=E.get(B.key===null?C:B.key)||null,y(N,E,B,re);case De:return E=E.get(B.key===null?C:B.key)||null,A(N,E,B,re);case nn:var se=B._init;return Y(E,N,C,se(B._payload),re)}if(er(B)||ae(B))return E=E.get(C)||null,_(N,E,B,re,null);Fi(N,B)}return null}function ee(E,N,C,B){for(var re=null,se=null,ue=N,de=N=0,cn=null;ue!==null&&de<C.length;de++){ue.index>de?(cn=ue,ue=null):cn=ue.sibling;var Te=F(E,ue,C[de],B);if(Te===null){ue===null&&(ue=cn);break}e&&ue&&Te.alternate===null&&n(E,ue),N=o(Te,N,de),se===null?re=Te:se.sibling=Te,se=Te,ue=cn}if(de===C.length)return t(E,ue),Qe&&ur(E,de),re;if(ue===null){for(;de<C.length;de++)ue=U(E,C[de],B),ue!==null&&(N=o(ue,N,de),se===null?re=ue:se.sibling=ue,se=ue);return Qe&&ur(E,de),re}for(ue=r(E,ue);de<C.length;de++)cn=Y(ue,E,de,C[de],B),cn!==null&&(e&&cn.alternate!==null&&ue.delete(cn.key===null?de:cn.key),N=o(cn,N,de),se===null?re=cn:se.sibling=cn,se=cn);return e&&ue.forEach(function(bt){return n(E,bt)}),Qe&&ur(E,de),re}function te(E,N,C,B){var re=ae(C);if(typeof re!="function")throw Error(s(150));if(C=re.call(C),C==null)throw Error(s(151));for(var se=re=null,ue=N,de=N=0,cn=null,Te=C.next();ue!==null&&!Te.done;de++,Te=C.next()){ue.index>de?(cn=ue,ue=null):cn=ue.sibling;var bt=F(E,ue,Te.value,B);if(bt===null){ue===null&&(ue=cn);break}e&&ue&&bt.alternate===null&&n(E,ue),N=o(bt,N,de),se===null?re=bt:se.sibling=bt,se=bt,ue=cn}if(Te.done)return t(E,ue),Qe&&ur(E,de),re;if(ue===null){for(;!Te.done;de++,Te=C.next())Te=U(E,Te.value,B),Te!==null&&(N=o(Te,N,de),se===null?re=Te:se.sibling=Te,se=Te);return Qe&&ur(E,de),re}for(ue=r(E,ue);!Te.done;de++,Te=C.next())Te=Y(ue,E,de,Te.value,B),Te!==null&&(e&&Te.alternate!==null&&ue.delete(Te.key===null?de:Te.key),N=o(Te,N,de),se===null?re=Te:se.sibling=Te,se=Te);return e&&ue.forEach(function(ip){return n(E,ip)}),Qe&&ur(E,de),re}function Ge(E,N,C,B){if(typeof C=="object"&&C!==null&&C.type===R&&C.key===null&&(C=C.props.children),typeof C=="object"&&C!==null){switch(C.$$typeof){case pe:e:{for(var re=C.key,se=N;se!==null;){if(se.key===re){if(re=C.type,re===R){if(se.tag===7){t(E,se.sibling),N=i(se,C.props.children),N.return=E,E=N;break e}}else if(se.elementType===re||typeof re=="object"&&re!==null&&re.$$typeof===nn&&Bu(re)===se.type){t(E,se.sibling),N=i(se,C.props),N.ref=Vl(E,se,C),N.return=E,E=N;break e}t(E,se);break}else n(E,se);se=se.sibling}C.type===R?(N=gr(C.props.children,E.mode,B,C.key),N.return=E,E=N):(B=so(C.type,C.key,C.props,null,E.mode,B),B.ref=Vl(E,N,C),B.return=E,E=B)}return c(E);case De:e:{for(se=C.key;N!==null;){if(N.key===se)if(N.tag===4&&N.stateNode.containerInfo===C.containerInfo&&N.stateNode.implementation===C.implementation){t(E,N.sibling),N=i(N,C.children||[]),N.return=E,E=N;break e}else{t(E,N);break}else n(E,N);N=N.sibling}N=is(C,E.mode,B),N.return=E,E=N}return c(E);case nn:return se=C._init,Ge(E,N,se(C._payload),B)}if(er(C))return ee(E,N,C,B);if(ae(C))return te(E,N,C,B);Fi(E,C)}return typeof C=="string"&&C!==""||typeof C=="number"?(C=""+C,N!==null&&N.tag===6?(t(E,N.sibling),N=i(N,C),N.return=E,E=N):(t(E,N),N=ls(C,E.mode,B),N.return=E,E=N),c(E)):t(E,N)}return Ge}var Hr=Hu(!0),Wu=Hu(!1),_i=It(null),Ui=null,Wr=null,pa=null;function ma(){pa=Wr=Ui=null}function va(e){var n=_i.current;Ke(_i),e._currentValue=n}function ga(e,n,t){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===t)break;e=e.return}}function Kr(e,n){Ui=e,pa=Wr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&n)!==0&&(Sn=!0),e.firstContext=null)}function Fn(e){var n=e._currentValue;if(pa!==e)if(e={context:e,memoizedValue:n,next:null},Wr===null){if(Ui===null)throw Error(s(308));Wr=e,Ui.dependencies={lanes:0,firstContext:e}}else Wr=Wr.next=e;return n}var cr=null;function ya(e){cr===null?cr=[e]:cr.push(e)}function Ku(e,n,t,r){var i=n.interleaved;return i===null?(t.next=t,ya(n)):(t.next=i.next,i.next=t),n.interleaved=t,mt(e,r)}function mt(e,n){e.lanes|=n;var t=e.alternate;for(t!==null&&(t.lanes|=n),t=e,e=e.return;e!==null;)e.childLanes|=n,t=e.alternate,t!==null&&(t.childLanes|=n),t=e,e=e.return;return t.tag===3?t.stateNode:null}var _t=!1;function Na(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Qu(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function vt(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function Ut(e,n,t){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(Ae&2)!==0){var i=r.pending;return i===null?n.next=n:(n.next=i.next,i.next=n),r.pending=n,mt(e,t)}return i=r.interleaved,i===null?(n.next=n,ya(r)):(n.next=i.next,i.next=n),r.interleaved=n,mt(e,t)}function Ji(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194240)!==0)){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,Lo(e,t)}}function bu(e,n){var t=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,t===r)){var i=null,o=null;if(t=t.firstBaseUpdate,t!==null){do{var c={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};o===null?i=o=c:o=o.next=c,t=t.next}while(t!==null);o===null?i=o=n:o=o.next=n}else i=o=n;t={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:o,shared:r.shared,effects:r.effects},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}function Bi(e,n,t,r){var i=e.updateQueue;_t=!1;var o=i.firstBaseUpdate,c=i.lastBaseUpdate,p=i.shared.pending;if(p!==null){i.shared.pending=null;var y=p,A=y.next;y.next=null,c===null?o=A:c.next=A,c=y;var _=e.alternate;_!==null&&(_=_.updateQueue,p=_.lastBaseUpdate,p!==c&&(p===null?_.firstBaseUpdate=A:p.next=A,_.lastBaseUpdate=y))}if(o!==null){var U=i.baseState;c=0,_=A=y=null,p=o;do{var F=p.lane,Y=p.eventTime;if((r&F)===F){_!==null&&(_=_.next={eventTime:Y,lane:0,tag:p.tag,payload:p.payload,callback:p.callback,next:null});e:{var ee=e,te=p;switch(F=n,Y=t,te.tag){case 1:if(ee=te.payload,typeof ee=="function"){U=ee.call(Y,U,F);break e}U=ee;break e;case 3:ee.flags=ee.flags&-65537|128;case 0:if(ee=te.payload,F=typeof ee=="function"?ee.call(Y,U,F):ee,F==null)break e;U=b({},U,F);break e;case 2:_t=!0}}p.callback!==null&&p.lane!==0&&(e.flags|=64,F=i.effects,F===null?i.effects=[p]:F.push(p))}else Y={eventTime:Y,lane:F,tag:p.tag,payload:p.payload,callback:p.callback,next:null},_===null?(A=_=Y,y=U):_=_.next=Y,c|=F;if(p=p.next,p===null){if(p=i.shared.pending,p===null)break;F=p,p=F.next,F.next=null,i.lastBaseUpdate=F,i.shared.pending=null}}while(!0);if(_===null&&(y=U),i.baseState=y,i.firstBaseUpdate=A,i.lastBaseUpdate=_,n=i.shared.interleaved,n!==null){i=n;do c|=i.lane,i=i.next;while(i!==n)}else o===null&&(i.shared.lanes=0);hr|=c,e.lanes=c,e.memoizedState=U}}function Yu(e,n,t){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var r=e[n],i=r.callback;if(i!==null){if(r.callback=null,r=t,typeof i!="function")throw Error(s(191,i));i.call(r)}}}var Ll={},it=It(Ll),Ml=It(Ll),zl=It(Ll);function fr(e){if(e===Ll)throw Error(s(174));return e}function wa(e,n){switch(Be(zl,n),Be(Ml,e),Be(it,Ll),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:nr(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=nr(n,e)}Ke(it),Be(it,n)}function Qr(){Ke(it),Ke(Ml),Ke(zl)}function Xu(e){fr(zl.current);var n=fr(it.current),t=nr(n,e.type);n!==t&&(Be(Ml,e),Be(it,t))}function ka(e){Ml.current===e&&(Ke(it),Ke(Ml))}var Ye=It(0);function Hi(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var xa=[];function Sa(){for(var e=0;e<xa.length;e++)xa[e]._workInProgressVersionPrimary=null;xa.length=0}var Wi=q.ReactCurrentDispatcher,Ea=q.ReactCurrentBatchConfig,dr=0,Xe=null,rn=null,sn=null,Ki=!1,Il=!1,Ol=0,Dh=0;function mn(){throw Error(s(321))}function Pa(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!Kn(e[t],n[t]))return!1;return!0}function Ca(e,n,t,r,i,o){if(dr=o,Xe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Wi.current=e===null||e.memoizedState===null?Th:Vh,e=t(r,i),Il){o=0;do{if(Il=!1,Ol=0,25<=o)throw Error(s(301));o+=1,sn=rn=null,n.updateQueue=null,Wi.current=Lh,e=t(r,i)}while(Il)}if(Wi.current=Yi,n=rn!==null&&rn.next!==null,dr=0,sn=rn=Xe=null,Ki=!1,n)throw Error(s(300));return e}function Da(){var e=Ol!==0;return Ol=0,e}function ot(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sn===null?Xe.memoizedState=sn=e:sn=sn.next=e,sn}function _n(){if(rn===null){var e=Xe.alternate;e=e!==null?e.memoizedState:null}else e=rn.next;var n=sn===null?Xe.memoizedState:sn.next;if(n!==null)sn=n,rn=e;else{if(e===null)throw Error(s(310));rn=e,e={memoizedState:rn.memoizedState,baseState:rn.baseState,baseQueue:rn.baseQueue,queue:rn.queue,next:null},sn===null?Xe.memoizedState=sn=e:sn=sn.next=e}return sn}function Fl(e,n){return typeof n=="function"?n(e):n}function Aa(e){var n=_n(),t=n.queue;if(t===null)throw Error(s(311));t.lastRenderedReducer=e;var r=rn,i=r.baseQueue,o=t.pending;if(o!==null){if(i!==null){var c=i.next;i.next=o.next,o.next=c}r.baseQueue=i=o,t.pending=null}if(i!==null){o=i.next,r=r.baseState;var p=c=null,y=null,A=o;do{var _=A.lane;if((dr&_)===_)y!==null&&(y=y.next={lane:0,action:A.action,hasEagerState:A.hasEagerState,eagerState:A.eagerState,next:null}),r=A.hasEagerState?A.eagerState:e(r,A.action);else{var U={lane:_,action:A.action,hasEagerState:A.hasEagerState,eagerState:A.eagerState,next:null};y===null?(p=y=U,c=r):y=y.next=U,Xe.lanes|=_,hr|=_}A=A.next}while(A!==null&&A!==o);y===null?c=r:y.next=p,Kn(r,n.memoizedState)||(Sn=!0),n.memoizedState=r,n.baseState=c,n.baseQueue=y,t.lastRenderedState=r}if(e=t.interleaved,e!==null){i=e;do o=i.lane,Xe.lanes|=o,hr|=o,i=i.next;while(i!==e)}else i===null&&(t.lanes=0);return[n.memoizedState,t.dispatch]}function Ra(e){var n=_n(),t=n.queue;if(t===null)throw Error(s(311));t.lastRenderedReducer=e;var r=t.dispatch,i=t.pending,o=n.memoizedState;if(i!==null){t.pending=null;var c=i=i.next;do o=e(o,c.action),c=c.next;while(c!==i);Kn(o,n.memoizedState)||(Sn=!0),n.memoizedState=o,n.baseQueue===null&&(n.baseState=o),t.lastRenderedState=o}return[o,r]}function Zu(){}function Gu(e,n){var t=Xe,r=_n(),i=n(),o=!Kn(r.memoizedState,i);if(o&&(r.memoizedState=i,Sn=!0),r=r.queue,ja(ec.bind(null,t,r,e),[e]),r.getSnapshot!==n||o||sn!==null&&sn.memoizedState.tag&1){if(t.flags|=2048,_l(9,$u.bind(null,t,r,i,n),void 0,null),un===null)throw Error(s(349));(dr&30)!==0||qu(t,n,i)}return i}function qu(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=Xe.updateQueue,n===null?(n={lastEffect:null,stores:null},Xe.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function $u(e,n,t,r){n.value=t,n.getSnapshot=r,nc(n)&&tc(e)}function ec(e,n,t){return t(function(){nc(n)&&tc(e)})}function nc(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!Kn(e,t)}catch{return!0}}function tc(e){var n=mt(e,1);n!==null&&Zn(n,e,1,-1)}function rc(e){var n=ot();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Fl,lastRenderedState:e},n.queue=e,e=e.dispatch=jh.bind(null,Xe,e),[n.memoizedState,e]}function _l(e,n,t,r){return e={tag:e,create:n,destroy:t,deps:r,next:null},n=Xe.updateQueue,n===null?(n={lastEffect:null,stores:null},Xe.updateQueue=n,n.lastEffect=e.next=e):(t=n.lastEffect,t===null?n.lastEffect=e.next=e:(r=t.next,t.next=e,e.next=r,n.lastEffect=e)),e}function lc(){return _n().memoizedState}function Qi(e,n,t,r){var i=ot();Xe.flags|=e,i.memoizedState=_l(1|n,t,void 0,r===void 0?null:r)}function bi(e,n,t,r){var i=_n();r=r===void 0?null:r;var o=void 0;if(rn!==null){var c=rn.memoizedState;if(o=c.destroy,r!==null&&Pa(r,c.deps)){i.memoizedState=_l(n,t,o,r);return}}Xe.flags|=e,i.memoizedState=_l(1|n,t,o,r)}function ic(e,n){return Qi(8390656,8,e,n)}function ja(e,n){return bi(2048,8,e,n)}function oc(e,n){return bi(4,2,e,n)}function ac(e,n){return bi(4,4,e,n)}function sc(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function uc(e,n,t){return t=t!=null?t.concat([e]):null,bi(4,4,sc.bind(null,n,e),t)}function Ta(){}function cc(e,n){var t=_n();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&Pa(n,r[1])?r[0]:(t.memoizedState=[e,n],e)}function fc(e,n){var t=_n();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&Pa(n,r[1])?r[0]:(e=e(),t.memoizedState=[e,n],e)}function dc(e,n,t){return(dr&21)===0?(e.baseState&&(e.baseState=!1,Sn=!0),e.memoizedState=t):(Kn(t,n)||(t=Bs(),Xe.lanes|=t,hr|=t,e.baseState=!0),n)}function Ah(e,n){var t=Me;Me=t!==0&&4>t?t:4,e(!0);var r=Ea.transition;Ea.transition={};try{e(!1),n()}finally{Me=t,Ea.transition=r}}function hc(){return _n().memoizedState}function Rh(e,n,t){var r=Wt(e);if(t={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null},pc(e))mc(n,t);else if(t=Ku(e,n,t,r),t!==null){var i=wn();Zn(t,e,r,i),vc(t,n,r)}}function jh(e,n,t){var r=Wt(e),i={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null};if(pc(e))mc(n,i);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=n.lastRenderedReducer,o!==null))try{var c=n.lastRenderedState,p=o(c,t);if(i.hasEagerState=!0,i.eagerState=p,Kn(p,c)){var y=n.interleaved;y===null?(i.next=i,ya(n)):(i.next=y.next,y.next=i),n.interleaved=i;return}}catch{}finally{}t=Ku(e,n,i,r),t!==null&&(i=wn(),Zn(t,e,r,i),vc(t,n,r))}}function pc(e){var n=e.alternate;return e===Xe||n!==null&&n===Xe}function mc(e,n){Il=Ki=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function vc(e,n,t){if((t&4194240)!==0){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,Lo(e,t)}}var Yi={readContext:Fn,useCallback:mn,useContext:mn,useEffect:mn,useImperativeHandle:mn,useInsertionEffect:mn,useLayoutEffect:mn,useMemo:mn,useReducer:mn,useRef:mn,useState:mn,useDebugValue:mn,useDeferredValue:mn,useTransition:mn,useMutableSource:mn,useSyncExternalStore:mn,useId:mn,unstable_isNewReconciler:!1},Th={readContext:Fn,useCallback:function(e,n){return ot().memoizedState=[e,n===void 0?null:n],e},useContext:Fn,useEffect:ic,useImperativeHandle:function(e,n,t){return t=t!=null?t.concat([e]):null,Qi(4194308,4,sc.bind(null,n,e),t)},useLayoutEffect:function(e,n){return Qi(4194308,4,e,n)},useInsertionEffect:function(e,n){return Qi(4,2,e,n)},useMemo:function(e,n){var t=ot();return n=n===void 0?null:n,e=e(),t.memoizedState=[e,n],e},useReducer:function(e,n,t){var r=ot();return n=t!==void 0?t(n):n,r.memoizedState=r.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},r.queue=e,e=e.dispatch=Rh.bind(null,Xe,e),[r.memoizedState,e]},useRef:function(e){var n=ot();return e={current:e},n.memoizedState=e},useState:rc,useDebugValue:Ta,useDeferredValue:function(e){return ot().memoizedState=e},useTransition:function(){var e=rc(!1),n=e[0];return e=Ah.bind(null,e[1]),ot().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,t){var r=Xe,i=ot();if(Qe){if(t===void 0)throw Error(s(407));t=t()}else{if(t=n(),un===null)throw Error(s(349));(dr&30)!==0||qu(r,n,t)}i.memoizedState=t;var o={value:t,getSnapshot:n};return i.queue=o,ic(ec.bind(null,r,o,e),[e]),r.flags|=2048,_l(9,$u.bind(null,r,o,t,n),void 0,null),t},useId:function(){var e=ot(),n=un.identifierPrefix;if(Qe){var t=pt,r=ht;t=(r&~(1<<32-je(r)-1)).toString(32)+t,n=":"+n+"R"+t,t=Ol++,0<t&&(n+="H"+t.toString(32)),n+=":"}else t=Dh++,n=":"+n+"r"+t.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},Vh={readContext:Fn,useCallback:cc,useContext:Fn,useEffect:ja,useImperativeHandle:uc,useInsertionEffect:oc,useLayoutEffect:ac,useMemo:fc,useReducer:Aa,useRef:lc,useState:function(){return Aa(Fl)},useDebugValue:Ta,useDeferredValue:function(e){var n=_n();return dc(n,rn.memoizedState,e)},useTransition:function(){var e=Aa(Fl)[0],n=_n().memoizedState;return[e,n]},useMutableSource:Zu,useSyncExternalStore:Gu,useId:hc,unstable_isNewReconciler:!1},Lh={readContext:Fn,useCallback:cc,useContext:Fn,useEffect:ja,useImperativeHandle:uc,useInsertionEffect:oc,useLayoutEffect:ac,useMemo:fc,useReducer:Ra,useRef:lc,useState:function(){return Ra(Fl)},useDebugValue:Ta,useDeferredValue:function(e){var n=_n();return rn===null?n.memoizedState=e:dc(n,rn.memoizedState,e)},useTransition:function(){var e=Ra(Fl)[0],n=_n().memoizedState;return[e,n]},useMutableSource:Zu,useSyncExternalStore:Gu,useId:hc,unstable_isNewReconciler:!1};function bn(e,n){if(e&&e.defaultProps){n=b({},n),e=e.defaultProps;for(var t in e)n[t]===void 0&&(n[t]=e[t]);return n}return n}function Va(e,n,t,r){n=e.memoizedState,t=t(r,n),t=t==null?n:b({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var Xi={isMounted:function(e){return(e=e._reactInternals)?G(e)===e:!1},enqueueSetState:function(e,n,t){e=e._reactInternals;var r=wn(),i=Wt(e),o=vt(r,i);o.payload=n,t!=null&&(o.callback=t),n=Ut(e,o,i),n!==null&&(Zn(n,e,i,r),Ji(n,e,i))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var r=wn(),i=Wt(e),o=vt(r,i);o.tag=1,o.payload=n,t!=null&&(o.callback=t),n=Ut(e,o,i),n!==null&&(Zn(n,e,i,r),Ji(n,e,i))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=wn(),r=Wt(e),i=vt(t,r);i.tag=2,n!=null&&(i.callback=n),n=Ut(e,i,r),n!==null&&(Zn(n,e,r,t),Ji(n,e,r))}};function gc(e,n,t,r,i,o,c){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,c):n.prototype&&n.prototype.isPureReactComponent?!Pl(t,r)||!Pl(i,o):!0}function yc(e,n,t){var r=!1,i=Ot,o=n.contextType;return typeof o=="object"&&o!==null?o=Fn(o):(i=xn(n)?ar:pn.current,r=n.contextTypes,o=(r=r!=null)?_r(e,i):Ot),n=new n(t,o),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Xi,e.stateNode=n,n._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=o),n}function Nc(e,n,t,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,r),n.state!==e&&Xi.enqueueReplaceState(n,n.state,null)}function La(e,n,t,r){var i=e.stateNode;i.props=t,i.state=e.memoizedState,i.refs={},Na(e);var o=n.contextType;typeof o=="object"&&o!==null?i.context=Fn(o):(o=xn(n)?ar:pn.current,i.context=_r(e,o)),i.state=e.memoizedState,o=n.getDerivedStateFromProps,typeof o=="function"&&(Va(e,n,o,t),i.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(n=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),n!==i.state&&Xi.enqueueReplaceState(i,i.state,null),Bi(e,t,i,r),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308)}function br(e,n){try{var t="",r=n;do t+=me(r),r=r.return;while(r);var i=t}catch(o){i=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:n,stack:i,digest:null}}function Ma(e,n,t){return{value:e,source:null,stack:t??null,digest:n??null}}function za(e,n){try{console.error(n.value)}catch(t){setTimeout(function(){throw t})}}var Mh=typeof WeakMap=="function"?WeakMap:Map;function wc(e,n,t){t=vt(-1,t),t.tag=3,t.payload={element:null};var r=n.value;return t.callback=function(){to||(to=!0,Za=r),za(e,n)},t}function kc(e,n,t){t=vt(-1,t),t.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var i=n.value;t.payload=function(){return r(i)},t.callback=function(){za(e,n)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(t.callback=function(){za(e,n),typeof r!="function"&&(Bt===null?Bt=new Set([this]):Bt.add(this));var c=n.stack;this.componentDidCatch(n.value,{componentStack:c!==null?c:""})}),t}function xc(e,n,t){var r=e.pingCache;if(r===null){r=e.pingCache=new Mh;var i=new Set;r.set(n,i)}else i=r.get(n),i===void 0&&(i=new Set,r.set(n,i));i.has(t)||(i.add(t),e=Yh.bind(null,e,n,t),n.then(e,e))}function Sc(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function Ec(e,n,t,r,i){return(e.mode&1)===0?(e===n?e.flags|=65536:(e.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(n=vt(-1,1),n.tag=2,Ut(t,n,1))),t.lanes|=1),e):(e.flags|=65536,e.lanes=i,e)}var zh=q.ReactCurrentOwner,Sn=!1;function Nn(e,n,t,r){n.child=e===null?Wu(n,null,t,r):Hr(n,e.child,t,r)}function Pc(e,n,t,r,i){t=t.render;var o=n.ref;return Kr(n,i),r=Ca(e,n,t,r,o,i),t=Da(),e!==null&&!Sn?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~i,gt(e,n,i)):(Qe&&t&&ua(n),n.flags|=1,Nn(e,n,r,i),n.child)}function Cc(e,n,t,r,i){if(e===null){var o=t.type;return typeof o=="function"&&!rs(o)&&o.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(n.tag=15,n.type=o,Dc(e,n,o,r,i)):(e=so(t.type,null,r,n,n.mode,i),e.ref=n.ref,e.return=n,n.child=e)}if(o=e.child,(e.lanes&i)===0){var c=o.memoizedProps;if(t=t.compare,t=t!==null?t:Pl,t(c,r)&&e.ref===n.ref)return gt(e,n,i)}return n.flags|=1,e=Qt(o,r),e.ref=n.ref,e.return=n,n.child=e}function Dc(e,n,t,r,i){if(e!==null){var o=e.memoizedProps;if(Pl(o,r)&&e.ref===n.ref)if(Sn=!1,n.pendingProps=r=o,(e.lanes&i)!==0)(e.flags&131072)!==0&&(Sn=!0);else return n.lanes=e.lanes,gt(e,n,i)}return Ia(e,n,t,r,i)}function Ac(e,n,t){var r=n.pendingProps,i=r.children,o=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},Be(Xr,Vn),Vn|=t;else{if((t&1073741824)===0)return e=o!==null?o.baseLanes|t:t,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,Be(Xr,Vn),Vn|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=o!==null?o.baseLanes:t,Be(Xr,Vn),Vn|=r}else o!==null?(r=o.baseLanes|t,n.memoizedState=null):r=t,Be(Xr,Vn),Vn|=r;return Nn(e,n,i,t),n.child}function Rc(e,n){var t=n.ref;(e===null&&t!==null||e!==null&&e.ref!==t)&&(n.flags|=512,n.flags|=2097152)}function Ia(e,n,t,r,i){var o=xn(t)?ar:pn.current;return o=_r(n,o),Kr(n,i),t=Ca(e,n,t,r,o,i),r=Da(),e!==null&&!Sn?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~i,gt(e,n,i)):(Qe&&r&&ua(n),n.flags|=1,Nn(e,n,t,i),n.child)}function jc(e,n,t,r,i){if(xn(t)){var o=!0;Li(n)}else o=!1;if(Kr(n,i),n.stateNode===null)Gi(e,n),yc(n,t,r),La(n,t,r,i),r=!0;else if(e===null){var c=n.stateNode,p=n.memoizedProps;c.props=p;var y=c.context,A=t.contextType;typeof A=="object"&&A!==null?A=Fn(A):(A=xn(t)?ar:pn.current,A=_r(n,A));var _=t.getDerivedStateFromProps,U=typeof _=="function"||typeof c.getSnapshotBeforeUpdate=="function";U||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(p!==r||y!==A)&&Nc(n,c,r,A),_t=!1;var F=n.memoizedState;c.state=F,Bi(n,r,c,i),y=n.memoizedState,p!==r||F!==y||kn.current||_t?(typeof _=="function"&&(Va(n,t,_,r),y=n.memoizedState),(p=_t||gc(n,t,p,r,F,y,A))?(U||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=y),c.props=r,c.state=y,c.context=A,r=p):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{c=n.stateNode,Qu(e,n),p=n.memoizedProps,A=n.type===n.elementType?p:bn(n.type,p),c.props=A,U=n.pendingProps,F=c.context,y=t.contextType,typeof y=="object"&&y!==null?y=Fn(y):(y=xn(t)?ar:pn.current,y=_r(n,y));var Y=t.getDerivedStateFromProps;(_=typeof Y=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(p!==U||F!==y)&&Nc(n,c,r,y),_t=!1,F=n.memoizedState,c.state=F,Bi(n,r,c,i);var ee=n.memoizedState;p!==U||F!==ee||kn.current||_t?(typeof Y=="function"&&(Va(n,t,Y,r),ee=n.memoizedState),(A=_t||gc(n,t,A,r,F,ee,y)||!1)?(_||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,ee,y),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,ee,y)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||p===e.memoizedProps&&F===e.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||p===e.memoizedProps&&F===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=ee),c.props=r,c.state=ee,c.context=y,r=A):(typeof c.componentDidUpdate!="function"||p===e.memoizedProps&&F===e.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||p===e.memoizedProps&&F===e.memoizedState||(n.flags|=1024),r=!1)}return Oa(e,n,t,r,o,i)}function Oa(e,n,t,r,i,o){Rc(e,n);var c=(n.flags&128)!==0;if(!r&&!c)return i&&zu(n,t,!1),gt(e,n,o);r=n.stateNode,zh.current=n;var p=c&&typeof t.getDerivedStateFromError!="function"?null:r.render();return n.flags|=1,e!==null&&c?(n.child=Hr(n,e.child,null,o),n.child=Hr(n,null,p,o)):Nn(e,n,p,o),n.memoizedState=r.state,i&&zu(n,t,!0),n.child}function Tc(e){var n=e.stateNode;n.pendingContext?Lu(e,n.pendingContext,n.pendingContext!==n.context):n.context&&Lu(e,n.context,!1),wa(e,n.containerInfo)}function Vc(e,n,t,r,i){return Br(),ha(i),n.flags|=256,Nn(e,n,t,r),n.child}var Fa={dehydrated:null,treeContext:null,retryLane:0};function _a(e){return{baseLanes:e,cachePool:null,transitions:null}}function Lc(e,n,t){var r=n.pendingProps,i=Ye.current,o=!1,c=(n.flags&128)!==0,p;if((p=c)||(p=e!==null&&e.memoizedState===null?!1:(i&2)!==0),p?(o=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),Be(Ye,i&1),e===null)return da(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((n.mode&1)===0?n.lanes=1:e.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(c=r.children,e=r.fallback,o?(r=n.mode,o=n.child,c={mode:"hidden",children:c},(r&1)===0&&o!==null?(o.childLanes=0,o.pendingProps=c):o=uo(c,r,0,null),e=gr(e,r,t,null),o.return=n,e.return=n,o.sibling=e,n.child=o,n.child.memoizedState=_a(t),n.memoizedState=Fa,e):Ua(n,c));if(i=e.memoizedState,i!==null&&(p=i.dehydrated,p!==null))return Ih(e,n,c,r,p,i,t);if(o){o=r.fallback,c=n.mode,i=e.child,p=i.sibling;var y={mode:"hidden",children:r.children};return(c&1)===0&&n.child!==i?(r=n.child,r.childLanes=0,r.pendingProps=y,n.deletions=null):(r=Qt(i,y),r.subtreeFlags=i.subtreeFlags&14680064),p!==null?o=Qt(p,o):(o=gr(o,c,t,null),o.flags|=2),o.return=n,r.return=n,r.sibling=o,n.child=r,r=o,o=n.child,c=e.child.memoizedState,c=c===null?_a(t):{baseLanes:c.baseLanes|t,cachePool:null,transitions:c.transitions},o.memoizedState=c,o.childLanes=e.childLanes&~t,n.memoizedState=Fa,r}return o=e.child,e=o.sibling,r=Qt(o,{mode:"visible",children:r.children}),(n.mode&1)===0&&(r.lanes=t),r.return=n,r.sibling=null,e!==null&&(t=n.deletions,t===null?(n.deletions=[e],n.flags|=16):t.push(e)),n.child=r,n.memoizedState=null,r}function Ua(e,n){return n=uo({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function Zi(e,n,t,r){return r!==null&&ha(r),Hr(n,e.child,null,t),e=Ua(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Ih(e,n,t,r,i,o,c){if(t)return n.flags&256?(n.flags&=-257,r=Ma(Error(s(422))),Zi(e,n,c,r)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(o=r.fallback,i=n.mode,r=uo({mode:"visible",children:r.children},i,0,null),o=gr(o,i,c,null),o.flags|=2,r.return=n,o.return=n,r.sibling=o,n.child=r,(n.mode&1)!==0&&Hr(n,e.child,null,c),n.child.memoizedState=_a(c),n.memoizedState=Fa,o);if((n.mode&1)===0)return Zi(e,n,c,null);if(i.data==="$!"){if(r=i.nextSibling&&i.nextSibling.dataset,r)var p=r.dgst;return r=p,o=Error(s(419)),r=Ma(o,r,void 0),Zi(e,n,c,r)}if(p=(c&e.childLanes)!==0,Sn||p){if(r=un,r!==null){switch(c&-c){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=(i&(r.suspendedLanes|c))!==0?0:i,i!==0&&i!==o.retryLane&&(o.retryLane=i,mt(e,i),Zn(r,e,i,-1))}return ts(),r=Ma(Error(s(421))),Zi(e,n,c,r)}return i.data==="$?"?(n.flags|=128,n.child=e.child,n=Xh.bind(null,e),i._reactRetry=n,null):(e=o.treeContext,Tn=zt(i.nextSibling),jn=n,Qe=!0,Qn=null,e!==null&&(In[On++]=ht,In[On++]=pt,In[On++]=sr,ht=e.id,pt=e.overflow,sr=n),n=Ua(n,r.children),n.flags|=4096,n)}function Mc(e,n,t){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),ga(e.return,n,t)}function Ja(e,n,t,r,i){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:t,tailMode:i}:(o.isBackwards=n,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=t,o.tailMode=i)}function zc(e,n,t){var r=n.pendingProps,i=r.revealOrder,o=r.tail;if(Nn(e,n,r.children,t),r=Ye.current,(r&2)!==0)r=r&1|2,n.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Mc(e,t,n);else if(e.tag===19)Mc(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(Be(Ye,r),(n.mode&1)===0)n.memoizedState=null;else switch(i){case"forwards":for(t=n.child,i=null;t!==null;)e=t.alternate,e!==null&&Hi(e)===null&&(i=t),t=t.sibling;t=i,t===null?(i=n.child,n.child=null):(i=t.sibling,t.sibling=null),Ja(n,!1,i,t,o);break;case"backwards":for(t=null,i=n.child,n.child=null;i!==null;){if(e=i.alternate,e!==null&&Hi(e)===null){n.child=i;break}e=i.sibling,i.sibling=t,t=i,i=e}Ja(n,!0,t,null,o);break;case"together":Ja(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Gi(e,n){(n.mode&1)===0&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function gt(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),hr|=n.lanes,(t&n.childLanes)===0)return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,t=Qt(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=Qt(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function Oh(e,n,t){switch(n.tag){case 3:Tc(n),Br();break;case 5:Xu(n);break;case 1:xn(n.type)&&Li(n);break;case 4:wa(n,n.stateNode.containerInfo);break;case 10:var r=n.type._context,i=n.memoizedProps.value;Be(_i,r._currentValue),r._currentValue=i;break;case 13:if(r=n.memoizedState,r!==null)return r.dehydrated!==null?(Be(Ye,Ye.current&1),n.flags|=128,null):(t&n.child.childLanes)!==0?Lc(e,n,t):(Be(Ye,Ye.current&1),e=gt(e,n,t),e!==null?e.sibling:null);Be(Ye,Ye.current&1);break;case 19:if(r=(t&n.childLanes)!==0,(e.flags&128)!==0){if(r)return zc(e,n,t);n.flags|=128}if(i=n.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Be(Ye,Ye.current),r)break;return null;case 22:case 23:return n.lanes=0,Ac(e,n,t)}return gt(e,n,t)}var Ic,Ba,Oc,Fc;Ic=function(e,n){for(var t=n.child;t!==null;){if(t.tag===5||t.tag===6)e.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return;t=t.return}t.sibling.return=t.return,t=t.sibling}},Ba=function(){},Oc=function(e,n,t,r){var i=e.memoizedProps;if(i!==r){e=n.stateNode,fr(it.current);var o=null;switch(t){case"input":i=Er(e,i),r=Er(e,r),o=[];break;case"select":i=b({},i,{value:void 0}),r=b({},r,{value:void 0}),o=[];break;case"textarea":i=ol(e,i),r=ol(e,r),o=[];break;default:typeof i.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=ji)}Cr(t,r);var c;t=null;for(A in i)if(!r.hasOwnProperty(A)&&i.hasOwnProperty(A)&&i[A]!=null)if(A==="style"){var p=i[A];for(c in p)p.hasOwnProperty(c)&&(t||(t={}),t[c]="")}else A!=="dangerouslySetInnerHTML"&&A!=="children"&&A!=="suppressContentEditableWarning"&&A!=="suppressHydrationWarning"&&A!=="autoFocus"&&(f.hasOwnProperty(A)?o||(o=[]):(o=o||[]).push(A,null));for(A in r){var y=r[A];if(p=i!=null?i[A]:void 0,r.hasOwnProperty(A)&&y!==p&&(y!=null||p!=null))if(A==="style")if(p){for(c in p)!p.hasOwnProperty(c)||y&&y.hasOwnProperty(c)||(t||(t={}),t[c]="");for(c in y)y.hasOwnProperty(c)&&p[c]!==y[c]&&(t||(t={}),t[c]=y[c])}else t||(o||(o=[]),o.push(A,t)),t=y;else A==="dangerouslySetInnerHTML"?(y=y?y.__html:void 0,p=p?p.__html:void 0,y!=null&&p!==y&&(o=o||[]).push(A,y)):A==="children"?typeof y!="string"&&typeof y!="number"||(o=o||[]).push(A,""+y):A!=="suppressContentEditableWarning"&&A!=="suppressHydrationWarning"&&(f.hasOwnProperty(A)?(y!=null&&A==="onScroll"&&We("scroll",e),o||p===y||(o=[])):(o=o||[]).push(A,y))}t&&(o=o||[]).push("style",t);var A=o;(n.updateQueue=A)&&(n.flags|=4)}},Fc=function(e,n,t,r){t!==r&&(n.flags|=4)};function Ul(e,n){if(!Qe)switch(e.tailMode){case"hidden":n=e.tail;for(var t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function vn(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,r=0;if(n)for(var i=e.child;i!==null;)t|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)t|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=t,n}function Fh(e,n,t){var r=n.pendingProps;switch(ca(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return vn(n),null;case 1:return xn(n.type)&&Vi(),vn(n),null;case 3:return r=n.stateNode,Qr(),Ke(kn),Ke(pn),Sa(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Oi(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Qn!==null&&($a(Qn),Qn=null))),Ba(e,n),vn(n),null;case 5:ka(n);var i=fr(zl.current);if(t=n.type,e!==null&&n.stateNode!=null)Oc(e,n,t,r,i),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!r){if(n.stateNode===null)throw Error(s(166));return vn(n),null}if(e=fr(it.current),Oi(n)){r=n.stateNode,t=n.type;var o=n.memoizedProps;switch(r[lt]=n,r[jl]=o,e=(n.mode&1)!==0,t){case"dialog":We("cancel",r),We("close",r);break;case"iframe":case"object":case"embed":We("load",r);break;case"video":case"audio":for(i=0;i<Dl.length;i++)We(Dl[i],r);break;case"source":We("error",r);break;case"img":case"image":case"link":We("error",r),We("load",r);break;case"details":We("toggle",r);break;case"input":ii(r,o),We("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!o.multiple},We("invalid",r);break;case"textarea":ai(r,o),We("invalid",r)}Cr(t,o),i=null;for(var c in o)if(o.hasOwnProperty(c)){var p=o[c];c==="children"?typeof p=="string"?r.textContent!==p&&(o.suppressHydrationWarning!==!0&&Ri(r.textContent,p,e),i=["children",p]):typeof p=="number"&&r.textContent!==""+p&&(o.suppressHydrationWarning!==!0&&Ri(r.textContent,p,e),i=["children",""+p]):f.hasOwnProperty(c)&&p!=null&&c==="onScroll"&&We("scroll",r)}switch(t){case"input":Sr(r),oi(r,o,!0);break;case"textarea":Sr(r),Et(r);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(r.onclick=ji)}r=i,n.updateQueue=r,r!==null&&(n.flags|=4)}else{c=i.nodeType===9?i:i.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=al(t)),e==="http://www.w3.org/1999/xhtml"?t==="script"?(e=c.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=c.createElement(t,{is:r.is}):(e=c.createElement(t),t==="select"&&(c=e,r.multiple?c.multiple=!0:r.size&&(c.size=r.size))):e=c.createElementNS(e,t),e[lt]=n,e[jl]=r,Ic(e,n,!1,!1),n.stateNode=e;e:{switch(c=ul(t,r),t){case"dialog":We("cancel",e),We("close",e),i=r;break;case"iframe":case"object":case"embed":We("load",e),i=r;break;case"video":case"audio":for(i=0;i<Dl.length;i++)We(Dl[i],e);i=r;break;case"source":We("error",e),i=r;break;case"img":case"image":case"link":We("error",e),We("load",e),i=r;break;case"details":We("toggle",e),i=r;break;case"input":ii(e,r),i=Er(e,r),We("invalid",e);break;case"option":i=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},i=b({},r,{value:void 0}),We("invalid",e);break;case"textarea":ai(e,r),i=ol(e,r),We("invalid",e);break;default:i=r}Cr(t,i),p=i;for(o in p)if(p.hasOwnProperty(o)){var y=p[o];o==="style"?sl(e,y):o==="dangerouslySetInnerHTML"?(y=y?y.__html:void 0,y!=null&&zn(e,y)):o==="children"?typeof y=="string"?(t!=="textarea"||y!=="")&&Pt(e,y):typeof y=="number"&&Pt(e,""+y):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(f.hasOwnProperty(o)?y!=null&&o==="onScroll"&&We("scroll",e):y!=null&&Q(e,o,y,c))}switch(t){case"input":Sr(e),oi(e,r,!1);break;case"textarea":Sr(e),Et(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Pe(r.value));break;case"select":e.multiple=!!r.multiple,o=r.value,o!=null?St(e,!!r.multiple,o,!1):r.defaultValue!=null&&St(e,!!r.multiple,r.defaultValue,!0);break;default:typeof i.onClick=="function"&&(e.onclick=ji)}switch(t){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return vn(n),null;case 6:if(e&&n.stateNode!=null)Fc(e,n,e.memoizedProps,r);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=fr(zl.current),fr(it.current),Oi(n)){if(r=n.stateNode,t=n.memoizedProps,r[lt]=n,(o=r.nodeValue!==t)&&(e=jn,e!==null))switch(e.tag){case 3:Ri(r.nodeValue,t,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Ri(r.nodeValue,t,(e.mode&1)!==0)}o&&(n.flags|=4)}else r=(t.nodeType===9?t:t.ownerDocument).createTextNode(r),r[lt]=n,n.stateNode=r}return vn(n),null;case 13:if(Ke(Ye),r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(Qe&&Tn!==null&&(n.mode&1)!==0&&(n.flags&128)===0)Ju(),Br(),n.flags|=98560,o=!1;else if(o=Oi(n),r!==null&&r.dehydrated!==null){if(e===null){if(!o)throw Error(s(318));if(o=n.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(s(317));o[lt]=n}else Br(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;vn(n),o=!1}else Qn!==null&&($a(Qn),Qn=null),o=!0;if(!o)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=t,n):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(n.child.flags|=8192,(n.mode&1)!==0&&(e===null||(Ye.current&1)!==0?ln===0&&(ln=3):ts())),n.updateQueue!==null&&(n.flags|=4),vn(n),null);case 4:return Qr(),Ba(e,n),e===null&&Al(n.stateNode.containerInfo),vn(n),null;case 10:return va(n.type._context),vn(n),null;case 17:return xn(n.type)&&Vi(),vn(n),null;case 19:if(Ke(Ye),o=n.memoizedState,o===null)return vn(n),null;if(r=(n.flags&128)!==0,c=o.rendering,c===null)if(r)Ul(o,!1);else{if(ln!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(c=Hi(e),c!==null){for(n.flags|=128,Ul(o,!1),r=c.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),n.subtreeFlags=0,r=t,t=n.child;t!==null;)o=t,e=r,o.flags&=14680066,c=o.alternate,c===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=c.childLanes,o.lanes=c.lanes,o.child=c.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=c.memoizedProps,o.memoizedState=c.memoizedState,o.updateQueue=c.updateQueue,o.type=c.type,e=c.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t=t.sibling;return Be(Ye,Ye.current&1|2),n.child}e=e.sibling}o.tail!==null&&Re()>Zr&&(n.flags|=128,r=!0,Ul(o,!1),n.lanes=4194304)}else{if(!r)if(e=Hi(c),e!==null){if(n.flags|=128,r=!0,t=e.updateQueue,t!==null&&(n.updateQueue=t,n.flags|=4),Ul(o,!0),o.tail===null&&o.tailMode==="hidden"&&!c.alternate&&!Qe)return vn(n),null}else 2*Re()-o.renderingStartTime>Zr&&t!==1073741824&&(n.flags|=128,r=!0,Ul(o,!1),n.lanes=4194304);o.isBackwards?(c.sibling=n.child,n.child=c):(t=o.last,t!==null?t.sibling=c:n.child=c,o.last=c)}return o.tail!==null?(n=o.tail,o.rendering=n,o.tail=n.sibling,o.renderingStartTime=Re(),n.sibling=null,t=Ye.current,Be(Ye,r?t&1|2:t&1),n):(vn(n),null);case 22:case 23:return ns(),r=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(n.flags|=8192),r&&(n.mode&1)!==0?(Vn&1073741824)!==0&&(vn(n),n.subtreeFlags&6&&(n.flags|=8192)):vn(n),null;case 24:return null;case 25:return null}throw Error(s(156,n.tag))}function _h(e,n){switch(ca(n),n.tag){case 1:return xn(n.type)&&Vi(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Qr(),Ke(kn),Ke(pn),Sa(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 5:return ka(n),null;case 13:if(Ke(Ye),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Br()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Ke(Ye),null;case 4:return Qr(),null;case 10:return va(n.type._context),null;case 22:case 23:return ns(),null;case 24:return null;default:return null}}var qi=!1,gn=!1,Uh=typeof WeakSet=="function"?WeakSet:Set,Z=null;function Yr(e,n){var t=e.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(r){Ze(e,n,r)}else t.current=null}function Ha(e,n,t){try{t()}catch(r){Ze(e,n,r)}}var _c=!1;function Jh(e,n){if(na=yi,e=gu(),bo(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var r=t.getSelection&&t.getSelection();if(r&&r.rangeCount!==0){t=r.anchorNode;var i=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{t.nodeType,o.nodeType}catch{t=null;break e}var c=0,p=-1,y=-1,A=0,_=0,U=e,F=null;n:for(;;){for(var Y;U!==t||i!==0&&U.nodeType!==3||(p=c+i),U!==o||r!==0&&U.nodeType!==3||(y=c+r),U.nodeType===3&&(c+=U.nodeValue.length),(Y=U.firstChild)!==null;)F=U,U=Y;for(;;){if(U===e)break n;if(F===t&&++A===i&&(p=c),F===o&&++_===r&&(y=c),(Y=U.nextSibling)!==null)break;U=F,F=U.parentNode}U=Y}t=p===-1||y===-1?null:{start:p,end:y}}else t=null}t=t||{start:0,end:0}}else t=null;for(ta={focusedElem:e,selectionRange:t},yi=!1,Z=n;Z!==null;)if(n=Z,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,Z=e;else for(;Z!==null;){n=Z;try{var ee=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(ee!==null){var te=ee.memoizedProps,Ge=ee.memoizedState,E=n.stateNode,N=E.getSnapshotBeforeUpdate(n.elementType===n.type?te:bn(n.type,te),Ge);E.__reactInternalSnapshotBeforeUpdate=N}break;case 3:var C=n.stateNode.containerInfo;C.nodeType===1?C.textContent="":C.nodeType===9&&C.documentElement&&C.removeChild(C.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(s(163))}}catch(B){Ze(n,n.return,B)}if(e=n.sibling,e!==null){e.return=n.return,Z=e;break}Z=n.return}return ee=_c,_c=!1,ee}function Jl(e,n,t){var r=n.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var i=r=r.next;do{if((i.tag&e)===e){var o=i.destroy;i.destroy=void 0,o!==void 0&&Ha(n,t,o)}i=i.next}while(i!==r)}}function $i(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var t=n=n.next;do{if((t.tag&e)===e){var r=t.create;t.destroy=r()}t=t.next}while(t!==n)}}function Wa(e){var n=e.ref;if(n!==null){var t=e.stateNode;switch(e.tag){case 5:e=t;break;default:e=t}typeof n=="function"?n(e):n.current=e}}function Uc(e){var n=e.alternate;n!==null&&(e.alternate=null,Uc(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[lt],delete n[jl],delete n[oa],delete n[Sh],delete n[Eh])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Jc(e){return e.tag===5||e.tag===3||e.tag===4}function Bc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Jc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ka(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.nodeType===8?t.parentNode.insertBefore(e,n):t.insertBefore(e,n):(t.nodeType===8?(n=t.parentNode,n.insertBefore(e,t)):(n=t,n.appendChild(e)),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=ji));else if(r!==4&&(e=e.child,e!==null))for(Ka(e,n,t),e=e.sibling;e!==null;)Ka(e,n,t),e=e.sibling}function Qa(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.insertBefore(e,n):t.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Qa(e,n,t),e=e.sibling;e!==null;)Qa(e,n,t),e=e.sibling}var dn=null,Yn=!1;function Jt(e,n,t){for(t=t.child;t!==null;)Hc(e,n,t),t=t.sibling}function Hc(e,n,t){if(fn&&typeof fn.onCommitFiberUnmount=="function")try{fn.onCommitFiberUnmount(Fe,t)}catch{}switch(t.tag){case 5:gn||Yr(t,n);case 6:var r=dn,i=Yn;dn=null,Jt(e,n,t),dn=r,Yn=i,dn!==null&&(Yn?(e=dn,t=t.stateNode,e.nodeType===8?e.parentNode.removeChild(t):e.removeChild(t)):dn.removeChild(t.stateNode));break;case 18:dn!==null&&(Yn?(e=dn,t=t.stateNode,e.nodeType===8?ia(e.parentNode,t):e.nodeType===1&&ia(e,t),Nl(e)):ia(dn,t.stateNode));break;case 4:r=dn,i=Yn,dn=t.stateNode.containerInfo,Yn=!0,Jt(e,n,t),dn=r,Yn=i;break;case 0:case 11:case 14:case 15:if(!gn&&(r=t.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var o=i,c=o.destroy;o=o.tag,c!==void 0&&((o&2)!==0||(o&4)!==0)&&Ha(t,n,c),i=i.next}while(i!==r)}Jt(e,n,t);break;case 1:if(!gn&&(Yr(t,n),r=t.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=t.memoizedProps,r.state=t.memoizedState,r.componentWillUnmount()}catch(p){Ze(t,n,p)}Jt(e,n,t);break;case 21:Jt(e,n,t);break;case 22:t.mode&1?(gn=(r=gn)||t.memoizedState!==null,Jt(e,n,t),gn=r):Jt(e,n,t);break;default:Jt(e,n,t)}}function Wc(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var t=e.stateNode;t===null&&(t=e.stateNode=new Uh),n.forEach(function(r){var i=Zh.bind(null,e,r);t.has(r)||(t.add(r),r.then(i,i))})}}function Xn(e,n){var t=n.deletions;if(t!==null)for(var r=0;r<t.length;r++){var i=t[r];try{var o=e,c=n,p=c;e:for(;p!==null;){switch(p.tag){case 5:dn=p.stateNode,Yn=!1;break e;case 3:dn=p.stateNode.containerInfo,Yn=!0;break e;case 4:dn=p.stateNode.containerInfo,Yn=!0;break e}p=p.return}if(dn===null)throw Error(s(160));Hc(o,c,i),dn=null,Yn=!1;var y=i.alternate;y!==null&&(y.return=null),i.return=null}catch(A){Ze(i,n,A)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Kc(n,e),n=n.sibling}function Kc(e,n){var t=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Xn(n,e),at(e),r&4){try{Jl(3,e,e.return),$i(3,e)}catch(te){Ze(e,e.return,te)}try{Jl(5,e,e.return)}catch(te){Ze(e,e.return,te)}}break;case 1:Xn(n,e),at(e),r&512&&t!==null&&Yr(t,t.return);break;case 5:if(Xn(n,e),at(e),r&512&&t!==null&&Yr(t,t.return),e.flags&32){var i=e.stateNode;try{Pt(i,"")}catch(te){Ze(e,e.return,te)}}if(r&4&&(i=e.stateNode,i!=null)){var o=e.memoizedProps,c=t!==null?t.memoizedProps:o,p=e.type,y=e.updateQueue;if(e.updateQueue=null,y!==null)try{p==="input"&&o.type==="radio"&&o.name!=null&&qn(i,o),ul(p,c);var A=ul(p,o);for(c=0;c<y.length;c+=2){var _=y[c],U=y[c+1];_==="style"?sl(i,U):_==="dangerouslySetInnerHTML"?zn(i,U):_==="children"?Pt(i,U):Q(i,_,U,A)}switch(p){case"input":il(i,o);break;case"textarea":$n(i,o);break;case"select":var F=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!o.multiple;var Y=o.value;Y!=null?St(i,!!o.multiple,Y,!1):F!==!!o.multiple&&(o.defaultValue!=null?St(i,!!o.multiple,o.defaultValue,!0):St(i,!!o.multiple,o.multiple?[]:"",!1))}i[jl]=o}catch(te){Ze(e,e.return,te)}}break;case 6:if(Xn(n,e),at(e),r&4){if(e.stateNode===null)throw Error(s(162));i=e.stateNode,o=e.memoizedProps;try{i.nodeValue=o}catch(te){Ze(e,e.return,te)}}break;case 3:if(Xn(n,e),at(e),r&4&&t!==null&&t.memoizedState.isDehydrated)try{Nl(n.containerInfo)}catch(te){Ze(e,e.return,te)}break;case 4:Xn(n,e),at(e);break;case 13:Xn(n,e),at(e),i=e.child,i.flags&8192&&(o=i.memoizedState!==null,i.stateNode.isHidden=o,!o||i.alternate!==null&&i.alternate.memoizedState!==null||(Xa=Re())),r&4&&Wc(e);break;case 22:if(_=t!==null&&t.memoizedState!==null,e.mode&1?(gn=(A=gn)||_,Xn(n,e),gn=A):Xn(n,e),at(e),r&8192){if(A=e.memoizedState!==null,(e.stateNode.isHidden=A)&&!_&&(e.mode&1)!==0)for(Z=e,_=e.child;_!==null;){for(U=Z=_;Z!==null;){switch(F=Z,Y=F.child,F.tag){case 0:case 11:case 14:case 15:Jl(4,F,F.return);break;case 1:Yr(F,F.return);var ee=F.stateNode;if(typeof ee.componentWillUnmount=="function"){r=F,t=F.return;try{n=r,ee.props=n.memoizedProps,ee.state=n.memoizedState,ee.componentWillUnmount()}catch(te){Ze(r,t,te)}}break;case 5:Yr(F,F.return);break;case 22:if(F.memoizedState!==null){Yc(U);continue}}Y!==null?(Y.return=F,Z=Y):Yc(U)}_=_.sibling}e:for(_=null,U=e;;){if(U.tag===5){if(_===null){_=U;try{i=U.stateNode,A?(o=i.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(p=U.stateNode,y=U.memoizedProps.style,c=y!=null&&y.hasOwnProperty("display")?y.display:null,p.style.display=Hn("display",c))}catch(te){Ze(e,e.return,te)}}}else if(U.tag===6){if(_===null)try{U.stateNode.nodeValue=A?"":U.memoizedProps}catch(te){Ze(e,e.return,te)}}else if((U.tag!==22&&U.tag!==23||U.memoizedState===null||U===e)&&U.child!==null){U.child.return=U,U=U.child;continue}if(U===e)break e;for(;U.sibling===null;){if(U.return===null||U.return===e)break e;_===U&&(_=null),U=U.return}_===U&&(_=null),U.sibling.return=U.return,U=U.sibling}}break;case 19:Xn(n,e),at(e),r&4&&Wc(e);break;case 21:break;default:Xn(n,e),at(e)}}function at(e){var n=e.flags;if(n&2){try{e:{for(var t=e.return;t!==null;){if(Jc(t)){var r=t;break e}t=t.return}throw Error(s(160))}switch(r.tag){case 5:var i=r.stateNode;r.flags&32&&(Pt(i,""),r.flags&=-33);var o=Bc(e);Qa(e,o,i);break;case 3:case 4:var c=r.stateNode.containerInfo,p=Bc(e);Ka(e,p,c);break;default:throw Error(s(161))}}catch(y){Ze(e,e.return,y)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Bh(e,n,t){Z=e,Qc(e)}function Qc(e,n,t){for(var r=(e.mode&1)!==0;Z!==null;){var i=Z,o=i.child;if(i.tag===22&&r){var c=i.memoizedState!==null||qi;if(!c){var p=i.alternate,y=p!==null&&p.memoizedState!==null||gn;p=qi;var A=gn;if(qi=c,(gn=y)&&!A)for(Z=i;Z!==null;)c=Z,y=c.child,c.tag===22&&c.memoizedState!==null?Xc(i):y!==null?(y.return=c,Z=y):Xc(i);for(;o!==null;)Z=o,Qc(o),o=o.sibling;Z=i,qi=p,gn=A}bc(e)}else(i.subtreeFlags&8772)!==0&&o!==null?(o.return=i,Z=o):bc(e)}}function bc(e){for(;Z!==null;){var n=Z;if((n.flags&8772)!==0){var t=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:gn||$i(5,n);break;case 1:var r=n.stateNode;if(n.flags&4&&!gn)if(t===null)r.componentDidMount();else{var i=n.elementType===n.type?t.memoizedProps:bn(n.type,t.memoizedProps);r.componentDidUpdate(i,t.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=n.updateQueue;o!==null&&Yu(n,o,r);break;case 3:var c=n.updateQueue;if(c!==null){if(t=null,n.child!==null)switch(n.child.tag){case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}Yu(n,c,t)}break;case 5:var p=n.stateNode;if(t===null&&n.flags&4){t=p;var y=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":y.autoFocus&&t.focus();break;case"img":y.src&&(t.src=y.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var A=n.alternate;if(A!==null){var _=A.memoizedState;if(_!==null){var U=_.dehydrated;U!==null&&Nl(U)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(s(163))}gn||n.flags&512&&Wa(n)}catch(F){Ze(n,n.return,F)}}if(n===e){Z=null;break}if(t=n.sibling,t!==null){t.return=n.return,Z=t;break}Z=n.return}}function Yc(e){for(;Z!==null;){var n=Z;if(n===e){Z=null;break}var t=n.sibling;if(t!==null){t.return=n.return,Z=t;break}Z=n.return}}function Xc(e){for(;Z!==null;){var n=Z;try{switch(n.tag){case 0:case 11:case 15:var t=n.return;try{$i(4,n)}catch(y){Ze(n,t,y)}break;case 1:var r=n.stateNode;if(typeof r.componentDidMount=="function"){var i=n.return;try{r.componentDidMount()}catch(y){Ze(n,i,y)}}var o=n.return;try{Wa(n)}catch(y){Ze(n,o,y)}break;case 5:var c=n.return;try{Wa(n)}catch(y){Ze(n,c,y)}}}catch(y){Ze(n,n.return,y)}if(n===e){Z=null;break}var p=n.sibling;if(p!==null){p.return=n.return,Z=p;break}Z=n.return}}var Hh=Math.ceil,eo=q.ReactCurrentDispatcher,ba=q.ReactCurrentOwner,Un=q.ReactCurrentBatchConfig,Ae=0,un=null,$e=null,hn=0,Vn=0,Xr=It(0),ln=0,Bl=null,hr=0,no=0,Ya=0,Hl=null,En=null,Xa=0,Zr=1/0,yt=null,to=!1,Za=null,Bt=null,ro=!1,Ht=null,lo=0,Wl=0,Ga=null,io=-1,oo=0;function wn(){return(Ae&6)!==0?Re():io!==-1?io:io=Re()}function Wt(e){return(e.mode&1)===0?1:(Ae&2)!==0&&hn!==0?hn&-hn:Ch.transition!==null?(oo===0&&(oo=Bs()),oo):(e=Me,e!==0||(e=window.event,e=e===void 0?16:Gs(e.type)),e)}function Zn(e,n,t,r){if(50<Wl)throw Wl=0,Ga=null,Error(s(185));pl(e,t,r),((Ae&2)===0||e!==un)&&(e===un&&((Ae&2)===0&&(no|=t),ln===4&&Kt(e,hn)),Pn(e,r),t===1&&Ae===0&&(n.mode&1)===0&&(Zr=Re()+500,Mi&&Ft()))}function Pn(e,n){var t=e.callbackNode;Cd(e,n);var r=mi(e,e===un?hn:0);if(r===0)t!==null&&st(t),e.callbackNode=null,e.callbackPriority=0;else if(n=r&-r,e.callbackPriority!==n){if(t!=null&&st(t),n===1)e.tag===0?Ph(Gc.bind(null,e)):Iu(Gc.bind(null,e)),kh(function(){(Ae&6)===0&&Ft()}),t=null;else{switch(Hs(r)){case 1:t=ut;break;case 4:t=rt;break;case 16:t=ct;break;case 536870912:t=Se;break;default:t=ct}t=of(t,Zc.bind(null,e))}e.callbackPriority=n,e.callbackNode=t}}function Zc(e,n){if(io=-1,oo=0,(Ae&6)!==0)throw Error(s(327));var t=e.callbackNode;if(Gr()&&e.callbackNode!==t)return null;var r=mi(e,e===un?hn:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||n)n=ao(e,r);else{n=r;var i=Ae;Ae|=2;var o=$c();(un!==e||hn!==n)&&(yt=null,Zr=Re()+500,mr(e,n));do try{Qh();break}catch(p){qc(e,p)}while(!0);ma(),eo.current=o,Ae=i,$e!==null?n=0:(un=null,hn=0,n=ln)}if(n!==0){if(n===2&&(i=To(e),i!==0&&(r=i,n=qa(e,i))),n===1)throw t=Bl,mr(e,0),Kt(e,r),Pn(e,Re()),t;if(n===6)Kt(e,r);else{if(i=e.current.alternate,(r&30)===0&&!Wh(i)&&(n=ao(e,r),n===2&&(o=To(e),o!==0&&(r=o,n=qa(e,o))),n===1))throw t=Bl,mr(e,0),Kt(e,r),Pn(e,Re()),t;switch(e.finishedWork=i,e.finishedLanes=r,n){case 0:case 1:throw Error(s(345));case 2:vr(e,En,yt);break;case 3:if(Kt(e,r),(r&130023424)===r&&(n=Xa+500-Re(),10<n)){if(mi(e,0)!==0)break;if(i=e.suspendedLanes,(i&r)!==r){wn(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=la(vr.bind(null,e,En,yt),n);break}vr(e,En,yt);break;case 4:if(Kt(e,r),(r&4194240)===r)break;for(n=e.eventTimes,i=-1;0<r;){var c=31-je(r);o=1<<c,c=n[c],c>i&&(i=c),r&=~o}if(r=i,r=Re()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Hh(r/1960))-r,10<r){e.timeoutHandle=la(vr.bind(null,e,En,yt),r);break}vr(e,En,yt);break;case 5:vr(e,En,yt);break;default:throw Error(s(329))}}}return Pn(e,Re()),e.callbackNode===t?Zc.bind(null,e):null}function qa(e,n){var t=Hl;return e.current.memoizedState.isDehydrated&&(mr(e,n).flags|=256),e=ao(e,n),e!==2&&(n=En,En=t,n!==null&&$a(n)),e}function $a(e){En===null?En=e:En.push.apply(En,e)}function Wh(e){for(var n=e;;){if(n.flags&16384){var t=n.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var r=0;r<t.length;r++){var i=t[r],o=i.getSnapshot;i=i.value;try{if(!Kn(o(),i))return!1}catch{return!1}}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Kt(e,n){for(n&=~Ya,n&=~no,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var t=31-je(n),r=1<<t;e[t]=-1,n&=~r}}function Gc(e){if((Ae&6)!==0)throw Error(s(327));Gr();var n=mi(e,0);if((n&1)===0)return Pn(e,Re()),null;var t=ao(e,n);if(e.tag!==0&&t===2){var r=To(e);r!==0&&(n=r,t=qa(e,r))}if(t===1)throw t=Bl,mr(e,0),Kt(e,n),Pn(e,Re()),t;if(t===6)throw Error(s(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,vr(e,En,yt),Pn(e,Re()),null}function es(e,n){var t=Ae;Ae|=1;try{return e(n)}finally{Ae=t,Ae===0&&(Zr=Re()+500,Mi&&Ft())}}function pr(e){Ht!==null&&Ht.tag===0&&(Ae&6)===0&&Gr();var n=Ae;Ae|=1;var t=Un.transition,r=Me;try{if(Un.transition=null,Me=1,e)return e()}finally{Me=r,Un.transition=t,Ae=n,(Ae&6)===0&&Ft()}}function ns(){Vn=Xr.current,Ke(Xr)}function mr(e,n){e.finishedWork=null,e.finishedLanes=0;var t=e.timeoutHandle;if(t!==-1&&(e.timeoutHandle=-1,wh(t)),$e!==null)for(t=$e.return;t!==null;){var r=t;switch(ca(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Vi();break;case 3:Qr(),Ke(kn),Ke(pn),Sa();break;case 5:ka(r);break;case 4:Qr();break;case 13:Ke(Ye);break;case 19:Ke(Ye);break;case 10:va(r.type._context);break;case 22:case 23:ns()}t=t.return}if(un=e,$e=e=Qt(e.current,null),hn=Vn=n,ln=0,Bl=null,Ya=no=hr=0,En=Hl=null,cr!==null){for(n=0;n<cr.length;n++)if(t=cr[n],r=t.interleaved,r!==null){t.interleaved=null;var i=r.next,o=t.pending;if(o!==null){var c=o.next;o.next=i,r.next=c}t.pending=r}cr=null}return e}function qc(e,n){do{var t=$e;try{if(ma(),Wi.current=Yi,Ki){for(var r=Xe.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}Ki=!1}if(dr=0,sn=rn=Xe=null,Il=!1,Ol=0,ba.current=null,t===null||t.return===null){ln=1,Bl=n,$e=null;break}e:{var o=e,c=t.return,p=t,y=n;if(n=hn,p.flags|=32768,y!==null&&typeof y=="object"&&typeof y.then=="function"){var A=y,_=p,U=_.tag;if((_.mode&1)===0&&(U===0||U===11||U===15)){var F=_.alternate;F?(_.updateQueue=F.updateQueue,_.memoizedState=F.memoizedState,_.lanes=F.lanes):(_.updateQueue=null,_.memoizedState=null)}var Y=Sc(c);if(Y!==null){Y.flags&=-257,Ec(Y,c,p,o,n),Y.mode&1&&xc(o,A,n),n=Y,y=A;var ee=n.updateQueue;if(ee===null){var te=new Set;te.add(y),n.updateQueue=te}else ee.add(y);break e}else{if((n&1)===0){xc(o,A,n),ts();break e}y=Error(s(426))}}else if(Qe&&p.mode&1){var Ge=Sc(c);if(Ge!==null){(Ge.flags&65536)===0&&(Ge.flags|=256),Ec(Ge,c,p,o,n),ha(br(y,p));break e}}o=y=br(y,p),ln!==4&&(ln=2),Hl===null?Hl=[o]:Hl.push(o),o=c;do{switch(o.tag){case 3:o.flags|=65536,n&=-n,o.lanes|=n;var E=wc(o,y,n);bu(o,E);break e;case 1:p=y;var N=o.type,C=o.stateNode;if((o.flags&128)===0&&(typeof N.getDerivedStateFromError=="function"||C!==null&&typeof C.componentDidCatch=="function"&&(Bt===null||!Bt.has(C)))){o.flags|=65536,n&=-n,o.lanes|=n;var B=kc(o,p,n);bu(o,B);break e}}o=o.return}while(o!==null)}nf(t)}catch(re){n=re,$e===t&&t!==null&&($e=t=t.return);continue}break}while(!0)}function $c(){var e=eo.current;return eo.current=Yi,e===null?Yi:e}function ts(){(ln===0||ln===3||ln===2)&&(ln=4),un===null||(hr&268435455)===0&&(no&268435455)===0||Kt(un,hn)}function ao(e,n){var t=Ae;Ae|=2;var r=$c();(un!==e||hn!==n)&&(yt=null,mr(e,n));do try{Kh();break}catch(i){qc(e,i)}while(!0);if(ma(),Ae=t,eo.current=r,$e!==null)throw Error(s(261));return un=null,hn=0,ln}function Kh(){for(;$e!==null;)ef($e)}function Qh(){for(;$e!==null&&!lr();)ef($e)}function ef(e){var n=lf(e.alternate,e,Vn);e.memoizedProps=e.pendingProps,n===null?nf(e):$e=n,ba.current=null}function nf(e){var n=e;do{var t=n.alternate;if(e=n.return,(n.flags&32768)===0){if(t=Fh(t,n,Vn),t!==null){$e=t;return}}else{if(t=_h(t,n),t!==null){t.flags&=32767,$e=t;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{ln=6,$e=null;return}}if(n=n.sibling,n!==null){$e=n;return}$e=n=e}while(n!==null);ln===0&&(ln=5)}function vr(e,n,t){var r=Me,i=Un.transition;try{Un.transition=null,Me=1,bh(e,n,t,r)}finally{Un.transition=i,Me=r}return null}function bh(e,n,t,r){do Gr();while(Ht!==null);if((Ae&6)!==0)throw Error(s(327));t=e.finishedWork;var i=e.finishedLanes;if(t===null)return null;if(e.finishedWork=null,e.finishedLanes=0,t===e.current)throw Error(s(177));e.callbackNode=null,e.callbackPriority=0;var o=t.lanes|t.childLanes;if(Dd(e,o),e===un&&($e=un=null,hn=0),(t.subtreeFlags&2064)===0&&(t.flags&2064)===0||ro||(ro=!0,of(ct,function(){return Gr(),null})),o=(t.flags&15990)!==0,(t.subtreeFlags&15990)!==0||o){o=Un.transition,Un.transition=null;var c=Me;Me=1;var p=Ae;Ae|=4,ba.current=null,Jh(e,t),Kc(t,e),hh(ta),yi=!!na,ta=na=null,e.current=t,Bh(t),Wn(),Ae=p,Me=c,Un.transition=o}else e.current=t;if(ro&&(ro=!1,Ht=e,lo=i),o=e.pendingLanes,o===0&&(Bt=null),ir(t.stateNode),Pn(e,Re()),n!==null)for(r=e.onRecoverableError,t=0;t<n.length;t++)i=n[t],r(i.value,{componentStack:i.stack,digest:i.digest});if(to)throw to=!1,e=Za,Za=null,e;return(lo&1)!==0&&e.tag!==0&&Gr(),o=e.pendingLanes,(o&1)!==0?e===Ga?Wl++:(Wl=0,Ga=e):Wl=0,Ft(),null}function Gr(){if(Ht!==null){var e=Hs(lo),n=Un.transition,t=Me;try{if(Un.transition=null,Me=16>e?16:e,Ht===null)var r=!1;else{if(e=Ht,Ht=null,lo=0,(Ae&6)!==0)throw Error(s(331));var i=Ae;for(Ae|=4,Z=e.current;Z!==null;){var o=Z,c=o.child;if((Z.flags&16)!==0){var p=o.deletions;if(p!==null){for(var y=0;y<p.length;y++){var A=p[y];for(Z=A;Z!==null;){var _=Z;switch(_.tag){case 0:case 11:case 15:Jl(8,_,o)}var U=_.child;if(U!==null)U.return=_,Z=U;else for(;Z!==null;){_=Z;var F=_.sibling,Y=_.return;if(Uc(_),_===A){Z=null;break}if(F!==null){F.return=Y,Z=F;break}Z=Y}}}var ee=o.alternate;if(ee!==null){var te=ee.child;if(te!==null){ee.child=null;do{var Ge=te.sibling;te.sibling=null,te=Ge}while(te!==null)}}Z=o}}if((o.subtreeFlags&2064)!==0&&c!==null)c.return=o,Z=c;else e:for(;Z!==null;){if(o=Z,(o.flags&2048)!==0)switch(o.tag){case 0:case 11:case 15:Jl(9,o,o.return)}var E=o.sibling;if(E!==null){E.return=o.return,Z=E;break e}Z=o.return}}var N=e.current;for(Z=N;Z!==null;){c=Z;var C=c.child;if((c.subtreeFlags&2064)!==0&&C!==null)C.return=c,Z=C;else e:for(c=N;Z!==null;){if(p=Z,(p.flags&2048)!==0)try{switch(p.tag){case 0:case 11:case 15:$i(9,p)}}catch(re){Ze(p,p.return,re)}if(p===c){Z=null;break e}var B=p.sibling;if(B!==null){B.return=p.return,Z=B;break e}Z=p.return}}if(Ae=i,Ft(),fn&&typeof fn.onPostCommitFiberRoot=="function")try{fn.onPostCommitFiberRoot(Fe,e)}catch{}r=!0}return r}finally{Me=t,Un.transition=n}}return!1}function tf(e,n,t){n=br(t,n),n=wc(e,n,1),e=Ut(e,n,1),n=wn(),e!==null&&(pl(e,1,n),Pn(e,n))}function Ze(e,n,t){if(e.tag===3)tf(e,e,t);else for(;n!==null;){if(n.tag===3){tf(n,e,t);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Bt===null||!Bt.has(r))){e=br(t,e),e=kc(n,e,1),n=Ut(n,e,1),e=wn(),n!==null&&(pl(n,1,e),Pn(n,e));break}}n=n.return}}function Yh(e,n,t){var r=e.pingCache;r!==null&&r.delete(n),n=wn(),e.pingedLanes|=e.suspendedLanes&t,un===e&&(hn&t)===t&&(ln===4||ln===3&&(hn&130023424)===hn&&500>Re()-Xa?mr(e,0):Ya|=t),Pn(e,n)}function rf(e,n){n===0&&((e.mode&1)===0?n=1:(n=pi,pi<<=1,(pi&130023424)===0&&(pi=4194304)));var t=wn();e=mt(e,n),e!==null&&(pl(e,n,t),Pn(e,t))}function Xh(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),rf(e,t)}function Zh(e,n){var t=0;switch(e.tag){case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(t=i.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(s(314))}r!==null&&r.delete(n),rf(e,t)}var lf;lf=function(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps||kn.current)Sn=!0;else{if((e.lanes&t)===0&&(n.flags&128)===0)return Sn=!1,Oh(e,n,t);Sn=(e.flags&131072)!==0}else Sn=!1,Qe&&(n.flags&1048576)!==0&&Ou(n,Ii,n.index);switch(n.lanes=0,n.tag){case 2:var r=n.type;Gi(e,n),e=n.pendingProps;var i=_r(n,pn.current);Kr(n,t),i=Ca(null,n,r,e,i,t);var o=Da();return n.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,xn(r)?(o=!0,Li(n)):o=!1,n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,Na(n),i.updater=Xi,n.stateNode=i,i._reactInternals=n,La(n,r,e,t),n=Oa(null,n,r,!0,o,t)):(n.tag=0,Qe&&o&&ua(n),Nn(null,n,i,t),n=n.child),n;case 16:r=n.elementType;e:{switch(Gi(e,n),e=n.pendingProps,i=r._init,r=i(r._payload),n.type=r,i=n.tag=qh(r),e=bn(r,e),i){case 0:n=Ia(null,n,r,e,t);break e;case 1:n=jc(null,n,r,e,t);break e;case 11:n=Pc(null,n,r,e,t);break e;case 14:n=Cc(null,n,r,bn(r.type,e),t);break e}throw Error(s(306,r,""))}return n;case 0:return r=n.type,i=n.pendingProps,i=n.elementType===r?i:bn(r,i),Ia(e,n,r,i,t);case 1:return r=n.type,i=n.pendingProps,i=n.elementType===r?i:bn(r,i),jc(e,n,r,i,t);case 3:e:{if(Tc(n),e===null)throw Error(s(387));r=n.pendingProps,o=n.memoizedState,i=o.element,Qu(e,n),Bi(n,r,null,t);var c=n.memoizedState;if(r=c.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:c.cache,pendingSuspenseBoundaries:c.pendingSuspenseBoundaries,transitions:c.transitions},n.updateQueue.baseState=o,n.memoizedState=o,n.flags&256){i=br(Error(s(423)),n),n=Vc(e,n,r,t,i);break e}else if(r!==i){i=br(Error(s(424)),n),n=Vc(e,n,r,t,i);break e}else for(Tn=zt(n.stateNode.containerInfo.firstChild),jn=n,Qe=!0,Qn=null,t=Wu(n,null,r,t),n.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Br(),r===i){n=gt(e,n,t);break e}Nn(e,n,r,t)}n=n.child}return n;case 5:return Xu(n),e===null&&da(n),r=n.type,i=n.pendingProps,o=e!==null?e.memoizedProps:null,c=i.children,ra(r,i)?c=null:o!==null&&ra(r,o)&&(n.flags|=32),Rc(e,n),Nn(e,n,c,t),n.child;case 6:return e===null&&da(n),null;case 13:return Lc(e,n,t);case 4:return wa(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=Hr(n,null,r,t):Nn(e,n,r,t),n.child;case 11:return r=n.type,i=n.pendingProps,i=n.elementType===r?i:bn(r,i),Pc(e,n,r,i,t);case 7:return Nn(e,n,n.pendingProps,t),n.child;case 8:return Nn(e,n,n.pendingProps.children,t),n.child;case 12:return Nn(e,n,n.pendingProps.children,t),n.child;case 10:e:{if(r=n.type._context,i=n.pendingProps,o=n.memoizedProps,c=i.value,Be(_i,r._currentValue),r._currentValue=c,o!==null)if(Kn(o.value,c)){if(o.children===i.children&&!kn.current){n=gt(e,n,t);break e}}else for(o=n.child,o!==null&&(o.return=n);o!==null;){var p=o.dependencies;if(p!==null){c=o.child;for(var y=p.firstContext;y!==null;){if(y.context===r){if(o.tag===1){y=vt(-1,t&-t),y.tag=2;var A=o.updateQueue;if(A!==null){A=A.shared;var _=A.pending;_===null?y.next=y:(y.next=_.next,_.next=y),A.pending=y}}o.lanes|=t,y=o.alternate,y!==null&&(y.lanes|=t),ga(o.return,t,n),p.lanes|=t;break}y=y.next}}else if(o.tag===10)c=o.type===n.type?null:o.child;else if(o.tag===18){if(c=o.return,c===null)throw Error(s(341));c.lanes|=t,p=c.alternate,p!==null&&(p.lanes|=t),ga(c,t,n),c=o.sibling}else c=o.child;if(c!==null)c.return=o;else for(c=o;c!==null;){if(c===n){c=null;break}if(o=c.sibling,o!==null){o.return=c.return,c=o;break}c=c.return}o=c}Nn(e,n,i.children,t),n=n.child}return n;case 9:return i=n.type,r=n.pendingProps.children,Kr(n,t),i=Fn(i),r=r(i),n.flags|=1,Nn(e,n,r,t),n.child;case 14:return r=n.type,i=bn(r,n.pendingProps),i=bn(r.type,i),Cc(e,n,r,i,t);case 15:return Dc(e,n,n.type,n.pendingProps,t);case 17:return r=n.type,i=n.pendingProps,i=n.elementType===r?i:bn(r,i),Gi(e,n),n.tag=1,xn(r)?(e=!0,Li(n)):e=!1,Kr(n,t),yc(n,r,i),La(n,r,i,t),Oa(null,n,r,!0,e,t);case 19:return zc(e,n,t);case 22:return Ac(e,n,t)}throw Error(s(156,n.tag))};function of(e,n){return He(e,n)}function Gh(e,n,t,r){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Jn(e,n,t,r){return new Gh(e,n,t,r)}function rs(e){return e=e.prototype,!(!e||!e.isReactComponent)}function qh(e){if(typeof e=="function")return rs(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Ve)return 11;if(e===qe)return 14}return 2}function Qt(e,n){var t=e.alternate;return t===null?(t=Jn(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&14680064,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t}function so(e,n,t,r,i,o){var c=2;if(r=e,typeof e=="function")rs(e)&&(c=1);else if(typeof e=="string")c=5;else e:switch(e){case R:return gr(t.children,i,o,n);case le:c=8,i|=8;break;case xe:return e=Jn(12,t,n,i|2),e.elementType=xe,e.lanes=o,e;case Ie:return e=Jn(13,t,n,i),e.elementType=Ie,e.lanes=o,e;case Ue:return e=Jn(19,t,n,i),e.elementType=Ue,e.lanes=o,e;case Oe:return uo(t,i,o,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case fe:c=10;break e;case _e:c=9;break e;case Ve:c=11;break e;case qe:c=14;break e;case nn:c=16,r=null;break e}throw Error(s(130,e==null?e:typeof e,""))}return n=Jn(c,t,n,i),n.elementType=e,n.type=r,n.lanes=o,n}function gr(e,n,t,r){return e=Jn(7,e,r,n),e.lanes=t,e}function uo(e,n,t,r){return e=Jn(22,e,r,n),e.elementType=Oe,e.lanes=t,e.stateNode={isHidden:!1},e}function ls(e,n,t){return e=Jn(6,e,null,n),e.lanes=t,e}function is(e,n,t){return n=Jn(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function $h(e,n,t,r,i){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Vo(0),this.expirationTimes=Vo(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Vo(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function os(e,n,t,r,i,o,c,p,y){return e=new $h(e,n,t,p,y),n===1?(n=1,o===!0&&(n|=8)):n=0,o=Jn(3,null,null,n),e.current=o,o.stateNode=e,o.memoizedState={element:r,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Na(o),e}function ep(e,n,t){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:De,key:r==null?null:""+r,children:e,containerInfo:n,implementation:t}}function af(e){if(!e)return Ot;e=e._reactInternals;e:{if(G(e)!==e||e.tag!==1)throw Error(s(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(xn(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(s(171))}if(e.tag===1){var t=e.type;if(xn(t))return Mu(e,t,n)}return n}function sf(e,n,t,r,i,o,c,p,y){return e=os(t,r,!0,e,i,o,c,p,y),e.context=af(null),t=e.current,r=wn(),i=Wt(t),o=vt(r,i),o.callback=n??null,Ut(t,o,i),e.current.lanes=i,pl(e,i,r),Pn(e,r),e}function co(e,n,t,r){var i=n.current,o=wn(),c=Wt(i);return t=af(t),n.context===null?n.context=t:n.pendingContext=t,n=vt(o,c),n.payload={element:e},r=r===void 0?null:r,r!==null&&(n.callback=r),e=Ut(i,n,c),e!==null&&(Zn(e,i,c,o),Ji(e,i,c)),c}function fo(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function uf(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function as(e,n){uf(e,n),(e=e.alternate)&&uf(e,n)}function np(){return null}var cf=typeof reportError=="function"?reportError:function(e){console.error(e)};function ss(e){this._internalRoot=e}ho.prototype.render=ss.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));co(e,n,null,null)},ho.prototype.unmount=ss.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;pr(function(){co(null,e,null,null)}),n[ft]=null}};function ho(e){this._internalRoot=e}ho.prototype.unstable_scheduleHydration=function(e){if(e){var n=Qs();e={blockedOn:null,target:e,priority:n};for(var t=0;t<Vt.length&&n!==0&&n<Vt[t].priority;t++);Vt.splice(t,0,e),t===0&&Xs(e)}};function us(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function po(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function ff(){}function tp(e,n,t,r,i){if(i){if(typeof r=="function"){var o=r;r=function(){var A=fo(c);o.call(A)}}var c=sf(n,r,e,0,null,!1,!1,"",ff);return e._reactRootContainer=c,e[ft]=c.current,Al(e.nodeType===8?e.parentNode:e),pr(),c}for(;i=e.lastChild;)e.removeChild(i);if(typeof r=="function"){var p=r;r=function(){var A=fo(y);p.call(A)}}var y=os(e,0,!1,null,null,!1,!1,"",ff);return e._reactRootContainer=y,e[ft]=y.current,Al(e.nodeType===8?e.parentNode:e),pr(function(){co(n,y,t,r)}),y}function mo(e,n,t,r,i){var o=t._reactRootContainer;if(o){var c=o;if(typeof i=="function"){var p=i;i=function(){var y=fo(c);p.call(y)}}co(n,c,e,i)}else c=tp(t,n,e,i,r);return fo(c)}Ws=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var t=hl(n.pendingLanes);t!==0&&(Lo(n,t|1),Pn(n,Re()),(Ae&6)===0&&(Zr=Re()+500,Ft()))}break;case 13:pr(function(){var r=mt(e,1);if(r!==null){var i=wn();Zn(r,e,1,i)}}),as(e,1)}},Mo=function(e){if(e.tag===13){var n=mt(e,134217728);if(n!==null){var t=wn();Zn(n,e,134217728,t)}as(e,134217728)}},Ks=function(e){if(e.tag===13){var n=Wt(e),t=mt(e,n);if(t!==null){var r=wn();Zn(t,e,n,r)}as(e,n)}},Qs=function(){return Me},bs=function(e,n){var t=Me;try{return Me=e,n()}finally{Me=t}},Ar=function(e,n,t){switch(n){case"input":if(il(e,t),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<t.length;n++){var r=t[n];if(r!==e&&r.form===e.form){var i=Ti(r);if(!i)throw Error(s(90));an(r),il(r,i)}}}break;case"textarea":$n(e,t);break;case"select":n=t.value,n!=null&&St(e,!!t.multiple,n,!1)}},fl=es,tr=pr;var rp={usingClientEntryPoint:!1,Events:[Tl,Or,Ti,cl,ci,es]},Kl={findFiberByHostInstance:or,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},lp={bundleType:Kl.bundleType,version:Kl.version,rendererPackageName:Kl.rendererPackageName,rendererConfig:Kl.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:q.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Le(e),e===null?null:e.stateNode},findFiberByHostInstance:Kl.findFiberByHostInstance||np,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var vo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!vo.isDisabled&&vo.supportsFiber)try{Fe=vo.inject(lp),fn=vo}catch{}}return Cn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=rp,Cn.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!us(n))throw Error(s(200));return ep(e,n,null,t)},Cn.createRoot=function(e,n){if(!us(e))throw Error(s(299));var t=!1,r="",i=cf;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),n=os(e,1,!1,null,null,t,!1,r,i),e[ft]=n.current,Al(e.nodeType===8?e.parentNode:e),new ss(n)},Cn.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=Le(n),e=e===null?null:e.stateNode,e},Cn.flushSync=function(e){return pr(e)},Cn.hydrate=function(e,n,t){if(!po(n))throw Error(s(200));return mo(null,e,n,!0,t)},Cn.hydrateRoot=function(e,n,t){if(!us(e))throw Error(s(405));var r=t!=null&&t.hydratedSources||null,i=!1,o="",c=cf;if(t!=null&&(t.unstable_strictMode===!0&&(i=!0),t.identifierPrefix!==void 0&&(o=t.identifierPrefix),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),n=sf(n,null,e,1,t??null,i,!1,o,c),e[ft]=n.current,Al(e),r)for(e=0;e<r.length;e++)t=r[e],i=t._getVersion,i=i(t._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[t,i]:n.mutableSourceEagerHydrationData.push(t,i);return new ho(n)},Cn.render=function(e,n,t){if(!po(n))throw Error(s(200));return mo(null,e,n,!1,t)},Cn.unmountComponentAtNode=function(e){if(!po(e))throw Error(s(40));return e._reactRootContainer?(pr(function(){mo(null,null,e,!1,function(){e._reactRootContainer=null,e[ft]=null})}),!0):!1},Cn.unstable_batchedUpdates=es,Cn.unstable_renderSubtreeIntoContainer=function(e,n,t,r){if(!po(t))throw Error(s(200));if(e==null||e._reactInternals===void 0)throw Error(s(38));return mo(e,n,t,!1,r)},Cn.version="18.3.1-next-f1338f8080-20240426",Cn}var Nf;function Xf(){if(Nf)return ds.exports;Nf=1;function l(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)}catch(a){console.error(a)}}return l(),ds.exports=hp(),ds.exports}var wf;function pp(){if(wf)return go;wf=1;var l=Xf();return go.createRoot=l.createRoot,go.hydrateRoot=l.hydrateRoot,go}var mp=pp(),Zf=Xf();const vp=Yf(Zf),gp=bf({__proto__:null,default:vp},[Zf]);/**
 * @remix-run/router v1.23.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function be(){return be=Object.assign?Object.assign.bind():function(l){for(var a=1;a<arguments.length;a++){var s=arguments[a];for(var u in s)({}).hasOwnProperty.call(s,u)&&(l[u]=s[u])}return l},be.apply(null,arguments)}var en;(function(l){l.Pop="POP",l.Push="PUSH",l.Replace="REPLACE"})(en||(en={}));const kf="popstate";function yp(l){l===void 0&&(l={});function a(f,h){let{pathname:d="/",search:m="",hash:v=""}=xt(f.location.hash.substr(1));return!d.startsWith("/")&&!d.startsWith(".")&&(d="/"+d),ql("",{pathname:d,search:m,hash:v},h.state&&h.state.usr||null,h.state&&h.state.key||"default")}function s(f,h){let d=f.document.querySelector("base"),m="";if(d&&d.getAttribute("href")){let v=f.location.href,S=v.indexOf("#");m=S===-1?v:v.slice(0,S)}return m+"#"+(typeof h=="string"?h:xr(h))}function u(f,h){kr(f.pathname.charAt(0)==="/","relative pathnames are not supported in hash history.push("+JSON.stringify(h)+")")}return wp(a,s,u,l)}function we(l,a){if(l===!1||l===null||typeof l>"u")throw new Error(a)}function kr(l,a){if(!l){typeof console<"u"&&console.warn(a);try{throw new Error(a)}catch{}}}function Np(){return Math.random().toString(36).substr(2,8)}function xf(l,a){return{usr:l.state,key:l.key,idx:a}}function ql(l,a,s,u){return s===void 0&&(s=null),be({pathname:typeof l=="string"?l:l.pathname,search:"",hash:""},typeof a=="string"?xt(a):a,{state:s,key:a&&a.key||u||Np()})}function xr(l){let{pathname:a="/",search:s="",hash:u=""}=l;return s&&s!=="?"&&(a+=s.charAt(0)==="?"?s:"?"+s),u&&u!=="#"&&(a+=u.charAt(0)==="#"?u:"#"+u),a}function xt(l){let a={};if(l){let s=l.indexOf("#");s>=0&&(a.hash=l.substr(s),l=l.substr(0,s));let u=l.indexOf("?");u>=0&&(a.search=l.substr(u),l=l.substr(0,u)),l&&(a.pathname=l)}return a}function wp(l,a,s,u){u===void 0&&(u={});let{window:f=document.defaultView,v5Compat:h=!1}=u,d=f.history,m=en.Pop,v=null,S=D();S==null&&(S=0,d.replaceState(be({},d.state,{idx:S}),""));function D(){return(d.state||{idx:null}).idx}function P(){m=en.Pop;let L=D(),oe=L==null?null:L-S;S=L,v&&v({action:m,location:T.location,delta:oe})}function V(L,oe){m=en.Push;let K=ql(T.location,L,oe);s&&s(K,L),S=D()+1;let Q=xf(K,S),q=T.createHref(K);try{d.pushState(Q,"",q)}catch(pe){if(pe instanceof DOMException&&pe.name==="DataCloneError")throw pe;f.location.assign(q)}h&&v&&v({action:m,location:T.location,delta:1})}function I(L,oe){m=en.Replace;let K=ql(T.location,L,oe);s&&s(K,L),S=D();let Q=xf(K,S),q=T.createHref(K);d.replaceState(Q,"",q),h&&v&&v({action:m,location:T.location,delta:0})}function H(L){let oe=f.location.origin!=="null"?f.location.origin:f.location.href,K=typeof L=="string"?L:xr(L);return K=K.replace(/ $/,"%20"),we(oe,"No window.location.(origin|href) available to create URL for href: "+K),new URL(K,oe)}let T={get action(){return m},get location(){return l(f,d)},listen(L){if(v)throw new Error("A history only accepts one active listener");return f.addEventListener(kf,P),v=L,()=>{f.removeEventListener(kf,P),v=null}},createHref(L){return a(f,L)},createURL:H,encodeLocation(L){let oe=H(L);return{pathname:oe.pathname,search:oe.search,hash:oe.hash}},push:V,replace:I,go(L){return d.go(L)}};return T}var ze;(function(l){l.data="data",l.deferred="deferred",l.redirect="redirect",l.error="error"})(ze||(ze={}));const kp=new Set(["lazy","caseSensitive","path","id","index","children"]);function xp(l){return l.index===!0}function ko(l,a,s,u){return s===void 0&&(s=[]),u===void 0&&(u={}),l.map((f,h)=>{let d=[...s,String(h)],m=typeof f.id=="string"?f.id:d.join("-");if(we(f.index!==!0||!f.children,"Cannot specify children on an index route"),we(!u[m],'Found a route id collision on id "'+m+`".  Route id's must be globally unique within Data Router usages`),xp(f)){let v=be({},f,a(f),{id:m});return u[m]=v,v}else{let v=be({},f,a(f),{id:m,children:void 0});return u[m]=v,f.children&&(v.children=ko(f.children,a,d,u)),v}})}function yr(l,a,s){return s===void 0&&(s="/"),wo(l,a,s,!1)}function wo(l,a,s,u){let f=typeof a=="string"?xt(a):a,h=wt(f.pathname||"/",s);if(h==null)return null;let d=Gf(l);Ep(d);let m=null,v=zp(h);for(let S=0;m==null&&S<d.length;++S)m=Lp(d[S],v,u);return m}function Sp(l,a){let{route:s,pathname:u,params:f}=l;return{id:s.id,pathname:u,params:f,data:a[s.id],handle:s.handle}}function Gf(l,a,s,u){a===void 0&&(a=[]),s===void 0&&(s=[]),u===void 0&&(u="");let f=(h,d,m)=>{let v={relativePath:m===void 0?h.path||"":m,caseSensitive:h.caseSensitive===!0,childrenIndex:d,route:h};v.relativePath.startsWith("/")&&(we(v.relativePath.startsWith(u),'Absolute route path "'+v.relativePath+'" nested under path '+('"'+u+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),v.relativePath=v.relativePath.slice(u.length));let S=Nt([u,v.relativePath]),D=s.concat(v);h.children&&h.children.length>0&&(we(h.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+S+'".')),Gf(h.children,a,D,S)),!(h.path==null&&!h.index)&&a.push({path:S,score:Tp(S,h.index),routesMeta:D})};return l.forEach((h,d)=>{var m;if(h.path===""||!((m=h.path)!=null&&m.includes("?")))f(h,d);else for(let v of qf(h.path))f(h,d,v)}),a}function qf(l){let a=l.split("/");if(a.length===0)return[];let[s,...u]=a,f=s.endsWith("?"),h=s.replace(/\?$/,"");if(u.length===0)return f?[h,""]:[h];let d=qf(u.join("/")),m=[];return m.push(...d.map(v=>v===""?h:[h,v].join("/"))),f&&m.push(...d),m.map(v=>l.startsWith("/")&&v===""?"/":v)}function Ep(l){l.sort((a,s)=>a.score!==s.score?s.score-a.score:Vp(a.routesMeta.map(u=>u.childrenIndex),s.routesMeta.map(u=>u.childrenIndex)))}const Pp=/^:[\w-]+$/,Cp=3,Dp=2,Ap=1,Rp=10,jp=-2,Sf=l=>l==="*";function Tp(l,a){let s=l.split("/"),u=s.length;return s.some(Sf)&&(u+=jp),a&&(u+=Dp),s.filter(f=>!Sf(f)).reduce((f,h)=>f+(Pp.test(h)?Cp:h===""?Ap:Rp),u)}function Vp(l,a){return l.length===a.length&&l.slice(0,-1).every((u,f)=>u===a[f])?l[l.length-1]-a[a.length-1]:0}function Lp(l,a,s){s===void 0&&(s=!1);let{routesMeta:u}=l,f={},h="/",d=[];for(let m=0;m<u.length;++m){let v=u[m],S=m===u.length-1,D=h==="/"?a:a.slice(h.length)||"/",P=xo({path:v.relativePath,caseSensitive:v.caseSensitive,end:S},D),V=v.route;if(!P&&S&&s&&!u[u.length-1].route.index&&(P=xo({path:v.relativePath,caseSensitive:v.caseSensitive,end:!1},D)),!P)return null;Object.assign(f,P.params),d.push({params:f,pathname:Nt([h,P.pathname]),pathnameBase:Op(Nt([h,P.pathnameBase])),route:V}),P.pathnameBase!=="/"&&(h=Nt([h,P.pathnameBase]))}return d}function xo(l,a){typeof l=="string"&&(l={path:l,caseSensitive:!1,end:!0});let[s,u]=Mp(l.path,l.caseSensitive,l.end),f=a.match(s);if(!f)return null;let h=f[0],d=h.replace(/(.)\/+$/,"$1"),m=f.slice(1);return{params:u.reduce((S,D,P)=>{let{paramName:V,isOptional:I}=D;if(V==="*"){let T=m[P]||"";d=h.slice(0,h.length-T.length).replace(/(.)\/+$/,"$1")}const H=m[P];return I&&!H?S[V]=void 0:S[V]=(H||"").replace(/%2F/g,"/"),S},{}),pathname:h,pathnameBase:d,pattern:l}}function Mp(l,a,s){a===void 0&&(a=!1),s===void 0&&(s=!0),kr(l==="*"||!l.endsWith("*")||l.endsWith("/*"),'Route path "'+l+'" will be treated as if it were '+('"'+l.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+l.replace(/\*$/,"/*")+'".'));let u=[],f="^"+l.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(d,m,v)=>(u.push({paramName:m,isOptional:v!=null}),v?"/?([^\\/]+)?":"/([^\\/]+)"));return l.endsWith("*")?(u.push({paramName:"*"}),f+=l==="*"||l==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):s?f+="\\/*$":l!==""&&l!=="/"&&(f+="(?:(?=\\/|$))"),[new RegExp(f,a?void 0:"i"),u]}function zp(l){try{return l.split("/").map(a=>decodeURIComponent(a).replace(/\//g,"%2F")).join("/")}catch(a){return kr(!1,'The URL path "'+l+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+a+").")),l}}function wt(l,a){if(a==="/")return l;if(!l.toLowerCase().startsWith(a.toLowerCase()))return null;let s=a.endsWith("/")?a.length-1:a.length,u=l.charAt(s);return u&&u!=="/"?null:l.slice(s)||"/"}function Ip(l,a){a===void 0&&(a="/");let{pathname:s,search:u="",hash:f=""}=typeof l=="string"?xt(l):l,h;return s?(s=Vs(s),s.startsWith("/")?h=Ef(s.substring(1),"/"):h=Ef(s,a)):h=a,{pathname:h,search:Fp(u),hash:_p(f)}}function Ef(l,a){let s=a.replace(/\/+$/,"").split("/");return l.split("/").forEach(f=>{f===".."?s.length>1&&s.pop():f!=="."&&s.push(f)}),s.length>1?s.join("/"):"/"}function ms(l,a,s,u){return"Cannot include a '"+l+"' character in a manually specified "+("`to."+a+"` field ["+JSON.stringify(u)+"].  Please separate it out to the ")+("`to."+s+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function $f(l){return l.filter((a,s)=>s===0||a.route.path&&a.route.path.length>0)}function js(l,a){let s=$f(l);return a?s.map((u,f)=>f===s.length-1?u.pathname:u.pathnameBase):s.map(u=>u.pathnameBase)}function Ts(l,a,s,u){u===void 0&&(u=!1);let f;typeof l=="string"?f=xt(l):(f=be({},l),we(!f.pathname||!f.pathname.includes("?"),ms("?","pathname","search",f)),we(!f.pathname||!f.pathname.includes("#"),ms("#","pathname","hash",f)),we(!f.search||!f.search.includes("#"),ms("#","search","hash",f)));let h=l===""||f.pathname==="",d=h?"/":f.pathname,m;if(d==null)m=s;else{let P=a.length-1;if(!u&&d.startsWith("..")){let V=d.split("/");for(;V[0]==="..";)V.shift(),P-=1;f.pathname=V.join("/")}m=P>=0?a[P]:"/"}let v=Ip(f,m),S=d&&d!=="/"&&d.endsWith("/"),D=(h||d===".")&&s.endsWith("/");return!v.pathname.endsWith("/")&&(S||D)&&(v.pathname+="/"),v}const Vs=l=>l.replace(/\/\/+/g,"/"),Nt=l=>Vs(l.join("/")),Op=l=>l.replace(/\/+$/,"").replace(/^\/*/,"/"),Fp=l=>!l||l==="?"?"":l.startsWith("?")?l:"?"+l,_p=l=>!l||l==="#"?"":l.startsWith("#")?l:"#"+l;class So{constructor(a,s,u,f){f===void 0&&(f=!1),this.status=a,this.statusText=s||"",this.internal=f,u instanceof Error?(this.data=u.toString(),this.error=u):this.data=u}}function $l(l){return l!=null&&typeof l.status=="number"&&typeof l.statusText=="string"&&typeof l.internal=="boolean"&&"data"in l}const ed=["post","put","patch","delete"],Up=new Set(ed),Jp=["get",...ed],Bp=new Set(Jp),Hp=new Set([301,302,303,307,308]),Wp=new Set([307,308]),vs={state:"idle",location:void 0,formMethod:void 0,formAction:void 0,formEncType:void 0,formData:void 0,json:void 0,text:void 0},Kp={state:"idle",data:void 0,formMethod:void 0,formAction:void 0,formEncType:void 0,formData:void 0,json:void 0,text:void 0},bl={state:"unblocked",proceed:void 0,reset:void 0,location:void 0},Ls=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Qp=l=>({hasErrorBoundary:!!l.hasErrorBoundary}),nd="remix-router-transitions";function bp(l){const a=l.window?l.window:typeof window<"u"?window:void 0,s=typeof a<"u"&&typeof a.document<"u"&&typeof a.document.createElement<"u",u=!s;we(l.routes.length>0,"You must provide a non-empty routes array to createRouter");let f;if(l.mapRouteProperties)f=l.mapRouteProperties;else if(l.detectErrorBoundary){let g=l.detectErrorBoundary;f=x=>({hasErrorBoundary:g(x)})}else f=Qp;let h={},d=ko(l.routes,f,void 0,h),m,v=l.basename||"/",S=l.dataStrategy||Gp,D=l.patchRoutesOnNavigation,P=be({v7_fetcherPersist:!1,v7_normalizeFormMethod:!1,v7_partialHydration:!1,v7_prependBasename:!1,v7_relativeSplatPath:!1,v7_skipActionErrorRevalidation:!1},l.future),V=null,I=new Set,H=null,T=null,L=null,oe=l.hydrationData!=null,K=yr(d,l.history.location,v),Q=!1,q=null;if(K==null&&!D){let g=Dn(404,{pathname:l.history.location.pathname}),{matches:x,route:j}=zf(d);K=x,q={[j.id]:g}}K&&!l.hydrationData&&tr(K,d,l.history.location.pathname).active&&(K=null);let pe;if(K)if(K.some(g=>g.route.lazy))pe=!1;else if(!K.some(g=>g.route.loader))pe=!0;else if(P.v7_partialHydration){let g=l.hydrationData?l.hydrationData.loaderData:null,x=l.hydrationData?l.hydrationData.errors:null;if(x){let j=K.findIndex(O=>x[O.route.id]!==void 0);pe=K.slice(0,j+1).every(O=>!Es(O.route,g,x))}else pe=K.every(j=>!Es(j.route,g,x))}else pe=l.hydrationData!=null;else if(pe=!1,K=[],P.v7_partialHydration){let g=tr(null,d,l.history.location.pathname);g.active&&g.matches&&(Q=!0,K=g.matches)}let De,R={historyAction:l.history.action,location:l.history.location,matches:K,initialized:pe,navigation:vs,restoreScrollPosition:l.hydrationData!=null?!1:null,preventScrollReset:!1,revalidation:"idle",loaderData:l.hydrationData&&l.hydrationData.loaderData||{},actionData:l.hydrationData&&l.hydrationData.actionData||null,errors:l.hydrationData&&l.hydrationData.errors||q,fetchers:new Map,blockers:new Map},le=en.Pop,xe=!1,fe,_e=!1,Ve=new Map,Ie=null,Ue=!1,qe=!1,nn=[],Oe=new Set,J=new Map,ae=0,b=-1,k=new Map,M=new Set,he=new Map,ge=new Map,me=new Set,ye=new Map,Ee=new Map,Pe;function Je(){if(V=l.history.listen(g=>{let{action:x,location:j,delta:O}=g;if(Pe){Pe(),Pe=void 0;return}kr(Ee.size===0||O!=null,"You are trying to use a blocker on a POP navigation to a location that was not created by @remix-run/router. This will fail silently in production. This can happen if you are navigating outside the router via `window.history.pushState`/`window.location.hash` instead of using router navigation APIs.  This can also happen if you are using createHashRouter and the user manually changes the URL.");let W=Ar({currentLocation:R.location,nextLocation:j,historyAction:x});if(W&&O!=null){let ie=new Promise(ce=>{Pe=ce});l.history.go(O*-1),Ct(W,{state:"blocked",location:j,proceed(){Ct(W,{state:"proceeding",proceed:void 0,reset:void 0,location:j}),ie.then(()=>l.history.go(O))},reset(){let ce=new Map(R.blockers);ce.set(W,bl),an({blockers:ce})}});return}return qn(x,j)}),s){fm(a,Ve);let g=()=>dm(a,Ve);a.addEventListener("pagehide",g),Ie=()=>a.removeEventListener("pagehide",g)}return R.initialized||qn(en.Pop,R.location,{initialHydration:!0}),De}function yn(){V&&V(),Ie&&Ie(),I.clear(),fe&&fe.abort(),R.fetchers.forEach((g,x)=>et(x)),R.blockers.forEach((g,x)=>Dr(x))}function Sr(g){return I.add(g),()=>I.delete(g)}function an(g,x){x===void 0&&(x={}),R=be({},R,g);let j=[],O=[];P.v7_fetcherPersist&&R.fetchers.forEach((W,ie)=>{W.state==="idle"&&(me.has(ie)?O.push(ie):j.push(ie))}),me.forEach(W=>{!R.fetchers.has(W)&&!J.has(W)&&O.push(W)}),[...I].forEach(W=>W(R,{deletedFetchers:O,viewTransitionOpts:x.viewTransitionOpts,flushSync:x.flushSync===!0})),P.v7_fetcherPersist?(j.forEach(W=>R.fetchers.delete(W)),O.forEach(W=>et(W))):O.forEach(W=>me.delete(W))}function Bn(g,x,j){var O,W;let{flushSync:ie}=j===void 0?{}:j,ce=R.actionData!=null&&R.navigation.formMethod!=null&&Gn(R.navigation.formMethod)&&R.navigation.state==="loading"&&((O=g.state)==null?void 0:O._isRedirect)!==!0,$;x.actionData?Object.keys(x.actionData).length>0?$=x.actionData:$=null:ce?$=R.actionData:$=null;let ne=x.loaderData?Lf(R.loaderData,x.loaderData,x.matches||[],x.errors):R.loaderData,X=R.blockers;X.size>0&&(X=new Map(X),X.forEach((ke,tn)=>X.set(tn,bl)));let G=xe===!0||R.navigation.formMethod!=null&&Gn(R.navigation.formMethod)&&((W=g.state)==null?void 0:W._isRedirect)!==!0;m&&(d=m,m=void 0),Ue||le===en.Pop||(le===en.Push?l.history.push(g,g.state):le===en.Replace&&l.history.replace(g,g.state));let ve;if(le===en.Pop){let ke=Ve.get(R.location.pathname);ke&&ke.has(g.pathname)?ve={currentLocation:R.location,nextLocation:g}:Ve.has(g.pathname)&&(ve={currentLocation:g,nextLocation:R.location})}else if(_e){let ke=Ve.get(R.location.pathname);ke?ke.add(g.pathname):(ke=new Set([g.pathname]),Ve.set(R.location.pathname,ke)),ve={currentLocation:R.location,nextLocation:g}}an(be({},x,{actionData:$,loaderData:ne,historyAction:le,location:g,initialized:!0,navigation:vs,revalidation:"idle",restoreScrollPosition:fl(g,x.matches||R.matches),preventScrollReset:G,blockers:X}),{viewTransitionOpts:ve,flushSync:ie===!0}),le=en.Pop,xe=!1,_e=!1,Ue=!1,qe=!1,nn=[]}async function Er(g,x){if(typeof g=="number"){l.history.go(g);return}let j=Ss(R.location,R.matches,v,P.v7_prependBasename,g,P.v7_relativeSplatPath,x==null?void 0:x.fromRouteId,x==null?void 0:x.relative),{path:O,submission:W,error:ie}=Pf(P.v7_normalizeFormMethod,!1,j,x),ce=R.location,$=ql(R.location,O,x&&x.state);$=be({},$,l.history.encodeLocation($));let ne=x&&x.replace!=null?x.replace:void 0,X=en.Push;ne===!0?X=en.Replace:ne===!1||W!=null&&Gn(W.formMethod)&&W.formAction===R.location.pathname+R.location.search&&(X=en.Replace);let G=x&&"preventScrollReset"in x?x.preventScrollReset===!0:void 0,ve=(x&&x.flushSync)===!0,ke=Ar({currentLocation:ce,nextLocation:$,historyAction:X});if(ke){Ct(ke,{state:"blocked",location:$,proceed(){Ct(ke,{state:"proceeding",proceed:void 0,reset:void 0,location:$}),Er(g,x)},reset(){let tn=new Map(R.blockers);tn.set(ke,bl),an({blockers:tn})}});return}return await qn(X,$,{submission:W,pendingError:ie,preventScrollReset:G,replace:x&&x.replace,enableViewTransition:x&&x.viewTransition,flushSync:ve})}function ii(){if(nr(),an({revalidation:"loading"}),R.navigation.state!=="submitting"){if(R.navigation.state==="idle"){qn(R.historyAction,R.location,{startUninterruptedRevalidation:!0});return}qn(le||R.historyAction,R.navigation.location,{overrideNavigation:R.navigation,enableViewTransition:_e===!0})}}async function qn(g,x,j){fe&&fe.abort(),fe=null,le=g,Ue=(j&&j.startUninterruptedRevalidation)===!0,ci(R.location,R.matches),xe=(j&&j.preventScrollReset)===!0,_e=(j&&j.enableViewTransition)===!0;let O=m||d,W=j&&j.overrideNavigation,ie=j!=null&&j.initialHydration&&R.matches&&R.matches.length>0&&!Q?R.matches:yr(O,x,v),ce=(j&&j.flushSync)===!0;if(ie&&R.initialized&&!qe&&rm(R.location,x)&&!(j&&j.submission&&Gn(j.submission.formMethod))){Bn(x,{matches:ie},{flushSync:ce});return}let $=tr(ie,O,x.pathname);if($.active&&$.matches&&(ie=$.matches),!ie){let{error:Le,notFoundMatches:Ce,route:He}=nt(x.pathname);Bn(x,{matches:Ce,loaderData:{},errors:{[He.id]:Le}},{flushSync:ce});return}fe=new AbortController;let ne=qr(l.history,x,fe.signal,j&&j.submission),X;if(j&&j.pendingError)X=[Nr(ie).route.id,{type:ze.error,error:j.pendingError}];else if(j&&j.submission&&Gn(j.submission.formMethod)){let Le=await il(ne,x,j.submission,ie,$.active,{replace:j.replace,flushSync:ce});if(Le.shortCircuited)return;if(Le.pendingActionResult){let[Ce,He]=Le.pendingActionResult;if(Ln(He)&&$l(He.error)&&He.error.status===404){fe=null,Bn(x,{matches:Le.matches,loaderData:{},errors:{[Ce]:He.error}});return}}ie=Le.matches||ie,X=Le.pendingActionResult,W=gs(x,j.submission),ce=!1,$.active=!1,ne=qr(l.history,ne.url,ne.signal)}let{shortCircuited:G,matches:ve,loaderData:ke,errors:tn}=await oi(ne,x,ie,$.active,W,j&&j.submission,j&&j.fetcherSubmission,j&&j.replace,j&&j.initialHydration===!0,ce,X);G||(fe=null,Bn(x,be({matches:ve||ie},Mf(X),{loaderData:ke,errors:tn})))}async function il(g,x,j,O,W,ie){ie===void 0&&(ie={}),nr();let ce=um(x,j);if(an({navigation:ce},{flushSync:ie.flushSync===!0}),W){let X=await Dt(O,x.pathname,g.signal);if(X.type==="aborted")return{shortCircuited:!0};if(X.type==="error"){let G=Nr(X.partialMatches).route.id;return{matches:X.partialMatches,pendingActionResult:[G,{type:ze.error,error:X.error}]}}else if(X.matches)O=X.matches;else{let{notFoundMatches:G,error:ve,route:ke}=nt(x.pathname);return{matches:G,pendingActionResult:[ke.id,{type:ze.error,error:ve}]}}}let $,ne=Gl(O,x);if(!ne.route.action&&!ne.route.lazy)$={type:ze.error,error:Dn(405,{method:g.method,pathname:x.pathname,routeId:ne.route.id})};else if($=(await Et("action",R,g,[ne],O,null))[ne.route.id],g.signal.aborted)return{shortCircuited:!0};if(wr($)){let X;return ie&&ie.replace!=null?X=ie.replace:X=jf($.response.headers.get("Location"),new URL(g.url),v,l.history)===R.location.pathname+R.location.search,await $n(g,$,!0,{submission:j,replace:X}),{shortCircuited:!0}}if(Xt($))throw Dn(400,{type:"defer-action"});if(Ln($)){let X=Nr(O,ne.route.id);return(ie&&ie.replace)!==!0&&(le=en.Push),{matches:O,pendingActionResult:[X.route.id,$]}}return{matches:O,pendingActionResult:[ne.route.id,$]}}async function oi(g,x,j,O,W,ie,ce,$,ne,X,G){let ve=W||gs(x,ie),ke=ie||ce||Of(ve),tn=!Ue&&(!P.v7_partialHydration||!ne);if(O){if(tn){let Fe=Pr(G);an(be({navigation:ve},Fe!==void 0?{actionData:Fe}:{}),{flushSync:X})}let Se=await Dt(j,x.pathname,g.signal);if(Se.type==="aborted")return{shortCircuited:!0};if(Se.type==="error"){let Fe=Nr(Se.partialMatches).route.id;return{matches:Se.partialMatches,loaderData:{},errors:{[Fe]:Se.error}}}else if(Se.matches)j=Se.matches;else{let{error:Fe,notFoundMatches:fn,route:ir}=nt(x.pathname);return{matches:fn,loaderData:{},errors:{[ir.id]:Fe}}}}let Le=m||d,[Ce,He]=Df(l.history,R,j,ke,x,P.v7_partialHydration&&ne===!0,P.v7_skipActionErrorRevalidation,qe,nn,Oe,me,he,M,Le,v,G);if(tt(Se=>!(j&&j.some(Fe=>Fe.route.id===Se))||Ce&&Ce.some(Fe=>Fe.route.id===Se)),b=++ae,Ce.length===0&&He.length===0){let Se=si();return Bn(x,be({matches:j,loaderData:{},errors:G&&Ln(G[1])?{[G[0]]:G[1].error}:null},Mf(G),Se?{fetchers:new Map(R.fetchers)}:{}),{flushSync:X}),{shortCircuited:!0}}if(tn){let Se={};if(!O){Se.navigation=ve;let Fe=Pr(G);Fe!==void 0&&(Se.actionData=Fe)}He.length>0&&(Se.fetchers=er(He)),an(Se,{flushSync:X})}He.forEach(Se=>{Hn(Se.key),Se.controller&&J.set(Se.key,Se.controller)});let st=()=>He.forEach(Se=>Hn(Se.key));fe&&fe.signal.addEventListener("abort",st);let{loaderResults:lr,fetcherResults:Wn}=await al(R,j,Ce,He,g);if(g.signal.aborted)return{shortCircuited:!0};fe&&fe.signal.removeEventListener("abort",st),He.forEach(Se=>J.delete(Se.key));let Re=yo(lr);if(Re)return await $n(g,Re.result,!0,{replace:$}),{shortCircuited:!0};if(Re=yo(Wn),Re)return M.add(Re.key),await $n(g,Re.result,!0,{replace:$}),{shortCircuited:!0};let{loaderData:dl,errors:ut}=Vf(R,j,lr,G,He,Wn,ye);ye.forEach((Se,Fe)=>{Se.subscribe(fn=>{(fn||Se.done)&&ye.delete(Fe)})}),P.v7_partialHydration&&ne&&R.errors&&(ut=be({},R.errors,ut));let rt=si(),ct=Cr(b),Rr=rt||ct||He.length>0;return be({matches:j,loaderData:dl,errors:ut},Rr?{fetchers:new Map(R.fetchers)}:{})}function Pr(g){if(g&&!Ln(g[1]))return{[g[0]]:g[1].data};if(R.actionData)return Object.keys(R.actionData).length===0?null:R.actionData}function er(g){return g.forEach(x=>{let j=R.fetchers.get(x.key),O=Yl(void 0,j?j.data:void 0);R.fetchers.set(x.key,O)}),new Map(R.fetchers)}function St(g,x,j,O){if(u)throw new Error("router.fetch() was called during the server render, but it shouldn't be. You are likely calling a useFetcher() method in the body of your component. Try moving it to a useEffect or a callback.");Hn(g);let W=(O&&O.flushSync)===!0,ie=m||d,ce=Ss(R.location,R.matches,v,P.v7_prependBasename,j,P.v7_relativeSplatPath,x,O==null?void 0:O.relative),$=yr(ie,ce,v),ne=tr($,ie,ce);if(ne.active&&ne.matches&&($=ne.matches),!$){zn(g,x,Dn(404,{pathname:ce}),{flushSync:W});return}let{path:X,submission:G,error:ve}=Pf(P.v7_normalizeFormMethod,!0,ce,O);if(ve){zn(g,x,ve,{flushSync:W});return}let ke=Gl($,X),tn=(O&&O.preventScrollReset)===!0;if(G&&Gn(G.formMethod)){ol(g,x,X,ke,$,ne.active,W,tn,G);return}he.set(g,{routeId:x,path:X}),ai(g,x,X,ke,$,ne.active,W,tn,G)}async function ol(g,x,j,O,W,ie,ce,$,ne){nr(),he.delete(g);function X(je){if(!je.route.action&&!je.route.lazy){let At=Dn(405,{method:ne.formMethod,pathname:j,routeId:x});return zn(g,x,At,{flushSync:ce}),!0}return!1}if(!ie&&X(O))return;let G=R.fetchers.get(g);An(g,cm(ne,G),{flushSync:ce});let ve=new AbortController,ke=qr(l.history,j,ve.signal,ne);if(ie){let je=await Dt(W,new URL(ke.url).pathname,ke.signal,g);if(je.type==="aborted")return;if(je.type==="error"){zn(g,x,je.error,{flushSync:ce});return}else if(je.matches){if(W=je.matches,O=Gl(W,j),X(O))return}else{zn(g,x,Dn(404,{pathname:j}),{flushSync:ce});return}}J.set(g,ve);let tn=ae,Ce=(await Et("action",R,ke,[O],W,g))[O.route.id];if(ke.signal.aborted){J.get(g)===ve&&J.delete(g);return}if(P.v7_fetcherPersist&&me.has(g)){if(wr(Ce)||Ln(Ce)){An(g,Yt(void 0));return}}else{if(wr(Ce))if(J.delete(g),b>tn){An(g,Yt(void 0));return}else return M.add(g),An(g,Yl(ne)),$n(ke,Ce,!1,{fetcherSubmission:ne,preventScrollReset:$});if(Ln(Ce)){zn(g,x,Ce.error);return}}if(Xt(Ce))throw Dn(400,{type:"defer-action"});let He=R.navigation.location||R.location,st=qr(l.history,He,ve.signal),lr=m||d,Wn=R.navigation.state!=="idle"?yr(lr,R.navigation.location,v):R.matches;we(Wn,"Didn't find any matches after fetcher action");let Re=++ae;k.set(g,Re);let dl=Yl(ne,Ce.data);R.fetchers.set(g,dl);let[ut,rt]=Df(l.history,R,Wn,ne,He,!1,P.v7_skipActionErrorRevalidation,qe,nn,Oe,me,he,M,lr,v,[O.route.id,Ce]);rt.filter(je=>je.key!==g).forEach(je=>{let At=je.key,di=R.fetchers.get(At),jo=Yl(void 0,di?di.data:void 0);R.fetchers.set(At,jo),Hn(At),je.controller&&J.set(At,je.controller)}),an({fetchers:new Map(R.fetchers)});let ct=()=>rt.forEach(je=>Hn(je.key));ve.signal.addEventListener("abort",ct);let{loaderResults:Rr,fetcherResults:Se}=await al(R,Wn,ut,rt,st);if(ve.signal.aborted)return;ve.signal.removeEventListener("abort",ct),k.delete(g),J.delete(g),rt.forEach(je=>J.delete(je.key));let Fe=yo(Rr);if(Fe)return $n(st,Fe.result,!1,{preventScrollReset:$});if(Fe=yo(Se),Fe)return M.add(Fe.key),$n(st,Fe.result,!1,{preventScrollReset:$});let{loaderData:fn,errors:ir}=Vf(R,Wn,Rr,void 0,rt,Se,ye);if(R.fetchers.has(g)){let je=Yt(Ce.data);R.fetchers.set(g,je)}Cr(Re),R.navigation.state==="loading"&&Re>b?(we(le,"Expected pending action"),fe&&fe.abort(),Bn(R.navigation.location,{matches:Wn,loaderData:fn,errors:ir,fetchers:new Map(R.fetchers)})):(an({errors:ir,loaderData:Lf(R.loaderData,fn,Wn,ir),fetchers:new Map(R.fetchers)}),qe=!1)}async function ai(g,x,j,O,W,ie,ce,$,ne){let X=R.fetchers.get(g);An(g,Yl(ne,X?X.data:void 0),{flushSync:ce});let G=new AbortController,ve=qr(l.history,j,G.signal);if(ie){let Ce=await Dt(W,new URL(ve.url).pathname,ve.signal,g);if(Ce.type==="aborted")return;if(Ce.type==="error"){zn(g,x,Ce.error,{flushSync:ce});return}else if(Ce.matches)W=Ce.matches,O=Gl(W,j);else{zn(g,x,Dn(404,{pathname:j}),{flushSync:ce});return}}J.set(g,G);let ke=ae,Le=(await Et("loader",R,ve,[O],W,g))[O.route.id];if(Xt(Le)&&(Le=await Ms(Le,ve.signal,!0)||Le),J.get(g)===G&&J.delete(g),!ve.signal.aborted){if(me.has(g)){An(g,Yt(void 0));return}if(wr(Le))if(b>ke){An(g,Yt(void 0));return}else{M.add(g),await $n(ve,Le,!1,{preventScrollReset:$});return}if(Ln(Le)){zn(g,x,Le.error);return}we(!Xt(Le),"Unhandled fetcher deferred data"),An(g,Yt(Le.data))}}async function $n(g,x,j,O){let{submission:W,fetcherSubmission:ie,preventScrollReset:ce,replace:$}=O===void 0?{}:O;x.response.headers.has("X-Remix-Revalidate")&&(qe=!0);let ne=x.response.headers.get("Location");we(ne,"Expected a Location header on the redirect Response"),ne=jf(ne,new URL(g.url),v,l.history);let X=ql(R.location,ne,{_isRedirect:!0});if(s){let Ce=!1;if(x.response.headers.has("X-Remix-Reload-Document"))Ce=!0;else if(Ls.test(ne)){const He=l.history.createURL(ne);Ce=He.origin!==a.location.origin||wt(He.pathname,v)==null}if(Ce){$?a.location.replace(ne):a.location.assign(ne);return}}fe=null;let G=$===!0||x.response.headers.has("X-Remix-Replace")?en.Replace:en.Push,{formMethod:ve,formAction:ke,formEncType:tn}=R.navigation;!W&&!ie&&ve&&ke&&tn&&(W=Of(R.navigation));let Le=W||ie;if(Wp.has(x.response.status)&&Le&&Gn(Le.formMethod))await qn(G,X,{submission:be({},Le,{formAction:ne}),preventScrollReset:ce||xe,enableViewTransition:j?_e:void 0});else{let Ce=gs(X,W);await qn(G,X,{overrideNavigation:Ce,fetcherSubmission:ie,preventScrollReset:ce||xe,enableViewTransition:j?_e:void 0})}}async function Et(g,x,j,O,W,ie){let ce,$={};try{ce=await qp(S,g,x,j,O,W,ie,h,f)}catch(ne){return O.forEach(X=>{$[X.route.id]={type:ze.error,error:ne}}),$}for(let[ne,X]of Object.entries(ce))if(lm(X)){let G=X.result;$[ne]={type:ze.redirect,response:nm(G,j,ne,W,v,P.v7_relativeSplatPath)}}else $[ne]=await em(X);return $}async function al(g,x,j,O,W){let ie=g.matches,ce=Et("loader",g,W,j,x,null),$=Promise.all(O.map(async G=>{if(G.matches&&G.match&&G.controller){let ke=(await Et("loader",g,qr(l.history,G.path,G.controller.signal),[G.match],G.matches,G.key))[G.match.route.id];return{[G.key]:ke}}else return Promise.resolve({[G.key]:{type:ze.error,error:Dn(404,{pathname:G.path})}})})),ne=await ce,X=(await $).reduce((G,ve)=>Object.assign(G,ve),{});return await Promise.all([am(x,ne,W.signal,ie,g.loaderData),sm(x,X,O)]),{loaderResults:ne,fetcherResults:X}}function nr(){qe=!0,nn.push(...tt()),he.forEach((g,x)=>{J.has(x)&&Oe.add(x),Hn(x)})}function An(g,x,j){j===void 0&&(j={}),R.fetchers.set(g,x),an({fetchers:new Map(R.fetchers)},{flushSync:(j&&j.flushSync)===!0})}function zn(g,x,j,O){O===void 0&&(O={});let W=Nr(R.matches,x);et(g),an({errors:{[W.route.id]:j},fetchers:new Map(R.fetchers)},{flushSync:(O&&O.flushSync)===!0})}function Pt(g){return ge.set(g,(ge.get(g)||0)+1),me.has(g)&&me.delete(g),R.fetchers.get(g)||Kp}function et(g){let x=R.fetchers.get(g);J.has(g)&&!(x&&x.state==="loading"&&k.has(g))&&Hn(g),he.delete(g),k.delete(g),M.delete(g),P.v7_fetcherPersist&&me.delete(g),Oe.delete(g),R.fetchers.delete(g)}function Ro(g){let x=(ge.get(g)||0)-1;x<=0?(ge.delete(g),me.add(g),P.v7_fetcherPersist||et(g)):ge.set(g,x),an({fetchers:new Map(R.fetchers)})}function Hn(g){let x=J.get(g);x&&(x.abort(),J.delete(g))}function sl(g){for(let x of g){let j=Pt(x),O=Yt(j.data);R.fetchers.set(x,O)}}function si(){let g=[],x=!1;for(let j of M){let O=R.fetchers.get(j);we(O,"Expected fetcher: "+j),O.state==="loading"&&(M.delete(j),g.push(j),x=!0)}return sl(g),x}function Cr(g){let x=[];for(let[j,O]of k)if(O<g){let W=R.fetchers.get(j);we(W,"Expected fetcher: "+j),W.state==="loading"&&(Hn(j),k.delete(j),x.push(j))}return sl(x),x.length>0}function ul(g,x){let j=R.blockers.get(g)||bl;return Ee.get(g)!==x&&Ee.set(g,x),j}function Dr(g){R.blockers.delete(g),Ee.delete(g)}function Ct(g,x){let j=R.blockers.get(g)||bl;we(j.state==="unblocked"&&x.state==="blocked"||j.state==="blocked"&&x.state==="blocked"||j.state==="blocked"&&x.state==="proceeding"||j.state==="blocked"&&x.state==="unblocked"||j.state==="proceeding"&&x.state==="unblocked","Invalid blocker state transition: "+j.state+" -> "+x.state);let O=new Map(R.blockers);O.set(g,x),an({blockers:O})}function Ar(g){let{currentLocation:x,nextLocation:j,historyAction:O}=g;if(Ee.size===0)return;Ee.size>1&&kr(!1,"A router only supports one blocker at a time");let W=Array.from(Ee.entries()),[ie,ce]=W[W.length-1],$=R.blockers.get(ie);if(!($&&$.state==="proceeding")&&ce({currentLocation:x,nextLocation:j,historyAction:O}))return ie}function nt(g){let x=Dn(404,{pathname:g}),j=m||d,{matches:O,route:W}=zf(j);return tt(),{notFoundMatches:O,route:W,error:x}}function tt(g){let x=[];return ye.forEach((j,O)=>{(!g||g(O))&&(j.cancel(),x.push(O),ye.delete(O))}),x}function ui(g,x,j){if(H=g,L=x,T=j||null,!oe&&R.navigation===vs){oe=!0;let O=fl(R.location,R.matches);O!=null&&an({restoreScrollPosition:O})}return()=>{H=null,L=null,T=null}}function cl(g,x){return T&&T(g,x.map(O=>Sp(O,R.loaderData)))||g.key}function ci(g,x){if(H&&L){let j=cl(g,x);H[j]=L()}}function fl(g,x){if(H){let j=cl(g,x),O=H[j];if(typeof O=="number")return O}return null}function tr(g,x,j){if(D)if(g){if(Object.keys(g[0].params).length>0)return{active:!0,matches:wo(x,j,v,!0)}}else return{active:!0,matches:wo(x,j,v,!0)||[]};return{active:!1,matches:null}}async function Dt(g,x,j,O){if(!D)return{type:"success",matches:g};let W=g;for(;;){let ie=m==null,ce=m||d,$=h;try{await D({signal:j,path:x,matches:W,fetcherKey:O,patch:(G,ve)=>{j.aborted||Rf(G,ve,ce,$,f)}})}catch(G){return{type:"error",error:G,partialMatches:W}}finally{ie&&!j.aborted&&(d=[...d])}if(j.aborted)return{type:"aborted"};let ne=yr(ce,x,v);if(ne)return{type:"success",matches:ne};let X=wo(ce,x,v,!0);if(!X||W.length===X.length&&W.every((G,ve)=>G.route.id===X[ve].route.id))return{type:"success",matches:null};W=X}}function fi(g){h={},m=ko(g,f,void 0,h)}function rr(g,x){let j=m==null;Rf(g,x,m||d,h,f),j&&(d=[...d],an({}))}return De={get basename(){return v},get future(){return P},get state(){return R},get routes(){return d},get window(){return a},initialize:Je,subscribe:Sr,enableScrollRestoration:ui,navigate:Er,fetch:St,revalidate:ii,createHref:g=>l.history.createHref(g),encodeLocation:g=>l.history.encodeLocation(g),getFetcher:Pt,deleteFetcher:Ro,dispose:yn,getBlocker:ul,deleteBlocker:Dr,patchRoutes:rr,_internalFetchControllers:J,_internalActiveDeferreds:ye,_internalSetRoutes:fi},De}function Yp(l){return l!=null&&("formData"in l&&l.formData!=null||"body"in l&&l.body!==void 0)}function Ss(l,a,s,u,f,h,d,m){let v,S;if(d){v=[];for(let P of a)if(v.push(P),P.route.id===d){S=P;break}}else v=a,S=a[a.length-1];let D=Ts(f||".",js(v,h),wt(l.pathname,s)||l.pathname,m==="path");if(f==null&&(D.search=l.search,D.hash=l.hash),(f==null||f===""||f===".")&&S){let P=zs(D.search);if(S.route.index&&!P)D.search=D.search?D.search.replace(/^\?/,"?index&"):"?index";else if(!S.route.index&&P){let V=new URLSearchParams(D.search),I=V.getAll("index");V.delete("index"),I.filter(T=>T).forEach(T=>V.append("index",T));let H=V.toString();D.search=H?"?"+H:""}}return u&&s!=="/"&&(D.pathname=D.pathname==="/"?s:Nt([s,D.pathname])),xr(D)}function Pf(l,a,s,u){if(!u||!Yp(u))return{path:s};if(u.formMethod&&!om(u.formMethod))return{path:s,error:Dn(405,{method:u.formMethod})};let f=()=>({path:s,error:Dn(400,{type:"invalid-body"})}),h=u.formMethod||"get",d=l?h.toUpperCase():h.toLowerCase(),m=ld(s);if(u.body!==void 0){if(u.formEncType==="text/plain"){if(!Gn(d))return f();let V=typeof u.body=="string"?u.body:u.body instanceof FormData||u.body instanceof URLSearchParams?Array.from(u.body.entries()).reduce((I,H)=>{let[T,L]=H;return""+I+T+"="+L+`
`},""):String(u.body);return{path:s,submission:{formMethod:d,formAction:m,formEncType:u.formEncType,formData:void 0,json:void 0,text:V}}}else if(u.formEncType==="application/json"){if(!Gn(d))return f();try{let V=typeof u.body=="string"?JSON.parse(u.body):u.body;return{path:s,submission:{formMethod:d,formAction:m,formEncType:u.formEncType,formData:void 0,json:V,text:void 0}}}catch{return f()}}}we(typeof FormData=="function","FormData is not available in this environment");let v,S;if(u.formData)v=Ps(u.formData),S=u.formData;else if(u.body instanceof FormData)v=Ps(u.body),S=u.body;else if(u.body instanceof URLSearchParams)v=u.body,S=Tf(v);else if(u.body==null)v=new URLSearchParams,S=new FormData;else try{v=new URLSearchParams(u.body),S=Tf(v)}catch{return f()}let D={formMethod:d,formAction:m,formEncType:u&&u.formEncType||"application/x-www-form-urlencoded",formData:S,json:void 0,text:void 0};if(Gn(D.formMethod))return{path:s,submission:D};let P=xt(s);return a&&P.search&&zs(P.search)&&v.append("index",""),P.search="?"+v,{path:xr(P),submission:D}}function Cf(l,a,s){s===void 0&&(s=!1);let u=l.findIndex(f=>f.route.id===a);return u>=0?l.slice(0,s?u+1:u):l}function Df(l,a,s,u,f,h,d,m,v,S,D,P,V,I,H,T){let L=T?Ln(T[1])?T[1].error:T[1].data:void 0,oe=l.createURL(a.location),K=l.createURL(f),Q=s;h&&a.errors?Q=Cf(s,Object.keys(a.errors)[0],!0):T&&Ln(T[1])&&(Q=Cf(s,T[0]));let q=T?T[1].statusCode:void 0,pe=d&&q&&q>=400,De=Q.filter((le,xe)=>{let{route:fe}=le;if(fe.lazy)return!0;if(fe.loader==null)return!1;if(h)return Es(fe,a.loaderData,a.errors);if(Xp(a.loaderData,a.matches[xe],le)||v.some(Ie=>Ie===le.route.id))return!0;let _e=a.matches[xe],Ve=le;return Af(le,be({currentUrl:oe,currentParams:_e.params,nextUrl:K,nextParams:Ve.params},u,{actionResult:L,actionStatus:q,defaultShouldRevalidate:pe?!1:m||oe.pathname+oe.search===K.pathname+K.search||oe.search!==K.search||td(_e,Ve)}))}),R=[];return P.forEach((le,xe)=>{if(h||!s.some(Ue=>Ue.route.id===le.routeId)||D.has(xe))return;let fe=yr(I,le.path,H);if(!fe){R.push({key:xe,routeId:le.routeId,path:le.path,matches:null,match:null,controller:null});return}let _e=a.fetchers.get(xe),Ve=Gl(fe,le.path),Ie=!1;V.has(xe)?Ie=!1:S.has(xe)?(S.delete(xe),Ie=!0):_e&&_e.state!=="idle"&&_e.data===void 0?Ie=m:Ie=Af(Ve,be({currentUrl:oe,currentParams:a.matches[a.matches.length-1].params,nextUrl:K,nextParams:s[s.length-1].params},u,{actionResult:L,actionStatus:q,defaultShouldRevalidate:pe?!1:m})),Ie&&R.push({key:xe,routeId:le.routeId,path:le.path,matches:fe,match:Ve,controller:new AbortController})}),[De,R]}function Es(l,a,s){if(l.lazy)return!0;if(!l.loader)return!1;let u=a!=null&&a[l.id]!==void 0,f=s!=null&&s[l.id]!==void 0;return!u&&f?!1:typeof l.loader=="function"&&l.loader.hydrate===!0?!0:!u&&!f}function Xp(l,a,s){let u=!a||s.route.id!==a.route.id,f=l[s.route.id]===void 0;return u||f}function td(l,a){let s=l.route.path;return l.pathname!==a.pathname||s!=null&&s.endsWith("*")&&l.params["*"]!==a.params["*"]}function Af(l,a){if(l.route.shouldRevalidate){let s=l.route.shouldRevalidate(a);if(typeof s=="boolean")return s}return a.defaultShouldRevalidate}function Rf(l,a,s,u,f){var h;let d;if(l){let S=u[l];we(S,"No route found to patch children into: routeId = "+l),S.children||(S.children=[]),d=S.children}else d=s;let m=a.filter(S=>!d.some(D=>rd(S,D))),v=ko(m,f,[l||"_","patch",String(((h=d)==null?void 0:h.length)||"0")],u);d.push(...v)}function rd(l,a){return"id"in l&&"id"in a&&l.id===a.id?!0:l.index===a.index&&l.path===a.path&&l.caseSensitive===a.caseSensitive?(!l.children||l.children.length===0)&&(!a.children||a.children.length===0)?!0:l.children.every((s,u)=>{var f;return(f=a.children)==null?void 0:f.some(h=>rd(s,h))}):!1}async function Zp(l,a,s){if(!l.lazy)return;let u=await l.lazy();if(!l.lazy)return;let f=s[l.id];we(f,"No route found in manifest");let h={};for(let d in u){let v=f[d]!==void 0&&d!=="hasErrorBoundary";kr(!v,'Route "'+f.id+'" has a static property "'+d+'" defined but its lazy function is also returning a value for this property. '+('The lazy route property "'+d+'" will be ignored.')),!v&&!kp.has(d)&&(h[d]=u[d])}Object.assign(f,h),Object.assign(f,be({},a(f),{lazy:void 0}))}async function Gp(l){let{matches:a}=l,s=a.filter(f=>f.shouldLoad);return(await Promise.all(s.map(f=>f.resolve()))).reduce((f,h,d)=>Object.assign(f,{[s[d].route.id]:h}),{})}async function qp(l,a,s,u,f,h,d,m,v,S){let D=h.map(I=>I.route.lazy?Zp(I.route,v,m):void 0),P=h.map((I,H)=>{let T=D[H],L=f.some(K=>K.route.id===I.route.id);return be({},I,{shouldLoad:L,resolve:async K=>(K&&u.method==="GET"&&(I.route.lazy||I.route.loader)&&(L=!0),L?$p(a,u,I,T,K,S):Promise.resolve({type:ze.data,result:void 0}))})}),V=await l({matches:P,request:u,params:h[0].params,fetcherKey:d,context:S});try{await Promise.all(D)}catch{}return V}async function $p(l,a,s,u,f,h){let d,m,v=S=>{let D,P=new Promise((H,T)=>D=T);m=()=>D(),a.signal.addEventListener("abort",m);let V=H=>typeof S!="function"?Promise.reject(new Error("You cannot call the handler for a route which defines a boolean "+('"'+l+'" [routeId: '+s.route.id+"]"))):S({request:a,params:s.params,context:h},...H!==void 0?[H]:[]),I=(async()=>{try{return{type:"data",result:await(f?f(T=>V(T)):V())}}catch(H){return{type:"error",result:H}}})();return Promise.race([I,P])};try{let S=s.route[l];if(u)if(S){let D,[P]=await Promise.all([v(S).catch(V=>{D=V}),u]);if(D!==void 0)throw D;d=P}else if(await u,S=s.route[l],S)d=await v(S);else if(l==="action"){let D=new URL(a.url),P=D.pathname+D.search;throw Dn(405,{method:a.method,pathname:P,routeId:s.route.id})}else return{type:ze.data,result:void 0};else if(S)d=await v(S);else{let D=new URL(a.url),P=D.pathname+D.search;throw Dn(404,{pathname:P})}we(d.result!==void 0,"You defined "+(l==="action"?"an action":"a loader")+" for route "+('"'+s.route.id+"\" but didn't return anything from your `"+l+"` ")+"function. Please return a value or `null`.")}catch(S){return{type:ze.error,result:S}}finally{m&&a.signal.removeEventListener("abort",m)}return d}async function em(l){let{result:a,type:s}=l;if(id(a)){let P;try{let V=a.headers.get("Content-Type");V&&/\bapplication\/json\b/.test(V)?a.body==null?P=null:P=await a.json():P=await a.text()}catch(V){return{type:ze.error,error:V}}return s===ze.error?{type:ze.error,error:new So(a.status,a.statusText,P),statusCode:a.status,headers:a.headers}:{type:ze.data,data:P,statusCode:a.status,headers:a.headers}}if(s===ze.error){if(If(a)){var u,f;if(a.data instanceof Error){var h,d;return{type:ze.error,error:a.data,statusCode:(h=a.init)==null?void 0:h.status,headers:(d=a.init)!=null&&d.headers?new Headers(a.init.headers):void 0}}return{type:ze.error,error:new So(((u=a.init)==null?void 0:u.status)||500,void 0,a.data),statusCode:$l(a)?a.status:void 0,headers:(f=a.init)!=null&&f.headers?new Headers(a.init.headers):void 0}}return{type:ze.error,error:a,statusCode:$l(a)?a.status:void 0}}if(im(a)){var m,v;return{type:ze.deferred,deferredData:a,statusCode:(m=a.init)==null?void 0:m.status,headers:((v=a.init)==null?void 0:v.headers)&&new Headers(a.init.headers)}}if(If(a)){var S,D;return{type:ze.data,data:a.data,statusCode:(S=a.init)==null?void 0:S.status,headers:(D=a.init)!=null&&D.headers?new Headers(a.init.headers):void 0}}return{type:ze.data,data:a}}function nm(l,a,s,u,f,h){let d=l.headers.get("Location");if(we(d,"Redirects returned/thrown from loaders/actions must have a Location header"),!Ls.test(d)){let m=u.slice(0,u.findIndex(v=>v.route.id===s)+1);d=Ss(new URL(a.url),m,f,!0,d,h),l.headers.set("Location",d)}return l}function jf(l,a,s,u){let f=["about:","blob:","chrome:","chrome-untrusted:","content:","data:","devtools:","file:","filesystem:","javascript:"];if(Ls.test(l)){let h=l,d=h.startsWith("//")?new URL(a.protocol+h):new URL(h);if(f.includes(d.protocol))throw new Error("Invalid redirect location");let m=wt(d.pathname,s)!=null;if(d.origin===a.origin&&m)return Vs(d.pathname)+d.search+d.hash}try{let h=u.createURL(l);if(f.includes(h.protocol))throw new Error("Invalid redirect location")}catch{}return l}function qr(l,a,s,u){let f=l.createURL(ld(a)).toString(),h={signal:s};if(u&&Gn(u.formMethod)){let{formMethod:d,formEncType:m}=u;h.method=d.toUpperCase(),m==="application/json"?(h.headers=new Headers({"Content-Type":m}),h.body=JSON.stringify(u.json)):m==="text/plain"?h.body=u.text:m==="application/x-www-form-urlencoded"&&u.formData?h.body=Ps(u.formData):h.body=u.formData}return new Request(f,h)}function Ps(l){let a=new URLSearchParams;for(let[s,u]of l.entries())a.append(s,typeof u=="string"?u:u.name);return a}function Tf(l){let a=new FormData;for(let[s,u]of l.entries())a.append(s,u);return a}function tm(l,a,s,u,f){let h={},d=null,m,v=!1,S={},D=s&&Ln(s[1])?s[1].error:void 0;return l.forEach(P=>{if(!(P.route.id in a))return;let V=P.route.id,I=a[V];if(we(!wr(I),"Cannot handle redirect results in processLoaderData"),Ln(I)){let H=I.error;D!==void 0&&(H=D,D=void 0),d=d||{};{let T=Nr(l,V);d[T.route.id]==null&&(d[T.route.id]=H)}h[V]=void 0,v||(v=!0,m=$l(I.error)?I.error.status:500),I.headers&&(S[V]=I.headers)}else Xt(I)?(u.set(V,I.deferredData),h[V]=I.deferredData.data,I.statusCode!=null&&I.statusCode!==200&&!v&&(m=I.statusCode),I.headers&&(S[V]=I.headers)):(h[V]=I.data,I.statusCode&&I.statusCode!==200&&!v&&(m=I.statusCode),I.headers&&(S[V]=I.headers))}),D!==void 0&&s&&(d={[s[0]]:D},h[s[0]]=void 0),{loaderData:h,errors:d,statusCode:m||200,loaderHeaders:S}}function Vf(l,a,s,u,f,h,d){let{loaderData:m,errors:v}=tm(a,s,u,d);return f.forEach(S=>{let{key:D,match:P,controller:V}=S,I=h[D];if(we(I,"Did not find corresponding fetcher result"),!(V&&V.signal.aborted))if(Ln(I)){let H=Nr(l.matches,P==null?void 0:P.route.id);v&&v[H.route.id]||(v=be({},v,{[H.route.id]:I.error})),l.fetchers.delete(D)}else if(wr(I))we(!1,"Unhandled fetcher revalidation redirect");else if(Xt(I))we(!1,"Unhandled fetcher deferred data");else{let H=Yt(I.data);l.fetchers.set(D,H)}}),{loaderData:m,errors:v}}function Lf(l,a,s,u){let f=be({},a);for(let h of s){let d=h.route.id;if(a.hasOwnProperty(d)?a[d]!==void 0&&(f[d]=a[d]):l[d]!==void 0&&h.route.loader&&(f[d]=l[d]),u&&u.hasOwnProperty(d))break}return f}function Mf(l){return l?Ln(l[1])?{actionData:{}}:{actionData:{[l[0]]:l[1].data}}:{}}function Nr(l,a){return(a?l.slice(0,l.findIndex(u=>u.route.id===a)+1):[...l]).reverse().find(u=>u.route.hasErrorBoundary===!0)||l[0]}function zf(l){let a=l.length===1?l[0]:l.find(s=>s.index||!s.path||s.path==="/")||{id:"__shim-error-route__"};return{matches:[{params:{},pathname:"",pathnameBase:"",route:a}],route:a}}function Dn(l,a){let{pathname:s,routeId:u,method:f,type:h,message:d}=a===void 0?{}:a,m="Unknown Server Error",v="Unknown @remix-run/router error";return l===400?(m="Bad Request",f&&s&&u?v="You made a "+f+' request to "'+s+'" but '+('did not provide a `loader` for route "'+u+'", ')+"so there is no way to handle the request.":h==="defer-action"?v="defer() is not supported in actions":h==="invalid-body"&&(v="Unable to encode submission body")):l===403?(m="Forbidden",v='Route "'+u+'" does not match URL "'+s+'"'):l===404?(m="Not Found",v='No route matches URL "'+s+'"'):l===405&&(m="Method Not Allowed",f&&s&&u?v="You made a "+f.toUpperCase()+' request to "'+s+'" but '+('did not provide an `action` for route "'+u+'", ')+"so there is no way to handle the request.":f&&(v='Invalid request method "'+f.toUpperCase()+'"')),new So(l||500,m,new Error(v),!0)}function yo(l){let a=Object.entries(l);for(let s=a.length-1;s>=0;s--){let[u,f]=a[s];if(wr(f))return{key:u,result:f}}}function ld(l){let a=typeof l=="string"?xt(l):l;return xr(be({},a,{hash:""}))}function rm(l,a){return l.pathname!==a.pathname||l.search!==a.search?!1:l.hash===""?a.hash!=="":l.hash===a.hash?!0:a.hash!==""}function lm(l){return id(l.result)&&Hp.has(l.result.status)}function Xt(l){return l.type===ze.deferred}function Ln(l){return l.type===ze.error}function wr(l){return(l&&l.type)===ze.redirect}function If(l){return typeof l=="object"&&l!=null&&"type"in l&&"data"in l&&"init"in l&&l.type==="DataWithResponseInit"}function im(l){let a=l;return a&&typeof a=="object"&&typeof a.data=="object"&&typeof a.subscribe=="function"&&typeof a.cancel=="function"&&typeof a.resolveData=="function"}function id(l){return l!=null&&typeof l.status=="number"&&typeof l.statusText=="string"&&typeof l.headers=="object"&&typeof l.body<"u"}function om(l){return Bp.has(l.toLowerCase())}function Gn(l){return Up.has(l.toLowerCase())}async function am(l,a,s,u,f){let h=Object.entries(a);for(let d=0;d<h.length;d++){let[m,v]=h[d],S=l.find(V=>(V==null?void 0:V.route.id)===m);if(!S)continue;let D=u.find(V=>V.route.id===S.route.id),P=D!=null&&!td(D,S)&&(f&&f[S.route.id])!==void 0;Xt(v)&&P&&await Ms(v,s,!1).then(V=>{V&&(a[m]=V)})}}async function sm(l,a,s){for(let u=0;u<s.length;u++){let{key:f,routeId:h,controller:d}=s[u],m=a[f];l.find(S=>(S==null?void 0:S.route.id)===h)&&Xt(m)&&(we(d,"Expected an AbortController for revalidating fetcher deferred result"),await Ms(m,d.signal,!0).then(S=>{S&&(a[f]=S)}))}}async function Ms(l,a,s){if(s===void 0&&(s=!1),!await l.deferredData.resolveData(a)){if(s)try{return{type:ze.data,data:l.deferredData.unwrappedData}}catch(f){return{type:ze.error,error:f}}return{type:ze.data,data:l.deferredData.data}}}function zs(l){return new URLSearchParams(l).getAll("index").some(a=>a==="")}function Gl(l,a){let s=typeof a=="string"?xt(a).search:a.search;if(l[l.length-1].route.index&&zs(s||""))return l[l.length-1];let u=$f(l);return u[u.length-1]}function Of(l){let{formMethod:a,formAction:s,formEncType:u,text:f,formData:h,json:d}=l;if(!(!a||!s||!u)){if(f!=null)return{formMethod:a,formAction:s,formEncType:u,formData:void 0,json:void 0,text:f};if(h!=null)return{formMethod:a,formAction:s,formEncType:u,formData:h,json:void 0,text:void 0};if(d!==void 0)return{formMethod:a,formAction:s,formEncType:u,formData:void 0,json:d,text:void 0}}}function gs(l,a){return a?{state:"loading",location:l,formMethod:a.formMethod,formAction:a.formAction,formEncType:a.formEncType,formData:a.formData,json:a.json,text:a.text}:{state:"loading",location:l,formMethod:void 0,formAction:void 0,formEncType:void 0,formData:void 0,json:void 0,text:void 0}}function um(l,a){return{state:"submitting",location:l,formMethod:a.formMethod,formAction:a.formAction,formEncType:a.formEncType,formData:a.formData,json:a.json,text:a.text}}function Yl(l,a){return l?{state:"loading",formMethod:l.formMethod,formAction:l.formAction,formEncType:l.formEncType,formData:l.formData,json:l.json,text:l.text,data:a}:{state:"loading",formMethod:void 0,formAction:void 0,formEncType:void 0,formData:void 0,json:void 0,text:void 0,data:a}}function cm(l,a){return{state:"submitting",formMethod:l.formMethod,formAction:l.formAction,formEncType:l.formEncType,formData:l.formData,json:l.json,text:l.text,data:a?a.data:void 0}}function Yt(l){return{state:"idle",formMethod:void 0,formAction:void 0,formEncType:void 0,formData:void 0,json:void 0,text:void 0,data:l}}function fm(l,a){try{let s=l.sessionStorage.getItem(nd);if(s){let u=JSON.parse(s);for(let[f,h]of Object.entries(u||{}))h&&Array.isArray(h)&&a.set(f,new Set(h||[]))}}catch{}}function dm(l,a){if(a.size>0){let s={};for(let[u,f]of a)s[u]=[...f];try{l.sessionStorage.setItem(nd,JSON.stringify(s))}catch(u){kr(!1,"Failed to save applied view transitions in sessionStorage ("+u+").")}}}/**
 * React Router v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Eo(){return Eo=Object.assign?Object.assign.bind():function(l){for(var a=1;a<arguments.length;a++){var s=arguments[a];for(var u in s)({}).hasOwnProperty.call(s,u)&&(l[u]=s[u])}return l},Eo.apply(null,arguments)}const ni=z.createContext(null),Is=z.createContext(null),qt=z.createContext(null),Os=z.createContext(null),$t=z.createContext({outlet:null,matches:[],isDataRoute:!1}),od=z.createContext(null);function hm(l,a){let{relative:s}=a===void 0?{}:a;ti()||we(!1);let{basename:u,navigator:f}=z.useContext(qt),{hash:h,pathname:d,search:m}=Do(l,{relative:s}),v=d;return u!=="/"&&(v=d==="/"?u:Nt([u,d])),f.createHref({pathname:v,search:m,hash:h})}function ti(){return z.useContext(Os)!=null}function ll(){return ti()||we(!1),z.useContext(Os).location}function ad(l){z.useContext(qt).static||z.useLayoutEffect(l)}function sd(){let{isDataRoute:l}=z.useContext($t);return l?Cm():pm()}function pm(){ti()||we(!1);let l=z.useContext(ni),{basename:a,future:s,navigator:u}=z.useContext(qt),{matches:f}=z.useContext($t),{pathname:h}=ll(),d=JSON.stringify(js(f,s.v7_relativeSplatPath)),m=z.useRef(!1);return ad(()=>{m.current=!0}),z.useCallback(function(S,D){if(D===void 0&&(D={}),!m.current)return;if(typeof S=="number"){u.go(S);return}let P=Ts(S,JSON.parse(d),h,D.relative==="path");l==null&&a!=="/"&&(P.pathname=P.pathname==="/"?a:Nt([a,P.pathname])),(D.replace?u.replace:u.push)(P,D.state,D)},[a,u,d,h,l])}const ud=z.createContext(null);function ri(){return z.useContext(ud)}function mm(l){let a=z.useContext($t).outlet;return a&&z.createElement(ud.Provider,{value:l},a)}function Do(l,a){let{relative:s}=a===void 0?{}:a,{future:u}=z.useContext(qt),{matches:f}=z.useContext($t),{pathname:h}=ll(),d=JSON.stringify(js(f,u.v7_relativeSplatPath));return z.useMemo(()=>Ts(l,JSON.parse(d),h,s==="path"),[l,d,h,s])}function vm(l,a,s,u){ti()||we(!1);let{navigator:f}=z.useContext(qt),{matches:h}=z.useContext($t),d=h[h.length-1],m=d?d.params:{};d&&d.pathname;let v=d?d.pathnameBase:"/";d&&d.route;let S=ll(),D;D=S;let P=D.pathname||"/",V=P;if(v!=="/"){let T=v.replace(/^\//,"").split("/");V="/"+P.replace(/^\//,"").split("/").slice(T.length).join("/")}let I=yr(l,{pathname:V});return km(I&&I.map(T=>Object.assign({},T,{params:Object.assign({},m,T.params),pathname:Nt([v,f.encodeLocation?f.encodeLocation(T.pathname).pathname:T.pathname]),pathnameBase:T.pathnameBase==="/"?v:Nt([v,f.encodeLocation?f.encodeLocation(T.pathnameBase).pathname:T.pathnameBase])})),h,s,u)}function gm(){let l=Pm(),a=$l(l)?l.status+" "+l.statusText:l instanceof Error?l.message:JSON.stringify(l),s=l instanceof Error?l.stack:null,f={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return z.createElement(z.Fragment,null,z.createElement("h2",null,"Unexpected Application Error!"),z.createElement("h3",{style:{fontStyle:"italic"}},a),s?z.createElement("pre",{style:f},s):null,null)}const ym=z.createElement(gm,null);class Nm extends z.Component{constructor(a){super(a),this.state={location:a.location,revalidation:a.revalidation,error:a.error}}static getDerivedStateFromError(a){return{error:a}}static getDerivedStateFromProps(a,s){return s.location!==a.location||s.revalidation!=="idle"&&a.revalidation==="idle"?{error:a.error,location:a.location,revalidation:a.revalidation}:{error:a.error!==void 0?a.error:s.error,location:s.location,revalidation:a.revalidation||s.revalidation}}componentDidCatch(a,s){console.error("React Router caught the following error during render",a,s)}render(){return this.state.error!==void 0?z.createElement($t.Provider,{value:this.props.routeContext},z.createElement(od.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function wm(l){let{routeContext:a,match:s,children:u}=l,f=z.useContext(ni);return f&&f.static&&f.staticContext&&(s.route.errorElement||s.route.ErrorBoundary)&&(f.staticContext._deepestRenderedBoundaryId=s.route.id),z.createElement($t.Provider,{value:a},u)}function km(l,a,s,u){var f;if(a===void 0&&(a=[]),s===void 0&&(s=null),u===void 0&&(u=null),l==null){var h;if(!s)return null;if(s.errors)l=s.matches;else if((h=u)!=null&&h.v7_partialHydration&&a.length===0&&!s.initialized&&s.matches.length>0)l=s.matches;else return null}let d=l,m=(f=s)==null?void 0:f.errors;if(m!=null){let D=d.findIndex(P=>P.route.id&&(m==null?void 0:m[P.route.id])!==void 0);D>=0||we(!1),d=d.slice(0,Math.min(d.length,D+1))}let v=!1,S=-1;if(s&&u&&u.v7_partialHydration)for(let D=0;D<d.length;D++){let P=d[D];if((P.route.HydrateFallback||P.route.hydrateFallbackElement)&&(S=D),P.route.id){let{loaderData:V,errors:I}=s,H=P.route.loader&&V[P.route.id]===void 0&&(!I||I[P.route.id]===void 0);if(P.route.lazy||H){v=!0,S>=0?d=d.slice(0,S+1):d=[d[0]];break}}}return d.reduceRight((D,P,V)=>{let I,H=!1,T=null,L=null;s&&(I=m&&P.route.id?m[P.route.id]:void 0,T=P.route.errorElement||ym,v&&(S<0&&V===0?(Dm("route-fallback"),H=!0,L=null):S===V&&(H=!0,L=P.route.hydrateFallbackElement||null)));let oe=a.concat(d.slice(0,V+1)),K=()=>{let Q;return I?Q=T:H?Q=L:P.route.Component?Q=z.createElement(P.route.Component,null):P.route.element?Q=P.route.element:Q=D,z.createElement(wm,{match:P,routeContext:{outlet:D,matches:oe,isDataRoute:s!=null},children:Q})};return s&&(P.route.ErrorBoundary||P.route.errorElement||V===0)?z.createElement(Nm,{location:s.location,revalidation:s.revalidation,component:T,error:I,children:K(),routeContext:{outlet:null,matches:oe,isDataRoute:!0}}):K()},null)}var cd=(function(l){return l.UseBlocker="useBlocker",l.UseRevalidator="useRevalidator",l.UseNavigateStable="useNavigate",l})(cd||{}),fd=(function(l){return l.UseBlocker="useBlocker",l.UseLoaderData="useLoaderData",l.UseActionData="useActionData",l.UseRouteError="useRouteError",l.UseNavigation="useNavigation",l.UseRouteLoaderData="useRouteLoaderData",l.UseMatches="useMatches",l.UseRevalidator="useRevalidator",l.UseNavigateStable="useNavigate",l.UseRouteId="useRouteId",l})(fd||{});function xm(l){let a=z.useContext(ni);return a||we(!1),a}function Sm(l){let a=z.useContext(Is);return a||we(!1),a}function Em(l){let a=z.useContext($t);return a||we(!1),a}function dd(l){let a=Em(),s=a.matches[a.matches.length-1];return s.route.id||we(!1),s.route.id}function Pm(){var l;let a=z.useContext(od),s=Sm(fd.UseRouteError),u=dd();return a!==void 0?a:(l=s.errors)==null?void 0:l[u]}function Cm(){let{router:l}=xm(cd.UseNavigateStable),a=dd(),s=z.useRef(!1);return ad(()=>{s.current=!0}),z.useCallback(function(f,h){h===void 0&&(h={}),s.current&&(typeof f=="number"?l.navigate(f):l.navigate(f,Eo({fromRouteId:a},h)))},[l,a])}const Ff={};function Dm(l,a,s){Ff[l]||(Ff[l]=!0)}function Am(l,a){l==null||l.v7_startTransition,(l==null?void 0:l.v7_relativeSplatPath)===void 0&&(!a||a.v7_relativeSplatPath),a&&(a.v7_fetcherPersist,a.v7_normalizeFormMethod,a.v7_partialHydration,a.v7_skipActionErrorRevalidation)}function Rm(l){return mm(l.context)}function jm(l){let{basename:a="/",children:s=null,location:u,navigationType:f=en.Pop,navigator:h,static:d=!1,future:m}=l;ti()&&we(!1);let v=a.replace(/^\/*/,"/"),S=z.useMemo(()=>({basename:v,navigator:h,static:d,future:Eo({v7_relativeSplatPath:!1},m)}),[v,m,h,d]);typeof u=="string"&&(u=xt(u));let{pathname:D="/",search:P="",hash:V="",state:I=null,key:H="default"}=u,T=z.useMemo(()=>{let L=wt(D,v);return L==null?null:{location:{pathname:L,search:P,hash:V,state:I,key:H},navigationType:f}},[v,D,P,V,I,H,f]);return T==null?null:z.createElement(qt.Provider,{value:S},z.createElement(Os.Provider,{children:s,value:T}))}new Promise(()=>{});function Tm(l){let a={hasErrorBoundary:l.ErrorBoundary!=null||l.errorElement!=null};return l.Component&&Object.assign(a,{element:z.createElement(l.Component),Component:void 0}),l.HydrateFallback&&Object.assign(a,{hydrateFallbackElement:z.createElement(l.HydrateFallback),HydrateFallback:void 0}),l.ErrorBoundary&&Object.assign(a,{errorElement:z.createElement(l.ErrorBoundary),ErrorBoundary:void 0}),a}/**
 * React Router DOM v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function tl(){return tl=Object.assign?Object.assign.bind():function(l){for(var a=1;a<arguments.length;a++){var s=arguments[a];for(var u in s)({}).hasOwnProperty.call(s,u)&&(l[u]=s[u])}return l},tl.apply(null,arguments)}function hd(l,a){if(l==null)return{};var s={};for(var u in l)if({}.hasOwnProperty.call(l,u)){if(a.indexOf(u)!==-1)continue;s[u]=l[u]}return s}function Vm(l){return!!(l.metaKey||l.altKey||l.ctrlKey||l.shiftKey)}function Lm(l,a){return l.button===0&&(!a||a==="_self")&&!Vm(l)}const Mm=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],zm=["aria-current","caseSensitive","className","end","style","to","viewTransition","children"],Im="6";try{window.__reactRouterVersion=Im}catch{}function Om(l,a){return bp({basename:void 0,future:tl({},void 0,{v7_prependBasename:!0}),history:yp({window:void 0}),hydrationData:Fm(),routes:l,mapRouteProperties:Tm,dataStrategy:void 0,patchRoutesOnNavigation:void 0,window:void 0}).initialize()}function Fm(){var l;let a=(l=window)==null?void 0:l.__staticRouterHydrationData;return a&&a.errors&&(a=tl({},a,{errors:_m(a.errors)})),a}function _m(l){if(!l)return null;let a=Object.entries(l),s={};for(let[u,f]of a)if(f&&f.__type==="RouteErrorResponse")s[u]=new So(f.status,f.statusText,f.data,f.internal===!0);else if(f&&f.__type==="Error"){if(f.__subType){let h=window[f.__subType];if(typeof h=="function")try{let d=new h(f.message);d.stack="",s[u]=d}catch{}}if(s[u]==null){let h=new Error(f.message);h.stack="",s[u]=h}}else s[u]=f;return s}const pd=z.createContext({isTransitioning:!1}),Um=z.createContext(new Map),Jm="startTransition",_f=cp[Jm],Bm="flushSync",Uf=gp[Bm];function Hm(l){_f?_f(l):l()}function Xl(l){Uf?Uf(l):l()}class Wm{constructor(){this.status="pending",this.promise=new Promise((a,s)=>{this.resolve=u=>{this.status==="pending"&&(this.status="resolved",a(u))},this.reject=u=>{this.status==="pending"&&(this.status="rejected",s(u))}})}}function Km(l){let{fallbackElement:a,router:s,future:u}=l,[f,h]=z.useState(s.state),[d,m]=z.useState(),[v,S]=z.useState({isTransitioning:!1}),[D,P]=z.useState(),[V,I]=z.useState(),[H,T]=z.useState(),L=z.useRef(new Map),{v7_startTransition:oe}=u||{},K=z.useCallback(le=>{oe?Hm(le):le()},[oe]),Q=z.useCallback((le,xe)=>{let{deletedFetchers:fe,flushSync:_e,viewTransitionOpts:Ve}=xe;le.fetchers.forEach((Ue,qe)=>{Ue.data!==void 0&&L.current.set(qe,Ue.data)}),fe.forEach(Ue=>L.current.delete(Ue));let Ie=s.window==null||s.window.document==null||typeof s.window.document.startViewTransition!="function";if(!Ve||Ie){_e?Xl(()=>h(le)):K(()=>h(le));return}if(_e){Xl(()=>{V&&(D&&D.resolve(),V.skipTransition()),S({isTransitioning:!0,flushSync:!0,currentLocation:Ve.currentLocation,nextLocation:Ve.nextLocation})});let Ue=s.window.document.startViewTransition(()=>{Xl(()=>h(le))});Ue.finished.finally(()=>{Xl(()=>{P(void 0),I(void 0),m(void 0),S({isTransitioning:!1})})}),Xl(()=>I(Ue));return}V?(D&&D.resolve(),V.skipTransition(),T({state:le,currentLocation:Ve.currentLocation,nextLocation:Ve.nextLocation})):(m(le),S({isTransitioning:!0,flushSync:!1,currentLocation:Ve.currentLocation,nextLocation:Ve.nextLocation}))},[s.window,V,D,L,K]);z.useLayoutEffect(()=>s.subscribe(Q),[s,Q]),z.useEffect(()=>{v.isTransitioning&&!v.flushSync&&P(new Wm)},[v]),z.useEffect(()=>{if(D&&d&&s.window){let le=d,xe=D.promise,fe=s.window.document.startViewTransition(async()=>{K(()=>h(le)),await xe});fe.finished.finally(()=>{P(void 0),I(void 0),m(void 0),S({isTransitioning:!1})}),I(fe)}},[K,d,D,s.window]),z.useEffect(()=>{D&&d&&f.location.key===d.location.key&&D.resolve()},[D,V,f.location,d]),z.useEffect(()=>{!v.isTransitioning&&H&&(m(H.state),S({isTransitioning:!0,flushSync:!1,currentLocation:H.currentLocation,nextLocation:H.nextLocation}),T(void 0))},[v.isTransitioning,H]),z.useEffect(()=>{},[]);let q=z.useMemo(()=>({createHref:s.createHref,encodeLocation:s.encodeLocation,go:le=>s.navigate(le),push:(le,xe,fe)=>s.navigate(le,{state:xe,preventScrollReset:fe==null?void 0:fe.preventScrollReset}),replace:(le,xe,fe)=>s.navigate(le,{replace:!0,state:xe,preventScrollReset:fe==null?void 0:fe.preventScrollReset})}),[s]),pe=s.basename||"/",De=z.useMemo(()=>({router:s,navigator:q,static:!1,basename:pe}),[s,q,pe]),R=z.useMemo(()=>({v7_relativeSplatPath:s.future.v7_relativeSplatPath}),[s.future.v7_relativeSplatPath]);return z.useEffect(()=>Am(u,s.future),[u,s.future]),z.createElement(z.Fragment,null,z.createElement(ni.Provider,{value:De},z.createElement(Is.Provider,{value:f},z.createElement(Um.Provider,{value:L.current},z.createElement(pd.Provider,{value:v},z.createElement(jm,{basename:pe,location:f.location,navigationType:f.historyAction,navigator:q,future:R},f.initialized||s.future.v7_partialHydration?z.createElement(Qm,{routes:s.routes,future:s.future,state:f}):a))))),null)}const Qm=z.memo(bm);function bm(l){let{routes:a,future:s,state:u}=l;return vm(a,void 0,u,s)}const Ym=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",Xm=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,md=z.forwardRef(function(a,s){let{onClick:u,relative:f,reloadDocument:h,replace:d,state:m,target:v,to:S,preventScrollReset:D,viewTransition:P}=a,V=hd(a,Mm),{basename:I}=z.useContext(qt),H,T=!1;if(typeof S=="string"&&Xm.test(S)&&(H=S,Ym))try{let Q=new URL(window.location.href),q=S.startsWith("//")?new URL(Q.protocol+S):new URL(S),pe=wt(q.pathname,I);q.origin===Q.origin&&pe!=null?S=pe+q.search+q.hash:T=!0}catch{}let L=hm(S,{relative:f}),oe=qm(S,{replace:d,state:m,target:v,preventScrollReset:D,relative:f,viewTransition:P});function K(Q){u&&u(Q),Q.defaultPrevented||oe(Q)}return z.createElement("a",tl({},V,{href:H||L,onClick:T||h?u:K,ref:s,target:v}))}),Zm=z.forwardRef(function(a,s){let{"aria-current":u="page",caseSensitive:f=!1,className:h="",end:d=!1,style:m,to:v,viewTransition:S,children:D}=a,P=hd(a,zm),V=Do(v,{relative:P.relative}),I=ll(),H=z.useContext(Is),{navigator:T,basename:L}=z.useContext(qt),oe=H!=null&&$m(V)&&S===!0,K=T.encodeLocation?T.encodeLocation(V).pathname:V.pathname,Q=I.pathname,q=H&&H.navigation&&H.navigation.location?H.navigation.location.pathname:null;f||(Q=Q.toLowerCase(),q=q?q.toLowerCase():null,K=K.toLowerCase()),q&&L&&(q=wt(q,L)||q);const pe=K!=="/"&&K.endsWith("/")?K.length-1:K.length;let De=Q===K||!d&&Q.startsWith(K)&&Q.charAt(pe)==="/",R=q!=null&&(q===K||!d&&q.startsWith(K)&&q.charAt(K.length)==="/"),le={isActive:De,isPending:R,isTransitioning:oe},xe=De?u:void 0,fe;typeof h=="function"?fe=h(le):fe=[h,De?"active":null,R?"pending":null,oe?"transitioning":null].filter(Boolean).join(" ");let _e=typeof m=="function"?m(le):m;return z.createElement(md,tl({},P,{"aria-current":xe,className:fe,ref:s,style:_e,to:v,viewTransition:S}),typeof D=="function"?D(le):D)});var Cs;(function(l){l.UseScrollRestoration="useScrollRestoration",l.UseSubmit="useSubmit",l.UseSubmitFetcher="useSubmitFetcher",l.UseFetcher="useFetcher",l.useViewTransitionState="useViewTransitionState"})(Cs||(Cs={}));var Jf;(function(l){l.UseFetcher="useFetcher",l.UseFetchers="useFetchers",l.UseScrollRestoration="useScrollRestoration"})(Jf||(Jf={}));function Gm(l){let a=z.useContext(ni);return a||we(!1),a}function qm(l,a){let{target:s,replace:u,state:f,preventScrollReset:h,relative:d,viewTransition:m}=a===void 0?{}:a,v=sd(),S=ll(),D=Do(l,{relative:d});return z.useCallback(P=>{if(Lm(P,s)){P.preventDefault();let V=u!==void 0?u:xr(S)===xr(D);v(l,{replace:V,state:f,preventScrollReset:h,relative:d,viewTransition:m})}},[S,v,D,u,f,s,l,h,d,m])}function $m(l,a){a===void 0&&(a={});let s=z.useContext(pd);s==null&&we(!1);let{basename:u}=Gm(Cs.useViewTransitionState),f=Do(l,{relative:a.relative});if(!s.isTransitioning)return!1;let h=wt(s.currentLocation.pathname,u)||s.currentLocation.pathname,d=wt(s.nextLocation.pathname,u)||s.nextLocation.pathname;return xo(f.pathname,d)!=null||xo(f.pathname,h)!=null}const ei="エキコサスセタチテハヒフヘムヨロワンㄹㅇ力",nl="ㅏㅐㅑㅒㅓㅔㅕㅖㅣㅗㅛㅜㅠㅡ",vd=983040,Ds=ei.length+1;function kt(l){const a=[...l];let s="";for(let u=0;u<a.length;u++){const f=ei.indexOf(a[u]),h=nl.indexOf(a[u+1]);if(f<0||h<0){s+=a[u];continue}let d=ei.indexOf(a[u+2]);nl.includes(a[u+3]||" ")&&(d=-1),s+=String.fromCodePoint(vd+(f*nl.length+h)*Ds+d+1),u+=d<0?1:2}return s}const Mn=l=>l.replace(/[\u{F0000}-\u{F3FFF}]/gu,a=>{const s=a.codePointAt(0)-vd,u=Math.floor(s/Ds),f=s%Ds;return ei[Math.floor(u/nl.length)]+nl[u%nl.length]+(f?ei[f-1]:"")});function ev(l,a){let s=0,u=0;for(const f of l){if(u>=a)break;u+=Mn(f).length,s+=f.length}return s}const nv={Kar:"力ㅏㄹ",Han:"ハㅏン",Yongham:"ヨㅗㅇハㅏム",Shiyongham:"サハㅣヨㅗㅇハㅏム",Sekai:"サㅔ力ㅏㅣ",Kana:"力ㅏンㅏ",Yinee:"ヨㅣンㅣ"},tv={八:"ハ",匕:"ヒ",口:"ロ",工:"エ",l:"ㄹ"},rv={N:"noun",V:"verb",ADJ:"adjective",ADV:"adverb",NUM:"numeral",C:"conjunction",PPR:"proper noun",AFF:"affix",P:"pronoun",PTC:"particle",ADP:"adposition",AUX:"auxiliary",I:"interjection",PHR:"phrase",DET:"determiner"},lv={PHR:"phrase",I:"phrase"},Bf={food:"apple,banana,coffee,cola,drink,eat,food,food and drink,fruit,mango,mangosteen,melon,milk,papaya,pizza,rice,spice,strawberry,tea,watermelon,water",animal:"animal,bird,bull,cat,cockroach,deer,dog,dolphin,eagle,fish,insect,puma,snake,whale,wolf",nature:"air,cloud,day,earth,fire,flower,forest,fog,grass,leaf,moon,mountain,moss,ocean,river,sea,sky,star,sun,sunflower,tree,wind,stone",people:"ancestor,baby,boss,boy,brother,father,friend,girl,grandfather,grandmother,man,mother,parents,sister,woman",tech:"algorithm,capacitor,circuit,computer,data,diode,electricity,engine,network,quantum,system,tech,technology"},iv=Object.fromEntries("エ: キ:kh コ:g サ:s ス:j セ:ts タ:t チ:ch テ:d ハ:h ヒ:p フ:f ヘ:b ム:m ヨ:y ロ:r ワ:w ン:n ㄹ:l ㅇ:ng 力:k ㅏ:a ㅐ:ae ㅑ:wa ㅒ:yu ㅓ:eo ㅔ:e ㅕ:au ㅖ:ye ㅗ:o ㅛ:uo ㅜ:u ㅠ:aw ㅡ:eu ㅣ:i".split(" ").map(l=>l.split(":"))),Po=l=>[...kt(l)].map(a=>[...Mn(a)].map((s,u,f)=>u===0&&s==="ㅇ"&&f.length>1?"":iv[s]??s).join("")).join(""),ov=l=>nv[l]??l.replace(/[八匕口工l]/g,a=>tv[a]);function li(l,a,s="w",u="v1"){const f=new Set,h=[];for(const d of l.split(/\r?\n/)){const m=d.match(/^([^,]+),(?:"([^"]*)"|([^,]*)),([A-Z]+)(?:,([^,]*))?(?:,([^,]*))?(?:,([^,]*))?\s*$/);if(!m){d.trim()&&console.warn("baris dilewati:",d);continue}const[,v,S,D,P,V,I,H]=m,T=ov(v.trim()),L=(S??D).trim(),oe=[T,L.toLowerCase(),P].join("|");if(f.has(oe))continue;f.add(oe);const K=Object.keys(Bf).filter(Q=>Bf[Q].split(",").includes(L.toLowerCase()));h.push({id:s+String(h.length+1).padStart(4,"0"),hk:T,rom:Po(T),ipa:a(T),en:L,desc:"",type:lv[P]??"word",sub:rv[P]??P,status:(I==null?void 0:I.trim())||"active",replacedBy:(H==null?void 0:H.trim())||"",tags:[...V!=null&&V.trim()?V.trim().split(";"):[u],...K]})}return h.sort((d,m)=>d.en.localeCompare(m.en))}function av(l,a){const s=l.map(u=>({...u}));for(const u of a){const f=u.en.toLowerCase().split("; "),h=s.filter(m=>m.id.startsWith("w")&&f.includes(m.en.toLowerCase())),d=h.filter(m=>m.hk===u.hk);d.slice(0,1).forEach(m=>{m.core=!0,m.status="active",m.replacedBy="",m.tags=[...m.tags,"v2"]}),d.length||s.push({...u,core:!0}),h.filter(m=>m.hk!==u.hk&&m.sub===u.sub).forEach(m=>{m.status="obsolete",m.replacedBy=(d[0]??u).id})}return s.sort((u,f)=>u.en.localeCompare(f.en))}const sv=`\uFEFFワㅗサハㅣ,adult,N
ンㅏ,air,N
スㅖム匕ㅛ,alcohol,N
フㅗㅣン,algae,N
ㅇㅔロㅗム,algorithm,N
サㅣム,all,NUM
フㅣテㅔ,alliance,N
フㅣコㅓン,alloy,N
ㅣムㅣ,already,ADV
テㅔムㅗ,although,C
ㅇㅏムㅔロㅣ力ㅏ,America,PPR
ロㅒン,ancestor,N
ンㅏン,and,C
ヒㅜム,angry,ADJ
ンㅐム,animal,N
ンㅐム,animal,V
タㅓンテㅏ,answer,V
ハㅐフㅔ,antidote,N
ヒㅣコㅜ,apple,N
セㅔハㅏン,archer,N
テㅔロㅏ,archive,N
八ㅏム,arm,N
フㅒム,artefact,N
ハㅏンサハㅣ,artist,N
ㅇㅏサㅖ,Asia,PPR
ㅇㅏサㅖサハㅣ,asian,N
ムㅐンンㅐテㅏ,ask,V
ムㅐンハㅏテㅏ,ask,V
フㅣロㅗ,assassin,N
コㅗロㅜタㅔ,asteroid,N
ヨㅐヒㅜスㅠ,"astral warship",N
ㅇㅏㅜサタロㅏㄹㅖ,Australia,PPR
ンㅏハㅏン,baby,N
匕ㅛ,bad,ADJ
ムㅔヨンㅔ,bad,ADJ
サハㅣ匕ㅛ,"bad person",N
サㅏフㅜ,bamboo,N
キㅣコㅜ,banana,N
ヨㅗㅇチハㅣ,"bank account",N
ヨㅔスロㅔ,bass,N
ヨㅔスロㅔ,bass,N
ヨㅔスロㅔ,bass,N
ヨㅔスロㅔ,"bass drum",N
ハㅣコㅔ,battery,N
ㅇㅣムンㅣテㅏ,be,V
ヘㅖコ,beacon,N
ハㅏンㅏ,beautiful,ADJ
ㅇㅣヒㅜ,beautiful,ADJ
ンㅣムヨㅗ,because,AFF
ンㅣチハㅣテㅏ,begin,V
フㅔㅇ力ㅏロ,bicycle,N
ワㅗ,big,ADJ
ワㅗム,big,AFF
ヘㅑコ,biome,N
チㅏ,bird,N
ㄹㅐエハㅓ,bisexual,ADJ
フㅕコ,boss,N
ヒㅕㅇ,bottle,N
ムㅣサハㅣ,boy,N
ロㅐワㅗ,brave,ADJ
ロㅐワㅗ,brave,ADJ
ヘㅡロㅏスㅣㄹ,Brazil,PPR
セㅣハㅏ,breeze,N
サㅓチㅐ,broom,N
テㅣテㅣ,brother,N
ヘㅡロㅜンㅔ,Brunei,PPR
チハㅣ,building,N
ロㅐワㅗ,bull,N
ロㅐワㅗ,bull,N
ロㅐワㅗ,bull,N
ヨㅣンワㅓヨ,but,C
テㅏン,but,PTC
テㅏン,but,PTC
ハㅏテハㅣテㅏ,buy,V
力ㅏフㅔㅣチハㅣ,cafe,N
ムㅏム,calm,ADJ
力ㅏンㅏテㅏ,Canada,PPR
力ㅏンタㅣン,canteen,N
ハㅏンㅏン,canyon,N
セㅗロㅏ,capacitor,N
力ㅏロㅜ,car,N
力ㅏロㅜ,car,N
ムㅗテㅏ,carry,V
力ㅔササㅔ,cashier,N
ンㅔ力ㅗ,cat,N
ハㅏンテㅏ,catch,V
セㅣテㅠ,chair,N
ヨㅗンテㅏ,change,V
ヒㅗタㅏ,charming,ADJ
チㅖコタ,checkpoint,N
ムㅓ力サハㅣ,chef,N
セハㅗㅇコㅛ,China,PPR
サㅣフㅣ,circuit,N
セㅕン,civilisation,N
チㅐコㅏ,claw,N
ムㅔンコㅜ,clean,ADJ
セㅏコㅗ,clockwork,N
ロㅔエㅗ,close,ADJ
ロㅔムテㅏ,close,V
ロㅔエㅗ,close,N
ロㅔエㅗ,close,V
ロㅔエㅗ,close,N
ロㅔエㅗ,"close down",V
ロㅔエㅗ,"close off",V
サハㅣコㅜスㅗ,clothes,N
スㅏㅣ,cloud,N
スㅏㅣ,cloud,N
スㅏㅣ,cloud,N
スㅏㅣ,cloud,V
ヘㅗテㅐ,cockroach,N
力ㅏフㅔㅣ,coffee,N
力ㅡㄹㅡ,cola,N
ムㅗムㅏ,cold,N
力ㅜロㅜテㅏ,come,V
ロㅔンテㅏ,"come back",V
セㅔハㅏン,comet,N
ロㅗテㅏ,compass,N
力ㅗムヒㅜタㅏ,computer,N
力ㅗンテㅗム,condom,N
コㅣテㅏ,continue,V
コㅣフㅔ,"coral bean",N
ロㅗテㅔン,core,N
ロㅠフ,cosmos,N
タㅜサハㅣ,couple,N
タㅣコㅏ,courage,N
セㅣタㅣㅇ,cover,N
フㅠロン,craft,V
テㅔムㅗ,creature,N
ヨㅗㅇンㅡㄹ,credit,N
ムㅓテㅏ,cry,N
コㅣロㅔ,crystal,ADJ
ムㅡセㅐ,cube,N
ムㅡセㅐ,"cube root",N
タㅒコ,culture,N
サハㅣハㅏチハㅣ,customer,N
タㅐンテㅏ,dance,N
タㅐム,dangerous,ADJ
コㅏ,dark,ADJ
テㅏフㅣ,data,N
ムㅏサㅣ,day,N
力ㅏヒ,death,N
ヨㅗㅇムㅏㄹ,debit,V
テㅐムㅜ,deer,N
ヨㅐヒㅜスㅠ,democracy,N
ヨㅐヒㅜスㅠ,democrat,N
ヨㅐヒㅜスㅠ,democratic,ADJ
ヨㅐヒㅜスㅠ,"Democratic Party",N
ヨㅐヒㅜスㅠ,"democratic republic",N
ヨㅐヒㅜスㅠ,democratise,V
コㅓロㅜ,desert,N
ムㅜㄹヨㅔ,despite,ADP
ヘㅕロ,destiny,N
ムㅕタ,die,V
力ㅕロ,dimension,N
コㅐフㅣ,diode,N
ムㅗコㅜ,dirty,ADJ
ムㅔヨンㅔテㅏ,dislike,V
ヨㅔスロㅔ,divorce,N
ヨㅔスロㅔ,divorce,V
力ㅣサハㅣ,doctor,V
ㅇㅣンㅜ,dog,N
ムㅗフㅣ,dolphin,N
ロㅔエㅗ,doubt,AFF
ロㅔエㅗ,doubt,N
フㅖロ,dragon,N
ムㅜム,dream,V
ムㅑセ,dreamtime,PPR
スㅖムテㅏ,drink,V
スㅖム,drink,N
サハㅣハㅜㅣテㅏ,drive,V
サハㅣハㅜㅣ,driver,N
コㅣタㅏ,dry,ADJ
ヘㅠコ,dungeon,N
コㅔハㅣ,eagle,N
ンㅣサㅣ,early,ADJ
タㅏ,earth,N
テㅔロㅏン,earthquake,V
ヘㅏム,east,N
ムㅔサㅣ,easy,ADJ
ムㅓ力テㅏ,eat,V
ロㅗハㅣ,echo,N
ヒㅏㄹ,eight,NUM
ヒㅏㄹ力ㅗ,eighth,ADJ
サハㅣ工ㅔン力ㅣ,electrician,N
ㅇㅔン力ㅣ,electricity,N
ㅇㅔン力ㅣテㅏ,electrocute,V
ンㅡㅓエㅡ,elegance,N
ンㅡㅓエㅡ,elegant,ADJ
ンㅡㅓエㅡ,elegantly,ADV
"サㅣヒ ㅇㅣチハㅣ",eleven,NUM
コㅓンテㅏ,empire,N
サㅣテㅏ,end,N
コㅠロ,enemy,N
コㅖン,energy,N
ムㅗ力ㅗ,engine,N
ヨㅒタ,enlightenment,N
タㅐチハㅣテㅏ,enter,V
タㅜロ,entrance,N
ヨㅛム,eternity,N
コㅏム,Europe,PPR
コㅏムサハㅣ,european,N
サㅣムンㅔ,every,ADJ
ヨㅗㅇ,exchange,V
タㅏロ,exit,N
ㅇㅏタㅏ,eyes,N
コㅜスㅗ,fabric,N
テㅠサ,faction,N
セㅔセヨㅣ,fan,N
テㅓヨハㅏ,fantastic,ADJ
ロㅏン,far,ADJ
コㅛサハㅣ,farmer,N
タㅓムㅏ,fast,ADJ
サㅠン,fate,N
ヒㅏヒㅏ,father,N
フㅔム,fear,V
セㅏロㅜ,feather,V
ワㅣムテㅏ,feel,V
ワㅜ力ㅗ,fifth,ADJ
サㅏンテㅏ,find,V
ヒㅏ,fire,N
ㅇㅣチハㅣ力ㅗ,first,ADJ
フㅣ,fish,N
ワㅜ,five,NUM
コㅜスㅗコㅛ,flag,N
ハㅏン,flower,N
ハㅏン,flower,V
力ㅏロㅜコㅏンテㅏ,fly,V
ムㅓロㅜ,fog,N
ムㅓ力,food,N
"ムㅓ力 ンㅏン スㅖム","food and drink",N
キㅏン,forest,N
フㅔタㅐテㅏ,forget,V
サハㅏ,four,NUM
サハㅏ力ㅗ,fourth,ADJ
サハㅏ力ㅗ,fourth,ADJ
サハㅏ力ㅗ,fourth,ADJ
フㅔㅣロㅏン,France,PPR
セㅔロㅜン,frequency,N
ヘㅏン,friend,N
ムㅣハㅏ,friendship,N
サㅐコㅜ,fruit,N
サㅐコㅜ,fruit,N
ハㅓムㅜ,fungus,N
ムㅣヨㅕㄹ,galaxy,N
ロㅡンテㅣ,gallon,N
ハㅏンコㅛ,garden,N
ㄹㅐエハㅓ,gay,ADJ
ㄹㅐエハㅓ,gay,ADJ
ㄹㅐエハㅓ,gay,ADJ
スㅔロムㅏン,Germany,PPR
スㅔロムㅏン,Germany,PPR
キㅔテㅏ,get,V
ムㅏハㅏン,girl,N
ムㅓチハㅣテㅏ,give,AUX
ロㅐハㅣ,glacier,N
タㅔㅓ力ㅗ,glass,N
ヘㅔフㅏン,glassworks,N
タㅓサハㅣ,go,V
タㅓサハㅣ,go,V
タㅓサハㅣ,go,V
タㅓサハㅣテㅏ,go,V
タㅓサハㅣ,go,V
タㅓサハㅣ,go,V
ンㅡㅓエㅡ,good,ADJ
ムㅔヨンㅏ,good,N
ムㅔヨンㅏ,good,N
ンㅡㅓエㅡ,good,ADJ
ムㅔヨ,good,ADJ
"ムㅔヨㅏチハㅣム ヨㅗ","good morning",I
ムㅔヨㅏチハㅣム,"good morning",I
サハㅣムㅔヨ,"good person",N
ムㅔヨスㅣㅏ,goodbye,I
チㅣサヒㅓワ,graffiti,N
ヒㅏヒㅏワㅗ,grandfather,N
ムㅏムㅏワㅗ,grandmother,N
サㅏン,grass,N
ハㅏコㅓン,gravity,N
ヒㅗサハㅣ,guard,V
ムㅣコㅏ,guardian,N
サㅠロ,guild,N
ムㅔヨㅣ,happy,ADJ
ムㅔヨㅣ,happy,ADJ
"ムㅔヨ ヘㅏㅗムㅣヨㅏン","happy new year",PHR
ロㅐム,hard,ADV
ムㅡヨ,harmony,N
ハㅔタムㅜ,"hate speech",N
ハㅏムテㅏ,have,V
サㅣ,he/she/it/etc,P
タㅐンテㅏ,hear,V
ハㅓチハㅏテㅏ,hear,V
ロㅏム,heavy,ADJ
ムㅔヨコㅏ,hello,I
"ムㅔヨコㅏ ヨㅗ",hello,I
ムㅔヨコㅏ,hello,I
"ムㅔヨコㅏ ンㅐ?",hello?,I
ムㅐンコㅜテㅏ,help,N
ヨㅓコㅣ,here,N
ヨㅓコㅣ,here,PPR
ヨㅓコㅣ,here,ADV
ㅇㅣサㅔ力ㅏㅣ,hereafter,ADV
チㅏムテㅏ,hold,V
サハㅣチハㅣ,home,N
ㄹㅐエハㅓ,homoerotic,ADJ
ヒㅏム,hope,V
ロㅔフㅏ,horn,N
ヒㅕㅇチハㅣ,hospital,N
タㅐムㅏ,hot,ADJ
タㅔㄹ,hotel,N
ハㅣフㅔ,hourglass,N
サハㅣチハㅣ,house,N
ンㅏ力ㅏ,how,ADV
ンㅏ力ㅏ,"how much/how many",PPR
サハㅣ,human,N
ㅇㅏタㅏサハㅣ,i,P
ヨㅣ,i,P
タㅓンㅐ,if,AFF
セㅔフㅣ,illusion,N
ムㅏㄹ,in,ADP
ムㅏㄹ,in,ADP
ムㅏㄹ,in,ADP
ㅇㅣンテㅗ,India,PPR
ヨㅣンンㅣ,Indonesia,PPR
フㅣテㅔ,inkstone,N
ンㅐサㅏ,insect,N
ロㅐワㅗ,integrity,N
ロㅐワㅗ,integrity,N
ンㅐ?,"interrogative particle",ADP
ンㅐ,"interrogative particle",PTC
ムㅐコロ,inventory,V
ワㅜタㅔ,island,N
ワㅔフㅣ,island,ADJ
ㅇㅣタㅏㄹㅔ,Italy,PPR
ンㅣコㅛ,Japan,PPR
フㅣハㅏ,joy,N
チㅓムテㅏ,jump,V
ムㅣサㅣ,jungle,N
スㅜコテㅏ,kill,V
スㅜコテㅏ,kill,V
ハㅏム,kind,ADJ
ロㅏスㅏ,king,N
ハㅣロㅏ,kingdom,N
サハㅣチハㅣンテㅏ,kiss,V
サハㅣチハㅣン,kiss,N
キㅐンテㅏ,know,V
ハㅏンコㅛ,Korea,PPR
テㅖコム,laboratory,N
コㅛ,land,N
コㅛ,land,N
コㅗ,language,N
ロㅔサㅣ,late,ADJ
ハㅏハㅏテㅏ,laugh,V
テㅕン,law,N
サハㅣハㅏヒ,leader,N
セㅐンタㅗチ,leaf,N
ロㅡンテㅣ,leaf,V
ロㅡンテㅣ,leaf,N
ロㅡンテㅣ,leaf,V
ロㅡンテㅣ,leaf,N
ロㅡンテㅣ,leaf,N
ロㅡンテㅣ,leaf,N
ロㅡ,leaf,N
キㅒテㅏ,learn,V
キㅒムテㅏ,learn,V
キㅒ,learning,N
チハㅜテㅏ,leave,V
サㅔンサㅔヨ,lecturer,N
サㅏン,left,N
サㅑロ,legend,N
セㅣフㅣ,lens,N
ㄹㅐエハㅓ,lesbian,N
ㄹㅐエハㅓ,lesbian,ADJ
ㄹㅐエハㅓ,lesbian-ly,ADV
ムㅜタスㅏ,letter,N
ロㅖム,level,N
チㅐコㅛ,library,N
ヒㅣ,light,N
ハㅣコㅓ,light,ADJ
タㅣム,light,ADJ
コㅓフㅔン,lightning,N
ムㅔヨテㅏ,like,V
ロㅗム,lone,ADJ
ロㅐハㅓ,loneliness,N
力ㅒ,long,ADJ
タㅐコㅜテㅏ,look,V
ロㅔタㅏテㅏ,lose,V
サハlエㅏㅣ,love,N
サハlエㅏㅣテㅏ,love,V
ンㅡㅓエㅡ,luxuriate,V
ンㅡㅓエㅡ,luxurious,ADJ
ンㅡㅓエㅡ,luxury,N
コㅗンㅔム,mail,N
ハㅏムテㅏ,make,V
ハㅏムテㅏ,make,V
ムㅏㄹㅏヨサㅖ,Malaysia,PPR
ンㅔハㅏン,man,N
ムㅏㅇコㅜ,mango,N
ムㅏㅇコㅜ,mangosteen,N
ハㅏフㅣ,manuscript,N
ムㅖロ,map,N
ハㅏチハㅣ,market,N
ムㅡセㅐ,mass,ADJ
ムㅡセㅐ,mass,N
ムㅡセㅐ,mass,N
ムㅡセㅐ,"mass dawdling",V
ムㅡセㅐ,masses,N
ンㅗチㅗ,masturbate,V
ンㅗチㅗ,masturbation,N
ンㅏム,maybe,I
ムㅡセㅐ,maze,N
ンㅣムテㅏ,mean,V
ンㅣムㅣ,meaning,N
テㅣンㅣムㅣ,meaningful,ADJ
テㅣンㅣムㅣンㅔ,meaningless,ADJ
ムㅔコㅜ,melon,N
ロㅣテㅏ,memory,N
テㅔコㅗ,metal,N
ムㅔサㅣ力ㅗ,Mexico,PPR
ヨハㅗㅇ,middle,ADJ
ロㅐワㅗ,migrate,V
ロㅐワㅗ,migration,ADJ
ロㅐワㅗ,migration,N
ㅇㅜヨㅜ,milk,N
ㅇㅜヨㅜ,milk,N
ㅇㅜヨㅜ,milk,N
ㅇㅗコㅜ,milk,N
ㅇㅜヨㅜ,milk,N
ㅇㅜヨㅜ,milk,N
ㅇㅜヨㅜ,milk,N
ㅇㅐタㅡ,milking,N
ㅇㅜヨㅜ,milky,ADJ
ムㅣンㅣ,mini-,AFF
ㅇㅔコㅓ,mirror,N
フㅜスㅣン,miss,N
サㅏヘㅣサハㅣテㅏ,miss,V
フㅖサ,mission,V
サㅓンサㅐㅇンㅣム,mister,N
ヨㅗㅇ,money,N
ムㅐンコㅣ,month,N
ムㅜン,moon,N
ムㅗン,more,AFF
ムㅗンンㅔ,more,AFF
ムㅔヨサㅣ,morning,N
ムㅐハㅣ,moss,N
ムㅏムㅏ,mother,N
ムㅗ力ㅗフㅔㅇ力ㅏ口,motorcycle,N
サㅏム,mountain,N
ロㅐハㅏ,"mountain pass",N
ムヨㅓ,mouth,N
ムㅣテㅏ,move,V
サン.,mr.,N
"フㅜスㅣン ンㅏン サㅓンサㅐㅇンㅣム","mr. and mrs.",N
フン.,mrs.,N
ムㅜセㅏ,museum,N
フㅠム,mystery,N
サハㅜㅣ,name,N
サハㅜㅣテㅏ,name,V
チハㅣム,near,AFF
ンㅣムテㅏ,need,ADV
ヨㅓサハㅣ,neighbour,V
ンㅔテㅡロㄹㅏン,Netherlands,PPR
サㅣロㅔ,network,N
ムㅣヨㅏン,new,ADJ
ムㅣヨ,new,ADJ
タㅏムㅏ,night,N
ハㅓコㅏン,nightmare,N
力ㅏㅜ,nine,NUM
力ㅏㅜ力ㅗ,ninth,ADJ
ンㅔ,no,I
サハㅣンㅔ,nobody,P
サハㅣンㅔ,nobody,P
ンㅔム,none,AFF
ンㅏム,north,N
ㅣムㅏ,now,ADJ
ㅣムㅏ,now,N
ㅣムㅏ,now,ADV
ㅣムㅏ,now,C
サㅜタスㅏ,number,N
ㅇㅡㄹ,"object particle",ADP
ㄹㅡㄹ,"object particle",ADP
ㅇㅜムㅣワㅗ,ocean,N
ンㅗ,of,ADP
ンㅗ,of,ADP
ンㅗ,of,ADP
ンㅗ,of,ADP
ンㅗ,of,ADP
ンㅔㄹㅣㅇㄹㅔヨ,offbeat,ADJ
ンㅔㄹㅣㅇㄹㅔヨ,offbeat,ADJ
ヨㅗㅇチハㅣ,office,N
ムㅏロㅐ,old,ADJ
サㅣヒ,on,ADP
ㅇㅣチハㅣ,one,NUM
タㅐムテㅏ,open,V
ワㅏン,or,C
ワㅏン,or,C
ワㅏン,or,C
ワㅔロㅗㅣ,orbit,V
スㅓㅇスㅏヘㅓヘ,orthography,N
ㅇㅏンヨㅏ,other,N
ㅇㅏンヨㅏ,other,ADJ
ㅇㅏンヨㅏ,other,P
ㅇㅏンヨㅏ,other,DET
チハㅜ,out,ADP
コㅕタ,outpost,N
テㅔ,own,DET
ハㅏチハㅣワㅗ,palace,N
ヒㅏン,pan,N
ムㅜコㅜ,papaya,N
ロㅡンテㅣ,paper,N
ロㅡンテㅣ,paper,N
ロㅡンテㅣ,paper,N
ロㅡンテㅣ,paperwork,N
ムㅏムㅏヒㅏヒㅏ,parents,N
ンㅏンコㅏ,park,N
ヨㅠム,party,N
八ㅜㅣ,passenger,N
ムㅏムㅣ,peaceful,ADJ
ヒㅣコㅛ,Philippines,PPR
ムㅒロ,philosophy,N
ヒㅏコㅜ,pillar,N
サハㅣ力ㅏロㅜコㅏン,pilot,N
ヒㅖセㅏ,pizza,N
テㅔサㅗ,place,N
力ㅏロㅜコㅏン,plane,N
コㅣヨㅏ,plant,N
テㅔムㅜㄹ,plasma,N
ハㅣコㅜテㅏ,play,V
ハㅣコㅜサハㅣ,player,N
ムㅡン,"plural indicator",AFF
サハㅣサハㅣ,population,N
ンㅏンㅏ,port,V
チㅠロ,portal,N
サㅓ,"possessive marker",AFF
タㅗ,"possessive marker",AFF
フㅓタフㅣ,pot,N
ㄹㅏㅗサハㅣワㅗ,principal,N
フㅔテㅏ,prism,N
コㅗハㅏ,protocol,N
ロㅐム,proud,ADJ
スㅖムチハㅣ,pub,N
ロㅜテㅏ,pull,V
ヒㅡムㅏ,puma,N
ヒㅜテㅏ,push,V
タㅏムテㅏ,put,V
ㅇㅔフㅣタㅏ,quantum,N
ㅇㅔフㅣタㅏ,quantum,N
ロㅏタㅜ,queen,N
サㅕンタ,quest,N
スㅏ,rain,V
ロㅜテㅏ,read,N
スㅣンスㅏンㅐ?,really,I
スㅣンスㅏ,really,ADV
ムㅔンヨㅜテㅏ,reason,V
ムㅔンヨㅜ,reason,N
テㅣムㅔンヨㅜ,reasonable,ADJ
ロㅐフㅣ,rebellion,N
ヘㅏンテㅏ,receive,V
チハㅗ力ㅗ力ㅔヨ,rectangular,ADJ
コㅗハㅏン,reflection,N
サㅒム,region,N
ロㅒコ,relic,N
ロㅐムテㅏ,remember,V
セㅔコㅏ,republic,N
ロㅠサ,respawn,V
ヨㅜムテㅏ,rest,N
ムㅓ力チハㅣ,restaurant,N
テㅠロ,revolution,N
ムㅓ,rice,N
ハㅜㅣテㅏ,ride,V
ムㅣン,right,N
ロㅐワㅗ,risk-taker,N
ヘㅖム,ritual,N
ㅇㅔハㅣ,river,N
ロㅔ,river,N
スㅏヨコㅓ,roof,N
力ㅏロテㅏ,rotate,V
サハㅔㅇ,run,N
サハㅔㅇテㅏ,run,V
ロㅜサㅖ,Russia,PPR
サㅔム,safe,ADJ
サㅏ,sand,N
ムㅓㄹテㅏ,say,V
チㅒロ,scholar,N
キㅒチハㅣ,school,N
サハㅣキㅒコㅜスㅗ,"school uniform",N
ハㅔ力ハㅓ,scissors,N
力ㅏンㅏ,script,N
セㅣロㅗ,scroll,N
ㅇㅜムㅣ,sea,N
ㅇㅜムㅣ,sea,N
ㅇㅜムㅣ,sea,N
ンㅣ力ㅗ,second,ADJ
タㅐンテㅏ,see,V
ハㅏチハㅣンㅡㄹテㅏ,sell,V
サハㅣハㅏチハㅣ,seller,N
セㅏンテㅏ,send,V
テㅒロ,settlement,N
力ㅣ,seven,NUM
力ㅣ力ㅗ,seventh,ADJ
サハㅣエㅣタㅔテㅏ,sex,V
サハㅣエㅣタㅔ,sex,N
ㅇㅣタㅔ,sexy,ADJ
ハㅏチハㅣ,shop,N
チハㅣン,short,ADJ
ヨㅐコㅜテㅏ,show,V
サㅏムㅗ,shy,ADJ
コㅔサㅣン,signal,N
ㅇㅣンハㅏム,silence,V
サㅣロㅔン,siren,N
ムㅐㅣムㅐ,sister,N
ムㅐㅣムㅐ,sister,N
ムㅐㅣムㅐ,sister,N
ムㅐㅣムㅐ,sister,N
ㄹㅣㄹㅣ,sister,N
ムㅐㅣムㅐ,sister,N
ムㅐㅣムㅐ,sister-in-law,N
ムㅐㅣムㅐ,sister-in-law,N
ムㅐㅣムㅐ,sister-in-law,N
ムㅐㅣムㅐ,sisterhood,N
ムㅐㅣムㅐ,sisterly,ADJ
ムㅐㅣムㅐ,sisters,N
サㅣタㅏ,sit,V
ㄹㅣㅜ,six,NUM
ㄹㅣㅜ力ㅗ,sixth,ADJ
コㅏン,sky,N
コㅏン,sky,N
ムㅣテㅏ,sleep,V
力ㅜロㅠ,slim,ADJ
ムㅗタㅏ,slow,ADV
サㅣヒ,small,ADJ
サㅣヒム,small,DET
キㅐム,smart,ADJ
ムㅣテㅣ,"smile with teeth",V
サㅏチㅏ,snake,N
セㅗフ,soap,N
ンㅏム,some,DET
セㅔロㅜ,sorrow,N
チㅏム,south,N
ㅇㅔサヒㅏンㅖ,Spain,PPR
ㅇㅔサヒㅏンㅖ,Spain,PPR
ㅇㅔサヒㅏンㅖ,Spain,PPR
ムㅓㄹハㅏテㅏ,speak,V
ムㅔテㅔコ,spectrum,N
コㅣロㅔ,spice,N
ヨㅠサ,spirit,N
スㅜン,spoon,V
ロㅣタㅏ,stand,V
セㅏ,star,N
ヨㅓコ,station,N
サㅏチハㅣテㅏ,stay,V
ヒㅏヒㅏサㅣヒ,step-father,N
ムㅏムㅏサㅣヒ,step-mother,N
ムㅡセㅐ,stone,N
ムㅡ,stone,N
サㅣムテㅏ,stop,V
フㅔロㅜ,storm,V
テㅏム,straight,N
チㅣコㅜ,strawberry,N
コㅓロ,street,N
ロㅔエㅗ,strict,ADJ
ロㅔエㅗ,strictly,ADV
ロㅔエㅗ,strictness,N
ロㅐワㅏ,strong,ADJ
サハㅣキㅒ,student,N
サㅣキㅒテㅏ,study,N
ヘㅓヘㅓ,stupid,N
ㅇㅡン,"subject particle",PTC
ンㅡン,"subject particle",PTC
サハㅣ力ㅏヒ,suicide,N
サハㅣ力ㅏヒテㅏ,suicide,V
力ㅏン,Sun,N
ハㅏン力ㅏンㅏ,sunflower,N
ハㅏチハㅣワㅗ,supermarket,N
ヒㅏンㅔ,surprise,V
テㅔエㅠ,sweaty,ADJ
ムㅡセㅐ,swordfighting,N
ムㅣテㅔ,system,N
ムㅡセㅐ,table,N
サㅏムテㅏ,take,V
チハㅏ,tea,N
サㅔンテㅏ,teach,V
ㄹㅏㅗサハㅣ,teacher,N
コㅖム,tech,N
力ㅒフ,technology,N
サハㅣサㅣヒ,teenager,N
サハㅣサㅣヒ,teenager,N
ムㅓㄹハㅏテㅏ,tell,V
サㅣヒ,ten,NUM
サㅣヒ力ㅗ,tenth,ADJ
タㅏヨコㅛ,Thailand,PPR
サㅣムㅏ,then,N
ロㅖム,theory,N
ヨㅐコㅣ,there,ADV
サㅣムンㅔ,therefore,ADV
サㅣムㅡン,they,P
ンㅐムテㅏ,think,V
サㅏム力ㅗ,third,ADJ
ムㅔロㅏ,thoughtform,N
ヨㅐヒㅜスㅠ,thoughtfulness,N
ヨㅐヒㅜスㅠ,thoughtfulness,N
サㅏム,three,NUM
タㅓヨテㅏ,throw,V
ロㅏンハㅣ,"thunder and rain",V
サㅏ力ㅏン,time,N
サㅏ力ㅏン,time,N
サㅏ力ㅏン,time,N
サㅏ力ㅏン,time,N
サㅏ力ㅏン,time,N
サㅏ力ㅏン,time,N
サㅏ力ㅏンンㅔ,timeless,ADJ
テㅏ,to,ADP
テㅏ,to,ADP
ㅣムㅏサㅣ,today,ADV
ンㅣムㅏ,tomorrow,ADV
タㅓチテㅏ,touch,V
タㅏワㅓ,tower,V
サㅐフㅓン,toxin,N
ヨㅗㅇテㅏ,trade,V
力ㅏロㅜ力ㅒ,train,N
ㄹㅐエハㅓ,transgender,ADJ
ㄹㅐエハㅓ,"transgender person",N
ㄹㅐエハㅓ,"transgender person",N
キㅐ,tree,N
チㅣㅇコㅜ,"true friend",N
ヨㅐヒㅜスㅠ,trustworthiness,N
ヨㅐヒㅜスㅠ,"trustworthy person",N
テㅓンテㅏ,try,V
ロㅜテㅏ,turn,N
タㅐンㅣ,tusk,N
"サㅣヒ ンㅣ",twelve,NUM
ンㅣ,two,NUM
ムㅔンキㅐテㅏ,understand,I
"ㅇㅗ力ㅗコㅛ ㅜンㅣ","United Kingdom (UK)",PPR
"ㅇㅏムㅔロㅣ力ㅏ ㅜンㅣ","United States of America (USA)",PPR
ㅜンㅣ,unity,N
ヨㅗンテㅏ,use,V
スㅣンスㅏ,very,ADJ
スㅣンンㅔ,very,PTC
フㅖタンㅏム,Vietnam,PPR
フㅖタンㅏム,Vietnam,PPR
フㅖタンㅏム,Vietnam,PPR
ヨㅖサ,"village affix",AFF
ムㅖチ,virtue,N
フㅣンテㅔ,virus,N
コㅗフㅏン,volcanic,ADJ
タㅏンテㅏ,wait,V
タㅐムテㅏ,"wake up",V
コㅓテㅏ,walk,V
ムㅐンテㅏ,want,V
サㅣムㅏ,warm,ADJ
タㅏコㅓ,warrior,N
スㅖ,water,N
スㅖ,water,N
サㅡコㅜ,watermelon,N
ヨㅕコ,waypoint,N
ヨㅣムㅡン,we,P
ヨㅣムㅡン,we,P
ヨㅣムㅡン,we,P
ロㅐワㅔ,weak,ADJ
ンㅡㅓエㅡ,wealth,N
ンㅡㅓエㅡ,wealthily,ADV
ンㅡㅓエㅡ,wealthy,ADJ
サㅣコㅣ,week,N
ムㅔヨ力ㅜロㅜ,welcome,I
コㅏム,west,N
スㅖムㅏ,wet,ADJ
ハㅣロㅜ,whale,V
ンㅏンㅣ,what,P
Kar,wheel,N
ンㅏㄹサㅏ,when,P
ンㅏロㅏ,where,P
ヘㅏㅣサㅡ,white,ADJ
ヘㅏㅣサㅡ,white,ADJ
ンㅏンテㅔ,who,P
ンㅏムㅔン,why,P
力ㅜㅏン,wide,ADJ
ワㅏ,wind,N
ワㅣロㅗ,wing,N
チㅖム,wisdom,N
ワㅣム,wish,V
テㅏㄹ,with,ADP
テㅏㄹ,with,ADV
テㅏロㅡㄹ,within,ADP
テㅏンㅡㄹ,without,ADP
サㅐロㅜ,wolf,N
Han,woman,N
Yongham,work,N
ヨㅗンハㅏテㅏ,work,V
ヨㅗㅇハㅏムテㅏ,work,V
Shiyongham,worker,N
Sekai,world,N
サㅔ力ㅏㅣ,World,PPR
ヨㅓム,worry,V
ンㅔコㅜテㅏ,write,V
ンㅔムテㅏ,write,V
Kana,"writing system",N
ヘㅏㅗ,year,N
ヘㅏㅗンㅔ,year,N
ヨㅏ,yes,I
ヨㅏ,yes,I
ヨㅏ,yes,I
ヨㅏ,yes,I
Yinee,yes,I
サㅏムㅏ,yesterday,ADV
ンㅣムㅡン,you,P
ンㅣ,you,P
ㅇㅏンㅏタㅏ,you,P
ㅇㅓンㅜサㅣ,you,P
サㅣムㅣ,young,ADJ
ンㅓㄹ,zero,NUM
`,uv=`ヨㅣ,I,P
ンㅓン,you,P
サㅣ,he/she/it/etc,P
エㅣン,this,DET
コㅡン,that,DET
ンㅏㄹ,what,P
サㅣム,all,NUM
ンㅔ,no,I
エㅣタ,one,NUM
ンㅣ,two,NUM
サㅏム,three,NUM
ヘㅗン,four,NUM
ㅇㅗ,five,NUM
ㄹㅜ力,six,NUM
チㅣㄹ,seven,NUM
ヒㅏㄹ,eight,NUM
力ㅕ,nine,NUM
チㅏヒ,ten,NUM
ヘㅐ力,hundred,NUM
ムㅗン,many; more,DET
ㄹㅏㅇ,person; human,N
スㅖ,water,N
ヒㅏ,fire,N
テㅓㅇ,land; earth,N
コㅏン,sky,N
力ㅏン,sun,N
ムㅜン,moon,N
ンㅣタ,day,N
ムㅗ力,tree,N
チㅣヒ,house; home,N
エㅣヒ,mouth,N
ムㅏタ,eye; eyes,N
サㅗン,hand,N
サㅓム,heart,N
ムㅣㅇ,name,N
ムㅓ力,eat; food,V
スㅖム,drink,V
ハㅐㅇ,go,V
力ㅜㄹ,come,V
タㅐン,see,V
テㅣㅇ,hear,V
チㅣタ,know,V
ハㅏム,make,V
チㅜㄹ,give,V
フㅏン,sleep,V
タㅗタ,good,ADJ
ヒㅛㄹ,bad,ADJ
ワㅗㅇ,big,ADJ
サㅣヒ,small,ADJ
サㅣン,new,ADJ
ワㅏン,and,PTC
ハㅗ力,or,PTC
テㅏン,but,PTC
ンㅏム,if,PTC
エㅣンワㅣ,because,PTC
ンㅜン,topic,PTC
エㅡㄹ,object,PTC
力ㅏ,question,PTC
ㄹㅔ,past,PTC
チㅏㅇㄹㅐ,future,PTC
ムㅔン,plural,PTC
コㅔ,possessive,PTC
ヘㅜタ,not,PTC
ンㅔㅇ,can,PTC
ヘㅣタ,must,PTC
ヨㅗ力,want,PTC
ヨㅏ,also,PTC
ハㅔン,very,PTC
スㅣ力,only,PTC
ンㅐ,in,ADP
スㅐ,at,ADP
タㅜ,from,ADP
テㅕ,to,ADP
エㅜㄹ,we,P
タㅏム,they,P
サㅜエㅣ,who,P
ンㅏㄹテㅣ,where,P
ンㅏㄹサㅣ,when,P
ワㅐ,why,P
ンㅏㄹヨㅏㅇ,how,P
ンㅏ,which,P
ヨㅕ,some,DET
ヘㅖタ,other,DET
ムㅜエㅣ,every,DET
ㄹㅣㅇ,zero,NUM
チㅔン,thousand,NUM
ムㅏン,ten thousand,NUM
ヘㅏン,half,NUM
ンㅏ力,man,N
ンㅒ,woman,N
テㅔ力,child,N
ヘㅏ力,father,N
ムㅏ力,mother,N
テㅗㅇ,sibling,N
ヘㅏンヨㅜ,friend,N
力ㅏスㅜ力,family,N
サㅔン,teacher,N
ハㅏ力サㅔㅇ,student,N
エㅣサㅔㅇ,doctor,N
タㅕ,leader,N
テㅕㅇ,head,N
ムㅗ,hair,N
ンㅣㅇ,ear,N
ヘㅣタスㅣヒ,nose,N
コㅔㅇ,tooth,N
ムㅔㅇ,face,N
ヒㅔタ,arm,N
力ㅏ力,leg,N
スㅜ力,foot,N
テㅜㄹ,belly,N
ヒㅜエㅣ,back,N
ヒㅣ,skin,N
コㅗタ,bone,N
ハㅒタ,blood,N
タㅜムㅗㅇ,body,N
サㅓㅇ,voice,N
ワㅏㅇ,king,N
ヘㅣ,rain,N
ヒㅜㅇ,wind,N
ワㅜン,cloud,N
サㅔㄹ,snow,N
サㅔ力,stone,N
サㅏ,sand,N
サㅏン,mountain,N
力ㅗㅇ,river,N
ハㅐ,sea,N
ハㅜ,lake,N
ㄹㅣム,forest,N
チㅗ,grass,N
ハㅑ,flower,N
ヨㅔヒ,leaf,N
コㅔン,root,N
スㅗㅇ,seed,N
コㅑ,fruit,N
ヘㅏヒ,rice,N
ンㅒ力,meat,N
ヒㅏㄹㅏ,fish,N
ンㅗ力,bird,N
ムㅏ力ㅏ,dog,N
ムㅣエㅜ,cat,N
ㅇㅜ,snake,N
ムㅏㄹ,horse,N
ムㅜ,pig,N
テㅏㅇ,egg,N
ヨㅔム,salt,N
力ㅣム,metal,N
ヘㅣㅇ,ice,N
エㅏㅇ,light,N
エㅏム,dark,N
力ㅣ,air,N
ヘㅖㄹ,star,N
ムㅜㅇ,door,N
チㅏㅇ,window,N
サㅣㄹ,room,N
テㅐ,table,N
ヨㅣㅇ,chair,N
ㄹㅗ,road,N
サㅔㅇ,city,N
ㄹㅏㅇヘㅗン,village,N
力ㅜ力,country,N
ヒㅏサㅏタ,market,N
タㅔム,shop,N
ハㅏ力タㅏㅇ,school,N
ヘㅖㅇワㅗン,hospital,N
チㅔ力,book,N
サㅣㅇ,letter,N
スㅣ,paper,N
ヘㅜㅇ,pen,N
タㅜㅇ,picture,N
ムㅏㅇ,word,N
エㅜヨㅔン,language,N
チㅣン,money,N
エㅗタ,clothes,N
サㅔヒ,shoe,N
ヘㅕ,bag,N
テㅕン,knife,N
ヘㅔ,cup,N
チㅔ,car,N
サㅜン,boat,N
ハㅏㅇ力ㅣ,plane,N
力ㅖタ,bridge,N
力ㅣ力ㅐ,machine,N
ンㅕ,computer,N
テㅔンワㅏ,phone,N
ヨㅏ力,medicine,N
ムㅗタ力ㅏン,thing,N
チㅗサㅗ力,place,N
力ㅗン,work,N
サㅣ力ㅏン,time,N
ンㅔン,year,N
ワㅗㄹ,month,N
サㅏㅇ,morning,N
ヘㅏム,night,N
力ㅣㅇ,now,N
力ㅣムンㅣタ,today,N
ムㅐ,tomorrow,N
チㅏム,yesterday,N
チㅜ,week,N
サㅣ力,be,V
ヨㅜ,have,V
セㅗ,do,V
サㅑタ,say,V
力ㅏㅇ,speak,V
ムㅜンタㅣㅇ,ask,V
テㅏヒ,answer,V
テㅗ力,read,V
サㅑ,write,V
ハㅗン,learn,V
力ㅕㅇ,teach,V
サㅏㅇンㅣム,think,V
力ㅏム,feel,V
ハㅣ,like,V
エㅐ,love,V
ハㅏㅇ,hate,V
ヒㅏム,fear,V
サㅣエㅜ,laugh,V
力ㅗ力,cry,V
チㅏン,sing,V
ムㅜム,dance,V
ワㅏム,play,V
ヒㅗ力,walk,V
ヒㅕ,run,V
タㅣエㅜ,jump,V
ヘㅐ,fly,V
ヨㅜㅇ,swim,V
スㅑ,sit,V
ㄹㅣヒ,stand,V
タㅣㅇ,stop,V
力ㅐ,start,V
ワㅏタ,finish,V
ハㅔタ,open,V
ヒㅣタ,close,V
ンㅏヒ,take,V
フㅏㅇ,put,V
ヘㅗ力,carry,V
スㅏヒ,hold,V
チㅜエㅣ,push,V
力ㅏタ,cut,V
ヒㅗ力ハㅗエㅣ,break,V
力ㅣン,build,V
サㅔム,wash,V
スㅜㅇ,cook,V
ムㅐㅇ,buy,V
ムㅔタ,sell,V
ヒㅏン,pay,V
ヘㅏㅇ,help,V
テㅔㅇ,wait,V
チㅏタ,find,V
ヨㅗㅇ,use,V
サㅏㄹ,live,V
チㅔタ,die,V
サㅔㅇチㅜㄹ,birth,V
ヒㅖン,change,V
ハㅏヒ,meet,V
サㅗㅇ,send,V
スㅏㅇ,long,ADJ
テㅜン,short,ADJ
力ㅕタㅏ力,tall,ADJ
テㅣヒ,low,ADJ
ヒㅏㅇ,wide,ADJ
ンㅏㅇ,heavy,ADJ
力ㅔㅇ,light,ADJ
ヨㅔタ,hot,ADJ
ㄹㅔㅇ,cold,ADJ
ンㅗン,warm,ADJ
力ㅏㄹ,dry,ADJ
ㄹㅕ,old,ADJ
ンㅔム,young,ADJ
力ㅑエㅣ,fast,ADJ
ムㅏム,slow,ADJ
力ㅏヒ,strong,ADJ
ヨㅏㅇ,weak,ADJ
ㅇㅏㅇ,hard,ADJ
ムㅏンスㅜ力,full,ADJ
スㅔㅇ,clean,ADJ
ㄹㅏム,dirty,ADJ
ムㅔ,beautiful,ADJ
フㅜ力,happy,ADJ
ヒㅣㅇ,sad,ADJ
ンㅜ,angry,ADJ
サㅣタ,true,ADJ
コㅏ,false,ADJ
ヨㅣタㅏ力,easy,ADJ
ンㅏン,difficult,ADJ
テㅜㅇ,same,ADJ
エㅣタㅏ力,different,ADJ
ハㅗㅇ,red,ADJ
ㄹㅏムサㅔ力,blue,ADJ
ヘㅐㅇ,white,ADJ
ハㅔ力,black,ADJ
サㅜㅇ,up,N
ハㅏ,down,N
チㅔㅇ,front,N
ハㅛ,behind,N
スㅗ,left,N
エㅜ,right,N
ㄹㅐ,inside,N
ワㅐㅇ,outside,N
力ㅣンヒㅔン,near,N
ワㅔン,far,N
`,cv=`ハㅏン力ㅏンㅏ,Hankana,PPR
ハㅏン力ㅏンㅏ,Hankanese,PPR
エㅏサㅣエㅏ,Asia,PPR
エㅣㅇコㅡㄹ,English,PPR
チㅔ力 ムㅏㅇ,dictionary,N
ㄹㅗ ムㅏㅇ,grammar,N
ムㅏㅇ ムㅗン,phrase,N
タㅜㅇ ムㅏㅇ,script,N
テㅐ ムㅏㅇ,keyboard,N
サㅓム ムㅏㅇ,definition,N
サㅣㅇ サㅣヒ,notes,N
スㅣ ムㅏㅇ,list,N
ムㅏㅇ ムㅗタ力ㅏン,noun,N
ムㅏㅇ セㅗ,verb,N
ムㅏㅇ ンㅏㄹヨㅏㅇ,adjective,N
ムㅏㅇ ンㅏㄹヨㅏㅇ セㅗ,adverb,N
ムㅏㅇ エㅣタ,numeral,N
ムㅏㅇ ワㅏン,conjunction,N
ムㅏㅇ ムㅣㅇ,proper noun,N
ムㅏㅇ サㅣヒ,affix,N
ムㅏㅇ ㄹㅏㅇ,pronoun,N
ムㅏㅇ スㅣ力,particle,N
ムㅏㅇ チㅗサㅗ力,adposition,N
ムㅏㅇ ヘㅏㅇ,auxiliary,N
ムㅏㅇ サㅓム,interjection,N
ムㅏㅇ エㅣン,determiner,N
ムㅗタ力ㅏン サㅣタ,fact,N
ムㅗタ力ㅏン サㅏㄹ,animal,N
テㅓㅇ コㅏン,nature,N
ㄹㅏㅇ ムㅔン,people,N
ムㅏㅇ ㄹㅕ,old word,N
ㄹㅗ サㅓㅇ,phonology,N
`,fv=`スㅖ ムㅏタ,tears,N
スㅖ エㅣヒ,saliva,N
スㅖ コㅑ,juice,N
スㅖ ンㅒ力,soup,N
スㅖ ムㅏ力,milk,N
スㅖ ヒㅏ,alcohol,N
スㅖ ヘㅣ,rainwater,N
スㅖ ハㅐ,seawater,N
スㅖ ヨㅔヒ,tea,N
スㅖ ハㅑ,honey,N
スㅖ ヒㅣ,sweat,N
スㅖ ヘㅜㅇ,ink,N
スㅖ サㅏン,waterfall,N
スㅖ テㅓㅇ,well,N
サㅏン ハㅐ,wave,N
サㅏ ハㅐ,beach,N
テㅓㅇ ハㅐ,island,N
テㅓㅇ サㅏ,desert,N
テㅓㅇ ヘㅏヒ,farm,N
テㅓㅇ ハㅑ,garden,N
テㅓㅇ チㅗ,field,N
テㅓㅇ スㅖ,swamp,N
サㅏン ヒㅏ,volcano,N
サㅏン サㅣヒ,hill,N
テㅣヒ サㅏン,valley,N
チㅣヒ サㅔ力,cave,N
ㄹㅣム ワㅗㅇ,jungle,N
ㄹㅣム コㅑ,orchard,N
スㅖ サㅏㅇ,dew,N
ワㅜン テㅣヒ,fog,N
ヒㅜㅇ ワㅗㅇ,storm,N
ヒㅜㅇ サㅣヒ,breeze,N
ヒㅜㅇ ハㅐ,typhoon,N
サㅓㅇ コㅏン,thunder,N
ヒㅏ コㅏン,lightning,N
力ㅖタ ヘㅣ,rainbow,N
ハㅑ サㅔㄹ,snowflake,N
力ㅔㅇ サㅏㅇ,dawn,N
サㅜㅇ 力ㅏン,sunrise,N
ハㅏ 力ㅏン,sunset,N
力ㅔㅇ 力ㅏン,sunlight,N
力ㅔㅇ ムㅜン,moonlight,N
コㅏン サㅣム,universe,N
ヘㅖㄹ テㅓㅇ,planet,N
サㅔ力 ヘㅖㄹ,meteor,N
ハㅑ 力ㅏン,sunflower,N
ハㅑ ハㅗㅇ,rose,N
ンㅒ力 ムㅗ力,wood,N
ヒㅔタ ムㅗ力,branch,N
タㅜムㅗㅇ ムㅗ力,trunk,N
ヒㅣ ムㅗ力,bark,N
サㅏ ヘㅏヒ,flour,N
ヨㅔム タㅗタ,sugar,N
ムㅓ力 サㅏㅇ,breakfast,N
ムㅓ力 ヘㅏム,dinner,N
ムㅓ力 サㅣヒ,snack,N
ムㅓ力 ワㅗㅇ,feast,N
ムㅓ力 ヨㅔヒ,vegetable,N
ンㅒ力 ムㅏㄹ,beef,N
ンㅒ力 ムㅜ,pork,N
ンㅒ力 ンㅗ力,chicken,N
ムㅓ力 ハㅐ,seafood,N
ヨㅏ力 チㅔタ,poison,N
ムㅓ力 ハㅛ,dessert,N
スㅖム コㅑ,wine,N
サㅣㄹ スㅜㅇ,kitchen,N
サㅣㄹ フㅏン,bedroom,N
サㅣㄹ サㅔム,bathroom,N
サㅣㄹ ハㅗン,classroom,N
サㅣㄹ 力ㅗン,office,N
チㅣヒ チㅔ力,library,N
チㅣヒ ムㅓ力,restaurant,N
チㅣヒ スㅖム,cafe,N
チㅣヒ フㅏン,hotel,N
チㅣヒ チㅣン,bank,N
チㅣヒ ㄹㅕ,museum,N
チㅣヒ サㅓム,temple,N
チㅣヒ ワㅏㅇ,palace,N
チㅣヒ ヒㅣタ,prison,N
チㅣヒ ハㅏム,factory,N
タㅔム ヨㅏ力,pharmacy,N
タㅔム チㅔ力,bookstore,N
チㅗサㅗ力 タㅣㅇ,station,N
チㅗサㅗ力 ハㅏㅇ力ㅣ,airport,N
チㅗサㅗ力 サㅜン,harbor,N
チㅗサㅗ力 ワㅏム,playground,N
チㅗサㅗ力 サㅔム,toilet,N
チㅗサㅗ力 チㅔ,parking,N
サㅔㅇ テㅕㅇ,capital,N
ㄹㅏㅇヘㅗン サㅔㅇチㅜㄹ,hometown,N
力ㅜ力 ワㅐㅇ,abroad,N
ㄹㅗ サㅔㅇ,street,N
ㄹㅗ サㅣヒ,path,N
ㄹㅗ 力ㅑエㅣ,highway,N
ムㅜㅇ ㄹㅐ,entrance,N
ムㅜㅇ ワㅐㅇ,exit,N
テㅕㅇ チㅣヒ,roof,N
ヒㅜエㅣ チㅣヒ,wall,N
スㅜ力 チㅣヒ,floor,N
ㄹㅗ サㅜㅇ,stairs,N
テㅐ フㅏン,bed,N
テㅐ サㅑ,desk,N
ヨㅣㅇ スㅏㅇ,sofa,N
力ㅔㅇ チㅣヒ,lamp,N
力ㅣ力ㅐ スㅜㅇ,stove,N
力ㅣ力ㅐ ㄹㅔㅇ,refrigerator,N
力ㅣ力ㅐ ヒㅜㅇ,fan,N
力ㅣ力ㅐ サㅣ力ㅏン,clock,N
力ㅣ力ㅐ タㅜㅇ,camera,N
力ㅣ力ㅐ サㅓㅇ,radio,N
力ㅣ力ㅐ タㅐン,television,N
力ㅣ力ㅐ スㅣ,printer,N
ㄹㅏㅇ 力ㅣ力ㅐ,robot,N
サㅓム 力ㅣ力ㅐ,engine,N
チㅔ スㅏㅇ,train,N
チㅔ ヒㅏン,taxi,N
ムㅏㄹ 力ㅣム,bicycle,N
ムㅏㄹ 力ㅣ力ㅐ,motorcycle,N
チㅔ ヘㅗ力,truck,N
チㅔ ヘㅖㅇワㅗン,ambulance,N
サㅜン ワㅗㅇ,ship,N
ハㅏㅇ力ㅣ ヘㅖㄹ,rocket,N
サㅣㄹ サㅜㅇ,elevator,N
力ㅣム ハㅔタ,key,N
力ㅣム ヒㅣタ,lock,N
力ㅣム サㅣヒ,needle,N
テㅕン スㅏㅇ,sword,N
サㅗン ムㅓ力,spoon,N
力ㅣム 力ㅏン,gold,N
力ㅣム ムㅜン,silver,N
力ㅣム ㅇㅏㅇ,iron,N
サㅔ力 力ㅔㅇ,glass,N
サㅔ力 チㅣヒ,brick,N
サㅔ力 ムㅔ,jewel,N
チㅣン 力ㅣム,coin,N
チㅣン スㅣ,banknote,N
チㅣン ムㅗタ力ㅏン,price,N
チㅣン 力ㅗン,salary,N
チㅣン 力ㅜ力,tax,N
チㅣン ヒㅜエㅣ,debt,N
ムㅗタ力ㅏン チㅜㄹ,gift,N
ムㅗタ力ㅏン ヨㅗㅇ,tool,N
ムㅗタ力ㅏン ワㅏム,toy,N
ムㅗタ力ㅏン チㅣヒ,furniture,N
ムㅗタ力ㅏン ムㅔタ,goods,N
ムㅗタ力ㅏン ヒㅛㄹ,waste,N
タㅜㅇ テㅓㅇ,map,N
タㅜㅇ 力ㅔㅇ,photo,N
タㅜㅇ サㅗン,painting,N
タㅜㅇ 力ㅜ力,flag,N
ヘㅕ サㅣㅇ,letterbox,N
スㅣ 力ㅣムンㅣタ,newspaper,N
チㅔ力 ワㅗㄹ,magazine,N
チㅔ力 ンㅣタ,diary,N
チㅔ力 サㅑ,notebook,N
チㅔ力 ハㅗン,textbook,N
チㅔ力 力ㅜ力,passport,N
スㅣ ハㅐㅇ,ticket,N
スㅣ ヒㅏン,receipt,N
サㅣㅇ ンㅕ,email,N
チㅣヒ ンㅕ,website,N
ㄹㅗ ンㅕ,internet,N
ムㅏㅇ ヒㅣタ,password,N
サㅓム ンㅕ,software,N
テㅔンワㅏ チㅣタ,smartphone,N
ムㅏㅇ サㅗㅇ,message,N
ムㅏㅇ サㅣン,news,N
ムㅏㅇ ムㅔ,poem,N
ムㅏㅇ チㅏン,song,N
サㅓㅇ ムㅔ,music,N
サㅓㅇ ヒㅛㄹ,noise,N
ムㅏㅇ コㅏ,lie,N
ムㅏㅇ サㅣタ,truth,N
ムㅏㅇ エㅏム,secret,N
ムㅏㅇ ハㅏヒ,greeting,N
スㅣ ムㅣㅇ,name card,N
サㅣㅇ サㅣム,alphabet,N
ムㅏㅇ スㅏㅇ,sentence,N
サㅗン テㅕㅇ,thumb,N
力ㅏ力 サㅗン,finger,N
力ㅏ力 スㅜ力,toe,N
ムㅔㅇ サㅗン,palm,N
サㅜㅇ ムㅔㅇ,forehead,N
ハㅏ ムㅔㅇ,chin,N
ヒㅣ エㅣヒ,lip,N
ムㅗ エㅣヒ,beard,N
ムㅗ ムㅏタ,eyebrow,N
ンㅒ力 テㅕㅇ,brain,N
ヘㅕ ムㅓ力,stomach,N
ヘㅕ 力ㅣ,lung,N
ㄹㅗ ハㅒタ,vein,N
ムㅗ ハㅛ,tail,N
ヒㅔタ ンㅗ力,wing,N
ムㅗ ンㅗ力,feather,N
コㅔㅇ スㅜ力,claw,N
コㅗタ テㅕㅇ,horn,N
テㅔ力 サㅣン,baby,N
テㅔ力 ンㅏ力,son,N
テㅔ力 ンㅒ,daughter,N
ンㅏ力 チㅣヒ,husband,N
ンㅒ チㅣヒ,wife,N
ヘㅏ力 ムㅗン,parents,N
ヘㅏ力 ㄹㅕ,grandfather,N
ムㅏ力 ㄹㅕ,grandmother,N
テㅔ力 テㅣヒ,grandchild,N
テㅗㅇ ヘㅏ力,uncle,N
テㅗㅇ ムㅏ力,aunt,N
テㅗㅇ ンㅏ力,brother,N
テㅗㅇ ンㅒ,sister,N
テㅗㅇ ㄹㅕ,elder sibling,N
テㅗㅇ ンㅔム,younger sibling,N
テㅔ力 エㅣタ,orphan,N
ㄹㅏㅇ ワㅗㅇ,adult,N
ㄹㅏㅇ ㄹㅕ,elder,N
ㄹㅏㅇ ンㅔム,youth,N
ㄹㅏㅇ 力ㅜㄹ,guest,N
ㄹㅏㅇ 力ㅣンヒㅔン,neighbor,N
ㄹㅏㅇ ワㅐㅇ,foreigner,N
ㄹㅏㅇ サㅣン,stranger,N
ㄹㅏㅇ ハㅏㅇ,enemy,N
ㄹㅏㅇ エㅐ,lover,N
ヘㅏンヨㅜ 力ㅗン,partner,N
テㅕㅇ 力ㅗン,boss,N
ㄹㅏㅇ 力ㅗン,worker,N
ㄹㅏㅇ ヘㅏヒ,farmer,N
ㄹㅏㅇ ヒㅏㄹㅏ,fisher,N
ㄹㅏㅇ ムㅔタ,seller,N
ㄹㅏㅇ ムㅐㅇ,buyer,N
ㄹㅏㅇ チㅔ,driver,N
ㄹㅏㅇ ハㅏㅇ力ㅣ,pilot,N
ㄹㅏㅇ サㅜン,sailor,N
ㄹㅏㅇ サㅑ,writer,N
ㄹㅏㅇ チㅏン,singer,N
ㄹㅏㅇ ムㅜム,dancer,N
ㄹㅏㅇ タㅜㅇ,painter,N
ㄹㅏㅇ 力ㅣン,builder,N
ㄹㅏㅇ ヘㅏㅇ,police,N
ㄹㅏㅇ ヨㅏ力,nurse,N
ㄹㅏㅇ サㅣタ,judge,N
ㄹㅏㅇ ンㅏヒ,thief,N
ㄹㅏㅇ コㅏ,liar,N
ㄹㅏㅇ チㅣタ,expert,N
ㄹㅏㅇ ヒㅗ力,tourist,N
ㄹㅏㅇ 力ㅜ力,citizen,N
ワㅏㅇ ンㅒ,queen,N
テㅔ力 ワㅏㅇ,prince,N
テㅕㅇ 力ㅜ力,government,N
力ㅏスㅜ力 ワㅗㅇ,nation,N
ㄹㅏㅇ サㅣム,society,N
ヘㅏンヨㅜ ワㅏム,team,N
ㄹㅏㅇ ムㅗン,crowd,N
力ㅏスㅜ力 ハㅗン,class,N
力ㅏスㅜ力 力ㅗン,company,N
テㅔ力 ムㅏ力ㅏ,puppy,N
テㅔ力 ムㅣエㅜ,kitten,N
ムㅏ力ㅏ ㄹㅣム,wolf,N
ムㅣエㅜ サㅏン,tiger,N
ムㅣエㅜ ワㅏㅇ,lion,N
ムㅜ ワㅗㅇ,elephant,N
ヒㅏㄹㅏ ワㅗㅇ,whale,N
ヒㅏㄹㅏ コㅔㅇ,shark,N
ンㅗ力 ハㅑ,butterfly,N
ンㅗ力 スㅖ,duck,N
ンㅗ力 ワㅏㅇ,eagle,N
ンㅗ力 ヘㅏム,owl,N
ンㅗ力 ヘㅣㅇ,penguin,N
ムㅣエㅜ ヘㅐ,bat,N
ㅇㅜ 力ㅗㅇ,crocodile,N
ㅇㅜ コㅏン,dragon,N
ムㅏㄹ ㄹㅣム,deer,N
ㄹㅏㅇ ムㅗ力,monkey,N
ヒㅏ タㅜムㅗㅇ,fever,N
ヒㅜㅇ タㅜムㅗㅇ,cold illness,N
エㅣヒ ヒㅣ,wound,N
力ㅏム ヒㅛㄹ,pain,N
タㅜムㅗㅇ タㅗタ,health,N
サㅣ力ㅏン チㅔタ,death,N
ンㅣタ サㅔㅇチㅜㄹ,birthday,N
ンㅣタ ワㅏム,holiday,N
ンㅣタ 力ㅗン,workday,N
ンㅣタ チㅜ,weekend,N
サㅣ力ㅏン サㅣヒ,hour,N
ワㅗㄹ ムㅗン,season,N
ワㅗㄹ ハㅑ,spring,N
ワㅗㄹ ヨㅔタ,summer,N
ワㅗㄹ ヨㅔヒ,autumn,N
ワㅗㄹ ㄹㅔㅇ,winter,N
サㅣ力ㅏン テㅔ力,childhood,N
チㅗサㅗ力 力ㅐ,beginning,N
チㅗサㅗ力 ワㅏタ,end,N
タㅜㅇ フㅏン,dream,N
力ㅔㅇ テㅕㅇ,idea,N
サㅣㄹ テㅕㅇ,mind,N
力ㅣ サㅓム,soul,N
サㅓム 力ㅏヒ,courage,N
サㅓム ムㅏム,patience,N
サㅓム タㅗタ,kindness,N
ヒㅏ サㅓム,anger,N
ハㅑ サㅓム,joy,N
ヘㅣ サㅓム,sorrow,N
力ㅔㅇ サㅓム,hope,N
サㅣㄹ ㄹㅕ,memory,N
ㄹㅗ ㄹㅕ,culture,N
チㅔ力 ㄹㅔ,history,N
ハㅗン ムㅗタ力ㅏン,science,N
ハㅗン エㅣタ,math,N
ハㅗン タㅜムㅗㅇ,medicine study,N
力ㅗン ムㅔ,art,N
ワㅏム タㅜムㅗㅇ,sport,N
ハㅏヒ フㅜ力,party,N
ハㅏヒ エㅐ,wedding,N
サㅣ力ㅏン タㅗタ,peace,N
ㄹㅗ ハㅔタ,freedom,N
サㅗン 力ㅏヒ,power,N
ムㅗタ力ㅏン ンㅏン,problem,N
チㅣタ サㅓム,understand,V
チㅣタ ヒㅜエㅣ,remember,V
チㅣタ チㅔタ,forget,V
サㅏㅇンㅣム サㅣタ,believe,V
サㅏㅇンㅣム コㅏ,doubt,V
サㅏㅇンㅣム タㅗタ,hope for,V
サㅏㅇンㅣム ヒㅛㄹ,worry,V
サㅏㅇンㅣム ワㅏタ,decide,V
ンㅏヒ ハㅣ,choose,V
ハㅐㅇ ヒㅜエㅣ,return,V
ハㅐㅇ ㄹㅐ,enter,V
ハㅐㅇ ワㅐㅇ,leave,V
ハㅐㅇ サㅜㅇ,climb,V
ハㅐㅇ ハㅏ,descend,V
ヒㅗ力 ワㅔン,travel,V
力ㅜㄹ ワㅏタ,arrive,V
ヒㅗ力 ハㅛ,follow,V
ヒㅗ力 チㅔㅇ,lead,V
ヒㅕ ハㅛ,chase,V
ヒㅕ ワㅐㅇ,escape,V
力ㅏㅇ サㅣヒ,whisper,V
力ㅏㅇ ワㅗㅇ,shout,V
力ㅏㅇ ハㅔタ,explain,V
力ㅏㅇ サㅣタ,promise to,V
力ㅏㅇ タㅗタ,praise,V
力ㅏㅇ ンㅜ,scold,V
サㅑタ ムㅣㅇ,call,V
サㅑタ サㅣム,announce,V
ヒㅖン エㅜヨㅔン,translate,V
セㅗ ンㅣ,repeat,V
セㅗ サㅣン,try,V
セㅗ スㅏㅇ,continue,V
タㅣㅇ タㅜムㅗㅇ,rest,V
フㅏン サㅣヒ,nap,V
ハㅔタ ムㅏタ,wake,V
タㅐン スㅏㅇ,watch,V
タㅐン チㅏタ,search,V
テㅣㅇ サㅓム,listen,V
力ㅏム エㅣヒ,taste,V
力ㅏム ヘㅣタスㅣヒ,smell,V
力ㅏム サㅗン,touch,V
力ㅏタ コㅔㅇ,bite,V
ハㅏヒ エㅣヒ,kiss,V
スㅏヒ タㅜムㅗㅇ,hug,V
サㅣエㅜ サㅣヒ,smile,V
スㅜㅇ ヒㅏ,bake,V
スㅜㅇ スㅖ,boil,V
ンㅏヒ サㅣ力ㅏン,borrow,V
チㅜㄹ サㅣ力ㅏン,lend,V
ンㅏヒ チㅜㄹ,receive,V
チㅜㄹ ンㅏヒ,exchange,V
ンㅏヒ エㅏム,steal,V
ヘㅗ力 エㅣタ,gather,V
チㅜㄹ ヘㅏン,share,V
ハㅏム タㅗタ,fix,V
ヒㅗ力ハㅗエㅣ サㅣム,destroy,V
ハㅏム サㅣン,create,V
ヒㅖン ワㅗㅇ,grow up,V
ヒㅖン タㅗタ,improve,V
ヒㅖン サㅣヒ,decrease,V
ヒㅖン ムㅗン,increase,V
チㅜㄹ チㅔタ,kill,V
ヘㅏㅇ サㅏㄹ,save,V
力ㅗン テㅜㅇ,work together,V
サㅏㄹ エㅐ,marry,V
ハㅗン 力ㅏヒ,study hard,V
ワㅗㅇ ハㅔン,gigantic,ADJ
サㅣヒ ハㅔン,tiny,ADJ
ㄹㅔㅇ ハㅔン,freezing,ADJ
ヨㅔタ ハㅔン,boiling,ADJ
ㄹㅕ ハㅔン,ancient,ADJ
力ㅔㅇ ムㅏンスㅜ力,bright,ADJ
ムㅔ ヘㅜタ,ugly,ADJ
フㅜ力 ヘㅜタ,unhappy,ADJ
ンㅔㅇ ヘㅜタ,impossible,ADJ
ヒㅏム ヘㅜタ,safe,ADJ
チㅔタ ンㅔㅇ,dangerous,ADJ
サㅓㅇ ヘㅜタ,quiet,ADJ
サㅓㅇ ワㅗㅇ,loud,ADJ
チㅣン ムㅗン,expensive,ADJ
チㅣン サㅣヒ,cheap,ADJ
ヨㅜ ムㅗン,rich,ADJ
ヨㅜ ヘㅜタ,poor,ADJ
ヨㅗ力 ムㅓ力,hungry,ADJ
ヨㅗ力 スㅖム,thirsty,ADJ
タㅜムㅗㅇ ヨㅏㅇ,tired,ADJ
ヨㅗ力 フㅏン,sleepy,ADJ
タㅜムㅗㅇ ヒㅛㄹ,sick,ADJ
タㅜムㅗㅇ 力ㅏヒ,healthy,ADJ
チㅣタ 力ㅑエㅣ,smart,ADJ
チㅣタ ムㅏム,stupid,ADJ
サㅓム ワㅗㅇ,brave,ADJ
ムㅔㅇ ハㅗㅇ,shy,ADJ
サㅓム ンㅗン,kind,ADJ
サㅓム ㄹㅔㅇ,cruel,ADJ
力ㅗン ヘㅜタ,lazy,ADJ
力ㅗン ハㅔン,diligent,ADJ
サㅣ力ㅏン ヘㅜタ,busy,ADJ
ムㅣㅇ ワㅗㅇ,famous,ADJ
ヨㅗㅇ タㅗタ,useful,ADJ
テㅜㅇ ヘㅜタ,strange,ADJ
テㅜㅇ 力ㅏン,round,ADJ
エㅣヒ タㅗタ,sweet,ADJ
エㅣヒ ヒㅛㄹ,bitter,ADJ
エㅣヒ コㅑ,sour,ADJ
エㅣヒ ヨㅔム,salty,ADJ
ムㅣ,noodle,N
力ㅗㅇ サㅣヒ,stream,N
ハㅜ サㅣヒ,pond,N
ハㅐ ワㅗㅇ,ocean,N
ハㅐ テㅓㅇ,shore,N
サㅏン 力ㅕタㅏ力,cliff,N
サㅏン サㅜㅇ,peak,N
テㅓㅇ ヒㅏㅇ,plain,N
チㅗ テㅓㅇ,meadow,N
ムㅗ力 サㅣヒ,bush,N
ムㅗ力 スㅏㅇ,vine,N
ムㅗ力 テㅔ力,seedling,N
ヨㅔヒ ハㅑ,petal,N
ハㅑ テㅔ力,bud,N
サㅏ ハㅑ,pollen,N
コㅔㅇ ムㅗ力,thorn,N
コㅔン ムㅗ力,stump,N
ムㅗ力 ヒㅏ,firewood,N
ワㅜン ヒㅏ,smoke,N
サㅏ ヒㅏ,ash,N
ヒㅏ 力ㅔㅇ,flame,N
ヒㅏ サㅣヒ,spark,N
ヒㅏ チㅣヒ,candle,N
ヒㅏ サㅗン,torch,N
力ㅏン スㅏㅇ,sunbeam,N
力ㅔㅇ エㅏム,shadow,N
ンㅣタ エㅏム,twilight,N
ヘㅏム ヘㅏン,midnight,N
ンㅣタ ヘㅏン,noon,N
ンㅣタ ヘㅏム,evening,N
ンㅣタ 力ㅔㅇ,sunny,N
ンㅣタ ワㅜン,cloudy,N
ンㅣタ ヘㅣ,rainy,N
ンㅣタ ヒㅜㅇ,windy,N
ンㅣタ サㅔㄹ,snowy,N
ヘㅣ サㅔ力,hail,N
スㅖ ワㅗㅇ,flood,N
スㅖ ヘㅜタ,drought,N
ハㅐ スㅖ,tide,N
力ㅗㅇ ハㅐㅇ,current,N
スㅖ 力ㅜㄹ,spring water,N
スㅖ 力ㅣ,bubble,N
スㅖ サㅜㅇ,fountain,N
スㅖ タㅜムㅗㅇ,bathing,N
スㅖ サㅏ,oasis,N
ヘㅣㅇ サㅏン,glacier,N
ヘㅣㅇ ハㅐ,iceberg,N
ヘㅣㅇ サㅏㅇ,frost,N
サㅔ力 ワㅗㅇ,rock,N
サㅔ力 サㅣヒ,pebble,N
サㅔ力 サㅏ,gravel,N
サㅏ サㅣヒ,dust,N
テㅓㅇ スㅖ ヒㅛㄹ,mud,N
力ㅣム テㅓㅇ,mine,N
力ㅣム サㅔ力,ore,N
力ㅣム 力ㅏヒ,steel,N
力ㅣム ハㅗㅇ,copper,N
力ㅣム ヘㅐㅇ,tin,N
力ㅣム ㄹㅕ,bronze,N
力ㅣム スㅏㅇ,wire,N
力ㅣム ムㅗン,chain,N
サㅗン 力ㅣム,hammer,N
テㅕン ムㅗ力,axe,N
テㅕン ンㅣ,scissors,N
ムㅜㅇ サㅗン,shield,N
ムㅗ力 力ㅑエㅣ,arrow,N
エㅗタ 力ㅣム,armor,N
エㅗタ テㅕㅇ,helmet,N
エㅗタ サㅗン,glove,N
エㅗタ スㅜ力,sock,N
エㅗタ テㅜㄹ,belt,N
エㅗタ スㅏㅇ,robe,N
エㅗタ ムㅔ,silk,N
エㅗタ サㅣヒ,thread,N
エㅗタ ヘㅕ,pocket,N
エㅗタ ㄹㅔㅇ,coat,N
テㅕㅇ エㅗタ,hatband,N
サㅗン コㅔㅇ,fork,N
テㅐ ヘㅔ,plate,N
サㅗン ムㅗ力 ンㅣ,chopsticks,N
ヘㅔ ヒㅏ,kettle,N
ヘㅕ ムㅗ力,basket,N
ムㅗ力 スㅔㅇ,broom,N
ヘㅔ ワㅗㅇ,bucket,N
テㅐ サㅣヒ,tray,N
チㅏㅇ エㅗタ,curtain,N
タㅜムㅗㅇ エㅗタ,blanket,N
ムㅔㅇ 力ㅣム,mirror,N
ムㅗ コㅔㅇ,comb,N
スㅔㅇ ムㅗタ力ㅏン,soap,N
スㅖ エㅗタ,towel,N
力ㅣ ハㅑ,perfume,N
ムㅗ サㅗン,brush,N
テㅕㅇ ワㅏㅇ,crown,N
ンㅣㅇ サㅔ力,earring,N
サㅗン サㅔ力,bracelet,N
ムㅗタ力ㅏン ムㅔ,treasure,N
ムㅜㅇ エㅏム,secret door,N
ムㅜㅇ ワㅗㅇ,gate,N
チㅣヒ 力ㅕタㅏ力,tower,N
チㅣヒ 力ㅣム,castle,N
チㅣヒ サㅣヒ,hut,N
チㅣヒ ムㅏㄹ,barn,N
チㅣヒ ムㅗタ力ㅏン,warehouse,N
チㅣヒ テㅣヒ,cellar,N
チㅣヒ サㅜㅇ,attic,N
チㅣヒ ㄹㅐ,courtyard,N
チㅣヒ ワㅐㅇ,balcony,N
チㅣヒ スㅏㅇ,corridor,N
ㄹㅗ チㅣヒ,staircase,N
サㅣㄹ ムㅜㅇ,lobby,N
サㅣㄹ サㅜン,cabin,N
サㅣㄹ ハㅏㅇ力ㅣ,cockpit,N
サㅣㄹ タㅜㅇ,studio,N
チㅣヒ ワㅏム,theater,N
チㅣヒ タㅜㅇ,cinema,N
チㅗサㅗ力 ワㅏム ワㅗㅇ,stadium,N
チㅣヒ サㅓム ㄹㅕ,shrine,N
チㅣヒ サㅓム ワㅗㅇ,mosque,N
チㅣヒ チㅔタ,tomb,N
テㅓㅇ チㅔタ,grave,N
チㅗサㅗ力 チㅔタ,cemetery,N
ハㅏヒ チㅔタ,funeral,N
テㅕㅇ ㄹㅏㅇヘㅗン,village head,N
テㅕㅇ サㅔㅇ,mayor,N
テㅕㅇ サㅜン,captain,N
テㅕㅇ 力ㅏスㅜ力,chief,N
サㅔン ワㅗㅇ,master,N
ハㅏ力サㅔㅇ 力ㅗン,apprentice,N
ㄹㅏㅇ チㅔ力,scholar,N
ㄹㅏㅇ ムㅏㅇ ムㅔ,poet,N
ㄹㅏㅇ ムㅔ,artist,N
ㄹㅏㅇ ワㅏム,actor,N
ㄹㅏㅇ ンㅒ力,butcher,N
ㄹㅏㅇ エㅗタ,tailor,N
ㄹㅏㅇ 力ㅣム,blacksmith,N
ㄹㅏㅇ ムㅜㅇ,guard,N
ㄹㅏㅇ チㅣン ヘㅜタ,beggar,N
ㄹㅏㅇ ヒㅗ力 ワㅔン,traveler,N
ㄹㅏㅇ ヒㅏサㅏタ,merchant,N
ㄹㅏㅇ サㅓム,priest,N
ンㅒ エㅏム,witch,N
ンㅏ力 エㅏム,wizard,N
ㄹㅏㅇ サㅣヒ,dwarf,N
ㄹㅏㅇ チㅔタ,ghost,N
ㄹㅏㅇ コㅏン,angel,N
ㄹㅏㅇ コㅏン ワㅗㅇ,god,N
力ㅣ ㄹㅏㅇ,spirit,N
ㄹㅏㅇ ヒㅛㄹ,demon,N
ㄹㅏㅇ サㅣヒ ハㅑ,fairy,N
テㅗㅇ テㅜㅇ,twin,N
テㅗㅇ テㅔ力,cousin,N
ヘㅏ力 ヘㅏンヨㅜ,godfather,N
ヘㅏ力 サㅣン,stepfather,N
ムㅏ力 サㅣン,stepmother,N
ンㅒ チㅔタ,widow,N
タㅜムㅗㅇ テㅔ力,pregnant,N
ンㅒ サㅔㅇチㅜㄹ,midwife,N
ㄹㅏㅇ ンㅔム ワㅗㅇ,teenager,N
ンㅏ力 ㄹㅕ,old man,N
ンㅒ ㄹㅕ,old woman,N
ㄹㅏㅇ ㄹㅏㅇヘㅗン,villager,N
ㄹㅏㅇ サㅔㅇ,townsperson,N
力ㅜ力 力ㅣンヒㅔン,neighbor country,N
ㄹㅗ 力ㅜ力,border,N
ムㅏㅇ タㅕ,law,N
ムㅏㅇ ヘㅣタ,rule,N
ムㅗタ力ㅏン ヒㅛㄹ セㅗ,crime,N
チㅜㄹ タㅗタ,reward,V
サㅜン ムㅗン,fleet,N
ヘㅏンヨㅜ 力ㅜ力,alliance,N
ヒㅏサㅏタ ハㅐㅇ,trade,N
ムㅗタ力ㅏン ハㅐㅇ ワㅐㅇ,export,N
ムㅗタ力ㅏン 力ㅜㄹ ㄹㅐ,import,N
ヘㅏヒ ンㅏヒ,harvest,N
スㅗㅇ フㅏㅇ,planting,N
ンㅗ力 ムㅗン,flock,N
ンㅗ力 チㅣヒ,nest,N
ンㅗ力 ヒㅣタ,cage,N
テㅏㅇ 力ㅏン,egg yolk,N
テㅏㅇ ヒㅣ,eggshell,N
ヒㅏㄹㅏ コㅗタ,fishbone,N
ンㅏヒ ヒㅏㄹㅏ,fishing,N
ムㅓ力 ヒㅏㄹㅏ,bait,N
力ㅣム ヒㅏㄹㅏ,hook,N
力ㅣム サㅜン,anchor,N
チㅣヒ 力ㅔㅇ ハㅐ,lighthouse,N
ㄹㅏㅇ 力ㅖタ,bridge keeper,N
タㅜㅇ ㄹㅗ,highway sign,N
チㅔ ムㅗン,traffic,N
ㄹㅗ スㅏㅇ,journey,N
ハㅐㅇ 力ㅜㄹ,trip,N
ヒㅗ力 チㅗサㅗ力 ムㅗン,tour,N
スㅣ 力ㅜ力,visa,N
スㅣ サㅣㄹ,reservation,N
スㅣ ムㅓ力,menu,N
ㄹㅏㅇ チㅣヒ,host,N
力ㅏㅇ 力ㅜㄹ,invite,V
力ㅏㅇ 力ㅜㄹ タㅗタ,welcome,V
力ㅏㅇ ハㅐㅇ,farewell,N
ムㅏㅇ タㅗタ サㅓム,thanks,N
ムㅏㅇ ヒㅣㅇ,sorry,N
ムㅏㅇ ヨㅗ力,please,N
ムㅏㅇ ハㅐㅇ,goodbye,N
ムㅏㅇ ヘㅏム タㅗタ,good night,N
ムㅏㅇ サㅏㅇ タㅗタ,good morning,N
ムㅏㅇ フㅜ力,congratulations,N
ムㅏㅇ タㅗタ コㅏン,blessing,N
ムㅏㅇ ヒㅛㄹ コㅏン,curse,N
ムㅏㅇ コㅏン,prayer,N
ムㅏㅇ サㅣタ サㅓム,oath,N
ㄹㅗ コㅏン,fate,N
タㅗタ サㅣ力ㅏン,luck,N
ヒㅛㄹ サㅣ力ㅏン,misfortune,N
ムㅗタ力ㅏン コㅏン,miracle,N
力ㅗン エㅏム,magic,N
ムㅗタ力ㅏン タㅗタ サㅓム,charm,N
タㅜㅇ コㅏン,omen,N
ムㅏㅇ チㅏㅇㄹㅐ,prophecy,N
ムㅏㅇ サㅣエㅜ,joke,N
ムㅏㅇ サㅏㅇンㅣム,riddle,N
サㅓム チㅣタ,wisdom,N
チㅣタ ハㅔン,wise,ADJ
ㄹㅏㅇ チㅣタ ヘㅜタ,fool,N
ㄹㅏㅇ チㅣタ ワㅗㅇ,genius,N
サㅗン タㅗタ,talent,N
サㅗン チㅣタ,skill,N
セㅗ サㅣ力ㅏン ムㅗン,habit,N
ㄹㅗ ㄹㅏㅇヘㅗン,custom,N
ンㅣタ ワㅏム ワㅗㅇ,festival,N
ハㅏヒ サㅓム,ceremony,N
力ㅗン サㅓム,ritual,N
チㅜㄹ ムㅗタ力ㅏン,gift giving,N
ヨㅔヒ ムㅓ力,salad,N
エㅣヒ ヒㅏ,spicy,ADJ
ムㅓ力 ヘㅜタ スㅜㅇ,raw,ADJ
コㅑ タㅗタ,ripe,ADJ
ムㅓ力 ヒㅛㄹ,rotten,ADJ
ムㅓ力 サㅣン,fresh,ADJ
ムㅓ力 タㅗタ,delicious,ADJ
スㅖム ヨㅔタ,hot drink,N
スㅖム ㄹㅔㅇ,cold drink,N
スㅖム エㅏム,coffee,N
スㅖム ヘㅏヒ,beer,N
ヘㅔ スㅏㅇ,bottle,N
ヘㅔ ムㅗ力,barrel,N
ヘㅕ ワㅗㅇ,sack,N
ヘㅕ サㅗㅇ,parcel,N
ㄹㅏㅇ サㅣㅇ,mailman,N
サㅣㅇ タㅜㅇ,postcard,N
ムㅣㅇ チㅣヒ,address,N
ハㅐㅇ エㅜ,clockwise,N
ハㅐㅇ スㅗ,counterclockwise,N
タㅜㅇ ムㅗタ力ㅏン,shape,N
ワㅗㅇ サㅣヒ,size,N
力ㅔㅇ タㅜㅇ,color,N
サㅓㅇ ムㅗタ力ㅏン,sound,N
サㅓㅇ ヒㅜエㅣ,echo,N
サㅓㅇ サㅣヒ,whistle,N
サㅓㅇ サㅣ力ㅏン,rhythm,N
チㅗサㅗ力 ムㅜム,dance floor,N
ㄹㅏㅇ スㅣ,editor,N
ハㅏム チㅔ力,printing,N
チㅜㄹ チㅔ力,publish,V
サㅣㄹ テㅗ力,reading room,N
スㅣ チㅔ力 サㅣヒ,bookmark,N
スㅣ チㅔ力,page,N
ムㅣㅇ チㅔ力,title,N
ㄹㅏㅇ 力ㅏㅇ ヒㅖン,interpreter,N
ㄹㅏㅇ ㄹㅗ,guide,N
サㅣㅇ ヒㅣタ,consonant,N,v2;writing
サㅣㅇ ハㅔタ,vowel,N,v2;writing
サㅓㅇ エㅣタ,syllable,N,v2;writing
サㅣㅇ サㅔ力,syllable block,N,v2;writing
サㅣㅇ エㅗタ,font,N,v2;writing
サㅣㅇ スㅣ力,plain letter,N,v2;writing
サㅣㅇ タㅣㅇ,stop consonant,N,v2;writing
サㅣㅇ ンㅣコㅛ,katakana,PPR,v2;writing
サㅣㅇ ハㅏンコㅛ,Hangul,PPR,v2;writing
サㅣㅇ セハㅗㅇコㅛ,Han character,PPR,v2;writing
サㅓㅇ ㄹㅣㅇ,silent,ADJ,v2;sound
サㅓㅇ ワㅏタ,final sound,N,v2;sound
サㅓㅇ サㅣム,sound inventory,N,v2;sound
チㅜㄹ ワㅐㅇ,release,V,v2;sound
フㅏㅇ サㅜㅇ,stack,V,v2;tech
フㅏㅇ ㄹㅐ,store,V,v2;tech
ハㅏム ンㅣ,copy,V,v2;tech
フㅏㅇ 力ㅣンヒㅔン,paste,V,v2;tech
ハㅏム エㅣタ,join,V,v2;language
ムㅏㅇ セㅗ ヒㅖン,conjugation,N,v2;linguistics
ムㅏㅇ ムㅗタ力ㅏン ヒㅖン,declension,N,v2;linguistics
ムㅏㅇ ヘㅜタ,negation,N,v2;linguistics
ムㅏㅇ ㄹㅗ,word order,N,v2;linguistics
ㄹㅏㅇ セㅗ,subject,N,v2;linguistics
ムㅗタ力ㅏン セㅗ,object,N,v2;linguistics
ムㅏㅇ コㅔン,core word,N,v2;linguistics
ムㅏㅇ テㅕㅇ,main word,N,v2;linguistics
ムㅏㅇ チㅣヒ,vocabulary,N,v2;linguistics
サㅣン ヒㅖン,version,N,v2;language
サㅣ力ㅏン ワㅗㅇ,era,N,v2;time
ㄹㅕ ワㅏタ,obsolete,ADJ,v2;language
ヘㅖタ チㅗサㅗ力,replacement,N,v2;language
サㅗン ハㅐㅇ,point to,V,v2;language
ㄹㅕ ムㅔ,classical,ADJ,v2;language
チㅏン ムㅔ,poetic,ADJ,v2;language
スㅏヒ フㅏㅇ,set aside,V,v2;language
ハㅑ スㅖ,lotus,N,v2;nature
ンㅗ力 スㅏㅇ,crane,N,v2;animal
ムㅣㅇ 力ㅏスㅜ力,family name,N,v2;people
エㅣタ スㅣ力,single,ADJ,v2;number
エㅏサㅣエㅏ サㅜㅇ 力ㅏン,East Asia,PPR,v2;place
エㅜヨㅔン ンㅣコㅛ,Japanese,PPR,v2;language
エㅜヨㅔン ハㅏンコㅛ,Korean,PPR,v2;language
エㅜヨㅔン セハㅗㅇコㅛ,Mandarin,PPR,v2;language
エㅜヨㅔン コㅗㅇ,Cantonese,PPR,v2;language
エㅜヨㅔン ハㅗㅇキㅣㅇ,Hokkien,PPR,v2;language
エㅜヨㅔン ハㅏ力,Hakka,PPR,v2;language
エㅜヨㅔン フㅖタンㅏム,Vietnamese,PPR,v2;language
エㅜヨㅔン タㅏヨコㅛ,Thai,PPR,v2;language
エㅜヨㅔン ヨㅣンンㅣ,Indonesian,PPR,v2;language`,dv=`ハㅖムㅣン,wisdom (name),N,v1;classical;poetic;name
エㅡンハㅖ,grace (name),N,v1;classical;poetic;name
ハㅑハㅏヒ,harmony (name),N,v1;classical;poetic;name
スㅓㅇエㅏン,serenity (name),N,v1;classical;poetic;name
サㅓㅇサㅣㄹ,sincerity (name),N,v1;classical;poetic;name
ムㅓㅇヨㅔ,honor (name),N,v1;classical;poetic;name
チㅜㅇサㅔㅇ,loyalty (name),N,v1;classical;poetic;name
スㅏヘㅣ,compassion (name),N,v1;classical;poetic;name
コㅔムサㅗン,humility (name),N,v1;classical;poetic;name
スㅓㅇエㅣ,justice (name),N,v1;classical;poetic;name
チㅓㅇコㅔㄹ,purity (name),N,v1;classical;poetic;name
コㅑㅇムㅔㅇ,radiance (name),N,v1;classical;poetic;name
ムㅔム,brightness (name),N,v1;classical;poetic;name
ヨㅏエㅜン,elegance (name),N,v1;classical;poetic;name
ヘㅗㅇ,fortune (name),N,v1;classical;poetic;name
サㅜムㅓㅇ,longevity (name),N,v1;classical;poetic;name
ヘㅔㅇヨㅗㅇ,prosperity (name),N,v1;classical;poetic;name
ㄹㅏ力,joy (name),N,v1;classical;poetic;name
ヒㅔㅇエㅏン,peace (name),N,v1;classical;poetic;name
テㅓ力,virtue (name),N,v1;classical;poetic;name;family-name
エㅣㅇ,benevolence (name),N,v1;classical;poetic;name
エㅜエㅣ,righteousness (name),N,v1;classical;poetic;name
コㅏムヨㅗㅇ,courage (name),N,v1;classical;poetic;name
ムㅣサㅣン,trust (name),N,v1;classical;poetic;name
ヨㅓン,lotus (name),N,v1;classical;poetic;name
ムㅐハㅑ,plum blossom (name),N,v1;classical;poetic;name
ㄹㅏン,orchid (name),N,v1;classical;poetic;name
コㅜ力ハㅑ,chrysanthemum (name),N,v1;classical;poetic;name
サㅏ力ㅜロㅏ,cherry blossom (name),N,v1;classical;poetic;name
スㅜン,bamboo (name),N,v1;classical;poetic;name
ハㅏ力,crane (name),N,v1;classical;poetic;name;family-name
ヘㅗㅇハㅑㅇ,phoenix (name),N,v1;classical;poetic;name
エㅗ力,jade (name),N,v1;classical;poetic;name;family-name
スㅣンスㅜ,pearl (name),N,v1;classical;poetic;name
ハㅗヘㅏ力,amber (name),N,v1;classical;poetic;name
サㅐヘㅖ力,dawn (name),N,v1;classical;poetic;name
ハㅑㅇハㅗン,twilight (name),N,v1;classical;poetic;name
チㅜワㅗㄹ,autumn moon (name),N,v1;classical;poetic;name
チㅜンエㅜ,spring rain (name),N,v1;classical;poetic;name
エㅏンコㅐ,mist (name),N,v1;classical;poetic;name
チㅓㅇコㅗㅇ,clear sky (name),N,v1;classical;poetic;name
スㅜ力ㄹㅣム,bamboo grove (name),N,v1;classical;poetic;name
ハㅏン,fragrance (name),N,v1;classical;poetic;name
エㅣサㅡㄹ,morning dew (name),N,v1;classical;poetic;name
サㅓㅇコㅑㅇ,starlight (name),N,v1;classical;poetic;name
エㅜンコㅑㅇ,silver light (name),N,v1;classical;poetic;name
ムㅜスㅣ,rainbow (name),N,v1;classical;poetic;name
ヘㅐ力スㅗ,swan (name),N,v1;classical;poetic;name
ヨㅜン,willow (name),N,v1;classical;poetic;name;family-name
ムㅗテㅏン,peony (name),N,v1;classical;poetic;name
ヘㅗム,spring season (name),N,v1;classical;poetic;name
サㅓㄹ,snow white (name),N,v1;classical;poetic;name
サㅓロㅣ,frost flower (name),N,v1;classical;poetic;name
テㅏンヒㅜㅇ,maple (name),N,v1;classical;poetic;name
ヘㅐン,cypress (family name),N,v1;classical;poetic;family-name
コㅣム,gold (family name),N,v1;classical;poetic;family-name
コㅏㅇ,river (family name),N,v1;classical;poetic;family-name
サㅓ力,stone (family name),N,v1;classical;poetic;family-name
サㅗム,pine (family name),N,v1;classical;poetic;family-name
サㅏ力,mountain (family name),N,v1;classical;poetic;family-name
テㅗン,east (family name),N,v1;classical;poetic;family-name
サㅓ,west (family name),N,v1;classical;poetic;family-name
ンㅏタ,south (family name),N,v1;classical;poetic;family-name
ヘㅜ力,north (family name),N,v1;classical;poetic;family-name
ワㅏㄹ,king (family name),N,v1;classical;poetic;family-name
エㅣ,plum (family name),N,v1;classical;poetic;family-name
スㅓン,field (family name),N,v1;classical;poetic;family-name
ロㅣム,forest (family name),N,v1;classical;poetic;family-name
ヨㅏン,ocean (family name),N,v1;classical;poetic;family-name
エㅜン,cloud (family name),N,v1;classical;poetic;family-name
エㅣㄹ,sun (family name),N,v1;classical;poetic;family-name
スㅓㅇ,well (family name),N,v1;classical;poetic;family-name
コㅜ,hill (family name),N,v1;classical;poetic;family-name
チㅓン,spring water (family name),N,v1;classical;poetic;family-name
ムㅜㄹ,gate (family name),N,v1;classical;poetic;family-name
ハㅐン,sea (family name),N,v1;classical;poetic;family-name
ヘㅐム,white (family name),N,v1;classical;poetic;family-name
ハㅡ力,black (family name),N,v1;classical;poetic;family-name
スㅓ力,red (family name),N,v1;classical;poetic;family-name
ハㅗ,lake (family name),N,v1;classical;poetic;family-name
スㅣン,pond (family name),N,v1;classical;poetic;family-name
ヒㅜン,wind (family name),N,v1;classical;poetic;family-name
コㅓム,sword (family name),N,v1;classical;poetic;family-name
ロㅗㅇ,dragon (family name),N,v1;classical;poetic;family-name
ヘㅓム,tiger (family name),N,v1;classical;poetic;family-name
コㅗム,bear (family name),N,v1;classical;poetic;family-name
ムㅏ,horse (family name),N,v1;classical;poetic;family-name
タㅐ,great (family name),N,v1;classical;poetic;family-name
ムㅣン,bright (family name),N,v1;classical;poetic;family-name
エㅏン,peaceful (family name),N,v1;classical;poetic;family-name
コㅜエㅣ,noble (classical),ADJ,v1;classical;poetic;name
スㅗン,venerable (classical),ADJ,v1;classical;poetic;name
テㅓ力ハㅜ,virtuous (classical),ADJ,v1;classical;poetic;name
エㅜエㅏ,graceful (classical),ADJ,v1;classical;poetic;name
スㅓㅇサㅜ力,serene (classical),ADJ,v1;classical;poetic;name
チㅏンロㅏン,radiant (classical),ADJ,v1;classical;poetic;name
サㅏㅇサㅓ,auspicious (classical),ADJ,v1;classical;poetic;name
サㅜム,pure (classical),ADJ,v1;classical;poetic;name
コㅜタサㅔン,steadfast (classical),ADJ,v1;classical;poetic;name
エㅣンスㅏ,benevolent (classical),ADJ,v1;classical;poetic;name
`,Fs=[{id:"order",title:"Word order: Subject, Verb, Object",sub:"word order",note:"Doer first, then the action, then the target. Swap them and the meaning changes.",ex:[["ヨㅣ ムㅓ力 ヘㅏヒ","I eat rice"],["ヘㅏヒ ムㅓ力 ヨㅣ","The rice eats me"]]},{id:"modifier",title:"Describer comes after the main word",sub:"word order",note:"Same rule as compound words: main word first, describer after.",ex:[["チㅣヒ ワㅗㅇ","big house"],["ㄹㅏㅇ タㅗタ","good person"],["ムㅓ力 タㅗタ","good food"]]},{id:"topic",title:"Topic marker",sub:"particle",hk:"ンㅜン",note:"Optional. Put it after the topic to make a full sentence. Without it, two words can read as one phrase.",ex:[["チㅣヒ ワㅗㅇ","a big house (phrase)"],["チㅣヒ ンㅜン ワㅗㅇ","The house is big (sentence)"]]},{id:"nochange",title:"Words never change",sub:"word class",note:'No endings and no tables. Position decides if a word acts as noun, verb or adjective. No word for "is": an adjective is the predicate.',ex:[["ヨㅣ ムㅓ力","I eat"],["ムㅓ力 タㅗタ","good food"],["ヨㅣ タㅗタ","I am good"]]},{id:"past",title:"Past",sub:"particle",hk:"ㄹㅔ",note:"Optional. Goes right after the verb. Without it, time comes from context or a time word.",ex:[["ヨㅣ ムㅓ力 ㄹㅔ ヘㅏヒ","I ate rice"]]},{id:"future",title:"Future",sub:"particle",hk:"チㅏㅇㄹㅐ",note:"Optional. Goes before the verb.",ex:[["ヨㅣ チㅏㅇㄹㅐ ムㅓ力 ヘㅏヒ","I will eat rice"]]},{id:"not",title:"Negation",sub:"particle",hk:"ヘㅜタ",note:"Right before the verb or adjective it negates.",ex:[["ヨㅣ ヘㅜタ ムㅓ力","I do not eat"],["チㅣヒ ヘㅜタ ワㅗㅇ","The house is not big"],["ヨㅣ チㅏㅇㄹㅐ ヘㅜタ ムㅓ力","I will not eat"]]},{id:"question",title:"Yes-no question",sub:"particle",hk:"力ㅏ",note:"At the end of the sentence. Question words stay where the answer would be.",ex:[["ンㅓン ムㅓ力 ヘㅏヒ 力ㅏ","Do you eat rice?"],["ンㅓン ムㅓ力 ンㅏㄹ","What do you eat?"]]},{id:"possessive",title:"Possession and plural",sub:"particle",hk:"コㅔ",note:"Owner after the possessed word. Plural only when needed; with a number it is not used.",ex:[["チㅣヒ コㅔ ヨㅣ","my house"],["ㄹㅏㅇ ムㅔン","people"],["ㄹㅏㅇ サㅏム","three people"]]},{id:"aux",title:"Can, must, want",sub:"particle",hk:"ンㅔㅇ ヘㅣタ ヨㅗ力",note:"Helper words, placed after the negation and before the verb.",ex:[["ヨㅣ ンㅔㅇ ムㅓ力","I can eat"],["ヨㅣ ヘㅣタ ハㅐㅇ","I must go"],["ヨㅣ ヨㅗ力 ハㅐㅇ チㅣヒ","I want to go home"],["ヨㅣ ヘㅜタ ンㅔㅇ ムㅓ力","I cannot eat"]]},{id:"serial",title:"Verbs in a row",sub:"word order",note:'Put verbs one after another, no linking word. Same doer, order of events. A verb like "give" can work as "for".',ex:[["ヨㅣ ハㅐㅇ ムㅓ力","I go to eat"],["ヨㅣ ハㅐㅇ タㅐン チㅔ力","I go to see a book"],["ヨㅣ ハㅏム チㅔ力 チㅜㄹ ンㅓン","I make a book for you"]]}],_s="エ ʔ エㅏㅣン,キ kʰ ㅇㅔキ,コ g コㅔ,サ s ㅇㅔサ,ス d͡ʑ スㅔ,セ t͡s セㅔテ,タ t タㅔ,チ t͡ɕ チㅔ,テ d テㅔ,ハ h ハㅏ,ヒ p ヒㅔ,フ ɸ ㅇㅔフ,ヘ b ヘㅔ,ム m ㅇㅔム,ヨ j ヨㅔ,ロ ɾ ㅇㅔロ,ワ ɰ ワㅔ,ン n ㅇㅔン,ㄹ l ㅇㅔㄹ,ㅇ ŋ ㅇㅣㅡㅇ,力 k 力ㅏ,ㅏ a ㅏ,ㅐ ɛ ㅐ,ㅑ wa ㅑ,ㅒ y ㅒ,ㅓ ʌ ㅓ,ㅔ e ㅔ,ㅕ au ㅕ,ㅖ je ㅖ,ㅗ o ㅗ,ㅛ uo ㅛ,ㅜ u ㅜ,ㅠ ɔ ㅠ,ㅡ ɯ ㅡ,ㅣ i ㅣ".split(",").map(l=>l.split(" ")),ys=Object.fromEntries(_s),hv={力:"k̚",コ:"k̚",キ:"k̚",タ:"t̚",テ:"t̚",チ:"t̚",ス:"t̚",セ:"t̚",サ:"t̚",ヒ:"p̚",ヘ:"p̚"},Gt=l=>"/"+[...kt(l)].map(a=>{const[s,u,f]=Mn(a);return(s==="ㅇ"&&u?"":ys[s]??s)+(u?ys[u]:"")+(f?hv[f]??ys[f]:"")}).join("")+"/",No=(l,a=l)=>[...l].map((s,u)=>[s,[...a][u]]),pv=[No("1234567890"),No("エワㅡロタヨㅜㅣㅗヒ","ㅓㅕㅔㅐタㅒㅠㅖㅛヒ"),No("ㅏサテフコハス力ㄹ","ㅑサテフコハス力ㄹ"),No("セキチㅇヘンム")],gd=li(uv,Gt,"n","v2"),mv=Object.fromEntries(gd.map(l=>[l.hk,l.en.split("; ")[0]])),yd=l=>{const a=l.hk.split(" ").map(s=>[s,mv[s]]);return a.length>1&&a.every(s=>s[1])?{...l,parts:a}:l},vv=li(cv,Gt,"u","v2").map(yd),gv=li(fv,Gt,"c","v2").map(l=>yd({...l,tags:[...l.tags,"compound"]})),yv=li(dv,Gt,"k","v1"),Nv=Fs.map(l=>{const a=l.hk??l.ex[0][0];return{id:"g_"+l.id,hk:a,rom:Po(a),ipa:Gt(a),en:l.title,desc:l.note,type:"grammar",sub:l.sub,status:"active",replacedBy:"",tags:["grammar"],core:!0,ex:l.ex.map(([s,u])=>({hk:s,rom:Po(s),ipa:Gt(s),en:u})),extra:l.ex.map(([s,u])=>s+" "+u).join(" ")}}),wv=l=>l.core?["core","common"]:l.tags.includes("v2")?["common"]:l.status==="obsolete"?["obscure"]:["uncommon"],Ao=[...av(li(sv,Gt),gd),...vv,...gv,...yv,...Nv].map(l=>{const a=wv(l);return{...l,levels:a,all:[...a,...l.tags]}}).sort((l,a)=>l.en.localeCompare(a.en)),kv=Object.fromEntries(Ao.map(l=>[l.id,l])),el={};for(const l of Ao)for(const a of l.all)el[a]=(el[a]||0)+1;const Hf=["core","common","uncommon","obscure","name","family-name","classical","poetic","compound","grammar","v1","v2"],xv=[...Hf.filter(l=>el[l]),...Object.keys(el).filter(l=>!Hf.includes(l)).sort((l,a)=>el[a]-el[l])],Sv="ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ",Ev="ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ",Pv=" ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ",Ns=(l,a,s="")=>String.fromCharCode(44032+(Sv.indexOf(l)*21+Ev.indexOf(a))*28+Pv.indexOf(s||" ")),ws={エ:"ㅇ",ㅇ:"ㅇ",力:"ㄲ",キ:"ㅋ",コ:"ㄱ",チ:"ㅈ",ス:"ㅈ",サ:"ㅅ",セ:"ㅉ",タ:"ㄸ",テ:"ㄷ",ハ:"ㅎ",ヒ:"ㅃ",ヘ:"ㅂ",フ:"ㅍ",ム:"ㅁ",ヨ:"ㅇ",ロ:"ㄹ",ㄹ:"ㄹ",ワ:"ㅇ",ン:"ㄴ"},Zl={ㅏ:"ㅏ",ㅐ:"ㅐ",ㅑ:"ㅘ",ㅒ:"ㅟ",ㅓ:"ㅓ",ㅔ:"ㅔ",ㅕ:"ㅏㅜ",ㅖ:"ㅖ",ㅗ:"ㅗ",ㅛ:"ㅜㅗ",ㅜ:"ㅜ",ㅠ:"ㅓ",ㅡ:"ㅡ",ㅣ:"ㅣ"},Cv={ヨ:{ㅏ:"ㅑ",ㅓ:"ㅕ",ㅗ:"ㅛ",ㅜ:"ㅠ",ㅔ:"ㅖ",ㅐ:"ㅒ"},ワ:{ㅏ:"ㅘ",ㅓ:"ㅝ",ㅔ:"ㅞ",ㅐ:"ㅙ",ㅣ:"ㅟ"}},Dv={力:"ㄱ",コ:"ㄱ",キ:"ㄱ",タ:"ㄷ",テ:"ㄷ",チ:"ㄷ",ス:"ㄷ",セ:"ㄷ",サ:"ㄷ",ヒ:"ㅂ",ヘ:"ㅂ",フ:"ㅂ",ム:"ㅁ",ン:"ㄴ",ㅇ:"ㅇ",ㄹ:"ㄹ",ロ:"ㄹ",ヨ:"",ワ:"",ハ:"",エ:""},Wf={ヘ:{ㅏ:"ば",ㅣ:"び",ㅜ:"ぶ",ㅔ:"べ",ㅗ:"ぼ"},フ:{ㅜ:"ふ",ㅏ:"ふぁ",ㅣ:"ふぃ",ㅔ:"ふぇ",ㅗ:"ふぉ"},ス:{ㅣ:"じ"},セ:{ㅜ:"つ"}};function Nd(l){var d,m;const[a,s,u]=Mn(l);if(!Zl[s])return[{voice:"ko",text:ws[a]?Ns(ws[a],"ㅡ"):a}];const f=u?Dv[u]??"":"";if(!f&&((d=Wf[a])!=null&&d[s]))return[{voice:"ja",text:Wf[a][s]}];const h=((m=Cv[a])==null?void 0:m[s])??Zl[s][0];return[{voice:"ko",text:Ns(ws[a]??"ㅇ",h,Zl[s][1]?"":f)+(Zl[s][1]?Ns("ㅇ",Zl[s][1],f):"")}]}const wd=l=>l==="ㅇ"?[{voice:"ko",text:"응"}]:Nd([...kt("ヨワ".includes(l)?l+"ㅏ":"ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅛㅜㅠㅡㅣ".includes(l)?"エ"+l:l+"ㅡ")][0]),Av=l=>l.split(" ").map(a=>[...kt(a)].flatMap(s=>Mn(s).length>1?Nd(s):wd(s)));let ks,$r;const Rv=async()=>(ks||(ks=(async()=>{const a=(await import(new URL("espeak/espeak-ng.js",document.baseURI).href)).default,s=await a({locateFile:f=>new URL("espeak/"+f,document.baseURI).href}),u=new s.eSpeakNGWorker;return u.set_rate(150),u.set_range(10),u})()),ks);function jv(l){let a=0;for(const m of l)a=Math.max(a,Math.abs(m));const s=a*.04;let u=0,f=l.length;for(;u<f&&Math.abs(l[u])<s;)u++;for(;f>u&&Math.abs(l[f-1])<s;)f--;u=Math.max(0,u-220),f=Math.min(l.length,f+330);const h=Float32Array.from(l.subarray(u,f),m=>m/a*.85),d=Math.min(130,h.length>>2);for(let m=0;m<d;m++)h[m]*=m/d,h[h.length-1-m]*=m/d;return h}const xs=new Map;async function Tv(l,{voice:a,text:s}){const u=a+s;if(!xs.has(u)){l.set_voice(a);const f=[];l.synthesize(s,m=>{f.push(m)});const h=new Int16Array(f.reduce((m,v)=>m+v.length,0));let d=0;for(const m of f)h.set(m,d),d+=m.length;xs.set(u,jv(h))}return xs.get(u)}async function Vv(l){$r??($r=new AudioContext),$r.state==="suspended"&&await $r.resume();const a=await Rv(),s=a.get_samplerate(),u=Array.isArray(l[0])?l:[l],f=[];for(const S of u){for(const D of S)f.push(await Tv(a,D),new Float32Array(s*.01));f.push(new Float32Array(s*.2))}const h=$r.createBuffer(1,f.reduce((S,D)=>S+D.length,0),s),d=h.getChannelData(0);let m=0;for(const S of f)d.set(S,m),m+=S.length;const v=$r.createBufferSource();v.buffer=h,v.connect($r.destination),v.start()}const Co={Dictionary:"チㅔ力 ムㅏㅇ",dictionary:"チㅔ力 ムㅏㅇ",grammar:"ㄹㅗ ムㅏㅇ",phrase:"ムㅏㅇ ムㅗン",script:"タㅜㅇ ムㅏㅇ",list:"スㅣ ムㅏㅇ",noun:"ムㅏㅇ ムㅗタ力ㅏン",verb:"ムㅏㅇ セㅗ",adjective:"ムㅏㅇ ンㅏㄹヨㅏㅇ",adverb:"ムㅏㅇ ンㅏㄹヨㅏㅇ セㅗ",numeral:"ムㅏㅇ エㅣタ",conjunction:"ムㅏㅇ ワㅏン","proper noun":"ムㅏㅇ ムㅣㅇ",affix:"ムㅏㅇ サㅣヒ",pronoun:"ムㅏㅇ ㄹㅏㅇ",particle:"ムㅏㅇ スㅣ力",adposition:"ムㅏㅇ チㅗサㅗ力",auxiliary:"ムㅏㅇ ヘㅏㅇ",interjection:"ムㅏㅇ サㅓム",determiner:"ムㅏㅇ エㅣン",fact:"ムㅗタ力ㅏン サㅣタ",animal:"ムㅗタ力ㅏン サㅏㄹ",nature:"テㅓㅇ コㅏン",people:"ㄹㅏㅇ ムㅔン",Hankanese:"ハㅏン力ㅏンㅏ",Script:"タㅜㅇ ムㅏㅇ",Definition:"サㅓム ムㅏㅇ",Notes:"サㅣㅇ サㅣヒ",word:"ムㅏㅇ",Word:"ムㅏㅇ",Grammar:"ㄹㅗ ムㅏㅇ",Phrase:"ムㅏㅇ ムㅗン",food:"ムㅓ力",tech:"力ㅣ力ㅐ",core:"サㅓム",common:"ヨㅗㅇ ムㅗン",uncommon:"ヨㅗㅇ ヘㅜタ ムㅗン",obscure:"エㅏム","A–Z by usage":"タㅜ ヨㅗㅇ",Hankana:"ハㅏン力ㅏンㅏ","Old word":"ムㅏㅇ ㄹㅕ",now:"力ㅣㅇ",Dock:"スㅑ ハㅏ",space:"サㅣㄹ","Hankanese script":"タㅜㅇ ムㅏㅇ ハㅏン力ㅏンㅏ","Click here to see the script":"チㅜエㅣ チㅗサㅗ力 エㅣン, タㅐン タㅜㅇ ムㅏㅇ","Type English word, Hankanese word, or anything…":"サㅑ ムㅏㅇ エㅣㅇコㅡㄹ, ムㅏㅇ ハㅏン力ㅏンㅏ, ハㅗ力 ムㅗタ力ㅏン サㅣム…","No entry matches":"ンㅔ ムㅏㅇ テㅜㅇ:","Try another spelling.":"サㅑ ヘㅖタ.","This page is not written yet.":"スㅣ エㅣン ヘㅜタ サㅑ ㄹㅔ.",name:"ムㅣㅇ","family-name":"ムㅣㅇ 力ㅏスㅜ力",wiki:"チㅔ力 ムㅗン",Wiki:"チㅔ力 ムㅗン",intro:"エㅜヨㅔン ハㅏン力ㅏンㅏ ンㅜン エㅜヨㅔン ハㅏム, タㅜ エㅜヨㅔン ムㅔン エㅏサㅣエㅏ. サㅣ ヨㅜ ㄹㅗ サㅓㅇ ワㅏン タㅜㅇ ムㅏㅇ コㅔ. タㅜㅇ ムㅏㅇ ムㅣㅇ ハㅏン力ㅏンㅏ."},kd="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABCCAYAAAChF3N/AAAACXBIWXMAAA7EAAAOxAGVKw4bAAAcJElEQVR42u2cd5SkVbnufzt8qULn7skRhiErCBLkohcQQZGDAS8q6rocj6Lo5RBEUJCRg5gA4zpmjwmP4RBEkBkxgaOooCKDDDCZCT2pc1fVF3a4f3zVDff+eRkXve7qvdZeVV31ddXe37P3+z7v8767hPfeM9tmTJOzt2AWkNk2C8gsILNtFpBZQGbbLCCzgPxDmwcyl5d/WCBrPzjwNIBJcC3IWoDBew8F4MrrrHfgIU1hAmgAWVq+aVsZeAPFMDAKvgF5CwzQdODA2JkHiHhBA0PnwBVQGExSxQAKj8TTajaIK3XM1EANKA9agrcgdANk1kayBNe7BOlrFAXIGAqfooUnyw2hrKMV5KL8vIJJAiQhIQI9u0MAvJSkOiJPqphmQezB2HEsTWqVOtpClEPsQOo96GAIHAjAojDUMfRDs4PVH/socnIjZBsJ4lGUhcDGTJoAEdZxGpwAlUNkoWZrRK6C8HrWZE012+4FEFQCABLRSWhqkHnIM4owI5cFgauB2cuvPruc3b96Eyrbiy4EevJv/OEjL+PI0btY97ELIYwBAfYh7vrS2Wz6xfup8HuiYg/KGLRugcyxCowEL2aWydIv7JcbjJsklhFkIRgPicVZi6CCiCJCJsHsBjXG6i/8KzW/naQh2XHHRSw85wJ2feJKVpgxoggy2YLJQYhGue/WtzE3GGVOC2gNgVgCWtMUIIUkoEA4i5DhjOI2L+xIvCSmClZjI4WpappFhFQGMXE/91xzKs/c8XkwY+CGwI1RyQ2dYpy5+o+M3vtx5n/oCzxZOZEx20vkBMQb+M3X3sOcIKNXC3S6C3avBx2Bz6hsuZO1Hz8f1RpDEYOXsztk2mQJSSEkeebpEA6cQUchNIdZ9+UPcZzcQPzIY/z9wVs54uPfQogeRq0iF54smyTu6gEzSu9LT2Hdox2cdflF/PGW9yPcPiZrgoVHzEe7xxj72046exfyp+s+y5zoSfpUB+gxvOhDzDCT9YIuD4UhoEU9ykFIsCFklDSqsR3lxjCNCXqSGpgU0RwmrsLT2/ZTr9VwLcPW1bdz6NknIvMm4AhESl8MPS1P977d9OxTdOadoBtQa9JpYMAlYB2FmOJo/z8B4tsd0+4lx8e1/7SQT7r2dQZ8BhhyDxkag0RQkG56ClqTYBoQdXPUR1azITyB8TDB1VoQecZ0jBP9FE2g0CjvCJIQRMGZ113BL794C0ZFFBkIDyLspFGJGBUeXISmzrBO2Cs1BBBg8M6WYy1c2dsxTouUnAJDgcfhcdNEpJy3KXv79RlisgyIdqRGOB1FOAkeh5USD7iaxAHSaULhwWeEYrJ04rIObiu//f7xnH60RJqclG6eai7i5OuvgHVP8Yc7fsaCPKFbayaLCcIYinwUpXrI8xxUCDKi5QWBM4QBLFsSgR8mFCCKESjGGRJzOHbVHRBn7P7J1exav5o8cIz4fk55403Ul5/BpOkhlIKEuIwcvSj9jCiXr1UlKEp41DQYcmYAYtEYNP45w1JtU1Sufws2BRWDD7E+wMgAR1BOQZfstqpr+PpBPLTuUY47pEosd/Oi+m6G7rya3tM+w4mrLoR8F8ZDl8iJcxBRjAsUcTgMe/4KvScgqz0IoSiaUBGduJZnMuyh45hz2Lh2kFeuupK//Pit7N36CImHms6ITc5RK/qp1CxgqMkJIMGk4+i4AiTPsQIQTE1WBDPPZClfBlmxhdiXYFggR5NRxdCB8wPgaoBCKYFtuwhZgM6gmgFFSl4MEXXC+o0NrOvCEFKR+xhZcxkMfhf8GKHsJhVzmNDwp80po7aT5ngn9B8JOmBiYhBVTKAltOK9NHuhWV0MS47n4DNO5f5broWn/soiO0GQTNCMcpaumIuXC1ADx5G6fhAd+MKj4gopggaGpgAjDUiDEK7szwFp5jn1tn9QtkXohgntKJFroZ1BCoPNMqyTZEiytpQkBWAnacYFBAH9i49iolFlUof8YcMw46SgJuiq7mDwd7dDspTTLrmZllDUJXRm0GMsPYEG7yD1dNfnI4N+pIbQ1JkYFdieRZAo/vztD1DN/0IeOYooIZ6EE/oSusxueos9kO4nlqUPESLE5Am6iKkiqXiDRgISi8VS4EULRNZ2lDMEECugoWBCQ0NqMpXgZQ9WdTEhE0akZkhpmkmCUYrQ5XQ0dtNd/Jm/XtpLfkMf+gMh2y8/lBNe+zYmzEoS2UefguZ6SFoS4XIqahsbf/Au0I9z1isvYnfzINJEMy5CJnwXpBFEhiLfRdbYy8plAyiZUU3msODEq8CdxJ6hlEolJxLj6KzF4YshrKRgBTIbB7eOtTeexQMfPRu2rCFwE2gBFBKsBi/xSCBo9whPdMAjh+dnsjBUaVGnQZWCyGcIO4yyo9Rp0YGhC0PoS26Sy5C0OhfUQo657Ba22QU0x/upymXg59Kz+GgmXMSoSNiaweObPUwOEDa7qFQ6SpPx4kOx9QqWiEbDYoIIKhUgohjP6RUWl1fZbM+k47xVoNfxsy+9hs5kL2kjAxdw2KEHowTAALv0KcRvvIFtN13DiqFfcsjYah772sUgdmGKySmniGlTZIlBAcJJhDvwZks+b07gEzxVcgJyEYHqAdmF9QnKalQGUZET5aNExWT5hWEPLDiBfdFc9vd79uot/ObGf+aU819OLd1P7AxRNaKhBX/ZvZegu0GnXcPQmpsZ2gRnX/pj9hW97BgZAj8CYgjsGEF3nSEhGdL9LD3mLbjtHZB2E41aXBYRVzSHLNd4t5GgW7Ov0Mx/2dthd43M17EywlU7WX7MiaCq6KhaqtG2QOCwuNJcUZSsC559nAksy7fNlgJCXwYdXhiE0CgblRdEnkaaU4m7EL7c7IUTBMlKTr7xgfJTsjEO1eM8cs/3Oe66e1n9tRtJRh6l5kawBtav38dhB3XTGsnpm3cov/mP+3jNO2/lJ7d9lu6iA0wM67bRbRQHD3SR2UnkQUcACWs+fjYDwRaMcCxZHFIlw9hO9qcr6H/5/4DumLU3/BsLWo6JrI/xjkNZ8NrL2+zKl2xKgqWBwKMJwAcgXBnMziTpRAB6mgaWTxwSjwJVviRtQDXqZCKHJPSoYpQg2A9717Lp4dvosk8gWwXeHM5xR70JxHLO+pdvg9nE/Z//AHW3hTzfzdMbRli4vIPi73dy8JIO6O7G+xqtpA+EZ8yN0KxU2VU7jRe/4SIuOvmVfPMX91DPHTr2LD+oSjX2mAlo1l5E32u/zSRLCYBT/u1C9j/zMH1zFkI4D1eANO27o8s1E/oqVpSJMCWgMiVVBwd2lzzvBNVUBOva1k/69vhEq50JikrHGABiA+YPl+MG7yfUEhqtMqaMFXiLsTAS9NG54p8Ij74CTB2CZ7jji5fTnT9JrAR9S17Gite+n/e86l186ac/4+G7P8fx55/LxCNP8cDapzjnnVdx523f43XvPJNffeq91Px6jl42gJI18o4XUT3jaoj7oPUEf/7PT2H2PoJrjWEjqHTC6ASoKKFVvISzLv0yyAVARxkcSsh0iUOFtvqAnEmAODwFYiok9BIjyp2h2hqD0dDyFikUVfc0v7z5dAbsDhYsjNFRSlwH24AkjSHsxqgxRmQX4+oQDjr3A2x+EpavPBEm9nH356+ho2MrJ5x2Lvuisxk4+AScSNF4HIoYAWmD79x0FW+/+s3c/8VrOXxZnQWHnwhHvJW9oxEDXV00N/6OJ354LXFrA6buMS6lXtEM7UsJqxGZtKSBQc85jJe/9XYsB5fBrp8yKupZ93uAfcjzBoSpldLOvOXSoZCoog1I4MgwODQJk2i28sOPvZteuZGBKGd8ZJye7oC+BYJq1VI0LJGARECDlVRfsgr6TuKyt1zAZ/7rdpA1sAbCFu8742w6JyMSZxk3g4haSF7v5zM/uQuKEdLRJvH8I1l93xq664ITTp3PTz9xDv3RfgigaECU9RAWUIsadHdm9M4v77lNI0b1CfSe93WQK8o5ijIF7KcViQOPyfMDxD9HW2tn3woMCoui0RbtAF2qq15KrJZonuHhW9+EGn4U3aHIjSWSESbPqXQoqqFlYW8VihQ6O9kx1sfCC7/KFz59N8O7x7n+xpu54hWvJM0abHH7SU2TgTBBT6R0RQGu0se/P7SOvz62jhs+fAl33vs92Pd37vvS1fTUdyLNOEUB/XMEAwslXlisgSoQ5zA5VmOofgZLXn8dqOVYuqbwQE3P1/1DRPMDA4gHVCk0GhwODUTlKvLQbKUklbj8Qgv4cWis5Xdfvwqd/R3lwasAb2NMM6Wrv4tt4/sY6IR4Dxxx5MFsF30sev1lwBFcfNZbSUyL4cEtzJlTpRpKRGpp5YIdTeicu4SmdXzznu9Dso/Vn7yU/vQZFnanzFkagmyWyq73WA8ykCAdjRSSimTUH03vq38I8hCsLmNxgSFElv7Qty3XPyB58bwA8e0NUN74to2VelqinhqvmJLii+2s/9yrMWPbGasezylXXg9jW7j/Ox+nYjfQkRgmi/L/EhnRSjN8HZoFhOEAmT2I0y/+BhedcT7Z2A4WdNapE6ALgXcK4oTdeZOnBweZv2IZ31zzBfbd9W467NNEQQTGYqxBarBKYq0nEAHSFwjlGfPL6Tztq1A9grs+cSnnXXUVJEvxdCBwZbQuSv8hpiUTOXPUXgGEmDJ+FRohyh2hfLmlPQ5Ljnb7wexk/acuo3d0BzU/Tl78mu2rHme4egSv/MAPoDKflE4iQNgA0nJ0RhToEB7/9cMMJAqIiPUY+80kzbAT5yxKe7w0ZFmDge45DA+PEqoA5FH0n/9nMu/LgElEaFmqtM55YmUZ2b+F7r5+cDGdZog9t11H/sQvONsM8cx1f2HxTb+kCHvBNgkVCBy+8NggxFhHqOQB9SEHIEGl8cjp9NT0EytxaDIqNPRisspJHPbhH7Bbd2HjmEJFZF1LedGHv0URHFZG/Ht3IWwBKiOtZkxEGVnoyDEc+YpjGHjxkeAXYP0SAtdJzSZ0FzEDzYRFaSf9zSrjQ03wAXHLQ0uy8Y8bePKvO7C6RiM1kKdgHFiB9Zru3hWQ5lA8zZ9v/p+ILWuoFttpkOOK/fzt2nMJ968lFI6RLCL3EULGiEZKJCzCH1hx8XlG6g4nCiSOGFsWPglARCBLfbRiHaLIwHkQMUdffxs//fQneO2H/p1+tjB858n0iO000OADnC2QQUBYZEhZpllVB+xtgItOYO7p/4FzmkB6TDFGKj1FqMkKQ9CdYOxe8mKc4bAHgp3kD70PnT3Br38+SrU7oDni6JAhddPCZGVcYeJedkx08YZ3XgPzVvDgx27kiOZW6nE3S6/9JoSLSH1BV5QBiswURNXgH5IFf/5O3UzRj9IqWNq015bve12myZttX1MrHCr/E41fXEQ1XQ9egYpxpokMNUiDmfDoAIirrN/dYPNYhbx+BK+7+NNgF3Hxq95IZ+jYtWk9K+cuxOctgtAxYg3rx8bxcSdzOxbwtXvvgnQT23/1FeryT+x8ZhtDDQgSEKIkGLKAUIEKFcOtCo3oMM7+11tBzcUwh5QKDoEmJUSi8gihwCho5Bm1MJqmvzPAqZeCG+hSORFQ0AIyJAEhYZuVeDBDELfA72PDXTczVzxCkm4uyzst2C4Yn4TRHeCdZgRPy4QY2cOZZ78Xlr6Bfz7tHXzklq+w5LjDedepS1HasKWlKURIYFtELmNeV0JY6eTzd6/lzm/fxq6dW7jk2vMp/utdBHY9rhKRiZCJBuzePUbeDqdsCpUwwDvYL5dx2tVryOXStocEWXhCKaZpvpfgVPnezIlDcKWg41R7hM+SDtvOtU+tnoKCgA20fv9R8h2/gWKcar2bJ7YOo0RIMZpTCypkE01EEDImHM3gYE6//C7GtsFt99zLe694D4Ob/sy8+f2galzzxjdRjOyganM6tWRkPCPvmMcn1zwARBAnUGScf+YZ/PhXa8CsY8vd/8JivRk12SrvZAS5FDy+xaNEjCoU42kHe/RBvO6DXwLTD7oLdClu5VlIoARCmbZ+p2ZOHOJxFGRAgESjHNM7xcpW+5oEQUmaqmxl7c0voy/fReggMzARAJEmNwKpFDJwjPm5LH3Zv7LypRfyxBPbOPzgPhj+JRvX/pwtuwpeefENfPmTX+fiK24CVXlO2OzANXny93dx6ErPg7ffxvCQ5byrPg0s4OH77+b418xn3fev5vDaRlTaxBpQYUKaCZyWZNEkkxns2SfZlR7CuVfeQ85BhM6BySEQICST3qFE1C7tmCEsS3hJ6BNCp9HeIHxROhXnUDZB+QTVdjVlWNjHKZf9nA3xmeyoLGI8kcQViUwNsTNo1c+YPJVXvf92Vr7kAii2sXDXVeT3HUf6m/+F3Xk3Wfo4sJeq9yBH+PatrwZ9O5jvsPmuSyDfzudWfQJ6DqajO6GntpYHv3gCP//iqzn+rKPBn8RRF/wcteKT7PEnkyUD5FmLOCio2CadKSxSiuM6HeeuHIDCoQxkUtIMYyaJyAioCUdCq13QMaNMVtHONQfPygu4Ms+NpPASIcvgUDnaZUMC4zRKl9cPPrONeUsWYazAKEHsNzJ4+1uY5x4rE0SpY9M+GMznc8rlP+Dd572dr/z0C2z5yfd4+ultvOrKK0HlPH7vajZv2cO577uO7958G29782lMPHQ9+7c8wX4PedTLnqyL13/oq8ARQIZ78rvseewH9MkdIAU7bT9LX3YJzD0f7LxyigIIXZuw0J6vnF7RYqbQ3qlE7tTAplyIR06XaAbC0WilREmFHA9FTqhTtBnkdx9+NyuKTcTK8ICv8fKbbkAPb2TooR9RlU+RSZC2n+0jKXuyglHdB8kSvrLmZ+z40ZvoVpP4ygCkCupV8lYTUexg5LFfcPq5r4aF88lcjYWLe2nsHMJlQyzpKFj9sQtJzRLOu+YWHn28xbHn3gbRAhAVBpCMtW95Igt0e1ZNFKCpkIGV5aynXIiYISarVBT1tNL73NVi2qvIFZNUE1FKXlIgohCKIfj9V1luHkWZvTQq/Rz15utBLWPXAz+k1++kkmpC183fN+1jRzOnEa/knCtu5g8//ymMPIPSdR5fP8hkCtTq4KAvNnTLrTy29j+Zf+iR7Hh0C9VFA7gOxbKlnVQluLFxFoR7WMIjPHHLBRx72lIe/eRFbPjgUTx12TI2X3sSnWN/oT5aoNOgLKAoAkIkEkeOxCoLqlXWMYkDW7n4/OmBKFVe95xqRoGb1hxlUKZCQ4rSz6BAx/z+3vtRWkMsaRXb6TnCs/lnt1J1LfKxJrrWwfr1IwgFvlJjj65A4DjxFRX2rvkoPcUuukJPXzQJ+T4wBjXZ4pjlSwgaG/nJ59/AwiMlyclvYcfoYpKkxsoVmiAAg0PFhvFinD9+9we8+L2XEnaGOPbi/RZ4+n6o5fgQbFQWnSgcMcW0E/cE7T7j6rKerXmdfubt9Ac7H4CPwRqUs8jcAj2cfMnn2JScygZ5Cive9wm46+MsH1tNvRhCV+bwyGPDFFGCKwLMRBcXvv8bkM5n/z0/ol/tRafDuEaOTQFdAZUhkpzJdJCqtgzkQ0z+4QGQCXmljyx3BBZWLO8gNTDiIOuq8YwvoKOH8R0TLNZd9JmUh+/7DuhBRuQYmSgD3tIaRPh2Tl04jbAlsWEm+RD/HN8x/ULbdHlKNUUiofDgMmTUgS8kYulpnPSR/14mqHmCDfKzLOzIkTrgyScHyQU00xZBBcKkALsfdjyJk08y4rYy6mG8q4OJolYWJAjPpKrQUxvAMkLktvGnB77Hace/jcNecwND97yDKNwH6TjHHlZh/aYmjfHdLGEXf/9OwVGf+i3Eh1LNmsyTElxAj3hOIKhKSyAwbasg26rvDNshrrzdaFwpwQsJQj0bNrr2sbEwhDghzzNyIbBKk3qN9wK8p1KpYfKYjY9miAmYX68SBh3sN4fx3y79DNjt7Prbj6nanMhXGd0H0IHxApQCFeALS+xy6iE4C0mScMfnPgi6oPeES9iZnUgQzyV0hkPmhXSHliiM2bV3DKpxuTiqNXxSoVUEePQ0kxRkCAwWjUcjkFN1HTOvlFRASU99WS3ukdM5ESXBeIcRmkJoZBygQ4cgJ1AFVijIQGYhu7Y2KZQglQnD41WicDGvvXIVD33r2zC4iaAxhBAQSEWUQZLuoh4MlXVZuafH1ZDDKSsWdCATaMq9hMFEqSTMfw2LXrWKkWIettBUdM5BS6AQLVRn0ZZDBKnPyUSKiyZpiAZeUZaWFFF5BGL60KnBimePKcwYQKajVBmVXeh2nqTsGgiELB8RaCQKjSRECYtmkObeJ9i6dZw8q2BthcqCl3Ls1Q9yzKX386NP/YiT3noBjYfvoCfaSuB3g5ok09BUGhf3QaFAZBR2BGqS8WaT2EDU1LgsAz/IuuvPgUfuZM45q9gTnE0z6yOSAYuW17GuCdkoIoMwC9EmJqZG1QUI9xxJSIGXBbbMS7dtwwzzIc/PASWQJ1QWvJljrngdXkCIRuXb2PjhswjMfjrjRSBTXGsbqtJAum7WbRqiCCC1FbIiAFGDookVAqUEQTVkpGmo9ge08nF46kGM3c22B++l8dvfcvjbPwhLPwcqZk5zEydvGwS9spR8gqmKn8l23lyUO0Q8yyLV/7Ec5cwzWf/PeAjIolLKDn1I4mKU0WBCRlSOjx39roBmSl0H4ByimCRpQNSEuu/mvNe8mafuXQ1xRitsMCEbpDbnsEWd5Dtyao0+yHvoFYqO9BnmTj7G3752NWSWpu2F6KVUl/8T1lfJBCDzEozyWE7Z20xrmm0h215ezrTa3gNBmMuDSlI2IRspkydWU0sFiVVIVYG9wzSTKk1Z3qrxEGxPwoQdh7m97PrTX3ngpi9zyNnvoM92UXcRVgnkQMJwMAlHLWBcGZrOkWjoxQMtKkDuLCYCF+aEqjx2oKkh8k6Eq+K9LA9RTY85KiXiKVN2gNsLarIUDuVtmdwiwCa1shx4ImBXcDCHXXA+cw4/F1RGZV4v237zDRjdTlNPsHN0MRdccSOj11/DsUXB47IGgWPUF0jTpLeWsH3QoOTRIE/myFWPs2Xtr/j92ts4/dzzytIk1SpldARBu9APq8G12bgvl+z/fd+9f05Z78wqlHu+zYAvwBpcDjIJMa6JUCEF1fKHaDLoCQH/MOu/v4rmll/j5AKOv+KXYBRPXn8qfcVmiBMmqv0su/rTPL36x3S5x1i//mmy2rGc+d7Pg1wOeReEyXSROO2Ms80cYSCh5UGL0m7oqXyHw6PK30Pxz5paR9Y2MeqA/lbKC+vUncYWGqVAxJDlEEYRzuTEwoAXVLWDdBiEo2fh8ezcB2dccm15pCEfo2PZEoZ2jjJYWcIrPvAZiA7lkHOPI73vRhb3HcKyt38Z7IK2bzZgRxCBQhNgjUDqGBm2t0HYLuUXBisKCgwBCQr97MliCUKUT/yMy6k/7yjf4ciweEIfgAhoOIuWCkULhUaYAHIgMqAymkhyJBEBiZuEbDM//tgNnL/qS0Dfs3lVnbXPcgS4dtaiLOETKCSBK7lSmUgrAVEyaifdpor9yo8Kp8CYyi9IsPIfIva+0CZrts0oljXbZgGZBWS2zQIyC8hsmwVkFpDZNgvILCCz7YVv/xvsngTF5f/dkQAAAABJRU5ErkJggg==",Lv=()=>w.jsxs("svg",{viewBox:"0 0 60 40","aria-hidden":"true",children:[w.jsx("path",{fill:"#012169",d:"M0 0h60v40H0z"}),w.jsx("path",{stroke:"#fff",strokeWidth:"8",d:"M0 0l60 40M60 0L0 40"}),w.jsx("path",{stroke:"#c8102e",strokeWidth:"3",d:"M0 0l60 40M60 0L0 40"}),w.jsx("path",{stroke:"#fff",strokeWidth:"13",d:"M30 0v40M0 20h60"}),w.jsx("path",{stroke:"#c8102e",strokeWidth:"8",d:"M30 0v40M0 20h60"})]}),Zt=({text:l})=>[...kt(l)].map((a,s)=>{const u=Mn(a);return u===a?a:w.jsx("span",{className:`syl n${u.length}`,"data-b":a,children:w.jsx("span",{children:u})},s)}),on=(l,a)=>l&&Co[a]?w.jsx(Zt,{text:Co[a]}):a,Us=(l,a)=>l&&Co[a]?kt(Co[a]):a,xd=({plan:l})=>{const[a,s]=z.useState(!1);return w.jsx("button",{className:"say","aria-label":"Play pronunciation",disabled:a,onClick:()=>{s(!0),Vv(l()).catch(console.error).finally(()=>s(!1))},children:a?"…":"🔊"})},Js=l=>w.jsx(md,{viewTransition:!0,...l});function Mv(){const[l,a]=z.useState(!1),[s,u]=z.useState(""),[f,h]=z.useState(!1),[d,m]=z.useState(!1),[v,S]=z.useState(!1),D=z.useRef(),{pathname:P}=ll(),V=sd(),I=P.split("/")[1]||"home",H=()=>I!=="search"&&V("/search",{viewTransition:!0});z.useEffect(()=>{if(I!=="home")return S(!1);const Q=()=>S(scrollY<innerHeight*.4);return Q(),addEventListener("scroll",Q,{passive:!0}),()=>removeEventListener("scroll",Q)},[I]);const T=()=>{H(),m(!0)};z.useEffect(()=>{d&&D.current&&(D.current.focus(),m(!1))},[d,I]);const L=(Q,q)=>{const pe=D.current;pe.value=kt(Q);const De=ev(pe.value,q);pe.setSelectionRange(De,De),u(Q),Q&&H()},oe=Q=>{const q=D.current;if(!q)return;let pe=Mn(q.value.slice(0,q.selectionStart)).length;const De=Mn(q.value.slice(0,q.selectionEnd)).length,R=Mn(q.value);Q===null&&(pe===De&&(pe=Math.max(0,pe-1)),Q=""),q.focus({preventScroll:!0}),L(R.slice(0,pe)+Q+R.slice(De),pe+Q.length)},K=Q=>{if(Q.nativeEvent.isComposing)return;const q=Q.target;L(Mn(q.value),Mn(q.value.slice(0,q.selectionStart)).length)};return w.jsxs("div",{className:`app ${I} ${f?"osk-open":""}`,children:[w.jsxs("header",{className:v?"lite":"",children:[w.jsx(Js,{to:"/",className:"brand hide-lite",onClick:()=>scrollTo(0,0),children:on(l,"Hankanese")}),w.jsx("nav",{className:"hide-lite",children:["dictionary","grammar","translator"].map(Q=>w.jsx(Zm,{viewTransition:!0,to:"/"+Q,children:on(l,Q)},Q))}),w.jsx("button",{className:"icon hide-lite","aria-pressed":I==="search","aria-label":"Search",onClick:T,children:w.jsxs("svg",{viewBox:"0 0 24 24",width:"20",height:"20",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round","aria-hidden":"true",children:[w.jsx("circle",{cx:"10.5",cy:"10.5",r:"6.5"}),w.jsx("path",{d:"M15.5 15.5 21 21"})]})}),w.jsx("button",{className:"icon hide-lite","aria-pressed":f,"aria-label":"Hankan keyboard",onClick:()=>{h(!f),!f&&!D.current&&T()},children:"力"}),w.jsx("button",{className:"icon",onClick:()=>a(!l),"aria-label":l?"Mode: Hankanese":"Mode: English",children:l?w.jsx("img",{src:kd,alt:""}):w.jsx(Lv,{})})]}),w.jsxs("main",{children:[["search","script"].includes(I)&&w.jsx("input",{ref:D,className:"search",type:"search",defaultValue:kt(s),inputMode:f?"none":"search","aria-label":"Search",placeholder:Us(l,"Type English word, Hankanese word, or anything…"),onClick:H,onInput:K,onCompositionEnd:K,onKeyDown:Q=>{Q.key==="Backspace"&&!Q.ctrlKey&&!Q.metaKey&&!Q.altKey&&(Q.preventDefault(),oe(null))}}),w.jsx("div",{className:"page",children:w.jsx(Rm,{context:{hk:l,q:s}})})]}),f&&w.jsx(Fv,{hk:l,type:oe,close:()=>h(!1)})]})}const rl=({e:l,hk:a,word:s=l.rom})=>{const u=w.jsx("b",{className:"hks",children:w.jsx(Zt,{text:l.hk})},"s"),f=w.jsx("b",{children:s},"r"),h=w.jsx("span",{className:"ipa",children:l.ipa},"i");return a?[u,f,h]:[f,h,u]};function Kf(){const{hk:l}=ri(),a=z.useRef(),s=Ao.find(h=>h.en==="water"&&h.core),u="ヨㅣ スㅖム スㅖ",f=[["力ㅏ","The vowel sits to the right of the consonant."],["サㅣム","A final consonant goes underneath."],["ムㅗ","Some vowels sit below the consonant."],["タㅗタ","Consonant on top, vowel in the middle, final consonant at the bottom."]];return w.jsxs("div",{className:"story",children:[w.jsxs("section",{className:"slide hero",children:[w.jsx("img",{src:kd,alt:"Hankanese flag"}),w.jsx("p",{children:"Hankanese (Hankana) is an artistic language inspired by various Asian languages. It combines a minimalist grammatical structure, a compact vocabulary, and a unique syllabic writing system. Hankanese is designed to be simple, flexible, and accessible while maintaining its own linguistic and cultural identity."}),w.jsxs("p",{children:['The flag of Hankanese is a sunflower. The v1 word for "sunflower" is the same as the name of the writing system, ',w.jsx(Zt,{text:"ハㅏン力ㅏンㅏ"}),"."]}),w.jsx("div",{className:"bigbtns",children:[["Dictionary","/dictionary"],["Grammar","/grammar"],["Translator","/translator"],["Search","/search"]].map(([h,d])=>w.jsx(Js,{className:"bigbtn",to:d,children:on(l,h)},d))}),w.jsx("button",{className:"more","aria-label":"Scroll down",onClick:()=>a.current.scrollIntoView({behavior:"smooth"}),children:"⌄"})]}),w.jsxs("section",{className:"slide",ref:a,children:[w.jsx("h1",{children:"Sounds from all over Asia"}),w.jsx("p",{children:"Hankanese draws its phonetic inspiration from a diverse range of Asian languages, including Japanese, Korean, Mandarin, Cantonese, Hokkien, Hakka, Vietnamese, Thai, and Indonesian. Its sound inventory combines distinctive consonants, vowels, and phonetic features from these languages, featuring sounds such as /kʰ/, /t͡ɕ/, /ɸ/, and /ɰ/. Rather than directly replicating the pronunciation of any single language, Hankanese blends these influences into a unique and cohesive sound system, creating a language that feels familiar to speakers of various Asian languages while maintaining its own phonetic identity."}),w.jsxs("article",{className:"rule sample",children:[w.jsx("h2",{children:"Example of Word"}),w.jsx("div",{className:"head",children:w.jsx(rl,{e:s,hk:l,word:s.en})}),w.jsxs("p",{children:[w.jsx("b",{children:on(l,"Definition")})," A clear liquid that people drink."]}),w.jsx("p",{children:w.jsx("b",{children:"Example"})}),w.jsx("ul",{className:"ex",children:w.jsxs("li",{children:[w.jsx(rl,{e:As(u),hk:l}),w.jsx("span",{children:"I drink water"})]})}),w.jsx("p",{className:"tagline",children:s.tags.join(" · ")})]})]}),w.jsxs("section",{className:"slide",children:[w.jsx("h1",{children:"A script built from three scripts"}),w.jsx("div",{className:"letters",children:_s.map(([h,d,m])=>w.jsxs("div",{children:[w.jsx("b",{children:h}),w.jsxs("span",{className:"ipa",children:["/",h==="ㅇ"?"∅, ŋ":d,"/"]}),w.jsx("span",{children:w.jsx(Zt,{text:m})})]},h))}),w.jsx("p",{children:"The 35 letters of Hankana borrow shapes from Japanese katakana, the Korean Hangul vowels, and the Han character 力."}),w.jsx("p",{children:"Hankanese features an inventory of 21 consonants and 14 vowels, allowing for a diverse range of syllables while maintaining a relatively simple phonological structure."})]}),w.jsxs("section",{className:"slide",children:[w.jsx("h1",{children:"Written in blocks, stored as letters"}),w.jsx("p",{children:"Its writing system accommodates different vowel positions, with some vowels placed to the right of the initial consonant (ㅏ, ㅐ, ㅓ, ㅣ) and others positioned below it (ㅗ, ㅜ, ㅡ), creating a compact and visually structured syllabic system."}),w.jsx("div",{className:"demo",children:f.map(([h,d])=>w.jsxs("div",{children:[w.jsx("b",{className:"hks",children:w.jsx(Zt,{text:h})}),w.jsx("span",{children:d})]},h))}),w.jsx("p",{children:"The Hankanese writing system combines the visual structure of syllable blocks with the digital flexibility of individual letters. Each syllable is displayed as a single block through a specially designed font, while its underlying characters remain separate Unicode characters. For example, サㅣム consists of three individual characters that are visually arranged into one syllable block. This approach preserves compatibility with standard text operations, including copying, pasting, searching, and digital text processing."})]}),w.jsxs("section",{className:"slide",children:[w.jsx("h1",{children:"Try to Write and Listen how it sounds!"}),w.jsxs("p",{children:[w.jsx("b",{children:"The silent ㅇ"}),w.jsx("br",{}),'ㅇ at the start of a syllable makes no sound, as in Korean. At the end of a syllable it is the sound /ŋ/, like "ng" in "song".']}),w.jsx("p",{children:"A syllable can end in k, t, p, m, n, ng or l. The stops k, t and p are held back and not released, as in Cantonese, Hokkien and Korean."}),w.jsx("p",{children:"Sounds are produced artificially (not by human yet)."}),w.jsxs("div",{className:"trybox",children:[w.jsx("input",{disabled:!0,placeholder:"Hankanese script input (coming soon)","aria-label":"Hankanese script input"}),w.jsxs("div",{children:[w.jsx("i",{children:"Romanization"})," ",w.jsx("button",{className:"say",disabled:!0,"aria-label":"Speaker",children:"🔊"})]})]})]}),w.jsxs("section",{className:"slide",children:[w.jsx("h1",{children:"How sentence is made?"}),w.jsx("div",{className:"rules",children:Fs.map(h=>w.jsx(Sd,{r:h,hk:l},h.id))})]}),w.jsx("section",{className:"slide",children:w.jsx("button",{className:"gotop",onClick:()=>scrollTo({top:0,behavior:"smooth"}),children:"↑ Go top"})})]})}function zv(){const{hk:l,q:a}=ri(),[s,u]=z.useState([]),f=a.trim().toLowerCase(),h=Ao.filter(d=>(!s.length||s.some(m=>d.all.includes(m)))&&[d.hk,d.rom,d.en,d.desc,d.extra,...d.tags].join(" ").toLowerCase().includes(f));return w.jsxs("section",{children:[w.jsxs("div",{className:"filters",children:[w.jsx("div",{className:"tags",children:xv.map(d=>w.jsx("button",{className:"chip","aria-pressed":s.includes(d),onClick:()=>u(s.includes(d)?s.filter(m=>m!==d):[...s,d]),children:on(l,d)},d))}),w.jsx("div",{className:"sorts",children:["List","A–Z by usage"].map(d=>w.jsx("select",{"aria-label":d,children:w.jsx("option",{children:Us(l,d)})},d))})]}),w.jsxs("ul",{className:"results",children:[h.map(d=>{const m=kv[d.replacedBy];return w.jsxs("li",{children:[w.jsx(rl,{e:d,hk:l}),w.jsx(xd,{plan:()=>Av(d.hk)}),w.jsx("em",{className:d.type,children:on(l,d.type)}),w.jsx("small",{children:[d.sub,...d.tags].map((v,S)=>w.jsxs("span",{children:[S>0&&" · ",on(l,v)]},v+S))}),w.jsxs("span",{children:[d.en&&w.jsxs("b",{children:[d.en,". "]}),d.desc]}),d.ex&&w.jsx("ul",{className:"ex-inline",children:d.ex.map(v=>w.jsxs("li",{children:[w.jsx(rl,{e:v,hk:l}),w.jsx("span",{children:v.en})]},v.hk))}),d.parts&&w.jsxs("small",{className:"parts",children:["= ",d.parts.map(([v,S],D)=>w.jsxs("span",{children:[D>0&&" + ",w.jsx(Zt,{text:v})," ",S]},D))]}),d.status==="obsolete"&&w.jsxs("small",{children:[on(l,"Old word"),m&&w.jsxs(w.Fragment,{children:[", ",on(l,"now"),": ",w.jsx(Zt,{text:m.hk})," ",m.rom]})]})]},d.id)}),!h.length&&w.jsxs("li",{children:[on(l,"No entry matches")," “",kt(a),"” ",on(l,"Try another spelling.")]})]})]})}const As=l=>({hk:l,rom:Po(l),ipa:Gt(l)}),Sd=({r:l,hk:a})=>w.jsxs("article",{className:"rule",children:[w.jsx("h2",{children:l.title}),l.hk&&w.jsxs("div",{className:"head",children:[w.jsx(rl,{e:As(l.hk),hk:a}),w.jsx("em",{className:"grammar",children:on(a,"grammar")}),w.jsx("small",{children:on(a,l.sub)})]}),w.jsx("p",{children:l.note}),w.jsx("ul",{className:"ex",children:l.ex.map(([s,u])=>w.jsxs("li",{children:[w.jsx(rl,{e:As(s),hk:a}),w.jsx("span",{children:u})]},s))})]}),Iv=()=>{const{hk:l}=ri();return w.jsxs("section",{children:[w.jsx("h1",{children:on(l,"Grammar")}),w.jsx("div",{className:"rules",children:Fs.map(a=>w.jsx(Sd,{r:a,hk:l},a.id))})]})},Ov=()=>{const{hk:l}=ri();return w.jsxs("section",{children:[w.jsxs("h1",{children:[w.jsx(Js,{to:"/","aria-label":"Back",children:"‹"})," ",on(l,"Script")]}),w.jsx("div",{className:"letters",children:_s.map(([a,s,u])=>w.jsxs("div",{children:[w.jsx("b",{children:a}),w.jsx(xd,{plan:()=>wd(a)}),w.jsxs("span",{className:"ipa",children:["/",a==="ㅇ"?"∅, ŋ":s,"/"]}),w.jsx("span",{children:w.jsx(Zt,{text:u})})]},a))})]})};function Fv({hk:l,type:a,close:s}){const[u,f]=z.useState(!1),[h,d]=z.useState(null),m=z.useRef(),v=z.useRef(null),S=(T,L)=>({x:Math.max(0,Math.min(T,innerWidth-m.current.offsetWidth)),y:Math.max(0,Math.min(L,innerHeight-m.current.offsetHeight))});z.useEffect(()=>{const T=()=>d(L=>L&&S(L.x,L.y));return addEventListener("resize",T),()=>removeEventListener("resize",T)},[]);const D=T=>{if(T.target.closest("button"))return;T.preventDefault();const L=m.current.getBoundingClientRect();v.current={dx:(T.clientX-L.left)/L.width,dy:T.clientY-L.top,sx:T.clientX,sy:T.clientY},T.currentTarget.setPointerCapture(T.pointerId)},P=T=>{const L=v.current;if(!L||Math.hypot(T.clientX-L.sx,T.clientY-L.sy)<4)return;L.moved=!0;const oe=Math.min(600,innerWidth-16);d(S(T.clientX-L.dx*oe,T.clientY-L.dy))},V=T=>{var L;(L=v.current)!=null&&L.moved&&T.clientY>innerHeight-40&&d(null),v.current=null},I=T=>{a(T),f(!1)},H=({ch:T,label:L=T,...oe})=>w.jsx("button",{onClick:()=>I(T),...oe,children:L});return w.jsxs("div",{ref:m,className:`osk ${h?"float":""}`,style:h?{left:h.x,top:h.y}:void 0,onPointerDown:T=>T.preventDefault(),children:[w.jsxs("div",{className:"bar",onPointerDown:D,onPointerMove:P,onPointerUp:V,onPointerCancel:V,children:[w.jsx("span",{children:on(l,"Hankanese script")}),h&&w.jsx("button",{onClick:()=>d(null),children:on(l,"Dock")}),w.jsx("button",{"aria-label":"Close keyboard",onClick:s,children:"✕"})]}),w.jsxs("div",{className:"keys",children:[pv.map((T,L)=>w.jsxs("div",{children:[L===3&&w.jsx("button",{className:"wide","aria-pressed":u,onClick:()=>f(!u),children:"⇧"}),T.map(([oe,K])=>w.jsx("button",{onClick:()=>I(u?K:oe),children:u?K:oe},oe)),L===3&&w.jsx("button",{className:"wide","aria-label":"Backspace",onClick:()=>I(null),children:"⌫"})]},L)),w.jsxs("div",{children:[w.jsx(H,{ch:"{"}),w.jsx(H,{ch:"}"}),w.jsx(H,{ch:","}),w.jsx(H,{ch:" ",label:Us(l,"space"),className:"space"}),w.jsx(H,{ch:"."})]})]})]})}const Qf=({name:l,note:a="This page is not written yet."})=>{const{hk:s}=ri();return w.jsxs("section",{children:[w.jsx("h1",{children:on(s,l)}),w.jsx("p",{children:on(s,a)})]})},Ed=l=>(l==null?void 0:l.tagName)==="INPUT"?l.value.slice(l.selectionStart,l.selectionEnd):String(getSelection());for(const l of["copy","cut"])document.addEventListener(l,a=>{const s=Ed(a.target);s&&(a.preventDefault(),a.clipboardData.setData("text/plain",Mn(s)),l==="cut"&&a.target.tagName==="INPUT"&&(a.target.setRangeText(""),a.target.dispatchEvent(new Event("input",{bubbles:!0}))))});document.addEventListener("dragstart",l=>{const a=Ed(l.target.nodeType===1?l.target:null);a&&l.dataTransfer.setData("text/plain",Mn(a))});const _v=Om([{element:w.jsx(Mv,{}),children:[{path:"/",element:w.jsx(Kf,{})},{path:"/search",element:w.jsx(zv,{})},{path:"/dictionary",element:w.jsx(Qf,{name:"Dictionary"})},{path:"/script",element:w.jsx(Ov,{})},{path:"/grammar",element:w.jsx(Iv,{})},{path:"/translator",element:w.jsx(Qf,{name:"Translator",note:"Under development"})},{path:"*",element:w.jsx(Kf,{})}]}]);mp.createRoot(document.getElementById("root")).render(w.jsx(Km,{router:_v}));
