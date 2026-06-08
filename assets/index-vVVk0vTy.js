var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,a)=>(a=n==null?{}:e(i(n)),s(r||!n||!n.__esModule?t(a,`default`,{value:n,enumerable:!0}):a,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.iterator;function m(e){return typeof e!=`object`||!e?null:(e=p&&e[p]||e[`@@iterator`],typeof e==`function`?e:null)}var h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var x=b.prototype=new y;x.constructor=b,g(x,v.prototype),x.isPureReactComponent=!0;var S=Array.isArray;function C(){}var w={H:null,A:null,T:null,S:null},ee=Object.prototype.hasOwnProperty;function te(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ne(e,t){return te(e.type,t,e.props)}function re(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function ie(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var ae=/\/+/g;function oe(e,t){return typeof e==`object`&&e&&e.key!=null?ie(``+e.key):t.toString(36)}function se(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(C,C):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function T(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,T(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+oe(e,0):a,S(o)?(i=``,c!=null&&(i=c.replace(ae,`$&/`)+`/`),T(o,r,i,``,function(e){return e})):o!=null&&(re(o)&&(o=ne(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ae,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(S(e))for(var u=0;u<e.length;u++)a=e[u],s=l+oe(a,u),c+=T(a,r,i,s,o);else if(u=m(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+oe(a,u++),c+=T(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return T(se(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function ce(e,t,n){if(e==null)return e;var r=[],i=0;return T(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function E(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var D=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},O={map:ce,forEach:function(e,t,n){ce(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ce(e,function(){t++}),t},toArray:function(e){return ce(e,function(e){return e})||[]},only:function(e){if(!re(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=O,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return w.H.useMemoCache(e)}},e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!ee.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return te(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)ee.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return te(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=re,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:E}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=function(e){var t=w.T,n={};w.T=n;try{var r=e(),i=w.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(C,D)}catch(e){D(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),w.T=t}},e.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},e.use=function(e){return w.H.use(e)},e.useActionState=function(e,t,n){return w.H.useActionState(e,t,n)},e.useCallback=function(e,t){return w.H.useCallback(e,t)},e.useContext=function(e){return w.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return w.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return w.H.useEffect(e,t)},e.useEffectEvent=function(e){return w.H.useEffectEvent(e)},e.useId=function(){return w.H.useId()},e.useImperativeHandle=function(e,t,n){return w.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return w.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return w.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return w.H.useMemo(e,t)},e.useOptimistic=function(e,t){return w.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return w.H.useReducer(e,t,n)},e.useRef=function(e){return w.H.useRef(e)},e.useState=function(e){return w.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return w.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return w.H.useTransition()},e.version=`19.2.7`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m)if(n(c)!==null)m=!0,S||(S=!0,re());else{var t=n(l);t!==null&&oe(x,t.startTime-e)}}var S=!1,C=-1,w=5,ee=-1;function te(){return g?!0:!(e.unstable_now()-ee<w)}function ne(){if(g=!1,S){var t=e.unstable_now();ee=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&te());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&oe(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?re():S=!1}}}var re;if(typeof y==`function`)re=function(){y(ne)};else if(typeof MessageChannel<`u`){var ie=new MessageChannel,ae=ie.port2;ie.port1.onmessage=ne,re=function(){ae.postMessage(null)}}else re=function(){_(ne,0)};function oe(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,oe(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,re()))),r},e.unstable_shouldYield=te,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`);function o(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:``+r,children:e,containerInfo:t,implementation:n}}var s=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function c(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return o(e,t,null,r)},e.flushSync=function(e){var t=s.T,n=i.p;try{if(s.T=null,i.p=2,e)return e()}finally{s.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`)if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=c(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0})}}else t??i.d.M(e)},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`)if(t){var n=c(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0})}else i.d.m(e)},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return s.H.useFormState(e,t,n)},e.useFormStatus=function(){return s.H.useHostTransitionStatus()},e.version=`19.2.7`})),m=o(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}var h=Object.assign,g=Symbol.for(`react.element`),_=Symbol.for(`react.transitional.element`),v=Symbol.for(`react.portal`),y=Symbol.for(`react.fragment`),b=Symbol.for(`react.strict_mode`),x=Symbol.for(`react.profiler`),S=Symbol.for(`react.consumer`),C=Symbol.for(`react.context`),w=Symbol.for(`react.forward_ref`),ee=Symbol.for(`react.suspense`),te=Symbol.for(`react.suspense_list`),ne=Symbol.for(`react.memo`),re=Symbol.for(`react.lazy`),ie=Symbol.for(`react.activity`),ae=Symbol.for(`react.memo_cache_sentinel`),oe=Symbol.iterator;function se(e){return typeof e!=`object`||!e?null:(e=oe&&e[oe]||e[`@@iterator`],typeof e==`function`?e:null)}var T=Symbol.for(`react.client.reference`);function ce(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===T?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case y:return`Fragment`;case x:return`Profiler`;case b:return`StrictMode`;case ee:return`Suspense`;case te:return`SuspenseList`;case ie:return`Activity`}if(typeof e==`object`)switch(e.$$typeof){case v:return`Portal`;case C:return e.displayName||`Context`;case S:return(e._context.displayName||`Context`)+`.Consumer`;case w:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case ne:return t=e.displayName||null,t===null?ce(e.type)||`Memo`:t;case re:t=e._payload,e=e._init;try{return ce(e(t))}catch{}}return null}var E=Array.isArray,D=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,O=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,le={pending:!1,data:null,method:null,action:null},ue=[],de=-1;function fe(e){return{current:e}}function k(e){0>de||(e.current=ue[de],ue[de]=null,de--)}function A(e,t){de++,ue[de]=e.current,e.current=t}var pe=fe(null),me=fe(null),j=fe(null),he=fe(null);function ge(e,t){switch(A(j,t),A(me,e),A(pe,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Vd(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Vd(t),e=Hd(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}k(pe),A(pe,e)}function _e(){k(pe),k(me),k(j)}function ve(e){e.memoizedState!==null&&A(he,e);var t=pe.current,n=Hd(t,e.type);t!==n&&(A(me,e),A(pe,n))}function ye(e){me.current===e&&(k(pe),k(me)),he.current===e&&(k(he),Qf._currentValue=le)}var be,xe;function Se(e){if(be===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);be=t&&t[1]||``,xe=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+be+e+xe}var Ce=!1;function we(e,t){if(!e||Ce)return``;Ce=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}e.call(n.prototype)}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Ce=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Se(n):``}function Te(e,t){switch(e.tag){case 26:case 27:case 5:return Se(e.type);case 16:return Se(`Lazy`);case 13:return e.child!==t&&t!==null?Se(`Suspense Fallback`):Se(`Suspense`);case 19:return Se(`SuspenseList`);case 0:case 15:return we(e.type,!1);case 11:return we(e.type.render,!1);case 1:return we(e.type,!0);case 31:return Se(`Activity`);default:return``}}function Ee(e){try{var t=``,n=null;do t+=Te(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var De=Object.prototype.hasOwnProperty,Oe=t.unstable_scheduleCallback,ke=t.unstable_cancelCallback,Ae=t.unstable_shouldYield,je=t.unstable_requestPaint,Me=t.unstable_now,Ne=t.unstable_getCurrentPriorityLevel,Pe=t.unstable_ImmediatePriority,Fe=t.unstable_UserBlockingPriority,Ie=t.unstable_NormalPriority,Le=t.unstable_LowPriority,Re=t.unstable_IdlePriority,ze=t.log,Be=t.unstable_setDisableYieldValue,Ve=null,He=null;function Ue(e){if(typeof ze==`function`&&Be(e),He&&typeof He.setStrictMode==`function`)try{He.setStrictMode(Ve,e)}catch{}}var We=Math.clz32?Math.clz32:Ke,Ge=Math.log,M=Math.LN2;function Ke(e){return e>>>=0,e===0?32:31-(Ge(e)/M|0)|0}var qe=256,Je=262144,Ye=4194304;function Xe(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ze(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=Xe(n))):i=Xe(o):i=Xe(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=Xe(n))):i=Xe(o)):i=Xe(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function Qe(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function $e(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function et(){var e=Ye;return Ye<<=1,!(Ye&62914560)&&(Ye=4194304),e}function tt(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function nt(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function rt(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-We(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&it(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function it(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-We(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function at(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-We(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function ot(e,t){var n=t&-t;return n=n&42?1:st(n),(n&(e.suspendedLanes|t))===0?n:0}function st(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function ct(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function lt(){var e=O.p;return e===0?(e=window.event,e===void 0?32:mp(e.type)):e}function ut(e,t){var n=O.p;try{return O.p=e,t()}finally{O.p=n}}var dt=Math.random().toString(36).slice(2),ft=`__reactFiber$`+dt,pt=`__reactProps$`+dt,mt=`__reactContainer$`+dt,ht=`__reactEvents$`+dt,gt=`__reactListeners$`+dt,_t=`__reactHandles$`+dt,vt=`__reactResources$`+dt,yt=`__reactMarker$`+dt;function bt(e){delete e[ft],delete e[pt],delete e[ht],delete e[gt],delete e[_t]}function xt(e){var t=e[ft];if(t)return t;for(var n=e.parentNode;n;){if(t=n[mt]||n[ft]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=df(e);e!==null;){if(n=e[ft])return n;e=df(e)}return t}e=n,n=e.parentNode}return null}function St(e){if(e=e[ft]||e[mt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Ct(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function wt(e){var t=e[vt];return t||=e[vt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function Tt(e){e[yt]=!0}var Et=new Set,Dt={};function Ot(e,t){kt(e,t),kt(e+`Capture`,t)}function kt(e,t){for(Dt[e]=t,e=0;e<t.length;e++)Et.add(t[e])}var At=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),jt={},Mt={};function Nt(e){return De.call(Mt,e)?!0:De.call(jt,e)?!1:At.test(e)?Mt[e]=!0:(jt[e]=!0,!1)}function Pt(e,t,n){if(Nt(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,``+n)}}function Ft(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,``+n)}}function It(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,``+r)}}function Lt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function Rt(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function zt(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Bt(e){if(!e._valueTracker){var t=Rt(e)?`checked`:`value`;e._valueTracker=zt(e,t,``+e[t])}}function Vt(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Rt(e)?e.checked?`true`:`false`:e.value),e=r,e===n?!1:(t.setValue(e),!0)}function Ht(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}var Ut=/[\n"\\]/g;function Wt(e){return e.replace(Ut,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function Gt(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Lt(t)):e.value!==``+Lt(t)&&(e.value=``+Lt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):qt(e,o,Lt(n)):qt(e,o,Lt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Lt(s):e.removeAttribute(`name`)}function Kt(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){Bt(e);return}n=n==null?``:``+Lt(n),t=t==null?n:``+Lt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),Bt(e)}function qt(e,t,n){t===`number`&&Ht(e.ownerDocument)===e||e.defaultValue===``+n||(e.defaultValue=``+n)}function Jt(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Lt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Yt(e,t,n){if(t!=null&&(t=``+Lt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n==null?``:``+Lt(n)}function Xt(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(E(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=Lt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),Bt(e)}function Zt(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Qt=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function $t(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||Qt.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function en(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&$t(e,a,r)}else for(var o in t)t.hasOwnProperty(o)&&$t(e,o,t[o])}function tn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var nn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),rn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function an(e){return rn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function on(){}var sn=null;function cn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ln=null,un=null;function dn(e){var t=St(e);if(t&&(e=t.stateNode)){var n=e[pt]||null;a:switch(e=t.stateNode,t.type){case`input`:if(Gt(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+Wt(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[pt]||null;if(!a)throw Error(i(90));Gt(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&Vt(r)}break a;case`textarea`:Yt(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&Jt(e,!!n.multiple,t,!1)}}}var fn=!1;function pn(e,t,n){if(fn)return e(t,n);fn=!0;try{return e(t)}finally{if(fn=!1,(ln!==null||un!==null)&&(bu(),ln&&(t=ln,e=un,un=ln=null,dn(t),e)))for(t=0;t<e.length;t++)dn(e[t])}}function mn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[pt]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=!(e===`button`||e===`input`||e===`select`||e===`textarea`)),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var hn=!(typeof window>`u`||window.document===void 0||window.document.createElement===void 0),gn=!1;if(hn)try{var _n={};Object.defineProperty(_n,"passive",{get:function(){gn=!0}}),window.addEventListener(`test`,_n,_n),window.removeEventListener(`test`,_n,_n)}catch{gn=!1}var vn=null,yn=null,bn=null;function xn(){if(bn)return bn;var e,t=yn,n=t.length,r,i=`value`in vn?vn.value:vn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return bn=i.slice(e,1<r?1-r:void 0)}function Sn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Cn(){return!0}function wn(){return!1}function Tn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Cn:wn,this.isPropagationStopped=wn,this}return h(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Cn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Cn)},persist:function(){},isPersistent:Cn}),t}var En={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Dn=Tn(En),On=h({},En,{view:0,detail:0}),kn=Tn(On),An,jn,Mn,Nn=h({},On,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Wn,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Mn&&(Mn&&e.type===`mousemove`?(An=e.screenX-Mn.screenX,jn=e.screenY-Mn.screenY):jn=An=0,Mn=e),An)},movementY:function(e){return`movementY`in e?e.movementY:jn}}),Pn=Tn(Nn),Fn=Tn(h({},Nn,{dataTransfer:0})),In=Tn(h({},On,{relatedTarget:0})),Ln=Tn(h({},En,{animationName:0,elapsedTime:0,pseudoElement:0})),Rn=Tn(h({},En,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),zn=Tn(h({},En,{data:0})),Bn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Vn={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Hn={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function Un(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Hn[e])?!!t[e]:!1}function Wn(){return Un}var N=Tn(h({},On,{key:function(e){if(e.key){var t=Bn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Sn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Vn[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Wn,charCode:function(e){return e.type===`keypress`?Sn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Sn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),Gn=Tn(h({},Nn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),Kn=Tn(h({},On,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Wn})),qn=Tn(h({},En,{propertyName:0,elapsedTime:0,pseudoElement:0})),Jn=Tn(h({},Nn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),Yn=Tn(h({},En,{newState:0,oldState:0})),Xn=[9,13,27,32],Zn=hn&&`CompositionEvent`in window,Qn=null;hn&&`documentMode`in document&&(Qn=document.documentMode);var $n=hn&&`TextEvent`in window&&!Qn,er=hn&&(!Zn||Qn&&8<Qn&&11>=Qn),tr=` `,nr=!1;function rr(e,t){switch(e){case`keyup`:return Xn.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function ir(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var ar=!1;function or(e,t){switch(e){case`compositionend`:return ir(t);case`keypress`:return t.which===32?(nr=!0,tr):null;case`textInput`:return e=t.data,e===tr&&nr?null:e;default:return null}}function sr(e,t){if(ar)return e===`compositionend`||!Zn&&rr(e,t)?(e=xn(),bn=yn=vn=null,ar=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return er&&t.locale!==`ko`?null:t.data;default:return null}}var cr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function lr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!cr[e.type]:t===`textarea`}function ur(e,t,n,r){ln?un?un.push(r):un=[r]:ln=r,t=Ed(t,`onChange`),0<t.length&&(n=new Dn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var dr=null,fr=null;function pr(e){yd(e,0)}function mr(e){if(Vt(Ct(e)))return e}function hr(e,t){if(e===`change`)return t}var gr=!1;if(hn){var _r;if(hn){var P=`oninput`in document;if(!P){var vr=document.createElement(`div`);vr.setAttribute(`oninput`,`return;`),P=typeof vr.oninput==`function`}_r=P}else _r=!1;gr=_r&&(!document.documentMode||9<document.documentMode)}function yr(){dr&&(dr.detachEvent(`onpropertychange`,br),fr=dr=null)}function br(e){if(e.propertyName===`value`&&mr(fr)){var t=[];ur(t,fr,e,cn(e)),pn(pr,t)}}function xr(e,t,n){e===`focusin`?(yr(),dr=t,fr=n,dr.attachEvent(`onpropertychange`,br)):e===`focusout`&&yr()}function Sr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return mr(fr)}function Cr(e,t){if(e===`click`)return mr(t)}function wr(e,t){if(e===`input`||e===`change`)return mr(t)}function Tr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Er=typeof Object.is==`function`?Object.is:Tr;function Dr(e,t){if(Er(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!De.call(t,i)||!Er(e[i],t[i]))return!1}return!0}function Or(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function kr(e,t){var n=Or(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=Or(n)}}function Ar(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ar(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function jr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Ht(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ht(e.document)}return t}function Mr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Nr=hn&&`documentMode`in document&&11>=document.documentMode,Pr=null,Fr=null,Ir=null,Lr=!1;function Rr(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Lr||Pr==null||Pr!==Ht(r)||(r=Pr,`selectionStart`in r&&Mr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Ir&&Dr(Ir,r)||(Ir=r,r=Ed(Fr,`onSelect`),0<r.length&&(t=new Dn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Pr)))}function zr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Br={animationend:zr(`Animation`,`AnimationEnd`),animationiteration:zr(`Animation`,`AnimationIteration`),animationstart:zr(`Animation`,`AnimationStart`),transitionrun:zr(`Transition`,`TransitionRun`),transitionstart:zr(`Transition`,`TransitionStart`),transitioncancel:zr(`Transition`,`TransitionCancel`),transitionend:zr(`Transition`,`TransitionEnd`)},Vr={},Hr={};hn&&(Hr=document.createElement(`div`).style,`AnimationEvent`in window||(delete Br.animationend.animation,delete Br.animationiteration.animation,delete Br.animationstart.animation),`TransitionEvent`in window||delete Br.transitionend.transition);function Ur(e){if(Vr[e])return Vr[e];if(!Br[e])return e;var t=Br[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Hr)return Vr[e]=t[n];return e}var Wr=Ur(`animationend`),Gr=Ur(`animationiteration`),Kr=Ur(`animationstart`),qr=Ur(`transitionrun`),Jr=Ur(`transitionstart`),Yr=Ur(`transitioncancel`),Xr=Ur(`transitionend`),Zr=new Map,Qr=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);Qr.push(`scrollEnd`);function $r(e,t){Zr.set(e,t),Ot(t,[e])}var ei=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},ti=[],ni=0,ri=0;function ii(){for(var e=ni,t=ri=ni=0;t<e;){var n=ti[t];ti[t++]=null;var r=ti[t];ti[t++]=null;var i=ti[t];ti[t++]=null;var a=ti[t];if(ti[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&ci(n,i,a)}}function ai(e,t,n,r){ti[ni++]=e,ti[ni++]=t,ti[ni++]=n,ti[ni++]=r,ri|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function oi(e,t,n,r){return ai(e,t,n,r),li(e)}function si(e,t){return ai(e,null,null,t),li(e)}function ci(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-We(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function li(e){if(50<du)throw du=0,fu=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ui={};function di(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function fi(e,t,n,r){return new di(e,t,n,r)}function pi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function mi(e,t){var n=e.alternate;return n===null?(n=fi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function hi(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function gi(e,t,n,r,a,o){var s=0;if(r=e,typeof e==`function`)pi(e)&&(s=1);else if(typeof e==`string`)s=Uf(e,n,pe.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(e){case ie:return e=fi(31,n,t,a),e.elementType=ie,e.lanes=o,e;case y:return _i(n.children,a,o,t);case b:s=8,a|=24;break;case x:return e=fi(12,n,t,a|2),e.elementType=x,e.lanes=o,e;case ee:return e=fi(13,n,t,a),e.elementType=ee,e.lanes=o,e;case te:return e=fi(19,n,t,a),e.elementType=te,e.lanes=o,e;default:if(typeof e==`object`&&e)switch(e.$$typeof){case C:s=10;break a;case S:s=9;break a;case w:s=11;break a;case ne:s=14;break a;case re:s=16,r=null;break a}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=fi(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function _i(e,t,n,r){return e=fi(7,e,r,t),e.lanes=n,e}function vi(e,t,n){return e=fi(6,e,null,t),e.lanes=n,e}function yi(e){var t=fi(18,null,null,0);return t.stateNode=e,t}function bi(e,t,n){return t=fi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var xi=new WeakMap;function Si(e,t){if(typeof e==`object`&&e){var n=xi.get(e);return n===void 0?(t={value:e,source:t,stack:Ee(t)},xi.set(e,t),t):n}return{value:e,source:t,stack:Ee(t)}}var Ci=[],wi=0,Ti=null,Ei=0,Di=[],Oi=0,ki=null,Ai=1,ji=``;function Mi(e,t){Ci[wi++]=Ei,Ci[wi++]=Ti,Ti=e,Ei=t}function Ni(e,t,n){Di[Oi++]=Ai,Di[Oi++]=ji,Di[Oi++]=ki,ki=e;var r=Ai;e=ji;var i=32-We(r)-1;r&=~(1<<i),n+=1;var a=32-We(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Ai=1<<32-We(t)+i|n<<i|r,ji=a+e}else Ai=1<<a|n<<i|r,ji=e}function Pi(e){e.return!==null&&(Mi(e,1),Ni(e,1,0))}function Fi(e){for(;e===Ti;)Ti=Ci[--wi],Ci[wi]=null,Ei=Ci[--wi],Ci[wi]=null;for(;e===ki;)ki=Di[--Oi],Di[Oi]=null,ji=Di[--Oi],Di[Oi]=null,Ai=Di[--Oi],Di[Oi]=null}function Ii(e,t){Di[Oi++]=Ai,Di[Oi++]=ji,Di[Oi++]=ki,Ai=t.id,ji=t.overflow,ki=e}var Li=null,F=null,I=!1,Ri=null,zi=!1,Bi=Error(i(519));function Vi(e){throw qi(Si(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),Bi}function Hi(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[ft]=e,t[pt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<_d.length;n++)Q(_d[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),Kt(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),Xt(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||Md(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=on),t=!0):t=!1,t||Vi(e,!0)}function Ui(e){for(Li=e.return;Li;)switch(Li.tag){case 5:case 31:case 13:zi=!1;return;case 27:case 3:zi=!0;return;default:Li=Li.return}}function Wi(e){if(e!==Li)return!1;if(!I)return Ui(e),I=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!==`form`&&n!==`button`)||Ud(e.type,e.memoizedProps)),n=!n),n&&F&&Vi(e),Ui(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));F=uf(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));F=uf(e)}else t===27?(t=F,Zd(e.type)?(e=lf,lf=null,F=e):F=t):F=Li?cf(e.stateNode.nextSibling):null;return!0}function Gi(){F=Li=null,I=!1}function Ki(){var e=Ri;return e!==null&&(Zl===null?Zl=e:Zl.push.apply(Zl,e),Ri=null),e}function qi(e){Ri===null?Ri=[e]:Ri.push(e)}var Ji=fe(null),Yi=null,Xi=null;function Zi(e,t,n){A(Ji,t._currentValue),t._currentValue=n}function Qi(e){e._currentValue=Ji.current,k(Ji)}function $i(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function ea(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),$i(o.return,n,e),r||(s=null);break a}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),$i(s,n,e),s=null}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function ta(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;Er(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===he.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[Qf]:e.push(Qf))}a=a.return}e!==null&&ea(t,e,n,r),t.flags|=262144}function na(e){for(e=e.firstContext;e!==null;){if(!Er(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ra(e){Yi=e,Xi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ia(e){return oa(Yi,e)}function aa(e,t){return Yi===null&&ra(e),oa(e,t)}function oa(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Xi===null){if(e===null)throw Error(i(308));Xi=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Xi=Xi.next=t;return n}var sa=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},ca=t.unstable_scheduleCallback,la=t.unstable_NormalPriority,ua={$$typeof:C,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function da(){return{controller:new sa,data:new Map,refCount:0}}function fa(e){e.refCount--,e.refCount===0&&ca(la,function(){e.controller.abort()})}var pa=null,ma=0,ha=0,ga=null;function _a(e,t){if(pa===null){var n=pa=[];ma=0,ha=dd(),ga={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return ma++,t.then(va,va),t}function va(){if(--ma===0&&pa!==null){ga!==null&&(ga.status=`fulfilled`);var e=pa;pa=null,ha=0,ga=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function ya(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var ba=D.S;D.S=function(e,t){eu=Me(),typeof t==`object`&&t&&typeof t.then==`function`&&_a(e,t),ba!==null&&ba(e,t)};var xa=fe(null);function Sa(){var e=xa.current;return e===null?K.pooledCache:e}function Ca(e,t){t===null?A(xa,xa.current):A(xa,t.pool)}function wa(){var e=Sa();return e===null?null:{parent:ua._currentValue,pool:e}}var Ta=Error(i(460)),Ea=Error(i(474)),Da=Error(i(542)),Oa={then:function(){}};function ka(e){return e=e.status,e===`fulfilled`||e===`rejected`}function Aa(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(on,on),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Pa(e),e;default:if(typeof t.status==`string`)t.then(on,on);else{if(e=K,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Pa(e),e}throw Ma=t,Ta}}function ja(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(Ma=e,Ta):e}}var Ma=null;function Na(){if(Ma===null)throw Error(i(459));var e=Ma;return Ma=null,e}function Pa(e){if(e===Ta||e===Da)throw Error(i(483))}var Fa=null,Ia=0;function La(e){var t=Ia;return Ia+=1,Fa===null&&(Fa=[]),Aa(Fa,e,t)}function Ra(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function za(e,t){throw t.$$typeof===g?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function Ba(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=mi(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=67108866,n):(r=r.index,r<n?(t.flags|=67108866,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=67108866),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=vi(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===y?d(e,t,n.props.children,r,n.key):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===re&&ja(i)===t.type)?(t=a(t,n.props),Ra(t,n),t.return=e,t):(t=gi(n.type,n.key,n.props,null,e.mode,r),Ra(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=bi(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=_i(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=vi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case _:return n=gi(t.type,t.key,t.props,null,e.mode,n),Ra(n,t),n.return=e,n;case v:return t=bi(t,e.mode,n),t.return=e,t;case re:return t=ja(t),f(e,t,n)}if(E(t)||se(t))return t=_i(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,La(t),n);if(t.$$typeof===C)return f(e,aa(e,t),n);za(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case _:return n.key===i?l(e,t,n,r):null;case v:return n.key===i?u(e,t,n,r):null;case re:return n=ja(n),p(e,t,n,r)}if(E(n)||se(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,La(n),r);if(n.$$typeof===C)return p(e,t,aa(e,n),r);za(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case _:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case v:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case re:return r=ja(r),m(e,t,n,r,i)}if(E(r)||se(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,La(r),i);if(r.$$typeof===C)return m(e,t,n,aa(t,r),i);za(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),I&&Mi(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return I&&Mi(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&g.alternate!==null&&d.delete(g.key===null?h:g.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),I&&Mi(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),I&&Mi(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return I&&Mi(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&v.alternate!==null&&h.delete(v.key===null?g:v.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),I&&Mi(a,g),u}function b(e,r,o,c){if(typeof o==`object`&&o&&o.type===y&&o.key===null&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case _:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===y){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===re&&ja(l)===r.type){n(e,r.sibling),c=a(r,o.props),Ra(c,o),c.return=e,e=c;break a}n(e,r);break}else t(e,r);r=r.sibling}o.type===y?(c=_i(o.props.children,e.mode,c,o.key),c.return=e,e=c):(c=gi(o.type,o.key,o.props,null,e.mode,c),Ra(c,o),c.return=e,e=c)}return s(e);case v:a:{for(l=o.key;r!==null;){if(r.key===l)if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break a}else{n(e,r);break}else t(e,r);r=r.sibling}c=bi(o,e.mode,c),c.return=e,e=c}return s(e);case re:return o=ja(o),b(e,r,o,c)}if(E(o))return h(e,r,o,c);if(se(o)){if(l=se(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return b(e,r,La(o),c);if(o.$$typeof===C)return b(e,r,aa(e,o),c);za(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=vi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{Ia=0;var i=b(e,t,n,r);return Fa=null,i}catch(t){if(t===Ta||t===Da)throw t;var a=fi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var Va=Ba(!0),Ha=Ba(!1),Ua=!1;function Wa(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ga(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ka(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function qa(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,G&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=li(e),ci(e,null,n),t}return ai(e,r,t,n),li(e)}function Ja(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,at(e,n)}}function Ya(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Xa=!1;function Za(){if(Xa){var e=ga;if(e!==null)throw e}}function Qa(e,t,n,r){Xa=!1;var i=e.updateQueue;Ua=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(J&f)===f:(r&f)===f){f!==0&&f===ha&&(Xa=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var m=e,g=s;f=t;var _=n;switch(g.tag){case 1:if(m=g.payload,typeof m==`function`){d=m.call(_,d,f);break a}d=m;break a;case 3:m.flags=m.flags&-65537|128;case 0:if(m=g.payload,f=typeof m==`function`?m.call(_,d,f):m,f==null)break a;d=h({},d,f);break a;case 2:Ua=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),Gl|=o,e.lanes=o,e.memoizedState=d}}function $a(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function eo(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)$a(n[e],t)}var to=fe(null),no=fe(0);function ro(e,t){e=Wl,A(no,e),A(to,t),Wl=e|t.baseLanes}function io(){A(no,Wl),A(to,to.current)}function ao(){Wl=no.current,k(to),k(no)}var oo=fe(null),so=null;function co(e){var t=e.alternate;A(L,L.current&1),A(oo,e),so===null&&(t===null||to.current!==null||t.memoizedState!==null)&&(so=e)}function lo(e){A(L,L.current),A(oo,e),so===null&&(so=e)}function uo(e){e.tag===22?(A(L,L.current),A(oo,e),so===null&&(so=e)):fo(e)}function fo(){A(L,L.current),A(oo,oo.current)}function po(e){k(oo),so===e&&(so=null),k(L)}var L=fe(0);function mo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||af(n)||of(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder===`forwards`||t.memoizedProps.revealOrder===`backwards`||t.memoizedProps.revealOrder===`unstable_legacy-backwards`||t.memoizedProps.revealOrder===`together`)){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ho=0,R=null,z=null,go=null,_o=!1,vo=!1,yo=!1,bo=0,xo=0,So=null,Co=0;function B(){throw Error(i(321))}function wo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Er(e[n],t[n]))return!1;return!0}function To(e,t,n,r,i,a){return ho=a,R=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,D.H=e===null||e.memoizedState===null?Vs:Hs,yo=!1,a=n(r,i),yo=!1,vo&&(a=Do(t,n,r,i)),Eo(e),a}function Eo(e){D.H=Bs;var t=z!==null&&z.next!==null;if(ho=0,go=z=R=null,_o=!1,xo=0,So=null,t)throw Error(i(300));e===null||ac||(e=e.dependencies,e!==null&&na(e)&&(ac=!0))}function Do(e,t,n,r){R=e;var a=0;do{if(vo&&(So=null),xo=0,vo=!1,25<=a)throw Error(i(301));if(a+=1,go=z=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}D.H=Us,o=t(n,r)}while(vo);return o}function Oo(){var e=D.H,t=e.useState()[0];return t=typeof t.then==`function`?Po(t):t,e=e.useState()[0],(z===null?null:z.memoizedState)!==e&&(R.flags|=1024),t}function ko(){var e=bo!==0;return bo=0,e}function Ao(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function jo(e){if(_o){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}_o=!1}ho=0,go=z=R=null,vo=!1,xo=bo=0,So=null}function Mo(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return go===null?R.memoizedState=go=e:go=go.next=e,go}function V(){if(z===null){var e=R.alternate;e=e===null?null:e.memoizedState}else e=z.next;var t=go===null?R.memoizedState:go.next;if(t!==null)go=t,z=e;else{if(e===null)throw R.alternate===null?Error(i(467)):Error(i(310));z=e,e={memoizedState:z.memoizedState,baseState:z.baseState,baseQueue:z.baseQueue,queue:z.queue,next:null},go===null?R.memoizedState=go=e:go=go.next=e}return go}function No(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Po(e){var t=xo;return xo+=1,So===null&&(So=[]),e=Aa(So,e,t),t=R,(go===null?t.memoizedState:go.next)===null&&(t=t.alternate,D.H=t===null||t.memoizedState===null?Vs:Hs),e}function Fo(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return Po(e);if(e.$$typeof===C)return ia(e)}throw Error(i(438,String(e)))}function Io(e){var t=null,n=R.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=R.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=No(),R.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ae;return t.index++,n}function Lo(e,t){return typeof t==`function`?t(e):t}function Ro(e){return zo(V(),z,e)}function zo(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(ho&f)===f:(J&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===ha&&(d=!0);else if((ho&p)===p){u=u.next,p===ha&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,R.lanes|=p,Gl|=p;f=u.action,yo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,R.lanes|=f,Gl|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Er(o,e.memoizedState)&&(ac=!0,d&&(n=ga,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Bo(e){var t=V(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Er(o,t.memoizedState)||(ac=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function Vo(e,t,n){var r=R,a=V(),o=I;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Er((z||a).memoizedState,n);if(s&&(a.memoizedState=n,ac=!0),a=a.queue,fs(Wo.bind(null,r,a,e),[e]),a.getSnapshot!==t||s||go!==null&&go.memoizedState.tag&1){if(r.flags|=2048,ss(9,{destroy:void 0},Uo.bind(null,r,a,n,t),null),K===null)throw Error(i(349));o||ho&127||Ho(r,t,n)}return n}function Ho(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=R.updateQueue,t===null?(t=No(),R.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Uo(e,t,n,r){t.value=n,t.getSnapshot=r,Go(t)&&Ko(e)}function Wo(e,t,n){return n(function(){Go(t)&&Ko(e)})}function Go(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Er(e,n)}catch{return!0}}function Ko(e){var t=si(e,2);t!==null&&hu(t,e,2)}function qo(e){var t=Mo();if(typeof e==`function`){var n=e;if(e=n(),yo){Ue(!0);try{n()}finally{Ue(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Lo,lastRenderedState:e},t}function Jo(e,t,n,r){return e.baseState=n,zo(e,z,typeof r==`function`?r:Lo)}function Yo(e,t,n,r,a){if(Ls(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};D.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Xo(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Xo(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=D.T,o={};D.T=o;try{var s=n(i,r),c=D.S;c!==null&&c(o,s),Zo(e,t,s)}catch(n){$o(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),D.T=a}}else try{a=n(i,r),Zo(e,t,a)}catch(n){$o(e,t,n)}}function Zo(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Qo(e,t,n)},function(n){return $o(e,t,n)}):Qo(e,t,n)}function Qo(e,t,n){t.status=`fulfilled`,t.value=n,es(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Xo(e,n)))}function $o(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,es(t),t=t.next;while(t!==r)}e.action=null}function es(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function ts(e,t){return t}function ns(e,t){if(I){var n=K.formState;if(n!==null){a:{var r=R;if(I){if(F){b:{for(var i=F,a=zi;i.nodeType!==8;){if(!a){i=null;break b}if(i=cf(i.nextSibling),i===null){i=null;break b}}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){F=cf(i.nextSibling),r=i.data===`F!`;break a}}Vi(r)}r=!1}r&&(t=n[0])}}return n=Mo(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ts,lastRenderedState:t},n.queue=r,n=Ps.bind(null,R,r),r.dispatch=n,r=qo(!1),a=Is.bind(null,R,!1,r.queue),r=Mo(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Yo.bind(null,R,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function rs(e){return is(V(),z,e)}function is(e,t,n){if(t=zo(e,t,ts)[0],e=Ro(Lo)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=Po(t)}catch(e){throw e===Ta?Da:e}else r=t;t=V();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(R.flags|=2048,ss(9,{destroy:void 0},as.bind(null,i,n),null)),[r,a,e]}function as(e,t){e.action=t}function os(e){var t=V(),n=z;if(n!==null)return is(t,n,e);V(),t=t.memoizedState,n=V();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function ss(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=R.updateQueue,t===null&&(t=No(),R.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function cs(){return V().memoizedState}function ls(e,t,n,r){var i=Mo();R.flags|=e,i.memoizedState=ss(1|t,{destroy:void 0},n,r===void 0?null:r)}function us(e,t,n,r){var i=V();r=r===void 0?null:r;var a=i.memoizedState.inst;z!==null&&r!==null&&wo(r,z.memoizedState.deps)?i.memoizedState=ss(t,a,n,r):(R.flags|=e,i.memoizedState=ss(1|t,a,n,r))}function ds(e,t){ls(8390656,8,e,t)}function fs(e,t){us(2048,8,e,t)}function ps(e){R.flags|=4;var t=R.updateQueue;if(t===null)t=No(),R.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function ms(e){var t=V().memoizedState;return ps({ref:t,nextImpl:e}),function(){if(G&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function hs(e,t){return us(4,2,e,t)}function gs(e,t){return us(4,4,e,t)}function _s(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function vs(e,t,n){n=n==null?null:n.concat([e]),us(4,4,_s.bind(null,t,e),n)}function ys(){}function bs(e,t){var n=V();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&wo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function xs(e,t){var n=V();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&wo(t,r[1]))return r[0];if(r=e(),yo){Ue(!0);try{e()}finally{Ue(!1)}}return n.memoizedState=[r,t],r}function Ss(e,t,n){return n===void 0||ho&1073741824&&!(J&261930)?e.memoizedState=t:(e.memoizedState=n,e=mu(),R.lanes|=e,Gl|=e,n)}function Cs(e,t,n,r){return Er(n,t)?n:to.current===null?!(ho&42)||ho&1073741824&&!(J&261930)?(ac=!0,e.memoizedState=n):(e=mu(),R.lanes|=e,Gl|=e,t):(e=Ss(e,n,r),Er(e,t)||(ac=!0),e)}function ws(e,t,n,r,i){var a=O.p;O.p=a!==0&&8>a?a:8;var o=D.T,s={};D.T=s,Is(e,!1,t,n);try{var c=i(),l=D.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?Fs(e,t,ya(c,r),pu(e)):Fs(e,t,r,pu(e))}catch(n){Fs(e,t,{then:function(){},status:`rejected`,reason:n},pu())}finally{O.p=a,o!==null&&s.types!==null&&(o.types=s.types),D.T=o}}function Ts(){}function Es(e,t,n,r){if(e.tag!==5)throw Error(i(476));var a=Ds(e).queue;ws(e,a,t,le,n===null?Ts:function(){return Os(e),n(r)})}function Ds(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:le,baseState:le,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Lo,lastRenderedState:le},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Lo,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Os(e){var t=Ds(e);t.next===null&&(t=e.alternate.memoizedState),Fs(e,t.next.queue,{},pu())}function ks(){return ia(Qf)}function As(){return V().memoizedState}function js(){return V().memoizedState}function Ms(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=pu();e=Ka(n);var r=qa(t,e,n);r!==null&&(hu(r,t,n),Ja(r,t,n)),t={cache:da()},e.payload=t;return}t=t.return}}function Ns(e,t,n){var r=pu();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Ls(e)?Rs(t,n):(n=oi(e,t,n,r),n!==null&&(hu(n,e,r),zs(n,t,r)))}function Ps(e,t,n){Fs(e,t,n,pu())}function Fs(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ls(e))Rs(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Er(s,o))return ai(e,t,i,0),K===null&&ii(),!1}catch{}if(n=oi(e,t,i,r),n!==null)return hu(n,e,r),zs(n,t,r),!0}return!1}function Is(e,t,n,r){if(r={lane:2,revertLane:dd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Ls(e)){if(t)throw Error(i(479))}else t=oi(e,n,r,2),t!==null&&hu(t,e,2)}function Ls(e){var t=e.alternate;return e===R||t!==null&&t===R}function Rs(e,t){vo=_o=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function zs(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,at(e,n)}}var Bs={readContext:ia,use:Fo,useCallback:B,useContext:B,useEffect:B,useImperativeHandle:B,useLayoutEffect:B,useInsertionEffect:B,useMemo:B,useReducer:B,useRef:B,useState:B,useDebugValue:B,useDeferredValue:B,useTransition:B,useSyncExternalStore:B,useId:B,useHostTransitionStatus:B,useFormState:B,useActionState:B,useOptimistic:B,useMemoCache:B,useCacheRefresh:B};Bs.useEffectEvent=B;var Vs={readContext:ia,use:Fo,useCallback:function(e,t){return Mo().memoizedState=[e,t===void 0?null:t],e},useContext:ia,useEffect:ds,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),ls(4194308,4,_s.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ls(4194308,4,e,t)},useInsertionEffect:function(e,t){ls(4,2,e,t)},useMemo:function(e,t){var n=Mo();t=t===void 0?null:t;var r=e();if(yo){Ue(!0);try{e()}finally{Ue(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=Mo();if(n!==void 0){var i=n(t);if(yo){Ue(!0);try{n(t)}finally{Ue(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=Ns.bind(null,R,e),[r.memoizedState,e]},useRef:function(e){var t=Mo();return e={current:e},t.memoizedState=e},useState:function(e){e=qo(e);var t=e.queue,n=Ps.bind(null,R,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:ys,useDeferredValue:function(e,t){return Ss(Mo(),e,t)},useTransition:function(){var e=qo(!1);return e=ws.bind(null,R,e.queue,!0,!1),Mo().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=R,a=Mo();if(I){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),K===null)throw Error(i(349));J&127||Ho(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,ds(Wo.bind(null,r,o,e),[e]),r.flags|=2048,ss(9,{destroy:void 0},Uo.bind(null,r,o,n,t),null),n},useId:function(){var e=Mo(),t=K.identifierPrefix;if(I){var n=ji,r=Ai;n=(r&~(1<<32-We(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=bo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Co++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:ks,useFormState:ns,useActionState:ns,useOptimistic:function(e){var t=Mo();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Is.bind(null,R,!0,n),n.dispatch=t,[e,t]},useMemoCache:Io,useCacheRefresh:function(){return Mo().memoizedState=Ms.bind(null,R)},useEffectEvent:function(e){var t=Mo(),n={impl:e};return t.memoizedState=n,function(){if(G&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},Hs={readContext:ia,use:Fo,useCallback:bs,useContext:ia,useEffect:fs,useImperativeHandle:vs,useInsertionEffect:hs,useLayoutEffect:gs,useMemo:xs,useReducer:Ro,useRef:cs,useState:function(){return Ro(Lo)},useDebugValue:ys,useDeferredValue:function(e,t){return Cs(V(),z.memoizedState,e,t)},useTransition:function(){var e=Ro(Lo)[0],t=V().memoizedState;return[typeof e==`boolean`?e:Po(e),t]},useSyncExternalStore:Vo,useId:As,useHostTransitionStatus:ks,useFormState:rs,useActionState:rs,useOptimistic:function(e,t){return Jo(V(),z,e,t)},useMemoCache:Io,useCacheRefresh:js};Hs.useEffectEvent=ms;var Us={readContext:ia,use:Fo,useCallback:bs,useContext:ia,useEffect:fs,useImperativeHandle:vs,useInsertionEffect:hs,useLayoutEffect:gs,useMemo:xs,useReducer:Bo,useRef:cs,useState:function(){return Bo(Lo)},useDebugValue:ys,useDeferredValue:function(e,t){var n=V();return z===null?Ss(n,e,t):Cs(n,z.memoizedState,e,t)},useTransition:function(){var e=Bo(Lo)[0],t=V().memoizedState;return[typeof e==`boolean`?e:Po(e),t]},useSyncExternalStore:Vo,useId:As,useHostTransitionStatus:ks,useFormState:os,useActionState:os,useOptimistic:function(e,t){var n=V();return z===null?(n.baseState=e,[e,n.queue.dispatch]):Jo(n,z,e,t)},useMemoCache:Io,useCacheRefresh:js};Us.useEffectEvent=ms;function Ws(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:h({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Gs={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=pu(),i=Ka(r);i.payload=t,n!=null&&(i.callback=n),t=qa(e,i,r),t!==null&&(hu(t,e,r),Ja(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=pu(),i=Ka(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=qa(e,i,r),t!==null&&(hu(t,e,r),Ja(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=pu(),r=Ka(n);r.tag=2,t!=null&&(r.callback=t),t=qa(e,r,n),t!==null&&(hu(t,e,n),Ja(t,e,n))}};function Ks(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Dr(n,r)||!Dr(i,a):!0}function qs(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Gs.enqueueReplaceState(t,t.state,null)}function Js(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=h({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Ys(e){ei(e)}function Xs(e){console.error(e)}function Zs(e){ei(e)}function Qs(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function $s(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function ec(e,t,n){return n=Ka(n),n.tag=3,n.payload={element:null},n.callback=function(){Qs(e,t)},n}function tc(e){return e=Ka(e),e.tag=3,e}function nc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){$s(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){$s(t,n,r),typeof i!=`function`&&(ru===null?ru=new Set([this]):ru.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function rc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&ta(t,n,a,!0),n=oo.current,n!==null){switch(n.tag){case 31:case 13:return so===null?Du():n.alternate===null&&X===0&&(X=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===Oa?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),Gu(e,r,a)),!1;case 22:return n.flags|=65536,r===Oa?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),Gu(e,r,a)),!1}throw Error(i(435,n.tag))}return Gu(e,r,a),Du(),!1}if(I)return t=oo.current,t===null?(r!==Bi&&(t=Error(i(423),{cause:r}),qi(Si(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Si(r,n),a=ec(e.stateNode,r,a),Ya(e,a),X!==4&&(X=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==Bi&&(e=Error(i(422),{cause:r}),qi(Si(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Si(o,n),Xl===null?Xl=[o]:Xl.push(o),X!==4&&(X=2),t===null)return!0;r=Si(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=ec(n.stateNode,r,e),Ya(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(ru===null||!ru.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=tc(a),nc(a,e,n,r),Ya(n,a),!1}n=n.return}while(n!==null);return!1}var ic=Error(i(461)),ac=!1;function oc(e,t,n,r){t.child=e===null?Ha(t,null,n,r):Va(t,e.child,n,r)}function sc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return ra(t),r=To(e,t,n,o,a,i),s=ko(),e!==null&&!ac?(Ao(e,t,i),jc(e,t,i)):(I&&s&&Pi(t),t.flags|=1,oc(e,t,r,i),t.child)}function cc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!pi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,lc(e,t,a,r,i)):(e=gi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!Mc(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Dr:n,n(o,r)&&e.ref===t.ref)return jc(e,t,i)}return t.flags|=1,e=mi(a,r),e.ref=t.ref,e.return=t,t.child=e}function lc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Dr(a,r)&&e.ref===t.ref)if(ac=!1,t.pendingProps=r=a,Mc(e,i))e.flags&131072&&(ac=!0);else return t.lanes=e.lanes,jc(e,t,i)}return _c(e,t,n,r,i)}function uc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return fc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ca(t,a===null?null:a.cachePool),a===null?io():ro(t,a),uo(t);else return r=t.lanes=536870912,fc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Ca(t,null),io(),fo(t)):(Ca(t,a.cachePool),ro(t,a),fo(t),t.memoizedState=null);return oc(e,t,i,n),t.child}function dc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function fc(e,t,n,r,i){var a=Sa();return a=a===null?null:{parent:ua._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Ca(t,null),io(),uo(t),e!==null&&ta(e,t,r,!0),t.childLanes=i,null}function pc(e,t){return t=Ec({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function mc(e,t,n){return Va(t,e.child,null,n),e=pc(t,t.pendingProps),e.flags|=2,po(t),t.memoizedState=null,e}function hc(e,t,n){var r=t.pendingProps,a=(t.flags&128)!=0;if(t.flags&=-129,e===null){if(I){if(r.mode===`hidden`)return e=pc(t,r),t.lanes=536870912,dc(null,e);if(lo(t),(e=F)?(e=rf(e,zi),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ki===null?null:{id:Ai,overflow:ji},retryLane:536870912,hydrationErrors:null},n=yi(e),n.return=t,t.child=n,Li=t,F=null)):e=null,e===null)throw Vi(t);return t.lanes=536870912,null}return pc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(lo(t),a)if(t.flags&256)t.flags&=-257,t=mc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558));else if(ac||ta(e,t,n,!1),a=(n&e.childLanes)!==0,ac||a){if(r=K,r!==null&&(s=ot(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,si(e,s),hu(r,e,s),ic;Du(),t=mc(e,t,n)}else e=o.treeContext,F=cf(s.nextSibling),Li=t,I=!0,Ri=null,zi=!1,e!==null&&Ii(t,e),t=pc(t,r),t.flags|=4096;return t}return e=mi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function gc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function _c(e,t,n,r,i){return ra(t),n=To(e,t,n,r,void 0,i),r=ko(),e!==null&&!ac?(Ao(e,t,i),jc(e,t,i)):(I&&r&&Pi(t),t.flags|=1,oc(e,t,n,i),t.child)}function vc(e,t,n,r,i,a){return ra(t),t.updateQueue=null,n=Do(t,r,n,i),Eo(e),r=ko(),e!==null&&!ac?(Ao(e,t,a),jc(e,t,a)):(I&&r&&Pi(t),t.flags|=1,oc(e,t,n,a),t.child)}function yc(e,t,n,r,i){if(ra(t),t.stateNode===null){var a=ui,o=n.contextType;typeof o==`object`&&o&&(a=ia(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Gs,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},Wa(t),o=n.contextType,a.context=typeof o==`object`&&o?ia(o):ui,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(Ws(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Gs.enqueueReplaceState(a,a.state,null),Qa(t,r,a,i),Za(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Js(n,s);a.props=c;var l=a.context,u=n.contextType;o=ui,typeof u==`object`&&u&&(o=ia(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&qs(t,a,r,o),Ua=!1;var f=t.memoizedState;a.state=f,Qa(t,r,a,i),Za(),l=t.memoizedState,s||f!==l||Ua?(typeof d==`function`&&(Ws(t,n,d,r),l=t.memoizedState),(c=Ua||Ks(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,Ga(e,t),o=t.memoizedProps,u=Js(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=ui,typeof l==`object`&&l&&(c=ia(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&qs(t,a,r,c),Ua=!1,f=t.memoizedState,a.state=f,Qa(t,r,a,i),Za();var p=t.memoizedState;o!==d||f!==p||Ua||e!==null&&e.dependencies!==null&&na(e.dependencies)?(typeof s==`function`&&(Ws(t,n,s,r),p=t.memoizedState),(u=Ua||Ks(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&na(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,gc(e,t),r=(t.flags&128)!=0,a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=Va(t,e.child,null,i),t.child=Va(t,null,n,i)):oc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=jc(e,t,i),e}function bc(e,t,n,r){return Gi(),t.flags|=256,oc(e,t,n,r),t.child}var xc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Sc(e){return{baseLanes:e,cachePool:wa()}}function Cc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=Jl),e}function wc(e,t,n){var r=t.pendingProps,a=!1,o=(t.flags&128)!=0,s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:(L.current&2)!=0),s&&(a=!0,t.flags&=-129),s=(t.flags&32)!=0,t.flags&=-33,e===null){if(I){if(a?co(t):fo(t),(e=F)?(e=rf(e,zi),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ki===null?null:{id:Ai,overflow:ji},retryLane:536870912,hydrationErrors:null},n=yi(e),n.return=t,t.child=n,Li=t,F=null)):e=null,e===null)throw Vi(t);return of(e)?t.lanes=32:t.lanes=536870912,null}var c=r.children;return r=r.fallback,a?(fo(t),a=t.mode,c=Ec({mode:`hidden`,children:c},a),r=_i(r,a,n,null),c.return=t,r.return=t,c.sibling=r,t.child=c,r=t.child,r.memoizedState=Sc(n),r.childLanes=Cc(e,s,n),t.memoizedState=xc,dc(null,r)):(co(t),Tc(t,c))}var l=e.memoizedState;if(l!==null&&(c=l.dehydrated,c!==null)){if(o)t.flags&256?(co(t),t.flags&=-257,t=Dc(e,t,n)):t.memoizedState===null?(fo(t),c=r.fallback,a=t.mode,r=Ec({mode:`visible`,children:r.children},a),c=_i(c,a,n,null),c.flags|=2,r.return=t,c.return=t,r.sibling=c,t.child=r,Va(t,e.child,null,n),r=t.child,r.memoizedState=Sc(n),r.childLanes=Cc(e,s,n),t.memoizedState=xc,t=dc(null,r)):(fo(t),t.child=e.child,t.flags|=128,t=null);else if(co(t),of(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var u=s.dgst;s=u,r=Error(i(419)),r.stack=``,r.digest=s,qi({value:r,source:null,stack:null}),t=Dc(e,t,n)}else if(ac||ta(e,t,n,!1),s=(n&e.childLanes)!==0,ac||s){if(s=K,s!==null&&(r=ot(s,n),r!==0&&r!==l.retryLane))throw l.retryLane=r,si(e,r),hu(s,e,r),ic;af(c)||Du(),t=Dc(e,t,n)}else af(c)?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,F=cf(c.nextSibling),Li=t,I=!0,Ri=null,zi=!1,e!==null&&Ii(t,e),t=Tc(t,r.children),t.flags|=4096);return t}return a?(fo(t),c=r.fallback,a=t.mode,l=e.child,u=l.sibling,r=mi(l,{mode:`hidden`,children:r.children}),r.subtreeFlags=l.subtreeFlags&65011712,u===null?(c=_i(c,a,n,null),c.flags|=2):c=mi(u,c),c.return=t,r.return=t,r.sibling=c,t.child=r,dc(null,r),r=t.child,c=e.child.memoizedState,c===null?c=Sc(n):(a=c.cachePool,a===null?a=wa():(l=ua._currentValue,a=a.parent===l?a:{parent:l,pool:l}),c={baseLanes:c.baseLanes|n,cachePool:a}),r.memoizedState=c,r.childLanes=Cc(e,s,n),t.memoizedState=xc,dc(e.child,r)):(co(t),n=e.child,e=n.sibling,n=mi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function Tc(e,t){return t=Ec({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function Ec(e,t){return e=fi(22,e,null,t),e.lanes=0,e}function Dc(e,t,n){return Va(t,e.child,null,n),e=Tc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Oc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),$i(e.return,t,n)}function kc(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function Ac(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=L.current,s=(o&2)!=0;if(s?(o=o&1|2,t.flags|=128):o&=1,A(L,o),oc(e,t,r,n),r=I?Ei:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Oc(e,n,t);else if(e.tag===19)Oc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`forwards`:for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&mo(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),kc(t,!1,i,n,a,r);break;case`backwards`:case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&mo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}kc(t,!0,n,null,a,r);break;case`together`:kc(t,!1,null,null,void 0,r);break;default:t.memoizedState=null}return t.child}function jc(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Gl|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(ta(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=mi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=mi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Mc(e,t){return(e.lanes&t)===0?(e=e.dependencies,!!(e!==null&&na(e))):!0}function Nc(e,t,n){switch(t.tag){case 3:ge(t,t.stateNode.containerInfo),Zi(t,ua,e.memoizedState.cache),Gi();break;case 27:case 5:ve(t);break;case 4:ge(t,t.stateNode.containerInfo);break;case 10:Zi(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,lo(t),null;break;case 13:var r=t.memoizedState;if(r!==null)return r.dehydrated===null?(n&t.child.childLanes)===0?(co(t),e=jc(e,t,n),e===null?null:e.sibling):wc(e,t,n):(co(t),t.flags|=128,null);co(t);break;case 19:var i=(e.flags&128)!=0;if(r=(n&t.childLanes)!==0,r||=(ta(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return Ac(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),A(L,L.current),r)break;return null;case 22:return t.lanes=0,uc(e,t,n,t.pendingProps);case 24:Zi(t,ua,e.memoizedState.cache)}return jc(e,t,n)}function Pc(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)ac=!0;else{if(!Mc(e,n)&&!(t.flags&128))return ac=!1,Nc(e,t,n);ac=!!(e.flags&131072)}else ac=!1,I&&t.flags&1048576&&Ni(t,Ei,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=ja(t.elementType),t.type=e,typeof e==`function`)pi(e)?(r=Js(e,r),t.tag=1,t=yc(null,t,e,r,n)):(t.tag=0,t=_c(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===w){t.tag=11,t=sc(null,t,e,r,n);break a}else if(a===ne){t.tag=14,t=cc(null,t,e,r,n);break a}}throw t=ce(e)||e,Error(i(306,t,``))}}return t;case 0:return _c(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=Js(r,t.pendingProps),yc(e,t,r,a,n);case 3:a:{if(ge(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,Ga(e,t),Qa(t,r,null,n);var s=t.memoizedState;if(r=s.cache,Zi(t,ua,r),r!==o.cache&&ea(t,[ua],n,!0),Za(),r=s.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=bc(e,t,r,n);break a}else if(r!==a){a=Si(Error(i(424)),t),qi(a),t=bc(e,t,r,n);break a}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(F=cf(e.firstChild),Li=t,I=!0,Ri=null,zi=!0,n=Ha(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Gi(),r===a){t=jc(e,t,n);break a}oc(e,t,r,n)}t=t.child}return t;case 26:return gc(e,t),e===null?(n=kf(t.type,null,t.pendingProps,null))?t.memoizedState=n:I||(n=t.type,e=t.pendingProps,r=Bd(j.current).createElement(n),r[ft]=t,r[pt]=e,Pd(r,n,e),Tt(r),t.stateNode=r):t.memoizedState=kf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return ve(t),e===null&&I&&(r=t.stateNode=ff(t.type,t.pendingProps,j.current),Li=t,zi=!0,a=F,Zd(t.type)?(lf=a,F=cf(r.firstChild)):F=a),oc(e,t,t.pendingProps.children,n),gc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&I&&((a=r=F)&&(r=tf(r,t.type,t.pendingProps,zi),r===null?a=!1:(t.stateNode=r,Li=t,F=cf(r.firstChild),zi=!1,a=!0)),a||Vi(t)),ve(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,Ud(a,o)?r=null:s!==null&&Ud(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=To(e,t,Oo,null,null,n),Qf._currentValue=a),gc(e,t),oc(e,t,r,n),t.child;case 6:return e===null&&I&&((e=n=F)&&(n=nf(n,t.pendingProps,zi),n===null?e=!1:(t.stateNode=n,Li=t,F=null,e=!0)),e||Vi(t)),null;case 13:return wc(e,t,n);case 4:return ge(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Va(t,null,r,n):oc(e,t,r,n),t.child;case 11:return sc(e,t,t.type,t.pendingProps,n);case 7:return oc(e,t,t.pendingProps,n),t.child;case 8:return oc(e,t,t.pendingProps.children,n),t.child;case 12:return oc(e,t,t.pendingProps.children,n),t.child;case 10:return r=t.pendingProps,Zi(t,t.type,r.value),oc(e,t,r.children,n),t.child;case 9:return a=t.type._context,r=t.pendingProps.children,ra(t),a=ia(a),r=r(a),t.flags|=1,oc(e,t,r,n),t.child;case 14:return cc(e,t,t.type,t.pendingProps,n);case 15:return lc(e,t,t.type,t.pendingProps,n);case 19:return Ac(e,t,n);case 31:return hc(e,t,n);case 22:return uc(e,t,n,t.pendingProps);case 24:return ra(t),r=ia(ua),e===null?(a=Sa(),a===null&&(a=K,o=da(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},Wa(t),Zi(t,ua,a)):((e.lanes&n)!==0&&(Ga(e,t),Qa(t,null,null,n),Za()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,Zi(t,ua,r),r!==a.cache&&ea(t,[ua],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Zi(t,ua,r))),oc(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function Fc(e){e.flags|=4}function Ic(e,t,n,r,i){if((t=(e.mode&32)!=0)&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(wu())e.flags|=8192;else throw Ma=Oa,Ea}else e.flags&=-16777217}function Lc(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Wf(t))if(wu())e.flags|=8192;else throw Ma=Oa,Ea}function Rc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:et(),e.lanes|=t,Yl|=t)}function zc(e,t){if(!I)switch(e.tailMode){case`hidden`:t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case`collapsed`:n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function H(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&65011712,r|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Bc(e,t,n){var r=t.pendingProps;switch(Fi(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return H(t),null;case 1:return H(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Qi(ua),_e(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Wi(t)?Fc(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Ki())),H(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(Fc(t),o===null?(H(t),Ic(t,a,null,r,n)):(H(t),Lc(t,o))):o?o===e.memoizedState?(H(t),t.flags&=-16777217):(Fc(t),H(t),Lc(t,o)):(e=e.memoizedProps,e!==r&&Fc(t),H(t),Ic(t,a,e,r,n)),null;case 27:if(ye(t),n=j.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Fc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return H(t),null}e=pe.current,Wi(t)?Hi(t,e):(e=ff(a,r,n),t.stateNode=e,Fc(t))}return H(t),null;case 5:if(ye(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Fc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return H(t),null}if(o=pe.current,Wi(t))Hi(t,o);else{var s=Bd(j.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[ft]=t,o[pt]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(Pd(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&Fc(t)}}return H(t),Ic(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&Fc(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=j.current,Wi(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=Li,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[ft]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||Md(e.nodeValue,n)),e||Vi(t,!0)}else e=Bd(e).createTextNode(r),e[ft]=t,t.stateNode=e}return H(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=Wi(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[ft]=t}else Gi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;H(t),e=!1}else n=Ki(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(po(t),t):(po(t),null);if(t.flags&128)throw Error(i(558))}return H(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=Wi(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[ft]=t}else Gi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;H(t),a=!1}else a=Ki(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(po(t),t):(po(t),null)}return po(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Rc(t,t.updateQueue),H(t),null);case 4:return _e(),e===null&&Sd(t.stateNode.containerInfo),H(t),null;case 10:return Qi(t.type),H(t),null;case 19:if(k(L),r=t.memoizedState,r===null)return H(t),null;if(a=(t.flags&128)!=0,o=r.rendering,o===null)if(a)zc(r,!1);else{if(X!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=mo(e),o!==null){for(t.flags|=128,zc(r,!1),e=o.updateQueue,t.updateQueue=e,Rc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)hi(n,e),n=n.sibling;return A(L,L.current&1|2),I&&Mi(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Me()>tu&&(t.flags|=128,a=!0,zc(r,!1),t.lanes=4194304)}else{if(!a)if(e=mo(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,Rc(t,e),zc(r,!0),r.tail===null&&r.tailMode===`hidden`&&!o.alternate&&!I)return H(t),null}else 2*Me()-r.renderingStartTime>tu&&n!==536870912&&(t.flags|=128,a=!0,zc(r,!1),t.lanes=4194304);r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}return r.tail===null?(H(t),null):(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Me(),e.sibling=null,n=L.current,A(L,a?n&1|2:n&1),I&&Mi(t,r.treeForkCount),e);case 22:case 23:return po(t),ao(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(H(t),t.subtreeFlags&6&&(t.flags|=8192)):H(t),n=t.updateQueue,n!==null&&Rc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&k(xa),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Qi(ua),H(t),null;case 25:return null;case 30:return null}throw Error(i(156,t.tag))}function Vc(e,t){switch(Fi(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Qi(ua),_e(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return ye(t),null;case 31:if(t.memoizedState!==null){if(po(t),t.alternate===null)throw Error(i(340));Gi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(po(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));Gi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return k(L),null;case 4:return _e(),null;case 10:return Qi(t.type),null;case 22:case 23:return po(t),ao(),e!==null&&k(xa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Qi(ua),null;case 25:return null;default:return null}}function Hc(e,t){switch(Fi(t),t.tag){case 3:Qi(ua),_e();break;case 26:case 27:case 5:ye(t);break;case 4:_e();break;case 31:t.memoizedState!==null&&po(t);break;case 13:po(t);break;case 19:k(L);break;case 10:Qi(t.type);break;case 22:case 23:po(t),ao(),e!==null&&k(xa);break;case 24:Qi(ua)}}function Uc(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Wc(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Gc(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{eo(t,n)}catch(t){Z(e,e.return,t)}}}function Kc(e,t,n){n.props=Js(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function qc(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function Jc(e,t){var n=e.ref,r=e.refCleanup;if(n!==null)if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}function Yc(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Xc(e,t,n){try{var r=e.stateNode;Fd(r,e.type,n,t),r[pt]=t}catch(t){Z(e,e.return,t)}}function Zc(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Zd(e.type)||e.tag===4}function Qc(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Zc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Zd(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function $c(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=on));else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for($c(e,t,n),e=e.sibling;e!==null;)$c(e,t,n),e=e.sibling}function el(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(el(e,t,n),e=e.sibling;e!==null;)el(e,t,n),e=e.sibling}function tl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Pd(t,r,n),t[ft]=e,t[pt]=n}catch(t){Z(e,e.return,t)}}var nl=!1,U=!1,rl=!1,il=typeof WeakSet==`function`?WeakSet:Set,al=null;function ol(e,t){if(e=e.containerInfo,Rd=sp,e=jr(e),Mr(e)){if(`selectionStart`in e)var n={start:e.selectionStart,end:e.selectionEnd};else a:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var a=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==n||a!==0&&f.nodeType!==3||(c=s+a),f!==o||r!==0&&f.nodeType!==3||(l=s+r),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===n&&++u===a&&(c=s),p===o&&++d===r&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}n=c===-1||l===-1?null:{start:c,end:l}}else n=null}n||={start:0,end:0}}else n=null;for(zd={focusedElem:e,selectionRange:n},sp=!1,al=t;al!==null;)if(t=al,e=t.child,t.subtreeFlags&1028&&e!==null)e.return=t,al=e;else for(;al!==null;){switch(t=al,o=t.alternate,e=t.flags,t.tag){case 0:if(e&4&&(e=t.updateQueue,e=e===null?null:e.events,e!==null))for(n=0;n<e.length;n++)a=e[n],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if(e&1024&&o!==null){e=void 0,n=t,a=o.memoizedProps,o=o.memoizedState,r=n.stateNode;try{var h=Js(n.type,a);e=r.getSnapshotBeforeUpdate(h,o),r.__reactInternalSnapshotBeforeUpdate=e}catch(e){Z(n,n.return,e)}}break;case 3:if(e&1024){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)ef(e);else if(n===1)switch(e.nodeName){case`HEAD`:case`HTML`:case`BODY`:ef(e);break;default:e.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(e&1024)throw Error(i(163))}if(e=t.sibling,e!==null){e.return=t.return,al=e;break}al=t.return}}function sl(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:xl(e,n),r&4&&Uc(5,n);break;case 1:if(xl(e,n),r&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Js(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}r&64&&Gc(n),r&512&&qc(n,n.return);break;case 3:if(xl(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{eo(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&tl(n);case 26:case 5:xl(e,n),t===null&&r&4&&Yc(n),r&512&&qc(n,n.return);break;case 12:xl(e,n);break;case 31:xl(e,n),r&4&&fl(e,n);break;case 13:xl(e,n),r&4&&pl(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Ju.bind(null,n),sf(e,n))));break;case 22:if(r=n.memoizedState!==null||nl,!r){t=t!==null&&t.memoizedState!==null||U,i=nl;var a=U;nl=r,(U=t)&&!a?Cl(e,n,(n.subtreeFlags&8772)!=0):xl(e,n),nl=i,U=a}break;case 30:break;default:xl(e,n)}}function cl(e){var t=e.alternate;t!==null&&(e.alternate=null,cl(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&bt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var W=null,ll=!1;function ul(e,t,n){for(n=n.child;n!==null;)dl(e,t,n),n=n.sibling}function dl(e,t,n){if(He&&typeof He.onCommitFiberUnmount==`function`)try{He.onCommitFiberUnmount(Ve,n)}catch{}switch(n.tag){case 26:U||Jc(n,t),ul(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:U||Jc(n,t);var r=W,i=ll;Zd(n.type)&&(W=n.stateNode,ll=!1),ul(e,t,n),pf(n.stateNode),W=r,ll=i;break;case 5:U||Jc(n,t);case 6:if(r=W,i=ll,W=null,ul(e,t,n),W=r,ll=i,W!==null)if(ll)try{(W.nodeType===9?W.body:W.nodeName===`HTML`?W.ownerDocument.body:W).removeChild(n.stateNode)}catch(e){Z(n,t,e)}else try{W.removeChild(n.stateNode)}catch(e){Z(n,t,e)}break;case 18:W!==null&&(ll?(e=W,Qd(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Np(e)):Qd(W,n.stateNode));break;case 4:r=W,i=ll,W=n.stateNode.containerInfo,ll=!0,ul(e,t,n),W=r,ll=i;break;case 0:case 11:case 14:case 15:Wc(2,n,t),U||Wc(4,n,t),ul(e,t,n);break;case 1:U||(Jc(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Kc(n,t,r)),ul(e,t,n);break;case 21:ul(e,t,n);break;case 22:U=(r=U)||n.memoizedState!==null,ul(e,t,n),U=r;break;default:ul(e,t,n)}}function fl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Np(e)}catch(e){Z(t,t.return,e)}}}function pl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Np(e)}catch(e){Z(t,t.return,e)}}function ml(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new il),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new il),t;default:throw Error(i(435,e.tag))}}function hl(e,t){var n=ml(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=Yu.bind(null,e,t);t.then(r,r)}})}function gl(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r],o=e,s=t,c=s;a:for(;c!==null;){switch(c.tag){case 27:if(Zd(c.type)){W=c.stateNode,ll=!1;break a}break;case 5:W=c.stateNode,ll=!1;break a;case 3:case 4:W=c.stateNode.containerInfo,ll=!0;break a}c=c.return}if(W===null)throw Error(i(160));dl(o,s,a),W=null,ll=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)vl(t,e),t=t.sibling}var _l=null;function vl(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:gl(t,e),yl(e),r&4&&(Wc(3,e,e.return),Uc(3,e),Wc(5,e,e.return));break;case 1:gl(t,e),yl(e),r&512&&(U||n===null||Jc(n,n.return)),r&64&&nl&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?r:n.concat(r))));break;case 26:var a=_l;if(gl(t,e),yl(e),r&512&&(U||n===null||Jc(n,n.return)),r&4){var o=n===null?null:n.memoizedState;if(r=e.memoizedState,n===null)if(r===null)if(e.stateNode===null){a:{r=e.type,n=e.memoizedProps,a=a.ownerDocument||a;b:switch(r){case`title`:o=a.getElementsByTagName(`title`)[0],(!o||o[yt]||o[ft]||o.namespaceURI===`http://www.w3.org/2000/svg`||o.hasAttribute(`itemprop`))&&(o=a.createElement(r),a.head.insertBefore(o,a.querySelector(`head > title`))),Pd(o,r,n),o[ft]=e,Tt(o),r=o;break a;case`link`:var s=Vf(`link`,`href`,a).get(r+(n.href||``));if(s){for(var c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&o.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&o.getAttribute(`title`)===(n.title==null?null:n.title)&&o.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;case`meta`:if(s=Vf(`meta`,`content`,a).get(r+(n.content||``))){for(c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`content`)===(n.content==null?null:``+n.content)&&o.getAttribute(`name`)===(n.name==null?null:n.name)&&o.getAttribute(`property`)===(n.property==null?null:n.property)&&o.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&o.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;default:throw Error(i(468,r))}o[ft]=e,Tt(o),r=o}e.stateNode=r}else Hf(a,e.type,e.stateNode);else e.stateNode=If(a,r,e.memoizedProps);else o===r?r===null&&e.stateNode!==null&&Xc(e,e.memoizedProps,n.memoizedProps):(o===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):o.count--,r===null?Hf(a,e.type,e.stateNode):If(a,r,e.memoizedProps))}break;case 27:gl(t,e),yl(e),r&512&&(U||n===null||Jc(n,n.return)),n!==null&&r&4&&Xc(e,e.memoizedProps,n.memoizedProps);break;case 5:if(gl(t,e),yl(e),r&512&&(U||n===null||Jc(n,n.return)),e.flags&32){a=e.stateNode;try{Zt(a,``)}catch(t){Z(e,e.return,t)}}r&4&&e.stateNode!=null&&(a=e.memoizedProps,Xc(e,a,n===null?a:n.memoizedProps)),r&1024&&(rl=!0);break;case 6:if(gl(t,e),yl(e),r&4){if(e.stateNode===null)throw Error(i(162));r=e.memoizedProps,n=e.stateNode;try{n.nodeValue=r}catch(t){Z(e,e.return,t)}}break;case 3:if(Bf=null,a=_l,_l=gf(t.containerInfo),gl(t,e),_l=a,yl(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Np(t.containerInfo)}catch(t){Z(e,e.return,t)}rl&&(rl=!1,bl(e));break;case 4:r=_l,_l=gf(e.stateNode.containerInfo),gl(t,e),yl(e),_l=r;break;case 12:gl(t,e),yl(e);break;case 31:gl(t,e),yl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 13:gl(t,e),yl(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&($l=Me()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 22:a=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,u=nl,d=U;if(nl=u||a,U=d||l,gl(t,e),U=d,nl=u,yl(e),r&8192)a:for(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,a&&(n===null||l||nl||U||Sl(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(o=l.stateNode,a)s=o.style,typeof s.setProperty==`function`?s.setProperty(`display`,`none`,`important`):s.display=`none`;else{c=l.stateNode;var f=l.memoizedProps.style,p=f!=null&&f.hasOwnProperty(`display`)?f.display:null;c.style.display=p==null||typeof p==`boolean`?``:(``+p).trim()}}catch(e){Z(l,l.return,e)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=a?``:l.memoizedProps}catch(e){Z(l,l.return,e)}}}else if(t.tag===18){if(n===null){l=t;try{var m=l.stateNode;a?$d(m,!0):$d(l.stateNode,!1)}catch(e){Z(l,l.return,e)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break a;for(;t.sibling===null;){if(t.return===null||t.return===e)break a;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}r&4&&(r=e.updateQueue,r!==null&&(n=r.retryQueue,n!==null&&(r.retryQueue=null,hl(e,n))));break;case 19:gl(t,e),yl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 30:break;case 21:break;default:gl(t,e),yl(e)}}function yl(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Zc(r)){n=r;break}r=r.return}if(n==null)throw Error(i(160));switch(n.tag){case 27:var a=n.stateNode;el(e,Qc(e),a);break;case 5:var o=n.stateNode;n.flags&32&&(Zt(o,``),n.flags&=-33),el(e,Qc(e),o);break;case 3:case 4:var s=n.stateNode.containerInfo;$c(e,Qc(e),s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function bl(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;bl(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function xl(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)sl(e,t.alternate,t),t=t.sibling}function Sl(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Wc(4,t,t.return),Sl(t);break;case 1:Jc(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount==`function`&&Kc(t,t.return,n),Sl(t);break;case 27:pf(t.stateNode);case 26:case 5:Jc(t,t.return),Sl(t);break;case 22:t.memoizedState===null&&Sl(t);break;case 30:Sl(t);break;default:Sl(t)}e=e.sibling}}function Cl(e,t,n){for(n&&=(t.subtreeFlags&8772)!=0,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags;switch(a.tag){case 0:case 11:case 15:Cl(i,a,n),Uc(4,a);break;case 1:if(Cl(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var s=r.stateNode;try{var c=i.shared.hiddenCallbacks;if(c!==null)for(i.shared.hiddenCallbacks=null,i=0;i<c.length;i++)$a(c[i],s)}catch(e){Z(r,r.return,e)}}n&&o&64&&Gc(a),qc(a,a.return);break;case 27:tl(a);case 26:case 5:Cl(i,a,n),n&&r===null&&o&4&&Yc(a),qc(a,a.return);break;case 12:Cl(i,a,n);break;case 31:Cl(i,a,n),n&&o&4&&fl(i,a);break;case 13:Cl(i,a,n),n&&o&4&&pl(i,a);break;case 22:a.memoizedState===null&&Cl(i,a,n),qc(a,a.return);break;case 30:break;default:Cl(i,a,n)}t=t.sibling}}function wl(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&fa(n))}function Tl(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&fa(e))}function El(e,t,n,r){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Dl(e,t,n,r),t=t.sibling}function Dl(e,t,n,r){var i=t.flags;switch(t.tag){case 0:case 11:case 15:El(e,t,n,r),i&2048&&Uc(9,t);break;case 1:El(e,t,n,r);break;case 3:El(e,t,n,r),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&fa(e)));break;case 12:if(i&2048){El(e,t,n,r),e=t.stateNode;try{var a=t.memoizedProps,o=a.id,s=a.onPostCommit;typeof s==`function`&&s(o,t.alternate===null?`mount`:`update`,e.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else El(e,t,n,r);break;case 31:El(e,t,n,r);break;case 13:El(e,t,n,r);break;case 23:break;case 22:a=t.stateNode,o=t.alternate,t.memoizedState===null?a._visibility&2?El(e,t,n,r):(a._visibility|=2,Ol(e,t,n,r,(t.subtreeFlags&10256)!=0||!1)):a._visibility&2?El(e,t,n,r):kl(e,t),i&2048&&wl(o,t);break;case 24:El(e,t,n,r),i&2048&&Tl(t.alternate,t);break;default:El(e,t,n,r)}}function Ol(e,t,n,r,i){for(i&&=(t.subtreeFlags&10256)!=0||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Ol(a,o,s,c,i),Uc(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Ol(a,o,s,c,i)):u._visibility&2?Ol(a,o,s,c,i):kl(a,o),i&&l&2048&&wl(o.alternate,o);break;case 24:Ol(a,o,s,c,i),i&&l&2048&&Tl(o.alternate,o);break;default:Ol(a,o,s,c,i)}t=t.sibling}}function kl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:kl(n,r),i&2048&&wl(r.alternate,r);break;case 24:kl(n,r),i&2048&&Tl(r.alternate,r);break;default:kl(n,r)}t=t.sibling}}var Al=8192;function jl(e,t,n){if(e.subtreeFlags&Al)for(e=e.child;e!==null;)Ml(e,t,n),e=e.sibling}function Ml(e,t,n){switch(e.tag){case 26:jl(e,t,n),e.flags&Al&&e.memoizedState!==null&&Gf(n,_l,e.memoizedState,e.memoizedProps);break;case 5:jl(e,t,n);break;case 3:case 4:var r=_l;_l=gf(e.stateNode.containerInfo),jl(e,t,n),_l=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Al,Al=16777216,jl(e,t,n),Al=r):jl(e,t,n));break;default:jl(e,t,n)}}function Nl(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Pl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];al=r,Ll(r,e)}Nl(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Fl(e),e=e.sibling}function Fl(e){switch(e.tag){case 0:case 11:case 15:Pl(e),e.flags&2048&&Wc(9,e,e.return);break;case 3:Pl(e);break;case 12:Pl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Il(e)):Pl(e);break;default:Pl(e)}}function Il(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];al=r,Ll(r,e)}Nl(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Wc(8,t,t.return),Il(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Il(t));break;default:Il(t)}e=e.sibling}}function Ll(e,t){for(;al!==null;){var n=al;switch(n.tag){case 0:case 11:case 15:Wc(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:fa(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,al=r;else a:for(n=e;al!==null;){r=al;var i=r.sibling,a=r.return;if(cl(r),r===n){al=null;break a}if(i!==null){i.return=a,al=i;break a}al=a}}}var Rl={getCacheForType:function(e){var t=ia(ua),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return ia(ua).controller.signal}},zl=typeof WeakMap==`function`?WeakMap:Map,G=0,K=null,q=null,J=0,Y=0,Bl=null,Vl=!1,Hl=!1,Ul=!1,Wl=0,X=0,Gl=0,Kl=0,ql=0,Jl=0,Yl=0,Xl=null,Zl=null,Ql=!1,$l=0,eu=0,tu=1/0,nu=null,ru=null,iu=0,au=null,ou=null,su=0,cu=0,lu=null,uu=null,du=0,fu=null;function pu(){return G&2&&J!==0?J&-J:D.T===null?lt():dd()}function mu(){if(Jl===0)if(!(J&536870912)||I){var e=Je;Je<<=1,!(Je&3932160)&&(Je=262144),Jl=e}else Jl=536870912;return e=oo.current,e!==null&&(e.flags|=32),Jl}function hu(e,t,n){(e===K&&(Y===2||Y===9)||e.cancelPendingCommit!==null)&&(Su(e,0),yu(e,J,Jl,!1)),nt(e,n),(!(G&2)||e!==K)&&(e===K&&(!(G&2)&&(Kl|=n),X===4&&yu(e,J,Jl,!1)),rd(e))}function gu(e,t,n){if(G&6)throw Error(i(327));var r=!n&&(t&127)==0&&(t&e.expiredLanes)===0||Qe(e,t),a=r?Au(e,t):Ou(e,t,!0),o=r;do{if(a===0){Hl&&!r&&yu(e,t,0,!1);break}else{if(n=e.current.alternate,o&&!vu(n)){a=Ou(e,t,!1),o=!1;continue}if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;a=Xl;var l=c.current.memoizedState.isDehydrated;if(l&&(Su(c,s).flags|=256),s=Ou(c,s,!1),s!==2){if(Ul&&!l){c.errorRecoveryDisabledLanes|=o,Kl|=o,a=4;break a}o=Zl,Zl=a,o!==null&&(Zl===null?Zl=o:Zl.push.apply(Zl,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Su(e,0),yu(e,t,0,!0);break}a:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t)break;case 6:yu(r,t,Jl,!Vl);break a;case 2:Zl=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=$l+300-Me(),10<a)){if(yu(r,t,Jl,!Vl),Ze(r,0,!0)!==0)break a;su=t,r.timeoutHandle=Kd(_u.bind(null,r,n,Zl,nu,Ql,t,Jl,Kl,Yl,Vl,o,`Throttled`,-0,0),a);break a}_u(r,n,Zl,nu,Ql,t,Jl,Kl,Yl,Vl,o,null,-0,0)}}break}while(1);rd(e)}function _u(e,t,n,r,i,a,o,s,c,l,u,d,f,p){if(e.timeoutHandle=-1,d=t.subtreeFlags,d&8192||(d&16785408)==16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:on},Ml(t,a,d);var m=(a&62914560)===a?$l-Me():(a&4194048)===a?eu-Me():0;if(m=qf(d,m),m!==null){su=a,e.cancelPendingCommit=m(Lu.bind(null,e,t,a,n,r,i,o,s,c,u,d,null,f,p)),yu(e,a,o,!l);return}}Lu(e,t,a,n,r,i,o,s,c)}function vu(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Er(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function yu(e,t,n,r){t&=~ql,t&=~Kl,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-We(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&it(e,n,t)}function bu(){return G&6?!0:(id(0,!1),!1)}function xu(){if(q!==null){if(Y===0)var e=q.return;else e=q,Xi=Yi=null,jo(e),Fa=null,Ia=0,e=q;for(;e!==null;)Hc(e.alternate,e),e=e.return;q=null}}function Su(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,qd(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),su=0,xu(),K=e,q=n=mi(e.current,null),J=t,Y=0,Bl=null,Vl=!1,Hl=Qe(e,t),Ul=!1,Yl=Jl=ql=Kl=Gl=X=0,Zl=Xl=null,Ql=!1,t&8&&(t|=t&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=t;0<r;){var i=31-We(r),a=1<<i;t|=e[i],r&=~a}return Wl=t,ii(),n}function Cu(e,t){R=null,D.H=Bs,t===Ta||t===Da?(t=Na(),Y=3):t===Ea?(t=Na(),Y=4):Y=t===ic?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,Bl=t,q===null&&(X=1,Qs(e,Si(t,e.current)))}function wu(){var e=oo.current;return e===null?!0:(J&4194048)===J?so===null:(J&62914560)===J||J&536870912?e===so:!1}function Tu(){var e=D.H;return D.H=Bs,e===null?Bs:e}function Eu(){var e=D.A;return D.A=Rl,e}function Du(){X=4,Vl||(J&4194048)!==J&&oo.current!==null||(Hl=!0),!(Gl&134217727)&&!(Kl&134217727)||K===null||yu(K,J,Jl,!1)}function Ou(e,t,n){var r=G;G|=2;var i=Tu(),a=Eu();(K!==e||J!==t)&&(nu=null,Su(e,t)),t=!1;var o=X;a:do try{if(Y!==0&&q!==null){var s=q,c=Bl;switch(Y){case 8:xu(),o=6;break a;case 3:case 2:case 9:case 6:oo.current===null&&(t=!0);var l=Y;if(Y=0,Bl=null,Pu(e,s,c,l),n&&Hl){o=0;break a}break;default:l=Y,Y=0,Bl=null,Pu(e,s,c,l)}}ku(),o=X;break}catch(t){Cu(e,t)}while(1);return t&&e.shellSuspendCounter++,Xi=Yi=null,G=r,D.H=i,D.A=a,q===null&&(K=null,J=0,ii()),o}function ku(){for(;q!==null;)Mu(q)}function Au(e,t){var n=G;G|=2;var r=Tu(),a=Eu();K!==e||J!==t?(nu=null,tu=Me()+500,Su(e,t)):Hl=Qe(e,t);a:do try{if(Y!==0&&q!==null){t=q;var o=Bl;b:switch(Y){case 1:Y=0,Bl=null,Pu(e,t,o,1);break;case 2:case 9:if(ka(o)){Y=0,Bl=null,Nu(t);break}t=function(){Y!==2&&Y!==9||K!==e||(Y=7),rd(e)},o.then(t,t);break a;case 3:Y=7;break a;case 4:Y=5;break a;case 7:ka(o)?(Y=0,Bl=null,Nu(t)):(Y=0,Bl=null,Pu(e,t,o,7));break;case 5:var s=null;switch(q.tag){case 26:s=q.memoizedState;case 5:case 27:var c=q;if(s?Wf(s):c.stateNode.complete){Y=0,Bl=null;var l=c.sibling;if(l!==null)q=l;else{var u=c.return;u===null?q=null:(q=u,Fu(u))}break b}}Y=0,Bl=null,Pu(e,t,o,5);break;case 6:Y=0,Bl=null,Pu(e,t,o,6);break;case 8:xu(),X=6;break a;default:throw Error(i(462))}}ju();break}catch(t){Cu(e,t)}while(1);return Xi=Yi=null,D.H=r,D.A=a,G=n,q===null?(K=null,J=0,ii(),X):0}function ju(){for(;q!==null&&!Ae();)Mu(q)}function Mu(e){var t=Pc(e.alternate,e,Wl);e.memoizedProps=e.pendingProps,t===null?Fu(e):q=t}function Nu(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=vc(n,t,t.pendingProps,t.type,void 0,J);break;case 11:t=vc(n,t,t.pendingProps,t.type.render,t.ref,J);break;case 5:jo(t);default:Hc(n,t),t=q=hi(t,Wl),t=Pc(n,t,Wl)}e.memoizedProps=e.pendingProps,t===null?Fu(e):q=t}function Pu(e,t,n,r){Xi=Yi=null,jo(t),Fa=null,Ia=0;var i=t.return;try{if(rc(e,i,t,n,J)){X=1,Qs(e,Si(n,e.current)),q=null;return}}catch(t){if(i!==null)throw q=i,t;X=1,Qs(e,Si(n,e.current)),q=null;return}t.flags&32768?(I||r===1?e=!0:Hl||J&536870912?e=!1:(Vl=e=!0,(r===2||r===9||r===3||r===6)&&(r=oo.current,r!==null&&r.tag===13&&(r.flags|=16384))),Iu(t,e)):Fu(t)}function Fu(e){var t=e;do{if(t.flags&32768){Iu(t,Vl);return}e=t.return;var n=Bc(t.alternate,t,Wl);if(n!==null){q=n;return}if(t=t.sibling,t!==null){q=t;return}q=t=e}while(t!==null);X===0&&(X=5)}function Iu(e,t){do{var n=Vc(e.alternate,e);if(n!==null){n.flags&=32767,q=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){q=e;return}q=e=n}while(e!==null);X=6,q=null}function Lu(e,t,n,r,a,o,s,c,l){e.cancelPendingCommit=null;do Hu();while(iu!==0);if(G&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));if(o=t.lanes|t.childLanes,o|=ri,rt(e,n,o,s,c,l),e===K&&(q=K=null,J=0),ou=t,au=e,su=n,cu=o,lu=a,uu=r,t.subtreeFlags&10256||t.flags&10256?(e.callbackNode=null,e.callbackPriority=0,Xu(Ie,function(){return Uu(),null})):(e.callbackNode=null,e.callbackPriority=0),r=(t.flags&13878)!=0,t.subtreeFlags&13878||r){r=D.T,D.T=null,a=O.p,O.p=2,s=G,G|=4;try{ol(e,t,n)}finally{G=s,O.p=a,D.T=r}}iu=1,Ru(),zu(),Bu()}}function Ru(){if(iu===1){iu=0;var e=au,t=ou,n=(t.flags&13878)!=0;if(t.subtreeFlags&13878||n){n=D.T,D.T=null;var r=O.p;O.p=2;var i=G;G|=4;try{vl(t,e);var a=zd,o=jr(e.containerInfo),s=a.focusedElem,c=a.selectionRange;if(o!==s&&s&&s.ownerDocument&&Ar(s.ownerDocument.documentElement,s)){if(c!==null&&Mr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=kr(s,h),v=kr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}sp=!!Rd,zd=Rd=null}finally{G=i,O.p=r,D.T=n}}e.current=t,iu=2}}function zu(){if(iu===2){iu=0;var e=au,t=ou,n=(t.flags&8772)!=0;if(t.subtreeFlags&8772||n){n=D.T,D.T=null;var r=O.p;O.p=2;var i=G;G|=4;try{sl(e,t.alternate,t)}finally{G=i,O.p=r,D.T=n}}iu=3}}function Bu(){if(iu===4||iu===3){iu=0,je();var e=au,t=ou,n=su,r=uu;t.subtreeFlags&10256||t.flags&10256?iu=5:(iu=0,ou=au=null,Vu(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(ru=null),ct(n),t=t.stateNode,He&&typeof He.onCommitFiberRoot==`function`)try{He.onCommitFiberRoot(Ve,t,void 0,(t.current.flags&128)==128)}catch{}if(r!==null){t=D.T,i=O.p,O.p=2,D.T=null;try{for(var a=e.onRecoverableError,o=0;o<r.length;o++){var s=r[o];a(s.value,{componentStack:s.stack})}}finally{D.T=t,O.p=i}}su&3&&Hu(),rd(e),i=e.pendingLanes,n&261930&&i&42?e===fu?du++:(du=0,fu=e):du=0,id(0,!1)}}function Vu(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,fa(t)))}function Hu(){return Ru(),zu(),Bu(),Uu()}function Uu(){if(iu!==5)return!1;var e=au,t=cu;cu=0;var n=ct(su),r=D.T,a=O.p;try{O.p=32>n?32:n,D.T=null,n=lu,lu=null;var o=au,s=su;if(iu=0,ou=au=null,su=0,G&6)throw Error(i(331));var c=G;if(G|=4,Fl(o.current),Dl(o,o.current,s,n),G=c,id(0,!1),He&&typeof He.onPostCommitFiberRoot==`function`)try{He.onPostCommitFiberRoot(Ve,o)}catch{}return!0}finally{O.p=a,D.T=r,Vu(e,t)}}function Wu(e,t,n){t=Si(n,t),t=ec(e.stateNode,t,2),e=qa(e,t,2),e!==null&&(nt(e,2),rd(e))}function Z(e,t,n){if(e.tag===3)Wu(e,e,n);else for(;t!==null;){if(t.tag===3){Wu(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(ru===null||!ru.has(r))){e=Si(n,e),n=tc(2),r=qa(t,n,2),r!==null&&(nc(n,r,t,e),nt(r,2),rd(r));break}}t=t.return}}function Gu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new zl;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(Ul=!0,i.add(n),e=Ku.bind(null,e,t,n),t.then(e,e))}function Ku(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,K===e&&(J&n)===n&&(X===4||X===3&&(J&62914560)===J&&300>Me()-$l?!(G&2)&&Su(e,0):ql|=n,Yl===J&&(Yl=0)),rd(e)}function qu(e,t){t===0&&(t=et()),e=si(e,t),e!==null&&(nt(e,t),rd(e))}function Ju(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),qu(e,n)}function Yu(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),qu(e,n)}function Xu(e,t){return Oe(e,t)}var Zu=null,Qu=null,$u=!1,ed=!1,td=!1,nd=0;function rd(e){e!==Qu&&e.next===null&&(Qu===null?Zu=Qu=e:Qu=Qu.next=e),ed=!0,$u||($u=!0,ud())}function id(e,t){if(!td&&ed){td=!0;do for(var n=!1,r=Zu;r!==null;){if(!t)if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-We(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,ld(r,a))}else a=J,a=Ze(r,r===K?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||Qe(r,a)||(n=!0,ld(r,a));r=r.next}while(n);td=!1}}function ad(){od()}function od(){ed=$u=!1;var e=0;nd!==0&&Gd()&&(e=nd);for(var t=Me(),n=null,r=Zu;r!==null;){var i=r.next,a=sd(r,t);a===0?(r.next=null,n===null?Zu=i:n.next=i,i===null&&(Qu=n)):(n=r,(e!==0||a&3)&&(ed=!0)),r=i}iu!==0&&iu!==5||id(e,!1),nd!==0&&(nd=0)}function sd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-We(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=$e(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=K,n=J,n=Ze(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Y===2||Y===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&ke(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||Qe(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&ke(r),ct(n)){case 2:case 8:n=Fe;break;case 32:n=Ie;break;case 268435456:n=Re;break;default:n=Ie}return r=cd.bind(null,e),n=Oe(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&ke(r),e.callbackPriority=2,e.callbackNode=null,2}function cd(e,t){if(iu!==0&&iu!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Hu()&&e.callbackNode!==n)return null;var r=J;return r=Ze(e,e===K?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(gu(e,r,t),sd(e,Me()),e.callbackNode!=null&&e.callbackNode===n?cd.bind(null,e):null)}function ld(e,t){if(Hu())return null;gu(e,t,!0)}function ud(){Yd(function(){G&6?Oe(Pe,ad):od()})}function dd(){if(nd===0){var e=ha;e===0&&(e=qe,qe<<=1,!(qe&261888)&&(qe=256)),nd=e}return nd}function fd(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:an(``+e)}function pd(e,t){var n=t.ownerDocument.createElement(`input`);return n.name=t.name,n.value=t.value,e.id&&n.setAttribute(`form`,e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function md(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=fd((i[pt]||null).action),o=r.submitter;o&&(t=(t=o[pt]||null)?fd(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Dn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(nd!==0){var e=o?pd(i,o):new FormData(i);Es(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=o?pd(i,o):new FormData(i),Es(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var hd=0;hd<Qr.length;hd++){var gd=Qr[hd];$r(gd.toLowerCase(),`on`+(gd[0].toUpperCase()+gd.slice(1)))}$r(Wr,`onAnimationEnd`),$r(Gr,`onAnimationIteration`),$r(Kr,`onAnimationStart`),$r(`dblclick`,`onDoubleClick`),$r(`focusin`,`onFocus`),$r(`focusout`,`onBlur`),$r(qr,`onTransitionRun`),$r(Jr,`onTransitionStart`),$r(Yr,`onTransitionCancel`),$r(Xr,`onTransitionEnd`),kt(`onMouseEnter`,[`mouseout`,`mouseover`]),kt(`onMouseLeave`,[`mouseout`,`mouseover`]),kt(`onPointerEnter`,[`pointerout`,`pointerover`]),kt(`onPointerLeave`,[`pointerout`,`pointerover`]),Ot(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Ot(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Ot(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Ot(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Ot(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Ot(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var _d=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),vd=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(_d));function yd(e,t){t=(t&4)!=0;for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){ei(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){ei(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[ht];n===void 0&&(n=t[ht]=new Set);var r=e+`__bubble`;n.has(r)||(Cd(t,e,2,!1),n.add(r))}function bd(e,t,n){var r=0;t&&(r|=4),Cd(n,e,r,t)}var xd=`_reactListening`+Math.random().toString(36).slice(2);function Sd(e){if(!e[xd]){e[xd]=!0,Et.forEach(function(t){t!==`selectionchange`&&(vd.has(t)||bd(t,!1,e),bd(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[xd]||(t[xd]=!0,bd(`selectionchange`,!1,t))}}function Cd(e,t,n,r){switch(mp(t)){case 2:var i=cp;break;case 8:i=lp;break;default:i=up}n=i.bind(null,t,n,e),i=void 0,!gn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function wd(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=xt(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue a}c=c.parentNode}}r=r.return}pn(function(){var r=a,i=cn(n),s=[];a:{var c=Zr.get(e);if(c!==void 0){var l=Dn,u=e;switch(e){case`keypress`:if(Sn(n)===0)break a;case`keydown`:case`keyup`:l=N;break;case`focusin`:u=`focus`,l=In;break;case`focusout`:u=`blur`,l=In;break;case`beforeblur`:case`afterblur`:l=In;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=Pn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=Fn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=Kn;break;case Wr:case Gr:case Kr:l=Ln;break;case Xr:l=qn;break;case`scroll`:case`scrollend`:l=kn;break;case`wheel`:l=Jn;break;case`copy`:case`cut`:case`paste`:l=Rn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=Gn;break;case`toggle`:case`beforetoggle`:l=Yn}var d=(t&4)!=0,f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=mn(m,p),g!=null&&d.push(Td(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(c=e===`mouseover`||e===`pointerover`,l=e===`mouseout`||e===`pointerout`,c&&n!==sn&&(u=n.relatedTarget||n.fromElement)&&(xt(u)||u[mt]))break a;if((l||c)&&(c=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,l?(u=n.relatedTarget||n.toElement,l=r,u=u?xt(u):null,u!==null&&(f=o(u),d=u.tag,u!==f||d!==5&&d!==27&&d!==6)&&(u=null)):(l=null,u=r),l!==u)){if(d=Pn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=Gn,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=l==null?c:Ct(l),h=u==null?c:Ct(u),c=new d(g,m+`leave`,l,n,i),c.target=f,c.relatedTarget=h,g=null,xt(i)===r&&(d=new d(p,m+`enter`,u,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,l&&u)b:{for(d=Dd,p=l,m=u,h=0,g=p;g;g=d(g))h++;g=0;for(var _=m;_;_=d(_))g++;for(;0<h-g;)p=d(p),h--;for(;0<g-h;)m=d(m),g--;for(;h--;){if(p===m||m!==null&&p===m.alternate){d=p;break b}p=d(p),m=d(m)}d=null}else d=null;l!==null&&Od(s,c,l,d,!1),u!==null&&f!==null&&Od(s,f,u,d,!0)}}a:{if(c=r?Ct(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var v=hr;else if(lr(c))if(gr)v=wr;else{v=Sr;var y=xr}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&tn(r.elementType)&&(v=hr):v=Cr;if(v&&=v(e,r)){ur(s,v,n,i);break a}y&&y(e,c,r),e===`focusout`&&r&&c.type===`number`&&r.memoizedProps.value!=null&&qt(c,`number`,c.value)}switch(y=r?Ct(r):window,e){case`focusin`:(lr(y)||y.contentEditable===`true`)&&(Pr=y,Fr=r,Ir=null);break;case`focusout`:Ir=Fr=Pr=null;break;case`mousedown`:Lr=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:Lr=!1,Rr(s,n,i);break;case`selectionchange`:if(Nr)break;case`keydown`:case`keyup`:Rr(s,n,i)}var b;if(Zn)b:{switch(e){case`compositionstart`:var x=`onCompositionStart`;break b;case`compositionend`:x=`onCompositionEnd`;break b;case`compositionupdate`:x=`onCompositionUpdate`;break b}x=void 0}else ar?rr(e,n)&&(x=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(x=`onCompositionStart`);x&&(er&&n.locale!==`ko`&&(ar||x!==`onCompositionStart`?x===`onCompositionEnd`&&ar&&(b=xn()):(vn=i,yn=`value`in vn?vn.value:vn.textContent,ar=!0)),y=Ed(r,x),0<y.length&&(x=new zn(x,e,null,n,i),s.push({event:x,listeners:y}),b?x.data=b:(b=ir(n),b!==null&&(x.data=b)))),(b=$n?or(e,n):sr(e,n))&&(x=Ed(r,`onBeforeInput`),0<x.length&&(y=new zn(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:y,listeners:x}),y.data=b)),md(s,e,r,n,i)}yd(s,t)})}function Td(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ed(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=mn(e,n),i!=null&&r.unshift(Td(e,i,a)),i=mn(e,t),i!=null&&r.push(Td(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Dd(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Od(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=mn(n,a),l!=null&&o.unshift(Td(n,l,c))):i||(l=mn(n,a),l!=null&&o.push(Td(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var kd=/\r\n?/g,Ad=/\u0000|\uFFFD/g;function jd(e){return(typeof e==`string`?e:``+e).replace(kd,`
`).replace(Ad,``)}function Md(e,t){return t=jd(t),jd(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:typeof r==`string`?t===`body`||t===`textarea`&&r===``||Zt(e,r):(typeof r==`number`||typeof r==`bigint`)&&t!==`body`&&Zt(e,``+r);break;case`className`:Ft(e,`class`,r);break;case`tabIndex`:Ft(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Ft(e,n,r);break;case`style`:en(e,r,o);break;case`data`:if(t!==`object`){Ft(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)){e.removeAttribute(n);break}if(r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=an(``+r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}else typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null)));if(r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=an(``+r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=on);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=an(``+r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``+r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),Pt(e,`popover`,r);break;case`xlinkActuate`:It(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:It(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:It(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:It(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:It(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:It(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:It(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:It(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:It(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Pt(e,`is`,r);break;case`innerText`:case`textContent`:break;default:(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)&&(n=nn.get(n)||n,Pt(e,n,r))}}function Nd(e,t,n,r,a,o){switch(n){case`style`:en(e,r,o);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`children`:typeof r==`string`?Zt(e,r):(typeof r==`number`||typeof r==`bigint`)&&Zt(e,``+r);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`onClick`:r!=null&&(e.onclick=on);break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:break;case`innerText`:case`textContent`:break;default:if(!Dt.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),t=n.slice(2,a?n.length-7:void 0),o=e[pt]||null,o=o==null?null:o[n],typeof o==`function`&&e.removeEventListener(t,o,a),typeof r==`function`)){typeof o!=`function`&&o!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,r,a);break a}n in e?e[n]=r:!0===r?e.setAttribute(n,``):Pt(e,n,r)}}}function Pd(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}Kt(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&Jt(e,!!r,n,!0):Jt(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}Xt(e,r,a,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:$(e,t,l,r,n,null)}return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<_d.length;r++)Q(_d[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(tn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&Nd(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}function Fd(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:o=m;break;case`name`:a=m;break;case`checked`:u=m;break;case`defaultChecked`:d=m;break;case`value`:s=m;break;case`defaultValue`:c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}Gt(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:p=o;break;case`defaultValue`:c=o;break;case`multiple`:s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?Jt(e,!!n,n?[]:``,!1):Jt(e,!!n,t,!0)):Jt(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:p=a;break;case`defaultValue`:m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}Yt(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:$(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:$(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(tn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&Nd(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||Nd(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function Id(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function Ld(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&Id(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&Id(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var Rd=null,zd=null;function Bd(e){return e.nodeType===9?e:e.ownerDocument}function Vd(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function Hd(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function Ud(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Wd=null;function Gd(){var e=window.event;return e&&e.type===`popstate`?e===Wd?!1:(Wd=e,!0):(Wd=null,!1)}var Kd=typeof setTimeout==`function`?setTimeout:void 0,qd=typeof clearTimeout==`function`?clearTimeout:void 0,Jd=typeof Promise==`function`?Promise:void 0,Yd=typeof queueMicrotask==`function`?queueMicrotask:Jd===void 0?Kd:function(e){return Jd.resolve(null).then(e).catch(Xd)};function Xd(e){setTimeout(function(){throw e})}function Zd(e){return e===`head`}function Qd(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Np(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)pf(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,pf(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[yt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&pf(e.ownerDocument.body);n=i}while(n);Np(t)}function $d(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8)if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++;n=r}while(n)}function ef(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:ef(n),bt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function tf(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r)if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e;else if(!e[yt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=cf(e.nextSibling),e===null)break}return null}function nf(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=cf(e.nextSibling),e===null))return null;return e}function rf(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=cf(e.nextSibling),e===null))return null;return e}function af(e){return e.data===`$?`||e.data===`$~`}function of(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function sf(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function cf(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var lf=null;function uf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return cf(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function df(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function ff(e,t,n){switch(t=Bd(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function pf(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);bt(e)}var mf=new Map,hf=new Set;function gf(e){return typeof e.getRootNode==`function`?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var _f=O.d;O.d={f:vf,r:yf,D:Sf,C:Cf,L:wf,m:Tf,X:Df,S:Ef,M:Of};function vf(){var e=_f.f(),t=bu();return e||t}function yf(e){var t=St(e);t!==null&&t.tag===5&&t.type===`form`?Os(t):_f.r(e)}var bf=typeof document>`u`?null:document;function xf(e,t,n){var r=bf;if(r&&typeof t==`string`&&t){var i=Wt(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),hf.has(i)||(hf.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),Pd(t,`link`,e),Tt(t),r.head.appendChild(t)))}}function Sf(e){_f.D(e),xf(`dns-prefetch`,e,null)}function Cf(e,t){_f.C(e,t),xf(`preconnect`,e,t)}function wf(e,t,n){_f.L(e,t,n);var r=bf;if(r&&e&&t){var i=`link[rel="preload"][as="`+Wt(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+Wt(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+Wt(n.imageSizes)+`"]`)):i+=`[href="`+Wt(e)+`"]`;var a=i;switch(t){case`style`:a=Af(e);break;case`script`:a=Pf(e)}mf.has(a)||(e=h({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),mf.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(jf(a))||t===`script`&&r.querySelector(Ff(a))||(t=r.createElement(`link`),Pd(t,`link`,e),Tt(t),r.head.appendChild(t)))}}function Tf(e,t){_f.m(e,t);var n=bf;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+Wt(r)+`"][href="`+Wt(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Pf(e)}if(!mf.has(a)&&(e=h({rel:`modulepreload`,href:e},t),mf.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Ff(a)))return}r=n.createElement(`link`),Pd(r,`link`,e),Tt(r),n.head.appendChild(r)}}}function Ef(e,t,n){_f.S(e,t,n);var r=bf;if(r&&e){var i=wt(r).hoistableStyles,a=Af(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(jf(a)))s.loading=5;else{e=h({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=mf.get(a))&&Rf(e,n);var c=o=r.createElement(`link`);Tt(c),Pd(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Lf(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function Df(e,t){_f.X(e,t);var n=bf;if(n&&e){var r=wt(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=h({src:e,async:!0},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),Tt(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Of(e,t){_f.M(e,t);var n=bf;if(n&&e){var r=wt(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=h({src:e,async:!0,type:`module`},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),Tt(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function kf(e,t,n,r){var a=(a=j.current)?gf(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(t=Af(n.href),n=wt(a).hoistableStyles,r=n.get(t),r||(r={type:`style`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Af(n.href);var o=wt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(jf(e)))&&!o._p&&(s.instance=o,s.state.loading=5),mf.has(e)||(n={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},mf.set(e,n),o||Nf(a,e,n,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(t=Pf(n),n=wt(a).hoistableScripts,r=n.get(t),r||(r={type:`script`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Af(e){return`href="`+Wt(e)+`"`}function jf(e){return`link[rel="stylesheet"][`+e+`]`}function Mf(e){return h({},e,{"data-precedence":e.precedence,precedence:null})}function Nf(e,t,n,r){e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)?r.loading=1:(t=e.createElement(`link`),r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2}),Pd(t,`link`,n),Tt(t),e.head.appendChild(t))}function Pf(e){return`[src="`+Wt(e)+`"]`}function Ff(e){return`script[async]`+e}function If(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+Wt(n.href)+`"]`);if(r)return t.instance=r,Tt(r),r;var a=h({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Tt(r),Pd(r,`style`,a),Lf(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Af(n.href);var o=e.querySelector(jf(a));if(o)return t.state.loading|=4,t.instance=o,Tt(o),o;r=Mf(n),(a=mf.get(a))&&Rf(r,a),o=(e.ownerDocument||e).createElement(`link`),Tt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),Pd(o,`link`,r),t.state.loading|=4,Lf(o,n.precedence,e),t.instance=o;case`script`:return o=Pf(n.src),(a=e.querySelector(Ff(o)))?(t.instance=a,Tt(a),a):(r=n,(a=mf.get(o))&&(r=h({},n),zf(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),Tt(a),Pd(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Lf(r,n.precedence,e));return t.instance}function Lf(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Rf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function zf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Bf=null;function Vf(e,t,n){if(Bf===null){var r=new Map,i=Bf=new Map;i.set(n,r)}else i=Bf,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[yt]||a[ft]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Hf(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function Uf(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Wf(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Gf(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Af(r.href),a=t.querySelector(jf(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=Jf.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Tt(a);return}a=t.ownerDocument||t,r=Mf(r),(i=mf.get(i))&&Rf(r,i),a=a.createElement(`link`),Tt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),Pd(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=Jf.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var Kf=0;function qf(e,t){return e.stylesheets&&e.count===0&&Xf(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&Kf===0&&(Kf=62500*Ld());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>Kf?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function Jf(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Xf(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Yf=null;function Xf(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Yf=new Map,t.forEach(Zf,e),Yf=null,Jf.call(e))}function Zf(e,t){if(!(t.state.loading&4)){var n=Yf.get(e);if(n)var r=n.get(null);else{n=new Map,Yf.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=Jf.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Qf={$$typeof:C,Provider:null,Consumer:null,_currentValue:le,_currentValue2:le,_threadCount:0};function $f(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=tt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=tt(0),this.hiddenUpdates=tt(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function ep(e,t,n,r,i,a,o,s,c,l,u,d){return e=new $f(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=fi(3,null,null,t),e.current=a,a.stateNode=e,t=da(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},Wa(a),e}function tp(e){return e?(e=ui,e):ui}function np(e,t,n,r,i,a){i=tp(i),r.context===null?r.context=i:r.pendingContext=i,r=Ka(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=qa(e,r,t),n!==null&&(hu(n,e,t),Ja(n,e,t))}function rp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ip(e,t){rp(e,t),(e=e.alternate)&&rp(e,t)}function ap(e){if(e.tag===13||e.tag===31){var t=si(e,67108864);t!==null&&hu(t,e,67108864),ip(e,67108864)}}function op(e){if(e.tag===13||e.tag===31){var t=pu();t=st(t);var n=si(e,t);n!==null&&hu(n,e,t),ip(e,t)}}var sp=!0;function cp(e,t,n,r){var i=D.T;D.T=null;var a=O.p;try{O.p=2,up(e,t,n,r)}finally{O.p=a,D.T=i}}function lp(e,t,n,r){var i=D.T;D.T=null;var a=O.p;try{O.p=8,up(e,t,n,r)}finally{O.p=a,D.T=i}}function up(e,t,n,r){if(sp){var i=dp(r);if(i===null)wd(e,t,r,fp,n),Cp(e,r);else if(Tp(i,e,t,n,r))r.stopPropagation();else if(Cp(e,r),t&4&&-1<Sp.indexOf(e)){for(;i!==null;){var a=St(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=Xe(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-We(o);s.entanglements[1]|=c,o&=~c}rd(a),!(G&6)&&(tu=Me()+500,id(0,!1))}}break;case 31:case 13:s=si(a,2),s!==null&&hu(s,a,2),bu(),ip(a,2)}if(a=dp(r),a===null&&wd(e,t,r,fp,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else wd(e,t,r,null,n)}}function dp(e){return e=cn(e),pp(e)}var fp=null;function pp(e){if(fp=null,e=xt(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return fp=e,null}function mp(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`resize`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Ne()){case Pe:return 2;case Fe:return 8;case Ie:case Le:return 32;case Re:return 268435456;default:return 32}default:return 32}}var hp=!1,gp=null,_p=null,vp=null,yp=new Map,bp=new Map,xp=[],Sp=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Cp(e,t){switch(e){case`focusin`:case`focusout`:gp=null;break;case`dragenter`:case`dragleave`:_p=null;break;case`mouseover`:case`mouseout`:vp=null;break;case`pointerover`:case`pointerout`:yp.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:bp.delete(t.pointerId)}}function wp(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=St(t),t!==null&&ap(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Tp(e,t,n,r,i){switch(t){case`focusin`:return gp=wp(gp,e,t,n,r,i),!0;case`dragenter`:return _p=wp(_p,e,t,n,r,i),!0;case`mouseover`:return vp=wp(vp,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return yp.set(a,wp(yp.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,bp.set(a,wp(bp.get(a)||null,e,t,n,r,i)),!0}return!1}function Ep(e){var t=xt(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,ut(e.priority,function(){op(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,ut(e.priority,function(){op(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Dp(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=dp(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);sn=r,n.target.dispatchEvent(r),sn=null}else return t=St(n),t!==null&&ap(t),e.blockedOn=n,!1;t.shift()}return!0}function Op(e,t,n){Dp(e)&&n.delete(t)}function kp(){hp=!1,gp!==null&&Dp(gp)&&(gp=null),_p!==null&&Dp(_p)&&(_p=null),vp!==null&&Dp(vp)&&(vp=null),yp.forEach(Op),bp.forEach(Op)}function Ap(e,n){e.blockedOn===n&&(e.blockedOn=null,hp||(hp=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,kp)))}var jp=null;function Mp(e){jp!==e&&(jp=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){jp===e&&(jp=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(pp(r||n)===null)continue;break}var a=St(n);a!==null&&(e.splice(t,3),t-=3,Es(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Np(e){function t(t){return Ap(t,e)}gp!==null&&Ap(gp,e),_p!==null&&Ap(_p,e),vp!==null&&Ap(vp,e),yp.forEach(t),bp.forEach(t);for(var n=0;n<xp.length;n++){var r=xp[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<xp.length&&(n=xp[0],n.blockedOn===null);)Ep(n),n.blockedOn===null&&xp.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[pt]||null;if(typeof a==`function`)o||Mp(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[pt]||null)s=o.formAction;else if(pp(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Mp(n)}}}function Pp(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Fp(e){this._internalRoot=e}Ip.prototype.render=Fp.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));var n=t.current;np(n,pu(),e,t,null,null)},Ip.prototype.unmount=Fp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;np(e.current,2,null,e,null,null),bu(),t[mt]=null}};function Ip(e){this._internalRoot=e}Ip.prototype.unstable_scheduleHydration=function(e){if(e){var t=lt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<xp.length&&t!==0&&t<xp[n].priority;n++);xp.splice(n,0,e),n===0&&Ep(e)}};var Lp=n.version;if(Lp!==`19.2.7`)throw Error(i(527,Lp,`19.2.7`));O.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:p(e),e=e===null?null:e.stateNode,e};var Rp={bundleType:0,version:`19.2.7`,rendererPackageName:`react-dom`,currentDispatcherRef:D,reconcilerVersion:`19.2.7`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var zp=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zp.isDisabled&&zp.supportsFiber)try{Ve=zp.inject(Rp),He=zp}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Ys,s=Xs,c=Zs;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=ep(e,1,!1,null,null,n,r,null,o,s,c,Pp),e[mt]=t.current,Sd(e),new Fp(t)}})),g=o(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=`-ms-`,v=`-moz-`,y=`-webkit-`,b=`comm`,x=`rule`,S=`decl`,C=`@import`,w=`@namespace`,ee=`@keyframes`,te=`@layer`,ne=Math.abs,re=String.fromCharCode,ie=Object.assign;function ae(e,t){return E(e,0)^45?(((t<<2^E(e,0))<<2^E(e,1))<<2^E(e,2))<<2^E(e,3):0}function oe(e){return e.trim()}function se(e,t){return(e=t.exec(e))?e[0]:e}function T(e,t,n){return e.replace(t,n)}function ce(e,t,n){return e.indexOf(t,n)}function E(e,t){return e.charCodeAt(t)|0}function D(e,t,n){return e.slice(t,n)}function O(e){return e.length}function le(e){return e.length}function ue(e,t){return t.push(e),e}function de(e,t){return e.map(t).join(``)}function fe(e,t){return e.filter(function(e){return!se(e,t)})}var k=1,A=1,pe=0,me=0,j=0,he=``;function ge(e,t,n,r,i,a,o,s){return{value:e,root:t,parent:n,type:r,props:i,children:a,line:k,column:A,length:o,return:``,siblings:s}}function _e(e,t){return ie(ge(``,null,null,``,null,null,0,e.siblings),e,{length:-e.length},t)}function ve(e){for(;e.root;)e=_e(e.root,{children:[e]});ue(e,e.siblings)}function ye(){return j}function be(){return j=me>0?E(he,--me):0,A--,j===10&&(A=1,k--),j}function xe(){return j=me<pe?E(he,me++):0,A++,j===10&&(A=1,k++),j}function Se(){return E(he,me)}function Ce(){return me}function we(e,t){return D(he,e,t)}function Te(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function Ee(e){return k=A=1,pe=O(he=e),me=0,[]}function De(e){return he=``,e}function Oe(e){return oe(we(me-1,je(e===91?e+2:e===40?e+1:e)))}function ke(e){for(;(j=Se())&&j<33;)xe();return Te(e)>2||Te(j)>3?``:` `}function Ae(e,t){for(;--t&&xe()&&!(j<48||j>102||j>57&&j<65||j>70&&j<97););return we(e,Ce()+(t<6&&Se()==32&&xe()==32))}function je(e){for(;xe();)switch(j){case e:return me;case 34:case 39:e!==34&&e!==39&&je(j);break;case 40:e===41&&je(e);break;case 92:xe();break}return me}function Me(e,t){for(;xe()&&e+j!==57&&!(e+j===84&&Se()===47););return`/*`+we(t,me-1)+`*`+re(e===47?e:xe())}function Ne(e){for(;!Te(Se());)xe();return we(e,me)}function Pe(e){return De(Fe(``,null,null,null,[``],e=Ee(e),0,[0],e))}function Fe(e,t,n,r,i,a,o,s,c){for(var l=0,u=0,d=o,f=0,p=0,m=0,h=1,g=1,_=1,v=0,y=``,b=i,x=a,S=r,C=y;g;)switch(m=v,v=xe()){case 40:if(m!=108&&E(C,d-1)==58){ce(C+=T(Oe(v),`&`,`&\f`),`&\f`,ne(l?s[l-1]:0))!=-1&&(_=-1);break}case 34:case 39:case 91:C+=Oe(v);break;case 9:case 10:case 13:case 32:C+=ke(m);break;case 92:C+=Ae(Ce()-1,7);continue;case 47:switch(Se()){case 42:case 47:ue(Le(Me(xe(),Ce()),t,n,c),c),(Te(m||1)==5||Te(Se()||1)==5)&&O(C)&&D(C,-1,void 0)!==` `&&(C+=` `);break;default:C+=`/`}break;case 123*h:s[l++]=O(C)*_;case 125*h:case 59:case 0:switch(v){case 0:case 125:g=0;case 59+u:_==-1&&(C=T(C,/\f/g,``)),p>0&&(O(C)-d||h===0&&m===47)&&ue(p>32?Re(C+`;`,r,n,d-1,c):Re(T(C,` `,``)+`;`,r,n,d-2,c),c);break;case 59:C+=`;`;default:if(ue(S=Ie(C,t,n,l,u,i,s,y,b=[],x=[],d,a),a),v===123)if(u===0)Fe(C,t,S,S,b,a,d,s,x);else{switch(f){case 99:if(E(C,3)===110)break;case 108:if(E(C,2)===97)break;default:u=0;case 100:case 109:case 115:}u?Fe(e,S,S,r&&ue(Ie(e,S,S,0,0,i,s,y,i,b=[],d,x),x),i,x,d,s,r?b:x):Fe(C,S,S,S,[``],x,0,s,x)}}l=u=p=0,h=_=1,y=C=``,d=o;break;case 58:d=1+O(C),p=m;default:if(h<1){if(v==123)--h;else if(v==125&&h++==0&&be()==125)continue}switch(C+=re(v),v*h){case 38:_=u>0?1:(C+=`\f`,-1);break;case 44:s[l++]=(O(C)-1)*_,_=1;break;case 64:Se()===45&&(C+=Oe(xe())),f=Se(),u=d=O(y=C+=Ne(Ce())),v++;break;case 45:m===45&&O(C)==2&&(h=0)}}return a}function Ie(e,t,n,r,i,a,o,s,c,l,u,d){for(var f=i-1,p=i===0?a:[``],m=le(p),h=0,g=0,_=0;h<r;++h)for(var v=0,y=D(e,f+1,f=ne(g=o[h])),b=e;v<m;++v)(b=oe(g>0?p[v]+` `+y:T(y,/&\f/g,p[v])))&&(c[_++]=b);return ge(e,t,n,i===0?x:s,c,l,u,d)}function Le(e,t,n,r){return ge(e,t,n,b,re(ye()),D(e,2,-2),0,r)}function Re(e,t,n,r,i){return ge(e,t,n,S,D(e,0,r),D(e,r+1,-1),r,i)}function ze(e,t,n){switch(ae(e,t)){case 5103:return y+`print-`+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return y+e+e;case 4855:return y+e.replace(`add`,`source-over`).replace(`substract`,`source-out`).replace(`intersect`,`source-in`).replace(`exclude`,`xor`)+e;case 4789:return v+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return y+e+v+e+_+e+e;case 5936:switch(E(e,t+11)){case 114:return y+e+_+T(e,/[svh]\w+-[tblr]{2}/,`tb`)+e;case 108:return y+e+_+T(e,/[svh]\w+-[tblr]{2}/,`tb-rl`)+e;case 45:return y+e+_+T(e,/[svh]\w+-[tblr]{2}/,`lr`)+e}case 6828:case 4268:case 2903:return y+e+_+e+e;case 6165:return y+e+_+`flex-`+e+e;case 5187:return y+e+T(e,/(\w+).+(:[^]+)/,y+`box-$1$2`+_+`flex-$1$2`)+e;case 5443:return y+e+_+`flex-item-`+T(e,/flex-|-self/g,``)+(se(e,/flex-|baseline/)?``:_+`grid-row-`+T(e,/flex-|-self/g,``))+e;case 4675:return y+e+_+`flex-line-pack`+T(e,/align-content|flex-|-self/g,``)+e;case 5548:return y+e+_+T(e,`shrink`,`negative`)+e;case 5292:return y+e+_+T(e,`basis`,`preferred-size`)+e;case 6060:return y+`box-`+T(e,`-grow`,``)+y+e+_+T(e,`grow`,`positive`)+e;case 4554:return y+T(e,/([^-])(transform)/g,`$1`+y+`$2`)+e;case 6187:return T(T(T(e,/(zoom-|grab)/,y+`$1`),/(image-set)/,y+`$1`),e,``)+e;case 5495:case 3959:return T(e,/(image-set\([^]*)/,y+"$1$`$1");case 4968:return T(T(e,/(.+:)(flex-)?(.*)/,y+`box-pack:$3`+_+`flex-pack:$3`),/space-between/,`justify`)+y+e+e;case 4200:if(!se(e,/flex-|baseline/))return _+`grid-column-align`+D(e,t)+e;break;case 2592:case 3360:return _+T(e,`template-`,``)+e;case 4384:case 3616:return n&&n.some(function(e,n){return t=n,se(e.props,/grid-\w+-end/)})?~ce(e+(n=n[t].value),`span`,0)?e:_+T(e,`-start`,``)+e+_+`grid-row-span:`+(~ce(n,`span`,0)?se(n,/\d+/):se(n,/\d+/)-+se(e,/\d+/))+`;`:_+T(e,`-start`,``)+e;case 4896:case 4128:return n&&n.some(function(e){return se(e.props,/grid-\w+-start/)})?e:_+T(T(e,`-end`,`-span`),`span `,``)+e;case 4095:case 3583:case 4068:case 2532:return T(e,/(.+)-inline(.+)/,y+`$1$2`)+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(O(e)-1-t>6)switch(E(e,t+1)){case 109:if(E(e,t+4)!==45)break;case 102:return T(e,/(.+:)(.+)-([^]+)/,`$1`+y+`$2-$3$1`+v+(E(e,t+3)==108?`$3`:`$2-$3`))+e;case 115:return~ce(e,`stretch`,0)?ze(T(e,`stretch`,`fill-available`),t,n)+e:e}break;case 5152:case 5920:return T(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(t,n,r,i,a,o,s){return _+n+`:`+r+s+(i?_+n+`-span:`+(a?o:o-+r)+s:``)+e});case 4949:if(E(e,t+6)===121)return T(e,`:`,`:`+y)+e;break;case 6444:switch(E(e,E(e,14)===45?18:11)){case 120:return T(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,`$1`+y+(E(e,14)===45?`inline-`:``)+`box$3$1`+y+`$2$3$1`+_+`$2box$3`)+e;case 100:return T(e,`:`,`:`+_)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return T(e,`scroll-`,`scroll-snap-`)+e}return e}function Be(e,t){for(var n=``,r=0;r<e.length;r++)n+=t(e[r],r,e,t)||``;return n}function Ve(e,t,n,r){switch(e.type){case te:if(e.children.length)break;case C:case w:case S:return e.return=e.return||e.value;case b:return``;case ee:return e.return=e.value+`{`+Be(e.children,r)+`}`;case x:if(!O(e.value=e.props.join(`,`)))return``}return O(n=Be(e.children,r))?e.return=e.value+`{`+n+`}`:``}function He(e){var t=le(e);return function(n,r,i,a){for(var o=``,s=0;s<t;s++)o+=e[s](n,r,i,a)||``;return o}}function Ue(e){return function(t){t.root||(t=t.return)&&e(t)}}function We(e,t,n,r){if(e.length>-1&&!e.return)switch(e.type){case S:e.return=ze(e.value,e.length,n);return;case ee:return Be([_e(e,{value:T(e.value,`@`,`@`+y)})],r);case x:if(e.length)return de(n=e.props,function(t){switch(se(t,r=/(::plac\w+|:read-\w+)/)){case`:read-only`:case`:read-write`:ve(_e(e,{props:[T(t,/:(read-\w+)/,`:`+v+`$1`)]})),ve(_e(e,{props:[t]})),ie(e,{props:fe(n,r)});break;case`::placeholder`:ve(_e(e,{props:[T(t,/:(plac\w+)/,`:`+y+`input-$1`)]})),ve(_e(e,{props:[T(t,/:(plac\w+)/,`:`+v+`$1`)]})),ve(_e(e,{props:[T(t,/:(plac\w+)/,_+`input-$1`)]})),ve(_e(e,{props:[t]})),ie(e,{props:fe(n,r)});break}return``})}}var Ge=g(),M=c(u()),Ke=typeof process<`u`&&({}.REACT_APP_SC_ATTR||{}.SC_ATTR)||`data-styled`,qe=`active`,Je=`data-styled-version`,Ye=`6.4.2`,Xe=`/*!sc*/
`,Ze=typeof window<`u`&&typeof document<`u`;function Qe(e){if(typeof process<`u`){let t={}[e];if(t!==void 0&&t!==``)return t!==`false`}}var $e=!!(typeof SC_DISABLE_SPEEDY==`boolean`?SC_DISABLE_SPEEDY:Qe(`REACT_APP_SC_DISABLE_SPEEDY`)??Qe(`SC_DISABLE_SPEEDY`)??(typeof process<`u`&&!1)),et=`sc-keyframes-`,tt={};function nt(e,...t){return Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${t.length>0?` Args: ${t.join(`, `)}`:``}`)}var rt=new Map,it=new Map,at=1,ot=e=>{if(rt.has(e))return rt.get(e);for(;it.has(at);)at++;let t=at++;return rt.set(e,t),it.set(t,e),t},st=e=>it.get(e),ct=(e,t)=>{at=t+1,rt.set(e,t),it.set(t,e)},lt=Object.freeze([]),ut=Object.freeze({});function dt(e,t,n=ut){return e.theme!==n.theme&&e.theme||t||n.theme}var ft=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,pt=/(^-|-$)/g;function mt(e){return e.replace(ft,`-`).replace(pt,``)}var ht=/(a)(d)/gi,gt=e=>String.fromCharCode(e+(e>25?39:97));function _t(e){let t,n=``;for(t=Math.abs(e);t>52;t=t/52|0)n=gt(t%52)+n;return(gt(t%52)+n).replace(ht,`$1-$2`)}var vt=5381,yt=(e,t)=>{let n=t.length;for(;n;)e=33*e^t.charCodeAt(--n);return e},bt=e=>yt(vt,e);function xt(e){return _t(bt(e)>>>0)}function St(e){return e.displayName||e.name||`Component`}function Ct(e){return typeof e==`string`&&!0}function wt(e){return Ct(e)?`styled.${e}`:`Styled(${St(e)})`}var Tt=Symbol.for(`react.memo`),Et=Symbol.for(`react.forward_ref`),Dt={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},Ot={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},kt={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},At={[Et]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[Tt]:kt};function jt(e){return(`type`in(t=e)&&t.type.$$typeof)===Tt?kt:`$$typeof`in e?At[e.$$typeof]:Dt;var t}var Mt=Object.defineProperty,Nt=Object.getOwnPropertyNames,Pt=Object.getOwnPropertySymbols,Ft=Object.getOwnPropertyDescriptor,It=Object.getPrototypeOf,Lt=Object.prototype;function Rt(e,t,n){if(typeof t!=`string`){let r=It(t);r&&r!==Lt&&Rt(e,r,n);let i=Nt(t).concat(Pt(t)),a=jt(e),o=jt(t);for(let r=0;r<i.length;++r){let s=i[r];if(!(s in Ot||n&&n[s]||o&&s in o||a&&s in a)){let n=Ft(t,s);try{Mt(e,s,n)}catch{}}}}return e}function zt(e){return typeof e==`function`}var Bt=Symbol.for(`react.forward_ref`);function Vt(e){return e!=null&&(typeof e==`object`||typeof e==`function`)&&e.$$typeof===Bt&&`styledComponentId`in e}function Ht(e,t){return e&&t?e+` `+t:e||t||``}function Ut(e,t){return e.join(t||``)}function Wt(e){return typeof e==`object`&&!!e&&e.constructor.name===Object.name&&!(`props`in e&&e.$$typeof)}function Gt(e,t,n=!1){if(!n&&!Wt(e)&&!Array.isArray(e))return t;if(Array.isArray(t))for(let n=0;n<t.length;n++)e[n]=Gt(e[n],t[n]);else if(Wt(t))for(let n in t)e[n]=Gt(e[n],t[n]);return e}function Kt(e,t){Object.defineProperty(e,"toString",{value:t})}var qt=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let t=this._cIndex;if(e>this._cGroup)for(let n=this._cGroup;n<e;n++)t+=this.groupSizes[n];else for(let n=this._cGroup-1;n>=e;n--)t-=this.groupSizes[n];return this._cGroup=e,this._cIndex=t,t}insertRules(e,t){if(e>=this.groupSizes.length){let t=this.groupSizes,n=t.length,r=n;for(;e>=r;)if(r<<=1,r<0)throw nt(16,`${e}`);this.groupSizes=new Uint32Array(r),this.groupSizes.set(t),this.length=r;for(let e=n;e<r;e++)this.groupSizes[e]=0}let n=this.indexOfGroup(e+1),r=0;for(let i=0,a=t.length;i<a;i++)this.tag.insertRule(n,t[i])&&(this.groupSizes[e]++,n++,r++);r>0&&this._cGroup>e&&(this._cIndex+=r)}clearGroup(e){if(e<this.length){let t=this.groupSizes[e],n=this.indexOfGroup(e),r=n+t;this.groupSizes[e]=0;for(let e=n;e<r;e++)this.tag.deleteRule(n);t>0&&this._cGroup>e&&(this._cIndex-=t)}}getGroup(e){let t=``;if(e>=this.length||this.groupSizes[e]===0)return t;let n=this.groupSizes[e],r=this.indexOfGroup(e),i=r+n;for(let e=r;e<i;e++)t+=this.tag.getRule(e)+Xe;return t}},Jt=`style[${Ke}][${Je}="${Ye}"]`,Yt=RegExp(`^${Ke}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),Xt=e=>typeof ShadowRoot<`u`&&e instanceof ShadowRoot||`host`in e&&e.nodeType===11,Zt=e=>{if(!e)return document;if(Xt(e))return e;if(`getRootNode`in e){let t=e.getRootNode();if(Xt(t))return t}return document},Qt=(e,t,n)=>{let r=n.split(`,`),i;for(let n=0,a=r.length;n<a;n++)(i=r[n])&&e.registerName(t,i)},$t=(e,t)=>{let n=(t.textContent??``).split(Xe),r=[];for(let t=0,i=n.length;t<i;t++){let i=n[t].trim();if(!i)continue;let a=i.match(Yt);if(a){let t=0|parseInt(a[1],10),n=a[2];t!==0&&(ct(n,t),Qt(e,n,a[3]),e.getTag().insertRules(t,r)),r.length=0}else r.push(i)}},en=e=>{let t=Zt(e.options.target).querySelectorAll(Jt);for(let n=0,r=t.length;n<r;n++){let r=t[n];r&&r.getAttribute(Ke)!==qe&&($t(e,r),r.parentNode&&r.parentNode.removeChild(r))}},tn=!1;function nn(){if(!1!==tn)return tn;if(typeof document<`u`){let e=document.head.querySelector(`meta[property="csp-nonce"]`);if(e)return tn=e.nonce||e.getAttribute(`content`)||void 0;let t=document.head.querySelector(`meta[name="sc-nonce"]`);if(t)return tn=t.getAttribute(`content`)||void 0}return tn=typeof __webpack_nonce__<`u`?__webpack_nonce__:void 0}var rn=(e,t)=>{let n=document.head,r=e||n,i=document.createElement(`style`),a=(e=>{let t=Array.from(e.querySelectorAll(`style[${Ke}]`));return t[t.length-1]})(r),o=a===void 0?null:a.nextSibling;i.setAttribute(Ke,qe),i.setAttribute(Je,Ye);let s=t||nn();return s&&i.setAttribute(`nonce`,s),r.insertBefore(i,o),i},an=class{constructor(e,t){this.element=rn(e,t),this.element.appendChild(document.createTextNode(``)),this.sheet=(e=>{if(e.sheet)return e.sheet;let t=e.getRootNode().styleSheets??document.styleSheets;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(r.ownerNode===e)return r}throw nt(17)})(this.element),this.length=0}insertRule(e,t){try{return this.sheet.insertRule(t,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){let t=this.sheet.cssRules[e];return t&&t.cssText?t.cssText:``}},on=class{constructor(e,t){this.element=rn(e,t),this.nodes=this.element.childNodes,this.length=0}insertRule(e,t){if(e<=this.length&&e>=0){let n=document.createTextNode(t);return this.element.insertBefore(n,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:``}},sn=Ze,cn={isServer:!Ze,useCSSOMInjection:!$e},ln=class e{static registerId(e){return ot(e)}constructor(e=ut,t={},n){this.options=Object.assign(Object.assign({},cn),e),this.gs=t,this.keyframeIds=new Set,this.names=new Map(n),this.server=!!e.isServer,!this.server&&Ze&&sn&&(sn=!1,en(this)),Kt(this,()=>(e=>{let t=e.getTag(),{length:n}=t,r=``;for(let i=0;i<n;i++){let n=st(i);if(n===void 0)continue;let a=e.names.get(n);if(a===void 0||!a.size)continue;let o=t.getGroup(i);if(o.length===0)continue;let s=Ke+`.g`+i+`[id="`+n+`"]`,c=``;for(let e of a)e.length>0&&(c+=e+`,`);r+=o+s+`{content:"`+c+`"}/*!sc*/
`}return r})(this))}rehydrate(){!this.server&&Ze&&en(this)}reconstructWithOptions(t,n=!0){let r=new e(Object.assign(Object.assign({},this.options),t),this.gs,n&&this.names||void 0);return r.keyframeIds=new Set(this.keyframeIds),!this.server&&Ze&&t.target!==this.options.target&&Zt(this.options.target)!==Zt(t.target)&&en(r),r}allocateGSInstance(e){return this.gs[e]=(this.gs[e]||0)+1}getTag(){return this.tag||=(e=(({useCSSOMInjection:e,target:t,nonce:n})=>e?new an(t,n):new on(t,n))(this.options),new qt(e));var e}hasNameForId(e,t){var n;return(n=this.names.get(e)?.has(t))!=null&&n}registerName(e,t){ot(e),e.startsWith(et)&&this.keyframeIds.add(e);let n=this.names.get(e);n?n.add(t):this.names.set(e,new Set([t]))}insertRules(e,t,n){this.registerName(e,t),this.getTag().insertRules(ot(e),n)}clearNames(e){this.names.has(e)&&this.names.get(e).clear()}clearRules(e){this.getTag().clearGroup(ot(e)),this.clearNames(e)}clearTag(){this.tag=void 0}},un=new WeakSet,dn={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function fn(e,t){return t==null||typeof t==`boolean`||t===``?``:typeof t!=`number`||t===0||e in dn||e.startsWith(`--`)?String(t).trim():t+`px`}var pn=47;function mn(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let t=``;for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);t+=r>=65&&r<=90?`-`+String.fromCharCode(r+32):e[n]}return t.startsWith(`ms-`)?`-`+t:t}var hn=Symbol.for(`sc-keyframes`);function gn(e){return typeof e==`object`&&!!e&&hn in e}function _n(e){return zt(e)&&!(e.prototype&&e.prototype.isReactComponent)}var vn=e=>e==null||!1===e||e===``,yn=Symbol.for(`react.client.reference`);function bn(e){return e.$$typeof===yn}function xn(e,t){for(let n in e){let r=e[n];e.hasOwnProperty(n)&&!vn(r)&&(Array.isArray(r)&&un.has(r)||zt(r)?t.push(mn(n)+`:`,r,`;`):Wt(r)?(t.push(n+` {`),xn(r,t),t.push(`}`)):t.push(mn(n)+`: `+fn(n,r)+`;`))}}function Sn(e,t,n,r,i=[]){if(vn(e))return i;let a=typeof e;if(a===`string`)return i.push(e),i;if(a===`function`)return bn(e)?i:_n(e)&&t?Sn(e(t),t,n,r,i):(i.push(e),i);if(Array.isArray(e)){for(let a=0;a<e.length;a++)Sn(e[a],t,n,r,i);return i}return Vt(e)?(i.push(`.${e.styledComponentId}`),i):gn(e)?(n?(e.inject(n,r),i.push(e.getName(r))):i.push(e),i):bn(e)?i:Wt(e)&&e.toString===Object.prototype.toString?(xn(e,i),i):(i.push(e.toString()),i)}var Cn=bt(Ye),wn=class{constructor(e,t,n){this.rules=e,this.componentId=t,this.baseHash=yt(Cn,t),this.baseStyle=n,ln.registerId(t)}generateAndInjectStyles(e,t,n){let r=this.baseStyle?this.baseStyle.generateAndInjectStyles(e,t,n):``;{let i=``;for(let r=0;r<this.rules.length;r++){let a=this.rules[r];if(typeof a==`string`)i+=a;else if(a)if(_n(a)){let r=a(e);typeof r==`string`?i+=r:r!=null&&!1!==r&&(i+=Ut(Sn(r,e,t,n)))}else i+=Ut(Sn(a,e,t,n))}if(i){this.dynamicNameCache||=new Map;let e=n.hash?n.hash+i:i,a=this.dynamicNameCache.get(e);if(!a){if(a=_t(yt(yt(this.baseHash,n.hash),i)>>>0),this.dynamicNameCache.size>=200){let e=this.dynamicNameCache.keys().next().value;e!==void 0&&this.dynamicNameCache.delete(e)}this.dynamicNameCache.set(e,a)}if(!t.hasNameForId(this.componentId,a)){let e=n(i,`.`+a,void 0,this.componentId);t.insertRules(this.componentId,a,e)}r=Ht(r,a)}}return r}},Tn=/&/g;function En(e,t){let n=0;for(;--t>=0&&e.charCodeAt(t)===92;)n++;return!(1&~n)}function Dn(e){let t=e.length,n=``,r=0,i=0,a=0,o=!1,s=!1;for(let c=0;c<t;c++){let l=e.charCodeAt(c);if(a!==0||o||l!==pn||e.charCodeAt(c+1)!==42)if(o)l===42&&e.charCodeAt(c+1)===pn&&(o=!1,c++);else if(l!==34&&l!==39||En(e,c)){if(a===0)if(l===123)i++;else if(l===125){if(i--,i<0){s=!0;let n=c+1;for(;n<t;){let t=e.charCodeAt(n);if(t===59||t===10)break;n++}n<t&&e.charCodeAt(n)===59&&n++,i=0,c=n-1,r=n;continue}i===0&&(n+=e.substring(r,c+1),r=c+1)}else l===59&&i===0&&(n+=e.substring(r,c+1),r=c+1)}else a===0?a=l:a===l&&(a=0);else o=!0,c++}return s||i!==0||a!==0?(r<t&&i===0&&a===0&&(n+=e.substring(r)),n):e}function On(e,t){let n=t+` `,r=`,`+n;for(let i=0;i<e.length;i++){let a=e[i];if(a.type===`rule`){a.value=(n+a.value).replaceAll(`,`,r);let e=a.props,t=[];for(let r=0;r<e.length;r++)t[r]=n+e[r];a.props=t}Array.isArray(a.children)&&a.type!==`@keyframes`&&On(a.children,t)}return e}function kn({options:e=ut,plugins:t=lt}=ut){let n,r,i,a=(e,t,i)=>i.startsWith(r)&&i.endsWith(r)&&i.replaceAll(r,``).length>0?`.${n}`:e,o=t.slice();o.push(e=>{e.type===`rule`&&e.value.includes(`&`)&&(i||=RegExp(`\\${r}\\b`,`g`),e.props[0]=e.props[0].replace(Tn,r).replace(i,a))}),e.prefix&&o.push(We),o.push(Ve);let s=[],c=He(o.concat(Ue(e=>s.push(e)))),l=(t,a=``,o=``,l=`&`)=>{n=l,r=a,i=void 0;let u=function(e){let t=e.indexOf(`//`)!==-1,n=e.indexOf(`}`)!==-1;if(!t&&!n)return e;if(!t)return Dn(e);let r=e.length,i=``,a=0,o=0,s=0,c=0,l=0,u=!1;for(;o<r;){let t=e.charCodeAt(o);if(t!==34&&t!==39||En(e,o))if(s===0)if(t===pn&&o+1<r&&e.charCodeAt(o+1)===42){for(o+=2;o+1<r&&(e.charCodeAt(o)!==42||e.charCodeAt(o+1)!==pn);)o++;o+=2}else if(t!==40)if(t!==41)if(c>0)o++;else if(t===42&&o+1<r&&e.charCodeAt(o+1)===pn)i+=e.substring(a,o),o+=2,a=o,u=!0;else if(t===pn&&o+1<r&&e.charCodeAt(o+1)===pn){for(i+=e.substring(a,o);o<r&&e.charCodeAt(o)!==10;)o++;a=o,u=!0}else t===123?l++:t===125&&l--,o++;else c>0&&c--,o++;else c++,o++;else o++;else s===0?s=t:s===t&&(s=0),o++}return u?(a<r&&(i+=e.substring(a)),l===0?i:Dn(i)):l===0?e:Dn(e)}(t),d=Pe(o||a?o+` `+a+` { `+u+` }`:u);return e.namespace&&(d=On(d,e.namespace)),s=[],Be(d,c),s},u=e,d=vt;for(let e=0;e<t.length;e++)t[e].name||nt(15),d=yt(d,t[e].name);return u!=null&&u.namespace&&(d=yt(d,u.namespace)),u!=null&&u.prefix&&(d=yt(d,`p`)),l.hash=d===vt?``:d.toString(),l}var An=new ln,jn=kn(),Mn=M.createContext({shouldForwardProp:void 0,styleSheet:An,stylis:jn,stylisPlugins:void 0});Mn.Consumer;function Nn(){return M.useContext(Mn)}var Pn=M.createContext(void 0);Pn.Consumer;var Fn=Object.prototype.hasOwnProperty,In={};function Ln(e,t){let n=typeof e==`string`?mt(e):`sc`;In[n]=(In[n]||0)+1;let r=n+`-`+xt(Ye+n+In[n]);return t?t+`-`+r:r}function Rn(e,t,n){let r=Vt(e),i=e,a=!Ct(e),{attrs:o=lt,componentId:s=Ln(t.displayName,t.parentComponentId),displayName:c=wt(e)}=t,l=t.displayName&&t.componentId?mt(t.displayName)+`-`+t.componentId:t.componentId||s,u=r&&i.attrs?i.attrs.concat(o).filter(Boolean):o,{shouldForwardProp:d}=t;if(r&&i.shouldForwardProp){let e=i.shouldForwardProp;if(t.shouldForwardProp){let n=t.shouldForwardProp;d=(t,r)=>e(t,r)&&n(t,r)}else d=e}let f=new wn(n,l,r?i.componentStyle:void 0);function p(e,t){return function(e,t,n){let{attrs:r,componentStyle:i,defaultProps:a,foldedComponentIds:o,styledComponentId:s,target:c}=e,l=M.useContext(Pn),u=Nn(),d=e.shouldForwardProp||u.shouldForwardProp,f=dt(t,l,a)||ut,p,m;{let e=M.useRef(null),n=e.current;if(n!==null&&n[1]===f&&n[2]===u.styleSheet&&n[3]===u.stylis&&n[7]===i&&function(e,t,n){let r=e,i=t,a=0;for(let e in i)if(Fn.call(i,e)&&(a++,r[e]!==i[e]))return!1;return a===n}(n[0],t,n[4]))p=n[5],m=n[6];else{p=function(e,t,n){let r=Object.assign(Object.assign({},t),{className:void 0,theme:n}),i=e.length>1;for(let n=0;n<e.length;n++){let a=e[n],o=zt(a)?a(i?Object.assign({},r):r):a;for(let e in o)e===`className`?r.className=Ht(r.className,o[e]):e===`style`?r.style=Object.assign(Object.assign({},r.style),o[e]):e in t&&t[e]===void 0||(r[e]=o[e])}return`className`in t&&typeof t.className==`string`&&(r.className=Ht(r.className,t.className)),r}(r,t,f),m=function(e,t,n,r){return e.generateAndInjectStyles(t,n,r)}(i,p,u.styleSheet,u.stylis);let n=0;for(let e in t)Fn.call(t,e)&&n++;e.current=[t,f,u.styleSheet,u.stylis,n,p,m,i]}}let h=p.as||c,g=function(e,t,n,r){let i={};for(let a in e)e[a]===void 0||a[0]===`$`||a===`as`||a===`theme`&&e.theme===n||(a===`forwardedAs`?i.as=e.forwardedAs:r&&!r(a,t)||(i[a]=e[a]));return i}(p,h,f,d),_=Ht(o,s);return m&&(_+=` `+m),p.className&&(_+=` `+p.className),g[Ct(h)&&h.includes(`-`)?`class`:`className`]=_,n&&(g.ref=n),(0,M.createElement)(h,g)}(m,e,t)}p.displayName=c;let m=M.forwardRef(p);return m.attrs=u,m.componentStyle=f,m.displayName=c,m.shouldForwardProp=d,m.foldedComponentIds=r?Ht(i.foldedComponentIds,i.styledComponentId):``,m.styledComponentId=l,m.target=r?i.target:e,Object.defineProperty(m,"defaultProps",{get(){return this._foldedDefaultProps},set(e){this._foldedDefaultProps=r?function(e,...t){for(let n of t)Gt(e,n,!0);return e}({},i.defaultProps,e):e}}),Kt(m,()=>`.${m.styledComponentId}`),a&&Rt(m,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),m}var zn=new Set(`a.abbr.address.area.article.aside.audio.b.bdi.bdo.blockquote.body.button.br.canvas.caption.cite.code.col.colgroup.data.datalist.dd.del.details.dfn.dialog.div.dl.dt.em.embed.fieldset.figcaption.figure.footer.form.h1.h2.h3.h4.h5.h6.header.hgroup.hr.html.i.iframe.img.input.ins.kbd.label.legend.li.main.map.mark.menu.meter.nav.object.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.slot.small.span.strong.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.u.ul.var.video.wbr.circle.clipPath.defs.ellipse.feBlend.feColorMatrix.feComponentTransfer.feComposite.feConvolveMatrix.feDiffuseLighting.feDisplacementMap.feDistantLight.feDropShadow.feFlood.feFuncA.feFuncB.feFuncG.feFuncR.feGaussianBlur.feImage.feMerge.feMergeNode.feMorphology.feOffset.fePointLight.feSpecularLighting.feSpotLight.feTile.feTurbulence.filter.foreignObject.g.image.line.linearGradient.marker.mask.path.pattern.polygon.polyline.radialGradient.rect.stop.svg.switch.symbol.text.textPath.tspan.use`.split(`.`));function Bn(e,t){let n=[e[0]];for(let r=0,i=t.length;r<i;r+=1)n.push(t[r],e[r+1]);return n}var Vn=e=>(un.add(e),e);function Hn(e,...t){if(zt(e)||Wt(e))return Vn(Sn(Bn(lt,[e,...t])));let n=e;return t.length===0&&n.length===1&&typeof n[0]==`string`?Sn(n):Vn(Sn(Bn(n,t)))}function Un(e,t,n=ut){if(!t)throw nt(1,t);let r=(r,...i)=>e(t,n,Hn(r,...i));return r.attrs=r=>Un(e,t,Object.assign(Object.assign({},n),{attrs:Array.prototype.concat(n.attrs,r).filter(Boolean)})),r.withConfig=r=>Un(e,t,Object.assign(Object.assign({},n),r)),r}var Wn=e=>Un(Rn,e),N=Wn;zn.forEach(e=>{N[e]=Wn(e)});var Gn=class{constructor(e,t){this.instanceRules=new Map,this.rules=e,this.componentId=t,this.isStatic=function(e){for(let t=0;t<e.length;t+=1){let n=e[t];if(zt(n)&&!Vt(n))return!1}return!0}(e),ln.registerId(this.componentId)}removeStyles(e,t){this.instanceRules.delete(e),this.rebuildGroup(t)}renderStyles(e,t,n,r){let i=this.componentId;if(this.isStatic){if(n.hasNameForId(i,i+e))this.instanceRules.has(e)||this.computeRules(e,t,n,r);else{let a=this.computeRules(e,t,n,r);n.insertRules(i,a.name,a.rules)}return}let a=this.instanceRules.get(e);if(this.computeRules(e,t,n,r),!n.server&&a){let t=a.rules,n=this.instanceRules.get(e).rules;if(t.length===n.length){let e=!0;for(let r=0;r<t.length;r++)if(t[r]!==n[r]){e=!1;break}if(e)return}}this.rebuildGroup(n)}computeRules(e,t,n,r){let i=Ut(Sn(this.rules,t,n,r)),a={name:this.componentId+e,rules:r(i,``)};return this.instanceRules.set(e,a),a}rebuildGroup(e){let t=this.componentId;e.clearRules(t);for(let n of this.instanceRules.values())e.insertRules(t,n.name,n.rules)}};function Kn(e,...t){let n=Hn(e,...t),r=`sc-global-${xt(JSON.stringify(n))}`,i=new Gn(n,r),a=e=>{let t=Nn(),n=M.useContext(Pn),a;{let e=M.useRef(null);e.current===null&&(e.current=t.styleSheet.allocateGSInstance(r)),a=e.current}t.styleSheet.server&&o(a,e,t.styleSheet,n,t.stylis);{let s=i.isStatic?[a,t.styleSheet,i]:[a,e,t.styleSheet,n,t.stylis,i],c=M.useRef(i);M.useLayoutEffect(()=>{t.styleSheet.server||(c.current!==i&&(t.styleSheet.clearRules(r),c.current=i),o(a,e,t.styleSheet,n,t.stylis))},s),M.useLayoutEffect(()=>()=>{t.styleSheet.server||i.removeStyles(a,t.styleSheet)},[a,t.styleSheet,i])}return t.styleSheet.server&&i.instanceRules.delete(a),null};function o(e,t,n,r,o){if(i.isStatic)i.renderStyles(e,tt,n,o);else{let s=Object.assign(Object.assign({},t),{theme:dt(t,r,a.defaultProps)});i.renderStyles(e,s,n,o)}}return M.memo(a)}`${Ke}`,`${Ke}`,`${Ke}`;var qn=N.main`
  min-height: 100vh;
  overflow-x: hidden;
  background: #eef3f8;
  color: #102033;
`,Jn=N.div`
  width: min(1180px, calc(100% - 32px));
  margin: 0 auto;
  padding: 32px 0;

  @media (max-width: 820px) {
    width: min(100% - 20px, 1180px);
    padding: 18px 0;
  }

  @media (max-width: 460px) {
    width: min(100% - 14px, 1180px);
  }
`,Yn=N.header`
  display: grid;
  gap: 12px;
  margin-bottom: 24px;
`,Xn=N.p`
  margin: 0;
  color: #2563eb;
  font-size: 14px;
  font-weight: 800;
  text-transform: uppercase;
`,Zn=N.h1`
  margin: 0;
  color: #0f172a;
  max-width: 920px;
  font-size: 36px;
  line-height: 1.15;

  @media (max-width: 820px) {
    font-size: 28px;
  }
`,Qn=N.p`
  max-width: 760px;
  margin: 0;
  color: #475569;
  font-size: 17px;
  line-height: 1.7;

  @media (max-width: 820px) {
    font-size: 15px;
  }
`,$n=N.div`
  display: grid;
  grid-template-columns: 280px minmax(0, 1fr);
  gap: 20px;
  align-items: start;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`,er=N.aside`
  display: grid;
  gap: 16px;
  position: sticky;
  top: 16px;

  @media (max-width: 820px) {
    position: static;
  }
`,tr=N.section`
  display: grid;
  gap: 12px;
  padding: 16px;
  border: 1px solid #dbe3ec;
  border-radius: 8px;
  background: #ffffff;
`,nr=N.h2`
  margin: 0;
  color: #102033;
  font-size: 18px;
`,rr=N.p`
  margin: 0;
  color: #64748b;
  font-size: 14px;
  line-height: 1.6;
`,ir=N.section`
  display: grid;
  gap: 16px;
`,ar=N.p`
  margin: 0;
  color: #64748b;
  font-size: 14px;
  line-height: 1.6;
`,or=N.div`
  display: grid;
  gap: 12px;
  border: 1px solid #facc15;
  border-radius: 8px;
  padding: 14px;
  background: #fefce8;
`,sr=N.strong`
  display: block;
  margin-bottom: 8px;
  color: #854d0e;
  font-size: 13px;
  font-weight: 700;
  text-transform: uppercase;
`,cr=N.p`
  margin: 0;
  color: #713f12;
`,lr=N.p`
  margin: 0;
  color: #713f12;
  font-size: 13px;
  font-weight: 700;
`,ur=N.label`
  color: #713f12;
  font-size: 13px;
  font-weight: 700;
`,dr=N.textarea`
  width: 100%;
  max-width: 100%;
  min-height: 170px;
  resize: vertical;
  border: 1px solid #eab308;
  border-radius: 8px;
  padding: 12px;
  background: #fffef3;
  color: #1f2937;
  font-family:
    ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 14px;
  line-height: 1.55;
`,fr=N.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`,pr=N.button`
  min-height: 40px;
  padding: 8px 14px;
  border: 1px solid #ca8a04;
  border-radius: 8px;
  background: ${({$variant:e=`primary`})=>e===`primary`?`#ca8a04`:`#ffffff`};
  color: ${({$variant:e=`primary`})=>e===`primary`?`#ffffff`:`#854d0e`};
  cursor: pointer;
  font-weight: 700;

  @media (max-width: 460px) {
    width: 100%;
  }
`,mr=N.pre`
  min-height: 68px;
  margin: 0;
  padding: 12px;
  border: 1px solid #fde68a;
  border-radius: 8px;
  background: #ffffff;
  color: #0f172a;
  white-space: pre-wrap;
  overflow-x: auto;
  font-family:
    ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 14px;
  line-height: 1.55;

  ${({$kind:e})=>e===`error`&&Hn`
      border-color: #fca5a5;
      background: #fff1f2;
      color: #991b1b;
    `}

  ${({$kind:e})=>e===`passed`&&Hn`
      border-color: #86efac;
      background: #f0fdf4;
      color: #166534;
    `}

  ${({$kind:e})=>e===`failed`&&Hn`
      border-color: #fdba74;
      background: #fff7ed;
      color: #9a3412;
    `}
`,hr=N.ul`
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
`,gr=N.li`
  display: flex;
  gap: 8px;
  align-items: flex-start;
  padding: 10px;
  border-radius: 8px;
  background: #ffffff;
  color: #713f12;
  font-size: 14px;
  line-height: 1.45;
`,_r=o((e=>{var t=Symbol.for(`react.transitional.element`);function n(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.jsx=n,e.jsxs=n})),P=o(((e,t)=>{t.exports=_r()}))(),vr=Object.getPrototypeOf(async function(){}).constructor;function yr(e){if(typeof e==`string`)return e;try{return JSON.stringify(e)}catch{return String(e)}}function br(e){return`// Challenge: ${e}
// Write JavaScript here and click Run tests.

console.log('My answer will appear here')`}function xr(e){return`type-and-react-study:${e}`}function Sr(e,t){return`${e}

const __testResults = []
${t.map(e=>`try {
  const passed = Boolean(await (async () => {
${e.code}
  })())
  __testResults.push({ name: ${JSON.stringify(e.name)}, passed })
} catch (error) {
  __testResults.push({
    name: ${JSON.stringify(e.name)},
    passed: false,
    message: error instanceof Error ? error.message : String(error),
  })
}`).join(`
`)}
return __testResults`}function Cr(e){try{let t=window.localStorage.getItem(e);return t?JSON.parse(t):void 0}catch{return}}function wr({lessonId:e,challenge:t,starterCode:n,tests:r=[]}){let i=(0,M.useMemo)(()=>n??br(t),[t,n]),a=(0,M.useMemo)(()=>xr(e),[e]),o=Cr(a),[s,c]=(0,M.useState)(o?.sourceCode??i),[l,u]=(0,M.useState)({kind:o?.result.kind??`idle`,text:o?.result.text??`Run your code to see the output.`,tests:o?.result.tests??[]}),d=l.tests.filter(e=>e.passed).length,f=r.length>0;(0,M.useEffect)(()=>{let e={sourceCode:s,result:l};window.localStorage.setItem(a,JSON.stringify(e))},[l,s,a]);async function p(){let e=[],t={log:(...t)=>{e.push(t.map(yr).join(` `))}};try{if(!f){let n=await new vr(`console`,s)(t);n!==void 0&&e.push(`return: ${yr(n)}`),u({kind:`passed`,text:e.length>0?e.join(`
`):`Code ran with no output.`,tests:[]});return}let n=await new vr(`console`,Sr(s,r))(t),i=n.every(e=>e.passed),a=e.length>0?`Console output:\n${e.join(`
`)}\n\n`:``;u({kind:i?`passed`:`failed`,text:`${a}${i?`All tests passed.`:`Some tests failed.`}`,tests:n})}catch(e){u({kind:`error`,text:e instanceof Error?e.message:String(e),tests:[]})}}function m(){c(i),u({kind:`idle`,text:`Run your code to see the output.`,tests:[]}),window.localStorage.removeItem(a)}function h(e){c(e),u({kind:`idle`,text:`Run your updated code to check it again.`,tests:[]})}return(0,P.jsxs)(or,{children:[(0,P.jsx)(sr,{children:`Small challenge`}),(0,P.jsx)(cr,{children:t}),(0,P.jsx)(lr,{children:l.kind===`passed`?`Saved locally: solved`:l.kind===`failed`?`Saved locally: ${d}/${r.length} tests passed`:`Your code and result save locally after you run it.`}),(0,P.jsx)(ur,{htmlFor:`challenge-code`,children:`Practice field`}),(0,P.jsx)(dr,{id:`challenge-code`,value:s,onChange:e=>h(e.target.value),spellCheck:!1}),(0,P.jsxs)(fr,{children:[(0,P.jsx)(pr,{type:`button`,onClick:p,children:`Run tests`}),(0,P.jsx)(pr,{type:`button`,onClick:m,$variant:`secondary`,children:`Reset`})]}),(0,P.jsx)(mr,{$kind:l.kind,children:l.text}),f?(0,P.jsx)(hr,{"aria-label":`Challenge test results`,children:r.map(e=>{let t=l.tests.find(t=>t.name===e.name),n=l.kind===`idle`?`-`:t?.passed?`PASS`:`FAIL`;return(0,P.jsxs)(gr,{children:[(0,P.jsx)(`strong`,{children:n}),(0,P.jsxs)(`span`,{children:[e.name,t?.message?`: ${t.message}`:``]})]},e.name)})}):null]})}var Tr={plain:`#d4d4d4`,keyword:`#c586c0`,string:`#ce9178`,number:`#b5cea8`,comment:`#6a9955`,function:`#dcdcaa`,type:`#4ec9b0`},Er=N.figure`
  max-width: 100%;
  margin: 0;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #1f2a3a;
  background: #1e1e1e;
  box-shadow: 0 14px 28px rgba(15, 23, 42, 0.14);
`,Dr=N.div`
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 36px;
  padding: 0 12px;
  border-bottom: 1px solid #2d2d2d;
  background: #252526;
`,Or=N.span`
  width: 11px;
  height: 11px;
  border-radius: 999px;
  background: ${({$color:e})=>e};
`,kr=N.span`
  margin-left: 8px;
  color: #c8c8c8;
  font-size: 12px;
`,Ar=N.div`
  max-width: 100%;
  overflow-x: auto;
  background:
    linear-gradient(90deg, rgba(30, 30, 30, 1), rgba(30, 30, 30, 0)) left / 18px
      100% no-repeat,
    #1e1e1e;
`,jr=N.table`
  width: 100%;
  min-width: max-content;
  border-collapse: collapse;
  padding: 10px 0;
  color: #d4d4d4;
  font-family:
    'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace;
  font-size: 14px;
  line-height: 1.65;
`,Mr=N.td`
  width: 1%;
  padding: 0 14px 0 12px;
  user-select: none;
  color: #858585;
  text-align: right;
  vertical-align: top;
`,Nr=N.td`
  padding: 0 18px 0 0;
  white-space: pre;
  vertical-align: top;
`,Pr=N.span`
  color: ${({$kind:e})=>Tr[e]};
`,Fr=/(\/\/.*|`(?:\\.|[^`])*`|'(?:\\.|[^'])*'|"(?:\\.|[^"])*"|\b(?:const|let|var|function|return|if|else|for|of|in|while|class|new|try|catch|throw|async|await|import|export|from|type|interface|extends|true|false|null|undefined)\b|\b[A-Z][A-Za-z0-9_]*\b|\b\d+(?:\.\d+)?\b|\b[A-Za-z_$][A-Za-z0-9_$]*(?=\s*\())/g;function Ir(e){return e.startsWith(`//`)?`comment`:e.startsWith(`'`)||e.startsWith(`"`)||e.startsWith("`")?`string`:/^\d/.test(e)?`number`:/^[A-Z]/.test(e)?`type`:/^[A-Za-z_$]/.test(e)&&!Lr(e)?`function`:`keyword`}function Lr(e){return`const.let.var.function.return.if.else.for.of.in.while.class.new.try.catch.throw.async.await.import.export.from.type.interface.extends.true.false.null.undefined`.split(`.`).includes(e)}function Rr(e){let t=[],n=0;for(let r of e.matchAll(Fr)){let i=r.index??0;i>n&&t.push({kind:`plain`,text:e.slice(n,i)}),t.push({kind:Ir(r[0]),text:r[0]}),n=i+r[0].length}return n<e.length&&t.push({kind:`plain`,text:e.slice(n)}),t.length>0?t:[{kind:`plain`,text:``}]}function zr({code:e}){let t=e.split(`
`);return(0,P.jsxs)(Er,{children:[(0,P.jsxs)(Dr,{children:[(0,P.jsx)(Or,{$color:`#ff5f56`}),(0,P.jsx)(Or,{$color:`#ffbd2e`}),(0,P.jsx)(Or,{$color:`#27c93f`}),(0,P.jsx)(kr,{children:`example.tsx`})]}),(0,P.jsx)(Ar,{children:(0,P.jsx)(jr,{"aria-label":`Code example`,children:(0,P.jsx)(`tbody`,{children:t.map((e,t)=>(0,P.jsxs)(`tr`,{children:[(0,P.jsx)(Mr,{children:t+1}),(0,P.jsx)(Nr,{children:(0,P.jsx)(`code`,{children:Rr(e).map((e,t)=>(0,P.jsx)(Pr,{$kind:e.kind,children:e.text},`${e.text}-${t}`))})})]},`${e}-${t}`))})})})]})}var Br=N.div`
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  padding: 14px;
  background: #f8fafc;
`,Vr=N.strong`
  display: block;
  margin-bottom: 8px;
  color: #475569;
  font-size: 13px;
  font-weight: 700;
  text-transform: uppercase;
`,Hr=N.pre`
  margin: 0;
  color: #0f172a;
  white-space: pre-wrap;
  font-family:
    ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 14px;
  line-height: 1.6;
`;function Ur({output:e}){return(0,P.jsxs)(Br,{children:[(0,P.jsx)(Vr,{children:`Output`}),(0,P.jsx)(Hr,{children:e})]})}var Wr=N.article`
  display: grid;
  gap: 18px;
  padding: 22px;
  border: 1px solid #dbe3ec;
  border-radius: 8px;
  background: #ffffff;

  @media (max-width: 820px) {
    padding: 16px;
  }
`,Gr=N.h2`
  margin: 0;
  color: #102033;
  font-size: 26px;
  line-height: 1.2;
`,Kr=N.p`
  margin: 0;
  color: #405166;
  font-size: 16px;
  line-height: 1.7;
`,qr=N.strong`
  margin: 2px 0 -8px;
  color: #64748b;
  font-size: 13px;
  font-weight: 700;
  text-transform: uppercase;
`;function Jr({lesson:e}){return(0,P.jsxs)(Wr,{children:[(0,P.jsx)(Gr,{children:e.title}),(0,P.jsx)(Kr,{children:e.explanation}),(0,P.jsx)(qr,{children:`Code example`}),(0,P.jsx)(zr,{code:e.code}),(0,P.jsx)(Ur,{output:e.output}),(0,P.jsx)(wr,{lessonId:e.id,challenge:e.challenge,starterCode:e.challengeStarter,tests:e.challengeTests},e.id)]})}var Yr=N.nav`
  display: grid;
  gap: 10px;
`,Xr=N.details`
  border: 1px solid #dbe3ec;
  border-radius: 8px;
  background: #ffffff;
`,Zr=N.summary`
  display: grid;
  gap: 4px;
  padding: 10px 12px;
  color: #102033;
  cursor: pointer;
  font-size: 14px;
  font-weight: 800;

  small {
    color: #64748b;
    font-size: 12px;
    font-weight: 500;
    line-height: 1.4;
  }
`,Qr=N.ol`
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0 10px 10px;
  list-style: none;
`,$r=N.button`
  width: 100%;
  padding: 10px 12px;
  border: 1px solid ${({$isActive:e})=>e?`#2563eb`:`#dbe3ec`};
  border-radius: 8px;
  background: ${({$isActive:e})=>e?`#eff6ff`:`#ffffff`};
  color: ${({$isActive:e})=>e?`#1d4ed8`:`#334155`};
  cursor: pointer;
  font: inherit;
  font-size: 14px;
  font-weight: ${({$isActive:e})=>e?700:400};
  text-align: left;
`;function ei({lessons:e,lessonGroups:t,selectedLessonId:n,onSelectLesson:r}){let i=new Map(e.map(e=>[e.id,e])),a=new Set(t.flatMap(e=>e.lessonIds)),o=e.filter(e=>!a.has(e.id));return(0,P.jsxs)(Yr,{"aria-label":`Lessons`,children:[t.map(e=>{let t=e.lessonIds.map(e=>i.get(e)).filter(e=>!!e),a=e.lessonIds.includes(n);return t.length===0?null:(0,P.jsxs)(Xr,{open:a,children:[(0,P.jsxs)(Zr,{children:[(0,P.jsx)(`span`,{children:e.title}),(0,P.jsx)(`small`,{children:e.description})]}),(0,P.jsx)(Qr,{children:t.map((e,t)=>{let i=e.id===n;return(0,P.jsx)(`li`,{children:(0,P.jsxs)($r,{type:`button`,onClick:()=>r(e.id),$isActive:i,children:[t+1,`. `,e.title]})},e.id)})})]},e.title)}),o.length>0?(0,P.jsxs)(Xr,{open:!0,children:[(0,P.jsxs)(Zr,{children:[(0,P.jsx)(`span`,{children:`Other topics`}),(0,P.jsx)(`small`,{children:`Additional lessons in this section.`})]}),(0,P.jsx)(Qr,{children:o.map((e,t)=>(0,P.jsx)(`li`,{children:(0,P.jsxs)($r,{type:`button`,onClick:()=>r(e.id),$isActive:e.id===n,children:[t+1,`. `,e.title]})},e.id))})]}):null]})}var ti=N.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`,ni=N.button`
  padding: 10px 14px;
  border: 1px solid ${({$isActive:e})=>e?`#0f172a`:`#cbd5e1`};
  border-radius: 8px;
  background: ${({$isActive:e})=>e?`#0f172a`:`#ffffff`};
  color: ${({$isActive:e})=>e?`#ffffff`:`#334155`};
  cursor: pointer;
  font: inherit;
  font-size: 14px;

  @media (max-width: 460px) {
    width: 100%;
  }
`;function ri({sections:e,selectedSectionId:t,onSelectSection:n}){return(0,P.jsx)(ti,{"aria-label":`Lesson sections`,children:e.map(e=>{let r=e.id===t;return(0,P.jsx)(ni,{type:`button`,onClick:()=>n(e.id),$isActive:r,children:e.title},e.id)})})}var ii=[{id:`javascript`,title:`JavaScript`,description:`Small language patterns you will use before React ever appears.`,lessonGroups:[{title:`LEVEL 1 - PROGRAMMING FOUNDATIONS`,description:`Variables, operators, comparisons, conditionals, loops, strings, conversion, and returns.`,lessonIds:[`js-variables`,`js-operators`,`js-comparisons`,`js-truthy-falsy`,`js-conditionals`,`js-loops`,`js-strings`,`js-template-literals`,`js-type-conversion`,`js-return-values`]},{title:`LEVEL 2 - FUNCTIONS`,description:`All the common ways functions are written and used.`,lessonIds:[`js-functions`,`js-function-declarations`,`js-function-expressions`,`js-arrow-functions`,`js-default-parameters`,`js-rest-parameters`,`js-implicit-return`,`js-function-scope`,`js-higher-order-functions`,`js-recursion`]},{title:`LEVEL 3 - OBJECTS`,description:`Objects, methods, and factories for modelling data.`,lessonIds:[`js-objects`,`js-object-methods`,`js-factory-functions`,`js-object-destructuring`,`js-object-spread`,`js-optional-chaining`]},{title:`LEVEL 4 - ARRAYS`,description:`Lists, indexes, adding/removing items, copying, and array methods.`,lessonIds:[`js-arrays`,`js-array-access`,`js-array-add-remove`,`js-array-spread`,`js-array-destructuring`,`js-array-methods`,`js-find-some-every`]},{title:`LEVEL 5 - JAVASCRIPT DEEP DIVE`,description:`Closures, callbacks, classes, this, errors, modules, and built-in structures.`,lessonIds:[`js-closures`,`js-callbacks`,`js-modules`,`js-try-catch`,`js-classes`,`js-this`,`js-set-map`,`js-json`,`js-date`]},{title:`LEVEL 6 - ASYNCHRONOUS JAVASCRIPT`,description:`Promises, async/await, timers, fetch, and async error handling.`,lessonIds:[`js-promises`,`js-async-await`,`js-settimeout`,`js-fetch`,`js-promise-all`,`js-async-error-handling`]},{title:`LEVEL 7 - DOM`,description:`Selecting elements, events, forms, classes, attributes, and rendering lists.`,lessonIds:[`js-dom-query-selector`,`js-dom-text-content`,`js-dom-events`,`js-dom-input-values`,`js-dom-classlist`,`js-dom-create-elements`,`js-dom-render-list`,`js-dom-event-delegation`]}]},{id:`typescript`,title:`TypeScript`,description:`How TypeScript describes values, function inputs, and reusable shapes.`,lessonGroups:[{title:`LEVEL 8 - TYPESCRIPT: BASIC TYPES`,description:`Primitive values, inference, literals, and unions.`,lessonIds:[`ts-primitives`,`ts-type-inference`,`ts-literal-types`,`ts-type-narrowing`,`ts-unions`,`ts-null-undefined`,`ts-type-assertions`,`ts-any-unknown-never`,`ts-tuples`]},{title:`LEVEL 8 - TYPESCRIPT: OBJECT SHAPES`,description:`Aliases, interfaces, optional properties, and arrays of objects.`,lessonIds:[`ts-type-aliases`,`ts-interfaces`,`ts-optional-properties`,`ts-arrays-of-objects`,`ts-typed-objects`,`ts-readonly`,`ts-index-signatures`,`ts-intersection-types`,`ts-record-type`,`ts-pick-omit`]},{title:`LEVEL 8 - TYPESCRIPT: FUNCTIONS AND ADVANCED TYPES`,description:`Typed functions, return values, arrays, generics, and utility types.`,lessonIds:[`ts-function-parameters`,`ts-return-types`,`ts-function-types`,`ts-callback-types`,`ts-function-overloads`,`ts-typed-arrays`,`ts-generics`,`ts-generic-constraints`,`ts-keyof`,`ts-utility-types`,`ts-discriminated-unions`,`ts-type-guards`,`ts-promises`]},{title:`LEVEL 8 - TYPESCRIPT: CLASSES AND MODULES`,description:`Classes, modifiers, implements, imports, exports, and type-only imports.`,lessonIds:[`ts-classes`,`ts-access-modifiers`,`ts-implements`,`ts-modules`,`ts-import-type`]},{title:`LEVEL 8 - TYPESCRIPT: TYPE TOOLS AND OPERATORS`,description:`typeof, as const, satisfies, mapped types, conditional types, infer, and template literal types.`,lessonIds:[`ts-typeof-operator`,`ts-as-const`,`ts-satisfies`,`ts-template-literal-types`,`ts-mapped-types`,`ts-conditional-types`,`ts-infer`]},{title:`LEVEL 8 - TYPESCRIPT: REAL APP DATA`,description:`API responses, async functions, error states, forms, storage, and configuration objects.`,lessonIds:[`ts-api-response-types`,`ts-async-functions`,`ts-error-state-types`,`ts-form-types`,`ts-local-storage-types`,`ts-config-types`]}]},{id:`react`,title:`React`,description:`React concepts before adding deeper TypeScript patterns.`,lessonGroups:[{title:`LEVEL 9 - REACT: COMPONENT BASICS`,description:`Props, children, composition, and typed component contracts.`,lessonIds:[`react-props`,`react-children`,`react-composition`]},{title:`LEVEL 9 - REACT: STATE AND EVENTS`,description:`Changing values, input control, handlers, and shared state.`,lessonIds:[`react-usestate`,`react-derived-state`,`react-controlled-inputs`,`react-form-validation`,`react-event-handlers`,`react-lifting-state`,`react-useref`,`react-usereducer`,`react-context`]},{title:`LEVEL 9 - REACT: RENDERING AND PERFORMANCE`,description:`Lists, filters, conditional UI, effects, hooks, memoization, and async UI.`,lessonIds:[`react-rendering-lists`,`react-filtering-lists`,`react-conditional-rendering`,`react-useeffect`,`react-custom-hooks`,`react-usememo`,`react-usecallback`,`react-memo`,`react-loading-error-empty`]}]},{id:`reactTypescript`,title:`React + TypeScript`,description:`Typed React props, events, hooks, reducers, context, and reusable component APIs.`,lessonGroups:[{title:`LEVEL 10 - REACT + TYPESCRIPT: TYPED COMPONENTS`,description:`Props, children, optional props, unions, and component composition with TypeScript.`,lessonIds:[`rts-typed-props`,`rts-children-reactnode`,`rts-optional-props`,`rts-union-props`,`rts-component-composition`]},{title:`LEVEL 10 - REACT + TYPESCRIPT: TYPED STATE AND EVENTS`,description:`useState, form events, click events, refs, and reducers with explicit types.`,lessonIds:[`rts-usestate-types`,`rts-change-events`,`rts-click-events`,`rts-useref-dom`,`rts-usereducer-actions`]},{title:`LEVEL 10 - REACT + TYPESCRIPT: TYPED APP PATTERNS`,description:`Context, custom hooks, async data, lists, and generic reusable components.`,lessonIds:[`rts-context-types`,`rts-custom-hook-types`,`rts-async-data-types`,`rts-typed-list-rendering`,`rts-generic-components`]}]},{id:`algorithms`,title:`Algorithms`,description:`Classic algorithm patterns, searches, transformations, and data structures.`,lessonGroups:[{title:`LEVEL 11 - ALGORITHMS: SIMPLE TRANSFORMATIONS`,description:`Basic string and number logic.`,lessonIds:[`algo-find-max`,`algo-reverse-string`,`algo-palindrome`,`algo-factorial`,`algo-fibonacci`]},{title:`LEVEL 11 - ALGORITHMS: LOOKUP AND COUNTING`,description:`Frequency maps, duplicates, and pair searching.`,lessonIds:[`algo-linear-search`,`algo-binary-search`,`algo-two-sum`,`algo-count-occurrences`,`algo-frequency-map`,`algo-remove-duplicates`]},{title:`LEVEL 11 - ALGORITHMS: DATA STRUCTURES AND BATCHING`,description:`Stacks, queues, flattening, merging, and chunking.`,lessonIds:[`algo-stack`,`algo-queue`,`algo-flatten-array`,`algo-merge-arrays`,`algo-sliding-window`,`algo-chunk-array`]}]},{id:`logicPatterns`,title:`Logic Patterns`,description:`Practical app logic for products, carts, forms, filters, validation, and UI state.`,lessonGroups:[{title:`LEVEL 12 - LOGIC PATTERNS: PRODUCT AND CART LOGIC`,description:`Search, sort, filter, group, totals, and cart quantity logic.`,lessonIds:[`logic-search-by-name`,`logic-sort-by-price`,`logic-filter-by-category`,`logic-group-by-category`,`logic-total-price`,`logic-cart-quantity`]},{title:`LEVEL 12 - LOGIC PATTERNS: UI STATE LOGIC`,description:`Toggle, tabs, pagination, validation, empty states, and permissions.`,lessonIds:[`logic-toggle-state`,`logic-active-tab`,`logic-pagination`,`logic-form-validation`,`logic-empty-state`,`logic-permission-check`]},{title:`LEVEL 12 - LOGIC PATTERNS: DATA SHAPING LOGIC`,description:`Normalize data, update items by id, combine filters, and calculate summaries.`,lessonIds:[`logic-normalize-by-id`,`logic-update-by-id`,`logic-combine-filters`,`logic-summary-counts`]}]}],ai={"js-variables":{challengeStarter:`// Create these two variables.
const city = ''
let temperature = 0

// Change temperature once, then run the tests.`,challengeTests:[{name:`city is a non-empty string`,code:`return typeof city === 'string' && city.length > 0`},{name:`temperature is a number`,code:`return typeof temperature === 'number'`},{name:`temperature was changed away from 0`,code:`return temperature !== 0`}]},"js-functions":{challengeStarter:`function sayGoodbye(name) {
  // Return a goodbye message that includes the name.
}`,challengeTests:[{name:`sayGoodbye is a function`,code:`return typeof sayGoodbye === 'function'`},{name:`works with Ana`,code:`return sayGoodbye('Ana') === 'Goodbye, Ana'`},{name:`works with Luis`,code:`return sayGoodbye('Luis') === 'Goodbye, Luis'`}]},"js-function-declarations":{challengeStarter:`function double(number) {
  // Return number multiplied by 2.
}`,challengeTests:[{name:`double is a function`,code:`return typeof double === 'function'`},{name:`doubles 4`,code:`return double(4) === 8`},{name:`doubles 10`,code:`return double(10) === 20`}]},"js-function-expressions":{challengeStarter:`const triple = function (number) {
  // Return number multiplied by 3.
}`,challengeTests:[{name:`triple is a function`,code:`return typeof triple === 'function'`},{name:`triples 3`,code:`return triple(3) === 9`},{name:`triples 7`,code:`return triple(7) === 21`}]},"js-arrow-functions":{challengeStarter:`const square = (number) => {
  // Return number multiplied by itself.
}`,challengeTests:[{name:`square is a function`,code:`return typeof square === 'function'`},{name:`squares 5`,code:`return square(5) === 25`},{name:`squares 9`,code:`return square(9) === 81`}]},"js-default-parameters":{challengeStarter:`function greetUser(name = 'friend') {
  // Return "Hello, " plus the name.
}`,challengeTests:[{name:`uses provided name`,code:`return greetUser('Ana') === 'Hello, Ana'`},{name:`uses default name`,code:`return greetUser() === 'Hello, friend'`}]},"js-rest-parameters":{challengeStarter:`function sumAll(...numbers) {
  // Return the total of all numbers.
}`,challengeTests:[{name:`adds three numbers`,code:`return sumAll(1, 2, 3) === 6`},{name:`adds five numbers`,code:`return sumAll(1, 2, 3, 4, 5) === 15`}]},"js-implicit-return":{challengeStarter:`const addOne = (number) =>
  // Return number plus 1 without using a block.
  undefined`,challengeTests:[{name:`adds one to 4`,code:`return addOne(4) === 5`},{name:`adds one to 10`,code:`return addOne(10) === 11`}]},"js-function-scope":{challengeStarter:`function createMessage(name) {
  const greeting = 'Hello'
  // Return greeting and name together.
}`,challengeTests:[{name:`uses variable inside the function`,code:`return createMessage('Ana') === 'Hello Ana'`},{name:`works with another name`,code:`return createMessage('Ben') === 'Hello Ben'`}]},"js-return-values":{challengeStarter:`function multiply(a, b) {
  // Return a multiplied by b.
}`,challengeTests:[{name:`multiplies positive numbers`,code:`return multiply(3, 4) === 12`},{name:`multiplies by zero`,code:`return multiply(9, 0) === 0`},{name:`multiplies negative numbers`,code:`return multiply(-2, 5) === -10`}]},"js-arrays":{challengeStarter:`const foods = []

// Add at least three foods. The second food should be 'pizza'.`,challengeTests:[{name:`foods is an array`,code:`return Array.isArray(foods)`},{name:`has at least three foods`,code:`return foods.length >= 3`},{name:`second food is pizza`,code:`return foods[1] === 'pizza'`}]},"js-array-access":{challengeStarter:`const scores = [10, 20, 30]

// Store the first score and last score in variables.
const firstScore = undefined
const lastScore = undefined`,challengeTests:[{name:`firstScore is 10`,code:`return firstScore === 10`},{name:`lastScore is 30`,code:`return lastScore === 30`}]},"js-array-add-remove":{challengeStarter:`const names = ['Ana', 'Ben']

// Add 'Cara' to the end and remove the first name.
`,challengeTests:[{name:`Cara was added`,code:`return names.includes('Cara')`},{name:`Ana was removed`,code:`return !names.includes('Ana')`},{name:`Ben is still there`,code:`return names.includes('Ben')`}]},"js-array-spread":{challengeStarter:`const oldNumbers = [1, 2]

// Create a new array with 3 added at the end.
const newNumbers = []`,challengeTests:[{name:`newNumbers is [1, 2, 3]`,code:`return JSON.stringify(newNumbers) === JSON.stringify([1, 2, 3])`},{name:`oldNumbers stayed unchanged`,code:`return JSON.stringify(oldNumbers) === JSON.stringify([1, 2])`}]},"js-array-destructuring":{challengeStarter:`const colors = ['red', 'green', 'blue']

// Use destructuring to create firstColor and secondColor.
const firstColor = undefined
const secondColor = undefined`,challengeTests:[{name:`firstColor is red`,code:`return firstColor === 'red'`},{name:`secondColor is green`,code:`return secondColor === 'green'`}]},"js-objects":{challengeStarter:`const movie = {
  // Add title and year.
}`,challengeTests:[{name:`movie has a title string`,code:`return typeof movie.title === 'string' && movie.title.length > 0`},{name:`movie has a year number`,code:`return typeof movie.year === 'number'`}]},"js-object-methods":{challengeStarter:`const calculator = {
  add(a, b) {
    return a + b
  },
  // Add subtract here.
}`,challengeTests:[{name:`subtract is a function`,code:`return typeof calculator.subtract === 'function'`},{name:`subtracts smaller from larger`,code:`return calculator.subtract(10, 4) === 6`},{name:`subtracts larger from smaller`,code:`return calculator.subtract(4, 10) === -6`}]},"js-factory-functions":{challengeStarter:`function createProduct(name, price) {
  // Return an object with name and price.
}`,challengeTests:[{name:`creates keyboard product`,code:`return JSON.stringify(createProduct('Keyboard', 99)) === JSON.stringify({ name: 'Keyboard', price: 99 })`},{name:`creates mouse product`,code:`return JSON.stringify(createProduct('Mouse', 25)) === JSON.stringify({ name: 'Mouse', price: 25 })`}]},"js-closures":{challengeStarter:`function createCounter() {
  // Start count at 10.
  // Return a function that increases and returns count.
}`,challengeTests:[{name:`first call returns 11`,code:`const next = createCounter(); return next() === 11`},{name:`second call returns 12`,code:`const next = createCounter(); next(); return next() === 12`},{name:`separate counters do not share state`,code:`const a = createCounter(); const b = createCounter(); a(); return b() === 11`}]},"js-callbacks":{challengeStarter:`function runThreeTimes(callback) {
  // Call callback three times.
}`,challengeTests:[{name:`calls callback three times`,code:`let count = 0; runThreeTimes(() => count = count + 1); return count === 3`},{name:`does not require a return value`,code:`let text = ''; runThreeTimes(() => text += 'x'); return text === 'xxx'`}]},"js-array-methods":{challengeStarter:`const numbers = [3, 1, 4, 2]

// Use filter to keep only numbers less than 3.
const lessThanThree = []`,challengeTests:[{name:`lessThanThree is [1, 2]`,code:`return JSON.stringify(lessThanThree) === JSON.stringify([1, 2])`},{name:`original numbers stayed the same`,code:`return JSON.stringify(numbers) === JSON.stringify([3, 1, 4, 2])`}]},"ts-primitives":{challengeStarter:`// In the real TypeScript file, add type annotations too.
const userName = ''
const userAge = 0
const isStudent = false`,challengeTests:[{name:`userName is a non-empty string`,code:`return typeof userName === 'string' && userName.length > 0`},{name:`userAge is a number above 0`,code:`return typeof userAge === 'number' && userAge > 0`},{name:`isStudent is a boolean`,code:`return typeof isStudent === 'boolean'`}]},"ts-type-aliases":{challengeStarter:`// In TypeScript, also create: type User = { name: string; email: string }
const user = {
  name: '',
  email: '',
}`,challengeTests:[{name:`user has a name`,code:`return typeof user.name === 'string' && user.name.length > 0`},{name:`user has an email`,code:`return typeof user.email === 'string' && user.email.includes('@')`}]},"ts-interfaces":{challengeStarter:`// In TypeScript, also create: interface Pet { name: string; age: number }
const pet = {
  name: '',
  age: 0,
}`,challengeTests:[{name:`pet has a name`,code:`return typeof pet.name === 'string' && pet.name.length > 0`},{name:`pet has an age`,code:`return typeof pet.age === 'number' && pet.age > 0`}]},"ts-optional-properties":{challengeStarter:`// In TypeScript, imageUrl would be optional with imageUrl?: string.
const profile = {
  username: 'code_student',
  imageUrl: '',
}`,challengeTests:[{name:`profile has username`,code:`return typeof profile.username === 'string' && profile.username.length > 0`},{name:`imageUrl exists as a string`,code:`return typeof profile.imageUrl === 'string'`}]},"ts-unions":{challengeStarter:`// In TypeScript, create: type Size = 'small' | 'medium' | 'large'
const size = ''`,challengeTests:[{name:`size is one valid option`,code:`return ['small', 'medium', 'large'].includes(size)`}]},"ts-function-parameters":{challengeStarter:`function getFullName(firstName, lastName) {
  // Return the two names with a space between them.
}`,challengeTests:[{name:`combines Ada Lovelace`,code:`return getFullName('Ada', 'Lovelace') === 'Ada Lovelace'`},{name:`combines Grace Hopper`,code:`return getFullName('Grace', 'Hopper') === 'Grace Hopper'`}]},"ts-return-types":{challengeStarter:`function getInitials(firstName, lastName) {
  // Return the first letter of each name.
}`,challengeTests:[{name:`gets AL`,code:`return getInitials('Ada', 'Lovelace') === 'AL'`},{name:`gets GH`,code:`return getInitials('Grace', 'Hopper') === 'GH'`}]},"ts-generics":{challengeStarter:`function getLastItem(items) {
  // Return the last item in the array.
}`,challengeTests:[{name:`gets last string`,code:`return getLastItem(['Ana', 'Ben', 'Cara']) === 'Cara'`},{name:`gets last number`,code:`return getLastItem([10, 20, 30]) === 30`}]},"ts-typed-arrays":{challengeStarter:`// In TypeScript, this would be typed as boolean[].
const answers = []`,challengeTests:[{name:`answers is an array`,code:`return Array.isArray(answers)`},{name:`answers only contains booleans`,code:`return answers.length > 0 && answers.every((answer) => typeof answer === 'boolean')`}]},"ts-typed-objects":{challengeStarter:`const item = {
  id: 1,
  name: 'Mouse',
  quantity: 2,
  // Add price.
}`,challengeTests:[{name:`item has a price number`,code:`return typeof item.price === 'number' && item.price > 0`},{name:`item still has quantity`,code:`return item.quantity === 2`}]},"react-props":{challengeStarter:`function Greeting(props) {
  // Return a string that uses props.name and props.language.
}`,challengeTests:[{name:`uses name and language`,code:`return Greeting({ name: 'Luis', language: 'TypeScript' }).includes('Luis') && Greeting({ name: 'Luis', language: 'TypeScript' }).includes('TypeScript')`}]},"react-children":{challengeStarter:`function Card(children) {
  // Return the children wrapped in a simple string.
}`,challengeTests:[{name:`returns the child content`,code:`return Card('Keep practicing').includes('Keep practicing')`}]},"react-usestate":{challengeStarter:`function decrease(count) {
  // Return count minus 1.
}`,challengeTests:[{name:`decreases 3 to 2`,code:`return decrease(3) === 2`},{name:`decreases 0 to -1`,code:`return decrease(0) === -1`}]},"react-derived-state":{challengeStarter:`const firstName = 'Ada'
const lastName = 'Lovelace'

// Create fullName from firstName and lastName.
const fullName = ''`,challengeTests:[{name:`fullName is Ada Lovelace`,code:`return fullName === 'Ada Lovelace'`}]},"react-controlled-inputs":{challengeStarter:`function previewName(name) {
  // Return a live preview message for the name.
}`,challengeTests:[{name:`shows typed name`,code:`return previewName('Luis').includes('Luis')`},{name:`returns a string`,code:`return typeof previewName('Ana') === 'string'`}]},"react-rendering-lists":{challengeStarter:`const products = []

// Add three product names to the array.`,challengeTests:[{name:`products is an array`,code:`return Array.isArray(products)`},{name:`has three products`,code:`return products.length === 3`},{name:`all products are strings`,code:`return products.every((product) => typeof product === 'string')`}]},"react-filtering-lists":{challengeStarter:`const products = [
  { name: 'Pen', price: 3 },
  { name: 'Desk', price: 120 },
  { name: 'Book', price: 15 },
]

// Keep only products cheaper than 50.
const cheaperThan50 = []`,challengeTests:[{name:`keeps Pen and Book`,code:`return JSON.stringify(cheaperThan50.map((product) => product.name)) === JSON.stringify(['Pen', 'Book'])`}]},"react-composition":{challengeStarter:`function Layout(title, content) {
  // Return an object with title and content.
}`,challengeTests:[{name:`returns title and content`,code:`const result = Layout('Study Notes', 'One concept at a time.'); return result.title === 'Study Notes' && result.content === 'One concept at a time.'`}]},"algo-find-max":{challengeStarter:`function findMinNumber(numbers) {
  // Return the smallest number in the array.
}`,challengeTests:[{name:`finds 2`,code:`return findMinNumber([4, 9, 2, 12, 7]) === 2`},{name:`finds negative numbers`,code:`return findMinNumber([3, -5, 10]) === -5`}]},"algo-reverse-string":{challengeStarter:`function reverseText(text) {
  // Return text reversed.
}`,challengeTests:[{name:`reverses react`,code:`return reverseText('react') === 'tcaer'`},{name:`reverses code`,code:`return reverseText('code') === 'edoc'`}]},"algo-palindrome":{challengeStarter:`function isPalindrome(text) {
  // Return true when text reads the same backward.
}`,challengeTests:[{name:`level is palindrome`,code:`return isPalindrome('level') === true`},{name:`react is not palindrome`,code:`return isPalindrome('react') === false`}]},"algo-two-sum":{challengeStarter:`function hasTwoSum(numbers, target) {
  // Return true if any two numbers add to target.
}`,challengeTests:[{name:`finds 2 + 7`,code:`return hasTwoSum([2, 7, 11], 9) === true`},{name:`returns false when no pair exists`,code:`return hasTwoSum([1, 2, 3], 10) === false`}]},"algo-count-occurrences":{challengeStarter:`function countLetters(letters) {
  // Return an object that counts each letter.
}`,challengeTests:[{name:`counts a and b`,code:`return JSON.stringify(countLetters(['a', 'b', 'a'])) === JSON.stringify({ a: 2, b: 1 })`}]},"algo-frequency-map":{challengeStarter:`function createFrequencyMap(items) {
  // Return an object that counts each item.
}`,challengeTests:[{name:`counts letters`,code:`return JSON.stringify(createFrequencyMap(['a', 'b', 'a'])) === JSON.stringify({ a: 2, b: 1 })`},{name:`counts words`,code:`return JSON.stringify(createFrequencyMap(['tea', 'tea', 'bread'])) === JSON.stringify({ tea: 2, bread: 1 })`}]},"algo-chunk-array":{challengeStarter:`function chunkArray(items, size) {
  // Return an array of smaller arrays.
}`,challengeTests:[{name:`chunks by two`,code:`return JSON.stringify(chunkArray([1, 2, 3, 4], 2)) === JSON.stringify([[1, 2], [3, 4]])`},{name:`keeps leftover item`,code:`return JSON.stringify(chunkArray([1, 2, 3, 4, 5], 2)) === JSON.stringify([[1, 2], [3, 4], [5]])`}]},"algo-remove-duplicates":{challengeStarter:`function removeDuplicateNames(names) {
  // Return a new array without duplicate names.
}`,challengeTests:[{name:`removes duplicates`,code:`return JSON.stringify(removeDuplicateNames(['Ana', 'Ben', 'Ana'])) === JSON.stringify(['Ana', 'Ben'])`}]},"algo-search-by-name":{challengeStarter:`function searchProductsByName(products, search) {
  // Return products whose name includes the search text.
}`,challengeTests:[{name:`searches case-insensitively`,code:`const products = [{ name: 'Tea' }, { name: 'Bread' }]; return JSON.stringify(searchProductsByName(products, 'te')) === JSON.stringify([{ name: 'Tea' }])`}]},"algo-sort-by-price":{challengeStarter:`function sortMostExpensiveFirst(products) {
  // Return products sorted from highest price to lowest price.
}`,challengeTests:[{name:`sorts descending`,code:`const result = sortMostExpensiveFirst([{ name: 'Cable', price: 10 }, { name: 'Monitor', price: 200 }]); return result[0].name === 'Monitor' && result[1].name === 'Cable'`}]},"algo-filter-by-category":{challengeStarter:`function filterFoodProducts(products) {
  // Return only products where category is 'food'.
}`,challengeTests:[{name:`keeps food only`,code:`const products = [{ name: 'Tea', category: 'drink' }, { name: 'Bread', category: 'food' }]; return JSON.stringify(filterFoodProducts(products)) === JSON.stringify([{ name: 'Bread', category: 'food' }])`}]},"algo-group-by-category":{challengeStarter:`function groupStudentsByClass(students) {
  // Return an object where each class name contains student names.
}`,challengeTests:[{name:`groups two classes`,code:`const students = [{ name: 'Ana', className: 'A' }, { name: 'Ben', className: 'B' }, { name: 'Cara', className: 'A' }]; return JSON.stringify(groupStudentsByClass(students)) === JSON.stringify({ A: ['Ana', 'Cara'], B: ['Ben'] })`}]},"algo-total-price":{challengeStarter:`const cart = [
  { name: 'Keyboard', price: 100, quantity: 1 },
  { name: 'Cable', price: 10, quantity: 2 },
  // Add a third item.
]

// Recalculate the total.
const total = 0`,challengeTests:[{name:`cart has three items`,code:`return cart.length === 3`},{name:`total includes every item quantity`,code:`return total === cart.reduce((sum, item) => sum + item.price * item.quantity, 0) && total > 120`}]},"algo-cart-quantity":{challengeStarter:`function addToCart(cart, product) {
  // If product exists, increase quantity.
  // If product is new, add it with quantity 1.
}`,challengeTests:[{name:`increases existing product`,code:`const result = addToCart([{ id: 1, name: 'Tea', quantity: 1 }], { id: 1, name: 'Tea' }); return result[0].quantity === 2`},{name:`adds new product`,code:`const result = addToCart([], { id: 2, name: 'Bread' }); return result.length === 1 && result[0].quantity === 1`}]}},oi=[{id:`js-variables`,sectionId:`javascript`,title:`Variables`,explanation:`A variable is a named box for a value. Use const when the name will not be reassigned, and let when it will change.`,code:`const studentName = 'Luis'
let score = 7

// We can reassign a let variable.
score = score + 1

console.log(studentName, score)`,output:`Luis 8`,challenge:`Create a const called city and a let called temperature. Change the temperature once.`},{id:`js-functions`,sectionId:`javascript`,title:`Functions`,explanation:`A function groups steps together so you can run them by name. Parameters are the values a function receives.`,code:`function greet(name) {
  // name is a parameter.
  return 'Hello, ' + name
}

console.log(greet('Maya'))`,output:`Hello, Maya`,challenge:`Write a function called sayGoodbye that receives a name and returns a goodbye message.`},{id:`js-function-declarations`,sectionId:`javascript`,title:`Function declarations`,explanation:`A function declaration starts with the function keyword and gives the function a name. It is a clear beginner-friendly way to define reusable behavior.`,code:`function double(number) {
  return number * 2
}

console.log(double(4))`,output:`8`,challenge:`Create a function declaration called double that returns a number multiplied by 2.`},{id:`js-function-expressions`,sectionId:`javascript`,title:`Function expressions`,explanation:`A function expression stores a function in a variable. This helps you understand that functions are values in JavaScript.`,code:`const triple = function (number) {
  return number * 3
}

console.log(triple(3))`,output:`9`,challenge:`Create a function expression called triple that returns a number multiplied by 3.`},{id:`js-arrow-functions`,sectionId:`javascript`,title:`Arrow functions`,explanation:`Arrow functions are shorter function expressions. You will see them constantly in React event handlers and array methods.`,code:`const square = (number) => {
  return number * number
}

console.log(square(5))`,output:`25`,challenge:`Create an arrow function called square that returns a number multiplied by itself.`},{id:`js-default-parameters`,sectionId:`javascript`,title:`Default parameters`,explanation:`A default parameter gives a fallback value when the caller does not pass an argument.`,code:`function greetUser(name = 'friend') {
  return 'Hello, ' + name
}

console.log(greetUser('Ana'))
console.log(greetUser())`,output:`Hello, Ana
Hello, friend`,challenge:`Create greetUser so it greets a provided name or "friend" when no name is provided.`},{id:`js-rest-parameters`,sectionId:`javascript`,title:`Rest parameters`,explanation:`Rest parameters collect many arguments into one array. This is useful when a function can receive any number of values.`,code:`function sumAll(...numbers) {
  return numbers.reduce((total, number) => total + number, 0)
}

console.log(sumAll(1, 2, 3))`,output:`6`,challenge:`Create sumAll so it accepts any amount of numbers and returns their total.`},{id:`js-implicit-return`,sectionId:`javascript`,title:`Implicit returns`,explanation:`An arrow function can return one expression without writing return when you skip the curly braces.`,code:`const addOne = (number) => number + 1

console.log(addOne(4))`,output:`5`,challenge:`Create addOne as an arrow function with an implicit return.`},{id:`js-function-scope`,sectionId:`javascript`,title:`Function scope`,explanation:`Variables created inside a function only exist inside that function. This keeps different parts of your code from accidentally sharing names.`,code:`function createMessage(name) {
  const greeting = 'Hello'
  return greeting + ' ' + name
}

console.log(createMessage('Ana'))`,output:`Hello Ana`,challenge:`Create createMessage using a variable inside the function and return the full message.`},{id:`js-return-values`,sectionId:`javascript`,title:`Return values`,explanation:`return sends a value back to the place where the function was called. Without return, the result is undefined.`,code:`function add(a, b) {
  return a + b
}

const total = add(2, 3)

console.log(total)`,output:`5`,challenge:`Write a multiply function that returns the result of two numbers.`},{id:`js-arrays`,sectionId:`javascript`,title:`Arrays`,explanation:`An array stores an ordered list. Each item has an index, starting at 0.`,code:`const colors = ['red', 'green', 'blue']

console.log(colors[0])
console.log(colors.length)`,output:`red
3`,challenge:`Create an array of three foods and log the second food.`},{id:`js-array-access`,sectionId:`javascript`,title:`Array access`,explanation:`Array items are read by index. The first item is index 0, and the last item is usually length minus 1.`,code:`const scores = [10, 20, 30]

const firstScore = scores[0]
const lastScore = scores[scores.length - 1]

console.log(firstScore, lastScore)`,output:`10 30`,challenge:`Read the first and last scores from an array.`},{id:`js-array-add-remove`,sectionId:`javascript`,title:`Adding and removing array items`,explanation:`push adds to the end of an array. shift removes from the start. These methods change the original array.`,code:`const names = ['Ana', 'Ben']

names.push('Cara')
names.shift()

console.log(names)`,output:`["Ben", "Cara"]`,challenge:`Add Cara to the end and remove Ana from the start.`},{id:`js-array-spread`,sectionId:`javascript`,title:`Array spread`,explanation:`The spread operator copies array items into a new array. This is very common in React state updates.`,code:`const oldNumbers = [1, 2]
const newNumbers = [...oldNumbers, 3]

console.log(oldNumbers)
console.log(newNumbers)`,output:`[1, 2]
[1, 2, 3]`,challenge:`Create a new array with 3 added while keeping the old array unchanged.`},{id:`js-array-destructuring`,sectionId:`javascript`,title:`Array destructuring`,explanation:`Destructuring pulls array values into named variables. React useState uses this pattern.`,code:`const colors = ['red', 'green', 'blue']
const [firstColor, secondColor] = colors

console.log(firstColor, secondColor)`,output:`red green`,challenge:`Use destructuring to create firstColor and secondColor.`},{id:`js-objects`,sectionId:`javascript`,title:`Objects`,explanation:`An object stores related values using property names. Objects are great for describing one thing.`,code:`const book = {
  title: 'Clean Code',
  pages: 464,
}

console.log(book.title)`,output:`Clean Code`,challenge:`Create a movie object with title and year properties.`},{id:`js-object-methods`,sectionId:`javascript`,title:`Object methods`,explanation:`A method is a function stored on an object. Methods can use the object data to do work.`,code:`const calculator = {
  add(a, b) {
    return a + b
  },
}

console.log(calculator.add(4, 6))`,output:`10`,challenge:`Add a subtract method to the calculator object.`},{id:`js-factory-functions`,sectionId:`javascript`,title:`Factory functions`,explanation:`A factory function creates and returns a new object. This avoids repeating the same object shape by hand.`,code:`function createUser(name, role) {
  return {
    name,
    role,
    isAdmin: role === 'admin',
  }
}

console.log(createUser('Ana', 'admin'))`,output:`{ name: "Ana", role: "admin", isAdmin: true }`,challenge:`Create a createProduct factory with name and price.`},{id:`js-closures`,sectionId:`javascript`,title:`Closures`,explanation:`A closure happens when an inner function remembers variables from an outer function.`,code:`function createCounter() {
  let count = 0

  return function increment() {
    count = count + 1
    return count
  }
}

const next = createCounter()
console.log(next())
console.log(next())`,output:`1
2`,challenge:`Change the counter so it starts at 10 instead of 0.`},{id:`js-callbacks`,sectionId:`javascript`,title:`Callbacks`,explanation:`A callback is a function passed into another function. The receiving function decides when to call it.`,code:`function runTwice(callback) {
  callback()
  callback()
}

runTwice(function () {
  console.log('Practice')
})`,output:`Practice
Practice`,challenge:`Write runThreeTimes and pass it a callback that logs your name.`},{id:`js-array-methods`,sectionId:`javascript`,title:`map / filter / reduce / sort`,explanation:`These array methods transform, select, combine, and order values without changing your original idea.`,code:`const numbers = [3, 1, 4, 2]

const doubled = numbers.map((number) => number * 2)
const bigNumbers = numbers.filter((number) => number > 2)
const total = numbers.reduce((sum, number) => sum + number, 0)
const sorted = [...numbers].sort((a, b) => a - b)

console.log(doubled, bigNumbers, total, sorted)`,output:`[6, 2, 8, 4] [3, 4] 10 [1, 2, 3, 4]`,challenge:`Use filter to keep only numbers less than 3.`},{id:`ts-primitives`,sectionId:`typescript`,title:`Primitive types`,explanation:`TypeScript can label simple values like strings, numbers, and booleans so mistakes are easier to catch.`,code:`const name: string = 'Sam'
const age: number = 28
const isLearning: boolean = true

console.log(name, age, isLearning)`,output:`Sam 28 true`,challenge:`Create one typed string, one typed number, and one typed boolean.`},{id:`ts-type-inference`,sectionId:`typescript`,title:`Type inference`,explanation:`TypeScript can often understand a type from the value you assign. You do not always need to write the type yourself.`,code:`const courseName = 'React Basics'
const lessonCount = 12

// TypeScript infers string and number.
console.log(courseName, lessonCount)`,output:`React Basics 12`,challenge:`Create two inferred variables: one string and one number.`},{id:`ts-literal-types`,sectionId:`typescript`,title:`Literal types`,explanation:`A literal type allows exact values, not just broad types. This is helpful for modes, statuses, sizes, and variants.`,code:`type ButtonVariant = 'primary' | 'secondary'

const variant: ButtonVariant = 'primary'

console.log(variant)`,output:`primary`,challenge:`Create a Theme type that allows only light or dark.`},{id:`ts-type-narrowing`,sectionId:`typescript`,title:`Type narrowing`,explanation:`Narrowing means checking a value before using it. After the check, TypeScript knows more about the value.`,code:`function printId(id: string | number) {
  if (typeof id === 'string') {
    return id.toUpperCase()
  }

  return id.toFixed(0)
}

console.log(printId('abc'))`,output:`ABC`,challenge:`Create a function that handles a string or boolean differently.`},{id:`ts-type-aliases`,sectionId:`typescript`,title:`Type aliases`,explanation:`A type alias gives a name to a type. This is useful when the same shape appears in more than one place.`,code:`type Product = {
  name: string
  price: number
}

const keyboard: Product = {
  name: 'Keyboard',
  price: 99,
}

console.log(keyboard.name)`,output:`Keyboard`,challenge:`Create a User type with name and email.`},{id:`ts-arrays-of-objects`,sectionId:`typescript`,title:`Arrays of objects`,explanation:`When an array stores objects, type the shape of each item. This pattern appears constantly in React lists.`,code:`type Student = {
  id: number
  name: string
}

const students: Student[] = [
  { id: 1, name: 'Ana' },
  { id: 2, name: 'Ben' },
]

console.log(students[0].name)`,output:`Ana`,challenge:`Create a typed Product array with id, name, and price.`},{id:`ts-interfaces`,sectionId:`typescript`,title:`Interfaces`,explanation:`An interface describes the shape of an object. It is common for props, API data, and domain models.`,code:`interface Course {
  title: string
  lessons: number
}

const reactCourse: Course = {
  title: 'React Basics',
  lessons: 12,
}

console.log(reactCourse.lessons)`,output:`12`,challenge:`Create an interface called Pet with name and age.`},{id:`ts-optional-properties`,sectionId:`typescript`,title:`Optional properties`,explanation:`A question mark means a property may exist, but it is not required.`,code:`type Profile = {
  username: string
  bio?: string
}

const profile: Profile = {
  username: 'code_student',
}

console.log(profile.bio ?? 'No bio yet')`,output:`No bio yet`,challenge:`Add an optional imageUrl property to Profile.`},{id:`ts-unions`,sectionId:`typescript`,title:`Union types`,explanation:`A union allows a value to be one of a few types or exact values.`,code:`type Status = 'idle' | 'loading' | 'success'

let status: Status = 'idle'
status = 'success'

console.log(status)`,output:`success`,challenge:`Create a Size union with small, medium, and large.`},{id:`ts-function-parameters`,sectionId:`typescript`,title:`Function parameter types`,explanation:`Parameter types tell TypeScript what kind of arguments a function expects.`,code:`function formatPrice(price: number, currency: string) {
  return currency + price.toFixed(2)
}

console.log(formatPrice(12.5, '$'))`,output:`$12.50`,challenge:`Type a function that receives firstName and lastName strings.`},{id:`ts-return-types`,sectionId:`typescript`,title:`Return types`,explanation:`A return type tells TypeScript what kind of value a function sends back.`,code:`function isAdult(age: number): boolean {
  return age >= 18
}

console.log(isAdult(21))`,output:`true`,challenge:`Write a getInitials function that returns a string.`},{id:`ts-generics`,sectionId:`typescript`,title:`Generics`,explanation:`A generic lets a function keep track of a type without knowing the exact type in advance.`,code:`function getFirstItem<T>(items: T[]): T {
  return items[0]
}

const firstName = getFirstItem(['Ana', 'Ben'])
const firstScore = getFirstItem([90, 75])

console.log(firstName, firstScore)`,output:`Ana 90`,challenge:`Write a getLastItem generic function.`},{id:`ts-generic-constraints`,sectionId:`typescript`,title:`Generic constraints`,explanation:`A generic constraint says a generic type must have certain properties. This keeps the function flexible but still safe.`,code:`function getName<T extends { name: string }>(item: T): string {
  return item.name
}

console.log(getName({ name: 'Ana', age: 22 }))`,output:`Ana`,challenge:`Create a generic getId function for items that have an id.`},{id:`ts-typed-arrays`,sectionId:`typescript`,title:`Typed arrays`,explanation:`Typed arrays help TypeScript protect each item in a list.`,code:`const scores: number[] = [80, 95, 72]
const names: Array<string> = ['Ivy', 'Noah']

console.log(scores[1])
console.log(names.join(', '))`,output:`95
Ivy, Noah`,challenge:`Create a typed array of booleans called answers.`},{id:`ts-typed-objects`,sectionId:`typescript`,title:`Typed objects`,explanation:`Typed objects make sure every required property exists and has the correct type.`,code:`type CartItem = {
  id: number
  name: string
  quantity: number
}

const item: CartItem = {
  id: 1,
  name: 'Mouse',
  quantity: 2,
}

console.log(item.quantity)`,output:`2`,challenge:`Add a price property to CartItem and update the item.`},{id:`ts-null-undefined`,sectionId:`typescript`,title:`null and undefined`,explanation:`null usually means intentionally empty. undefined usually means a value was not provided yet. TypeScript makes you handle both before using the value.`,code:`type User = {
  name: string
  email?: string
  selectedPlan: string | null
}

function getEmail(user: User): string {
  // email can be undefined because it is optional.
  return user.email ?? 'No email'
}

function getPlan(user: User): string {
  // selectedPlan can be null because empty is intentional.
  return user.selectedPlan ?? 'No plan selected'
}

const user: User = { name: 'Ana', selectedPlan: null }

console.log(getEmail(user))
console.log(getPlan(user))`,output:`No email
No plan selected`,challenge:`Write getDisplayName so it returns the name or "Guest" when the value is missing.`,challengeStarter:`function getDisplayName(name) {
  // Return name when it exists, otherwise return 'Guest'.
}`,challengeTests:[{name:`uses a provided name`,code:`return getDisplayName('Luis') === 'Luis'`},{name:`falls back for undefined`,code:`return getDisplayName(undefined) === 'Guest'`},{name:`falls back for null`,code:`return getDisplayName(null) === 'Guest'`}]},{id:`ts-type-assertions`,sectionId:`typescript`,title:`Type assertions`,explanation:`A type assertion tells TypeScript you know a more specific type. Use it carefully, because it does not change the runtime value.`,code:`const input = document.querySelector('input') as HTMLInputElement | null

if (input) {
  console.log(input.value)
}`,output:`The input value is safe to read after the null check.`,challenge:`Read value from an object only after checking it exists.`,challengeStarter:`const field = { value: 'TypeScript' }

// Create fieldValue from field.value.
const fieldValue = ''`,challengeTests:[{name:`fieldValue reads the value`,code:`return fieldValue === 'TypeScript'`}]},{id:`ts-function-types`,sectionId:`typescript`,title:`Function types`,explanation:`A function type describes the parameters and return value of a function stored in a variable or passed around.`,code:`type MathOperation = (left: number, right: number) => number

const add: MathOperation = (left, right) => left + right

console.log(add(2, 3))`,output:`5`,challenge:`Create a multiply function that matches a two-number function shape.`,challengeStarter:`const multiply = (left, right) => {
  // Return the product.
}`,challengeTests:[{name:`multiplies 2 and 4`,code:`return multiply(2, 4) === 8`},{name:`multiplies 5 and 0`,code:`return multiply(5, 0) === 0`}]},{id:`ts-callback-types`,sectionId:`typescript`,title:`Callback types`,explanation:`Callback types make it clear what kind of function another function expects. This is important for array methods, event handlers, and reusable helpers.`,code:`type Logger = (message: string) => void

function runLogger(logger: Logger) {
  logger('Saved')
}

runLogger((message) => console.log(message))`,output:`Saved`,challenge:`Call a callback once with the message "Done".`,challengeStarter:`function notify(callback) {
  // Call callback with 'Done'.
}`,challengeTests:[{name:`sends Done to callback`,code:`let message = ''; notify((value) => message = value); return message === 'Done'`}]},{id:`ts-function-overloads`,sectionId:`typescript`,title:`Function overloads`,explanation:`Overloads describe different ways one function can be called. The implementation handles the shared runtime logic.`,code:`function formatId(id: number): string
function formatId(id: string): string
function formatId(id: number | string): string {
  return 'ID-' + id
}

console.log(formatId(42))
console.log(formatId('abc'))`,output:`ID-42
ID-abc`,challenge:`Create formatValue so it handles strings and numbers.`,challengeStarter:`function formatValue(value) {
  // Return 'Value: ' plus the value.
}`,challengeTests:[{name:`formats a string`,code:`return formatValue('tea') === 'Value: tea'`},{name:`formats a number`,code:`return formatValue(7) === 'Value: 7'`}]},{id:`ts-intersection-types`,sectionId:`typescript`,title:`Intersection types`,explanation:`An intersection combines multiple types into one. The final value must satisfy all the parts.`,code:`type Product = { id: number; name: string }
type Priced = { price: number }

type PricedProduct = Product & Priced

const item: PricedProduct = { id: 1, name: 'Book', price: 12 }

console.log(item.price)`,output:`12`,challenge:`Create one object that has user fields and permission fields.`,challengeStarter:`const adminUser = {
  name: 'Ana',
  // Add canEdit: true
}`,challengeTests:[{name:`has a name`,code:`return adminUser.name === 'Ana'`},{name:`has canEdit permission`,code:`return adminUser.canEdit === true`}]},{id:`ts-record-type`,sectionId:`typescript`,title:`Record type`,explanation:`Record<Key, Value> describes an object where every key has the same value shape. It is useful for dictionaries and lookup tables.`,code:`type ProductById = Record<number, { name: string; price: number }>

const products: ProductById = {
  1: { name: 'Tea', price: 3 },
  2: { name: 'Bread', price: 4 },
}

console.log(products[1].name)`,output:`Tea`,challenge:`Create an object that stores scores by student name.`,challengeStarter:`const scoresByName = {
  Ana: 0,
  Ben: 0,
}`,challengeTests:[{name:`Ana has a score`,code:`return typeof scoresByName.Ana === 'number' && scoresByName.Ana > 0`},{name:`Ben has a score`,code:`return typeof scoresByName.Ben === 'number' && scoresByName.Ben > 0`}]},{id:`ts-pick-omit`,sectionId:`typescript`,title:`Pick and Omit`,explanation:`Pick creates a type with only selected properties. Omit creates a type with selected properties removed.`,code:`type User = {
  id: number
  name: string
  password: string
}

type UserPreview = Pick<User, 'id' | 'name'>
type PublicUser = Omit<User, 'password'>

const preview: UserPreview = { id: 1, name: 'Ana' }
const publicUser: PublicUser = { id: 1, name: 'Ana' }

console.log(preview.name)
console.log(publicUser.name)`,output:`Ana
Ana`,challenge:`Create a public profile object without a password field.`,challengeStarter:`const publicProfile = {
  id: 1,
  name: 'Luis',
  password: 'remove-me',
}`,challengeTests:[{name:`keeps id and name`,code:`return publicProfile.id === 1 && publicProfile.name === 'Luis'`},{name:`removes password`,code:`return !('password' in publicProfile)`}]},{id:`ts-classes`,sectionId:`typescript`,title:`Classes`,explanation:`A class is a blueprint for objects. TypeScript can type constructor values, properties, and methods.`,code:`class CartItem {
  name: string
  price: number

  constructor(name: string, price: number) {
    this.name = name
    this.price = price
  }

  getLabel(): string {
    return this.name + ' costs ' + this.price
  }
}

console.log(new CartItem('Mouse', 20).getLabel())`,output:`Mouse costs 20`,challenge:`Create a Product class with a getLabel method.`,challengeStarter:`class Product {
  constructor(name, price) {
    this.name = name
    this.price = price
  }

  getLabel() {
    // Return "name: price".
  }
}`,challengeTests:[{name:`returns product label`,code:`return new Product('Tea', 3).getLabel() === 'Tea: 3'`}]},{id:`ts-access-modifiers`,sectionId:`typescript`,title:`Access modifiers`,explanation:`public, private, and protected control where class properties and methods can be used. private is common for internal details.`,code:`class Counter {
  private count = 0

  increase() {
    this.count = this.count + 1
    return this.count
  }
}

console.log(new Counter().increase())`,output:`1`,challenge:`Create a counter object that only changes count through a method.`,challengeStarter:`function createCounter() {
  let count = 0

  return {
    increase() {
      // Increase and return count.
    },
  }
}`,challengeTests:[{name:`increases to 1`,code:`const counter = createCounter(); return counter.increase() === 1`},{name:`keeps private state`,code:`const counter = createCounter(); counter.increase(); return counter.increase() === 2`}]},{id:`ts-implements`,sectionId:`typescript`,title:`implements`,explanation:`implements makes a class promise to match an interface. TypeScript checks that required methods and properties exist.`,code:`interface Saveable {
  save(): string
}

class Note implements Saveable {
  save() {
    return 'Note saved'
  }
}

console.log(new Note().save())`,output:`Note saved`,challenge:`Create an object with a save method that returns "Saved".`,challengeStarter:`const note = {
  save() {
    // Return 'Saved'.
  },
}`,challengeTests:[{name:`has save method`,code:`return typeof note.save === 'function'`},{name:`returns Saved`,code:`return note.save() === 'Saved'`}]},{id:`ts-modules`,sectionId:`typescript`,title:`Modules import/export`,explanation:`Modules let files share code. export makes something available, and import brings it into another file.`,code:`// formatPrice.ts
export function formatPrice(price: number) {
  return '$' + price.toFixed(2)
}

// app.ts
import { formatPrice } from './formatPrice'

console.log(formatPrice(12))`,output:`$12.00`,challenge:`Create a formatPrice helper function.`,challengeStarter:`function formatPrice(price) {
  // Return price with a dollar sign and two decimals.
}`,challengeTests:[{name:`formats whole number`,code:`return formatPrice(12) === '$12.00'`},{name:`formats decimal`,code:`return formatPrice(3.5) === '$3.50'`}]},{id:`ts-import-type`,sectionId:`typescript`,title:`import type`,explanation:`import type imports only TypeScript types. It helps keep runtime JavaScript clean because types disappear after compilation.`,code:`// types.ts
export type Product = { name: string; price: number }

// ProductCard.ts
import type { Product } from './types'

function getLabel(product: Product) {
  return product.name + ': ' + product.price
}`,output:`The Product type is used for checking, not runtime code.`,challenge:`Create a product label from a plain product object.`,challengeStarter:`const product = { name: 'Book', price: 12 }

function getProductLabel(product) {
  // Return "Book: 12" style text.
}`,challengeTests:[{name:`returns product label`,code:`return getProductLabel(product) === 'Book: 12'`}]},{id:`ts-typeof-operator`,sectionId:`typescript`,title:`typeof type operator`,explanation:`typeof can copy the type of an existing value. This is useful when a config object or example data already has the shape you want.`,code:`const defaultSettings = {
  theme: 'light',
  pageSize: 20,
}

type Settings = typeof defaultSettings

const settings: Settings = { theme: 'dark', pageSize: 10 }

console.log(settings.pageSize)`,output:`10`,challenge:`Create settings with theme and pageSize values.`,challengeStarter:`const settings = {
  theme: '',
  pageSize: 0,
}`,challengeTests:[{name:`theme is set`,code:`return typeof settings.theme === 'string' && settings.theme.length > 0`},{name:`pageSize is positive`,code:`return settings.pageSize > 0`}]},{id:`ts-as-const`,sectionId:`typescript`,title:`as const`,explanation:`as const tells TypeScript to keep exact literal values and readonly arrays/objects instead of widening them to broad strings or numbers.`,code:`const routes = ['home', 'products', 'cart'] as const

type Route = (typeof routes)[number]

const currentRoute: Route = 'products'

console.log(currentRoute)`,output:`products`,challenge:`Create a list of allowed tabs and choose one valid tab.`,challengeStarter:`const tabs = ['home', 'settings', 'profile']
const currentTab = ''`,challengeTests:[{name:`currentTab is valid`,code:`return tabs.includes(currentTab)`}]},{id:`ts-satisfies`,sectionId:`typescript`,title:`satisfies operator`,explanation:`satisfies checks that a value matches a type while keeping the value’s specific inferred type. It is great for config objects.`,code:`type AppConfig = Record<string, { label: string; visible: boolean }>

const menu = {
  home: { label: 'Home', visible: true },
  cart: { label: 'Cart', visible: false },
} satisfies AppConfig

console.log(menu.home.label)`,output:`Home`,challenge:`Create a menu object where each item has label and visible.`,challengeStarter:`const menu = {
  home: { label: 'Home', visible: true },
  cart: { label: '', visible: false },
}`,challengeTests:[{name:`home has a label`,code:`return menu.home.label === 'Home'`},{name:`cart has a label`,code:`return menu.cart.label.length > 0`},{name:`visible values are booleans`,code:`return typeof menu.home.visible === 'boolean' && typeof menu.cart.visible === 'boolean'`}]},{id:`ts-template-literal-types`,sectionId:`typescript`,title:`Template literal types`,explanation:`Template literal types build string types from other string types. They are useful for routes, event names, and generated keys.`,code:`type Entity = 'user' | 'product'
type Action = 'created' | 'deleted'
type EventName = \`\${Entity}:\${Action}\`

const eventName: EventName = 'user:created'

console.log(eventName)`,output:`user:created`,challenge:`Build an event name from an entity and action.`,challengeStarter:`function createEventName(entity, action) {
  // Return "entity:action".
}`,challengeTests:[{name:`creates user event`,code:`return createEventName('user', 'created') === 'user:created'`},{name:`creates product event`,code:`return createEventName('product', 'deleted') === 'product:deleted'`}]},{id:`ts-mapped-types`,sectionId:`typescript`,title:`Mapped types`,explanation:`A mapped type loops over keys at the type level. Utility types like Partial and Record are built from this idea.`,code:`type Flags<T> = {
  [Key in keyof T]: boolean
}

type Product = { name: string; price: number }
type ProductFlags = Flags<Product>

const visibleFields: ProductFlags = { name: true, price: false }

console.log(visibleFields.name)`,output:`true`,challenge:`Create an object that marks fields as visible or hidden.`,challengeStarter:`const visibleFields = {
  name: false,
  price: false,
}`,challengeTests:[{name:`name is visible`,code:`return visibleFields.name === true`},{name:`price is boolean`,code:`return typeof visibleFields.price === 'boolean'`}]},{id:`ts-conditional-types`,sectionId:`typescript`,title:`Conditional types`,explanation:`A conditional type chooses one type or another using an extends check. It is like an if statement for types.`,code:`type IsString<T> = T extends string ? true : false

type NameCheck = IsString<'Ana'>
type AgeCheck = IsString<22>

const result: NameCheck = true

console.log(result)`,output:`true`,challenge:`Write a runtime function that checks whether a value is a string.`,challengeStarter:`function isString(value) {
  // Return true only for strings.
}`,challengeTests:[{name:`true for string`,code:`return isString('Ana') === true`},{name:`false for number`,code:`return isString(22) === false`}]},{id:`ts-infer`,sectionId:`typescript`,title:`infer keyword`,explanation:`infer captures part of a type inside a conditional type. It is often used to extract function return types or array item types.`,code:`type ArrayItem<T> = T extends Array<infer Item> ? Item : never

type ProductNames = ArrayItem<string[]>

const name: ProductNames = 'Keyboard'

console.log(name)`,output:`Keyboard`,challenge:`Write getFirst so it extracts the first item from an array.`,challengeStarter:`function getFirst(items) {
  // Return the first item.
}`,challengeTests:[{name:`gets first string`,code:`return getFirst(['Keyboard', 'Mouse']) === 'Keyboard'`},{name:`gets first number`,code:`return getFirst([10, 20]) === 10`}]},{id:`ts-api-response-types`,sectionId:`typescript`,title:`API response types`,explanation:`API response types describe the data your frontend expects from a server. This makes mapping and rendering safer.`,code:`type ApiResponse<T> = {
  data: T
  error?: string
}

type Product = { id: number; name: string }

const response: ApiResponse<Product[]> = {
  data: [{ id: 1, name: 'Tea' }],
}

console.log(response.data[0].name)`,output:`Tea`,challenge:`Create a response object with a data array.`,challengeStarter:`const response = {
  data: [],
}`,challengeTests:[{name:`data is an array`,code:`return Array.isArray(response.data)`},{name:`has one item with name`,code:`return response.data.length > 0 && typeof response.data[0].name === 'string'`}]},{id:`ts-async-functions`,sectionId:`typescript`,title:`Typed async functions`,explanation:`An async function returns a Promise. In TypeScript, Promise<Product[]> means the awaited value is a product array.`,code:`type Product = { id: number; name: string }

async function getProducts(): Promise<Product[]> {
  return [{ id: 1, name: 'Tea' }]
}

const products = await getProducts()

console.log(products[0].name)`,output:`Tea`,challenge:`Create an async function that returns products.`,challengeStarter:`async function getProducts() {
  // Return an array with one product.
}`,challengeTests:[{name:`returns product array`,code:`return getProducts().then((products) => Array.isArray(products) && products[0].name === 'Tea')`}]},{id:`ts-error-state-types`,sectionId:`typescript`,title:`Error state types`,explanation:`UI data often has loading, success, and error states. A union type helps you model those states clearly.`,code:`type LoadState =
  | { status: 'loading' }
  | { status: 'success'; data: string[] }
  | { status: 'error'; message: string }

const state: LoadState = { status: 'error', message: 'Could not load' }

console.log(state.status)`,output:`error`,challenge:`Create a state object for a successful load.`,challengeStarter:`const state = {
  status: '',
  data: [],
}`,challengeTests:[{name:`status is success`,code:`return state.status === 'success'`},{name:`data has values`,code:`return Array.isArray(state.data) && state.data.length > 0`}]},{id:`ts-form-types`,sectionId:`typescript`,title:`Form value types`,explanation:`A form type keeps input values organized. It also makes validation easier because every field has a known type.`,code:`type LoginForm = {
  email: string
  password: string
  rememberMe: boolean
}

const form: LoginForm = {
  email: 'student@example.com',
  password: 'secret',
  rememberMe: true,
}

console.log(form.email)`,output:`student@example.com`,challenge:`Create a login form object with email, password, and rememberMe.`,challengeStarter:`const loginForm = {
  email: '',
  password: '',
  rememberMe: false,
}`,challengeTests:[{name:`email looks valid`,code:`return loginForm.email.includes('@')`},{name:`password is not empty`,code:`return loginForm.password.length > 0`},{name:`rememberMe is boolean`,code:`return typeof loginForm.rememberMe === 'boolean'`}]},{id:`ts-local-storage-types`,sectionId:`typescript`,title:`localStorage types`,explanation:`localStorage stores strings, so typed apps usually parse JSON and validate the result before trusting it.`,code:`type Settings = { theme: 'light' | 'dark' }

const raw = localStorage.getItem('settings')
const settings: Settings = raw ? JSON.parse(raw) : { theme: 'light' }

console.log(settings.theme)`,output:`light or dark depending on saved data.`,challenge:`Parse saved settings with a default fallback.`,challengeStarter:`function getSettings(raw) {
  // If raw exists, parse it. Otherwise return { theme: 'light' }.
}`,challengeTests:[{name:`uses fallback`,code:`return getSettings(null).theme === 'light'`},{name:`parses saved value`,code:`return getSettings(JSON.stringify({ theme: 'dark' })).theme === 'dark'`}]},{id:`ts-config-types`,sectionId:`typescript`,title:`Config object types`,explanation:`Config types protect settings that the rest of the app depends on, like feature flags, routes, and limits.`,code:`type AppConfig = {
  appName: string
  pageSize: number
  features: {
    cart: boolean
    search: boolean
  }
}

const config: AppConfig = {
  appName: 'Study Playground',
  pageSize: 20,
  features: { cart: true, search: true },
}

console.log(config.features.search)`,output:`true`,challenge:`Create a config object with appName, pageSize, and feature flags.`,challengeStarter:`const config = {
  appName: '',
  pageSize: 0,
  features: {
    search: false,
  },
}`,challengeTests:[{name:`appName exists`,code:`return config.appName.length > 0`},{name:`pageSize is positive`,code:`return config.pageSize > 0`},{name:`search feature is enabled`,code:`return config.features.search === true`}]},{id:`react-props`,sectionId:`react`,title:`Props`,explanation:`Props are values passed from a parent component to a child component.`,code:`type GreetingProps = {
  name: string
}

function Greeting({ name }: GreetingProps) {
  return <p>Hello, {name}</p>
}

<Greeting name="Luis" />`,output:`Hello, Luis`,challenge:`Add a second prop called language and show it in the paragraph.`},{id:`react-children`,sectionId:`react`,title:`Children`,explanation:`children lets a component wrap content written between its opening and closing tags.`,code:`import type { ReactNode } from 'react'

type PanelProps = {
  children: ReactNode
}

function Panel({ children }: PanelProps) {
  return <section>{children}</section>
}

<Panel>Keep practicing.</Panel>`,output:`Keep practicing.`,challenge:`Create a Card component that receives children.`},{id:`react-usestate`,sectionId:`react`,title:`useState`,explanation:`useState stores a value that can change. When state changes, React renders the component again.`,code:`const [count, setCount] = useState(0)

function increase() {
  setCount(count + 1)
}

return <button onClick={increase}>{count}</button>`,output:`Clicking the button changes 0 to 1, then 2, then 3...`,challenge:`Create a button that decreases the count.`},{id:`react-derived-state`,sectionId:`react`,title:`Derived state`,explanation:`Derived state is calculated from existing data. You usually do not need another useState for it.`,code:`const price = 20
const quantity = 3

// This value is derived from price and quantity.
const total = price * quantity

return <p>Total: {total}</p>`,output:`Total: 60`,challenge:`Calculate a fullName from firstName and lastName variables.`},{id:`react-controlled-inputs`,sectionId:`react`,title:`Controlled inputs`,explanation:`A controlled input gets its value from state and updates that state when the user types.`,code:`const [name, setName] = useState('')

return (
  <input
    value={name}
    onChange={(event) => setName(event.target.value)}
  />
)`,output:`Typing into the input updates the name state.`,challenge:`Show a live preview below the input.`},{id:`react-event-handlers`,sectionId:`react`,title:`Event handlers`,explanation:`Event handlers are functions that run when the user does something, like clicking a button or typing in an input.`,code:`function SaveButton() {
  function handleClick() {
    console.log('Saved')
  }

  return <button onClick={handleClick}>Save</button>
}`,output:`Clicking the button logs: Saved`,challenge:`Create a click handler that logs a message.`},{id:`react-conditional-rendering`,sectionId:`react`,title:`Conditional rendering`,explanation:`Conditional rendering means showing different UI depending on a value.`,code:`function StatusMessage({ isLoggedIn }: { isLoggedIn: boolean }) {
  if (isLoggedIn) {
    return <p>Welcome back</p>
  }

  return <p>Please log in</p>
}`,output:`isLoggedIn true shows Welcome back. false shows Please log in.`,challenge:`Render one message when a cart is empty and another when it has items.`},{id:`react-rendering-lists`,sectionId:`react`,title:`Rendering lists`,explanation:`Use map to turn an array of data into an array of JSX elements. Each item needs a stable key.`,code:`const students = ['Ana', 'Ben', 'Cara']

return (
  <ul>
    {students.map((student) => (
      <li key={student}>{student}</li>
    ))}
  </ul>
)`,output:`Ana
Ben
Cara`,challenge:`Render a list of three products.`},{id:`react-filtering-lists`,sectionId:`react`,title:`Filtering lists`,explanation:`Use filter before map when you only want to render some items.`,code:`const products = [
  { id: 1, name: 'Keyboard', inStock: true },
  { id: 2, name: 'Monitor', inStock: false },
]

const available = products.filter((product) => product.inStock)

return available.map((product) => <p key={product.id}>{product.name}</p>)`,output:`Keyboard`,challenge:`Filter a list to show only products cheaper than 50.`},{id:`react-lifting-state`,sectionId:`react`,title:`Lifting state`,explanation:`Lift state to the closest parent when two components need to share the same changing value.`,code:`function Parent() {
  const [name, setName] = useState('')

  return (
    <>
      <NameInput name={name} onNameChange={setName} />
      <NamePreview name={name} />
    </>
  )
}`,output:`Typing in NameInput updates NamePreview through shared parent state.`,challenge:`Describe which component should own state when two children need the same value.`},{id:`react-useeffect`,sectionId:`react`,title:`useEffect`,explanation:`useEffect runs code after React renders. Use it for effects like syncing document title or fetching data.`,code:`function CounterTitle({ count }: { count: number }) {
  useEffect(() => {
    document.title = 'Count: ' + count
  }, [count])

  return <p>{count}</p>
}`,output:`When count changes, the document title changes too.`,challenge:`Create an effect that logs when a search value changes.`},{id:`react-custom-hooks`,sectionId:`react`,title:`Custom hooks`,explanation:`A custom hook is a function that starts with use and reuses stateful React logic between components.`,code:`function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue)
  const toggle = () => setValue((current) => !current)

  return { value, toggle }
}`,output:`useToggle gives a boolean value and a function to flip it.`,challenge:`Create a custom hook idea for reusing input state.`},{id:`react-composition`,sectionId:`react`,title:`Component composition`,explanation:`Composition means building larger UI from smaller components. Each component has a clear job.`,code:`import type { ReactNode } from 'react'

function PageTitle({ children }: { children: ReactNode }) {
  return <h1>{children}</h1>
}

function Page() {
  return (
    <main>
      <PageTitle>Study Notes</PageTitle>
      <p>One concept at a time.</p>
    </main>
  )
}`,output:`Study Notes
One concept at a time.`,challenge:`Create a Layout component that wraps a title and content.`},{id:`algo-find-max`,sectionId:`algorithms`,title:`Find max number`,explanation:`Track the biggest value seen so far while looping through the array.`,code:`const numbers = [4, 9, 2, 12, 7]
let max = numbers[0]

for (const number of numbers) {
  if (number > max) {
    max = number
  }
}

console.log(max)`,output:`12`,challenge:`Find the smallest number using the same idea.`},{id:`algo-reverse-string`,sectionId:`algorithms`,title:`Reverse a string`,explanation:`Reversing a string teaches you how to turn text into an array, transform it, and join it back together.`,code:`function reverseText(text) {
  return text.split('').reverse().join('')
}

console.log(reverseText('react'))`,output:`tcaer`,challenge:`Create reverseText and return the reversed string.`},{id:`algo-palindrome`,sectionId:`algorithms`,title:`Check palindrome`,explanation:`A palindrome reads the same forward and backward. This combines string cleanup, reversing, and comparison.`,code:`function isPalindrome(text) {
  const clean = text.toLowerCase()
  const reversed = clean.split('').reverse().join('')
  return clean === reversed
}

console.log(isPalindrome('level'))`,output:`true`,challenge:`Create isPalindrome for simple lowercase words.`},{id:`algo-two-sum`,sectionId:`algorithms`,title:`Two sum`,explanation:`Two sum asks whether two numbers can add to a target. It is a classic pattern for practising nested loops or lookups.`,code:`function hasTwoSum(numbers, target) {
  const seen = new Set()

  for (const number of numbers) {
    const needed = target - number

    if (seen.has(needed)) {
      return true
    }

    seen.add(number)
  }

  return false
}

console.log(hasTwoSum([2, 7, 11], 9))`,output:`true`,challenge:`Create hasTwoSum and return true when any two numbers add to the target.`},{id:`algo-count-occurrences`,sectionId:`algorithms`,title:`Count occurrences`,explanation:`Use an object as a lookup table where each key stores how many times a value appears.`,code:`const fruits = ['apple', 'banana', 'apple']
const counts: Record<string, number> = {}

for (const fruit of fruits) {
  counts[fruit] = (counts[fruit] ?? 0) + 1
}

console.log(counts)`,output:`{ apple: 2, banana: 1 }`,challenge:`Count how many times each letter appears in an array.`},{id:`algo-frequency-map`,sectionId:`algorithms`,title:`Frequency map`,explanation:`A frequency map is an object that counts values. It is useful for duplicates, anagrams, and summaries.`,code:`function createFrequencyMap(items) {
  const map = {}

  for (const item of items) {
    map[item] = (map[item] ?? 0) + 1
  }

  return map
}

console.log(createFrequencyMap(['a', 'b', 'a']))`,output:`{ a: 2, b: 1 }`,challenge:`Create a frequency map for an array of words.`},{id:`algo-chunk-array`,sectionId:`algorithms`,title:`Chunk array`,explanation:`Chunking means splitting one array into smaller arrays. This is useful for pagination, grids, and batching work.`,code:`function chunkArray(items, size) {
  const chunks = []

  for (let index = 0; index < items.length; index += size) {
    chunks.push(items.slice(index, index + size))
  }

  return chunks
}

console.log(chunkArray([1, 2, 3, 4], 2))`,output:`[[1, 2], [3, 4]]`,challenge:`Create chunkArray and split an array into groups of the given size.`},{id:`algo-remove-duplicates`,sectionId:`algorithms`,title:`Remove duplicates`,explanation:`A Set keeps only unique values. Convert it back to an array when you need list methods again.`,code:`const ids = [1, 2, 2, 3, 1]
const uniqueIds = [...new Set(ids)]

console.log(uniqueIds)`,output:`[1, 2, 3]`,challenge:`Remove duplicate names from an array of strings.`},{id:`algo-search-by-name`,sectionId:`algorithms`,title:`Search by name`,explanation:`Use includes for a beginner-friendly search. Lowercase both values so the search is not case-sensitive.`,code:`const users = [
  { id: 1, name: 'Ana' },
  { id: 2, name: 'Ben' },
]

const search = 'an'
const matches = users.filter((user) =>
  user.name.toLowerCase().includes(search.toLowerCase()),
)

console.log(matches)`,output:`[{ id: 1, name: "Ana" }]`,challenge:`Search products by name instead of users.`},{id:`algo-sort-by-price`,sectionId:`algorithms`,title:`Sort by price`,explanation:`sort changes an array, so copy it first with the spread operator when you want to keep the original list.`,code:`const products = [
  { name: 'Monitor', price: 200 },
  { name: 'Cable', price: 10 },
]

const cheapestFirst = [...products].sort((a, b) => a.price - b.price)

console.log(cheapestFirst)`,output:`[{ name: "Cable", price: 10 }, { name: "Monitor", price: 200 }]`,challenge:`Sort the same products from most expensive to cheapest.`},{id:`algo-filter-by-category`,sectionId:`algorithms`,title:`Filter by category`,explanation:`Filtering by category is the same pattern as filtering by any property.`,code:`const products = [
  { name: 'Tea', category: 'drink' },
  { name: 'Bread', category: 'food' },
]

const drinks = products.filter((product) => product.category === 'drink')

console.log(drinks)`,output:`[{ name: "Tea", category: "drink" }]`,challenge:`Filter the list to show only food products.`},{id:`algo-group-by-category`,sectionId:`algorithms`,title:`Group by category`,explanation:`Grouping means creating an object where each category points to an array of matching items.`,code:`const products = [
  { name: 'Tea', category: 'drink' },
  { name: 'Coffee', category: 'drink' },
  { name: 'Bread', category: 'food' },
]

const grouped = products.reduce<Record<string, string[]>>((result, product) => {
  const items = result[product.category] ?? []
  return {
    ...result,
    [product.category]: [...items, product.name],
  }
}, {})

console.log(grouped)`,output:`{ drink: ["Tea", "Coffee"], food: ["Bread"] }`,challenge:`Group students by class name.`},{id:`algo-total-price`,sectionId:`algorithms`,title:`Total price calculation`,explanation:`Use reduce when many values need to become one value, like a cart total.`,code:`const cart = [
  { name: 'Keyboard', price: 100, quantity: 1 },
  { name: 'Cable', price: 10, quantity: 2 },
]

const total = cart.reduce((sum, item) => {
  return sum + item.price * item.quantity
}, 0)

console.log(total)`,output:`120`,challenge:`Add a third cart item and recalculate the total.`},{id:`algo-cart-quantity`,sectionId:`algorithms`,title:`Cart quantity logic`,explanation:`When adding to a cart, check if the item already exists. If it does, increase quantity; otherwise add it.`,code:`const cart = [{ id: 1, name: 'Tea', quantity: 1 }]
const product = { id: 1, name: 'Tea' }

const nextCart = cart.map((item) => {
  if (item.id === product.id) {
    return { ...item, quantity: item.quantity + 1 }
  }

  return item
})

console.log(nextCart)`,output:`[{ id: 1, name: "Tea", quantity: 2 }]`,challenge:`Handle the case where the product is not already in the cart.`}],si=[{id:`js-operators`,sectionId:`javascript`,title:`Operators`,explanation:`Operators combine or change values. You use them for math, assignment, comparison, and fallback values.`,code:`const total = 10 + 5
const isEnough = total >= 12
const label = isEnough ? 'enough' : 'not enough'

console.log(total, label)`,output:`15 enough`,challenge:`Create a total using + and a boolean using a comparison operator.`},{id:`js-comparisons`,sectionId:`javascript`,title:`Comparisons`,explanation:`Comparison operators return booleans. Prefer === and !== because they compare without hidden type conversion.`,code:`const age = 18

console.log(age === 18)
console.log(age !== 21)
console.log(age >= 18)`,output:`true
true
true`,challenge:`Create an isAdult boolean using a comparison.`},{id:`js-truthy-falsy`,sectionId:`javascript`,title:`Truthy and falsy values`,explanation:`JavaScript treats some values as false in conditions: false, 0, empty string, null, undefined, and NaN.`,code:`const name = ''

if (name) {
  console.log('Has name')
} else {
  console.log('Missing name')
}`,output:`Missing name`,challenge:`Use an if statement to check whether a text value is empty.`},{id:`js-conditionals`,sectionId:`javascript`,title:`Conditionals`,explanation:`Conditionals let your code choose different paths. Use if/else when the next step depends on a boolean.`,code:`const score = 82

if (score >= 70) {
  console.log('Pass')
} else {
  console.log('Try again')
}`,output:`Pass`,challenge:`Create a grade message from a score.`},{id:`js-loops`,sectionId:`javascript`,title:`Loops`,explanation:`Loops repeat work. for...of is beginner-friendly when you want to visit every item in an array.`,code:`const names = ['Ana', 'Ben', 'Cara']

for (const name of names) {
  console.log(name)
}`,output:`Ana
Ben
Cara`,challenge:`Loop over an array of numbers and log each number doubled.`},{id:`js-strings`,sectionId:`javascript`,title:`String methods`,explanation:`String methods help you clean, search, and transform text.`,code:`const email = '  ANA@EXAMPLE.COM '
const cleanEmail = email.trim().toLowerCase()

console.log(cleanEmail.includes('@'))`,output:`true`,challenge:`Trim and lowercase a username string.`},{id:`js-template-literals`,sectionId:`javascript`,title:`Template literals`,explanation:"Template literals use backticks and ${} to place values inside strings.",code:"const product = 'Tea'\nconst price = 4\n\nconsole.log(`${product} costs $${price}`)",output:`Tea costs $4`,challenge:`Create a sentence using a name and age with a template literal.`},{id:`js-type-conversion`,sectionId:`javascript`,title:`Type conversion`,explanation:`Type conversion changes a value from one type to another. This is common with form input, because input values are strings.`,code:`const inputValue = '42'
const numberValue = Number(inputValue)

console.log(numberValue + 8)`,output:`50`,challenge:`Convert a string number to a number and add 10.`},{id:`js-higher-order-functions`,sectionId:`javascript`,title:`Higher-order functions`,explanation:`A higher-order function receives a function or returns a function. Array methods like map and filter are examples.`,code:`function applyToNumber(number, action) {
  return action(number)
}

console.log(applyToNumber(5, (value) => value * 2))`,output:`10`,challenge:`Create a function that receives a value and a callback.`},{id:`js-recursion`,sectionId:`javascript`,title:`Recursion`,explanation:`Recursion is when a function calls itself. It needs a base case so it eventually stops.`,code:`function countdown(number) {
  if (number === 0) {
    return 'done'
  }

  return countdown(number - 1)
}

console.log(countdown(3))`,output:`done`,challenge:`Create a recursive function with a clear stopping condition.`},{id:`js-find-some-every`,sectionId:`javascript`,title:`find / some / every`,explanation:`find returns one matching item, some checks if at least one item matches, and every checks if all items match.`,code:`const prices = [10, 20, 30]

console.log(prices.find((price) => price > 15))
console.log(prices.some((price) => price > 25))
console.log(prices.every((price) => price > 5))`,output:`20
true
true`,challenge:`Use find, some, and every on an array of products.`},{id:`js-object-destructuring`,sectionId:`javascript`,title:`Object destructuring`,explanation:`Object destructuring pulls properties into variables. React props are often read this way.`,code:`const user = { name: 'Ana', role: 'admin' }
const { name, role } = user

console.log(name, role)`,output:`Ana admin`,challenge:`Destructure title and price from a product object.`},{id:`js-object-spread`,sectionId:`javascript`,title:`Object spread`,explanation:`Object spread copies properties into a new object. This helps avoid changing the original object.`,code:`const user = { name: 'Ana', role: 'user' }
const updatedUser = { ...user, role: 'admin' }

console.log(user.role)
console.log(updatedUser.role)`,output:`user
admin`,challenge:`Create a copied object with one changed property.`},{id:`js-optional-chaining`,sectionId:`javascript`,title:`Optional chaining`,explanation:`Optional chaining ?. safely reads nested properties that might be missing.`,code:`const user = { profile: { name: 'Ana' } }

console.log(user.profile?.name)
console.log(user.settings?.theme)`,output:`Ana
undefined`,challenge:`Safely read a nested property with optional chaining.`},{id:`js-modules`,sectionId:`javascript`,title:`Modules import/export`,explanation:`Modules let files share values. export sends code out of a file, and import brings it into another file.`,code:`// math.ts
export function add(a, b) {
  return a + b
}

// app.ts
// import { add } from './math'`,output:`The add function can be reused in another file.`,challenge:`Create a small exported helper function in a separate file.`},{id:`js-promises`,sectionId:`javascript`,title:`Promises`,explanation:`A Promise represents work that finishes later. It can resolve with a value or reject with an error.`,code:`const promise = Promise.resolve('Loaded')

promise.then((value) => {
  console.log(value)
})`,output:`Loaded`,challenge:`Create a Promise that resolves with a message.`},{id:`js-async-await`,sectionId:`javascript`,title:`async / await`,explanation:`async and await make promise code read more like step-by-step synchronous code.`,code:`async function loadMessage() {
  const message = await Promise.resolve('Loaded')
  return message
}

loadMessage().then(console.log)`,output:`Loaded`,challenge:`Create an async function that awaits a resolved promise.`},{id:`js-try-catch`,sectionId:`javascript`,title:`try / catch`,explanation:`try/catch handles errors so your program can recover instead of crashing immediately.`,code:`try {
  throw new Error('Something went wrong')
} catch (error) {
  console.log('Handled error')
}`,output:`Handled error`,challenge:`Use try/catch to return a fallback value when code fails.`},{id:`js-classes`,sectionId:`javascript`,title:`Classes`,explanation:`A class is a template for creating objects with shared methods. You will see classes in older React and many libraries.`,code:`class User {
  constructor(name) {
    this.name = name
  }

  greet() {
    return 'Hello ' + this.name
  }
}

console.log(new User('Ana').greet())`,output:`Hello Ana`,challenge:`Create a Product class with a method that returns its name.`},{id:`js-this`,sectionId:`javascript`,title:`this keyword`,explanation:`this is the object a function is called with. Arrow functions do not create their own this.`,code:`const user = {
  name: 'Ana',
  greet() {
    return 'Hello ' + this.name
  },
}

console.log(user.greet())`,output:`Hello Ana`,challenge:`Create an object method that uses this.`},{id:`js-set-map`,sectionId:`javascript`,title:`Set and Map`,explanation:`Set stores unique values. Map stores key/value pairs and can use more than strings as keys.`,code:`const uniqueIds = new Set([1, 1, 2])
const prices = new Map()
prices.set('tea', 4)

console.log([...uniqueIds])
console.log(prices.get('tea'))`,output:`[1, 2]
4`,challenge:`Use Set to remove duplicates from an array.`},{id:`js-json`,sectionId:`javascript`,title:`JSON`,explanation:`JSON is a text format for data. Use JSON.stringify to turn an object into text and JSON.parse to turn text back into data.`,code:`const user = { name: 'Ana' }
const text = JSON.stringify(user)
const parsed = JSON.parse(text)

console.log(parsed.name)`,output:`Ana`,challenge:`Stringify an object and parse it back.`},{id:`js-date`,sectionId:`javascript`,title:`Date basics`,explanation:`Date represents a point in time. It is useful for timestamps, formatting, and comparing dates.`,code:`const date = new Date('2026-06-04')

console.log(date.getFullYear())`,output:`2026`,challenge:`Create a Date and read its year.`},{id:`js-settimeout`,sectionId:`javascript`,title:`setTimeout`,explanation:`setTimeout runs a function later. It is a basic browser timing API and a useful way to understand delayed callbacks.`,code:`setTimeout(() => {
  console.log('Runs later')
}, 1000)

console.log('Runs first')`,output:`Runs first
Runs later`,challenge:`Use setTimeout to run a callback after a short delay.`},{id:`js-fetch`,sectionId:`javascript`,title:`fetch`,explanation:`fetch makes HTTP requests and returns a Promise. In React apps, you often fetch data inside an effect or data loader.`,code:`async function loadUser() {
  const response = await fetch('/user.json')
  const user = await response.json()
  return user
}`,output:`loadUser resolves to parsed JSON data.`,challenge:`Write the steps for fetching JSON with async/await.`},{id:`js-promise-all`,sectionId:`javascript`,title:`Promise.all`,explanation:`Promise.all waits for many promises at the same time and resolves when all of them succeed.`,code:`const userPromise = Promise.resolve('Ana')
const scorePromise = Promise.resolve(90)

Promise.all([userPromise, scorePromise]).then((values) => {
  console.log(values)
})`,output:`["Ana", 90]`,challenge:`Use Promise.all with two resolved promises.`},{id:`js-async-error-handling`,sectionId:`javascript`,title:`Async error handling`,explanation:`Async functions can throw errors. Use try/catch around await when you need a fallback or a user-friendly error state.`,code:`async function loadSafe() {
  try {
    const value = await Promise.reject('Failed')
    return value
  } catch {
    return 'Fallback'
  }
}`,output:`loadSafe resolves to Fallback.`,challenge:`Wrap an awaited promise in try/catch and return a fallback.`},{id:`js-dom-query-selector`,sectionId:`javascript`,title:`DOM querySelector`,explanation:`querySelector finds the first element that matches a CSS selector. It is one of the most common DOM selection methods.`,code:`const title = document.querySelector('h1')

console.log(title?.textContent)`,output:`Logs the h1 text when an h1 exists.`,challenge:`Select an element by class name using querySelector.`},{id:`js-dom-text-content`,sectionId:`javascript`,title:`DOM textContent`,explanation:`textContent reads or changes the text inside an element.`,code:`const message = document.querySelector('.message')

if (message) {
  message.textContent = 'Hello from JavaScript'
}`,output:`The .message element displays new text.`,challenge:`Change the text of a selected element.`},{id:`js-dom-events`,sectionId:`javascript`,title:`DOM events`,explanation:`addEventListener runs a callback when the user interacts with an element.`,code:`const button = document.querySelector('button')

button?.addEventListener('click', () => {
  console.log('Clicked')
})`,output:`Clicking the button logs Clicked.`,challenge:`Add a click listener to a button.`},{id:`js-dom-input-values`,sectionId:`javascript`,title:`DOM input values`,explanation:`Input elements store typed text in their value property. This is the DOM version of what React controlled inputs manage with state.`,code:`const input = document.querySelector('input')

input?.addEventListener('input', () => {
  console.log(input.value)
})`,output:`Typing logs the current input value.`,challenge:`Read an input value inside an input event listener.`},{id:`js-dom-classlist`,sectionId:`javascript`,title:`DOM classList`,explanation:`classList adds, removes, and toggles CSS classes on an element.`,code:`const panel = document.querySelector('.panel')

panel?.classList.add('active')
panel?.classList.toggle('open')`,output:`The element receives active and toggles open.`,challenge:`Toggle a class on a selected element.`},{id:`js-dom-create-elements`,sectionId:`javascript`,title:`Create DOM elements`,explanation:`createElement builds a new DOM node. append adds it to the page.`,code:`const list = document.querySelector('ul')
const item = document.createElement('li')

item.textContent = 'New item'
list?.append(item)`,output:`A new li appears at the end of the list.`,challenge:`Create a paragraph element and append it to the page.`},{id:`js-dom-render-list`,sectionId:`javascript`,title:`Render a DOM list`,explanation:`Rendering a list manually means looping over data, creating elements, and appending them to a container.`,code:`const products = ['Tea', 'Bread']
const list = document.querySelector('ul')

for (const product of products) {
  const item = document.createElement('li')
  item.textContent = product
  list?.append(item)
}`,output:`The ul receives Tea and Bread list items.`,challenge:`Render an array of names into li elements.`},{id:`js-dom-event-delegation`,sectionId:`javascript`,title:`Event delegation`,explanation:`Event delegation puts one listener on a parent and checks which child was clicked. This is useful for dynamic lists.`,code:`const list = document.querySelector('ul')

list?.addEventListener('click', (event) => {
  const target = event.target

  if (target instanceof HTMLLIElement) {
    console.log(target.textContent)
  }
})`,output:`Clicking a list item logs that item text.`,challenge:`Use one parent listener to handle clicks on child items.`},{id:`ts-any-unknown-never`,sectionId:`typescript`,title:`any / unknown / never`,explanation:`These three types are easy to confuse. any means TypeScript stops protecting you. unknown means the value could be anything, so you must check it before using it. never means this code path should not produce a value, usually because it throws an error or handles an impossible case.`,code:`// any: TypeScript allows anything, even unsafe code.
let unsafeValue: any = 'hello'
unsafeValue = 42

// unknown: check the value before using string methods.
function formatUnknown(value: unknown) {
  if (typeof value === 'string') {
    return value.toUpperCase()
  }

  return 'Not a string'
}

// never: this function does not return a normal value.
function fail(message: string): never {
  throw new Error(message)
}

console.log(formatUnknown('typescript'))
console.log(formatUnknown(42))`,output:`TYPESCRIPT
Not a string`,challenge:`Use unknown and narrow it before reading string methods. Then write a function that throws an error for impossible values.`,challengeStarter:`function formatUnknown(value) {
  // If value is a string, return it uppercase.
  // Otherwise return 'Not a string'.
}

function fail(message) {
  // Throw an Error with the message.
}`,challengeTests:[{name:`formats string values`,code:`return formatUnknown('typescript') === 'TYPESCRIPT'`},{name:`rejects non-string values`,code:`return formatUnknown(42) === 'Not a string'`},{name:`fail throws an error`,code:`try { fail('Stop'); return false } catch (error) { return error instanceof Error && error.message === 'Stop' }`}]},{id:`ts-tuples`,sectionId:`typescript`,title:`Tuples`,explanation:`A tuple is an array with fixed positions and known types. useState returns a tuple-like pair.`,code:`type Point = [number, number]

const point: Point = [10, 20]

console.log(point[0])`,output:`10`,challenge:`Create a tuple for a name and age.`},{id:`ts-readonly`,sectionId:`typescript`,title:`readonly`,explanation:`readonly marks values that should not be changed after creation.`,code:`type User = {
  readonly id: number
  name: string
}

const user: User = { id: 1, name: 'Ana' }
user.name = 'Ben'`,output:`name can change, id cannot be reassigned.`,challenge:`Create a type with one readonly property.`},{id:`ts-index-signatures`,sectionId:`typescript`,title:`Index signatures`,explanation:`Index signatures describe objects with dynamic keys, like lookup tables and count maps.`,code:`type Scores = {
  [studentName: string]: number
}

const scores: Scores = {
  Ana: 90,
  Ben: 82,
}`,output:`scores.Ana is a number.`,challenge:`Create a string-to-number lookup type.`},{id:`ts-keyof`,sectionId:`typescript`,title:`keyof`,explanation:`keyof creates a union of an object type’s property names.`,code:`type Product = {
  name: string
  price: number
}

type ProductKey = keyof Product`,output:`ProductKey is "name" | "price".`,challenge:`Create a keyof type from a User object.`},{id:`ts-utility-types`,sectionId:`typescript`,title:`Utility types`,explanation:`Utility types transform existing types. Common ones are Partial, Pick, Omit, and Record.`,code:`type Product = {
  id: number
  name: string
  price: number
}

type ProductDraft = Partial<Product>
type ProductPreview = Pick<Product, 'name' | 'price'>`,output:`ProductDraft makes properties optional. ProductPreview keeps only name and price.`,challenge:`Create a Pick type from a User type.`},{id:`ts-discriminated-unions`,sectionId:`typescript`,title:`Discriminated unions`,explanation:`A discriminated union uses a shared property to safely choose between object shapes.`,code:`type Result =
  | { status: 'success'; data: string }
  | { status: 'error'; message: string }

function getMessage(result: Result) {
  if (result.status === 'success') {
    return result.data
  }

  return result.message
}`,output:`TypeScript knows which property exists after checking status.`,challenge:`Create a loading/success/error union.`},{id:`ts-type-guards`,sectionId:`typescript`,title:`Type guards`,explanation:`A type guard is a function that checks a value and tells TypeScript the more specific type.`,code:`function isString(value: unknown): value is string {
  return typeof value === 'string'
}`,output:`After isString(value), TypeScript treats value as string.`,challenge:`Create a type guard for numbers.`},{id:`ts-promises`,sectionId:`typescript`,title:`Promise types`,explanation:`Promise<T> describes an async value that resolves to T.`,code:`async function getName(): Promise<string> {
  return 'Ana'
}`,output:`getName resolves to a string.`,challenge:`Type an async function that returns a number.`},{id:`react-form-validation`,sectionId:`react`,title:`Form validation`,explanation:`Form validation checks input before using it. In React, validation is usually derived from input state.`,code:`const [email, setEmail] = useState('')
const isValid = email.includes('@')

return <button disabled={!isValid}>Submit</button>`,output:`The button is disabled until the email contains @.`,challenge:`Create an isValid value from an input string.`},{id:`react-useref`,sectionId:`react`,title:`useRef`,explanation:`useRef stores a mutable value that does not cause a re-render. It can also point to a DOM element.`,code:`const inputRef = useRef<HTMLInputElement>(null)

function focusInput() {
  inputRef.current?.focus()
}`,output:`Calling focusInput focuses the input when it exists.`,challenge:`Create a ref and safely read current.`},{id:`react-usereducer`,sectionId:`react`,title:`useReducer`,explanation:`useReducer manages state with actions. It is useful when state changes have several named cases.`,code:`function reducer(count: number, action: 'increment' | 'decrement') {
  if (action === 'increment') return count + 1
  return count - 1
}`,output:`increment adds 1. decrement subtracts 1.`,challenge:`Create a reducer with add and remove actions.`},{id:`react-context`,sectionId:`react`,title:`Context`,explanation:`Context shares values with many components without passing props through every level.`,code:`const ThemeContext = createContext('light')

function Toolbar() {
  const theme = useContext(ThemeContext)
  return <p>{theme}</p>
}`,output:`Toolbar can read the nearest ThemeContext value.`,challenge:`Create a context idea for a logged-in user.`},{id:`react-usememo`,sectionId:`react`,title:`useMemo`,explanation:`useMemo caches an expensive calculated value until its dependencies change.`,code:`const visibleProducts = useMemo(() => {
  return products.filter((product) => product.inStock)
}, [products])`,output:`visibleProducts recalculates when products changes.`,challenge:`Memoize a filtered list.`},{id:`react-usecallback`,sectionId:`react`,title:`useCallback`,explanation:`useCallback caches a function reference. It is mainly useful when passing callbacks to memoized children.`,code:`const handleSave = useCallback(() => {
  saveProduct(productId)
}, [productId])`,output:`handleSave keeps the same reference until productId changes.`,challenge:`Create a callback that depends on one value.`},{id:`react-memo`,sectionId:`react`,title:`React.memo`,explanation:`React.memo can skip rendering a component when its props did not change.`,code:`const ProductRow = memo(function ProductRow({ name }: { name: string }) {
  return <li>{name}</li>
})`,output:`ProductRow can skip re-rendering when name is unchanged.`,challenge:`Wrap a small display component in memo.`},{id:`react-loading-error-empty`,sectionId:`react`,title:`Loading, error, and empty states`,explanation:`User interfaces should show clear states while data loads, when it fails, and when there is no data.`,code:`if (isLoading) return <p>Loading...</p>
if (error) return <p>Could not load products.</p>
if (products.length === 0) return <p>No products yet.</p>`,output:`The screen shows the right message for each state.`,challenge:`Write three conditional UI states for a list.`},{id:`rts-typed-props`,sectionId:`reactTypescript`,title:`Typed props`,explanation:`Typed props describe what a component must receive. This makes component usage easier to understand and safer to change.`,code:`type ProductCardProps = {
  name: string
  price: number
}

function ProductCard({ name, price }: ProductCardProps) {
  return <p>{name}: {price}</p>
}`,output:`ProductCard requires name as string and price as number.`,challenge:`Create a typed props object for a UserCard component.`},{id:`rts-children-reactnode`,sectionId:`reactTypescript`,title:`children with ReactNode`,explanation:`ReactNode is the usual type for children because children can be text, JSX, arrays, null, and more.`,code:`import type { ReactNode } from 'react'

type PanelProps = {
  children: ReactNode
}

function Panel({ children }: PanelProps) {
  return <section>{children}</section>
}`,output:`Panel can wrap different kinds of React content.`,challenge:`Create a typed Layout component that accepts children.`},{id:`rts-optional-props`,sectionId:`reactTypescript`,title:`Optional props`,explanation:`Optional props use ?. They are useful for labels, descriptions, callbacks, or visual options that are not always needed.`,code:`type BadgeProps = {
  label: string
  color?: string
}

function Badge({ label, color = 'blue' }: BadgeProps) {
  return <span>{label} - {color}</span>
}`,output:`color can be provided or default to blue.`,challenge:`Create an optional subtitle prop.`},{id:`rts-union-props`,sectionId:`reactTypescript`,title:`Union props`,explanation:`Union props limit a component to known variants, sizes, statuses, or modes.`,code:`type ButtonProps = {
  variant: 'primary' | 'secondary'
  label: string
}

function Button({ variant, label }: ButtonProps) {
  return <button data-variant={variant}>{label}</button>
}`,output:`variant can only be primary or secondary.`,challenge:`Create a status prop with loading, success, and error.`},{id:`rts-component-composition`,sectionId:`reactTypescript`,title:`Typed component composition`,explanation:`Composition stays clearer when each component has a small typed API.`,code:`type PageTitleProps = {
  title: string
}

function PageTitle({ title }: PageTitleProps) {
  return <h1>{title}</h1>
}`,output:`PageTitle receives one clear typed value.`,challenge:`Split a typed page into Title and Content components.`},{id:`rts-usestate-types`,sectionId:`reactTypescript`,title:`useState types`,explanation:`useState can infer simple types, but explicit types help when state starts empty or can be null.`,code:`type User = {
  id: number
  name: string
}

const [user, setUser] = useState<User | null>(null)`,output:`user can be a User object or null.`,challenge:`Create typed state for Product or null.`},{id:`rts-change-events`,sectionId:`reactTypescript`,title:`Input change events`,explanation:`React.ChangeEvent<HTMLInputElement> types an input event so event.target.value is known.`,code:`function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
  console.log(event.target.value)
}`,output:`event.target.value is typed as string.`,challenge:`Type an input onChange handler.`},{id:`rts-click-events`,sectionId:`reactTypescript`,title:`Click events`,explanation:`MouseEvent types click handlers. You can type the specific element, like HTMLButtonElement.`,code:`function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
  console.log(event.currentTarget.disabled)
}`,output:`currentTarget is typed as a button.`,challenge:`Type a button click handler.`},{id:`rts-useref-dom`,sectionId:`reactTypescript`,title:`useRef with DOM types`,explanation:`DOM refs need the element type and usually start as null.`,code:`const inputRef = useRef<HTMLInputElement | null>(null)

function focusInput() {
  inputRef.current?.focus()
}`,output:`TypeScript knows current can be an input or null.`,challenge:`Create a typed ref for a button element.`},{id:`rts-usereducer-actions`,sectionId:`reactTypescript`,title:`useReducer action types`,explanation:`Reducer actions are often discriminated unions. This makes every action shape explicit.`,code:`type Action =
  | { type: 'increment' }
  | { type: 'add'; amount: number }

function reducer(count: number, action: Action) {
  if (action.type === 'add') return count + action.amount
  return count + 1
}`,output:`TypeScript narrows the action after checking action.type.`,challenge:`Create add and remove reducer actions.`},{id:`rts-context-types`,sectionId:`reactTypescript`,title:`Typed context`,explanation:`Typed context makes shared app state safer, especially when many components read the same value.`,code:`type ThemeContextValue = {
  theme: 'light' | 'dark'
  setTheme: (theme: 'light' | 'dark') => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)`,output:`Consumers know the theme shape.`,challenge:`Create a typed auth context value.`},{id:`rts-custom-hook-types`,sectionId:`reactTypescript`,title:`Typed custom hooks`,explanation:`Custom hooks should return typed values so components know exactly what the hook provides.`,code:`function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue)
  const increment = () => setCount((value) => value + 1)

  return { count, increment }
}`,output:`TypeScript infers count as number and increment as function.`,challenge:`Create a typed useInput hook idea.`},{id:`rts-async-data-types`,sectionId:`reactTypescript`,title:`Typed async data`,explanation:`Async state often has loading, error, and data. Type each state so the UI handles all cases.`,code:`type Product = { id: number; name: string }

type ProductsState = {
  isLoading: boolean
  error: string | null
  data: Product[]
}`,output:`The UI can safely handle loading, error, and product data.`,challenge:`Create typed async state for users.`},{id:`rts-typed-list-rendering`,sectionId:`reactTypescript`,title:`Typed list rendering`,explanation:`Typed arrays make list rendering safer because each item has known properties.`,code:`type Product = {
  id: number
  name: string
}

function ProductList({ products }: { products: Product[] }) {
  return products.map((product) => <p key={product.id}>{product.name}</p>)
}`,output:`product.id and product.name are checked by TypeScript.`,challenge:`Create a typed UserList component.`},{id:`rts-generic-components`,sectionId:`reactTypescript`,title:`Generic components`,explanation:`Generic components can work with different item types while still keeping the render function typed.`,code:`type ListProps<T> = {
  items: T[]
  renderItem: (item: T) => React.ReactNode
}

function List<T>({ items, renderItem }: ListProps<T>) {
  return <>{items.map(renderItem)}</>
}`,output:`List can render many item types while preserving each item type.`,challenge:`Create a generic Select component idea.`},{id:`algo-factorial`,sectionId:`algorithms`,title:`Factorial`,explanation:`Factorial multiplies a number by every positive number below it. It is a classic recursion or loop exercise.`,code:`function factorial(number) {
  let total = 1

  for (let current = 2; current <= number; current++) {
    total = total * current
  }

  return total
}`,output:`factorial(5) returns 120.`,challenge:`Create a factorial function.`},{id:`algo-fibonacci`,sectionId:`algorithms`,title:`Fibonacci`,explanation:`Each Fibonacci number is the sum of the two before it. It teaches sequences and previous-value tracking.`,code:`function fibonacci(count) {
  const numbers = [0, 1]

  while (numbers.length < count) {
    numbers.push(numbers.at(-1) + numbers.at(-2))
  }

  return numbers.slice(0, count)
}`,output:`fibonacci(5) returns [0, 1, 1, 2, 3].`,challenge:`Create a function that returns the first n Fibonacci numbers.`},{id:`algo-linear-search`,sectionId:`algorithms`,title:`Linear search`,explanation:`Linear search checks each item until it finds a match. It works on unsorted data.`,code:`function includesName(names, searchName) {
  for (const name of names) {
    if (name === searchName) return true
  }

  return false
}`,output:`includesName(["Ana"], "Ana") returns true.`,challenge:`Create a linear search function.`},{id:`algo-binary-search`,sectionId:`algorithms`,title:`Binary search`,explanation:`Binary search works on sorted arrays by repeatedly cutting the search area in half.`,code:`function binarySearch(numbers, target) {
  let left = 0
  let right = numbers.length - 1

  while (left <= right) {
    const middle = Math.floor((left + right) / 2)

    if (numbers[middle] === target) return middle
    if (numbers[middle] < target) left = middle + 1
    else right = middle - 1
  }

  return -1
}`,output:`binarySearch([1, 3, 5], 5) returns 2.`,challenge:`Create binary search for a sorted number array.`},{id:`algo-stack`,sectionId:`algorithms`,title:`Stack`,explanation:`A stack is last-in, first-out. push adds to the top and pop removes from the top.`,code:`const stack = []

stack.push('first')
stack.push('second')

console.log(stack.pop())`,output:`second`,challenge:`Use an array like a stack.`},{id:`algo-queue`,sectionId:`algorithms`,title:`Queue`,explanation:`A queue is first-in, first-out. push adds to the back and shift removes from the front.`,code:`const queue = []

queue.push('first')
queue.push('second')

console.log(queue.shift())`,output:`first`,challenge:`Use an array like a queue.`},{id:`algo-flatten-array`,sectionId:`algorithms`,title:`Flatten array`,explanation:`Flattening turns nested arrays into one array. It is useful when grouped data needs to become a single list.`,code:`const groups = [[1, 2], [3, 4]]
const flat = groups.flat()

console.log(flat)`,output:`[1, 2, 3, 4]`,challenge:`Flatten a nested array one level.`},{id:`algo-merge-arrays`,sectionId:`algorithms`,title:`Merge arrays`,explanation:`Merging combines arrays. Spread syntax is the common beginner-friendly approach.`,code:`const first = [1, 2]
const second = [3, 4]
const merged = [...first, ...second]

console.log(merged)`,output:`[1, 2, 3, 4]`,challenge:`Merge two arrays without changing either original array.`},{id:`algo-sliding-window`,sectionId:`algorithms`,title:`Sliding window`,explanation:`Sliding window keeps track of a moving section of an array. It is useful for sums, averages, and repeated ranges.`,code:`function maxPairSum(numbers) {
  let best = -Infinity

  for (let index = 0; index < numbers.length - 1; index++) {
    best = Math.max(best, numbers[index] + numbers[index + 1])
  }

  return best
}`,output:`maxPairSum([1, 5, 2]) returns 6.`,challenge:`Find the biggest sum of two neighboring numbers.`}],ci=[{id:`logic-search-by-name`,sectionId:`logicPatterns`,title:`Search by name`,explanation:`Search logic usually lowercases the item name and the search text so matching is not case-sensitive.`,code:`const products = [{ name: 'Tea' }, { name: 'Bread' }]
const search = 'te'

const results = products.filter((product) =>
  product.name.toLowerCase().includes(search.toLowerCase()),
)

console.log(results)`,output:`[{ name: "Tea" }]`,challenge:`Search a product list by name.`},{id:`logic-sort-by-price`,sectionId:`logicPatterns`,title:`Sort by price`,explanation:`Sorting product lists often means copying the array first, then sorting by a numeric property.`,code:`const products = [
  { name: 'Monitor', price: 200 },
  { name: 'Cable', price: 10 },
]

const cheapestFirst = [...products].sort((a, b) => a.price - b.price)

console.log(cheapestFirst)`,output:`[{ name: "Cable", price: 10 }, { name: "Monitor", price: 200 }]`,challenge:`Sort products from cheapest to most expensive.`},{id:`logic-filter-by-category`,sectionId:`logicPatterns`,title:`Filter by category`,explanation:`Category filters keep only items whose category matches the selected category.`,code:`const products = [
  { name: 'Tea', category: 'drink' },
  { name: 'Bread', category: 'food' },
]

const food = products.filter((product) => product.category === 'food')

console.log(food)`,output:`[{ name: "Bread", category: "food" }]`,challenge:`Filter products by selected category.`},{id:`logic-group-by-category`,sectionId:`logicPatterns`,title:`Group by category`,explanation:`Grouping turns a flat list into an object where each key contains matching items.`,code:`const products = [
  { name: 'Tea', category: 'drink' },
  { name: 'Bread', category: 'food' },
]

const grouped = products.reduce((result, product) => {
  const items = result[product.category] ?? []
  return { ...result, [product.category]: [...items, product] }
}, {})

console.log(grouped)`,output:`{ drink: [{ name: "Tea", category: "drink" }], food: [{ name: "Bread", category: "food" }] }`,challenge:`Group products by category.`},{id:`logic-total-price`,sectionId:`logicPatterns`,title:`Total price calculation`,explanation:`Cart totals multiply price by quantity for each item, then add the results.`,code:`const cart = [
  { price: 100, quantity: 1 },
  { price: 10, quantity: 2 },
]

const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

console.log(total)`,output:`120`,challenge:`Calculate the total price of a cart.`},{id:`logic-cart-quantity`,sectionId:`logicPatterns`,title:`Cart quantity logic`,explanation:`Cart quantity logic checks whether an item already exists. Existing items increase quantity; new items are added.`,code:`function addToCart(cart, product) {
  const exists = cart.some((item) => item.id === product.id)

  if (!exists) {
    return [...cart, { ...product, quantity: 1 }]
  }

  return cart.map((item) =>
    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
  )
}`,output:`Existing product quantity increases. New product is added with quantity 1.`,challenge:`Add a product to a cart without mutating the old cart.`},{id:`logic-toggle-state`,sectionId:`logicPatterns`,title:`Toggle state`,explanation:`Toggle logic flips a boolean. It is used for menus, modals, checkboxes, and expanded panels.`,code:`let isOpen = false

isOpen = !isOpen

console.log(isOpen)`,output:`true`,challenge:`Flip a boolean value.`},{id:`logic-active-tab`,sectionId:`logicPatterns`,title:`Active tab logic`,explanation:`Tabs store the currently selected tab id and render content based on that id.`,code:`const tabs = ['overview', 'details', 'reviews']
let activeTab = 'overview'

activeTab = 'details'

console.log(tabs.includes(activeTab))`,output:`true`,challenge:`Store and validate an active tab id.`},{id:`logic-pagination`,sectionId:`logicPatterns`,title:`Pagination logic`,explanation:`Pagination uses page number and page size to slice a larger list into one visible page.`,code:`const items = [1, 2, 3, 4, 5]
const page = 2
const pageSize = 2
const start = (page - 1) * pageSize
const visible = items.slice(start, start + pageSize)

console.log(visible)`,output:`[3, 4]`,challenge:`Return the visible items for a page and page size.`},{id:`logic-form-validation`,sectionId:`logicPatterns`,title:`Form validation logic`,explanation:`Validation turns input values into booleans or error messages before the form is submitted.`,code:`const email = 'ana@example.com'
const password = 'secret123'

const errors = {
  email: email.includes('@') ? '' : 'Email is invalid',
  password: password.length >= 8 ? '' : 'Password is too short',
}

console.log(errors)`,output:`{ email: "", password: "" }`,challenge:`Create validation errors for email and password.`},{id:`logic-empty-state`,sectionId:`logicPatterns`,title:`Empty state logic`,explanation:`Empty state logic decides what to show when a list has no items after loading or filtering.`,code:`const products = []
const message = products.length === 0 ? 'No products found' : 'Products ready'

console.log(message)`,output:`No products found`,challenge:`Create a message for an empty list.`},{id:`logic-permission-check`,sectionId:`logicPatterns`,title:`Permission check logic`,explanation:`Permission checks decide whether a user can perform an action based on role or allowed permissions.`,code:`const user = { role: 'admin' }
const canDelete = user.role === 'admin'

console.log(canDelete)`,output:`true`,challenge:`Check whether a user can edit something.`},{id:`logic-normalize-by-id`,sectionId:`logicPatterns`,title:`Normalize by id`,explanation:`Normalizing turns an array into an object keyed by id. This makes updates and lookups easier.`,code:`const users = [{ id: 1, name: 'Ana' }]
const byId = users.reduce((result, user) => {
  return { ...result, [user.id]: user }
}, {})

console.log(byId[1].name)`,output:`Ana`,challenge:`Normalize an array of products by id.`},{id:`logic-update-by-id`,sectionId:`logicPatterns`,title:`Update item by id`,explanation:`Updating by id maps over a list and replaces only the matching item.`,code:`const users = [{ id: 1, name: 'Ana' }]
const updated = users.map((user) =>
  user.id === 1 ? { ...user, name: 'Ben' } : user,
)

console.log(updated)`,output:`[{ id: 1, name: "Ben" }]`,challenge:`Update one product in a list by id.`},{id:`logic-combine-filters`,sectionId:`logicPatterns`,title:`Combine filters`,explanation:`Real filtering often combines search text, category, price, and availability.`,code:`const products = [
  { name: 'Tea', category: 'drink', inStock: true },
  { name: 'Bread', category: 'food', inStock: false },
]

const visible = products.filter((product) => {
  return product.category === 'drink' && product.inStock
})

console.log(visible)`,output:`[{ name: "Tea", category: "drink", inStock: true }]`,challenge:`Combine two filters in one filter callback.`},{id:`logic-summary-counts`,sectionId:`logicPatterns`,title:`Summary counts`,explanation:`Summary counts calculate dashboard-style numbers from lists, like total items, completed items, or out-of-stock products.`,code:`const tasks = [
  { done: true },
  { done: false },
  { done: true },
]

const completed = tasks.filter((task) => task.done).length

console.log(completed)`,output:`2`,challenge:`Count how many items match a condition.`}],li=[...oi,...si,...ci].map(e=>({...e,...ai[e.id]}));function ui(){let[e,t]=(0,M.useState)(`javascript`),[n,r]=(0,M.useState)(`js-variables`),i=(0,M.useMemo)(()=>li.filter(t=>t.sectionId===e),[e]),a=ii.find(t=>t.id===e),o=i.find(e=>e.id===n)??i[0];function s(e){let n=li.find(t=>t.sectionId===e);t(e),n&&r(n.id)}return(0,P.jsx)(qn,{children:(0,P.jsxs)(Jn,{children:[(0,P.jsxs)(Yn,{children:[(0,P.jsx)(Xn,{children:`Study roadmap`}),(0,P.jsx)(Zn,{children:`Complete JavaScript, TypeScript, React + TypeScript, Algorithms and Logic Patterns`}),(0,P.jsx)(Qn,{children:`Choose a section, read one lesson, inspect the code, and try the challenge. The app is intentionally simple so each file is useful as study material.`}),(0,P.jsx)(ri,{sections:ii,selectedSectionId:e,onSelectSection:s})]}),(0,P.jsxs)($n,{children:[(0,P.jsxs)(er,{children:[(0,P.jsxs)(tr,{children:[(0,P.jsx)(nr,{children:a?.title}),(0,P.jsx)(rr,{children:a?.description}),(0,P.jsx)(ar,{children:`Open src/components and src/data to see how this screen is built.`})]}),(0,P.jsx)(ei,{lessons:i,lessonGroups:a?.lessonGroups??[],selectedLessonId:o.id,onSelectLesson:r})]}),(0,P.jsx)(ir,{"aria-label":`Selected lesson`,children:(0,P.jsx)(Jr,{lesson:o})})]})]})})}var di=Kn`
  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    overflow-x: hidden;
    font-family:
      Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont,
      'Segoe UI', sans-serif;
  }

  button,
  input,
  textarea,
  select {
    font: inherit;
  }

  code {
    font-family:
      ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  }
`;(0,Ge.createRoot)(document.getElementById(`root`)).render((0,P.jsxs)(M.StrictMode,{children:[(0,P.jsx)(di,{}),(0,P.jsx)(ui,{})]}));