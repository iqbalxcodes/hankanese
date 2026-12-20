function Jf(o,a){for(var s=0;s<a.length;s++){const c=a[s];if(typeof c!="string"&&!Array.isArray(c)){for(const f in c)if(f!=="default"&&!(f in o)){const h=Object.getOwnPropertyDescriptor(c,f);h&&Object.defineProperty(o,f,h.get?h:{enumerable:!0,get:()=>c[f]})}}}return Object.freeze(Object.defineProperty(o,Symbol.toStringTag,{value:"Module"}))}(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const f of document.querySelectorAll('link[rel="modulepreload"]'))c(f);new MutationObserver(f=>{for(const h of f)if(h.type==="childList")for(const d of h.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&c(d)}).observe(document,{childList:!0,subtree:!0});function s(f){const h={};return f.integrity&&(h.integrity=f.integrity),f.referrerPolicy&&(h.referrerPolicy=f.referrerPolicy),f.crossOrigin==="use-credentials"?h.credentials="include":f.crossOrigin==="anonymous"?h.credentials="omit":h.credentials="same-origin",h}function c(f){if(f.ep)return;f.ep=!0;const h=s(f);fetch(f.href,h)}})();function Hf(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var ss={exports:{}},Hl={},us={exports:{}},ye={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sf;function np(){if(sf)return ye;sf=1;var o=Symbol.for("react.element"),a=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),c=Symbol.for("react.strict_mode"),f=Symbol.for("react.profiler"),h=Symbol.for("react.provider"),d=Symbol.for("react.context"),m=Symbol.for("react.forward_ref"),v=Symbol.for("react.suspense"),S=Symbol.for("react.memo"),C=Symbol.for("react.lazy"),E=Symbol.iterator;function V(w){return w===null||typeof w!="object"?null:(w=E&&w[E]||w["@@iterator"],typeof w=="function"?w:null)}var _={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},I=Object.assign,A={};function j(w,M,he){this.props=w,this.context=M,this.refs=A,this.updater=he||_}j.prototype.isReactComponent={},j.prototype.setState=function(w,M){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,M,"setState")},j.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function te(){}te.prototype=j.prototype;function Q(w,M,he){this.props=w,this.context=M,this.refs=A,this.updater=he||_}var fe=Q.prototype=new te;fe.constructor=Q,I(fe,j.prototype),fe.isPureReactComponent=!0;var se=Array.isArray,ke=Object.prototype.hasOwnProperty,ze={current:null},T={key:!0,ref:!0,__self:!0,__source:!0};function re(w,M,he){var ve,pe={},ge=null,Ee=null;if(M!=null)for(ve in M.ref!==void 0&&(Ee=M.ref),M.key!==void 0&&(ge=""+M.key),M)ke.call(M,ve)&&!T.hasOwnProperty(ve)&&(pe[ve]=M[ve]);var Pe=arguments.length-2;if(Pe===1)pe.children=he;else if(1<Pe){for(var Be=Array(Pe),gt=0;gt<Pe;gt++)Be[gt]=arguments[gt+2];pe.children=Be}if(w&&w.defaultProps)for(ve in Pe=w.defaultProps,Pe)pe[ve]===void 0&&(pe[ve]=Pe[ve]);return{$$typeof:o,type:w,key:ge,ref:Ee,props:pe,_owner:ze.current}}function Se(w,M){return{$$typeof:o,type:w.type,key:M,ref:w.ref,props:w.props,_owner:w._owner}}function ce(w){return typeof w=="object"&&w!==null&&w.$$typeof===o}function _e(w){var M={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(he){return M[he]})}var Ve=/\/+/g;function Ie(w,M){return typeof w=="object"&&w!==null&&w.key!=null?_e(""+w.key):M.toString(36)}function Ue(w,M,he,ve,pe){var ge=typeof w;(ge==="undefined"||ge==="boolean")&&(w=null);var Ee=!1;if(w===null)Ee=!0;else switch(ge){case"string":case"number":Ee=!0;break;case"object":switch(w.$$typeof){case o:case a:Ee=!0}}if(Ee)return Ee=w,pe=pe(Ee),w=ve===""?"."+Ie(Ee,0):ve,se(pe)?(he="",w!=null&&(he=w.replace(Ve,"$&/")+"/"),Ue(pe,M,he,"",function(gt){return gt})):pe!=null&&(ce(pe)&&(pe=Se(pe,he+(!pe.key||Ee&&Ee.key===pe.key?"":(""+pe.key).replace(Ve,"$&/")+"/")+w)),M.push(pe)),1;if(Ee=0,ve=ve===""?".":ve+":",se(w))for(var Pe=0;Pe<w.length;Pe++){ge=w[Pe];var Be=ve+Ie(ge,Pe);Ee+=Ue(ge,M,he,Be,pe)}else if(Be=V(w),typeof Be=="function")for(w=Be.call(w),Pe=0;!(ge=w.next()).done;)ge=ge.value,Be=ve+Ie(ge,Pe++),Ee+=Ue(ge,M,he,Be,pe);else if(ge==="object")throw M=String(w),Error("Objects are not valid as a React child (found: "+(M==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":M)+"). If you meant to render a collection of children, use an array instead.");return Ee}function be(w,M,he){if(w==null)return w;var ve=[],pe=0;return Ue(w,ve,"","",function(ge){return M.call(he,ge,pe++)}),ve}function nt(w){if(w._status===-1){var M=w._result;M=M(),M.then(function(he){(w._status===0||w._status===-1)&&(w._status=1,w._result=he)},function(he){(w._status===0||w._status===-1)&&(w._status=2,w._result=he)}),w._status===-1&&(w._status=0,w._result=M)}if(w._status===1)return w._result.default;throw w._result}var Oe={current:null},J={transition:null},oe={ReactCurrentDispatcher:Oe,ReactCurrentBatchConfig:J,ReactCurrentOwner:ze};function K(){throw Error("act(...) is not supported in production builds of React.")}return ye.Children={map:be,forEach:function(w,M,he){be(w,function(){M.apply(this,arguments)},he)},count:function(w){var M=0;return be(w,function(){M++}),M},toArray:function(w){return be(w,function(M){return M})||[]},only:function(w){if(!ce(w))throw Error("React.Children.only expected to receive a single React element child.");return w}},ye.Component=j,ye.Fragment=s,ye.Profiler=f,ye.PureComponent=Q,ye.StrictMode=c,ye.Suspense=v,ye.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=oe,ye.act=K,ye.cloneElement=function(w,M,he){if(w==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+w+".");var ve=I({},w.props),pe=w.key,ge=w.ref,Ee=w._owner;if(M!=null){if(M.ref!==void 0&&(ge=M.ref,Ee=ze.current),M.key!==void 0&&(pe=""+M.key),w.type&&w.type.defaultProps)var Pe=w.type.defaultProps;for(Be in M)ke.call(M,Be)&&!T.hasOwnProperty(Be)&&(ve[Be]=M[Be]===void 0&&Pe!==void 0?Pe[Be]:M[Be])}var Be=arguments.length-2;if(Be===1)ve.children=he;else if(1<Be){Pe=Array(Be);for(var gt=0;gt<Be;gt++)Pe[gt]=arguments[gt+2];ve.children=Pe}return{$$typeof:o,type:w.type,key:pe,ref:ge,props:ve,_owner:Ee}},ye.createContext=function(w){return w={$$typeof:d,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},w.Provider={$$typeof:h,_context:w},w.Consumer=w},ye.createElement=re,ye.createFactory=function(w){var M=re.bind(null,w);return M.type=w,M},ye.createRef=function(){return{current:null}},ye.forwardRef=function(w){return{$$typeof:m,render:w}},ye.isValidElement=ce,ye.lazy=function(w){return{$$typeof:C,_payload:{_status:-1,_result:w},_init:nt}},ye.memo=function(w,M){return{$$typeof:S,type:w,compare:M===void 0?null:M}},ye.startTransition=function(w){var M=J.transition;J.transition={};try{w()}finally{J.transition=M}},ye.unstable_act=K,ye.useCallback=function(w,M){return Oe.current.useCallback(w,M)},ye.useContext=function(w){return Oe.current.useContext(w)},ye.useDebugValue=function(){},ye.useDeferredValue=function(w){return Oe.current.useDeferredValue(w)},ye.useEffect=function(w,M){return Oe.current.useEffect(w,M)},ye.useId=function(){return Oe.current.useId()},ye.useImperativeHandle=function(w,M,he){return Oe.current.useImperativeHandle(w,M,he)},ye.useInsertionEffect=function(w,M){return Oe.current.useInsertionEffect(w,M)},ye.useLayoutEffect=function(w,M){return Oe.current.useLayoutEffect(w,M)},ye.useMemo=function(w,M){return Oe.current.useMemo(w,M)},ye.useReducer=function(w,M,he){return Oe.current.useReducer(w,M,he)},ye.useRef=function(w){return Oe.current.useRef(w)},ye.useState=function(w){return Oe.current.useState(w)},ye.useSyncExternalStore=function(w,M,he){return Oe.current.useSyncExternalStore(w,M,he)},ye.useTransition=function(){return Oe.current.useTransition()},ye.version="18.3.1",ye}var uf;function Cs(){return uf||(uf=1,us.exports=np()),us.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cf;function rp(){if(cf)return Hl;cf=1;var o=Cs(),a=Symbol.for("react.element"),s=Symbol.for("react.fragment"),c=Object.prototype.hasOwnProperty,f=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,h={key:!0,ref:!0,__self:!0,__source:!0};function d(m,v,S){var C,E={},V=null,_=null;S!==void 0&&(V=""+S),v.key!==void 0&&(V=""+v.key),v.ref!==void 0&&(_=v.ref);for(C in v)c.call(v,C)&&!h.hasOwnProperty(C)&&(E[C]=v[C]);if(m&&m.defaultProps)for(C in v=m.defaultProps,v)E[C]===void 0&&(E[C]=v[C]);return{$$typeof:a,type:m,key:V,ref:_,props:E,_owner:f.current}}return Hl.Fragment=s,Hl.jsx=d,Hl.jsxs=d,Hl}var ff;function lp(){return ff||(ff=1,ss.exports=rp()),ss.exports}var L=lp(),z=Cs();const op=Hf(z),ip=Jf({__proto__:null,default:op},[z]);var mi={},cs={exports:{}},Pt={},fs={exports:{}},ds={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var df;function ap(){return df||(df=1,(function(o){function a(J,oe){var K=J.length;J.push(oe);e:for(;0<K;){var w=K-1>>>1,M=J[w];if(0<f(M,oe))J[w]=oe,J[K]=M,K=w;else break e}}function s(J){return J.length===0?null:J[0]}function c(J){if(J.length===0)return null;var oe=J[0],K=J.pop();if(K!==oe){J[0]=K;e:for(var w=0,M=J.length,he=M>>>1;w<he;){var ve=2*(w+1)-1,pe=J[ve],ge=ve+1,Ee=J[ge];if(0>f(pe,K))ge<M&&0>f(Ee,pe)?(J[w]=Ee,J[ge]=K,w=ge):(J[w]=pe,J[ve]=K,w=ve);else if(ge<M&&0>f(Ee,K))J[w]=Ee,J[ge]=K,w=ge;else break e}}return oe}function f(J,oe){var K=J.sortIndex-oe.sortIndex;return K!==0?K:J.id-oe.id}if(typeof performance=="object"&&typeof performance.now=="function"){var h=performance;o.unstable_now=function(){return h.now()}}else{var d=Date,m=d.now();o.unstable_now=function(){return d.now()-m}}var v=[],S=[],C=1,E=null,V=3,_=!1,I=!1,A=!1,j=typeof setTimeout=="function"?setTimeout:null,te=typeof clearTimeout=="function"?clearTimeout:null,Q=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function fe(J){for(var oe=s(S);oe!==null;){if(oe.callback===null)c(S);else if(oe.startTime<=J)c(S),oe.sortIndex=oe.expirationTime,a(v,oe);else break;oe=s(S)}}function se(J){if(A=!1,fe(J),!I)if(s(v)!==null)I=!0,nt(ke);else{var oe=s(S);oe!==null&&Oe(se,oe.startTime-J)}}function ke(J,oe){I=!1,A&&(A=!1,te(re),re=-1),_=!0;var K=V;try{for(fe(oe),E=s(v);E!==null&&(!(E.expirationTime>oe)||J&&!_e());){var w=E.callback;if(typeof w=="function"){E.callback=null,V=E.priorityLevel;var M=w(E.expirationTime<=oe);oe=o.unstable_now(),typeof M=="function"?E.callback=M:E===s(v)&&c(v),fe(oe)}else c(v);E=s(v)}if(E!==null)var he=!0;else{var ve=s(S);ve!==null&&Oe(se,ve.startTime-oe),he=!1}return he}finally{E=null,V=K,_=!1}}var ze=!1,T=null,re=-1,Se=5,ce=-1;function _e(){return!(o.unstable_now()-ce<Se)}function Ve(){if(T!==null){var J=o.unstable_now();ce=J;var oe=!0;try{oe=T(!0,J)}finally{oe?Ie():(ze=!1,T=null)}}else ze=!1}var Ie;if(typeof Q=="function")Ie=function(){Q(Ve)};else if(typeof MessageChannel<"u"){var Ue=new MessageChannel,be=Ue.port2;Ue.port1.onmessage=Ve,Ie=function(){be.postMessage(null)}}else Ie=function(){j(Ve,0)};function nt(J){T=J,ze||(ze=!0,Ie())}function Oe(J,oe){re=j(function(){J(o.unstable_now())},oe)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(J){J.callback=null},o.unstable_continueExecution=function(){I||_||(I=!0,nt(ke))},o.unstable_forceFrameRate=function(J){0>J||125<J?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Se=0<J?Math.floor(1e3/J):5},o.unstable_getCurrentPriorityLevel=function(){return V},o.unstable_getFirstCallbackNode=function(){return s(v)},o.unstable_next=function(J){switch(V){case 1:case 2:case 3:var oe=3;break;default:oe=V}var K=V;V=oe;try{return J()}finally{V=K}},o.unstable_pauseExecution=function(){},o.unstable_requestPaint=function(){},o.unstable_runWithPriority=function(J,oe){switch(J){case 1:case 2:case 3:case 4:case 5:break;default:J=3}var K=V;V=J;try{return oe()}finally{V=K}},o.unstable_scheduleCallback=function(J,oe,K){var w=o.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?w+K:w):K=w,J){case 1:var M=-1;break;case 2:M=250;break;case 5:M=1073741823;break;case 4:M=1e4;break;default:M=5e3}return M=K+M,J={id:C++,callback:oe,priorityLevel:J,startTime:K,expirationTime:M,sortIndex:-1},K>w?(J.sortIndex=K,a(S,J),s(v)===null&&J===s(S)&&(A?(te(re),re=-1):A=!0,Oe(se,K-w))):(J.sortIndex=M,a(v,J),I||_||(I=!0,nt(ke))),J},o.unstable_shouldYield=_e,o.unstable_wrapCallback=function(J){var oe=V;return function(){var K=V;V=oe;try{return J.apply(this,arguments)}finally{V=K}}}})(ds)),ds}var hf;function sp(){return hf||(hf=1,fs.exports=ap()),fs.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var pf;function up(){if(pf)return Pt;pf=1;var o=Cs(),a=sp();function s(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var c=new Set,f={};function h(e,t){d(e,t),d(e+"Capture",t)}function d(e,t){for(f[e]=t,e=0;e<t.length;e++)c.add(t[e])}var m=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),v=Object.prototype.hasOwnProperty,S=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,C={},E={};function V(e){return v.call(E,e)?!0:v.call(C,e)?!1:S.test(e)?E[e]=!0:(C[e]=!0,!1)}function _(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function I(e,t,n,r){if(t===null||typeof t>"u"||_(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function A(e,t,n,r,l,i,u){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=l,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=u}var j={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){j[e]=new A(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];j[t]=new A(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){j[e]=new A(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){j[e]=new A(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){j[e]=new A(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){j[e]=new A(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){j[e]=new A(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){j[e]=new A(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){j[e]=new A(e,5,!1,e.toLowerCase(),null,!1,!1)});var te=/[\-:]([a-z])/g;function Q(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(te,Q);j[t]=new A(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(te,Q);j[t]=new A(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(te,Q);j[t]=new A(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){j[e]=new A(e,1,!1,e.toLowerCase(),null,!1,!1)}),j.xlinkHref=new A("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){j[e]=new A(e,1,!1,e.toLowerCase(),null,!0,!0)});function fe(e,t,n,r){var l=j.hasOwnProperty(t)?j[t]:null;(l!==null?l.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(I(t,n,l,r)&&(n=null),r||l===null?V(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):l.mustUseProperty?e[l.propertyName]=n===null?l.type===3?!1:"":n:(t=l.attributeName,r=l.attributeNamespace,n===null?e.removeAttribute(t):(l=l.type,n=l===3||l===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var se=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ke=Symbol.for("react.element"),ze=Symbol.for("react.portal"),T=Symbol.for("react.fragment"),re=Symbol.for("react.strict_mode"),Se=Symbol.for("react.profiler"),ce=Symbol.for("react.provider"),_e=Symbol.for("react.context"),Ve=Symbol.for("react.forward_ref"),Ie=Symbol.for("react.suspense"),Ue=Symbol.for("react.suspense_list"),be=Symbol.for("react.memo"),nt=Symbol.for("react.lazy"),Oe=Symbol.for("react.offscreen"),J=Symbol.iterator;function oe(e){return e===null||typeof e!="object"?null:(e=J&&e[J]||e["@@iterator"],typeof e=="function"?e:null)}var K=Object.assign,w;function M(e){if(w===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);w=t&&t[1]||""}return`
`+w+e}var he=!1;function ve(e,t){if(!e||he)return"";he=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(D){var r=D}Reflect.construct(e,[],t)}else{try{t.call()}catch(D){r=D}e.call(t.prototype)}else{try{throw Error()}catch(D){r=D}e()}}catch(D){if(D&&r&&typeof D.stack=="string"){for(var l=D.stack.split(`
`),i=r.stack.split(`
`),u=l.length-1,p=i.length-1;1<=u&&0<=p&&l[u]!==i[p];)p--;for(;1<=u&&0<=p;u--,p--)if(l[u]!==i[p]){if(u!==1||p!==1)do if(u--,p--,0>p||l[u]!==i[p]){var y=`
`+l[u].replace(" at new "," at ");return e.displayName&&y.includes("<anonymous>")&&(y=y.replace("<anonymous>",e.displayName)),y}while(1<=u&&0<=p);break}}}finally{he=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?M(e):""}function pe(e){switch(e.tag){case 5:return M(e.type);case 16:return M("Lazy");case 13:return M("Suspense");case 19:return M("SuspenseList");case 0:case 2:case 15:return e=ve(e.type,!1),e;case 11:return e=ve(e.type.render,!1),e;case 1:return e=ve(e.type,!0),e;default:return""}}function ge(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case T:return"Fragment";case ze:return"Portal";case Se:return"Profiler";case re:return"StrictMode";case Ie:return"Suspense";case Ue:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case _e:return(e.displayName||"Context")+".Consumer";case ce:return(e._context.displayName||"Context")+".Provider";case Ve:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case be:return t=e.displayName||null,t!==null?t:ge(e.type)||"Memo";case nt:t=e._payload,e=e._init;try{return ge(e(t))}catch{}}return null}function Ee(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ge(t);case 8:return t===re?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Pe(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Be(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function gt(e){var t=Be(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(u){r=""+u,i.call(this,u)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(u){r=""+u},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function kr(e){e._valueTracker||(e._valueTracker=gt(e))}function it(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=Be(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Bt(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Sr(e,t){var n=t.checked;return K({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function ro(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=Pe(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function qt(e,t){t=t.checked,t!=null&&fe(e,"checked",t,!1)}function nl(e,t){qt(e,t);var n=Pe(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?xr(e,t.type,n):t.hasOwnProperty("defaultValue")&&xr(e,t.type,Pe(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function lo(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function xr(e,t,n){(t!=="number"||Bt(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var $n=Array.isArray;function xn(e,t,n,r){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&r&&(e[n].defaultSelected=!0)}else{for(n=""+Pe(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,r&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function rl(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(s(91));return K({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function oo(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(s(92));if($n(n)){if(1<n.length)throw Error(s(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:Pe(n)}}function $t(e,t){var n=Pe(t.value),r=Pe(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function En(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function ll(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function bn(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?ll(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Dt,Mt=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,l){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,l)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Dt=Dt||document.createElement("div"),Dt.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Dt.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Pn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var bt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Di=["Webkit","ms","Moz","O"];Object.keys(bt).forEach(function(e){Di.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),bt[t]=bt[e]})});function Jt(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||bt.hasOwnProperty(e)&&bt[e]?(""+t).trim():t+"px"}function ol(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,l=Jt(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,l):e[n]=l}}var io=K({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Er(e,t){if(t){if(io[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(s(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(s(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(s(61))}if(t.style!=null&&typeof t.style!="object")throw Error(s(62))}}function il(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Pr=null;function Cn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Cr=null,en=null,tn=null;function ao(e){if(e=Rl(e)){if(typeof Cr!="function")throw Error(s(280));var t=e.stateNode;t&&(t=To(t),Cr(e.stateNode,e.type,t))}}function al(e){en?tn?tn.push(e):tn=[e]:en=e}function so(){if(en){var e=en,t=tn;if(tn=en=null,ao(e),t)for(e=0;e<t.length;e++)ao(t[e])}}function sl(e,t){return e(t)}function er(){}var Dn=!1;function uo(e,t,n){if(Dn)return e(t,n);Dn=!0;try{return sl(e,t,n)}finally{Dn=!1,(en!==null||tn!==null)&&(er(),so())}}function tr(e,t){var n=e.stateNode;if(n===null)return null;var r=To(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(s(231,t,typeof n));return n}var g=!1;if(m)try{var k={};Object.defineProperty(k,"passive",{get:function(){g=!0}}),window.addEventListener("test",k,k),window.removeEventListener("test",k,k)}catch{g=!1}function R(e,t,n,r,l,i,u,p,y){var D=Array.prototype.slice.call(arguments,3);try{t.apply(n,D)}catch(U){this.onError(U)}}var O=!1,W=null,le=!1,ue=null,q={onError:function(e){O=!0,W=e}};function b(e,t,n,r,l,i,u,p,y){O=!1,W=null,R.apply(q,arguments)}function X(e,t,n,r,l,i,u,p,y){if(b.apply(this,arguments),O){if(O){var D=W;O=!1,W=null}else throw Error(s(198));le||(le=!0,ue=D)}}function G(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function me(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function we(e){if(G(e)!==e)throw Error(s(188))}function rt(e){var t=e.alternate;if(!t){if(t=G(e),t===null)throw Error(s(188));return t!==e?null:e}for(var n=e,r=t;;){var l=n.return;if(l===null)break;var i=l.alternate;if(i===null){if(r=l.return,r!==null){n=r;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===n)return we(l),e;if(i===r)return we(l),t;i=i.sibling}throw Error(s(188))}if(n.return!==r.return)n=l,r=i;else{for(var u=!1,p=l.child;p;){if(p===n){u=!0,n=l,r=i;break}if(p===r){u=!0,r=l,n=i;break}p=p.sibling}if(!u){for(p=i.child;p;){if(p===n){u=!0,n=i,r=l;break}if(p===r){u=!0,r=i,n=l;break}p=p.sibling}if(!u)throw Error(s(189))}}if(n.alternate!==r)throw Error(s(190))}if(n.tag!==3)throw Error(s(188));return n.stateNode.current===n?e:t}function Le(e){return e=rt(e),e!==null?Ce(e):null}function Ce(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Ce(e);if(t!==null)return t;e=e.sibling}return null}var He=a.unstable_scheduleCallback,sn=a.unstable_cancelCallback,nr=a.unstable_shouldYield,Ht=a.unstable_requestPaint,Re=a.unstable_now,ul=a.unstable_getCurrentPriorityLevel,un=a.unstable_ImmediatePriority,nn=a.unstable_UserBlockingPriority,cn=a.unstable_NormalPriority,Dr=a.unstable_LowPriority,xe=a.unstable_IdlePriority,Fe=null,ct=null;function rr(e){if(ct&&typeof ct.onCommitFiberRoot=="function")try{ct.onCommitFiberRoot(Fe,e,void 0,(e.current.flags&128)===128)}catch{}}var Ae=Math.clz32?Math.clz32:Ri,Rn=Math.log,co=Math.LN2;function Ri(e){return e>>>=0,e===0?32:31-(Rn(e)/co|0)|0}var fo=64,ho=4194304;function cl(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function po(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,l=e.suspendedLanes,i=e.pingedLanes,u=n&268435455;if(u!==0){var p=u&~l;p!==0?r=cl(p):(i&=u,i!==0&&(r=cl(i)))}else u=n&~l,u!==0?r=cl(u):i!==0&&(r=cl(i));if(r===0)return 0;if(t!==0&&t!==r&&(t&l)===0&&(l=r&-r,i=t&-t,l>=i||l===16&&(i&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Ae(t),l=1<<n,r|=e[n],t&=~l;return r}function kd(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Sd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,i=e.pendingLanes;0<i;){var u=31-Ae(i),p=1<<u,y=l[u];y===-1?((p&n)===0||(p&r)!==0)&&(l[u]=kd(p,t)):y<=t&&(e.expiredLanes|=p),i&=~p}}function Ai(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Fs(){var e=fo;return fo<<=1,(fo&4194240)===0&&(fo=64),e}function Ti(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function fl(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Ae(t),e[t]=n}function xd(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var l=31-Ae(n),i=1<<l;t[l]=0,r[l]=-1,e[l]=-1,n&=~i}}function Vi(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Ae(n),l=1<<r;l&t|e[r]&t&&(e[r]|=t),n&=~l}}var je=0;function _s(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Us,Li,Bs,Js,Hs,ji=!1,mo=[],An=null,Tn=null,Vn=null,dl=new Map,hl=new Map,Ln=[],Ed="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ws(e,t){switch(e){case"focusin":case"focusout":An=null;break;case"dragenter":case"dragleave":Tn=null;break;case"mouseover":case"mouseout":Vn=null;break;case"pointerover":case"pointerout":dl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":hl.delete(t.pointerId)}}function pl(e,t,n,r,l,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[l]},t!==null&&(t=Rl(t),t!==null&&Li(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function Pd(e,t,n,r,l){switch(t){case"focusin":return An=pl(An,e,t,n,r,l),!0;case"dragenter":return Tn=pl(Tn,e,t,n,r,l),!0;case"mouseover":return Vn=pl(Vn,e,t,n,r,l),!0;case"pointerover":var i=l.pointerId;return dl.set(i,pl(dl.get(i)||null,e,t,n,r,l)),!0;case"gotpointercapture":return i=l.pointerId,hl.set(i,pl(hl.get(i)||null,e,t,n,r,l)),!0}return!1}function Qs(e){var t=lr(e.target);if(t!==null){var n=G(t);if(n!==null){if(t=n.tag,t===13){if(t=me(n),t!==null){e.blockedOn=t,Hs(e.priority,function(){Bs(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function vo(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=zi(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Pr=r,n.target.dispatchEvent(r),Pr=null}else return t=Rl(n),t!==null&&Li(t),e.blockedOn=n,!1;t.shift()}return!0}function Ks(e,t,n){vo(e)&&n.delete(t)}function Cd(){ji=!1,An!==null&&vo(An)&&(An=null),Tn!==null&&vo(Tn)&&(Tn=null),Vn!==null&&vo(Vn)&&(Vn=null),dl.forEach(Ks),hl.forEach(Ks)}function ml(e,t){e.blockedOn===t&&(e.blockedOn=null,ji||(ji=!0,a.unstable_scheduleCallback(a.unstable_NormalPriority,Cd)))}function vl(e){function t(l){return ml(l,e)}if(0<mo.length){ml(mo[0],e);for(var n=1;n<mo.length;n++){var r=mo[n];r.blockedOn===e&&(r.blockedOn=null)}}for(An!==null&&ml(An,e),Tn!==null&&ml(Tn,e),Vn!==null&&ml(Vn,e),dl.forEach(t),hl.forEach(t),n=0;n<Ln.length;n++)r=Ln[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<Ln.length&&(n=Ln[0],n.blockedOn===null);)Qs(n),n.blockedOn===null&&Ln.shift()}var Rr=se.ReactCurrentBatchConfig,go=!0;function Dd(e,t,n,r){var l=je,i=Rr.transition;Rr.transition=null;try{je=1,Mi(e,t,n,r)}finally{je=l,Rr.transition=i}}function Rd(e,t,n,r){var l=je,i=Rr.transition;Rr.transition=null;try{je=4,Mi(e,t,n,r)}finally{je=l,Rr.transition=i}}function Mi(e,t,n,r){if(go){var l=zi(e,t,n,r);if(l===null)$i(e,t,r,yo,n),Ws(e,r);else if(Pd(l,e,t,n,r))r.stopPropagation();else if(Ws(e,r),t&4&&-1<Ed.indexOf(e)){for(;l!==null;){var i=Rl(l);if(i!==null&&Us(i),i=zi(e,t,n,r),i===null&&$i(e,t,r,yo,n),i===l)break;l=i}l!==null&&r.stopPropagation()}else $i(e,t,r,null,n)}}var yo=null;function zi(e,t,n,r){if(yo=null,e=Cn(r),e=lr(e),e!==null)if(t=G(e),t===null)e=null;else if(n=t.tag,n===13){if(e=me(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return yo=e,null}function Ys(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ul()){case un:return 1;case nn:return 4;case cn:case Dr:return 16;case xe:return 536870912;default:return 16}default:return 16}}var jn=null,Ii=null,No=null;function Xs(){if(No)return No;var e,t=Ii,n=t.length,r,l="value"in jn?jn.value:jn.textContent,i=l.length;for(e=0;e<n&&t[e]===l[e];e++);var u=n-e;for(r=1;r<=u&&t[n-r]===l[i-r];r++);return No=l.slice(e,1<r?1-r:void 0)}function wo(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ko(){return!0}function Zs(){return!1}function Rt(e){function t(n,r,l,i,u){this._reactName=n,this._targetInst=l,this.type=r,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var p in e)e.hasOwnProperty(p)&&(n=e[p],this[p]=n?n(i):i[p]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?ko:Zs,this.isPropagationStopped=Zs,this}return K(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ko)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ko)},persist:function(){},isPersistent:ko}),t}var Ar={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Oi=Rt(Ar),gl=K({},Ar,{view:0,detail:0}),Ad=Rt(gl),Fi,_i,yl,So=K({},gl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Bi,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==yl&&(yl&&e.type==="mousemove"?(Fi=e.screenX-yl.screenX,_i=e.screenY-yl.screenY):_i=Fi=0,yl=e),Fi)},movementY:function(e){return"movementY"in e?e.movementY:_i}}),Gs=Rt(So),Td=K({},So,{dataTransfer:0}),Vd=Rt(Td),Ld=K({},gl,{relatedTarget:0}),Ui=Rt(Ld),jd=K({},Ar,{animationName:0,elapsedTime:0,pseudoElement:0}),Md=Rt(jd),zd=K({},Ar,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Id=Rt(zd),Od=K({},Ar,{data:0}),qs=Rt(Od),Fd={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},_d={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ud={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Bd(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Ud[e])?!!t[e]:!1}function Bi(){return Bd}var Jd=K({},gl,{key:function(e){if(e.key){var t=Fd[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=wo(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?_d[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Bi,charCode:function(e){return e.type==="keypress"?wo(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?wo(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Hd=Rt(Jd),Wd=K({},So,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),$s=Rt(Wd),Qd=K({},gl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Bi}),Kd=Rt(Qd),Yd=K({},Ar,{propertyName:0,elapsedTime:0,pseudoElement:0}),Xd=Rt(Yd),Zd=K({},So,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Gd=Rt(Zd),qd=[9,13,27,32],Ji=m&&"CompositionEvent"in window,Nl=null;m&&"documentMode"in document&&(Nl=document.documentMode);var $d=m&&"TextEvent"in window&&!Nl,bs=m&&(!Ji||Nl&&8<Nl&&11>=Nl),eu=" ",tu=!1;function nu(e,t){switch(e){case"keyup":return qd.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ru(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Tr=!1;function bd(e,t){switch(e){case"compositionend":return ru(t);case"keypress":return t.which!==32?null:(tu=!0,eu);case"textInput":return e=t.data,e===eu&&tu?null:e;default:return null}}function eh(e,t){if(Tr)return e==="compositionend"||!Ji&&nu(e,t)?(e=Xs(),No=Ii=jn=null,Tr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return bs&&t.locale!=="ko"?null:t.data;default:return null}}var th={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function lu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!th[e.type]:t==="textarea"}function ou(e,t,n,r){al(r),t=Do(t,"onChange"),0<t.length&&(n=new Oi("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var wl=null,kl=null;function nh(e){xu(e,0)}function xo(e){var t=zr(e);if(it(t))return e}function rh(e,t){if(e==="change")return t}var iu=!1;if(m){var Hi;if(m){var Wi="oninput"in document;if(!Wi){var au=document.createElement("div");au.setAttribute("oninput","return;"),Wi=typeof au.oninput=="function"}Hi=Wi}else Hi=!1;iu=Hi&&(!document.documentMode||9<document.documentMode)}function su(){wl&&(wl.detachEvent("onpropertychange",uu),kl=wl=null)}function uu(e){if(e.propertyName==="value"&&xo(kl)){var t=[];ou(t,kl,e,Cn(e)),uo(nh,t)}}function lh(e,t,n){e==="focusin"?(su(),wl=t,kl=n,wl.attachEvent("onpropertychange",uu)):e==="focusout"&&su()}function oh(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return xo(kl)}function ih(e,t){if(e==="click")return xo(t)}function ah(e,t){if(e==="input"||e==="change")return xo(t)}function sh(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Wt=typeof Object.is=="function"?Object.is:sh;function Sl(e,t){if(Wt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var l=n[r];if(!v.call(t,l)||!Wt(e[l],t[l]))return!1}return!0}function cu(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function fu(e,t){var n=cu(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=cu(n)}}function du(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?du(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function hu(){for(var e=window,t=Bt();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Bt(e.document)}return t}function Qi(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function uh(e){var t=hu(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&du(n.ownerDocument.documentElement,n)){if(r!==null&&Qi(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var l=n.textContent.length,i=Math.min(r.start,l);r=r.end===void 0?i:Math.min(r.end,l),!e.extend&&i>r&&(l=r,r=i,i=l),l=fu(n,i);var u=fu(n,r);l&&u&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==u.node||e.focusOffset!==u.offset)&&(t=t.createRange(),t.setStart(l.node,l.offset),e.removeAllRanges(),i>r?(e.addRange(t),e.extend(u.node,u.offset)):(t.setEnd(u.node,u.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var ch=m&&"documentMode"in document&&11>=document.documentMode,Vr=null,Ki=null,xl=null,Yi=!1;function pu(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Yi||Vr==null||Vr!==Bt(r)||(r=Vr,"selectionStart"in r&&Qi(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),xl&&Sl(xl,r)||(xl=r,r=Do(Ki,"onSelect"),0<r.length&&(t=new Oi("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Vr)))}function Eo(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Lr={animationend:Eo("Animation","AnimationEnd"),animationiteration:Eo("Animation","AnimationIteration"),animationstart:Eo("Animation","AnimationStart"),transitionend:Eo("Transition","TransitionEnd")},Xi={},mu={};m&&(mu=document.createElement("div").style,"AnimationEvent"in window||(delete Lr.animationend.animation,delete Lr.animationiteration.animation,delete Lr.animationstart.animation),"TransitionEvent"in window||delete Lr.transitionend.transition);function Po(e){if(Xi[e])return Xi[e];if(!Lr[e])return e;var t=Lr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in mu)return Xi[e]=t[n];return e}var vu=Po("animationend"),gu=Po("animationiteration"),yu=Po("animationstart"),Nu=Po("transitionend"),wu=new Map,ku="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Mn(e,t){wu.set(e,t),h(t,[e])}for(var Zi=0;Zi<ku.length;Zi++){var Gi=ku[Zi],fh=Gi.toLowerCase(),dh=Gi[0].toUpperCase()+Gi.slice(1);Mn(fh,"on"+dh)}Mn(vu,"onAnimationEnd"),Mn(gu,"onAnimationIteration"),Mn(yu,"onAnimationStart"),Mn("dblclick","onDoubleClick"),Mn("focusin","onFocus"),Mn("focusout","onBlur"),Mn(Nu,"onTransitionEnd"),d("onMouseEnter",["mouseout","mouseover"]),d("onMouseLeave",["mouseout","mouseover"]),d("onPointerEnter",["pointerout","pointerover"]),d("onPointerLeave",["pointerout","pointerover"]),h("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),h("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),h("onBeforeInput",["compositionend","keypress","textInput","paste"]),h("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),h("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),h("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var El="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),hh=new Set("cancel close invalid load scroll toggle".split(" ").concat(El));function Su(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,X(r,t,void 0,e),e.currentTarget=null}function xu(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],l=r.event;r=r.listeners;e:{var i=void 0;if(t)for(var u=r.length-1;0<=u;u--){var p=r[u],y=p.instance,D=p.currentTarget;if(p=p.listener,y!==i&&l.isPropagationStopped())break e;Su(l,p,D),i=y}else for(u=0;u<r.length;u++){if(p=r[u],y=p.instance,D=p.currentTarget,p=p.listener,y!==i&&l.isPropagationStopped())break e;Su(l,p,D),i=y}}}if(le)throw e=ue,le=!1,ue=null,e}function We(e,t){var n=t[la];n===void 0&&(n=t[la]=new Set);var r=e+"__bubble";n.has(r)||(Eu(t,e,2,!1),n.add(r))}function qi(e,t,n){var r=0;t&&(r|=4),Eu(n,e,r,t)}var Co="_reactListening"+Math.random().toString(36).slice(2);function Pl(e){if(!e[Co]){e[Co]=!0,c.forEach(function(n){n!=="selectionchange"&&(hh.has(n)||qi(n,!1,e),qi(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Co]||(t[Co]=!0,qi("selectionchange",!1,t))}}function Eu(e,t,n,r){switch(Ys(t)){case 1:var l=Dd;break;case 4:l=Rd;break;default:l=Mi}n=l.bind(null,t,n,e),l=void 0,!g||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),r?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function $i(e,t,n,r,l){var i=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var u=r.tag;if(u===3||u===4){var p=r.stateNode.containerInfo;if(p===l||p.nodeType===8&&p.parentNode===l)break;if(u===4)for(u=r.return;u!==null;){var y=u.tag;if((y===3||y===4)&&(y=u.stateNode.containerInfo,y===l||y.nodeType===8&&y.parentNode===l))return;u=u.return}for(;p!==null;){if(u=lr(p),u===null)return;if(y=u.tag,y===5||y===6){r=i=u;continue e}p=p.parentNode}}r=r.return}uo(function(){var D=i,U=Cn(n),B=[];e:{var F=wu.get(e);if(F!==void 0){var Y=Oi,$=e;switch(e){case"keypress":if(wo(n)===0)break e;case"keydown":case"keyup":Y=Hd;break;case"focusin":$="focus",Y=Ui;break;case"focusout":$="blur",Y=Ui;break;case"beforeblur":case"afterblur":Y=Ui;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Y=Gs;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Y=Vd;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Y=Kd;break;case vu:case gu:case yu:Y=Md;break;case Nu:Y=Xd;break;case"scroll":Y=Ad;break;case"wheel":Y=Gd;break;case"copy":case"cut":case"paste":Y=Id;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Y=$s}var ee=(t&4)!==0,qe=!ee&&e==="scroll",x=ee?F!==null?F+"Capture":null:F;ee=[];for(var N=D,P;N!==null;){P=N;var H=P.stateNode;if(P.tag===5&&H!==null&&(P=H,x!==null&&(H=tr(N,x),H!=null&&ee.push(Cl(N,H,P)))),qe)break;N=N.return}0<ee.length&&(F=new Y(F,$,null,n,U),B.push({event:F,listeners:ee}))}}if((t&7)===0){e:{if(F=e==="mouseover"||e==="pointerover",Y=e==="mouseout"||e==="pointerout",F&&n!==Pr&&($=n.relatedTarget||n.fromElement)&&(lr($)||$[fn]))break e;if((Y||F)&&(F=U.window===U?U:(F=U.ownerDocument)?F.defaultView||F.parentWindow:window,Y?($=n.relatedTarget||n.toElement,Y=D,$=$?lr($):null,$!==null&&(qe=G($),$!==qe||$.tag!==5&&$.tag!==6)&&($=null)):(Y=null,$=D),Y!==$)){if(ee=Gs,H="onMouseLeave",x="onMouseEnter",N="mouse",(e==="pointerout"||e==="pointerover")&&(ee=$s,H="onPointerLeave",x="onPointerEnter",N="pointer"),qe=Y==null?F:zr(Y),P=$==null?F:zr($),F=new ee(H,N+"leave",Y,n,U),F.target=qe,F.relatedTarget=P,H=null,lr(U)===D&&(ee=new ee(x,N+"enter",$,n,U),ee.target=P,ee.relatedTarget=qe,H=ee),qe=H,Y&&$)t:{for(ee=Y,x=$,N=0,P=ee;P;P=jr(P))N++;for(P=0,H=x;H;H=jr(H))P++;for(;0<N-P;)ee=jr(ee),N--;for(;0<P-N;)x=jr(x),P--;for(;N--;){if(ee===x||x!==null&&ee===x.alternate)break t;ee=jr(ee),x=jr(x)}ee=null}else ee=null;Y!==null&&Pu(B,F,Y,ee,!1),$!==null&&qe!==null&&Pu(B,qe,$,ee,!0)}}e:{if(F=D?zr(D):window,Y=F.nodeName&&F.nodeName.toLowerCase(),Y==="select"||Y==="input"&&F.type==="file")var ne=rh;else if(lu(F))if(iu)ne=ah;else{ne=oh;var ie=lh}else(Y=F.nodeName)&&Y.toLowerCase()==="input"&&(F.type==="checkbox"||F.type==="radio")&&(ne=ih);if(ne&&(ne=ne(e,D))){ou(B,ne,n,U);break e}ie&&ie(e,F,D),e==="focusout"&&(ie=F._wrapperState)&&ie.controlled&&F.type==="number"&&xr(F,"number",F.value)}switch(ie=D?zr(D):window,e){case"focusin":(lu(ie)||ie.contentEditable==="true")&&(Vr=ie,Ki=D,xl=null);break;case"focusout":xl=Ki=Vr=null;break;case"mousedown":Yi=!0;break;case"contextmenu":case"mouseup":case"dragend":Yi=!1,pu(B,n,U);break;case"selectionchange":if(ch)break;case"keydown":case"keyup":pu(B,n,U)}var ae;if(Ji)e:{switch(e){case"compositionstart":var de="onCompositionStart";break e;case"compositionend":de="onCompositionEnd";break e;case"compositionupdate":de="onCompositionUpdate";break e}de=void 0}else Tr?nu(e,n)&&(de="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(de="onCompositionStart");de&&(bs&&n.locale!=="ko"&&(Tr||de!=="onCompositionStart"?de==="onCompositionEnd"&&Tr&&(ae=Xs()):(jn=U,Ii="value"in jn?jn.value:jn.textContent,Tr=!0)),ie=Do(D,de),0<ie.length&&(de=new qs(de,e,null,n,U),B.push({event:de,listeners:ie}),ae?de.data=ae:(ae=ru(n),ae!==null&&(de.data=ae)))),(ae=$d?bd(e,n):eh(e,n))&&(D=Do(D,"onBeforeInput"),0<D.length&&(U=new qs("onBeforeInput","beforeinput",null,n,U),B.push({event:U,listeners:D}),U.data=ae))}xu(B,t)})}function Cl(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Do(e,t){for(var n=t+"Capture",r=[];e!==null;){var l=e,i=l.stateNode;l.tag===5&&i!==null&&(l=i,i=tr(e,n),i!=null&&r.unshift(Cl(e,i,l)),i=tr(e,t),i!=null&&r.push(Cl(e,i,l))),e=e.return}return r}function jr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Pu(e,t,n,r,l){for(var i=t._reactName,u=[];n!==null&&n!==r;){var p=n,y=p.alternate,D=p.stateNode;if(y!==null&&y===r)break;p.tag===5&&D!==null&&(p=D,l?(y=tr(n,i),y!=null&&u.unshift(Cl(n,y,p))):l||(y=tr(n,i),y!=null&&u.push(Cl(n,y,p)))),n=n.return}u.length!==0&&e.push({event:t,listeners:u})}var ph=/\r\n?/g,mh=/\u0000|\uFFFD/g;function Cu(e){return(typeof e=="string"?e:""+e).replace(ph,`
`).replace(mh,"")}function Ro(e,t,n){if(t=Cu(t),Cu(e)!==t&&n)throw Error(s(425))}function Ao(){}var bi=null,ea=null;function ta(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var na=typeof setTimeout=="function"?setTimeout:void 0,vh=typeof clearTimeout=="function"?clearTimeout:void 0,Du=typeof Promise=="function"?Promise:void 0,gh=typeof queueMicrotask=="function"?queueMicrotask:typeof Du<"u"?function(e){return Du.resolve(null).then(e).catch(yh)}:na;function yh(e){setTimeout(function(){throw e})}function ra(e,t){var n=t,r=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(r===0){e.removeChild(l),vl(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=l}while(n);vl(t)}function zn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Ru(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Mr=Math.random().toString(36).slice(2),rn="__reactFiber$"+Mr,Dl="__reactProps$"+Mr,fn="__reactContainer$"+Mr,la="__reactEvents$"+Mr,Nh="__reactListeners$"+Mr,wh="__reactHandles$"+Mr;function lr(e){var t=e[rn];if(t)return t;for(var n=e.parentNode;n;){if(t=n[fn]||n[rn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Ru(e);e!==null;){if(n=e[rn])return n;e=Ru(e)}return t}e=n,n=e.parentNode}return null}function Rl(e){return e=e[rn]||e[fn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function zr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(s(33))}function To(e){return e[Dl]||null}var oa=[],Ir=-1;function In(e){return{current:e}}function Qe(e){0>Ir||(e.current=oa[Ir],oa[Ir]=null,Ir--)}function Je(e,t){Ir++,oa[Ir]=e.current,e.current=t}var On={},ht=In(On),wt=In(!1),or=On;function Or(e,t){var n=e.type.contextTypes;if(!n)return On;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var l={},i;for(i in n)l[i]=t[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=l),l}function kt(e){return e=e.childContextTypes,e!=null}function Vo(){Qe(wt),Qe(ht)}function Au(e,t,n){if(ht.current!==On)throw Error(s(168));Je(ht,t),Je(wt,n)}function Tu(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var l in r)if(!(l in t))throw Error(s(108,Ee(e)||"Unknown",l));return K({},n,r)}function Lo(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||On,or=ht.current,Je(ht,e),Je(wt,wt.current),!0}function Vu(e,t,n){var r=e.stateNode;if(!r)throw Error(s(169));n?(e=Tu(e,t,or),r.__reactInternalMemoizedMergedChildContext=e,Qe(wt),Qe(ht),Je(ht,e)):Qe(wt),Je(wt,n)}var dn=null,jo=!1,ia=!1;function Lu(e){dn===null?dn=[e]:dn.push(e)}function kh(e){jo=!0,Lu(e)}function Fn(){if(!ia&&dn!==null){ia=!0;var e=0,t=je;try{var n=dn;for(je=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}dn=null,jo=!1}catch(l){throw dn!==null&&(dn=dn.slice(e+1)),He(un,Fn),l}finally{je=t,ia=!1}}return null}var Fr=[],_r=0,Mo=null,zo=0,zt=[],It=0,ir=null,hn=1,pn="";function ar(e,t){Fr[_r++]=zo,Fr[_r++]=Mo,Mo=e,zo=t}function ju(e,t,n){zt[It++]=hn,zt[It++]=pn,zt[It++]=ir,ir=e;var r=hn;e=pn;var l=32-Ae(r)-1;r&=~(1<<l),n+=1;var i=32-Ae(t)+l;if(30<i){var u=l-l%5;i=(r&(1<<u)-1).toString(32),r>>=u,l-=u,hn=1<<32-Ae(t)+l|n<<l|r,pn=i+e}else hn=1<<i|n<<l|r,pn=e}function aa(e){e.return!==null&&(ar(e,1),ju(e,1,0))}function sa(e){for(;e===Mo;)Mo=Fr[--_r],Fr[_r]=null,zo=Fr[--_r],Fr[_r]=null;for(;e===ir;)ir=zt[--It],zt[It]=null,pn=zt[--It],zt[It]=null,hn=zt[--It],zt[It]=null}var At=null,Tt=null,Ke=!1,Qt=null;function Mu(e,t){var n=Ut(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function zu(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,At=e,Tt=zn(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,At=e,Tt=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=ir!==null?{id:hn,overflow:pn}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Ut(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,At=e,Tt=null,!0):!1;default:return!1}}function ua(e){return(e.mode&1)!==0&&(e.flags&128)===0}function ca(e){if(Ke){var t=Tt;if(t){var n=t;if(!zu(e,t)){if(ua(e))throw Error(s(418));t=zn(n.nextSibling);var r=At;t&&zu(e,t)?Mu(r,n):(e.flags=e.flags&-4097|2,Ke=!1,At=e)}}else{if(ua(e))throw Error(s(418));e.flags=e.flags&-4097|2,Ke=!1,At=e}}}function Iu(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;At=e}function Io(e){if(e!==At)return!1;if(!Ke)return Iu(e),Ke=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!ta(e.type,e.memoizedProps)),t&&(t=Tt)){if(ua(e))throw Ou(),Error(s(418));for(;t;)Mu(e,t),t=zn(t.nextSibling)}if(Iu(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){Tt=zn(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}Tt=null}}else Tt=At?zn(e.stateNode.nextSibling):null;return!0}function Ou(){for(var e=Tt;e;)e=zn(e.nextSibling)}function Ur(){Tt=At=null,Ke=!1}function fa(e){Qt===null?Qt=[e]:Qt.push(e)}var Sh=se.ReactCurrentBatchConfig;function Al(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(s(309));var r=n.stateNode}if(!r)throw Error(s(147,e));var l=r,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(u){var p=l.refs;u===null?delete p[i]:p[i]=u},t._stringRef=i,t)}if(typeof e!="string")throw Error(s(284));if(!n._owner)throw Error(s(290,e))}return e}function Oo(e,t){throw e=Object.prototype.toString.call(t),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Fu(e){var t=e._init;return t(e._payload)}function _u(e){function t(x,N){if(e){var P=x.deletions;P===null?(x.deletions=[N],x.flags|=16):P.push(N)}}function n(x,N){if(!e)return null;for(;N!==null;)t(x,N),N=N.sibling;return null}function r(x,N){for(x=new Map;N!==null;)N.key!==null?x.set(N.key,N):x.set(N.index,N),N=N.sibling;return x}function l(x,N){return x=Kn(x,N),x.index=0,x.sibling=null,x}function i(x,N,P){return x.index=P,e?(P=x.alternate,P!==null?(P=P.index,P<N?(x.flags|=2,N):P):(x.flags|=2,N)):(x.flags|=1048576,N)}function u(x){return e&&x.alternate===null&&(x.flags|=2),x}function p(x,N,P,H){return N===null||N.tag!==6?(N=ns(P,x.mode,H),N.return=x,N):(N=l(N,P),N.return=x,N)}function y(x,N,P,H){var ne=P.type;return ne===T?U(x,N,P.props.children,H,P.key):N!==null&&(N.elementType===ne||typeof ne=="object"&&ne!==null&&ne.$$typeof===nt&&Fu(ne)===N.type)?(H=l(N,P.props),H.ref=Al(x,N,P),H.return=x,H):(H=ai(P.type,P.key,P.props,null,x.mode,H),H.ref=Al(x,N,P),H.return=x,H)}function D(x,N,P,H){return N===null||N.tag!==4||N.stateNode.containerInfo!==P.containerInfo||N.stateNode.implementation!==P.implementation?(N=rs(P,x.mode,H),N.return=x,N):(N=l(N,P.children||[]),N.return=x,N)}function U(x,N,P,H,ne){return N===null||N.tag!==7?(N=mr(P,x.mode,H,ne),N.return=x,N):(N=l(N,P),N.return=x,N)}function B(x,N,P){if(typeof N=="string"&&N!==""||typeof N=="number")return N=ns(""+N,x.mode,P),N.return=x,N;if(typeof N=="object"&&N!==null){switch(N.$$typeof){case ke:return P=ai(N.type,N.key,N.props,null,x.mode,P),P.ref=Al(x,null,N),P.return=x,P;case ze:return N=rs(N,x.mode,P),N.return=x,N;case nt:var H=N._init;return B(x,H(N._payload),P)}if($n(N)||oe(N))return N=mr(N,x.mode,P,null),N.return=x,N;Oo(x,N)}return null}function F(x,N,P,H){var ne=N!==null?N.key:null;if(typeof P=="string"&&P!==""||typeof P=="number")return ne!==null?null:p(x,N,""+P,H);if(typeof P=="object"&&P!==null){switch(P.$$typeof){case ke:return P.key===ne?y(x,N,P,H):null;case ze:return P.key===ne?D(x,N,P,H):null;case nt:return ne=P._init,F(x,N,ne(P._payload),H)}if($n(P)||oe(P))return ne!==null?null:U(x,N,P,H,null);Oo(x,P)}return null}function Y(x,N,P,H,ne){if(typeof H=="string"&&H!==""||typeof H=="number")return x=x.get(P)||null,p(N,x,""+H,ne);if(typeof H=="object"&&H!==null){switch(H.$$typeof){case ke:return x=x.get(H.key===null?P:H.key)||null,y(N,x,H,ne);case ze:return x=x.get(H.key===null?P:H.key)||null,D(N,x,H,ne);case nt:var ie=H._init;return Y(x,N,P,ie(H._payload),ne)}if($n(H)||oe(H))return x=x.get(P)||null,U(N,x,H,ne,null);Oo(N,H)}return null}function $(x,N,P,H){for(var ne=null,ie=null,ae=N,de=N=0,ut=null;ae!==null&&de<P.length;de++){ae.index>de?(ut=ae,ae=null):ut=ae.sibling;var Te=F(x,ae,P[de],H);if(Te===null){ae===null&&(ae=ut);break}e&&ae&&Te.alternate===null&&t(x,ae),N=i(Te,N,de),ie===null?ne=Te:ie.sibling=Te,ie=Te,ae=ut}if(de===P.length)return n(x,ae),Ke&&ar(x,de),ne;if(ae===null){for(;de<P.length;de++)ae=B(x,P[de],H),ae!==null&&(N=i(ae,N,de),ie===null?ne=ae:ie.sibling=ae,ie=ae);return Ke&&ar(x,de),ne}for(ae=r(x,ae);de<P.length;de++)ut=Y(ae,x,de,P[de],H),ut!==null&&(e&&ut.alternate!==null&&ae.delete(ut.key===null?de:ut.key),N=i(ut,N,de),ie===null?ne=ut:ie.sibling=ut,ie=ut);return e&&ae.forEach(function(Yn){return t(x,Yn)}),Ke&&ar(x,de),ne}function ee(x,N,P,H){var ne=oe(P);if(typeof ne!="function")throw Error(s(150));if(P=ne.call(P),P==null)throw Error(s(151));for(var ie=ne=null,ae=N,de=N=0,ut=null,Te=P.next();ae!==null&&!Te.done;de++,Te=P.next()){ae.index>de?(ut=ae,ae=null):ut=ae.sibling;var Yn=F(x,ae,Te.value,H);if(Yn===null){ae===null&&(ae=ut);break}e&&ae&&Yn.alternate===null&&t(x,ae),N=i(Yn,N,de),ie===null?ne=Yn:ie.sibling=Yn,ie=Yn,ae=ut}if(Te.done)return n(x,ae),Ke&&ar(x,de),ne;if(ae===null){for(;!Te.done;de++,Te=P.next())Te=B(x,Te.value,H),Te!==null&&(N=i(Te,N,de),ie===null?ne=Te:ie.sibling=Te,ie=Te);return Ke&&ar(x,de),ne}for(ae=r(x,ae);!Te.done;de++,Te=P.next())Te=Y(ae,x,de,Te.value,H),Te!==null&&(e&&Te.alternate!==null&&ae.delete(Te.key===null?de:Te.key),N=i(Te,N,de),ie===null?ne=Te:ie.sibling=Te,ie=Te);return e&&ae.forEach(function(tp){return t(x,tp)}),Ke&&ar(x,de),ne}function qe(x,N,P,H){if(typeof P=="object"&&P!==null&&P.type===T&&P.key===null&&(P=P.props.children),typeof P=="object"&&P!==null){switch(P.$$typeof){case ke:e:{for(var ne=P.key,ie=N;ie!==null;){if(ie.key===ne){if(ne=P.type,ne===T){if(ie.tag===7){n(x,ie.sibling),N=l(ie,P.props.children),N.return=x,x=N;break e}}else if(ie.elementType===ne||typeof ne=="object"&&ne!==null&&ne.$$typeof===nt&&Fu(ne)===ie.type){n(x,ie.sibling),N=l(ie,P.props),N.ref=Al(x,ie,P),N.return=x,x=N;break e}n(x,ie);break}else t(x,ie);ie=ie.sibling}P.type===T?(N=mr(P.props.children,x.mode,H,P.key),N.return=x,x=N):(H=ai(P.type,P.key,P.props,null,x.mode,H),H.ref=Al(x,N,P),H.return=x,x=H)}return u(x);case ze:e:{for(ie=P.key;N!==null;){if(N.key===ie)if(N.tag===4&&N.stateNode.containerInfo===P.containerInfo&&N.stateNode.implementation===P.implementation){n(x,N.sibling),N=l(N,P.children||[]),N.return=x,x=N;break e}else{n(x,N);break}else t(x,N);N=N.sibling}N=rs(P,x.mode,H),N.return=x,x=N}return u(x);case nt:return ie=P._init,qe(x,N,ie(P._payload),H)}if($n(P))return $(x,N,P,H);if(oe(P))return ee(x,N,P,H);Oo(x,P)}return typeof P=="string"&&P!==""||typeof P=="number"?(P=""+P,N!==null&&N.tag===6?(n(x,N.sibling),N=l(N,P),N.return=x,x=N):(n(x,N),N=ns(P,x.mode,H),N.return=x,x=N),u(x)):n(x,N)}return qe}var Br=_u(!0),Uu=_u(!1),Fo=In(null),_o=null,Jr=null,da=null;function ha(){da=Jr=_o=null}function pa(e){var t=Fo.current;Qe(Fo),e._currentValue=t}function ma(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Hr(e,t){_o=e,da=Jr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(St=!0),e.firstContext=null)}function Ot(e){var t=e._currentValue;if(da!==e)if(e={context:e,memoizedValue:t,next:null},Jr===null){if(_o===null)throw Error(s(308));Jr=e,_o.dependencies={lanes:0,firstContext:e}}else Jr=Jr.next=e;return t}var sr=null;function va(e){sr===null?sr=[e]:sr.push(e)}function Bu(e,t,n,r){var l=t.interleaved;return l===null?(n.next=n,va(t)):(n.next=l.next,l.next=n),t.interleaved=n,mn(e,r)}function mn(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var _n=!1;function ga(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Ju(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function vn(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Un(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(De&2)!==0){var l=r.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),r.pending=t,mn(e,n)}return l=r.interleaved,l===null?(t.next=t,va(r)):(t.next=l.next,l.next=t),r.interleaved=t,mn(e,n)}function Uo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Vi(e,n)}}function Hu(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var l=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var u={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?l=i=u:i=i.next=u,n=n.next}while(n!==null);i===null?l=i=t:i=i.next=t}else l=i=t;n={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Bo(e,t,n,r){var l=e.updateQueue;_n=!1;var i=l.firstBaseUpdate,u=l.lastBaseUpdate,p=l.shared.pending;if(p!==null){l.shared.pending=null;var y=p,D=y.next;y.next=null,u===null?i=D:u.next=D,u=y;var U=e.alternate;U!==null&&(U=U.updateQueue,p=U.lastBaseUpdate,p!==u&&(p===null?U.firstBaseUpdate=D:p.next=D,U.lastBaseUpdate=y))}if(i!==null){var B=l.baseState;u=0,U=D=y=null,p=i;do{var F=p.lane,Y=p.eventTime;if((r&F)===F){U!==null&&(U=U.next={eventTime:Y,lane:0,tag:p.tag,payload:p.payload,callback:p.callback,next:null});e:{var $=e,ee=p;switch(F=t,Y=n,ee.tag){case 1:if($=ee.payload,typeof $=="function"){B=$.call(Y,B,F);break e}B=$;break e;case 3:$.flags=$.flags&-65537|128;case 0:if($=ee.payload,F=typeof $=="function"?$.call(Y,B,F):$,F==null)break e;B=K({},B,F);break e;case 2:_n=!0}}p.callback!==null&&p.lane!==0&&(e.flags|=64,F=l.effects,F===null?l.effects=[p]:F.push(p))}else Y={eventTime:Y,lane:F,tag:p.tag,payload:p.payload,callback:p.callback,next:null},U===null?(D=U=Y,y=B):U=U.next=Y,u|=F;if(p=p.next,p===null){if(p=l.shared.pending,p===null)break;F=p,p=F.next,F.next=null,l.lastBaseUpdate=F,l.shared.pending=null}}while(!0);if(U===null&&(y=B),l.baseState=y,l.firstBaseUpdate=D,l.lastBaseUpdate=U,t=l.shared.interleaved,t!==null){l=t;do u|=l.lane,l=l.next;while(l!==t)}else i===null&&(l.shared.lanes=0);fr|=u,e.lanes=u,e.memoizedState=B}}function Wu(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],l=r.callback;if(l!==null){if(r.callback=null,r=n,typeof l!="function")throw Error(s(191,l));l.call(r)}}}var Tl={},ln=In(Tl),Vl=In(Tl),Ll=In(Tl);function ur(e){if(e===Tl)throw Error(s(174));return e}function ya(e,t){switch(Je(Ll,t),Je(Vl,e),Je(ln,Tl),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:bn(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=bn(t,e)}Qe(ln),Je(ln,t)}function Wr(){Qe(ln),Qe(Vl),Qe(Ll)}function Qu(e){ur(Ll.current);var t=ur(ln.current),n=bn(t,e.type);t!==n&&(Je(Vl,e),Je(ln,n))}function Na(e){Vl.current===e&&(Qe(ln),Qe(Vl))}var Xe=In(0);function Jo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var wa=[];function ka(){for(var e=0;e<wa.length;e++)wa[e]._workInProgressVersionPrimary=null;wa.length=0}var Ho=se.ReactCurrentDispatcher,Sa=se.ReactCurrentBatchConfig,cr=0,Ze=null,lt=null,at=null,Wo=!1,jl=!1,Ml=0,xh=0;function pt(){throw Error(s(321))}function xa(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Wt(e[n],t[n]))return!1;return!0}function Ea(e,t,n,r,l,i){if(cr=i,Ze=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Ho.current=e===null||e.memoizedState===null?Dh:Rh,e=n(r,l),jl){i=0;do{if(jl=!1,Ml=0,25<=i)throw Error(s(301));i+=1,at=lt=null,t.updateQueue=null,Ho.current=Ah,e=n(r,l)}while(jl)}if(Ho.current=Yo,t=lt!==null&&lt.next!==null,cr=0,at=lt=Ze=null,Wo=!1,t)throw Error(s(300));return e}function Pa(){var e=Ml!==0;return Ml=0,e}function on(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return at===null?Ze.memoizedState=at=e:at=at.next=e,at}function Ft(){if(lt===null){var e=Ze.alternate;e=e!==null?e.memoizedState:null}else e=lt.next;var t=at===null?Ze.memoizedState:at.next;if(t!==null)at=t,lt=e;else{if(e===null)throw Error(s(310));lt=e,e={memoizedState:lt.memoizedState,baseState:lt.baseState,baseQueue:lt.baseQueue,queue:lt.queue,next:null},at===null?Ze.memoizedState=at=e:at=at.next=e}return at}function zl(e,t){return typeof t=="function"?t(e):t}function Ca(e){var t=Ft(),n=t.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var r=lt,l=r.baseQueue,i=n.pending;if(i!==null){if(l!==null){var u=l.next;l.next=i.next,i.next=u}r.baseQueue=l=i,n.pending=null}if(l!==null){i=l.next,r=r.baseState;var p=u=null,y=null,D=i;do{var U=D.lane;if((cr&U)===U)y!==null&&(y=y.next={lane:0,action:D.action,hasEagerState:D.hasEagerState,eagerState:D.eagerState,next:null}),r=D.hasEagerState?D.eagerState:e(r,D.action);else{var B={lane:U,action:D.action,hasEagerState:D.hasEagerState,eagerState:D.eagerState,next:null};y===null?(p=y=B,u=r):y=y.next=B,Ze.lanes|=U,fr|=U}D=D.next}while(D!==null&&D!==i);y===null?u=r:y.next=p,Wt(r,t.memoizedState)||(St=!0),t.memoizedState=r,t.baseState=u,t.baseQueue=y,n.lastRenderedState=r}if(e=n.interleaved,e!==null){l=e;do i=l.lane,Ze.lanes|=i,fr|=i,l=l.next;while(l!==e)}else l===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Da(e){var t=Ft(),n=t.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var r=n.dispatch,l=n.pending,i=t.memoizedState;if(l!==null){n.pending=null;var u=l=l.next;do i=e(i,u.action),u=u.next;while(u!==l);Wt(i,t.memoizedState)||(St=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,r]}function Ku(){}function Yu(e,t){var n=Ze,r=Ft(),l=t(),i=!Wt(r.memoizedState,l);if(i&&(r.memoizedState=l,St=!0),r=r.queue,Ra(Gu.bind(null,n,r,e),[e]),r.getSnapshot!==t||i||at!==null&&at.memoizedState.tag&1){if(n.flags|=2048,Il(9,Zu.bind(null,n,r,l,t),void 0,null),st===null)throw Error(s(349));(cr&30)!==0||Xu(n,t,l)}return l}function Xu(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Ze.updateQueue,t===null?(t={lastEffect:null,stores:null},Ze.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Zu(e,t,n,r){t.value=n,t.getSnapshot=r,qu(t)&&$u(e)}function Gu(e,t,n){return n(function(){qu(t)&&$u(e)})}function qu(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Wt(e,n)}catch{return!0}}function $u(e){var t=mn(e,1);t!==null&&Zt(t,e,1,-1)}function bu(e){var t=on();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:zl,lastRenderedState:e},t.queue=e,e=e.dispatch=Ch.bind(null,Ze,e),[t.memoizedState,e]}function Il(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=Ze.updateQueue,t===null?(t={lastEffect:null,stores:null},Ze.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function ec(){return Ft().memoizedState}function Qo(e,t,n,r){var l=on();Ze.flags|=e,l.memoizedState=Il(1|t,n,void 0,r===void 0?null:r)}function Ko(e,t,n,r){var l=Ft();r=r===void 0?null:r;var i=void 0;if(lt!==null){var u=lt.memoizedState;if(i=u.destroy,r!==null&&xa(r,u.deps)){l.memoizedState=Il(t,n,i,r);return}}Ze.flags|=e,l.memoizedState=Il(1|t,n,i,r)}function tc(e,t){return Qo(8390656,8,e,t)}function Ra(e,t){return Ko(2048,8,e,t)}function nc(e,t){return Ko(4,2,e,t)}function rc(e,t){return Ko(4,4,e,t)}function lc(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function oc(e,t,n){return n=n!=null?n.concat([e]):null,Ko(4,4,lc.bind(null,t,e),n)}function Aa(){}function ic(e,t){var n=Ft();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&xa(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function ac(e,t){var n=Ft();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&xa(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function sc(e,t,n){return(cr&21)===0?(e.baseState&&(e.baseState=!1,St=!0),e.memoizedState=n):(Wt(n,t)||(n=Fs(),Ze.lanes|=n,fr|=n,e.baseState=!0),t)}function Eh(e,t){var n=je;je=n!==0&&4>n?n:4,e(!0);var r=Sa.transition;Sa.transition={};try{e(!1),t()}finally{je=n,Sa.transition=r}}function uc(){return Ft().memoizedState}function Ph(e,t,n){var r=Wn(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},cc(e))fc(t,n);else if(n=Bu(e,t,n,r),n!==null){var l=Nt();Zt(n,e,r,l),dc(n,t,r)}}function Ch(e,t,n){var r=Wn(e),l={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(cc(e))fc(t,l);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var u=t.lastRenderedState,p=i(u,n);if(l.hasEagerState=!0,l.eagerState=p,Wt(p,u)){var y=t.interleaved;y===null?(l.next=l,va(t)):(l.next=y.next,y.next=l),t.interleaved=l;return}}catch{}finally{}n=Bu(e,t,l,r),n!==null&&(l=Nt(),Zt(n,e,r,l),dc(n,t,r))}}function cc(e){var t=e.alternate;return e===Ze||t!==null&&t===Ze}function fc(e,t){jl=Wo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function dc(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Vi(e,n)}}var Yo={readContext:Ot,useCallback:pt,useContext:pt,useEffect:pt,useImperativeHandle:pt,useInsertionEffect:pt,useLayoutEffect:pt,useMemo:pt,useReducer:pt,useRef:pt,useState:pt,useDebugValue:pt,useDeferredValue:pt,useTransition:pt,useMutableSource:pt,useSyncExternalStore:pt,useId:pt,unstable_isNewReconciler:!1},Dh={readContext:Ot,useCallback:function(e,t){return on().memoizedState=[e,t===void 0?null:t],e},useContext:Ot,useEffect:tc,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Qo(4194308,4,lc.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Qo(4194308,4,e,t)},useInsertionEffect:function(e,t){return Qo(4,2,e,t)},useMemo:function(e,t){var n=on();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=on();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=Ph.bind(null,Ze,e),[r.memoizedState,e]},useRef:function(e){var t=on();return e={current:e},t.memoizedState=e},useState:bu,useDebugValue:Aa,useDeferredValue:function(e){return on().memoizedState=e},useTransition:function(){var e=bu(!1),t=e[0];return e=Eh.bind(null,e[1]),on().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=Ze,l=on();if(Ke){if(n===void 0)throw Error(s(407));n=n()}else{if(n=t(),st===null)throw Error(s(349));(cr&30)!==0||Xu(r,t,n)}l.memoizedState=n;var i={value:n,getSnapshot:t};return l.queue=i,tc(Gu.bind(null,r,i,e),[e]),r.flags|=2048,Il(9,Zu.bind(null,r,i,n,t),void 0,null),n},useId:function(){var e=on(),t=st.identifierPrefix;if(Ke){var n=pn,r=hn;n=(r&~(1<<32-Ae(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Ml++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=xh++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Rh={readContext:Ot,useCallback:ic,useContext:Ot,useEffect:Ra,useImperativeHandle:oc,useInsertionEffect:nc,useLayoutEffect:rc,useMemo:ac,useReducer:Ca,useRef:ec,useState:function(){return Ca(zl)},useDebugValue:Aa,useDeferredValue:function(e){var t=Ft();return sc(t,lt.memoizedState,e)},useTransition:function(){var e=Ca(zl)[0],t=Ft().memoizedState;return[e,t]},useMutableSource:Ku,useSyncExternalStore:Yu,useId:uc,unstable_isNewReconciler:!1},Ah={readContext:Ot,useCallback:ic,useContext:Ot,useEffect:Ra,useImperativeHandle:oc,useInsertionEffect:nc,useLayoutEffect:rc,useMemo:ac,useReducer:Da,useRef:ec,useState:function(){return Da(zl)},useDebugValue:Aa,useDeferredValue:function(e){var t=Ft();return lt===null?t.memoizedState=e:sc(t,lt.memoizedState,e)},useTransition:function(){var e=Da(zl)[0],t=Ft().memoizedState;return[e,t]},useMutableSource:Ku,useSyncExternalStore:Yu,useId:uc,unstable_isNewReconciler:!1};function Kt(e,t){if(e&&e.defaultProps){t=K({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Ta(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:K({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Xo={isMounted:function(e){return(e=e._reactInternals)?G(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Nt(),l=Wn(e),i=vn(r,l);i.payload=t,n!=null&&(i.callback=n),t=Un(e,i,l),t!==null&&(Zt(t,e,l,r),Uo(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Nt(),l=Wn(e),i=vn(r,l);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Un(e,i,l),t!==null&&(Zt(t,e,l,r),Uo(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Nt(),r=Wn(e),l=vn(n,r);l.tag=2,t!=null&&(l.callback=t),t=Un(e,l,r),t!==null&&(Zt(t,e,r,n),Uo(t,e,r))}};function hc(e,t,n,r,l,i,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,u):t.prototype&&t.prototype.isPureReactComponent?!Sl(n,r)||!Sl(l,i):!0}function pc(e,t,n){var r=!1,l=On,i=t.contextType;return typeof i=="object"&&i!==null?i=Ot(i):(l=kt(t)?or:ht.current,r=t.contextTypes,i=(r=r!=null)?Or(e,l):On),t=new t(n,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Xo,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=i),t}function mc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Xo.enqueueReplaceState(t,t.state,null)}function Va(e,t,n,r){var l=e.stateNode;l.props=n,l.state=e.memoizedState,l.refs={},ga(e);var i=t.contextType;typeof i=="object"&&i!==null?l.context=Ot(i):(i=kt(t)?or:ht.current,l.context=Or(e,i)),l.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(Ta(e,t,i,n),l.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(t=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),t!==l.state&&Xo.enqueueReplaceState(l,l.state,null),Bo(e,n,l,r),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function Qr(e,t){try{var n="",r=t;do n+=pe(r),r=r.return;while(r);var l=n}catch(i){l=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:l,digest:null}}function La(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function ja(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Th=typeof WeakMap=="function"?WeakMap:Map;function vc(e,t,n){n=vn(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){ti||(ti=!0,Xa=r),ja(e,t)},n}function gc(e,t,n){n=vn(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var l=t.value;n.payload=function(){return r(l)},n.callback=function(){ja(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){ja(e,t),typeof r!="function"&&(Jn===null?Jn=new Set([this]):Jn.add(this));var u=t.stack;this.componentDidCatch(t.value,{componentStack:u!==null?u:""})}),n}function yc(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Th;var l=new Set;r.set(t,l)}else l=r.get(t),l===void 0&&(l=new Set,r.set(t,l));l.has(n)||(l.add(n),e=Wh.bind(null,e,t,n),t.then(e,e))}function Nc(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function wc(e,t,n,r,l){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=vn(-1,1),t.tag=2,Un(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=l,e)}var Vh=se.ReactCurrentOwner,St=!1;function yt(e,t,n,r){t.child=e===null?Uu(t,null,n,r):Br(t,e.child,n,r)}function kc(e,t,n,r,l){n=n.render;var i=t.ref;return Hr(t,l),r=Ea(e,t,n,r,i,l),n=Pa(),e!==null&&!St?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,gn(e,t,l)):(Ke&&n&&aa(t),t.flags|=1,yt(e,t,r,l),t.child)}function Sc(e,t,n,r,l){if(e===null){var i=n.type;return typeof i=="function"&&!ts(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=i,xc(e,t,i,r,l)):(e=ai(n.type,null,r,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,(e.lanes&l)===0){var u=i.memoizedProps;if(n=n.compare,n=n!==null?n:Sl,n(u,r)&&e.ref===t.ref)return gn(e,t,l)}return t.flags|=1,e=Kn(i,r),e.ref=t.ref,e.return=t,t.child=e}function xc(e,t,n,r,l){if(e!==null){var i=e.memoizedProps;if(Sl(i,r)&&e.ref===t.ref)if(St=!1,t.pendingProps=r=i,(e.lanes&l)!==0)(e.flags&131072)!==0&&(St=!0);else return t.lanes=e.lanes,gn(e,t,l)}return Ma(e,t,n,r,l)}function Ec(e,t,n){var r=t.pendingProps,l=r.children,i=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},Je(Yr,Vt),Vt|=n;else{if((n&1073741824)===0)return e=i!==null?i.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,Je(Yr,Vt),Vt|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,Je(Yr,Vt),Vt|=r}else i!==null?(r=i.baseLanes|n,t.memoizedState=null):r=n,Je(Yr,Vt),Vt|=r;return yt(e,t,l,n),t.child}function Pc(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Ma(e,t,n,r,l){var i=kt(n)?or:ht.current;return i=Or(t,i),Hr(t,l),n=Ea(e,t,n,r,i,l),r=Pa(),e!==null&&!St?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,gn(e,t,l)):(Ke&&r&&aa(t),t.flags|=1,yt(e,t,n,l),t.child)}function Cc(e,t,n,r,l){if(kt(n)){var i=!0;Lo(t)}else i=!1;if(Hr(t,l),t.stateNode===null)Go(e,t),pc(t,n,r),Va(t,n,r,l),r=!0;else if(e===null){var u=t.stateNode,p=t.memoizedProps;u.props=p;var y=u.context,D=n.contextType;typeof D=="object"&&D!==null?D=Ot(D):(D=kt(n)?or:ht.current,D=Or(t,D));var U=n.getDerivedStateFromProps,B=typeof U=="function"||typeof u.getSnapshotBeforeUpdate=="function";B||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(p!==r||y!==D)&&mc(t,u,r,D),_n=!1;var F=t.memoizedState;u.state=F,Bo(t,r,u,l),y=t.memoizedState,p!==r||F!==y||wt.current||_n?(typeof U=="function"&&(Ta(t,n,U,r),y=t.memoizedState),(p=_n||hc(t,n,p,r,F,y,D))?(B||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(t.flags|=4194308)):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=y),u.props=r,u.state=y,u.context=D,r=p):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{u=t.stateNode,Ju(e,t),p=t.memoizedProps,D=t.type===t.elementType?p:Kt(t.type,p),u.props=D,B=t.pendingProps,F=u.context,y=n.contextType,typeof y=="object"&&y!==null?y=Ot(y):(y=kt(n)?or:ht.current,y=Or(t,y));var Y=n.getDerivedStateFromProps;(U=typeof Y=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(p!==B||F!==y)&&mc(t,u,r,y),_n=!1,F=t.memoizedState,u.state=F,Bo(t,r,u,l);var $=t.memoizedState;p!==B||F!==$||wt.current||_n?(typeof Y=="function"&&(Ta(t,n,Y,r),$=t.memoizedState),(D=_n||hc(t,n,D,r,F,$,y)||!1)?(U||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(r,$,y),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(r,$,y)),typeof u.componentDidUpdate=="function"&&(t.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof u.componentDidUpdate!="function"||p===e.memoizedProps&&F===e.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||p===e.memoizedProps&&F===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=$),u.props=r,u.state=$,u.context=y,r=D):(typeof u.componentDidUpdate!="function"||p===e.memoizedProps&&F===e.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||p===e.memoizedProps&&F===e.memoizedState||(t.flags|=1024),r=!1)}return za(e,t,n,r,i,l)}function za(e,t,n,r,l,i){Pc(e,t);var u=(t.flags&128)!==0;if(!r&&!u)return l&&Vu(t,n,!1),gn(e,t,i);r=t.stateNode,Vh.current=t;var p=u&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&u?(t.child=Br(t,e.child,null,i),t.child=Br(t,null,p,i)):yt(e,t,p,i),t.memoizedState=r.state,l&&Vu(t,n,!0),t.child}function Dc(e){var t=e.stateNode;t.pendingContext?Au(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Au(e,t.context,!1),ya(e,t.containerInfo)}function Rc(e,t,n,r,l){return Ur(),fa(l),t.flags|=256,yt(e,t,n,r),t.child}var Ia={dehydrated:null,treeContext:null,retryLane:0};function Oa(e){return{baseLanes:e,cachePool:null,transitions:null}}function Ac(e,t,n){var r=t.pendingProps,l=Xe.current,i=!1,u=(t.flags&128)!==0,p;if((p=u)||(p=e!==null&&e.memoizedState===null?!1:(l&2)!==0),p?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),Je(Xe,l&1),e===null)return ca(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(u=r.children,e=r.fallback,i?(r=t.mode,i=t.child,u={mode:"hidden",children:u},(r&1)===0&&i!==null?(i.childLanes=0,i.pendingProps=u):i=si(u,r,0,null),e=mr(e,r,n,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=Oa(n),t.memoizedState=Ia,e):Fa(t,u));if(l=e.memoizedState,l!==null&&(p=l.dehydrated,p!==null))return Lh(e,t,u,r,p,l,n);if(i){i=r.fallback,u=t.mode,l=e.child,p=l.sibling;var y={mode:"hidden",children:r.children};return(u&1)===0&&t.child!==l?(r=t.child,r.childLanes=0,r.pendingProps=y,t.deletions=null):(r=Kn(l,y),r.subtreeFlags=l.subtreeFlags&14680064),p!==null?i=Kn(p,i):(i=mr(i,u,n,null),i.flags|=2),i.return=t,r.return=t,r.sibling=i,t.child=r,r=i,i=t.child,u=e.child.memoizedState,u=u===null?Oa(n):{baseLanes:u.baseLanes|n,cachePool:null,transitions:u.transitions},i.memoizedState=u,i.childLanes=e.childLanes&~n,t.memoizedState=Ia,r}return i=e.child,e=i.sibling,r=Kn(i,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Fa(e,t){return t=si({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Zo(e,t,n,r){return r!==null&&fa(r),Br(t,e.child,null,n),e=Fa(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Lh(e,t,n,r,l,i,u){if(n)return t.flags&256?(t.flags&=-257,r=La(Error(s(422))),Zo(e,t,u,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=r.fallback,l=t.mode,r=si({mode:"visible",children:r.children},l,0,null),i=mr(i,l,u,null),i.flags|=2,r.return=t,i.return=t,r.sibling=i,t.child=r,(t.mode&1)!==0&&Br(t,e.child,null,u),t.child.memoizedState=Oa(u),t.memoizedState=Ia,i);if((t.mode&1)===0)return Zo(e,t,u,null);if(l.data==="$!"){if(r=l.nextSibling&&l.nextSibling.dataset,r)var p=r.dgst;return r=p,i=Error(s(419)),r=La(i,r,void 0),Zo(e,t,u,r)}if(p=(u&e.childLanes)!==0,St||p){if(r=st,r!==null){switch(u&-u){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=(l&(r.suspendedLanes|u))!==0?0:l,l!==0&&l!==i.retryLane&&(i.retryLane=l,mn(e,l),Zt(r,e,l,-1))}return es(),r=La(Error(s(421))),Zo(e,t,u,r)}return l.data==="$?"?(t.flags|=128,t.child=e.child,t=Qh.bind(null,e),l._reactRetry=t,null):(e=i.treeContext,Tt=zn(l.nextSibling),At=t,Ke=!0,Qt=null,e!==null&&(zt[It++]=hn,zt[It++]=pn,zt[It++]=ir,hn=e.id,pn=e.overflow,ir=t),t=Fa(t,r.children),t.flags|=4096,t)}function Tc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),ma(e.return,t,n)}function _a(e,t,n,r,l){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:l}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=l)}function Vc(e,t,n){var r=t.pendingProps,l=r.revealOrder,i=r.tail;if(yt(e,t,r.children,n),r=Xe.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Tc(e,n,t);else if(e.tag===19)Tc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(Je(Xe,r),(t.mode&1)===0)t.memoizedState=null;else switch(l){case"forwards":for(n=t.child,l=null;n!==null;)e=n.alternate,e!==null&&Jo(e)===null&&(l=n),n=n.sibling;n=l,n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),_a(t,!1,l,n,i);break;case"backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&Jo(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}_a(t,!0,n,null,i);break;case"together":_a(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Go(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function gn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),fr|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,n=Kn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Kn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function jh(e,t,n){switch(t.tag){case 3:Dc(t),Ur();break;case 5:Qu(t);break;case 1:kt(t.type)&&Lo(t);break;case 4:ya(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,l=t.memoizedProps.value;Je(Fo,r._currentValue),r._currentValue=l;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(Je(Xe,Xe.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?Ac(e,t,n):(Je(Xe,Xe.current&1),e=gn(e,t,n),e!==null?e.sibling:null);Je(Xe,Xe.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return Vc(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Je(Xe,Xe.current),r)break;return null;case 22:case 23:return t.lanes=0,Ec(e,t,n)}return gn(e,t,n)}var Lc,Ua,jc,Mc;Lc=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},Ua=function(){},jc=function(e,t,n,r){var l=e.memoizedProps;if(l!==r){e=t.stateNode,ur(ln.current);var i=null;switch(n){case"input":l=Sr(e,l),r=Sr(e,r),i=[];break;case"select":l=K({},l,{value:void 0}),r=K({},r,{value:void 0}),i=[];break;case"textarea":l=rl(e,l),r=rl(e,r),i=[];break;default:typeof l.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Ao)}Er(n,r);var u;n=null;for(D in l)if(!r.hasOwnProperty(D)&&l.hasOwnProperty(D)&&l[D]!=null)if(D==="style"){var p=l[D];for(u in p)p.hasOwnProperty(u)&&(n||(n={}),n[u]="")}else D!=="dangerouslySetInnerHTML"&&D!=="children"&&D!=="suppressContentEditableWarning"&&D!=="suppressHydrationWarning"&&D!=="autoFocus"&&(f.hasOwnProperty(D)?i||(i=[]):(i=i||[]).push(D,null));for(D in r){var y=r[D];if(p=l!=null?l[D]:void 0,r.hasOwnProperty(D)&&y!==p&&(y!=null||p!=null))if(D==="style")if(p){for(u in p)!p.hasOwnProperty(u)||y&&y.hasOwnProperty(u)||(n||(n={}),n[u]="");for(u in y)y.hasOwnProperty(u)&&p[u]!==y[u]&&(n||(n={}),n[u]=y[u])}else n||(i||(i=[]),i.push(D,n)),n=y;else D==="dangerouslySetInnerHTML"?(y=y?y.__html:void 0,p=p?p.__html:void 0,y!=null&&p!==y&&(i=i||[]).push(D,y)):D==="children"?typeof y!="string"&&typeof y!="number"||(i=i||[]).push(D,""+y):D!=="suppressContentEditableWarning"&&D!=="suppressHydrationWarning"&&(f.hasOwnProperty(D)?(y!=null&&D==="onScroll"&&We("scroll",e),i||p===y||(i=[])):(i=i||[]).push(D,y))}n&&(i=i||[]).push("style",n);var D=i;(t.updateQueue=D)&&(t.flags|=4)}},Mc=function(e,t,n,r){n!==r&&(t.flags|=4)};function Ol(e,t){if(!Ke)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function mt(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags&14680064,r|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Mh(e,t,n){var r=t.pendingProps;switch(sa(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return mt(t),null;case 1:return kt(t.type)&&Vo(),mt(t),null;case 3:return r=t.stateNode,Wr(),Qe(wt),Qe(ht),ka(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Io(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Qt!==null&&(qa(Qt),Qt=null))),Ua(e,t),mt(t),null;case 5:Na(t);var l=ur(Ll.current);if(n=t.type,e!==null&&t.stateNode!=null)jc(e,t,n,r,l),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(s(166));return mt(t),null}if(e=ur(ln.current),Io(t)){r=t.stateNode,n=t.type;var i=t.memoizedProps;switch(r[rn]=t,r[Dl]=i,e=(t.mode&1)!==0,n){case"dialog":We("cancel",r),We("close",r);break;case"iframe":case"object":case"embed":We("load",r);break;case"video":case"audio":for(l=0;l<El.length;l++)We(El[l],r);break;case"source":We("error",r);break;case"img":case"image":case"link":We("error",r),We("load",r);break;case"details":We("toggle",r);break;case"input":ro(r,i),We("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},We("invalid",r);break;case"textarea":oo(r,i),We("invalid",r)}Er(n,i),l=null;for(var u in i)if(i.hasOwnProperty(u)){var p=i[u];u==="children"?typeof p=="string"?r.textContent!==p&&(i.suppressHydrationWarning!==!0&&Ro(r.textContent,p,e),l=["children",p]):typeof p=="number"&&r.textContent!==""+p&&(i.suppressHydrationWarning!==!0&&Ro(r.textContent,p,e),l=["children",""+p]):f.hasOwnProperty(u)&&p!=null&&u==="onScroll"&&We("scroll",r)}switch(n){case"input":kr(r),lo(r,i,!0);break;case"textarea":kr(r),En(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=Ao)}r=l,t.updateQueue=r,r!==null&&(t.flags|=4)}else{u=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=ll(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=u.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=u.createElement(n,{is:r.is}):(e=u.createElement(n),n==="select"&&(u=e,r.multiple?u.multiple=!0:r.size&&(u.size=r.size))):e=u.createElementNS(e,n),e[rn]=t,e[Dl]=r,Lc(e,t,!1,!1),t.stateNode=e;e:{switch(u=il(n,r),n){case"dialog":We("cancel",e),We("close",e),l=r;break;case"iframe":case"object":case"embed":We("load",e),l=r;break;case"video":case"audio":for(l=0;l<El.length;l++)We(El[l],e);l=r;break;case"source":We("error",e),l=r;break;case"img":case"image":case"link":We("error",e),We("load",e),l=r;break;case"details":We("toggle",e),l=r;break;case"input":ro(e,r),l=Sr(e,r),We("invalid",e);break;case"option":l=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},l=K({},r,{value:void 0}),We("invalid",e);break;case"textarea":oo(e,r),l=rl(e,r),We("invalid",e);break;default:l=r}Er(n,l),p=l;for(i in p)if(p.hasOwnProperty(i)){var y=p[i];i==="style"?ol(e,y):i==="dangerouslySetInnerHTML"?(y=y?y.__html:void 0,y!=null&&Mt(e,y)):i==="children"?typeof y=="string"?(n!=="textarea"||y!=="")&&Pn(e,y):typeof y=="number"&&Pn(e,""+y):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(f.hasOwnProperty(i)?y!=null&&i==="onScroll"&&We("scroll",e):y!=null&&fe(e,i,y,u))}switch(n){case"input":kr(e),lo(e,r,!1);break;case"textarea":kr(e),En(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Pe(r.value));break;case"select":e.multiple=!!r.multiple,i=r.value,i!=null?xn(e,!!r.multiple,i,!1):r.defaultValue!=null&&xn(e,!!r.multiple,r.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=Ao)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return mt(t),null;case 6:if(e&&t.stateNode!=null)Mc(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(s(166));if(n=ur(Ll.current),ur(ln.current),Io(t)){if(r=t.stateNode,n=t.memoizedProps,r[rn]=t,(i=r.nodeValue!==n)&&(e=At,e!==null))switch(e.tag){case 3:Ro(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Ro(r.nodeValue,n,(e.mode&1)!==0)}i&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[rn]=t,t.stateNode=r}return mt(t),null;case 13:if(Qe(Xe),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(Ke&&Tt!==null&&(t.mode&1)!==0&&(t.flags&128)===0)Ou(),Ur(),t.flags|=98560,i=!1;else if(i=Io(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(s(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(s(317));i[rn]=t}else Ur(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;mt(t),i=!1}else Qt!==null&&(qa(Qt),Qt=null),i=!0;if(!i)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(Xe.current&1)!==0?ot===0&&(ot=3):es())),t.updateQueue!==null&&(t.flags|=4),mt(t),null);case 4:return Wr(),Ua(e,t),e===null&&Pl(t.stateNode.containerInfo),mt(t),null;case 10:return pa(t.type._context),mt(t),null;case 17:return kt(t.type)&&Vo(),mt(t),null;case 19:if(Qe(Xe),i=t.memoizedState,i===null)return mt(t),null;if(r=(t.flags&128)!==0,u=i.rendering,u===null)if(r)Ol(i,!1);else{if(ot!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(u=Jo(e),u!==null){for(t.flags|=128,Ol(i,!1),r=u.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)i=n,e=r,i.flags&=14680066,u=i.alternate,u===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=u.childLanes,i.lanes=u.lanes,i.child=u.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=u.memoizedProps,i.memoizedState=u.memoizedState,i.updateQueue=u.updateQueue,i.type=u.type,e=u.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return Je(Xe,Xe.current&1|2),t.child}e=e.sibling}i.tail!==null&&Re()>Xr&&(t.flags|=128,r=!0,Ol(i,!1),t.lanes=4194304)}else{if(!r)if(e=Jo(u),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Ol(i,!0),i.tail===null&&i.tailMode==="hidden"&&!u.alternate&&!Ke)return mt(t),null}else 2*Re()-i.renderingStartTime>Xr&&n!==1073741824&&(t.flags|=128,r=!0,Ol(i,!1),t.lanes=4194304);i.isBackwards?(u.sibling=t.child,t.child=u):(n=i.last,n!==null?n.sibling=u:t.child=u,i.last=u)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=Re(),t.sibling=null,n=Xe.current,Je(Xe,r?n&1|2:n&1),t):(mt(t),null);case 22:case 23:return ba(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(Vt&1073741824)!==0&&(mt(t),t.subtreeFlags&6&&(t.flags|=8192)):mt(t),null;case 24:return null;case 25:return null}throw Error(s(156,t.tag))}function zh(e,t){switch(sa(t),t.tag){case 1:return kt(t.type)&&Vo(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Wr(),Qe(wt),Qe(ht),ka(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Na(t),null;case 13:if(Qe(Xe),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));Ur()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Qe(Xe),null;case 4:return Wr(),null;case 10:return pa(t.type._context),null;case 22:case 23:return ba(),null;case 24:return null;default:return null}}var qo=!1,vt=!1,Ih=typeof WeakSet=="function"?WeakSet:Set,Z=null;function Kr(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){Ge(e,t,r)}else n.current=null}function Ba(e,t,n){try{n()}catch(r){Ge(e,t,r)}}var zc=!1;function Oh(e,t){if(bi=go,e=hu(),Qi(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var l=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var u=0,p=-1,y=-1,D=0,U=0,B=e,F=null;t:for(;;){for(var Y;B!==n||l!==0&&B.nodeType!==3||(p=u+l),B!==i||r!==0&&B.nodeType!==3||(y=u+r),B.nodeType===3&&(u+=B.nodeValue.length),(Y=B.firstChild)!==null;)F=B,B=Y;for(;;){if(B===e)break t;if(F===n&&++D===l&&(p=u),F===i&&++U===r&&(y=u),(Y=B.nextSibling)!==null)break;B=F,F=B.parentNode}B=Y}n=p===-1||y===-1?null:{start:p,end:y}}else n=null}n=n||{start:0,end:0}}else n=null;for(ea={focusedElem:e,selectionRange:n},go=!1,Z=t;Z!==null;)if(t=Z,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,Z=e;else for(;Z!==null;){t=Z;try{var $=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if($!==null){var ee=$.memoizedProps,qe=$.memoizedState,x=t.stateNode,N=x.getSnapshotBeforeUpdate(t.elementType===t.type?ee:Kt(t.type,ee),qe);x.__reactInternalSnapshotBeforeUpdate=N}break;case 3:var P=t.stateNode.containerInfo;P.nodeType===1?P.textContent="":P.nodeType===9&&P.documentElement&&P.removeChild(P.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(s(163))}}catch(H){Ge(t,t.return,H)}if(e=t.sibling,e!==null){e.return=t.return,Z=e;break}Z=t.return}return $=zc,zc=!1,$}function Fl(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&e)===e){var i=l.destroy;l.destroy=void 0,i!==void 0&&Ba(t,n,i)}l=l.next}while(l!==r)}}function $o(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Ja(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Ic(e){var t=e.alternate;t!==null&&(e.alternate=null,Ic(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[rn],delete t[Dl],delete t[la],delete t[Nh],delete t[wh])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Oc(e){return e.tag===5||e.tag===3||e.tag===4}function Fc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Oc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ha(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Ao));else if(r!==4&&(e=e.child,e!==null))for(Ha(e,t,n),e=e.sibling;e!==null;)Ha(e,t,n),e=e.sibling}function Wa(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Wa(e,t,n),e=e.sibling;e!==null;)Wa(e,t,n),e=e.sibling}var ft=null,Yt=!1;function Bn(e,t,n){for(n=n.child;n!==null;)_c(e,t,n),n=n.sibling}function _c(e,t,n){if(ct&&typeof ct.onCommitFiberUnmount=="function")try{ct.onCommitFiberUnmount(Fe,n)}catch{}switch(n.tag){case 5:vt||Kr(n,t);case 6:var r=ft,l=Yt;ft=null,Bn(e,t,n),ft=r,Yt=l,ft!==null&&(Yt?(e=ft,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):ft.removeChild(n.stateNode));break;case 18:ft!==null&&(Yt?(e=ft,n=n.stateNode,e.nodeType===8?ra(e.parentNode,n):e.nodeType===1&&ra(e,n),vl(e)):ra(ft,n.stateNode));break;case 4:r=ft,l=Yt,ft=n.stateNode.containerInfo,Yt=!0,Bn(e,t,n),ft=r,Yt=l;break;case 0:case 11:case 14:case 15:if(!vt&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){l=r=r.next;do{var i=l,u=i.destroy;i=i.tag,u!==void 0&&((i&2)!==0||(i&4)!==0)&&Ba(n,t,u),l=l.next}while(l!==r)}Bn(e,t,n);break;case 1:if(!vt&&(Kr(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(p){Ge(n,t,p)}Bn(e,t,n);break;case 21:Bn(e,t,n);break;case 22:n.mode&1?(vt=(r=vt)||n.memoizedState!==null,Bn(e,t,n),vt=r):Bn(e,t,n);break;default:Bn(e,t,n)}}function Uc(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Ih),t.forEach(function(r){var l=Kh.bind(null,e,r);n.has(r)||(n.add(r),r.then(l,l))})}}function Xt(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var l=n[r];try{var i=e,u=t,p=u;e:for(;p!==null;){switch(p.tag){case 5:ft=p.stateNode,Yt=!1;break e;case 3:ft=p.stateNode.containerInfo,Yt=!0;break e;case 4:ft=p.stateNode.containerInfo,Yt=!0;break e}p=p.return}if(ft===null)throw Error(s(160));_c(i,u,l),ft=null,Yt=!1;var y=l.alternate;y!==null&&(y.return=null),l.return=null}catch(D){Ge(l,t,D)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Bc(t,e),t=t.sibling}function Bc(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Xt(t,e),an(e),r&4){try{Fl(3,e,e.return),$o(3,e)}catch(ee){Ge(e,e.return,ee)}try{Fl(5,e,e.return)}catch(ee){Ge(e,e.return,ee)}}break;case 1:Xt(t,e),an(e),r&512&&n!==null&&Kr(n,n.return);break;case 5:if(Xt(t,e),an(e),r&512&&n!==null&&Kr(n,n.return),e.flags&32){var l=e.stateNode;try{Pn(l,"")}catch(ee){Ge(e,e.return,ee)}}if(r&4&&(l=e.stateNode,l!=null)){var i=e.memoizedProps,u=n!==null?n.memoizedProps:i,p=e.type,y=e.updateQueue;if(e.updateQueue=null,y!==null)try{p==="input"&&i.type==="radio"&&i.name!=null&&qt(l,i),il(p,u);var D=il(p,i);for(u=0;u<y.length;u+=2){var U=y[u],B=y[u+1];U==="style"?ol(l,B):U==="dangerouslySetInnerHTML"?Mt(l,B):U==="children"?Pn(l,B):fe(l,U,B,D)}switch(p){case"input":nl(l,i);break;case"textarea":$t(l,i);break;case"select":var F=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!i.multiple;var Y=i.value;Y!=null?xn(l,!!i.multiple,Y,!1):F!==!!i.multiple&&(i.defaultValue!=null?xn(l,!!i.multiple,i.defaultValue,!0):xn(l,!!i.multiple,i.multiple?[]:"",!1))}l[Dl]=i}catch(ee){Ge(e,e.return,ee)}}break;case 6:if(Xt(t,e),an(e),r&4){if(e.stateNode===null)throw Error(s(162));l=e.stateNode,i=e.memoizedProps;try{l.nodeValue=i}catch(ee){Ge(e,e.return,ee)}}break;case 3:if(Xt(t,e),an(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{vl(t.containerInfo)}catch(ee){Ge(e,e.return,ee)}break;case 4:Xt(t,e),an(e);break;case 13:Xt(t,e),an(e),l=e.child,l.flags&8192&&(i=l.memoizedState!==null,l.stateNode.isHidden=i,!i||l.alternate!==null&&l.alternate.memoizedState!==null||(Ya=Re())),r&4&&Uc(e);break;case 22:if(U=n!==null&&n.memoizedState!==null,e.mode&1?(vt=(D=vt)||U,Xt(t,e),vt=D):Xt(t,e),an(e),r&8192){if(D=e.memoizedState!==null,(e.stateNode.isHidden=D)&&!U&&(e.mode&1)!==0)for(Z=e,U=e.child;U!==null;){for(B=Z=U;Z!==null;){switch(F=Z,Y=F.child,F.tag){case 0:case 11:case 14:case 15:Fl(4,F,F.return);break;case 1:Kr(F,F.return);var $=F.stateNode;if(typeof $.componentWillUnmount=="function"){r=F,n=F.return;try{t=r,$.props=t.memoizedProps,$.state=t.memoizedState,$.componentWillUnmount()}catch(ee){Ge(r,n,ee)}}break;case 5:Kr(F,F.return);break;case 22:if(F.memoizedState!==null){Wc(B);continue}}Y!==null?(Y.return=F,Z=Y):Wc(B)}U=U.sibling}e:for(U=null,B=e;;){if(B.tag===5){if(U===null){U=B;try{l=B.stateNode,D?(i=l.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(p=B.stateNode,y=B.memoizedProps.style,u=y!=null&&y.hasOwnProperty("display")?y.display:null,p.style.display=Jt("display",u))}catch(ee){Ge(e,e.return,ee)}}}else if(B.tag===6){if(U===null)try{B.stateNode.nodeValue=D?"":B.memoizedProps}catch(ee){Ge(e,e.return,ee)}}else if((B.tag!==22&&B.tag!==23||B.memoizedState===null||B===e)&&B.child!==null){B.child.return=B,B=B.child;continue}if(B===e)break e;for(;B.sibling===null;){if(B.return===null||B.return===e)break e;U===B&&(U=null),B=B.return}U===B&&(U=null),B.sibling.return=B.return,B=B.sibling}}break;case 19:Xt(t,e),an(e),r&4&&Uc(e);break;case 21:break;default:Xt(t,e),an(e)}}function an(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Oc(n)){var r=n;break e}n=n.return}throw Error(s(160))}switch(r.tag){case 5:var l=r.stateNode;r.flags&32&&(Pn(l,""),r.flags&=-33);var i=Fc(e);Wa(e,i,l);break;case 3:case 4:var u=r.stateNode.containerInfo,p=Fc(e);Ha(e,p,u);break;default:throw Error(s(161))}}catch(y){Ge(e,e.return,y)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Fh(e,t,n){Z=e,Jc(e)}function Jc(e,t,n){for(var r=(e.mode&1)!==0;Z!==null;){var l=Z,i=l.child;if(l.tag===22&&r){var u=l.memoizedState!==null||qo;if(!u){var p=l.alternate,y=p!==null&&p.memoizedState!==null||vt;p=qo;var D=vt;if(qo=u,(vt=y)&&!D)for(Z=l;Z!==null;)u=Z,y=u.child,u.tag===22&&u.memoizedState!==null?Qc(l):y!==null?(y.return=u,Z=y):Qc(l);for(;i!==null;)Z=i,Jc(i),i=i.sibling;Z=l,qo=p,vt=D}Hc(e)}else(l.subtreeFlags&8772)!==0&&i!==null?(i.return=l,Z=i):Hc(e)}}function Hc(e){for(;Z!==null;){var t=Z;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:vt||$o(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!vt)if(n===null)r.componentDidMount();else{var l=t.elementType===t.type?n.memoizedProps:Kt(t.type,n.memoizedProps);r.componentDidUpdate(l,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&Wu(t,i,r);break;case 3:var u=t.updateQueue;if(u!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Wu(t,u,n)}break;case 5:var p=t.stateNode;if(n===null&&t.flags&4){n=p;var y=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":y.autoFocus&&n.focus();break;case"img":y.src&&(n.src=y.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var D=t.alternate;if(D!==null){var U=D.memoizedState;if(U!==null){var B=U.dehydrated;B!==null&&vl(B)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(s(163))}vt||t.flags&512&&Ja(t)}catch(F){Ge(t,t.return,F)}}if(t===e){Z=null;break}if(n=t.sibling,n!==null){n.return=t.return,Z=n;break}Z=t.return}}function Wc(e){for(;Z!==null;){var t=Z;if(t===e){Z=null;break}var n=t.sibling;if(n!==null){n.return=t.return,Z=n;break}Z=t.return}}function Qc(e){for(;Z!==null;){var t=Z;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{$o(4,t)}catch(y){Ge(t,n,y)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var l=t.return;try{r.componentDidMount()}catch(y){Ge(t,l,y)}}var i=t.return;try{Ja(t)}catch(y){Ge(t,i,y)}break;case 5:var u=t.return;try{Ja(t)}catch(y){Ge(t,u,y)}}}catch(y){Ge(t,t.return,y)}if(t===e){Z=null;break}var p=t.sibling;if(p!==null){p.return=t.return,Z=p;break}Z=t.return}}var _h=Math.ceil,bo=se.ReactCurrentDispatcher,Qa=se.ReactCurrentOwner,_t=se.ReactCurrentBatchConfig,De=0,st=null,et=null,dt=0,Vt=0,Yr=In(0),ot=0,_l=null,fr=0,ei=0,Ka=0,Ul=null,xt=null,Ya=0,Xr=1/0,yn=null,ti=!1,Xa=null,Jn=null,ni=!1,Hn=null,ri=0,Bl=0,Za=null,li=-1,oi=0;function Nt(){return(De&6)!==0?Re():li!==-1?li:li=Re()}function Wn(e){return(e.mode&1)===0?1:(De&2)!==0&&dt!==0?dt&-dt:Sh.transition!==null?(oi===0&&(oi=Fs()),oi):(e=je,e!==0||(e=window.event,e=e===void 0?16:Ys(e.type)),e)}function Zt(e,t,n,r){if(50<Bl)throw Bl=0,Za=null,Error(s(185));fl(e,n,r),((De&2)===0||e!==st)&&(e===st&&((De&2)===0&&(ei|=n),ot===4&&Qn(e,dt)),Et(e,r),n===1&&De===0&&(t.mode&1)===0&&(Xr=Re()+500,jo&&Fn()))}function Et(e,t){var n=e.callbackNode;Sd(e,t);var r=po(e,e===st?dt:0);if(r===0)n!==null&&sn(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&sn(n),t===1)e.tag===0?kh(Yc.bind(null,e)):Lu(Yc.bind(null,e)),gh(function(){(De&6)===0&&Fn()}),n=null;else{switch(_s(r)){case 1:n=un;break;case 4:n=nn;break;case 16:n=cn;break;case 536870912:n=xe;break;default:n=cn}n=tf(n,Kc.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Kc(e,t){if(li=-1,oi=0,(De&6)!==0)throw Error(s(327));var n=e.callbackNode;if(Zr()&&e.callbackNode!==n)return null;var r=po(e,e===st?dt:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=ii(e,r);else{t=r;var l=De;De|=2;var i=Zc();(st!==e||dt!==t)&&(yn=null,Xr=Re()+500,hr(e,t));do try{Jh();break}catch(p){Xc(e,p)}while(!0);ha(),bo.current=i,De=l,et!==null?t=0:(st=null,dt=0,t=ot)}if(t!==0){if(t===2&&(l=Ai(e),l!==0&&(r=l,t=Ga(e,l))),t===1)throw n=_l,hr(e,0),Qn(e,r),Et(e,Re()),n;if(t===6)Qn(e,r);else{if(l=e.current.alternate,(r&30)===0&&!Uh(l)&&(t=ii(e,r),t===2&&(i=Ai(e),i!==0&&(r=i,t=Ga(e,i))),t===1))throw n=_l,hr(e,0),Qn(e,r),Et(e,Re()),n;switch(e.finishedWork=l,e.finishedLanes=r,t){case 0:case 1:throw Error(s(345));case 2:pr(e,xt,yn);break;case 3:if(Qn(e,r),(r&130023424)===r&&(t=Ya+500-Re(),10<t)){if(po(e,0)!==0)break;if(l=e.suspendedLanes,(l&r)!==r){Nt(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=na(pr.bind(null,e,xt,yn),t);break}pr(e,xt,yn);break;case 4:if(Qn(e,r),(r&4194240)===r)break;for(t=e.eventTimes,l=-1;0<r;){var u=31-Ae(r);i=1<<u,u=t[u],u>l&&(l=u),r&=~i}if(r=l,r=Re()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*_h(r/1960))-r,10<r){e.timeoutHandle=na(pr.bind(null,e,xt,yn),r);break}pr(e,xt,yn);break;case 5:pr(e,xt,yn);break;default:throw Error(s(329))}}}return Et(e,Re()),e.callbackNode===n?Kc.bind(null,e):null}function Ga(e,t){var n=Ul;return e.current.memoizedState.isDehydrated&&(hr(e,t).flags|=256),e=ii(e,t),e!==2&&(t=xt,xt=n,t!==null&&qa(t)),e}function qa(e){xt===null?xt=e:xt.push.apply(xt,e)}function Uh(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var l=n[r],i=l.getSnapshot;l=l.value;try{if(!Wt(i(),l))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Qn(e,t){for(t&=~Ka,t&=~ei,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Ae(t),r=1<<n;e[n]=-1,t&=~r}}function Yc(e){if((De&6)!==0)throw Error(s(327));Zr();var t=po(e,0);if((t&1)===0)return Et(e,Re()),null;var n=ii(e,t);if(e.tag!==0&&n===2){var r=Ai(e);r!==0&&(t=r,n=Ga(e,r))}if(n===1)throw n=_l,hr(e,0),Qn(e,t),Et(e,Re()),n;if(n===6)throw Error(s(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,pr(e,xt,yn),Et(e,Re()),null}function $a(e,t){var n=De;De|=1;try{return e(t)}finally{De=n,De===0&&(Xr=Re()+500,jo&&Fn())}}function dr(e){Hn!==null&&Hn.tag===0&&(De&6)===0&&Zr();var t=De;De|=1;var n=_t.transition,r=je;try{if(_t.transition=null,je=1,e)return e()}finally{je=r,_t.transition=n,De=t,(De&6)===0&&Fn()}}function ba(){Vt=Yr.current,Qe(Yr)}function hr(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,vh(n)),et!==null)for(n=et.return;n!==null;){var r=n;switch(sa(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Vo();break;case 3:Wr(),Qe(wt),Qe(ht),ka();break;case 5:Na(r);break;case 4:Wr();break;case 13:Qe(Xe);break;case 19:Qe(Xe);break;case 10:pa(r.type._context);break;case 22:case 23:ba()}n=n.return}if(st=e,et=e=Kn(e.current,null),dt=Vt=t,ot=0,_l=null,Ka=ei=fr=0,xt=Ul=null,sr!==null){for(t=0;t<sr.length;t++)if(n=sr[t],r=n.interleaved,r!==null){n.interleaved=null;var l=r.next,i=n.pending;if(i!==null){var u=i.next;i.next=l,r.next=u}n.pending=r}sr=null}return e}function Xc(e,t){do{var n=et;try{if(ha(),Ho.current=Yo,Wo){for(var r=Ze.memoizedState;r!==null;){var l=r.queue;l!==null&&(l.pending=null),r=r.next}Wo=!1}if(cr=0,at=lt=Ze=null,jl=!1,Ml=0,Qa.current=null,n===null||n.return===null){ot=1,_l=t,et=null;break}e:{var i=e,u=n.return,p=n,y=t;if(t=dt,p.flags|=32768,y!==null&&typeof y=="object"&&typeof y.then=="function"){var D=y,U=p,B=U.tag;if((U.mode&1)===0&&(B===0||B===11||B===15)){var F=U.alternate;F?(U.updateQueue=F.updateQueue,U.memoizedState=F.memoizedState,U.lanes=F.lanes):(U.updateQueue=null,U.memoizedState=null)}var Y=Nc(u);if(Y!==null){Y.flags&=-257,wc(Y,u,p,i,t),Y.mode&1&&yc(i,D,t),t=Y,y=D;var $=t.updateQueue;if($===null){var ee=new Set;ee.add(y),t.updateQueue=ee}else $.add(y);break e}else{if((t&1)===0){yc(i,D,t),es();break e}y=Error(s(426))}}else if(Ke&&p.mode&1){var qe=Nc(u);if(qe!==null){(qe.flags&65536)===0&&(qe.flags|=256),wc(qe,u,p,i,t),fa(Qr(y,p));break e}}i=y=Qr(y,p),ot!==4&&(ot=2),Ul===null?Ul=[i]:Ul.push(i),i=u;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var x=vc(i,y,t);Hu(i,x);break e;case 1:p=y;var N=i.type,P=i.stateNode;if((i.flags&128)===0&&(typeof N.getDerivedStateFromError=="function"||P!==null&&typeof P.componentDidCatch=="function"&&(Jn===null||!Jn.has(P)))){i.flags|=65536,t&=-t,i.lanes|=t;var H=gc(i,p,t);Hu(i,H);break e}}i=i.return}while(i!==null)}qc(n)}catch(ne){t=ne,et===n&&n!==null&&(et=n=n.return);continue}break}while(!0)}function Zc(){var e=bo.current;return bo.current=Yo,e===null?Yo:e}function es(){(ot===0||ot===3||ot===2)&&(ot=4),st===null||(fr&268435455)===0&&(ei&268435455)===0||Qn(st,dt)}function ii(e,t){var n=De;De|=2;var r=Zc();(st!==e||dt!==t)&&(yn=null,hr(e,t));do try{Bh();break}catch(l){Xc(e,l)}while(!0);if(ha(),De=n,bo.current=r,et!==null)throw Error(s(261));return st=null,dt=0,ot}function Bh(){for(;et!==null;)Gc(et)}function Jh(){for(;et!==null&&!nr();)Gc(et)}function Gc(e){var t=ef(e.alternate,e,Vt);e.memoizedProps=e.pendingProps,t===null?qc(e):et=t,Qa.current=null}function qc(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=Mh(n,t,Vt),n!==null){et=n;return}}else{if(n=zh(n,t),n!==null){n.flags&=32767,et=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{ot=6,et=null;return}}if(t=t.sibling,t!==null){et=t;return}et=t=e}while(t!==null);ot===0&&(ot=5)}function pr(e,t,n){var r=je,l=_t.transition;try{_t.transition=null,je=1,Hh(e,t,n,r)}finally{_t.transition=l,je=r}return null}function Hh(e,t,n,r){do Zr();while(Hn!==null);if((De&6)!==0)throw Error(s(327));n=e.finishedWork;var l=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(s(177));e.callbackNode=null,e.callbackPriority=0;var i=n.lanes|n.childLanes;if(xd(e,i),e===st&&(et=st=null,dt=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||ni||(ni=!0,tf(cn,function(){return Zr(),null})),i=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||i){i=_t.transition,_t.transition=null;var u=je;je=1;var p=De;De|=4,Qa.current=null,Oh(e,n),Bc(n,e),uh(ea),go=!!bi,ea=bi=null,e.current=n,Fh(n),Ht(),De=p,je=u,_t.transition=i}else e.current=n;if(ni&&(ni=!1,Hn=e,ri=l),i=e.pendingLanes,i===0&&(Jn=null),rr(n.stateNode),Et(e,Re()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)l=t[n],r(l.value,{componentStack:l.stack,digest:l.digest});if(ti)throw ti=!1,e=Xa,Xa=null,e;return(ri&1)!==0&&e.tag!==0&&Zr(),i=e.pendingLanes,(i&1)!==0?e===Za?Bl++:(Bl=0,Za=e):Bl=0,Fn(),null}function Zr(){if(Hn!==null){var e=_s(ri),t=_t.transition,n=je;try{if(_t.transition=null,je=16>e?16:e,Hn===null)var r=!1;else{if(e=Hn,Hn=null,ri=0,(De&6)!==0)throw Error(s(331));var l=De;for(De|=4,Z=e.current;Z!==null;){var i=Z,u=i.child;if((Z.flags&16)!==0){var p=i.deletions;if(p!==null){for(var y=0;y<p.length;y++){var D=p[y];for(Z=D;Z!==null;){var U=Z;switch(U.tag){case 0:case 11:case 15:Fl(8,U,i)}var B=U.child;if(B!==null)B.return=U,Z=B;else for(;Z!==null;){U=Z;var F=U.sibling,Y=U.return;if(Ic(U),U===D){Z=null;break}if(F!==null){F.return=Y,Z=F;break}Z=Y}}}var $=i.alternate;if($!==null){var ee=$.child;if(ee!==null){$.child=null;do{var qe=ee.sibling;ee.sibling=null,ee=qe}while(ee!==null)}}Z=i}}if((i.subtreeFlags&2064)!==0&&u!==null)u.return=i,Z=u;else e:for(;Z!==null;){if(i=Z,(i.flags&2048)!==0)switch(i.tag){case 0:case 11:case 15:Fl(9,i,i.return)}var x=i.sibling;if(x!==null){x.return=i.return,Z=x;break e}Z=i.return}}var N=e.current;for(Z=N;Z!==null;){u=Z;var P=u.child;if((u.subtreeFlags&2064)!==0&&P!==null)P.return=u,Z=P;else e:for(u=N;Z!==null;){if(p=Z,(p.flags&2048)!==0)try{switch(p.tag){case 0:case 11:case 15:$o(9,p)}}catch(ne){Ge(p,p.return,ne)}if(p===u){Z=null;break e}var H=p.sibling;if(H!==null){H.return=p.return,Z=H;break e}Z=p.return}}if(De=l,Fn(),ct&&typeof ct.onPostCommitFiberRoot=="function")try{ct.onPostCommitFiberRoot(Fe,e)}catch{}r=!0}return r}finally{je=n,_t.transition=t}}return!1}function $c(e,t,n){t=Qr(n,t),t=vc(e,t,1),e=Un(e,t,1),t=Nt(),e!==null&&(fl(e,1,t),Et(e,t))}function Ge(e,t,n){if(e.tag===3)$c(e,e,n);else for(;t!==null;){if(t.tag===3){$c(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Jn===null||!Jn.has(r))){e=Qr(n,e),e=gc(t,e,1),t=Un(t,e,1),e=Nt(),t!==null&&(fl(t,1,e),Et(t,e));break}}t=t.return}}function Wh(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=Nt(),e.pingedLanes|=e.suspendedLanes&n,st===e&&(dt&n)===n&&(ot===4||ot===3&&(dt&130023424)===dt&&500>Re()-Ya?hr(e,0):Ka|=n),Et(e,t)}function bc(e,t){t===0&&((e.mode&1)===0?t=1:(t=ho,ho<<=1,(ho&130023424)===0&&(ho=4194304)));var n=Nt();e=mn(e,t),e!==null&&(fl(e,t,n),Et(e,n))}function Qh(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),bc(e,n)}function Kh(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(s(314))}r!==null&&r.delete(t),bc(e,n)}var ef;ef=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||wt.current)St=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return St=!1,jh(e,t,n);St=(e.flags&131072)!==0}else St=!1,Ke&&(t.flags&1048576)!==0&&ju(t,zo,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Go(e,t),e=t.pendingProps;var l=Or(t,ht.current);Hr(t,n),l=Ea(null,t,r,e,l,n);var i=Pa();return t.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,kt(r)?(i=!0,Lo(t)):i=!1,t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,ga(t),l.updater=Xo,t.stateNode=l,l._reactInternals=t,Va(t,r,e,n),t=za(null,t,r,!0,i,n)):(t.tag=0,Ke&&i&&aa(t),yt(null,t,l,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Go(e,t),e=t.pendingProps,l=r._init,r=l(r._payload),t.type=r,l=t.tag=Xh(r),e=Kt(r,e),l){case 0:t=Ma(null,t,r,e,n);break e;case 1:t=Cc(null,t,r,e,n);break e;case 11:t=kc(null,t,r,e,n);break e;case 14:t=Sc(null,t,r,Kt(r.type,e),n);break e}throw Error(s(306,r,""))}return t;case 0:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Kt(r,l),Ma(e,t,r,l,n);case 1:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Kt(r,l),Cc(e,t,r,l,n);case 3:e:{if(Dc(t),e===null)throw Error(s(387));r=t.pendingProps,i=t.memoizedState,l=i.element,Ju(e,t),Bo(t,r,null,n);var u=t.memoizedState;if(r=u.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:u.cache,pendingSuspenseBoundaries:u.pendingSuspenseBoundaries,transitions:u.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){l=Qr(Error(s(423)),t),t=Rc(e,t,r,n,l);break e}else if(r!==l){l=Qr(Error(s(424)),t),t=Rc(e,t,r,n,l);break e}else for(Tt=zn(t.stateNode.containerInfo.firstChild),At=t,Ke=!0,Qt=null,n=Uu(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Ur(),r===l){t=gn(e,t,n);break e}yt(e,t,r,n)}t=t.child}return t;case 5:return Qu(t),e===null&&ca(t),r=t.type,l=t.pendingProps,i=e!==null?e.memoizedProps:null,u=l.children,ta(r,l)?u=null:i!==null&&ta(r,i)&&(t.flags|=32),Pc(e,t),yt(e,t,u,n),t.child;case 6:return e===null&&ca(t),null;case 13:return Ac(e,t,n);case 4:return ya(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Br(t,null,r,n):yt(e,t,r,n),t.child;case 11:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Kt(r,l),kc(e,t,r,l,n);case 7:return yt(e,t,t.pendingProps,n),t.child;case 8:return yt(e,t,t.pendingProps.children,n),t.child;case 12:return yt(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,l=t.pendingProps,i=t.memoizedProps,u=l.value,Je(Fo,r._currentValue),r._currentValue=u,i!==null)if(Wt(i.value,u)){if(i.children===l.children&&!wt.current){t=gn(e,t,n);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var p=i.dependencies;if(p!==null){u=i.child;for(var y=p.firstContext;y!==null;){if(y.context===r){if(i.tag===1){y=vn(-1,n&-n),y.tag=2;var D=i.updateQueue;if(D!==null){D=D.shared;var U=D.pending;U===null?y.next=y:(y.next=U.next,U.next=y),D.pending=y}}i.lanes|=n,y=i.alternate,y!==null&&(y.lanes|=n),ma(i.return,n,t),p.lanes|=n;break}y=y.next}}else if(i.tag===10)u=i.type===t.type?null:i.child;else if(i.tag===18){if(u=i.return,u===null)throw Error(s(341));u.lanes|=n,p=u.alternate,p!==null&&(p.lanes|=n),ma(u,n,t),u=i.sibling}else u=i.child;if(u!==null)u.return=i;else for(u=i;u!==null;){if(u===t){u=null;break}if(i=u.sibling,i!==null){i.return=u.return,u=i;break}u=u.return}i=u}yt(e,t,l.children,n),t=t.child}return t;case 9:return l=t.type,r=t.pendingProps.children,Hr(t,n),l=Ot(l),r=r(l),t.flags|=1,yt(e,t,r,n),t.child;case 14:return r=t.type,l=Kt(r,t.pendingProps),l=Kt(r.type,l),Sc(e,t,r,l,n);case 15:return xc(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Kt(r,l),Go(e,t),t.tag=1,kt(r)?(e=!0,Lo(t)):e=!1,Hr(t,n),pc(t,r,l),Va(t,r,l,n),za(null,t,r,!0,e,n);case 19:return Vc(e,t,n);case 22:return Ec(e,t,n)}throw Error(s(156,t.tag))};function tf(e,t){return He(e,t)}function Yh(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ut(e,t,n,r){return new Yh(e,t,n,r)}function ts(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Xh(e){if(typeof e=="function")return ts(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Ve)return 11;if(e===be)return 14}return 2}function Kn(e,t){var n=e.alternate;return n===null?(n=Ut(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function ai(e,t,n,r,l,i){var u=2;if(r=e,typeof e=="function")ts(e)&&(u=1);else if(typeof e=="string")u=5;else e:switch(e){case T:return mr(n.children,l,i,t);case re:u=8,l|=8;break;case Se:return e=Ut(12,n,t,l|2),e.elementType=Se,e.lanes=i,e;case Ie:return e=Ut(13,n,t,l),e.elementType=Ie,e.lanes=i,e;case Ue:return e=Ut(19,n,t,l),e.elementType=Ue,e.lanes=i,e;case Oe:return si(n,l,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case ce:u=10;break e;case _e:u=9;break e;case Ve:u=11;break e;case be:u=14;break e;case nt:u=16,r=null;break e}throw Error(s(130,e==null?e:typeof e,""))}return t=Ut(u,n,t,l),t.elementType=e,t.type=r,t.lanes=i,t}function mr(e,t,n,r){return e=Ut(7,e,r,t),e.lanes=n,e}function si(e,t,n,r){return e=Ut(22,e,r,t),e.elementType=Oe,e.lanes=n,e.stateNode={isHidden:!1},e}function ns(e,t,n){return e=Ut(6,e,null,t),e.lanes=n,e}function rs(e,t,n){return t=Ut(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Zh(e,t,n,r,l){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ti(0),this.expirationTimes=Ti(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ti(0),this.identifierPrefix=r,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function ls(e,t,n,r,l,i,u,p,y){return e=new Zh(e,t,n,p,y),t===1?(t=1,i===!0&&(t|=8)):t=0,i=Ut(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},ga(i),e}function Gh(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ze,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function nf(e){if(!e)return On;e=e._reactInternals;e:{if(G(e)!==e||e.tag!==1)throw Error(s(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(kt(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(s(171))}if(e.tag===1){var n=e.type;if(kt(n))return Tu(e,n,t)}return t}function rf(e,t,n,r,l,i,u,p,y){return e=ls(n,r,!0,e,l,i,u,p,y),e.context=nf(null),n=e.current,r=Nt(),l=Wn(n),i=vn(r,l),i.callback=t??null,Un(n,i,l),e.current.lanes=l,fl(e,l,r),Et(e,r),e}function ui(e,t,n,r){var l=t.current,i=Nt(),u=Wn(l);return n=nf(n),t.context===null?t.context=n:t.pendingContext=n,t=vn(i,u),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Un(l,t,u),e!==null&&(Zt(e,l,u,i),Uo(e,l,u)),u}function ci(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function lf(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function os(e,t){lf(e,t),(e=e.alternate)&&lf(e,t)}function qh(){return null}var of=typeof reportError=="function"?reportError:function(e){console.error(e)};function is(e){this._internalRoot=e}fi.prototype.render=is.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));ui(e,t,null,null)},fi.prototype.unmount=is.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dr(function(){ui(null,e,null,null)}),t[fn]=null}};function fi(e){this._internalRoot=e}fi.prototype.unstable_scheduleHydration=function(e){if(e){var t=Js();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ln.length&&t!==0&&t<Ln[n].priority;n++);Ln.splice(n,0,e),n===0&&Qs(e)}};function as(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function di(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function af(){}function $h(e,t,n,r,l){if(l){if(typeof r=="function"){var i=r;r=function(){var D=ci(u);i.call(D)}}var u=rf(t,r,e,0,null,!1,!1,"",af);return e._reactRootContainer=u,e[fn]=u.current,Pl(e.nodeType===8?e.parentNode:e),dr(),u}for(;l=e.lastChild;)e.removeChild(l);if(typeof r=="function"){var p=r;r=function(){var D=ci(y);p.call(D)}}var y=ls(e,0,!1,null,null,!1,!1,"",af);return e._reactRootContainer=y,e[fn]=y.current,Pl(e.nodeType===8?e.parentNode:e),dr(function(){ui(t,y,n,r)}),y}function hi(e,t,n,r,l){var i=n._reactRootContainer;if(i){var u=i;if(typeof l=="function"){var p=l;l=function(){var y=ci(u);p.call(y)}}ui(t,u,e,l)}else u=$h(n,t,e,l,r);return ci(u)}Us=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=cl(t.pendingLanes);n!==0&&(Vi(t,n|1),Et(t,Re()),(De&6)===0&&(Xr=Re()+500,Fn()))}break;case 13:dr(function(){var r=mn(e,1);if(r!==null){var l=Nt();Zt(r,e,1,l)}}),os(e,1)}},Li=function(e){if(e.tag===13){var t=mn(e,134217728);if(t!==null){var n=Nt();Zt(t,e,134217728,n)}os(e,134217728)}},Bs=function(e){if(e.tag===13){var t=Wn(e),n=mn(e,t);if(n!==null){var r=Nt();Zt(n,e,t,r)}os(e,t)}},Js=function(){return je},Hs=function(e,t){var n=je;try{return je=e,t()}finally{je=n}},Cr=function(e,t,n){switch(t){case"input":if(nl(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var l=To(r);if(!l)throw Error(s(90));it(r),nl(r,l)}}}break;case"textarea":$t(e,n);break;case"select":t=n.value,t!=null&&xn(e,!!n.multiple,t,!1)}},sl=$a,er=dr;var bh={usingClientEntryPoint:!1,Events:[Rl,zr,To,al,so,$a]},Jl={findFiberByHostInstance:lr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},ep={bundleType:Jl.bundleType,version:Jl.version,rendererPackageName:Jl.rendererPackageName,rendererConfig:Jl.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:se.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Le(e),e===null?null:e.stateNode},findFiberByHostInstance:Jl.findFiberByHostInstance||qh,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var pi=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!pi.isDisabled&&pi.supportsFiber)try{Fe=pi.inject(ep),ct=pi}catch{}}return Pt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=bh,Pt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!as(t))throw Error(s(200));return Gh(e,t,null,n)},Pt.createRoot=function(e,t){if(!as(e))throw Error(s(299));var n=!1,r="",l=of;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=ls(e,1,!1,null,null,n,!1,r,l),e[fn]=t.current,Pl(e.nodeType===8?e.parentNode:e),new is(t)},Pt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=Le(t),e=e===null?null:e.stateNode,e},Pt.flushSync=function(e){return dr(e)},Pt.hydrate=function(e,t,n){if(!di(t))throw Error(s(200));return hi(null,e,t,!0,n)},Pt.hydrateRoot=function(e,t,n){if(!as(e))throw Error(s(405));var r=n!=null&&n.hydratedSources||null,l=!1,i="",u=of;if(n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(u=n.onRecoverableError)),t=rf(t,null,e,1,n??null,l,!1,i,u),e[fn]=t.current,Pl(e),r)for(e=0;e<r.length;e++)n=r[e],l=n._getVersion,l=l(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,l]:t.mutableSourceEagerHydrationData.push(n,l);return new fi(t)},Pt.render=function(e,t,n){if(!di(t))throw Error(s(200));return hi(null,e,t,!1,n)},Pt.unmountComponentAtNode=function(e){if(!di(e))throw Error(s(40));return e._reactRootContainer?(dr(function(){hi(null,null,e,!1,function(){e._reactRootContainer=null,e[fn]=null})}),!0):!1},Pt.unstable_batchedUpdates=$a,Pt.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!di(n))throw Error(s(200));if(e==null||e._reactInternals===void 0)throw Error(s(38));return hi(e,t,n,!1,r)},Pt.version="18.3.1-next-f1338f8080-20240426",Pt}var mf;function Wf(){if(mf)return cs.exports;mf=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(a){console.error(a)}}return o(),cs.exports=up(),cs.exports}var vf;function cp(){if(vf)return mi;vf=1;var o=Wf();return mi.createRoot=o.createRoot,mi.hydrateRoot=o.hydrateRoot,mi}var fp=cp(),Qf=Wf();const dp=Hf(Qf),hp=Jf({__proto__:null,default:dp},[Qf]);/**
 * @remix-run/router v1.23.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Ye(){return Ye=Object.assign?Object.assign.bind():function(o){for(var a=1;a<arguments.length;a++){var s=arguments[a];for(var c in s)({}).hasOwnProperty.call(s,c)&&(o[c]=s[c])}return o},Ye.apply(null,arguments)}var tt;(function(o){o.Pop="POP",o.Push="PUSH",o.Replace="REPLACE"})(tt||(tt={}));const gf="popstate";function pp(o){o===void 0&&(o={});function a(f,h){let{pathname:d="/",search:m="",hash:v=""}=Sn(f.location.hash.substr(1));return!d.startsWith("/")&&!d.startsWith(".")&&(d="/"+d),Zl("",{pathname:d,search:m,hash:v},h.state&&h.state.usr||null,h.state&&h.state.key||"default")}function s(f,h){let d=f.document.querySelector("base"),m="";if(d&&d.getAttribute("href")){let v=f.location.href,S=v.indexOf("#");m=S===-1?v:v.slice(0,S)}return m+"#"+(typeof h=="string"?h:wr(h))}function c(f,h){Nr(f.pathname.charAt(0)==="/","relative pathnames are not supported in hash history.push("+JSON.stringify(h)+")")}return vp(a,s,c,o)}function Ne(o,a){if(o===!1||o===null||typeof o>"u")throw new Error(a)}function Nr(o,a){if(!o){typeof console<"u"&&console.warn(a);try{throw new Error(a)}catch{}}}function mp(){return Math.random().toString(36).substr(2,8)}function yf(o,a){return{usr:o.state,key:o.key,idx:a}}function Zl(o,a,s,c){return s===void 0&&(s=null),Ye({pathname:typeof o=="string"?o:o.pathname,search:"",hash:""},typeof a=="string"?Sn(a):a,{state:s,key:a&&a.key||c||mp()})}function wr(o){let{pathname:a="/",search:s="",hash:c=""}=o;return s&&s!=="?"&&(a+=s.charAt(0)==="?"?s:"?"+s),c&&c!=="#"&&(a+=c.charAt(0)==="#"?c:"#"+c),a}function Sn(o){let a={};if(o){let s=o.indexOf("#");s>=0&&(a.hash=o.substr(s),o=o.substr(0,s));let c=o.indexOf("?");c>=0&&(a.search=o.substr(c),o=o.substr(0,c)),o&&(a.pathname=o)}return a}function vp(o,a,s,c){c===void 0&&(c={});let{window:f=document.defaultView,v5Compat:h=!1}=c,d=f.history,m=tt.Pop,v=null,S=C();S==null&&(S=0,d.replaceState(Ye({},d.state,{idx:S}),""));function C(){return(d.state||{idx:null}).idx}function E(){m=tt.Pop;let j=C(),te=j==null?null:j-S;S=j,v&&v({action:m,location:A.location,delta:te})}function V(j,te){m=tt.Push;let Q=Zl(A.location,j,te);s&&s(Q,j),S=C()+1;let fe=yf(Q,S),se=A.createHref(Q);try{d.pushState(fe,"",se)}catch(ke){if(ke instanceof DOMException&&ke.name==="DataCloneError")throw ke;f.location.assign(se)}h&&v&&v({action:m,location:A.location,delta:1})}function _(j,te){m=tt.Replace;let Q=Zl(A.location,j,te);s&&s(Q,j),S=C();let fe=yf(Q,S),se=A.createHref(Q);d.replaceState(fe,"",se),h&&v&&v({action:m,location:A.location,delta:0})}function I(j){let te=f.location.origin!=="null"?f.location.origin:f.location.href,Q=typeof j=="string"?j:wr(j);return Q=Q.replace(/ $/,"%20"),Ne(te,"No window.location.(origin|href) available to create URL for href: "+Q),new URL(Q,te)}let A={get action(){return m},get location(){return o(f,d)},listen(j){if(v)throw new Error("A history only accepts one active listener");return f.addEventListener(gf,E),v=j,()=>{f.removeEventListener(gf,E),v=null}},createHref(j){return a(f,j)},createURL:I,encodeLocation(j){let te=I(j);return{pathname:te.pathname,search:te.search,hash:te.hash}},push:V,replace:_,go(j){return d.go(j)}};return A}var Me;(function(o){o.data="data",o.deferred="deferred",o.redirect="redirect",o.error="error"})(Me||(Me={}));const gp=new Set(["lazy","caseSensitive","path","id","index","children"]);function yp(o){return o.index===!0}function Ni(o,a,s,c){return s===void 0&&(s=[]),c===void 0&&(c={}),o.map((f,h)=>{let d=[...s,String(h)],m=typeof f.id=="string"?f.id:d.join("-");if(Ne(f.index!==!0||!f.children,"Cannot specify children on an index route"),Ne(!c[m],'Found a route id collision on id "'+m+`".  Route id's must be globally unique within Data Router usages`),yp(f)){let v=Ye({},f,a(f),{id:m});return c[m]=v,v}else{let v=Ye({},f,a(f),{id:m,children:void 0});return c[m]=v,f.children&&(v.children=Ni(f.children,a,d,c)),v}})}function vr(o,a,s){return s===void 0&&(s="/"),yi(o,a,s,!1)}function yi(o,a,s,c){let f=typeof a=="string"?Sn(a):a,h=wn(f.pathname||"/",s);if(h==null)return null;let d=Kf(o);wp(d);let m=null,v=Vp(h);for(let S=0;m==null&&S<d.length;++S)m=Ap(d[S],v,c);return m}function Np(o,a){let{route:s,pathname:c,params:f}=o;return{id:s.id,pathname:c,params:f,data:a[s.id],handle:s.handle}}function Kf(o,a,s,c){a===void 0&&(a=[]),s===void 0&&(s=[]),c===void 0&&(c="");let f=(h,d,m)=>{let v={relativePath:m===void 0?h.path||"":m,caseSensitive:h.caseSensitive===!0,childrenIndex:d,route:h};v.relativePath.startsWith("/")&&(Ne(v.relativePath.startsWith(c),'Absolute route path "'+v.relativePath+'" nested under path '+('"'+c+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),v.relativePath=v.relativePath.slice(c.length));let S=Nn([c,v.relativePath]),C=s.concat(v);h.children&&h.children.length>0&&(Ne(h.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+S+'".')),Kf(h.children,a,C,S)),!(h.path==null&&!h.index)&&a.push({path:S,score:Dp(S,h.index),routesMeta:C})};return o.forEach((h,d)=>{var m;if(h.path===""||!((m=h.path)!=null&&m.includes("?")))f(h,d);else for(let v of Yf(h.path))f(h,d,v)}),a}function Yf(o){let a=o.split("/");if(a.length===0)return[];let[s,...c]=a,f=s.endsWith("?"),h=s.replace(/\?$/,"");if(c.length===0)return f?[h,""]:[h];let d=Yf(c.join("/")),m=[];return m.push(...d.map(v=>v===""?h:[h,v].join("/"))),f&&m.push(...d),m.map(v=>o.startsWith("/")&&v===""?"/":v)}function wp(o){o.sort((a,s)=>a.score!==s.score?s.score-a.score:Rp(a.routesMeta.map(c=>c.childrenIndex),s.routesMeta.map(c=>c.childrenIndex)))}const kp=/^:[\w-]+$/,Sp=3,xp=2,Ep=1,Pp=10,Cp=-2,Nf=o=>o==="*";function Dp(o,a){let s=o.split("/"),c=s.length;return s.some(Nf)&&(c+=Cp),a&&(c+=xp),s.filter(f=>!Nf(f)).reduce((f,h)=>f+(kp.test(h)?Sp:h===""?Ep:Pp),c)}function Rp(o,a){return o.length===a.length&&o.slice(0,-1).every((c,f)=>c===a[f])?o[o.length-1]-a[a.length-1]:0}function Ap(o,a,s){s===void 0&&(s=!1);let{routesMeta:c}=o,f={},h="/",d=[];for(let m=0;m<c.length;++m){let v=c[m],S=m===c.length-1,C=h==="/"?a:a.slice(h.length)||"/",E=wi({path:v.relativePath,caseSensitive:v.caseSensitive,end:S},C),V=v.route;if(!E&&S&&s&&!c[c.length-1].route.index&&(E=wi({path:v.relativePath,caseSensitive:v.caseSensitive,end:!1},C)),!E)return null;Object.assign(f,E.params),d.push({params:f,pathname:Nn([h,E.pathname]),pathnameBase:jp(Nn([h,E.pathnameBase])),route:V}),E.pathnameBase!=="/"&&(h=Nn([h,E.pathnameBase]))}return d}function wi(o,a){typeof o=="string"&&(o={path:o,caseSensitive:!1,end:!0});let[s,c]=Tp(o.path,o.caseSensitive,o.end),f=a.match(s);if(!f)return null;let h=f[0],d=h.replace(/(.)\/+$/,"$1"),m=f.slice(1);return{params:c.reduce((S,C,E)=>{let{paramName:V,isOptional:_}=C;if(V==="*"){let A=m[E]||"";d=h.slice(0,h.length-A.length).replace(/(.)\/+$/,"$1")}const I=m[E];return _&&!I?S[V]=void 0:S[V]=(I||"").replace(/%2F/g,"/"),S},{}),pathname:h,pathnameBase:d,pattern:o}}function Tp(o,a,s){a===void 0&&(a=!1),s===void 0&&(s=!0),Nr(o==="*"||!o.endsWith("*")||o.endsWith("/*"),'Route path "'+o+'" will be treated as if it were '+('"'+o.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+o.replace(/\*$/,"/*")+'".'));let c=[],f="^"+o.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(d,m,v)=>(c.push({paramName:m,isOptional:v!=null}),v?"/?([^\\/]+)?":"/([^\\/]+)"));return o.endsWith("*")?(c.push({paramName:"*"}),f+=o==="*"||o==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):s?f+="\\/*$":o!==""&&o!=="/"&&(f+="(?:(?=\\/|$))"),[new RegExp(f,a?void 0:"i"),c]}function Vp(o){try{return o.split("/").map(a=>decodeURIComponent(a).replace(/\//g,"%2F")).join("/")}catch(a){return Nr(!1,'The URL path "'+o+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+a+").")),o}}function wn(o,a){if(a==="/")return o;if(!o.toLowerCase().startsWith(a.toLowerCase()))return null;let s=a.endsWith("/")?a.length-1:a.length,c=o.charAt(s);return c&&c!=="/"?null:o.slice(s)||"/"}function Lp(o,a){a===void 0&&(a="/");let{pathname:s,search:c="",hash:f=""}=typeof o=="string"?Sn(o):o,h;return s?(s=As(s),s.startsWith("/")?h=wf(s.substring(1),"/"):h=wf(s,a)):h=a,{pathname:h,search:Mp(c),hash:zp(f)}}function wf(o,a){let s=a.replace(/\/+$/,"").split("/");return o.split("/").forEach(f=>{f===".."?s.length>1&&s.pop():f!=="."&&s.push(f)}),s.length>1?s.join("/"):"/"}function hs(o,a,s,c){return"Cannot include a '"+o+"' character in a manually specified "+("`to."+a+"` field ["+JSON.stringify(c)+"].  Please separate it out to the ")+("`to."+s+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function Xf(o){return o.filter((a,s)=>s===0||a.route.path&&a.route.path.length>0)}function Ds(o,a){let s=Xf(o);return a?s.map((c,f)=>f===s.length-1?c.pathname:c.pathnameBase):s.map(c=>c.pathnameBase)}function Rs(o,a,s,c){c===void 0&&(c=!1);let f;typeof o=="string"?f=Sn(o):(f=Ye({},o),Ne(!f.pathname||!f.pathname.includes("?"),hs("?","pathname","search",f)),Ne(!f.pathname||!f.pathname.includes("#"),hs("#","pathname","hash",f)),Ne(!f.search||!f.search.includes("#"),hs("#","search","hash",f)));let h=o===""||f.pathname==="",d=h?"/":f.pathname,m;if(d==null)m=s;else{let E=a.length-1;if(!c&&d.startsWith("..")){let V=d.split("/");for(;V[0]==="..";)V.shift(),E-=1;f.pathname=V.join("/")}m=E>=0?a[E]:"/"}let v=Lp(f,m),S=d&&d!=="/"&&d.endsWith("/"),C=(h||d===".")&&s.endsWith("/");return!v.pathname.endsWith("/")&&(S||C)&&(v.pathname+="/"),v}const As=o=>o.replace(/\/\/+/g,"/"),Nn=o=>As(o.join("/")),jp=o=>o.replace(/\/+$/,"").replace(/^\/*/,"/"),Mp=o=>!o||o==="?"?"":o.startsWith("?")?o:"?"+o,zp=o=>!o||o==="#"?"":o.startsWith("#")?o:"#"+o;class ki{constructor(a,s,c,f){f===void 0&&(f=!1),this.status=a,this.statusText=s||"",this.internal=f,c instanceof Error?(this.data=c.toString(),this.error=c):this.data=c}}function Gl(o){return o!=null&&typeof o.status=="number"&&typeof o.statusText=="string"&&typeof o.internal=="boolean"&&"data"in o}const Zf=["post","put","patch","delete"],Ip=new Set(Zf),Op=["get",...Zf],Fp=new Set(Op),_p=new Set([301,302,303,307,308]),Up=new Set([307,308]),ps={state:"idle",location:void 0,formMethod:void 0,formAction:void 0,formEncType:void 0,formData:void 0,json:void 0,text:void 0},Bp={state:"idle",data:void 0,formMethod:void 0,formAction:void 0,formEncType:void 0,formData:void 0,json:void 0,text:void 0},Wl={state:"unblocked",proceed:void 0,reset:void 0,location:void 0},Ts=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Jp=o=>({hasErrorBoundary:!!o.hasErrorBoundary}),Gf="remix-router-transitions";function Hp(o){const a=o.window?o.window:typeof window<"u"?window:void 0,s=typeof a<"u"&&typeof a.document<"u"&&typeof a.document.createElement<"u",c=!s;Ne(o.routes.length>0,"You must provide a non-empty routes array to createRouter");let f;if(o.mapRouteProperties)f=o.mapRouteProperties;else if(o.detectErrorBoundary){let g=o.detectErrorBoundary;f=k=>({hasErrorBoundary:g(k)})}else f=Jp;let h={},d=Ni(o.routes,f,void 0,h),m,v=o.basename||"/",S=o.dataStrategy||Yp,C=o.patchRoutesOnNavigation,E=Ye({v7_fetcherPersist:!1,v7_normalizeFormMethod:!1,v7_partialHydration:!1,v7_prependBasename:!1,v7_relativeSplatPath:!1,v7_skipActionErrorRevalidation:!1},o.future),V=null,_=new Set,I=null,A=null,j=null,te=o.hydrationData!=null,Q=vr(d,o.history.location,v),fe=!1,se=null;if(Q==null&&!C){let g=Ct(404,{pathname:o.history.location.pathname}),{matches:k,route:R}=Vf(d);Q=k,se={[R.id]:g}}Q&&!o.hydrationData&&er(Q,d,o.history.location.pathname).active&&(Q=null);let ke;if(Q)if(Q.some(g=>g.route.lazy))ke=!1;else if(!Q.some(g=>g.route.loader))ke=!0;else if(E.v7_partialHydration){let g=o.hydrationData?o.hydrationData.loaderData:null,k=o.hydrationData?o.hydrationData.errors:null;if(k){let R=Q.findIndex(O=>k[O.route.id]!==void 0);ke=Q.slice(0,R+1).every(O=>!Ss(O.route,g,k))}else ke=Q.every(R=>!Ss(R.route,g,k))}else ke=o.hydrationData!=null;else if(ke=!1,Q=[],E.v7_partialHydration){let g=er(null,d,o.history.location.pathname);g.active&&g.matches&&(fe=!0,Q=g.matches)}let ze,T={historyAction:o.history.action,location:o.history.location,matches:Q,initialized:ke,navigation:ps,restoreScrollPosition:o.hydrationData!=null?!1:null,preventScrollReset:!1,revalidation:"idle",loaderData:o.hydrationData&&o.hydrationData.loaderData||{},actionData:o.hydrationData&&o.hydrationData.actionData||null,errors:o.hydrationData&&o.hydrationData.errors||se,fetchers:new Map,blockers:new Map},re=tt.Pop,Se=!1,ce,_e=!1,Ve=new Map,Ie=null,Ue=!1,be=!1,nt=[],Oe=new Set,J=new Map,oe=0,K=-1,w=new Map,M=new Set,he=new Map,ve=new Map,pe=new Set,ge=new Map,Ee=new Map,Pe;function Be(){if(V=o.history.listen(g=>{let{action:k,location:R,delta:O}=g;if(Pe){Pe(),Pe=void 0;return}Nr(Ee.size===0||O!=null,"You are trying to use a blocker on a POP navigation to a location that was not created by @remix-run/router. This will fail silently in production. This can happen if you are navigating outside the router via `window.history.pushState`/`window.location.hash` instead of using router navigation APIs.  This can also happen if you are using createHashRouter and the user manually changes the URL.");let W=Cr({currentLocation:T.location,nextLocation:R,historyAction:k});if(W&&O!=null){let le=new Promise(ue=>{Pe=ue});o.history.go(O*-1),Cn(W,{state:"blocked",location:R,proceed(){Cn(W,{state:"proceeding",proceed:void 0,reset:void 0,location:R}),le.then(()=>o.history.go(O))},reset(){let ue=new Map(T.blockers);ue.set(W,Wl),it({blockers:ue})}});return}return qt(k,R)}),s){am(a,Ve);let g=()=>sm(a,Ve);a.addEventListener("pagehide",g),Ie=()=>a.removeEventListener("pagehide",g)}return T.initialized||qt(tt.Pop,T.location,{initialHydration:!0}),ze}function gt(){V&&V(),Ie&&Ie(),_.clear(),ce&&ce.abort(),T.fetchers.forEach((g,k)=>bt(k)),T.blockers.forEach((g,k)=>Pr(k))}function kr(g){return _.add(g),()=>_.delete(g)}function it(g,k){k===void 0&&(k={}),T=Ye({},T,g);let R=[],O=[];E.v7_fetcherPersist&&T.fetchers.forEach((W,le)=>{W.state==="idle"&&(pe.has(le)?O.push(le):R.push(le))}),pe.forEach(W=>{!T.fetchers.has(W)&&!J.has(W)&&O.push(W)}),[..._].forEach(W=>W(T,{deletedFetchers:O,viewTransitionOpts:k.viewTransitionOpts,flushSync:k.flushSync===!0})),E.v7_fetcherPersist?(R.forEach(W=>T.fetchers.delete(W)),O.forEach(W=>bt(W))):O.forEach(W=>pe.delete(W))}function Bt(g,k,R){var O,W;let{flushSync:le}=R===void 0?{}:R,ue=T.actionData!=null&&T.navigation.formMethod!=null&&Gt(T.navigation.formMethod)&&T.navigation.state==="loading"&&((O=g.state)==null?void 0:O._isRedirect)!==!0,q;k.actionData?Object.keys(k.actionData).length>0?q=k.actionData:q=null:ue?q=T.actionData:q=null;let b=k.loaderData?Af(T.loaderData,k.loaderData,k.matches||[],k.errors):T.loaderData,X=T.blockers;X.size>0&&(X=new Map(X),X.forEach((we,rt)=>X.set(rt,Wl)));let G=Se===!0||T.navigation.formMethod!=null&&Gt(T.navigation.formMethod)&&((W=g.state)==null?void 0:W._isRedirect)!==!0;m&&(d=m,m=void 0),Ue||re===tt.Pop||(re===tt.Push?o.history.push(g,g.state):re===tt.Replace&&o.history.replace(g,g.state));let me;if(re===tt.Pop){let we=Ve.get(T.location.pathname);we&&we.has(g.pathname)?me={currentLocation:T.location,nextLocation:g}:Ve.has(g.pathname)&&(me={currentLocation:g,nextLocation:T.location})}else if(_e){let we=Ve.get(T.location.pathname);we?we.add(g.pathname):(we=new Set([g.pathname]),Ve.set(T.location.pathname,we)),me={currentLocation:T.location,nextLocation:g}}it(Ye({},k,{actionData:q,loaderData:b,historyAction:re,location:g,initialized:!0,navigation:ps,revalidation:"idle",restoreScrollPosition:sl(g,k.matches||T.matches),preventScrollReset:G,blockers:X}),{viewTransitionOpts:me,flushSync:le===!0}),re=tt.Pop,Se=!1,_e=!1,Ue=!1,be=!1,nt=[]}async function Sr(g,k){if(typeof g=="number"){o.history.go(g);return}let R=ks(T.location,T.matches,v,E.v7_prependBasename,g,E.v7_relativeSplatPath,k==null?void 0:k.fromRouteId,k==null?void 0:k.relative),{path:O,submission:W,error:le}=kf(E.v7_normalizeFormMethod,!1,R,k),ue=T.location,q=Zl(T.location,O,k&&k.state);q=Ye({},q,o.history.encodeLocation(q));let b=k&&k.replace!=null?k.replace:void 0,X=tt.Push;b===!0?X=tt.Replace:b===!1||W!=null&&Gt(W.formMethod)&&W.formAction===T.location.pathname+T.location.search&&(X=tt.Replace);let G=k&&"preventScrollReset"in k?k.preventScrollReset===!0:void 0,me=(k&&k.flushSync)===!0,we=Cr({currentLocation:ue,nextLocation:q,historyAction:X});if(we){Cn(we,{state:"blocked",location:q,proceed(){Cn(we,{state:"proceeding",proceed:void 0,reset:void 0,location:q}),Sr(g,k)},reset(){let rt=new Map(T.blockers);rt.set(we,Wl),it({blockers:rt})}});return}return await qt(X,q,{submission:W,pendingError:le,preventScrollReset:G,replace:k&&k.replace,enableViewTransition:k&&k.viewTransition,flushSync:me})}function ro(){if(bn(),it({revalidation:"loading"}),T.navigation.state!=="submitting"){if(T.navigation.state==="idle"){qt(T.historyAction,T.location,{startUninterruptedRevalidation:!0});return}qt(re||T.historyAction,T.navigation.location,{overrideNavigation:T.navigation,enableViewTransition:_e===!0})}}async function qt(g,k,R){ce&&ce.abort(),ce=null,re=g,Ue=(R&&R.startUninterruptedRevalidation)===!0,so(T.location,T.matches),Se=(R&&R.preventScrollReset)===!0,_e=(R&&R.enableViewTransition)===!0;let O=m||d,W=R&&R.overrideNavigation,le=R!=null&&R.initialHydration&&T.matches&&T.matches.length>0&&!fe?T.matches:vr(O,k,v),ue=(R&&R.flushSync)===!0;if(le&&T.initialized&&!be&&bp(T.location,k)&&!(R&&R.submission&&Gt(R.submission.formMethod))){Bt(k,{matches:le},{flushSync:ue});return}let q=er(le,O,k.pathname);if(q.active&&q.matches&&(le=q.matches),!le){let{error:Le,notFoundMatches:Ce,route:He}=en(k.pathname);Bt(k,{matches:Ce,loaderData:{},errors:{[He.id]:Le}},{flushSync:ue});return}ce=new AbortController;let b=Gr(o.history,k,ce.signal,R&&R.submission),X;if(R&&R.pendingError)X=[gr(le).route.id,{type:Me.error,error:R.pendingError}];else if(R&&R.submission&&Gt(R.submission.formMethod)){let Le=await nl(b,k,R.submission,le,q.active,{replace:R.replace,flushSync:ue});if(Le.shortCircuited)return;if(Le.pendingActionResult){let[Ce,He]=Le.pendingActionResult;if(Lt(He)&&Gl(He.error)&&He.error.status===404){ce=null,Bt(k,{matches:Le.matches,loaderData:{},errors:{[Ce]:He.error}});return}}le=Le.matches||le,X=Le.pendingActionResult,W=ms(k,R.submission),ue=!1,q.active=!1,b=Gr(o.history,b.url,b.signal)}let{shortCircuited:G,matches:me,loaderData:we,errors:rt}=await lo(b,k,le,q.active,W,R&&R.submission,R&&R.fetcherSubmission,R&&R.replace,R&&R.initialHydration===!0,ue,X);G||(ce=null,Bt(k,Ye({matches:me||le},Tf(X),{loaderData:we,errors:rt})))}async function nl(g,k,R,O,W,le){le===void 0&&(le={}),bn();let ue=om(k,R);if(it({navigation:ue},{flushSync:le.flushSync===!0}),W){let X=await Dn(O,k.pathname,g.signal);if(X.type==="aborted")return{shortCircuited:!0};if(X.type==="error"){let G=gr(X.partialMatches).route.id;return{matches:X.partialMatches,pendingActionResult:[G,{type:Me.error,error:X.error}]}}else if(X.matches)O=X.matches;else{let{notFoundMatches:G,error:me,route:we}=en(k.pathname);return{matches:G,pendingActionResult:[we.id,{type:Me.error,error:me}]}}}let q,b=Xl(O,k);if(!b.route.action&&!b.route.lazy)q={type:Me.error,error:Ct(405,{method:g.method,pathname:k.pathname,routeId:b.route.id})};else if(q=(await En("action",T,g,[b],O,null))[b.route.id],g.signal.aborted)return{shortCircuited:!0};if(yr(q)){let X;return le&&le.replace!=null?X=le.replace:X=Cf(q.response.headers.get("Location"),new URL(g.url),v,o.history)===T.location.pathname+T.location.search,await $t(g,q,!0,{submission:R,replace:X}),{shortCircuited:!0}}if(Zn(q))throw Ct(400,{type:"defer-action"});if(Lt(q)){let X=gr(O,b.route.id);return(le&&le.replace)!==!0&&(re=tt.Push),{matches:O,pendingActionResult:[X.route.id,q]}}return{matches:O,pendingActionResult:[b.route.id,q]}}async function lo(g,k,R,O,W,le,ue,q,b,X,G){let me=W||ms(k,le),we=le||ue||jf(me),rt=!Ue&&(!E.v7_partialHydration||!b);if(O){if(rt){let Fe=xr(G);it(Ye({navigation:me},Fe!==void 0?{actionData:Fe}:{}),{flushSync:X})}let xe=await Dn(R,k.pathname,g.signal);if(xe.type==="aborted")return{shortCircuited:!0};if(xe.type==="error"){let Fe=gr(xe.partialMatches).route.id;return{matches:xe.partialMatches,loaderData:{},errors:{[Fe]:xe.error}}}else if(xe.matches)R=xe.matches;else{let{error:Fe,notFoundMatches:ct,route:rr}=en(k.pathname);return{matches:ct,loaderData:{},errors:{[rr.id]:Fe}}}}let Le=m||d,[Ce,He]=xf(o.history,T,R,we,k,E.v7_partialHydration&&b===!0,E.v7_skipActionErrorRevalidation,be,nt,Oe,pe,he,M,Le,v,G);if(tn(xe=>!(R&&R.some(Fe=>Fe.route.id===xe))||Ce&&Ce.some(Fe=>Fe.route.id===xe)),K=++oe,Ce.length===0&&He.length===0){let xe=io();return Bt(k,Ye({matches:R,loaderData:{},errors:G&&Lt(G[1])?{[G[0]]:G[1].error}:null},Tf(G),xe?{fetchers:new Map(T.fetchers)}:{}),{flushSync:X}),{shortCircuited:!0}}if(rt){let xe={};if(!O){xe.navigation=me;let Fe=xr(G);Fe!==void 0&&(xe.actionData=Fe)}He.length>0&&(xe.fetchers=$n(He)),it(xe,{flushSync:X})}He.forEach(xe=>{Jt(xe.key),xe.controller&&J.set(xe.key,xe.controller)});let sn=()=>He.forEach(xe=>Jt(xe.key));ce&&ce.signal.addEventListener("abort",sn);let{loaderResults:nr,fetcherResults:Ht}=await ll(T,R,Ce,He,g);if(g.signal.aborted)return{shortCircuited:!0};ce&&ce.signal.removeEventListener("abort",sn),He.forEach(xe=>J.delete(xe.key));let Re=vi(nr);if(Re)return await $t(g,Re.result,!0,{replace:q}),{shortCircuited:!0};if(Re=vi(Ht),Re)return M.add(Re.key),await $t(g,Re.result,!0,{replace:q}),{shortCircuited:!0};let{loaderData:ul,errors:un}=Rf(T,R,nr,G,He,Ht,ge);ge.forEach((xe,Fe)=>{xe.subscribe(ct=>{(ct||xe.done)&&ge.delete(Fe)})}),E.v7_partialHydration&&b&&T.errors&&(un=Ye({},T.errors,un));let nn=io(),cn=Er(K),Dr=nn||cn||He.length>0;return Ye({matches:R,loaderData:ul,errors:un},Dr?{fetchers:new Map(T.fetchers)}:{})}function xr(g){if(g&&!Lt(g[1]))return{[g[0]]:g[1].data};if(T.actionData)return Object.keys(T.actionData).length===0?null:T.actionData}function $n(g){return g.forEach(k=>{let R=T.fetchers.get(k.key),O=Ql(void 0,R?R.data:void 0);T.fetchers.set(k.key,O)}),new Map(T.fetchers)}function xn(g,k,R,O){if(c)throw new Error("router.fetch() was called during the server render, but it shouldn't be. You are likely calling a useFetcher() method in the body of your component. Try moving it to a useEffect or a callback.");Jt(g);let W=(O&&O.flushSync)===!0,le=m||d,ue=ks(T.location,T.matches,v,E.v7_prependBasename,R,E.v7_relativeSplatPath,k,O==null?void 0:O.relative),q=vr(le,ue,v),b=er(q,le,ue);if(b.active&&b.matches&&(q=b.matches),!q){Mt(g,k,Ct(404,{pathname:ue}),{flushSync:W});return}let{path:X,submission:G,error:me}=kf(E.v7_normalizeFormMethod,!0,ue,O);if(me){Mt(g,k,me,{flushSync:W});return}let we=Xl(q,X),rt=(O&&O.preventScrollReset)===!0;if(G&&Gt(G.formMethod)){rl(g,k,X,we,q,b.active,W,rt,G);return}he.set(g,{routeId:k,path:X}),oo(g,k,X,we,q,b.active,W,rt,G)}async function rl(g,k,R,O,W,le,ue,q,b){bn(),he.delete(g);function X(Ae){if(!Ae.route.action&&!Ae.route.lazy){let Rn=Ct(405,{method:b.formMethod,pathname:R,routeId:k});return Mt(g,k,Rn,{flushSync:ue}),!0}return!1}if(!le&&X(O))return;let G=T.fetchers.get(g);Dt(g,im(b,G),{flushSync:ue});let me=new AbortController,we=Gr(o.history,R,me.signal,b);if(le){let Ae=await Dn(W,new URL(we.url).pathname,we.signal,g);if(Ae.type==="aborted")return;if(Ae.type==="error"){Mt(g,k,Ae.error,{flushSync:ue});return}else if(Ae.matches){if(W=Ae.matches,O=Xl(W,R),X(O))return}else{Mt(g,k,Ct(404,{pathname:R}),{flushSync:ue});return}}J.set(g,me);let rt=oe,Ce=(await En("action",T,we,[O],W,g))[O.route.id];if(we.signal.aborted){J.get(g)===me&&J.delete(g);return}if(E.v7_fetcherPersist&&pe.has(g)){if(yr(Ce)||Lt(Ce)){Dt(g,Xn(void 0));return}}else{if(yr(Ce))if(J.delete(g),K>rt){Dt(g,Xn(void 0));return}else return M.add(g),Dt(g,Ql(b)),$t(we,Ce,!1,{fetcherSubmission:b,preventScrollReset:q});if(Lt(Ce)){Mt(g,k,Ce.error);return}}if(Zn(Ce))throw Ct(400,{type:"defer-action"});let He=T.navigation.location||T.location,sn=Gr(o.history,He,me.signal),nr=m||d,Ht=T.navigation.state!=="idle"?vr(nr,T.navigation.location,v):T.matches;Ne(Ht,"Didn't find any matches after fetcher action");let Re=++oe;w.set(g,Re);let ul=Ql(b,Ce.data);T.fetchers.set(g,ul);let[un,nn]=xf(o.history,T,Ht,b,He,!1,E.v7_skipActionErrorRevalidation,be,nt,Oe,pe,he,M,nr,v,[O.route.id,Ce]);nn.filter(Ae=>Ae.key!==g).forEach(Ae=>{let Rn=Ae.key,co=T.fetchers.get(Rn),Ri=Ql(void 0,co?co.data:void 0);T.fetchers.set(Rn,Ri),Jt(Rn),Ae.controller&&J.set(Rn,Ae.controller)}),it({fetchers:new Map(T.fetchers)});let cn=()=>nn.forEach(Ae=>Jt(Ae.key));me.signal.addEventListener("abort",cn);let{loaderResults:Dr,fetcherResults:xe}=await ll(T,Ht,un,nn,sn);if(me.signal.aborted)return;me.signal.removeEventListener("abort",cn),w.delete(g),J.delete(g),nn.forEach(Ae=>J.delete(Ae.key));let Fe=vi(Dr);if(Fe)return $t(sn,Fe.result,!1,{preventScrollReset:q});if(Fe=vi(xe),Fe)return M.add(Fe.key),$t(sn,Fe.result,!1,{preventScrollReset:q});let{loaderData:ct,errors:rr}=Rf(T,Ht,Dr,void 0,nn,xe,ge);if(T.fetchers.has(g)){let Ae=Xn(Ce.data);T.fetchers.set(g,Ae)}Er(Re),T.navigation.state==="loading"&&Re>K?(Ne(re,"Expected pending action"),ce&&ce.abort(),Bt(T.navigation.location,{matches:Ht,loaderData:ct,errors:rr,fetchers:new Map(T.fetchers)})):(it({errors:rr,loaderData:Af(T.loaderData,ct,Ht,rr),fetchers:new Map(T.fetchers)}),be=!1)}async function oo(g,k,R,O,W,le,ue,q,b){let X=T.fetchers.get(g);Dt(g,Ql(b,X?X.data:void 0),{flushSync:ue});let G=new AbortController,me=Gr(o.history,R,G.signal);if(le){let Ce=await Dn(W,new URL(me.url).pathname,me.signal,g);if(Ce.type==="aborted")return;if(Ce.type==="error"){Mt(g,k,Ce.error,{flushSync:ue});return}else if(Ce.matches)W=Ce.matches,O=Xl(W,R);else{Mt(g,k,Ct(404,{pathname:R}),{flushSync:ue});return}}J.set(g,G);let we=oe,Le=(await En("loader",T,me,[O],W,g))[O.route.id];if(Zn(Le)&&(Le=await Vs(Le,me.signal,!0)||Le),J.get(g)===G&&J.delete(g),!me.signal.aborted){if(pe.has(g)){Dt(g,Xn(void 0));return}if(yr(Le))if(K>we){Dt(g,Xn(void 0));return}else{M.add(g),await $t(me,Le,!1,{preventScrollReset:q});return}if(Lt(Le)){Mt(g,k,Le.error);return}Ne(!Zn(Le),"Unhandled fetcher deferred data"),Dt(g,Xn(Le.data))}}async function $t(g,k,R,O){let{submission:W,fetcherSubmission:le,preventScrollReset:ue,replace:q}=O===void 0?{}:O;k.response.headers.has("X-Remix-Revalidate")&&(be=!0);let b=k.response.headers.get("Location");Ne(b,"Expected a Location header on the redirect Response"),b=Cf(b,new URL(g.url),v,o.history);let X=Zl(T.location,b,{_isRedirect:!0});if(s){let Ce=!1;if(k.response.headers.has("X-Remix-Reload-Document"))Ce=!0;else if(Ts.test(b)){const He=o.history.createURL(b);Ce=He.origin!==a.location.origin||wn(He.pathname,v)==null}if(Ce){q?a.location.replace(b):a.location.assign(b);return}}ce=null;let G=q===!0||k.response.headers.has("X-Remix-Replace")?tt.Replace:tt.Push,{formMethod:me,formAction:we,formEncType:rt}=T.navigation;!W&&!le&&me&&we&&rt&&(W=jf(T.navigation));let Le=W||le;if(Up.has(k.response.status)&&Le&&Gt(Le.formMethod))await qt(G,X,{submission:Ye({},Le,{formAction:b}),preventScrollReset:ue||Se,enableViewTransition:R?_e:void 0});else{let Ce=ms(X,W);await qt(G,X,{overrideNavigation:Ce,fetcherSubmission:le,preventScrollReset:ue||Se,enableViewTransition:R?_e:void 0})}}async function En(g,k,R,O,W,le){let ue,q={};try{ue=await Xp(S,g,k,R,O,W,le,h,f)}catch(b){return O.forEach(X=>{q[X.route.id]={type:Me.error,error:b}}),q}for(let[b,X]of Object.entries(ue))if(em(X)){let G=X.result;q[b]={type:Me.redirect,response:qp(G,R,b,W,v,E.v7_relativeSplatPath)}}else q[b]=await Gp(X);return q}async function ll(g,k,R,O,W){let le=g.matches,ue=En("loader",g,W,R,k,null),q=Promise.all(O.map(async G=>{if(G.matches&&G.match&&G.controller){let we=(await En("loader",g,Gr(o.history,G.path,G.controller.signal),[G.match],G.matches,G.key))[G.match.route.id];return{[G.key]:we}}else return Promise.resolve({[G.key]:{type:Me.error,error:Ct(404,{pathname:G.path})}})})),b=await ue,X=(await q).reduce((G,me)=>Object.assign(G,me),{});return await Promise.all([rm(k,b,W.signal,le,g.loaderData),lm(k,X,O)]),{loaderResults:b,fetcherResults:X}}function bn(){be=!0,nt.push(...tn()),he.forEach((g,k)=>{J.has(k)&&Oe.add(k),Jt(k)})}function Dt(g,k,R){R===void 0&&(R={}),T.fetchers.set(g,k),it({fetchers:new Map(T.fetchers)},{flushSync:(R&&R.flushSync)===!0})}function Mt(g,k,R,O){O===void 0&&(O={});let W=gr(T.matches,k);bt(g),it({errors:{[W.route.id]:R},fetchers:new Map(T.fetchers)},{flushSync:(O&&O.flushSync)===!0})}function Pn(g){return ve.set(g,(ve.get(g)||0)+1),pe.has(g)&&pe.delete(g),T.fetchers.get(g)||Bp}function bt(g){let k=T.fetchers.get(g);J.has(g)&&!(k&&k.state==="loading"&&w.has(g))&&Jt(g),he.delete(g),w.delete(g),M.delete(g),E.v7_fetcherPersist&&pe.delete(g),Oe.delete(g),T.fetchers.delete(g)}function Di(g){let k=(ve.get(g)||0)-1;k<=0?(ve.delete(g),pe.add(g),E.v7_fetcherPersist||bt(g)):ve.set(g,k),it({fetchers:new Map(T.fetchers)})}function Jt(g){let k=J.get(g);k&&(k.abort(),J.delete(g))}function ol(g){for(let k of g){let R=Pn(k),O=Xn(R.data);T.fetchers.set(k,O)}}function io(){let g=[],k=!1;for(let R of M){let O=T.fetchers.get(R);Ne(O,"Expected fetcher: "+R),O.state==="loading"&&(M.delete(R),g.push(R),k=!0)}return ol(g),k}function Er(g){let k=[];for(let[R,O]of w)if(O<g){let W=T.fetchers.get(R);Ne(W,"Expected fetcher: "+R),W.state==="loading"&&(Jt(R),w.delete(R),k.push(R))}return ol(k),k.length>0}function il(g,k){let R=T.blockers.get(g)||Wl;return Ee.get(g)!==k&&Ee.set(g,k),R}function Pr(g){T.blockers.delete(g),Ee.delete(g)}function Cn(g,k){let R=T.blockers.get(g)||Wl;Ne(R.state==="unblocked"&&k.state==="blocked"||R.state==="blocked"&&k.state==="blocked"||R.state==="blocked"&&k.state==="proceeding"||R.state==="blocked"&&k.state==="unblocked"||R.state==="proceeding"&&k.state==="unblocked","Invalid blocker state transition: "+R.state+" -> "+k.state);let O=new Map(T.blockers);O.set(g,k),it({blockers:O})}function Cr(g){let{currentLocation:k,nextLocation:R,historyAction:O}=g;if(Ee.size===0)return;Ee.size>1&&Nr(!1,"A router only supports one blocker at a time");let W=Array.from(Ee.entries()),[le,ue]=W[W.length-1],q=T.blockers.get(le);if(!(q&&q.state==="proceeding")&&ue({currentLocation:k,nextLocation:R,historyAction:O}))return le}function en(g){let k=Ct(404,{pathname:g}),R=m||d,{matches:O,route:W}=Vf(R);return tn(),{notFoundMatches:O,route:W,error:k}}function tn(g){let k=[];return ge.forEach((R,O)=>{(!g||g(O))&&(R.cancel(),k.push(O),ge.delete(O))}),k}function ao(g,k,R){if(I=g,j=k,A=R||null,!te&&T.navigation===ps){te=!0;let O=sl(T.location,T.matches);O!=null&&it({restoreScrollPosition:O})}return()=>{I=null,j=null,A=null}}function al(g,k){return A&&A(g,k.map(O=>Np(O,T.loaderData)))||g.key}function so(g,k){if(I&&j){let R=al(g,k);I[R]=j()}}function sl(g,k){if(I){let R=al(g,k),O=I[R];if(typeof O=="number")return O}return null}function er(g,k,R){if(C)if(g){if(Object.keys(g[0].params).length>0)return{active:!0,matches:yi(k,R,v,!0)}}else return{active:!0,matches:yi(k,R,v,!0)||[]};return{active:!1,matches:null}}async function Dn(g,k,R,O){if(!C)return{type:"success",matches:g};let W=g;for(;;){let le=m==null,ue=m||d,q=h;try{await C({signal:R,path:k,matches:W,fetcherKey:O,patch:(G,me)=>{R.aborted||Pf(G,me,ue,q,f)}})}catch(G){return{type:"error",error:G,partialMatches:W}}finally{le&&!R.aborted&&(d=[...d])}if(R.aborted)return{type:"aborted"};let b=vr(ue,k,v);if(b)return{type:"success",matches:b};let X=yi(ue,k,v,!0);if(!X||W.length===X.length&&W.every((G,me)=>G.route.id===X[me].route.id))return{type:"success",matches:null};W=X}}function uo(g){h={},m=Ni(g,f,void 0,h)}function tr(g,k){let R=m==null;Pf(g,k,m||d,h,f),R&&(d=[...d],it({}))}return ze={get basename(){return v},get future(){return E},get state(){return T},get routes(){return d},get window(){return a},initialize:Be,subscribe:kr,enableScrollRestoration:ao,navigate:Sr,fetch:xn,revalidate:ro,createHref:g=>o.history.createHref(g),encodeLocation:g=>o.history.encodeLocation(g),getFetcher:Pn,deleteFetcher:Di,dispose:gt,getBlocker:il,deleteBlocker:Pr,patchRoutes:tr,_internalFetchControllers:J,_internalActiveDeferreds:ge,_internalSetRoutes:uo},ze}function Wp(o){return o!=null&&("formData"in o&&o.formData!=null||"body"in o&&o.body!==void 0)}function ks(o,a,s,c,f,h,d,m){let v,S;if(d){v=[];for(let E of a)if(v.push(E),E.route.id===d){S=E;break}}else v=a,S=a[a.length-1];let C=Rs(f||".",Ds(v,h),wn(o.pathname,s)||o.pathname,m==="path");if(f==null&&(C.search=o.search,C.hash=o.hash),(f==null||f===""||f===".")&&S){let E=Ls(C.search);if(S.route.index&&!E)C.search=C.search?C.search.replace(/^\?/,"?index&"):"?index";else if(!S.route.index&&E){let V=new URLSearchParams(C.search),_=V.getAll("index");V.delete("index"),_.filter(A=>A).forEach(A=>V.append("index",A));let I=V.toString();C.search=I?"?"+I:""}}return c&&s!=="/"&&(C.pathname=C.pathname==="/"?s:Nn([s,C.pathname])),wr(C)}function kf(o,a,s,c){if(!c||!Wp(c))return{path:s};if(c.formMethod&&!nm(c.formMethod))return{path:s,error:Ct(405,{method:c.formMethod})};let f=()=>({path:s,error:Ct(400,{type:"invalid-body"})}),h=c.formMethod||"get",d=o?h.toUpperCase():h.toLowerCase(),m=bf(s);if(c.body!==void 0){if(c.formEncType==="text/plain"){if(!Gt(d))return f();let V=typeof c.body=="string"?c.body:c.body instanceof FormData||c.body instanceof URLSearchParams?Array.from(c.body.entries()).reduce((_,I)=>{let[A,j]=I;return""+_+A+"="+j+`
`},""):String(c.body);return{path:s,submission:{formMethod:d,formAction:m,formEncType:c.formEncType,formData:void 0,json:void 0,text:V}}}else if(c.formEncType==="application/json"){if(!Gt(d))return f();try{let V=typeof c.body=="string"?JSON.parse(c.body):c.body;return{path:s,submission:{formMethod:d,formAction:m,formEncType:c.formEncType,formData:void 0,json:V,text:void 0}}}catch{return f()}}}Ne(typeof FormData=="function","FormData is not available in this environment");let v,S;if(c.formData)v=xs(c.formData),S=c.formData;else if(c.body instanceof FormData)v=xs(c.body),S=c.body;else if(c.body instanceof URLSearchParams)v=c.body,S=Df(v);else if(c.body==null)v=new URLSearchParams,S=new FormData;else try{v=new URLSearchParams(c.body),S=Df(v)}catch{return f()}let C={formMethod:d,formAction:m,formEncType:c&&c.formEncType||"application/x-www-form-urlencoded",formData:S,json:void 0,text:void 0};if(Gt(C.formMethod))return{path:s,submission:C};let E=Sn(s);return a&&E.search&&Ls(E.search)&&v.append("index",""),E.search="?"+v,{path:wr(E),submission:C}}function Sf(o,a,s){s===void 0&&(s=!1);let c=o.findIndex(f=>f.route.id===a);return c>=0?o.slice(0,s?c+1:c):o}function xf(o,a,s,c,f,h,d,m,v,S,C,E,V,_,I,A){let j=A?Lt(A[1])?A[1].error:A[1].data:void 0,te=o.createURL(a.location),Q=o.createURL(f),fe=s;h&&a.errors?fe=Sf(s,Object.keys(a.errors)[0],!0):A&&Lt(A[1])&&(fe=Sf(s,A[0]));let se=A?A[1].statusCode:void 0,ke=d&&se&&se>=400,ze=fe.filter((re,Se)=>{let{route:ce}=re;if(ce.lazy)return!0;if(ce.loader==null)return!1;if(h)return Ss(ce,a.loaderData,a.errors);if(Qp(a.loaderData,a.matches[Se],re)||v.some(Ie=>Ie===re.route.id))return!0;let _e=a.matches[Se],Ve=re;return Ef(re,Ye({currentUrl:te,currentParams:_e.params,nextUrl:Q,nextParams:Ve.params},c,{actionResult:j,actionStatus:se,defaultShouldRevalidate:ke?!1:m||te.pathname+te.search===Q.pathname+Q.search||te.search!==Q.search||qf(_e,Ve)}))}),T=[];return E.forEach((re,Se)=>{if(h||!s.some(Ue=>Ue.route.id===re.routeId)||C.has(Se))return;let ce=vr(_,re.path,I);if(!ce){T.push({key:Se,routeId:re.routeId,path:re.path,matches:null,match:null,controller:null});return}let _e=a.fetchers.get(Se),Ve=Xl(ce,re.path),Ie=!1;V.has(Se)?Ie=!1:S.has(Se)?(S.delete(Se),Ie=!0):_e&&_e.state!=="idle"&&_e.data===void 0?Ie=m:Ie=Ef(Ve,Ye({currentUrl:te,currentParams:a.matches[a.matches.length-1].params,nextUrl:Q,nextParams:s[s.length-1].params},c,{actionResult:j,actionStatus:se,defaultShouldRevalidate:ke?!1:m})),Ie&&T.push({key:Se,routeId:re.routeId,path:re.path,matches:ce,match:Ve,controller:new AbortController})}),[ze,T]}function Ss(o,a,s){if(o.lazy)return!0;if(!o.loader)return!1;let c=a!=null&&a[o.id]!==void 0,f=s!=null&&s[o.id]!==void 0;return!c&&f?!1:typeof o.loader=="function"&&o.loader.hydrate===!0?!0:!c&&!f}function Qp(o,a,s){let c=!a||s.route.id!==a.route.id,f=o[s.route.id]===void 0;return c||f}function qf(o,a){let s=o.route.path;return o.pathname!==a.pathname||s!=null&&s.endsWith("*")&&o.params["*"]!==a.params["*"]}function Ef(o,a){if(o.route.shouldRevalidate){let s=o.route.shouldRevalidate(a);if(typeof s=="boolean")return s}return a.defaultShouldRevalidate}function Pf(o,a,s,c,f){var h;let d;if(o){let S=c[o];Ne(S,"No route found to patch children into: routeId = "+o),S.children||(S.children=[]),d=S.children}else d=s;let m=a.filter(S=>!d.some(C=>$f(S,C))),v=Ni(m,f,[o||"_","patch",String(((h=d)==null?void 0:h.length)||"0")],c);d.push(...v)}function $f(o,a){return"id"in o&&"id"in a&&o.id===a.id?!0:o.index===a.index&&o.path===a.path&&o.caseSensitive===a.caseSensitive?(!o.children||o.children.length===0)&&(!a.children||a.children.length===0)?!0:o.children.every((s,c)=>{var f;return(f=a.children)==null?void 0:f.some(h=>$f(s,h))}):!1}async function Kp(o,a,s){if(!o.lazy)return;let c=await o.lazy();if(!o.lazy)return;let f=s[o.id];Ne(f,"No route found in manifest");let h={};for(let d in c){let v=f[d]!==void 0&&d!=="hasErrorBoundary";Nr(!v,'Route "'+f.id+'" has a static property "'+d+'" defined but its lazy function is also returning a value for this property. '+('The lazy route property "'+d+'" will be ignored.')),!v&&!gp.has(d)&&(h[d]=c[d])}Object.assign(f,h),Object.assign(f,Ye({},a(f),{lazy:void 0}))}async function Yp(o){let{matches:a}=o,s=a.filter(f=>f.shouldLoad);return(await Promise.all(s.map(f=>f.resolve()))).reduce((f,h,d)=>Object.assign(f,{[s[d].route.id]:h}),{})}async function Xp(o,a,s,c,f,h,d,m,v,S){let C=h.map(_=>_.route.lazy?Kp(_.route,v,m):void 0),E=h.map((_,I)=>{let A=C[I],j=f.some(Q=>Q.route.id===_.route.id);return Ye({},_,{shouldLoad:j,resolve:async Q=>(Q&&c.method==="GET"&&(_.route.lazy||_.route.loader)&&(j=!0),j?Zp(a,c,_,A,Q,S):Promise.resolve({type:Me.data,result:void 0}))})}),V=await o({matches:E,request:c,params:h[0].params,fetcherKey:d,context:S});try{await Promise.all(C)}catch{}return V}async function Zp(o,a,s,c,f,h){let d,m,v=S=>{let C,E=new Promise((I,A)=>C=A);m=()=>C(),a.signal.addEventListener("abort",m);let V=I=>typeof S!="function"?Promise.reject(new Error("You cannot call the handler for a route which defines a boolean "+('"'+o+'" [routeId: '+s.route.id+"]"))):S({request:a,params:s.params,context:h},...I!==void 0?[I]:[]),_=(async()=>{try{return{type:"data",result:await(f?f(A=>V(A)):V())}}catch(I){return{type:"error",result:I}}})();return Promise.race([_,E])};try{let S=s.route[o];if(c)if(S){let C,[E]=await Promise.all([v(S).catch(V=>{C=V}),c]);if(C!==void 0)throw C;d=E}else if(await c,S=s.route[o],S)d=await v(S);else if(o==="action"){let C=new URL(a.url),E=C.pathname+C.search;throw Ct(405,{method:a.method,pathname:E,routeId:s.route.id})}else return{type:Me.data,result:void 0};else if(S)d=await v(S);else{let C=new URL(a.url),E=C.pathname+C.search;throw Ct(404,{pathname:E})}Ne(d.result!==void 0,"You defined "+(o==="action"?"an action":"a loader")+" for route "+('"'+s.route.id+"\" but didn't return anything from your `"+o+"` ")+"function. Please return a value or `null`.")}catch(S){return{type:Me.error,result:S}}finally{m&&a.signal.removeEventListener("abort",m)}return d}async function Gp(o){let{result:a,type:s}=o;if(ed(a)){let E;try{let V=a.headers.get("Content-Type");V&&/\bapplication\/json\b/.test(V)?a.body==null?E=null:E=await a.json():E=await a.text()}catch(V){return{type:Me.error,error:V}}return s===Me.error?{type:Me.error,error:new ki(a.status,a.statusText,E),statusCode:a.status,headers:a.headers}:{type:Me.data,data:E,statusCode:a.status,headers:a.headers}}if(s===Me.error){if(Lf(a)){var c,f;if(a.data instanceof Error){var h,d;return{type:Me.error,error:a.data,statusCode:(h=a.init)==null?void 0:h.status,headers:(d=a.init)!=null&&d.headers?new Headers(a.init.headers):void 0}}return{type:Me.error,error:new ki(((c=a.init)==null?void 0:c.status)||500,void 0,a.data),statusCode:Gl(a)?a.status:void 0,headers:(f=a.init)!=null&&f.headers?new Headers(a.init.headers):void 0}}return{type:Me.error,error:a,statusCode:Gl(a)?a.status:void 0}}if(tm(a)){var m,v;return{type:Me.deferred,deferredData:a,statusCode:(m=a.init)==null?void 0:m.status,headers:((v=a.init)==null?void 0:v.headers)&&new Headers(a.init.headers)}}if(Lf(a)){var S,C;return{type:Me.data,data:a.data,statusCode:(S=a.init)==null?void 0:S.status,headers:(C=a.init)!=null&&C.headers?new Headers(a.init.headers):void 0}}return{type:Me.data,data:a}}function qp(o,a,s,c,f,h){let d=o.headers.get("Location");if(Ne(d,"Redirects returned/thrown from loaders/actions must have a Location header"),!Ts.test(d)){let m=c.slice(0,c.findIndex(v=>v.route.id===s)+1);d=ks(new URL(a.url),m,f,!0,d,h),o.headers.set("Location",d)}return o}function Cf(o,a,s,c){let f=["about:","blob:","chrome:","chrome-untrusted:","content:","data:","devtools:","file:","filesystem:","javascript:"];if(Ts.test(o)){let h=o,d=h.startsWith("//")?new URL(a.protocol+h):new URL(h);if(f.includes(d.protocol))throw new Error("Invalid redirect location");let m=wn(d.pathname,s)!=null;if(d.origin===a.origin&&m)return As(d.pathname)+d.search+d.hash}try{let h=c.createURL(o);if(f.includes(h.protocol))throw new Error("Invalid redirect location")}catch{}return o}function Gr(o,a,s,c){let f=o.createURL(bf(a)).toString(),h={signal:s};if(c&&Gt(c.formMethod)){let{formMethod:d,formEncType:m}=c;h.method=d.toUpperCase(),m==="application/json"?(h.headers=new Headers({"Content-Type":m}),h.body=JSON.stringify(c.json)):m==="text/plain"?h.body=c.text:m==="application/x-www-form-urlencoded"&&c.formData?h.body=xs(c.formData):h.body=c.formData}return new Request(f,h)}function xs(o){let a=new URLSearchParams;for(let[s,c]of o.entries())a.append(s,typeof c=="string"?c:c.name);return a}function Df(o){let a=new FormData;for(let[s,c]of o.entries())a.append(s,c);return a}function $p(o,a,s,c,f){let h={},d=null,m,v=!1,S={},C=s&&Lt(s[1])?s[1].error:void 0;return o.forEach(E=>{if(!(E.route.id in a))return;let V=E.route.id,_=a[V];if(Ne(!yr(_),"Cannot handle redirect results in processLoaderData"),Lt(_)){let I=_.error;C!==void 0&&(I=C,C=void 0),d=d||{};{let A=gr(o,V);d[A.route.id]==null&&(d[A.route.id]=I)}h[V]=void 0,v||(v=!0,m=Gl(_.error)?_.error.status:500),_.headers&&(S[V]=_.headers)}else Zn(_)?(c.set(V,_.deferredData),h[V]=_.deferredData.data,_.statusCode!=null&&_.statusCode!==200&&!v&&(m=_.statusCode),_.headers&&(S[V]=_.headers)):(h[V]=_.data,_.statusCode&&_.statusCode!==200&&!v&&(m=_.statusCode),_.headers&&(S[V]=_.headers))}),C!==void 0&&s&&(d={[s[0]]:C},h[s[0]]=void 0),{loaderData:h,errors:d,statusCode:m||200,loaderHeaders:S}}function Rf(o,a,s,c,f,h,d){let{loaderData:m,errors:v}=$p(a,s,c,d);return f.forEach(S=>{let{key:C,match:E,controller:V}=S,_=h[C];if(Ne(_,"Did not find corresponding fetcher result"),!(V&&V.signal.aborted))if(Lt(_)){let I=gr(o.matches,E==null?void 0:E.route.id);v&&v[I.route.id]||(v=Ye({},v,{[I.route.id]:_.error})),o.fetchers.delete(C)}else if(yr(_))Ne(!1,"Unhandled fetcher revalidation redirect");else if(Zn(_))Ne(!1,"Unhandled fetcher deferred data");else{let I=Xn(_.data);o.fetchers.set(C,I)}}),{loaderData:m,errors:v}}function Af(o,a,s,c){let f=Ye({},a);for(let h of s){let d=h.route.id;if(a.hasOwnProperty(d)?a[d]!==void 0&&(f[d]=a[d]):o[d]!==void 0&&h.route.loader&&(f[d]=o[d]),c&&c.hasOwnProperty(d))break}return f}function Tf(o){return o?Lt(o[1])?{actionData:{}}:{actionData:{[o[0]]:o[1].data}}:{}}function gr(o,a){return(a?o.slice(0,o.findIndex(c=>c.route.id===a)+1):[...o]).reverse().find(c=>c.route.hasErrorBoundary===!0)||o[0]}function Vf(o){let a=o.length===1?o[0]:o.find(s=>s.index||!s.path||s.path==="/")||{id:"__shim-error-route__"};return{matches:[{params:{},pathname:"",pathnameBase:"",route:a}],route:a}}function Ct(o,a){let{pathname:s,routeId:c,method:f,type:h,message:d}=a===void 0?{}:a,m="Unknown Server Error",v="Unknown @remix-run/router error";return o===400?(m="Bad Request",f&&s&&c?v="You made a "+f+' request to "'+s+'" but '+('did not provide a `loader` for route "'+c+'", ')+"so there is no way to handle the request.":h==="defer-action"?v="defer() is not supported in actions":h==="invalid-body"&&(v="Unable to encode submission body")):o===403?(m="Forbidden",v='Route "'+c+'" does not match URL "'+s+'"'):o===404?(m="Not Found",v='No route matches URL "'+s+'"'):o===405&&(m="Method Not Allowed",f&&s&&c?v="You made a "+f.toUpperCase()+' request to "'+s+'" but '+('did not provide an `action` for route "'+c+'", ')+"so there is no way to handle the request.":f&&(v='Invalid request method "'+f.toUpperCase()+'"')),new ki(o||500,m,new Error(v),!0)}function vi(o){let a=Object.entries(o);for(let s=a.length-1;s>=0;s--){let[c,f]=a[s];if(yr(f))return{key:c,result:f}}}function bf(o){let a=typeof o=="string"?Sn(o):o;return wr(Ye({},a,{hash:""}))}function bp(o,a){return o.pathname!==a.pathname||o.search!==a.search?!1:o.hash===""?a.hash!=="":o.hash===a.hash?!0:a.hash!==""}function em(o){return ed(o.result)&&_p.has(o.result.status)}function Zn(o){return o.type===Me.deferred}function Lt(o){return o.type===Me.error}function yr(o){return(o&&o.type)===Me.redirect}function Lf(o){return typeof o=="object"&&o!=null&&"type"in o&&"data"in o&&"init"in o&&o.type==="DataWithResponseInit"}function tm(o){let a=o;return a&&typeof a=="object"&&typeof a.data=="object"&&typeof a.subscribe=="function"&&typeof a.cancel=="function"&&typeof a.resolveData=="function"}function ed(o){return o!=null&&typeof o.status=="number"&&typeof o.statusText=="string"&&typeof o.headers=="object"&&typeof o.body<"u"}function nm(o){return Fp.has(o.toLowerCase())}function Gt(o){return Ip.has(o.toLowerCase())}async function rm(o,a,s,c,f){let h=Object.entries(a);for(let d=0;d<h.length;d++){let[m,v]=h[d],S=o.find(V=>(V==null?void 0:V.route.id)===m);if(!S)continue;let C=c.find(V=>V.route.id===S.route.id),E=C!=null&&!qf(C,S)&&(f&&f[S.route.id])!==void 0;Zn(v)&&E&&await Vs(v,s,!1).then(V=>{V&&(a[m]=V)})}}async function lm(o,a,s){for(let c=0;c<s.length;c++){let{key:f,routeId:h,controller:d}=s[c],m=a[f];o.find(S=>(S==null?void 0:S.route.id)===h)&&Zn(m)&&(Ne(d,"Expected an AbortController for revalidating fetcher deferred result"),await Vs(m,d.signal,!0).then(S=>{S&&(a[f]=S)}))}}async function Vs(o,a,s){if(s===void 0&&(s=!1),!await o.deferredData.resolveData(a)){if(s)try{return{type:Me.data,data:o.deferredData.unwrappedData}}catch(f){return{type:Me.error,error:f}}return{type:Me.data,data:o.deferredData.data}}}function Ls(o){return new URLSearchParams(o).getAll("index").some(a=>a==="")}function Xl(o,a){let s=typeof a=="string"?Sn(a).search:a.search;if(o[o.length-1].route.index&&Ls(s||""))return o[o.length-1];let c=Xf(o);return c[c.length-1]}function jf(o){let{formMethod:a,formAction:s,formEncType:c,text:f,formData:h,json:d}=o;if(!(!a||!s||!c)){if(f!=null)return{formMethod:a,formAction:s,formEncType:c,formData:void 0,json:void 0,text:f};if(h!=null)return{formMethod:a,formAction:s,formEncType:c,formData:h,json:void 0,text:void 0};if(d!==void 0)return{formMethod:a,formAction:s,formEncType:c,formData:void 0,json:d,text:void 0}}}function ms(o,a){return a?{state:"loading",location:o,formMethod:a.formMethod,formAction:a.formAction,formEncType:a.formEncType,formData:a.formData,json:a.json,text:a.text}:{state:"loading",location:o,formMethod:void 0,formAction:void 0,formEncType:void 0,formData:void 0,json:void 0,text:void 0}}function om(o,a){return{state:"submitting",location:o,formMethod:a.formMethod,formAction:a.formAction,formEncType:a.formEncType,formData:a.formData,json:a.json,text:a.text}}function Ql(o,a){return o?{state:"loading",formMethod:o.formMethod,formAction:o.formAction,formEncType:o.formEncType,formData:o.formData,json:o.json,text:o.text,data:a}:{state:"loading",formMethod:void 0,formAction:void 0,formEncType:void 0,formData:void 0,json:void 0,text:void 0,data:a}}function im(o,a){return{state:"submitting",formMethod:o.formMethod,formAction:o.formAction,formEncType:o.formEncType,formData:o.formData,json:o.json,text:o.text,data:a?a.data:void 0}}function Xn(o){return{state:"idle",formMethod:void 0,formAction:void 0,formEncType:void 0,formData:void 0,json:void 0,text:void 0,data:o}}function am(o,a){try{let s=o.sessionStorage.getItem(Gf);if(s){let c=JSON.parse(s);for(let[f,h]of Object.entries(c||{}))h&&Array.isArray(h)&&a.set(f,new Set(h||[]))}}catch{}}function sm(o,a){if(a.size>0){let s={};for(let[c,f]of a)s[c]=[...f];try{o.sessionStorage.setItem(Gf,JSON.stringify(s))}catch(c){Nr(!1,"Failed to save applied view transitions in sessionStorage ("+c+").")}}}/**
 * React Router v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Si(){return Si=Object.assign?Object.assign.bind():function(o){for(var a=1;a<arguments.length;a++){var s=arguments[a];for(var c in s)({}).hasOwnProperty.call(s,c)&&(o[c]=s[c])}return o},Si.apply(null,arguments)}const bl=z.createContext(null),js=z.createContext(null),Gn=z.createContext(null),Ms=z.createContext(null),qn=z.createContext({outlet:null,matches:[],isDataRoute:!1}),td=z.createContext(null);function um(o,a){let{relative:s}=a===void 0?{}:a;eo()||Ne(!1);let{basename:c,navigator:f}=z.useContext(Gn),{hash:h,pathname:d,search:m}=Ei(o,{relative:s}),v=d;return c!=="/"&&(v=d==="/"?c:Nn([c,d])),f.createHref({pathname:v,search:m,hash:h})}function eo(){return z.useContext(Ms)!=null}function tl(){return eo()||Ne(!1),z.useContext(Ms).location}function nd(o){z.useContext(Gn).static||z.useLayoutEffect(o)}function rd(){let{isDataRoute:o}=z.useContext(qn);return o?Sm():cm()}function cm(){eo()||Ne(!1);let o=z.useContext(bl),{basename:a,future:s,navigator:c}=z.useContext(Gn),{matches:f}=z.useContext(qn),{pathname:h}=tl(),d=JSON.stringify(Ds(f,s.v7_relativeSplatPath)),m=z.useRef(!1);return nd(()=>{m.current=!0}),z.useCallback(function(S,C){if(C===void 0&&(C={}),!m.current)return;if(typeof S=="number"){c.go(S);return}let E=Rs(S,JSON.parse(d),h,C.relative==="path");o==null&&a!=="/"&&(E.pathname=E.pathname==="/"?a:Nn([a,E.pathname])),(C.replace?c.replace:c.push)(E,C.state,C)},[a,c,d,h,o])}const ld=z.createContext(null);function to(){return z.useContext(ld)}function fm(o){let a=z.useContext(qn).outlet;return a&&z.createElement(ld.Provider,{value:o},a)}function Ei(o,a){let{relative:s}=a===void 0?{}:a,{future:c}=z.useContext(Gn),{matches:f}=z.useContext(qn),{pathname:h}=tl(),d=JSON.stringify(Ds(f,c.v7_relativeSplatPath));return z.useMemo(()=>Rs(o,JSON.parse(d),h,s==="path"),[o,d,h,s])}function dm(o,a,s,c){eo()||Ne(!1);let{navigator:f}=z.useContext(Gn),{matches:h}=z.useContext(qn),d=h[h.length-1],m=d?d.params:{};d&&d.pathname;let v=d?d.pathnameBase:"/";d&&d.route;let S=tl(),C;C=S;let E=C.pathname||"/",V=E;if(v!=="/"){let A=v.replace(/^\//,"").split("/");V="/"+E.replace(/^\//,"").split("/").slice(A.length).join("/")}let _=vr(o,{pathname:V});return gm(_&&_.map(A=>Object.assign({},A,{params:Object.assign({},m,A.params),pathname:Nn([v,f.encodeLocation?f.encodeLocation(A.pathname).pathname:A.pathname]),pathnameBase:A.pathnameBase==="/"?v:Nn([v,f.encodeLocation?f.encodeLocation(A.pathnameBase).pathname:A.pathnameBase])})),h,s,c)}function hm(){let o=km(),a=Gl(o)?o.status+" "+o.statusText:o instanceof Error?o.message:JSON.stringify(o),s=o instanceof Error?o.stack:null,f={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return z.createElement(z.Fragment,null,z.createElement("h2",null,"Unexpected Application Error!"),z.createElement("h3",{style:{fontStyle:"italic"}},a),s?z.createElement("pre",{style:f},s):null,null)}const pm=z.createElement(hm,null);class mm extends z.Component{constructor(a){super(a),this.state={location:a.location,revalidation:a.revalidation,error:a.error}}static getDerivedStateFromError(a){return{error:a}}static getDerivedStateFromProps(a,s){return s.location!==a.location||s.revalidation!=="idle"&&a.revalidation==="idle"?{error:a.error,location:a.location,revalidation:a.revalidation}:{error:a.error!==void 0?a.error:s.error,location:s.location,revalidation:a.revalidation||s.revalidation}}componentDidCatch(a,s){console.error("React Router caught the following error during render",a,s)}render(){return this.state.error!==void 0?z.createElement(qn.Provider,{value:this.props.routeContext},z.createElement(td.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function vm(o){let{routeContext:a,match:s,children:c}=o,f=z.useContext(bl);return f&&f.static&&f.staticContext&&(s.route.errorElement||s.route.ErrorBoundary)&&(f.staticContext._deepestRenderedBoundaryId=s.route.id),z.createElement(qn.Provider,{value:a},c)}function gm(o,a,s,c){var f;if(a===void 0&&(a=[]),s===void 0&&(s=null),c===void 0&&(c=null),o==null){var h;if(!s)return null;if(s.errors)o=s.matches;else if((h=c)!=null&&h.v7_partialHydration&&a.length===0&&!s.initialized&&s.matches.length>0)o=s.matches;else return null}let d=o,m=(f=s)==null?void 0:f.errors;if(m!=null){let C=d.findIndex(E=>E.route.id&&(m==null?void 0:m[E.route.id])!==void 0);C>=0||Ne(!1),d=d.slice(0,Math.min(d.length,C+1))}let v=!1,S=-1;if(s&&c&&c.v7_partialHydration)for(let C=0;C<d.length;C++){let E=d[C];if((E.route.HydrateFallback||E.route.hydrateFallbackElement)&&(S=C),E.route.id){let{loaderData:V,errors:_}=s,I=E.route.loader&&V[E.route.id]===void 0&&(!_||_[E.route.id]===void 0);if(E.route.lazy||I){v=!0,S>=0?d=d.slice(0,S+1):d=[d[0]];break}}}return d.reduceRight((C,E,V)=>{let _,I=!1,A=null,j=null;s&&(_=m&&E.route.id?m[E.route.id]:void 0,A=E.route.errorElement||pm,v&&(S<0&&V===0?(xm("route-fallback"),I=!0,j=null):S===V&&(I=!0,j=E.route.hydrateFallbackElement||null)));let te=a.concat(d.slice(0,V+1)),Q=()=>{let fe;return _?fe=A:I?fe=j:E.route.Component?fe=z.createElement(E.route.Component,null):E.route.element?fe=E.route.element:fe=C,z.createElement(vm,{match:E,routeContext:{outlet:C,matches:te,isDataRoute:s!=null},children:fe})};return s&&(E.route.ErrorBoundary||E.route.errorElement||V===0)?z.createElement(mm,{location:s.location,revalidation:s.revalidation,component:A,error:_,children:Q(),routeContext:{outlet:null,matches:te,isDataRoute:!0}}):Q()},null)}var od=(function(o){return o.UseBlocker="useBlocker",o.UseRevalidator="useRevalidator",o.UseNavigateStable="useNavigate",o})(od||{}),id=(function(o){return o.UseBlocker="useBlocker",o.UseLoaderData="useLoaderData",o.UseActionData="useActionData",o.UseRouteError="useRouteError",o.UseNavigation="useNavigation",o.UseRouteLoaderData="useRouteLoaderData",o.UseMatches="useMatches",o.UseRevalidator="useRevalidator",o.UseNavigateStable="useNavigate",o.UseRouteId="useRouteId",o})(id||{});function ym(o){let a=z.useContext(bl);return a||Ne(!1),a}function Nm(o){let a=z.useContext(js);return a||Ne(!1),a}function wm(o){let a=z.useContext(qn);return a||Ne(!1),a}function ad(o){let a=wm(),s=a.matches[a.matches.length-1];return s.route.id||Ne(!1),s.route.id}function km(){var o;let a=z.useContext(td),s=Nm(id.UseRouteError),c=ad();return a!==void 0?a:(o=s.errors)==null?void 0:o[c]}function Sm(){let{router:o}=ym(od.UseNavigateStable),a=ad(),s=z.useRef(!1);return nd(()=>{s.current=!0}),z.useCallback(function(f,h){h===void 0&&(h={}),s.current&&(typeof f=="number"?o.navigate(f):o.navigate(f,Si({fromRouteId:a},h)))},[o,a])}const Mf={};function xm(o,a,s){Mf[o]||(Mf[o]=!0)}function Em(o,a){o==null||o.v7_startTransition,(o==null?void 0:o.v7_relativeSplatPath)===void 0&&(!a||a.v7_relativeSplatPath),a&&(a.v7_fetcherPersist,a.v7_normalizeFormMethod,a.v7_partialHydration,a.v7_skipActionErrorRevalidation)}function Pm(o){return fm(o.context)}function Cm(o){let{basename:a="/",children:s=null,location:c,navigationType:f=tt.Pop,navigator:h,static:d=!1,future:m}=o;eo()&&Ne(!1);let v=a.replace(/^\/*/,"/"),S=z.useMemo(()=>({basename:v,navigator:h,static:d,future:Si({v7_relativeSplatPath:!1},m)}),[v,m,h,d]);typeof c=="string"&&(c=Sn(c));let{pathname:C="/",search:E="",hash:V="",state:_=null,key:I="default"}=c,A=z.useMemo(()=>{let j=wn(C,v);return j==null?null:{location:{pathname:j,search:E,hash:V,state:_,key:I},navigationType:f}},[v,C,E,V,_,I,f]);return A==null?null:z.createElement(Gn.Provider,{value:S},z.createElement(Ms.Provider,{children:s,value:A}))}new Promise(()=>{});function Dm(o){let a={hasErrorBoundary:o.ErrorBoundary!=null||o.errorElement!=null};return o.Component&&Object.assign(a,{element:z.createElement(o.Component),Component:void 0}),o.HydrateFallback&&Object.assign(a,{hydrateFallbackElement:z.createElement(o.HydrateFallback),HydrateFallback:void 0}),o.ErrorBoundary&&Object.assign(a,{errorElement:z.createElement(o.ErrorBoundary),ErrorBoundary:void 0}),a}/**
 * React Router DOM v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function br(){return br=Object.assign?Object.assign.bind():function(o){for(var a=1;a<arguments.length;a++){var s=arguments[a];for(var c in s)({}).hasOwnProperty.call(s,c)&&(o[c]=s[c])}return o},br.apply(null,arguments)}function sd(o,a){if(o==null)return{};var s={};for(var c in o)if({}.hasOwnProperty.call(o,c)){if(a.indexOf(c)!==-1)continue;s[c]=o[c]}return s}function Rm(o){return!!(o.metaKey||o.altKey||o.ctrlKey||o.shiftKey)}function Am(o,a){return o.button===0&&(!a||a==="_self")&&!Rm(o)}const Tm=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],Vm=["aria-current","caseSensitive","className","end","style","to","viewTransition","children"],Lm="6";try{window.__reactRouterVersion=Lm}catch{}function jm(o,a){return Hp({basename:void 0,future:br({},void 0,{v7_prependBasename:!0}),history:pp({window:void 0}),hydrationData:Mm(),routes:o,mapRouteProperties:Dm,dataStrategy:void 0,patchRoutesOnNavigation:void 0,window:void 0}).initialize()}function Mm(){var o;let a=(o=window)==null?void 0:o.__staticRouterHydrationData;return a&&a.errors&&(a=br({},a,{errors:zm(a.errors)})),a}function zm(o){if(!o)return null;let a=Object.entries(o),s={};for(let[c,f]of a)if(f&&f.__type==="RouteErrorResponse")s[c]=new ki(f.status,f.statusText,f.data,f.internal===!0);else if(f&&f.__type==="Error"){if(f.__subType){let h=window[f.__subType];if(typeof h=="function")try{let d=new h(f.message);d.stack="",s[c]=d}catch{}}if(s[c]==null){let h=new Error(f.message);h.stack="",s[c]=h}}else s[c]=f;return s}const ud=z.createContext({isTransitioning:!1}),Im=z.createContext(new Map),Om="startTransition",zf=ip[Om],Fm="flushSync",If=hp[Fm];function _m(o){zf?zf(o):o()}function Kl(o){If?If(o):o()}class Um{constructor(){this.status="pending",this.promise=new Promise((a,s)=>{this.resolve=c=>{this.status==="pending"&&(this.status="resolved",a(c))},this.reject=c=>{this.status==="pending"&&(this.status="rejected",s(c))}})}}function Bm(o){let{fallbackElement:a,router:s,future:c}=o,[f,h]=z.useState(s.state),[d,m]=z.useState(),[v,S]=z.useState({isTransitioning:!1}),[C,E]=z.useState(),[V,_]=z.useState(),[I,A]=z.useState(),j=z.useRef(new Map),{v7_startTransition:te}=c||{},Q=z.useCallback(re=>{te?_m(re):re()},[te]),fe=z.useCallback((re,Se)=>{let{deletedFetchers:ce,flushSync:_e,viewTransitionOpts:Ve}=Se;re.fetchers.forEach((Ue,be)=>{Ue.data!==void 0&&j.current.set(be,Ue.data)}),ce.forEach(Ue=>j.current.delete(Ue));let Ie=s.window==null||s.window.document==null||typeof s.window.document.startViewTransition!="function";if(!Ve||Ie){_e?Kl(()=>h(re)):Q(()=>h(re));return}if(_e){Kl(()=>{V&&(C&&C.resolve(),V.skipTransition()),S({isTransitioning:!0,flushSync:!0,currentLocation:Ve.currentLocation,nextLocation:Ve.nextLocation})});let Ue=s.window.document.startViewTransition(()=>{Kl(()=>h(re))});Ue.finished.finally(()=>{Kl(()=>{E(void 0),_(void 0),m(void 0),S({isTransitioning:!1})})}),Kl(()=>_(Ue));return}V?(C&&C.resolve(),V.skipTransition(),A({state:re,currentLocation:Ve.currentLocation,nextLocation:Ve.nextLocation})):(m(re),S({isTransitioning:!0,flushSync:!1,currentLocation:Ve.currentLocation,nextLocation:Ve.nextLocation}))},[s.window,V,C,j,Q]);z.useLayoutEffect(()=>s.subscribe(fe),[s,fe]),z.useEffect(()=>{v.isTransitioning&&!v.flushSync&&E(new Um)},[v]),z.useEffect(()=>{if(C&&d&&s.window){let re=d,Se=C.promise,ce=s.window.document.startViewTransition(async()=>{Q(()=>h(re)),await Se});ce.finished.finally(()=>{E(void 0),_(void 0),m(void 0),S({isTransitioning:!1})}),_(ce)}},[Q,d,C,s.window]),z.useEffect(()=>{C&&d&&f.location.key===d.location.key&&C.resolve()},[C,V,f.location,d]),z.useEffect(()=>{!v.isTransitioning&&I&&(m(I.state),S({isTransitioning:!0,flushSync:!1,currentLocation:I.currentLocation,nextLocation:I.nextLocation}),A(void 0))},[v.isTransitioning,I]),z.useEffect(()=>{},[]);let se=z.useMemo(()=>({createHref:s.createHref,encodeLocation:s.encodeLocation,go:re=>s.navigate(re),push:(re,Se,ce)=>s.navigate(re,{state:Se,preventScrollReset:ce==null?void 0:ce.preventScrollReset}),replace:(re,Se,ce)=>s.navigate(re,{replace:!0,state:Se,preventScrollReset:ce==null?void 0:ce.preventScrollReset})}),[s]),ke=s.basename||"/",ze=z.useMemo(()=>({router:s,navigator:se,static:!1,basename:ke}),[s,se,ke]),T=z.useMemo(()=>({v7_relativeSplatPath:s.future.v7_relativeSplatPath}),[s.future.v7_relativeSplatPath]);return z.useEffect(()=>Em(c,s.future),[c,s.future]),z.createElement(z.Fragment,null,z.createElement(bl.Provider,{value:ze},z.createElement(js.Provider,{value:f},z.createElement(Im.Provider,{value:j.current},z.createElement(ud.Provider,{value:v},z.createElement(Cm,{basename:ke,location:f.location,navigationType:f.historyAction,navigator:se,future:T},f.initialized||s.future.v7_partialHydration?z.createElement(Jm,{routes:s.routes,future:s.future,state:f}):a))))),null)}const Jm=z.memo(Hm);function Hm(o){let{routes:a,future:s,state:c}=o;return dm(a,void 0,c,s)}const Wm=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",Qm=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,cd=z.forwardRef(function(a,s){let{onClick:c,relative:f,reloadDocument:h,replace:d,state:m,target:v,to:S,preventScrollReset:C,viewTransition:E}=a,V=sd(a,Tm),{basename:_}=z.useContext(Gn),I,A=!1;if(typeof S=="string"&&Qm.test(S)&&(I=S,Wm))try{let fe=new URL(window.location.href),se=S.startsWith("//")?new URL(fe.protocol+S):new URL(S),ke=wn(se.pathname,_);se.origin===fe.origin&&ke!=null?S=ke+se.search+se.hash:A=!0}catch{}let j=um(S,{relative:f}),te=Xm(S,{replace:d,state:m,target:v,preventScrollReset:C,relative:f,viewTransition:E});function Q(fe){c&&c(fe),fe.defaultPrevented||te(fe)}return z.createElement("a",br({},V,{href:I||j,onClick:A||h?c:Q,ref:s,target:v}))}),Km=z.forwardRef(function(a,s){let{"aria-current":c="page",caseSensitive:f=!1,className:h="",end:d=!1,style:m,to:v,viewTransition:S,children:C}=a,E=sd(a,Vm),V=Ei(v,{relative:E.relative}),_=tl(),I=z.useContext(js),{navigator:A,basename:j}=z.useContext(Gn),te=I!=null&&Zm(V)&&S===!0,Q=A.encodeLocation?A.encodeLocation(V).pathname:V.pathname,fe=_.pathname,se=I&&I.navigation&&I.navigation.location?I.navigation.location.pathname:null;f||(fe=fe.toLowerCase(),se=se?se.toLowerCase():null,Q=Q.toLowerCase()),se&&j&&(se=wn(se,j)||se);const ke=Q!=="/"&&Q.endsWith("/")?Q.length-1:Q.length;let ze=fe===Q||!d&&fe.startsWith(Q)&&fe.charAt(ke)==="/",T=se!=null&&(se===Q||!d&&se.startsWith(Q)&&se.charAt(Q.length)==="/"),re={isActive:ze,isPending:T,isTransitioning:te},Se=ze?c:void 0,ce;typeof h=="function"?ce=h(re):ce=[h,ze?"active":null,T?"pending":null,te?"transitioning":null].filter(Boolean).join(" ");let _e=typeof m=="function"?m(re):m;return z.createElement(cd,br({},E,{"aria-current":Se,className:ce,ref:s,style:_e,to:v,viewTransition:S}),typeof C=="function"?C(re):C)});var Es;(function(o){o.UseScrollRestoration="useScrollRestoration",o.UseSubmit="useSubmit",o.UseSubmitFetcher="useSubmitFetcher",o.UseFetcher="useFetcher",o.useViewTransitionState="useViewTransitionState"})(Es||(Es={}));var Of;(function(o){o.UseFetcher="useFetcher",o.UseFetchers="useFetchers",o.UseScrollRestoration="useScrollRestoration"})(Of||(Of={}));function Ym(o){let a=z.useContext(bl);return a||Ne(!1),a}function Xm(o,a){let{target:s,replace:c,state:f,preventScrollReset:h,relative:d,viewTransition:m}=a===void 0?{}:a,v=rd(),S=tl(),C=Ei(o,{relative:d});return z.useCallback(E=>{if(Am(E,s)){E.preventDefault();let V=c!==void 0?c:wr(S)===wr(C);v(o,{replace:V,state:f,preventScrollReset:h,relative:d,viewTransition:m})}},[S,v,C,c,f,s,o,h,d,m])}function Zm(o,a){a===void 0&&(a={});let s=z.useContext(ud);s==null&&Ne(!1);let{basename:c}=Ym(Es.useViewTransitionState),f=Ei(o,{relative:a.relative});if(!s.isTransitioning)return!1;let h=wn(s.currentLocation.pathname,c)||s.currentLocation.pathname,d=wn(s.nextLocation.pathname,c)||s.nextLocation.pathname;return wi(f.pathname,d)!=null||wi(f.pathname,h)!=null}const ql="エキコサスセタチテハヒフヘムヨロワンㄹㅇ力",$r="ㅏㅐㅑㅒㅓㅔㅕㅖㅣㅗㅛㅜㅠㅡ",fd=983040,Ps=ql.length+1;function kn(o){const a=[...o];let s="";for(let c=0;c<a.length;c++){const f=ql.indexOf(a[c]),h=$r.indexOf(a[c+1]);if(f<0||h<0){s+=a[c];continue}let d=ql.indexOf(a[c+2]);$r.includes(a[c+3]||" ")&&(d=-1),s+=String.fromCodePoint(fd+(f*$r.length+h)*Ps+d+1),c+=d<0?1:2}return s}const jt=o=>o.replace(/[\u{F0000}-\u{F3FFF}]/gu,a=>{const s=a.codePointAt(0)-fd,c=Math.floor(s/Ps),f=s%Ps;return ql[Math.floor(c/$r.length)]+$r[c%$r.length]+(f?ql[f-1]:"")});function Gm(o,a){let s=0,c=0;for(const f of o){if(c>=a)break;c+=jt(f).length,s+=f.length}return s}const qm={Kar:"力ㅏㄹ",Han:"ハㅏン",Yongham:"ヨㅗㅇハㅏム",Shiyongham:"サハㅣヨㅗㅇハㅏム",Sekai:"サㅔ力ㅏㅣ",Kana:"力ㅏンㅏ",Yinee:"ヨㅣンㅣ"},$m={八:"ハ",匕:"ヒ",口:"ロ",工:"エ",l:"ㄹ"},bm={N:"noun",V:"verb",ADJ:"adjective",ADV:"adverb",NUM:"numeral",C:"conjunction",PPR:"proper noun",AFF:"affix",P:"pronoun",PTC:"particle",ADP:"adposition",AUX:"auxiliary",I:"interjection",PHR:"phrase",DET:"determiner"},ev={PTC:"grammar",ADP:"grammar",AFF:"grammar",PHR:"phrase",I:"phrase"},Ff={food:"apple,banana,coffee,cola,drink,eat,food,food and drink,fruit,mango,mangosteen,melon,milk,papaya,pizza,rice,spice,strawberry,tea,watermelon,water",animal:"animal,bird,bull,cat,cockroach,deer,dog,dolphin,eagle,fish,insect,puma,snake,whale,wolf",nature:"air,cloud,day,earth,fire,flower,forest,fog,grass,leaf,moon,mountain,moss,ocean,river,sea,sky,star,sun,sunflower,tree,wind,stone",people:"ancestor,baby,boss,boy,brother,father,friend,girl,grandfather,grandmother,man,mother,parents,sister,woman",tech:"algorithm,capacitor,circuit,computer,data,diode,electricity,engine,network,quantum,system,tech,technology"},tv=Object.fromEntries("エ: キ:kh コ:g サ:s ス:j セ:ts タ:t チ:ch テ:d ハ:h ヒ:p フ:f ヘ:b ム:m ヨ:y ロ:r ワ:w ン:n ㄹ:l ㅇ:ng 力:k ㅏ:a ㅐ:ae ㅑ:wa ㅒ:yu ㅓ:eo ㅔ:e ㅕ:au ㅖ:ye ㅗ:o ㅛ:uo ㅜ:u ㅠ:aw ㅡ:eu ㅣ:i".split(" ").map(o=>o.split(":"))),dd=o=>[...kn(o)].map(a=>[...jt(a)].map((s,c,f)=>c===0&&s==="ㅇ"&&f.length>1?"":tv[s]??s).join("")).join(""),nv=o=>qm[o]??o.replace(/[八匕口工l]/g,a=>$m[a]);function Pi(o,a,s="w",c="v1"){const f=new Set,h=[];for(const d of o.split(/\r?\n/)){const m=d.match(/^([^,]+),(?:"([^"]*)"|([^,]*)),([A-Z]+)(?:,([^,]*))?(?:,([^,]*))?(?:,([^,]*))?\s*$/);if(!m){d.trim()&&console.warn("baris dilewati:",d);continue}const[,v,S,C,E,V,_,I]=m,A=nv(v.trim()),j=(S??C).trim(),te=[A,j.toLowerCase(),E].join("|");if(f.has(te))continue;f.add(te);const Q=Object.keys(Ff).filter(fe=>Ff[fe].split(",").includes(j.toLowerCase()));h.push({id:s+String(h.length+1).padStart(4,"0"),hk:A,rom:dd(A),ipa:a(A),en:j,desc:"",type:ev[E]??"word",sub:bm[E]??E,level:"core",status:(_==null?void 0:_.trim())||"active",replacedBy:(I==null?void 0:I.trim())||"",tags:[...V!=null&&V.trim()?V.trim().split(";"):[c],...Q]})}return h.sort((d,m)=>d.en.localeCompare(m.en))}function rv(o,a){const s=o.map(c=>({...c,level:"common"}));for(const c of a){const f=c.en.toLowerCase().split("; "),h=s.filter(m=>m.id.startsWith("w")&&f.includes(m.en.toLowerCase())),d=h.filter(m=>m.hk===c.hk);d.forEach(m=>{m.level="core",m.status="active",m.replacedBy="",m.tags=[...m.tags,"v2"]}),d.length||s.push(c),h.filter(m=>m.hk!==c.hk&&m.sub===c.sub).forEach(m=>{m.status="obsolete",m.replacedBy=(d[0]??c).id})}return s.sort((c,f)=>c.en.localeCompare(f.en))}const lv=`\uFEFFワㅗサハㅣ,adult,N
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
`,ov=`ヨㅣ,I,P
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
`,iv=`ハㅏン力ㅏンㅏ,Hankana,PPR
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
`,av=`スㅖ ムㅏタ,tears,N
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
`,hd="エ ʔ エㅏㅣン,キ kʰ ㅇㅔキ,コ g コㅔ,サ s ㅇㅔサ,ス d͡ʑ スㅔ,セ t͡s セㅔテ,タ t タㅔ,チ t͡ɕ チㅔ,テ d テㅔ,ハ h ハㅏ,ヒ p ヒㅔ,フ ɸ ㅇㅔフ,ヘ b ヘㅔ,ム m ㅇㅔム,ヨ j ヨㅔ,ロ ɾ ㅇㅔロ,ワ ɰ ワㅔ,ン n ㅇㅔン,ㄹ l ㅇㅔㄹ,ㅇ ŋ ㅇㅣㅡㅇ,力 k 力ㅏ,ㅏ a ㅏ,ㅐ ɛ ㅐ,ㅑ wa ㅑ,ㅒ y ㅒ,ㅓ ʌ ㅓ,ㅔ e ㅔ,ㅕ au ㅕ,ㅖ je ㅖ,ㅗ o ㅗ,ㅛ uo ㅛ,ㅜ u ㅜ,ㅠ ɔ ㅠ,ㅡ ɯ ㅡ,ㅣ i ㅣ".split(",").map(o=>o.split(" ")),vs=Object.fromEntries(hd),sv={力:"k̚",コ:"k̚",キ:"k̚",タ:"t̚",テ:"t̚",チ:"t̚",ス:"t̚",セ:"t̚",サ:"t̚",ヒ:"p̚",ヘ:"p̚"},no=o=>"/"+[...kn(o)].map(a=>{const[s,c,f]=jt(a);return(s==="ㅇ"&&c?"":vs[s]??s)+(c?vs[c]:"")+(f?sv[f]??vs[f]:"")}).join("")+"/",gi=(o,a=o)=>[...o].map((s,c)=>[s,[...a][c]]),uv=[gi("1234567890"),gi("エワㅡロタヨㅜㅣㅗヒ","ㅓㅕㅔㅐタㅒㅠㅖㅛヒ"),gi("ㅏサテフコハス力ㄹ","ㅑサテフコハス力ㄹ"),gi("セキチㅇヘンム")],pd=Pi(ov,no,"n","v2"),cv=Object.fromEntries(pd.map(o=>[o.hk,o.en.split("; ")[0]])),md=o=>{const a=o.hk.split(" ").map(s=>[s,cv[s]]);return a.length>1&&a.every(s=>s[1])?{...o,parts:a}:o},fv=Pi(iv,no,"u","v2").map(o=>md({...o,level:"common"})),dv=Pi(av,no,"c","v2").map(o=>md({...o,level:"common",tags:[...o.tags,"compound"]})),zs=[...rv(Pi(lv,no),pd),...fv,...dv].sort((o,a)=>o.en.localeCompare(a.en)),hv=Object.fromEntries(zs.map(o=>[o.id,o])),pv="ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ",mv="ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ",vv=" ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ",gs=(o,a,s="")=>String.fromCharCode(44032+(pv.indexOf(o)*21+mv.indexOf(a))*28+vv.indexOf(s||" ")),ys={エ:"ㅇ",ㅇ:"ㅇ",力:"ㄲ",キ:"ㅋ",コ:"ㄱ",チ:"ㅈ",ス:"ㅈ",サ:"ㅅ",セ:"ㅉ",タ:"ㄸ",テ:"ㄷ",ハ:"ㅎ",ヒ:"ㅃ",ヘ:"ㅂ",フ:"ㅍ",ム:"ㅁ",ヨ:"ㅇ",ロ:"ㄹ",ㄹ:"ㄹ",ワ:"ㅇ",ン:"ㄴ"},Yl={ㅏ:"ㅏ",ㅐ:"ㅐ",ㅑ:"ㅘ",ㅒ:"ㅟ",ㅓ:"ㅓ",ㅔ:"ㅔ",ㅕ:"ㅏㅜ",ㅖ:"ㅖ",ㅗ:"ㅗ",ㅛ:"ㅜㅗ",ㅜ:"ㅜ",ㅠ:"ㅓ",ㅡ:"ㅡ",ㅣ:"ㅣ"},gv={ヨ:{ㅏ:"ㅑ",ㅓ:"ㅕ",ㅗ:"ㅛ",ㅜ:"ㅠ",ㅔ:"ㅖ",ㅐ:"ㅒ"},ワ:{ㅏ:"ㅘ",ㅓ:"ㅝ",ㅔ:"ㅞ",ㅐ:"ㅙ",ㅣ:"ㅟ"}},yv={力:"ㄱ",コ:"ㄱ",キ:"ㄱ",タ:"ㄷ",テ:"ㄷ",チ:"ㄷ",ス:"ㄷ",セ:"ㄷ",サ:"ㄷ",ヒ:"ㅂ",ヘ:"ㅂ",フ:"ㅂ",ム:"ㅁ",ン:"ㄴ",ㅇ:"ㅇ",ㄹ:"ㄹ",ロ:"ㄹ",ヨ:"",ワ:"",ハ:"",エ:""},_f={ヘ:{ㅏ:"ば",ㅣ:"び",ㅜ:"ぶ",ㅔ:"べ",ㅗ:"ぼ"},フ:{ㅜ:"ふ",ㅏ:"ふぁ",ㅣ:"ふぃ",ㅔ:"ふぇ",ㅗ:"ふぉ"},ス:{ㅣ:"じ"},セ:{ㅜ:"つ"}};function vd(o){var d,m;const[a,s,c]=jt(o);if(!Yl[s])return[{voice:"ko",text:ys[a]?gs(ys[a],"ㅡ"):a}];const f=c?yv[c]??"":"";if(!f&&((d=_f[a])!=null&&d[s]))return[{voice:"ja",text:_f[a][s]}];const h=((m=gv[a])==null?void 0:m[s])??Yl[s][0];return[{voice:"ko",text:gs(ys[a]??"ㅇ",h,Yl[s][1]?"":f)+(Yl[s][1]?gs("ㅇ",Yl[s][1],f):"")}]}const gd=o=>o==="ㅇ"?[{voice:"ko",text:"응"}]:vd([...kn("ヨワ".includes(o)?o+"ㅏ":"ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅛㅜㅠㅡㅣ".includes(o)?"エ"+o:o+"ㅡ")][0]),yd=o=>o.split(" ").map(a=>[...kn(a)].flatMap(s=>jt(s).length>1?vd(s):gd(s)));let Ns,qr;const Nv=async()=>(Ns||(Ns=(async()=>{const a=(await import(new URL("espeak/espeak-ng.js",document.baseURI).href)).default,s=await a({locateFile:f=>new URL("espeak/"+f,document.baseURI).href}),c=new s.eSpeakNGWorker;return c.set_rate(130),c})()),Ns),ws=new Map;async function wv(o,{voice:a,text:s}){const c=a+s;if(!ws.has(c)){o.set_voice(a);const f=[];o.synthesize(s,m=>f.push(m));const h=new Int16Array(f.reduce((m,v)=>m+v.length,0));let d=0;for(const m of f)h.set(m,d),d+=m.length;ws.set(c,h)}return ws.get(c)}async function kv(o){qr??(qr=new AudioContext),qr.state==="suspended"&&await qr.resume();const a=await Nv(),s=a.get_samplerate(),c=Array.isArray(o[0])?o:[o],f=[];for(const S of c){for(const C of S)f.push(await wv(a,C),new Int16Array(s*.02));f.push(new Int16Array(s*.18))}const h=qr.createBuffer(1,f.reduce((S,C)=>S+C.length,0),s),d=h.getChannelData(0);let m=0;for(const S of f){for(let C=0;C<S.length;C++)d[m+C]=S[C]/32768;m+=S.length}const v=qr.createBufferSource();v.buffer=h,v.connect(qr.destination),v.start()}const Sv=[{id:"order",title:"Word order: Subject, Verb, Object",sub:"word order",note:"Doer first, then the action, then the target. Swap them and the meaning changes.",ex:[["ヨㅣ ムㅓ力 ヘㅏヒ","I eat rice"],["ヘㅏヒ ムㅓ力 ヨㅣ","The rice eats me"]]},{id:"modifier",title:"Describer comes after the main word",sub:"word order",note:"Same rule as compound words: main word first, describer after.",ex:[["チㅣヒ ワㅗㅇ","big house"],["ㄹㅏㅇ タㅗタ","good person"],["ムㅓ力 タㅗタ","good food"]]},{id:"topic",title:"Topic marker",sub:"particle",hk:"ンㅜン",note:"Optional. Put it after the topic to make a full sentence. Without it, two words can read as one phrase.",ex:[["チㅣヒ ワㅗㅇ","a big house (phrase)"],["チㅣヒ ンㅜン ワㅗㅇ","The house is big (sentence)"]]},{id:"nochange",title:"Words never change",sub:"word class",note:'No endings and no tables. Position decides if a word acts as noun, verb or adjective. No word for "is": an adjective is the predicate.',ex:[["ヨㅣ ムㅓ力","I eat"],["ムㅓ力 タㅗタ","good food"],["ヨㅣ タㅗタ","I am good"]]},{id:"past",title:"Past",sub:"particle",hk:"ㄹㅔ",note:"Optional. Goes right after the verb. Without it, time comes from context or a time word.",ex:[["ヨㅣ ムㅓ力 ㄹㅔ ヘㅏヒ","I ate rice"]]},{id:"future",title:"Future",sub:"particle",hk:"チㅏㅇㄹㅐ",note:"Optional. Goes before the verb.",ex:[["ヨㅣ チㅏㅇㄹㅐ ムㅓ力 ヘㅏヒ","I will eat rice"]]},{id:"not",title:"Negation",sub:"particle",hk:"ヘㅜタ",note:"Right before the verb or adjective it negates.",ex:[["ヨㅣ ヘㅜタ ムㅓ力","I do not eat"],["チㅣヒ ヘㅜタ ワㅗㅇ","The house is not big"],["ヨㅣ チㅏㅇㄹㅐ ヘㅜタ ムㅓ力","I will not eat"]]},{id:"question",title:"Yes-no question",sub:"particle",hk:"力ㅏ",note:"At the end of the sentence. Question words stay where the answer would be.",ex:[["ンㅓン ムㅓ力 ヘㅏヒ 力ㅏ","Do you eat rice?"],["ンㅓン ムㅓ力 ンㅏㄹ","What do you eat?"]]},{id:"possessive",title:"Possession and plural",sub:"particle",hk:"コㅔ",note:"Owner after the possessed word. Plural only when needed; with a number it is not used.",ex:[["チㅣヒ コㅔ ヨㅣ","my house"],["ㄹㅏㅇ ムㅔン","people"],["ㄹㅏㅇ サㅏム","three people"]]},{id:"aux",title:"Can, must, want",sub:"particle",hk:"ンㅔㅇ ヘㅣタ ヨㅗ力",note:"Helper words, placed after the negation and before the verb.",ex:[["ヨㅣ ンㅔㅇ ムㅓ力","I can eat"],["ヨㅣ ヘㅣタ ハㅐㅇ","I must go"],["ヨㅣ ヨㅗ力 ハㅐㅇ チㅣヒ","I want to go home"],["ヨㅣ ヘㅜタ ンㅔㅇ ムㅓ力","I cannot eat"]]},{id:"serial",title:"Verbs in a row",sub:"word order",note:'Put verbs one after another, no linking word. Same doer, order of events. A verb like "give" can work as "for".',ex:[["ヨㅣ ハㅐㅇ ムㅓ力","I go to eat"],["ヨㅣ ハㅐㅇ タㅐン チㅔ力","I go to see a book"],["ヨㅣ ハㅏム チㅔ力 チㅜㄹ ンㅓン","I make a book for you"]]}],$l={dictionary:"チㅔ力 ムㅏㅇ",grammar:"ㄹㅗ ムㅏㅇ",phrase:"ムㅏㅇ ムㅗン",script:"タㅜㅇ ムㅏㅇ",list:"スㅣ ムㅏㅇ",noun:"ムㅏㅇ ムㅗタ力ㅏン",verb:"ムㅏㅇ セㅗ",adjective:"ムㅏㅇ ンㅏㄹヨㅏㅇ",adverb:"ムㅏㅇ ンㅏㄹヨㅏㅇ セㅗ",numeral:"ムㅏㅇ エㅣタ",conjunction:"ムㅏㅇ ワㅏン","proper noun":"ムㅏㅇ ムㅣㅇ",affix:"ムㅏㅇ サㅣヒ",pronoun:"ムㅏㅇ ㄹㅏㅇ",particle:"ムㅏㅇ スㅣ力",adposition:"ムㅏㅇ チㅗサㅗ力",auxiliary:"ムㅏㅇ ヘㅏㅇ",interjection:"ムㅏㅇ サㅓム",determiner:"ムㅏㅇ エㅣン",fact:"ムㅗタ力ㅏン サㅣタ",animal:"ムㅗタ力ㅏン サㅏㄹ",nature:"テㅓㅇ コㅏン",people:"ㄹㅏㅇ ムㅔン",Hankanese:"ハㅏン力ㅏンㅏ",Script:"タㅜㅇ ムㅏㅇ",Definition:"サㅓム ムㅏㅇ",Notes:"サㅣㅇ サㅣヒ",word:"ムㅏㅇ",Word:"ムㅏㅇ",Grammar:"ㄹㅗ ムㅏㅇ",Phrase:"ムㅏㅇ ムㅗン",food:"ムㅓ力",tech:"力ㅣ力ㅐ",core:"サㅓム",common:"ヨㅗㅇ ムㅗン",uncommon:"ヨㅗㅇ ヘㅜタ ムㅗン",obscure:"エㅏム","A–Z by usage":"タㅜ ヨㅗㅇ",Hankana:"ハㅏン力ㅏンㅏ","Old word":"ムㅏㅇ ㄹㅕ",now:"力ㅣㅇ",Dock:"スㅑ ハㅏ",space:"サㅣㄹ","Hankanese script":"タㅜㅇ ムㅏㅇ ハㅏン力ㅏンㅏ","Click here to see the script":"チㅜエㅣ チㅗサㅗ力 エㅣン, タㅐン タㅜㅇ ムㅏㅇ","Type English word, Hankanese word, or anything…":"サㅑ ムㅏㅇ エㅣㅇコㅡㄹ, ムㅏㅇ ハㅏン力ㅏンㅏ, ハㅗ力 ムㅗタ力ㅏン サㅣム…","No entry matches":"ンㅔ ムㅏㅇ テㅜㅇ:","Try another spelling.":"サㅑ ヘㅖタ.","This page is not written yet.":"スㅣ エㅣン ヘㅜタ サㅑ ㄹㅔ.",intro:"エㅜヨㅔン ハㅏン力ㅏンㅏ ンㅜン エㅜヨㅔン ハㅏム, タㅜ エㅜヨㅔン ムㅔン エㅏサㅣエㅏ. サㅣ ヨㅜ ㄹㅗ サㅓㅇ ワㅏン タㅜㅇ ムㅏㅇ コㅔ. タㅜㅇ ムㅏㅇ ムㅣㅇ ハㅏン力ㅏンㅏ."},Nd="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABCCAYAAAChF3N/AAAACXBIWXMAAA7EAAAOxAGVKw4bAAAcJElEQVR42u2cd5SkVbnufzt8qULn7skRhiErCBLkohcQQZGDAS8q6rocj6Lo5RBEUJCRg5gA4zpmjwmP4RBEkBkxgaOooCKDDDCZCT2pc1fVF3a4f3zVDff+eRkXve7qvdZeVV31ddXe37P3+z7v8767hPfeM9tmTJOzt2AWkNk2C8gsILNtFpBZQGbbLCCzgPxDmwcyl5d/WCBrPzjwNIBJcC3IWoDBew8F4MrrrHfgIU1hAmgAWVq+aVsZeAPFMDAKvgF5CwzQdODA2JkHiHhBA0PnwBVQGExSxQAKj8TTajaIK3XM1EANKA9agrcgdANk1kayBNe7BOlrFAXIGAqfooUnyw2hrKMV5KL8vIJJAiQhIQI9u0MAvJSkOiJPqphmQezB2HEsTWqVOtpClEPsQOo96GAIHAjAojDUMfRDs4PVH/socnIjZBsJ4lGUhcDGTJoAEdZxGpwAlUNkoWZrRK6C8HrWZE012+4FEFQCABLRSWhqkHnIM4owI5cFgauB2cuvPruc3b96Eyrbiy4EevJv/OEjL+PI0btY97ELIYwBAfYh7vrS2Wz6xfup8HuiYg/KGLRugcyxCowEL2aWydIv7JcbjJsklhFkIRgPicVZi6CCiCJCJsHsBjXG6i/8KzW/naQh2XHHRSw85wJ2feJKVpgxoggy2YLJQYhGue/WtzE3GGVOC2gNgVgCWtMUIIUkoEA4i5DhjOI2L+xIvCSmClZjI4WpappFhFQGMXE/91xzKs/c8XkwY+CGwI1RyQ2dYpy5+o+M3vtx5n/oCzxZOZEx20vkBMQb+M3X3sOcIKNXC3S6C3avBx2Bz6hsuZO1Hz8f1RpDEYOXsztk2mQJSSEkeebpEA6cQUchNIdZ9+UPcZzcQPzIY/z9wVs54uPfQogeRq0iF54smyTu6gEzSu9LT2Hdox2cdflF/PGW9yPcPiZrgoVHzEe7xxj72046exfyp+s+y5zoSfpUB+gxvOhDzDCT9YIuD4UhoEU9ykFIsCFklDSqsR3lxjCNCXqSGpgU0RwmrsLT2/ZTr9VwLcPW1bdz6NknIvMm4AhESl8MPS1P977d9OxTdOadoBtQa9JpYMAlYB2FmOJo/z8B4tsd0+4lx8e1/7SQT7r2dQZ8BhhyDxkag0RQkG56ClqTYBoQdXPUR1azITyB8TDB1VoQecZ0jBP9FE2g0CjvCJIQRMGZ113BL794C0ZFFBkIDyLspFGJGBUeXISmzrBO2Cs1BBBg8M6WYy1c2dsxTouUnAJDgcfhcdNEpJy3KXv79RlisgyIdqRGOB1FOAkeh5USD7iaxAHSaULhwWeEYrJ04rIObiu//f7xnH60RJqclG6eai7i5OuvgHVP8Yc7fsaCPKFbayaLCcIYinwUpXrI8xxUCDKi5QWBM4QBLFsSgR8mFCCKESjGGRJzOHbVHRBn7P7J1exav5o8cIz4fk55403Ul5/BpOkhlIKEuIwcvSj9jCiXr1UlKEp41DQYcmYAYtEYNP45w1JtU1Sufws2BRWDD7E+wMgAR1BOQZfstqpr+PpBPLTuUY47pEosd/Oi+m6G7rya3tM+w4mrLoR8F8ZDl8iJcxBRjAsUcTgMe/4KvScgqz0IoSiaUBGduJZnMuyh45hz2Lh2kFeuupK//Pit7N36CImHms6ITc5RK/qp1CxgqMkJIMGk4+i4AiTPsQIQTE1WBDPPZClfBlmxhdiXYFggR5NRxdCB8wPgaoBCKYFtuwhZgM6gmgFFSl4MEXXC+o0NrOvCEFKR+xhZcxkMfhf8GKHsJhVzmNDwp80po7aT5ngn9B8JOmBiYhBVTKAltOK9NHuhWV0MS47n4DNO5f5broWn/soiO0GQTNCMcpaumIuXC1ADx5G6fhAd+MKj4gopggaGpgAjDUiDEK7szwFp5jn1tn9QtkXohgntKJFroZ1BCoPNMqyTZEiytpQkBWAnacYFBAH9i49iolFlUof8YcMw46SgJuiq7mDwd7dDspTTLrmZllDUJXRm0GMsPYEG7yD1dNfnI4N+pIbQ1JkYFdieRZAo/vztD1DN/0IeOYooIZ6EE/oSusxueos9kO4nlqUPESLE5Am6iKkiqXiDRgISi8VS4EULRNZ2lDMEECugoWBCQ0NqMpXgZQ9WdTEhE0akZkhpmkmCUYrQ5XQ0dtNd/Jm/XtpLfkMf+gMh2y8/lBNe+zYmzEoS2UefguZ6SFoS4XIqahsbf/Au0I9z1isvYnfzINJEMy5CJnwXpBFEhiLfRdbYy8plAyiZUU3msODEq8CdxJ6hlEolJxLj6KzF4YshrKRgBTIbB7eOtTeexQMfPRu2rCFwE2gBFBKsBi/xSCBo9whPdMAjh+dnsjBUaVGnQZWCyGcIO4yyo9Rp0YGhC0PoS26Sy5C0OhfUQo657Ba22QU0x/upymXg59Kz+GgmXMSoSNiaweObPUwOEDa7qFQ6SpPx4kOx9QqWiEbDYoIIKhUgohjP6RUWl1fZbM+k47xVoNfxsy+9hs5kL2kjAxdw2KEHowTAALv0KcRvvIFtN13DiqFfcsjYah772sUgdmGKySmniGlTZIlBAcJJhDvwZks+b07gEzxVcgJyEYHqAdmF9QnKalQGUZET5aNExWT5hWEPLDiBfdFc9vd79uot/ObGf+aU819OLd1P7AxRNaKhBX/ZvZegu0GnXcPQmpsZ2gRnX/pj9hW97BgZAj8CYgjsGEF3nSEhGdL9LD3mLbjtHZB2E41aXBYRVzSHLNd4t5GgW7Ov0Mx/2dthd43M17EywlU7WX7MiaCq6KhaqtG2QOCwuNJcUZSsC559nAksy7fNlgJCXwYdXhiE0CgblRdEnkaaU4m7EL7c7IUTBMlKTr7xgfJTsjEO1eM8cs/3Oe66e1n9tRtJRh6l5kawBtav38dhB3XTGsnpm3cov/mP+3jNO2/lJ7d9lu6iA0wM67bRbRQHD3SR2UnkQUcACWs+fjYDwRaMcCxZHFIlw9hO9qcr6H/5/4DumLU3/BsLWo6JrI/xjkNZ8NrL2+zKl2xKgqWBwKMJwAcgXBnMziTpRAB6mgaWTxwSjwJVviRtQDXqZCKHJPSoYpQg2A9717Lp4dvosk8gWwXeHM5xR70JxHLO+pdvg9nE/Z//AHW3hTzfzdMbRli4vIPi73dy8JIO6O7G+xqtpA+EZ8yN0KxU2VU7jRe/4SIuOvmVfPMX91DPHTr2LD+oSjX2mAlo1l5E32u/zSRLCYBT/u1C9j/zMH1zFkI4D1eANO27o8s1E/oqVpSJMCWgMiVVBwd2lzzvBNVUBOva1k/69vhEq50JikrHGABiA+YPl+MG7yfUEhqtMqaMFXiLsTAS9NG54p8Ij74CTB2CZ7jji5fTnT9JrAR9S17Gite+n/e86l186ac/4+G7P8fx55/LxCNP8cDapzjnnVdx523f43XvPJNffeq91Px6jl42gJI18o4XUT3jaoj7oPUEf/7PT2H2PoJrjWEjqHTC6ASoKKFVvISzLv0yyAVARxkcSsh0iUOFtvqAnEmAODwFYiok9BIjyp2h2hqD0dDyFikUVfc0v7z5dAbsDhYsjNFRSlwH24AkjSHsxqgxRmQX4+oQDjr3A2x+EpavPBEm9nH356+ho2MrJ5x2Lvuisxk4+AScSNF4HIoYAWmD79x0FW+/+s3c/8VrOXxZnQWHnwhHvJW9oxEDXV00N/6OJ354LXFrA6buMS6lXtEM7UsJqxGZtKSBQc85jJe/9XYsB5fBrp8yKupZ93uAfcjzBoSpldLOvOXSoZCoog1I4MgwODQJk2i28sOPvZteuZGBKGd8ZJye7oC+BYJq1VI0LJGARECDlVRfsgr6TuKyt1zAZ/7rdpA1sAbCFu8742w6JyMSZxk3g4haSF7v5zM/uQuKEdLRJvH8I1l93xq664ITTp3PTz9xDv3RfgigaECU9RAWUIsadHdm9M4v77lNI0b1CfSe93WQK8o5ijIF7KcViQOPyfMDxD9HW2tn3woMCoui0RbtAF2qq15KrJZonuHhW9+EGn4U3aHIjSWSESbPqXQoqqFlYW8VihQ6O9kx1sfCC7/KFz59N8O7x7n+xpu54hWvJM0abHH7SU2TgTBBT6R0RQGu0se/P7SOvz62jhs+fAl33vs92Pd37vvS1fTUdyLNOEUB/XMEAwslXlisgSoQ5zA5VmOofgZLXn8dqOVYuqbwQE3P1/1DRPMDA4gHVCk0GhwODUTlKvLQbKUklbj8Qgv4cWis5Xdfvwqd/R3lwasAb2NMM6Wrv4tt4/sY6IR4Dxxx5MFsF30sev1lwBFcfNZbSUyL4cEtzJlTpRpKRGpp5YIdTeicu4SmdXzznu9Dso/Vn7yU/vQZFnanzFkagmyWyq73WA8ykCAdjRSSimTUH03vq38I8hCsLmNxgSFElv7Qty3XPyB58bwA8e0NUN74to2VelqinhqvmJLii+2s/9yrMWPbGasezylXXg9jW7j/Ox+nYjfQkRgmi/L/EhnRSjN8HZoFhOEAmT2I0y/+BhedcT7Z2A4WdNapE6ALgXcK4oTdeZOnBweZv2IZ31zzBfbd9W467NNEQQTGYqxBarBKYq0nEAHSFwjlGfPL6Tztq1A9grs+cSnnXXUVJEvxdCBwZbQuSv8hpiUTOXPUXgGEmDJ+FRohyh2hfLmlPQ5Ljnb7wexk/acuo3d0BzU/Tl78mu2rHme4egSv/MAPoDKflE4iQNgA0nJ0RhToEB7/9cMMJAqIiPUY+80kzbAT5yxKe7w0ZFmDge45DA+PEqoA5FH0n/9nMu/LgElEaFmqtM55YmUZ2b+F7r5+cDGdZog9t11H/sQvONsM8cx1f2HxTb+kCHvBNgkVCBy+8NggxFhHqOQB9SEHIEGl8cjp9NT0EytxaDIqNPRisspJHPbhH7Bbd2HjmEJFZF1LedGHv0URHFZG/Ht3IWwBKiOtZkxEGVnoyDEc+YpjGHjxkeAXYP0SAtdJzSZ0FzEDzYRFaSf9zSrjQ03wAXHLQ0uy8Y8bePKvO7C6RiM1kKdgHFiB9Zru3hWQ5lA8zZ9v/p+ILWuoFttpkOOK/fzt2nMJ968lFI6RLCL3EULGiEZKJCzCH1hx8XlG6g4nCiSOGFsWPglARCBLfbRiHaLIwHkQMUdffxs//fQneO2H/p1+tjB858n0iO000OADnC2QQUBYZEhZpllVB+xtgItOYO7p/4FzmkB6TDFGKj1FqMkKQ9CdYOxe8mKc4bAHgp3kD70PnT3Br38+SrU7oDni6JAhddPCZGVcYeJedkx08YZ3XgPzVvDgx27kiOZW6nE3S6/9JoSLSH1BV5QBiswURNXgH5IFf/5O3UzRj9IqWNq015bve12myZttX1MrHCr/E41fXEQ1XQ9egYpxpokMNUiDmfDoAIirrN/dYPNYhbx+BK+7+NNgF3Hxq95IZ+jYtWk9K+cuxOctgtAxYg3rx8bxcSdzOxbwtXvvgnQT23/1FeryT+x8ZhtDDQgSEKIkGLKAUIEKFcOtCo3oMM7+11tBzcUwh5QKDoEmJUSi8gihwCho5Bm1MJqmvzPAqZeCG+hSORFQ0AIyJAEhYZuVeDBDELfA72PDXTczVzxCkm4uyzst2C4Yn4TRHeCdZgRPy4QY2cOZZ78Xlr6Bfz7tHXzklq+w5LjDedepS1HasKWlKURIYFtELmNeV0JY6eTzd6/lzm/fxq6dW7jk2vMp/utdBHY9rhKRiZCJBuzePUbeDqdsCpUwwDvYL5dx2tVryOXStocEWXhCKaZpvpfgVPnezIlDcKWg41R7hM+SDtvOtU+tnoKCgA20fv9R8h2/gWKcar2bJ7YOo0RIMZpTCypkE01EEDImHM3gYE6//C7GtsFt99zLe694D4Ob/sy8+f2galzzxjdRjOyganM6tWRkPCPvmMcn1zwARBAnUGScf+YZ/PhXa8CsY8vd/8JivRk12SrvZAS5FDy+xaNEjCoU42kHe/RBvO6DXwLTD7oLdClu5VlIoARCmbZ+p2ZOHOJxFGRAgESjHNM7xcpW+5oEQUmaqmxl7c0voy/fReggMzARAJEmNwKpFDJwjPm5LH3Zv7LypRfyxBPbOPzgPhj+JRvX/pwtuwpeefENfPmTX+fiK24CVXlO2OzANXny93dx6ErPg7ffxvCQ5byrPg0s4OH77+b418xn3fev5vDaRlTaxBpQYUKaCZyWZNEkkxns2SfZlR7CuVfeQ85BhM6BySEQICST3qFE1C7tmCEsS3hJ6BNCp9HeIHxROhXnUDZB+QTVdjVlWNjHKZf9nA3xmeyoLGI8kcQViUwNsTNo1c+YPJVXvf92Vr7kAii2sXDXVeT3HUf6m/+F3Xk3Wfo4sJeq9yBH+PatrwZ9O5jvsPmuSyDfzudWfQJ6DqajO6GntpYHv3gCP//iqzn+rKPBn8RRF/wcteKT7PEnkyUD5FmLOCio2CadKSxSiuM6HeeuHIDCoQxkUtIMYyaJyAioCUdCq13QMaNMVtHONQfPygu4Ms+NpPASIcvgUDnaZUMC4zRKl9cPPrONeUsWYazAKEHsNzJ4+1uY5x4rE0SpY9M+GMznc8rlP+Dd572dr/z0C2z5yfd4+ultvOrKK0HlPH7vajZv2cO577uO7958G29782lMPHQ9+7c8wX4PedTLnqyL13/oq8ARQIZ78rvseewH9MkdIAU7bT9LX3YJzD0f7LxyigIIXZuw0J6vnF7RYqbQ3qlE7tTAplyIR06XaAbC0WilREmFHA9FTqhTtBnkdx9+NyuKTcTK8ICv8fKbbkAPb2TooR9RlU+RSZC2n+0jKXuyglHdB8kSvrLmZ+z40ZvoVpP4ygCkCupV8lYTUexg5LFfcPq5r4aF88lcjYWLe2nsHMJlQyzpKFj9sQtJzRLOu+YWHn28xbHn3gbRAhAVBpCMtW95Igt0e1ZNFKCpkIGV5aynXIiYISarVBT1tNL73NVi2qvIFZNUE1FKXlIgohCKIfj9V1luHkWZvTQq/Rz15utBLWPXAz+k1++kkmpC183fN+1jRzOnEa/knCtu5g8//ymMPIPSdR5fP8hkCtTq4KAvNnTLrTy29j+Zf+iR7Hh0C9VFA7gOxbKlnVQluLFxFoR7WMIjPHHLBRx72lIe/eRFbPjgUTx12TI2X3sSnWN/oT5aoNOgLKAoAkIkEkeOxCoLqlXWMYkDW7n4/OmBKFVe95xqRoGb1hxlUKZCQ4rSz6BAx/z+3vtRWkMsaRXb6TnCs/lnt1J1LfKxJrrWwfr1IwgFvlJjj65A4DjxFRX2rvkoPcUuukJPXzQJ+T4wBjXZ4pjlSwgaG/nJ59/AwiMlyclvYcfoYpKkxsoVmiAAg0PFhvFinD9+9we8+L2XEnaGOPbi/RZ4+n6o5fgQbFQWnSgcMcW0E/cE7T7j6rKerXmdfubt9Ac7H4CPwRqUs8jcAj2cfMnn2JScygZ5Cive9wm46+MsH1tNvRhCV+bwyGPDFFGCKwLMRBcXvv8bkM5n/z0/ol/tRafDuEaOTQFdAZUhkpzJdJCqtgzkQ0z+4QGQCXmljyx3BBZWLO8gNTDiIOuq8YwvoKOH8R0TLNZd9JmUh+/7DuhBRuQYmSgD3tIaRPh2Tl04jbAlsWEm+RD/HN8x/ULbdHlKNUUiofDgMmTUgS8kYulpnPSR/14mqHmCDfKzLOzIkTrgyScHyQU00xZBBcKkALsfdjyJk08y4rYy6mG8q4OJolYWJAjPpKrQUxvAMkLktvGnB77Hace/jcNecwND97yDKNwH6TjHHlZh/aYmjfHdLGEXf/9OwVGf+i3Eh1LNmsyTElxAj3hOIKhKSyAwbasg26rvDNshrrzdaFwpwQsJQj0bNrr2sbEwhDghzzNyIbBKk3qN9wK8p1KpYfKYjY9miAmYX68SBh3sN4fx3y79DNjt7Prbj6nanMhXGd0H0IHxApQCFeALS+xy6iE4C0mScMfnPgi6oPeES9iZnUgQzyV0hkPmhXSHliiM2bV3DKpxuTiqNXxSoVUEePQ0kxRkCAwWjUcjkFN1HTOvlFRASU99WS3ukdM5ESXBeIcRmkJoZBygQ4cgJ1AFVijIQGYhu7Y2KZQglQnD41WicDGvvXIVD33r2zC4iaAxhBAQSEWUQZLuoh4MlXVZuafH1ZDDKSsWdCATaMq9hMFEqSTMfw2LXrWKkWIettBUdM5BS6AQLVRn0ZZDBKnPyUSKiyZpiAZeUZaWFFF5BGL60KnBimePKcwYQKajVBmVXeh2nqTsGgiELB8RaCQKjSRECYtmkObeJ9i6dZw8q2BthcqCl3Ls1Q9yzKX386NP/YiT3noBjYfvoCfaSuB3g5ok09BUGhf3QaFAZBR2BGqS8WaT2EDU1LgsAz/IuuvPgUfuZM45q9gTnE0z6yOSAYuW17GuCdkoIoMwC9EmJqZG1QUI9xxJSIGXBbbMS7dtwwzzIc/PASWQJ1QWvJljrngdXkCIRuXb2PjhswjMfjrjRSBTXGsbqtJAum7WbRqiCCC1FbIiAFGDookVAqUEQTVkpGmo9ge08nF46kGM3c22B++l8dvfcvjbPwhLPwcqZk5zEydvGwS9spR8gqmKn8l23lyUO0Q8yyLV/7Ec5cwzWf/PeAjIolLKDn1I4mKU0WBCRlSOjx39roBmSl0H4ByimCRpQNSEuu/mvNe8mafuXQ1xRitsMCEbpDbnsEWd5Dtyao0+yHvoFYqO9BnmTj7G3752NWSWpu2F6KVUl/8T1lfJBCDzEozyWE7Z20xrmm0h215ezrTa3gNBmMuDSlI2IRspkydWU0sFiVVIVYG9wzSTKk1Z3qrxEGxPwoQdh7m97PrTX3ngpi9zyNnvoM92UXcRVgnkQMJwMAlHLWBcGZrOkWjoxQMtKkDuLCYCF+aEqjx2oKkh8k6Eq+K9LA9RTY85KiXiKVN2gNsLarIUDuVtmdwiwCa1shx4ImBXcDCHXXA+cw4/F1RGZV4v237zDRjdTlNPsHN0MRdccSOj11/DsUXB47IGgWPUF0jTpLeWsH3QoOTRIE/myFWPs2Xtr/j92ts4/dzzytIk1SpldARBu9APq8G12bgvl+z/fd+9f05Z78wqlHu+zYAvwBpcDjIJMa6JUCEF1fKHaDLoCQH/MOu/v4rmll/j5AKOv+KXYBRPXn8qfcVmiBMmqv0su/rTPL36x3S5x1i//mmy2rGc+d7Pg1wOeReEyXSROO2Ms80cYSCh5UGL0m7oqXyHw6PK30Pxz5paR9Y2MeqA/lbKC+vUncYWGqVAxJDlEEYRzuTEwoAXVLWDdBiEo2fh8ezcB2dccm15pCEfo2PZEoZ2jjJYWcIrPvAZiA7lkHOPI73vRhb3HcKyt38Z7IK2bzZgRxCBQhNgjUDqGBm2t0HYLuUXBisKCgwBCQr97MliCUKUT/yMy6k/7yjf4ciweEIfgAhoOIuWCkULhUaYAHIgMqAymkhyJBEBiZuEbDM//tgNnL/qS0Dfs3lVnbXPcgS4dtaiLOETKCSBK7lSmUgrAVEyaifdpor9yo8Kp8CYyi9IsPIfIva+0CZrts0oljXbZgGZBWS2zQIyC8hsmwVkFpDZNgvILCCz7YVv/xvsngTF5f/dkQAAAABJRU5ErkJggg==",xv=()=>L.jsxs("svg",{viewBox:"0 0 60 40","aria-hidden":"true",children:[L.jsx("path",{fill:"#012169",d:"M0 0h60v40H0z"}),L.jsx("path",{stroke:"#fff",strokeWidth:"8",d:"M0 0l60 40M60 0L0 40"}),L.jsx("path",{stroke:"#c8102e",strokeWidth:"3",d:"M0 0l60 40M60 0L0 40"}),L.jsx("path",{stroke:"#fff",strokeWidth:"13",d:"M30 0v40M0 20h60"}),L.jsx("path",{stroke:"#c8102e",strokeWidth:"8",d:"M30 0v40M0 20h60"})]}),el=({text:o})=>[...kn(o)].map((a,s)=>{const c=jt(a);return c===a?a:L.jsx("span",{className:`syl n${c.length}`,"data-b":a,children:L.jsx("span",{children:c})},s)}),$e=(o,a)=>o&&$l[a]?L.jsx(el,{text:$l[a]}):a,Ci=(o,a)=>o&&$l[a]?kn($l[a]):a,Is=({plan:o})=>{const[a,s]=z.useState(!1);return L.jsx("button",{className:"say","aria-label":"Play pronunciation",disabled:a,onClick:()=>{s(!0),kv(o()).catch(console.error).finally(()=>s(!1))},children:a?"…":"🔊"})},Os=o=>L.jsx(cd,{viewTransition:!0,...o});function Ev(){const[o,a]=z.useState(!1),[s,c]=z.useState(""),[f,h]=z.useState(!1),d=z.useRef(),{pathname:m}=tl(),v=rd(),S=m.split("/")[1]||"home",C=()=>S!=="dictionary"&&v("/dictionary",{viewTransition:!0}),E=(I,A)=>{const j=d.current;j.value=kn(I);const te=Gm(j.value,A);j.setSelectionRange(te,te),c(I),I&&C()},V=I=>{const A=d.current;let j=jt(A.value.slice(0,A.selectionStart)).length;const te=jt(A.value.slice(0,A.selectionEnd)).length,Q=jt(A.value);I===null&&(j===te&&(j=Math.max(0,j-1)),I=""),A.focus({preventScroll:!0}),E(Q.slice(0,j)+I+Q.slice(te),j+I.length)},_=I=>{if(I.nativeEvent.isComposing)return;const A=I.target;E(jt(A.value),jt(A.value.slice(0,A.selectionStart)).length)};return L.jsxs("div",{className:`app ${S} ${f?"osk-open":""}`,children:[L.jsxs("header",{children:[L.jsx(Os,{to:"/",className:"brand",children:$e(o,"Hankanese")}),L.jsx("nav",{children:["dictionary","grammar","phrase"].map(I=>L.jsx(Km,{viewTransition:!0,to:"/"+I,children:$e(o,I)},I))}),L.jsx("button",{className:"icon","aria-pressed":f,"aria-label":"Hankan keyboard",onClick:()=>h(!f),children:"力"}),L.jsx("button",{className:"icon",onClick:()=>a(!o),"aria-label":o?"Mode: Hankanese":"Mode: English",children:o?L.jsx("img",{src:Nd,alt:""}):L.jsx(xv,{})})]}),L.jsxs("main",{children:[["home","dictionary","script"].includes(S)&&L.jsx("input",{ref:d,className:"search",type:"search",defaultValue:kn(s),inputMode:f?"none":"search","aria-label":"Search",placeholder:Ci(o,"Type English word, Hankanese word, or anything…"),onClick:C,onInput:_,onCompositionEnd:_,onKeyDown:I=>{I.key==="Backspace"&&!I.ctrlKey&&!I.metaKey&&!I.altKey&&(I.preventDefault(),V(null))}}),L.jsx("div",{className:"page",children:L.jsx(Pm,{context:{hk:o,q:s}})})]}),f&&L.jsx(Rv,{hk:o,type:V,close:()=>h(!1)})]})}const xi=({e:o,hk:a,word:s=o.rom})=>{const c=L.jsx("b",{className:"hks",children:L.jsx(el,{text:o.hk})},"s"),f=L.jsx("b",{children:s},"r"),h=L.jsx("span",{className:"ipa",children:o.ipa},"i");return a?[c,f,h]:[f,h,c]};function Uf(){const{hk:o}=to(),[a,s]=z.useState("word"),[c,f]=z.useState(0),h=zs.filter(m=>m.type===a&&m.status==="active"),d=h[c%h.length];return L.jsxs("section",{className:"hero",children:[L.jsxs("div",{className:"intro",children:[L.jsx("img",{src:Nd,alt:"Hankanese flag"}),L.jsx("p",{children:o?L.jsx(el,{text:$l.intro}):L.jsxs(L.Fragment,{children:[L.jsx("b",{children:"Hankanese"})," is an artistic language inspired by Asian languages, with its own phonology and writing system, called Hankana."]})}),L.jsx(Os,{to:"/script",children:$e(o,"Click here to see the script")})]}),L.jsxs("article",{children:[L.jsxs("div",{className:"row",children:[L.jsx("select",{"aria-label":"Entry type",value:a,onChange:m=>{s(m.target.value),f(0)},children:["Word","Grammar","Phrase"].map(m=>L.jsx("option",{value:m.toLowerCase(),children:Ci(o,m)},m))}),L.jsx("button",{className:"dice","aria-label":"Random entry",onClick:()=>f(c+1+Math.floor(Math.random()*Math.max(1,h.length-1))),children:"🎲"})]}),L.jsxs("div",{className:"head",children:[L.jsx(xi,{e:d,hk:o,word:d.en||d.rom}),L.jsx(Is,{plan:()=>yd(d.hk)})]}),L.jsxs("p",{children:[L.jsx("b",{children:$e(o,"Definition")})," ",d.desc||d.en]}),L.jsxs("p",{children:[L.jsx("b",{children:$e(o,"Notes")})," ",$e(o,d.sub)]})]})]})}function Pv(){const{hk:o,q:a}=to(),[s,c]=z.useState(["core","common"]),f=a.trim().toLowerCase(),h=zs.filter(d=>s.includes(d.level)&&[d.hk,d.rom,d.en,d.desc,...d.tags].join(" ").toLowerCase().includes(f));return L.jsxs("section",{children:[L.jsxs("div",{className:"filters",children:[["core","common","uncommon","obscure"].map(d=>L.jsx("button",{className:"chip","aria-pressed":s.includes(d),onClick:()=>c(s.includes(d)?s.filter(m=>m!==d):[...s,d]),children:$e(o,d)},d)),L.jsx("span",{}),["List","A–Z by usage","Hankana"].map(d=>L.jsx("select",{"aria-label":d,children:L.jsx("option",{children:Ci(o,d)})},d))]}),L.jsxs("ul",{className:"results",children:[h.map(d=>{const m=hv[d.replacedBy];return L.jsxs("li",{children:[L.jsx(xi,{e:d,hk:o}),L.jsx(Is,{plan:()=>yd(d.hk)}),L.jsx("em",{className:d.type,children:$e(o,d.type)}),L.jsx("small",{children:[d.sub,...d.tags].map((v,S)=>L.jsxs("span",{children:[S>0&&" · ",$e(o,v)]},v+S))}),L.jsxs("span",{children:[d.en&&L.jsxs("b",{children:[d.en,". "]}),d.desc]}),d.parts&&L.jsxs("small",{className:"parts",children:["= ",d.parts.map(([v,S],C)=>L.jsxs("span",{children:[C>0&&" + ",L.jsx(el,{text:v})," ",S]},C))]}),d.status==="obsolete"&&L.jsxs("small",{children:[$e(o,"Old word"),m&&L.jsxs(L.Fragment,{children:[", ",$e(o,"now"),": ",L.jsx(el,{text:m.hk})," ",m.rom]})]})]},d.id)}),!h.length&&L.jsxs("li",{children:[$e(o,"No entry matches")," “",kn(a),"” ",$e(o,"Try another spelling.")]})]})]})}const Bf=o=>({hk:o,rom:dd(o),ipa:no(o)}),Cv=()=>{const{hk:o}=to();return L.jsxs("section",{children:[L.jsx("h1",{children:$e(o,"Grammar")}),L.jsx("div",{className:"rules",children:Sv.map(a=>L.jsxs("article",{className:"rule",children:[L.jsx("h2",{children:a.title}),a.hk&&L.jsxs("div",{className:"head",children:[L.jsx(xi,{e:Bf(a.hk),hk:o}),L.jsx("em",{className:"grammar",children:$e(o,"grammar")}),L.jsx("small",{children:$e(o,a.sub)})]}),L.jsx("p",{children:a.note}),L.jsx("ul",{className:"ex",children:a.ex.map(([s,c])=>L.jsxs("li",{children:[L.jsx(xi,{e:Bf(s),hk:o}),L.jsx("span",{children:c})]},s))})]},a.id))})]})},Dv=()=>{const{hk:o}=to();return L.jsxs("section",{children:[L.jsxs("h1",{children:[L.jsx(Os,{to:"/","aria-label":"Back",children:"‹"})," ",$e(o,"Script")]}),L.jsx("div",{className:"letters",children:hd.map(([a,s,c])=>L.jsxs("div",{children:[L.jsx("b",{children:a}),L.jsx(Is,{plan:()=>gd(a)}),L.jsxs("span",{className:"ipa",children:["/",a==="ㅇ"?"∅, ŋ":s,"/"]}),L.jsx("span",{children:L.jsx(el,{text:c})})]},a))})]})};function Rv({hk:o,type:a,close:s}){const[c,f]=z.useState(!1),[h,d]=z.useState(null),m=z.useRef(),v=z.useRef(null),S=(A,j)=>({x:Math.max(0,Math.min(A,innerWidth-m.current.offsetWidth)),y:Math.max(0,Math.min(j,innerHeight-m.current.offsetHeight))});z.useEffect(()=>{const A=()=>d(j=>j&&S(j.x,j.y));return addEventListener("resize",A),()=>removeEventListener("resize",A)},[]);const C=A=>{if(A.target.closest("button"))return;A.preventDefault();const j=m.current.getBoundingClientRect();v.current={dx:(A.clientX-j.left)/j.width,dy:A.clientY-j.top,sx:A.clientX,sy:A.clientY},A.currentTarget.setPointerCapture(A.pointerId)},E=A=>{const j=v.current;if(!j||Math.hypot(A.clientX-j.sx,A.clientY-j.sy)<4)return;j.moved=!0;const te=Math.min(600,innerWidth-16);d(S(A.clientX-j.dx*te,A.clientY-j.dy))},V=A=>{var j;(j=v.current)!=null&&j.moved&&A.clientY>innerHeight-40&&d(null),v.current=null},_=A=>{a(A),f(!1)},I=({ch:A,label:j=A,...te})=>L.jsx("button",{onClick:()=>_(A),...te,children:j});return L.jsxs("div",{ref:m,className:`osk ${h?"float":""}`,style:h?{left:h.x,top:h.y}:void 0,onPointerDown:A=>A.preventDefault(),children:[L.jsxs("div",{className:"bar",onPointerDown:C,onPointerMove:E,onPointerUp:V,onPointerCancel:V,children:[L.jsx("span",{children:$e(o,"Hankanese script")}),h&&L.jsx("button",{onClick:()=>d(null),children:$e(o,"Dock")}),L.jsx("button",{"aria-label":"Close keyboard",onClick:s,children:"✕"})]}),L.jsxs("div",{className:"keys",children:[uv.map((A,j)=>L.jsxs("div",{children:[j===3&&L.jsx("button",{className:"wide","aria-pressed":c,onClick:()=>f(!c),children:"⇧"}),A.map(([te,Q])=>L.jsx("button",{onClick:()=>_(c?Q:te),children:c?Q:te},te)),j===3&&L.jsx("button",{className:"wide","aria-label":"Backspace",onClick:()=>_(null),children:"⌫"})]},j)),L.jsxs("div",{children:[L.jsx(I,{ch:"{"}),L.jsx(I,{ch:"}"}),L.jsx(I,{ch:","}),L.jsx(I,{ch:" ",label:Ci(o,"space"),className:"space"}),L.jsx(I,{ch:"."})]})]})]})}const Av=({name:o})=>{const{hk:a}=to();return L.jsxs("section",{children:[L.jsx("h1",{children:$e(a,o)}),L.jsx("p",{children:$e(a,"This page is not written yet.")})]})},wd=o=>(o==null?void 0:o.tagName)==="INPUT"?o.value.slice(o.selectionStart,o.selectionEnd):String(getSelection());for(const o of["copy","cut"])document.addEventListener(o,a=>{const s=wd(a.target);s&&(a.preventDefault(),a.clipboardData.setData("text/plain",jt(s)),o==="cut"&&a.target.tagName==="INPUT"&&(a.target.setRangeText(""),a.target.dispatchEvent(new Event("input",{bubbles:!0}))))});document.addEventListener("dragstart",o=>{const a=wd(o.target.nodeType===1?o.target:null);a&&o.dataTransfer.setData("text/plain",jt(a))});const Tv=jm([{element:L.jsx(Ev,{}),children:[{path:"/",element:L.jsx(Uf,{})},{path:"/dictionary",element:L.jsx(Pv,{})},{path:"/script",element:L.jsx(Dv,{})},{path:"/grammar",element:L.jsx(Cv,{})},{path:"/phrase",element:L.jsx(Av,{name:"Phrase"})},{path:"*",element:L.jsx(Uf,{})}]}]);fp.createRoot(document.getElementById("root")).render(L.jsx(Bm,{router:Tv}));
