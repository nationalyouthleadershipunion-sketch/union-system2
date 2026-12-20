var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator,h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var x=b.prototype=new y;x.constructor=b,g(x,v.prototype),x.isPureReactComponent=!0;var S=Array.isArray;function C(){}var w={H:null,A:null,T:null,S:null},T=Object.prototype.hasOwnProperty;function E(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ee(e){return typeof e==`object`&&!!e&&e.$$typeof===t}var D=/\/+/g;function O(e,t){return typeof e==`object`&&e&&e.key!=null?function(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}(``+e.key):t.toString(36)}function te(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(C,C):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function ne(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,ne(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+O(e,0):a,S(o)?(i=``,c!=null&&(i=c.replace(D,`$&/`)+`/`),ne(o,r,i,``,function(e){return e})):o!=null&&(ee(o)&&(o=function(e,t){return E(e.type,t,e.props)}(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(D,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(S(e))for(var u=0;u<e.length;u++)a=e[u],s=l+O(a,u),c+=ne(a,r,i,s,o);else if(typeof(u=function(e){return typeof e!=`object`||!e?null:typeof(e=m&&e[m]||e[`@@iterator`])==`function`?e:null}(e))==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+O(a,u++),c+=ne(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return ne(te(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function re(e,t,n){if(e==null)return e;var r=[],i=0;return ne(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ie(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var ae=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function oe(e){var t=w.T,n={};n.types=t===null?null:t.types,w.T=n;try{var r=e(),i=w.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(C,ae)}catch(e){ae(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),w.T=t}}function se(e){var t=w.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else oe(se.bind(null,e))}var ce={map:re,forEach:function(e,t,n){re(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return re(e,function(){t++}),t},toArray:function(e){return re(e,function(e){return e})||[]},only:function(e){if(!ee(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=ce,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return w.H.useMemoCache(e)}},e.addTransitionType=se,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!T.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return E(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)T.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps)i[r]===void 0&&(i[r]=o[r]);return E(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=ee,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ie}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=oe,e.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},e.use=function(e){return w.H.use(e)},e.useActionState=function(e,t,n){return w.H.useActionState(e,t,n)},e.useCallback=function(e,t){return w.H.useCallback(e,t)},e.useContext=function(e){return w.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return w.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return w.H.useEffect(e,t)},e.useEffectEvent=function(e){return w.H.useEffectEvent(e)},e.useId=function(){return w.H.useId()},e.useImperativeHandle=function(e,t,n){return w.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return w.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return w.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return w.H.useMemo(e,t)},e.useOptimistic=function(e,t){return w.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return w.H.useReducer(e,t,n)},e.useRef=function(e){return w.H.useRef(e)},e.useState=function(e){return w.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return w.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return w.H.useTransition()},e.version=`19.3.1`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,D());else{var t=n(l);t!==null&&ne(x,t.startTime-e)}}}var S=!1,C=-1,w=5,T=-1;function E(){return g?!0:!(e.unstable_now()-T<w)}function ee(){if(g=!1,S){var t=e.unstable_now();T=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&E());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ne(x,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?D():S=!1}}}var D;if(typeof y==`function`)D=function(){y(ee)};else if(typeof MessageChannel<`u`){var O=new MessageChannel,te=O.port2;O.port1.onmessage=ee,D=function(){te.postMessage(null)}}else D=function(){_(ee,0)};function ne(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,ne(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,D()))),r},e.unstable_shouldYield=E,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`),c=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function l(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return function(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}(e,t,null,r)},e.flushSync=function(e){var t=c.T,n=i.p;try{if(c.T=null,i.p=2,e)return e()}finally{c.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=l(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=l(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return c.H.useFormState(e,t,n)},e.useFormStatus=function(){return c.H.useHostTransitionStatus()},e.version=`19.3.1`})),m=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){for(var t=e,n=t;n&&!n.alternate;)(t=n).flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function o(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function s(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function c(e){if(a(e)!==e)throw Error(i(188))}function l(e){var t=e.alternate;if(!t){if((t=a(e))===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var s=o.alternate;if(s===null){if((r=o.return)!==null){n=r;continue}break}if(o.child===s.child){for(s=o.child;s;){if(s===n)return c(o),e;if(s===r)return c(o),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=o,r=s;else{for(var l=!1,u=o.child;u;){if(u===n){l=!0,n=o,r=s;break}if(u===r){l=!0,r=o,n=s;break}u=u.sibling}if(!l){for(u=s.child;u;){if(u===n){l=!0,n=s,r=o;break}if(u===r){l=!0,r=s,n=o;break}u=u.sibling}if(!l)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function d(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if((t=d(e))!==null)return t;e=e.sibling}return null}function p(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&p(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function h(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function g(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function _(e){var t=[null,null],n=h(e);return n===null||v(t,e,n.child,{foundSelf:!1}),t}function v(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&v(e,t,n.child,r))return!0;n=n.sibling}return!1}function y(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var b=null,x=null;function S(e,t,n){return e===n||e===t&&(b=e,!0)}function C(e,t,n){return e===n?(x=e,!1):e===t&&(x!==null&&(b=e),!0)}function w(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function T(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var E=Object.assign,ee=Symbol.for(`react.element`),D=Symbol.for(`react.transitional.element`),O=Symbol.for(`react.portal`),te=Symbol.for(`react.fragment`),ne=Symbol.for(`react.strict_mode`),re=Symbol.for(`react.profiler`),ie=Symbol.for(`react.consumer`),ae=Symbol.for(`react.context`),oe=Symbol.for(`react.forward_ref`),se=Symbol.for(`react.suspense`),ce=Symbol.for(`react.suspense_list`),le=Symbol.for(`react.memo`),ue=Symbol.for(`react.lazy`),de=Symbol.for(`react.activity`),fe=Symbol.for(`react.legacy_hidden`),pe=Symbol.for(`react.memo_cache_sentinel`),me=Symbol.for(`react.view_transition`),he=Symbol.for(`react.recoverable`),ge=Symbol.iterator;function _e(e){return typeof e!=`object`||!e?null:typeof(e=ge&&e[ge]||e[`@@iterator`])==`function`?e:null}var ve=Symbol.for(`react.client.reference`);function ye(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===ve?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case te:return`Fragment`;case re:return`Profiler`;case ne:return`StrictMode`;case se:return`Suspense`;case ce:return`SuspenseList`;case de:return`Activity`;case me:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case O:return`Portal`;case ae:return e.displayName||`Context`;case ie:return(e._context.displayName||`Context`)+`.Consumer`;case oe:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``)===``?`ForwardRef`:`ForwardRef(`+e+`)`;case le:return(t=e.displayName||null)===null?ye(e.type)||`Memo`:t;case ue:t=e._payload,e=e._init;try{return ye(e(t))}catch{}}return null}var be=Array.isArray,k=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,A=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,xe={pending:!1,data:null,method:null,action:null},Se=[],Ce=-1;function we(e){return{current:e}}function Te(e){0>Ce||(e.current=Se[Ce],Se[Ce]=null,Ce--)}function j(e,t){Ce++,Se[Ce]=e.current,e.current=t}var Ee=we(null),et=we(null),tt=we(null),nt=we(null);function rt(e,t){switch(j(tt,t),j(et,e),j(Ee,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?ib(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=ib(t),e=ab(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}Te(Ee),j(Ee,e)}function it(){Te(Ee),Te(et),Te(tt)}function at(e){var t=e.memoizedState;t!==null&&(_5._currentValue=t.memoizedState,j(nt,e)),t=Ee.current;var n=ab(t,e.type);t!==n&&(j(et,e),j(Ee,n))}function ot(e){et.current===e&&(Te(Ee),Te(et)),nt.current===e&&(Te(nt),_5._currentValue=xe)}var st,ct;function lt(e){if(st===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);st=t&&t[1]||``,ct=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+st+e+ct}var ut=!1;function dt(e,t){if(!e||ut)return``;ut=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{ut=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?lt(n):``}function ft(e,t){switch(e.tag){case 26:case 27:case 5:return lt(e.type);case 16:return lt(`Lazy`);case 13:return e.child!==t&&t!==null?lt(`Suspense Fallback`):lt(`Suspense`);case 19:return lt(`SuspenseList`);case 0:case 15:return dt(e.type,!1);case 11:return dt(e.type.render,!1);case 1:return dt(e.type,!0);case 31:return lt(`Activity`);case 30:return lt(`ViewTransition`);default:return``}}function pt(e){try{var t=``,n=null;do t+=ft(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var mt=Object.prototype.hasOwnProperty,ht=t.unstable_scheduleCallback,gt=t.unstable_cancelCallback,_t=t.unstable_shouldYield,vt=t.unstable_requestPaint,yt=t.unstable_now,bt=t.unstable_getCurrentPriorityLevel,xt=t.unstable_ImmediatePriority,St=t.unstable_UserBlockingPriority,Ct=t.unstable_NormalPriority,wt=t.unstable_LowPriority,Tt=t.unstable_IdlePriority,Et=t.log,en=t.unstable_setDisableYieldValue,tn=null,nn=null;function rn(e){if(typeof Et==`function`&&en(e),nn&&typeof nn.setStrictMode==`function`)try{nn.setStrictMode(tn,e)}catch{}}var an=Math.clz32?Math.clz32:function(e){return(e>>>=0)==0?32:31-(on(e)/sn|0)|0},on=Math.log,sn=Math.LN2,cn=256,ln=262144,un=4194304;function dn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function fn(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a)===0?o===0?n||(n=r&~e)!==0&&(i=dn(n)):i=dn(o):i=dn(s):(r=s&~a)===0?(o&=s)===0?n||(n=s&~e)!==0&&(i=dn(n)):i=dn(o):i=dn(r),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function pn(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function mn(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-an(n),i=1<<r;t|=e[r],n&=~i}return t}function hn(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function gn(){var e=un;return!((un<<=1)&62914560)&&(un=4194304),e}function _n(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function vn(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function yn(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-an(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&bn(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function bn(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-an(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function xn(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-an(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function Sn(e,t){var n=t&-t;return((n=n&42?1:Cn(n))&(e.suspendedLanes|t))===0?n:0}function Cn(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function wn(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function Tn(){var e=A.p;return e===0?(e=window.event)===void 0?32:a7(e.type):e}function En(e,t){var n=A.p;try{return A.p=e,t()}finally{A.p=n}}var er=Math.random().toString(36).slice(2),tr=`__reactFiber$`+er,M=`__reactProps$`+er,nr=`__reactContainer$`+er,rr=`__reactEvents$`+er,ir=`__reactListeners$`+er,ar=`__reactHandles$`+er,or=`__reactResources$`+er,sr=`__reactMarker$`+er,cr=`__reactLoad$`+er;function lr(e){delete e[tr],delete e[M],delete e[ir],delete e[ar]}function ur(e){var t;if(t=e[tr])return t;for(var n=e.parentNode;n;){if(t=n[nr]||n[tr]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=ax(e);e!==null;){if(n=e[tr])return n;e=ax(e)}return t}e=n,n=e.parentNode}return null}function dr(e){if(e=e[tr]||e[nr]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function fr(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function pr(e){var t=e[or];return t||=e[or]={hoistableStyles:new Map,hoistableScripts:new Map}}function mr(e){e[sr]=!0}function hr(e){e[cr]=void 0}var gr=new Set,_r={};function vr(e,t){yr(e,t),yr(e+`Capture`,t)}function yr(e,t){for(_r[e]=t,e=0;e<t.length;e++)gr.add(t[e])}var br=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),xr={},Sr={};function Cr(e){return mt.call(Sr,e)?!0:mt.call(xr,e)?!1:br.test(e)?Sr[e]=!0:(xr[e]=!0,!1)}var N=!1;function wr(){var e=N;return N=!1,e}function Tr(e,t,n){if(Cr(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function Er(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function ei(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function ti(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function ni(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function ri(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function ii(e){if(!e._valueTracker){var t=ni(e)?`checked`:`value`;e._valueTracker=ri(e,t,``+e[t])}}function ai(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=ni(e)?e.checked?`true`:`false`:e.value),(e=r)!==n&&(t.setValue(e),!0)}var oi=/[\n"\\]/g;function si(e){return e.replace(oi,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function ci(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+ti(t)):e.value!==``+ti(t)&&(e.value=``+ti(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):ui(e,ti(n)):o===`number`&&e.value==t?ui(e,ti(e.value)):ui(e,ti(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+ti(s):e.removeAttribute(`name`)}function li(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){ii(e);return}n=n==null?``:``+ti(n),t=t==null?n:``+ti(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),ii(e)}function ui(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function di(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+ti(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function fi(e,t,n){t!=null&&((t=``+ti(t))!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+ti(n)}function pi(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(be(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}t=n??=``}n=ti(t),e.defaultValue=n,(r=e.textContent)===n&&r!==``&&r!==null&&(e.value=r),ii(e)}function mi(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var P=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function hi(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||P.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function gi(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,N=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(hi(e,a,r),N=!0)}else for(var o in t)t.hasOwnProperty(o)&&hi(e,o,t[o])}function _i(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var vi=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),yi=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function bi(e){return yi.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function xi(){}var Si=null;function Ci(e){return(e=e.target||e.srcElement||window).correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var wi=null,Ti=null;function Ei(e){var t=dr(e);if(t&&(e=t.stateNode)){var n=e[M]||null;switch(e=t.stateNode,t.type){case`input`:if(ci(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+si(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[M]||null;if(!a)throw Error(i(90));ci(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)(r=n[t]).form===e.form&&ai(r)}break;case`textarea`:fi(e,n.value,n.defaultValue);break;case`select`:(t=n.value)!=null&&di(e,!!n.multiple,t,!1)}}}var ea=!1;function ta(e,t,n){if(ea)return e(t,n);ea=!0;try{return e(t)}finally{if(ea=!1,(wi!==null||Ti!==null)&&(l4(),wi&&(t=wi,e=Ti,Ti=wi=null,Ei(t),e)))for(t=0;t<e.length;t++)Ei(e[t])}}function na(e,t){var n=e.stateNode;if(n===null)return null;var r=n[M]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var F=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,ra=!1;if(F)try{var ia={};Object.defineProperty(ia,"passive",{get:function(){ra=!0}}),window.addEventListener(`test`,ia,ia),window.removeEventListener(`test`,ia,ia)}catch{ra=!1}var aa=null,oa=null,sa=null;function ca(){if(sa)return sa;var e,t=oa,n=t.length,r,i=`value`in aa?aa.value:aa.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return sa=i.slice(e,1<r?1-r:void 0)}function la(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode)===0&&t===13&&(e=13):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ua(){return!0}function da(){return!1}function fa(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?ua:da,this.isPropagationStopped=da,this}return E(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=ua)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=ua)},persist:function(){},isPersistent:ua}),t}var pa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ma=fa(pa),ha=E({},pa,{view:0,detail:0}),ga=fa(ha),_a,va,ya,ba=E({},ha,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ro,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==ya&&(ya&&e.type===`mousemove`?(_a=e.screenX-ya.screenX,va=e.screenY-ya.screenY):va=_a=0,ya=e),_a)},movementY:function(e){return`movementY`in e?e.movementY:va}}),xa=fa(ba),Sa=fa(E({},ba,{dataTransfer:0})),I=fa(E({},ha,{relatedTarget:0})),Ca=fa(E({},pa,{animationName:0,elapsedTime:0,pseudoElement:0})),wa=fa(E({},pa,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Ta=fa(E({},pa,{data:0})),Ea={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},eo={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},to={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function no(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=to[e])?!!t[e]:!1}function ro(){return no}var io=fa(E({},ha,{key:function(e){if(e.key){var t=Ea[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=la(e))===13?`Enter`:String.fromCharCode(e):e.type===`keydown`||e.type===`keyup`?eo[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ro,charCode:function(e){return e.type===`keypress`?la(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?la(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),ao=fa(E({},ba,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),oo=fa(E({},pa,{submitter:0})),so=fa(E({},ha,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ro})),co=fa(E({},pa,{propertyName:0,elapsedTime:0,pseudoElement:0})),L=fa(E({},ba,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),lo=fa(E({},pa,{newState:0,oldState:0,source:0})),uo=[9,13,27,32],fo=F&&`CompositionEvent`in window,po=null;F&&`documentMode`in document&&(po=document.documentMode);var mo=F&&`TextEvent`in window&&!po,ho=F&&(!fo||po&&8<po&&11>=po),go=` `,_o=!1;function vo(e,t){switch(e){case`keyup`:return uo.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function yo(e){return typeof(e=e.detail)==`object`&&`data`in e?e.data:null}var bo=!1;function xo(e,t){switch(e){case`compositionend`:return yo(t);case`keypress`:return t.which===32?(_o=!0,go):null;case`textInput`:return(e=t.data)===go&&_o?null:e;default:return null}}function So(e,t){if(bo)return e===`compositionend`||!fo&&vo(e,t)?(e=ca(),sa=oa=aa=null,bo=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return ho&&t.locale!==`ko`?null:t.data;default:return null}}var Co={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function wo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!Co[e.type]:t===`textarea`}function To(e,t,n,r){wi?Ti?Ti.push(r):Ti=[r]:wi=r,t=h6(t,`onChange`),0<t.length&&(n=new ma(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var Eo=null,es=null;function ts(e){c6(e,0)}function ns(e){if(ai(fr(e)))return e}function rs(e,t){if(e===`change`)return t}var is=!1;if(F){var as;if(F){var os=`oninput`in document;if(!os){var ss=document.createElement(`div`);ss.setAttribute(`oninput`,`return;`),os=typeof ss.oninput==`function`}as=os}else as=!1;is=as&&(!document.documentMode||9<document.documentMode)}function cs(){Eo&&(Eo.detachEvent(`onpropertychange`,ls),es=Eo=null)}function ls(e){if(e.propertyName===`value`&&ns(es)){var t=[];To(t,es,e,Ci(e)),ta(ts,t)}}function us(e,t,n){e===`focusin`?(cs(),Eo=t,es=n,Eo.attachEvent(`onpropertychange`,ls)):e===`focusout`&&cs()}function ds(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return ns(es)}function fs(e,t){if(e===`click`)return ns(t)}function ps(e,t){if(e===`input`||e===`change`)return ns(t)}var ms=typeof Object.is==`function`?Object.is:function(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t};function hs(e,t){if(ms(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!mt.call(t,i)||!ms(e[i],t[i]))return!1}return!0}function gs(e){if((e||=typeof document<`u`?document:void 0)===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function _s(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function vs(e,t){var n=_s(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=_s(n)}}function ys(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ys(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function bs(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=gs(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=gs(e.document)}return t}function xs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Ss=F&&`documentMode`in document&&11>=document.documentMode,Cs=null,ws=null,Ts=null,Es=!1;function ec(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Es||Cs==null||Cs!==gs(r)||(r=Cs,`selectionStart`in r&&xs(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Ts&&hs(Ts,r)||(Ts=r,r=h6(ws,`onSelect`),0<r.length&&(t=new ma(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Cs)))}function tc(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var nc={animationend:tc(`Animation`,`AnimationEnd`),animationiteration:tc(`Animation`,`AnimationIteration`),animationstart:tc(`Animation`,`AnimationStart`),transitionrun:tc(`Transition`,`TransitionRun`),transitionstart:tc(`Transition`,`TransitionStart`),transitioncancel:tc(`Transition`,`TransitionCancel`),transitionend:tc(`Transition`,`TransitionEnd`)},rc={},ic={};F&&(ic=document.createElement(`div`).style,`AnimationEvent`in window||(delete nc.animationend.animation,delete nc.animationiteration.animation,delete nc.animationstart.animation),`TransitionEvent`in window||delete nc.transitionend.transition);function ac(e){if(rc[e])return rc[e];if(!nc[e])return e;var t=nc[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in ic)return rc[e]=t[n];return e}var oc=ac(`animationend`),sc=ac(`animationiteration`),cc=ac(`animationstart`),lc=ac(`transitionrun`),uc=ac(`transitionstart`),dc=ac(`transitioncancel`),fc=ac(`transitionend`),pc=new Map,mc=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);mc.push(`scrollEnd`);function hc(e,t){pc.set(e,t),vr(t,[e])}var gc=0;function _c(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=_2.identifierPrefix;var n=gc++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function vc(e){if(e==null||typeof e==`string`)return e;var t=null,n=T2;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function yc(e,t){return e=vc(e),(t=vc(t))==null?e===`auto`?null:e:t===`auto`?null:t}var bc=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},xc=[],Sc=0,Cc=0;function wc(){for(var e=Sc,t=Cc=Sc=0;t<e;){var n=xc[t];xc[t++]=null;var r=xc[t];xc[t++]=null;var i=xc[t];xc[t++]=null;var a=xc[t];if(xc[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&tl(n,i,a)}}function Tc(e,t,n,r){xc[Sc++]=e,xc[Sc++]=t,xc[Sc++]=n,xc[Sc++]=r,Cc|=r,e.lanes|=r,(e=e.alternate)!==null&&(e.lanes|=r)}function Ec(e,t,n,r){return Tc(e,t,n,r),nl(e)}function el(e,t){return Tc(e,null,null,t),nl(e)}function tl(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,(r=a.alternate)!==null&&(r.childLanes|=n),a.tag===22&&((e=a.stateNode)===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-an(n),e=a.hiddenUpdates,(r=e[i])===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function nl(e){if(50<E2)throw E2=0,e4=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var rl={};function il(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function al(e,t,n,r){return new il(e,t,n,r)}function ol(e){return!(!(e=e.prototype)||!e.isReactComponent)}function sl(e,t){var n=e.alternate;return n===null?(n=al(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function cl(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function ll(e,t,n,r,a,o){var s=0;if(typeof(r=e)==`function`)ol(r)&&(s=1);else if(typeof r==`string`)s=r5(e,n,Ee.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case de:return e=al(31,n,t,a),e.elementType=de,e.lanes=o,e;case te:return ul(n.children,a,o,t);case ne:s=8,a|=24;break;case re:return e=al(12,n,t,a|2),e.elementType=re,e.lanes=o,e;case se:return e=al(13,n,t,a),e.elementType=se,e.lanes=o,e;case ce:return e=al(19,n,t,a),e.elementType=ce,e.lanes=o,e;case fe:case me:return e=a|32,e=al(30,n,t,e),e.elementType=me,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case ae:s=10;break e;case ie:s=9;break e;case oe:s=11;break e;case le:s=14;break e;case ue:s=16,r=null;break e}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=al(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function ul(e,t,n,r){return e=al(7,e,r,t),e.lanes=n,e}function dl(e,t,n){return e=al(6,e,null,t),e.lanes=n,e}function fl(e){var t=al(18,null,null,0);return t.stateNode=e,t}function pl(e,t,n){return t=al(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var ml=new WeakMap;function hl(e,t){if(typeof e==`object`&&e){var n=ml.get(e);return n===void 0?(t={value:e,source:t,stack:pt(t)},ml.set(e,t),t):n}return{value:e,source:t,stack:pt(t)}}var gl=[],_l=0,vl=null,yl=0,bl=[],xl=0,Sl=null,Cl=1,wl=``;function Tl(e,t){gl[_l++]=yl,gl[_l++]=vl,vl=e,yl=t}function El(e,t,n){bl[xl++]=Cl,bl[xl++]=wl,bl[xl++]=Sl,Sl=e;var r=Cl;e=wl;var i=32-an(r)-1;r&=~(1<<i),n+=1;var a=32-an(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Cl=1<<32-an(t)+i|n<<i|r,wl=a+e}else Cl=1<<a|n<<i|r,wl=e}function eu(e){e.return!==null&&(Tl(e,1),El(e,1,0))}function tu(e){for(;e===vl;)vl=gl[--_l],gl[_l]=null,yl=gl[--_l],gl[_l]=null;for(;e===Sl;)Sl=bl[--xl],bl[xl]=null,wl=bl[--xl],bl[xl]=null,Cl=bl[--xl],bl[xl]=null}function nu(e,t){bl[xl++]=Cl,bl[xl++]=wl,bl[xl++]=Sl,Cl=t.id,wl=t.overflow,Sl=e}var ru=null,R=null,z=!1,iu=null,au=!1,ou=Error(i(519));function su(e){throw pu(hl(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),ou}function cu(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[tr]=e,t[M]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<o6.length;n++)Q(o6[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),li(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),pi(t,r.value,r.defaultValue,r.children)}typeof(n=r.children)!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||x6(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=xi),t=!0):t=!1,t||su(e,!0)}function lu(e){for(ru=e.return;ru;)switch(ru.tag){case 5:case 31:case 13:au=!1;return;case 27:case 3:au=!0;return;default:ru=ru.return}}function uu(e){if(e!==ru)return!1;if(!z)return lu(e),z=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||sb(e.type,e.memoizedProps)),n=!n),n&&R&&su(e),lu(e),t===13){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(317));R=ix(e)}else if(t===31){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(317));R=ix(e)}else t===27?(t=R,hb(e.type)?(e=rx,rx=null,R=e):R=t):R=ru?nx(e.stateNode.nextSibling):null;return!0}function du(){R=ru=null,z=!1}function fu(){var e=iu;return e!==null&&(l2===null?l2=e:l2.push.apply(l2,e),iu=null),e}function pu(e){iu===null?iu=[e]:iu.push(e)}var mu=we(null),hu=null,gu=null;function _u(e,t,n){j(mu,t._currentValue),t._currentValue=n}function vu(e){e._currentValue=mu.current,Te(mu)}function yu(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function bu(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,(c=o.alternate)!==null&&(c.lanes|=n),yu(o.return,n,e),r||(s=null);break e}o=c.next}}else if(a.tag===18){if((s=a.return)===null)throw Error(i(341));s.lanes|=n,(o=s.alternate)!==null&&(o.lanes|=n),yu(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,(s=a.alternate)!==null&&(s.lanes|=n),yu(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if((a=s.sibling)!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function xu(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if((s=s.memoizedProps)!==null){var c=a.type;ms(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===nt.current){if((s=a.alternate)===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[_5]:e.push(_5))}a=a.return}return e!==null&&bu(t,e,n,r),t.flags|=262144,e!==null}function Su(e){for(e=e.firstContext;e!==null;){if(!ms(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Cu(e){hu=e,gu=null,(e=e.dependencies)!==null&&(e.firstContext=null)}function wu(e){return Eu(hu,e)}function Tu(e,t){return hu===null&&Cu(e),Eu(e,t)}function Eu(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},gu===null){if(e===null)throw Error(i(308));gu=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else gu=gu.next=t;return n}var ed=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},td=t.unstable_scheduleCallback,nd=t.unstable_NormalPriority,rd={$$typeof:ae,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function id(){return{controller:new ed,data:new Map,refCount:0}}function ad(e){e.refCount--,e.refCount===0&&td(nd,function(){e.controller.abort()})}function od(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var B=null,sd=null,cd=0,ld=0,ud=null;function dd(e,t){if(sd===null){var n=sd=[];cd=0,ld=t6(),ud={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return cd++,t.then(fd,fd),t}function fd(){if(--cd===0&&(B=null,sd!==null)){ud!==null&&(ud.status=`fulfilled`);var e=sd;sd=null,ld=0,ud=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function pd(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var md=k.S;k.S=function(e,t){if(f2=yt(),typeof t==`object`&&t&&typeof t.then==`function`&&dd(e,t),B!==null)for(var n=h3;n!==null;)od(n,B),n=n.next;if((n=e.types)!==null){for(var r=h3;r!==null;)od(r,n),r=r.next;if(ld!==0){(r=B)===null&&(r=B=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}md!==null&&md(e,t)};var hd=we(null);function gd(){var e=hd.current;return e===null?q.pooledCache:e}function _d(e,t){t===null?j(hd,hd.current):j(hd,t.pool)}function vd(){var e=gd();return e===null?null:{parent:rd._currentValue,pool:e}}var yd=Error(i(460)),bd=Error(i(474)),xd=Error(i(542)),Sd={then:function(){}};function Cd(e){return(e=e.status)===`fulfilled`||e===`rejected`}function wd(e,t,n){switch((n=e[n])===void 0?e.push(t):n!==t&&(t.then(xi,xi),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,tf(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(xi,xi);else{if((e=q)!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,tf(e),e}throw Ed=t,yd}}function Td(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(Ed=e,yd):e}}var Ed=null;function ef(){if(Ed===null)throw Error(i(459));var e=Ed;return Ed=null,e}function tf(e){if(e===yd||e===xd)throw Error(i(483))}var nf=null,rf=0;function af(e){var t=rf;return rf+=1,nf===null&&(nf=[]),wd(nf,e,t)}function of(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function sf(e,t){throw t.$$typeof===ee?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function cf(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=sl(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate)===null?(t.flags|=0x8000002,n):(r=r.index)<n?(t.flags|=2,n):r:(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=dl(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===te?(e=d(e,t,n.props.children,r,n.key),of(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===ue&&Td(i)===t.type)?(t=a(t,n.props),of(t,n),t.return=e,t):(t=ll(n.type,n.key,n.props,null,e.mode,r),of(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=pl(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=ul(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=dl(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case D:return n=ll(t.type,t.key,t.props,null,e.mode,n),of(n,t),n.return=e,n;case O:return t=pl(t,e.mode,n),t.return=e,t;case ue:return t=Td(t),f(e,t,n)}if(be(t)||_e(t))return t=ul(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,af(t),n);if(t.$$typeof===ae)return f(e,Tu(e,t),n);sf(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case D:return n.key===i?l(e,t,n,r):null;case O:return n.key===i?u(e,t,n,r):null;case ue:return n=Td(n),p(e,t,n,r)}if(be(n)||_e(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,af(n),r);if(n.$$typeof===ae)return p(e,t,Tu(e,n),r);sf(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case D:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case O:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case ue:return r=Td(r),m(e,t,n,r,i)}if(be(r)||_e(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,af(r),i);if(r.$$typeof===ae)return m(e,t,n,Tu(t,r),i);sf(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),z&&Tl(i,h),l;if(d===null){for(;h<s.length;h++)(d=f(i,s[h],c))!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return z&&Tl(i,h),l}for(d=r(d);h<s.length;h++)(g=m(d,i,h,s[h],c))!==null&&(e&&(_=g.alternate)!==null&&d.delete(_.key===null?h:_.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),z&&Tl(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),z&&Tl(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())(v=f(a,v.value,l))!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return z&&Tl(a,g),u}for(h=r(h);!v.done;g++,v=c.next())(v=m(h,a,g,v.value,l))!==null&&(e&&(_=v.alternate)!==null&&h.delete(_.key===null?g:_.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),z&&Tl(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===te&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case D:e:{for(var l=o.key;r!==null;){if(r.key===l){if((l=o.type)===te){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),of(c,o),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===ue&&Td(l)===r.type){n(e,r.sibling),c=a(r,o.props),of(c,o),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}o.type===te?(c=ul(o.props.children,e.mode,c,o.key),of(c,o),c.return=e,e=c):(c=ll(o.type,o.key,o.props,null,e.mode,c),of(c,o),c.return=e,e=c)}return s(e);case O:e:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=pl(o,e.mode,c),c.return=e,e=c}return s(e);case ue:return o=Td(o),_(e,r,o,c)}if(be(o))return h(e,r,o,c);if(_e(o)){if(typeof(l=_e(o))!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,af(o),c);if(o.$$typeof===ae)return _(e,r,Tu(e,o),c);sf(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=dl(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{rf=0;var i=_(e,t,n,r);return nf=null,i}catch(t){if(t===yd||t===xd)throw t;var a=al(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var lf=cf(!0),uf=cf(!1),df=!1;function ff(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function pf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function mf(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function hf(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,K&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=nl(e),tl(e,null,n),t}return Tc(e,r,t,n),nl(e)}function gf(e,t,n){if((t=t.updateQueue)!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,xn(e,n)}}function _f(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if((n=n.firstBaseUpdate)!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else(e=n.lastBaseUpdate)===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var vf=!1;function yf(){if(vf){var e=ud;if(e!==null)throw e}}function bf(e,t,n,r){vf=!1;var i=e.updateQueue;df=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,(s=u.lastBaseUpdate)!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Y&f)===f:(r&f)===f){f!==0&&f===ld&&(vf=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(typeof(m=h.payload)==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,(f=typeof m==`function`?m.call(g,d,f):m)==null)break e;d=E({},d,f);break e;case 2:df=!0}}(f=s.callback)!==null&&(e.flags|=64,p&&(e.flags|=8192),(p=i.callbacks)===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if((s=s.next)===null){if((s=i.shared.pending)===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),r2|=o,e.lanes=o,e.memoizedState=d}}function xf(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function Sf(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)xf(n[e],t)}var Cf=we(null),wf=we(0);function Tf(e,t){e=t2,j(wf,e),j(Cf,t),t2=e|t.baseLanes}function Ef(){j(wf,t2),j(Cf,Cf.current)}function ep(){t2=wf.current,Te(Cf),Te(wf)}var tp=we(null),np=null;function rp(e){var t=e.alternate;j(cp,cp.current&1),j(tp,e),np===null&&(t===null||Cf.current!==null||t.memoizedState!==null)&&(np=e)}function ip(e){j(cp,cp.current),j(tp,e),np===null&&(np=e)}function ap(e){e.tag===22?(j(cp,cp.current),j(tp,e),np===null&&(np=e)):op()}function op(){j(cp,cp.current),j(tp,tp.current)}function sp(e){Te(tp),np===e&&(np=null),Te(cp)}var cp=we(0);function lp(e,t){j(tp,tp.current),j(cp,t)}function up(e){Te(cp),Te(tp),np===e&&(np=null)}function dp(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&((n=n.dehydrated)===null||E8(n)||ex(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var fp=0,V=null,H=null,pp=null,mp=!1,hp=!1,gp=!1,_p=0,vp=0,yp=null,bp=0;function xp(){throw Error(i(321))}function Sp(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!ms(e[n],t[n]))return!1;return!0}function Cp(e,t,n,r,i,a){return fp=a,V=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,k.H=e===null||e.memoizedState===null?pg:mg,gp=!1,a=n(r,i),gp=!1,hp&&(a=Tp(t,n,r,i)),wp(e),a}function wp(e){k.H=fg;var t=H!==null&&H.next!==null;if(fp=0,pp=H=V=null,mp=!1,vp=0,yp=null,t)throw Error(i(300));e===null||i_||(e=e.dependencies)!==null&&Su(e)&&(i_=!0)}function Tp(e,t,n,r){V=e;var a=0;do{if(hp&&(yp=null),vp=0,hp=!1,25<=a)throw Error(i(301));if(a+=1,pp=H=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}k.H=hg,o=t(n,r)}while(hp);return o}function Ep(){var e=k.H,t=e.useState()[0];return t=typeof t.then==`function`?om(t):t,e=e.useState()[0],(H===null?null:H.memoizedState)!==e&&(V.flags|=1024),t}function em(){var e=_p!==0;return _p=0,e}function tm(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function nm(e){if(mp){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}mp=!1}fp=0,pp=H=V=null,hp=!1,vp=_p=0,yp=null}function rm(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return pp===null?V.memoizedState=pp=e:pp=pp.next=e,pp}function im(){if(H===null){var e=V.alternate;e=e===null?null:e.memoizedState}else e=H.next;var t=pp===null?V.memoizedState:pp.next;if(t!==null)pp=t,H=e;else{if(e===null)throw V.alternate===null?Error(i(467)):Error(i(310));H=e,e={memoizedState:H.memoizedState,baseState:H.baseState,baseQueue:H.baseQueue,queue:H.queue,next:null},pp===null?V.memoizedState=pp=e:pp=pp.next=e}return pp}function am(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function om(e){var t=vp;return vp+=1,yp===null&&(yp=[]),e=wd(yp,e,t),t=V,(pp===null?t.memoizedState:pp.next)===null&&(t=t.alternate,k.H=t===null||t.memoizedState===null?pg:mg),e}function sm(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return om(e);if(e.$$typeof===he)return;if(e.$$typeof===ae)return wu(e)}throw Error(i(438,String(e)))}function cm(e){var t=null,n=V.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=V.alternate;r!==null&&(r=r.updateQueue)!==null&&(r=r.memoCache)!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})}if(t??={data:[],index:0},n===null&&(n=am(),V.updateQueue=n),n.memoCache=t,(n=t.data[t.index])===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=pe;return t.index++,n}function lm(e,t){return typeof t==`function`?t(e):t}function um(e){return dm(im(),H,e)}function dm(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(fp&f)===f:(Y&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===ld&&(d=!0);else if((fp&p)===p){u=u.next,p===ld&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,V.lanes|=p,r2|=p;f=u.action,gp&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,V.lanes|=f,r2|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!ms(o,e.memoizedState)&&(i_=!0,d&&(n=ud)!==null))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function fm(e){var t=im(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);ms(o,t.memoizedState)||(i_=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function pm(e,t,n){var r=V,a=im(),o=z;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!ms((H||a).memoizedState,n);if(s&&(a.memoizedState=n,i_=!0),a=a.queue,dh(gm.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||pp!==null&&!!(pp.memoizedState.tag&1),oh(e?9:8,{destroy:void 0},hm.bind(null,r,a,n,t),null),e){if(r.flags|=2048,q===null)throw Error(i(349));o||fp&127||mm(r,t,n)}return n}function mm(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},(t=V.updateQueue)===null?(t=am(),V.updateQueue=t,t.stores=[e]):(n=t.stores)===null?t.stores=[e]:n.push(e)}function hm(e,t,n,r){t.value=n,t.getSnapshot=r,_m(t)&&vm(e)}function gm(e,t,n){return n(function(){_m(t)&&vm(e)})}function _m(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!ms(e,n)}catch{return!0}}function vm(e){var t=el(e,2);t!==null&&i4(t,e,2)}function ym(e){var t=rm();if(typeof e==`function`){var n=e;if(e=n(),gp){rn(!0);try{n()}finally{rn(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:lm,lastRenderedState:e},t}function bm(e,t,n,r){return e.baseState=n,dm(e,H,typeof r==`function`?r:lm)}function xm(e,t,n,r,a){if(lg(e))throw Error(i(485));if((e=t.action)!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};k.T===null?o.isTransition=!1:n(!0),r(o),(n=t.pending)===null?(o.next=t.pending=o,Sm(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Sm(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=k.T,o={};o.types=a===null?null:a.types,k.T=o;try{var s=n(i,r),c=k.S;c!==null&&c(o,s),Cm(e,t,s)}catch(n){Tm(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),k.T=a}}else try{a=n(i,r),Cm(e,t,a)}catch(n){Tm(e,t,n)}}function Cm(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){wm(e,t,n)},function(n){return Tm(e,t,n)}):wm(e,t,n)}function wm(e,t,n){t.status=`fulfilled`,t.value=n,Em(t),e.state=n,(t=e.pending)!==null&&((n=t.next)===t?e.pending=null:(n=n.next,t.next=n,Sm(e,n)))}function Tm(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Em(t),t=t.next;while(t!==r)}e.action=null}function Em(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function eh(e,t){return t}function th(e,t){if(z){var n=q.formState;if(n!==null){e:{var r=V;if(z){if(R){t:{for(var i=R,a=au;i.nodeType!==8;)if(!a||(i=nx(i.nextSibling))===null){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){R=nx(i.nextSibling),r=i.data===`F!`;break e}}su(r)}r=!1}r&&(t=n[0])}}return n=rm(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:eh,lastRenderedState:t},n.queue=r,n=og.bind(null,V,r),r.dispatch=n,r=ym(!1),a=cg.bind(null,V,!1,r.queue),r=rm(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=xm.bind(null,V,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function nh(e){return rh(im(),H,e)}function rh(e,t,n){if(t=dm(e,t,eh)[0],e=um(lm)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=om(t)}catch(e){throw e===yd?xd:e}else r=t;t=im();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(V.flags|=2048,oh(9,{destroy:void 0},ih.bind(null,i,n),null)),[r,a,e]}function ih(e,t){e.action=t}function ah(e){var t=im(),n=H;if(n!==null)return rh(t,n,e);im(),t=t.memoizedState,n=im();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function oh(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},(t=V.updateQueue)===null&&(t=am(),V.updateQueue=t),(n=t.lastEffect)===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function sh(){return im().memoizedState}function ch(e,t,n,r){var i=rm();V.flags|=e,i.memoizedState=oh(1|t,{destroy:void 0},n,r===void 0?null:r)}function lh(e,t,n,r){var i=im();r=r===void 0?null:r;var a=i.memoizedState.inst;H!==null&&r!==null&&Sp(r,H.memoizedState.deps)?i.memoizedState=oh(t,a,n,r):(V.flags|=e,i.memoizedState=oh(1|t,a,n,r))}function uh(e,t){ch(8390656,8,e,t)}function dh(e,t){lh(2048,8,e,t)}function fh(e){V.flags|=4;var t=V.updateQueue;if(t===null)t=am(),V.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function ph(e){var t=im().memoizedState;return fh({ref:t,nextImpl:e}),function(){if(K&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function mh(e,t){return lh(4,2,e,t)}function hh(e,t){return lh(4,4,e,t)}function gh(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function _h(e,t,n){n=n==null?null:n.concat([e]),lh(4,4,gh.bind(null,t,e),n)}function vh(){}function yh(e,t){var n=im();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Sp(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function bh(e,t){var n=im();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&Sp(t,r[1]))return r[0];if(r=e(),gp){rn(!0);try{e()}finally{rn(!1)}}return n.memoizedState=[r,t],r}function xh(e,t,n){return n===void 0||fp&0x40000000&&!(Y&261930)?e.memoizedState=t:(e.memoizedState=n,e=n4(),V.lanes|=e,r2|=e,n)}function Sh(e,t,n,r){return ms(n,t)?n:Cf.current===null?!(fp&106)||fp&0x40000000&&!(Y&261930)?(i_=!0,e.memoizedState=n):(e=n4(),V.lanes|=e,r2|=e,t):(e=xh(e,n,r),ms(e,t)||(i_=!0),e)}function Ch(e,t,n,r,i){var a=A.p;A.p=a!==0&&8>a?a:8;var o=k.T,s={};s.types=o===null?null:o.types,k.T=s,cg(e,!1,t,n);try{var c=i(),l=k.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?sg(e,t,pd(c,r),t4(e)):sg(e,t,r,t4(e))}catch(n){sg(e,t,{then:function(){},status:`rejected`,reason:n},t4())}finally{A.p=a,o!==null&&s.types!==null&&(o.types=s.types),k.T=o}}function wh(){}function Th(e,t,n,r){if(e.tag!==5)throw Error(i(476));Ch(e,Eh(e).queue,t,xe,n===null?wh:function(){return eg(e),n(r)})}function Eh(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:xe,baseState:xe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:lm,lastRenderedState:xe},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:lm,lastRenderedState:n},next:null},e.memoizedState=t,(e=e.alternate)!==null&&(e.memoizedState=t),t}function eg(e){var t=Eh(e);t.next===null&&(t=e.alternate.memoizedState),sg(e,t.next.queue,{},t4())}function tg(){return wu(_5)}function ng(){return im().memoizedState}function rg(){return im().memoizedState}function ig(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=t4();e=mf(n);var r=hf(t,e,n);r!==null&&(i4(r,t,n),gf(r,t,n)),t={cache:id()},e.payload=t;return}t=t.return}}function ag(e,t,n){var r=t4();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},lg(e)?ug(t,n):(n=Ec(e,t,n,r))!==null&&(i4(n,e,r),dg(n,t,r))}function og(e,t,n){sg(e,t,n,t4())}function sg(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(lg(e))ug(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer)!==null)try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,ms(s,o))return Tc(e,t,i,0),q===null&&wc(),!1}catch{}if((n=Ec(e,t,i,r))!==null)return i4(n,e,r),dg(n,t,r),!0}return!1}function cg(e,t,n,r){if(r={lane:2,revertLane:t6(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},lg(e)){if(t)throw Error(i(479))}else(t=Ec(e,n,r,2))!==null&&i4(t,e,2)}function lg(e){var t=e.alternate;return e===V||t!==null&&t===V}function ug(e,t){hp=mp=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function dg(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,xn(e,n)}}var fg={readContext:wu,use:sm,useCallback:xp,useContext:xp,useEffect:xp,useImperativeHandle:xp,useLayoutEffect:xp,useInsertionEffect:xp,useMemo:xp,useReducer:xp,useRef:xp,useState:xp,useDebugValue:xp,useDeferredValue:xp,useTransition:xp,useSyncExternalStore:xp,useId:xp,useHostTransitionStatus:xp,useFormState:xp,useActionState:xp,useOptimistic:xp,useMemoCache:xp,useCacheRefresh:xp,useEffectEvent:xp},pg={readContext:wu,use:sm,useCallback:function(e,t){return rm().memoizedState=[e,t===void 0?null:t],e},useContext:wu,useEffect:uh,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),ch(4194308,4,gh.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ch(4194308,4,e,t)},useInsertionEffect:function(e,t){ch(4,2,e,t)},useMemo:function(e,t){var n=rm();t=t===void 0?null:t;var r=e();if(gp){rn(!0);try{e()}finally{rn(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=rm();if(n!==void 0){var i=n(t);if(gp){rn(!0);try{n(t)}finally{rn(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=ag.bind(null,V,e),[r.memoizedState,e]},useRef:function(e){var t=rm();return e={current:e},t.memoizedState=e},useState:function(e){e=ym(e);var t=e.queue,n=og.bind(null,V,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:vh,useDeferredValue:function(e,t){return xh(rm(),e,t)},useTransition:function(){var e=ym(!1);return e=Ch.bind(null,V,e.queue,!0,!1),rm().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=V,a=rm();if(z){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),q===null)throw Error(i(349));Y&127||mm(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,uh(gm.bind(null,r,o,e),[e]),r.flags|=2048,oh(9,{destroy:void 0},hm.bind(null,r,o,n,t),null),n},useId:function(){var e=rm(),t=q.identifierPrefix;if(z){var n=wl,r=Cl;n=(r&~(1<<32-an(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=_p++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=bp++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:tg,useFormState:th,useActionState:th,useOptimistic:function(e){var t=rm();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=cg.bind(null,V,!0,n),n.dispatch=t,[e,t]},useMemoCache:cm,useCacheRefresh:function(){return rm().memoizedState=ig.bind(null,V)},useEffectEvent:function(e){var t=rm(),n={impl:e};return t.memoizedState=n,function(){if(K&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},mg={readContext:wu,use:sm,useCallback:yh,useContext:wu,useEffect:dh,useImperativeHandle:_h,useInsertionEffect:mh,useLayoutEffect:hh,useMemo:bh,useReducer:um,useRef:sh,useState:function(){return um(lm)},useDebugValue:vh,useDeferredValue:function(e,t){return Sh(im(),H.memoizedState,e,t)},useTransition:function(){var e=um(lm)[0],t=im().memoizedState;return[typeof e==`boolean`?e:om(e),t]},useSyncExternalStore:pm,useId:ng,useHostTransitionStatus:tg,useFormState:nh,useActionState:nh,useOptimistic:function(e,t){return bm(im(),H,e,t)},useMemoCache:cm,useCacheRefresh:rg,useEffectEvent:ph},hg={readContext:wu,use:sm,useCallback:yh,useContext:wu,useEffect:dh,useImperativeHandle:_h,useInsertionEffect:mh,useLayoutEffect:hh,useMemo:bh,useReducer:fm,useRef:sh,useState:function(){return fm(lm)},useDebugValue:vh,useDeferredValue:function(e,t){var n=im();return H===null?xh(n,e,t):Sh(n,H.memoizedState,e,t)},useTransition:function(){var e=fm(lm)[0],t=im().memoizedState;return[typeof e==`boolean`?e:om(e),t]},useSyncExternalStore:pm,useId:ng,useHostTransitionStatus:tg,useFormState:ah,useActionState:ah,useOptimistic:function(e,t){var n=im();return H===null?(n.baseState=e,[e,n.queue.dispatch]):bm(n,H,e,t)},useMemoCache:cm,useCacheRefresh:rg,useEffectEvent:ph};function gg(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:E({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var _g={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=t4(),i=mf(r);i.payload=t,n!=null&&(i.callback=n),(t=hf(e,i,r))!==null&&(i4(t,e,r),gf(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=t4(),i=mf(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),(t=hf(e,i,r))!==null&&(i4(t,e,r),gf(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=t4(),r=mf(n);r.tag=2,t!=null&&(r.callback=t),(t=hf(e,r,n))!==null&&(i4(t,e,n),gf(t,e,n))}};function vg(e,t,n,r,i,a,o){return typeof(e=e.stateNode).shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!hs(n,r)||!hs(i,a):!0}function yg(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&_g.enqueueReplaceState(t,t.state,null)}function bg(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=E({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function xg(e){bc(e)}function Sg(e){console.error(e)}function Cg(e){bc(e)}function wg(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Tg(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Eg(e,t,n){return n=mf(n),n.tag=3,n.payload={element:null},n.callback=function(){wg(e,t)},n}function e_(e){return e=mf(e),e.tag=3,e}function t_(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Tg(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Tg(t,n,r),typeof i!=`function`&&(h2===null?h2=new Set([this]):h2.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function n_(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if((t=n.alternate)!==null&&xu(t,n,a,!0),(n=tp.current)!==null){switch(n.tag){case 31:case 13:case 19:return np===null?g4():n.alternate===null&&n2===0&&(n2=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===Sd?n.flags|=16384:((t=n.updateQueue)===null?n.updateQueue=new Set([r]):t.add(r),u3(e,r,a)),!1;case 22:return n.flags|=65536,r===Sd?n.flags|=16384:((t=n.updateQueue)===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue)===null?t.retryQueue=new Set([r]):n.add(r),u3(e,r,a)),!1}throw Error(i(435,n.tag))}return u3(e,r,a),g4(),!1}if(z)return(t=tp.current)===null?(r!==ou&&(t=Error(i(423),{cause:r}),pu(hl(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=hl(r,n),a=Eg(e.stateNode,r,a),_f(e,a),n2!==4&&(n2=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==ou&&(e=Error(i(422),{cause:r}),pu(hl(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=hl(o,n),c2===null?c2=[o]:c2.push(o),n2!==4&&(n2=2),t===null)return!0;r=hl(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Eg(n.stateNode,r,e),_f(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(h2===null||!h2.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=e_(a),t_(a,e,n,r),_f(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var r_=Error(i(461)),i_=!1;function a_(e,t,n,r){t.child=e===null?uf(t,null,n,r):lf(t,e.child,n,r)}function o_(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Cu(t),r=Cp(e,t,n,o,a,i),s=em(),e!==null&&!i_?(tm(e,t,i),a1(e,t,i)):(z&&s&&eu(t),t.flags|=1,a_(e,t,r,i),t.child)}function U(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!ol(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,s_(e,t,a,r,i)):(e=ll(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!o1(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?hs:n,n(o,r)&&e.ref===t.ref)return a1(e,t,i)}return t.flags|=1,e=sl(a,r),e.ref=t.ref,e.return=t,t.child=e}function s_(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(hs(a,r)&&e.ref===t.ref){if(i_=!1,t.pendingProps=r=a,o1(e,i))e.flags&131072&&(i_=!0);else return t.lanes=e.lanes,a1(e,t,i)}}return m_(e,t,n,r,i)}function c_(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return u_(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&_d(t,a===null?null:a.cachePool),a===null?Ef():Tf(t,a),ap(t);else return r=t.lanes=536870912,u_(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&_d(t,null),Ef(),op()):(_d(t,a.cachePool),Tf(t,a),op(),t.memoizedState=null);return a_(e,t,i,n),t.child}function l_(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function u_(e,t,n,r,i){var a=gd();return a=a===null?null:{parent:rd._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&_d(t,null),Ef(),ap(t),e!==null&&xu(e,t,r,!0),t.childLanes=i,null}function W(e,t){return t=C_({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function d_(e,t,n){return lf(t,e.child,null,n),e=W(t,t.pendingProps),e.flags|=2,sp(t),t.memoizedState=null,e}function f_(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(z){if(r.mode===`hidden`)return e=W(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},l_(null,e);if(ip(t),(e=R)?(e=T8(e,au),(e=e!==null&&e.data===`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:Sl===null?null:{id:Cl,overflow:wl},retryLane:536870912,hydrationErrors:null},n=fl(e),n.return=t,t.child=n,ru=t,R=null)):e=null,e===null)throw su(t);return t.lanes=536870912,null}return W(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(ip(t),a){if(t.flags&256)t.flags&=-257,t=d_(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(i_||xu(e,t,n,!1),a=(n&e.childLanes)!==0,i_||a){if(Cf.current===null){if((r=q)!==null&&(s=Sn(r,n))!==0&&s!==o.retryLane)throw o.retryLane=s,el(e,s),i4(r,e,s),r_;g4()}t=d_(e,t,n)}else e=o.treeContext,R=nx(s.nextSibling),ru=t,z=!0,iu=null,au=!1,e!==null&&nu(t,e),t=W(t,r),t.flags|=0x8001000;return t}return e=sl(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function p_(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function m_(e,t,n,r,i){return Cu(t),n=Cp(e,t,n,r,void 0,i),r=em(),e!==null&&!i_?(tm(e,t,i),a1(e,t,i)):(z&&r&&eu(t),t.flags|=1,a_(e,t,n,i),t.child)}function h_(e,t,n,r,i,a){return Cu(t),t.updateQueue=null,n=Tp(t,r,n,i),wp(e),r=em(),e!==null&&!i_?(tm(e,t,a),a1(e,t,a)):(z&&r&&eu(t),t.flags|=1,a_(e,t,n,a),t.child)}function g_(e,t,n,r,i){if(Cu(t),t.stateNode===null){var a=rl,o=n.contextType;typeof o==`object`&&o&&(a=wu(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=_g,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},ff(t),o=n.contextType,a.context=typeof o==`object`&&o?wu(o):rl,a.state=t.memoizedState,typeof(o=n.getDerivedStateFromProps)==`function`&&(gg(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&_g.enqueueReplaceState(a,a.state,null),bf(t,r,a,i),yf(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=bg(n,s);a.props=c;var l=a.context,u=n.contextType;o=rl,typeof u==`object`&&u&&(o=wu(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&yg(t,a,r,o),df=!1;var f=t.memoizedState;a.state=f,bf(t,r,a,i),yf(),l=t.memoizedState,s||f!==l||df?(typeof d==`function`&&(gg(t,n,d,r),l=t.memoizedState),(c=df||vg(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,pf(e,t),o=t.memoizedProps,u=bg(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=rl,typeof l==`object`&&l&&(c=wu(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&yg(t,a,r,c),df=!1,f=t.memoizedState,a.state=f,bf(t,r,a,i),yf();var p=t.memoizedState;o!==d||f!==p||df||e!==null&&e.dependencies!==null&&Su(e.dependencies)?(typeof s==`function`&&(gg(t,n,s,r),p=t.memoizedState),(u=df||vg(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Su(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,p_(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=lf(t,e.child,null,i),t.child=lf(t,null,n,i)):a_(e,t,n,i),t.memoizedState=a.state,e=t.child):e=a1(e,t,i),e}function __(e,t,n,r){return du(),t.flags|=256,a_(e,t,n,r),t.child}var v_={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function y_(e){return{baseLanes:e,cachePool:vd()}}function b_(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=o2),e}function x_(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(cp.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(z){if(i?rp(t):op(),(e=R)?(e=T8(e,au),(e=e!==null&&e.data!==`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:Sl===null?null:{id:Cl,overflow:wl},retryLane:536870912,hydrationErrors:null},n=fl(e),n.return=t,t.child=n,ru=t,R=null)):e=null,e===null)throw su(t);return t.lanes=ex(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(op(),i=t.mode,a=C_({mode:`hidden`,children:a},i),r=ul(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=y_(n),r.childLanes=b_(e,o,n),t.memoizedState=v_,l_(null,r)):(rp(t),S_(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return T_(e,t,a,o,r,c,s,n)}return i?(op(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=sl(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=ul(i,a,n,null),i.flags|=2):i=sl(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,l_(null,r),r=t.child,(i=e.child.memoizedState)===null?i=y_(n):((a=i.cachePool)===null?a=vd():(s=rd._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=b_(e,o,n),t.memoizedState=v_,l_(e.child,r)):(rp(t),n=e.child,e=n.sibling,n=sl(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&((o=t.deletions)===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function S_(e,t){return t=C_({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function C_(e,t){return e=al(22,e,null,t),e.lanes=0,e}function w_(e,t,n){return lf(t,e.child,null,n),e=S_(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function T_(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(rp(t),t.flags&=-257,w_(e,t,c)):t.memoizedState===null?(op(),o=a.fallback,s=t.mode,a=C_({mode:`visible`,children:a.children},s),o=ul(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,lf(t,e.child,null,c),a=t.child,a.memoizedState=y_(c),a.childLanes=b_(e,r,c),t.memoizedState=v_,l_(null,a)):(op(),t.child=e.child,t.flags|=128,null);if(rp(t),ex(o)){if(r=o.nextSibling&&o.nextSibling.dataset)var l=r.dgst;return(r=l)!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,pu({value:a,source:null,stack:null})),w_(e,t,c)}if(i_||xu(e,t,c,!1),r=(c&e.childLanes)!==0,i_||r){if(Cf.current!==null)return w_(e,t,c);if((r=q)!==null&&(a=Sn(r,c))!==0&&a!==s.retryLane)throw s.retryLane=a,el(e,a),i4(r,e,a),r_;return E8(o)||g4(),w_(e,t,c)}return E8(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,R=nx(o.nextSibling),ru=t,z=!0,iu=null,au=!1,e!==null&&nu(t,e),t=S_(t,a.children),t.flags|=0x8001000,t)}function E_(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),yu(e.return,t,n)}function e1(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&dp(n)===null&&(t=e),e=e.sibling}return t}function t1(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function n1(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function r1(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=cp.current;if(t.flags&128)return lp(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,lp(t,o),i===`backwards`&&e!==null?(n1(e),a_(e,t,r,n),n1(e)):a_(e,t,r,n),r=z?yl:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&E_(e,n,t);else if(e.tag===19)E_(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:(n=e1(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,n1(t)),t1(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if((e=i.alternate)!==null&&dp(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}t1(t,!0,n,null,a,r);break;case`together`:t1(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:(n=e1(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),t1(t,!1,i,n,a,r)}return t.child}function i1(e,t,n){var r=t.pendingProps;return _u(t,t.type,r.value),a_(e,t,r.children,n),t.child}function a1(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),r2|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(xu(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=sl(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=sl(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function o1(e,t){return(e.lanes&t)!==0||!!((e=e.dependencies)!==null&&Su(e))}function s1(e,t,n){switch(t.tag){case 3:rt(t,t.stateNode.containerInfo),_u(t,rd,e.memoizedState.cache),du();break;case 27:case 5:at(t);break;case 4:rt(t,t.stateNode.containerInfo);break;case 10:_u(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,ip(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return rp(t),t.flags|=128,null;r=xu(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?x_(e,t,n):(rp(t),(e=a1(e,t,n))===null?null:e.sibling)}rp(t);break;case 19:if(t.flags&128)return r1(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(xu(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return r1(e,t,n);t.flags|=128}if((i=t.memoizedState)!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),lp(t,cp.current),r)break;return null;case 22:return t.lanes=0,c_(e,t,n,t.pendingProps);case 24:_u(t,rd,e.memoizedState.cache)}return a1(e,t,n)}function c1(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)i_=!0;else{if(!o1(e,n)&&!(t.flags&128))return i_=!1,s1(e,t,n);i_=!!(e.flags&131072)}}else i_=!1,z&&t.flags&1048576&&El(t,yl,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=Td(t.elementType),t.type=e,typeof e==`function`)ol(e)?(r=bg(e,r),t.tag=1,t=g_(null,t,e,r,n)):(t.tag=0,t=m_(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===oe){t.tag=11,t=o_(null,t,e,r,n);break e}if(a===le){t.tag=14,t=U(null,t,e,r,n);break e}if(a===ae){t.tag=10,t.type=e,t=i1(null,t,n);break e}}throw t=ye(e)||e,Error(i(306,t,``))}}return t;case 0:return m_(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=bg(r,t.pendingProps),g_(e,t,r,a,n);case 3:e:{if(rt(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,pf(e,t),bf(t,r,null,n);var s=t.memoizedState;if(r=s.cache,_u(t,rd,r),r!==o.cache&&bu(t,[rd],n,!0),yf(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=__(e,t,r,n);break e}if(r!==a){a=hl(Error(i(424)),t),pu(a),t=__(e,t,r,n);break e}for(e=(e=t.stateNode.containerInfo).nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,R=nx(e.firstChild),ru=t,z=!0,iu=null,au=!0,n=uf(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(du(),r===a){t=a1(e,t,n);break e}a_(e,t,r,n)}t=t.child}return t;case 26:return p_(e,t),e===null?(n=gx(t.type,null,t.pendingProps,null))?t.memoizedState=n:z||(t.stateNode=ob(t.type,t.pendingProps,tt.current,t)):t.memoizedState=gx(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return at(t),e===null&&z&&(r=t.stateNode=sx(t.type,t.pendingProps,tt.current),ru=t,au=!0,a=R,hb(t.type)?(rx=a,R=nx(r.firstChild)):R=a),a_(e,t,t.pendingProps.children,n),p_(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&z&&((a=r=R)&&((r=C8(r,t.type,t.pendingProps,au))===null?a=!1:(t.stateNode=r,ru=t,R=nx(r.firstChild),au=!1,a=!0)),a||su(t)),at(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,sb(a,o)?r=null:s!==null&&sb(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=Cp(e,t,Ep,null,null,n),_5._currentValue=a),p_(e,t),a_(e,t,r,n),t.child;case 6:return e===null&&z&&((e=n=R)&&((n=w8(n,t.pendingProps,au))===null?e=!1:(t.stateNode=n,ru=t,R=null,e=!0)),e||su(t)),null;case 13:return x_(e,t,n);case 4:return rt(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=lf(t,null,r,n):a_(e,t,r,n),t.child;case 11:return o_(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,p_(e,t),a_(e,t,r,n),t.child;case 8:case 12:return a_(e,t,t.pendingProps.children,n),t.child;case 10:return i1(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,Cu(t),a=wu(a),r=r(a),t.flags|=1,a_(e,t,r,n),t.child;case 14:return U(e,t,t.type,t.pendingProps,n);case 15:return s_(e,t,t.type,t.pendingProps,n);case 19:return r1(e,t,n);case 31:return f_(e,t,n);case 22:return c_(e,t,n,t.pendingProps);case 24:return Cu(t),r=wu(rd),e===null?((a=gd())===null&&(a=q,o=id(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},ff(t),_u(t,rd,a)):((e.lanes&n)!==0&&(pf(e,t),bf(t,null,null,n),yf()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,_u(t,rd,r),r!==a.cache&&bu(t,[rd],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),_u(t,rd,r))),a_(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),(r=t.pendingProps).name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:z&&eu(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:p_(e,t),a_(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function l1(e){e.flags|=4}function u1(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?i5(t,r):i5(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(p4())e.flags|=8192;else throw Ed=Sd,bd}}else e.flags&=-16777217}function d1(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!a5(t)){if(p4())e.flags|=8192;else throw Ed=Sd,bd}}function f1(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:gn(),e.lanes|=t,s2|=t)}function p1(e,t){if(!z)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function m1(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function h1(e,t,n){var r=t.pendingProps;switch(tu(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return m1(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),vu(rd),it(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(uu(t)?l1(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,fu())),m1(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(l1(t),o===null?(m1(t),u1(t,a,null,r,n)):(m1(t),d1(t,o))):o?o===e.memoizedState?(m1(t),t.flags&=-16777217):(l1(t),m1(t),d1(t,o)):((e=e.memoizedProps)!==r&&l1(t),m1(t),u1(t,a,e,r,n)),null;case 27:if(ot(t),n=tt.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&l1(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return m1(t),t.subtreeFlags&=-33554433,null}e=Ee.current,uu(t)?cu(t,e):(e=sx(a,r,n),t.stateNode=e,l1(t))}return m1(t),t.subtreeFlags&=-33554433,null;case 5:if(ot(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&l1(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return m1(t),t.subtreeFlags&=-33554433,null}if(o=Ee.current,uu(t))cu(t,o);else{var s=rb(tt.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[tr]=t,o[M]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,C6(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&l1(t)}}return m1(t),t.subtreeFlags&=-33554433,u1(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&l1(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=tt.current,uu(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,(a=ru)!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[tr]=t,(e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||x6(e.nodeValue,n)))||su(t,!0)}else e=rb(e).createTextNode(r),e[tr]=t,t.stateNode=e}return m1(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=uu(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(557));e[tr]=t}else du(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;m1(t),e=!1}else n=fu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(sp(t),t):(sp(t),null);if(t.flags&128)throw Error(i(558))}return m1(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=uu(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,!(a=a===null?null:a.dehydrated))throw Error(i(317));a[tr]=t}else du(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;m1(t),a=!1}else a=fu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(sp(t),t):(sp(t),null)}return sp(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),f1(t,t.updateQueue),m1(t),null);case 4:return it(),e===null&&d6(t.stateNode.containerInfo),t.flags|=67108864,m1(t),null;case 10:return vu(t.type),m1(t),null;case 19:if(up(t),(r=t.memoizedState)===null)return m1(t),null;if(a=!!(t.flags&128),(o=r.rendering)===null){if(a)p1(r,!1);else{if(n2!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if((o=dp(e))!==null){for(t.flags|=128,p1(r,!1),e=o.updateQueue,t.updateQueue=e,f1(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)cl(n,e),n=n.sibling;return lp(t,cp.current&1|2),z&&Tl(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&yt()>p2&&(t.flags|=128,a=!0,p1(r,!1),t.lanes=4194304)}}else{if(!a){if((e=dp(o))!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,f1(t,e),p1(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!z)return m1(t),null}else 2*yt()-r.renderingStartTime>p2&&n!==536870912&&(t.flags|=128,a=!0,p1(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):((e=r.last)===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=yt(),e.sibling=null,o=cp.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||z?lp(t,o):(n=o,j(tp,t),j(cp,n),np===null&&(np=t)),z&&Tl(t,r.treeForkCount),e}return m1(t),null;case 22:case 23:return sp(t),ep(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(m1(t),t.subtreeFlags&6&&(t.flags|=8192)):m1(t),(n=t.updateQueue)!==null&&f1(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&Te(hd),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),vu(rd),m1(t),null;case 25:return null;case 30:return t.flags|=33554432,m1(t),null}throw Error(i(156,t.tag))}function g1(e,t){switch(tu(t),t.tag){case 1:return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 3:return vu(rd),it(),(e=t.flags)&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return ot(t),null;case 31:if(t.memoizedState!==null){if(sp(t),t.alternate===null)throw Error(i(340));du()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 13:if(sp(t),(e=t.memoizedState)!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));du()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 19:return up(t),(e=t.flags)&65536?(t.flags=e&-65537|128,(e=t.memoizedState)!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return it(),null;case 10:return vu(t.type),null;case 22:case 23:return sp(t),ep(),e!==null&&Te(hd),(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 24:return vu(rd),null;default:return null}}function _1(e,t){switch(tu(t),t.tag){case 3:vu(rd),it();break;case 26:case 27:case 5:ot(t);break;case 4:it();break;case 31:t.memoizedState!==null&&sp(t);break;case 13:sp(t);break;case 19:up(t);break;case 10:vu(t.type);break;case 22:case 23:sp(t),ep(),e!==null&&Te(hd);break;case 24:vu(rd)}}function v1(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function y1(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function b1(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Sf(t,n)}catch(t){Z(e,e.return,t)}}}function x1(e,t,n){n.props=bg(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function S1(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=_c(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=e8(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new t8(e);p(e.child,!1,v8,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function C1(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,(e=e.alternate)!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function w1(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)b8(e.stateNode,t[n])}function T1(e){for(var t=e.return;t!==null&&(t0(t)&&b8(e.stateNode,t.stateNode),!e0(t));)t=t.return}function E1(e){for(var t=e.return;t!==null&&(t0(t)&&x8(e.stateNode,t.stateNode),!e0(t));)t=t.return}function e0(e){return e.tag===5||e.tag===3||e.tag===27}function t0(e){return e&&e.tag===7&&e.stateNode!==null}function n0(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function r0(e,t,n){try{var r=e.stateNode;T6(r,e.type,n,t),r[M]=t}catch(t){Z(e,e.return,t)}}function i0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&hb(e.type)||e.tag===4}function a0(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||i0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&hb(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function o0(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):((t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).appendChild(i),(n=n._reactRootContainer)!=null||t.onclick!==null||(t.onclick=xi)),w1(e,r),N=!0;else if(i!==4&&(i===27&&(w1(e,r),r=null,hb(e.type)&&(n=e.stateNode,t=null)),(e=e.child)!==null))for(o0(e,t,n,r),e=e.sibling;e!==null;)o0(e,t,n,r),e=e.sibling}function s0(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),w1(e,r),N=!0;else if(i!==4&&(i===27&&(w1(e,r),r=null,hb(e.type)&&(n=e.stateNode)),(e=e.child)!==null))for(s0(e,t,n,r),e=e.sibling;e!==null;)s0(e,t,n,r),e=e.sibling}function c0(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);C6(t,r,n),t[tr]=e,t[M]=n}catch(t){Z(e,e.return,t)}}var l0=!1,u0=null;function d0(e){(e.tag===30||e.subtreeFlags&33554432)&&(l0=!0)}var f0=null;function p0(){var e=f0;return f0=null,e}var m0=0;function h0(e,t,n,r,i){return m0=0,g0(e.child,t,n,r,i)}function g0(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=xb(o);r.push(s),s.view&&(a=!0)}else a||xb(o).view&&(a=!0);l0=!0,vb(o,m0===0?t:t+`_`+m0,n),m0++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||g0(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function _0(e,t){for(;e!==null;)e.tag===5?yb(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||_0(e.child,t),e=e.sibling}function v0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(v0(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;(t=yc(t.default,t.share))!==`none`&&(h0(e,n,t,null,!1)||_0(e.child,!1))}e=e.sibling}}function y0(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=_c(r,n),a=yc(r.default,n.paired?r.share:r.enter);a===`none`?v0(e):h0(e,i,a,null,!1)?(v0(e),n.paired||t||r4(e,r.onEnter)):_0(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)y0(e,t),e=e.sibling;else v0(e)}function b0(e){if(u0!==null&&u0.size!==0){var t=u0;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=yc(n.default,n.share);if(a!==`none`&&(h0(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,r4(e,n.onShare)):_0(e.child,!1)),t.delete(r),t.size===0)break}}}b0(e)}e=e.sibling}}}function x0(e){if(e.tag===30){var t=e.memoizedProps,n=_c(t,e.stateNode),r=u0===null?void 0:u0.get(n),i=yc(t.default,r===void 0?t.exit:t.share);i!==`none`&&(h0(e,n,i,null,!1)?r===void 0?r4(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,u0.delete(n),r4(e,t.onShare)):_0(e.child,!1)),u0!==null&&b0(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)x0(e),e=e.sibling;else u0!==null&&b0(e)}function S0(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=_c(t,e.stateNode);t=yc(t.default,t.update),e.flags&=-5,t!==`none`&&h0(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&S0(e);e=e.sibling}}function C0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,_0(e.child,!1))}C0(e)}e=e.sibling}}function w0(e){if(e.tag===30)e.stateNode.paired=null,_0(e.child,!1),C0(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)w0(e),e=e.sibling;else C0(e)}function T0(e){for(e=e.child;e!==null;)e.tag===30?_0(e.child,!1):e.subtreeFlags&33554432&&T0(e),e=e.sibling}function E0(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&m0<a.length){var l=a[m0],u=xb(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&vb(c,m0===0?n:n+`_`+m0,i),s&&e.flags&4||(f0===null&&(f0=[]),f0.push(c,m0===0?r:r+`_`+m0,t.memoizedProps)),m0++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:E0(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function ev(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=_c(n,r),a=yc(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(Sb)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;m0=0,i=E0(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||r4(e,n.onUpdate))}else e.subtreeFlags&33554432&&ev(e,t);e=e.sibling}}var tv=!1,G=!1,nv=!1,rv=!1,iv=typeof WeakSet==`function`?WeakSet:Set,av=null,ov=!1,sv=!1,cv=!1,lv=!1;function uv(e,t,n){if(e=e.containerInfo,tb=T5,e=bs(e),xs(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(nb={focusedElem:e,selectionRange:r},T5=!1,n=(n&335544064)===n,av=t,t=n?9270:1024;av!==null;){if(e=av,n&&(r=e.deletions)!==null)for(a=0;a<r.length;a++)n&&x0(r[a]);if(e.alternate===null&&e.flags&2)n&&d0(e),dv(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&x0(r),dv(n);continue}if(r!==null&&r.memoizedState!==null){n&&d0(e),dv(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,av=r):(n&&S0(e),dv(n))}}u0=null}function dv(e){for(;av!==null;){var t=av,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=bg(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,(n=r.nodeType)===9)S8(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:S8(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=_c(r.memoizedProps,r.stateNode),a=t.memoizedProps,(a=yc(a.default,a.update))!==`none`&&h0(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if((r=t.sibling)!==null){r.return=t.return,av=r;break}av=t.return}}function fv(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:ay(e,n),r&4&&v1(5,n);break;case 1:if(ay(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=bg(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&b1(n),r&512&&S1(n,n.return);break;case 3:if(ay(e,n),r&64&&(e=n.updateQueue)!==null){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{Sf(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&c0(n);case 26:case 5:ay(e,n),t===null&&r&4&&n0(n),r&512&&S1(n,n.return);break;case 12:ay(e,n);break;case 31:ay(e,n),r&4&&xv(e,n);break;case 13:ay(e,n),r&4&&Sv(e,n),r&64&&(e=n.memoizedState)!==null&&(e=e.dehydrated)!==null&&(n=p3.bind(null,n),tx(e,n));break;case 22:if(!(r=n.memoizedState!==null||tv)){var a=t!==null&&t.memoizedState!==null||G;t=tv,i=G,tv=r,(G=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),sy(e,n,r)):ay(e,n),tv=t,G=i}break;case 30:ay(e,n),r&512&&S1(n,n.return);break;case 7:r&512&&S1(n,n.return);default:ay(e,n)}}function pv(e,t){for(e=e.child;e!==null;)mv(e,t),e=e.sibling}function mv(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}hv(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,N=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?_b(s,!0):_b(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&pv(e,t);break;default:pv(e,t)}}function hv(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:mv(n,r);break e;case 22:n.memoizedState===null&&hv(n,r);break e;default:hv(n,r)}}e=e.sibling}}function gv(e){var t=e.alternate;t!==null&&(e.alternate=null,gv(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode)!==null&&lr(t),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var _v=null,vv=!1;function yv(e,t,n){for(n=n.child;n!==null;)bv(e,t,n),n=n.sibling}function bv(e,t,n){if(nn&&typeof nn.onCommitFiberUnmount==`function`)try{nn.onCommitFiberUnmount(tn,n)}catch{}switch(n.tag){case 26:G||C1(n,t),yv(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!G&&(n=n.stateNode).parentNode.removeChild(n);break;case 27:G||C1(n,t),E1(n);var r=_v,i=vv;hb(n.type)&&(_v=n.stateNode,vv=!1),yv(e,t,n),cx(n.stateNode,n.type,n.memoizedProps),_v=r,vv=i;break;case 5:G||C1(n,t),E1(n);case 6:if(n.tag===6&&E1(n),r=_v,i=vv,_v=null,yv(e,t,n),_v=r,vv=i,_v!==null){if(vv)try{(_v.nodeType===9?_v.body:_v.nodeName===`HTML`?_v.ownerDocument.body:_v).removeChild(n.stateNode),N=!0}catch(e){Z(n,t,e)}else try{_v.removeChild(n.stateNode),N=!0}catch(e){Z(n,t,e)}}break;case 18:_v!==null&&(vv?(e=_v,gb(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),w7(e)):gb(_v,n.stateNode));break;case 4:r=_v,i=vv,_v=n.stateNode.containerInfo,vv=!0,yv(e,t,n),_v=r,vv=i;break;case 0:case 11:case 14:case 15:y1(2,n,t),G||y1(4,n,t),yv(e,t,n);break;case 1:G||(C1(n,t),typeof(r=n.stateNode).componentWillUnmount==`function`&&x1(n,t,r)),yv(e,t,n);break;case 21:yv(e,t,n);break;case 22:G=(r=G)||n.memoizedState!==null,yv(e,t,n),G=r;break;case 30:C1(n,t),yv(e,t,n);break;case 7:G||C1(n,t),yv(e,t,n);break;default:yv(e,t,n)}}function xv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null){e=e.dehydrated;try{w7(e)}catch(e){Z(t,t.return,e)}}}function Sv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null&&(e=e.dehydrated)!==null)try{w7(e)}catch(e){Z(t,t.return,e)}}function Cv(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new iv),t;case 22:return e=e.stateNode,(t=e._retryCache)===null&&(t=e._retryCache=new iv),t;default:throw Error(i(435,e.tag))}}function wv(e,t){var n=Cv(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=m3.bind(null,e,t);t.then(r,r)}})}function Tv(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(hb(l.type)){_v=l.stateNode,vv=!1;break e}break;case 5:_v=l.stateNode,vv=!1;break e;case 3:case 4:_v=l.stateNode.containerInfo,vv=!0;break e}l=l.return}if(_v===null)throw Error(i(160));bv(s,c,o),_v=null,vv=!1,(s=o.alternate)!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)ey(t,e,n),t=t.sibling}var Ev=null;function ey(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,(r=r===null?null:r.events)!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}Tv(t,e,n),ty(e),a&4&&(y1(3,e,e.return),v1(3,e),y1(5,e,e.return));break;case 1:Tv(t,e,n),ty(e),a&512&&(G||r===null||C1(r,r.return)),a&64&&tv&&(e=e.updateQueue)!==null&&(t=e.callbacks)!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t));break;case 26:if(o=Ev,Tv(t,e,n),ty(e),a&512&&(G||r===null||C1(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(tv)e.stateNode=ob(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case`title`:(!(r=a.getElementsByTagName(`title`)[0])||r[sr]||r[tr]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),C6(r,t,n),r[tr]=e,mr(r),t=r;break e;case`link`:if(o=t5(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if((r=o[s]).getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=a.createElement(t),C6(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=t5(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if((r=o[s]).getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=a.createElement(t),C6(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[tr]=e,mr(r),t=r}e.stateNode=t}}else tv||n5(o,e.type,e.stateNode)}else e.stateNode=Cx(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&r0(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode)===null||G||t.parentNode.removeChild(t):a.count--,n===null?tv||n5(o,e.type,e.stateNode):Cx(o,n,e.memoizedProps))}break;case 27:Tv(t,e,n),ty(e),a&512&&(G||r===null||C1(r,r.return)),r!==null&&a&4&&r0(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=nv,nv=!1,Tv(t,e,n),nv=o,ty(e),a&512&&(G||r===null||C1(r,r.return)),e.flags&32){t=e.stateNode;try{mi(t,``),N=!0}catch(t){Z(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,r0(e,t,r===null?t:r.memoizedProps)),a&1024&&(rv=!0);break;case 6:if(Tv(t,e,n),ty(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,N=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(N=!1,e5=null,o=Ev,Ev=fx(t.containerInfo),Tv(t,e,n),Ev=o,ty(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{w7(t.containerInfo)}catch(t){Z(e,e.return,t)}rv&&(rv=!1,ny(e)),N=!1;break;case 4:a=nv,nv=tv,r=wr(),o=Ev,Ev=fx(e.stateNode.containerInfo),Tv(t,e,n),ty(e),Ev=o,N&&sv&&(cv=!0),N=r,nv=a;break;case 12:Tv(t,e,n),ty(e);break;case 31:Tv(t,e,n),ty(e),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,wv(e,t));break;case 13:Tv(t,e,n),ty(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(d2=yt()),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,wv(e,t));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=tv,l=G,u=nv;tv=c||o,nv=u||o,G=l||s,Tv(t,e,n),G=l,nv=u,tv=c,ty(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||tv||G||(t=s||G,n=tv,r=G,tv=o||tv,G=t,oy(e,2),tv=n,G=r),!o&&nv||pv(e,o)),a&4&&(t=e.updateQueue)!==null&&(n=t.retryQueue)!==null&&(t.retryQueue=null,wv(e,n));break;case 19:Tv(t,e,n),ty(e),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,wv(e,t));break;case 30:a&512&&(G||r===null||C1(r,r.return)),a=wr(),o=sv,s=(n&335544064)===n,c=e.memoizedProps,sv=s&&yc(c.default,c.update)!==`none`,Tv(t,e,n),ty(e),s&&r!==null&&N&&(e.flags|=4),sv=o,N=a;break;case 21:break;case 7:a&512&&(G||r===null||C1(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Tv(t,e,n),ty(e)}}function ty(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(i0(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(t0(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(e0(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;s0(e,a0(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(mi(l,``),n.flags&=-33),s0(e,a0(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;o0(e,a0(e),u,s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function ny(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;ny(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,T5=!0,t.reset(),T5=!1),e=e.sibling}}function ry(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)iy(t,e),t=t.sibling;else ev(t,!1)}function iy(e,t){var n=e.alternate;if(n===null)y0(e,!1);else switch(e.tag){case 3:if(lv=ov=!1,p0(),ry(t,e),!ov&&!cv){if((e=f0)!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];yb(n,e[r+2]),(n=n.ownerDocument.documentElement)!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,(e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),lv=!0}f0=null;break;case 5:ry(t,e);break;case 4:r=ov,ov=!1,ry(t,e),ov&&(cv=!0),ov=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?ry(t,e):y0(e,!1));break;case 30:r=ov,i=p0(),ov=!1,ry(t,e),ov&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=_c(a,o),o=_c(n.memoizedProps,o);var s=yc(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,m0=0,t=E0(e,n,t,o,s,a,!0),m0!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(r4(e,e.memoizedProps.onUpdate),f0=i):i!==null&&(i.push.apply(i,f0),f0=i),ov=e.flags&32?!0:r;break;default:ry(t,e)}}function ay(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)fv(e,t.alternate,t),t=t.sibling}function oy(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:y1(4,n,n.return),oy(n,r);break;case 1:C1(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&x1(n,n.return,i),oy(n,r);break;case 27:r&2&&cx(n.stateNode,n.type,n.memoizedProps);case 5:C1(n,n.return),n.tag!==5&&n.tag!==27||E1(n),oy(n,r);break;case 6:E1(n);break;case 26:C1(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||G||i.parentNode.removeChild(i),oy(n,r);break;case 22:n.memoizedState===null&&oy(n,r);break;case 30:C1(n,n.return),oy(n,r);break;case 7:C1(n,n.return);default:oy(n,r)}e=e.sibling}}function sy(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:sy(i,a,n),v1(4,a);break;case 1:if(sy(i,a,n),r=a,typeof(i=r.stateNode).componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,(i=r.updateQueue)!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)xf(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&b1(a),S1(a,a.return);break;case 27:n&2&&c0(a);case 5:a.tag!==5&&a.tag!==27||T1(a),sy(i,a,n),s&&r===null&&o&4&&n0(a),S1(a,a.return);break;case 6:T1(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||tv||n5(fx(c.ownerDocument),a.type,c),sy(i,a,n),s&&r===null&&o&4&&n0(a),S1(a,a.return);break;case 12:sy(i,a,n);break;case 31:sy(i,a,n),s&&o&4&&xv(i,a);break;case 13:sy(i,a,n),s&&o&4&&Sv(i,a);break;case 22:a.memoizedState===null&&sy(i,a,n),S1(a,a.return);break;case 30:sy(i,a,n),S1(a,a.return);break;case 7:S1(a,a.return);default:sy(i,a,n)}t=t.sibling}}function cy(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&ad(n))}function ly(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==e&&(t.refCount++,e!=null&&ad(e))}function uy(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)dy(e,t,n,r),t=t.sibling;else i&&T0(t)}function dy(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&w0(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:uy(e,t,n,r),a&2048&&v1(9,t);break;case 1:uy(e,t,n,r);break;case 3:uy(e,t,n,r),i&&lv&&(e=e.containerInfo,(e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e).style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),(e=e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==a&&(t.refCount++,a!=null&&ad(a)));break;case 12:if(a&2048){uy(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else uy(e,t,n,r);break;case 31:case 13:uy(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&w0(t),o._visibility&2?uy(e,t,n,r):(o._visibility|=2,fy(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&w0(s),o._visibility&2?uy(e,t,n,r):py(e,t)),a&2048&&cy(s,t);break;case 24:uy(e,t,n,r),a&2048&&ly(t.alternate,t);break;case 30:i&&(a=t.alternate)!==null&&(_0(a.child,!0),_0(t.child,!0)),uy(e,t,n,r);break;default:uy(e,t,n,r)}}function fy(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:fy(a,o,s,c,i),v1(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,fy(a,o,s,c,i)):u._visibility&2?fy(a,o,s,c,i):py(a,o),i&&l&2048&&cy(o.alternate,o);break;case 24:fy(a,o,s,c,i),i&&l&2048&&ly(o.alternate,o);break;default:fy(a,o,s,c,i)}t=t.sibling}}function py(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:py(n,r),i&2048&&cy(r.alternate,r);break;case 24:py(n,r),i&2048&&ly(r.alternate,r);break;default:py(n,r)}t=t.sibling}}var my=8192;function hy(e,t,n){if(e.subtreeFlags&my)for(e=e.child;e!==null;)gy(e,t,n),e=e.sibling}function gy(e,t,n){switch(e.tag){case 26:hy(e,t,n),e.flags&my&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&s5(n,e)):c5(n,Ev,e.memoizedState,e.memoizedProps));break;case 5:hy(e,t,n),e.flags&my&&(e=e.stateNode,(t&335544128)===t&&s5(n,e));break;case 3:case 4:var r=Ev;Ev=fx(e.stateNode.containerInfo),hy(e,t,n),Ev=r;break;case 22:e.memoizedState===null&&((r=e.alternate)!==null&&r.memoizedState!==null?(r=my,my=16777216,hy(e,t,n),my=r):hy(e,t,n));break;case 30:if((e.flags&my)!==0&&(r=e.memoizedProps.name)!=null&&r!==`auto`){var i=e.stateNode;i.paired=null,u0===null&&(u0=new Map),u0.set(r,i)}hy(e,t,n);break;default:hy(e,t,n)}}function _y(e){var t=e.alternate;if(t!==null&&(e=t.child)!==null){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function vy(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];av=r,xy(r,e)}_y(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)yy(e),e=e.sibling}function yy(e){switch(e.tag){case 0:case 11:case 15:vy(e),e.flags&2048&&y1(9,e,e.return);break;case 3:case 12:vy(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,by(e)):vy(e);break;default:vy(e)}}function by(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];av=r,xy(r,e)}_y(e)}for(e=e.child;e!==null;){switch((t=e).tag){case 0:case 11:case 15:y1(8,t,t.return),by(t);break;case 22:(n=t.stateNode)._visibility&2&&(n._visibility&=-3,by(t));break;default:by(t)}e=e.sibling}}function xy(e,t){for(;av!==null;){var n=av;switch(n.tag){case 0:case 11:case 15:y1(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:ad(n.memoizedState.cache)}if((r=n.child)!==null)r.return=n,av=r;else for(n=e;av!==null;){r=av;var i=r.sibling,a=r.return;if(gv(r),r===n){av=null;break}if(i!==null){i.return=a,av=i;break}av=a}}}var Sy={getCacheForType:function(e){var t=wu(rd),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return wu(rd).controller.signal}},Cy=typeof WeakMap==`function`?WeakMap:Map,K=0,q=null,J=null,Y=0,X=0,wy=null,Ty=!1,Ey=!1,e2=!1,t2=0,n2=0,r2=0,i2=0,a2=0,o2=0,s2=0,c2=null,l2=null,u2=!1,d2=0,f2=0,p2=1/0,m2=null,h2=null,g2=0,_2=null,v2=null,y2=0,b2=0,x2=null,S2=null,C2=null,w2=null,T2=null,E2=0,e4=null;function t4(){return K&2&&Y!==0?Y&-Y:k.T===null?Tn():t6()}function n4(){if(o2===0){if(!(Y&536870912)||z){var e=ln;!((ln<<=1)&3932160)&&(ln=262144),o2=e}else o2=536870912}return(e=tp.current)!==null&&(e.flags|=32),o2}function r4(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=e8(_c(e.memoizedProps,n))),w2===null&&(w2=[]),w2.push(t.bind(null,r))}}function i4(e,t,n){(e===q&&(X===2||X===9)||e.cancelPendingCommit!==null)&&(d4(e,0),c4(e,Y,o2,!1)),vn(e,n),K&2&&e===q||(e===q&&(!(K&2)&&(i2|=n),n2===4&&c4(e,Y,o2,!1)),x3(e))}function a4(e,t,n){if(K&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||pn(e,t),a=r?y4(e,t):_4(e,t,!0),o=r;do{if(a===0){Ey&&!r&&c4(e,t,0,!1);break}if(n=e.current.alternate,o&&!s4(n))a=_4(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;a=c2;var l=c.current.memoizedState.isDehydrated;if(l&&(d4(c,s).flags|=256),(s=_4(c,s,!1))!==2&&s!==6){if(e2&&!l){c.errorRecoveryDisabledLanes|=o,i2|=o,a=4;break e}o=l2,l2=a,o!==null&&(l2===null?l2=o:l2.push.apply(l2,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){d4(e,0),c4(e,t,0,!0);break}e:{switch(r=e,o=a){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:c4(r,t,o2,!Ty);break e;case 2:l2=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=d2+300-yt(),10<a)){if(c4(r,t,o2,!Ty),fn(r,0,!0)!==0)break e;y2=t,r.timeoutHandle=lb(o4.bind(null,r,n,l2,m2,u2,t,o2,i2,s2,Ty,o,`Throttled`,-0,0),a);break e}o4(r,n,l2,m2,u2,t,o2,i2,s2,Ty,o,null,-0,0)}break}}while(1);x3(e)}function o4(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:xi},u0=null,gy(t,a,d),h&&(m=d,h=e.containerInfo,(h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition)!=null&&(m.count++,m.waitingForViewTransition=!0,m=f5.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?d2-yt():(a&4194048)===a?f2-yt():0,(m=u5(d,m))!==null)?(y2=a,e.cancelPendingCommit=m(E4.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),c4(e,a,o,!l)):E4(e,t,a,n,r,i,o,s,c,l,u,d)}function s4(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue)!==null&&(n=n.stores)!==null)for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!ms(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function c4(e,t,n,r){t=mn(e,t),t&=~a2,t&=~i2,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-an(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&bn(e,n,t)}function l4(){return K&6?!0:(S3(0,!1),!1)}function u4(){if(J!==null){if(X===0)var e=J.return;else e=J,gu=hu=null,nm(e),nf=null,rf=0,e=J;for(;e!==null;)_1(e.alternate,e),e=e.return;J=null}}function d4(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,ub(n)),(n=e.cancelPendingCommit)!==null&&(e.cancelPendingCommit=null,n()),y2=0,u4(),q=e,J=n=sl(e.current,null),Y=t,X=0,wy=null,Ty=!1,Ey=pn(e,t),e2=!1,s2=o2=a2=i2=r2=n2=0,l2=c2=null,u2=!1,t2=mn(e,t),wc(),n}function f4(e,t){V=null,k.H=fg,t===yd||t===xd?(t=ef(),X=3):t===bd?(t=ef(),X=4):X=t===r_?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,wy=t,J===null&&(n2=1,wg(e,hl(t,e.current)))}function p4(){var e=tp.current;return e===null?!0:(Y&4194048)===Y?np===null:(Y&62914560)===Y||Y&536870912?e===np:!1}function m4(){var e=k.H;return k.H=fg,e===null?fg:e}function h4(){var e=k.A;return k.A=Sy,e}function g4(){n2=4,Ty||(Y&4194048)!==Y&&tp.current!==null||(Ey=!0),!(r2&0x7ffffff)&&!(i2&0x7ffffff)||q===null||c4(q,Y,o2,!1)}function _4(e,t,n){var r=K;K|=2;var i=m4(),a=h4();(q!==e||Y!==t)&&(m2=null,d4(e,t)),t=!1;var o=n2;e:do try{if(X!==0&&J!==null){var s=J,c=wy;switch(X){case 8:u4(),o=6;break e;case 3:case 2:case 9:case 6:tp.current===null&&(t=!0);var l=X;if(X=0,wy=null,C4(e,s,c,l),n&&Ey){o=0;break e}break;default:l=X,X=0,wy=null,C4(e,s,c,l)}}v4(),o=n2;break}catch(t){f4(e,t)}while(1);return t&&e.shellSuspendCounter++,gu=hu=null,K=r,k.H=i,k.A=a,J===null&&(q=null,Y=0,wc()),o}function v4(){for(;J!==null;)x4(J)}function y4(e,t){var n=K;K|=2;var r=m4(),a=h4();q!==e||Y!==t?(m2=null,p2=yt()+500,d4(e,t)):Ey=pn(e,t);e:do try{if(X!==0&&J!==null){t=J;var o=wy;t:switch(X){case 1:X=0,wy=null,C4(e,t,o,1);break;case 2:case 9:if(Cd(o)){X=0,wy=null,S4(t);break}t=function(){X!==2&&X!==9||q!==e||(X=7),x3(e)},o.then(t,t);break e;case 3:X=7;break e;case 4:X=5;break e;case 7:Cd(o)?(X=0,wy=null,S4(t)):(X=0,wy=null,C4(e,t,o,7));break;case 5:var s=null;switch(J.tag){case 26:s=J.memoizedState;case 5:case 27:var c=J;if(s?a5(s):c.stateNode.complete){X=0,wy=null;var l=c.sibling;if(l!==null)J=l;else{var u=c.return;u===null?J=null:(J=u,w4(u))}break t}}X=0,wy=null,C4(e,t,o,5);break;case 6:X=0,wy=null,C4(e,t,o,6);break;case 8:u4(),n2=6;break e;default:throw Error(i(462))}}b4();break}catch(t){f4(e,t)}while(1);return gu=hu=null,k.H=r,k.A=a,K=n,J===null?(q=null,Y=0,wc(),n2):0}function b4(){for(;J!==null&&!_t();)x4(J)}function x4(e){var t=c1(e.alternate,e,t2);e.memoizedProps=e.pendingProps,t===null?w4(e):J=t}function S4(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=h_(n,t,t.pendingProps,t.type,void 0,Y);break;case 11:t=h_(n,t,t.pendingProps,t.type.render,t.ref,Y);break;case 5:nm(t);var r=t;r===ru&&(z?(lu(r),r.tag===5&&r.stateNode!=null&&(R=r.stateNode)):(lu(r),z=!0));default:_1(n,t),t=J=cl(t,t2),t=c1(n,t,t2)}e.memoizedProps=e.pendingProps,t===null?w4(e):J=t}function C4(e,t,n,r){gu=hu=null,nm(t),nf=null,rf=0;var i=t.return;try{if(n_(e,i,t,n,Y)){n2=1,wg(e,hl(n,e.current)),J=null;return}}catch(t){if(i!==null)throw J=i,t;n2=1,wg(e,hl(n,e.current)),J=null;return}t.flags&32768?(z||r===1?e=!0:Ey||Y&536870912?e=!1:(Ty=e=!0,(r===2||r===9||r===3||r===6)&&(r=tp.current)!==null&&r.tag===13&&(r.flags|=16384)),T4(t,e)):w4(t)}function w4(e){var t=e;do{if(t.flags&32768){T4(t,Ty);return}e=t.return;var n=h1(t.alternate,t,t2);if(n!==null){J=n;return}if((t=t.sibling)!==null){J=t;return}J=t=e}while(t!==null);n2===0&&(n2=5)}function T4(e,t){do{var n=g1(e.alternate,e);if(n!==null){n.flags&=32767,J=n;return}if((n=e.return)!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling)!==null){J=e;return}J=e=n}while(e!==null);n2=6,J=null}function E4(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do s3();while(g2!==0);if(K&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===q&&(J=q=null,Y=0),v2=t,_2=e,y2=n,x2=a,S2=r,e3(e,t,n,s,c,l,f)}}function e3(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(b2=s,s|=Cc,yn(e,n,s,r,i,a),w2=null,(n&335544064)===n?(T2=function(e){var t=e.transitionTypes;return e.transitionTypes=null,t}(e),r=10262):(T2=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,function(e,t){return ht(e,t)}(Ct,function(){return c3(),null})):(e.callbackNode=null,e.callbackPriority=0),l0=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=k.T,k.T=null,i=A.p,A.p=2,a=K,K|=4;try{uv(e,t,n)}finally{K=a,A.p=i,k.T=r}}g2=1,l0?C2=Tb(o,e.containerInfo,T2,r3,i3,n3,a3,c3,t3,null,null):(r3(),i3(),a3())}function t3(e){g2!==0&&(0,_2.onRecoverableError)(e,{componentStack:null})}function n3(){g2===3&&(g2=0,iy(v2,_2),g2=4)}function r3(){if(g2===1){g2=0;var e=_2,t=v2,n=y2,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=k.T,k.T=null;var i=A.p;A.p=2;var a=K;K|=4;try{sv=cv=!1,ey(t,e,n),n=nb;var o=bs(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&ys(s.ownerDocument.documentElement,s)){if(c!==null&&xs(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=vs(s,h),v=vs(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}T5=!!tb,nb=tb=null}finally{K=a,A.p=i,k.T=r}}e.current=t,g2=2}}function i3(){if(g2===2){g2=0;var e=_2,t=v2,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=k.T,k.T=null;var r=A.p;A.p=2;var i=K;K|=4;try{fv(e,t.alternate,t)}finally{K=i,A.p=r,k.T=n}}g2=3}}function a3(){if(g2===4||g2===3){g2=0;var e=C2;C2=null,vt();var t=_2,n=v2,r=y2,i=S2,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?g2=5:(g2=0,v2=_2=null,o3(t,t.pendingLanes)),(a=t.pendingLanes)===0&&(h2=null),wn(r),n=n.stateNode,nn&&typeof nn.onCommitFiberRoot==`function`)try{nn.onCommitFiberRoot(tn,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=k.T,a=A.p,A.p=2,k.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{k.T=n,A.p=a}}if(i=w2,o=T2,T2=null,i!==null&&(w2=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)(n=(0,i[c])(o))!==void 0&&e.finished.finally(n);y2&3&&s3(),x3(t),a=t.pendingLanes,r&261930&&a&42?t===e4?E2++:(E2=0,e4=t):(E2=0,e4=null),S3(0,!1)}}function o3(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache)!=null&&(e.pooledCache=null,ad(t))}function s3(){return C2!==null&&(C2.skipTransition(),C2=null),r3(),i3(),a3(),c3()}function c3(){if(g2!==5)return!1;var e=_2,t=b2;b2=0;var n=wn(y2),r=k.T,a=A.p;try{A.p=32>n?32:n,k.T=null,n=x2,x2=null;var o=_2,s=y2;if(g2=0,v2=_2=null,y2=0,K&6)throw Error(i(331));var c=K;if(K|=4,yy(o.current),dy(o,o.current,s,n),K=c,S3(0,!1),nn&&typeof nn.onPostCommitFiberRoot==`function`)try{nn.onPostCommitFiberRoot(tn,o)}catch{}return!0}finally{A.p=a,k.T=r,o3(e,t)}}function l3(e,t,n){t=hl(n,t),t=Eg(e.stateNode,t,2),(e=hf(e,t,2))!==null&&(vn(e,2),x3(e))}function Z(e,t,n){if(e.tag===3)l3(e,e,n);else for(;t!==null;){if(t.tag===3){l3(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(h2===null||!h2.has(r))){e=hl(n,e),n=e_(2),(r=hf(t,n,2))!==null&&(t_(n,r,t,e),vn(r,2),x3(r));break}}t=t.return}}function u3(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Cy;var i=new Set;r.set(t,i)}else(i=r.get(t))===void 0&&(i=new Set,r.set(t,i));i.has(n)||(e2=!0,i.add(n),e=d3.bind(null,e,t,n),t.then(e,e))}function d3(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,q===e&&(Y&n)===n&&(n2===4||n2===3&&(Y&62914560)===Y&&300>yt()-d2?K&2?a2|=n:d4(e,0):a2|=n,s2===Y&&(s2=0)),x3(e)}function f3(e,t){t===0&&(t=gn()),(e=el(e,t))!==null&&(vn(e,t),x3(e))}function p3(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),f3(e,n)}function m3(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),f3(e,n)}var h3=null,g3=null,_3=!1,v3=!1,y3=!1,b3=0;function x3(e){e!==g3&&e.next===null&&(g3===null?h3=g3=e:g3=g3.next=e),v3=!0,_3||(_3=!0,pb(function(){K&6?ht(xt,C3):w3()}))}function S3(e,t){if(!y3&&v3){y3=!0;do for(var n=!1,r=h3;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-an(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,e6(r,a))}else a=Y,!((a=fn(r,r===q?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1))&3)||pn(r,a)||(n=!0,e6(r,a))}r=r.next}while(n);y3=!1}}function C3(){w3()}function w3(){v3=_3=!1;var e=0;b3!==0&&function(){var e=window.event;return e&&e.type===`popstate`?e!==cb&&(cb=e,!0):(cb=null,!1)}()&&(e=b3);for(var t=yt(),n=null,r=h3;r!==null;){var i=r.next,a=T3(r,t);a===0?(r.next=null,n===null?h3=i:n.next=i,i===null&&(g3=n)):(n=r,(e!==0||a&3)&&(v3=!0)),r=i}g2!==0&&g2!==5||S3(e,!1),b3!==0&&(b3=0)}function T3(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-an(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=hn(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=q,n=Y,n=fn(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(X===2||X===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&gt(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||pn(e,n)){if((t=n&-n)===e.callbackPriority)return t;switch(r!==null&&gt(r),wn(n)){case 2:case 8:n=St;break;case 32:n=Ct;break;case 268435456:n=Tt;break;default:n=Ct}return r=E3.bind(null,e),n=ht(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&gt(r),e.callbackPriority=2,e.callbackNode=null,2}function E3(e,t){if(g2!==0&&g2!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(s3()&&e.callbackNode!==n)return null;var r=Y;return(r=fn(e,e===q?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1))===0?null:(a4(e,r,t),T3(e,yt()),e.callbackNode!=null&&e.callbackNode===n?E3.bind(null,e):null)}function e6(e,t){if(s3())return null;a4(e,t,!0)}function t6(){if(b3===0){var e=ld;e===0&&(e=cn,!((cn<<=1)&261888)&&(cn=256)),b3=e}return b3}function n6(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:bi(e)}function r6(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=n6((i[M]||null).action),o=r.submitter;o&&(t=(t=o[M]||null)?n6(t.formAction):o.getAttribute(`formAction`))!==null&&(a=t,o=null);var s=new ma(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(b3!==0){var e=new FormData(i,o);Th(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),Th(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var i6=0;i6<mc.length;i6++){var a6=mc[i6];hc(a6.toLowerCase(),`on`+(a6[0].toUpperCase()+a6.slice(1)))}hc(oc,`onAnimationEnd`),hc(sc,`onAnimationIteration`),hc(cc,`onAnimationStart`),hc(`dblclick`,`onDoubleClick`),hc(`focusin`,`onFocus`),hc(`focusout`,`onBlur`),hc(lc,`onTransitionRun`),hc(uc,`onTransitionStart`),hc(dc,`onTransitionCancel`),hc(fc,`onTransitionEnd`),yr(`onMouseEnter`,[`mouseout`,`mouseover`]),yr(`onMouseLeave`,[`mouseout`,`mouseover`]),yr(`onPointerEnter`,[`pointerout`,`pointerover`]),yr(`onPointerLeave`,[`pointerout`,`pointerover`]),vr(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),vr(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),vr(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),vr(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),vr(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),vr(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var o6=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),s6=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(o6));function c6(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){bc(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){bc(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[rr];n===void 0&&(n=t[rr]=new Set);var r=e+`__bubble`;n.has(r)||(f6(t,e,2,!1),n.add(r))}function l6(e,t,n){var r=0;t&&(r|=4),f6(n,e,r,t)}var u6=`_reactListening`+Math.random().toString(36).slice(2);function d6(e){if(!e[u6]){e[u6]=!0,gr.forEach(function(t){t!==`selectionchange`&&(s6.has(t)||l6(t,!1,e),l6(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[u6]||(t[u6]=!0,l6(`selectionchange`,!1,t))}}function f6(e,t,n,r){switch(a7(t)){case 2:var i=E5;break;case 8:i=e7;break;default:i=t7}n=i.bind(null,t,n,e),i=void 0,!ra||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function p6(e,t,n,r,i){var o=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if((s=ur(c))===null)return;if((l=s.tag)===5||l===6||l===26||l===27){r=o=s;continue e}c=c.parentNode}}r=r.return}ta(function(){var r=o,i=Ci(n),s=[];e:{var c=pc.get(e);if(c!==void 0){var l=ma,u=e;switch(e){case`keypress`:if(la(n)===0)break e;case`keydown`:case`keyup`:l=io;break;case`focusin`:u=`focus`,l=I;break;case`focusout`:u=`blur`,l=I;break;case`beforeblur`:case`afterblur`:l=I;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=xa;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=Sa;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=so;break;case oc:case sc:case cc:l=Ca;break;case fc:l=co;break;case`scroll`:case`scrollend`:l=ga;break;case`wheel`:l=L;break;case`copy`:case`cut`:case`paste`:l=wa;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=ao;break;case`submit`:l=oo;break;case`toggle`:case`beforetoggle`:l=lo}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,(g=g.tag)!==5&&g!==26&&g!==27||h===null||p===null||(g=na(m,p))!=null&&d.push(m6(m,g,h)),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==Si&&(u=n.relatedTarget||n.fromElement)&&(ur(u)||u[nr]))break e;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,(l=l?ur(l):null)!==null&&(f=a(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=xa,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=ao,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:fr(c),h=l==null?u:fr(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,ur(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?T(c,l,g6):null,c!==null&&_6(s,u,c,d,!1),l!==null&&f!==null&&_6(s,f,l,d,!0)))}e:{if(c=r?fr(r):window,(l=c.nodeName&&c.nodeName.toLowerCase())===`select`||l===`input`&&c.type===`file`)var _=rs;else if(wo(c)){if(is)_=ps;else{_=ds;var v=us}}else!(l=c.nodeName)||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&_i(r.elementType)&&(_=rs):_=fs;if(_&&=_(e,r)){To(s,_,n,i);break e}v&&v(e,c,r)}switch(v=r?fr(r):window,e){case`focusin`:(wo(v)||v.contentEditable===`true`)&&(Cs=v,ws=r,Ts=null);break;case`focusout`:Ts=ws=Cs=null;break;case`mousedown`:Es=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:Es=!1,ec(s,n,i);break;case`selectionchange`:if(Ss)break;case`keydown`:case`keyup`:ec(s,n,i)}var y;if(fo)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else bo?vo(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(ho&&n.locale!==`ko`&&(bo||b!==`onCompositionStart`?b===`onCompositionEnd`&&bo&&(y=ca()):(aa=i,oa=`value`in aa?aa.value:aa.textContent,bo=!0)),v=h6(r,b),0<v.length&&(b=new Ta(b,e,null,n,i),s.push({event:b,listeners:v}),(y||(y=yo(n))!==null)&&(b.data=y))),(y=mo?xo(e,n):So(e,n))&&(b=h6(r,`onBeforeInput`),0<b.length&&(v=new Ta(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),r6(s,e,r,n,i)}c6(s,t)})}function m6(e,t,n){return{instance:e,listener:t,currentTarget:n}}function h6(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if((i=i.tag)!==5&&i!==26&&i!==27||a===null||((i=na(e,n))!=null&&r.unshift(m6(e,i,a)),(i=na(e,t))!=null&&r.push(m6(e,i,a))),e.tag===3)return r;e=e.return}return[]}function g6(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function _6(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=na(n,a))!=null&&o.unshift(m6(n,l,c)):i||(l=na(n,a))!=null&&o.push(m6(n,l,c))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var v6=/\r\n?/g,y6=/\u0000|\uFFFD/g;function b6(e){return(typeof e==`string`?e:``+e).replace(v6,`
`).replace(y6,``)}function x6(e,t){return t=b6(t),b6(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||mi(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&mi(e,``+r);else return;break;case`className`:Er(e,`class`,r);break;case`tabIndex`:Er(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Er(e,n,r);break;case`style`:gi(e,r,o);return;case`data`:if(t!==`object`){Er(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=bi(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=bi(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=xi);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if((n=r.__html)!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=bi(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),Tr(e,`popover`,r);break;case`xlinkActuate`:ei(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:ei(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:ei(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:ei(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:ei(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:ei(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:ei(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:ei(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:ei(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Tr(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=vi.get(n)||n,Tr(e,n,r);else return}N=!0}function S6(e,t,n,r,a,o){switch(n){case`style`:gi(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if((n=r.__html)!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)mi(e,r);else if(typeof r==`number`||typeof r==`bigint`)mi(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=xi);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!_r.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[M]||null,typeof(t=t==null?null:t[n])==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break e}N=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):Tr(e,n,r)}return}N=!0}function C6(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}li(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a])!=null)switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&di(e,!!r,n,!0):di(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s])!=null)switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}pi(e,r,a,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l])!=null&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<o6.length;r++)Q(o6[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u])!=null)switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(_i(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d])!==void 0&&S6(e,t,d,r,n,void 0);return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c])!=null&&$(e,t,c,r,n,null)}var w6={};function T6(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(N=!0),o=m;break;case`name`:m!==f&&(N=!0),a=m;break;case`checked`:m!==f&&(N=!0),u=m;break;case`defaultChecked`:m!==f&&(N=!0),d=m;break;case`value`:m!==f&&(N=!0),s=m;break;case`defaultValue`:m!==f&&(N=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}ci(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(N=!0),p=o;break;case`defaultValue`:o!==l&&(N=!0),c=o;break;case`multiple`:o!==l&&(N=!0),s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?di(e,!!n,n?[]:``,!1):di(e,!!n,t,!0)):di(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(N=!0),p=a;break;case`defaultValue`:a!==o&&(N=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}fi(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(N=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(_i(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&S6(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||S6(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function E6(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function eb(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&E6(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&E6(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&typeof(e=navigator.connection.downlink)==`number`?e:5}var tb=null,nb=null;function rb(e){return e.nodeType===9?e:e.ownerDocument}function ib(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function ab(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function ob(e,t,n,r){return n=rb(n).createElement(e),n[tr]=r,n[M]=t,C6(n,e,t),mr(n),n}function sb(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var cb=null,lb=typeof setTimeout==`function`?setTimeout:void 0,ub=typeof clearTimeout==`function`?clearTimeout:void 0,db=typeof Promise==`function`?Promise:void 0,fb=typeof requestAnimationFrame==`function`?requestAnimationFrame:lb,pb=typeof queueMicrotask==`function`?queueMicrotask:db===void 0?lb:function(e){return db.resolve(null).then(e).catch(mb)};function mb(e){setTimeout(function(){throw e})}function hb(e){return e===`head`}function gb(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if((n=i.data)===`/$`||n===`/&`){if(r===0){e.removeChild(i),w7(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)lx(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,lx(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[sr]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&lx(e.ownerDocument.body)}n=i}while(n);w7(t)}function _b(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if((n=r.data)===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function vb(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),(n=getComputedStyle(e)).display===`inline`){if((t=e.getClientRects()).length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function yb(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,(n=t.margin)==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function bb(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function xb(e){return bb(e.getBoundingClientRect(),getComputedStyle(e),e)}function Sb(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return bb(t,n,e)}function Cb(e){return e.documentElement.clientHeight}function wb(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Tb(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Cb(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if((u+=o5(f))>l5){s.length=o;break}f=new Promise(wb.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),(s=getComputedStyle(r.target,r.pseudoElement)).width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Eb(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Eb.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:E({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Eb.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Eb.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function e8(e){return{name:e,group:new Eb(`group`,e),imagePair:new Eb(`image-pair`,e),old:new Eb(`old`,e),new:new Eb(`new`,e)}}function t8(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}t8.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null)!==null&&r.aborted)){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(o8(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=i8(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),p(this._fragmentFiber.child,!1,n8,e,s,r)}this._eventListeners=a}};function n8(e,t,n,r){return y(e).addEventListener(t,n,r),!1}t8.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=o8(r,e,t,n))!==-1){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=i8(i.optionsOrUseCapture),p(this._fragmentFiber.child,!1,r8,e,n,i),r.splice(t,1),a!==null&&a()}};function r8(e,t,n,r){return y(e).removeEventListener(t,n,r),!1}function i8(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function a8(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function o8(e,t,n,r){if(e.length===0)return-1;r=a8(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&a8(a.optionsOrUseCapture)===r)return i}return-1}t8.prototype.dispatchEvent=function(e){var t=h(this._fragmentFiber);if(t===null)return!0;t=y(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,i8(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,i8(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},t8.prototype.focus=function(e){p(this._fragmentFiber.child,!0,s8,e,void 0,void 0)};function s8(e,t){return e.tag!==6&&(e=y(e),ox(e,t))}t8.prototype.focusLast=function(e){var t=[];p(this._fragmentFiber.child,!0,c8,t,void 0,void 0);for(var n=t.length-1;0<=n&&!s8(t[n],e);n--);};function c8(e,t){return t.push(e),!1}t8.prototype.blur=function(){var e=h(this._fragmentFiber);e!==null&&(e=y(e),(e=rb(e).activeElement)!==null&&p(this._fragmentFiber.child,!1,l8,e,void 0,void 0))};function l8(e,t){return e.tag===6?!1:(e=y(e))===t||e.contains(t)?(t.blur(),!0):!1}t8.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),p(this._fragmentFiber.child,!1,u8,e,void 0,void 0)};function u8(e,t){return e.tag===6||(e=y(e),t.observe(e)),!1}t8.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),p(this._fragmentFiber.child,!1,d8,e,void 0,void 0);for(var n=t=0;n<f8.length;n++){var r=f8[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):f8[t++]=r}f8.length=t}};function d8(e,t){return e.tag===6||(e=y(e),t.unobserve(e)),!1}var f8=[],p8=!1;function m8(e,t,n){f8.push({fragmentInstance:e,observer:t,instance:n}),p8||(p8=!0,function(e){fb(function(){fb(function(t){return e(t)})})}(function(){p8=!1;var e=f8;f8=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}t8.prototype.getClientRects=function(){var e=[];return p(this._fragmentFiber.child,!1,h8,e,void 0,void 0),e};function h8(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=y(e),t.push.apply(t,e.getClientRects());return!1}t8.prototype.getRootNode=function(e){var t=h(this._fragmentFiber);return t===null?this:y(t).getRootNode(e)},t8.prototype.compareDocumentPosition=function(e){var t=h(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];p(this._fragmentFiber.child,!1,c8,n,void 0,void 0);var r=y(t);if(n.length===0){if(n=r,g(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&((n=_(t)[1])===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=y(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=y(n[0]),i=y(n[n.length-1]);var a=g(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,(t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o)&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||g8(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function g8(e,t,n,r,i){var a=ur(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=h(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&((t=T(n,a,w))===null?t=!1:(p(t,!0,S,a,n),a=b,b=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&((t=T(r,a,w))===null?t=!1:(p(t,!0,C,a,r),a=b,x=b=null,t=a!==null)),t):!1}function _8(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}t8.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];p(this._fragmentFiber.child,!1,c8,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=_(this._fragmentFiber);if((r=n?r[1]||r[0]||h(this._fragmentFiber):r[0]||r[1])===null)return;if(r.tag===6){e=y(r),_8(e,n);return}if((r=y(r)).nodeType!==9){if(r.nodeType===11){(n=`host`in r?r.host:null)!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=y(a),_8(a,n)):y(a).scrollIntoView(e),r+=n?-1:1}};function v8(e,t){return e=y(e),y8(e,t),!1}function y8(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function b8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,i8(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){for(var r=0,i=0;i<f8.length;i++){var a=f8[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(f8[r++]=a)}f8.length=r,n.observe(e)}),y8(e,t))}function x8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,i8(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?m8(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function S8(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:S8(n),lr(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function C8(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[sr])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if((a=e.getAttribute(`rel`))===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(((a=e.getAttribute(`src`))!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if((e=nx(e.nextSibling))===null)break}return null}function w8(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=nx(e.nextSibling))===null)return null;return e}function T8(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=nx(e.nextSibling))===null)return null;return e}function E8(e){return e.data===`$?`||e.data===`$~`}function ex(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function tx(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function nx(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if((t=e.data)===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var rx=null;function ix(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return nx(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function ax(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function ox(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function sx(e,t,n){switch(t=rb(n),e){case`html`:if(!(e=t.documentElement))throw Error(i(452));return e;case`head`:if(!(e=t.head))throw Error(i(453));return e;case`body`:if(!(e=t.body))throw Error(i(454));return e;default:throw Error(i(451))}}function cx(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,w6,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===xi&&(e.onclick=null),lr(e)}function lx(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);lr(e)}var ux=new Map,dx=new Set;function fx(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var px=A.d;A.d={f:function(){var e=px.f(),t=l4();return e||t},r:function(e){var t=dr(e);t!==null&&t.tag===5&&t.type===`form`?eg(t):px.r(e)},D:function(e){px.D(e),hx(`dns-prefetch`,e,null)},C:function(e,t){px.C(e,t),hx(`preconnect`,e,t)},L:function(e,t,n){px.L(e,t,n);var r=mx;if(r&&e&&t){var i=`link[rel="preload"][as="`+si(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+si(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+si(n.imageSizes)+`"]`)):i+=`[href="`+si(e)+`"]`;var a=i;switch(t){case`style`:a=_x(e);break;case`script`:a=xx(e)}if(!(ux.has(a)||(e=E({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),ux.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(vx(a))||t===`script`&&r.querySelector(Sx(a))))){var o=r.createElement(`link`);C6(o,`link`,e),t===`style`&&(o[cr]=!0,o.onload=o.onerror=function(){hr(o)}),mr(o),r.head.appendChild(o)}}},m:function(e,t){px.m(e,t);var n=mx;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+si(r)+`"][href="`+si(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=xx(e)}if(!ux.has(a)&&(e=E({rel:`modulepreload`,href:e},t),ux.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Sx(a)))return}r=n.createElement(`link`),C6(r,`link`,e),mr(r),n.head.appendChild(r)}}},X:function(e,t){px.X(e,t);var n=mx;if(n&&e){var r=pr(n).hoistableScripts,i=xx(e),a=r.get(i);a||((a=n.querySelector(Sx(i)))||(e=E({src:e,async:!0},t),(t=ux.get(i))&&Ex(e,t),a=n.createElement(`script`),mr(a),C6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}},S:function(e,t,n){px.S(e,t,n);var r=mx;if(r&&e){var i=pr(r).hoistableStyles,a=_x(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(vx(a)))s.loading=5;else{e=E({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=ux.get(a))&&Tx(e,n);var c=o=r.createElement(`link`);mr(c),C6(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,wx(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}},M:function(e,t){px.M(e,t);var n=mx;if(n&&e){var r=pr(n).hoistableScripts,i=xx(e),a=r.get(i);a||((a=n.querySelector(Sx(i)))||(e=E({src:e,async:!0,type:`module`},t),(t=ux.get(i))&&Ex(e,t),a=n.createElement(`script`),mr(a),C6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}};var mx=typeof document>`u`?null:document;function hx(e,t,n){var r=mx;if(r&&typeof t==`string`&&t){var i=si(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),dx.has(i)||(dx.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),C6(t,`link`,e),mr(t),r.head.appendChild(t)))}}function gx(e,t,n,r){var a=(a=tt.current)?fx(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=_x(n.href),t=pr(a).hoistableStyles,(r=t.get(n))||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=_x(n.href);var o=pr(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(vx(e)))?o._p||(s.instance=o,s.state.loading=5):((o=ux.get(e))||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ux.set(e,o)),bx(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,typeof(n=n.src)==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=xx(n),t=pr(a).hoistableScripts,(r=t.get(n))||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function _x(e){return`href="`+si(e)+`"`}function vx(e){return`link[rel="stylesheet"][`+e+`]`}function yx(e){return E({},e,{"data-precedence":e.precedence,precedence:null})}function bx(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[cr]){r.loading=1;return}}else t=e.createElement(`link`),t[cr]=!0,t.onload=t.onerror=hr.bind(null,t),C6(t,`link`,n),mr(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function xx(e){return`[src="`+si(e)+`"]`}function Sx(e){return`script[async]`+e}function Cx(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+si(n.href)+`"]`);if(r)return t.instance=r,mr(r),r;var a=E({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),mr(r),C6(r,`style`,a),wx(r,n.precedence,e),t.instance=r;case`stylesheet`:a=_x(n.href);var o=e.querySelector(vx(a));if(o)return t.state.loading|=4,t.instance=o,mr(o),o;r=yx(n),(a=ux.get(a))&&Tx(r,a),o=(e.ownerDocument||e).createElement(`link`),mr(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),C6(o,`link`,r),t.state.loading|=4,wx(o,n.precedence,e),t.instance=o;case`script`:return o=xx(n.src),(a=e.querySelector(Sx(o)))?(t.instance=a,mr(a),a):(r=n,(a=ux.get(o))&&(r=E({},n),Ex(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),mr(a),C6(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,wx(r,n.precedence,e));return t.instance}function wx(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n).insertBefore(e,t.firstChild)}function Tx(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Ex(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var e5=null;function t5(e,t,n){if(e5===null){var r=new Map,i=e5=new Map;i.set(n,r)}else i=e5,(r=i.get(n))||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[sr]||a[tr]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function n5(e,t,n){(e=e.ownerDocument||e).head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function r5(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function i5(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function a5(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function o5(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function s5(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=o5(t),e.suspenseyImages.push(t)),e=p5.bind(e),t.decode().then(e,e))}function c5(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=_x(r.href),a=t.querySelector(vx(i));if(a){typeof(t=a._p)==`object`&&t&&typeof t.then==`function`&&(e.count++,e=f5.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,mr(a);return}a=t.ownerDocument||t,r=yx(r),(i=ux.get(i))&&Tx(r,i),a=a.createElement(`link`),mr(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),C6(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=f5.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var l5=0;function u5(e,t){return e.stylesheets&&e.count===0&&h5(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&h5(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&l5===0&&(l5=62500*eb());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&h5(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>l5?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function d5(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)h5(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function f5(){this.count--,d5(this)}function p5(){this.imgCount--,d5(this)}var m5=null;function h5(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,m5=new Map,t.forEach(g5,e),m5=null,f5.call(e))}function g5(e,t){if(!(t.state.loading&4)){var n=m5.get(e);if(n)var r=n.get(null);else{n=new Map,m5.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),(a=n.get(o)||r)===r&&n.set(null,i),n.set(o,i),this.count++,r=f5.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e).insertBefore(i,e.firstChild),t.state.loading|=4}}var _5={$$typeof:ae,Provider:null,Consumer:null,_currentValue:xe,_currentValue2:xe,_threadCount:0};function v5(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=_n(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=_n(0),this.hiddenUpdates=_n(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function y5(e,t,n,r,i,a,o,s,c,l,u,d){return e=new v5(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=al(3,null,null,t),e.current=a,a.stateNode=e,t=id(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},ff(a),e}function b5(e,t,n,r,i,a){i=function(e){return e?e=rl:rl}(i),r.context===null?r.context=i:r.pendingContext=i,r=mf(t),r.payload={element:n},(a=a===void 0?null:a)!==null&&(r.callback=a),(n=hf(e,r,t))!==null&&(i4(n,e,t),gf(n,e,t))}function x5(e,t){if((e=e.memoizedState)!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function S5(e,t){x5(e,t),(e=e.alternate)&&x5(e,t)}function C5(e){if(e.tag===13||e.tag===31){var t=el(e,67108864);t!==null&&i4(t,e,67108864),S5(e,67108864)}}function w5(e){if(e.tag===13||e.tag===31){var t=t4();t=Cn(t);var n=el(e,t);n!==null&&i4(n,e,t),S5(e,t)}}var T5=!0;function E5(e,t,n,r){var i=k.T;k.T=null;var a=A.p;try{A.p=2,t7(e,t,n,r)}finally{A.p=a,k.T=i}}function e7(e,t,n,r){var i=k.T;k.T=null;var a=A.p;try{A.p=8,t7(e,t,n,r)}finally{A.p=a,k.T=i}}function t7(e,t,n,r){if(T5){var i=n7(r);if(i===null)p6(e,t,r,r7,n),m7(e,r);else if(g7(i,e,t,n,r))r.stopPropagation();else if(m7(e,r),t&4&&-1<p7.indexOf(e)){for(;i!==null;){var a=dr(i);if(a!==null)switch(a.tag){case 3:if((a=a.stateNode).current.memoizedState.isDehydrated){var o=dn(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-an(o);s.entanglements[1]|=c,o&=~c}x3(a),!(K&6)&&(p2=yt()+500,S3(0,!1))}}break;case 31:case 13:(s=el(a,2))!==null&&i4(s,a,2),l4(),S5(a,2)}if((a=n7(r))===null&&p6(e,t,r,r7,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else p6(e,t,r,null,n)}}function n7(e){return e=Ci(e),i7(e)}var r7=null;function i7(e){if(r7=null,(e=ur(e))!==null){var t=a(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if((e=o(t))!==null)return e;e=null}else if(n===31){if((e=s(t))!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return r7=e,null}function a7(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(bt()){case xt:return 2;case St:return 8;case Ct:case wt:return 32;case Tt:return 268435456;default:return 32}default:return 32}}var o7=!1,s7=null,c7=null,l7=null,u7=new Map,d7=new Map,f7=[],p7=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function m7(e,t){switch(e){case`focusin`:case`focusout`:s7=null;break;case`dragenter`:case`dragleave`:c7=null;break;case`mouseover`:case`mouseout`:l7=null;break;case`pointerover`:case`pointerout`:u7.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:d7.delete(t.pointerId)}}function h7(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=dr(t))!==null&&C5(t),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function g7(e,t,n,r,i){switch(t){case`focusin`:return s7=h7(s7,e,t,n,r,i),!0;case`dragenter`:return c7=h7(c7,e,t,n,r,i),!0;case`mouseover`:return l7=h7(l7,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return u7.set(a,h7(u7.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,d7.set(a,h7(d7.get(a)||null,e,t,n,r,i)),!0}return!1}function _7(e){var t=ur(e.target);if(t!==null){var n=a(t);if(n!==null){if((t=n.tag)===13){if((t=o(n))!==null){e.blockedOn=t,En(e.priority,function(){w5(n)});return}}else if(t===31){if((t=s(n))!==null){e.blockedOn=t,En(e.priority,function(){w5(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function v7(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=n7(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Si=r,n.target.dispatchEvent(r),Si=null}else return(t=dr(n))!==null&&C5(t),e.blockedOn=n,!1;t.shift()}return!0}function y7(e,t,n){v7(e)&&n.delete(t)}function b7(){o7=!1,s7!==null&&v7(s7)&&(s7=null),c7!==null&&v7(c7)&&(c7=null),l7!==null&&v7(l7)&&(l7=null),u7.forEach(y7),d7.forEach(y7)}function x7(e,n){e.blockedOn===n&&(e.blockedOn=null,o7||(o7=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,b7)))}var S7=null;function C7(e){S7!==e&&(S7=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){S7===e&&(S7=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(i7(r||n)===null)continue;break}var a=dr(n);a!==null&&(e.splice(t,3),t-=3,Th(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function w7(e){function t(t){return x7(t,e)}s7!==null&&x7(s7,e),c7!==null&&x7(c7,e),l7!==null&&x7(l7,e),u7.forEach(t),d7.forEach(t);for(var n=0;n<f7.length;n++){var r=f7[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<f7.length&&(n=f7[0]).blockedOn===null;)_7(n),n.blockedOn===null&&f7.shift();if((n=(e.ownerDocument||e).$$reactFormReplay)!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[M]||null;if(typeof a==`function`)o||C7(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[M]||null)s=o.formAction;else if(i7(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),C7(n)}}}function T7(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function E7(e){this._internalRoot=e}e9.prototype.render=E7.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));b5(t.current,t4(),e,t,null,null)},e9.prototype.unmount=E7.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;b5(e.current,2,null,e,null,null),l4(),t[nr]=null}};function e9(e){this._internalRoot=e}e9.prototype.unstable_scheduleHydration=function(e){if(e){var t=Tn();e={blockedOn:null,target:e,priority:t};for(var n=0;n<f7.length&&t!==0&&t<f7[n].priority;n++);f7.splice(n,0,e),n===0&&_7(e)}};var t9=n.version;if(t9!==`19.3.1`)throw Error(i(527,t9,`19.3.1`));A.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=l(t),e=e===null?null:d(e),e=e===null?null:e.stateNode};var n9={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:k,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var r9=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!r9.isDisabled&&r9.supportsFiber)try{tn=r9.inject(n9),nn=r9}catch{}}e.createRoot=function(e,t){if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(i(299));var n=!1,r=``,a=xg,o=Sg,s=Cg;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=y5(e,1,!1,null,null,n,r,null,a,o,s,T7),e[nr]=t.current,d6(e),new E7(t)}})),g=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=c(u(),1),v=g(),y=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,b=/^[\\/]{2}/;function x(e,t){return t+e.replace(/\\/g,`/`)}var S=`popstate`;function C(e){return typeof e==`object`&&!!e&&`pathname`in e&&`search`in e&&`hash`in e&&`state`in e&&`key`in e}function w(e={}){return ne(function(e,t){let{pathname:n=`/`,search:r=``,hash:i=``}=te(e.location.hash.substring(1));return!n.startsWith(`/`)&&!n.startsWith(`.`)&&(n=`/`+n),D(``,{pathname:n,search:r,hash:i},t.state&&t.state.usr||null,t.state&&t.state.key||`default`)},function(e,t){let n=e.document.querySelector(`base`),r=``;if(n&&n.getAttribute(`href`)){let t=e.location.href,n=t.indexOf(`#`);r=n===-1?t:t.slice(0,n)}return r+`#`+(typeof t==`string`?t:O(t))},function(e,t){E(e.pathname.charAt(0)===`/`,`relative pathnames are not supported in hash history.push(${JSON.stringify(t)})`)},e)}function T(e,t){if(e===!1||e==null)throw Error(t)}function E(e,t){if(!e){typeof console<`u`&&console.warn(t);try{throw Error(t)}catch{}}}function ee(e,t){return{usr:e.state,key:e.key,idx:t,masked:e.mask?{pathname:e.pathname,search:e.search,hash:e.hash}:void 0}}function D(e,t,n=null,r,i){return{pathname:typeof e==`string`?e:e.pathname,search:``,hash:``,...typeof t==`string`?te(t):t,state:n,key:t&&t.key||r||Math.random().toString(36).substring(2,10),mask:i}}function O({pathname:e=`/`,search:t=``,hash:n=``}){return t&&t!==`?`&&(e+=t.charAt(0)===`?`?t:`?`+t),n&&n!==`#`&&(e+=n.charAt(0)===`#`?n:`#`+n),e}function te(e){let t={};if(e){let n=e.indexOf(`#`);n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let r=e.indexOf(`?`);r>=0&&(t.search=e.substring(r),e=e.substring(0,r)),e&&(t.pathname=e)}return t}function ne(e,t,n,r={}){let{window:i=document.defaultView,v5Compat:a=!1}=r,o=i.history,s=`POP`,c=null,l=u();l??(l=0,o.replaceState({...o.state,idx:l},``));function u(){return(o.state||{idx:null}).idx}function d(){s=`POP`;let e=u(),t=e==null?null:e-l;l=e,c&&c({action:s,location:p.location,delta:t})}function f(e){return re(i,e)}let p={get action(){return s},get location(){return e(i,o)},listen(e){if(c)throw Error(`A history only accepts one active listener`);return i.addEventListener(S,d),c=e,()=>{i.removeEventListener(S,d),c=null}},createHref(e){return t(i,e)},createURL:f,encodeLocation(e){let t=f(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:function(e,t){s=`PUSH`;let r=C(e)?e:D(p.location,e,t);n&&n(r,e),l=u()+1;let d=ee(r,l),f=p.createHref(r.mask||r);try{o.pushState(d,``,f)}catch(e){if(e instanceof DOMException&&e.name===`DataCloneError`)throw e;i.location.assign(f)}a&&c&&c({action:s,location:p.location,delta:1})},replace:function(e,t){s=`REPLACE`;let r=C(e)?e:D(p.location,e,t);n&&n(r,e),l=u();let i=ee(r,l),d=p.createHref(r.mask||r);o.replaceState(i,``,d),a&&c&&c({action:s,location:p.location,delta:0})},go(e){return o.go(e)}};return p}function re(e,t,n=!1){let r=`http://localhost`;e&&(r=e.location.origin===`null`?e.location.href:e.location.origin),T(r,`No window.location.(origin|href) available to create URL`);let i=typeof t==`string`?t:O(t);return i=i.replace(/ $/,`%20`),!n&&b.test(i)&&(i=r+i),new URL(i,r)}var ie=new URL(`http://localhost`);function ae(e){if(e.createURL)return e.createURL(`/`);try{return new URL(e.createHref(`/`),ie)}catch{return ie}}function oe(e,t){return e.origin===t.origin&&(e.origin!==`null`||e.protocol===t.protocol&&e.host===t.host)}function se(e,t){if(e.startsWith(`//`))return!0;let n=t.protocol.toLowerCase();return e.toLowerCase().startsWith(n)?t.host===``||e.slice(n.length).startsWith(`//`):!1}function ce(e){let t=e.replace(/[\t\n\r]/g,``),n=0,r;for(;t.charCodeAt(n)<=32;)n++;if(t=t.slice(n),y.test(t)){try{r=new URL(e,ie)}catch{return}if(!se(e,r))throw Error(`External navigation is not allowed`)}}function le(e,t,n,r){let i=null;try{i=e==null?null:new URL(e,n)}catch{}let a=new URL(t,n),o=i!=null&&!oe(i,n),s=!oe(a,n);if(r===`reject`){if(o||s)throw Error(`External navigation is not allowed`)}else if(s&&(i==null||!se(e,i)||!oe(i,a)))throw Error(`External navigation is not allowed`)}function ue(e,t,n=`/`){return de(e,t,n,!1)}function de(e,t,n,r,i){let a=j((typeof t==`string`?te(t):t).pathname||`/`,n);if(a==null)return null;let o=i??function(e){let t=fe(e);return t.sort((e,t)=>e.score===t.score?A(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)):t.score-e.score),t}(e),s=null,c=function(e){try{return e.split(`/`).map(e=>decodeURIComponent(e).replace(/\//g,`%2F`)).join(`/`)}catch(t){return E(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}(a);for(let e=0;s==null&&e<o.length;++e)s=xe(o[e],c,r);return s}function fe(e,t=[],n=[],r=``,i=!1){let a=(e,a,o=i,s)=>{let c={relativePath:s===void 0?e.path||``:s,caseSensitive:e.caseSensitive===!0,childrenIndex:a,route:e};if(c.relativePath.startsWith(`/`)){if(!c.relativePath.startsWith(r)&&o)return;T(c.relativePath.startsWith(r),`Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),c.relativePath=c.relativePath.slice(r.length)}let l=at([r,c.relativePath]),u=n.concat(c);e.children&&e.children.length>0&&(T(e.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${l}".`),fe(e.children,t,u,l,o)),(e.path!=null||e.index)&&t.push({path:l,score:k(l,e.index),routesMeta:u.map((e,t)=>{let[n,r]=Te(e.relativePath,e.caseSensitive,t===u.length-1);return{...e,matcher:n,compiledParams:r}})})};return e.forEach((e,t)=>{if(e.path===``||!e.path?.includes(`?`))a(e,t);else for(let n of pe(e.path))a(e,t,!0,n)}),t}function pe(e){let t=e.split(`/`);if(t.length===0)return[];let[n,...r]=t,i=n.endsWith(`?`),a=n.replace(/\?$/,``);if(r.length===0)return i?[a,``]:[a];let o=pe(r.join(`/`)),s=[];return s.push(...o.map(e=>e===``?a:[a,e].join(`/`))),i&&s.push(...o),s.map(t=>e.startsWith(`/`)&&t===``?`/`:t)}var me=/^:[\w-]+$/,he=3,ge=2,_e=1,ve=10,ye=-2,be=e=>e===`*`;function k(e,t){let n=e.split(`/`),r=n.length;return n.some(be)&&(r+=ye),t&&(r+=ge),n.filter(e=>!be(e)).reduce((e,t)=>e+(me.test(t)?he:t===``?_e:ve),r)}function A(e,t){return e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n])?e[e.length-1]-t[t.length-1]:0}function xe(e,t,n=!1){let{routesMeta:r}=e,i={},a=`/`,o=[];for(let e=0;e<r.length;++e){let s=r[e],c=e===r.length-1,l=a===`/`?t:t.slice(a.length)||`/`,u={path:s.relativePath,caseSensitive:s.caseSensitive,end:c},d=s.matcher&&s.compiledParams?we(u,l,s.matcher,s.compiledParams):Ce(u,l),f=s.route;if(!d&&c&&n&&!r[r.length-1].route.index&&(d=Ce({path:s.relativePath,caseSensitive:s.caseSensitive,end:!1},l)),!d)return null;Object.assign(i,d.params),o.push({params:i,pathname:at([a,d.pathname]),pathnameBase:st(at([a,d.pathnameBase])),route:f}),d.pathnameBase!==`/`&&(a=at([a,d.pathnameBase]))}return o}var Se=12;function Ce(e,t){typeof e==`string`&&(e={path:e,caseSensitive:!1,end:!0});let{path:n}=e,r=0;for(let e=n.indexOf(`?`);e!==-1;e=n.indexOf(`?`,e+1))if(++r>Se)throw Error(`Path pattern ${JSON.stringify(n)} exceeds the limit of ${Se} optional segments.`);let[i,a]=Te(n,e.caseSensitive,e.end);return we(e,t,i,a)}function we(e,t,n,r){let i=t.match(n);if(!i)return null;let a=i[0],o=ot(a,1),s=i.slice(1);return{params:r.reduce((e,{paramName:t,isOptional:n},r)=>{if(t===`*`){let e=s[r]||``;o=ot(a.slice(0,a.length-e.length),1)}let i=s[r];return e[t]=n&&!i?void 0:(i||``).replace(/%2F/g,`/`),e},{}),pathname:a,pathnameBase:o,pattern:e}}function Te(e,t=!1,n=!0){E(e===`*`||!e.endsWith(`*`)||e.endsWith(`/*`),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,`/*`)}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,`/*`)}".`);let r=[],i=`^`+e.replace(/\/*\*?$/,``).replace(/^\/*/,`/`).replace(/[\\.*+^${}|()[\]]/g,`\\$&`).replace(/\/:([\w-]+)(\?)?/g,(e,t,n,i,a)=>{if(r.push({paramName:t,isOptional:n!=null}),n){let t=a.charAt(i+e.length);return t&&t!==`/`?`/([^\\/]*)`:`(?:/([^\\/]*))?`}return`/([^\\/]+)`}).replace(/\/([\w-]+)\?(\/|$)/g,`(/$1)?$2`);return e.endsWith(`*`)?(r.push({paramName:`*`}),i+=e===`*`||e===`/*`?`(.*)$`:`(?:\\/(.+)|\\/*)$`):n?i+=`\\/*$`:e!==``&&e!==`/`&&(i+=`(?:(?=\\/|$))`),[new RegExp(i,t?void 0:`i`),r]}function j(e,t){if(t===`/`)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith(`/`)?t.length-1:t.length,r=e.charAt(n);return r&&r!==`/`?null:e.slice(n)||`/`}function Ee(e,t=`/`){let{pathname:n,search:r=``,hash:i=``}=typeof e==`string`?te(e):e,a;return n?(n=it(n),a=n.startsWith(`/`)||n.startsWith(`\\`)?et(n.substring(1),`/`):et(n,t)):a=t,{pathname:a,search:ct(r),hash:lt(i)}}function et(e,t){let n=ot(t).split(`/`);return e.split(`/`).forEach(e=>{e===`..`?n.length>1&&n.pop():e!==`.`&&n.push(e)}),n.length>1?n.join(`/`):`/`}function tt(e,t,n,r){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function nt(e){let t=e.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0);return t.map((e,n)=>n===t.length-1?e.pathname:e.pathnameBase)}function rt(e,t,n,r=!1){let i;typeof e==`string`?i=te(e):(i={...e},T(!i.pathname||!i.pathname.includes(`?`),tt(`?`,`pathname`,`search`,i)),T(!i.pathname||!i.pathname.includes(`#`),tt(`#`,`pathname`,`hash`,i)),T(!i.search||!i.search.includes(`#`),tt(`#`,`search`,`hash`,i)));let a=e===``||i.pathname===``,o=a?`/`:i.pathname,s;if(o==null)s=n;else{let e=t.length-1;if(!r&&o.startsWith(`..`)){let t=o.split(`/`);for(;t[0]===`..`;)t.shift(),--e;i.pathname=t.join(`/`)}s=e>=0?t[e]:`/`}let c=Ee(i,s),l=o&&o!==`/`&&o.endsWith(`/`),u=(a||o===`.`)&&n.endsWith(`/`);return!c.pathname.endsWith(`/`)&&(l||u)&&(c.pathname+=`/`),c}var it=e=>e.replace(/[\\/]{2,}/g,`/`),at=e=>it(e.join(`/`));function ot(e,t=0){let n=e.length;for(;n>t&&e.charCodeAt(n-1)===47;)n--;return n===e.length?e:e.slice(0,n)}var st=e=>ot(e).replace(/^\/*/,`/`),ct=e=>!e||e===`?`?``:e.startsWith(`?`)?e:`?`+e,lt=e=>!e||e===`#`?``:e.startsWith(`#`)?e:`#`+e,ut=class{constructor(e,t,n,r=!1){this.status=e,this.statusText=t||``,this.internal=r,n instanceof Error?(this.data=n.toString(),this.error=n):this.data=n}},dt=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;function ft(e,t){let n=e;if(typeof n!=`string`||!y.test(n))return{absoluteURL:void 0,isExternal:!1,to:n};let r=n,i=!1;if(dt)try{let e=new URL(window.location.href),r=b.test(n)?new URL(x(n,e.protocol)):new URL(n),a=j(r.pathname,t);r.origin===e.origin&&a!=null?n=a+r.search+r.hash:i=!0}catch{E(!1,`<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:i,to:n}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var pt=[`POST`,`PUT`,`PATCH`,`DELETE`];new Set(pt);var mt=[`GET`,...pt];new Set(mt);var ht=[`about:`,`blob:`,`chrome:`,`chrome-untrusted:`,`content:`,`data:`,`devtools:`,`file:`,`filesystem:`,`javascript:`],gt=_.createContext(null);gt.displayName=`DataRouter`;var _t=_.createContext(null);_t.displayName=`DataRouterState`;var vt=_.createContext(!1),yt=_.createContext({isTransitioning:!1});yt.displayName=`ViewTransition`;var bt=_.createContext(new Map);bt.displayName=`Fetchers`;var xt=_.createContext(null);xt.displayName=`Await`;var St=_.createContext(null);St.displayName=`Navigation`;var Ct=_.createContext(null);Ct.displayName=`Location`;var wt=_.createContext({outlet:null,matches:[],isDataRoute:!1});wt.displayName=`Route`;var Tt=_.createContext(null);Tt.displayName=`RouteError`;var Et=`REACT_ROUTER_ERROR`,en=`REDIRECT`,tn=`ROUTE_ERROR_RESPONSE`;function nn(e){if(e.startsWith(`${Et}:${en}:{`))try{let t=JSON.parse(e.slice(28));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`&&typeof t.location==`string`&&typeof t.reloadDocument==`boolean`&&typeof t.replace==`boolean`)return t}catch{}}function rn(e){if(e.startsWith(`${Et}:${tn}:{`))try{let t=JSON.parse(e.slice(40));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`)return new ut(t.status,t.statusText,t.data)}catch{}}function an(e,{relative:t}={}){T(on(),`useHref() may be used only in the context of a <Router> component.`);let{basename:n,navigator:r}=_.useContext(St),{hash:i,pathname:a,search:o}=fn(e,{relative:t}),s=a;return n!==`/`&&(s=a===`/`?n:at([n,a])),r.createHref({pathname:s,search:o,hash:i})}function on(){return _.useContext(Ct)!=null}function sn(){return T(on(),`useLocation() may be used only in the context of a <Router> component.`),_.useContext(Ct).location}var cn=`You should call navigate() in a React.useEffect(), not when your component is first rendered.`;function ln(e){_.useContext(St).static||_.useLayoutEffect(e)}function un(){T(on(),`useNavigate() may be used only in the context of a <Router> component.`);let e=_.useContext(gt),{basename:t,navigator:n}=_.useContext(St),{matches:r}=_.useContext(wt),{pathname:i}=sn(),a=JSON.stringify(nt(r)),o=_.useRef(!1);return ln(()=>{o.current=!0}),_.useCallback((r,s={})=>{if(E(o.current,cn),!o.current)return;if(typeof r==`number`){n.go(r);return}let c=rt(r,JSON.parse(a),i,s.relative===`path`);e==null&&t!==`/`&&(c.pathname=c.pathname===`/`?t:at([t,c.pathname])),le(typeof r==`string`?r:O(r),n.createHref(c),ae(n),`reject`),(s.replace?n.replace:n.push)(c,s.state,s)},[t,n,a,i,e])}var dn=_.createContext(null);function fn(e,{relative:t}={}){let{matches:n}=_.useContext(wt),{pathname:r}=sn(),i=JSON.stringify(nt(n));return _.useMemo(()=>rt(e,JSON.parse(i),r,t===`path`),[e,i,r,t])}function pn(e,t,n){T(on(),`useRoutes() may be used only in the context of a <Router> component.`);let{navigator:r}=_.useContext(St),{matches:i}=_.useContext(wt),a=i[i.length-1],o=a?a.params:{},s=a?a.pathname:`/`,c=a?a.pathnameBase:`/`,l=a&&a.route;{let e=l&&l.path||``;wn(s,!l||e.endsWith(`*`)||e.endsWith(`*?`),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${e}"> to <Route path="${e===`/`?`*`:`${e}/*`}">.`)}let u=sn(),d;if(t){let e=typeof t==`string`?te(t):t;T(c===`/`||e.pathname?.startsWith(c),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${e.pathname}" was given in the \`location\` prop.`),d=e}else d=u;let f=d.pathname||`/`,p=f;if(c!==`/`){let e=c.replace(/^\//,``).split(`/`);p=`/`+f.replace(/^\//,``).split(`/`).slice(e.length).join(`/`)}let m=n&&n.state.matches.length?n.state.matches.map(e=>Object.assign(e,{route:n.manifest[e.route.id]||e.route})):ue(e,{pathname:p});E(l||m!=null,`No routes matched location "${d.pathname}${d.search}${d.hash}" `),E(m==null||m[m.length-1].route.element!==void 0||m[m.length-1].route.Component!==void 0||m[m.length-1].route.lazy!==void 0,`Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let h=yn(m&&m.map(e=>Object.assign({},e,{params:Object.assign({},o,e.params),pathname:at([c,r.encodeLocation?r.encodeLocation(e.pathname.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathname]),pathnameBase:e.pathnameBase===`/`?c:at([c,r.encodeLocation?r.encodeLocation(e.pathnameBase.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathnameBase])})),i,n);return t&&h?_.createElement(Ct.Provider,{value:{location:{pathname:`/`,search:``,hash:``,state:null,key:`default`,mask:void 0,...d},navigationType:`POP`}},h):h}var mn=_.createElement(function(){let e=function(){let e=_.useContext(Tt),t=function(e){let t=_.useContext(_t);return T(t,bn(e)),t}(`useRouteError`),n=xn(`useRouteError`);return e===void 0?t.errors?.[n]:e}(),t=e!=null&&typeof e.status==`number`&&typeof e.statusText==`string`&&typeof e.internal==`boolean`&&`data`in e?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,r=`rgba(200,200,200, 0.5)`,i={padding:`0.5rem`,backgroundColor:r},a={padding:`2px 4px`,backgroundColor:r},o=null;return console.error(`Error handled by React Router default ErrorBoundary:`,e),o=_.createElement(_.Fragment,null,_.createElement(`p`,null,`💿 Hey developer 👋`),_.createElement(`p`,null,`You can provide a way better UX than this when your app throws errors by providing your own `,_.createElement(`code`,{style:a},`ErrorBoundary`),` or`,` `,_.createElement(`code`,{style:a},`errorElement`),` prop on your route.`)),_.createElement(_.Fragment,null,_.createElement(`h2`,null,`Unexpected Application Error!`),_.createElement(`h3`,{style:{fontStyle:`italic`}},t),n?_.createElement(`pre`,{style:i},n):null,o)},null),hn=class extends _.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!==`idle`&&e.revalidation===`idle`?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error===void 0?t.error:e.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.onError?this.props.onError(e,t):console.error(`React Router caught the following error during render`,e)}render(){let e=this.state.error;if(this.context&&typeof e==`object`&&e&&`digest`in e&&typeof e.digest==`string`){let t=rn(e.digest);t&&(e=t)}let t=e===void 0?this.props.children:_.createElement(wt.Provider,{value:this.props.routeContext},_.createElement(Tt.Provider,{value:e,children:this.props.component}));return this.context?_.createElement(_n,{error:e},t):t}};hn.contextType=vt;var gn=new WeakMap;function _n({children:e,error:t}){let{basename:n,navigator:r}=_.useContext(St);if(typeof t==`object`&&t&&`digest`in t&&typeof t.digest==`string`){let e=nn(t.digest);if(e){let i=gn.get(t);if(i)throw i;let a=ft(e.location,n),o=a.absoluteURL||a.to;if(le(e.location,o,ae(r),`allow-explicit`),function(e){try{return ht.includes(new URL(e).protocol)}catch{return!1}}(o))throw Error(`Invalid redirect location`);if(dt&&!gn.get(t)){if(a.isExternal||e.reloadDocument)window.location.href=o;else{let n=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(a.to,{replace:e.replace}));throw gn.set(t,n),n}}return _.createElement(`meta`,{httpEquiv:`refresh`,content:`0;url=${o}`})}}return e}function vn({routeContext:e,match:t,children:n}){let r=_.useContext(gt);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),_.createElement(wt.Provider,{value:e},n)}function yn(e,t=[],n){let r=n?.state;if(e==null){if(!r)return null;if(r.errors)e=r.matches;else if(t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let i=e,a=r?.errors;if(a!=null){let e=i.findIndex(e=>e.route.id&&a?.[e.route.id]!==void 0);T(e>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(a).join(`,`)}`),i=i.slice(0,Math.min(i.length,e+1))}let o=!1,s=-1;if(n&&r){o=r.renderFallback;for(let e=0;e<i.length;e++){let t=i[e];if((t.route.HydrateFallback||t.route.hydrateFallbackElement)&&(s=e),t.route.id){let{loaderData:e,errors:a}=r,c=t.route.loader&&!e.hasOwnProperty(t.route.id)&&(!a||a[t.route.id]===void 0);if(t.route.lazy||c){n.isStatic&&(o=!0),i=s>=0?i.slice(0,s+1):[i[0]];break}}}}let c=n?.onError,l=r&&c?(e,t)=>{c(e,{location:r.location,params:r.matches?.[0]?.params??{},pattern:function(e){return at(e.map(e=>e.route.path).filter(Boolean))||`/`}(r.matches),errorInfo:t})}:void 0;return i.reduceRight((e,n,c)=>{let u,d=!1,f=null,p=null;r&&(u=a&&n.route.id?a[n.route.id]:void 0,f=n.route.errorElement||mn,o&&(s<0&&c===0?(wn(`route-fallback`,!1,"No `HydrateFallback` element provided to render during initial hydration"),d=!0,p=null):s===c&&(d=!0,p=n.route.hydrateFallbackElement||null)));let m=t.concat(i.slice(0,c+1)),h=()=>{let t;return t=u?f:d?p:n.route.Component?_.createElement(n.route.Component,null):n.route.element?n.route.element:e,_.createElement(vn,{match:n,routeContext:{outlet:e,matches:m,isDataRoute:r!=null},children:t})};return r&&(n.route.ErrorBoundary||n.route.errorElement||c===0)?_.createElement(hn,{location:r.location,revalidation:r.revalidation,component:f,error:u,children:h(),routeContext:{outlet:null,matches:m,isDataRoute:!0},onError:l}):h()},null)}function bn(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function xn(e){let t=function(e){let t=_.useContext(wt);return T(t,bn(e)),t}(e),n=t.matches[t.matches.length-1];return T(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function Sn(){let{router:e}=function(e){let t=_.useContext(gt);return T(t,bn(e)),t}(`useNavigate`),t=xn(`useNavigate`),n=_.useRef(!1);return ln(()=>{n.current=!0}),_.useCallback(async(r,i={})=>{E(n.current,cn),n.current&&(typeof r==`number`?await e.navigate(r):await e.navigate(r,{fromRouteId:t,...i}))},[e,t])}var Cn={};function wn(e,t,n){!t&&!Cn[e]&&(Cn[e]=!0,E(!1,n))}_.memo(function({routes:e,manifest:t,future:n,state:r,isStatic:i,onError:a}){return pn(e,void 0,{manifest:t,state:r,isStatic:i,onError:a,future:n})});function Tn(e){return function(e){let t=_.useContext(wt).outlet;return _.useMemo(()=>t&&_.createElement(dn.Provider,{value:e},t),[t,e])}(e.context)}function En(e){T(!1,`A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.`)}function er({basename:e=`/`,children:t=null,location:n,navigationType:r=`POP`,navigator:i,static:a=!1,useTransitions:o}){T(!on(),`You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`);let s=e.replace(/^\/*/,`/`),c=_.useMemo(()=>({basename:s,navigator:i,static:a,useTransitions:o,future:{}}),[s,i,a,o]);typeof n==`string`&&(n=te(n));let{pathname:l=`/`,search:u=``,hash:d=``,state:f=null,key:p=`default`,mask:m}=n,h=_.useMemo(()=>{let e=j(l,s);return e==null?null:{location:{pathname:e,search:u,hash:d,state:f,key:p,mask:m},navigationType:r}},[s,l,u,d,f,p,r,m]);return E(h!=null,`<Router basename="${s}"> is not able to match the URL "${l}${u}${d}" because it does not start with the basename, so the <Router> won't render anything.`),h==null?null:_.createElement(St.Provider,{value:c},_.createElement(Ct.Provider,{children:t,value:h}))}function tr({children:e,location:t}){return function(e,t){return pn(e,t)}(M(e),t)}_.Component;function M(e,t=[]){let n=[];return _.Children.forEach(e,(e,r)=>{if(!_.isValidElement(e))return;let i=[...t,r];if(e.type===_.Fragment){n.push.apply(n,M(e.props.children,i));return}T(e.type===En,`[${typeof e.type==`string`?e.type:e.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),T(!e.props.index||!e.props.children,`An index route cannot have child routes.`);let a={id:e.props.id||i.join(`-`),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,middleware:e.props.middleware,loader:e.props.loader,action:e.props.action,hydrateFallbackElement:e.props.hydrateFallbackElement,HydrateFallback:e.props.HydrateFallback,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:e.props.hasErrorBoundary===!0||e.props.ErrorBoundary!=null||e.props.errorElement!=null,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(a.children=M(e.props.children,i)),n.push(a)}),n}var nr=`get`,rr=`application/x-www-form-urlencoded`;function ir(e){return typeof HTMLElement<`u`&&e instanceof HTMLElement}var ar=null;function or(){if(ar===null)try{new FormData(document.createElement(`form`),0),ar=!1}catch{ar=!0}return ar}var sr=new Set([`application/x-www-form-urlencoded`,`multipart/form-data`,`text/plain`]);function cr(e){return e!=null&&!sr.has(e)?(E(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${rr}"`),null):e}function lr(e,t){let n,r,i,a,o;if(ir(e)&&e.tagName.toLowerCase()===`form`){let o=e.getAttribute(`action`);r=o?j(o,t):null,n=e.getAttribute(`method`)||nr,i=cr(e.getAttribute(`enctype`))||rr,a=new FormData(e)}else if(ir(e)&&e.tagName.toLowerCase()===`button`||ir(e)&&e.tagName.toLowerCase()===`input`&&(e.type===`submit`||e.type===`image`)){let o=e.form;if(o==null)throw Error(`Cannot submit a <button> or <input type="submit"> without a <form>`);let s=e.getAttribute(`formaction`)||o.getAttribute(`action`);if(r=s?j(s,t):null,n=e.getAttribute(`formmethod`)||o.getAttribute(`method`)||nr,i=cr(e.getAttribute(`formenctype`))||cr(o.getAttribute(`enctype`))||rr,a=new FormData(o,e),!or()){let{name:t,type:n,value:r}=e;if(n===`image`){let e=t?`${t}.`:``;a.append(`${e}x`,`0`),a.append(`${e}y`,`0`)}else t&&a.append(t,r)}}else if(ir(e))throw Error(`Cannot submit element that is not <form>, <button>, or <input type="submit|image">`);else n=nr,r=null,i=rr,o=e;return a&&i===`text/plain`&&(o=a,a=void 0),{action:r,method:n.toLowerCase(),encType:i,formData:a,body:o}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);function ur(e,t){if(e===!1||e==null)throw Error(t)}function dr(e,t,n,r){let i=typeof e==`string`?new URL(e,typeof window>`u`?`server://singlefetch/`:window.location.origin):e;return i.pathname=n?i.pathname.endsWith(`/`)?`${i.pathname}_.${r}`:`${i.pathname}.${r}`:i.pathname===`/`?`_root.${r}`:t&&j(i.pathname,t)===`/`?`${ot(t)}/_root.${r}`:`${ot(i.pathname)}.${r}`,i}async function fr(e,t){if(e.id in t)return t[e.id];try{let n=await import(e.module);return t[e.id]=n,n}catch(t){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function pr(e){return e==null?!1:e.href==null?e.rel===`preload`&&typeof e.imageSrcSet==`string`&&typeof e.imageSizes==`string`:typeof e.rel==`string`&&typeof e.href==`string`}async function mr(e,t,n){return vr((await Promise.all(e.map(async e=>{let r=t.routes[e.route.id];if(r){let e=await fr(r,n);return e.links?e.links():[]}return[]}))).flat(1).filter(pr).filter(e=>e.rel===`stylesheet`||e.rel===`preload`).map(e=>e.rel===`stylesheet`?{...e,rel:`prefetch`,as:`style`}:{...e,rel:`prefetch`}))}function hr(e,t,n,r,i,a){let o=(e,t)=>!n[t]||e.route.id!==n[t].route.id,s=(e,t)=>n[t].pathname!==e.pathname||n[t].route.path?.endsWith(`*`)&&n[t].params[`*`]!==e.params[`*`];return a===`assets`?t.filter((e,t)=>o(e,t)||s(e,t)):a===`data`?t.filter((t,a)=>{let c=r.routes[t.route.id];if(!c||!c.hasLoader)return!1;if(o(t,a)||s(t,a))return!0;if(t.route.shouldRevalidate){let r=t.route.shouldRevalidate({currentUrl:new URL(i.pathname+i.search+i.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:t.params,defaultShouldRevalidate:!0});if(typeof r==`boolean`)return r}return!0}):[]}function gr(e,t,{includeHydrateFallback:n}={}){return function(e){return[...new Set(e)]}(e.map(e=>{let r=t.routes[e.route.id];if(!r)return[];let i=[r.module];return r.clientActionModule&&(i=i.concat(r.clientActionModule)),r.clientLoaderModule&&(i=i.concat(r.clientLoaderModule)),n&&r.hydrateFallbackModule&&(i=i.concat(r.hydrateFallbackModule)),r.imports&&(i=i.concat(r.imports)),i}).flat(1))}function _r(e){let t={},n=Object.keys(e).sort();for(let r of n)t[r]=e[r];return t}function vr(e,t){let n=new Set,r=new Set(t);return e.reduce((e,i)=>{if(t&&(i==null||typeof i.page!=`string`)&&i.as===`script`&&i.href&&r.has(i.href))return e;let a=JSON.stringify(_r(i));return n.has(a)||(n.add(a),e.push({key:a,link:i})),e},[])}function yr(){let e=_.useContext(gt);return ur(e,`You must render this element inside a <DataRouterContext.Provider> element`),e}var br=_.createContext(void 0);br.displayName=`FrameworkContext`;function xr(){let e=_.useContext(br);return ur(e,`You must render this element inside a <HydratedRouter> element`),e}function Sr(e,t){let n=_.useContext(br),[r,i]=_.useState(!1),[a,o]=_.useState(!1),{onFocus:s,onBlur:c,onMouseEnter:l,onMouseLeave:u,onTouchStart:d}=t,f=_.useRef(null);_.useEffect(()=>{if(e===`render`&&o(!0),e===`viewport`){let e=new IntersectionObserver(e=>{e.forEach(e=>{o(e.isIntersecting)})},{threshold:.5});return f.current&&e.observe(f.current),()=>{e.disconnect()}}},[e]),_.useEffect(()=>{if(r){let e=setTimeout(()=>{o(!0)},100);return()=>{clearTimeout(e)}}},[r]);let p=()=>{i(!0)},m=()=>{i(!1),o(!1)};return n?e===`intent`?[a,f,{onFocus:Cr(s,p),onBlur:Cr(c,m),onMouseEnter:Cr(l,p),onMouseLeave:Cr(u,m),onTouchStart:Cr(d,p)}]:[a,f,{}]:[!1,f,{}]}function Cr(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function N({page:e,...t}){let n=_.useContext(vt),{nonce:r}=xr(),{router:i}=yr(),a=_.useMemo(()=>ue(i.routes,e,i.basename),[i.routes,e,i.basename]);return a?(t.nonce==null&&r&&(t={...t,nonce:r}),n?_.createElement(Tr,{page:e,matches:a,...t}):_.createElement(Er,{page:e,matches:a,...t})):null}function wr(e){let{manifest:t,routeModules:n}=xr(),[r,i]=_.useState([]);return _.useEffect(()=>{let r=!1;return mr(e,t,n).then(e=>{r||i(e)}),()=>{r=!0}},[e,t,n]),r}function Tr({page:e,matches:t,...n}){let r=sn(),{future:i}=xr(),{basename:a}=yr(),o=_.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=dr(e,a,i.v8_trailingSlashAwareDataRequests,`rsc`),o=!1,s=[];for(let e of t)typeof e.route.shouldRevalidate==`function`?o=!0:s.push(e.route.id);return o&&s.length>0&&n.searchParams.set(`_routes`,s.join(`,`)),[n.pathname+n.search]},[a,i.v8_trailingSlashAwareDataRequests,e,r,t]);return _.createElement(_.Fragment,null,o.map(e=>_.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})))}function Er({page:e,matches:t,...n}){let r=sn(),{future:i,manifest:a,routeModules:o}=xr(),{basename:s}=yr(),{loaderData:c,matches:l}=function(){let e=_.useContext(_t);return ur(e,`You must render this element inside a <DataRouterStateContext.Provider> element`),e}(),u=_.useMemo(()=>hr(e,t,l,a,r,`data`),[e,t,l,a,r]),d=_.useMemo(()=>hr(e,t,l,a,r,`assets`),[e,t,l,a,r]),f=_.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=new Set,l=!1;if(t.forEach(e=>{let t=a.routes[e.route.id];t&&t.hasLoader&&(!u.some(t=>t.route.id===e.route.id)&&e.route.id in c&&o[e.route.id]?.shouldRevalidate||t.hasClientLoader?l=!0:n.add(e.route.id))}),n.size===0)return[];let d=dr(e,s,i.v8_trailingSlashAwareDataRequests,`data`);return l&&n.size>0&&d.searchParams.set(`_routes`,t.filter(e=>n.has(e.route.id)).map(e=>e.route.id).join(`,`)),[d.pathname+d.search]},[s,i.v8_trailingSlashAwareDataRequests,c,r,a,u,t,e,o]),p=_.useMemo(()=>gr(d,a),[d,a]),m=wr(d);return _.createElement(_.Fragment,null,f.map(e=>_.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})),p.map(e=>_.createElement(`link`,{key:e,rel:`modulepreload`,href:e,...n})),m.map(({key:e,link:t})=>_.createElement(`link`,{key:e,nonce:n.nonce,...t,crossOrigin:t.crossOrigin??n.crossOrigin})))}function ei(...e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e!=null&&(e.current=t)})}}_.Component;var ti=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;try{ti&&(window.__reactRouterVersion=`7.18.7`)}catch{}function ni({basename:e,children:t,useTransitions:n,window:r}){let i=_.useRef();i.current??=w({window:r,v5Compat:!0});let a=i.current,[o,s]=_.useState({action:a.action,location:a.location}),c=_.useCallback(e=>{n===!1?s(e):_.startTransition(()=>s(e))},[n]);return _.useLayoutEffect(()=>a.listen(c),[a,c]),_.createElement(er,{basename:e,children:t,location:o.location,navigationType:o.action,navigator:a,useTransitions:n})}var ri=_.forwardRef(function({onClick:e,discover:t=`render`,prefetch:n=`none`,relative:r,reloadDocument:i,replace:a,mask:o,state:s,target:c,to:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m){let{basename:h,navigator:g,useTransitions:v}=_.useContext(St),b=typeof l==`string`&&y.test(l),x=ft(l,h);l=x.to;let S=an(l,{relative:r}),C=sn(),w=null;if(o){let e=rt(o,[],C.mask?C.mask.pathname:`/`,!0);h!==`/`&&(e.pathname=e.pathname===`/`?h:at([h,e.pathname])),w=g.createHref(e)}let[T,E,ee]=Sr(n,p),D=si(l,{replace:a,mask:o,state:s,target:c,preventScrollReset:u,relative:r,viewTransition:d,defaultShouldRevalidate:f,useTransitions:v}),O=!(x.isExternal||i),te=(O?w:void 0)||x.absoluteURL||S;ce(te);let ne=_.createElement(`a`,{...p,...ee,href:te,onClick:O?function(t){e&&e(t),t.defaultPrevented||D(t)}:e,ref:ei(m,E),target:c,"data-discover":!b&&t===`render`?`true`:void 0});return T&&!b?_.createElement(_.Fragment,null,ne,_.createElement(N,{page:S})):ne});ri.displayName=`Link`;var ii=_.forwardRef(function({"aria-current":e=`page`,caseSensitive:t=!1,className:n=``,end:r=!1,style:i,to:a,viewTransition:o,children:s,...c},l){let u=fn(a,{relative:c.relative}),d=sn(),f=_.useContext(_t),{navigator:p,basename:m}=_.useContext(St),h=f!=null&&fi(u)&&o===!0,g=p.encodeLocation?p.encodeLocation(u).pathname:u.pathname,v=d.pathname,y=f&&f.navigation&&f.navigation.location?f.navigation.location.pathname:null;t||(v=v.toLowerCase(),y=y?y.toLowerCase():null,g=g.toLowerCase()),y&&m&&(y=j(y,m)||y);let b=g!==`/`&&g.endsWith(`/`)?g.length-1:g.length,x=v===g||!r&&v.startsWith(g)&&v.charAt(b)===`/`,S=y!=null&&(y===g||!r&&y.startsWith(g)&&y.charAt(g.length)===`/`),C={isActive:x,isPending:S,isTransitioning:h},w=x?e:void 0,T;T=typeof n==`function`?n(C):[n,x?`active`:null,S?`pending`:null,h?`transitioning`:null].filter(Boolean).join(` `);let E=typeof i==`function`?i(C):i;return _.createElement(ri,{...c,"aria-current":w,className:T,ref:l,style:E,to:a,viewTransition:o},typeof s==`function`?s(C):s)});ii.displayName=`NavLink`;var ai=_.forwardRef(({discover:e=`render`,fetcherKey:t,navigate:n,reloadDocument:r,replace:i,state:a,method:o=nr,action:s,onSubmit:c,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m)=>{let{useTransitions:h}=_.useContext(St),g=ui(),v=di(s,{relative:l}),b=o.toLowerCase()===`get`?`get`:`post`,x=typeof s==`string`&&y.test(s);return _.createElement(`form`,{ref:m,method:b,action:v,onSubmit:r?c:e=>{if(c&&c(e),e.defaultPrevented)return;e.preventDefault();let r=e.nativeEvent.submitter,s=r?.getAttribute(`formmethod`)||o,p=()=>g(r||e.currentTarget,{fetcherKey:t,method:s,navigate:n,replace:i,state:a,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f});h&&n!==!1?_.startTransition(()=>p()):p()},...p,"data-discover":!x&&e===`render`?`true`:void 0})});ai.displayName=`Form`;function oi(e){let t=_.useContext(gt);return T(t,function(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}(e)),t}function si(e,{target:t,replace:n,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c,useTransitions:l}={}){let u=function(){let{isDataRoute:e}=_.useContext(wt);return e?Sn():un()}(),d=sn(),f=fn(e,{relative:o});return _.useCallback(p=>{if(function(e,t){return e.button===0&&(!t||t===`_self`)&&!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}(p,t)){p.preventDefault();let t=n===void 0?O(d)===O(f):n,m=()=>u(e,{replace:t,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c});l?_.startTransition(()=>m()):m()}},[d,u,f,n,r,i,t,e,a,o,s,c,l])}var ci=0,li=()=>`__${String(++ci)}__`;function ui(){let{router:e}=oi(`useSubmit`),{basename:t}=_.useContext(St),n=xn(`useRouteId`),r=e.fetch,i=e.navigate;return _.useCallback(async(e,a={})=>{let{action:o,method:s,encType:c,formData:l,body:u}=lr(e,t);if(a.navigate===!1){let e=a.fetcherKey||li();await r(e,n,a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,flushSync:a.flushSync})}else await i(a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,replace:a.replace,state:a.state,fromRouteId:n,flushSync:a.flushSync,viewTransition:a.viewTransition})},[r,i,t,n])}function di(e,{relative:t}={}){let{basename:n}=_.useContext(St),r=_.useContext(wt);T(r,`useFormAction must be used inside a RouteContext`);let[i]=r.matches.slice(-1),a={...fn(e||`.`,{relative:t})},o=sn();if(e==null){a.search=o.search;let e=new URLSearchParams(a.search),t=e.getAll(`index`);if(t.some(e=>e===``)){e.delete(`index`),t.filter(e=>e).forEach(t=>e.append(`index`,t));let n=e.toString();a.search=n?`?${n}`:``}}(!e||e===`.`)&&i.route.index&&(a.search=a.search?a.search.replace(/^\?/,`?index&`):`?index`),n!==`/`&&(a.pathname=a.pathname===`/`?n:at([n,a.pathname]));let s=O(a);return ce(s),s}function fi(e,{relative:t}={}){let n=_.useContext(yt);T(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=oi(`useViewTransitionState`),i=fn(e,{relative:t});if(!n.isTransitioning)return!1;let a=j(n.currentLocation.pathname,r)||n.currentLocation.pathname,o=j(n.nextLocation.pathname,r)||n.nextLocation.pathname;return Ce(i.pathname,o)!=null||Ce(i.pathname,a)!=null}var pi=`/union-system2/assets/logo-BUgu-cTJ.png`,mi=o((e=>{var t=Symbol.for(`react.transitional.element`);function n(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=Symbol.for(`react.fragment`),e.jsx=n,e.jsxs=n})),P=o(((e,t)=>{t.exports=mi()}))();function hi(){return P.jsxs(P.Fragment,{children:[P.jsx(`style`,{children:`
        * {
          box-sizing: border-box;
        }

        html, body, #root {
          width: 100%;
          min-height: 100%;
          margin: 0;
          padding: 0;
        }

        body {
          overflow-x: hidden;
        }

        .main-navbar {
          width: 100%;
          margin: 0;
          padding: 14px 4%;
          background: linear-gradient(
            120deg,
            #101a38,
            #172b55,
            #101a38
          );
          border-bottom: 4px solid #d6ad4d;
          direction: rtl;

          opacity: 1 !important;
          visibility: visible !important;
          animation: none !important;
          transition: none !important;
        }

        .navbar-content {
          width: 100%;
          max-width: 1400px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          gap: 20px;

          opacity: 1 !important;
          visibility: visible !important;
          animation: none !important;
        }

        .navbar-logo {
          width: 90px;
          height: 90px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;

          opacity: 1 !important;
          visibility: visible !important;
          animation: none !important;
          transition: none !important;
        }

        .navbar-logo img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;

          opacity: 1 !important;
          visibility: visible !important;
          animation: none !important;
          transition: none !important;
          transform: none !important;
        }

        .navbar-info {
          text-align: right;
          min-width: 0;

          opacity: 1 !important;
          visibility: visible !important;
          animation: none !important;
        }

        .navbar-info h1 {
          color: #f3cf72;
          font-size: clamp(22px, 3vw, 30px);
          font-weight: 700;
          margin: 0 0 7px;
          line-height: 1.5;
          overflow-wrap: anywhere;
        }

        .navbar-info p {
          color: #ffffff;
          font-size: clamp(15px, 1.9vw, 21px);
          font-weight: 600;
          margin: 0;
          line-height: 1.5;
        }

        /* التابلت */
        @media (max-width: 900px) {
          .navbar-logo {
            width: 78px;
            height: 78px;
          }

          .navbar-info h1 {
            font-size: clamp(20px, 3.2vw, 28px);
          }
        }

        /* الموبايل */
        @media (max-width: 600px) {
          .main-navbar {
            padding: 12px 3%;
            border-bottom-width: 3px;
          }

          .navbar-content {
            gap: 12px;
          }

          .navbar-logo {
            width: 63px;
            height: 63px;
          }

          .navbar-info h1 {
            font-size: clamp(17px, 4.2vw, 24px);
            margin-bottom: 5px;
          }

          .navbar-info p {
            font-size: clamp(14px, 3.2vw, 18px);
          }
        }

        /* الشاشات الصغيرة جدًا */
        @media (max-width: 350px) {
          .navbar-content {
            gap: 8px;
          }

          .navbar-logo {
            width: 52px;
            height: 52px;
          }

          .navbar-info h1 {
            font-size: 15px;
          }

          .navbar-info p {
            font-size: 11px;
          }
        }
      `}),P.jsx(`nav`,{className:`main-navbar`,children:P.jsxs(`div`,{className:`navbar-content`,children:[P.jsx(`div`,{className:`navbar-logo`,children:P.jsx(`img`,{src:pi,alt:`شعار الاتحاد`,loading:`eager`,decoding:`sync`,fetchPriority:`high`})}),P.jsxs(`div`,{className:`navbar-info`,children:[P.jsx(`h1`,{children:`الاتحاد الوطني للقيادات الشبابية`}),P.jsx(`p`,{children:`شباب.. قيادة.. مستقبل وطن`})]})]})})]})}function gi(){return P.jsxs(P.Fragment,{children:[P.jsx(`style`,{children:`
        .main-footer,
        .main-footer *,
        .main-footer *::before,
        .main-footer *::after {
          box-sizing: border-box;
        }

        /* إظهار الفوتر فورًا */
        .main-footer {
          width: 100%;
          background: linear-gradient(
            120deg,
            #101a38,
            #172b55,
            #101a38
          );
          border-top: 3px solid #d6ad4d;
          padding: 32px 4% 16px;
          direction: rtl;
          font-family: Arial, sans-serif;

          opacity: 1 !important;
          visibility: visible !important;
          animation: none !important;
          transition: none !important;
        }

        /* إلغاء أي ظهور تدريجي للعناصر */
        .main-footer * {
          animation: none !important;
          transition: none !important;
        }

        .main-footer .footer-container {
          width: 100%;
          max-width: 1200px;
          margin: auto;
        }

        .main-footer .footer-content {
          display: grid;
          grid-template-columns: 1.3fr 1fr 1fr;
          align-items: center;
          gap: 20px;
          padding-bottom: 25px;
        }

        /* اللوجو واسم الاتحاد */
        .main-footer .footer-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
        }

        .main-footer .footer-logo {
          display: block;
          width: 48px;
          height: 48px;
          flex-shrink: 0;
          object-fit: contain;
          background: transparent;
          border-radius: 0;
          padding: 0;
          transform: translateY(4px);
          opacity: 1 !important;
          visibility: visible !important;
        }

        .main-footer .footer-brand-text {
          min-width: 0;
        }

        .main-footer .footer-brand-text h2 {
          color: #f3cf72;
          font-size: clamp(14px, 1.7vw, 21px);
          font-weight: 800;
          line-height: 1.5;
          margin: 0 0 5px;
          white-space: nowrap;
        }

        .main-footer .footer-brand-text p {
          color: #ffffff;
          font-size: 13px;
          line-height: 1.7;
          margin: 0;
        }

        /* أقسام الفوتر والفواصل */
        .main-footer .footer-section {
          min-width: 0;
          border-right: 1px solid rgba(255, 255, 255, 0.22);
          padding-right: 18px;
        }

        .main-footer .footer-section h3 {
          color: #f3cf72;
          font-size: 17px;
          font-weight: 800;
          margin: 0 0 10px;
        }

        .main-footer .footer-section p {
          color: #e0e5ef;
          font-size: 14px;
          line-height: 1.9;
          margin: 0;
        }

        /* حقوق النشر */
        .main-footer .footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.2);
          padding-top: 16px;
          text-align: center;
        }

        .main-footer .footer-bottom p {
          color: #d8deeb;
          font-size: 13px;
          line-height: 1.8;
          margin: 0;
        }

        /* التابلت */
        @media (max-width: 900px) {
          .main-footer .footer-content {
            gap: 12px;
            grid-template-columns: 1.3fr 1fr 1fr;
          }

          .main-footer .footer-logo {
            width: 43px;
            height: 43px;
          }

          .main-footer .footer-brand {
            gap: 7px;
          }

          .main-footer .footer-brand-text h2 {
            font-size: clamp(12px, 1.8vw, 17px);
          }

          .main-footer .footer-brand-text p,
          .main-footer .footer-section p {
            font-size: 12px;
          }

          .main-footer .footer-section {
            padding-right: 12px;
          }

          .main-footer .footer-section h3 {
            font-size: 15px;
          }
        }

        /* الموبايل */
        @media (max-width: 600px) {
          .main-footer {
            padding: 24px 3% 14px;
          }

          .main-footer .footer-content {
            grid-template-columns: 1.32fr 1fr 1fr;
            align-items: start;
            gap: 7px;
            padding-bottom: 20px;
          }

          .main-footer .footer-brand {
            gap: 5px;
            align-items: flex-start;
          }

          .main-footer .footer-logo {
            width: 24px;
            height: 24px;
            margin-top: 2px;
            transform: none;
          }

          .main-footer .footer-brand-text h2 {
            font-size: clamp(12.5px, 3.3vw, 16px);
            line-height: 1.4;
            white-space: nowrap;
            margin-bottom: 4px;
          }

          .main-footer .footer-brand-text p {
            font-size: 11.5px;
            line-height: 1.55;
          }

          .main-footer .footer-section {
            padding-right: 7px;
            text-align: center;
          }

          .main-footer .footer-section h3 {
            font-size: 13.5px;
            margin-bottom: 6px;
            text-align: center;
          }

          .main-footer .footer-section p {
            font-size: 11.5px;
            line-height: 1.65;
            text-align: center;
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 3;
            overflow: hidden;
          }

          .main-footer .footer-bottom {
            padding-top: 12px;
          }

          .main-footer .footer-bottom p {
            font-size: 12.5px;
          }
        }

        /* الشاشات الصغيرة جدًا */
        @media (max-width: 360px) {
          .main-footer .footer-content {
            gap: 5px;
          }

          .main-footer .footer-logo {
            width: 21px;
            height: 21px;
            margin-top: 2px;
            transform: none;
          }

          .main-footer .footer-brand {
            gap: 4px;
          }

          .main-footer .footer-brand-text h2 {
            font-size: 11.5px;
          }

          .main-footer .footer-brand-text p {
            font-size: 10.5px;
          }

          .main-footer .footer-section {
            padding-right: 5px;
          }

          .main-footer .footer-section h3 {
            font-size: 12.5px;
          }

          .main-footer .footer-section p {
            font-size: 10.5px;
            line-height: 1.6;
          }
        }
      `}),P.jsx(`footer`,{className:`main-footer`,children:P.jsxs(`div`,{className:`footer-container`,children:[P.jsxs(`div`,{className:`footer-content`,children:[P.jsxs(`div`,{className:`footer-brand`,children:[P.jsx(`img`,{src:pi,alt:`شعار الاتحاد`,className:`footer-logo`,loading:`eager`,decoding:`sync`}),P.jsxs(`div`,{className:`footer-brand-text`,children:[P.jsx(`h2`,{children:`معًا نحو مستقبل أفضل`}),P.jsx(`p`,{children:`الاتحاد الوطني للقيادات الشبابية`})]})]}),P.jsxs(`div`,{className:`footer-section`,children:[P.jsx(`h3`,{children:`عن المنصة`}),P.jsx(`p`,{children:`منصة لإنشاء وتصميم ومشاركة الدعوات الرسمية.`})]}),P.jsxs(`div`,{className:`footer-section`,children:[P.jsx(`h3`,{children:`رسالتنا`}),P.jsx(`p`,{children:`دعم الشباب وتشجيع المبادرات والمشاركة المجتمعية.`})]})]}),P.jsx(`div`,{className:`footer-bottom`,children:P.jsx(`p`,{children:`© 2026 جميع الحقوق محفوظة`})})]})})]})}var _i=e=>(e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join(`-`).toLowerCase();function vi(e,t,n=[]){if(t==null)throw Error(`[lucide]: iconNode is required when icon name is used`);return{name:_i(e),size:24,node:t,...n.length>0?{aliases:n}:{}}}var yi=e=>{let t=``,n=!1;for(let r of e)r===`-`||r===`_`||r<=` `?n=t.length>0:(t.length===0?t+=r.toLowerCase():t+=n?r.toUpperCase():r,n=!1);return t},bi=e=>{let t=yi(e);return t.charAt(0).toUpperCase()+t.slice(1)},xi=(...e)=>{let t=new Set;for(let n of e)if(typeof n==`string`)for(let e of n.split(/\s+/))e&&t.add(e);return[...t].join(` `)},Si={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`};function Ci(e){return e!=null}function wi(e,t={}){let n=t.attributeNames??{},r=e=>n[e]??e,i=e.size??e.width??Si.width,a=e.size??e.height??Si.height,o=e.aliases?.filter(e=>typeof e==`string`&&e.trim()!==``).map(e=>`lucide-${e}`)??[],s=[...e.name?[`lucide-${e.name}`]:[],...o],c=t.className?.split(` `).filter(Boolean)??[],l=t.includeDefaultClasses===!1?xi(...c):xi(`lucide`,...s,...c),u=t.strokeWidth??Si[`stroke-width`];if(t.absoluteStrokeWidth){let n=Number(u)*Number(e.size??e.width??Si.width)/Number(t.size??t.width??Si.width);Number.isFinite(n)&&(u=n)}return[`svg`,{...Object.entries(Si).reduce((e,[t,n])=>(e[r(t)]=n,e),{}),...`color`in t&&t.color&&{[r(`stroke`)]:t.color},...`size`in t&&Ci(t.size)&&{[r(`width`)]:t.size,[r(`height`)]:t.size},...`width`in t&&Ci(t.width)&&{[r(`width`)]:t.width},...`height`in t&&Ci(t.height)&&{[r(`height`)]:t.height},[r(`stroke-width`)]:u,...l&&{[r(`class`)]:l},[r(`viewBox`)]:`0 0 ${i} ${a}`,...t.hasA11yProp===!1?{[r(`aria-hidden`)]:`true`}:{},...`attributes`in t&&t.attributes},e.node.map(e=>{let[n,i,a]=e,o=t.nonScalingStroke?{[r(`vector-effect`)]:`non-scaling-stroke`,...i}:i;return a?[n,o,a]:[n,o]})]}function Ti(e,t={}){return wi(e,{...t,attributeNames:{...t.attributeNames,class:`className`,"stroke-width":`strokeWidth`,"stroke-linecap":`strokeLinecap`,"stroke-linejoin":`strokeLinejoin`,"vector-effect":`vectorEffect`}})}var Ei=e=>{if(typeof e!=`object`||!e)return!1;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith(`aria-`)||t===`role`||t===`title`)&&e[t]!=null)return!0;return!1},ea=_.createContext({}),ta=()=>_.useContext(ea),na=_.forwardRef(({color:e,size:t,width:n,height:r,strokeWidth:i,absoluteStrokeWidth:a,nonScalingStroke:o,className:s=``,children:c,iconNode:l=[],icon:u={node:l,aliases:[],size:24},...d},f)=>{let{size:p=24,strokeWidth:m=2,absoluteStrokeWidth:h=!1,nonScalingStroke:g=!1,color:v=`currentColor`,className:y=``}=ta()??{},b=!!c||Ei(d),[x,S,C=[]]=Ti(u,{color:e??v,width:n??t??p,height:r??t??p,strokeWidth:i??m,absoluteStrokeWidth:a??h,nonScalingStroke:o??g,className:xi(y,s),hasA11yProp:b,attributes:d});return _.createElement(x,{ref:f,...S},[...C.map(([e,t])=>_.createElement(e,t)),...Array.isArray(c)?c:[c]])});function F(e,t=[],n=[]){let r=typeof e==`string`?vi(e,t,n):e,i=_.forwardRef(({className:e,...t},n)=>_.createElement(na,{ref:n,icon:r,className:e,...t}));return r.name&&(i.displayName=bi(r.name)),i}var ra={name:`accessibility`,size:24,node:[[`circle`,{cx:`16`,cy:`4`,r:`1`,key:`1grugj`}],[`path`,{d:`m18 19 1-7-6 1`,key:`r0i19z`}],[`path`,{d:`m5 8 3-3 5.5 3-2.36 3.5`,key:`9ptxx2`}],[`path`,{d:`M4.24 14.5a5 5 0 0 0 6.88 6`,key:`10kmtu`}],[`path`,{d:`M13.76 17.5a5 5 0 0 0-6.88-6`,key:`2qq6rc`}]]};ra.node;var ia=F(ra),aa={name:`arrow-right`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`m12 5 7 7-7 7`,key:`xquz4c`}]]};aa.node;var oa=F(aa),sa={name:`book-open`,size:24,node:[[`path`,{d:`M12 5v16`,key:`1f6ucr`}],[`path`,{d:`M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z`,key:`1fyvmf`}]]};sa.node;var ca=F(sa),la={name:`bot`,size:24,node:[[`path`,{d:`M12 8V4H8`,key:`hb8ula`}],[`rect`,{width:`16`,height:`12`,x:`4`,y:`8`,rx:`2`,key:`enze0r`}],[`path`,{d:`M2 14h2`,key:`vft8re`}],[`path`,{d:`M20 14h2`,key:`4cs60a`}],[`path`,{d:`M15 13v2`,key:`1xurst`}],[`path`,{d:`M9 13v2`,key:`rq6x2g`}]]};la.node;var ua=F(la),da={name:`brain-circuit`,size:24,node:[[`path`,{d:`M12 13h4`,key:`1ku699`}],[`path`,{d:`M12 18h6a2 2 0 012 2v1`,key:`6s3bw4`}],[`path`,{d:`M12 8h8`,key:`1lhi5i`}],[`path`,{d:`M12 9a4.17 4.17 0 01-3 4`,key:`13l7kh`}],[`path`,{d:`M16 8V5a2 2 0 012-2`,key:`gais5y`}],[`path`,{d:`M6 18a4 4 0 01-2-7.465`,key:`1y2m15`}],[`path`,{d:`M6.004 5.125a4 4 0 00-2.526 5.77`,key:`3cw1ss`}],[`path`,{d:`M6.294 6.294A3 3 0 1112 5v13a4 4 0 11-7.967-.518`,key:`m2z1wm`}],[`circle`,{cx:`16`,cy:`13`,r:`0.5`,fill:`currentColor`,key:`9zzywh`}],[`circle`,{cx:`18`,cy:`3`,r:`0.5`,fill:`currentColor`,key:`i2xui6`}],[`circle`,{cx:`20`,cy:`21`,r:`0.5`,fill:`currentColor`,key:`1dobdp`}],[`circle`,{cx:`20`,cy:`8`,r:`0.5`,fill:`currentColor`,key:`r9nqlq`}]]};da.node;var fa=F(da),pa={name:`building-complex`,size:24,node:[[`path`,{d:`M10 12h4`,key:`a56b0p`}],[`path`,{d:`M10 8h4`,key:`1sr2af`}],[`path`,{d:`M14 21v-3a2 2 0 0 0-4 0v3`,key:`1rgiei`}],[`path`,{d:`M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2`,key:`secmi2`}],[`path`,{d:`M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16`,key:`16ra0t`}]],aliases:[`building-2`]};pa.node;var ma=F(pa),ha={name:`calendar-days`,size:24,node:[[`path`,{d:`M8 2v3`,key:`1ioesn`}],[`path`,{d:`M16 2v3`,key:`otl347`}],[`rect`,{x:`3`,y:`3`,width:`18`,height:`18`,rx:`2`,key:`h1oib`}],[`path`,{d:`M3 9h18`,key:`1pudct`}],[`path`,{d:`M8 13h.01`,key:`1sbv64`}],[`path`,{d:`M12 13h.01`,key:`y0uutt`}],[`path`,{d:`M16 13h.01`,key:`wip0gl`}],[`path`,{d:`M8 17h.01`,key:`p3bg7i`}],[`path`,{d:`M12 17h.01`,key:`p32p05`}],[`path`,{d:`M16 17h.01`,key:`ql8jdd`}]]};ha.node;var ga=F(ha),_a={name:`camera`,size:24,node:[[`path`,{d:`M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z`,key:`18u6gg`}],[`circle`,{cx:`12`,cy:`13`,r:`3`,key:`1vg3eu`}]]};_a.node;var va=F(_a),ya={name:`chevron-down`,size:24,node:[[`path`,{d:`m6 9 6 6 6-6`,key:`qrunsl`}]]};ya.node;var ba=F(ya),xa={name:`chevron-left`,size:24,node:[[`path`,{d:`m15 18-6-6 6-6`,key:`1wnfg3`}]]};xa.node;var Sa=F(xa),I={name:`clipboard-list`,size:24,node:[[`rect`,{width:`8`,height:`4`,x:`8`,y:`2`,rx:`1`,ry:`1`,key:`tgr4d6`}],[`path`,{d:`M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2`,key:`116196`}],[`path`,{d:`M12 11h4`,key:`1jrz19`}],[`path`,{d:`M12 16h4`,key:`n85exb`}],[`path`,{d:`M8 11h.01`,key:`1dfujw`}],[`path`,{d:`M8 16h.01`,key:`18s6g9`}]]};I.node;var Ca=F(I),wa={name:`coins`,size:24,node:[[`path`,{d:`M13.744 17.736a6 6 0 1 1-7.48-7.48`,key:`bq4yh3`}],[`path`,{d:`M15 6h1v4`,key:`11y1tn`}],[`path`,{d:`m6.134 14.768.866-.5 2 3.464`,key:`17snzx`}],[`circle`,{cx:`16`,cy:`8`,r:`6`,key:`14bfc9`}]]};wa.node;var Ta=F(wa),Ea={name:`cpu`,size:24,node:[[`path`,{d:`M12 20v2`,key:`1lh1kg`}],[`path`,{d:`M12 2v2`,key:`tus03m`}],[`path`,{d:`M17 20v2`,key:`1rnc9c`}],[`path`,{d:`M17 2v2`,key:`11trls`}],[`path`,{d:`M2 12h2`,key:`1t8f8n`}],[`path`,{d:`M2 17h2`,key:`7oei6x`}],[`path`,{d:`M2 7h2`,key:`asdhe0`}],[`path`,{d:`M20 12h2`,key:`1q8mjw`}],[`path`,{d:`M20 17h2`,key:`1fpfkl`}],[`path`,{d:`M20 7h2`,key:`1o8tra`}],[`path`,{d:`M7 20v2`,key:`4gnj0m`}],[`path`,{d:`M7 2v2`,key:`1i4yhu`}],[`rect`,{x:`4`,y:`4`,width:`16`,height:`16`,rx:`2`,key:`1vbyd7`}],[`rect`,{x:`8`,y:`8`,width:`8`,height:`8`,rx:`1`,key:`z9xiuo`}]]};Ea.node;var eo=F(Ea),to={name:`download`,size:24,node:[[`path`,{d:`M12 15V3`,key:`m9g1x1`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}],[`path`,{d:`m7 10 5 5 5-5`,key:`brsn70`}]]};to.node;var no=F(to),ro={name:`earth`,size:24,node:[[`path`,{d:`M21.54 15H17a2 2 0 0 0-2 2v4.54`,key:`1djwo0`}],[`path`,{d:`M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17`,key:`1tzkfa`}],[`path`,{d:`M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05`,key:`14pb5j`}],[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}]],aliases:[`globe-2`]};ro.node;var io=F(ro),ao={name:`graduation-cap`,size:24,node:[[`path`,{d:`M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z`,key:`j76jl0`}],[`path`,{d:`M22 10v6`,key:`1lu8f3`}],[`path`,{d:`M6 12.5V16a6 3 0 0 0 12 0v-3.5`,key:`1r8lef`}]]};ao.node;var oo=F(ao),so={name:`handshake`,size:24,node:[[`path`,{d:`m11 17 2 2a1 1 0 1 0 3-3`,key:`efffak`}],[`path`,{d:`m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4`,key:`9pr0kb`}],[`path`,{d:`m21 3 1 11h-2`,key:`1tisrp`}],[`path`,{d:`M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3`,key:`1uvwmv`}],[`path`,{d:`M3 4h8`,key:`1ep09j`}]]};so.node;var co=F(so),L={name:`heart-handshake`,size:24,node:[[`path`,{d:`M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762`,key:`17lmqv`}]]};L.node;var lo=F(L),uo={name:`house`,size:24,node:[[`path`,{d:`M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8`,key:`5wwlr5`}],[`path`,{d:`M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`,key:`r6nss1`}]],aliases:[`home`]};uo.node;var fo=F(uo),po={name:`image-plus`,size:24,node:[[`path`,{d:`M16 5h6`,key:`1vod17`}],[`path`,{d:`M19 2v6`,key:`4bpg5p`}],[`path`,{d:`M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5`,key:`1ue2ih`}],[`path`,{d:`m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21`,key:`1xmnt7`}],[`circle`,{cx:`9`,cy:`9`,r:`2`,key:`af1f0g`}]]};po.node;var mo=F(po),ho={name:`landmark`,size:24,node:[[`path`,{d:`M10 18v-7`,key:`wt116b`}],[`path`,{d:`M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z`,key:`yxxwt6`}],[`path`,{d:`M14 18v-7`,key:`vav6t3`}],[`path`,{d:`M18 18v-7`,key:`aexdmj`}],[`path`,{d:`M3 22h18`,key:`8prr45`}],[`path`,{d:`M6 18v-7`,key:`1ivflk`}]]};ho.node;var go=F(ho),_o={name:`lightbulb`,size:24,node:[[`path`,{d:`M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5`,key:`1gvzjb`}],[`path`,{d:`M9 18h6`,key:`x1upvd`}],[`path`,{d:`M10 22h4`,key:`ceow96`}]]};_o.node;var vo=F(_o),yo={name:`map-pin`,size:24,node:[[`path`,{d:`M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0`,key:`1r0f0z`}],[`circle`,{cx:`12`,cy:`10`,r:`3`,key:`ilqhr7`}]]};yo.node;var bo=F(yo),xo={name:`megaphone`,size:24,node:[[`path`,{d:`M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z`,key:`q8bfy3`}],[`path`,{d:`M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14`,key:`1853fq`}],[`path`,{d:`M8 6v8`,key:`15ugcq`}]]};xo.node;var So=F(xo),Co={name:`mic`,size:24,node:[[`path`,{d:`M12 19v3`,key:`npa21l`}],[`path`,{d:`M19 10v2a7 7 0 0 1-14 0v-2`,key:`1vc78b`}],[`rect`,{x:`9`,y:`2`,width:`6`,height:`13`,rx:`3`,key:`s6n7sd`}]]};Co.node;var wo=F(Co),To={name:`network`,size:24,node:[[`rect`,{x:`16`,y:`16`,width:`6`,height:`6`,rx:`1`,key:`4q2zg0`}],[`rect`,{x:`2`,y:`16`,width:`6`,height:`6`,rx:`1`,key:`8cvhb9`}],[`rect`,{x:`9`,y:`2`,width:`6`,height:`6`,rx:`1`,key:`1egb70`}],[`path`,{d:`M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3`,key:`1jsf9p`}],[`path`,{d:`M12 12V8`,key:`2874zd`}]]};To.node;var Eo=F(To),es={name:`puzzle`,size:24,node:[[`path`,{d:`M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z`,key:`w46dr5`}]]};es.node;var ts=F(es),ns={name:`scale`,size:24,node:[[`path`,{d:`M12 3v18`,key:`108xh3`}],[`path`,{d:`m19 8 3 8a5 5 0 0 1-6 0zV7`,key:`zcdpyk`}],[`path`,{d:`M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1`,key:`1yorad`}],[`path`,{d:`m5 8 3 8a5 5 0 0 1-6 0zV7`,key:`eua70x`}],[`path`,{d:`M7 21h10`,key:`1b0cd5`}]]};ns.node;var rs=F(ns),is={name:`search`,size:24,node:[[`path`,{d:`m21 21-4.34-4.34`,key:`14j7rj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}]]};is.node;var as=F(is),os={name:`share-2`,size:24,node:[[`circle`,{cx:`18`,cy:`5`,r:`3`,key:`gq8acd`}],[`circle`,{cx:`6`,cy:`12`,r:`3`,key:`w7nqdw`}],[`circle`,{cx:`18`,cy:`19`,r:`3`,key:`1xt0gg`}],[`line`,{x1:`8.59`,x2:`15.42`,y1:`13.51`,y2:`17.49`,key:`47mynk`}],[`line`,{x1:`15.41`,x2:`8.59`,y1:`6.51`,y2:`10.49`,key:`1n3mei`}]]};os.node;var ss=F(os),cs={name:`shield-check`,size:24,node:[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}],[`path`,{d:`m9 12 2 2 4-4`,key:`dzmm74`}]]};cs.node;var ls=F(cs),us={name:`sliders-horizontal`,size:24,node:[[`path`,{d:`M10 5H3`,key:`1qgfaw`}],[`path`,{d:`M12 19H3`,key:`yhmn1j`}],[`path`,{d:`M14 3v4`,key:`1sua03`}],[`path`,{d:`M16 17v4`,key:`1q0r14`}],[`path`,{d:`M21 12h-9`,key:`1o4lsq`}],[`path`,{d:`M21 19h-5`,key:`1rlt1p`}],[`path`,{d:`M21 5h-7`,key:`1oszz2`}],[`path`,{d:`M8 10v4`,key:`tgpxqk`}],[`path`,{d:`M8 12H3`,key:`a7s4jb`}]]};us.node;var ds=F(us),fs={name:`sparkles`,size:24,node:[[`path`,{d:`M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z`,key:`1s2grr`}],[`path`,{d:`M20 2v4`,key:`1rf3ol`}],[`path`,{d:`M22 4h-4`,key:`gwowj6`}],[`circle`,{cx:`4`,cy:`20`,r:`2`,key:`6kqj1y`}]],aliases:[`stars`]};fs.node;var ps=F(fs),ms={name:`sprout`,size:24,node:[[`path`,{d:`M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3`,key:`139s4v`}],[`path`,{d:`M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4`,key:`1dlkgp`}],[`path`,{d:`M5 21h14`,key:`11awu3`}]]};ms.node;var hs=F(ms),gs={name:`star`,size:24,node:[[`path`,{d:`M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z`,key:`r04s7s`}]]};gs.node;var _s=F(gs),vs={name:`trending-up`,size:24,node:[[`path`,{d:`M16 7h6v6`,key:`box55l`}],[`path`,{d:`m22 7-8.5 8.5-5-5L2 17`,key:`1t1m79`}]]};vs.node;var ys=F(vs),bs={name:`user-round`,size:24,node:[[`circle`,{cx:`12`,cy:`8`,r:`5`,key:`1hypcn`}],[`path`,{d:`M20 21a8 8 0 0 0-16 0`,key:`rfgkzh`}]],aliases:[`user-2`]};bs.node;var xs=F(bs),Ss={name:`users-round`,size:24,node:[[`path`,{d:`M18 21a8 8 0 0 0-16 0`,key:`3ypg7q`}],[`circle`,{cx:`10`,cy:`8`,r:`5`,key:`o932ke`}],[`path`,{d:`M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3`,key:`10s06x`}]],aliases:[`users-2`]};Ss.node;var Cs=F(Ss),ws={name:`users`,size:24,node:[[`path`,{d:`M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2`,key:`1yyitq`}],[`path`,{d:`M16 3.128a4 4 0 0 1 0 7.744`,key:`16gr8j`}],[`path`,{d:`M22 21v-2a4 4 0 0 0-3-3.87`,key:`kshegd`}],[`circle`,{cx:`9`,cy:`7`,r:`4`,key:`nufk8`}]]};ws.node;var Ts=F(ws),Es={name:`x`,size:24,node:[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]};Es.node;var ec=F(Es),tc=c(o(((e,t,n)=>{var r;(function(n,i){typeof e==`object`&&t!==void 0?t.exports=i():typeof r==`function`&&r.amd?r(i):(n=typeof globalThis<`u`?globalThis:n||self,n.html2canvas=i())})(n,(function(){var e=function(t,n){return e=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t}||function(e,t){for(var n in t)Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n])},e(t,n)};function t(t,n){if(typeof n!=`function`&&n!==null)throw TypeError(`Class extends value `+String(n)+` is not a constructor or null`);e(t,n);function r(){this.constructor=t}t.prototype=n===null?Object.create(n):(r.prototype=n.prototype,new r)}var n=function(){return(n=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++)for(var i in t=arguments[n])Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i]);return e}).apply(this,arguments)};function r(e,t,n,r){return new(n||=Promise)(function(i,a){function o(e){try{c(r.next(e))}catch(e){a(e)}}function s(e){try{c(r.throw(e))}catch(e){a(e)}}function c(e){e.done?i(e.value):function(e){return e instanceof n?e:new n(function(t){t(e)})}(e.value).then(o,s)}c((r=r.apply(e,t||[])).next())})}function i(e,t){var n={label:0,sent:function(){if(a[0]&1)throw a[1];return a[1]},trys:[],ops:[]},r,i,a,o={next:s(0),throw:s(1),return:s(2)};return typeof Symbol==`function`&&(o[Symbol.iterator]=function(){return this}),o;function s(e){return function(t){return c([e,t])}}function c(o){if(r)throw TypeError(`Generator is already executing.`);for(;n;)try{if(r=1,i&&(a=o[0]&2?i.return:o[0]?i.throw||((a=i.return)&&a.call(i),0):i.next)&&!(a=a.call(i,o[1])).done)return a;switch(i=0,a&&(o=[o[0]&2,a.value]),o[0]){case 0:case 1:a=o;break;case 4:return n.label++,{value:o[1],done:!1};case 5:n.label++,i=o[1],o=[0];continue;case 7:o=n.ops.pop(),n.trys.pop();continue;default:if(a=n.trys,!(a=a.length>0&&a[a.length-1])&&(o[0]===6||o[0]===2)){n=0;continue}if(o[0]===3&&(!a||o[1]>a[0]&&o[1]<a[3])){n.label=o[1];break}if(o[0]===6&&n.label<a[1]){n.label=a[1],a=o;break}if(a&&n.label<a[2]){n.label=a[2],n.ops.push(o);break}a[2]&&n.ops.pop(),n.trys.pop();continue}o=t.call(e,n)}catch(e){o=[6,e],i=0}finally{r=a=0}if(o[0]&5)throw o[1];return{value:o[0]?o[1]:void 0,done:!0}}}function a(e,t,n){if(n||arguments.length===2)for(var r=0,i=t.length,a;r<i;r++)(a||!(r in t))&&(a||=Array.prototype.slice.call(t,0,r),a[r]=t[r]);return e.concat(a||t)}for(var o=function(){function e(e,t,n,r){this.left=e,this.top=t,this.width=n,this.height=r}return e.prototype.add=function(t,n,r,i){return new e(this.left+t,this.top+n,this.width+r,this.height+i)},e.fromClientRect=function(t,n){return new e(n.left+t.windowBounds.left,n.top+t.windowBounds.top,n.width,n.height)},e.fromDOMRectList=function(t,n){var r=Array.from(n).find(function(e){return e.width!==0});return r?new e(r.left+t.windowBounds.left,r.top+t.windowBounds.top,r.width,r.height):e.EMPTY},e.EMPTY=new e(0,0,0,0),e}(),s=function(e,t){return o.fromClientRect(e,t.getBoundingClientRect())},c=function(e){var t=e.body,n=e.documentElement;if(!t||!n)throw Error(`Unable to get document size`);return new o(0,0,Math.max(Math.max(t.scrollWidth,n.scrollWidth),Math.max(t.offsetWidth,n.offsetWidth),Math.max(t.clientWidth,n.clientWidth)),Math.max(Math.max(t.scrollHeight,n.scrollHeight),Math.max(t.offsetHeight,n.offsetHeight),Math.max(t.clientHeight,n.clientHeight)))},l=function(e){for(var t=[],n=0,r=e.length;n<r;){var i=e.charCodeAt(n++);if(i>=55296&&i<=56319&&n<r){var a=e.charCodeAt(n++);(a&64512)==56320?t.push(((i&1023)<<10)+(a&1023)+65536):(t.push(i),n--)}else t.push(i)}return t},u=function(){var e=[...arguments];if(String.fromCodePoint)return String.fromCodePoint.apply(String,e);var t=e.length;if(!t)return``;for(var n=[],r=-1,i=``;++r<t;){var a=e[r];a<=65535?n.push(a):(a-=65536,n.push((a>>10)+55296,a%1024+56320)),(r+1===t||n.length>16384)&&(i+=String.fromCharCode.apply(String,n),n.length=0)}return i},d=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/`,f=typeof Uint8Array>`u`?[]:new Uint8Array(256),p=0;p<d.length;p++)f[d.charCodeAt(p)]=p;for(var m=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/`,h=typeof Uint8Array>`u`?[]:new Uint8Array(256),g=0;g<m.length;g++)h[m.charCodeAt(g)]=g;for(var _=function(e){var t=e.length*.75,n=e.length,r,i=0,a,o,s,c;e[e.length-1]===`=`&&(t--,e[e.length-2]===`=`&&t--);var l=typeof ArrayBuffer<`u`&&typeof Uint8Array<`u`&&Uint8Array.prototype.slice!==void 0?new ArrayBuffer(t):Array(t),u=Array.isArray(l)?l:new Uint8Array(l);for(r=0;r<n;r+=4)a=h[e.charCodeAt(r)],o=h[e.charCodeAt(r+1)],s=h[e.charCodeAt(r+2)],c=h[e.charCodeAt(r+3)],u[i++]=a<<2|o>>4,u[i++]=(o&15)<<4|s>>2,u[i++]=(s&3)<<6|c&63;return l},v=function(e){for(var t=e.length,n=[],r=0;r<t;r+=2)n.push(e[r+1]<<8|e[r]);return n},y=function(e){for(var t=e.length,n=[],r=0;r<t;r+=4)n.push(e[r+3]<<24|e[r+2]<<16|e[r+1]<<8|e[r]);return n},b=5,x=11,S=2,C=x-b,w=65536>>b,T=(1<<b)-1,E=w+(1024>>b)+32,ee=65536>>x,D=(1<<C)-1,O=function(e,t,n){return e.slice?e.slice(t,n):new Uint16Array(Array.prototype.slice.call(e,t,n))},te=function(e,t,n){return e.slice?e.slice(t,n):new Uint32Array(Array.prototype.slice.call(e,t,n))},ne=function(e,t){var n=_(e),r=Array.isArray(n)?y(n):new Uint32Array(n),i=Array.isArray(n)?v(n):new Uint16Array(n),a=O(i,12,r[4]/2),o=r[5]===2?O(i,(24+r[4])/2):te(r,Math.ceil((24+r[4])/4));return new re(r[0],r[1],r[2],r[3],a,o)},re=function(){function e(e,t,n,r,i,a){this.initialValue=e,this.errorValue=t,this.highStart=n,this.highValueIndex=r,this.index=i,this.data=a}return e.prototype.get=function(e){var t;if(e>=0){if(e<55296||e>56319&&e<=65535)return t=this.index[e>>b],t=(t<<S)+(e&T),this.data[t];if(e<=65535)return t=this.index[w+(e-55296>>b)],t=(t<<S)+(e&T),this.data[t];if(e<this.highStart)return t=E-ee+(e>>x),t=this.index[t],t+=e>>b&D,t=this.index[t],t=(t<<S)+(e&T),this.data[t];if(e<=1114111)return this.data[this.highValueIndex]}return this.errorValue},e}(),ie=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/`,ae=typeof Uint8Array>`u`?[]:new Uint8Array(256),oe=0;oe<ie.length;oe++)ae[ie.charCodeAt(oe)]=oe;var se=50,ce=2,le=3,ue=4,de=7,fe=8,pe=9,me=10,he=11,ge=12,_e=13,ve=14,ye=15,be=16,k=17,A=18,xe=19,Se=20,Ce=21,we=22,Te=23,j=24,Ee=25,et=26,tt=27,nt=28,rt=29,it=30,at=31,ot=32,st=33,ct=34,lt=35,ut=36,dt=37,ft=38,pt=39,mt=40,ht=41,gt=42,_t=43,vt=[9001,65288],yt=`!`,bt=`×`,xt=`÷`,St=ne(`KwAAAAAAAAAACA4AUD0AADAgAAACAAAAAAAIABAAGABAAEgAUABYAGAAaABgAGgAYgBqAF8AZwBgAGgAcQB5AHUAfQCFAI0AlQCdAKIAqgCyALoAYABoAGAAaABgAGgAwgDKAGAAaADGAM4A0wDbAOEA6QDxAPkAAQEJAQ8BFwF1AH0AHAEkASwBNAE6AUIBQQFJAVEBWQFhAWgBcAF4ATAAgAGGAY4BlQGXAZ8BpwGvAbUBvQHFAc0B0wHbAeMB6wHxAfkBAQIJAvEBEQIZAiECKQIxAjgCQAJGAk4CVgJeAmQCbAJ0AnwCgQKJApECmQKgAqgCsAK4ArwCxAIwAMwC0wLbAjAA4wLrAvMC+AIAAwcDDwMwABcDHQMlAy0DNQN1AD0DQQNJA0kDSQNRA1EDVwNZA1kDdQB1AGEDdQBpA20DdQN1AHsDdQCBA4kDkQN1AHUAmQOhA3UAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AKYDrgN1AHUAtgO+A8YDzgPWAxcD3gPjA+sD8wN1AHUA+wMDBAkEdQANBBUEHQQlBCoEFwMyBDgEYABABBcDSARQBFgEYARoBDAAcAQzAXgEgASIBJAEdQCXBHUAnwSnBK4EtgS6BMIEyAR1AHUAdQB1AHUAdQCVANAEYABgAGAAYABgAGAAYABgANgEYADcBOQEYADsBPQE/AQEBQwFFAUcBSQFLAU0BWQEPAVEBUsFUwVbBWAAYgVgAGoFcgV6BYIFigWRBWAAmQWfBaYFYABgAGAAYABgAKoFYACxBbAFuQW6BcEFwQXHBcEFwQXPBdMF2wXjBeoF8gX6BQIGCgYSBhoGIgYqBjIGOgZgAD4GRgZMBmAAUwZaBmAAYABgAGAAYABgAGAAYABgAGAAYABgAGIGYABpBnAGYABgAGAAYABgAGAAYABgAGAAYAB4Bn8GhQZgAGAAYAB1AHcDFQSLBmAAYABgAJMGdQA9A3UAmwajBqsGqwaVALMGuwbDBjAAywbSBtIG1QbSBtIG0gbSBtIG0gbdBuMG6wbzBvsGAwcLBxMHAwcbByMHJwcsBywHMQcsB9IGOAdAB0gHTgfSBkgHVgfSBtIG0gbSBtIG0gbSBtIG0gbSBiwHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAdgAGAALAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAdbB2MHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsB2kH0gZwB64EdQB1AHUAdQB1AHUAdQB1AHUHfQdgAIUHjQd1AHUAlQedB2AAYAClB6sHYACzB7YHvgfGB3UAzgfWBzMB3gfmB1EB7gf1B/0HlQENAQUIDQh1ABUIHQglCBcDLQg1CD0IRQhNCEEDUwh1AHUAdQBbCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIcAh3CHoIMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwAIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIgggwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAALAcsBywHLAcsBywHLAcsBywHLAcsB4oILAcsB44I0gaWCJ4Ipgh1AHUAqgiyCHUAdQB1AHUAdQB1AHUAdQB1AHUAtwh8AXUAvwh1AMUIyQjRCNkI4AjoCHUAdQB1AO4I9gj+CAYJDgkTCS0HGwkjCYIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiAAIAAAAFAAYABgAGIAXwBgAHEAdQBFAJUAogCyAKAAYABgAEIA4ABGANMA4QDxAMEBDwE1AFwBLAE6AQEBUQF4QkhCmEKoQrhCgAHIQsAB0MLAAcABwAHAAeDC6ABoAHDCwMMAAcABwAHAAdDDGMMAAcAB6MM4wwjDWMNow3jDaABoAGgAaABoAGgAaABoAGgAaABoAGgAaABoAGgAaABoAGgAaABoAEjDqABWw6bDqABpg6gAaABoAHcDvwOPA+gAaABfA/8DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DpcPAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcAB9cPKwkyCToJMAB1AHUAdQBCCUoJTQl1AFUJXAljCWcJawkwADAAMAAwAHMJdQB2CX4JdQCECYoJjgmWCXUAngkwAGAAYABxAHUApgn3A64JtAl1ALkJdQDACTAAMAAwADAAdQB1AHUAdQB1AHUAdQB1AHUAowYNBMUIMAAwADAAMADICcsJ0wnZCRUE4QkwAOkJ8An4CTAAMAB1AAAKvwh1AAgKDwoXCh8KdQAwACcKLgp1ADYKqAmICT4KRgowADAAdQB1AE4KMAB1AFYKdQBeCnUAZQowADAAMAAwADAAMAAwADAAMAAVBHUAbQowADAAdQC5CXUKMAAwAHwBxAijBogEMgF9CoQKiASMCpQKmgqIBKIKqgquCogEDQG2Cr4KxgrLCjAAMADTCtsKCgHjCusK8Qr5CgELMAAwADAAMAB1AIsECQsRC3UANAEZCzAAMAAwADAAMAB1ACELKQswAHUANAExCzkLdQBBC0kLMABRC1kLMAAwADAAMAAwADAAdQBhCzAAMAAwAGAAYABpC3ELdwt/CzAAMACHC4sLkwubC58Lpwt1AK4Ltgt1APsDMAAwADAAMAAwADAAMAAwAL4LwwvLC9IL1wvdCzAAMADlC+kL8Qv5C/8LSQswADAAMAAwADAAMAAwADAAMAAHDDAAMAAwADAAMAAODBYMHgx1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1ACYMMAAwADAAdQB1AHUALgx1AHUAdQB1AHUAdQA2DDAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwAHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AD4MdQBGDHUAdQB1AHUAdQB1AEkMdQB1AHUAdQB1AFAMMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwAHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQBYDHUAdQB1AF8MMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUA+wMVBGcMMAAwAHwBbwx1AHcMfwyHDI8MMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAYABgAJcMMAAwADAAdQB1AJ8MlQClDDAAMACtDCwHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsB7UMLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AA0EMAC9DDAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAsBywHLAcsBywHLAcsBywHLQcwAMEMyAwsBywHLAcsBywHLAcsBywHLAcsBywHzAwwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwAHUAdQB1ANQM2QzhDDAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMABgAGAAYABgAGAAYABgAOkMYADxDGAA+AwADQYNYABhCWAAYAAODTAAMAAwADAAFg1gAGAAHg37AzAAMAAwADAAYABgACYNYAAsDTQNPA1gAEMNPg1LDWAAYABgAGAAYABgAGAAYABgAGAAUg1aDYsGVglhDV0NcQBnDW0NdQ15DWAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAlQCBDZUAiA2PDZcNMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAnw2nDTAAMAAwADAAMAAwAHUArw23DTAAMAAwADAAMAAwADAAMAAwADAAMAB1AL8NMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAB1AHUAdQB1AHUAdQDHDTAAYABgAM8NMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAA1w11ANwNMAAwAD0B5A0wADAAMAAwADAAMADsDfQN/A0EDgwOFA4wABsOMAAwADAAMAAwADAAMAAwANIG0gbSBtIG0gbSBtIG0gYjDigOwQUuDsEFMw7SBjoO0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIGQg5KDlIOVg7SBtIGXg5lDm0OdQ7SBtIGfQ6EDooOjQ6UDtIGmg6hDtIG0gaoDqwO0ga0DrwO0gZgAGAAYADEDmAAYAAkBtIGzA5gANIOYADaDokO0gbSBt8O5w7SBu8O0gb1DvwO0gZgAGAAxA7SBtIG0gbSBtIGYABgAGAAYAAED2AAsAUMD9IG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIGFA8sBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAccD9IGLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHJA8sBywHLAcsBywHLAccDywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywPLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAc0D9IG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIGLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAccD9IG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIGFA8sBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHPA/SBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gYUD0QPlQCVAJUAMAAwADAAMACVAJUAlQCVAJUAlQCVAEwPMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAA//8EAAQABAAEAAQABAAEAAQABAANAAMAAQABAAIABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQACgATABcAHgAbABoAHgAXABYAEgAeABsAGAAPABgAHABLAEsASwBLAEsASwBLAEsASwBLABgAGAAeAB4AHgATAB4AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQABYAGwASAB4AHgAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAWAA0AEQAeAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAAQABAAEAAQABAAFAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAJABYAGgAbABsAGwAeAB0AHQAeAE8AFwAeAA0AHgAeABoAGwBPAE8ADgBQAB0AHQAdAE8ATwAXAE8ATwBPABYAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAFAAUABQAFAAUABQAFAAUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAeAB4AHgAeAFAATwBAAE8ATwBPAEAATwBQAFAATwBQAB4AHgAeAB4AHgAeAB0AHQAdAB0AHgAdAB4ADgBQAFAAUABQAFAAHgAeAB4AHgAeAB4AHgBQAB4AUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAJAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAkACQAJAAkACQAJAAkABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAeAB4AHgAeAFAAHgAeAB4AKwArAFAAUABQAFAAGABQACsAKwArACsAHgAeAFAAHgBQAFAAUAArAFAAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQABAAEAAQABAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAUAAeAB4AHgAeAB4AHgBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAYAA0AKwArAB4AHgAbACsABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQADQAEAB4ABAAEAB4ABAAEABMABAArACsAKwArACsAKwArACsAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAKwArACsAKwBWAFYAVgBWAB4AHgArACsAKwArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AGgAaABoAGAAYAB4AHgAEAAQABAAEAAQABAAEAAQABAAEAAQAEwAEACsAEwATAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABABLAEsASwBLAEsASwBLAEsASwBLABoAGQAZAB4AUABQAAQAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQABMAUAAEAAQABAAEAAQABAAEAB4AHgAEAAQABAAEAAQABABQAFAABAAEAB4ABAAEAAQABABQAFAASwBLAEsASwBLAEsASwBLAEsASwBQAFAAUAAeAB4AUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwAeAFAABABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAFAAKwArACsAKwArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQAUABQAB4AHgAYABMAUAArACsABAAbABsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAFAABAAEAAQABAAEAFAABAAEAAQAUAAEAAQABAAEAAQAKwArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAArACsAHgArAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArACsAKwArACsAKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAB4ABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAUAAEAAQABAAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQAFAABAAEAA0ADQBLAEsASwBLAEsASwBLAEsASwBLAB4AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAArAFAAUABQAFAAUABQAFAAUAArACsAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUAArACsAKwBQAFAAUABQACsAKwAEAFAABAAEAAQABAAEAAQABAArACsABAAEACsAKwAEAAQABABQACsAKwArACsAKwArACsAKwAEACsAKwArACsAUABQACsAUABQAFAABAAEACsAKwBLAEsASwBLAEsASwBLAEsASwBLAFAAUAAaABoAUABQAFAAUABQAEwAHgAbAFAAHgAEACsAKwAEAAQABAArAFAAUABQAFAAUABQACsAKwArACsAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQACsAUABQACsAUABQACsAKwAEACsABAAEAAQABAAEACsAKwArACsABAAEACsAKwAEAAQABAArACsAKwAEACsAKwArACsAKwArACsAUABQAFAAUAArAFAAKwArACsAKwArACsAKwBLAEsASwBLAEsASwBLAEsASwBLAAQABABQAFAAUAAEAB4AKwArACsAKwArACsAKwArACsAKwAEAAQABAArAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQACsAUABQAFAAUABQACsAKwAEAFAABAAEAAQABAAEAAQABAAEACsABAAEAAQAKwAEAAQABAArACsAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAABAAEACsAKwBLAEsASwBLAEsASwBLAEsASwBLAB4AGwArACsAKwArACsAKwArAFAABAAEAAQABAAEAAQAKwAEAAQABAArAFAAUABQAFAAUABQAFAAUAArACsAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAArACsABAAEACsAKwAEAAQABAArACsAKwArACsAKwArAAQABAAEACsAKwArACsAUABQACsAUABQAFAABAAEACsAKwBLAEsASwBLAEsASwBLAEsASwBLAB4AUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArAAQAUAArAFAAUABQAFAAUABQACsAKwArAFAAUABQACsAUABQAFAAUAArACsAKwBQAFAAKwBQACsAUABQACsAKwArAFAAUAArACsAKwBQAFAAUAArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArAAQABAAEAAQABAArACsAKwAEAAQABAArAAQABAAEAAQAKwArAFAAKwArACsAKwArACsABAArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAUABQAFAAHgAeAB4AHgAeAB4AGwAeACsAKwArACsAKwAEAAQABAAEAAQAUABQAFAAUABQAFAAUABQACsAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAUAAEAAQABAAEAAQABAAEACsABAAEAAQAKwAEAAQABAAEACsAKwArACsAKwArACsABAAEACsAUABQAFAAKwArACsAKwArAFAAUAAEAAQAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAKwAOAFAAUABQAFAAUABQAFAAHgBQAAQABAAEAA4AUABQAFAAUABQAFAAUABQACsAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAKwArAAQAUAAEAAQABAAEAAQABAAEACsABAAEAAQAKwAEAAQABAAEACsAKwArACsAKwArACsABAAEACsAKwArACsAKwArACsAUAArAFAAUAAEAAQAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwBQAFAAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAFAABAAEAAQABAAEAAQABAArAAQABAAEACsABAAEAAQABABQAB4AKwArACsAKwBQAFAAUAAEAFAAUABQAFAAUABQAFAAUABQAFAABAAEACsAKwBLAEsASwBLAEsASwBLAEsASwBLAFAAUABQAFAAUABQAFAAUABQABoAUABQAFAAUABQAFAAKwAEAAQABAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQACsAUAArACsAUABQAFAAUABQAFAAUAArACsAKwAEACsAKwArACsABAAEAAQABAAEAAQAKwAEACsABAAEAAQABAAEAAQABAAEACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArAAQABAAeACsAKwArACsAKwArACsAKwArACsAKwArAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXAAqAFwAXAAqACoAKgAqACoAKgAqACsAKwArACsAGwBcAFwAXABcAFwAXABcACoAKgAqACoAKgAqACoAKgAeAEsASwBLAEsASwBLAEsASwBLAEsADQANACsAKwArACsAKwBcAFwAKwBcACsAXABcAFwAXABcACsAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACsAXAArAFwAXABcAFwAXABcAFwAXABcAFwAKgBcAFwAKgAqACoAKgAqACoAKgAqACoAXAArACsAXABcAFwAXABcACsAXAArACoAKgAqACoAKgAqACsAKwBLAEsASwBLAEsASwBLAEsASwBLACsAKwBcAFwAXABcAFAADgAOAA4ADgAeAA4ADgAJAA4ADgANAAkAEwATABMAEwATAAkAHgATAB4AHgAeAAQABAAeAB4AHgAeAB4AHgBLAEsASwBLAEsASwBLAEsASwBLAFAAUABQAFAAUABQAFAAUABQAFAADQAEAB4ABAAeAAQAFgARABYAEQAEAAQAUABQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQADQAEAAQABAAEAAQADQAEAAQAUABQAFAAUABQAAQABAAEAAQABAAEAAQABAAEAAQABAArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAArAA0ADQAeAB4AHgAeAB4AHgAEAB4AHgAeAB4AHgAeACsAHgAeAA4ADgANAA4AHgAeAB4AHgAeAAkACQArACsAKwArACsAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgBcAEsASwBLAEsASwBLAEsASwBLAEsADQANAB4AHgAeAB4AXABcAFwAXABcAFwAKgAqACoAKgBcAFwAXABcACoAKgAqAFwAKgAqACoAXABcACoAKgAqACoAKgAqACoAXABcAFwAKgAqACoAKgBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACoAKgAqACoAKgAqACoAKgAqACoAKgAqAFwAKgBLAEsASwBLAEsASwBLAEsASwBLACoAKgAqACoAKgAqAFAAUABQAFAAUABQACsAUAArACsAKwArACsAUAArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgBQAFAAUABQAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAUAArACsAUABQAFAAUABQAFAAUAArAFAAKwBQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAKwArAFAAUABQAFAAUABQAFAAKwBQACsAUABQAFAAUAArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsABAAEAAQAHgANAB4AHgAeAB4AHgAeAB4AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUAArACsADQBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAANAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAWABEAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAA0ADQANAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAAQABAAEACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAANAA0AKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUAArAAQABAArACsAKwArACsAKwArACsAKwArACsAKwBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqAA0ADQAVAFwADQAeAA0AGwBcACoAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwAeAB4AEwATAA0ADQAOAB4AEwATAB4ABAAEAAQACQArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUAAEAAQAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQAUAArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAArACsAKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArACsAHgArACsAKwATABMASwBLAEsASwBLAEsASwBLAEsASwBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXAArACsAXABcAFwAXABcACsAKwArACsAKwArACsAKwArACsAKwBcAFwAXABcAFwAXABcAFwAXABcAFwAXAArACsAKwArAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAXAArACsAKwAqACoAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAArACsAHgAeAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACoAKgAqACoAKgAqACoAKgAqACoAKwAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKwArAAQASwBLAEsASwBLAEsASwBLAEsASwArACsAKwArACsAKwBLAEsASwBLAEsASwBLAEsASwBLACsAKwArACsAKwArACoAKgAqACoAKgAqACoAXAAqACoAKgAqACoAKgArACsABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsABAAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABABQAFAAUABQAFAAUABQACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwANAA0AHgANAA0ADQANAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQABAAEAAQABAAEAAQAHgAeAB4AHgAeAB4AHgAeAB4AKwArACsABAAEAAQAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABABQAFAASwBLAEsASwBLAEsASwBLAEsASwBQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwAeAB4AHgAeAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArAA0ADQANAA0ADQBLAEsASwBLAEsASwBLAEsASwBLACsAKwArAFAAUABQAEsASwBLAEsASwBLAEsASwBLAEsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAA0ADQBQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUAAeAB4AHgAeAB4AHgAeAB4AKwArACsAKwArACsAKwArAAQABAAEAB4ABAAEAAQABAAEAAQABAAEAAQABAAEAAQABABQAFAAUABQAAQAUABQAFAAUABQAFAABABQAFAABAAEAAQAUAArACsAKwArACsABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsABAAEAAQABAAEAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwArAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAKwBQACsAUAArAFAAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACsAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArAB4AHgAeAB4AHgAeAB4AHgBQAB4AHgAeAFAAUABQACsAHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAUABQACsAKwAeAB4AHgAeAB4AHgArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwArAFAAUABQACsAHgAeAB4AHgAeAB4AHgAOAB4AKwANAA0ADQANAA0ADQANAAkADQANAA0ACAAEAAsABAAEAA0ACQANAA0ADAAdAB0AHgAXABcAFgAXABcAFwAWABcAHQAdAB4AHgAUABQAFAANAAEAAQAEAAQABAAEAAQACQAaABoAGgAaABoAGgAaABoAHgAXABcAHQAVABUAHgAeAB4AHgAeAB4AGAAWABEAFQAVABUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ADQAeAA0ADQANAA0AHgANAA0ADQAHAB4AHgAeAB4AKwAEAAQABAAEAAQABAAEAAQABAAEAFAAUAArACsATwBQAFAAUABQAFAAHgAeAB4AFgARAE8AUABPAE8ATwBPAFAAUABQAFAAUAAeAB4AHgAWABEAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArABsAGwAbABsAGwAbABsAGgAbABsAGwAbABsAGwAbABsAGwAbABsAGwAbABsAGgAbABsAGwAbABoAGwAbABoAGwAbABsAGwAbABsAGwAbABsAGwAbABsAGwAbABsAGwAbAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAHgAeAFAAGgAeAB0AHgBQAB4AGgAeAB4AHgAeAB4AHgAeAB4AHgBPAB4AUAAbAB4AHgBQAFAAUABQAFAAHgAeAB4AHQAdAB4AUAAeAFAAHgBQAB4AUABPAFAAUAAeAB4AHgAeAB4AHgAeAFAAUABQAFAAUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAFAAHgBQAFAAUABQAE8ATwBQAFAAUABQAFAATwBQAFAATwBQAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAFAAUABQAFAATwBPAE8ATwBPAE8ATwBPAE8ATwBQAFAAUABQAFAAUABQAFAAUAAeAB4AUABQAFAAUABPAB4AHgArACsAKwArAB0AHQAdAB0AHQAdAB0AHQAdAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHgAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB4AHQAdAB4AHgAeAB0AHQAeAB4AHQAeAB4AHgAdAB4AHQAbABsAHgAdAB4AHgAeAB4AHQAeAB4AHQAdAB0AHQAeAB4AHQAeAB0AHgAdAB0AHQAdAB0AHQAeAB0AHgAeAB4AHgAeAB0AHQAdAB0AHgAeAB4AHgAdAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB4AHgAeAB0AHgAeAB4AHgAeAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB0AHgAeAB0AHQAdAB0AHgAeAB0AHQAeAB4AHQAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHQAeAB4AHQAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHQAeAB4AHgAdAB4AHgAeAB4AHgAeAB4AHQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AFAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeABYAEQAWABEAHgAeAB4AHgAeAB4AHQAeAB4AHgAeAB4AHgAeACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAWABEAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAFAAHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHgAeAB4AHgAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAeAB4AHQAdAB0AHQAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHQAeAB0AHQAdAB0AHQAdAB0AHgAeAB4AHgAeAB4AHgAeAB0AHQAeAB4AHQAdAB4AHgAeAB4AHQAdAB4AHgAeAB4AHQAdAB0AHgAeAB0AHgAeAB0AHQAdAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB0AHQAdAB4AHgAeAB4AHgAeAB4AHgAeAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAlAB4AHQAdAB4AHgAdAB4AHgAeAB4AHQAdAB4AHgAeAB4AJQAlAB0AHQAlAB4AJQAlACUAIAAlACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAeAB4AHgAeAB0AHgAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB0AHgAdAB0AHQAeAB0AJQAdAB0AHgAdAB0AHgAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHQAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAlACUAJQAlACUAJQAlACUAJQAdAB0AHQAdACUAHgAlACUAJQAdACUAJQAdAB0AHQAlACUAHQAdACUAHQAdACUAJQAlAB4AHQAeAB4AHgAeAB0AHQAlAB0AHQAdAB0AHQAdACUAJQAlACUAJQAdACUAJQAgACUAHQAdACUAJQAlACUAJQAlACUAJQAeAB4AHgAlACUAIAAgACAAIAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHgAeAB4AFwAXABcAFwAXABcAHgATABMAJQAeAB4AHgAWABEAFgARABYAEQAWABEAFgARABYAEQAWABEATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeABYAEQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAWABEAFgARABYAEQAWABEAFgARAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AFgARABYAEQAWABEAFgARABYAEQAWABEAFgARABYAEQAWABEAFgARABYAEQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAWABEAFgARAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AFgARAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB0AHQAdAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AUABQAFAAUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAEAAQABAAeAB4AKwArACsAKwArABMADQANAA0AUAATAA0AUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAUAANACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXAA0ADQANAA0ADQANAA0ADQAeAA0AFgANAB4AHgAXABcAHgAeABcAFwAWABEAFgARABYAEQAWABEADQANAA0ADQATAFAADQANAB4ADQANAB4AHgAeAB4AHgAMAAwADQANAA0AHgANAA0AFgANAA0ADQANAA0ADQANAA0AHgANAB4ADQANAB4AHgAeACsAKwArACsAKwArACsAKwArACsAKwArACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAKwArACsAKwArACsAKwArACsAKwArACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAlACUAJQAlACUAJQAlACUAJQAlACUAJQArACsAKwArAA0AEQARACUAJQBHAFcAVwAWABEAFgARABYAEQAWABEAFgARACUAJQAWABEAFgARABYAEQAWABEAFQAWABEAEQAlAFcAVwBXAFcAVwBXAFcAVwBXAAQABAAEAAQABAAEACUAVwBXAFcAVwA2ACUAJQBXAFcAVwBHAEcAJQAlACUAKwBRAFcAUQBXAFEAVwBRAFcAUQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFEAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBRAFcAUQBXAFEAVwBXAFcAVwBXAFcAUQBXAFcAVwBXAFcAVwBRAFEAKwArAAQABAAVABUARwBHAFcAFQBRAFcAUQBXAFEAVwBRAFcAUQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFEAVwBRAFcAUQBXAFcAVwBXAFcAVwBRAFcAVwBXAFcAVwBXAFEAUQBXAFcAVwBXABUAUQBHAEcAVwArACsAKwArACsAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAKwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAKwAlACUAVwBXAFcAVwAlACUAJQAlACUAJQAlACUAJQAlACsAKwArACsAKwArACsAKwArACsAKwArAFEAUQBRAFEAUQBRAFEAUQBRAFEAUQBRAFEAUQBRAFEAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQArAFcAVwBXAFcAVwBXAFcAVwBXAFcAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQBPAE8ATwBPAE8ATwBPAE8AJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACUAJQAlAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAEcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAKwArACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAADQATAA0AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABLAEsASwBLAEsASwBLAEsASwBLAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAFAABAAEAAQABAAeAAQABAAEAAQABAAEAAQABAAEAAQAHgBQAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AUABQAAQABABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAeAA0ADQANAA0ADQArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAB4AHgAeAB4AHgAeAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAHgAeAB4AHgAeAB4AHgAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAeAB4AUABQAFAAUABQAFAAUABQAFAAUABQAAQAUABQAFAABABQAFAAUABQAAQAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAAeAB4AHgAeAAQAKwArACsAUABQAFAAUABQAFAAHgAeABoAHgArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAADgAOABMAEwArACsAKwArACsAKwArACsABAAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwANAA0ASwBLAEsASwBLAEsASwBLAEsASwArACsAKwArACsAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABABQAFAAUABQAFAAUAAeAB4AHgBQAA4AUABQAAQAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAA0ADQBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArACsAKwArACsAKwArACsAKwArAB4AWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYACsAKwArAAQAHgAeAB4AHgAeAB4ADQANAA0AHgAeAB4AHgArAFAASwBLAEsASwBLAEsASwBLAEsASwArACsAKwArAB4AHgBcAFwAXABcAFwAKgBcAFwAXABcAFwAXABcAFwAXABcAEsASwBLAEsASwBLAEsASwBLAEsAXABcAFwAXABcACsAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwArAFAAUABQAAQAUABQAFAAUABQAFAAUABQAAQABAArACsASwBLAEsASwBLAEsASwBLAEsASwArACsAHgANAA0ADQBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAKgAqACoAXAAqACoAKgBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXAAqAFwAKgAqACoAXABcACoAKgBcAFwAXABcAFwAKgAqAFwAKgBcACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFwAXABcACoAKgBQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAA0ADQBQAFAAUAAEAAQAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUAArACsAUABQAFAAUABQAFAAKwArAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQADQAEAAQAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAVABVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBUAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVACsAKwArACsAKwArACsAKwArACsAKwArAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAKwArACsAKwBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAKwArACsAKwAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACUAJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAJQAlACUAJQAlACUAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAKwArACsAKwArAFYABABWAFYAVgBWAFYAVgBWAFYAVgBWAB4AVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgArAFYAVgBWAFYAVgArAFYAKwBWAFYAKwBWAFYAKwBWAFYAVgBWAFYAVgBWAFYAVgBWAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAEQAWAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUAAaAB4AKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAGAARABEAGAAYABMAEwAWABEAFAArACsAKwArACsAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACUAJQAlACUAJQAWABEAFgARABYAEQAWABEAFgARABYAEQAlACUAFgARACUAJQAlACUAJQAlACUAEQAlABEAKwAVABUAEwATACUAFgARABYAEQAWABEAJQAlACUAJQAlACUAJQAlACsAJQAbABoAJQArACsAKwArAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAAcAKwATACUAJQAbABoAJQAlABYAEQAlACUAEQAlABEAJQBXAFcAVwBXAFcAVwBXAFcAVwBXABUAFQAlACUAJQATACUAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXABYAJQARACUAJQAlAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwAWACUAEQAlABYAEQARABYAEQARABUAVwBRAFEAUQBRAFEAUQBRAFEAUQBRAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAEcARwArACsAVwBXAFcAVwBXAFcAKwArAFcAVwBXAFcAVwBXACsAKwBXAFcAVwBXAFcAVwArACsAVwBXAFcAKwArACsAGgAbACUAJQAlABsAGwArAB4AHgAeAB4AHgAeAB4AKwArACsAKwArACsAKwArACsAKwAEAAQABAAQAB0AKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsADQANAA0AKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArAB4AHgAeAB4AHgAeAB4AHgAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAHgAeAB4AKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAAQAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAA0AUABQAFAAUAArACsAKwArAFAAUABQAFAAUABQAFAAUAANAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwAeACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAKwArAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUAArACsAKwBQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwANAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAeAB4AUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUAArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArAA0AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAUABQAFAAUABQAAQABAAEACsABAAEACsAKwArACsAKwAEAAQABAAEAFAAUABQAFAAKwBQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAAQABAAEACsAKwArACsABABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAA0ADQANAA0ADQANAA0ADQAeACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAeAFAAUABQAFAAUABQAFAAUAAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAArACsAKwArAFAAUABQAFAAUAANAA0ADQANAA0ADQAUACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsADQANAA0ADQANAA0ADQBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAB4AHgAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAAQABAAEAAQAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUAArAAQABAANACsAKwBQAFAAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAAQABAAEAAQABAAEAAQABAAEAAQABABQAFAAUABQAB4AHgAeAB4AHgArACsAKwArACsAKwAEAAQABAAEAAQABAAEAA0ADQAeAB4AHgAeAB4AKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsABABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAAEAAQABAAEAAQABAAeAB4AHgANAA0ADQANACsAKwArACsAKwArACsAKwArACsAKwAeACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArACsAKwBLAEsASwBLAEsASwBLAEsASwBLACsAKwArACsAKwArAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsASwBLAEsASwBLAEsASwBLAEsASwANAA0ADQANAFAABAAEAFAAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAeAA4AUAArACsAKwArACsAKwArACsAKwAEAFAAUABQAFAADQANAB4ADQAEAAQABAAEAB4ABAAEAEsASwBLAEsASwBLAEsASwBLAEsAUAAOAFAADQANAA0AKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAANAA0AHgANAA0AHgAEACsAUABQAFAAUABQAFAAUAArAFAAKwBQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAA0AKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsABAAEAAQABAArAFAAUABQAFAAUABQAFAAUAArACsAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQACsAUABQAFAAUABQACsABAAEAFAABAAEAAQABAAEAAQABAArACsABAAEACsAKwAEAAQABAArACsAUAArACsAKwArACsAKwAEACsAKwArACsAKwBQAFAAUABQAFAABAAEACsAKwAEAAQABAAEAAQABAAEACsAKwArAAQABAAEAAQABAArACsAKwArACsAKwArACsAKwArACsABAAEAAQABAAEAAQABABQAFAAUABQAA0ADQANAA0AHgBLAEsASwBLAEsASwBLAEsASwBLAA0ADQArAB4ABABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAAQABAAEAFAAUAAeAFAAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAArACsABAAEAAQABAAEAAQABAAEAAQADgANAA0AEwATAB4AHgAeAA0ADQANAA0ADQANAA0ADQANAA0ADQANAA0ADQANAFAAUABQAFAABAAEACsAKwAEAA0ADQAeAFAAKwArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAFAAKwArACsAKwArACsAKwBLAEsASwBLAEsASwBLAEsASwBLACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAKwArACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwBcAFwADQANAA0AKgBQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAeACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwBQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAKwArAFAAKwArAFAAUABQAFAAUABQAFAAUAArAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQAKwAEAAQAKwArAAQABAAEAAQAUAAEAFAABAAEAA0ADQANACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAArACsABAAEAAQABAAEAAQABABQAA4AUAAEACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAABAAEAAQABAAEAAQABAAEAAQABABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAFAABAAEAAQABAAOAB4ADQANAA0ADQAOAB4ABAArACsAKwArACsAKwArACsAUAAEAAQABAAEAAQABAAEAAQABAAEAAQAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAA0ADQANAFAADgAOAA4ADQANACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEACsABAAEAAQABAAEAAQABAAEAFAADQANAA0ADQANACsAKwArACsAKwArACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwAOABMAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQACsAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAArACsAKwAEACsABAAEACsABAAEAAQABAAEAAQABABQAAQAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAKwBQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQAKwAEAAQAKwAEAAQABAAEAAQAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAaABoAGgAaAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwArACsAKwArAA0AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsADQANAA0ADQANACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAASABIAEgAQwBDAEMAUABQAFAAUABDAFAAUABQAEgAQwBIAEMAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAASABDAEMAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwAJAAkACQAJAAkACQAJABYAEQArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABIAEMAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwANAA0AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAAQABAAEAAQABAANACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAA0ADQANAB4AHgAeAB4AHgAeAFAAUABQAFAADQAeACsAKwArACsAKwArACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwArAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAANAA0AHgAeACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwAEAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArACsAKwArACsAKwAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAARwBHABUARwAJACsAKwArACsAKwArACsAKwArACsAKwAEAAQAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACsAKwArACsAKwArACsAKwBXAFcAVwBXAFcAVwBXAFcAVwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUQBRAFEAKwArACsAKwArACsAKwArACsAKwArACsAKwBRAFEAUQBRACsAKwArACsAKwArACsAKwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUAArACsAHgAEAAQADQAEAAQABAAEACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwArAB4AHgAeAB4AHgAeAB4AKwArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAAQABAAEAAQABAAeAB4AHgAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAB4AHgAEAAQABAAEAAQABAAEAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQABAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQAHgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwBQAFAAKwArAFAAKwArAFAAUAArACsAUABQAFAAUAArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACsAUAArAFAAUABQAFAAUABQAFAAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwBQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAHgAeAFAAUABQAFAAUAArAFAAKwArACsAUABQAFAAUABQAFAAUAArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAeACsAKwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAeAB4AHgAeAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAeAB4AHgAeAB4AHgAeAB4ABAAeAB4AHgAeAB4AHgAeAB4AHgAeAAQAHgAeAA0ADQANAA0AHgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAAQABAAEAAQAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAAQABAAEAAQABAAEAAQAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArAAQABAAEAAQABAAEAAQAKwAEAAQAKwAEAAQABAAEAAQAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwAEAAQABAAEAAQABAAEAFAAUABQAFAAUABQAFAAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwBQAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArABsAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwArAB4AHgAeAB4ABAAEAAQABAAEAAQABABQACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwArACsAKwArABYAFgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAGgBQAFAAUAAaAFAAUABQAFAAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAKwBQACsAKwBQACsAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAKwBQACsAUAArACsAKwArACsAKwBQACsAKwArACsAUAArAFAAKwBQACsAUABQAFAAKwBQAFAAKwBQACsAKwBQACsAUAArAFAAKwBQACsAUAArAFAAUAArAFAAKwArAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQAFAAUAArAFAAUABQAFAAKwBQACsAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAUABQAFAAKwBQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8AJQAlACUAHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHgAeAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB4AHgAeACUAJQAlAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQApACkAKQApACkAKQApACkAKQApACkAKQApACkAKQApACkAKQApACkAKQApACkAKQApACkAJQAlACUAJQAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAeAB4AJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlAB4AHgAlACUAJQAlACUAHgAlACUAJQAlACUAIAAgACAAJQAlACAAJQAlACAAIAAgACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACEAIQAhACEAIQAlACUAIAAgACUAJQAgACAAIAAgACAAIAAgACAAIAAgACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAJQAlACUAIAAlACUAJQAlACAAIAAgACUAIAAgACAAJQAlACUAJQAlACUAJQAgACUAIAAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAHgAlAB4AJQAeACUAJQAlACUAJQAgACUAJQAlACUAHgAlAB4AHgAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlAB4AHgAeAB4AHgAeAB4AJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAIAAlACUAJQAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAJQAlACUAJQAgACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAHgAeAB4AHgAeAB4AHgAeACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAeAB4AHgAeAB4AHgAlACUAJQAlACUAJQAlACAAIAAgACUAJQAlACAAIAAgACAAIAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeABcAFwAXABUAFQAVAB4AHgAeAB4AJQAlACUAIAAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAIAAgACUAJQAlACUAJQAlACUAJQAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AJQAlACUAJQAlACUAJQAlACUAJQAlACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACUAJQAlACUAJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeACUAJQAlACUAJQAlAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAlACUAJQAlACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAgACUAJQAgACUAJQAlACUAJQAlACUAJQAgACAAIAAgACAAIAAgACAAJQAlACUAJQAlACUAIAAlACUAJQAlACUAJQAlACUAJQAgACAAIAAgACAAIAAgACAAIAAgACUAJQAgACAAIAAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAgACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAIAAlACAAIAAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAgACAAIAAlACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAJQAlAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAKwArAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACUAJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwAlACUAJQAlACUAJQAlACUAJQAlACUAVwBXACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAKwAEACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAA==`),Ct=[it,ut],wt=[1,ce,le,5],Tt=[me,fe],Et=[tt,et],en=wt.concat(Tt),tn=[ft,pt,mt,ct,lt],nn=[ye,_e],rn=function(e,t){t===void 0&&(t=`strict`);var n=[],r=[],i=[];return e.forEach(function(e,a){var o=St.get(e);if(o>se?(i.push(!0),o-=se):i.push(!1),[`normal`,`auto`,`loose`].indexOf(t)!==-1&&[8208,8211,12316,12448].indexOf(e)!==-1)return r.push(a),n.push(be);if(o===ue||o===he){if(a===0)return r.push(a),n.push(it);var s=n[a-1];return en.indexOf(s)===-1?(r.push(r[a-1]),n.push(s)):(r.push(a),n.push(it))}if(r.push(a),o===at)return n.push(t===`strict`?Ce:dt);if(o===gt||o===rt)return n.push(it);if(o===_t)return e>=131072&&e<=196605||e>=196608&&e<=262141?n.push(dt):n.push(it);n.push(o)}),[r,n,i]},an=function(e,t,n,r){var i=r[n];if(Array.isArray(e)?e.indexOf(i)!==-1:e===i)for(var a=n;a<=r.length;){a++;var o=r[a];if(o===t)return!0;if(o!==me)break}if(i===me)for(var a=n;a>0;){a--;var s=r[a];if(Array.isArray(e)?e.indexOf(s)!==-1:e===s)for(var c=n;c<=r.length;){c++;var o=r[c];if(o===t)return!0;if(o!==me)break}if(s!==me)break}return!1},on=function(e,t){for(var n=e;n>=0;){var r=t[n];if(r===me)n--;else return r}return 0},sn=function(e,t,n,r,i){if(n[r]===0)return bt;var a=r-1;if(Array.isArray(i)&&i[a]===!0)return bt;var o=a-1,s=a+1,c=t[a],l=o>=0?t[o]:0,u=t[s];if(c===ce&&u===le)return bt;if(wt.indexOf(c)!==-1)return yt;if(wt.indexOf(u)!==-1||Tt.indexOf(u)!==-1)return bt;if(on(a,t)===fe)return xt;if(St.get(e[a])===he||(c===ot||c===st)&&St.get(e[s])===he||c===de||u===de||c===pe||[me,_e,ye].indexOf(c)===-1&&u===pe||[k,A,xe,j,nt].indexOf(u)!==-1||on(a,t)===we||an(Te,we,a,t)||an([k,A],Ce,a,t)||an(ge,ge,a,t))return bt;if(c===me)return xt;if(c===Te||u===Te)return bt;if(u===be||c===be)return xt;if([_e,ye,Ce].indexOf(u)!==-1||c===ve||l===ut&&nn.indexOf(c)!==-1||c===nt&&u===ut||u===Se||Ct.indexOf(u)!==-1&&c===Ee||Ct.indexOf(c)!==-1&&u===Ee||c===tt&&[dt,ot,st].indexOf(u)!==-1||[dt,ot,st].indexOf(c)!==-1&&u===et||Ct.indexOf(c)!==-1&&Et.indexOf(u)!==-1||Et.indexOf(c)!==-1&&Ct.indexOf(u)!==-1||[tt,et].indexOf(c)!==-1&&(u===Ee||[we,ye].indexOf(u)!==-1&&t[s+1]===Ee)||[we,ye].indexOf(c)!==-1&&u===Ee||c===Ee&&[Ee,nt,j].indexOf(u)!==-1)return bt;if([Ee,nt,j,k,A].indexOf(u)!==-1)for(var d=a;d>=0;){var f=t[d];if(f===Ee)return bt;if([nt,j].indexOf(f)!==-1)d--;else break}if([tt,et].indexOf(u)!==-1)for(var d=[k,A].indexOf(c)===-1?a:o;d>=0;){var f=t[d];if(f===Ee)return bt;if([nt,j].indexOf(f)!==-1)d--;else break}if(ft===c&&[ft,pt,ct,lt].indexOf(u)!==-1||[pt,ct].indexOf(c)!==-1&&[pt,mt].indexOf(u)!==-1||[mt,lt].indexOf(c)!==-1&&u===mt||tn.indexOf(c)!==-1&&[Se,et].indexOf(u)!==-1||tn.indexOf(u)!==-1&&c===tt||Ct.indexOf(c)!==-1&&Ct.indexOf(u)!==-1||c===j&&Ct.indexOf(u)!==-1||Ct.concat(Ee).indexOf(c)!==-1&&u===we&&vt.indexOf(e[s])===-1||Ct.concat(Ee).indexOf(u)!==-1&&c===A)return bt;if(c===ht&&u===ht){for(var p=n[a],m=1;p>0&&(p--,t[p]===ht);)m++;if(m%2!=0)return bt}return c===ot&&u===st?bt:xt},cn=function(e,t){t||={lineBreak:`normal`,wordBreak:`normal`};var n=rn(e,t.lineBreak),r=n[0],i=n[1],a=n[2];(t.wordBreak===`break-all`||t.wordBreak===`break-word`)&&(i=i.map(function(e){return[Ee,it,gt].indexOf(e)===-1?e:dt}));var o=t.wordBreak===`keep-all`?a.map(function(t,n){return t&&e[n]>=19968&&e[n]<=40959}):void 0;return[r,i,o]},ln=function(){function e(e,t,n,r){this.codePoints=e,this.required=t===yt,this.start=n,this.end=r}return e.prototype.slice=function(){return u.apply(void 0,this.codePoints.slice(this.start,this.end))},e}(),un=function(e,t){var n=l(e),r=cn(n,t),i=r[0],a=r[1],o=r[2],s=n.length,c=0,u=0;return{next:function(){if(u>=s)return{done:!0,value:null};for(var e=bt;u<s&&(e=sn(n,a,i,++u,o))===bt;);if(e!==bt||u===s){var t=new ln(n,e,c,u);return c=u,{value:t,done:!1}}return{done:!0,value:null}}}},dn=1,fn=2,pn=4,mn=8,hn=10,gn=47,_n=92,vn=9,yn=32,bn=34,xn=61,Sn=35,Cn=36,wn=37,Tn=39,En=40,er=41,tr=95,M=45,nr=33,rr=60,ir=62,ar=64,or=91,sr=93,cr=61,lr=123,ur=63,dr=125,fr=124,pr=126,mr=128,hr=65533,gr=42,_r=43,vr=44,yr=58,br=59,xr=46,Sr=0,Cr=8,N=11,wr=14,Tr=31,Er=127,ei=-1,ti=48,ni=97,ri=101,ii=102,ai=117,oi=122,si=65,ci=69,li=70,ui=85,di=90,fi=function(e){return e>=ti&&e<=57},pi=function(e){return e>=55296&&e<=57343},mi=function(e){return fi(e)||e>=si&&e<=li||e>=ni&&e<=ii},P=function(e){return e>=ni&&e<=oi},hi=function(e){return e>=si&&e<=di},gi=function(e){return P(e)||hi(e)},_i=function(e){return e>=mr},vi=function(e){return e===hn||e===vn||e===yn},yi=function(e){return gi(e)||_i(e)||e===tr},bi=function(e){return yi(e)||fi(e)||e===M},xi=function(e){return e>=Sr&&e<=Cr||e===N||e>=wr&&e<=Tr||e===Er},Si=function(e,t){return e===_n&&t!==hn},Ci=function(e,t,n){return e===M?yi(t)||Si(t,n):!!(yi(e)||e===_n&&Si(e,t))},wi=function(e,t,n){return e===_r||e===M?fi(t)?!0:t===xr&&fi(n):fi(e===xr?t:e)},Ti=function(e){var t=0,n=1;(e[t]===_r||e[t]===M)&&(e[t]===M&&(n=-1),t++);for(var r=[];fi(e[t]);)r.push(e[t++]);var i=r.length?parseInt(u.apply(void 0,r),10):0;e[t]===xr&&t++;for(var a=[];fi(e[t]);)a.push(e[t++]);var o=a.length,s=o?parseInt(u.apply(void 0,a),10):0;(e[t]===ci||e[t]===ri)&&t++;var c=1;(e[t]===_r||e[t]===M)&&(e[t]===M&&(c=-1),t++);for(var l=[];fi(e[t]);)l.push(e[t++]);var d=l.length?parseInt(u.apply(void 0,l),10):0;return n*(i+s*10**-o)*10**(c*d)},Ei={type:2},ea={type:3},ta={type:4},na={type:13},F={type:8},ra={type:21},ia={type:9},aa={type:10},oa={type:11},sa={type:12},ca={type:14},la={type:23},ua={type:1},da={type:25},fa={type:24},pa={type:26},ma={type:27},ha={type:28},ga={type:29},_a={type:31},va={type:32},ya=function(){function e(){this._value=[]}return e.prototype.write=function(e){this._value=this._value.concat(l(e))},e.prototype.read=function(){for(var e=[],t=this.consumeToken();t!==va;)e.push(t),t=this.consumeToken();return e},e.prototype.consumeToken=function(){var e=this.consumeCodePoint();switch(e){case bn:return this.consumeStringToken(bn);case Sn:var t=this.peekCodePoint(0),n=this.peekCodePoint(1),r=this.peekCodePoint(2);if(bi(t)||Si(n,r)){var i=Ci(t,n,r)?fn:dn,a=this.consumeName();return{type:5,value:a,flags:i}}break;case Cn:if(this.peekCodePoint(0)===xn)return this.consumeCodePoint(),na;break;case Tn:return this.consumeStringToken(Tn);case En:return Ei;case er:return ea;case gr:if(this.peekCodePoint(0)===xn)return this.consumeCodePoint(),ca;break;case _r:if(wi(e,this.peekCodePoint(0),this.peekCodePoint(1)))return this.reconsumeCodePoint(e),this.consumeNumericToken();break;case vr:return ta;case M:var o=e,s=this.peekCodePoint(0),c=this.peekCodePoint(1);if(wi(o,s,c))return this.reconsumeCodePoint(e),this.consumeNumericToken();if(Ci(o,s,c))return this.reconsumeCodePoint(e),this.consumeIdentLikeToken();if(s===M&&c===ir)return this.consumeCodePoint(),this.consumeCodePoint(),fa;break;case xr:if(wi(e,this.peekCodePoint(0),this.peekCodePoint(1)))return this.reconsumeCodePoint(e),this.consumeNumericToken();break;case gn:if(this.peekCodePoint(0)===gr)for(this.consumeCodePoint();;){var l=this.consumeCodePoint();if(l===gr&&(l=this.consumeCodePoint())===gn||l===ei)return this.consumeToken()}break;case yr:return pa;case br:return ma;case rr:if(this.peekCodePoint(0)===nr&&this.peekCodePoint(1)===M&&this.peekCodePoint(2)===M)return this.consumeCodePoint(),this.consumeCodePoint(),da;break;case ar:if(Ci(this.peekCodePoint(0),this.peekCodePoint(1),this.peekCodePoint(2))){var a=this.consumeName();return{type:7,value:a}}break;case or:return ha;case _n:if(Si(e,this.peekCodePoint(0)))return this.reconsumeCodePoint(e),this.consumeIdentLikeToken();break;case sr:return ga;case cr:if(this.peekCodePoint(0)===xn)return this.consumeCodePoint(),F;break;case lr:return oa;case dr:return sa;case ai:case ui:var d=this.peekCodePoint(0),f=this.peekCodePoint(1);return d===_r&&(mi(f)||f===ur)&&(this.consumeCodePoint(),this.consumeUnicodeRangeToken()),this.reconsumeCodePoint(e),this.consumeIdentLikeToken();case fr:if(this.peekCodePoint(0)===xn)return this.consumeCodePoint(),ia;if(this.peekCodePoint(0)===fr)return this.consumeCodePoint(),ra;break;case pr:if(this.peekCodePoint(0)===xn)return this.consumeCodePoint(),aa;break;case ei:return va}return vi(e)?(this.consumeWhiteSpace(),_a):fi(e)?(this.reconsumeCodePoint(e),this.consumeNumericToken()):yi(e)?(this.reconsumeCodePoint(e),this.consumeIdentLikeToken()):{type:6,value:u(e)}},e.prototype.consumeCodePoint=function(){var e=this._value.shift();return e===void 0?-1:e},e.prototype.reconsumeCodePoint=function(e){this._value.unshift(e)},e.prototype.peekCodePoint=function(e){return e>=this._value.length?-1:this._value[e]},e.prototype.consumeUnicodeRangeToken=function(){for(var e=[],t=this.consumeCodePoint();mi(t)&&e.length<6;)e.push(t),t=this.consumeCodePoint();for(var n=!1;t===ur&&e.length<6;)e.push(t),t=this.consumeCodePoint(),n=!0;if(n){var r=parseInt(u.apply(void 0,e.map(function(e){return e===ur?ti:e})),16),i=parseInt(u.apply(void 0,e.map(function(e){return e===ur?li:e})),16);return{type:30,start:r,end:i}}var a=parseInt(u.apply(void 0,e),16);if(this.peekCodePoint(0)===M&&mi(this.peekCodePoint(1))){this.consumeCodePoint(),t=this.consumeCodePoint();for(var o=[];mi(t)&&o.length<6;)o.push(t),t=this.consumeCodePoint();var i=parseInt(u.apply(void 0,o),16);return{type:30,start:a,end:i}}return{type:30,start:a,end:a}},e.prototype.consumeIdentLikeToken=function(){var e=this.consumeName();return e.toLowerCase()===`url`&&this.peekCodePoint(0)===En?(this.consumeCodePoint(),this.consumeUrlToken()):this.peekCodePoint(0)===En?(this.consumeCodePoint(),{type:19,value:e}):{type:20,value:e}},e.prototype.consumeUrlToken=function(){var e=[];if(this.consumeWhiteSpace(),this.peekCodePoint(0)===ei)return{type:22,value:``};var t=this.peekCodePoint(0);if(t===Tn||t===bn){var n=this.consumeStringToken(this.consumeCodePoint());return n.type===0&&(this.consumeWhiteSpace(),this.peekCodePoint(0)===ei||this.peekCodePoint(0)===er)?(this.consumeCodePoint(),{type:22,value:n.value}):(this.consumeBadUrlRemnants(),la)}for(;;){var r=this.consumeCodePoint();if(r===ei||r===er)return{type:22,value:u.apply(void 0,e)};if(vi(r))return this.consumeWhiteSpace(),this.peekCodePoint(0)===ei||this.peekCodePoint(0)===er?(this.consumeCodePoint(),{type:22,value:u.apply(void 0,e)}):(this.consumeBadUrlRemnants(),la);if(r===bn||r===Tn||r===En||xi(r))return this.consumeBadUrlRemnants(),la;if(r===_n){if(Si(r,this.peekCodePoint(0)))e.push(this.consumeEscapedCodePoint());else return this.consumeBadUrlRemnants(),la}else e.push(r)}},e.prototype.consumeWhiteSpace=function(){for(;vi(this.peekCodePoint(0));)this.consumeCodePoint()},e.prototype.consumeBadUrlRemnants=function(){for(;;){var e=this.consumeCodePoint();if(e===er||e===ei)return;Si(e,this.peekCodePoint(0))&&this.consumeEscapedCodePoint()}},e.prototype.consumeStringSlice=function(e){for(var t=``;e>0;){var n=Math.min(5e4,e);t+=u.apply(void 0,this._value.splice(0,n)),e-=n}return this._value.shift(),t},e.prototype.consumeStringToken=function(e){var t=``,n=0;do{var r=this._value[n];if(r===ei||r===void 0||r===e)return t+=this.consumeStringSlice(n),{type:0,value:t};if(r===hn)return this._value.splice(0,n),ua;if(r===_n){var i=this._value[n+1];i!==ei&&i!==void 0&&(i===hn?(t+=this.consumeStringSlice(n),n=-1,this._value.shift()):Si(r,i)&&(t+=this.consumeStringSlice(n),t+=u(this.consumeEscapedCodePoint()),n=-1))}n++}while(1)},e.prototype.consumeNumber=function(){var e=[],t=pn,n=this.peekCodePoint(0);for((n===_r||n===M)&&e.push(this.consumeCodePoint());fi(this.peekCodePoint(0));)e.push(this.consumeCodePoint());n=this.peekCodePoint(0);var r=this.peekCodePoint(1);if(n===xr&&fi(r))for(e.push(this.consumeCodePoint(),this.consumeCodePoint()),t=mn;fi(this.peekCodePoint(0));)e.push(this.consumeCodePoint());n=this.peekCodePoint(0),r=this.peekCodePoint(1);var i=this.peekCodePoint(2);if((n===ci||n===ri)&&((r===_r||r===M)&&fi(i)||fi(r)))for(e.push(this.consumeCodePoint(),this.consumeCodePoint()),t=mn;fi(this.peekCodePoint(0));)e.push(this.consumeCodePoint());return[Ti(e),t]},e.prototype.consumeNumericToken=function(){var e=this.consumeNumber(),t=e[0],n=e[1],r=this.peekCodePoint(0);return Ci(r,this.peekCodePoint(1),this.peekCodePoint(2))?{type:15,number:t,flags:n,unit:this.consumeName()}:r===wn?(this.consumeCodePoint(),{type:16,number:t,flags:n}):{type:17,number:t,flags:n}},e.prototype.consumeEscapedCodePoint=function(){var e=this.consumeCodePoint();if(mi(e)){for(var t=u(e);mi(this.peekCodePoint(0))&&t.length<6;)t+=u(this.consumeCodePoint());vi(this.peekCodePoint(0))&&this.consumeCodePoint();var n=parseInt(t,16);return n===0||pi(n)||n>1114111?hr:n}return e===ei?hr:e},e.prototype.consumeName=function(){for(var e=``;;){var t=this.consumeCodePoint();if(bi(t))e+=u(t);else if(Si(t,this.peekCodePoint(0)))e+=u(this.consumeEscapedCodePoint());else return this.reconsumeCodePoint(t),e}},e}(),ba=function(){function e(e){this._tokens=e}return e.create=function(t){var n=new ya;return n.write(t),new e(n.read())},e.parseValue=function(t){return e.create(t).parseComponentValue()},e.parseValues=function(t){return e.create(t).parseComponentValues()},e.prototype.parseComponentValue=function(){for(var e=this.consumeToken();e.type===31;)e=this.consumeToken();if(e.type===32)throw SyntaxError(`Error parsing CSS component value, unexpected EOF`);this.reconsumeToken(e);var t=this.consumeComponentValue();do e=this.consumeToken();while(e.type===31);if(e.type===32)return t;throw SyntaxError(`Error parsing CSS component value, multiple values found when expecting only one`)},e.prototype.parseComponentValues=function(){for(var e=[];;){var t=this.consumeComponentValue();if(t.type===32)return e;e.push(t),e.push()}},e.prototype.consumeComponentValue=function(){var e=this.consumeToken();switch(e.type){case 11:case 28:case 2:return this.consumeSimpleBlock(e.type);case 19:return this.consumeFunction(e)}return e},e.prototype.consumeSimpleBlock=function(e){for(var t={type:e,values:[]},n=this.consumeToken();;){if(n.type===32||to(n,e))return t;this.reconsumeToken(n),t.values.push(this.consumeComponentValue()),n=this.consumeToken()}},e.prototype.consumeFunction=function(e){for(var t={name:e.value,values:[],type:18};;){var n=this.consumeToken();if(n.type===32||n.type===3)return t;this.reconsumeToken(n),t.values.push(this.consumeComponentValue())}},e.prototype.consumeToken=function(){var e=this._tokens.shift();return e===void 0?va:e},e.prototype.reconsumeToken=function(e){this._tokens.unshift(e)},e}(),xa=function(e){return e.type===15},Sa=function(e){return e.type===17},I=function(e){return e.type===20},Ca=function(e){return e.type===0},wa=function(e,t){return I(e)&&e.value===t},Ta=function(e){return e.type!==31},Ea=function(e){return e.type!==31&&e.type!==4},eo=function(e){var t=[],n=[];return e.forEach(function(e){if(e.type===4){if(n.length===0)throw Error(`Error parsing function args, zero tokens for arg`);t.push(n),n=[]}else e.type!==31&&n.push(e)}),n.length&&t.push(n),t},to=function(e,t){return t===11&&e.type===12||t===28&&e.type===29||t===2&&e.type===3},no=function(e){return e.type===17||e.type===15},ro=function(e){return e.type===16||no(e)},io=function(e){return e.length>1?[e[0],e[1]]:[e[0]]},ao={type:17,number:0,flags:pn},oo={type:16,number:50,flags:pn},so={type:16,number:100,flags:pn},co=function(e,t,n){var r=e[0],i=e[1];return[L(r,t),L(i===void 0?r:i,n)]},L=function(e,t){if(e.type===16)return e.number/100*t;if(xa(e))switch(e.unit){case`rem`:case`em`:return 16*e.number;default:return e.number}return e.number},lo=`deg`,uo=`grad`,fo=`rad`,po=`turn`,mo={name:`angle`,parse:function(e,t){if(t.type===15)switch(t.unit){case lo:return Math.PI*t.number/180;case uo:return Math.PI/200*t.number;case fo:return t.number;case po:return Math.PI*2*t.number}throw Error(`Unsupported angle type`)}},ho=function(e){return!(e.type!==15||e.unit!==lo&&e.unit!==uo&&e.unit!==fo&&e.unit!==po)},go=function(e){switch(e.filter(I).map(function(e){return e.value}).join(` `)){case`to bottom right`:case`to right bottom`:case`left top`:case`top left`:return[ao,ao];case`to top`:case`bottom`:return _o(0);case`to bottom left`:case`to left bottom`:case`right top`:case`top right`:return[ao,so];case`to right`:case`left`:return _o(90);case`to top left`:case`to left top`:case`right bottom`:case`bottom right`:return[so,so];case`to bottom`:case`top`:return _o(180);case`to top right`:case`to right top`:case`left bottom`:case`bottom left`:return[so,ao];case`to left`:case`right`:return _o(270)}return 0},_o=function(e){return Math.PI*e/180},vo={name:`color`,parse:function(e,t){if(t.type===18){var n=Eo[t.name];if(n===void 0)throw Error(`Attempting to parse an unsupported color function "`+t.name+`"`);return n(e,t.values)}if(t.type===5){if(t.value.length===3){var r=t.value.substring(0,1),i=t.value.substring(1,2),a=t.value.substring(2,3);return xo(parseInt(r+r,16),parseInt(i+i,16),parseInt(a+a,16),1)}if(t.value.length===4){var r=t.value.substring(0,1),i=t.value.substring(1,2),a=t.value.substring(2,3),o=t.value.substring(3,4);return xo(parseInt(r+r,16),parseInt(i+i,16),parseInt(a+a,16),parseInt(o+o,16)/255)}if(t.value.length===6){var r=t.value.substring(0,2),i=t.value.substring(2,4),a=t.value.substring(4,6);return xo(parseInt(r,16),parseInt(i,16),parseInt(a,16),1)}if(t.value.length===8){var r=t.value.substring(0,2),i=t.value.substring(2,4),a=t.value.substring(4,6),o=t.value.substring(6,8);return xo(parseInt(r,16),parseInt(i,16),parseInt(a,16),parseInt(o,16)/255)}}if(t.type===20){var s=ts[t.value.toUpperCase()];if(s!==void 0)return s}return ts.TRANSPARENT}},yo=function(e){return!(255&e)},bo=function(e){var t=255&e,n=255&e>>8,r=255&e>>16,i=255&e>>24;return t<255?`rgba(`+i+`,`+r+`,`+n+`,`+t/255+`)`:`rgb(`+i+`,`+r+`,`+n+`)`},xo=function(e,t,n,r){return(e<<24|t<<16|n<<8|Math.round(r*255))>>>0},So=function(e,t){if(e.type===17)return e.number;if(e.type===16){var n=t===3?1:255;return t===3?e.number/100*n:Math.round(e.number/100*n)}return 0},Co=function(e,t){var n=t.filter(Ea);if(n.length===3){var r=n.map(So),i=r[0],a=r[1],o=r[2];return xo(i,a,o,1)}if(n.length===4){var s=n.map(So),i=s[0],a=s[1],o=s[2];return xo(i,a,o,s[3])}return 0};function wo(e,t,n){return n<0&&(n+=1),n>=1&&--n,n<1/6?(t-e)*n*6+e:n<.5?t:n<2/3?(t-e)*6*(2/3-n)+e:e}var To=function(e,t){var n=t.filter(Ea),r=n[0],i=n[1],a=n[2],o=n[3],s=(r.type===17?_o(r.number):mo.parse(e,r))/(Math.PI*2),c=ro(i)?i.number/100:0,l=ro(a)?a.number/100:0,u=o!==void 0&&ro(o)?L(o,1):1;if(c===0)return xo(l*255,l*255,l*255,1);var d=l<=.5?l*(c+1):l+c-l*c,f=l*2-d,p=wo(f,d,s+1/3),m=wo(f,d,s),h=wo(f,d,s-1/3);return xo(p*255,m*255,h*255,u)},Eo={hsl:To,hsla:To,rgb:Co,rgba:Co},es=function(e,t){return vo.parse(e,ba.create(t).parseComponentValue())},ts={ALICEBLUE:0xf0f8ffff,ANTIQUEWHITE:0xfaebd7ff,AQUA:0xffffff,AQUAMARINE:0x7fffd4ff,AZURE:0xf0ffffff,BEIGE:0xf5f5dcff,BISQUE:0xffe4c4ff,BLACK:255,BLANCHEDALMOND:0xffebcdff,BLUE:65535,BLUEVIOLET:0x8a2be2ff,BROWN:0xa52a2aff,BURLYWOOD:0xdeb887ff,CADETBLUE:0x5f9ea0ff,CHARTREUSE:0x7fff00ff,CHOCOLATE:0xd2691eff,CORAL:0xff7f50ff,CORNFLOWERBLUE:0x6495edff,CORNSILK:0xfff8dcff,CRIMSON:0xdc143cff,CYAN:0xffffff,DARKBLUE:35839,DARKCYAN:9145343,DARKGOLDENROD:0xb886bbff,DARKGRAY:0xa9a9a9ff,DARKGREEN:6553855,DARKGREY:0xa9a9a9ff,DARKKHAKI:0xbdb76bff,DARKMAGENTA:0x8b008bff,DARKOLIVEGREEN:0x556b2fff,DARKORANGE:0xff8c00ff,DARKORCHID:0x9932ccff,DARKRED:0x8b0000ff,DARKSALMON:0xe9967aff,DARKSEAGREEN:0x8fbc8fff,DARKSLATEBLUE:0x483d8bff,DARKSLATEGRAY:793726975,DARKSLATEGREY:793726975,DARKTURQUOISE:0xced1ff,DARKVIOLET:0x9400d3ff,DEEPPINK:0xff1493ff,DEEPSKYBLUE:0xbfffff,DIMGRAY:0x696969ff,DIMGREY:0x696969ff,DODGERBLUE:512819199,FIREBRICK:0xb22222ff,FLORALWHITE:0xfffaf0ff,FORESTGREEN:579543807,FUCHSIA:0xff00ffff,GAINSBORO:0xdcdcdcff,GHOSTWHITE:0xf8f8ffff,GOLD:0xffd700ff,GOLDENROD:0xdaa520ff,GRAY:0x808080ff,GREEN:8388863,GREENYELLOW:0xadff2fff,GREY:0x808080ff,HONEYDEW:0xf0fff0ff,HOTPINK:0xff69b4ff,INDIANRED:0xcd5c5cff,INDIGO:0x4b0082ff,IVORY:0xfffff0ff,KHAKI:0xf0e68cff,LAVENDER:0xe6e6faff,LAVENDERBLUSH:0xfff0f5ff,LAWNGREEN:0x7cfc00ff,LEMONCHIFFON:0xfffacdff,LIGHTBLUE:0xadd8e6ff,LIGHTCORAL:0xf08080ff,LIGHTCYAN:0xe0ffffff,LIGHTGOLDENRODYELLOW:0xfafad2ff,LIGHTGRAY:0xd3d3d3ff,LIGHTGREEN:0x90ee90ff,LIGHTGREY:0xd3d3d3ff,LIGHTPINK:0xffb6c1ff,LIGHTSALMON:0xffa07aff,LIGHTSEAGREEN:548580095,LIGHTSKYBLUE:0x87cefaff,LIGHTSLATEGRAY:0x778899ff,LIGHTSLATEGREY:0x778899ff,LIGHTSTEELBLUE:0xb0c4deff,LIGHTYELLOW:0xffffe0ff,LIME:0xff00ff,LIMEGREEN:852308735,LINEN:0xfaf0e6ff,MAGENTA:0xff00ffff,MAROON:0x800000ff,MEDIUMAQUAMARINE:0x66cdaaff,MEDIUMBLUE:52735,MEDIUMORCHID:0xba55d3ff,MEDIUMPURPLE:0x9370dbff,MEDIUMSEAGREEN:0x3cb371ff,MEDIUMSLATEBLUE:0x7b68eeff,MEDIUMSPRINGGREEN:0xfa9aff,MEDIUMTURQUOISE:0x48d1ccff,MEDIUMVIOLETRED:0xc71585ff,MIDNIGHTBLUE:421097727,MINTCREAM:0xf5fffaff,MISTYROSE:0xffe4e1ff,MOCCASIN:0xffe4b5ff,NAVAJOWHITE:0xffdeadff,NAVY:33023,OLDLACE:0xfdf5e6ff,OLIVE:0x808000ff,OLIVEDRAB:0x6b8e23ff,ORANGE:0xffa500ff,ORANGERED:0xff4500ff,ORCHID:0xda70d6ff,PALEGOLDENROD:0xeee8aaff,PALEGREEN:0x98fb98ff,PALETURQUOISE:0xafeeeeff,PALEVIOLETRED:0xdb7093ff,PAPAYAWHIP:0xffefd5ff,PEACHPUFF:0xffdab9ff,PERU:0xcd853fff,PINK:0xffc0cbff,PLUM:0xdda0ddff,POWDERBLUE:0xb0e0e6ff,PURPLE:0x800080ff,REBECCAPURPLE:0x663399ff,RED:0xff0000ff,ROSYBROWN:0xbc8f8fff,ROYALBLUE:0x4169e1ff,SADDLEBROWN:0x8b4513ff,SALMON:0xfa8072ff,SANDYBROWN:0xf4a460ff,SEAGREEN:780883967,SEASHELL:0xfff5eeff,SIENNA:0xa0522dff,SILVER:0xc0c0c0ff,SKYBLUE:0x87ceebff,SLATEBLUE:0x6a5acdff,SLATEGRAY:0x708090ff,SLATEGREY:0x708090ff,SNOW:0xfffafaff,SPRINGGREEN:0xff7fff,STEELBLUE:0x4682b4ff,TAN:0xd2b48cff,TEAL:8421631,THISTLE:0xd8bfd8ff,TOMATO:0xff6347ff,TRANSPARENT:0,TURQUOISE:0x40e0d0ff,VIOLET:0xee82eeff,WHEAT:0xf5deb3ff,WHITE:0xffffffff,WHITESMOKE:0xf5f5f5ff,YELLOW:0xffff00ff,YELLOWGREEN:0x9acd32ff},ns={name:`background-clip`,initialValue:`border-box`,prefix:!1,type:1,parse:function(e,t){return t.map(function(e){if(I(e))switch(e.value){case`padding-box`:return 1;case`content-box`:return 2}return 0})}},rs={name:`background-color`,initialValue:`transparent`,prefix:!1,type:3,format:`color`},is=function(e,t){var n=vo.parse(e,t[0]),r=t[1];return r&&ro(r)?{color:n,stop:r}:{color:n,stop:null}},as=function(e,t){var n=e[0],r=e[e.length-1];n.stop===null&&(n.stop=ao),r.stop===null&&(r.stop=so);for(var i=[],a=0,o=0;o<e.length;o++){var s=e[o].stop;if(s!==null){var c=L(s,t);c>a?i.push(c):i.push(a),a=c}else i.push(null)}for(var l=null,o=0;o<i.length;o++){var u=i[o];if(u===null)l===null&&(l=o);else if(l!==null){for(var d=o-l,f=(u-i[l-1])/(d+1),p=1;p<=d;p++)i[l+p-1]=f*p;l=null}}return e.map(function(e,n){return{color:e.color,stop:Math.max(Math.min(1,i[n]/t),0)}})},os=function(e,t,n){var r=t/2,i=n/2,a=L(e[0],t)-r,o=i-L(e[1],n);return(Math.atan2(o,a)+Math.PI*2)%(Math.PI*2)},ss=function(e,t,n){var r=typeof e==`number`?e:os(e,t,n),i=Math.abs(t*Math.sin(r))+Math.abs(n*Math.cos(r)),a=t/2,o=n/2,s=i/2,c=Math.sin(r-Math.PI/2)*s,l=Math.cos(r-Math.PI/2)*s;return[i,a-l,a+l,o-c,o+c]},cs=function(e,t){return Math.sqrt(e*e+t*t)},ls=function(e,t,n,r,i){return[[0,0],[0,t],[e,0],[e,t]].reduce(function(e,t){var a=t[0],o=t[1],s=cs(n-a,r-o);return(i?s<e.optimumDistance:s>e.optimumDistance)?{optimumCorner:t,optimumDistance:s}:e},{optimumDistance:i?1/0:-1/0,optimumCorner:null}).optimumCorner},us=function(e,t,n,r,i){var a=0,o=0;switch(e.size){case 0:e.shape===0?a=o=Math.min(Math.abs(t),Math.abs(t-r),Math.abs(n),Math.abs(n-i)):e.shape===1&&(a=Math.min(Math.abs(t),Math.abs(t-r)),o=Math.min(Math.abs(n),Math.abs(n-i)));break;case 2:if(e.shape===0)a=o=Math.min(cs(t,n),cs(t,n-i),cs(t-r,n),cs(t-r,n-i));else if(e.shape===1){var s=Math.min(Math.abs(n),Math.abs(n-i))/Math.min(Math.abs(t),Math.abs(t-r)),c=ls(r,i,t,n,!0),l=c[0],u=c[1];a=cs(l-t,(u-n)/s),o=s*a}break;case 1:e.shape===0?a=o=Math.max(Math.abs(t),Math.abs(t-r),Math.abs(n),Math.abs(n-i)):e.shape===1&&(a=Math.max(Math.abs(t),Math.abs(t-r)),o=Math.max(Math.abs(n),Math.abs(n-i)));break;case 3:if(e.shape===0)a=o=Math.max(cs(t,n),cs(t,n-i),cs(t-r,n),cs(t-r,n-i));else if(e.shape===1){var s=Math.max(Math.abs(n),Math.abs(n-i))/Math.max(Math.abs(t),Math.abs(t-r)),d=ls(r,i,t,n,!1),l=d[0],u=d[1];a=cs(l-t,(u-n)/s),o=s*a}}return Array.isArray(e.size)&&(a=L(e.size[0],r),o=e.size.length===2?L(e.size[1],i):a),[a,o]},ds=function(e,t){var n=_o(180),r=[];return eo(t).forEach(function(t,i){if(i===0){var a=t[0];if(a.type===20&&a.value===`to`){n=go(t);return}if(ho(a)){n=mo.parse(e,a);return}}var o=is(e,t);r.push(o)}),{angle:n,stops:r,type:1}},fs=function(e,t){var n=_o(180),r=[];return eo(t).forEach(function(t,i){if(i===0){var a=t[0];if(a.type===20&&[`top`,`left`,`right`,`bottom`].indexOf(a.value)!==-1){n=go(t);return}if(ho(a)){n=(mo.parse(e,a)+_o(270))%_o(360);return}}var o=is(e,t);r.push(o)}),{angle:n,stops:r,type:1}},ps=function(e,t){var n=_o(180),r=[],i=1;return eo(t).forEach(function(t,n){var a=t[0];if(n===0){if(I(a)&&a.value===`linear`){i=1;return}if(I(a)&&a.value===`radial`){i=2;return}}if(a.type===18){if(a.name===`from`){var o=vo.parse(e,a.values[0]);r.push({stop:ao,color:o})}else if(a.name===`to`){var o=vo.parse(e,a.values[0]);r.push({stop:so,color:o})}else if(a.name===`color-stop`){var s=a.values.filter(Ea);if(s.length===2){var o=vo.parse(e,s[1]),c=s[0];Sa(c)&&r.push({stop:{type:16,number:c.number*100,flags:c.flags},color:o})}}}}),i===1?{angle:(n+_o(180))%_o(360),stops:r,type:i}:{size:3,shape:0,stops:r,position:[],type:i}},ms=`closest-side`,hs=`farthest-side`,gs=`closest-corner`,_s=`farthest-corner`,vs=`circle`,ys=`ellipse`,bs=`cover`,xs=`contain`,Ss=function(e,t){var n=0,r=3,i=[],a=[];return eo(t).forEach(function(t,o){var s=!0;if(o===0){var c=!1;s=t.reduce(function(e,t){if(c){if(I(t))switch(t.value){case`center`:return a.push(oo),e;case`top`:case`left`:return a.push(ao),e;case`right`:case`bottom`:return a.push(so),e}else(ro(t)||no(t))&&a.push(t)}else if(I(t))switch(t.value){case vs:return n=0,!1;case ys:return n=1,!1;case`at`:return c=!0,!1;case ms:return r=0,!1;case bs:case hs:return r=1,!1;case xs:case gs:return r=2,!1;case _s:return r=3,!1}else if(no(t)||ro(t))return Array.isArray(r)||(r=[]),r.push(t),!1;return e},s)}if(s){var l=is(e,t);i.push(l)}}),{size:r,shape:n,stops:i,position:a,type:2}},Cs=function(e,t){var n=0,r=3,i=[],a=[];return eo(t).forEach(function(t,o){var s=!0;if(o===0?s=t.reduce(function(e,t){if(I(t))switch(t.value){case`center`:return a.push(oo),!1;case`top`:case`left`:return a.push(ao),!1;case`right`:case`bottom`:return a.push(so),!1}else if(ro(t)||no(t))return a.push(t),!1;return e},s):o===1&&(s=t.reduce(function(e,t){if(I(t))switch(t.value){case vs:return n=0,!1;case ys:return n=1,!1;case xs:case ms:return r=0,!1;case hs:return r=1,!1;case gs:return r=2,!1;case bs:case _s:return r=3,!1}else if(no(t)||ro(t))return Array.isArray(r)||(r=[]),r.push(t),!1;return e},s)),s){var c=is(e,t);i.push(c)}}),{size:r,shape:n,stops:i,position:a,type:2}},ws=function(e){return e.type===1},Ts=function(e){return e.type===2},Es={name:`image`,parse:function(e,t){if(t.type===22){var n={url:t.value,type:0};return e.cache.addImage(t.value),n}if(t.type===18){var r=ec[t.name];if(r===void 0)throw Error(`Attempting to parse an unsupported image function "`+t.name+`"`);return r(e,t.values)}throw Error(`Unsupported image type `+t.type)}},ec={"linear-gradient":ds,"-moz-linear-gradient":fs,"-ms-linear-gradient":fs,"-o-linear-gradient":fs,"-webkit-linear-gradient":fs,"radial-gradient":Ss,"-moz-radial-gradient":Cs,"-ms-radial-gradient":Cs,"-o-radial-gradient":Cs,"-webkit-radial-gradient":Cs,"-webkit-gradient":ps},tc={name:`background-image`,initialValue:`none`,type:1,prefix:!1,parse:function(e,t){if(t.length===0)return[];var n=t[0];return n.type===20&&n.value===`none`?[]:t.filter(function(e){return Ea(e)&&(e.type!==20||e.value!==`none`)&&(e.type!==18||!!ec[e.name])}).map(function(t){return Es.parse(e,t)})}},nc={name:`background-origin`,initialValue:`border-box`,prefix:!1,type:1,parse:function(e,t){return t.map(function(e){if(I(e))switch(e.value){case`padding-box`:return 1;case`content-box`:return 2}return 0})}},rc={name:`background-position`,initialValue:`0% 0%`,type:1,prefix:!1,parse:function(e,t){return eo(t).map(function(e){return e.filter(ro)}).map(io)}},ic={name:`background-repeat`,initialValue:`repeat`,prefix:!1,type:1,parse:function(e,t){return eo(t).map(function(e){return e.filter(I).map(function(e){return e.value}).join(` `)}).map(ac)}},ac=function(e){switch(e){case`no-repeat`:return 1;case`repeat-x`:case`repeat no-repeat`:return 2;case`repeat-y`:case`no-repeat repeat`:return 3;default:return 0}},oc;{let e=oc||={};e.AUTO=`auto`,e.CONTAIN=`contain`,e.COVER=`cover`}var sc={name:`background-size`,initialValue:`0`,prefix:!1,type:1,parse:function(e,t){return eo(t).map(function(e){return e.filter(cc)})}},cc=function(e){return I(e)||ro(e)},lc=function(e){return{name:`border-`+e+`-color`,initialValue:`transparent`,prefix:!1,type:3,format:`color`}},uc=lc(`top`),dc=lc(`right`),fc=lc(`bottom`),pc=lc(`left`),mc=function(e){return{name:`border-radius-`+e,initialValue:`0 0`,prefix:!1,type:1,parse:function(e,t){return io(t.filter(ro))}}},hc=mc(`top-left`),gc=mc(`top-right`),_c=mc(`bottom-right`),vc=mc(`bottom-left`),yc=function(e){return{name:`border-`+e+`-style`,initialValue:`solid`,prefix:!1,type:2,parse:function(e,t){switch(t){case`none`:return 0;case`dashed`:return 2;case`dotted`:return 3;case`double`:return 4}return 1}}},bc=yc(`top`),xc=yc(`right`),Sc=yc(`bottom`),Cc=yc(`left`),wc=function(e){return{name:`border-`+e+`-width`,initialValue:`0`,type:0,prefix:!1,parse:function(e,t){return xa(t)?t.number:0}}},Tc=wc(`top`),Ec=wc(`right`),el=wc(`bottom`),tl=wc(`left`),nl={name:`color`,initialValue:`transparent`,prefix:!1,type:3,format:`color`},rl={name:`direction`,initialValue:`ltr`,prefix:!1,type:2,parse:function(e,t){return+(t===`rtl`)}},il={name:`display`,initialValue:`inline-block`,prefix:!1,type:1,parse:function(e,t){return t.filter(I).reduce(function(e,t){return e|al(t.value)},0)}},al=function(e){switch(e){case`block`:case`-webkit-box`:return 2;case`inline`:return 4;case`run-in`:return 8;case`flow`:return 16;case`flow-root`:return 32;case`table`:return 64;case`flex`:case`-webkit-flex`:return 128;case`grid`:case`-ms-grid`:return 256;case`ruby`:return 512;case`subgrid`:return 1024;case`list-item`:return 2048;case`table-row-group`:return 4096;case`table-header-group`:return 8192;case`table-footer-group`:return 16384;case`table-row`:return 32768;case`table-cell`:return 65536;case`table-column-group`:return 131072;case`table-column`:return 262144;case`table-caption`:return 524288;case`ruby-base`:return 1048576;case`ruby-text`:return 2097152;case`ruby-base-container`:return 4194304;case`ruby-text-container`:return 8388608;case`contents`:return 16777216;case`inline-block`:return 33554432;case`inline-list-item`:return 67108864;case`inline-table`:return 0x8000000;case`inline-flex`:return 268435456;case`inline-grid`:return 536870912}return 0},ol={name:`float`,initialValue:`none`,prefix:!1,type:2,parse:function(e,t){switch(t){case`left`:return 1;case`right`:return 2;case`inline-start`:return 3;case`inline-end`:return 4}return 0}},sl={name:`letter-spacing`,initialValue:`0`,prefix:!1,type:0,parse:function(e,t){return t.type===20&&t.value===`normal`?0:t.type===17||t.type===15?t.number:0}},cl;{let e=cl||={};e.NORMAL=`normal`,e.STRICT=`strict`}var ll={name:`line-break`,initialValue:`normal`,prefix:!1,type:2,parse:function(e,t){return t===`strict`?cl.STRICT:cl.NORMAL}},ul={name:`line-height`,initialValue:`normal`,prefix:!1,type:4},dl=function(e,t){return I(e)&&e.value===`normal`?1.2*t:e.type===17?t*e.number:ro(e)?L(e,t):t},fl={name:`list-style-image`,initialValue:`none`,type:0,prefix:!1,parse:function(e,t){return t.type===20&&t.value===`none`?null:Es.parse(e,t)}},pl={name:`list-style-position`,initialValue:`outside`,prefix:!1,type:2,parse:function(e,t){return t===`inside`?0:1}},ml={name:`list-style-type`,initialValue:`none`,prefix:!1,type:2,parse:function(e,t){switch(t){case`disc`:return 0;case`circle`:return 1;case`square`:return 2;case`decimal`:return 3;case`cjk-decimal`:return 4;case`decimal-leading-zero`:return 5;case`lower-roman`:return 6;case`upper-roman`:return 7;case`lower-greek`:return 8;case`lower-alpha`:return 9;case`upper-alpha`:return 10;case`arabic-indic`:return 11;case`armenian`:return 12;case`bengali`:return 13;case`cambodian`:return 14;case`cjk-earthly-branch`:return 15;case`cjk-heavenly-stem`:return 16;case`cjk-ideographic`:return 17;case`devanagari`:return 18;case`ethiopic-numeric`:return 19;case`georgian`:return 20;case`gujarati`:return 21;case`gurmukhi`:case`hebrew`:return 22;case`hiragana`:return 23;case`hiragana-iroha`:return 24;case`japanese-formal`:return 25;case`japanese-informal`:return 26;case`kannada`:return 27;case`katakana`:return 28;case`katakana-iroha`:return 29;case`khmer`:return 30;case`korean-hangul-formal`:return 31;case`korean-hanja-formal`:return 32;case`korean-hanja-informal`:return 33;case`lao`:return 34;case`lower-armenian`:return 35;case`malayalam`:return 36;case`mongolian`:return 37;case`myanmar`:return 38;case`oriya`:return 39;case`persian`:return 40;case`simp-chinese-formal`:return 41;case`simp-chinese-informal`:return 42;case`tamil`:return 43;case`telugu`:return 44;case`thai`:return 45;case`tibetan`:return 46;case`trad-chinese-formal`:return 47;case`trad-chinese-informal`:return 48;case`upper-armenian`:return 49;case`disclosure-open`:return 50;case`disclosure-closed`:return 51;default:return-1}}},hl=function(e){return{name:`margin-`+e,initialValue:`0`,prefix:!1,type:4}},gl=hl(`top`),_l=hl(`right`),vl=hl(`bottom`),yl=hl(`left`),bl={name:`overflow`,initialValue:`visible`,prefix:!1,type:1,parse:function(e,t){return t.filter(I).map(function(e){switch(e.value){case`hidden`:return 1;case`scroll`:return 2;case`clip`:return 3;case`auto`:return 4;default:return 0}})}},xl={name:`overflow-wrap`,initialValue:`normal`,prefix:!1,type:2,parse:function(e,t){return t===`break-word`?`break-word`:`normal`}},Sl=function(e){return{name:`padding-`+e,initialValue:`0`,prefix:!1,type:3,format:`length-percentage`}},Cl=Sl(`top`),wl=Sl(`right`),Tl=Sl(`bottom`),El=Sl(`left`),eu={name:`text-align`,initialValue:`left`,prefix:!1,type:2,parse:function(e,t){switch(t){case`right`:return 2;case`center`:case`justify`:return 1;default:return 0}}},tu={name:`position`,initialValue:`static`,prefix:!1,type:2,parse:function(e,t){switch(t){case`relative`:return 1;case`absolute`:return 2;case`fixed`:return 3;case`sticky`:return 4}return 0}},nu={name:`text-shadow`,initialValue:`none`,type:1,prefix:!1,parse:function(e,t){return t.length===1&&wa(t[0],`none`)?[]:eo(t).map(function(t){for(var n={color:ts.TRANSPARENT,offsetX:ao,offsetY:ao,blur:ao},r=0,i=0;i<t.length;i++){var a=t[i];no(a)?(r===0?n.offsetX=a:r===1?n.offsetY=a:n.blur=a,r++):n.color=vo.parse(e,a)}return n})}},ru={name:`text-transform`,initialValue:`none`,prefix:!1,type:2,parse:function(e,t){switch(t){case`uppercase`:return 2;case`lowercase`:return 1;case`capitalize`:return 3}return 0}},R={name:`transform`,initialValue:`none`,prefix:!0,type:0,parse:function(e,t){if(t.type===20&&t.value===`none`)return null;if(t.type===18){var n=z[t.name];if(n===void 0)throw Error(`Attempting to parse an unsupported transform function "`+t.name+`"`);return n(t.values)}return null}},z={matrix:function(e){var t=e.filter(function(e){return e.type===17}).map(function(e){return e.number});return t.length===6?t:null},matrix3d:function(e){var t=e.filter(function(e){return e.type===17}).map(function(e){return e.number}),n=t[0],r=t[1];t[2],t[3];var i=t[4],a=t[5];t[6],t[7],t[8],t[9],t[10],t[11];var o=t[12],s=t[13];return t[14],t[15],t.length===16?[n,r,i,a,o,s]:null}},iu={type:16,number:50,flags:pn},au=[iu,iu],ou={name:`transform-origin`,initialValue:`50% 50%`,prefix:!0,type:1,parse:function(e,t){var n=t.filter(ro);return n.length===2?[n[0],n[1]]:au}},su={name:`visible`,initialValue:`none`,prefix:!1,type:2,parse:function(e,t){switch(t){case`hidden`:return 1;case`collapse`:return 2;default:return 0}}},cu;{let e=cu||={};e.NORMAL=`normal`,e.BREAK_ALL=`break-all`,e.KEEP_ALL=`keep-all`}for(var lu={name:`word-break`,initialValue:`normal`,prefix:!1,type:2,parse:function(e,t){switch(t){case`break-all`:return cu.BREAK_ALL;case`keep-all`:return cu.KEEP_ALL;default:return cu.NORMAL}}},uu={name:`z-index`,initialValue:`auto`,prefix:!1,type:0,parse:function(e,t){if(t.type===20)return{auto:!0,order:0};if(Sa(t))return{auto:!1,order:t.number};throw Error(`Invalid z-index number parsed`)}},du={name:`time`,parse:function(e,t){if(t.type===15)switch(t.unit.toLowerCase()){case`s`:return 1e3*t.number;case`ms`:return t.number}throw Error(`Unsupported time type`)}},fu={name:`opacity`,initialValue:`1`,type:0,prefix:!1,parse:function(e,t){return Sa(t)?t.number:1}},pu={name:`text-decoration-color`,initialValue:`transparent`,prefix:!1,type:3,format:`color`},mu={name:`text-decoration-line`,initialValue:`none`,prefix:!1,type:1,parse:function(e,t){return t.filter(I).map(function(e){switch(e.value){case`underline`:return 1;case`overline`:return 2;case`line-through`:return 3;case`none`:return 4}return 0}).filter(function(e){return e!==0})}},hu={name:`font-family`,initialValue:``,prefix:!1,type:1,parse:function(e,t){var n=[],r=[];return t.forEach(function(e){switch(e.type){case 20:case 0:n.push(e.value);break;case 17:n.push(e.number.toString());break;case 4:r.push(n.join(` `)),n.length=0}}),n.length&&r.push(n.join(` `)),r.map(function(e){return e.indexOf(` `)===-1?e:`'`+e+`'`})}},gu={name:`font-size`,initialValue:`0`,prefix:!1,type:3,format:`length`},_u={name:`font-weight`,initialValue:`normal`,type:0,prefix:!1,parse:function(e,t){return Sa(t)?t.number:I(t)&&t.value===`bold`?700:400}},vu={name:`font-variant`,initialValue:`none`,type:1,prefix:!1,parse:function(e,t){return t.filter(I).map(function(e){return e.value})}},yu={name:`font-style`,initialValue:`normal`,prefix:!1,type:2,parse:function(e,t){switch(t){case`oblique`:return`oblique`;case`italic`:return`italic`;default:return`normal`}}},bu=function(e,t){return(e&t)!==0},xu={name:`content`,initialValue:`none`,type:1,prefix:!1,parse:function(e,t){if(t.length===0)return[];var n=t[0];return n.type===20&&n.value===`none`?[]:t}},Su={name:`counter-increment`,initialValue:`none`,prefix:!0,type:1,parse:function(e,t){if(t.length===0)return null;var n=t[0];if(n.type===20&&n.value===`none`)return null;for(var r=[],i=t.filter(Ta),a=0;a<i.length;a++){var o=i[a],s=i[a+1];if(o.type===20){var c=s&&Sa(s)?s.number:1;r.push({counter:o.value,increment:c})}}return r}},Cu={name:`counter-reset`,initialValue:`none`,prefix:!0,type:1,parse:function(e,t){if(t.length===0)return[];for(var n=[],r=t.filter(Ta),i=0;i<r.length;i++){var a=r[i],o=r[i+1];if(I(a)&&a.value!==`none`){var s=o&&Sa(o)?o.number:0;n.push({counter:a.value,reset:s})}}return n}},wu={name:`duration`,initialValue:`0s`,prefix:!1,type:1,parse:function(e,t){return t.filter(xa).map(function(t){return du.parse(e,t)})}},Tu={name:`quotes`,initialValue:`none`,prefix:!0,type:1,parse:function(e,t){if(t.length===0)return null;var n=t[0];if(n.type===20&&n.value===`none`)return null;var r=[],i=t.filter(Ca);if(i.length%2!=0)return null;for(var a=0;a<i.length;a+=2){var o=i[a].value,s=i[a+1].value;r.push({open:o,close:s})}return r}},Eu=function(e,t,n){if(!e)return``;var r=e[Math.min(t,e.length-1)];return r?n?r.open:r.close:``},ed={name:`box-shadow`,initialValue:`none`,type:1,prefix:!1,parse:function(e,t){return t.length===1&&wa(t[0],`none`)?[]:eo(t).map(function(t){for(var n={color:255,offsetX:ao,offsetY:ao,blur:ao,spread:ao,inset:!1},r=0,i=0;i<t.length;i++){var a=t[i];wa(a,`inset`)?n.inset=!0:no(a)?(r===0?n.offsetX=a:r===1?n.offsetY=a:r===2?n.blur=a:n.spread=a,r++):n.color=vo.parse(e,a)}return n})}},td={name:`paint-order`,initialValue:`normal`,prefix:!1,type:1,parse:function(e,t){var n=[0,1,2],r=[];return t.filter(I).forEach(function(e){switch(e.value){case`stroke`:r.push(1);break;case`fill`:r.push(0);break;case`markers`:r.push(2)}}),n.forEach(function(e){r.indexOf(e)===-1&&r.push(e)}),r}},nd={name:`-webkit-text-stroke-color`,initialValue:`currentcolor`,prefix:!1,type:3,format:`color`},rd={name:`-webkit-text-stroke-width`,initialValue:`0`,type:0,prefix:!1,parse:function(e,t){return xa(t)?t.number:0}},id=function(){function e(e,t){this.animationDuration=B(e,wu,t.animationDuration),this.backgroundClip=B(e,ns,t.backgroundClip),this.backgroundColor=B(e,rs,t.backgroundColor),this.backgroundImage=B(e,tc,t.backgroundImage),this.backgroundOrigin=B(e,nc,t.backgroundOrigin),this.backgroundPosition=B(e,rc,t.backgroundPosition),this.backgroundRepeat=B(e,ic,t.backgroundRepeat),this.backgroundSize=B(e,sc,t.backgroundSize),this.borderTopColor=B(e,uc,t.borderTopColor),this.borderRightColor=B(e,dc,t.borderRightColor),this.borderBottomColor=B(e,fc,t.borderBottomColor),this.borderLeftColor=B(e,pc,t.borderLeftColor),this.borderTopLeftRadius=B(e,hc,t.borderTopLeftRadius),this.borderTopRightRadius=B(e,gc,t.borderTopRightRadius),this.borderBottomRightRadius=B(e,_c,t.borderBottomRightRadius),this.borderBottomLeftRadius=B(e,vc,t.borderBottomLeftRadius),this.borderTopStyle=B(e,bc,t.borderTopStyle),this.borderRightStyle=B(e,xc,t.borderRightStyle),this.borderBottomStyle=B(e,Sc,t.borderBottomStyle),this.borderLeftStyle=B(e,Cc,t.borderLeftStyle),this.borderTopWidth=B(e,Tc,t.borderTopWidth),this.borderRightWidth=B(e,Ec,t.borderRightWidth),this.borderBottomWidth=B(e,el,t.borderBottomWidth),this.borderLeftWidth=B(e,tl,t.borderLeftWidth),this.boxShadow=B(e,ed,t.boxShadow),this.color=B(e,nl,t.color),this.direction=B(e,rl,t.direction),this.display=B(e,il,t.display),this.float=B(e,ol,t.cssFloat),this.fontFamily=B(e,hu,t.fontFamily),this.fontSize=B(e,gu,t.fontSize),this.fontStyle=B(e,yu,t.fontStyle),this.fontVariant=B(e,vu,t.fontVariant),this.fontWeight=B(e,_u,t.fontWeight),this.letterSpacing=B(e,sl,t.letterSpacing),this.lineBreak=B(e,ll,t.lineBreak),this.lineHeight=B(e,ul,t.lineHeight),this.listStyleImage=B(e,fl,t.listStyleImage),this.listStylePosition=B(e,pl,t.listStylePosition),this.listStyleType=B(e,ml,t.listStyleType),this.marginTop=B(e,gl,t.marginTop),this.marginRight=B(e,_l,t.marginRight),this.marginBottom=B(e,vl,t.marginBottom),this.marginLeft=B(e,yl,t.marginLeft),this.opacity=B(e,fu,t.opacity);var n=B(e,bl,t.overflow);this.overflowX=n[0],this.overflowY=n[+(n.length>1)],this.overflowWrap=B(e,xl,t.overflowWrap),this.paddingTop=B(e,Cl,t.paddingTop),this.paddingRight=B(e,wl,t.paddingRight),this.paddingBottom=B(e,Tl,t.paddingBottom),this.paddingLeft=B(e,El,t.paddingLeft),this.paintOrder=B(e,td,t.paintOrder),this.position=B(e,tu,t.position),this.textAlign=B(e,eu,t.textAlign),this.textDecorationColor=B(e,pu,t.textDecorationColor??t.color),this.textDecorationLine=B(e,mu,t.textDecorationLine??t.textDecoration),this.textShadow=B(e,nu,t.textShadow),this.textTransform=B(e,ru,t.textTransform),this.transform=B(e,R,t.transform),this.transformOrigin=B(e,ou,t.transformOrigin),this.visibility=B(e,su,t.visibility),this.webkitTextStrokeColor=B(e,nd,t.webkitTextStrokeColor),this.webkitTextStrokeWidth=B(e,rd,t.webkitTextStrokeWidth),this.wordBreak=B(e,lu,t.wordBreak),this.zIndex=B(e,uu,t.zIndex)}return e.prototype.isVisible=function(){return this.display>0&&this.opacity>0&&this.visibility===0},e.prototype.isTransparent=function(){return yo(this.backgroundColor)},e.prototype.isTransformed=function(){return this.transform!==null},e.prototype.isPositioned=function(){return this.position!==0},e.prototype.isPositionedWithZIndex=function(){return this.isPositioned()&&!this.zIndex.auto},e.prototype.isFloating=function(){return this.float!==0},e.prototype.isInlineLevel=function(){return bu(this.display,4)||bu(this.display,33554432)||bu(this.display,268435456)||bu(this.display,536870912)||bu(this.display,67108864)||bu(this.display,0x8000000)},e}(),ad=function(e,t){this.content=B(e,xu,t.content),this.quotes=B(e,Tu,t.quotes)},od=function(e,t){this.counterIncrement=B(e,Su,t.counterIncrement),this.counterReset=B(e,Cu,t.counterReset)},B=function(e,t,n){var r=new ya,i=n==null?t.initialValue:n.toString();r.write(i);var a=new ba(r.read());switch(t.type){case 2:var o=a.parseComponentValue();return t.parse(e,I(o)?o.value:t.initialValue);case 0:return t.parse(e,a.parseComponentValue());case 1:return t.parse(e,a.parseComponentValues());case 4:return a.parseComponentValue();case 3:switch(t.format){case`angle`:return mo.parse(e,a.parseComponentValue());case`color`:return vo.parse(e,a.parseComponentValue());case`image`:return Es.parse(e,a.parseComponentValue());case`length`:var s=a.parseComponentValue();return no(s)?s:ao;case`length-percentage`:var c=a.parseComponentValue();return ro(c)?c:ao;case`time`:return du.parse(e,a.parseComponentValue())}}},sd=`data-html2canvas-debug`,cd=function(e){switch(e.getAttribute(sd)){case`all`:return 1;case`clone`:return 2;case`parse`:return 3;case`render`:return 4;default:return 0}},ld=function(e,t){var n=cd(e);return n===1||t===n},ud=function(e,t){this.context=e,this.textNodes=[],this.elements=[],this.flags=0,ld(t,3),this.styles=new id(e,window.getComputedStyle(t,null)),Sm(t)&&(this.styles.animationDuration.some(function(e){return e>0})&&(t.style.animationDuration=`0s`),this.styles.transform!==null&&(t.style.transform=`none`)),this.bounds=s(this.context,t),ld(t,4)&&(this.flags|=16)},dd=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/`,fd=typeof Uint8Array>`u`?[]:new Uint8Array(256),pd=0;pd<dd.length;pd++)fd[dd.charCodeAt(pd)]=pd;for(var md=function(e){var t=e.length*.75,n=e.length,r,i=0,a,o,s,c;e[e.length-1]===`=`&&(t--,e[e.length-2]===`=`&&t--);var l=typeof ArrayBuffer<`u`&&typeof Uint8Array<`u`&&Uint8Array.prototype.slice!==void 0?new ArrayBuffer(t):Array(t),u=Array.isArray(l)?l:new Uint8Array(l);for(r=0;r<n;r+=4)a=fd[e.charCodeAt(r)],o=fd[e.charCodeAt(r+1)],s=fd[e.charCodeAt(r+2)],c=fd[e.charCodeAt(r+3)],u[i++]=a<<2|o>>4,u[i++]=(o&15)<<4|s>>2,u[i++]=(s&3)<<6|c&63;return l},hd=function(e){for(var t=e.length,n=[],r=0;r<t;r+=2)n.push(e[r+1]<<8|e[r]);return n},gd=function(e){for(var t=e.length,n=[],r=0;r<t;r+=4)n.push(e[r+3]<<24|e[r+2]<<16|e[r+1]<<8|e[r]);return n},_d=5,vd=11,yd=2,bd=vd-_d,xd=65536>>_d,Sd=(1<<_d)-1,Cd=xd+(1024>>_d)+32,wd=65536>>vd,Td=(1<<bd)-1,Ed=function(e,t,n){return e.slice?e.slice(t,n):new Uint16Array(Array.prototype.slice.call(e,t,n))},ef=function(e,t,n){return e.slice?e.slice(t,n):new Uint32Array(Array.prototype.slice.call(e,t,n))},tf=function(e,t){var n=md(e),r=Array.isArray(n)?gd(n):new Uint32Array(n),i=Array.isArray(n)?hd(n):new Uint16Array(n),a=Ed(i,12,r[4]/2),o=r[5]===2?Ed(i,(24+r[4])/2):ef(r,Math.ceil((24+r[4])/4));return new nf(r[0],r[1],r[2],r[3],a,o)},nf=function(){function e(e,t,n,r,i,a){this.initialValue=e,this.errorValue=t,this.highStart=n,this.highValueIndex=r,this.index=i,this.data=a}return e.prototype.get=function(e){var t;if(e>=0){if(e<55296||e>56319&&e<=65535)return t=this.index[e>>_d],t=(t<<yd)+(e&Sd),this.data[t];if(e<=65535)return t=this.index[xd+(e-55296>>_d)],t=(t<<yd)+(e&Sd),this.data[t];if(e<this.highStart)return t=Cd-wd+(e>>vd),t=this.index[t],t+=e>>_d&Td,t=this.index[t],t=(t<<yd)+(e&Sd),this.data[t];if(e<=1114111)return this.data[this.highValueIndex]}return this.errorValue},e}(),rf=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/`,af=typeof Uint8Array>`u`?[]:new Uint8Array(256),of=0;of<rf.length;of++)af[rf.charCodeAt(of)]=of;var sf=1,cf=2,lf=3,uf=4,df=5,ff=7,pf=8,mf=9,hf=10,gf=11,_f=12,vf=13,yf=14,bf=15,xf=function(e){for(var t=[],n=0,r=e.length;n<r;){var i=e.charCodeAt(n++);if(i>=55296&&i<=56319&&n<r){var a=e.charCodeAt(n++);(a&64512)==56320?t.push(((i&1023)<<10)+(a&1023)+65536):(t.push(i),n--)}else t.push(i)}return t},Sf=function(){var e=[...arguments];if(String.fromCodePoint)return String.fromCodePoint.apply(String,e);var t=e.length;if(!t)return``;for(var n=[],r=-1,i=``;++r<t;){var a=e[r];a<=65535?n.push(a):(a-=65536,n.push((a>>10)+55296,a%1024+56320)),(r+1===t||n.length>16384)&&(i+=String.fromCharCode.apply(String,n),n.length=0)}return i},Cf=tf(`AAAAAAAAAAAAEA4AGBkAAFAaAAACAAAAAAAIABAAGAAwADgACAAQAAgAEAAIABAACAAQAAgAEAAIABAACAAQAAgAEAAIABAAQABIAEQATAAIABAACAAQAAgAEAAIABAAVABcAAgAEAAIABAACAAQAGAAaABwAHgAgACIAI4AlgAIABAAmwCjAKgAsAC2AL4AvQDFAMoA0gBPAVYBWgEIAAgACACMANoAYgFkAWwBdAF8AX0BhQGNAZUBlgGeAaMBlQGWAasBswF8AbsBwwF0AcsBYwHTAQgA2wG/AOMBdAF8AekB8QF0AfkB+wHiAHQBfAEIAAMC5gQIAAsCEgIIAAgAFgIeAggAIgIpAggAMQI5AkACygEIAAgASAJQAlgCYAIIAAgACAAKBQoFCgUTBRMFGQUrBSsFCAAIAAgACAAIAAgACAAIAAgACABdAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABoAmgCrwGvAQgAbgJ2AggAHgEIAAgACADnAXsCCAAIAAgAgwIIAAgACAAIAAgACACKAggAkQKZAggAPADJAAgAoQKkAqwCsgK6AsICCADJAggA0AIIAAgACAAIANYC3gIIAAgACAAIAAgACABAAOYCCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAkASoB+QIEAAgACAA8AEMCCABCBQgACABJBVAFCAAIAAgACAAIAAgACAAIAAgACABTBVoFCAAIAFoFCABfBWUFCAAIAAgACAAIAAgAbQUIAAgACAAIAAgACABzBXsFfQWFBYoFigWKBZEFigWKBYoFmAWfBaYFrgWxBbkFCAAIAAgACAAIAAgACAAIAAgACAAIAMEFCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAMgFCADQBQgACAAIAAgACAAIAAgACAAIAAgACAAIAO4CCAAIAAgAiQAIAAgACABAAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAD0AggACAD8AggACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIANYFCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAMDvwAIAAgAJAIIAAgACAAIAAgACAAIAAgACwMTAwgACAB9BOsEGwMjAwgAKwMyAwsFYgE3A/MEPwMIAEUDTQNRAwgAWQOsAGEDCAAIAAgACAAIAAgACABpAzQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFIQUoBSwFCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABtAwgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABMAEwACAAIAAgACAAIABgACAAIAAgACAC/AAgACAAyAQgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACACAAIAAwAAgACAAIAAgACAAIAAgACAAIAAAARABIAAgACAAIABQASAAIAAgAIABwAEAAjgCIABsAqAC2AL0AigDQAtwC+IJIQqVAZUBWQqVAZUBlQGVAZUBlQGrC5UBlQGVAZUBlQGVAZUBlQGVAXsKlQGVAbAK6wsrDGUMpQzlDJUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAfAKAAuZA64AtwCJALoC6ADwAAgAuACgA/oEpgO6AqsD+AAIAAgAswMIAAgACAAIAIkAuwP5AfsBwwPLAwgACAAIAAgACADRA9kDCAAIAOED6QMIAAgACAAIAAgACADuA/YDCAAIAP4DyQAIAAgABgQIAAgAXQAOBAgACAAIAAgACAAIABMECAAIAAgACAAIAAgACAD8AAQBCAAIAAgAGgQiBCoECAExBAgAEAEIAAgACAAIAAgACAAIAAgACAAIAAgACAA4BAgACABABEYECAAIAAgATAQYAQgAVAQIAAgACAAIAAgACAAIAAgACAAIAFoECAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAOQEIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAB+BAcACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAEABhgSMBAgACAAIAAgAlAQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAwAEAAQABAADAAMAAwADAAQABAAEAAQABAAEAAQABHATAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAdQMIAAgACAAIAAgACAAIAMkACAAIAAgAfQMIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACACFA4kDCAAIAAgACAAIAOcBCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAIcDCAAIAAgACAAIAAgACAAIAAgACAAIAJEDCAAIAAgACADFAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABgBAgAZgQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAbAQCBXIECAAIAHkECAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABAAJwEQACjBKoEsgQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAC6BMIECAAIAAgACAAIAAgACABmBAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAxwQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAGYECAAIAAgAzgQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAigWKBYoFigWKBYoFigWKBd0FXwUIAOIF6gXxBYoF3gT5BQAGCAaKBYoFigWKBYoFigWKBYoFigWKBYoFigXWBIoFigWKBYoFigWKBYoFigWKBYsFEAaKBYoFigWKBYoFigWKBRQGCACKBYoFigWKBQgACAAIANEECAAIABgGigUgBggAJgYIAC4GMwaKBYoF0wQ3Bj4GigWKBYoFigWKBYoFigWKBYoFigWKBYoFigUIAAgACAAIAAgACAAIAAgAigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWLBf///////wQABAAEAAQABAAEAAQABAAEAAQAAwAEAAQAAgAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAQADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAUAAAAFAAUAAAAFAAUAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUAAQAAAAUABQAFAAUABQAFAAAAAAAFAAUAAAAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAFAAUAAQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABwAFAAUABQAFAAAABwAHAAcAAAAHAAcABwAFAAEAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAFAAcABwAFAAUAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAQABAAAAAAAAAAAAAAAFAAUABQAFAAAABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAHAAcABwAHAAcAAAAHAAcAAAAAAAUABQAHAAUAAQAHAAEABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABwABAAUABQAFAAUAAAAAAAAAAAAAAAEAAQABAAEAAQABAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABwAFAAUAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUAAQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABQANAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAEAAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAABQAHAAUABQAFAAAAAAAAAAcABQAFAAUABQAFAAQABAAEAAQABAAEAAQABAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUAAAAFAAUABQAFAAUAAAAFAAUABQAAAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAAAAAAAAAAAAUABQAFAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAHAAUAAAAHAAcABwAFAAUABQAFAAUABQAFAAUABwAHAAcABwAFAAcABwAAAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABwAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAUABwAHAAUABQAFAAUAAAAAAAcABwAAAAAABwAHAAUAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAABQAFAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAABwAHAAcABQAFAAAAAAAAAAAABQAFAAAAAAAFAAUABQAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAFAAUABQAFAAUAAAAFAAUABwAAAAcABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAFAAUABwAFAAUABQAFAAAAAAAHAAcAAAAAAAcABwAFAAAAAAAAAAAAAAAAAAAABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAcABwAAAAAAAAAHAAcABwAAAAcABwAHAAUAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAABQAHAAcABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABwAHAAcABwAAAAUABQAFAAAABQAFAAUABQAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAcABQAHAAcABQAHAAcAAAAFAAcABwAAAAcABwAFAAUAAAAAAAAAAAAAAAAAAAAFAAUAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAUABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAFAAcABwAFAAUABQAAAAUAAAAHAAcABwAHAAcABwAHAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAHAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAABwAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAUAAAAFAAAAAAAAAAAABwAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABwAFAAUABQAFAAUAAAAFAAUAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABwAFAAUABQAFAAUABQAAAAUABQAHAAcABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABQAFAAAAAAAAAAAABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAcABQAFAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAHAAUABQAFAAUABQAFAAUABwAHAAcABwAHAAcABwAHAAUABwAHAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABwAHAAcABwAFAAUABwAHAAcAAAAAAAAAAAAHAAcABQAHAAcABwAHAAcABwAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAcABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABQAHAAUABQAFAAUABQAFAAUAAAAFAAAABQAAAAAABQAFAAUABQAFAAUABQAFAAcABwAHAAcABwAHAAUABQAFAAUABQAFAAUABQAFAAUAAAAAAAUABQAFAAUABQAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABwAFAAcABwAHAAcABwAFAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAUABQAFAAUABwAHAAUABQAHAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAcABQAFAAcABwAHAAUABwAFAAUABQAHAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAcABwAHAAcABwAHAAUABQAFAAUABQAFAAUABQAHAAcABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAcABQAFAAUABQAFAAUABQAAAAAAAAAAAAUAAAAAAAAAAAAAAAAABQAAAAAABwAFAAUAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUAAAAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAABQAAAAAAAAAFAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAUABQAHAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAHAAcABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAHAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAcABwAFAAUABQAFAAcABwAFAAUABwAHAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAcABwAFAAUABwAHAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAFAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAFAAUABQAAAAAABQAFAAAAAAAAAAAAAAAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABQAFAAcABwAAAAAAAAAAAAAABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAFAAcABwAFAAcABwAAAAcABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAAAAAAAAAAAAAAAAAFAAUABQAAAAUABQAAAAAAAAAAAAAABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABQAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABwAFAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAcABQAFAAUABQAFAAUABQAFAAUABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAHAAcABQAHAAUABQAAAAAAAAAAAAAAAAAFAAAABwAHAAcABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABwAHAAcABwAAAAAABwAHAAAAAAAHAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAAAAAAFAAUABQAFAAUABQAFAAAAAAAAAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAFAAUABQAFAAUABwAHAAUABQAFAAcABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAHAAcABQAFAAUABQAFAAUABwAFAAcABwAFAAcABQAFAAcABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAHAAcABQAFAAUABQAAAAAABwAHAAcABwAFAAUABwAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAHAAUABQAFAAUABQAFAAUABQAHAAcABQAHAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABwAFAAcABwAFAAUABQAFAAUABQAHAAUAAAAAAAAAAAAAAAAAAAAAAAcABwAFAAUABQAFAAcABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAFAAUABQAFAAUABQAHAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAFAAAAAAAFAAUABwAHAAcABwAFAAAAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABwAHAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABQAFAAUABQAFAAUABQAAAAUABQAFAAUABQAFAAcABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAAAHAAUABQAFAAUABQAFAAUABwAFAAUABwAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUAAAAAAAAABQAAAAUABQAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAHAAcAAAAFAAUAAAAHAAcABQAHAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABwAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAAAAAAAAAAAAAAAAAAABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAUABQAFAAAAAAAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAABQAFAAUABQAFAAUABQAAAAUABQAAAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAFAAUABQAFAAUADgAOAA4ADgAOAA4ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAAAAAAAAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAMAAwADAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkAAAAAAAAAAAAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAAAAAAAAAAAAsADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwACwAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAADgAOAA4AAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAAAA4ADgAOAA4ADgAOAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAAAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAAAA4AAAAOAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAADgAAAAAAAAAAAA4AAAAOAAAAAAAAAAAADgAOAA4AAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAAAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAA4ADgAOAA4ADgAOAA4ADgAOAAAADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4AAAAAAAAAAAAAAAAAAAAAAA4ADgAOAA4ADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAOAA4ADgAOAA4ADgAAAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAAAAAAAAA=`),wf=`×`,Tf=`÷`,Ef=function(e){return Cf.get(e)},ep=function(e,t,n){var r=n-2,i=t[r],a=t[n-1],o=t[n];if(a===cf&&o===lf)return wf;if(a===cf||a===lf||a===uf||o===cf||o===lf||o===uf)return Tf;if(a===pf&&[pf,mf,gf,_f].indexOf(o)!==-1||(a===gf||a===mf)&&(o===mf||o===hf)||(a===_f||a===hf)&&o===hf||o===vf||o===df||o===ff||a===sf)return wf;if(a===vf&&o===yf){for(;i===df;)i=t[--r];if(i===yf)return wf}if(a===bf&&o===bf){for(var s=0;i===bf;)s++,i=t[--r];if(s%2==0)return wf}return Tf},tp=function(e){var t=xf(e),n=t.length,r=0,i=0,a=t.map(Ef);return{next:function(){if(r>=n)return{done:!0,value:null};for(var e=wf;r<n&&(e=ep(t,a,++r))===wf;);if(e!==wf||r===n){var o=Sf.apply(null,t.slice(i,r));return i=r,{value:o,done:!1}}return{done:!0,value:null}}}},np=function(e){for(var t=tp(e),n=[],r;!(r=t.next()).done;)r.value&&n.push(r.value.slice());return n},rp=function(e){if(e.createRange){var t=e.createRange();if(t.getBoundingClientRect){var n=e.createElement(`boundtest`);n.style.height=`123px`,n.style.display=`block`,e.body.appendChild(n),t.selectNode(n);var r=t.getBoundingClientRect(),i=Math.round(r.height);if(e.body.removeChild(n),i===123)return!0}}return!1},ip=function(e){var t=e.createElement(`boundtest`);t.style.width=`50px`,t.style.display=`block`,t.style.fontSize=`12px`,t.style.letterSpacing=`0px`,t.style.wordSpacing=`0px`,e.body.appendChild(t);var n=e.createRange();t.innerHTML=typeof``.repeat==`function`?`&#128104;`.repeat(10):``;var r=t.firstChild,i=l(r.data).map(function(e){return u(e)}),a=0,o={},s=i.every(function(e,t){n.setStart(r,a),n.setEnd(r,a+e.length);var i=n.getBoundingClientRect();a+=e.length;var s=i.x>o.x||i.y>o.y;return o=i,t===0||s});return e.body.removeChild(t),s},ap=function(){return new Image().crossOrigin!==void 0},op=function(){return typeof new XMLHttpRequest().responseType==`string`},sp=function(e){var t=new Image,n=e.createElement(`canvas`),r=n.getContext(`2d`);if(!r)return!1;t.src=`data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'></svg>`;try{r.drawImage(t,0,0),n.toDataURL()}catch{return!1}return!0},cp=function(e){return e[0]===0&&e[1]===255&&e[2]===0&&e[3]===255},lp=function(e){var t=e.createElement(`canvas`),n=100;t.width=n,t.height=n;var r=t.getContext(`2d`);if(!r)return Promise.reject(!1);r.fillStyle=`rgb(0, 255, 0)`,r.fillRect(0,0,n,n);var i=new Image,a=t.toDataURL();i.src=a;var o=up(n,n,0,0,i);return r.fillStyle=`red`,r.fillRect(0,0,n,n),dp(o).then(function(t){r.drawImage(t,0,0);var i=r.getImageData(0,0,n,n).data;r.fillStyle=`red`,r.fillRect(0,0,n,n);var o=e.createElement(`div`);return o.style.backgroundImage=`url(`+a+`)`,o.style.height=n+`px`,cp(i)?dp(up(n,n,0,0,o)):Promise.reject(!1)}).then(function(e){return r.drawImage(e,0,0),cp(r.getImageData(0,0,n,n).data)}).catch(function(){return!1})},up=function(e,t,n,r,i){var a=`http://www.w3.org/2000/svg`,o=document.createElementNS(a,`svg`),s=document.createElementNS(a,`foreignObject`);return o.setAttributeNS(null,`width`,e.toString()),o.setAttributeNS(null,`height`,t.toString()),s.setAttributeNS(null,`width`,`100%`),s.setAttributeNS(null,`height`,`100%`),s.setAttributeNS(null,`x`,n.toString()),s.setAttributeNS(null,`y`,r.toString()),s.setAttributeNS(null,`externalResourcesRequired`,`true`),o.appendChild(s),s.appendChild(i),o},dp=function(e){return new Promise(function(t,n){var r=new Image;r.onload=function(){return t(r)},r.onerror=n,r.src=`data:image/svg+xml;charset=utf-8,`+encodeURIComponent(new XMLSerializer().serializeToString(e))})},fp={get SUPPORT_RANGE_BOUNDS(){var e=rp(document);return Object.defineProperty(fp,"SUPPORT_RANGE_BOUNDS",{value:e}),e},get SUPPORT_WORD_BREAKING(){var e=fp.SUPPORT_RANGE_BOUNDS&&ip(document);return Object.defineProperty(fp,"SUPPORT_WORD_BREAKING",{value:e}),e},get SUPPORT_SVG_DRAWING(){var e=sp(document);return Object.defineProperty(fp,"SUPPORT_SVG_DRAWING",{value:e}),e},get SUPPORT_FOREIGNOBJECT_DRAWING(){var e=typeof Array.from==`function`&&typeof window.fetch==`function`?lp(document):Promise.resolve(!1);return Object.defineProperty(fp,"SUPPORT_FOREIGNOBJECT_DRAWING",{value:e}),e},get SUPPORT_CORS_IMAGES(){var e=ap();return Object.defineProperty(fp,"SUPPORT_CORS_IMAGES",{value:e}),e},get SUPPORT_RESPONSE_TYPE(){var e=op();return Object.defineProperty(fp,"SUPPORT_RESPONSE_TYPE",{value:e}),e},get SUPPORT_CORS_XHR(){var e=`withCredentials`in new XMLHttpRequest;return Object.defineProperty(fp,"SUPPORT_CORS_XHR",{value:e}),e},get SUPPORT_NATIVE_TEXT_SEGMENTATION(){var e=!!(typeof Intl<`u`&&Intl.Segmenter);return Object.defineProperty(fp,"SUPPORT_NATIVE_TEXT_SEGMENTATION",{value:e}),e}},V=function(e,t){this.text=e,this.bounds=t},H=function(e,t,n,r){var i=_p(t,n),a=[],s=0;return i.forEach(function(t){if(n.textDecorationLine.length||t.trim().length>0){if(fp.SUPPORT_RANGE_BOUNDS){var i=mp(r,s,t.length).getClientRects();if(i.length>1){var c=hp(t),l=0;c.forEach(function(t){a.push(new V(t,o.fromDOMRectList(e,mp(r,l+s,t.length).getClientRects()))),l+=t.length})}else a.push(new V(t,o.fromDOMRectList(e,i)))}else{var u=r.splitText(t.length);a.push(new V(t,pp(e,r))),r=u}}else fp.SUPPORT_RANGE_BOUNDS||(r=r.splitText(t.length));s+=t.length}),a},pp=function(e,t){var n=t.ownerDocument;if(n){var r=n.createElement(`html2canvaswrapper`);r.appendChild(t.cloneNode(!0));var i=t.parentNode;if(i){i.replaceChild(r,t);var a=s(e,r);return r.firstChild&&i.replaceChild(r.firstChild,r),a}}return o.EMPTY},mp=function(e,t,n){var r=e.ownerDocument;if(!r)throw Error(`Node has no owner document`);var i=r.createRange();return i.setStart(e,t),i.setEnd(e,t+n),i},hp=function(e){if(fp.SUPPORT_NATIVE_TEXT_SEGMENTATION){var t=new Intl.Segmenter(void 0,{granularity:`grapheme`});return Array.from(t.segment(e)).map(function(e){return e.segment})}return np(e)},gp=function(e,t){if(fp.SUPPORT_NATIVE_TEXT_SEGMENTATION){var n=new Intl.Segmenter(void 0,{granularity:`word`});return Array.from(n.segment(e)).map(function(e){return e.segment})}return yp(e,t)},_p=function(e,t){return t.letterSpacing===0?gp(e,t):hp(e)},vp=[32,160,4961,65792,65793,4153,4241],yp=function(e,t){for(var n=un(e,{lineBreak:t.lineBreak,wordBreak:t.overflowWrap===`break-word`?`break-word`:t.wordBreak}),r=[],i,a=function(){if(i.value){var e=l(i.value.slice()),t=``;e.forEach(function(e){vp.indexOf(e)===-1?t+=u(e):(t.length&&r.push(t),r.push(u(e)),t=``)}),t.length&&r.push(t)}};!(i=n.next()).done;)a();return r},bp=function(e,t,n){this.text=xp(t.data,n.textTransform),this.textBounds=H(e,this.text,n,t)},xp=function(e,t){switch(t){case 1:return e.toLowerCase();case 3:return e.replace(Sp,Cp);case 2:return e.toUpperCase();default:return e}},Sp=/(^|\s|:|-|\(|\))([a-z])/g,Cp=function(e,t,n){return e.length>0?t+n.toUpperCase():e},wp=function(e){t(n,e);function n(t,n){var r=e.call(this,t,n)||this;return r.src=n.currentSrc||n.src,r.intrinsicWidth=n.naturalWidth,r.intrinsicHeight=n.naturalHeight,r.context.cache.addImage(r.src),r}return n}(ud),Tp=function(e){t(n,e);function n(t,n){var r=e.call(this,t,n)||this;return r.canvas=n,r.intrinsicWidth=n.width,r.intrinsicHeight=n.height,r}return n}(ud),Ep=function(e){t(n,e);function n(t,n){var r=e.call(this,t,n)||this,i=new XMLSerializer,a=s(t,n);return n.setAttribute(`width`,a.width+`px`),n.setAttribute(`height`,a.height+`px`),r.svg=`data:image/svg+xml,`+encodeURIComponent(i.serializeToString(n)),r.intrinsicWidth=n.width.baseVal.value,r.intrinsicHeight=n.height.baseVal.value,r.context.cache.addImage(r.svg),r}return n}(ud),em=function(e){t(n,e);function n(t,n){var r=e.call(this,t,n)||this;return r.value=n.value,r}return n}(ud),tm=function(e){t(n,e);function n(t,n){var r=e.call(this,t,n)||this;return r.start=n.start,r.reversed=typeof n.reversed==`boolean`&&n.reversed===!0,r}return n}(ud),nm=[{type:15,flags:0,unit:`px`,number:3}],rm=[{type:16,flags:0,number:50}],im=function(e){return e.width>e.height?new o(e.left+(e.width-e.height)/2,e.top,e.height,e.height):e.width<e.height?new o(e.left,e.top+(e.height-e.width)/2,e.width,e.width):e},am=function(e){var t=e.type===cm?Array(e.value.length+1).join(`•`):e.value;return t.length===0?e.placeholder||``:t},om=`checkbox`,sm=`radio`,cm=`password`,lm=707406591,um=function(e){t(n,e);function n(t,n){var r=e.call(this,t,n)||this;switch(r.type=n.type.toLowerCase(),r.checked=n.checked,r.value=am(n),(r.type===om||r.type===sm)&&(r.styles.backgroundColor=0xdededeff,r.styles.borderTopColor=r.styles.borderRightColor=r.styles.borderBottomColor=r.styles.borderLeftColor=0xa5a5a5ff,r.styles.borderTopWidth=r.styles.borderRightWidth=r.styles.borderBottomWidth=r.styles.borderLeftWidth=1,r.styles.borderTopStyle=r.styles.borderRightStyle=r.styles.borderBottomStyle=r.styles.borderLeftStyle=1,r.styles.backgroundClip=[0],r.styles.backgroundOrigin=[0],r.bounds=im(r.bounds)),r.type){case om:r.styles.borderTopRightRadius=r.styles.borderTopLeftRadius=r.styles.borderBottomRightRadius=r.styles.borderBottomLeftRadius=nm;break;case sm:r.styles.borderTopRightRadius=r.styles.borderTopLeftRadius=r.styles.borderBottomRightRadius=r.styles.borderBottomLeftRadius=rm}return r}return n}(ud),dm=function(e){t(n,e);function n(t,n){var r=e.call(this,t,n)||this,i=n.options[n.selectedIndex||0];return r.value=i&&i.text||``,r}return n}(ud),fm=function(e){t(n,e);function n(t,n){var r=e.call(this,t,n)||this;return r.value=n.value,r}return n}(ud),pm=function(e){t(n,e);function n(t,n){var r=e.call(this,t,n)||this;r.src=n.src,r.width=parseInt(n.width,10)||0,r.height=parseInt(n.height,10)||0,r.backgroundColor=r.styles.backgroundColor;try{if(n.contentWindow&&n.contentWindow.document&&n.contentWindow.document.documentElement){r.tree=_m(t,n.contentWindow.document.documentElement);var i=n.contentWindow.document.documentElement?es(t,getComputedStyle(n.contentWindow.document.documentElement).backgroundColor):ts.TRANSPARENT,a=n.contentWindow.document.body?es(t,getComputedStyle(n.contentWindow.document.body).backgroundColor):ts.TRANSPARENT;r.backgroundColor=yo(i)?yo(a)?r.styles.backgroundColor:a:i}}catch{}return r}return n}(ud),mm=[`OL`,`UL`,`MENU`],hm=function(e,t,n,r){for(var i=t.firstChild,a=void 0;i;i=a)if(a=i.nextSibling,bm(i)&&i.data.trim().length>0)n.textNodes.push(new bp(e,i,n.styles));else if(xm(i)){if(dh(i)&&i.assignedNodes)i.assignedNodes().forEach(function(t){return hm(e,t,n,r)});else{var o=gm(e,i);o.styles.isVisible()&&(vm(i,o,r)?o.flags|=4:ym(o.styles)&&(o.flags|=2),mm.indexOf(i.tagName)!==-1&&(o.flags|=8),n.elements.push(o),i.slot,i.shadowRoot?hm(e,i.shadowRoot,o,r):lh(i)||th(i)||uh(i)||hm(e,i,o,r))}}},gm=function(e,t){return ah(t)?new wp(e,t):rh(t)?new Tp(e,t):th(t)?new Ep(e,t):wm(t)?new em(e,t):Tm(t)?new tm(e,t):Em(t)?new um(e,t):uh(t)?new dm(e,t):lh(t)?new fm(e,t):oh(t)?new pm(e,t):new ud(e,t)},_m=function(e,t){var n=gm(e,t);return n.flags|=4,hm(e,t,n,n),n},vm=function(e,t,n){return t.styles.isPositionedWithZIndex()||t.styles.opacity<1||t.styles.isTransformed()||nh(e)&&n.styles.isTransparent()},ym=function(e){return e.isPositioned()||e.isFloating()},bm=function(e){return e.nodeType===Node.TEXT_NODE},xm=function(e){return e.nodeType===Node.ELEMENT_NODE},Sm=function(e){return xm(e)&&e.style!==void 0&&!Cm(e)},Cm=function(e){return typeof e.className==`object`},wm=function(e){return e.tagName===`LI`},Tm=function(e){return e.tagName===`OL`},Em=function(e){return e.tagName===`INPUT`},eh=function(e){return e.tagName===`HTML`},th=function(e){return e.tagName===`svg`},nh=function(e){return e.tagName===`BODY`},rh=function(e){return e.tagName===`CANVAS`},ih=function(e){return e.tagName===`VIDEO`},ah=function(e){return e.tagName===`IMG`},oh=function(e){return e.tagName===`IFRAME`},sh=function(e){return e.tagName===`STYLE`},ch=function(e){return e.tagName===`SCRIPT`},lh=function(e){return e.tagName===`TEXTAREA`},uh=function(e){return e.tagName===`SELECT`},dh=function(e){return e.tagName===`SLOT`},fh=function(e){return e.tagName.indexOf(`-`)>0},ph=function(){function e(){this.counters={}}return e.prototype.getCounterValue=function(e){var t=this.counters[e];return t&&t.length?t[t.length-1]:1},e.prototype.getCounterValues=function(e){return this.counters[e]||[]},e.prototype.pop=function(e){var t=this;e.forEach(function(e){return t.counters[e].pop()})},e.prototype.parse=function(e){var t=this,n=e.counterIncrement,r=e.counterReset,i=!0;n!==null&&n.forEach(function(e){var n=t.counters[e.counter];n&&e.increment!==0&&(i=!1,n.length||n.push(1),n[Math.max(0,n.length-1)]+=e.increment)});var a=[];return i&&r.forEach(function(e){var n=t.counters[e.counter];a.push(e.counter),(n||=t.counters[e.counter]=[]).push(e.reset)}),a},e}(),mh={integers:[1e3,900,500,400,100,90,50,40,10,9,5,4,1],values:[`M`,`CM`,`D`,`CD`,`C`,`XC`,`L`,`XL`,`X`,`IX`,`V`,`IV`,`I`]},hh={integers:[9e3,8e3,7e3,6e3,5e3,4e3,3e3,2e3,1e3,900,800,700,600,500,400,300,200,100,90,80,70,60,50,40,30,20,10,9,8,7,6,5,4,3,2,1],values:`Ք.Փ.Ւ.Ց.Ր.Տ.Վ.Ս.Ռ.Ջ.Պ.Չ.Ո.Շ.Ն.Յ.Մ.Ճ.Ղ.Ձ.Հ.Կ.Ծ.Խ.Լ.Ի.Ժ.Թ.Ը.Է.Զ.Ե.Դ.Գ.Բ.Ա`.split(`.`)},gh={integers:[1e4,9e3,8e3,7e3,6e3,5e3,4e3,3e3,2e3,1e3,400,300,200,100,90,80,70,60,50,40,30,20,19,18,17,16,15,10,9,8,7,6,5,4,3,2,1],values:`י׳.ט׳.ח׳.ז׳.ו׳.ה׳.ד׳.ג׳.ב׳.א׳.ת.ש.ר.ק.צ.פ.ע.ס.נ.מ.ל.כ.יט.יח.יז.טז.טו.י.ט.ח.ז.ו.ה.ד.ג.ב.א`.split(`.`)},_h={integers:[1e4,9e3,8e3,7e3,6e3,5e3,4e3,3e3,2e3,1e3,900,800,700,600,500,400,300,200,100,90,80,70,60,50,40,30,20,10,9,8,7,6,5,4,3,2,1],values:`ჵ.ჰ.ჯ.ჴ.ხ.ჭ.წ.ძ.ც.ჩ.შ.ყ.ღ.ქ.ფ.ჳ.ტ.ს.რ.ჟ.პ.ო.ჲ.ნ.მ.ლ.კ.ი.თ.ჱ.ზ.ვ.ე.დ.გ.ბ.ა`.split(`.`)},vh=function(e,t,n,r,i,a){return e<t||e>n?ig(e,i,a.length>0):r.integers.reduce(function(t,n,i){for(;e>=n;)e-=n,t+=r.values[i];return t},``)+a},yh=function(e,t,n,r){var i=``;do n||e--,i=r(e)+i,e/=t;while(e*t>=t);return i},bh=function(e,t,n,r,i){var a=n-t+1;return(e<0?`-`:``)+(yh(Math.abs(e),a,r,function(e){return u(Math.floor(e%a)+t)})+i)},xh=function(e,t,n){n===void 0&&(n=`. `);var r=t.length;return yh(Math.abs(e),r,!1,function(e){return t[Math.floor(e%r)]})+n},Sh=1,Ch=2,wh=4,Th=8,Eh=function(e,t,n,r,i,a){if(e<-9999||e>9999)return ig(e,4,i.length>0);var o=Math.abs(e),s=i;if(o===0)return t[0]+s;for(var c=0;o>0&&c<=4;c++){var l=o%10;l===0&&bu(a,Sh)&&s!==``?s=t[l]+s:l>1||l===1&&c===0||l===1&&c===1&&bu(a,Ch)||l===1&&c===1&&bu(a,wh)&&e>100||l===1&&c>1&&bu(a,Th)?s=t[l]+(c>0?n[c-1]:``)+s:l===1&&c>0&&(s=n[c-1]+s),o=Math.floor(o/10)}return(e<0?r:``)+s},eg=`十百千萬`,tg=`拾佰仟萬`,ng=`マイナス`,rg=`마이너스`,ig=function(e,t,n){var r=n?`. `:``,i=n?`、`:``,a=n?`, `:``,o=n?` `:``;switch(t){case 0:return`•`+o;case 1:return`◦`+o;case 2:return`◾`+o;case 5:var s=bh(e,48,57,!0,r);return s.length<4?`0`+s:s;case 4:return xh(e,`〇一二三四五六七八九`,i);case 6:return vh(e,1,3999,mh,3,r).toLowerCase();case 7:return vh(e,1,3999,mh,3,r);case 8:return bh(e,945,969,!1,r);case 9:return bh(e,97,122,!1,r);case 10:return bh(e,65,90,!1,r);case 11:return bh(e,1632,1641,!0,r);case 12:case 49:return vh(e,1,9999,hh,3,r);case 35:return vh(e,1,9999,hh,3,r).toLowerCase();case 13:return bh(e,2534,2543,!0,r);case 14:case 30:return bh(e,6112,6121,!0,r);case 15:return xh(e,`子丑寅卯辰巳午未申酉戌亥`,i);case 16:return xh(e,`甲乙丙丁戊己庚辛壬癸`,i);case 17:case 48:return Eh(e,`零一二三四五六七八九`,eg,`負`,i,Ch|wh|Th);case 47:return Eh(e,`零壹貳參肆伍陸柒捌玖`,tg,`負`,i,Sh|Ch|wh|Th);case 42:return Eh(e,`零一二三四五六七八九`,eg,`负`,i,Ch|wh|Th);case 41:return Eh(e,`零壹贰叁肆伍陆柒捌玖`,tg,`负`,i,Sh|Ch|wh|Th);case 26:return Eh(e,`〇一二三四五六七八九`,`十百千万`,ng,i,0);case 25:return Eh(e,`零壱弐参四伍六七八九`,`拾百千万`,ng,i,Sh|Ch|wh);case 31:return Eh(e,`영일이삼사오육칠팔구`,`십백천만`,rg,a,Sh|Ch|wh);case 33:return Eh(e,`零一二三四五六七八九`,`十百千萬`,rg,a,0);case 32:return Eh(e,`零壹貳參四五六七八九`,`拾百千`,rg,a,Sh|Ch|wh);case 18:return bh(e,2406,2415,!0,r);case 20:return vh(e,1,19999,_h,3,r);case 21:return bh(e,2790,2799,!0,r);case 22:return bh(e,2662,2671,!0,r);case 22:return vh(e,1,10999,gh,3,r);case 23:return xh(e,`あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわゐゑをん`);case 24:return xh(e,`いろはにほへとちりぬるをわかよたれそつねならむうゐのおくやまけふこえてあさきゆめみしゑひもせす`);case 27:return bh(e,3302,3311,!0,r);case 28:return xh(e,`アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヰヱヲン`,i);case 29:return xh(e,`イロハニホヘトチリヌルヲワカヨタレソツネナラムウヰノオクヤマケフコエテアサキユメミシヱヒモセス`,i);case 34:return bh(e,3792,3801,!0,r);case 37:return bh(e,6160,6169,!0,r);case 38:return bh(e,4160,4169,!0,r);case 39:return bh(e,2918,2927,!0,r);case 40:return bh(e,1776,1785,!0,r);case 43:return bh(e,3046,3055,!0,r);case 44:return bh(e,3174,3183,!0,r);case 45:return bh(e,3664,3673,!0,r);case 46:return bh(e,3872,3881,!0,r);default:return bh(e,48,57,!0,r)}},ag=`data-html2canvas-ignore`,og=function(){function e(e,t,n){if(this.context=e,this.options=n,this.scrolledElements=[],this.referenceElement=t,this.counters=new ph,this.quoteDepth=0,!t.ownerDocument)throw Error(`Cloned element does not have an owner document`);this.documentElement=this.cloneNode(t.ownerDocument.documentElement,!1)}return e.prototype.toIFrame=function(e,t){var n=this,a=cg(e,t);if(!a.contentWindow)return Promise.reject(`Unable to find iframe window`);var o=e.defaultView.pageXOffset,s=e.defaultView.pageYOffset,c=a.contentWindow,l=c.document,u=dg(a).then(function(){return r(n,void 0,void 0,function(){var e,n;return i(this,function(r){switch(r.label){case 0:return this.scrolledElements.forEach(gg),c&&(c.scrollTo(t.left,t.top),/(iPad|iPhone|iPod)/g.test(navigator.userAgent)&&(c.scrollY!==t.top||c.scrollX!==t.left)&&(this.context.logger.warn(`Unable to restore scroll position for cloned document`),this.context.windowBounds=this.context.windowBounds.add(c.scrollX-t.left,c.scrollY-t.top,0,0))),e=this.options.onclone,(n=this.clonedReferenceElement)===void 0?[2,Promise.reject(`Error finding the `+this.referenceElement.nodeName+` in the cloned document`)]:l.fonts&&l.fonts.ready?[4,l.fonts.ready]:[3,2];case 1:r.sent(),r.label=2;case 2:return/(AppleWebKit)/g.test(navigator.userAgent)?[4,ug(l)]:[3,4];case 3:r.sent(),r.label=4;case 4:return typeof e==`function`?[2,Promise.resolve().then(function(){return e(l,n)}).then(function(){return a})]:[2,a]}})})});return l.open(),l.write(mg(document.doctype)+`<html></html>`),hg(this.referenceElement.ownerDocument,o,s),l.replaceChild(l.adoptNode(this.documentElement),l.documentElement),l.close(),u},e.prototype.createElementClone=function(e){if(ld(e,2),rh(e))return this.createCanvasClone(e);if(ih(e))return this.createVideoClone(e);if(sh(e))return this.createStyleClone(e);var t=e.cloneNode(!1);return ah(t)&&(ah(e)&&e.currentSrc&&e.currentSrc!==e.src&&(t.src=e.currentSrc,t.srcset=``),t.loading===`lazy`&&(t.loading=`eager`)),fh(t)?this.createCustomElementClone(t):t},e.prototype.createCustomElementClone=function(e){var t=document.createElement(`html2canvascustomelement`);return pg(e.style,t),t},e.prototype.createStyleClone=function(e){try{var t=e.sheet;if(t&&t.cssRules){var n=[].slice.call(t.cssRules,0).reduce(function(e,t){return t&&typeof t.cssText==`string`?e+t.cssText:e},``),r=e.cloneNode(!1);return r.textContent=n,r}}catch(e){if(this.context.logger.error(`Unable to access cssRules property`,e),e.name!==`SecurityError`)throw e}return e.cloneNode(!1)},e.prototype.createCanvasClone=function(e){if(this.options.inlineImages&&e.ownerDocument){var t=e.ownerDocument.createElement(`img`);try{return t.src=e.toDataURL(),t}catch{this.context.logger.info(`Unable to inline canvas contents, canvas is tainted`,e)}}var n=e.cloneNode(!1);try{n.width=e.width,n.height=e.height;var r=e.getContext(`2d`),i=n.getContext(`2d`);if(i){if(!this.options.allowTaint&&r)i.putImageData(r.getImageData(0,0,e.width,e.height),0,0);else{var a=e.getContext(`webgl2`)??e.getContext(`webgl`);a&&a.getContextAttributes()?.preserveDrawingBuffer===!1&&this.context.logger.warn(`Unable to clone WebGL context as it has preserveDrawingBuffer=false`,e),i.drawImage(e,0,0)}}return n}catch{this.context.logger.info(`Unable to clone canvas as it is tainted`,e)}return n},e.prototype.createVideoClone=function(e){var t=e.ownerDocument.createElement(`canvas`);t.width=e.offsetWidth,t.height=e.offsetHeight;var n=t.getContext(`2d`);try{return n&&(n.drawImage(e,0,0,t.width,t.height),this.options.allowTaint||n.getImageData(0,0,t.width,t.height)),t}catch{this.context.logger.info(`Unable to clone video as it is tainted`,e)}var r=e.ownerDocument.createElement(`canvas`);return r.width=e.offsetWidth,r.height=e.offsetHeight,r},e.prototype.appendChildNode=function(e,t,n){xm(t)&&(ch(t)||t.hasAttribute(ag)||typeof this.options.ignoreElements==`function`&&this.options.ignoreElements(t))||this.options.copyStyles&&xm(t)&&sh(t)||e.appendChild(this.cloneNode(t,n))},e.prototype.cloneChildNodes=function(e,t,n){for(var r=this,i=e.shadowRoot?e.shadowRoot.firstChild:e.firstChild;i;i=i.nextSibling)if(xm(i)&&dh(i)&&typeof i.assignedNodes==`function`){var a=i.assignedNodes();a.length&&a.forEach(function(e){return r.appendChildNode(t,e,n)})}else this.appendChildNode(t,i,n)},e.prototype.cloneNode=function(e,t){if(bm(e))return document.createTextNode(e.data);if(!e.ownerDocument)return e.cloneNode(!1);var n=e.ownerDocument.defaultView;if(n&&xm(e)&&(Sm(e)||Cm(e))){var r=this.createElementClone(e);r.style.transitionProperty=`none`;var i=n.getComputedStyle(e),a=n.getComputedStyle(e,`:before`),o=n.getComputedStyle(e,`:after`);this.referenceElement===e&&Sm(r)&&(this.clonedReferenceElement=r),nh(r)&&Sg(r);var s=this.counters.parse(new od(this.context,i)),c=this.resolvePseudoContent(e,r,a,sg.BEFORE);fh(e)&&(t=!0),ih(e)||this.cloneChildNodes(e,r,t),c&&r.insertBefore(c,r.firstChild);var l=this.resolvePseudoContent(e,r,o,sg.AFTER);return l&&r.appendChild(l),this.counters.pop(s),(i&&(this.options.copyStyles||Cm(e))&&!oh(e)||t)&&pg(i,r),(e.scrollTop!==0||e.scrollLeft!==0)&&this.scrolledElements.push([r,e.scrollLeft,e.scrollTop]),(lh(e)||uh(e))&&(lh(r)||uh(r))&&(r.value=e.value),r}return e.cloneNode(!1)},e.prototype.resolvePseudoContent=function(e,t,n,r){var i=this;if(n){var a=n.content,o=t.ownerDocument;if(o&&a&&a!==`none`&&a!==`-moz-alt-content`&&n.display!==`none`){this.counters.parse(new od(this.context,n));var s=new ad(this.context,n),c=o.createElement(`html2canvaspseudoelement`);pg(n,c),s.content.forEach(function(t){if(t.type===0)c.appendChild(o.createTextNode(t.value));else if(t.type===22){var n=o.createElement(`img`);n.src=t.value,n.style.opacity=`1`,c.appendChild(n)}else if(t.type===18){if(t.name===`attr`){var r=t.values.filter(I);r.length&&c.appendChild(o.createTextNode(e.getAttribute(r[0].value)||``))}else if(t.name===`counter`){var a=t.values.filter(Ea),l=a[0],u=a[1];if(l&&I(l)){var d=i.counters.getCounterValue(l.value),f=u&&I(u)?ml.parse(i.context,u.value):3;c.appendChild(o.createTextNode(ig(d,f,!1)))}}else if(t.name===`counters`){var p=t.values.filter(Ea),l=p[0],m=p[1],u=p[2];if(l&&I(l)){var h=i.counters.getCounterValues(l.value),g=u&&I(u)?ml.parse(i.context,u.value):3,_=m&&m.type===0?m.value:``,v=h.map(function(e){return ig(e,g,!1)}).join(_);c.appendChild(o.createTextNode(v))}}}else if(t.type===20)switch(t.value){case`open-quote`:c.appendChild(o.createTextNode(Eu(s.quotes,i.quoteDepth++,!0)));break;case`close-quote`:c.appendChild(o.createTextNode(Eu(s.quotes,--i.quoteDepth,!1)));break;default:c.appendChild(o.createTextNode(t.value))}}),c.className=yg+` `+bg;var l=r===sg.BEFORE?` `+yg:` `+bg;return Cm(t)?t.className.baseValue+=l:t.className+=l,c}}},e.destroy=function(e){return e.parentNode?(e.parentNode.removeChild(e),!0):!1},e}(),sg;{let e=sg||={};e[e.BEFORE=0]=`BEFORE`,e[e.AFTER=1]=`AFTER`}var cg=function(e,t){var n=e.createElement(`iframe`);return n.className=`html2canvas-container`,n.style.visibility=`hidden`,n.style.position=`fixed`,n.style.left=`-10000px`,n.style.top=`0px`,n.style.border=`0`,n.width=t.width.toString(),n.height=t.height.toString(),n.scrolling=`no`,n.setAttribute(ag,`true`),e.body.appendChild(n),n},lg=function(e){return new Promise(function(t){e.complete?t():e.src?(e.onload=t,e.onerror=t):t()})},ug=function(e){return Promise.all([].slice.call(e.images,0).map(lg))},dg=function(e){return new Promise(function(t,n){var r=e.contentWindow;if(!r)return n(`No window assigned for iframe`);var i=r.document;r.onload=e.onload=function(){r.onload=e.onload=null;var n=setInterval(function(){i.body.childNodes.length>0&&i.readyState===`complete`&&(clearInterval(n),t(e))},50)}})},fg=[`all`,`d`,`content`],pg=function(e,t){for(var n=e.length-1;n>=0;n--){var r=e.item(n);fg.indexOf(r)===-1&&t.style.setProperty(r,e.getPropertyValue(r))}return t},mg=function(e){var t=``;return e&&(t+=`<!DOCTYPE `,e.name&&(t+=e.name),e.internalSubset&&(t+=e.internalSubset),e.publicId&&(t+=`"`+e.publicId+`"`),e.systemId&&(t+=`"`+e.systemId+`"`),t+=`>`),t},hg=function(e,t,n){e&&e.defaultView&&(t!==e.defaultView.pageXOffset||n!==e.defaultView.pageYOffset)&&e.defaultView.scrollTo(t,n)},gg=function(e){var t=e[0],n=e[1],r=e[2];t.scrollLeft=n,t.scrollTop=r},_g=`:before`,vg=`:after`,yg=`___html2canvas___pseudoelement_before`,bg=`___html2canvas___pseudoelement_after`,xg=`{
    content: "" !important;
    display: none !important;
}`,Sg=function(e){Cg(e,`.`+yg+_g+xg+`
         .`+bg+vg+xg)},Cg=function(e,t){var n=e.ownerDocument;if(n){var r=n.createElement(`style`);r.textContent=t,e.appendChild(r)}},wg=function(){function e(){}return e.getOrigin=function(t){var n=e._link;return n?(n.href=t,n.href=n.href,n.protocol+n.hostname+n.port):`about:blank`},e.isSameOrigin=function(t){return e.getOrigin(t)===e._origin},e.setContext=function(t){e._link=t.document.createElement(`a`),e._origin=e.getOrigin(t.location.href)},e._origin=`about:blank`,e}(),Tg=function(){function e(e,t){this.context=e,this._options=t,this._cache={}}return e.prototype.addImage=function(e){var t=Promise.resolve();return this.has(e)||(a_(e)||n_(e))&&(this._cache[e]=this.loadImage(e)).catch(function(){}),t},e.prototype.match=function(e){return this._cache[e]},e.prototype.loadImage=function(e){return r(this,void 0,void 0,function(){var t,n,r,a,o=this;return i(this,function(i){switch(i.label){case 0:return t=wg.isSameOrigin(e),n=!r_(e)&&this._options.useCORS===!0&&fp.SUPPORT_CORS_IMAGES&&!t,r=!r_(e)&&!t&&!a_(e)&&typeof this._options.proxy==`string`&&fp.SUPPORT_CORS_XHR&&!n,!t&&this._options.allowTaint===!1&&!r_(e)&&!a_(e)&&!r&&!n?[2]:(a=e,r?[4,this.proxy(a)]:[3,2]);case 1:a=i.sent(),i.label=2;case 2:return this.context.logger.debug(`Added image `+e.substring(0,256)),[4,new Promise(function(e,t){var r=new Image;r.onload=function(){return e(r)},r.onerror=t,(i_(a)||n)&&(r.crossOrigin=`anonymous`),r.src=a,r.complete===!0&&setTimeout(function(){return e(r)},500),o._options.imageTimeout>0&&setTimeout(function(){return t(`Timed out (`+o._options.imageTimeout+`ms) loading image`)},o._options.imageTimeout)})];case 3:return[2,i.sent()]}})})},e.prototype.has=function(e){return this._cache[e]!==void 0},e.prototype.keys=function(){return Promise.resolve(Object.keys(this._cache))},e.prototype.proxy=function(e){var t=this,n=this._options.proxy;if(!n)throw Error(`No proxy defined`);var r=e.substring(0,256);return new Promise(function(i,a){var o=fp.SUPPORT_RESPONSE_TYPE?`blob`:`text`,s=new XMLHttpRequest;s.onload=function(){if(s.status===200){if(o===`text`)i(s.response);else{var e=new FileReader;e.addEventListener(`load`,function(){return i(e.result)},!1),e.addEventListener(`error`,function(e){return a(e)},!1),e.readAsDataURL(s.response)}}else a(`Failed to proxy resource `+r+` with status code `+s.status)},s.onerror=a;var c=n.indexOf(`?`)>-1?`&`:`?`;if(s.open(`GET`,``+n+c+`url=`+encodeURIComponent(e)+`&responseType=`+o),o!==`text`&&s instanceof XMLHttpRequest&&(s.responseType=o),t._options.imageTimeout){var l=t._options.imageTimeout;s.timeout=l,s.ontimeout=function(){return a(`Timed out (`+l+`ms) proxying `+r)}}s.send()})},e}(),Eg=/^data:image\/svg\+xml/i,e_=/^data:image\/.*;base64,/i,t_=/^data:image\/.*/i,n_=function(e){return fp.SUPPORT_SVG_DRAWING||!o_(e)},r_=function(e){return t_.test(e)},i_=function(e){return e_.test(e)},a_=function(e){return e.substr(0,4)===`blob`},o_=function(e){return e.substr(-3).toLowerCase()===`svg`||Eg.test(e)},U=function(){function e(e,t){this.type=0,this.x=e,this.y=t}return e.prototype.add=function(t,n){return new e(this.x+t,this.y+n)},e}(),s_=function(e,t,n){return new U(e.x+(t.x-e.x)*n,e.y+(t.y-e.y)*n)},c_=function(){function e(e,t,n,r){this.type=1,this.start=e,this.startControl=t,this.endControl=n,this.end=r}return e.prototype.subdivide=function(t,n){var r=s_(this.start,this.startControl,t),i=s_(this.startControl,this.endControl,t),a=s_(this.endControl,this.end,t),o=s_(r,i,t),s=s_(i,a,t),c=s_(o,s,t);return n?new e(this.start,r,o,c):new e(c,s,a,this.end)},e.prototype.add=function(t,n){return new e(this.start.add(t,n),this.startControl.add(t,n),this.endControl.add(t,n),this.end.add(t,n))},e.prototype.reverse=function(){return new e(this.end,this.endControl,this.startControl,this.start)},e}(),l_=function(e){return e.type===1},u_=function(e){var t=e.styles,n=e.bounds,r=co(t.borderTopLeftRadius,n.width,n.height),i=r[0],a=r[1],o=co(t.borderTopRightRadius,n.width,n.height),s=o[0],c=o[1],l=co(t.borderBottomRightRadius,n.width,n.height),u=l[0],d=l[1],f=co(t.borderBottomLeftRadius,n.width,n.height),p=f[0],m=f[1],h=[];h.push((i+s)/n.width),h.push((p+u)/n.width),h.push((a+m)/n.height),h.push((c+d)/n.height);var g=Math.max.apply(Math,h);g>1&&(i/=g,a/=g,s/=g,c/=g,u/=g,d/=g,p/=g,m/=g);var _=n.width-s,v=n.height-d,y=n.width-u,b=n.height-m,x=t.borderTopWidth,S=t.borderRightWidth,C=t.borderBottomWidth,w=t.borderLeftWidth,T=L(t.paddingTop,e.bounds.width),E=L(t.paddingRight,e.bounds.width),ee=L(t.paddingBottom,e.bounds.width),D=L(t.paddingLeft,e.bounds.width);this.topLeftBorderDoubleOuterBox=i>0||a>0?d_(n.left+w/3,n.top+x/3,i-w/3,a-x/3,W.TOP_LEFT):new U(n.left+w/3,n.top+x/3),this.topRightBorderDoubleOuterBox=i>0||a>0?d_(n.left+_,n.top+x/3,s-S/3,c-x/3,W.TOP_RIGHT):new U(n.left+n.width-S/3,n.top+x/3),this.bottomRightBorderDoubleOuterBox=u>0||d>0?d_(n.left+y,n.top+v,u-S/3,d-C/3,W.BOTTOM_RIGHT):new U(n.left+n.width-S/3,n.top+n.height-C/3),this.bottomLeftBorderDoubleOuterBox=p>0||m>0?d_(n.left+w/3,n.top+b,p-w/3,m-C/3,W.BOTTOM_LEFT):new U(n.left+w/3,n.top+n.height-C/3),this.topLeftBorderDoubleInnerBox=i>0||a>0?d_(n.left+w*2/3,n.top+x*2/3,i-w*2/3,a-x*2/3,W.TOP_LEFT):new U(n.left+w*2/3,n.top+x*2/3),this.topRightBorderDoubleInnerBox=i>0||a>0?d_(n.left+_,n.top+x*2/3,s-S*2/3,c-x*2/3,W.TOP_RIGHT):new U(n.left+n.width-S*2/3,n.top+x*2/3),this.bottomRightBorderDoubleInnerBox=u>0||d>0?d_(n.left+y,n.top+v,u-S*2/3,d-C*2/3,W.BOTTOM_RIGHT):new U(n.left+n.width-S*2/3,n.top+n.height-C*2/3),this.bottomLeftBorderDoubleInnerBox=p>0||m>0?d_(n.left+w*2/3,n.top+b,p-w*2/3,m-C*2/3,W.BOTTOM_LEFT):new U(n.left+w*2/3,n.top+n.height-C*2/3),this.topLeftBorderStroke=i>0||a>0?d_(n.left+w/2,n.top+x/2,i-w/2,a-x/2,W.TOP_LEFT):new U(n.left+w/2,n.top+x/2),this.topRightBorderStroke=i>0||a>0?d_(n.left+_,n.top+x/2,s-S/2,c-x/2,W.TOP_RIGHT):new U(n.left+n.width-S/2,n.top+x/2),this.bottomRightBorderStroke=u>0||d>0?d_(n.left+y,n.top+v,u-S/2,d-C/2,W.BOTTOM_RIGHT):new U(n.left+n.width-S/2,n.top+n.height-C/2),this.bottomLeftBorderStroke=p>0||m>0?d_(n.left+w/2,n.top+b,p-w/2,m-C/2,W.BOTTOM_LEFT):new U(n.left+w/2,n.top+n.height-C/2),this.topLeftBorderBox=i>0||a>0?d_(n.left,n.top,i,a,W.TOP_LEFT):new U(n.left,n.top),this.topRightBorderBox=s>0||c>0?d_(n.left+_,n.top,s,c,W.TOP_RIGHT):new U(n.left+n.width,n.top),this.bottomRightBorderBox=u>0||d>0?d_(n.left+y,n.top+v,u,d,W.BOTTOM_RIGHT):new U(n.left+n.width,n.top+n.height),this.bottomLeftBorderBox=p>0||m>0?d_(n.left,n.top+b,p,m,W.BOTTOM_LEFT):new U(n.left,n.top+n.height),this.topLeftPaddingBox=i>0||a>0?d_(n.left+w,n.top+x,Math.max(0,i-w),Math.max(0,a-x),W.TOP_LEFT):new U(n.left+w,n.top+x),this.topRightPaddingBox=s>0||c>0?d_(n.left+Math.min(_,n.width-S),n.top+x,_>n.width+S?0:Math.max(0,s-S),Math.max(0,c-x),W.TOP_RIGHT):new U(n.left+n.width-S,n.top+x),this.bottomRightPaddingBox=u>0||d>0?d_(n.left+Math.min(y,n.width-w),n.top+Math.min(v,n.height-C),Math.max(0,u-S),Math.max(0,d-C),W.BOTTOM_RIGHT):new U(n.left+n.width-S,n.top+n.height-C),this.bottomLeftPaddingBox=p>0||m>0?d_(n.left+w,n.top+Math.min(b,n.height-C),Math.max(0,p-w),Math.max(0,m-C),W.BOTTOM_LEFT):new U(n.left+w,n.top+n.height-C),this.topLeftContentBox=i>0||a>0?d_(n.left+w+D,n.top+x+T,Math.max(0,i-(w+D)),Math.max(0,a-(x+T)),W.TOP_LEFT):new U(n.left+w+D,n.top+x+T),this.topRightContentBox=s>0||c>0?d_(n.left+Math.min(_,n.width+w+D),n.top+x+T,_>n.width+w+D?0:s-w+D,c-(x+T),W.TOP_RIGHT):new U(n.left+n.width-(S+E),n.top+x+T),this.bottomRightContentBox=u>0||d>0?d_(n.left+Math.min(y,n.width-(w+D)),n.top+Math.min(v,n.height+x+T),Math.max(0,u-(S+E)),d-(C+ee),W.BOTTOM_RIGHT):new U(n.left+n.width-(S+E),n.top+n.height-(C+ee)),this.bottomLeftContentBox=p>0||m>0?d_(n.left+w+D,n.top+b,Math.max(0,p-(w+D)),m-(C+ee),W.BOTTOM_LEFT):new U(n.left+w+D,n.top+n.height-(C+ee))},W;{let e=W||={};e[e.TOP_LEFT=0]=`TOP_LEFT`,e[e.TOP_RIGHT=1]=`TOP_RIGHT`,e[e.BOTTOM_RIGHT=2]=`BOTTOM_RIGHT`,e[e.BOTTOM_LEFT=3]=`BOTTOM_LEFT`}var d_=function(e,t,n,r,i){var a=4*((Math.sqrt(2)-1)/3),o=n*a,s=r*a,c=e+n,l=t+r;switch(i){case W.TOP_LEFT:return new c_(new U(e,l),new U(e,l-s),new U(c-o,t),new U(c,t));case W.TOP_RIGHT:return new c_(new U(e,t),new U(e+o,t),new U(c,l-s),new U(c,l));case W.BOTTOM_RIGHT:return new c_(new U(c,t),new U(c,t+s),new U(e+o,l),new U(e,l));case W.BOTTOM_LEFT:default:return new c_(new U(c,l),new U(c-o,l),new U(e,t+s),new U(e,t))}},f_=function(e){return[e.topLeftBorderBox,e.topRightBorderBox,e.bottomRightBorderBox,e.bottomLeftBorderBox]},p_=function(e){return[e.topLeftContentBox,e.topRightContentBox,e.bottomRightContentBox,e.bottomLeftContentBox]},m_=function(e){return[e.topLeftPaddingBox,e.topRightPaddingBox,e.bottomRightPaddingBox,e.bottomLeftPaddingBox]},h_=function(e,t,n){this.offsetX=e,this.offsetY=t,this.matrix=n,this.type=0,this.target=6},g_=function(e,t){this.path=e,this.target=t,this.type=1},__=function(e){this.opacity=e,this.type=2,this.target=6},v_=function(e){return e.type===0},y_=function(e){return e.type===1},b_=function(e){return e.type===2},x_=function(e,t){return e.length===t.length&&e.some(function(e,n){return e===t[n]})},S_=function(e,t,n,r,i){return e.map(function(e,a){switch(a){case 0:return e.add(t,n);case 1:return e.add(t+r,n);case 2:return e.add(t+r,n+i);case 3:return e.add(t,n+i)}return e})},C_=function(e){this.element=e,this.inlineLevel=[],this.nonInlineLevel=[],this.negativeZIndex=[],this.zeroOrAutoZIndexOrTransformedOrOpacity=[],this.positiveZIndex=[],this.nonPositionedFloats=[],this.nonPositionedInlineLevel=[]},w_=function(){function e(e,t){if(this.container=e,this.parent=t,this.effects=[],this.curves=new u_(this.container),this.container.styles.opacity<1&&this.effects.push(new __(this.container.styles.opacity)),this.container.styles.transform!==null){var n=this.container.bounds.left+this.container.styles.transformOrigin[0].number,r=this.container.bounds.top+this.container.styles.transformOrigin[1].number,i=this.container.styles.transform;this.effects.push(new h_(n,r,i))}if(this.container.styles.overflowX!==0){var a=f_(this.curves),o=m_(this.curves);x_(a,o)?this.effects.push(new g_(a,6)):(this.effects.push(new g_(a,2)),this.effects.push(new g_(o,4)))}}return e.prototype.getEffects=function(e){for(var t=[2,3].indexOf(this.container.styles.position)===-1,n=this.parent,r=this.effects.slice(0);n;){var i=n.effects.filter(function(e){return!y_(e)});if(t||n.container.styles.position!==0||!n.parent){if(r.unshift.apply(r,i),t=[2,3].indexOf(n.container.styles.position)===-1,n.container.styles.overflowX!==0){var a=f_(n.curves),o=m_(n.curves);x_(a,o)||r.unshift(new g_(o,6))}}else r.unshift.apply(r,i);n=n.parent}return r.filter(function(t){return bu(t.target,e)})},e}(),T_=function(e,t,n,r){e.container.elements.forEach(function(i){var a=bu(i.flags,4),o=bu(i.flags,2),s=new w_(i,e);bu(i.styles.display,2048)&&r.push(s);var c=bu(i.flags,8)?[]:r;if(a||o){var l=a||i.styles.isPositioned()?n:t,u=new C_(s);if(i.styles.isPositioned()||i.styles.opacity<1||i.styles.isTransformed()){var d=i.styles.zIndex.order;if(d<0){var f=0;l.negativeZIndex.some(function(e,t){return d>e.element.container.styles.zIndex.order?(f=t,!1):f>0}),l.negativeZIndex.splice(f,0,u)}else if(d>0){var p=0;l.positiveZIndex.some(function(e,t){return d>=e.element.container.styles.zIndex.order?(p=t+1,!1):p>0}),l.positiveZIndex.splice(p,0,u)}else l.zeroOrAutoZIndexOrTransformedOrOpacity.push(u)}else i.styles.isFloating()?l.nonPositionedFloats.push(u):l.nonPositionedInlineLevel.push(u);T_(s,u,a?u:n,c)}else i.styles.isInlineLevel()?t.inlineLevel.push(s):t.nonInlineLevel.push(s),T_(s,t,n,c);bu(i.flags,8)&&E_(i,c)})},E_=function(e,t){for(var n=e instanceof tm?e.start:1,r=e instanceof tm&&e.reversed,i=0;i<t.length;i++){var a=t[i];a.container instanceof em&&typeof a.container.value==`number`&&a.container.value!==0&&(n=a.container.value),a.listValue=ig(n,a.container.styles.listStyleType,!0),n+=r?-1:1}},e1=function(e){var t=new w_(e,null),n=new C_(t),r=[];return T_(t,n,n,r),E_(t.container,r),n},t1=function(e,t){switch(t){case 0:return o1(e.topLeftBorderBox,e.topLeftPaddingBox,e.topRightBorderBox,e.topRightPaddingBox);case 1:return o1(e.topRightBorderBox,e.topRightPaddingBox,e.bottomRightBorderBox,e.bottomRightPaddingBox);case 2:return o1(e.bottomRightBorderBox,e.bottomRightPaddingBox,e.bottomLeftBorderBox,e.bottomLeftPaddingBox);default:return o1(e.bottomLeftBorderBox,e.bottomLeftPaddingBox,e.topLeftBorderBox,e.topLeftPaddingBox)}},n1=function(e,t){switch(t){case 0:return o1(e.topLeftBorderBox,e.topLeftBorderDoubleOuterBox,e.topRightBorderBox,e.topRightBorderDoubleOuterBox);case 1:return o1(e.topRightBorderBox,e.topRightBorderDoubleOuterBox,e.bottomRightBorderBox,e.bottomRightBorderDoubleOuterBox);case 2:return o1(e.bottomRightBorderBox,e.bottomRightBorderDoubleOuterBox,e.bottomLeftBorderBox,e.bottomLeftBorderDoubleOuterBox);default:return o1(e.bottomLeftBorderBox,e.bottomLeftBorderDoubleOuterBox,e.topLeftBorderBox,e.topLeftBorderDoubleOuterBox)}},r1=function(e,t){switch(t){case 0:return o1(e.topLeftBorderDoubleInnerBox,e.topLeftPaddingBox,e.topRightBorderDoubleInnerBox,e.topRightPaddingBox);case 1:return o1(e.topRightBorderDoubleInnerBox,e.topRightPaddingBox,e.bottomRightBorderDoubleInnerBox,e.bottomRightPaddingBox);case 2:return o1(e.bottomRightBorderDoubleInnerBox,e.bottomRightPaddingBox,e.bottomLeftBorderDoubleInnerBox,e.bottomLeftPaddingBox);default:return o1(e.bottomLeftBorderDoubleInnerBox,e.bottomLeftPaddingBox,e.topLeftBorderDoubleInnerBox,e.topLeftPaddingBox)}},i1=function(e,t){switch(t){case 0:return a1(e.topLeftBorderStroke,e.topRightBorderStroke);case 1:return a1(e.topRightBorderStroke,e.bottomRightBorderStroke);case 2:return a1(e.bottomRightBorderStroke,e.bottomLeftBorderStroke);default:return a1(e.bottomLeftBorderStroke,e.topLeftBorderStroke)}},a1=function(e,t){var n=[];return l_(e)?n.push(e.subdivide(.5,!1)):n.push(e),l_(t)?n.push(t.subdivide(.5,!0)):n.push(t),n},o1=function(e,t,n,r){var i=[];return l_(e)?i.push(e.subdivide(.5,!1)):i.push(e),l_(n)?i.push(n.subdivide(.5,!0)):i.push(n),l_(r)?i.push(r.subdivide(.5,!0).reverse()):i.push(r),l_(t)?i.push(t.subdivide(.5,!1).reverse()):i.push(t),i},s1=function(e){var t=e.bounds,n=e.styles;return t.add(n.borderLeftWidth,n.borderTopWidth,-(n.borderRightWidth+n.borderLeftWidth),-(n.borderTopWidth+n.borderBottomWidth))},c1=function(e){var t=e.styles,n=e.bounds,r=L(t.paddingLeft,n.width),i=L(t.paddingRight,n.width),a=L(t.paddingTop,n.width),o=L(t.paddingBottom,n.width);return n.add(r+t.borderLeftWidth,a+t.borderTopWidth,-(t.borderRightWidth+t.borderLeftWidth+r+i),-(t.borderTopWidth+t.borderBottomWidth+a+o))},l1=function(e,t){return e===0?t.bounds:e===2?c1(t):s1(t)},u1=function(e,t){return e===0?t.bounds:e===2?c1(t):s1(t)},d1=function(e,t,n){var r=l1(h1(e.styles.backgroundOrigin,t),e),i=u1(h1(e.styles.backgroundClip,t),e),a=m1(h1(e.styles.backgroundSize,t),n,r),o=a[0],s=a[1],c=co(h1(e.styles.backgroundPosition,t),r.width-o,r.height-s);return[g1(h1(e.styles.backgroundRepeat,t),c,a,r,i),Math.round(r.left+c[0]),Math.round(r.top+c[1]),o,s]},f1=function(e){return I(e)&&e.value===oc.AUTO},p1=function(e){return typeof e==`number`},m1=function(e,t,n){var r=t[0],i=t[1],a=t[2],o=e[0],s=e[1];if(!o)return[0,0];if(ro(o)&&s&&ro(s))return[L(o,n.width),L(s,n.height)];var c=p1(a);if(I(o)&&(o.value===oc.CONTAIN||o.value===oc.COVER))return p1(a)?n.width/n.height<a==(o.value===oc.COVER)?[n.height*a,n.height]:[n.width,n.width/a]:[n.width,n.height];var l=p1(r),u=p1(i),d=l||u;if(f1(o)&&(!s||f1(s)))return l&&u?[r,i]:!c&&!d?[n.width,n.height]:d&&c?[l?r:i*a,u?i:r/a]:[l?r:n.width,u?i:n.height];if(c){var f=0,p=0;return ro(o)?f=L(o,n.width):ro(s)&&(p=L(s,n.height)),f1(o)?f=p*a:(!s||f1(s))&&(p=f/a),[f,p]}var m=null,h=null;if(ro(o)?m=L(o,n.width):s&&ro(s)&&(h=L(s,n.height)),m!==null&&(!s||f1(s))&&(h=l&&u?m/r*i:n.height),h!==null&&f1(o)&&(m=l&&u?h/i*r:n.width),m!==null&&h!==null)return[m,h];throw Error(`Unable to calculate background-size for element`)},h1=function(e,t){var n=e[t];return n===void 0?e[0]:n},g1=function(e,t,n,r,i){var a=t[0],o=t[1],s=n[0],c=n[1];switch(e){case 2:return[new U(Math.round(r.left),Math.round(r.top+o)),new U(Math.round(r.left+r.width),Math.round(r.top+o)),new U(Math.round(r.left+r.width),Math.round(c+r.top+o)),new U(Math.round(r.left),Math.round(c+r.top+o))];case 3:return[new U(Math.round(r.left+a),Math.round(r.top)),new U(Math.round(r.left+a+s),Math.round(r.top)),new U(Math.round(r.left+a+s),Math.round(r.height+r.top)),new U(Math.round(r.left+a),Math.round(r.height+r.top))];case 1:return[new U(Math.round(r.left+a),Math.round(r.top+o)),new U(Math.round(r.left+a+s),Math.round(r.top+o)),new U(Math.round(r.left+a+s),Math.round(r.top+o+c)),new U(Math.round(r.left+a),Math.round(r.top+o+c))];default:return[new U(Math.round(i.left),Math.round(i.top)),new U(Math.round(i.left+i.width),Math.round(i.top)),new U(Math.round(i.left+i.width),Math.round(i.height+i.top)),new U(Math.round(i.left),Math.round(i.height+i.top))]}},_1=`data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7`,v1=`Hidden Text`,y1=function(){function e(e){this._data={},this._document=e}return e.prototype.parseMetrics=function(e,t){var n=this._document.createElement(`div`),r=this._document.createElement(`img`),i=this._document.createElement(`span`),a=this._document.body;n.style.visibility=`hidden`,n.style.fontFamily=e,n.style.fontSize=t,n.style.margin=`0`,n.style.padding=`0`,n.style.whiteSpace=`nowrap`,a.appendChild(n),r.src=_1,r.width=1,r.height=1,r.style.margin=`0`,r.style.padding=`0`,r.style.verticalAlign=`baseline`,i.style.fontFamily=e,i.style.fontSize=t,i.style.margin=`0`,i.style.padding=`0`,i.appendChild(this._document.createTextNode(v1)),n.appendChild(i),n.appendChild(r);var o=r.offsetTop-i.offsetTop+2;n.removeChild(i),n.appendChild(this._document.createTextNode(v1)),n.style.lineHeight=`normal`,r.style.verticalAlign=`super`;var s=r.offsetTop-n.offsetTop+2;return a.removeChild(n),{baseline:o,middle:s}},e.prototype.getMetrics=function(e,t){var n=e+` `+t;return this._data[n]===void 0&&(this._data[n]=this.parseMetrics(e,t)),this._data[n]},e}(),b1=function(e,t){this.context=e,this.options=t},x1=1e4,S1=function(e){t(n,e);function n(t,n){var r=e.call(this,t,n)||this;return r._activeEffects=[],r.canvas=n.canvas?n.canvas:document.createElement(`canvas`),r.ctx=r.canvas.getContext(`2d`),n.canvas||(r.canvas.width=Math.floor(n.width*n.scale),r.canvas.height=Math.floor(n.height*n.scale),r.canvas.style.width=n.width+`px`,r.canvas.style.height=n.height+`px`),r.fontMetrics=new y1(document),r.ctx.scale(r.options.scale,r.options.scale),r.ctx.translate(-n.x,-n.y),r.ctx.textBaseline=`bottom`,r._activeEffects=[],r.context.logger.debug(`Canvas renderer initialized (`+n.width+`x`+n.height+`) with scale `+n.scale),r}return n.prototype.applyEffects=function(e){for(var t=this;this._activeEffects.length;)this.popEffect();e.forEach(function(e){return t.applyEffect(e)})},n.prototype.applyEffect=function(e){this.ctx.save(),b_(e)&&(this.ctx.globalAlpha=e.opacity),v_(e)&&(this.ctx.translate(e.offsetX,e.offsetY),this.ctx.transform(e.matrix[0],e.matrix[1],e.matrix[2],e.matrix[3],e.matrix[4],e.matrix[5]),this.ctx.translate(-e.offsetX,-e.offsetY)),y_(e)&&(this.path(e.path),this.ctx.clip()),this._activeEffects.push(e)},n.prototype.popEffect=function(){this._activeEffects.pop(),this.ctx.restore()},n.prototype.renderStack=function(e){return r(this,void 0,void 0,function(){return i(this,function(t){switch(t.label){case 0:return e.element.container.styles.isVisible()?[4,this.renderStackContent(e)]:[3,2];case 1:t.sent(),t.label=2;case 2:return[2]}})})},n.prototype.renderNode=function(e){return r(this,void 0,void 0,function(){return i(this,function(t){switch(t.label){case 0:return bu(e.container.flags,16),e.container.styles.isVisible()?[4,this.renderNodeBackgroundAndBorders(e)]:[3,3];case 1:return t.sent(),[4,this.renderNodeContent(e)];case 2:t.sent(),t.label=3;case 3:return[2]}})})},n.prototype.renderTextWithLetterSpacing=function(e,t,n){var r=this;t===0?this.ctx.fillText(e.text,e.bounds.left,e.bounds.top+n):hp(e.text).reduce(function(t,i){return r.ctx.fillText(i,t,e.bounds.top+n),t+r.ctx.measureText(i).width},e.bounds.left)},n.prototype.createFontStyle=function(e){var t=e.fontVariant.filter(function(e){return e===`normal`||e===`small-caps`}).join(``),n=e0(e.fontFamily).join(`, `),r=xa(e.fontSize)?``+e.fontSize.number+e.fontSize.unit:e.fontSize.number+`px`;return[[e.fontStyle,t,e.fontWeight,r,n].join(` `),n,r]},n.prototype.renderTextNode=function(e,t){return r(this,void 0,void 0,function(){var n,r,a,o,s,c,l,u,d=this;return i(this,function(i){return n=this.createFontStyle(t),r=n[0],a=n[1],o=n[2],this.ctx.font=r,this.ctx.direction=t.direction===1?`rtl`:`ltr`,this.ctx.textAlign=`left`,this.ctx.textBaseline=`alphabetic`,s=this.fontMetrics.getMetrics(a,o),c=s.baseline,l=s.middle,u=t.paintOrder,e.textBounds.forEach(function(e){u.forEach(function(n){switch(n){case 0:d.ctx.fillStyle=bo(t.color),d.renderTextWithLetterSpacing(e,t.letterSpacing,c);var r=t.textShadow;r.length&&e.text.trim().length&&(r.slice(0).reverse().forEach(function(n){d.ctx.shadowColor=bo(n.color),d.ctx.shadowOffsetX=n.offsetX.number*d.options.scale,d.ctx.shadowOffsetY=n.offsetY.number*d.options.scale,d.ctx.shadowBlur=n.blur.number,d.renderTextWithLetterSpacing(e,t.letterSpacing,c)}),d.ctx.shadowColor=``,d.ctx.shadowOffsetX=0,d.ctx.shadowOffsetY=0,d.ctx.shadowBlur=0),t.textDecorationLine.length&&(d.ctx.fillStyle=bo(t.textDecorationColor||t.color),t.textDecorationLine.forEach(function(t){switch(t){case 1:d.ctx.fillRect(e.bounds.left,Math.round(e.bounds.top+c),e.bounds.width,1);break;case 2:d.ctx.fillRect(e.bounds.left,Math.round(e.bounds.top),e.bounds.width,1);break;case 3:d.ctx.fillRect(e.bounds.left,Math.ceil(e.bounds.top+l),e.bounds.width,1)}}));break;case 1:t.webkitTextStrokeWidth&&e.text.trim().length&&(d.ctx.strokeStyle=bo(t.webkitTextStrokeColor),d.ctx.lineWidth=t.webkitTextStrokeWidth,d.ctx.lineJoin=window.chrome?`miter`:`round`,d.ctx.strokeText(e.text,e.bounds.left,e.bounds.top+c)),d.ctx.strokeStyle=``,d.ctx.lineWidth=0,d.ctx.lineJoin=`miter`}})}),[2]})})},n.prototype.renderReplacedElement=function(e,t,n){if(n&&e.intrinsicWidth>0&&e.intrinsicHeight>0){var r=c1(e),i=m_(t);this.path(i),this.ctx.save(),this.ctx.clip(),this.ctx.drawImage(n,0,0,e.intrinsicWidth,e.intrinsicHeight,r.left,r.top,r.width,r.height),this.ctx.restore()}},n.prototype.renderNodeContent=function(e){return r(this,void 0,void 0,function(){var t,r,a,s,c,l,u,u,d,f,p,m,h,g,_,v,y,b,x,u,S,h,v;return i(this,function(i){switch(i.label){case 0:this.applyEffects(e.getEffects(4)),t=e.container,r=e.curves,a=t.styles,s=0,c=t.textNodes,i.label=1;case 1:return s<c.length?(l=c[s],[4,this.renderTextNode(l,a)]):[3,4];case 2:i.sent(),i.label=3;case 3:return s++,[3,1];case 4:if(!(t instanceof wp))return[3,8];i.label=5;case 5:return i.trys.push([5,7,,8]),[4,this.context.cache.match(t.src)];case 6:return u=i.sent(),this.renderReplacedElement(t,r,u),[3,8];case 7:return i.sent(),this.context.logger.error(`Error loading image `+t.src),[3,8];case 8:if(t instanceof Tp&&this.renderReplacedElement(t,r,t.canvas),!(t instanceof Ep))return[3,12];i.label=9;case 9:return i.trys.push([9,11,,12]),[4,this.context.cache.match(t.svg)];case 10:return u=i.sent(),this.renderReplacedElement(t,r,u),[3,12];case 11:return i.sent(),this.context.logger.error(`Error loading svg `+t.svg.substring(0,255)),[3,12];case 12:return t instanceof pm&&t.tree?(d=new n(this.context,{scale:this.options.scale,backgroundColor:t.backgroundColor,x:0,y:0,width:t.width,height:t.height}),[4,d.render(t.tree)]):[3,14];case 13:f=i.sent(),t.width&&t.height&&this.ctx.drawImage(f,0,0,t.width,t.height,t.bounds.left,t.bounds.top,t.bounds.width,t.bounds.height),i.label=14;case 14:if(t instanceof um&&(p=Math.min(t.bounds.width,t.bounds.height),t.type===om?t.checked&&(this.ctx.save(),this.path([new U(t.bounds.left+p*.39363,t.bounds.top+p*.79),new U(t.bounds.left+p*.16,t.bounds.top+p*.5549),new U(t.bounds.left+p*.27347,t.bounds.top+p*.44071),new U(t.bounds.left+p*.39694,t.bounds.top+p*.5649),new U(t.bounds.left+p*.72983,t.bounds.top+p*.23),new U(t.bounds.left+p*.84,t.bounds.top+p*.34085),new U(t.bounds.left+p*.39363,t.bounds.top+p*.79)]),this.ctx.fillStyle=bo(lm),this.ctx.fill(),this.ctx.restore()):t.type===sm&&t.checked&&(this.ctx.save(),this.ctx.beginPath(),this.ctx.arc(t.bounds.left+p/2,t.bounds.top+p/2,p/4,0,Math.PI*2,!0),this.ctx.fillStyle=bo(lm),this.ctx.fill(),this.ctx.restore())),C1(t)&&t.value.length){switch(m=this.createFontStyle(a),h=m[0],g=m[1],_=this.fontMetrics.getMetrics(h,g).baseline,this.ctx.font=h,this.ctx.fillStyle=bo(a.color),this.ctx.textBaseline=`alphabetic`,this.ctx.textAlign=T1(t.styles.textAlign),v=c1(t),y=0,t.styles.textAlign){case 1:y+=v.width/2;break;case 2:y+=v.width}b=v.add(y,0,0,-v.height/2+1),this.ctx.save(),this.path([new U(v.left,v.top),new U(v.left+v.width,v.top),new U(v.left+v.width,v.top+v.height),new U(v.left,v.top+v.height)]),this.ctx.clip(),this.renderTextWithLetterSpacing(new V(t.value,b),a.letterSpacing,_),this.ctx.restore(),this.ctx.textBaseline=`alphabetic`,this.ctx.textAlign=`left`}if(!bu(t.styles.display,2048))return[3,20];if(t.styles.listStyleImage===null)return[3,19];if((x=t.styles.listStyleImage).type!==0)return[3,18];u=void 0,S=x.url,i.label=15;case 15:return i.trys.push([15,17,,18]),[4,this.context.cache.match(S)];case 16:return u=i.sent(),this.ctx.drawImage(u,t.bounds.left-(u.width+10),t.bounds.top),[3,18];case 17:return i.sent(),this.context.logger.error(`Error loading list-style-image `+S),[3,18];case 18:return[3,20];case 19:e.listValue&&t.styles.listStyleType!==-1&&(h=this.createFontStyle(a)[0],this.ctx.font=h,this.ctx.fillStyle=bo(a.color),this.ctx.textBaseline=`middle`,this.ctx.textAlign=`right`,v=new o(t.bounds.left,t.bounds.top+L(t.styles.paddingTop,t.bounds.width),t.bounds.width,dl(a.lineHeight,a.fontSize.number)/2+1),this.renderTextWithLetterSpacing(new V(e.listValue,v),a.letterSpacing,dl(a.lineHeight,a.fontSize.number)/2+2),this.ctx.textBaseline=`bottom`,this.ctx.textAlign=`left`),i.label=20;case 20:return[2]}})})},n.prototype.renderStackContent=function(e){return r(this,void 0,void 0,function(){var t,n,r,a,o,r,s,c,r,l,u,r,d,f,r,p,m,r,h,g,r;return i(this,function(i){switch(i.label){case 0:return bu(e.element.container.flags,16),[4,this.renderNodeBackgroundAndBorders(e.element)];case 1:i.sent(),t=0,n=e.negativeZIndex,i.label=2;case 2:return t<n.length?(r=n[t],[4,this.renderStack(r)]):[3,5];case 3:i.sent(),i.label=4;case 4:return t++,[3,2];case 5:return[4,this.renderNodeContent(e.element)];case 6:i.sent(),a=0,o=e.nonInlineLevel,i.label=7;case 7:return a<o.length?(r=o[a],[4,this.renderNode(r)]):[3,10];case 8:i.sent(),i.label=9;case 9:return a++,[3,7];case 10:s=0,c=e.nonPositionedFloats,i.label=11;case 11:return s<c.length?(r=c[s],[4,this.renderStack(r)]):[3,14];case 12:i.sent(),i.label=13;case 13:return s++,[3,11];case 14:l=0,u=e.nonPositionedInlineLevel,i.label=15;case 15:return l<u.length?(r=u[l],[4,this.renderStack(r)]):[3,18];case 16:i.sent(),i.label=17;case 17:return l++,[3,15];case 18:d=0,f=e.inlineLevel,i.label=19;case 19:return d<f.length?(r=f[d],[4,this.renderNode(r)]):[3,22];case 20:i.sent(),i.label=21;case 21:return d++,[3,19];case 22:p=0,m=e.zeroOrAutoZIndexOrTransformedOrOpacity,i.label=23;case 23:return p<m.length?(r=m[p],[4,this.renderStack(r)]):[3,26];case 24:i.sent(),i.label=25;case 25:return p++,[3,23];case 26:h=0,g=e.positiveZIndex,i.label=27;case 27:return h<g.length?(r=g[h],[4,this.renderStack(r)]):[3,30];case 28:i.sent(),i.label=29;case 29:return h++,[3,27];case 30:return[2]}})})},n.prototype.mask=function(e){this.ctx.beginPath(),this.ctx.moveTo(0,0),this.ctx.lineTo(this.canvas.width,0),this.ctx.lineTo(this.canvas.width,this.canvas.height),this.ctx.lineTo(0,this.canvas.height),this.ctx.lineTo(0,0),this.formatPath(e.slice(0).reverse()),this.ctx.closePath()},n.prototype.path=function(e){this.ctx.beginPath(),this.formatPath(e),this.ctx.closePath()},n.prototype.formatPath=function(e){var t=this;e.forEach(function(e,n){var r=l_(e)?e.start:e;n===0?t.ctx.moveTo(r.x,r.y):t.ctx.lineTo(r.x,r.y),l_(e)&&t.ctx.bezierCurveTo(e.startControl.x,e.startControl.y,e.endControl.x,e.endControl.y,e.end.x,e.end.y)})},n.prototype.renderRepeat=function(e,t,n,r){this.path(e),this.ctx.fillStyle=t,this.ctx.translate(n,r),this.ctx.fill(),this.ctx.translate(-n,-r)},n.prototype.resizeImage=function(e,t,n){if(e.width===t&&e.height===n)return e;var r=(this.canvas.ownerDocument??document).createElement(`canvas`);return r.width=Math.max(1,t),r.height=Math.max(1,n),r.getContext(`2d`).drawImage(e,0,0,e.width,e.height,0,0,t,n),r},n.prototype.renderBackgroundImage=function(e){return r(this,void 0,void 0,function(){var t,n,r,a,o,s;return i(this,function(c){switch(c.label){case 0:t=e.styles.backgroundImage.length-1,n=function(n){var a,o,s,c,l,u,d,f,p,m,c,l,u,d,f,h,g,_,v,y,b,x,S,C,p,w,c,T,E,d,f,ee,l,u,D,O,te,ne,re,ie,ae,oe;return i(this,function(i){switch(i.label){case 0:if(n.type!==0)return[3,5];a=void 0,o=n.url,i.label=1;case 1:return i.trys.push([1,3,,4]),[4,r.context.cache.match(o)];case 2:return a=i.sent(),[3,4];case 3:return i.sent(),r.context.logger.error(`Error loading background-image `+o),[3,4];case 4:return a&&(s=d1(e,t,[a.width,a.height,a.width/a.height]),c=s[0],l=s[1],u=s[2],d=s[3],f=s[4],p=r.ctx.createPattern(r.resizeImage(a,d,f),`repeat`),r.renderRepeat(c,p,l,u)),[3,6];case 5:ws(n)?(m=d1(e,t,[null,null,null]),c=m[0],l=m[1],u=m[2],d=m[3],f=m[4],h=ss(n.angle,d,f),g=h[0],_=h[1],v=h[2],y=h[3],b=h[4],x=document.createElement(`canvas`),x.width=d,x.height=f,S=x.getContext(`2d`),C=S.createLinearGradient(_,y,v,b),as(n.stops,g).forEach(function(e){return C.addColorStop(e.stop,bo(e.color))}),S.fillStyle=C,S.fillRect(0,0,d,f),d>0&&f>0&&(p=r.ctx.createPattern(x,`repeat`),r.renderRepeat(c,p,l,u))):Ts(n)&&(w=d1(e,t,[null,null,null]),c=w[0],T=w[1],E=w[2],d=w[3],f=w[4],ee=n.position.length===0?[oo]:n.position,l=L(ee[0],d),u=L(ee[ee.length-1],f),D=us(n,l,u,d,f),O=D[0],te=D[1],O>0&&te>0&&(ne=r.ctx.createRadialGradient(T+l,E+u,0,T+l,E+u,O),as(n.stops,O*2).forEach(function(e){return ne.addColorStop(e.stop,bo(e.color))}),r.path(c),r.ctx.fillStyle=ne,O===te?r.ctx.fill():(re=e.bounds.left+.5*e.bounds.width,ie=e.bounds.top+.5*e.bounds.height,ae=te/O,oe=1/ae,r.ctx.save(),r.ctx.translate(re,ie),r.ctx.transform(1,0,0,ae,0,0),r.ctx.translate(-re,-ie),r.ctx.fillRect(T,oe*(E-ie)+ie,d,f*oe),r.ctx.restore()))),i.label=6;case 6:return t--,[2]}})},r=this,a=0,o=e.styles.backgroundImage.slice(0).reverse(),c.label=1;case 1:return a<o.length?(s=o[a],[5,n(s)]):[3,4];case 2:c.sent(),c.label=3;case 3:return a++,[3,1];case 4:return[2]}})})},n.prototype.renderSolidBorder=function(e,t,n){return r(this,void 0,void 0,function(){return i(this,function(r){return this.path(t1(n,t)),this.ctx.fillStyle=bo(e),this.ctx.fill(),[2]})})},n.prototype.renderDoubleBorder=function(e,t,n,a){return r(this,void 0,void 0,function(){var r,o;return i(this,function(i){switch(i.label){case 0:return t<3?[4,this.renderSolidBorder(e,n,a)]:[3,2];case 1:return i.sent(),[2];case 2:return r=n1(a,n),this.path(r),this.ctx.fillStyle=bo(e),this.ctx.fill(),o=r1(a,n),this.path(o),this.ctx.fill(),[2]}})})},n.prototype.renderNodeBackgroundAndBorders=function(e){return r(this,void 0,void 0,function(){var t,n,r,a,o,s,c,l,u=this;return i(this,function(i){switch(i.label){case 0:return this.applyEffects(e.getEffects(2)),t=e.container.styles,n=!yo(t.backgroundColor)||t.backgroundImage.length,r=[{style:t.borderTopStyle,color:t.borderTopColor,width:t.borderTopWidth},{style:t.borderRightStyle,color:t.borderRightColor,width:t.borderRightWidth},{style:t.borderBottomStyle,color:t.borderBottomColor,width:t.borderBottomWidth},{style:t.borderLeftStyle,color:t.borderLeftColor,width:t.borderLeftWidth}],a=w1(h1(t.backgroundClip,0),e.curves),n||t.boxShadow.length?(this.ctx.save(),this.path(a),this.ctx.clip(),yo(t.backgroundColor)||(this.ctx.fillStyle=bo(t.backgroundColor),this.ctx.fill()),[4,this.renderBackgroundImage(e.container)]):[3,2];case 1:i.sent(),this.ctx.restore(),t.boxShadow.slice(0).reverse().forEach(function(t){u.ctx.save();var n=f_(e.curves),r=t.inset?0:x1,i=S_(n,-r+(t.inset?1:-1)*t.spread.number,(t.inset?1:-1)*t.spread.number,t.spread.number*(t.inset?-2:2),t.spread.number*(t.inset?-2:2));t.inset?(u.path(n),u.ctx.clip(),u.mask(i)):(u.mask(n),u.ctx.clip(),u.path(i)),u.ctx.shadowOffsetX=t.offsetX.number+r,u.ctx.shadowOffsetY=t.offsetY.number,u.ctx.shadowColor=bo(t.color),u.ctx.shadowBlur=t.blur.number,u.ctx.fillStyle=t.inset?bo(t.color):`rgba(0,0,0,1)`,u.ctx.fill(),u.ctx.restore()}),i.label=2;case 2:s=o=0,c=r,i.label=3;case 3:return s<c.length?(l=c[s]).style!==0&&!yo(l.color)&&l.width>0?l.style===2?[4,this.renderDashedDottedBorder(l.color,l.width,o,e.curves,2)]:[3,5]:[3,11]:[3,13];case 4:return i.sent(),[3,11];case 5:return l.style===3?[4,this.renderDashedDottedBorder(l.color,l.width,o,e.curves,3)]:[3,7];case 6:return i.sent(),[3,11];case 7:return l.style===4?[4,this.renderDoubleBorder(l.color,l.width,o,e.curves)]:[3,9];case 8:return i.sent(),[3,11];case 9:return[4,this.renderSolidBorder(l.color,o,e.curves)];case 10:i.sent(),i.label=11;case 11:o++,i.label=12;case 12:return s++,[3,3];case 13:return[2]}})})},n.prototype.renderDashedDottedBorder=function(e,t,n,a,o){return r(this,void 0,void 0,function(){var r,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,b,x;return i(this,function(i){return this.ctx.save(),r=i1(a,n),s=t1(a,n),o===2&&(this.path(s),this.ctx.clip()),l_(s[0])?(c=s[0].start.x,l=s[0].start.y):(c=s[0].x,l=s[0].y),l_(s[1])?(u=s[1].end.x,d=s[1].end.y):(u=s[1].x,d=s[1].y),f=Math.abs(n===0||n===2?c-u:l-d),this.ctx.beginPath(),o===3?this.formatPath(r):this.formatPath(s.slice(0,2)),p=t<3?t*3:t*2,m=t<3?t*2:t,o===3&&(m=p=t),h=!0,f<=p*2?h=!1:f<=p*2+m?(g=f/(2*p+m),p*=g,m*=g):(_=Math.floor((f+m)/(p+m)),v=(f-_*p)/(_-1),y=(f-(_+1)*p)/_,m=y<=0||Math.abs(m-v)<Math.abs(m-y)?v:y),h&&(o===3?this.ctx.setLineDash([0,p+m]):this.ctx.setLineDash([p,m])),o===3?(this.ctx.lineCap=`round`,this.ctx.lineWidth=t):this.ctx.lineWidth=t*2+1.1,this.ctx.strokeStyle=bo(e),this.ctx.stroke(),this.ctx.setLineDash([]),o===2&&(l_(s[0])&&(b=s[3],x=s[0],this.ctx.beginPath(),this.formatPath([new U(b.end.x,b.end.y),new U(x.start.x,x.start.y)]),this.ctx.stroke()),l_(s[1])&&(b=s[1],x=s[2],this.ctx.beginPath(),this.formatPath([new U(b.end.x,b.end.y),new U(x.start.x,x.start.y)]),this.ctx.stroke())),this.ctx.restore(),[2]})})},n.prototype.render=function(e){return r(this,void 0,void 0,function(){var t;return i(this,function(n){switch(n.label){case 0:return this.options.backgroundColor&&(this.ctx.fillStyle=bo(this.options.backgroundColor),this.ctx.fillRect(this.options.x,this.options.y,this.options.width,this.options.height)),t=e1(e),[4,this.renderStack(t)];case 1:return n.sent(),this.applyEffects([]),[2,this.canvas]}})})},n}(b1),C1=function(e){return e instanceof fm||e instanceof dm||e instanceof um&&e.type!==sm&&e.type!==om},w1=function(e,t){switch(e){case 0:return f_(t);case 2:return p_(t);default:return m_(t)}},T1=function(e){switch(e){case 1:return`center`;case 2:return`right`;default:return`left`}},E1=[`-apple-system`,`system-ui`],e0=function(e){return/iPhone OS 15_(0|1)/.test(window.navigator.userAgent)?e.filter(function(e){return E1.indexOf(e)===-1}):e},t0=function(e){t(n,e);function n(t,n){var r=e.call(this,t,n)||this;return r.canvas=n.canvas?n.canvas:document.createElement(`canvas`),r.ctx=r.canvas.getContext(`2d`),r.options=n,r.canvas.width=Math.floor(n.width*n.scale),r.canvas.height=Math.floor(n.height*n.scale),r.canvas.style.width=n.width+`px`,r.canvas.style.height=n.height+`px`,r.ctx.scale(r.options.scale,r.options.scale),r.ctx.translate(-n.x,-n.y),r.context.logger.debug(`EXPERIMENTAL ForeignObject renderer initialized (`+n.width+`x`+n.height+` at `+n.x+`,`+n.y+`) with scale `+n.scale),r}return n.prototype.render=function(e){return r(this,void 0,void 0,function(){var t,n;return i(this,function(r){switch(r.label){case 0:return t=up(this.options.width*this.options.scale,this.options.height*this.options.scale,this.options.scale,this.options.scale,e),[4,n0(t)];case 1:return n=r.sent(),this.options.backgroundColor&&(this.ctx.fillStyle=bo(this.options.backgroundColor),this.ctx.fillRect(0,0,this.options.width*this.options.scale,this.options.height*this.options.scale)),this.ctx.drawImage(n,-this.options.x*this.options.scale,-this.options.y*this.options.scale),[2,this.canvas]}})})},n}(b1),n0=function(e){return new Promise(function(t,n){var r=new Image;r.onload=function(){t(r)},r.onerror=n,r.src=`data:image/svg+xml;charset=utf-8,`+encodeURIComponent(new XMLSerializer().serializeToString(e))})},r0=function(){function e(e){var t=e.id,n=e.enabled;this.id=t,this.enabled=n,this.start=Date.now()}return e.prototype.debug=function(){var e=[...arguments];this.enabled&&(typeof window<`u`&&window.console&&typeof console.debug==`function`?console.debug.apply(console,a([this.id,this.getTime()+`ms`],e)):this.info.apply(this,e))},e.prototype.getTime=function(){return Date.now()-this.start},e.prototype.info=function(){var e=[...arguments];this.enabled&&typeof window<`u`&&window.console&&typeof console.info==`function`&&console.info.apply(console,a([this.id,this.getTime()+`ms`],e))},e.prototype.warn=function(){var e=[...arguments];this.enabled&&(typeof window<`u`&&window.console&&typeof console.warn==`function`?console.warn.apply(console,a([this.id,this.getTime()+`ms`],e)):this.info.apply(this,e))},e.prototype.error=function(){var e=[...arguments];this.enabled&&(typeof window<`u`&&window.console&&typeof console.error==`function`?console.error.apply(console,a([this.id,this.getTime()+`ms`],e)):this.info.apply(this,e))},e.instances={},e}(),i0=function(){function e(t,n){this.windowBounds=n,this.instanceName=`#`+e.instanceCount++,this.logger=new r0({id:this.instanceName,enabled:t.logging}),this.cache=t.cache??new Tg(this,t)}return e.instanceCount=1,e}(),a0=function(e,t){return t===void 0&&(t={}),o0(e,t)};typeof window<`u`&&wg.setContext(window);var o0=function(e,t){return r(void 0,void 0,void 0,function(){var r,a,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,ee,D,ee;return i(this,function(i){switch(i.label){case 0:if(!e||typeof e!=`object`)return[2,Promise.reject(`Invalid element provided as first argument`)];if(!(r=e.ownerDocument))throw Error(`Element is not attached to a Document`);if(!(a=r.defaultView))throw Error(`Document is not attached to a Window`);return l={allowTaint:t.allowTaint??!1,imageTimeout:t.imageTimeout??15e3,proxy:t.proxy,useCORS:t.useCORS??!1},u=n({logging:t.logging??!0,cache:t.cache},l),d={windowWidth:t.windowWidth??a.innerWidth,windowHeight:t.windowHeight??a.innerHeight,scrollX:t.scrollX??a.pageXOffset,scrollY:t.scrollY??a.pageYOffset},f=new o(d.scrollX,d.scrollY,d.windowWidth,d.windowHeight),p=new i0(u,f),m=t.foreignObjectRendering??!1,h={allowTaint:t.allowTaint??!1,onclone:t.onclone,ignoreElements:t.ignoreElements,inlineImages:m,copyStyles:m},p.logger.debug(`Starting document clone with size `+f.width+`x`+f.height+` scrolled to `+-f.left+`,`+-f.top),g=new og(p,e,h),(_=g.clonedReferenceElement)?[4,g.toIFrame(r,f)]:[2,Promise.reject(`Unable to find element in cloned iframe`)];case 1:return v=i.sent(),y=nh(_)||eh(_)?c(_.ownerDocument):s(p,_),b=y.width,x=y.height,S=y.left,C=y.top,w=s0(p,_,t.backgroundColor),T={canvas:t.canvas,backgroundColor:w,scale:t.scale??a.devicePixelRatio??1,x:(t.x??0)+S,y:(t.y??0)+C,width:t.width??Math.ceil(b),height:t.height??Math.ceil(x)},m?(p.logger.debug(`Document cloned, using foreign object rendering`),ee=new t0(p,T),[4,ee.render(_)]):[3,3];case 2:return E=i.sent(),[3,5];case 3:return p.logger.debug(`Document cloned, element located at `+S+`,`+C+` with size `+b+`x`+x+` using computed rendering`),p.logger.debug(`Starting DOM parsing`),D=_m(p,_),w===D.styles.backgroundColor&&(D.styles.backgroundColor=ts.TRANSPARENT),p.logger.debug(`Starting renderer for element at `+T.x+`,`+T.y+` with size `+T.width+`x`+T.height),ee=new S1(p,T),[4,ee.render(D)];case 4:E=i.sent(),i.label=5;case 5:return(t.removeContainer??!0)&&(og.destroy(v)||p.logger.error(`Cannot detach cloned iframe as it is not in the DOM anymore`)),p.logger.debug(`Finished rendering`),[2,E]}})})},s0=function(e,t,n){var r=t.ownerDocument,i=r.documentElement?es(e,getComputedStyle(r.documentElement).backgroundColor):ts.TRANSPARENT,a=r.body?es(e,getComputedStyle(r.body).backgroundColor):ts.TRANSPARENT,o=typeof n==`string`?es(e,n):n===null?ts.TRANSPARENT:0xffffffff;return t===r.documentElement?yo(i)?yo(a)?o:a:i:o};return a0}))}))(),1),nc=new URL(`/union-system2/assets/logo-BUgu-cTJ.png`,``+import.meta.url).href,rc=new URL(`/union-system2/assets/union-logo-DAW-U7lw.png`,``+import.meta.url).href,ic=[`مستوى الجمهورية`,`مستوى المحافظة`,`مستوى الحي`,`مستوى المدينة`,`مستوى القرية`,`مستوى المركز`],ac=[`الإدارة المركزية للتنظيم والمتابعة`,`الإدارة المركزية للعضوية وشؤون الأعضاء`,`الإدارة المركزية للموارد البشرية`,`الإدارة المركزية للتخطيط الاستراتيجي`,`الإدارة المركزية للتدريب والتأهيل`,`الإدارة المركزية للتنمية البشرية`,`الإدارة المركزية للتعليم والتثقيف`,`الإدارة المركزية للمبادرات والمشروعات`,`الإدارة المركزية للشباب والقيادات`,`الإدارة المركزية للمرأة ودعم المرأة`,`الإدارة المركزية لذوي الهمم`,`الإدارة المركزية للإعلام والصحافة`,`الإدارة المركزية للعلاقات العامة`,`الإدارة المركزية للتوعية الوطنية`,`الإدارة المركزية للعلاقات الحكومية`,`الإدارة المركزية للعلاقات الخارجية`,`الإدارة المركزية للشراكات والتعاون المؤسسي`,`الإدارة المركزية للتحول الرقمي`,`الإدارة المركزية للذكاء الاصطناعي`,`الإدارة المركزية لريادة الأعمال`,`الإدارة المركزية للتنمية المحلية`,`الإدارة المركزية لحقوق الإنسان`,`الإدارة المركزية للشؤون القانونية`,`الإدارة المركزية للشؤون المالية`,`الإدارة المركزية للفعاليات والمؤتمرات`],oc=[`اللجنة المركزية للتدريب والتأهيل`,`اللجنة المركزية للإعلام`,`اللجنة المركزية للعلاقات العامة`,`اللجنة المركزية للعلاقات الخارجية`,`اللجنة المركزية للشؤون القانونية`,`اللجنة المركزية للشؤون المالية`,`اللجنة المركزية للمرأة`,`اللجنة المركزية لذوي الهمم`,`اللجنة المركزية للشباب والقيادات`,`اللجنة المركزية للثقافة والفنون`,`اللجنة المركزية للرياضة`,`اللجنة المركزية لريادة الأعمال`,`اللجنة المركزية للاستثمار والمشروعات`,`اللجنة المركزية للتحول الرقمي`,`اللجنة المركزية للذكاء الاصطناعي`,`اللجنة المركزية للابتكار`,`اللجنة المركزية لحقوق الإنسان`,`اللجنة المركزية للتنمية المستدامة`,`اللجنة المركزية لخدمة المجتمع`,`اللجنة المركزية للمبادرات الشبابية`,`اللجنة المركزية للمؤتمرات والمنتديات`,`اللجنة المركزية للتنظيم واللوجستيات`,`اللجنة المركزية للإعلام الإلكتروني`,`اللجنة المركزية للتطوع والعمل المجتمعي`,`اللجنة المركزية للبحوث والدراسات الشبابية`],sc=[`وحدة المتابعة والتنسيق المركزي`,`وحدة العمليات المركزية`,`وحدة إدارة المشروعات`,`وحدة إدارة الفعاليات`,`وحدة التدريب الإلكتروني`,`وحدة المنصة الرقمية`,`وحدة قواعد البيانات والإحصاء`,`وحدة العضوية والتحقق`,`وحدة الشهادات والاعتمادات`,`وحدة الابتكار وريادة الأعمال`,`وحدة الذكاء الاصطناعي`,`وحدة الإعلام الرقمي`,`وحدة التصميم والإنتاج الإعلامي`,`وحدة العلاقات والبروتوكول`,`وحدة الشراكات والتعاون`,`وحدة خدمة الأعضاء`,`وحدة المبادرات المجتمعية`,`وحدة الشباب والقيادات المحلية`,`وحدة الجودة والتطوير`,`وحدة الطوارئ والأزمات`],cc={"الإدارة المركزية للتنظيم والمتابعة":[`تنظيم`,`المتابعة`,`تنظيم ومتابعة`],"الإدارة المركزية للعضوية وشؤون الأعضاء":[`عضوية`,`الأعضاء`,`شؤون الأعضاء`],"الإدارة المركزية للموارد البشرية":[`موارد بشرية`,`الموارد`,`بشرية`],"الإدارة المركزية للتخطيط الاستراتيجي":[`تخطيط`,`التخطيط`,`استراتيجي`,`استراتيجية`],"الإدارة المركزية للتدريب والتأهيل":[`تدريب`,`التدريب`,`تأهيل`,`التأهيل`],"الإدارة المركزية للتنمية البشرية":[`تنمية بشرية`,`التنمية البشرية`],"الإدارة المركزية للتعليم والتثقيف":[`تعليم`,`التعليم`,`تثقيف`,`التثقيف`],"الإدارة المركزية للمبادرات والمشروعات":[`مبادرات`,`المبادرات`,`مشروعات`],"الإدارة المركزية للشباب والقيادات":[`شباب`,`الشباب`,`قيادات`,`القيادات`],"الإدارة المركزية للمرأة ودعم المرأة":[`المرأة`,`دعم المرأة`],"الإدارة المركزية لذوي الهمم":[`ذوي الهمم`,`الهمم`,`ذوي`],"الإدارة المركزية للإعلام والصحافة":[`إعلام`,`الإعلام`,`صحافة`,`الصحافة`],"الإدارة المركزية للعلاقات العامة":[`علاقات عامة`,`العلاقات العامة`],"الإدارة المركزية للتوعية الوطنية":[`توعية`,`التوعية`,`وطنية`],"الإدارة المركزية للعلاقات الحكومية":[`علاقات حكومية`,`الحكومية`],"الإدارة المركزية للعلاقات الخارجية":[`علاقات خارجية`,`الخارجية`],"الإدارة المركزية للشراكات والتعاون المؤسسي":[`شراكات`,`الشراكات`,`التعاون المؤسسي`],"الإدارة المركزية للتحول الرقمي":[`تحول رقمي`,`التحول الرقمي`,`رقمي`],"الإدارة المركزية للذكاء الاصطناعي":[`ذكاء اصطناعي`,`الذكاء الاصطناعي`,`ذكاء`],"الإدارة المركزية لريادة الأعمال":[`ريادة`,`ريادة الأعمال`,`الأعمال`],"الإدارة المركزية للتنمية المحلية":[`تنمية محلية`,`التنمية المحلية`],"الإدارة المركزية لحقوق الإنسان":[`حقوق الإنسان`,`حقوق`,`الإنسان`],"الإدارة المركزية للشؤون القانونية":[`قانونية`,`الشؤون القانونية`,`قانون`],"الإدارة المركزية للشؤون المالية":[`مالية`,`الشؤون المالية`,`ماليات`],"الإدارة المركزية للفعاليات والمؤتمرات":[`فعاليات`,`المؤتمرات`,`مؤتمرات`]},lc=[{id:`departments`,label:`إدارات`,title:`الإدارات المركزية`,singular:`إدارة`,icon:ma,data:ac},{id:`committees`,label:`لجان`,title:`اللجان المركزية`,singular:`لجنة`,icon:Ts,data:oc},{id:`units`,label:`وحدات`,title:`الوحدات المركزية`,singular:`وحدة`,icon:Eo,data:sc}],uc=()=>Array.from({length:12},(e,t)=>({id:t+1,name:``,role:``,image:``})),dc=()=>({members:uc()}),fc=e=>new Promise((t,n)=>{if(!e)return t(``);let r=new FileReader;r.onload=()=>t(r.result),r.onerror=n,r.readAsDataURL(e)}),pc=e=>new Promise(t=>{let n=new Image;n.onload=()=>{try{let r=Math.min(1,1400/Math.max(n.naturalWidth,n.naturalHeight)),i=Math.max(1,Math.round(n.naturalWidth*r)),a=Math.max(1,Math.round(n.naturalHeight*r)),o=document.createElement(`canvas`);o.width=i,o.height=a;let s=o.getContext(`2d`,{willReadFrequently:!0});s.drawImage(n,0,0,i,a);let c=s.getImageData(0,0,i,a).data,l=i,u=a,d=-1,f=-1;for(let e=0;e<a;e+=1)for(let t=0;t<i;t+=1){let n=(e*i+t)*4;c[n+3]>20&&!(c[n]>242&&c[n+1]>242&&c[n+2]>242)&&(t<l&&(l=t),t>d&&(d=t),e<u&&(u=e),e>f&&(f=e))}if(d<0||f<0)return t(e);let p=Math.round(Math.max(i,a)*.012),m=Math.max(0,l-p),h=Math.max(0,u-p),g=Math.min(i-m,d-l+1+p*2),_=Math.min(a-h,f-u+1+p*2),v=document.createElement(`canvas`);v.width=g,v.height=_,v.getContext(`2d`).drawImage(o,m,h,g,_,0,0,g,_),t(v.toDataURL(`image/png`))}catch{t(e)}},n.onerror=()=>t(e),n.src=e});function mc({value:e,onChange:t,className:n,placeholder:r,ariaLabel:i}){let a=_.useRef(null);return _.useLayoutEffect(()=>{let e=()=>{let e=a.current;if(e){if(n&&n.includes(`decision-member-name`)){e.style.fontSize=``;let t=parseFloat(window.getComputedStyle(e).fontSize),n=0;for(;e.scrollWidth>e.clientWidth+.5&&t>7&&n<80;)t-=.5,e.style.fontSize=`${t}px`,n+=1}e.style.height=`auto`,e.style.height=`${e.scrollHeight+(e.offsetHeight-e.clientHeight)}px`}};return e(),document.fonts?.ready&&document.fonts.ready.then(e),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[e]),P.jsx(`textarea`,{ref:a,rows:1,className:n,value:e,onChange:t,onKeyDown:e=>{e.key===`Enter`&&e.preventDefault()},placeholder:r,"aria-label":i})}var hc=e=>{if(!e)return;e.style.fontSize=``;let t=parseFloat(window.getComputedStyle(e).fontSize),n=0;for(;e.scrollWidth>e.clientWidth+.5&&t>7&&n<120;)t-=.5,e.style.fontSize=`${t}px`,n+=1},gc=3,_c=(e,t,n,r,i)=>{let a=e.naturalWidth,o=e.naturalHeight;if(!a||!o||!t||!n)return null;let s=document.createElement(`canvas`);s.width=Math.max(1,Math.round(t*gc)),s.height=Math.max(1,Math.round(n*gc));let c=s.getContext(`2d`);c.imageSmoothingEnabled=!0,c.imageSmoothingQuality=`high`;let l=r===`cover`?Math.max(s.width/a,s.height/o):Math.min(s.width/a,s.height/o),u=a*l,d=o*l,f=(s.width-u)/2,p=i===`top`?0:(s.height-d)/2;return c.drawImage(e,f,p,u,d),s.toDataURL(`image/png`)},vc=(e,t)=>{let n=e.getBoundingClientRect();t.style.width=`${n.width}px`,t.style.minWidth=`${n.width}px`,t.style.maxWidth=`${n.width}px`,t.style.margin=`0`;let r=e.querySelectorAll(`img`),i=t.querySelectorAll(`img`);r.forEach((e,t)=>{let n=i[t];if(!n)return;let r=e.getBoundingClientRect(),a=!!e.closest(`.decision-logo-box`),o=_c(e,r.width,r.height,a?`contain`:`cover`,a?`center`:`top`);o&&(n.src=o,n.removeAttribute(`srcset`),n.style.objectFit=`fill`,n.style.objectPosition=`center center`,n.style.width=`100%`,n.style.height=`100%`)});let a=e.querySelectorAll(`.decision-member-info textarea`),o=t.querySelectorAll(`.decision-member-info textarea`);a.forEach((e,t)=>{let n=o[t];if(!n)return;let r=window.getComputedStyle(e),i=e.getBoundingClientRect(),a=n.ownerDocument.createElement(`div`),s=e.value&&e.value.length>0;a.textContent=s?e.value:e.placeholder||``,a.style.cssText=`
      display: flex;
      align-items: center;
      justify-content: center;
      width: ${i.width}px;
      height: ${i.height}px;
      padding: ${r.padding};
      border: 0;
      border-radius: ${r.borderRadius};
      background: transparent;
      margin: 0;
      color: ${s?r.color:`#757575`};
      font-family: ${r.fontFamily};
      font-size: ${r.fontSize};
      font-weight: ${r.fontWeight};
      line-height: ${r.lineHeight};
      letter-spacing: normal;
      text-align: center;
      direction: rtl;
      white-space: ${r.whiteSpace};
      overflow-wrap: ${r.overflowWrap};
      overflow: visible;
      box-sizing: border-box;
    `,n.parentNode.replaceChild(a,n)})};function yc(){let[e,t]=_.useState(`departments`),[n,r]=_.useState(``),[i,a]=_.useState(``),[o,s]=_.useState(``),[c,l]=_.useState(``),[u,d]=_.useState({}),[f,p]=_.useState({}),[m,h]=_.useState({union:nc,ministry:rc}),g=_.useRef(null),v=_.useRef(null),y=_.useRef(null),b=lc.find(t=>t.id===e),x=b?.data||[],S=`${e}-${i}-${o}`,C=(u[S]||dc()).members||uc();_.useEffect(()=>{let e=!0;return Promise.all([pc(nc),pc(rc)]).then(([t,n])=>{e&&h({union:t,ministry:n})}),()=>{e=!1}},[]),_.useLayoutEffect(()=>{let e=()=>{hc(v.current),hc(y.current)};return e(),document.fonts?.ready&&document.fonts.ready.then(e),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[i,o,e]);let w=(e=``)=>e.toLowerCase().trim().replace(/[أإآ]/g,`ا`).replace(/ى/g,`ي`).replace(/ة/g,`ه`).replace(/[ًٌٍَُِّْـ]/g,``).replace(/\s+/g,` `),T=_.useMemo(()=>{let e=w(n);return e?x.filter(t=>{let n=w(t),r=cc[t]||[];return n.includes(e)||r.some(t=>{let n=w(t);return n.includes(e)||e.includes(n)})}):x},[n,x]),E=e=>{d(t=>({...t,[S]:{...t[S]||dc(),...e}}))},ee=(e,t,n)=>{let r=C.map(r=>r.id===e?{...r,[t]:n}:r);E({members:r})},D=async(e,t)=>{let n=t.target.files?.[0];if(n){if(!n.type.startsWith(`image/`))l(`من فضلك اختاري ملف صورة صحيح.`);else{try{let t=await fc(n);ee(e,`image`,t),l(``)}catch{l(`تعذر تحميل الصورة.`)}t.target.value=``}}},O=e=>{t(e),r(``),a(``),s(``),l(``)},te=e=>{a(e),s(``),r(``),l(``)},ne=()=>{a(``),s(``),r(``),l(``)},re=i&&o?`قرار تشكيل ${i}`:``,ie=o?`على نطاق ${o.replace(`مستوى `,``)}`:``,ae=async()=>{if(!g.current)throw Error(`Poster not found`);if(document.fonts){try{await Promise.all([document.fonts.load(`700 16px "Cairo"`),document.fonts.load(`800 16px "Cairo"`),document.fonts.load(`900 16px "Cairo"`)])}catch{}await document.fonts.ready}let e=Array.from(g.current.querySelectorAll(`img`));await Promise.all(e.map(async e=>{if(e.complete||await new Promise(t=>{e.onload=t,e.onerror=t}),e.decode)try{await e.decode()}catch{}}));let t=g.current,n=t.getBoundingClientRect(),r=await(0,tc.default)(t,{scale:gc,useCORS:!0,allowTaint:!1,backgroundColor:`#ffffff`,logging:!1,imageTimeout:15e3,width:Math.ceil(n.width),height:Math.ceil(n.height),windowWidth:window.innerWidth,windowHeight:window.innerHeight,onclone:(e,n)=>{vc(t,n)}});return new Promise(e=>{r.toBlob(t=>e(t),`image/png`,1)})};return P.jsxs(P.Fragment,{children:[P.jsx(`style`,{children:`

        /* ==================== القسم الرئيسي ==================== */

        .union-hero {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          min-height: 0;
          padding: 44px 16px 28px;
          background: #f7f5ef;
          font-family: "Cairo", sans-serif;
          color: #294d7a;
        }

        .hero-container {
          position: relative;
          z-index: 2;
          width: min(1050px, 100%);
          margin: auto;
        }

        .hero-decoration {
          position: absolute;
          z-index: -1;
          border-radius: 50%;
          pointer-events: none;
        }

        .hero-decoration-one {
          width: 370px;
          height: 370px;
          top: -180px;
          right: -130px;
          border: 55px solid rgba(189,145,64,.08);
        }

        .hero-decoration-two {
          width: 320px;
          height: 320px;
          bottom: -170px;
          left: -110px;
          border: 45px solid rgba(41,77,122,.07);
        }

        .hero-decoration-three {
          width: 150px;
          height: 150px;
          top: 43%;
          left: 5%;
          background: rgba(189,145,64,.045);
        }

        /* ==================== العنوان الرئيسي ==================== */

        .hero-heading {
          max-width: 800px;
          margin: 0 auto 25px;
          text-align: center;
        }

        .hero-heading h1 {
          margin: 0;
          color: #294d7a;
          font-size: clamp(28px,4.3vw,43px);
          line-height: 1.5;
          font-weight: 800;
        }

        .hero-heading h1 span {
          color: #bd9140;
        }

        .hero-title-line,
        .hero-bottom-decoration {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 13px;
          color: #bd9140;
          margin: 10px auto 12px;
        }

        .hero-title-line span,
        .hero-bottom-decoration span {
          width: 70px;
          height: 2px;
          background: #bd9140;
          opacity: .8;
        }

        .hero-heading p {
          max-width: 760px;
          margin: auto;
          color: #303d4c;
          font-size: 17px;
          font-weight: 900;
          line-height: 1.9;
        }

        .hero-mobile-break {
          display: none;
        }

        /* ==================== لوحة البحث ==================== */

        .hero-search-panel {
          max-width: 920px;
          margin: auto;
          padding: 14px;
          border: 1px solid rgba(189,145,64,.22);
          border-radius: 16px;
          background: rgba(255,255,255,.78);
          box-shadow: 0 12px 35px rgba(41,77,122,.07);
        }

        .hero-category-tabs {
          display: grid;
          grid-template-columns: repeat(4,minmax(0,1fr));
          gap: 8px;
          align-items: stretch;
          margin-bottom: 14px;
        }

        .hero-category-btn {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          min-width: 0;
          min-height: 46px;
          padding: 6px 5px;
          border: 1px solid rgba(41,77,122,.14);
          border-radius: 10px;
          background: #fff;
          color: #294d7a;
          font-family: inherit;
          font-size: 19px;
          font-weight: 900;
          white-space: nowrap;
          cursor: pointer;
          transition: .25s ease;
        }

        .hero-category-btn:hover,
        .hero-category-btn.active {
          background: #294d7a;
          color: #fff;
          border-color: #294d7a;
        }

        .hero-category-btn svg {
          width: 18px;
          height: 18px;
          flex-shrink: 0;
        }

        .hero-search-box {
          display: flex;
          align-items: center;
          gap: 6px;
          min-width: 0;
          padding: 0 9px;
          border: 1px solid rgba(189,145,64,.45);
          border-radius: 10px;
          background: #fff;
          color: #bd9140;
        }

        .hero-search-box input {
          width: 100%;
          min-width: 0;
          height: 46px;
          padding: 0;
          border: 0;
          outline: none;
          background: transparent;
          color: #294d7a;
          font-family: inherit;
          font-size: 14px;
          font-weight: 700;
        }

        .hero-search-box input::placeholder {
          color: #8994a1;
          font-weight: 700;
        }

        .clear-search {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 3px;
          border: 0;
          background: transparent;
          color: #8b96a3;
          cursor: pointer;
        }

        /* ==================== قائمة العناصر ==================== */

        .hero-list-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          margin-bottom: 11px;
          color: #294d7a;
          font-size: 15px;
          font-weight: 800;
        }

        .hero-count {
          color: #bd9140;
          font-size: 13px;
          font-weight: 800;
        }

        .hero-departments-list {
          padding: 12px;
          border: 1px solid rgba(41,77,122,.12);
          border-radius: 12px;
          background: #fff;
        }

        .hero-departments-grid {
          display: grid;
          grid-template-columns: repeat(2,minmax(0,1fr));
          gap: 8px;
          max-height: 300px;
          overflow-y: auto;
          overflow-x: hidden;
          padding: 2px 4px 2px 2px;
          -webkit-overflow-scrolling: touch;
        }

        .hero-departments-grid::-webkit-scrollbar {
          width: 6px;
        }

        .hero-departments-grid::-webkit-scrollbar-track {
          background: #f1eee7;
          border-radius: 10px;
        }

        .hero-departments-grid::-webkit-scrollbar-thumb {
          background: #bd9140;
          border-radius: 10px;
        }

        .hero-department-item {
          display: flex;
          align-items: center;
          gap: 9px;
          min-height: 43px;
          padding: 7px 10px;
          border: 1px solid rgba(41,77,122,.1);
          border-radius: 9px;
          background: #fbfaf7;
          color: #294d7a;
          font-family: inherit;
          font-size: 14.5px;
          font-weight: 900;
          -webkit-text-stroke: .12px currentColor;
          text-align: right;
          cursor: pointer;
          transition: .2s ease;
        }

        .hero-department-item svg {
          flex-shrink: 0;
          color: #bd9140;
        }

        .hero-department-item span {
          min-width: 0;
          line-height: 1.6;
          font-weight: 900;
        }

        .hero-department-item:hover {
          border-color: #bd9140;
          background: #f8f3e8;
          transform: translateY(-2px);
        }

        .hero-empty {
          padding: 20px;
          color: #8993a0;
          text-align: center;
          font-weight: 700;
        }

        /* ==================== العنصر المختار ==================== */

        .hero-selected-department {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 13px;
          padding: 10px 12px;
          border: 1px solid rgba(189,145,64,.3);
          border-radius: 10px;
          background: #fff;
        }

        .hero-selected-name {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #294d7a;
          font-size: 15.5px;
          font-weight: 900;
          line-height: 1.8;
          min-width: 0;
        }

        .hero-selected-name span {
          display: block;
          overflow-wrap: anywhere;
        }

        .hero-selected-name svg {
          flex-shrink: 0;
          color: #bd9140;
        }

        .hero-reset-btn {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          flex-shrink: 0;
          padding: 7px 10px;
          border: 1px solid #bd9140;
          border-radius: 8px;
          background: transparent;
          color: #a47a30;
          font-family: inherit;
          font-size: 14.5px;
          font-weight: 900;
          cursor: pointer;
          transition: .2s ease;
        }

        .hero-reset-btn:hover {
          background: #bd9140;
          color: #fff;
        }

        /* ==================== المستويات ==================== */

        .hero-level-section {
          padding: 14px;
          border-radius: 12px;
          background: #f8f7f3;
          border: 1px solid rgba(189,145,64,.2);
        }

        .hero-level-section h3 {
          margin: 0 0 6px;
          color: #294d7a;
          font-size: 18px;
          font-weight: 900;
        }

        .hero-level-section p {
          margin: 0 0 12px;
          color: #596575;
          font-size: 14.5px;
          font-weight: 900;
          line-height: 1.8;
        }

        .hero-levels-grid {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 8px;
        }

        .hero-level-btn {
          width: auto;
          min-height: 46px;
          padding: 6px 20px;
          white-space: nowrap;
          border: 1px solid rgba(189,145,64,.4);
          border-radius: 9px;
          background: #fff;
          color: #294d7a;
          font-family: inherit;
          font-size: 16.5px;
          font-weight: 800;
          cursor: pointer;
          transition: .2s ease;
        }

        .hero-level-btn:hover,
        .hero-level-btn.active {
          border-color: #bd9140;
          background: #bd9140;
          color: #fff;
        }

        /* ==================== بطاقة القرار ==================== */

        .hero-result-card {
          margin-top: 15px;
          padding: 16px;
          border: 1px solid rgba(189,145,64,.28);
          border-radius: 14px;
          background: #fff;
          box-shadow: 0 8px 25px rgba(41,77,122,.055);
        }

        .hero-result-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: #bd9140;
        }

        .hero-result-label {
          font-size: 15px;
          font-weight: 900;
        }

        .hero-result-card h2 {
          margin: 10px 0;
          color: #294d7a;
          font-size: clamp(18px,2.8vw,22px);
          line-height: 1.7;
          font-weight: 800;
          overflow-wrap: anywhere;
        }

        .hero-result-divider {
          width: 65px;
          height: 3px;
          margin-bottom: 12px;
          border-radius: 5px;
          background: #bd9140;
        }

        .decision-editor-note {
          display: flex;
          align-items: center;
          gap: 8px;
          margin: 12px 0;
          padding: 11px 13px;
          border: 1px solid #ead9ad;
          border-radius: 9px;
          background: #fffbef;
          color: #806126;
          font-size: 13px;
          font-weight: 800;
          line-height: 1.8;
        }

        .decision-editor-note svg {
          flex-shrink: 0;
        }

        /* ==================== منطقة عرض القرار ==================== */

        .decision-scroll {
          width: 100%;
          overflow: visible;
          padding: 0 0 4px;
        }

        .decision-poster {
          direction: rtl;
          width: 100%;
          max-width: 940px;
          min-width: 0;
          margin: 0 auto;
          padding: 34px 34px 38px;
          background: #fff;
          color: #123c70;
          font-family: "Cairo", "Arial", sans-serif;
          box-sizing: border-box;
          border: 1px solid #f0e6ce;
        }

        .decision-poster *,
        .decision-poster *::before,
        .decision-poster *::after {
          box-sizing: border-box;
          letter-spacing: normal;
        }

        /* ==================== رأس القرار والشعارات ==================== */

        .decision-header {
          display: grid;
          grid-template-columns: minmax(115px,170px) minmax(0,1fr) minmax(115px,170px);
          align-items: start;
          gap: 14px;
          margin-bottom: 12px;
        }

        .decision-logo-box {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 128px;
          margin-top: -8px;
          position: relative;
          overflow: hidden;
          border-radius: 10px;
          background: #fff;
        }

        .decision-logo-box img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: contain;
          object-position: center center;
        }

        .decision-photo-input {
          display: none;
        }

        .decision-center-header {
          min-width: 0;
          text-align: center;
          padding-top: 7px;
        }

        /* عنوان الاتحاد: الخلفية على قد النص */

        .decision-main-title {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: fit-content;
          max-width: 100%;
          min-height: 0;
          margin: 0 auto 10px;
          padding: 12px 54px 8px;
          border: 0;
          border-radius: 14px;
          background:
            radial-gradient(circle at 50% 0%, rgba(255,255,255,.20), rgba(255,255,255,0) 62%),
            linear-gradient(135deg, #0a2a55 0%, #123c70 48%, #1d5191 100%);
          box-shadow: 0 6px 14px rgba(18,60,112,.28);
          color: #fff;
          font-size: clamp(20px,2.9vw,30px);
          line-height: 1.5;
          font-weight: 900;
          text-align: center;
          text-shadow: 0 2px 3px rgba(0,0,0,.35);
          white-space: nowrap;
        }

        /* معينات ذهبية جانبية للزخرفة */

        .decision-main-title::before,
        .decision-main-title::after {
          content: "";
          position: absolute;
          top: 50%;
          width: 11px;
          height: 11px;
          margin-top: -5.5px;
          background: linear-gradient(135deg, #f3d37a, #c8921f);
          transform: rotate(45deg);
          box-shadow: 0 0 0 2px rgba(255,255,255,.18);
        }

        .decision-main-title::before {
          right: 22px;
        }

        .decision-main-title::after {
          left: 22px;
        }

        /* الإطار الذهبي الداخلي الفاتح (نفس شكل الظل الداخلي السابق) */



        /* تم حذف النجمة والخطوط أسفل عنوان الاتحاد */

        .decision-heading {
          display: block;
          margin: 8px 0 5px;
          color: #123c70;
          font-size: clamp(24px,3.2vw,36px);
          line-height: 1.6;
          font-weight: 900;
          -webkit-text-stroke: 1.2px #123c70;
          paint-order: stroke fill;
          text-align: center;
          white-space: nowrap;
        }

        .decision-range {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 12px;
          margin-top: 5px;
          color: #123c70;
          font-size: clamp(24px,3.1vw,36px);
          font-weight: 900;
          text-align: center;
        }

        .decision-range::before,
        .decision-range::after {
          content: "";
          flex: 1;
          max-width: 75px;
          height: 3px;
          background: #d9a936;
        }

        /* ==================== شبكة الأعضاء ==================== */

        .decision-members-grid {
          display: grid;
          grid-template-columns: repeat(4,minmax(0,1fr));
          gap: 12px 10px;
          margin-top: 18px;
        }

        .decision-member {
          position: relative;
          min-width: 0;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          border: 2px solid #e5b52e;
          border-radius: 17px;
          background: #fff;
          box-shadow: 0 2px 5px rgba(18,60,112,.05);
        }

        /* مساحة الصورة: أكبر وتأخذ الجزء الأكبر من المربع */

        .decision-member-photo {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          aspect-ratio: 1 / 1;
          min-height: 0;
          overflow: hidden;
          background: #edf2fa;
          cursor: pointer;
        }

        /* الصورة في المنتصف أفقيًا، والقص من الأسفل فقط */

        .decision-member-photo img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
        }

        /* مكان رفع الصورة */

        .decision-photo-placeholder {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 100%;
          height: 100%;
          padding: 7px;
          color: #7c91aa;
          text-align: center;
          font-size: 13.5px;
          font-weight: 800;
        }

        .decision-photo-placeholder svg {
          width: 34px;
          height: 34px;
          color: #bd9140;
        }

        .decision-photo-placeholder span {
          line-height: 1.7;
        }

        /* الاسم والمسمى الوظيفي (صندوق أصغر) */

        .decision-member-info {
          display: flex;
          flex-direction: column;
          justify-content: center;
          flex: 0 0 auto;
          gap: 0;
          min-height: 0;
          padding: 2px 4px 3px;
          border-top: 2px solid #e5b52e;
          background: linear-gradient(
            180deg,
            #fffdf5,
            #fff3d6
          );
          text-align: center;
        }

        .decision-member-info textarea {
          display: block;
          margin: 0;
          resize: none;
          overflow: visible;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
          width: 100%;
          min-width: 0;
          padding: 0 3px;
          border: 0;
          border-radius: 4px;
          outline: none;
          background: transparent;
          color: #123c70;
          font-family: inherit;
          font-weight: 900;
          text-align: center;
          transition: .2s ease;
        }

        .decision-member-info textarea:hover,
        .decision-member-info textarea:focus {
          box-shadow: 0 0 0 1px #d9b75f;
          background: #fff;
        }

        /* الاسم: Bold واضح وأكبر من المسمى */

        .decision-member-info .decision-member-name {
          font-size: 18px;
          line-height: 1.25;
          font-weight: 800;
          white-space: nowrap;
          overflow-wrap: normal;
          overflow: hidden;
        }

        /* المسمى الوظيفي: Bold بدرجة مناسبة وأصغر قليلًا */

        .decision-member-info .decision-member-role {
          font-size: 15.5px;
          line-height: 1.2;
          font-weight: 700;
        }

        /* ==================== أزرار التنزيل والمشاركة ==================== */

        .hero-result-actions {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 9px;
          margin-top: 15px;
        }

        .hero-action-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          min-width: 125px;
          min-height: 42px;
          padding: 0 15px;
          border: 1px solid #294d7a;
          border-radius: 8px;
          background: #294d7a;
          color: #fff;
          font-family: inherit;
          font-size: 13px;
          font-weight: 800;
          cursor: pointer;
          transition: .2s ease;
        }

        .hero-action-btn:hover {
          border-color: #bd9140;
          background: #bd9140;
          transform: translateY(-2px);
        }

        .hero-feedback {
          margin: 11px 0 0;
          color: #38845a;
          font-size: 13px;
          font-weight: 800;
          text-align: center;
        }

        .hero-bottom-decoration {
          margin-top: 23px;
        }

        /* ==================== التابلت ==================== */

        @media (max-width: 900px) {
          .union-hero {
            padding: 45px 13px 30px;
          }

          .hero-container {
            max-width: 850px;
          }

          .decision-poster {
            padding: 28px 26px 32px;
          }

          .decision-header {
            grid-template-columns: minmax(100px,140px) minmax(0,1fr) minmax(100px,140px);
            gap: 8px;
          }

          .decision-logo-box {
            height: 108px;
            margin-top: -6px;
          }

          .decision-main-title {
            padding: 10px 40px 6px;
          }

          .decision-main-title::before { right: 16px; }
          .decision-main-title::after { left: 16px; }

          .decision-heading {
            font-size: 28px;
            -webkit-text-stroke: 1px #123c70;
          }

          .decision-range {
            font-size: 28px;
          }

          .decision-members-grid {
            gap: 12px 10px;
          }

          .decision-member-photo {
            aspect-ratio: 1 / 1;
          }

          .decision-member-info .decision-member-name {
            font-size: 16px;
          }

          .decision-member-info .decision-member-role {
            font-size: 13.5px;
          }

          .decision-member-info {
            min-height: 0;
          }
        }

        /* ==================== الموبايل ==================== */

        @media (max-width: 760px) {
          .union-hero {
            min-height: auto;
            padding: 28px 8px 22px;
          }

          .hero-container {
            width: 100%;
          }

          .hero-heading {
            margin-bottom: 17px;
            padding: 0 5px;
          }

          .hero-heading h1 {
            font-size: clamp(23px,5.8vw,31px);
            line-height: 1.45;
          }

          .hero-title-line {
            margin: 7px auto 9px;
            gap: 9px;
          }

          .hero-title-line span {
            width: 48px;
          }

          .hero-heading p {
            max-width: 560px;
            font-size: 13.5px;
            line-height: 1.9;
          }

          .hero-mobile-break {
            display: block;
          }

          .hero-search-panel {
            padding: 8px;
            border-radius: 12px;
          }

          .hero-category-tabs {
            grid-template-columns: repeat(4,minmax(0,1fr));
            gap: 5px;
            margin-bottom: 10px;
          }

          .hero-category-btn {
            gap: 4px;
            min-height: 42px;
            padding: 4px 2px;
            font-size: 15px;
            border-radius: 7px;
          }

          .hero-category-btn svg {
            width: 14px;
            height: 14px;
          }

          .hero-search-box {
            padding: 0 4px;
            gap: 3px;
            border-radius: 7px;
          }

          .hero-search-box input {
            height: 39px;
            font-size: 10px;
          }

          .hero-list-heading {
            font-size: 13px;
            margin-bottom: 8px;
          }

          .hero-count {
            font-size: 11px;
          }

          .hero-departments-list {
            padding: 8px;
          }

          .hero-departments-grid {
            grid-template-columns: repeat(2,minmax(0,1fr));
            max-height: 260px;
            gap: 6px;
          }

          .hero-department-item {
            font-size: 12.5px;
            font-weight: 900;
            -webkit-text-stroke: .15px currentColor;
            min-height: 43px;
            padding: 6px 7px;
            gap: 5px;
          }

          .hero-department-item svg {
            width: 14px;
            height: 14px;
          }

          .hero-selected-department {
            padding: 7px;
            gap: 5px;
            margin-bottom: 10px;
          }

          .hero-selected-name {
            font-size: 12.5px;
            gap: 5px;
          }

          .hero-reset-btn {
            padding: 5px 8px;
            font-size: 12px;
          }

          .hero-level-section {
            padding: 10px;
          }

          .hero-level-section h3 {
            font-size: 15.5px;
          }

          .hero-level-section p {
            margin-bottom: 9px;
            font-size: 12px;
          }

          .hero-levels-grid {
            display: grid;
            grid-template-columns: repeat(3,minmax(0,1fr));
            gap: 6px;
          }

          .hero-level-btn {
            width: 100%;
            min-height: 40px;
            padding: 5px 3px;
            font-size: clamp(11.5px,3.5vw,14px);
            border-radius: 7px;
          }

          .hero-result-card {
            margin-top: 11px;
            padding: 10px;
            border-radius: 11px;
          }

          .hero-result-label {
            font-size: 13px;
          }

          .hero-result-card h2 {
            margin: 8px 0;
            font-size: 15px;
          }

          .decision-editor-note {
            font-size: 11px;
            padding: 8px;
          }

          /* نفس التصميم بأربعة أعمدة مع تصغير المقاسات */

          .decision-scroll {
            overflow: visible;
          }

          .decision-poster {
            width: 100%;
            min-width: 0;
            padding: 20px 16px 24px;
          }

          .decision-header {
            grid-template-columns: minmax(40px,.85fr) minmax(0,2.7fr) minmax(40px,.85fr);
            gap: 4px;
            margin-bottom: 8px;
          }

          .decision-logo-box {
            height: auto;
            margin-top: -3px;
            aspect-ratio: 1 / 1;
          }

          .decision-center-header {
            padding-top: 4px;
          }

          .decision-main-title {
            width: fit-content;
            max-width: 100%;
            padding: 6px 22px 4px;
            margin-bottom: 6px;
            border-radius: 9px;
            box-shadow: 0 3px 8px rgba(18,60,112,.25);
            font-size: clamp(12px,3.3vw,19px);
            line-height: 1.5;
          }

          .decision-main-title::before,
          .decision-main-title::after {
            width: 6px;
            height: 6px;
            margin-top: -3px;
          }

          .decision-main-title::before { right: 8px; }
          .decision-main-title::after { left: 8px; }

          .decision-heading {
            margin: 5px 0 3px;
            font-size: clamp(13px,3.9vw,22px);
            line-height: 1.55;
            -webkit-text-stroke: .7px #123c70;
          }

          .decision-range {
            gap: 5px;
            margin-top: 3px;
            font-size: clamp(14px,4.1vw,23px);
          }

          .decision-range::before,
          .decision-range::after {
            height: 2px;
          }

          .decision-members-grid {
            grid-template-columns: repeat(4,minmax(0,1fr));
            gap: 8px 6px;
            margin-top: 12px;
          }

          .decision-member {
            border-width: 1.5px;
            border-radius: 9px;
          }

          .decision-member-photo {
            width: 100%;
            aspect-ratio: 1 / 1;
            min-height: 0;
          }

          .decision-photo-placeholder {
            gap: 4px;
            padding: 3px;
            font-size: clamp(8px,2.2vw,11px);
          }

          .decision-photo-placeholder svg {
            width: 20px;
            height: 20px;
          }

          .decision-member-info {
            min-height: 0;
            gap: 0;
            padding: 1px 2px 2px;
            border-top-width: 1.5px;
          }

          .decision-member-info textarea {
            padding: 0 1px;
          }

          .decision-member-info .decision-member-name {
            font-size: clamp(9.5px,2.6vw,13.5px);
            line-height: 1.2;
          }

          .decision-member-info .decision-member-role {
            font-size: clamp(8.5px,2.2vw,11.5px);
            line-height: 1.2;
          }

          .hero-result-actions {
            gap: 7px;
            margin-top: 10px;
          }

          .hero-action-btn {
            min-width: 110px;
            min-height: 37px;
            font-size: 11px;
            border-radius: 7px;
          }

          .hero-feedback {
            font-size: 11px;
          }

          .hero-bottom-decoration {
            margin-top: 16px;
          }

          .hero-bottom-decoration span {
            width: 45px;
          }
        }

        /* ==================== الموبايلات الصغيرة ==================== */

        @media (max-width: 390px) {
          .union-hero {
            padding: 23px 6px 18px;
          }

          .hero-heading h1 {
            font-size: 23px;
          }

          .hero-heading p {
            font-size: 12.5px;
          }

          .hero-category-tabs {
            gap: 3px;
          }

          .hero-category-btn {
            gap: 3px;
            min-height: 40px;
            font-size: 14px;
            padding: 3px 1px;
          }

          .hero-category-btn svg {
            width: 12px;
            height: 12px;
          }

          .hero-department-item {
            font-size: 11.5px;
            font-weight: 900;
            -webkit-text-stroke: .15px currentColor;
            min-height: 39px;
            padding: 5px;
            gap: 4px;
          }

          .hero-selected-name {
            font-size: 11.5px;
          }

          .hero-reset-btn {
            font-size: 11px;
            padding: 5px 5px;
          }

          .hero-level-btn {
            font-size: clamp(11px,3.4vw,13px);
            padding: 5px 2px;
            min-height: 38px;
          }

          .decision-poster {
            padding: 16px 12px 20px;
          }

          .decision-members-grid {
            gap: 6px 4px;
          }

          .decision-member {
            border-radius: 7px;
          }

          .decision-member-info {
            padding: 2px 1px 3px;
          }
        }

        /* ==================== الشاشات شديدة الصغر ==================== */

        @media (max-width: 330px) {
          .hero-category-btn {
            font-size: 12.5px;
            gap: 2px;
          }

          .hero-category-btn svg {
            width: 11px;
            height: 11px;
          }

          .hero-department-item {
            font-size: 10.5px;
            font-weight: 900;
            -webkit-text-stroke: .12px currentColor;
            gap: 3px;
            padding: 4px;
          }

          .decision-header {
            grid-template-columns: 38px minmax(0,1fr) 38px;
          }

          .decision-member-info .decision-member-name {
            font-size: 9.5px;
          }

          .decision-member-info .decision-member-role {
            font-size: 9px;
          }
        }

        /* ==================== الطباعة والتصدير ==================== */

        @media print {
          .decision-poster {
            width: 100%;
            max-width: 100%;
            border: 0;
          }
        }

      `}),P.jsxs(`section`,{className:`union-hero`,dir:`rtl`,children:[P.jsx(`div`,{className:`hero-decoration hero-decoration-one`}),P.jsx(`div`,{className:`hero-decoration hero-decoration-two`}),P.jsx(`div`,{className:`hero-decoration hero-decoration-three`}),P.jsxs(`div`,{className:`hero-container`,children:[P.jsxs(`div`,{className:`hero-heading`,children:[P.jsxs(`h1`,{children:[`منظومة `,P.jsx(`span`,{children:`قيادية متكاملة`})]}),P.jsxs(`div`,{className:`hero-title-line`,children:[P.jsx(`span`,{}),P.jsx(ps,{size:17}),P.jsx(`span`,{})]}),P.jsxs(`p`,{children:[`منصة تجمع الإدارات واللجان والوحدات، وتتيح الوصول إلى المعلومات`,P.jsx(`br`,{className:`hero-mobile-break`}),`والأنشطة والمحتوى المؤسسي على مختلف المستويات.`]})]}),P.jsxs(`div`,{className:`hero-search-panel`,children:[P.jsxs(`div`,{className:`hero-category-tabs`,children:[lc.map(({id:t,label:n,icon:r})=>P.jsxs(`button`,{type:`button`,className:`hero-category-btn ${e===t?`active`:``}`,onClick:()=>O(t),children:[P.jsx(r,{}),P.jsx(`span`,{children:n})]},t)),P.jsxs(`div`,{className:`hero-search-box`,children:[P.jsx(as,{}),P.jsx(`input`,{type:`search`,value:n,onChange:e=>{r(e.target.value),a(``),s(``),l(``)},placeholder:`بحث...`}),n&&P.jsx(`button`,{type:`button`,className:`clear-search`,onClick:()=>r(``),"aria-label":`مسح البحث`,children:P.jsx(ec,{size:16})})]})]}),!i&&P.jsxs(`div`,{className:`hero-departments-list`,children:[P.jsxs(`div`,{className:`hero-list-heading`,children:[P.jsx(`span`,{children:b.title}),P.jsxs(`span`,{className:`hero-count`,children:[T.length,` `,b.singular]})]}),T.length>0?P.jsx(`div`,{className:`hero-departments-grid`,children:T.map(e=>{let t=b.icon;return P.jsxs(`button`,{type:`button`,className:`hero-department-item`,onClick:()=>te(e),children:[P.jsx(t,{size:17}),P.jsx(`span`,{children:e})]},e)})}):P.jsx(`div`,{className:`hero-empty`,children:`لا توجد نتائج بهذا الاسم.`})]}),i&&P.jsxs(P.Fragment,{children:[P.jsxs(`div`,{className:`hero-selected-department`,children:[P.jsxs(`div`,{className:`hero-selected-name`,children:[_.createElement(b.icon,{size:17}),P.jsx(`span`,{children:i})]}),P.jsxs(`button`,{type:`button`,className:`hero-reset-btn`,onClick:ne,children:[P.jsx(oa,{size:14}),`تغيير `,b.singular]})]}),P.jsxs(`div`,{className:`hero-level-section`,children:[P.jsx(`h3`,{children:`اختاري المستوى الإداري`}),P.jsxs(`p`,{children:[`حددي المستوى المطلوب لعرض محتوى `,b.singular,`.`]}),P.jsx(`div`,{className:`hero-levels-grid`,children:ic.map(e=>P.jsx(`button`,{type:`button`,className:`hero-level-btn ${o===e?`active`:``}`,onClick:()=>{s(e),l(``)},children:e},e))})]}),o&&P.jsxs(`div`,{className:`hero-result-card`,children:[P.jsxs(`div`,{className:`hero-result-top`,children:[P.jsx(`span`,{className:`hero-result-label`,children:`المحتوى المؤسسي`}),P.jsx(ps,{size:19})]}),P.jsx(`h2`,{children:re}),P.jsx(`div`,{className:`hero-result-divider`}),P.jsxs(`div`,{className:`decision-editor-note`,children:[P.jsx(mo,{size:19}),`اضغطي على أي مربع لرفع صورة العضو، ثم اكتبي الاسم والمسمى الوظيفي مباشرة.`]}),P.jsx(`div`,{className:`decision-scroll`,children:P.jsxs(`div`,{className:`decision-poster`,ref:g,dir:`rtl`,children:[P.jsxs(`div`,{className:`decision-header`,children:[P.jsx(`div`,{className:`decision-logo-box`,children:!f.union&&P.jsx(`img`,{src:m.union,alt:`شعار الاتحاد الوطني للقيادات الشبابية`,crossOrigin:`anonymous`,onError:()=>p(e=>({...e,union:!0}))})}),P.jsxs(`div`,{className:`decision-center-header`,children:[P.jsx(`div`,{className:`decision-main-title`,ref:v,children:`الاتحاد الوطني للقيادات الشبابية`}),P.jsxs(`div`,{className:`decision-heading`,ref:y,children:[`قرار تشكيل `,i]}),P.jsx(`div`,{className:`decision-range`,children:ie})]}),P.jsx(`div`,{className:`decision-logo-box`,children:!f.ministry&&P.jsx(`img`,{src:m.ministry,alt:`شعار وزارة الشباب والرياضة`,crossOrigin:`anonymous`,onError:()=>p(e=>({...e,ministry:!0}))})})]}),P.jsx(`div`,{className:`decision-members-grid`,children:C.map((e,t)=>P.jsxs(`div`,{className:`decision-member`,children:[P.jsxs(`label`,{className:`decision-member-photo`,title:`ارفع صورة العضو`,children:[P.jsx(`input`,{type:`file`,accept:`image/*`,className:`decision-photo-input`,onChange:t=>D(e.id,t)}),e.image?P.jsx(`img`,{src:e.image,alt:e.name||`العضو ${t+1}`}):P.jsxs(`div`,{className:`decision-photo-placeholder`,children:[P.jsx(va,{}),P.jsx(`span`,{children:`ارفع صورة العضو`})]})]}),P.jsxs(`div`,{className:`decision-member-info`,children:[P.jsx(mc,{className:`decision-member-name`,value:e.name,onChange:t=>ee(e.id,`name`,t.target.value),placeholder:`اسم العضو`,ariaLabel:`اسم العضو ${t+1}`}),P.jsx(mc,{className:`decision-member-role`,value:e.role,onChange:t=>ee(e.id,`role`,t.target.value),placeholder:`المسمى الوظيفي`,ariaLabel:`المسمى الوظيفي للعضو ${t+1}`})]})]},e.id))})]})}),P.jsxs(`div`,{className:`hero-result-actions`,children:[P.jsxs(`button`,{type:`button`,className:`hero-action-btn`,onClick:async()=>{try{l(`جاري تجهيز صورة القرار...`);let e=await ae();if(!e)throw Error(`Image creation failed`);let t=URL.createObjectURL(e),n=document.createElement(`a`);n.href=t,n.download=`قرار-تشكيل-${i}.png`,document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(t),1e3),l(`تم تنزيل صورة القرار بنجاح.`)}catch(e){console.error(e),l(`تعذر إنشاء الصورة. حاولي مرة أخرى.`)}},children:[P.jsx(no,{size:17}),`تنزيل الصورة`]}),P.jsxs(`button`,{type:`button`,className:`hero-action-btn`,onClick:async()=>{try{l(`جاري تجهيز صورة المشاركة...`);let e=await ae();if(!e)throw Error(`Image creation failed`);let t=new File([e],`قرار-التشكيل.png`,{type:`image/png`});if(navigator.share&&navigator.canShare&&navigator.canShare({files:[t]}))await navigator.share({title:re,text:`${re} ${ie}`,files:[t]}),l(`تم فتح خيارات مشاركة الصورة.`);else{let t=URL.createObjectURL(e),n=document.createElement(`a`);n.href=t,n.download=`قرار-التشكيل.png`,n.click(),setTimeout(()=>URL.revokeObjectURL(t),1e3),l(`المشاركة كصورة غير مدعومة هنا، تم تنزيل الصورة بدلًا من ذلك.`)}}catch(e){e.name!==`AbortError`&&(console.error(e),l(`تعذرت مشاركة الصورة.`))}},children:[P.jsx(ss,{size:17}),`مشاركة الصورة`]})]}),c&&P.jsx(`p`,{className:`hero-feedback`,children:c})]})]})]}),P.jsxs(`div`,{className:`hero-bottom-decoration`,children:[P.jsx(`span`,{}),P.jsx(ps,{size:17}),P.jsx(`span`,{})]})]})]})]})}function bc(){return P.jsx(P.Fragment,{children:P.jsx(yc,{})})}var xc=[{id:1,name:`الإدارة المركزية للتدريب والتأهيل`,icon:oo,path:`/DepartmentsTraining`},{id:2,name:`الإدارة المركزية للتخطيط الاستراتيجي`,icon:fa,path:`/departments/strategic-planning`},{id:3,name:`الإدارة المركزية للموارد البشرية`,icon:xs,path:`/departments/human-resources`},{id:4,name:`الإدارة المركزية للعضوية وشؤون الأعضاء`,icon:Cs,path:`/departments/membership`},{id:5,name:`الإدارة المركزية للتنظيم والمتابعة`,icon:Ca,path:`/departments/organization-follow-up`},{id:6,name:`الإدارة المركزية للمرأة ودعم المرأة`,icon:lo,path:`/departments/women-affairs`},{id:7,name:`الإدارة المركزية للشباب والقيادات`,icon:Cs,path:`/departments/youth-leadership`},{id:8,name:`الإدارة المركزية للمبادرات والمشروعات`,icon:vo,path:`/departments/initiatives-projects`},{id:9,name:`الإدارة المركزية للتعليم والتثقيف`,icon:ca,path:`/departments/education-culture`},{id:10,name:`الإدارة المركزية للتنمية البشرية`,icon:hs,path:`/departments/human-development`},{id:11,name:`الإدارة المركزية لذوي الهمم`,icon:ia,path:`/departments/disability-affairs`},{id:12,name:`الإدارة المركزية للإعلام والصحافة`,icon:wo,path:`/departments/media-journalism`},{id:13,name:`الإدارة المركزية للعلاقات العامة`,icon:co,path:`/departments/public-relations`},{id:14,name:`الإدارة المركزية للتوعية الوطنية`,icon:So,path:`/departments/national-awareness`},{id:15,name:`الإدارة المركزية للعلاقات الحكومية`,icon:go,path:`/departments/government-relations`},{id:16,name:`الإدارة المركزية للعلاقات الخارجية`,icon:io,path:`/departments/external-relations`},{id:17,name:`الإدارة المركزية للشراكات والتعاون المؤسسي`,icon:ts,path:`/departments/partnerships`},{id:18,name:`الإدارة المركزية للتحول الرقمي`,icon:eo,path:`/departments/digital-transformation`},{id:19,name:`الإدارة المركزية للذكاء الاصطناعي`,icon:ua,path:`/departments/artificial-intelligence`},{id:20,name:`الإدارة المركزية لريادة الأعمال`,icon:ys,path:`/departments/entrepreneurship`},{id:21,name:`الإدارة المركزية للتنمية المحلية`,icon:bo,path:`/departments/local-development`},{id:22,name:`الإدارة المركزية لحقوق الإنسان`,icon:ls,path:`/departments/human-rights`},{id:23,name:`الإدارة المركزية للشؤون القانونية`,icon:rs,path:`/departments/legal-affairs`},{id:24,name:`الإدارة المركزية للشؤون المالية`,icon:Ta,path:`/departments/financial-affairs`},{id:25,name:`الإدارة المركزية للفعاليات والمؤتمرات`,icon:ga,path:`/departments/events-conferences`}],Sc=()=>P.jsxs(P.Fragment,{children:[P.jsxs(`main`,{className:`departments-page`,dir:`rtl`,children:[P.jsxs(`div`,{className:`dept-background`,children:[P.jsx(`div`,{className:`dept-bg-circle circle-one`}),P.jsx(`div`,{className:`dept-bg-circle circle-two`}),P.jsx(`div`,{className:`dept-bg-circle circle-three`}),P.jsx(`div`,{className:`dept-grid-pattern`}),P.jsx(`div`,{className:`dept-gold-line line-top`}),P.jsx(`div`,{className:`dept-gold-line line-bottom`}),P.jsxs(`div`,{className:`dept-side-decoration side-right`,children:[P.jsx(`span`,{}),P.jsx(`span`,{}),P.jsx(`span`,{})]}),P.jsxs(`div`,{className:`dept-side-decoration side-left`,children:[P.jsx(`span`,{}),P.jsx(`span`,{}),P.jsx(`span`,{})]}),P.jsx(`div`,{className:`dept-bg-diamond diamond-one`}),P.jsx(`div`,{className:`dept-bg-diamond diamond-two`}),P.jsx(`div`,{className:`dept-bg-diamond diamond-three`})]}),P.jsxs(`div`,{className:`departments-container`,children:[P.jsxs(`nav`,{className:`dept-breadcrumb`,"aria-label":`مسار التنقل`,children:[P.jsx(ri,{to:`/`,className:`breadcrumb-home`,children:`الرئيسية`}),P.jsx(`span`,{className:`breadcrumb-separator`,children:`/`}),P.jsx(ri,{to:`/departments`,className:`breadcrumb-current`,"aria-current":`page`,children:`الإدارات المركزية`})]}),P.jsxs(`header`,{className:`dept-header`,children:[P.jsx(`h1`,{children:`الإدارات المركزية`}),P.jsxs(`div`,{className:`dept-title-decoration`,children:[P.jsx(`span`,{}),P.jsx(`i`,{}),P.jsx(`span`,{})]}),P.jsxs(`p`,{className:`dept-intro`,children:[`منظومة تضم `,P.jsx(`strong`,{children:`25 إدارة مركزية`}),` لتنظيم العمل المؤسسي وتطويره وتنسيق الجهود،`,P.jsx(`br`,{className:`intro-break`}),`وتمكين الشباب وتنمية قدراتهم لتحقيق رؤية الاتحاد وأهدافه.`]})]}),P.jsx(`section`,{className:`departments-grid`,children:xc.map(e=>{let t=e.icon;return P.jsxs(ri,{to:e.path,className:`dept-card`,"aria-label":e.name,children:[P.jsxs(`div`,{className:`dept-card-top`,children:[P.jsx(`div`,{className:`dept-icon-circle`,children:P.jsx(t,{className:`dept-icon`,strokeWidth:1.9})}),P.jsx(`span`,{className:`dept-card-number`,children:String(e.id).padStart(2,`0`)})]}),P.jsxs(`div`,{className:`dept-card-content`,children:[P.jsx(`span`,{className:`dept-card-label`,children:`الإدارة المركزية`}),P.jsx(`h2`,{children:e.name.replace(`الإدارة المركزية`,``)}),P.jsxs(`div`,{className:`dept-card-footer`,children:[P.jsx(`span`,{className:`dept-card-line`}),P.jsx(`span`,{className:`dept-card-diamond`}),P.jsx(`span`,{className:`dept-card-line`})]})]}),P.jsx(`div`,{className:`dept-card-corner`})]},e.id)})}),P.jsxs(`footer`,{className:`dept-bottom`,children:[P.jsxs(`div`,{className:`dept-bottom-decoration`,children:[P.jsx(`span`,{}),P.jsx(`i`,{}),P.jsx(`span`,{})]}),P.jsx(`h3`,{children:`معًا نحو مستقبل أفضل للشباب`}),P.jsx(`p`,{children:`قيادة واعية .. عمل مؤسسي .. مستقبل أفضل`})]})]})]}),P.jsx(`style`,{children:`

        /* =====================================
           GENERAL
        ===================================== */

        .departments-page,
        .departments-page * {
          box-sizing: border-box;
        }

        .departments-page {
          position: relative;
          width: 100%;
          min-height: 100vh;
          padding: 35px 22px 55px;
          overflow: hidden;
          isolation: isolate;
          background: #faf9f5;
          font-family: inherit;
        }

        .dept-background {
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;
          overflow: hidden;
        }

        /* =====================================
           GOLD BACKGROUND DECORATIONS
        ===================================== */

        .dept-bg-circle {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
        }

        .circle-one {
          width: 470px;
          height: 470px;
          top: -250px;
          right: -180px;
          border: 2px solid rgba(190,145,48,.65);
          box-shadow:
            0 0 0 22px rgba(190,145,48,.12),
            0 0 0 45px rgba(190,145,48,.08),
            0 0 0 70px rgba(190,145,48,.045);
        }

        .circle-two {
          width: 350px;
          height: 350px;
          bottom: -190px;
          left: -100px;
          border: 2px solid rgba(190,145,48,.65);
          box-shadow:
            0 0 0 22px rgba(190,145,48,.12),
            0 0 0 45px rgba(190,145,48,.08),
            0 0 0 70px rgba(190,145,48,.045);
        }

        .circle-three {
          width: 200px;
          height: 200px;
          top: 45%;
          right: -150px;
          background: rgba(190,145,48,.09);
          filter: blur(35px);
        }

        .dept-grid-pattern {
          position: absolute;
          inset: 0;
          opacity: .45;

          background-image:
            radial-gradient(#bd9140 1px, transparent 1px);

          background-size: 27px 27px;

          mask-image: linear-gradient(
            to bottom,
            transparent,
            black 15%,
            black 85%,
            transparent
          );
        }

        .dept-gold-line {
          position: absolute;
          height: 3px;
          width: 100%;

          background: linear-gradient(
            90deg,
            transparent,
            #bd9140,
            #e2c16d,
            #bd9140,
            transparent
          );

          opacity: .95;
        }

        .line-top {
          top: 0;
        }

        .line-bottom {
          bottom: 0;
        }

        .dept-side-decoration {
          position: absolute;
          top: 35%;
          display: flex;
          flex-direction: column;
          gap: 12px;
          opacity: .9;
        }

        .side-right {
          right: 25px;
        }

        .side-left {
          left: 25px;
        }

        .dept-side-decoration span {
          width: 13px;
          height: 13px;
          border: 2px solid #b78a36;
          transform: rotate(45deg);
          box-shadow: 0 0 8px rgba(183,138,54,.25);
        }

        .dept-side-decoration span:nth-child(2) {
          width: 19px;
          height: 19px;
        }

        .dept-bg-diamond {
          position: absolute;
          width: 20px;
          height: 20px;
          border: 2px solid rgba(184,139,52,.65);
          transform: rotate(45deg);
        }

        .diamond-one {
          top: 18%;
          left: 12%;
        }

        .diamond-two {
          top: 65%;
          right: 8%;
          width: 30px;
          height: 30px;
        }

        .diamond-three {
          bottom: 12%;
          left: 20%;
          width: 14px;
          height: 14px;
        }

        /* =====================================
           CONTAINER
        ===================================== */

        .departments-container {
          width: 100%;
          max-width: 1150px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }

        /* =====================================
           BREADCRUMB
        ===================================== */

        .dept-breadcrumb {
          display: flex;
          justify-content: flex-start;
          align-items: center;
          gap: 12px;
          width: fit-content;
          margin-bottom: 30px;
          padding: 9px 13px;
          border-radius: 9px;
          background: rgba(255,255,255,.85);
          border: 1px solid rgba(190,145,48,.35);
          box-shadow: 0 3px 12px rgba(110,78,23,.06);
          font-size: 14px;
          font-weight: 800;
        }

        .breadcrumb-home {
          color: #72521e;
          text-decoration: none;
          transition: color .2s ease;
        }

        .breadcrumb-home:hover {
          color: #b58a39;
        }

        .breadcrumb-separator {
          color: #b58a39;
          font-size: 19px;
          font-weight: 900;
        }

        .breadcrumb-current {
          color: #fff;
          background: linear-gradient(
            135deg,
            #c69b4b,
            #98702c
          );
          padding: 7px 14px;
          border-radius: 7px;
          text-decoration: none;
          box-shadow: 0 3px 8px rgba(135,96,32,.18);
        }

        /* =====================================
           HEADER
        ===================================== */

        .dept-header {
          text-align: center;
          max-width: 820px;
          margin: 0 auto;
        }

        .dept-header h1 {
          margin: 0;
          color: #0c2d59;
          font-size: 43px;
          font-weight: 900;
          line-height: 1.4;
        }

        .dept-title-decoration {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 12px;
          margin: 12px auto 15px;
        }

        .dept-title-decoration span {
          width: 95px;
          height: 2px;
          background: linear-gradient(
            90deg,
            transparent,
            #c69b4b
          );
        }

        .dept-title-decoration i {
          width: 12px;
          height: 12px;
          background: #c69b4b;
          transform: rotate(45deg);
          box-shadow: 0 0 8px rgba(198,155,75,.4);
        }

        .dept-intro {
          max-width: 850px;
          margin: 0 auto;
          color: #263b55;
          font-size: 19px;
          line-height: 2;
          font-weight: 700;
        }

        .dept-intro strong {
          color: #98702c;
          font-weight: 900;
        }

        /* =====================================
           DEPARTMENTS GRID
        ===================================== */

        .departments-grid {
          width: 100%;
          max-width: 1080px;
          margin: 48px auto 0;

          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 32px 18px;
          align-items: stretch;
        }

        /* =====================================
           CARD DESIGN
        ===================================== */

        .dept-card {
          position: relative;
          width: 100%;
          min-width: 0;
          min-height: 190px;

          display: flex;
          flex-direction: column;
          align-items: center;

          text-decoration: none;
          color: inherit;

          border-radius: 13px;
          border: 1px solid #d9bd7b;

          background: #ffffff;

          box-shadow:
            0 5px 18px rgba(110,78,23,.09),
            0 1px 3px rgba(15,39,73,.05);

          overflow: hidden;

          transition:
            transform .25s ease,
            box-shadow .25s ease,
            border-color .25s ease;
        }

        .dept-card::before {
          content: "";
          position: absolute;
          top: 0;
          right: 0;
          width: 100%;
          height: 4px;

          background: linear-gradient(
            90deg,
            #9b7027,
            #f1d58b,
            #bd9140,
            #f1d58b,
            #9b7027
          );
        }

        .dept-card:hover {
          transform: translateY(-5px);
          border-color: #b58a39;

          box-shadow:
            0 12px 25px rgba(110,78,23,.17);
        }

        .dept-card:focus-visible {
          outline: 3px solid #bd984f;
          outline-offset: 4px;
        }

        /* رأس الكارت */

        .dept-card-top {
          width: 100%;
          height: 87px;

          display: flex;
          justify-content: center;
          align-items: center;

          position: relative;

          background: linear-gradient(
            145deg,
            #fffefa,
            #f8f5ed
          );

          border-bottom: 1px solid #eee5d1;
        }

        /* رقم الإدارة بالذهبي */

        .dept-card-number {
          position: absolute;
          top: 12px;
          right: 12px;

          color: #fff;
          background: #D9B96E;
          padding: 3px 8px;
          border-radius: 6px;

          font-size: 11px;
          font-weight: 900;
          letter-spacing: 1px;

          box-shadow: 0 2px 6px rgba(110,78,23,.18);
        }

        /* دائرة الأيقونة */

        .dept-icon-circle {
          width: 59px;
          height: 59px;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 50%;

          background: #fff;
          border: 1px solid #d9bd7b;

          box-shadow:
            0 0 0 4px rgba(212,181,111,.15),
            0 3px 10px rgba(10,38,76,.08);

          transition:
            background .25s ease,
            transform .25s ease;
        }

        .dept-icon {
          width: 28px;
          height: 28px;
          color: #123a6b;
        }

        .dept-card:hover .dept-icon-circle {
          background: #f9edcf;
          transform: scale(1.05);
        }

        /* محتوى الكارت - كحلي ملكي ثابت */

        .dept-card-content {
          flex: 1;
          width: 100%;
          min-height: 102px;

          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;

          padding: 13px 9px 10px;

          background: #294D7A;

          position: relative;
        }

        /* الإدارة المركزية بالذهبي */

        .dept-card-label {
          display: block;
          color: #E5CC91;

          font-size: 15px;
          font-weight: 900;

          margin-bottom: 5px;
          text-align: center;
        }

        /* اسم الإدارة بالأبيض */

        .dept-card h2 {
          width: 100%;
          margin: 0;

          color: #fff;
          font-size: 15px;
          font-weight: 900;
          line-height: 1.7;
          text-align: center;
        }

        /* الزخرفة الداخلية البيضاء */

        .dept-card-footer {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 7px;

          width: 65%;
          margin-top: 10px;
        }

        .dept-card-line {
          flex: 1;
          height: 1px;
          background: rgba(237, 201, 127, 0.9);
        }

        .dept-card-diamond {
          width: 7px;
          height: 7px;
          background: #fff;
          transform: rotate(45deg);
        }

        .dept-card-corner {
          position: absolute;
          bottom: 0;
          right: 0;
          width: 28px;
          height: 28px;

          border-top: 1px solid rgba(255,255,255,.6);
          border-left: 1px solid rgba(255,255,255,.6);

          opacity: .8;
        }

        /* =====================================
           BOTTOM MESSAGE
        ===================================== */

        .dept-bottom {
          text-align: center;
          margin: 65px auto 10px;
        }

        .dept-bottom-decoration {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-bottom: 15px;
        }

        .dept-bottom-decoration span {
          width: 65px;
          height: 2px;
          background: #c4a052;
        }

        .dept-bottom-decoration i {
          width: 10px;
          height: 10px;
          background: #c4a052;
          transform: rotate(45deg);
        }

        .dept-bottom h3 {
          margin: 0;
          color: #102f59;
          font-size: 25px;
          font-weight: 900;
        }

        .dept-bottom p {
          color: #98702c;
          font-size: 15px;
          font-weight: 800;
          margin: 10px 0 0;
        }

        /* =====================================
           LARGE LAPTOP
        ===================================== */

        @media (min-width: 1200px) {
          .departments-grid {
            gap: 34px 22px;
          }

          .dept-card {
            min-height: 195px;
          }

          .dept-card-top {
            height: 90px;
          }

          .dept-card-content {
            min-height: 105px;
          }

          .dept-card-label,
          .dept-card h2 {
            font-size: 16px;
          }
        }

        /* =====================================
           LAPTOP
        ===================================== */

        @media (min-width: 901px) and (max-width: 1199px) {
          .departments-page {
            padding: 40px 18px 45px;
          }

          .departments-grid {
            max-width: 950px;
            gap: 30px 14px;
          }

          .dept-card {
            min-height: 180px;
          }

          .dept-card-top {
            height: 80px;
          }

          .dept-icon-circle {
            width: 54px;
            height: 54px;
          }

          .dept-icon {
            width: 25px;
            height: 25px;
          }

          .dept-card-content {
            min-height: 100px;
            padding: 10px 7px;
          }

          .dept-card-label,
          .dept-card h2 {
            font-size: 15px;
          }

          .dept-header h1 {
            font-size: 39px;
          }

          .dept-intro {
            font-size: 18px;
          }
        }

        /* =====================================
           TABLET
        ===================================== */

        @media (min-width: 651px) and (max-width: 900px) {
          .departments-page {
            padding: 35px 20px 45px;
          }

          .dept-breadcrumb {
            margin-bottom: 25px;
            font-size: 13px;
          }

          .dept-header h1 {
            font-size: 35px;
          }

          .dept-intro {
            font-size: 17px;
            line-height: 1.9;
          }

          .departments-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            max-width: 650px;
            gap: 28px 15px;
            margin-top: 40px;
          }

          .dept-card {
            min-height: 172px;
          }

          .dept-card-top {
            height: 74px;
          }

          .dept-icon-circle {
            width: 50px;
            height: 50px;
          }

          .dept-icon {
            width: 23px;
            height: 23px;
          }

          .dept-card-content {
            min-height: 98px;
            padding: 9px 7px;
          }

          .dept-card-label,
          .dept-card h2 {
            font-size: 15px;
          }

          .dept-card h2 {
            line-height: 1.65;
          }

          .dept-card-footer {
            margin-top: 8px;
          }

          .dept-bottom {
            margin-top: 60px;
          }

          .dept-bottom h3 {
            font-size: 25px;
          }
        }

        /* =====================================
           MOBILE
        ===================================== */

        @media (max-width: 650px) {
          .departments-page {
            padding: 25px 10px 38px;
          }

          .dept-breadcrumb {
            gap: 8px;
            margin-bottom: 23px;
            padding: 7px 9px;
            font-size: 11px;
          }

          .breadcrumb-current {
            padding: 6px 10px;
          }

          .dept-header h1 {
            font-size: 27px;
          }

          .dept-title-decoration {
            margin: 9px auto;
          }

          .dept-title-decoration span {
            width: 48px;
          }

          .dept-intro {
            font-size: 14px;
            line-height: 1.9;
            font-weight: 700;
            color: #263b55;
            padding: 0 5px;
            max-width: 440px;
            margin: 0 auto;
          }

          .intro-break {
            display: block;
          }

          .dept-intro strong {
            color: #98702c;
          }

          /* ثلاثة كروت في الصف */

          .departments-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            max-width: 440px;

            gap: 16px 7px;
            margin-top: 32px;
          }

          .dept-card {
            min-height: 125px;
            border-radius: 10px;
          }

          .dept-card-top {
            height: 48px;
          }

          .dept-card-number {
            top: 4px;
            right: 5px;
            padding: 2px 5px;
            font-size: 9px;
          }

          .dept-icon-circle {
            width: 36px;
            height: 36px;
            box-shadow:
              0 0 0 3px rgba(212,181,111,.15);
          }

          .dept-icon {
            width: 19px;
            height: 19px;
          }

          /* تقليل البادينج الداخلي */

          .dept-card-content {
            min-height: 76px;
            padding: 5px 2px 5px;
          }

          .dept-card-label,
          .dept-card h2 {
            font-size: 13px;
          }

          .dept-card-label {
            margin-bottom: 4px;
          }

          .dept-card h2 {
            line-height: 1.55;
          }

          .dept-card-footer {
            width: 70%;
            gap: 5px;
            margin-top: 5px;
          }

          .dept-card-diamond {
            width: 5px;
            height: 5px;
          }

          .dept-card-corner {
            width: 15px;
            height: 15px;
          }

          /* العبارة الختامية */

          .dept-bottom {
            margin-top: 50px;
            padding: 0 5px;
          }

          .dept-bottom-decoration {
            margin-bottom: 13px;
          }

          .dept-bottom-decoration span {
            width: 35px;
          }

          .dept-bottom h3 {
            font-size: 20px;
            font-weight: 900;
          }

          .dept-bottom p {
            font-size: 12px;
            margin-top: 8px;
          }

          .dept-side-decoration {
            opacity: .65;
          }

          .side-right {
            right: 3px;
          }

          .side-left {
            left: 3px;
          }

          .dept-bg-diamond {
            opacity: .7;
          }
        }

        /* =====================================
           SMALL MOBILE
        ===================================== */

        @media (max-width: 370px) {
          .departments-page {
            padding-right: 8px;
            padding-left: 8px;
          }

          .dept-header h1 {
            font-size: 24px;
          }

          .dept-intro {
            font-size: 13px;
            line-height: 1.8;
          }

          .departments-grid {
            gap: 14px 6px;
          }

          .dept-card {
            min-height: 120px;
          }

          .dept-card-top {
            height: 46px;
          }

          .dept-icon-circle {
            width: 34px;
            height: 34px;
          }

          .dept-icon {
            width: 18px;
            height: 18px;
          }

          .dept-card-content {
            min-height: 74px;
            padding: 4px 2px;
          }

          .dept-card-label,
          .dept-card h2 {
            font-size: 12px;
          }

          .dept-card h2 {
            line-height: 1.55;
          }

          .dept-bottom h3 {
            font-size: 18px;
          }

          .dept-bottom p {
            font-size: 11px;
          }
        }

        /* =====================================
           ACCESSIBILITY
        ===================================== */

        @media (prefers-reduced-motion: reduce) {
          .dept-card,
          .dept-icon-circle {
            transition: none;
          }
        }

      `})]}),Cc=`https://placehold.co/1200x800/F7F5EF/294D7A.png?text=Training+Design`,wc=[{id:`republic`,name:`مستوى الجمهورية`,image:Cc},{id:`governorate`,name:`مستوى المحافظة`,image:Cc},{id:`district`,name:`مستوى الحي`,image:Cc},{id:`city`,name:`مستوى المدينة`,image:Cc},{id:`village`,name:`مستوى القرية`,image:Cc},{id:`center`,name:`مستوى المركز`,image:Cc}];function Tc(){let[e,t]=_.useState(``),[n,r]=_.useState(``),[i,a]=_.useState(``),o=wc.find(e=>e.id===n),s=wc.filter(t=>t.name.includes(e.trim()));return P.jsxs(`div`,{className:`training-page`,dir:`rtl`,children:[P.jsx(`style`,{children:`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&display=swap');

        .training-page {
          --navy: #294D7A;
          --deep-navy: #173858;
          --gold: #BD9140;
          --light-gold: #E5CC91;
          --cream: #FAF9F5;

          min-height: 100vh;
          position: relative;
          overflow: hidden;
          background:
            radial-gradient(ellipse at 10% 15%, rgba(225,210,174,.20), transparent 32%),
            radial-gradient(ellipse at 90% 75%, rgba(190,145,64,.12), transparent 30%),
            linear-gradient(135deg, #FCFBF8 0%, #F7F5EF 50%, #FCFBF8 100%);
          font-family: 'Cairo', sans-serif;
          color: var(--deep-navy);
          padding: 22px 5% 25px;
        }

        .training-page,
        .training-page * {
          box-sizing: border-box;
        }

        /* خلفية زخرفية هادئة */
        .training-page::before {
          content: "";
          position: absolute;
          width: 450px;
          height: 450px;
          border: 1px solid rgba(189,145,64,.12);
          border-radius: 50%;
          top: 170px;
          right: -300px;
          box-shadow:
            0 0 0 25px rgba(189,145,64,.035),
            0 0 0 55px rgba(189,145,64,.025);
          pointer-events: none;
        }

        .training-page::after {
          content: "";
          position: absolute;
          width: 400px;
          height: 400px;
          border: 1px solid rgba(41,77,122,.08);
          border-radius: 50%;
          bottom: 50px;
          left: -280px;
          box-shadow:
            0 0 0 25px rgba(41,77,122,.025),
            0 0 0 55px rgba(41,77,122,.02);
          pointer-events: none;
        }

        .training-container {
          width: 100%;
          max-width: 1250px;
          margin: auto;
          position: relative;
          z-index: 1;
        }

        /* Breadcrumb */
        .training-breadcrumb {
          display: flex;
          align-items: center;
          justify-content: flex-start;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 25px;
          font-size: 14px;
          font-weight: 800;
        }

        .training-breadcrumb a {
          color: #294D7A;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 7px;
          transition: color .25s ease;
        }

        .training-breadcrumb a:hover {
          color: #BD9140;
        }

        .training-breadcrumb a svg {
          width: 16px;
          height: 16px;
        }

        .training-breadcrumb .breadcrumb-arrow {
          color: #BD9140;
          display: flex;
          align-items: center;
        }

        .training-breadcrumb .breadcrumb-arrow svg {
          width: 16px;
          height: 16px;
        }

        .training-breadcrumb .current-page {
          color: #BD9140;
          font-weight: 900;
        }

        /* عنوان الصفحة */
        .training-header {
          text-align: center;
          margin: 0 auto 22px;
        }

        .training-title {
          color: #294D7A;
          font-size: 31px;
          font-weight: 900;
          line-height: 1.6;
          margin: 0 0 7px;
        }

        .training-title span {
          color: #BD9140;
        }

        .training-title-line {
          width: 75px;
          height: 3px;
          border-radius: 5px;
          background: linear-gradient(90deg, transparent, #BD9140, transparent);
          margin: 5px auto 12px;
        }

        .training-description {
          max-width: 780px;
          margin: 0 auto;
          color: #34485E;
          font-size: 16px;
          line-height: 1.9;
          font-weight: 700;
          text-align: center;
        }

        .training-description span {
          display: block;
        }

        /* البحث والتصنيف */
        .training-controls {
          max-width: 850px;
          margin: 30px auto 0;
          display: grid;
          grid-template-columns: minmax(0, 1fr) 230px;
          gap: 14px;
          align-items: center;
        }

        .training-search,
        .training-select-wrapper {
          height: 57px;
          display: flex;
          align-items: center;
          gap: 11px;
          padding: 0 17px;
          background: rgba(255,255,255,.94);
          border: 1.5px solid #E5D6B6;
          border-radius: 15px;
          box-shadow: 0 4px 13px rgba(30,48,68,.045);
          transition: border-color .25s ease, box-shadow .25s ease;
        }

        .training-search:focus-within,
        .training-select-wrapper:focus-within {
          border-color: #BD9140;
          box-shadow: 0 0 0 3px rgba(189,145,64,.10);
        }

        .training-search > svg,
        .training-select-wrapper > svg {
          width: 21px;
          height: 21px;
          color: #BD9140;
          flex-shrink: 0;
        }

        .training-search input {
          width: 100%;
          min-width: 0;
          border: none;
          outline: none;
          background: transparent;
          color: #294D7A;
          font-family: 'Cairo', sans-serif;
          font-size: 14px;
          font-weight: 600;
        }

        .training-search input::placeholder {
          color: #929BA6;
        }

        .training-select-wrapper {
          position: relative;
          gap: 9px;
        }

        .training-select-label {
          color: #294D7A;
          font-size: 13px;
          font-weight: 800;
          white-space: nowrap;
        }

        .training-select-wrapper select {
          appearance: none;
          -webkit-appearance: none;
          width: 100%;
          min-width: 0;
          border: none;
          outline: none;
          background: transparent;
          color: #BD9140;
          font-family: 'Cairo', sans-serif;
          font-size: 13px;
          font-weight: 800;
          cursor: pointer;
        }

        .training-select-wrapper select option {
          color: #294D7A;
          background: #FFFFFF;
          font-weight: 700;
        }

        .training-select-arrow {
          width: 17px !important;
          height: 17px !important;
          color: #BD9140;
          pointer-events: none;
        }

        /* مساحة عرض التصميم */
        .training-preview {
          max-width: 850px;
          margin: 25px auto 0;
          padding: 17px;
          border: 1.5px solid rgba(229,196,119,.75);
          border-radius: 22px;
          background: rgba(255,255,255,.82);
          box-shadow:
            0 5px 0 rgba(189,145,64,.09),
            0 9px 22px rgba(30,48,68,.055);
          animation: trainingFade .35s ease;
        }

        @keyframes trainingFade {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .training-preview-title {
          color: #294D7A;
          font-size: 17px;
          font-weight: 900;
          text-align: center;
          margin: 0 0 14px;
        }

        .training-image-frame {
          width: 100%;
          min-height: 300px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          border: 1px solid #E8E4DA;
          border-radius: 15px;
          background: linear-gradient(135deg, #FAFAF8, #F2F1EC);
        }

        .training-image-frame img {
          display: block;
          width: 100%;
          max-height: 650px;
          object-fit: contain;
        }

        /* أزرار التنزيل والمشاركة */
        .training-actions {
          display: flex;
          justify-content: center;
          gap: 13px;
          margin-top: 17px;
        }

        .training-action-btn {
          min-width: 145px;
          min-height: 47px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 9px 20px;
          border: none;
          border-radius: 12px;
          color: #FFFFFF;
          font-family: 'Cairo', sans-serif;
          font-size: 14px;
          font-weight: 800;
          cursor: pointer;
          transition: transform .2s ease, box-shadow .2s ease;
        }

        .training-action-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 12px rgba(30,48,68,.15);
        }

        .training-action-btn svg {
          width: 18px;
          height: 18px;
        }

        .training-download {
          background: #294D7A;
        }

        .training-share {
          background: #BD9140;
        }

        .training-share-message {
          margin: 10px 0 0;
          text-align: center;
          color: #294D7A;
          font-size: 12px;
          font-weight: 700;
        }

        /* رسالة عدم وجود نتائج */
        .training-no-results {
          grid-column: 1 / -1;
          color: #8A96A4;
          font-size: 12px;
          text-align: center;
        }

        /* النجمة السفلية */
        .training-bottom-decoration {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 20px;
          margin: 35px auto 5px;
          max-width: 800px;
        }

        .training-bottom-decoration span {
          flex: 1;
          height: 2px;
          border-radius: 5px;
          background: linear-gradient(90deg, transparent, #D3A64D);
        }

        .training-bottom-decoration span:last-child {
          transform: rotate(180deg);
        }

        .training-bottom-decoration svg {
          width: 35px;
          height: 35px;
          color: #BD9140;
          fill: #E5CC91;
          stroke: #BD9140;
        }

        /* اللابتوب */
        @media (max-width: 1100px) {
          .training-page {
            padding: 20px 4% 23px;
          }

          .training-title {
            font-size: 28px;
          }

          .training-description {
            font-size: 15px;
            max-width: 680px;
          }

          .training-controls,
          .training-preview {
            max-width: 800px;
          }

          .training-image-frame {
            min-height: 270px;
          }
        }

        /* التابلت */
        @media (max-width: 768px) {
          .training-page {
            padding: 18px 3% 22px;
          }

          .training-breadcrumb {
            font-size: 13px;
            margin-bottom: 22px;
          }

          .training-title {
            font-size: 25px;
          }

          .training-description {
            font-size: 14px;
            max-width: 540px;
          }

          .training-controls {
            grid-template-columns: minmax(0, 1fr) 205px;
            gap: 10px;
            margin-top: 25px;
          }

          .training-search,
          .training-select-wrapper {
            height: 53px;
            padding: 0 12px;
          }

          .training-search input {
            font-size: 13px;
          }

          .training-select-label,
          .training-select-wrapper select {
            font-size: 12px;
          }

          .training-preview {
            margin-top: 21px;
            padding: 13px;
          }

          .training-image-frame {
            min-height: 240px;
          }

          .training-bottom-decoration {
            margin-top: 28px;
          }
        }

        /* الموبايل */
        @media (max-width: 560px) {
          .training-page {
            padding: 15px 12px 20px;
          }

          .training-breadcrumb {
            gap: 6px;
            font-size: 11px;
            margin-bottom: 20px;
          }

          .training-breadcrumb a,
          .training-breadcrumb .current-page {
            gap: 4px;
          }

          .training-breadcrumb a svg {
            width: 13px;
            height: 13px;
          }

          .training-breadcrumb .breadcrumb-arrow svg {
            width: 13px;
            height: 13px;
          }

          .training-header {
            margin-bottom: 19px;
          }

          .training-title {
            font-size: 19px;
            line-height: 1.8;
          }

          .training-title-line {
            width: 55px;
            margin: 3px auto 10px;
          }

          .training-description {
            font-size: 12px;
            line-height: 1.9;
            padding: 0 3px;
            max-width: 390px;
          }

          /* البحث والتصنيف على الموبايل */
          .training-controls {
            grid-template-columns: minmax(0, 1fr) 125px;
            gap: 8px;
            margin-top: 21px;
          }

          .training-search,
          .training-select-wrapper {
            height: 48px;
            gap: 7px;
            padding: 0 9px;
            border-radius: 12px;
          }

          .training-search > svg,
          .training-select-wrapper > svg {
            width: 17px;
            height: 17px;
          }

          .training-search input {
            font-size: 11px;
          }

          .training-search input::placeholder {
            font-size: 10px;
          }

          .training-select-label {
            font-size: 11px;
          }

          .training-select-wrapper select {
            font-size: 10px;
          }

          .training-select-arrow {
            width: 13px !important;
            height: 13px !important;
          }

          .training-preview {
            margin-top: 19px;
            padding: 10px;
            border-radius: 17px;
          }

          .training-preview-title {
            font-size: 14px;
            margin-bottom: 10px;
          }

          .training-image-frame {
            min-height: 190px;
          }

          .training-actions {
            gap: 9px;
            margin-top: 12px;
          }

          .training-action-btn {
            flex: 1;
            min-width: 0;
            min-height: 43px;
            padding: 8px 10px;
            gap: 6px;
            font-size: 12px;
            border-radius: 10px;
          }

          .training-action-btn svg {
            width: 16px;
            height: 16px;
          }

          .training-bottom-decoration {
            margin-top: 25px;
            gap: 12px;
          }

          .training-bottom-decoration svg {
            width: 28px;
            height: 28px;
          }
        }

        /* الشاشات الصغيرة جدًا */
        @media (max-width: 360px) {
          .training-page {
            padding-right: 9px;
            padding-left: 9px;
          }

          .training-title {
            font-size: 18px;
          }

          .training-description {
            font-size: 11px;
          }

          .training-controls {
            grid-template-columns: minmax(0, 1fr) 116px;
            gap: 6px;
          }

          .training-search,
          .training-select-wrapper {
            padding: 0 7px;
          }

          .training-search input {
            font-size: 10px;
          }

          .training-select-label,
          .training-select-wrapper select {
            font-size: 9px;
          }

          .training-image-frame {
            min-height: 165px;
          }

          .training-action-btn {
            font-size: 11px;
          }
        }
      `}),P.jsxs(`div`,{className:`training-container`,children:[P.jsxs(`nav`,{className:`training-breadcrumb`,children:[P.jsxs(ri,{to:`/`,children:[P.jsx(fo,{}),`الرئيسية`]}),P.jsx(`span`,{className:`breadcrumb-arrow`,children:P.jsx(Sa,{})}),P.jsx(ri,{to:`/departments`,children:`الإدارات المركزية`}),P.jsx(`span`,{className:`breadcrumb-arrow`,children:P.jsx(Sa,{})}),P.jsx(`span`,{className:`current-page`,children:`التدريب والتأهيل`})]}),P.jsxs(`header`,{className:`training-header`,children:[P.jsxs(`h1`,{className:`training-title`,children:[`الإدارة المركزية للتدريب`,P.jsx(`span`,{children:` والتأهيل`})]}),P.jsx(`div`,{className:`training-title-line`}),P.jsxs(`p`,{className:`training-description`,children:[P.jsx(`span`,{children:`تنظيم وتطوير منظومة التدريب والتأهيل وتنمية قدرات الشباب`}),P.jsx(`span`,{children:`وإعداد القيادات على مستوى الجمهورية.`})]})]}),P.jsxs(`section`,{className:`training-controls`,children:[P.jsxs(`div`,{className:`training-search`,children:[P.jsx(as,{}),P.jsx(`input`,{type:`text`,placeholder:`ابحث عن المستوى الإداري...`,value:e,onChange:e=>t(e.target.value),"aria-label":`البحث عن مستوى إداري`})]}),P.jsxs(`div`,{className:`training-select-wrapper`,children:[P.jsx(ds,{}),P.jsx(`span`,{className:`training-select-label`,children:`التصنيف`}),P.jsxs(`select`,{value:n,onChange:e=>{r(e.target.value),a(``)},"aria-label":`اختيار التصنيف`,children:[P.jsx(`option`,{value:``,children:`اختاري المستوى`}),s.map(e=>P.jsx(`option`,{value:e.id,children:e.name},e.id))]}),P.jsx(ba,{className:`training-select-arrow`})]})]}),o&&P.jsxs(`section`,{className:`training-preview`,children:[P.jsx(`h2`,{className:`training-preview-title`,children:o.name}),P.jsx(`div`,{className:`training-image-frame`,children:P.jsx(`img`,{src:o.image,alt:`تصميم ${o.name}`})}),P.jsxs(`div`,{className:`training-actions`,children:[P.jsxs(`button`,{type:`button`,className:`training-action-btn training-download`,onClick:()=>{if(!o)return;let e=document.createElement(`a`);e.href=o.image,e.download=`${o.name}.png`,e.target=`_blank`,document.body.appendChild(e),e.click(),document.body.removeChild(e)},children:[P.jsx(no,{}),`تنزيل`]}),P.jsxs(`button`,{type:`button`,className:`training-action-btn training-share`,onClick:async()=>{if(!o)return;let e=new URL(o.image,window.location.origin).href;try{navigator.share?await navigator.share({title:o.name,text:`تصميم ${o.name}`,url:e}):navigator.clipboard?(await navigator.clipboard.writeText(e),a(`تم نسخ رابط التصميم بنجاح.`)):a(`المشاركة غير متاحة على هذا المتصفح.`)}catch(e){e.name!==`AbortError`&&a(`تعذرت المشاركة، حاولي مرة أخرى.`)}},children:[P.jsx(ss,{}),`مشاركة`]})]}),i&&P.jsx(`p`,{className:`training-share-message`,children:i})]},o.id),P.jsxs(`div`,{className:`training-bottom-decoration`,children:[P.jsx(`span`,{}),P.jsx(_s,{}),P.jsx(`span`,{})]})]})]})}function Ec(){return P.jsxs(P.Fragment,{children:[P.jsx(hi,{}),P.jsx(`main`,{children:P.jsx(Tn,{})}),P.jsx(gi,{})]})}v.createRoot(document.getElementById(`root`)).render(P.jsx(_.StrictMode,{children:P.jsx(function(){return P.jsx(ni,{children:P.jsx(tr,{children:P.jsxs(En,{element:P.jsx(Ec,{}),children:[P.jsx(En,{path:`/`,element:P.jsx(bc,{})}),P.jsx(En,{path:`/departments`,element:P.jsx(Sc,{})}),P.jsx(En,{path:`/departmentstraining`,element:P.jsx(Tc,{})})]})})})},{})}));