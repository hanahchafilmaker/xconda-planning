var e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var t=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function x(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var S=x.prototype=new b;S.constructor=x,_(S,y.prototype),S.isPureReactComponent=!0;var ee=Array.isArray;function C(){}var w={H:null,A:null,T:null,S:null},T=Object.prototype.hasOwnProperty;function E(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function te(e,t){return E(e.type,t,e.props)}function ne(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function re(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var ie=/\/+/g;function ae(e,t){return typeof e==`object`&&e&&e.key!=null?re(``+e.key):t.toString(36)}function oe(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(C,C):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function se(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,se(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+ae(e,0):a,ee(o)?(i=``,c!=null&&(i=c.replace(ie,`$&/`)+`/`),se(o,r,i,``,function(e){return e})):o!=null&&(ne(o)&&(o=te(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ie,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(ee(e))for(var u=0;u<e.length;u++)a=e[u],s=l+ae(a,u),c+=se(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+ae(a,u++),c+=se(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return se(oe(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function ce(e,t,n){if(e==null)return e;var r=[],i=0;return se(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function le(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var ue=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function de(e){var t=w.T,n={};n.types=t===null?null:t.types,w.T=n;try{var r=e(),i=w.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(C,ue)}catch(e){ue(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),w.T=t}}function fe(e){var t=w.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else de(fe.bind(null,e))}var pe={map:ce,forEach:function(e,t,n){ce(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ce(e,function(){t++}),t},toArray:function(e){return ce(e,function(e){return e})||[]},only:function(e){if(!ne(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=pe,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=x,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return w.H.useMemoCache(e)}},e.addTransitionType=fe,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!T.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return E(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)T.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return E(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=ne,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:le}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=de,e.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},e.use=function(e){return w.H.use(e)},e.useActionState=function(e,t,n){return w.H.useActionState(e,t,n)},e.useCallback=function(e,t){return w.H.useCallback(e,t)},e.useContext=function(e){return w.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return w.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return w.H.useEffect(e,t)},e.useEffectEvent=function(e){return w.H.useEffectEvent(e)},e.useId=function(){return w.H.useId()},e.useImperativeHandle=function(e,t,n){return w.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return w.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return w.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return w.H.useMemo(e,t)},e.useOptimistic=function(e,t){return w.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return w.H.useReducer(e,t,n)},e.useRef=function(e){return w.H.useRef(e)},e.useState=function(e){return w.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return w.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return w.H.useTransition()},e.version=`19.3.1`})),n=e(((e,n)=>{n.exports=t()})),r=e((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,te());else{var t=n(l);t!==null&&ie(x,t.startTime-e)}}}var S=!1,ee=-1,C=5,w=-1;function T(){return g?!0:!(e.unstable_now()-w<C)}function E(){if(g=!1,S){var t=e.unstable_now();w=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(ee),ee=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&T());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ie(x,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?te():S=!1}}}var te;if(typeof y==`function`)te=function(){y(E)};else if(typeof MessageChannel<`u`){var ne=new MessageChannel,re=ne.port2;ne.port1.onmessage=E,te=function(){re.postMessage(null)}}else te=function(){_(E,0)};function ie(t,n){ee=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):C=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(ee),ee=-1):h=!0,ie(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,te()))),r},e.unstable_shouldYield=T,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),i=e(((e,t)=>{t.exports=r()})),a=e((e=>{var t=n();function r(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function i(){}var a={d:{f:i,r:function(){throw Error(r(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},o=Symbol.for(`react.portal`),s=Symbol.for(`react.recoverable`),c=Symbol.for(`react.optimistic_key`);function l(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:r==null?null:r===c?c:``+r,children:e,containerInfo:t,implementation:n}}var u=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,e.browser=function(e){return{$$typeof:s,_reason:e}},e.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(r(299));return l(e,t,null,n)},e.flushSync=function(e){var t=u.T,n=a.p;try{if(u.T=null,a.p=2,e)return e()}finally{u.T=t,a.p=n,a.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,a.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&a.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),i=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?a.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:i,fetchPriority:o}):n===`script`&&a.d.X(e,{crossOrigin:r,integrity:i,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);a.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??a.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);a.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);a.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else a.d.m(e)}},e.requestFormReset=function(e){a.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return u.H.useFormState(e,t,n)},e.useFormStatus=function(){return u.H.useHostTransitionStatus()},e.version=`19.3.1`})),o=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=a()})),s=e((e=>{var t=i(),r=n(),a=o();function s(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function c(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function l(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function u(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function d(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function f(e){if(l(e)!==e)throw Error(s(188))}function p(e){var t=e.alternate;if(!t){if(t=l(e),t===null)throw Error(s(188));return t===e?e:null}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var a=i.alternate;if(a===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===n)return f(i),e;if(a===r)return f(i),t;a=a.sibling}throw Error(s(188))}if(n.return!==r.return)n=i,r=a;else{for(var o=!1,c=i.child;c;){if(c===n){o=!0,n=i,r=a;break}if(c===r){o=!0,r=i,n=a;break}c=c.sibling}if(!o){for(c=a.child;c;){if(c===n){o=!0,n=a,r=i;break}if(c===r){o=!0,r=a,n=i;break}c=c.sibling}if(!o)throw Error(s(189))}}if(n.alternate!==r)throw Error(s(190))}if(n.tag!==3)throw Error(s(188));return n.stateNode.current===n?e:t}function m(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=m(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var x=null,S=null;function ee(e,t,n){return e===n||e===t&&(x=e,!0)}function C(e,t,n){return e===n?(S=e,!1):e===t&&(S!==null&&(x=e),!0)}function w(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function T(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var E=Object.assign,te=Symbol.for(`react.element`),ne=Symbol.for(`react.transitional.element`),re=Symbol.for(`react.portal`),ie=Symbol.for(`react.fragment`),ae=Symbol.for(`react.strict_mode`),oe=Symbol.for(`react.profiler`),se=Symbol.for(`react.consumer`),ce=Symbol.for(`react.context`),le=Symbol.for(`react.forward_ref`),ue=Symbol.for(`react.suspense`),de=Symbol.for(`react.suspense_list`),fe=Symbol.for(`react.memo`),pe=Symbol.for(`react.lazy`),me=Symbol.for(`react.activity`),he=Symbol.for(`react.legacy_hidden`),ge=Symbol.for(`react.memo_cache_sentinel`),_e=Symbol.for(`react.view_transition`),ve=Symbol.for(`react.recoverable`),ye=Symbol.iterator;function be(e){return typeof e!=`object`||!e?null:(e=ye&&e[ye]||e[`@@iterator`],typeof e==`function`?e:null)}var xe=Symbol.for(`react.client.reference`);function Se(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===xe?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case ie:return`Fragment`;case oe:return`Profiler`;case ae:return`StrictMode`;case ue:return`Suspense`;case de:return`SuspenseList`;case me:return`Activity`;case _e:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case re:return`Portal`;case ce:return e.displayName||`Context`;case se:return(e._context.displayName||`Context`)+`.Consumer`;case le:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case fe:return t=e.displayName||null,t===null?Se(e.type)||`Memo`:t;case pe:t=e._payload,e=e._init;try{return Se(e(t))}catch{}}return null}var Ce=Array.isArray,D=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,O=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,we={pending:!1,data:null,method:null,action:null},Te=[],Ee=-1;function De(e){return{current:e}}function Oe(e){0>Ee||(e.current=Te[Ee],Te[Ee]=null,Ee--)}function k(e,t){Ee++,Te[Ee]=e.current,e.current=t}var ke=De(null),Ae=De(null),je=De(null),Me=De(null);function Ne(e,t){switch(k(je,t),k(Ae,e),k(ke,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}Oe(ke),k(ke,e)}function Pe(){Oe(ke),Oe(Ae),Oe(je)}function Fe(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,k(Me,e)),t=ke.current;var n=dp(t,e.type);t!==n&&(k(Ae,e),k(ke,n))}function Ie(e){Ae.current===e&&(Oe(ke),Oe(Ae)),Me.current===e&&(Oe(Me),sh._currentValue=we)}var Le,Re;function ze(e){if(Le===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Le=t&&t[1]||``,Re=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Le+e+Re}var Be=!1;function Ve(e,t){if(!e||Be)return``;Be=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Be=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?ze(n):``}function He(e,t){switch(e.tag){case 26:case 27:case 5:return ze(e.type);case 16:return ze(`Lazy`);case 13:return e.child!==t&&t!==null?ze(`Suspense Fallback`):ze(`Suspense`);case 19:return ze(`SuspenseList`);case 0:case 15:return Ve(e.type,!1);case 11:return Ve(e.type.render,!1);case 1:return Ve(e.type,!0);case 31:return ze(`Activity`);case 30:return ze(`ViewTransition`);default:return``}}function Ue(e){try{var t=``,n=null;do t+=He(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var We=Object.prototype.hasOwnProperty,Ge=t.unstable_scheduleCallback,Ke=t.unstable_cancelCallback,qe=t.unstable_shouldYield,Je=t.unstable_requestPaint,Ye=t.unstable_now,Xe=t.unstable_getCurrentPriorityLevel,Ze=t.unstable_ImmediatePriority,Qe=t.unstable_UserBlockingPriority,$e=t.unstable_NormalPriority,et=t.unstable_LowPriority,tt=t.unstable_IdlePriority,nt=t.log,rt=t.unstable_setDisableYieldValue,it=null,at=null;function ot(e){if(typeof nt==`function`&&rt(e),at&&typeof at.setStrictMode==`function`)try{at.setStrictMode(it,e)}catch{}}var st=Math.clz32?Math.clz32:ut,ct=Math.log,lt=Math.LN2;function ut(e){return e>>>=0,e===0?32:31-(ct(e)/lt|0)|0}var dt=256,ft=262144,pt=4194304;function mt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function ht(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=mt(n))):i=mt(o):i=mt(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=mt(n))):i=mt(o)):i=mt(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function gt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function _t(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-st(n),i=1<<r;t|=e[r],n&=~i}return t}function vt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function yt(){var e=pt;return pt<<=1,!(pt&62914560)&&(pt=4194304),e}function bt(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function xt(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function St(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-st(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&Ct(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function Ct(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-st(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function wt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-st(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function Tt(e,t){var n=t&-t;return n=n&42?1:Et(n),(n&(e.suspendedLanes|t))===0?n:0}function Et(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function Dt(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function Ot(){var e=O.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function kt(e,t){var n=O.p;try{return O.p=e,t()}finally{O.p=n}}var At=Math.random().toString(36).slice(2),jt=`__reactFiber$`+At,Mt=`__reactProps$`+At,Nt=`__reactContainer$`+At,Pt=`__reactEvents$`+At,Ft=`__reactListeners$`+At,It=`__reactHandles$`+At,Lt=`__reactResources$`+At,Rt=`__reactMarker$`+At,zt=`__reactLoad$`+At;function Bt(e){delete e[jt],delete e[Mt],delete e[Ft],delete e[It]}function Vt(e){var t;if(t=e[jt])return t;for(var n=e.parentNode;n;){if(t=n[Nt]||n[jt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[jt])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Ht(e){if(e=e[jt]||e[Nt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Ut(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(s(33))}function Wt(e){var t=e[Lt];return t||=e[Lt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function Gt(e){e[Rt]=!0}function Kt(e){e[zt]=void 0}var qt=new Set,Jt={};function Yt(e,t){Xt(e,t),Xt(e+`Capture`,t)}function Xt(e,t){for(Jt[e]=t,e=0;e<t.length;e++)qt.add(t[e])}var Zt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Qt={},$t={};function en(e){return We.call($t,e)?!0:We.call(Qt,e)?!1:Zt.test(e)?$t[e]=!0:(Qt[e]=!0,!1)}var A=!1;function tn(){var e=A;return A=!1,e}function nn(e,t,n){if(en(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function rn(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function an(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function on(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function sn(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function cn(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function ln(e){if(!e._valueTracker){var t=sn(e)?`checked`:`value`;e._valueTracker=cn(e,t,``+e[t])}}function un(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=sn(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var dn=/[\n"\\]/g;function fn(e){return e.replace(dn,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function pn(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+on(t)):e.value!==``+on(t)&&(e.value=``+on(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):hn(e,on(n)):o===`number`&&e.value==t?hn(e,on(e.value)):hn(e,on(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+on(s):e.removeAttribute(`name`)}function mn(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){ln(e);return}n=n==null?``:``+on(n),t=t==null?n:``+on(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),ln(e)}function hn(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function gn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+on(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function _n(e,t,n){t!=null&&(t=``+on(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+on(n)}function vn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(s(92));if(Ce(r)){if(1<r.length)throw Error(s(93));r=r[0]}n=r}n??=``,t=n}n=on(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),ln(e)}function yn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var bn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function xn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||bn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function Sn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(s(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,A=!0);for(var i in t)r=t[i],t.hasOwnProperty(i)&&n[i]!==r&&(xn(e,i,r),A=!0)}else for(var a in t)t.hasOwnProperty(a)&&xn(e,a,t[a])}function Cn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var wn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),Tn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function En(e){return Tn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function Dn(){}var On=null;function kn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var An=null,jn=null;function Mn(e){var t=Ht(e);if(t&&(e=t.stateNode)){var n=e[Mt]||null;switch(e=t.stateNode,t.type){case`input`:if(pn(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+fn(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=r[Mt]||null;if(!i)throw Error(s(90));pn(r,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&un(r)}break;case`textarea`:_n(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&gn(e,!!n.multiple,t,!1)}}}var Nn=!1;function Pn(e,t,n){if(Nn)return e(t,n);Nn=!0;try{return e(t)}finally{if(Nn=!1,(An!==null||jn!==null)&&(zd(),An&&(t=An,e=jn,jn=An=null,Mn(t),e)))for(t=0;t<e.length;t++)Mn(e[t])}}function Fn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Mt]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(s(231,t,typeof n));return n}var In=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Ln=!1;if(In)try{var Rn={};Object.defineProperty(Rn,"passive",{get:function(){Ln=!0}}),window.addEventListener(`test`,Rn,Rn),window.removeEventListener(`test`,Rn,Rn)}catch{Ln=!1}var zn=null,Bn=null,Vn=null;function Hn(){if(Vn)return Vn;var e,t=Bn,n=t.length,r,i=`value`in zn?zn.value:zn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Vn=i.slice(e,1<r?1-r:void 0)}function Un(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Wn(){return!0}function Gn(){return!1}function Kn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Wn:Gn,this.isPropagationStopped=Gn,this}return E(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Wn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Wn)},persist:function(){},isPersistent:Wn}),t}var qn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Jn=Kn(qn),Yn=E({},qn,{view:0,detail:0}),Xn=Kn(Yn),Zn,Qn,$n,er=E({},Yn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:dr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==$n&&($n&&e.type===`mousemove`?(Zn=e.screenX-$n.screenX,Qn=e.screenY-$n.screenY):Qn=Zn=0,$n=e),Zn)},movementY:function(e){return`movementY`in e?e.movementY:Qn}}),tr=Kn(er),nr=Kn(E({},er,{dataTransfer:0})),rr=Kn(E({},Yn,{relatedTarget:0})),ir=Kn(E({},qn,{animationName:0,elapsedTime:0,pseudoElement:0})),ar=Kn(E({},qn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),or=Kn(E({},qn,{data:0})),sr={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},cr={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},lr={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function ur(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=lr[e])?!!t[e]:!1}function dr(){return ur}var fr=Kn(E({},Yn,{key:function(e){if(e.key){var t=sr[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Un(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?cr[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:dr,charCode:function(e){return e.type===`keypress`?Un(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Un(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),pr=Kn(E({},er,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),mr=Kn(E({},qn,{submitter:0})),hr=Kn(E({},Yn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:dr})),gr=Kn(E({},qn,{propertyName:0,elapsedTime:0,pseudoElement:0})),_r=Kn(E({},er,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),vr=Kn(E({},qn,{newState:0,oldState:0,source:0})),yr=[9,13,27,32],br=In&&`CompositionEvent`in window,xr=null;In&&`documentMode`in document&&(xr=document.documentMode);var Sr=In&&`TextEvent`in window&&!xr,Cr=In&&(!br||xr&&8<xr&&11>=xr),wr=` `,Tr=!1;function Er(e,t){switch(e){case`keyup`:return yr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function Dr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var Or=!1;function kr(e,t){switch(e){case`compositionend`:return Dr(t);case`keypress`:return t.which===32?(Tr=!0,wr):null;case`textInput`:return e=t.data,e===wr&&Tr?null:e;default:return null}}function Ar(e,t){if(Or)return e===`compositionend`||!br&&Er(e,t)?(e=Hn(),Vn=Bn=zn=null,Or=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return Cr&&t.locale!==`ko`?null:t.data;default:return null}}var jr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Mr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!jr[e.type]:t===`textarea`}function Nr(e,t,n,r){An?jn?jn.push(r):jn=[r]:An=r,t=Jf(t,`onChange`),0<t.length&&(n=new Jn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var Pr=null,Fr=null;function Ir(e){Vf(e,0)}function Lr(e){if(un(Ut(e)))return e}function Rr(e,t){if(e===`change`)return t}var zr=!1;if(In){var Br;if(In){var Vr=`oninput`in document;if(!Vr){var Hr=document.createElement(`div`);Hr.setAttribute(`oninput`,`return;`),Vr=typeof Hr.oninput==`function`}Br=Vr}else Br=!1;zr=Br&&(!document.documentMode||9<document.documentMode)}function Ur(){Pr&&(Pr.detachEvent(`onpropertychange`,Wr),Fr=Pr=null)}function Wr(e){if(e.propertyName===`value`&&Lr(Fr)){var t=[];Nr(t,Fr,e,kn(e)),Pn(Ir,t)}}function Gr(e,t,n){e===`focusin`?(Ur(),Pr=t,Fr=n,Pr.attachEvent(`onpropertychange`,Wr)):e===`focusout`&&Ur()}function Kr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Lr(Fr)}function qr(e,t){if(e===`click`)return Lr(t)}function Jr(e,t){if(e===`input`||e===`change`)return Lr(t)}function Yr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Xr=typeof Object.is==`function`?Object.is:Yr;function Zr(e,t){if(Xr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!We.call(t,i)||!Xr(e[i],t[i]))return!1}return!0}function Qr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function $r(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ei(e,t){var n=$r(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=$r(n)}}function ti(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ti(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ni(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Qr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Qr(e.document)}return t}function ri(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var ii=In&&`documentMode`in document&&11>=document.documentMode,ai=null,oi=null,si=null,ci=!1;function li(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ci||ai==null||ai!==Qr(r)||(r=ai,`selectionStart`in r&&ri(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),si&&Zr(si,r)||(si=r,r=Jf(oi,`onSelect`),0<r.length&&(t=new Jn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=ai)))}function ui(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var di={animationend:ui(`Animation`,`AnimationEnd`),animationiteration:ui(`Animation`,`AnimationIteration`),animationstart:ui(`Animation`,`AnimationStart`),transitionrun:ui(`Transition`,`TransitionRun`),transitionstart:ui(`Transition`,`TransitionStart`),transitioncancel:ui(`Transition`,`TransitionCancel`),transitionend:ui(`Transition`,`TransitionEnd`)},fi={},pi={};In&&(pi=document.createElement(`div`).style,`AnimationEvent`in window||(delete di.animationend.animation,delete di.animationiteration.animation,delete di.animationstart.animation),`TransitionEvent`in window||delete di.transitionend.transition);function mi(e){if(fi[e])return fi[e];if(!di[e])return e;var t=di[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in pi)return fi[e]=t[n];return e}var hi=mi(`animationend`),gi=mi(`animationiteration`),_i=mi(`animationstart`),vi=mi(`transitionrun`),yi=mi(`transitionstart`),bi=mi(`transitioncancel`),xi=mi(`transitionend`),Si=new Map,Ci=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);Ci.push(`scrollEnd`);function wi(e,t){Si.set(e,t),Yt(t,[e])}var Ti=0;function Ei(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=Ti++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function Di(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function Oi(e,t){return e=Di(e),t=Di(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var ki=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Ai=[],ji=0,Mi=0;function Ni(){for(var e=ji,t=Mi=ji=0;t<e;){var n=Ai[t];Ai[t++]=null;var r=Ai[t];Ai[t++]=null;var i=Ai[t];Ai[t++]=null;var a=Ai[t];if(Ai[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Li(n,i,a)}}function Pi(e,t,n,r){Ai[ji++]=e,Ai[ji++]=t,Ai[ji++]=n,Ai[ji++]=r,Mi|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Fi(e,t,n,r){return Pi(e,t,n,r),Ri(e)}function Ii(e,t){return Pi(e,null,null,t),Ri(e)}function Li(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-st(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function Ri(e){if(50<kd)throw kd=0,Ad=null,Error(s(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var zi={};function Bi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Vi(e,t,n,r){return new Bi(e,t,n,r)}function Hi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ui(e,t){var n=e.alternate;return n===null?(n=Vi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Wi(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Gi(e,t,n,r,i,a){var o=0;if(r=e,typeof r==`function`)Hi(r)&&(o=1);else if(typeof r==`string`)o=qm(e,n,ke.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case me:return e=Vi(31,n,t,i),e.elementType=me,e.lanes=a,e;case ie:return Ki(n.children,i,a,t);case ae:o=8,i|=24;break;case oe:return e=Vi(12,n,t,i|2),e.elementType=oe,e.lanes=a,e;case ue:return e=Vi(13,n,t,i),e.elementType=ue,e.lanes=a,e;case de:return e=Vi(19,n,t,i),e.elementType=de,e.lanes=a,e;case he:case _e:return e=i|32,e=Vi(30,n,t,e),e.elementType=_e,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case ce:o=10;break e;case se:o=9;break e;case le:o=11;break e;case fe:o=14;break e;case pe:o=16,r=null;break e}o=29,n=Error(s(130,e===null?`null`:typeof e,``)),r=null}return t=Vi(o,n,t,i),t.elementType=e,t.type=r,t.lanes=a,t}function Ki(e,t,n,r){return e=Vi(7,e,r,t),e.lanes=n,e}function qi(e,t,n){return e=Vi(6,e,null,t),e.lanes=n,e}function Ji(e){var t=Vi(18,null,null,0);return t.stateNode=e,t}function Yi(e,t,n){return t=Vi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Xi=new WeakMap;function Zi(e,t){if(typeof e==`object`&&e){var n=Xi.get(e);return n===void 0?(t={value:e,source:t,stack:Ue(t)},Xi.set(e,t),t):n}return{value:e,source:t,stack:Ue(t)}}var Qi=[],$i=0,ea=null,ta=0,na=[],ra=0,ia=null,aa=1,oa=``;function sa(e,t){Qi[$i++]=ta,Qi[$i++]=ea,ea=e,ta=t}function ca(e,t,n){na[ra++]=aa,na[ra++]=oa,na[ra++]=ia,ia=e;var r=aa;e=oa;var i=32-st(r)-1;r&=~(1<<i),n+=1;var a=32-st(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,aa=1<<32-st(t)+i|n<<i|r,oa=a+e}else aa=1<<a|n<<i|r,oa=e}function la(e){e.return!==null&&(sa(e,1),ca(e,1,0))}function ua(e){for(;e===ea;)ea=Qi[--$i],Qi[$i]=null,ta=Qi[--$i],Qi[$i]=null;for(;e===ia;)ia=na[--ra],na[ra]=null,oa=na[--ra],na[ra]=null,aa=na[--ra],na[ra]=null}function da(e,t){na[ra++]=aa,na[ra++]=oa,na[ra++]=ia,aa=t.id,oa=t.overflow,ia=e}var j=null,M=null,N=!1,fa=null,pa=!1,ma=Error(s(519));function ha(e){throw xa(Zi(Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),ma}function ga(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[jt]=e,t[Mt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),mn(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),vn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=Dn),t=!0):t=!1,t||ha(e,!0)}function _a(e){for(j=e.return;j;)switch(j.tag){case 5:case 31:case 13:pa=!1;return;case 27:case 3:pa=!0;return;default:j=j.return}}function va(e){if(e!==j)return!1;if(!N)return _a(e),N=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&M&&ha(e),_a(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(317));M=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(317));M=dm(e)}else t===27?(t=M,Sp(e.type)?(e=um,um=null,M=e):M=t):M=j?lm(e.stateNode.nextSibling):null;return!0}function ya(){M=j=null,N=!1}function ba(){var e=fa;return e!==null&&(pd===null?pd=e:pd.push.apply(pd,e),fa=null),e}function xa(e){fa===null?fa=[e]:fa.push(e)}var Sa=De(null),Ca=null,wa=null;function Ta(e,t,n){k(Sa,t._currentValue),t._currentValue=n}function Ea(e){e._currentValue=Sa.current,Oe(Sa)}function Da(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Oa(e,t,n,r){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var a=i.dependencies;if(a!==null){var o=i.child;a=a.firstContext;e:for(;a!==null;){var c=a;a=i;for(var l=0;l<t.length;l++)if(c.context===t[l]){a.lanes|=n,c=a.alternate,c!==null&&(c.lanes|=n),Da(a.return,n,e),r||(o=null);break e}a=c.next}}else if(i.tag===18){if(o=i.return,o===null)throw Error(s(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Da(o,n,e),o=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,o=i.alternate,o!==null&&(o.lanes|=n),Da(i.return,n,e),o=i.child,o=o===null?null:o.sibling):o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}}function ka(e,t,n,r){e=null;for(var i=t,a=!1;i!==null;){if(!a){if(i.flags&524288)a=!0;else if(i.flags&262144)break}if(i.tag===10){var o=i.alternate;if(o===null)throw Error(s(387));if(o=o.memoizedProps,o!==null){var c=i.type;Xr(i.pendingProps.value,o.value)||(e===null?e=[c]:e.push(c))}}else if(i===Me.current){if(o=i.alternate,o===null)throw Error(s(387));o.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}i=i.return}return e!==null&&Oa(t,e,n,r),t.flags|=262144,e!==null}function Aa(e){for(e=e.firstContext;e!==null;){if(!Xr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ja(e){Ca=e,wa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ma(e){return Pa(Ca,e)}function Na(e,t){return Ca===null&&ja(e),Pa(e,t)}function Pa(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},wa===null){if(e===null)throw Error(s(308));wa=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else wa=wa.next=t;return n}var Fa=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Ia=t.unstable_scheduleCallback,La=t.unstable_NormalPriority,P={$$typeof:ce,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ra(){return{controller:new Fa,data:new Map,refCount:0}}function za(e){e.refCount--,e.refCount===0&&Ia(La,function(){e.controller.abort()})}function Ba(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Va=null;function Ha(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ua=null,Wa=0,Ga=0,Ka=null;function qa(e,t){if(Ua===null){var n=Ua=[];Wa=0,Ga=Pf(),Ka={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Wa++,t.then(Ja,Ja),t}function Ja(){if(--Wa===0&&(Va=null,Ua!==null)){Ka!==null&&(Ka.status=`fulfilled`);var e=Ua;Ua=null,Ga=0,Ka=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Ya(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Xa=D.S;D.S=function(e,t){if(gd=Ye(),typeof t==`object`&&t&&typeof t.then==`function`&&qa(e,t),Va!==null)for(var n=bf;n!==null;)Ba(n,Va),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Ba(r,n),r=r.next;if(Ga!==0){r=Va,r===null&&(r=Va=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Xa!==null&&Xa(e,t)};var Za=De(null);function Qa(){var e=Za.current;return e===null?G.pooledCache:e}function $a(e,t){t===null?k(Za,Za.current):k(Za,t.pool)}function eo(){var e=Qa();return e===null?null:{parent:P._currentValue,pool:e}}var to=Error(s(460)),no=Error(s(474)),ro=Error(s(542)),io={then:function(){}};function ao(e){return e=e.status,e===`fulfilled`||e===`rejected`}function oo(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Dn,Dn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,uo(e),e===void 0&&!(`reason`in t)?Error(s(600)):e;default:if(typeof t.status==`string`)t.then(Dn,Dn);else{if(e=G,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,uo(e),e}throw co=t,to}}function so(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(co=e,to):e}}var co=null;function lo(){if(co===null)throw Error(s(459));var e=co;return co=null,e}function uo(e){if(e===to||e===ro)throw Error(s(483))}var fo=null,po=0;function mo(e){var t=po;return po+=1,fo===null&&(fo=[]),oo(fo,e,t)}function ho(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function go(e,t){throw t.$$typeof===te?Error(s(525)):(e=Object.prototype.toString.call(t),Error(s(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function _o(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function i(e,t){return e=Ui(e,t),e.index=0,e.sibling=null,e}function a(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function o(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=qi(n,e.mode,r),t.return=e,t):(t=i(t,n),t.return=e,t)}function l(e,t,n,r){var a=n.type;return a===ie?(e=d(e,t,n.props.children,r,n.key),ho(e,n),e):t!==null&&(t.elementType===a||typeof a==`object`&&a&&a.$$typeof===pe&&so(a)===t.type)?(t=i(t,n.props),ho(t,n),t.return=e,t):(t=Gi(n.type,n.key,n.props,null,e.mode,r),ho(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Yi(n,e.mode,r),t.return=e,t):(t=i(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,a){return t===null||t.tag!==7?(t=Ki(n,e.mode,r,a),t.return=e,t):(t=i(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=qi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case ne:return n=Gi(t.type,t.key,t.props,null,e.mode,n),ho(n,t),n.return=e,n;case re:return t=Yi(t,e.mode,n),t.return=e,t;case pe:return t=so(t),f(e,t,n)}if(Ce(t)||be(t))return t=Ki(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,mo(t),n);if(t.$$typeof===ce)return f(e,Na(e,t),n);go(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case ne:return n.key===i?l(e,t,n,r):null;case re:return n.key===i?u(e,t,n,r):null;case pe:return n=so(n),p(e,t,n,r)}if(Ce(n)||be(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,mo(n),r);if(n.$$typeof===ce)return p(e,t,Na(e,n),r);go(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case ne:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case re:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case pe:return r=so(r),m(e,t,n,r,i)}if(Ce(r)||be(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,mo(r),i);if(r.$$typeof===ce)return m(e,t,n,Na(t,r),i);go(t,r)}return null}function h(i,o,s,c){for(var l=null,u=null,d=o,h=o=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),o=a(_,o,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),N&&sa(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(o=a(d,o,h),u===null?l=d:u.sibling=d,u=d);return N&&sa(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),o=a(g,o,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),N&&sa(i,h),l}function g(i,o,c,l){if(c==null)throw Error(s(151));for(var u=null,d=null,h=o,g=o=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(i,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(i,h),o=a(y,o,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(i,h),N&&sa(i,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(i,v.value,l),v!==null&&(o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return N&&sa(i,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,i,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(i,e)}),N&&sa(i,g),u}function _(e,r,a,c){if(typeof a==`object`&&a&&a.type===ie&&a.key===null&&a.props.ref===void 0&&(a=a.props.children),typeof a==`object`&&a){switch(a.$$typeof){case ne:e:{for(var l=a.key;r!==null;){if(r.key===l){if(l=a.type,l===ie){if(r.tag===7){n(e,r.sibling),c=i(r,a.props.children),ho(c,a),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===pe&&so(l)===r.type){n(e,r.sibling),c=i(r,a.props),ho(c,a),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}a.type===ie?(c=Ki(a.props.children,e.mode,c,a.key),ho(c,a),c.return=e,e=c):(c=Gi(a.type,a.key,a.props,null,e.mode,c),ho(c,a),c.return=e,e=c)}return o(e);case re:e:{for(l=a.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===a.containerInfo&&r.stateNode.implementation===a.implementation){n(e,r.sibling),c=i(r,a.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=Yi(a,e.mode,c),c.return=e,e=c}return o(e);case pe:return a=so(a),_(e,r,a,c)}if(Ce(a))return h(e,r,a,c);if(be(a)){if(l=be(a),typeof l!=`function`)throw Error(s(150));return a=l.call(a),g(e,r,a,c)}if(typeof a.then==`function`)return _(e,r,mo(a),c);if(a.$$typeof===ce)return _(e,r,Na(e,a),c);go(e,a)}return typeof a==`string`&&a!==``||typeof a==`number`||typeof a==`bigint`?(a=``+a,r!==null&&r.tag===6?(n(e,r.sibling),c=i(r,a),c.return=e,e=c):(n(e,r),c=qi(a,e.mode,c),c.return=e,e=c),o(e)):n(e,r)}return function(e,t,n,r){try{po=0;var i=_(e,t,n,r);return fo=null,i}catch(t){if(t===to||t===ro)throw t;var a=Vi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var vo=_o(!0),yo=_o(!1),bo=!1;function xo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function So(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Co(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function wo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,W&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=Ri(e),Li(e,null,n),t}return Pi(e,r,t,n),Ri(e)}function To(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,wt(e,n)}}function Eo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Do=!1;function Oo(){if(Do){var e=Ka;if(e!==null)throw e}}function ko(e,t,n,r){Do=!1;var i=e.updateQueue;bo=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(q&f)===f:(r&f)===f){f!==0&&f===Ga&&(Do=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=E({},d,f);break e;case 2:bo=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),sd|=o,e.lanes=o,e.memoizedState=d}}function Ao(e,t){if(typeof e!=`function`)throw Error(s(191,e));e.call(t)}function jo(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Ao(n[e],t)}var Mo=De(null),No=De(0);function Po(e,t){e=od,k(No,e),k(Mo,t),od=e|t.baseLanes}function Fo(){k(No,od),k(Mo,Mo.current)}function Io(){od=No.current,Oe(Mo),Oe(No)}var Lo=De(null),Ro=null;function zo(e){var t=e.alternate;k(Wo,Wo.current&1),k(Lo,e),Ro===null&&(t===null||Mo.current!==null||t.memoizedState!==null)&&(Ro=e)}function Bo(e){k(Wo,Wo.current),k(Lo,e),Ro===null&&(Ro=e)}function Vo(e){e.tag===22?(k(Wo,Wo.current),k(Lo,e),Ro===null&&(Ro=e)):Ho()}function Ho(){k(Wo,Wo.current),k(Lo,Lo.current)}function Uo(e){Oe(Lo),Ro===e&&(Ro=null),Oe(Wo)}var Wo=De(0);function Go(e,t){k(Lo,Lo.current),k(Wo,t)}function Ko(e){Oe(Wo),Oe(Lo),Ro===e&&(Ro=null)}function qo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Jo=0,F=null,I=null,L=null,Yo=!1,Xo=!1,Zo=!1,Qo=0,$o=0,es=null,ts=0;function R(){throw Error(s(321))}function ns(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Xr(e[n],t[n]))return!1;return!0}function rs(e,t,n,r,i,a){return Jo=a,F=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,D.H=e===null||e.memoizedState===null?yc:bc,Zo=!1,a=n(r,i),Zo=!1,Xo&&(a=as(t,n,r,i)),is(e),a}function is(e){D.H=vc;var t=I!==null&&I.next!==null;if(Jo=0,L=I=F=null,Yo=!1,$o=0,es=null,t)throw Error(s(300));e===null||B||(e=e.dependencies,e!==null&&Aa(e)&&(B=!0))}function as(e,t,n,r){F=e;var i=0;do{if(Xo&&(es=null),$o=0,Xo=!1,25<=i)throw Error(s(301));if(i+=1,L=I=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}D.H=xc,a=t(n,r)}while(Xo);return a}function os(){var e=D.H,t=e.useState()[0];return t=typeof t.then==`function`?fs(t):t,e=e.useState()[0],(I===null?null:I.memoizedState)!==e&&(F.flags|=1024),t}function ss(){var e=Qo!==0;return Qo=0,e}function cs(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function ls(e){if(Yo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Yo=!1}Jo=0,L=I=F=null,Xo=!1,$o=Qo=0,es=null}function us(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return L===null?F.memoizedState=L=e:L=L.next=e,L}function z(){if(I===null){var e=F.alternate;e=e===null?null:e.memoizedState}else e=I.next;var t=L===null?F.memoizedState:L.next;if(t!==null)L=t,I=e;else{if(e===null)throw F.alternate===null?Error(s(467)):Error(s(310));I=e,e={memoizedState:I.memoizedState,baseState:I.baseState,baseQueue:I.baseQueue,queue:I.queue,next:null},L===null?F.memoizedState=L=e:L=L.next=e}return L}function ds(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function fs(e){var t=$o;return $o+=1,es===null&&(es=[]),e=oo(es,e,t),t=F,(L===null?t.memoizedState:L.next)===null&&(t=t.alternate,D.H=t===null||t.memoizedState===null?yc:bc),e}function ps(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return fs(e);if(e.$$typeof===ve)return;if(e.$$typeof===ce)return Ma(e)}throw Error(s(438,String(e)))}function ms(e){var t=null,n=F.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=F.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=ds(),F.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ge;return t.index++,n}function hs(e,t){return typeof t==`function`?t(e):t}function gs(e){return _s(z(),I,e)}function _s(e,t,n){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=n;var i=e.baseQueue,a=r.pending;if(a!==null){if(i!==null){var o=i.next;i.next=a.next,a.next=o}t.baseQueue=i=a,r.pending=null}if(a=e.baseState,i===null)e.memoizedState=a;else{t=i.next;var c=o=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Jo&f)===f:(q&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Ga&&(d=!0);else if((Jo&p)===p){u=u.next,p===Ga&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,o=a):l=l.next=f,F.lanes|=p,sd|=p;f=u.action,Zo&&n(a,f),a=u.hasEagerState?u.eagerState:n(a,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,o=a):l=l.next=p,F.lanes|=f,sd|=f;u=u.next}while(u!==null&&u!==t);if(l===null?o=a:l.next=c,!Xr(a,e.memoizedState)&&(B=!0,d&&(n=Ka,n!==null)))throw n;e.memoizedState=a,e.baseState=o,e.baseQueue=l,r.lastRenderedState=a}return i===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function vs(e){var t=z(),n=t.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,a=t.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do a=e(a,o.action),o=o.next;while(o!==i);Xr(a,t.memoizedState)||(B=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function ys(e,t,n){var r=F,i=z(),a=N;if(a){if(n===void 0)throw Error(s(407));n=n()}else n=t();var o=!Xr((I||i).memoizedState,n);if(o&&(i.memoizedState=n,B=!0),i=i.queue,Ws(Ss.bind(null,r,i,e),[e]),e=i.getSnapshot!==t||o||L!==null&&!!(L.memoizedState.tag&1),zs(e?9:8,{destroy:void 0},xs.bind(null,r,i,n,t),null),e){if(r.flags|=2048,G===null)throw Error(s(349));a||Jo&127||bs(r,t,n)}return n}function bs(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=F.updateQueue,t===null?(t=ds(),F.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function xs(e,t,n,r){t.value=n,t.getSnapshot=r,Cs(t)&&ws(e)}function Ss(e,t,n){return n(function(){Cs(t)&&ws(e)})}function Cs(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Xr(e,n)}catch{return!0}}function ws(e){var t=Ii(e,2);t!==null&&Pd(t,e,2)}function Ts(e){var t=us();if(typeof e==`function`){var n=e;if(e=n(),Zo){ot(!0);try{n()}finally{ot(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:hs,lastRenderedState:e},t}function Es(e,t,n,r){return e.baseState=n,_s(e,I,typeof r==`function`?r:hs)}function Ds(e,t,n,r,i){if(hc(e))throw Error(s(485));if(e=t.action,e!==null){var a={payload:i,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){a.listeners.push(e)}};D.T===null?a.isTransition=!1:n(!0),r(a),n=t.pending,n===null?(a.next=t.pending=a,Os(t,a)):(a.next=n.next,t.pending=n.next=a)}}function Os(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=D.T,o={};o.types=a===null?null:a.types,D.T=o;try{var s=n(i,r),c=D.S;c!==null&&c(o,s),ks(e,t,s)}catch(n){js(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),D.T=a}}else try{a=n(i,r),ks(e,t,a)}catch(n){js(e,t,n)}}function ks(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){As(e,t,n)},function(n){return js(e,t,n)}):As(e,t,n)}function As(e,t,n){t.status=`fulfilled`,t.value=n,Ms(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Os(e,n)))}function js(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Ms(t),t=t.next;while(t!==r)}e.action=null}function Ms(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Ns(e,t){return t}function Ps(e,t){if(N){var n=G.formState;if(n!==null){e:{var r=F;if(N){if(M){t:{for(var i=M,a=pa;i.nodeType!==8;)if(!a||(i=lm(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){M=lm(i.nextSibling),r=i.data===`F!`;break e}}ha(r)}r=!1}r&&(t=n[0])}}return n=us(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ns,lastRenderedState:t},n.queue=r,n=fc.bind(null,F,r),r.dispatch=n,r=Ts(!1),a=mc.bind(null,F,!1,r.queue),r=us(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Ds.bind(null,F,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Fs(e){return Is(z(),I,e)}function Is(e,t,n){if(t=_s(e,t,Ns)[0],e=gs(hs)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=fs(t)}catch(e){throw e===to?ro:e}else r=t;t=z();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(F.flags|=2048,zs(9,{destroy:void 0},Ls.bind(null,i,n),null)),[r,a,e]}function Ls(e,t){e.action=t}function Rs(e){var t=z(),n=I;if(n!==null)return Is(t,n,e);z(),t=t.memoizedState,n=z();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function zs(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=F.updateQueue,t===null&&(t=ds(),F.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Bs(){return z().memoizedState}function Vs(e,t,n,r){var i=us();F.flags|=e,i.memoizedState=zs(1|t,{destroy:void 0},n,r===void 0?null:r)}function Hs(e,t,n,r){var i=z();r=r===void 0?null:r;var a=i.memoizedState.inst;I!==null&&r!==null&&ns(r,I.memoizedState.deps)?i.memoizedState=zs(t,a,n,r):(F.flags|=e,i.memoizedState=zs(1|t,a,n,r))}function Us(e,t){Vs(8390656,8,e,t)}function Ws(e,t){Hs(2048,8,e,t)}function Gs(e){F.flags|=4;var t=F.updateQueue;if(t===null)t=ds(),F.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Ks(e){var t=z().memoizedState;return Gs({ref:t,nextImpl:e}),function(){if(W&2)throw Error(s(440));return t.impl.apply(void 0,arguments)}}function qs(e,t){return Hs(4,2,e,t)}function Js(e,t){return Hs(4,4,e,t)}function Ys(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Xs(e,t,n){n=n==null?null:n.concat([e]),Hs(4,4,Ys.bind(null,t,e),n)}function Zs(){}function Qs(e,t){var n=z();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&ns(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function $s(e,t){var n=z();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&ns(t,r[1]))return r[0];if(r=e(),Zo){ot(!0);try{e()}finally{ot(!1)}}return n.memoizedState=[r,t],r}function ec(e,t,n){return n===void 0||Jo&0x40000000&&!(q&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),F.lanes|=e,sd|=e,n)}function tc(e,t,n,r){return Xr(n,t)?n:Mo.current===null?!(Jo&106)||Jo&0x40000000&&!(q&261930)?(B=!0,e.memoizedState=n):(e=Md(),F.lanes|=e,sd|=e,t):(e=ec(e,n,r),Xr(e,t)||(B=!0),e)}function nc(e,t,n,r,i){var a=O.p;O.p=a!==0&&8>a?a:8;var o=D.T,s={};s.types=o===null?null:o.types,D.T=s,mc(e,!1,t,n);try{var c=i(),l=D.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?pc(e,t,Ya(c,r),jd(e)):pc(e,t,r,jd(e))}catch(n){pc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{O.p=a,o!==null&&s.types!==null&&(o.types=s.types),D.T=o}}function rc(){}function ic(e,t,n,r){if(e.tag!==5)throw Error(s(476));nc(e,ac(e).queue,t,we,n===null?rc:function(){return oc(e),n(r)})}function ac(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:we,baseState:we,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:hs,lastRenderedState:we},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:hs,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function oc(e){var t=ac(e);t.next===null&&(t=e.alternate.memoizedState),pc(e,t.next.queue,{},jd())}function sc(){return Ma(sh)}function cc(){return z().memoizedState}function lc(){return z().memoizedState}function uc(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=Co(n);var r=wo(t,e,n);r!==null&&(Pd(r,t,n),To(r,t,n)),t={cache:Ra()},e.payload=t;return}t=t.return}}function dc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},hc(e)?gc(t,n):(n=Fi(e,t,n,r),n!==null&&(Pd(n,e,r),_c(n,t,r)))}function fc(e,t,n){pc(e,t,n,jd())}function pc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(hc(e))gc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Xr(s,o))return Pi(e,t,i,0),G===null&&Ni(),!1}catch{}if(n=Fi(e,t,i,r),n!==null)return Pd(n,e,r),_c(n,t,r),!0}return!1}function mc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},hc(e)){if(t)throw Error(s(479))}else t=Fi(e,n,r,2),t!==null&&Pd(t,e,2)}function hc(e){var t=e.alternate;return e===F||t!==null&&t===F}function gc(e,t){Xo=Yo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function _c(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,wt(e,n)}}var vc={readContext:Ma,use:ps,useCallback:R,useContext:R,useEffect:R,useImperativeHandle:R,useLayoutEffect:R,useInsertionEffect:R,useMemo:R,useReducer:R,useRef:R,useState:R,useDebugValue:R,useDeferredValue:R,useTransition:R,useSyncExternalStore:R,useId:R,useHostTransitionStatus:R,useFormState:R,useActionState:R,useOptimistic:R,useMemoCache:R,useCacheRefresh:R,useEffectEvent:R},yc={readContext:Ma,use:ps,useCallback:function(e,t){return us().memoizedState=[e,t===void 0?null:t],e},useContext:Ma,useEffect:Us,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Vs(4194308,4,Ys.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Vs(4194308,4,e,t)},useInsertionEffect:function(e,t){Vs(4,2,e,t)},useMemo:function(e,t){var n=us();t=t===void 0?null:t;var r=e();if(Zo){ot(!0);try{e()}finally{ot(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=us();if(n!==void 0){var i=n(t);if(Zo){ot(!0);try{n(t)}finally{ot(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=dc.bind(null,F,e),[r.memoizedState,e]},useRef:function(e){var t=us();return e={current:e},t.memoizedState=e},useState:function(e){e=Ts(e);var t=e.queue,n=fc.bind(null,F,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Zs,useDeferredValue:function(e,t){return ec(us(),e,t)},useTransition:function(){var e=Ts(!1);return e=nc.bind(null,F,e.queue,!0,!1),us().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=F,i=us();if(N){if(n===void 0)throw Error(s(407));n=n()}else{if(n=t(),G===null)throw Error(s(349));q&127||bs(r,t,n)}i.memoizedState=n;var a={value:n,getSnapshot:t};return i.queue=a,Us(Ss.bind(null,r,a,e),[e]),r.flags|=2048,zs(9,{destroy:void 0},xs.bind(null,r,a,n,t),null),n},useId:function(){var e=us(),t=G.identifierPrefix;if(N){var n=oa,r=aa;n=(r&~(1<<32-st(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Qo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=ts++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:sc,useFormState:Ps,useActionState:Ps,useOptimistic:function(e){var t=us();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=mc.bind(null,F,!0,n),n.dispatch=t,[e,t]},useMemoCache:ms,useCacheRefresh:function(){return us().memoizedState=uc.bind(null,F)},useEffectEvent:function(e){var t=us(),n={impl:e};return t.memoizedState=n,function(){if(W&2)throw Error(s(440));return n.impl.apply(void 0,arguments)}}},bc={readContext:Ma,use:ps,useCallback:Qs,useContext:Ma,useEffect:Ws,useImperativeHandle:Xs,useInsertionEffect:qs,useLayoutEffect:Js,useMemo:$s,useReducer:gs,useRef:Bs,useState:function(){return gs(hs)},useDebugValue:Zs,useDeferredValue:function(e,t){return tc(z(),I.memoizedState,e,t)},useTransition:function(){var e=gs(hs)[0],t=z().memoizedState;return[typeof e==`boolean`?e:fs(e),t]},useSyncExternalStore:ys,useId:cc,useHostTransitionStatus:sc,useFormState:Fs,useActionState:Fs,useOptimistic:function(e,t){return Es(z(),I,e,t)},useMemoCache:ms,useCacheRefresh:lc,useEffectEvent:Ks},xc={readContext:Ma,use:ps,useCallback:Qs,useContext:Ma,useEffect:Ws,useImperativeHandle:Xs,useInsertionEffect:qs,useLayoutEffect:Js,useMemo:$s,useReducer:vs,useRef:Bs,useState:function(){return vs(hs)},useDebugValue:Zs,useDeferredValue:function(e,t){var n=z();return I===null?ec(n,e,t):tc(n,I.memoizedState,e,t)},useTransition:function(){var e=vs(hs)[0],t=z().memoizedState;return[typeof e==`boolean`?e:fs(e),t]},useSyncExternalStore:ys,useId:cc,useHostTransitionStatus:sc,useFormState:Rs,useActionState:Rs,useOptimistic:function(e,t){var n=z();return I===null?(n.baseState=e,[e,n.queue.dispatch]):Es(n,I,e,t)},useMemoCache:ms,useCacheRefresh:lc,useEffectEvent:Ks};function Sc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:E({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Cc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=Co(r);i.payload=t,n!=null&&(i.callback=n),t=wo(e,i,r),t!==null&&(Pd(t,e,r),To(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=Co(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=wo(e,i,r),t!==null&&(Pd(t,e,r),To(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=Co(n);r.tag=2,t!=null&&(r.callback=t),t=wo(e,r,n),t!==null&&(Pd(t,e,n),To(t,e,n))}};function wc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Zr(n,r)||!Zr(i,a):!0}function Tc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Cc.enqueueReplaceState(t,t.state,null)}function Ec(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=E({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Dc(e){ki(e)}function Oc(e){console.error(e)}function kc(e){ki(e)}function Ac(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function jc(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Mc(e,t,n){return n=Co(n),n.tag=3,n.payload={element:null},n.callback=function(){Ac(e,t)},n}function Nc(e){return e=Co(e),e.tag=3,e}function Pc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){jc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){jc(t,n,r),typeof i!=`function`&&(yd===null?yd=new Set([this]):yd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Fc(e,t,n,r,i){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&ka(t,n,i,!0),n=Lo.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Ro===null?Kd():n.alternate===null&&Y===0&&(Y=3),n.flags&=-257,n.flags|=65536,n.lanes=i,r===io?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,i)),!1;case 22:return n.flags|=65536,r===io?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,i)),!1}throw Error(s(435,n.tag))}return mf(e,r,i),Kd(),!1}if(N)return t=Lo.current,t===null?(r!==ma&&(t=Error(s(423),{cause:r}),xa(Zi(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,r=Zi(r,n),i=Mc(e.stateNode,r,i),Eo(e,i),Y!==4&&(Y=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=i,r!==ma&&(e=Error(s(422),{cause:r}),xa(Zi(e,n)))),!1;var a=Error(s(520),{cause:r});if(a=Zi(a,n),fd===null?fd=[a]:fd.push(a),Y!==4&&(Y=2),t===null)return!0;r=Zi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=Mc(n.stateNode,r,e),Eo(n,e),!1;case 1:if(t=n.type,a=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||a!==null&&typeof a.componentDidCatch==`function`&&(yd===null||!yd.has(a))))return n.flags|=65536,i&=-i,n.lanes|=i,i=Nc(i),Pc(i,e,n,r),Eo(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Ic=Error(s(461)),B=!1;function Lc(e,t,n,r){t.child=e===null?yo(t,null,n,r):vo(t,e.child,n,r)}function Rc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return ja(t),r=rs(e,t,n,o,a,i),s=ss(),e!==null&&!B?(cs(e,t,i),fl(e,t,i)):(N&&s&&la(t),t.flags|=1,Lc(e,t,r,i),t.child)}function zc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Hi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Bc(e,t,a,r,i)):(e=Gi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!pl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Zr:n,n(o,r)&&e.ref===t.ref)return fl(e,t,i)}return t.flags|=1,e=Ui(a,r),e.ref=t.ref,e.return=t,t.child=e}function Bc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Zr(a,r)&&e.ref===t.ref){if(B=!1,t.pendingProps=r=a,pl(e,i))e.flags&131072&&(B=!0);else return t.lanes=e.lanes,fl(e,t,i)}}return Jc(e,t,n,r,i)}function Vc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Uc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&$a(t,a===null?null:a.cachePool),a===null?Fo():Po(t,a),Vo(t);else return r=t.lanes=536870912,Uc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&$a(t,null),Fo(),Ho()):($a(t,a.cachePool),Po(t,a),Ho(),t.memoizedState=null);return Lc(e,t,i,n),t.child}function Hc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Uc(e,t,n,r,i){var a=Qa();return a=a===null?null:{parent:P._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&$a(t,null),Fo(),Vo(t),e!==null&&ka(e,t,r,!0),t.childLanes=i,null}function Wc(e,t){return t=rl({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Gc(e,t,n){return vo(t,e.child,null,n),e=Wc(t,t.pendingProps),e.flags|=2,Uo(t),t.memoizedState=null,e}function Kc(e,t,n){var r=t.pendingProps,i=!!(t.flags&128);if(t.flags&=-129,e===null){if(N){if(r.mode===`hidden`)return e=Wc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Hc(null,e);if(Bo(t),(e=M)?(e=am(e,pa),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ia===null?null:{id:aa,overflow:oa},retryLane:536870912,hydrationErrors:null},n=Ji(e),n.return=t,t.child=n,j=t,M=null)):e=null,e===null)throw ha(t);return t.lanes=536870912,null}return Wc(t,r)}var a=e.memoizedState;if(a!==null){var o=a.dehydrated;if(Bo(t),i){if(t.flags&256)t.flags&=-257,t=Gc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(s(558))}else if(B||ka(e,t,n,!1),i=(n&e.childLanes)!==0,B||i){if(Mo.current===null){if(r=G,r!==null&&(o=Tt(r,n),o!==0&&o!==a.retryLane))throw a.retryLane=o,Ii(e,o),Pd(r,e,o),Ic;Kd()}t=Gc(e,t,n)}else e=a.treeContext,M=lm(o.nextSibling),j=t,N=!0,fa=null,pa=!1,e!==null&&da(t,e),t=Wc(t,r),t.flags|=0x8001000;return t}return e=Ui(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function qc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(s(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Jc(e,t,n,r,i){return ja(t),n=rs(e,t,n,r,void 0,i),r=ss(),e!==null&&!B?(cs(e,t,i),fl(e,t,i)):(N&&r&&la(t),t.flags|=1,Lc(e,t,n,i),t.child)}function Yc(e,t,n,r,i,a){return ja(t),t.updateQueue=null,n=as(t,r,n,i),is(e),r=ss(),e!==null&&!B?(cs(e,t,a),fl(e,t,a)):(N&&r&&la(t),t.flags|=1,Lc(e,t,n,a),t.child)}function Xc(e,t,n,r,i){if(ja(t),t.stateNode===null){var a=zi,o=n.contextType;typeof o==`object`&&o&&(a=Ma(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Cc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},xo(t),o=n.contextType,a.context=typeof o==`object`&&o?Ma(o):zi,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(Sc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Cc.enqueueReplaceState(a,a.state,null),ko(t,r,a,i),Oo(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Ec(n,s);a.props=c;var l=a.context,u=n.contextType;o=zi,typeof u==`object`&&u&&(o=Ma(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Tc(t,a,r,o),bo=!1;var f=t.memoizedState;a.state=f,ko(t,r,a,i),Oo(),l=t.memoizedState,s||f!==l||bo?(typeof d==`function`&&(Sc(t,n,d,r),l=t.memoizedState),(c=bo||wc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,So(e,t),o=t.memoizedProps,u=Ec(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=zi,typeof l==`object`&&l&&(c=Ma(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Tc(t,a,r,c),bo=!1,f=t.memoizedState,a.state=f,ko(t,r,a,i),Oo();var p=t.memoizedState;o!==d||f!==p||bo||e!==null&&e.dependencies!==null&&Aa(e.dependencies)?(typeof s==`function`&&(Sc(t,n,s,r),p=t.memoizedState),(u=bo||wc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Aa(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,qc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=vo(t,e.child,null,i),t.child=vo(t,null,n,i)):Lc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=fl(e,t,i),e}function Zc(e,t,n,r){return ya(),t.flags|=256,Lc(e,t,n,r),t.child}var Qc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function $c(e){return{baseLanes:e,cachePool:eo()}}function el(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ud),e}function tl(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Wo.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(N){if(i?zo(t):Ho(),(e=M)?(e=am(e,pa),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ia===null?null:{id:aa,overflow:oa},retryLane:536870912,hydrationErrors:null},n=Ji(e),n.return=t,t.child=n,j=t,M=null)):e=null,e===null)throw ha(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Ho(),i=t.mode,a=rl({mode:`hidden`,children:a},i),r=Ki(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=$c(n),r.childLanes=el(e,o,n),t.memoizedState=Qc,Hc(null,r)):(zo(t),nl(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return al(e,t,a,o,r,c,s,n)}return i?(Ho(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Ui(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=Ki(i,a,n,null),i.flags|=2):i=Ui(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Hc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=$c(n):(a=i.cachePool,a===null?a=eo():(s=P._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=el(e,o,n),t.memoizedState=Qc,Hc(e.child,r)):(zo(t),n=e.child,e=n.sibling,n=Ui(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function nl(e,t){return t=rl({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function rl(e,t){return e=Vi(22,e,null,t),e.lanes=0,e}function il(e,t,n){return vo(t,e.child,null,n),e=nl(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function al(e,t,n,r,i,a,o,c){if(n)return t.flags&256?(zo(t),t.flags&=-257,il(e,t,c)):t.memoizedState===null?(Ho(),a=i.fallback,o=t.mode,i=rl({mode:`visible`,children:i.children},o),a=Ki(a,o,c,null),a.flags|=2,i.return=t,a.return=t,i.sibling=a,t.child=i,vo(t,e.child,null,c),i=t.child,i.memoizedState=$c(c),i.childLanes=el(e,r,c),t.memoizedState=Qc,Hc(null,i)):(Ho(),t.child=e.child,t.flags|=128,null);if(zo(t),sm(a)){if(r=a.nextSibling&&a.nextSibling.dataset,r)var l=r.dgst;return r=l,r!==``&&(i=Error(s(419)),i.stack=``,i.digest=r,xa({value:i,source:null,stack:null})),il(e,t,c)}if(B||ka(e,t,c,!1),r=(c&e.childLanes)!==0,B||r){if(Mo.current!==null)return il(e,t,c);if(r=G,r!==null&&(i=Tt(r,c),i!==0&&i!==o.retryLane))throw o.retryLane=i,Ii(e,i),Pd(r,e,i),Ic;return om(a)||Kd(),il(e,t,c)}return om(a)?(t.flags|=192,t.child=e.child,null):(e=o.treeContext,M=lm(a.nextSibling),j=t,N=!0,fa=null,pa=!1,e!==null&&da(t,e),t=nl(t,i.children),t.flags|=0x8001000,t)}function ol(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Da(e.return,t,n)}function sl(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&qo(n)===null&&(t=e),e=e.sibling}return t}function cl(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function ll(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function ul(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Wo.current;if(t.flags&128)return Go(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Go(t,o),i===`backwards`&&e!==null?(ll(e),Lc(e,t,r,n),ll(e)):Lc(e,t,r,n),r=N?ta:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ol(e,n,t);else if(e.tag===19)ol(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=sl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,ll(t)),cl(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&qo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}cl(t,!0,n,null,a,r);break;case`together`:cl(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=sl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),cl(t,!1,i,n,a,r)}return t.child}function dl(e,t,n){var r=t.pendingProps;return Ta(t,t.type,r.value),Lc(e,t,r.children,n),t.child}function fl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),sd|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(ka(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,n=Ui(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ui(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function pl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Aa(e)))}function ml(e,t,n){switch(t.tag){case 3:Ne(t,t.stateNode.containerInfo),Ta(t,P,e.memoizedState.cache),ya();break;case 27:case 5:Fe(t);break;case 4:Ne(t,t.stateNode.containerInfo);break;case 10:Ta(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Bo(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return zo(t),t.flags|=128,null;r=ka(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?tl(e,t,n):(zo(t),e=fl(e,t,n),e===null?null:e.sibling)}zo(t);break;case 19:if(t.flags&128)return ul(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(ka(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return ul(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Go(t,Wo.current),r)break;return null;case 22:return t.lanes=0,Vc(e,t,n,t.pendingProps);case 24:Ta(t,P,e.memoizedState.cache)}return fl(e,t,n)}function hl(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)B=!0;else{if(!pl(e,n)&&!(t.flags&128))return B=!1,ml(e,t,n);B=!!(e.flags&131072)}}else B=!1,N&&t.flags&1048576&&ca(t,ta,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=so(t.elementType),t.type=e,typeof e==`function`)Hi(e)?(r=Ec(e,r),t.tag=1,t=Xc(null,t,e,r,n)):(t.tag=0,t=Jc(null,t,e,r,n));else{if(e!=null){var i=e.$$typeof;if(i===le){t.tag=11,t=Rc(null,t,e,r,n);break e}if(i===fe){t.tag=14,t=zc(null,t,e,r,n);break e}if(i===ce){t.tag=10,t.type=e,t=dl(null,t,n);break e}}throw t=Se(e)||e,Error(s(306,t,``))}}return t;case 0:return Jc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,i=Ec(r,t.pendingProps),Xc(e,t,r,i,n);case 3:e:{if(Ne(t,t.stateNode.containerInfo),e===null)throw Error(s(387));r=t.pendingProps;var a=t.memoizedState;i=a.element,So(e,t),ko(t,r,null,n);var o=t.memoizedState;if(r=o.cache,Ta(t,P,r),r!==a.cache&&Oa(t,[P],n,!0),Oo(),r=o.element,a.isDehydrated){if(a={element:r,isDehydrated:!1,cache:o.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=Zc(e,t,r,n);break e}if(r!==i){i=Zi(Error(s(424)),t),xa(i),t=Zc(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,M=lm(e.firstChild),j=t,N=!0,fa=null,pa=!0,n=yo(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(ya(),r===i){t=fl(e,t,n);break e}Lc(e,t,r,n)}t=t.child}return t;case 26:return qc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:N||(t.stateNode=fp(t.type,t.pendingProps,je.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Fe(t),e===null&&N&&(r=t.stateNode=hm(t.type,t.pendingProps,je.current),j=t,pa=!0,i=M,Sp(t.type)?(um=i,M=lm(r.firstChild)):M=i),Lc(e,t,t.pendingProps.children,n),qc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&N&&((i=r=M)&&(r=rm(r,t.type,t.pendingProps,pa),r===null?i=!1:(t.stateNode=r,j=t,M=lm(r.firstChild),pa=!1,i=!0)),i||ha(t)),Fe(t),i=t.type,a=t.pendingProps,o=e===null?null:e.memoizedProps,r=a.children,pp(i,a)?r=null:o!==null&&pp(i,o)&&(t.flags|=32),t.memoizedState!==null&&(i=rs(e,t,os,null,null,n),sh._currentValue=i),qc(e,t),Lc(e,t,r,n),t.child;case 6:return e===null&&N&&((e=n=M)&&(n=im(n,t.pendingProps,pa),n===null?e=!1:(t.stateNode=n,j=t,M=null,e=!0)),e||ha(t)),null;case 13:return tl(e,t,n);case 4:return Ne(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=vo(t,null,r,n):Lc(e,t,r,n),t.child;case 11:return Rc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,qc(e,t),Lc(e,t,r,n),t.child;case 8:case 12:return Lc(e,t,t.pendingProps.children,n),t.child;case 10:return dl(e,t,n);case 9:return i=t.type._context,r=t.pendingProps.children,ja(t),i=Ma(i),r=r(i),t.flags|=1,Lc(e,t,r,n),t.child;case 14:return zc(e,t,t.type,t.pendingProps,n);case 15:return Bc(e,t,t.type,t.pendingProps,n);case 19:return ul(e,t,n);case 31:return Kc(e,t,n);case 22:return Vc(e,t,n,t.pendingProps);case 24:return ja(t),r=Ma(P),e===null?(i=Qa(),i===null&&(i=G,a=Ra(),i.pooledCache=a,a.refCount++,a!==null&&(i.pooledCacheLanes|=n),i=a),t.memoizedState={parent:r,cache:i},xo(t),Ta(t,P,i)):((e.lanes&n)!==0&&(So(e,t),ko(t,null,null,n),Oo()),i=e.memoizedState,a=t.memoizedState,i.parent===r?(r=a.cache,Ta(t,P,r),r!==i.cache&&Oa(t,[P],n,!0)):(i={parent:r,cache:r},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),Ta(t,P,r))),Lc(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:N&&la(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:qc(e,t),Lc(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(s(156,t.tag))}function gl(e){e.flags|=4}function _l(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw co=io,no}}else e.flags&=-16777217}function vl(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw co=io,no}}function yl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:yt(),e.lanes|=t,dd|=t)}function bl(e,t){if(!N)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function V(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function xl(e,t,n){var r=t.pendingProps;switch(ua(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return V(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Ea(P),Pe(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(va(t)?gl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,ba())),V(t),null;case 26:var i=t.type,a=t.memoizedState;return e===null?(gl(t),a===null?(V(t),_l(t,i,null,r,n)):(V(t),vl(t,a))):a?a===e.memoizedState?(V(t),t.flags&=-16777217):(gl(t),V(t),vl(t,a)):(e=e.memoizedProps,e!==r&&gl(t),V(t),_l(t,i,e,r,n)),null;case 27:if(Ie(t),n=je.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return V(t),t.subtreeFlags&=-33554433,null}e=ke.current,va(t)?ga(t,e):(e=hm(i,r,n),t.stateNode=e,gl(t))}return V(t),t.subtreeFlags&=-33554433,null;case 5:if(Ie(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return V(t),t.subtreeFlags&=-33554433,null}if(a=ke.current,va(t))ga(t,a);else{var o=lp(je.current);switch(a){case 1:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case 2:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;default:switch(i){case`svg`:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case`math`:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;case`script`:a=o.createElement(`div`),a.innerHTML=`<script><\/script>`,a=a.removeChild(a.firstChild);break;case`select`:a=typeof r.is==`string`?o.createElement(`select`,{is:r.is}):o.createElement(`select`),r.multiple?a.multiple=!0:r.size&&(a.size=r.size);break;default:a=typeof r.is==`string`?o.createElement(i,{is:r.is}):o.createElement(i)}}a[jt]=t,a[Mt]=r;e:for(o=t.child;o!==null;){if(o.tag===5||o.tag===6)a.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===t)break;for(;o.sibling===null;){if(o.return===null||o.return===t)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}switch(t.stateNode=a,np(a,i,r),i){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&gl(t)}}return V(t),t.subtreeFlags&=-33554433,_l(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(s(166));if(e=je.current,va(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,i=j,i!==null)switch(i.tag){case 27:case 5:r=i.memoizedProps}e[jt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||ha(t,!0)}else e=lp(e).createTextNode(r),e[jt]=t,t.stateNode=e}return V(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=va(t),n!==null){if(e===null){if(!r)throw Error(s(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(557));e[jt]=t}else ya(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),e=!1}else n=ba(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Uo(t),t):(Uo(t),null);if(t.flags&128)throw Error(s(558))}return V(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=va(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(s(318));if(i=t.memoizedState,i=i===null?null:i.dehydrated,!i)throw Error(s(317));i[jt]=t}else ya(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),i=!1}else i=ba(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(Uo(t),t):(Uo(t),null)}return Uo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,i=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(i=r.alternate.memoizedState.cachePool.pool),a=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(a=r.memoizedState.cachePool.pool),a!==i&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),yl(t,t.updateQueue),V(t),null);case 4:return Pe(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,V(t),null;case 10:return Ea(t.type),V(t),null;case 19:if(Ko(t),r=t.memoizedState,r===null)return V(t),null;if(i=!!(t.flags&128),a=r.rendering,a===null){if(i)bl(r,!1);else{if(Y!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(a=qo(e),a!==null){for(t.flags|=128,bl(r,!1),e=a.updateQueue,t.updateQueue=e,yl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Wi(n,e),n=n.sibling;return Go(t,Wo.current&1|2),N&&sa(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Ye()>_d&&(t.flags|=128,i=!0,bl(r,!1),t.lanes=4194304)}}else{if(!i){if(e=qo(a),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,yl(t,e),bl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!a.alternate&&!N)return V(t),null}else 2*Ye()-r.renderingStartTime>_d&&n!==536870912&&(t.flags|=128,i=!0,bl(r,!1),t.lanes=4194304)}r.isBackwards?(a.sibling=t.child,t.child=a):(e=r.last,e===null?t.child=a:e.sibling=a,r.last=a)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ye(),e.sibling=null,a=Wo.current,a=i?a&1|2:a&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||N?Go(t,a):(n=a,k(Lo,t),k(Wo,n),Ro===null&&(Ro=t)),N&&sa(t,r.treeForkCount),e}return V(t),null;case 22:case 23:return Uo(t),Io(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(V(t),t.subtreeFlags&6&&(t.flags|=8192)):V(t),n=t.updateQueue,n!==null&&yl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&Oe(Za),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Ea(P),V(t),null;case 25:return null;case 30:return t.flags|=33554432,V(t),null}throw Error(s(156,t.tag))}function Sl(e,t){switch(ua(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ea(P),Pe(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Ie(t),null;case 31:if(t.memoizedState!==null){if(Uo(t),t.alternate===null)throw Error(s(340));ya()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Uo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));ya()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Ko(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Pe(),null;case 10:return Ea(t.type),null;case 22:case 23:return Uo(t),Io(),e!==null&&Oe(Za),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Ea(P),null;default:return null}}function Cl(e,t){switch(ua(t),t.tag){case 3:Ea(P),Pe();break;case 26:case 27:case 5:Ie(t);break;case 4:Pe();break;case 31:t.memoizedState!==null&&Uo(t);break;case 13:Uo(t);break;case 19:Ko(t);break;case 10:Ea(t.type);break;case 22:case 23:Uo(t),Io(),e!==null&&Oe(Za);break;case 24:Ea(P)}}function wl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Tl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function El(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{jo(t,n)}catch(t){Z(e,e.return,t)}}}function Dl(e,t,n){n.props=Ec(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Ol(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=Ei(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function kl(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function Al(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function jl(e){for(var t=e.return;t!==null&&(Pl(t)&&em(e.stateNode,t.stateNode),!Nl(t));)t=t.return}function Ml(e){for(var t=e.return;t!==null&&(Pl(t)&&tm(e.stateNode,t.stateNode),!Nl(t));)t=t.return}function Nl(e){return e.tag===5||e.tag===3||e.tag===27}function Pl(e){return e&&e.tag===7&&e.stateNode!==null}function Fl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Il(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[Mt]=t}catch(t){Z(e,e.return,t)}}function Ll(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Rl(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Ll(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function zl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Dn)),Al(e,r),A=!0;else if(i!==4&&(i===27&&(Al(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(zl(e,t,n,r),e=e.sibling;e!==null;)zl(e,t,n,r),e=e.sibling}function Bl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),Al(e,r),A=!0;else if(i!==4&&(i===27&&(Al(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Bl(e,t,n,r),e=e.sibling;e!==null;)Bl(e,t,n,r),e=e.sibling}function Vl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[jt]=e,t[Mt]=n}catch(t){Z(e,e.return,t)}}var Hl=!1,Ul=null;function Wl(e){(e.tag===30||e.subtreeFlags&33554432)&&(Hl=!0)}var Gl=null;function Kl(){var e=Gl;return Gl=null,e}var ql=0;function Jl(e,t,n,r,i){return ql=0,Yl(e.child,t,n,r,i)}function Yl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Hl=!0,Tp(o,ql===0?t:t+`_`+ql,n),ql++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Yl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function Xl(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||Xl(e.child,t),e=e.sibling}function Zl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Zl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(s(544));var n=t.name;t=Oi(t.default,t.share),t!==`none`&&(Jl(e,n,t,null,!1)||Xl(e.child,!1))}e=e.sibling}}function Ql(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=Ei(r,n),a=Oi(r.default,n.paired?r.share:r.enter);a===`none`?Zl(e):Jl(e,i,a,null,!1)?(Zl(e),n.paired||t||Nd(e,r.onEnter)):Xl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Ql(e,t),e=e.sibling;else Zl(e)}function $l(e){if(Ul!==null&&Ul.size!==0){var t=Ul;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=Oi(n.default,n.share);if(a!==`none`&&(Jl(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):Xl(e.child,!1)),t.delete(r),t.size===0)break}}}$l(e)}e=e.sibling}}}function eu(e){if(e.tag===30){var t=e.memoizedProps,n=Ei(t,e.stateNode),r=Ul===null?void 0:Ul.get(n),i=Oi(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Jl(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Ul.delete(n),Nd(e,t.onShare)):Xl(e.child,!1)),Ul!==null&&$l(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)eu(e),e=e.sibling;else Ul!==null&&$l(e)}function tu(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Ei(t,e.stateNode);t=Oi(t.default,t.update),e.flags&=-5,t!==`none`&&Jl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&tu(e);e=e.sibling}}function nu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Xl(e.child,!1))}nu(e)}e=e.sibling}}function ru(e){if(e.tag===30)e.stateNode.paired=null,Xl(e.child,!1),nu(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)ru(e),e=e.sibling;else nu(e)}function iu(e){for(e=e.child;e!==null;)e.tag===30?Xl(e.child,!1):e.subtreeFlags&33554432&&iu(e),e=e.sibling}function au(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&ql<a.length){var l=a[ql],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,ql===0?n:n+`_`+ql,i),s&&e.flags&4||(Gl===null&&(Gl=[]),Gl.push(c,ql===0?r:r+`_`+ql,t.memoizedProps)),ql++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:au(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function ou(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=Ei(n,r),a=Oi(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;ql=0,i=au(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&ou(e,t);e=e.sibling}}var su=!1,H=!1,cu=!1,lu=!1,uu=typeof WeakSet==`function`?WeakSet:Set,du=null,fu=!1,pu=!1,mu=!1,hu=!1;function gu(e,t,n){if(e=e.containerInfo,sp=gh,e=ni(e),ri(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,du=t,t=n?9270:1024;du!==null;){if(e=du,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&eu(r[a]);if(e.alternate===null&&e.flags&2)n&&Wl(e),_u(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&eu(r),_u(n);continue}if(r!==null&&r.memoizedState!==null){n&&Wl(e),_u(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,du=r):(n&&tu(e),_u(n))}}Ul=null}function _u(e){for(;du!==null;){var t=du,n=e,r=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(i&1024&&r!==null){n=void 0,i=r.memoizedProps,r=r.memoizedState;var a=t.stateNode;try{var o=Ec(t.type,i);n=a.getSnapshotBeforeUpdate(o,r),a.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(i&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=Ei(r.memoizedProps,r.stateNode),i=t.memoizedProps,i=Oi(i.default,i.update),i!==`none`&&Jl(r,n,i,r.memoizedState=[],!0));break;default:if(i&1024)throw Error(s(163))}if(r=t.sibling,r!==null){r.return=t.return,du=r;break}du=t.return}}function vu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Lu(e,n),r&4&&wl(5,n);break;case 1:if(Lu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Ec(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&El(n),r&512&&Ol(n,n.return);break;case 3:if(Lu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{jo(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Vl(n);case 26:case 5:Lu(e,n),t===null&&r&4&&Fl(n),r&512&&Ol(n,n.return);break;case 12:Lu(e,n);break;case 31:Lu(e,n),r&4&&Eu(e,n);break;case 13:Lu(e,n),r&4&&Du(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||su,!r){var a=t!==null&&t.memoizedState!==null||H;t=su,i=H,su=r,(H=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),zu(e,n,r)):Lu(e,n),su=t,H=i}break;case 30:Lu(e,n),r&512&&Ol(n,n.return);break;case 7:r&512&&Ol(n,n.return);default:Lu(e,n)}}function yu(e,t){for(e=e.child;e!==null;)bu(e,t),e=e.sibling}function bu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}xu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,A=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&yu(e,t);break;default:yu(e,t)}}function xu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:bu(n,r);break e;case 22:n.memoizedState===null&&xu(n,r);break e;default:xu(n,r)}}e=e.sibling}}function Su(e){var t=e.alternate;t!==null&&(e.alternate=null,Su(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Bt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var U=null,Cu=!1;function wu(e,t,n){for(n=n.child;n!==null;)Tu(e,t,n),n=n.sibling}function Tu(e,t,n){if(at&&typeof at.onCommitFiberUnmount==`function`)try{at.onCommitFiberUnmount(it,n)}catch{}switch(n.tag){case 26:H||kl(n,t),wu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!H&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:H||kl(n,t),Ml(n);var r=U,i=Cu;Sp(n.type)&&(U=n.stateNode,Cu=!1),wu(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),U=r,Cu=i;break;case 5:H||kl(n,t),Ml(n);case 6:if(n.tag===6&&Ml(n),r=U,i=Cu,U=null,wu(e,t,n),U=r,Cu=i,U!==null){if(Cu)try{(U.nodeType===9?U.body:U.nodeName===`HTML`?U.ownerDocument.body:U).removeChild(n.stateNode),A=!0}catch(e){Z(n,t,e)}else try{U.removeChild(n.stateNode),A=!0}catch(e){Z(n,t,e)}}break;case 18:U!==null&&(Cu?(e=U,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(U,n.stateNode));break;case 4:r=U,i=Cu,U=n.stateNode.containerInfo,Cu=!0,wu(e,t,n),U=r,Cu=i;break;case 0:case 11:case 14:case 15:Tl(2,n,t),H||Tl(4,n,t),wu(e,t,n);break;case 1:H||(kl(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Dl(n,t,r)),wu(e,t,n);break;case 21:wu(e,t,n);break;case 22:H=(r=H)||n.memoizedState!==null,wu(e,t,n),H=r;break;case 30:kl(n,t),wu(e,t,n);break;case 7:H||kl(n,t),wu(e,t,n);break;default:wu(e,t,n)}}function Eu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function Du(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Ou(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new uu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new uu),t;default:throw Error(s(435,e.tag))}}function ku(e,t){var n=Ou(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function Au(e,t,n){var r=t.deletions;if(r!==null)for(var i=0;i<r.length;i++){var a=r[i],o=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){U=l.stateNode,Cu=!1;break e}break;case 5:U=l.stateNode,Cu=!1;break e;case 3:case 4:U=l.stateNode.containerInfo,Cu=!0;break e}l=l.return}if(U===null)throw Error(s(160));Tu(o,c,a),U=null,Cu=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Mu(t,e,n),t=t.sibling}var ju=null;function Mu(e,t,n){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var a=0;a<r.length;a++){var o=r[a];o.ref.impl=o.nextImpl}Au(t,e,n),Nu(e),i&4&&(Tl(3,e,e.return),wl(3,e),Tl(5,e,e.return));break;case 1:Au(t,e,n),Nu(e),i&512&&(H||r===null||kl(r,r.return)),i&64&&su&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=ju,Au(t,e,n),Nu(e),i&512&&(H||r===null||kl(r,r.return)),i&4){if(i=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(su)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,i=a.ownerDocument||a;t:switch(t){case`title`:r=i.getElementsByTagName(`title`)[0],(!r||r[Rt]||r[jt]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=i.createElement(t),i.head.insertBefore(r,i.querySelector(`head > title`))),np(r,t,n),r[jt]=e,Gt(r),t=r;break e;case`link`:if(a=Gm(`link`,`href`,i).get(t+(n.href||``))){for(o=0;o<a.length;o++)if(r=a[o],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(o,1);break t}}r=i.createElement(t),np(r,t,n),i.head.appendChild(r);break;case`meta`:if(a=Gm(`meta`,`content`,i).get(t+(n.content||``))){for(o=0;o<a.length;o++)if(r=a[o],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){a.splice(o,1);break t}}r=i.createElement(t),np(r,t,n),i.head.appendChild(r);break;default:throw Error(s(468,t))}r[jt]=e,Gt(r),t=r}e.stateNode=t}}else su||Km(a,e.type,e.stateNode)}else e.stateNode=Bm(a,n,e.memoizedProps)}else i===n?n===null&&e.stateNode!==null&&Il(e,e.memoizedProps,r.memoizedProps):(i===null?(t=r.stateNode,t===null||H||t.parentNode.removeChild(t)):i.count--,n===null?su||Km(a,e.type,e.stateNode):Bm(a,n,e.memoizedProps))}break;case 27:Au(t,e,n),Nu(e),i&512&&(H||r===null||kl(r,r.return)),r!==null&&i&4&&Il(e,e.memoizedProps,r.memoizedProps);break;case 5:if(a=cu,cu=!1,Au(t,e,n),cu=a,Nu(e),i&512&&(H||r===null||kl(r,r.return)),e.flags&32){t=e.stateNode;try{yn(t,``),A=!0}catch(t){Z(e,e.return,t)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,Il(e,t,r===null?t:r.memoizedProps)),i&1024&&(lu=!0);break;case 6:if(Au(t,e,n),Nu(e),i&4){if(e.stateNode===null)throw Error(s(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,A=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(A=!1,Wm=null,a=ju,ju=bm(t.containerInfo),Au(t,e,n),ju=a,Nu(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}lu&&(lu=!1,Pu(e)),A=!1;break;case 4:i=cu,cu=su,r=tn(),a=ju,ju=bm(e.stateNode.containerInfo),Au(t,e,n),Nu(e),ju=a,A&&pu&&(mu=!0),A=r,cu=i;break;case 12:Au(t,e,n),Nu(e);break;case 31:Au(t,e,n),Nu(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 13:Au(t,e,n),Nu(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(hd=Ye()),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 22:a=e.memoizedState!==null,o=r!==null&&r.memoizedState!==null;var c=su,l=H,u=cu;su=c||a,cu=u||a,H=l||o,Au(t,e,n),H=l,cu=u,su=c,Nu(e),i&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||r===null||o||su||H||(t=o||H,n=su,r=H,su=a||su,H=t,Ru(e,2),su=n,H=r),!a&&cu||yu(e,a)),i&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,ku(e,n))));break;case 19:Au(t,e,n),Nu(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 30:i&512&&(H||r===null||kl(r,r.return)),i=tn(),a=pu,o=(n&335544064)===n,c=e.memoizedProps,pu=o&&Oi(c.default,c.update)!==`none`,Au(t,e,n),Nu(e),o&&r!==null&&A&&(e.flags|=4),pu=a,A=i;break;case 21:break;case 7:i&512&&(H||r===null||kl(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Au(t,e,n),Nu(e)}}function Nu(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Ll(r)){n=r;break}r=r.return}r=null;for(var i=e.return;i!==null;){if(Pl(i)){var a=i.stateNode;r===null?r=[a]:r.push(a)}if(Nl(i))break;i=i.return}var o=r;if(n==null)throw Error(s(160));switch(n.tag){case 27:var c=n.stateNode;Bl(e,Rl(e),c,o);break;case 5:var l=n.stateNode;n.flags&32&&(yn(l,``),n.flags&=-33),Bl(e,Rl(e),l,o);break;case 3:case 4:var u=n.stateNode.containerInfo;zl(e,Rl(e),u,o);break;default:throw Error(s(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Pu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Pu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Fu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Iu(t,e),t=t.sibling;else ou(t,!1)}function Iu(e,t){var n=e.alternate;if(n===null)Ql(e,!1);else switch(e.tag){case 3:if(hu=fu=!1,Kl(),Fu(t,e),!fu&&!mu){if(e=Gl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),hu=!0}Gl=null;break;case 5:Fu(t,e);break;case 4:r=fu,fu=!1,Fu(t,e),fu&&(mu=!0),fu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Fu(t,e):Ql(e,!1));break;case 30:r=fu,i=Kl(),fu=!1,Fu(t,e),fu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=Ei(a,o),o=Ei(n.memoizedProps,o);var s=Oi(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,ql=0,t=au(e,n,t,o,s,a,!0),ql!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Gl=i):i!==null&&(i.push.apply(i,Gl),Gl=i),fu=e.flags&32?!0:r;break;default:Fu(t,e)}}function Lu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)vu(e,t.alternate,t),t=t.sibling}function Ru(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:Tl(4,n,n.return),Ru(n,r);break;case 1:kl(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&Dl(n,n.return,i),Ru(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:kl(n,n.return),n.tag!==5&&n.tag!==27||Ml(n),Ru(n,r);break;case 6:Ml(n);break;case 26:kl(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||H||i.parentNode.removeChild(i),Ru(n,r);break;case 22:n.memoizedState===null&&Ru(n,r);break;case 30:kl(n,n.return),Ru(n,r);break;case 7:kl(n,n.return);default:Ru(n,r)}e=e.sibling}}function zu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:zu(i,a,n),wl(4,a);break;case 1:if(zu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)Ao(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&El(a),Ol(a,a.return);break;case 27:n&2&&Vl(a);case 5:a.tag!==5&&a.tag!==27||jl(a),zu(i,a,n),s&&r===null&&o&4&&Fl(a),Ol(a,a.return);break;case 6:jl(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||su||Km(bm(c.ownerDocument),a.type,c),zu(i,a,n),s&&r===null&&o&4&&Fl(a),Ol(a,a.return);break;case 12:zu(i,a,n);break;case 31:zu(i,a,n),s&&o&4&&Eu(i,a);break;case 13:zu(i,a,n),s&&o&4&&Du(i,a);break;case 22:a.memoizedState===null&&zu(i,a,n),Ol(a,a.return);break;case 30:zu(i,a,n),Ol(a,a.return);break;case 7:Ol(a,a.return);default:zu(i,a,n)}t=t.sibling}}function Bu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&za(n))}function Vu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&za(e))}function Hu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Uu(e,t,n,r),t=t.sibling;else i&&iu(t)}function Uu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&ru(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Hu(e,t,n,r),a&2048&&wl(9,t);break;case 1:Hu(e,t,n,r);break;case 3:Hu(e,t,n,r),i&&hu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&za(a)));break;case 12:if(a&2048){Hu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Hu(e,t,n,r);break;case 31:case 13:Hu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&ru(t),o._visibility&2?Hu(e,t,n,r):(o._visibility|=2,Wu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&ru(s),o._visibility&2?Hu(e,t,n,r):Gu(e,t)),a&2048&&Bu(s,t);break;case 24:Hu(e,t,n,r),a&2048&&Vu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Xl(a.child,!0),Xl(t.child,!0))),Hu(e,t,n,r);break;default:Hu(e,t,n,r)}}function Wu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Wu(a,o,s,c,i),wl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Wu(a,o,s,c,i)):u._visibility&2?Wu(a,o,s,c,i):Gu(a,o),i&&l&2048&&Bu(o.alternate,o);break;case 24:Wu(a,o,s,c,i),i&&l&2048&&Vu(o.alternate,o);break;default:Wu(a,o,s,c,i)}t=t.sibling}}function Gu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Gu(n,r),i&2048&&Bu(r.alternate,r);break;case 24:Gu(n,r),i&2048&&Vu(r.alternate,r);break;default:Gu(n,r)}t=t.sibling}}var Ku=8192;function qu(e,t,n){if(e.subtreeFlags&Ku)for(e=e.child;e!==null;)Ju(e,t,n),e=e.sibling}function Ju(e,t,n){switch(e.tag){case 26:qu(e,t,n),e.flags&Ku&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,ju,e.memoizedState,e.memoizedProps));break;case 5:qu(e,t,n),e.flags&Ku&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=ju;ju=bm(e.stateNode.containerInfo),qu(e,t,n),ju=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Ku,Ku=16777216,qu(e,t,n),Ku=r):qu(e,t,n));break;case 30:if((e.flags&Ku)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Ul===null&&(Ul=new Map),Ul.set(r,i)}qu(e,t,n);break;default:qu(e,t,n)}}function Yu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Xu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];du=r,$u(r,e)}Yu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Zu(e),e=e.sibling}function Zu(e){switch(e.tag){case 0:case 11:case 15:Xu(e),e.flags&2048&&Tl(9,e,e.return);break;case 3:case 12:Xu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Qu(e)):Xu(e);break;default:Xu(e)}}function Qu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];du=r,$u(r,e)}Yu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Tl(8,t,t.return),Qu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Qu(t));break;default:Qu(t)}e=e.sibling}}function $u(e,t){for(;du!==null;){var n=du;switch(n.tag){case 0:case 11:case 15:Tl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:za(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,du=r;else for(n=e;du!==null;){r=du;var i=r.sibling,a=r.return;if(Su(r),r===n){du=null;break}if(i!==null){i.return=a,du=i;break}du=a}}}var ed={getCacheForType:function(e){var t=Ma(P),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Ma(P).controller.signal}},td=typeof WeakMap==`function`?WeakMap:Map,W=0,G=null,K=null,q=0,J=0,nd=null,rd=!1,id=!1,ad=!1,od=0,Y=0,sd=0,cd=0,ld=0,ud=0,dd=0,fd=null,pd=null,md=!1,hd=0,gd=0,_d=1/0,vd=null,yd=null,X=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return W&2&&q!==0?q&-q:D.T===null?Ot():Pf()}function Md(){if(ud===0){if(!(q&536870912)||N){var e=ft;ft<<=1,!(ft&3932160)&&(ft=262144),ud=e}else ud=536870912}return e=Lo.current,e!==null&&(e.flags|=32),ud}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(Ei(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===G&&(J===2||J===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,q,ud,!1)),xt(e,n),W&2&&e===G||(e===G&&(!(W&2)&&(cd|=n),Y===4&&Rd(e,q,ud,!1)),Ef(e))}function Fd(e,t,n){if(W&6)throw Error(s(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||gt(e,t),i=r?Yd(e,t):qd(e,t,!0),a=r;do{if(i===0){id&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,a&&!Ld(n))i=qd(e,t,!1),a=!1;else{if(i===2){if(a=t,e.errorRecoveryDisabledLanes&a)var o=0;else o=e.pendingLanes&-536870913,o=o===0?o&536870912?536870912:0:o;if(o!==0){t=o;e:{var c=e;i=fd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,o).flags|=256),o=qd(c,o,!1),o!==2&&o!==6){if(ad&&!l){c.errorRecoveryDisabledLanes|=a,cd|=a,i=4;break e}a=pd,pd=i,a!==null&&(pd===null?pd=a:pd.push.apply(pd,a))}i=o}if(a=!1,i!==2)continue}}if(i===1){Vd(e,0),Rd(e,t,0,!0);break}e:{switch(r=e,a=i,a){case 0:case 1:throw Error(s(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ud,!rd);break e;case 2:pd=null;break;case 3:case 5:break;default:throw Error(s(329))}if((t&62914560)===t&&(i=hd+300-Ye(),10<i)){if(Rd(r,t,ud,!rd),ht(r,0,!0)!==0)break e;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,pd,vd,md,t,ud,cd,dd,rd,a,`Throttled`,-0,0),i);break e}Id(r,n,pd,vd,md,t,ud,cd,dd,rd,a,null,-0,0)}break}}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Dn},Ul=null,Ju(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?hd-Ye():(a&4194048)===a?gd-Ye():0,m=eh(d,m),m!==null)?(Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l)):nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Xr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=_t(e,t),t&=~ld,t&=~cd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-st(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&Ct(e,n,t)}function zd(){return W&6?!0:(Df(0,!1),!1)}function Bd(){if(K!==null){if(J===0)var e=K.return;else e=K,wa=Ca=null,ls(e),fo=null,po=0,e=K;for(;e!==null;)Cl(e.alternate,e),e=e.return;K=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),G=e,K=n=Ui(e.current,null),q=t,J=0,nd=null,rd=!1,id=gt(e,t),ad=!1,dd=ud=ld=cd=sd=Y=0,pd=fd=null,md=!1,od=_t(e,t),Ni(),n}function Hd(e,t){F=null,D.H=vc,t===to||t===ro?(t=lo(),J=3):t===no?(t=lo(),J=4):J=t===Ic?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,nd=t,K===null&&(Y=1,Ac(e,Zi(t,e.current)))}function Ud(){var e=Lo.current;return e===null?!0:(q&4194048)===q?Ro===null:(q&62914560)===q||q&536870912?e===Ro:!1}function Wd(){var e=D.H;return D.H=vc,e===null?vc:e}function Gd(){var e=D.A;return D.A=ed,e}function Kd(){Y=4,rd||(q&4194048)!==q&&Lo.current!==null||(id=!0),!(sd&0x7ffffff)&&!(cd&0x7ffffff)||G===null||Rd(G,q,ud,!1)}function qd(e,t,n){var r=W;W|=2;var i=Wd(),a=Gd();(G!==e||q!==t)&&(vd=null,Vd(e,t)),t=!1;var o=Y;e:do try{if(J!==0&&K!==null){var s=K,c=nd;switch(J){case 8:Bd(),o=6;break e;case 3:case 2:case 9:case 6:Lo.current===null&&(t=!0);var l=J;if(J=0,nd=null,$d(e,s,c,l),n&&id){o=0;break e}break;default:l=J,J=0,nd=null,$d(e,s,c,l)}}Jd(),o=Y;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,wa=Ca=null,W=r,D.H=i,D.A=a,K===null&&(G=null,q=0,Ni()),o}function Jd(){for(;K!==null;)Zd(K)}function Yd(e,t){var n=W;W|=2;var r=Wd(),i=Gd();G!==e||q!==t?(vd=null,_d=Ye()+500,Vd(e,t)):id=gt(e,t);e:do try{if(J!==0&&K!==null){t=K;var a=nd;t:switch(J){case 1:J=0,nd=null,$d(e,t,a,1);break;case 2:case 9:if(ao(a)){J=0,nd=null,Qd(t);break}t=function(){J!==2&&J!==9||G!==e||(J=7),Ef(e)},a.then(t,t);break e;case 3:J=7;break e;case 4:J=5;break e;case 7:ao(a)?(J=0,nd=null,Qd(t)):(J=0,nd=null,$d(e,t,a,7));break;case 5:var o=null;switch(K.tag){case 26:o=K.memoizedState;case 5:case 27:var c=K;if(o?Ym(o):c.stateNode.complete){J=0,nd=null;var l=c.sibling;if(l!==null)K=l;else{var u=c.return;u===null?K=null:(K=u,ef(u))}break t}}J=0,nd=null,$d(e,t,a,5);break;case 6:J=0,nd=null,$d(e,t,a,6);break;case 8:Bd(),Y=6;break e;default:throw Error(s(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return wa=Ca=null,D.H=r,D.A=i,W=n,K===null?(G=null,q=0,Ni(),Y):0}function Xd(){for(;K!==null&&!qe();)Zd(K)}function Zd(e){var t=hl(e.alternate,e,od);e.memoizedProps=e.pendingProps,t===null?ef(e):K=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Yc(n,t,t.pendingProps,t.type,void 0,q);break;case 11:t=Yc(n,t,t.pendingProps,t.type.render,t.ref,q);break;case 5:ls(t);var r=t;r===j&&(N?(_a(r),r.tag===5&&r.stateNode!=null&&(M=r.stateNode)):(_a(r),N=!0));default:Cl(n,t),t=K=Wi(t,od),t=hl(n,t,od)}e.memoizedProps=e.pendingProps,t===null?ef(e):K=t}function $d(e,t,n,r){wa=Ca=null,ls(t),fo=null,po=0;var i=t.return;try{if(Fc(e,i,t,n,q)){Y=1,Ac(e,Zi(n,e.current)),K=null;return}}catch(t){if(i!==null)throw K=i,t;Y=1,Ac(e,Zi(n,e.current)),K=null;return}t.flags&32768?(N||r===1?e=!0:id||q&536870912?e=!1:(rd=e=!0,(r===2||r===9||r===3||r===6)&&(r=Lo.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,rd);return}e=t.return;var n=xl(t.alternate,t,od);if(n!==null){K=n;return}if(t=t.sibling,t!==null){K=t;return}K=t=e}while(t!==null);Y===0&&(Y=5)}function tf(e,t){do{var n=Sl(e.alternate,e);if(n!==null){n.flags&=32767,K=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){K=e;return}K=e=n}while(e!==null);Y=6,K=null}function nf(e,t,n,r,i,a,o,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(X!==0);if(W&6)throw Error(s(327));if(t!==null){if(t===e.current)throw Error(s(177));e===G&&(K=G=null,q=0),xd=t,bd=e,Sd=n,wd=i,Td=r,rf(e,t,n,o,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=Mi,St(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=Ha(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf($e,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),Hl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=D.T,D.T=null,i=O.p,O.p=2,a=W,W|=4;try{gu(e,t,n)}finally{W=a,O.p=i,D.T=r}}X=1,Hl?Ed=Mp(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){X!==0&&(0,bd.onRecoverableError)(e,{componentStack:null})}function of(){X===3&&(X=0,Iu(xd,bd),X=4)}function sf(){if(X===1){X=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=D.T,D.T=null;var i=O.p;O.p=2;var a=W;W|=4;try{pu=mu=!1,Mu(t,e,n),n=cp;var o=ni(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&ti(s.ownerDocument.documentElement,s)){if(c!==null&&ri(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=ei(s,h),v=ei(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{W=a,O.p=i,D.T=r}}e.current=t,X=2}}function cf(){if(X===2){X=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=D.T,D.T=null;var r=O.p;O.p=2;var i=W;W|=4;try{vu(e,t.alternate,t)}finally{W=i,O.p=r,D.T=n}}X=3}}function lf(){if(X===4||X===3){X=0;var e=Ed;Ed=null,Je();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?X=5:(X=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(yd=null),Dt(r),n=n.stateNode,at&&typeof at.onCommitFiberRoot==`function`)try{at.onCommitFiberRoot(it,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=D.T,a=O.p,O.p=2,D.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{D.T=n,O.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,za(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(X!==5)return!1;var e=bd,t=Cd;Cd=0;var n=Dt(Sd),r=D.T,i=O.p;try{O.p=32>n?32:n,D.T=null,n=wd,wd=null;var a=bd,o=Sd;if(X=0,xd=bd=null,Sd=0,W&6)throw Error(s(331));var c=W;if(W|=4,Zu(a.current),Uu(a,a.current,o,n),W=c,Df(0,!1),at&&typeof at.onPostCommitFiberRoot==`function`)try{at.onPostCommitFiberRoot(it,a)}catch{}return!0}finally{O.p=i,D.T=r,uf(e,t)}}function pf(e,t,n){t=Zi(n,t),t=Mc(e.stateNode,t,2),e=wo(e,t,2),e!==null&&(xt(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(yd===null||!yd.has(r))){e=Zi(n,e),n=Nc(2),r=wo(t,n,2),r!==null&&(Pc(n,r,t,e),xt(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new td;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(ad=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,G===e&&(q&n)===n&&(Y===4||Y===3&&(q&62914560)===q&&300>Ye()-hd?W&2?ld|=n:Vd(e,0):ld|=n,dd===q&&(dd=0)),Ef(e)}function gf(e,t){t===0&&(t=yt()),e=Ii(e,t),e!==null&&(xt(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return Ge(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-st(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=q,a=ht(r,r===G?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||gt(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=Ye(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}X!==0&&X!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-st(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=vt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=G,n=q,n=ht(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(J===2||J===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Ke(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||gt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Ke(r),Dt(n)){case 2:case 8:n=Qe;break;case 32:n=$e;break;case 268435456:n=tt;break;default:n=$e}return r=jf.bind(null,e),n=Ge(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Ke(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(X!==0&&X!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=q;return r=ht(e,e===G?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),Af(e,Ye()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Fd(e,t,!0)}function Nf(){bp(function(){W&6?Ge(Ze,Of):kf()})}function Pf(){if(Tf===0){var e=Ga;e===0&&(e=dt,dt<<=1,!(dt&261888)&&(dt=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:En(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[Mt]||null).action),o=r.submitter;o&&(t=(t=o[Mt]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Jn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);ic(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),ic(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<Ci.length;Lf++){var Rf=Ci[Lf];wi(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}wi(hi,`onAnimationEnd`),wi(gi,`onAnimationIteration`),wi(_i,`onAnimationStart`),wi(`dblclick`,`onDoubleClick`),wi(`focusin`,`onFocus`),wi(`focusout`,`onBlur`),wi(vi,`onTransitionRun`),wi(yi,`onTransitionStart`),wi(bi,`onTransitionCancel`),wi(xi,`onTransitionEnd`),Xt(`onMouseEnter`,[`mouseout`,`mouseover`]),Xt(`onMouseLeave`,[`mouseout`,`mouseover`]),Xt(`onPointerEnter`,[`pointerout`,`pointerover`]),Xt(`onPointerLeave`,[`pointerout`,`pointerover`]),Yt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Yt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Yt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Yt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Yt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Yt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){ki(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){ki(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[Pt];n===void 0&&(n=t[Pt]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,qt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!Ln||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;s!==null;){if(o=Vt(s),o===null)return;if(c=o.tag,c===5||c===6||c===26||c===27){r=a=o;continue e}s=s.parentNode}}r=r.return}Pn(function(){var r=a,i=kn(n),o=[];e:{var s=Si.get(e);if(s!==void 0){var c=Jn,u=e;switch(e){case`keypress`:if(Un(n)===0)break e;case`keydown`:case`keyup`:c=fr;break;case`focusin`:u=`focus`,c=rr;break;case`focusout`:u=`blur`,c=rr;break;case`beforeblur`:case`afterblur`:c=rr;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:c=tr;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:c=nr;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:c=hr;break;case hi:case gi:case _i:c=ir;break;case xi:c=gr;break;case`scroll`:case`scrollend`:c=Xn;break;case`wheel`:c=_r;break;case`copy`:case`cut`:case`paste`:c=ar;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:c=pr;break;case`submit`:c=mr;break;case`toggle`:case`beforetoggle`:c=vr}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?s===null?null:s+`Capture`:s;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=Fn(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(s=new c(s,u,null,n,i),o.push({event:s,listeners:d}))}}if(!(t&7)){e:{if(c=e===`mouseover`||e===`pointerover`,s=e===`mouseout`||e===`pointerout`,c&&n!==On&&(u=n.relatedTarget||n.fromElement)&&(Vt(u)||u[Nt]))break e;(s||c)&&(u=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,s?(c=n.relatedTarget||n.toElement,s=r,c=c?Vt(c):null,c!==null&&(f=l(c),d=c.tag,c!==f||d!==5&&d!==27&&d!==6)&&(c=null)):(s=null,c=r),s!==c&&(d=tr,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=pr,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=s==null?u:Ut(s),h=c==null?u:Ut(c),u=new d(g,m+`leave`,s,n,i),u.target=f,u.relatedTarget=h,g=null,Vt(i)===r&&(d=new d(p,m+`enter`,c,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=s&&c?T(s,c,Yf):null,s!==null&&Xf(o,u,s,d,!1),c!==null&&f!==null&&Xf(o,f,c,d,!0)))}e:{if(s=r?Ut(r):window,c=s.nodeName&&s.nodeName.toLowerCase(),c===`select`||c===`input`&&s.type===`file`)var _=Rr;else if(Mr(s)){if(zr)_=Jr;else{_=Kr;var v=Gr}}else c=s.nodeName,!c||c.toLowerCase()!==`input`||s.type!==`checkbox`&&s.type!==`radio`?r&&Cn(r.elementType)&&(_=Rr):_=qr;if(_&&=_(e,r)){Nr(o,_,n,i);break e}v&&v(e,s,r)}switch(v=r?Ut(r):window,e){case`focusin`:(Mr(v)||v.contentEditable===`true`)&&(ai=v,oi=r,si=null);break;case`focusout`:si=oi=ai=null;break;case`mousedown`:ci=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:ci=!1,li(o,n,i);break;case`selectionchange`:if(ii)break;case`keydown`:case`keyup`:li(o,n,i)}var y;if(br)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else Or?Er(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(Cr&&n.locale!==`ko`&&(Or||b!==`onCompositionStart`?b===`onCompositionEnd`&&Or&&(y=Hn()):(zn=i,Bn=`value`in zn?zn.value:zn.textContent,Or=!0)),v=Jf(r,b),0<v.length&&(b=new or(b,e,null,n,i),o.push({event:b,listeners:v}),y?b.data=y:(y=Dr(n),y!==null&&(b.data=y)))),(y=Sr?kr(e,n):Ar(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new or(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:v,listeners:b}),v.data=y)),If(o,e,r,n,i)}Vf(o,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=Fn(e,n),i!=null&&r.unshift(qf(e,i,a)),i=Fn(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=Fn(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=Fn(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,i,a){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||yn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&yn(e,``+r);else return;break;case`className`:rn(e,`class`,r);break;case`tabIndex`:rn(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:rn(e,n,r);break;case`style`:Sn(e,r,a);return;case`data`:if(t!==`object`){rn(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=En(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof a==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,i.name,i,null),$(e,t,`formEncType`,i.formEncType,i,null),$(e,t,`formMethod`,i.formMethod,i,null),$(e,t,`formTarget`,i.formTarget,i,null)):($(e,t,`encType`,i.encType,i,null),$(e,t,`method`,i.method,i,null),$(e,t,`target`,i.target,i,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=En(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=Dn);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(s(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=En(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),nn(e,`popover`,r);break;case`xlinkActuate`:an(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:an(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:an(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:an(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:an(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:an(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:an(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:an(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:an(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:nn(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=wn.get(n)||n,nn(e,n,r);else return}A=!0}function tp(e,t,n,r,i,a){switch(n){case`style`:Sn(e,r,a);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(s(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)yn(e,r);else if(typeof r==`number`||typeof r==`bigint`)yn(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=Dn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Jt.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(i=n.endsWith(`Capture`),a=n.slice(2,i?n.length-7:void 0),t=e[Mt]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(a,t,i),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,r,i);break e}A=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):nn(e,n,r)}return}A=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,i=!1,a;for(a in n)if(n.hasOwnProperty(a)){var o=n[a];if(o!=null)switch(a){case`src`:r=!0;break;case`srcSet`:i=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:$(e,t,a,o,n,null)}}i&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=a=o=i=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:i=d;break;case`type`:o=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:a=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(s(137,t));break;default:$(e,t,r,d,n,null)}}mn(e,a,c,l,u,o,i,!1);return;case`select`:for(i in Q(`invalid`,e),r=o=a=null,n)if(n.hasOwnProperty(i)&&(c=n[i],c!=null))switch(i){case`value`:a=c;break;case`defaultValue`:o=c;break;case`multiple`:r=c;default:$(e,t,i,c,n,null)}t=a,n=o,e.multiple=!!r,t==null?n!=null&&gn(e,!!r,n,!0):gn(e,!!r,t,!1);return;case`textarea`:for(o in Q(`invalid`,e),a=i=r=null,n)if(n.hasOwnProperty(o)&&(c=n[o],c!=null))switch(o){case`value`:r=c;break;case`defaultValue`:i=c;break;case`children`:a=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(s(91));break;default:$(e,t,o,c,n,null)}vn(e,r,i,a);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:$(e,t,u,r,n,null)}return;default:if(Cn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var i=null,a=null,o=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(A=!0),a=m;break;case`name`:m!==f&&(A=!0),i=m;break;case`checked`:m!==f&&(A=!0),u=m;break;case`defaultChecked`:m!==f&&(A=!0),d=m;break;case`value`:m!==f&&(A=!0),o=m;break;case`defaultValue`:m!==f&&(A=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(s(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}pn(e,o,c,l,u,d,a,i);return;case`select`:for(a in m=o=c=p=null,n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(a)||$(e,t,a,null,r,l)}for(i in r)if(a=r[i],l=n[i],r.hasOwnProperty(i)&&(a!=null||l!=null))switch(i){case`value`:a!==l&&(A=!0),p=a;break;case`defaultValue`:a!==l&&(A=!0),c=a;break;case`multiple`:a!==l&&(A=!0),o=a;default:a!==l&&$(e,t,i,a,r,l)}t=c,n=o,r=m,p==null?!!r!=!!n&&(t==null?gn(e,!!n,n?[]:``,!1):gn(e,!!n,t,!0)):gn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(i=n[c],n.hasOwnProperty(c)&&i!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,i)}for(o in r)if(i=r[o],a=n[o],r.hasOwnProperty(o)&&(i!=null||a!=null))switch(o){case`value`:i!==a&&(A=!0),p=i;break;case`defaultValue`:i!==a&&(A=!0),m=i;break;case`children`:break;case`dangerouslySetInnerHTML`:if(i!=null)throw Error(s(91));break;default:i!==a&&$(e,t,o,i,r,a)}_n(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(A=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(s(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(Cn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[jt]=r,n[Mt]=t,np(n,e,t),Gt(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Rt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:E({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=Vt(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=T(n,a,w),t===null?t=!1:(h(t,!0,ee,a,n),a=x,x=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=T(r,a,w),t===null?t=!1:(h(t,!0,C,a,r),a=x,S=x=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(s(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var i=t[r];i.tag===6?(i=b(i),Zp(i,n)):b(i).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),Bt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Rt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(s(452));return e;case`head`:if(e=t.head,!e)throw Error(s(453));return e;case`body`:if(e=t.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===Dn&&(e.onclick=null),Bt(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Bt(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=O.d;O.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=Ht(e);t!==null&&t.tag===5&&t.type===`form`?oc(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=fn(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),Gt(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+fn(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+fn(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+fn(n.imageSizes)+`"]`)):i+=`[href="`+fn(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=E({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[zt]=!0,o.onload=o.onerror=function(){Kt(o)}),Gt(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+fn(r)+`"][href="`+fn(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=E({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),Gt(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=Wt(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=E({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);Gt(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=Wt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=E({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Gt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=Wt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=E({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Gt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var i=(i=je.current)?bm(i):null;if(!i)throw Error(s(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=Wt(i).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var a=Wt(i).hoistableStyles,o=a.get(e);if(o||(i=i.ownerDocument||i,o={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},a.set(e,o),(a=i.querySelector(Fm(e)))?a._p||(o.instance=a,o.state.loading=5):(a=vm.get(e),a||(a={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,a)),Lm(i,e,a,o.state))),t&&r===null)throw Error(s(528,``));return o}if(t&&r!==null)throw Error(s(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=Wt(i).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Pm(e){return`href="`+fn(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return E({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[zt]){r.loading=1;return}}else t=e.createElement(`link`),t[zt]=!0,t.onload=t.onerror=Kt.bind(null,t),np(t,`link`,n),Gt(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+fn(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+fn(n.href)+`"]`);if(r)return t.instance=r,Gt(r),r;var i=E({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Gt(r),np(r,`style`,i),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:i=Pm(n.href);var a=e.querySelector(Fm(i));if(a)return t.state.loading|=4,t.instance=a,Gt(a),a;r=Im(n),(i=vm.get(i))&&Hm(r,i),a=(e.ownerDocument||e).createElement(`link`),Gt(a);var o=a;return o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),t.state.loading|=4,Vm(a,n.precedence,e),t.instance=a;case`script`:return a=Rm(n.src),(i=e.querySelector(zm(a)))?(t.instance=i,Gt(i),i):(r=n,(i=vm.get(a))&&(r=E({},n),Um(r,i)),e=e.ownerDocument||e,i=e.createElement(`script`),Gt(i),np(i,`link`,r),e.head.appendChild(i),t.instance=i);case`void`:return null;default:throw Error(s(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Rt]||a[jt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Gt(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),Gt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:ce,Provider:null,Consumer:null,_currentValue:we,_currentValue2:we,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=bt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=bt(0),this.hiddenUpdates=bt(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Vi(3,null,null,t),e.current=a,a.stateNode=e,t=Ra(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},xo(a),e}function uh(e){return e?(e=zi,e):zi}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=Co(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=wo(e,r,t),n!==null&&(Pd(n,e,t),To(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=Ii(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=Et(t);var n=Ii(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=D.T;D.T=null;var a=O.p;try{O.p=2,yh(e,t,n,r)}finally{O.p=a,D.T=i}}function vh(e,t,n,r){var i=D.T;D.T=null;var a=O.p;try{O.p=8,yh(e,t,n,r)}finally{O.p=a,D.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Ht(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=mt(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-st(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(W&6)&&(_d=Ye()+500,Df(0,!1))}}break;case 31:case 13:s=Ii(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=kn(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Vt(e),e!==null){var t=l(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=u(t),e!==null)return e;e=null}else if(n===31){if(e=d(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Xe()){case Ze:return 2;case Qe:return 8;case $e:case et:return 32;case tt:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Ht(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Vt(e.target);if(t!==null){var n=l(t);if(n!==null){if(t=n.tag,t===13){if(t=u(n),t!==null){e.blockedOn=t,kt(e.priority,function(){hh(n)});return}}else if(t===31){if(t=d(n),t!==null){e.blockedOn=t,kt(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);On=r,n.target.dispatchEvent(r),On=null}else return t=Ht(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Ht(n);a!==null&&(e.splice(t,3),t-=3,ic(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[Mt]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[Mt]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));dh(t.current,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[Nt]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ot();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=r.version;if(Kh!==`19.3.1`)throw Error(s(527,Kh,`19.3.1`));O.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(s(188)):(e=Object.keys(e).join(`,`),Error(s(268,e)));return e=p(t),e=e===null?null:m(e),e=e===null?null:e.stateNode,e};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:D,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{it=Jh.inject(qh),at=Jh}catch{}}e.createRoot=function(e,t){if(!c(e))throw Error(s(299));var n=!1,r=``,i=Dc,a=Oc,o=kc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,i,a,o,Uh),e[Nt]=t.current,Wf(e),new Wh(t)}})),c=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=s()})),l=n(),u=c(),d={docTitle:{ko:`XCONDA 마케팅 운영 대시보드`,en:`XCONDA Marketing Ops Dashboard`},subtitleText:{ko:`MHW 공유용 · UTM 규칙 v1.0 (2026-11-13 확정)`,en:`Shared with MHW · UTM rules v1.0 (confirmed Nov 13, 2026)`},openSheet:{ko:`원본 시트 열기 ↗`,en:`Open source sheet ↗`},statusAria:{ko:`현황 요약`,en:`Summary`},statCampaigns:{ko:`캠페인 <b>3건</b> 확정`,en:`Campaigns <b>3</b> confirmed`},statChannels:{ko:`채널 <b>12개</b>`,en:`Channels <b>12</b>`},statScheduled:{ko:`GEO 측정 · Gemini <b>0%</b> (11/30)`,en:`GEO measurement · Gemini <b>0%</b> (Nov 30)`},statLog:{ko:`대장 기록 <b>1건</b> <span class="tag">예시</span>`,en:`Log entries <b>1</b> <span class="tag">Example</span>`},navCal:{ko:`캘린더`,en:`Calendar`},navSearch:{ko:`GEO 측정 · SE 가시성`,en:`GEO Measurement · SE Visibility`},navRequest:{ko:`측정 요청`,en:`Measurement request`},navAnalytics:{ko:`xconda.ai 분석`,en:`xconda.ai Analytics`},tabNavAria:{ko:`섹션 탭`,en:`Section tabs`},navGeo:{ko:`GEO 일정`,en:`GEO schedule`},navPress:{ko:`언론 기사`,en:`Press`},navFest:{ko:`페스티벌`,en:`Festival`},navWeekly:{ko:`주별 일정`,en:`Weekly schedule`},navApproval:{ko:`승인 대기`,en:`Approval queue`},navEntry:{ko:`게시물 입력`,en:`New post`},navLog:{ko:`대장 Log`,en:`Post log`},howtoTitle:{ko:`사용법`,en:`How to use`},howtoNote:{ko:`게시 링크를 만들 때 지키는 10가지 규칙입니다.`,en:`Ten rules to follow when you create a post link.`},how1:{ko:`노란 칸(게시일 · 채널 · 캠페인 · content · 도착 URL)만 입력합니다. 채널과 캠페인은 목록에서 고릅니다.`,en:`Fill in the yellow cells only (post date, channel, campaign, content, landing URL). Pick the channel and campaign from the lists.`},how2:{ko:`최종 링크는 자동으로 만들어집니다. 그대로 복사해 게시물에 붙입니다.`,en:`The final link is built automatically. Copy it into your post as is.`},how3:{ko:`검사 결과가 OK가 아니면, 표시된 문제를 고친 뒤 게시합니다.`,en:`If the check is not OK, fix the issue shown before posting.`},how4:{ko:`content는 팀_일련번호 형식입니다 (<code>mhw_reel01</code>, <code>cb_post03</code>). 같은 소재를 여러 채널에 올리면 번호는 같게, 채널만 다르게 씁니다. 번호는 재사용하지 않습니다.`,en:`content = team_number (<code>mhw_reel01</code>, <code>cb_post03</code>). The same creative on several channels keeps one number; only the channel changes. Never reuse a number.`},how5:{ko:`도착 URL은 <code>www.xconda.ai</code> 또는 <code>hub.xconda.ai/en/…</code> 중 한 도메인만 씁니다. # 뒤에 UTM을 붙이지 않고, 허브 내부 링크에는 UTM을 쓰지 않습니다.`,en:`Landing URL: one domain only, <code>www.xconda.ai</code> or <code>hub.xconda.ai/en/...</code> No UTM after a #. No UTM on internal Hub links.`},how6:{ko:`개별 게시물은 사전 승인이 필요 없습니다. 큐브베리가 주 1회 대장을 확인합니다.`,en:`Individual posts need no prior approval. Cubeberry reviews this log once a week.`},how7:{ko:`잘못 게시된 링크는 지우지 말고 그대로 두고, 바로 아래 줄에 고친 링크를 새로 적습니다.`,en:`Do not delete a link posted by mistake. Leave it and add the corrected link in a new row below.`},utmTermNote:{ko:`유료 검색 광고(utm_term)는 처리 방식이 정해지면 칸을 추가할 예정입니다.`,en:`A utm_term column for paid search will be added once the approach is decided.`},campTitle:{ko:`캠페인`,en:`Campaigns`},campNote:{ko:`확정된 캠페인 3건입니다. 새 캠페인은 시작 3영업일 전에 요청하고, 형식은 주제_YYYYMM (영문 소문자 · 숫자 · 밑줄만)입니다.`,en:`New campaigns are added here by Cubeberry (request 3 business days before start). Format: topic_YYYYMM (start month), lowercase letters, numbers and underscores only.`},badgeConfirmed:{ko:`확정`,en:`Confirmed`},camp1Purpose:{ko:`FLEXBOARD 11월 노출 · 가입`,en:`FLEXBOARD November reach & sign-ups`},camp2Purpose:{ko:`KBS 다큐 사례 확산`,en:`KBS documentary case study`},camp3Purpose:{ko:`허브 글 하단 CTA → www 가입`,en:`Hub post CTA → www sign-ups`},labelLanding:{ko:`도착 URL`,en:`Landing URL`},labelIssued:{ko:`발급일`,en:`Issued`},labelStatus:{ko:`상태`,en:`Status`},statusConfirmed:{ko:`확정 / Confirmed`,en:`Confirmed`},docsTitle:{ko:`중요 문서·링크`,en:`Important doc & Link`},docsNote:{ko:`영어 콘텐츠 작업은 1번 워크스페이스에서 시작합니다. 2~4번은 그 안에 있습니다.`,en:`All English content work starts in the workspace in item 1. Items 2–4 are inside it.`},docStartBadge:{ko:`시작점`,en:`Start here`},doc1Desc:{ko:`영어 콘텐츠 작업은 전부 여기에서. 2~4번은 이 워크스페이스 안에 있음.`,en:`All English content work happens here. Items 2–4 are inside this workspace.`},doc2Desc:{ko:`이 페이지의 사실만 사용. 'Live Values' 표에 현재 크레딧 팩 가격·가입 크레딧·프로모션 상태가 있음. 수정 금지 — 큐브베리가 최신으로 유지.`,en:`Use only the facts on this page. The 'Live Values' table holds current credit pack prices, sign-up credits and promotion status. Please don't edit it; Cubeberry keeps it up to date.`},doc3Desc:{ko:`11월 13일부터 발행하는 모든 링크에 이 규칙 적용.`,en:`Apply these to every link you publish from Nov 13.`},doc4Desc:{ko:`큐브베리 영상 96편(광고·가이드·데모·TV·웹드라마)의 제목·카테고리·언어·해상도·길이·링크 목록. 승인된 영상만 자동으로 추가·삭제됨. 표는 자동 동기화되니 수정 금지. 영상 재게시 전, 특히 클라이언트 작업은 차하나와 먼저 확인할 것.`,en:`96 Cubeberry videos (ads, guides, demos, TV, web dramas) with title, category, language, resolution, length and link. Only approved videos are added or removed automatically. The table syncs automatically, so please don't edit it. Check with Hana Cha before reposting any video, especially client work.`},doc5Desc:{ko:`캘린더 탭에서 게시물을 계획하고, 발행한 모든 링크를 Log 탭에 기록. 최종 링크와 검사는 자동 생성.`,en:`Plan posts in the Calendar tab and log every published link in the Log tab. The final link and check are built automatically.`},socialTitle:{ko:`공식 소셜 계정`,en:`Official social accounts`},socialNote:{ko:`게시·연결할 때 아래 공식 계정만 사용합니다.`,en:`Use only the official accounts below when posting or linking.`},socialEnTitle:{ko:`영어 계정`,en:`English`},socialKoTitle:{ko:`한국어 계정`,en:`Korean`},socialKoTag:{ko:`큐브베리 운영`,en:`run by Cubeberry`},thSocialChannel:{ko:`채널`,en:`Channel`},thHandle:{ko:`핸들`,en:`Handle`},thLink:{ko:`링크`,en:`Link`},thNotes2:{ko:`비고`,en:`Notes`},thSocialChannel2:{ko:`채널`,en:`Channel`},thHandle2:{ko:`핸들`,en:`Handle`},thLink2:{ko:`링크`,en:`Link`},thNotes3:{ko:`비고`,en:`Notes`},noteXEn:{ko:`미사용 — 오피셜 계정은 쓰지 않음`,en:`Not in use — the official account is not used`},noteXKo:{ko:`사용 중 — 한국 X 계정`,en:`In use — Korean X account`},badgeApprovedPending:{ko:`개설 승인됨 · 계정 생성 전`,en:`Approved · not yet created`},badgeXusPending:{ko:`새로 개설 예정`,en:`To be created`},noteNewChannel:{ko:`계정 생성·권한은 미국 측 관리, 콘텐츠 검토는 큐브베리와 협의`,en:`Account creation and permissions managed by the U.S. side; content reviewed with Cubeberry`},xUsLabel:{ko:`(미국 계정)`,en:`(U.S. account)`},noteXUs:{ko:`기존 @Xconda_official과 구분되는 이름으로, 미국 측 관리. 기존 @Xconda_official은 그대로 유지`,en:`A new account under a name distinct from @Xconda_official, managed by the U.S. side. The existing @Xconda_official stays as is`},socialAutoNote:{ko:`[확인 필요] 허브 자동 게시가 @xconda_ai로 연결되는지 확인이 필요합니다.`,en:`[Check needed] Confirm whether Hub auto-posting connects to @xconda_ai.`},socialFooterNote:{ko:`이상한 점이 있거나 링크가 안 열리면 이 스레드에 알려주세요.`,en:`If anything looks off or a link doesn't open, let us know in this thread.`},chTitle:{ko:`채널표`,en:`Channels`},chNote:{ko:`UTM 규칙 v1.0 §4 조합표 기준, 채널 12개입니다. 구글 검색 광고는 처리 방식이 결정되기 전까지 넣지 않습니다.`,en:`Based on UTM rules v1.0 §4. If you add a channel, extend the Log column B dropdown range (A2:A13). Google search ads are not tagged until the approach is decided.`},thChannel:{ko:`채널`,en:`Channel`},thNotes:{ko:`비고`,en:`Notes`},ch1:{ko:`Instagram (피드 · 릴스 · 스토리 · 프로필)`,en:`Instagram (Feed·Reels·Stories·Bio)`},ch2:{ko:`YouTube 영상 설명란`,en:`YouTube Video description`},ch3:{ko:`YouTube 커뮤니티 탭`,en:`YouTube Community tab`},ch4:{ko:`Facebook (페이지 · 그룹)`,en:`Facebook (Page·Group)`},noteTwitter:{ko:`twitter 금지`,en:`Do not use twitter`},noteReddit:{ko:`커스텀 채널 그룹 확인 필요`,en:`Custom channel group to check`},chNewsletter:{ko:`뉴스레터`,en:`Newsletter`},noteNewsletter:{ko:`발송 도구 이름 쓰지 않음`,en:`No tool names`},chIgAds:{ko:`Instagram 광고`,en:`Instagram Ads`},chFbAds:{ko:`Facebook 광고`,en:`Facebook Ads`},chYtAds:{ko:`YouTube 광고`,en:`YouTube Ads`},calTitle:{ko:`콘텐츠 캘린더 — 2026년 11월`,en:`Content Calendar — November 2026`},calNote:{ko:`예정 게시물 1건이 있습니다. 게시 후 대장 Log에 같은 채널 · content로 기록하면 최종 링크와 검사 결과가 자동으로 채워지고, 상태가 '게시됨'인데 대장에 없으면 빨간색으로 표시됩니다.`,en:`After posting, log it in the Log tab with the same channel and content; the calendar fills in the final link and check. A 'Posted' row missing from the log turns red.`},monthViewNote:{ko:`월간 보기 — B1에 월의 1일을 입력하면 달력을 월간 그리드로 볼 수 있습니다.`,en:`Month view — Enter the 1st of a month in B1 to see the calendar as a month grid.`},gcalTitle:{ko:`캘린더`,en:`Calendar`},geoSchedTitle:{ko:`GEO 콘텐츠 10편 게시 일정`,en:`GEO Content — 10-Piece Publishing Schedule`},geoSchedNote:{ko:`날짜는 각 우선 게시 주의 월요일입니다 — 브리프는 주 단위(12월 2주~1월 4주)만 명시합니다. 담당: 차하나 1편 · 최종현 3편 · 김재환 3편 · 황보민혁 3편. 각 편은 허브 블로그글 2편(Q&A 1편 + 제작기 1편) + 유튜브 3~5분 시연 1편입니다. 같은 일정이 XCONDA 공용 캘린더에도 등록돼 있습니다.`,en:`Dates are the Monday of each priority week — the brief lists weeks only (Dec week 2 – Jan week 4). Owners: Hana Cha 1 · Jonghyun Choi 3 · Jaehwan Kim 3 · Minhyuck Hwangbo 3. Each piece is 2 hub blog posts (1 Q&A + 1 production story) + 1 YouTube demo (3–5 min). The same dates are on the shared XCONDA calendar.`},weeklyTitle:{ko:`주별 일정`,en:`Weekly schedule`},weeklyNote:{ko:`GEO 콘텐츠 10편 + 언론 기사 2건 + AI 페스티벌을 주 단위로 한곳에 모았습니다. 11/30주부터 1/25주까지. GEO 각 편은 허브 블로그글 2편 + 유튜브 시연 1편입니다. 같은 일정이 XCONDA 공용 캘린더에도 등록돼 있습니다.`,en:`GEO content (10), press articles (2) and the AI festival in one weekly view, Nov 30 week to Jan 25 week. Each GEO piece is two Hub blog posts plus one YouTube demo. The same events are in the shared XCONDA calendar.`},pressTitle:{ko:`12월 언론 기사 2건`,en:`December Press — 2 Articles`},pressNote:{ko:`담당: 초안·게재 황보민혁 PD, 팩트체크·공개 범위 확인 차하나 PD, 컨펌 대표. 같은 일정이 XCONDA 공용 캘린더에도 등록돼 있습니다.`,en:`Owners: draft and placement Minhyuck Hwangbo, fact-check and disclosure scope Hana Cha, approval CEO. The same dates are on the shared XCONDA calendar.`},festTitle:{ko:`2026 전국민 AI 페스티벌 — DDP C-02`,en:`2026 National AI Festival — DDP C-02`},festNote:{ko:`2026-12-11 (금)~12/13 (일), 동대문디자인플라자(DDP) 아트홀. AI 생활 콘텐츠존 C-02, 3m×3m 기본부스, 전시내용 AI 활용 웹드라마 제작. 같은 일정이 XCONDA 공용 캘린더에도 등록돼 있습니다.`,en:`Dec 11 (Fri)–13 (Sun), 2026, DDP Art Hall. AI Life Content Zone C-02, 3m×3m standard booth, exhibit: AI web drama production. The same dates are on the shared XCONDA calendar.`},festWarn:{ko:`⚠️ 벽체 그래픽의 500 웰컴 크레딧 문구는 삭제해야 합니다 — 웰컴 신규 지급은 11/29 대표 결정으로 즉시 중단됐고 재개 승인 전까지 유지됩니다. 수정본을 받고 12/10 세팅 전에 재확인하세요.`,en:`⚠️ The 500 welcome credit line on the wall graphic must be removed — new welcome credit grants were halted by the CEO decision on Nov 29 and stay halted until resumption is approved. Re-check with the revised graphic before the Dec 10 setup.`},gcalNote:{ko:`공개 캘린더입니다 — 로그인하지 않아도 누구나 일정을 볼 수 있습니다. (XCONDA 공용 캘린더 — MHW와 공유됨)`,en:`This calendar is public — anyone can view it without signing in. (Shared XCONDA calendar with MHW)`},gcalOpen:{ko:`Google 캘린더에서 열기 ↗`,en:`Open in Google Calendar ↗`},gcalReload:{ko:`캘린더 다시 불러오기`,en:`Reload calendar`},gcalFallback:{ko:`캘린더가 비어 보이면 앱 안 브라우저가 외부 캘린더 표시를 막은 경우입니다. 위의 "Google 캘린더에서 열기" 버튼으로 직접 열면 일정을 볼 수 있습니다.`,en:`If the calendar looks empty, the in-app browser is blocking the embedded calendar. Use the "Open in Google Calendar" button above to view the events directly.`},searchTitle:{ko:`GEO 측정 · SE 가시성`,en:`GEO Measurement · SE Visibility`},searchNote:{ko:`AI 검색 답변에서 엑스콘다가 얼마나 언급되는지(GEO, 실제 측정 데이터)와 검색 결과에서 xconda.ai가 얼마나 보이는지(SE 가시성, 아래 숫자는 Rankify 실측)를 한곳에서 확인합니다. SE Ranking은 아직 연동 대기 상태입니다. 12/1 중간 현황 보고를 제출했고, 12/4(금) 대표 정식 보고 예정입니다. 콘텐츠 10편 발행 후 GEO 주별 추이로 효과를 확인합니다.`,en:`How often Xconda is mentioned in AI search answers (GEO, real measured data) and how visible xconda.ai is in search results (SE Visibility, numbers below measured by Rankify) — in one place. SE Ranking is still connection-pending. An interim status report was submitted Dec 1; the formal report to the CEO is due Fri Dec 4. After the 10 content pieces are published, the weekly GEO trend will show the effect.`},searchGeoSub:{ko:`GEO 측정 — 실제 측정 데이터`,en:`GEO Measurement — real measured data`},searchSeoSub:{ko:`SE 가시성 — Rankify 실측`,en:`SE Visibility — measured by Rankify`},searchGeoBadge:{ko:`측정됨`,en:`Measured`},searchSeoBadge:{ko:`Rankify 실측`,en:`Measured by Rankify`},analyticsTitle:{ko:`xconda.ai 분석`,en:`xconda.ai Analytics`},analyticsNote:{ko:`Looker Studio xconda.ai Analytics 기준, 방문부터 생성까지의 퍼널과 유입 채널을 확인합니다. 이 탭은 퍼널·유입 지표만 다룹니다.`,en:`Funnel from visit to creation and acquisition channels, from Looker Studio xconda.ai Analytics. This tab covers funnel and acquisition only.`},analyticsScopeNote:{ko:`이 탭은 퍼널·유입 지표만 다룹니다.`,en:`This tab covers funnel and acquisition only.`},analyticsPending:{ko:`데이터가 아직 없습니다.`,en:`No data yet.`},anCoreTitle:{ko:`핵심지표`,en:`Key metrics`},anVisitorsLabel:{ko:`방문자`,en:`Visitors`},anNewMembersLabel:{ko:`신규 회원`,en:`New members`},anCreationMembersLabel:{ko:`생성 회원`,en:`Creation members`},anCreationsLabel:{ko:`생성 건수`,en:`Creations`},anSuccessRateLabel:{ko:`생성 성공률`,en:`Creation success rate`},anJudgedPromptsLabel:{ko:`판정 프롬프트`,en:`Judged prompts`},anFunnelTitle:{ko:`퍼널 전환율·이탈률`,en:`Funnel conversion & dropout`},anConvVisitToSignup:{ko:`방문→가입 전환율`,en:`Visit → signup conversion`},anDropVisitToSignup:{ko:`방문→가입 이탈률`,en:`Visit → signup dropout`},anConvSignupToCreation:{ko:`가입→생성 전환율`,en:`Signup → creation conversion`},anDropSignupToCreation:{ko:`가입→생성 이탈률`,en:`Signup → creation dropout`},anConvAttemptToSuccess:{ko:`시도→성공 전환율`,en:`Attempt → success conversion`},anDropAttemptToSuccess:{ko:`시도→성공 이탈률`,en:`Attempt → success dropout`},anVisitorFunnelTitle:{ko:`방문자 퍼널`,en:`Visitor funnel`},anMemberFunnelTitle:{ko:`회원 퍼널 (가입 코호트)`,en:`Member funnel (signup cohort)`},anThStage:{ko:`단계`,en:`Stage`},anThUsers:{ko:`사용자 수`,en:`Users`},anStageA1:{ko:`A1 방문`,en:`A1 Visits`},anStageA2:{ko:`A2 툴 조회`,en:`A2 Tool views`},anStageA3:{ko:`A3 가입`,en:`A3 Signups`},anStageB1:{ko:`B1 가입`,en:`B1 Signups`},anStageB2:{ko:`B2 생성 시도`,en:`B2 Creation attempts`},anStageB3:{ko:`B3 생성 성공`,en:`B3 Successful creations`},anChannelReferral:{ko:`Referral (유입)`,en:`Referral`},anCountryUnknown:{ko:`(미상)`,en:`(Unknown)`},anFunnelNote:{ko:`A(방문자)와 B(회원)는 모집단이 달라 이어서 읽지 않습니다. B는 가입 코호트 기준입니다.`,en:`A (visitors) and B (members) cover different populations — do not read them as one continuous funnel. B is signup-cohort based.`},anChannelsTitle:{ko:`유입 채널별 가입·생성`,en:`Acquisition by channel`},anThChannel:{ko:`유입 채널`,en:`Channel`},anThVisitors:{ko:`방문자`,en:`Visitors`},anThSignups:{ko:`가입`,en:`Signups`},anThCreationMembers:{ko:`생성 회원`,en:`Creation members`},anThSignupRate:{ko:`가입률`,en:`Signup rate`},anCountriesTitle:{ko:`국가별 방문자`,en:`Visitors by country`},anThCountry:{ko:`국가`,en:`Country`},anCountriesNote:{ko:`전체 146개국 중 상위 5개국입니다.`,en:`Top 5 of 146 countries.`},analyticsSourceLabel:{ko:`출처`,en:`Source`},analyticsUpdatedLabel:{ko:`갱신`,en:`Updated`},analyticsInternalNote:{ko:`내부계정 제외`,en:`Internal accounts excluded`},geoMeasureBase:{ko:`기준점 11/29 · Gemini 1회 <b>0%</b> (0/30)`,en:`Baseline Nov 29 · Gemini 1 run <b>0%</b> (0/30)`},geoMeasureLatest:{ko:`최신 11/30 · Gemini 3회 <b>0%</b> (0/90)`,en:`Latest Nov 30 · Gemini 3 runs <b>0%</b> (0/90)`},geoMeasureChange:{ko:`변화 <b>0%p</b>`,en:`Change <b>0pp</b>`},geoRunTitle:{ko:`측정 요청`,en:`Request a measurement run`},geoRunNote:{ko:`허용된 메일로 인증 코드를 받아 측정 요청을 할 수 있습니다. 요청하면 큐브베리 쪽에서 측정(Gemini·Claude, 30문항 × 3회)을 실행하고 결과가 이 페이지에 반영됩니다. 실행 중에는 시간이 걸리니 결과는 나중에 확인해 주세요. 요청은 한 번에 하나씩, 실행 후 24시간이 지나야 다시 요청할 수 있습니다.`,en:`Request a measurement with a verification code sent to an allowed email. Cubeberry will run the measurement (Gemini + Claude, 30 questions × 3 runs) and the results will appear on this page. A run takes a while, so please check back later. One request at a time, and you can request again 24 hours after a run finishes.`},geoRunBtn:{ko:`인증하고 요청하기`,en:`Verify and request`},geoMeasureLatestTitle:{ko:`최신 측정 — 2026-12-01 (Gemini + Claude 3회 반복)`,en:`Latest measurement — Dec 1, 2026 (Gemini + Claude, 3 runs)`},geoMeasureBaseTitle:{ko:`기준점 — 2026-11-29 (Gemini 1회)`,en:`Baseline — Nov 29, 2026 (Gemini, 1 run)`},geoMeasureEngineTitle:{ko:`엔진별 상태`,en:`Status by engine`},geoMeasureTrendTitle:{ko:`주별 추이`,en:`Weekly trend`},geoMeasureThBrand:{ko:`브랜드`,en:`Brand`},geoMeasureThMentions:{ko:`언급`,en:`Mentions`},geoMeasureThRate:{ko:`언급률`,en:`Mention rate`},geoMeasureThEngine:{ko:`엔진`,en:`Engine`},geoMeasureThStatus:{ko:`상태`,en:`Status`},geoMeasureThDate:{ko:`날짜`,en:`Date`},geoMeasureThCalls:{ko:`호출`,en:`Calls`},geoMeasureThXconda:{ko:`엑스콘다 언급률`,en:`Xconda mention rate`},geoMeasureThChange:{ko:`변화`,en:`Change`},geoMeasureLatestNote:{ko:`90호출 전부 성공, 실패 0건. 3회 모두 0/30으로 편차 0%p, 안정적입니다.`,en:`All 90 calls succeeded, 0 failures. All 3 runs were 0/30 — 0pp spread, stable.`},geoMeasureGeminiStatus:{ko:`측정됨 (11/30, 3회 반복)`,en:`Measured (Nov 30, 3 runs)`},geoMeasureKeyWait:{ko:`미측정 — API 키 대기 중`,en:`Not yet measured — waiting for API key`},geoMeasureExcluded:{ko:`제외 — 측정 대상 아님`,en:`Excluded — not measured`},geoMeasureClaudeStatus:{ko:`측정됨 (12/1, 3회 반복)`,en:`Measured (Dec 1, 3 runs)`},geoMeasureMethod:{ko:`측정 방법: 질문 30개 고정 · 2엔진(Gemini·Claude) × 30문항 × 3회 반복 = 180호출/주 · 매주 월요일 09:00 · 지표: 언급률·SoM·출처 인용률·평균 언급 순서.`,en:`Method: 30 questions fixed · 2 engines (Gemini, Claude) × 30 questions × 3 runs = 180 calls/week · every Monday 09:00 · metrics: mention rate, SoM, citation rate, average mention rank.`},geoMeasureCaution:{ko:`주의: MHW 30/60/90 KPI 시트의 GEO Score 50.4 / SoM 30.5%와는 측정 방식이 달라 직접 비교하지 않습니다.`,en:`Note: the MHW 30/60/90 KPI sheet’s GEO Score 50.4 / SoM 30.5% uses a different measurement method — do not compare directly.`},geoMeasureReports:{ko:`최신 리포트 파일: 리포트_20261130_0059.html · 리포트_20261129_0146.html — 측정 설계: 02-geo-som-measurement-design, 12/4 보고 초안: 1204_GEO.md`,en:`Latest report files: 리포트_20261130_0059.html · 리포트_20261129_0146.html — measurement design: 02-geo-som-measurement-design, Dec 4 report draft: 1204_GEO.md`},calAria:{ko:`2026년 11월 달력`,en:`November 2026 calendar`},dowMon:{ko:`월`,en:`Mon`},dowTue:{ko:`화`,en:`Tue`},dowWed:{ko:`수`,en:`Wed`},dowThu:{ko:`목`,en:`Thu`},dowFri:{ko:`금`,en:`Fri`},dowSat:{ko:`토`,en:`Sat`},dowSun:{ko:`일`,en:`Sun`},calEventTopic:{ko:`FLEXBOARD 컷 일관성 릴스 #1`,en:`FLEXBOARD shot-consistency reel #1`},schedTitle:{ko:`예정 게시물 — 2026-11-15 · Instagram`,en:`Scheduled post — 2026-11-15 · Instagram`},schedTopic:{ko:`FLEXBOARD 컷 일관성 릴스 #1 / FLEXBOARD shot-consistency reel #1`,en:`FLEXBOARD shot-consistency reel #1`},labelTeam:{ko:`팀`,en:`Team`},labelOwner:{ko:`담당`,en:`Owner`},labelCampaign:{ko:`캠페인`,en:`Campaign`},labelStatus2:{ko:`상태`,en:`Status`},statusScheduled:{ko:`예약 Scheduled`,en:`Scheduled`},labelCheck:{ko:`대장 검사`,en:`Check`},labelFinalLink:{ko:`최종 링크 (대장)`,en:`Final link`},logTitle:{ko:`대장 Log`,en:`Log`},logNote:{ko:`게시한 링크를 한 줄씩 기록하는 곳입니다.`,en:`One row per posted link.`},badgeExample:{ko:`예시 — 형식 안내용`,en:`Example`},badgeCheckOk:{ko:`검사 OK`,en:`Check OK`},labelCampaign2:{ko:`캠페인`,en:`Campaign`},labelLanding2:{ko:`도착 URL`,en:`Landing URL`},copyBtn:{ko:`최종 링크 복사`,en:`Copy`},emptyNote:{ko:`대장 기록은 예시 1건뿐이고, 실제 기록은 아직 없습니다. 이 예시 행은 실제 기록을 시작하면 시트에서 지우는 행입니다.`,en:`No real entries yet — the row above is a format example.`},footerDate:{ko:`기준일 2026-12-01 · UTM 규칙 v1.0 (2026-11-13 확정)`,en:`As of Dec 1, 2026 · UTM rules v1.0 (confirmed Nov 13, 2026)`},footerSheetLabel:{ko:`원본 시트:`,en:`Source sheet:`},footerSheetName:{ko:`XCONDA 마케팅 운영 시트 / Marketing Ops (캘린더 · UTM) — MHW 공유용`,en:`XCONDA Marketing Ops (Calendar · UTM) — Shared with MHW`},collabSummaryTitle:{ko:`MHW 협업·권한 요약`,en:`Working with MHW — summary`},collabSummaryNote:{ko:`소통·역할·접근 권한과 결정 사항을 한곳에 모았습니다. 차하나 PD가 2026-11-13에 MHW에 안내한 내용이며, 가격 항목은 2026-11-20 정책 확정본(v3_final)으로 갱신했습니다. 미결 항목은 날짜를 약속하지 않고 정리되는 대로 공유합니다.`,en:`Communication, roles, access and decisions in one place. As shared with MHW by PD Hana Cha on Nov 13, 2026; the pricing item was updated from the v3_final policy (Nov 20, 2026). Open items carry no promised date; they will be shared once settled.`},summaryDecisionsTitle:{ko:`결정 사항`,en:`Decisions & access`},summaryFlowKey:{ko:`글 흐름`,en:`Article flow`},summaryFlow:{ko:`Draft → In Review → 승인/수정 → 게시 — 차하나 PD가 검토합니다.`,en:`Draft → In Review → approval/revision → published, reviewed by PD Hana Cha.`},collabCommTitle:{ko:`소통 · 회신 기준`,en:`Communication & response times`},collabCommBody:{ko:`MHW 팀 공용 이메일로 소통합니다. 회신은 24시간 이내가 원칙이고, 상황에 따라 24~48시간이 걸릴 수 있습니다. 이메일은 한국어와 영어를 함께 씁니다 — 해외 팀원이 번역하는 과정에서 내용이 잘못 전달되는 것을 막기 위해서입니다.`,en:`We communicate through the MHW shared team email. The standard goal is a reply within 24 hours; depending on workload it may take 24–48 hours. Emails are written in both Korean and English so international team members do not lose meaning in translation.`},collabDocsTitle:{ko:`MHW 30/60/90일 계획 5종 수령 (2026-11-13)`,en:`MHW 30/60/90-day plan — 5 documents received (Nov 13, 2026)`},collabDoc1:{ko:`XCONDA SEO 30/60/90일 계획 (엑셀)`,en:`XCONDA SEO 30/60/90-Day Plan (Excel)`},collabDoc2:{ko:`XCONDA 검증 결과 (엑셀)`,en:`XCONDA Verification Findings (Excel)`},collabDoc3:{ko:`XCONDA 미국 SEO 및 지리 전략 (PPT)`,en:`XCONDA U.S. SEO & GEO Strategy (PPT)`},collabDoc4:{ko:`XCONDA 소셜 미디어 감사 및 성장 계획 (PPT)`,en:`XCONDA Social Media Audit & Growth Plan (PPT)`},collabDoc5:{ko:`큐브베리 브랜드북 (PDF, 2026-11-11 업데이트)`,en:`Cubeberry Brand Book (PDF, updated Nov 11, 2026)`},collabVerifyTitle:{ko:`MHW 검토 범위 — "Requests for MHW Verification" 10개 항목`,en:`MHW review scope — 10 "Requests for MHW Verification" items`},collabVerifyBody:{ko:`허브 기술 태그 · 미국 AI 검색 가시성 · 경쟁사 인용 출처 · 디렉토리 등록 · 리다이렉트 · 미국 허브 접근성 · 영문 콘텐츠 품질 · 미국 키워드 우선순위 · 회사 정체성 · 허브 URL 구조`,en:`Hub technical tags · U.S. AI search visibility · Competitor citation sources · Directory listings · Redirects · U.S. Hub accessibility · English content quality · U.S. keyword priorities · Company entity · Hub URL structure`},collabRolesTitle:{ko:`역할 분담`,en:`Roles`},collabRoleCb:{ko:`큐브베리 — 원본 제품 정보 제공, 기술 SEO 기반·자동화·허브 인프라 운영, 승인된 글 검토 후 hub.xconda.ai/en 게시`,en:`Cubeberry — original product information, technical SEO foundation, automation and Hub operations; reviews approved articles and publishes them on hub.xconda.ai/en`},collabRoleMhw:{ko:`MHW — 미국 시장용 영문 글·영상 제작, 미국 검색 의도·키워드·경쟁사 조사, 승인 콘텐츠 재배포, 영어 현지화·참여·경쟁 모니터링, 주간·월간 보고`,en:`MHW — English articles and videos for the U.S. market, U.S. search intent, keyword and competitor research, redistribution of approved content, localization, engagement, competitor monitoring, weekly and monthly reports`},accessHub:{ko:`승인된 글은 hub.xconda.ai/en에 고유 주소로 게시되고 사이트맵에 포함됩니다.`,en:`Approved articles are published at their own URLs on hub.xconda.ai/en and included in the sitemap.`},accessSocialKey:{ko:`소셜 접근`,en:`Social access`},accessSocial:{ko:`계정은 큐브베리 소유이며, MHW는 역할 권한으로 접근합니다 (YouTube Editor, Meta 비즈니스, X는 추후 안내).`,en:`Accounts are owned by Cubeberry; MHW accesses them by role (YouTube Editor, Meta Business; X to be announced).`},accessPlanBKey:{ko:`접근 권한 (Plan B)`,en:`Access (Plan B)`},accessPlanB:{ko:`MHW는 담당자 부재에 대비해 계정마다 약 3명(팀 공용 이메일 + 실무 담당자)의 권한을 요청했습니다. 플랫폼별 담당자 이름·이메일을 받으면 그 명단으로 YouTube·Meta 초대와 GSC·GA4 권한을 진행합니다. 기존 'jlee@mhwdigital.ai 한 계정' 안은 이 명단으로 대체됩니다.`,en:`MHW asked for access for about 3 people per account (shared team email plus working-level staff) as a backup. Once we receive the per-platform names and emails, YouTube and Meta invites and GSC/GA4 access will be set up for that list. This replaces the earlier 'one account, jlee@mhwdigital.ai' plan.`},accessOpsKey:{ko:`운영 방식`,en:`Operating model`},accessOps:{ko:`MHW가 글로벌 SNS 운영 총괄과 초기 1~2개월 주 1회 사전 승인 후 업로드 방식을 제안했고, 차하나 PD는 "내부에서 상의한 뒤 답변드리겠습니다"라고 답했습니다. 차하나 PD의 2026-11-13 답변은 "영문 게시물은 사전 승인 없이 올리시면 됩니다"였지만, MHW의 주 1회 사전 승인 제안은 아직 미결입니다.`,en:`MHW proposed running global social channels end-to-end, with weekly pre-approval uploads for the first 1–2 months. PD Cha replied that she will answer after internal discussion. Her Nov 13, 2026 reply said English posts need no prior approval, but MHW's weekly pre-approval proposal is still open.`},badgePending:{ko:`미결`,en:`Open`},accessAnalyticsKey:{ko:`분석 (GSC·GA4)`,en:`Analytics (GSC · GA4)`},accessAnalytics:{ko:`GSC·GA4 권한은 MHW 명단으로 진행합니다. 리포트 양식과 KPI는 30/60/90일 계획에 MHW가 제안합니다.`,en:`GSC and GA4 access will be granted to the MHW list. Report format and KPIs are for MHW to propose in the 30/60/90-day plan.`},accessFactKey:{ko:`팩트시트`,en:`Fact sheet`},accessFact:{ko:`Notion 팩트시트(Live Values)가 기준이며, 창구는 차하나 PD입니다.`,en:`The Notion Fact Sheet (Live Values) is the source of truth; the point of contact is PD Hana Cha.`},accessCaseKey:{ko:`사례`,en:`Case studies`},accessCase:{ko:`KBS 다큐부터 영문 사례를 준비 중입니다.`,en:`English case studies are in preparation, starting with the KBS documentary.`},accessPriceKey:{ko:`가격`,en:`Pricing`},accessPrice:{ko:`팩트시트가 기준입니다. 구독 요금제는 v3_final(2026-11-20)로 확정됐지만 아직 발표 전이고, Stripe는 일시 중지 중입니다 — 사용자에게 안내하지 마세요.`,en:`The Fact Sheet is the source of truth. Subscription plans are decided in the v3_final policy (Nov 20, 2026) but not announced yet, and Stripe is temporarily suspended — do not tell users about Stripe.`},linkRulesTitle:{ko:`링크 기준`,en:`Link rules`},linkRulesNote:{ko:`허브 글과 SNS·커뮤니티 글에서 링크를 거는 기준입니다 (차하나 PD, 2026-11-13).`,en:`How to link from Hub articles and social/community posts (PD Hana Cha, Nov 13, 2026).`},linkRule1:{ko:`허브 글 안의 제품·가격·가입 링크는 www.xconda.ai로 겁니다. 허브 글끼리의 링크는 자유롭게 겁니다.`,en:`In Hub articles, product, pricing and sign-up links go to www.xconda.ai. Links between Hub articles are free.`},linkRule2:{ko:`SNS·커뮤니티 글은 www 또는 해당 허브 글에 UTM을 붙여 링크합니다.`,en:`In social and community posts, link to www or the relevant Hub article, with UTM parameters.`},linkRule3:{ko:`게시된 허브 글 주소는 Notion의 Hub URL 칸에 채워 드립니다.`,en:`Published Hub article URLs are filled into the Hub URL field in Notion.`},recentTitle:{ko:`최근 게시물`,en:`Recent posts`},recentNote:{ko:`최근에 올라간 홍보 게시물입니다.`,en:`The latest promotional posts.`},recentPostTitle:{ko:`Seedream 5.5 출시 및 40% 할인 홍보 배너 업로드 완료`,en:`Seedream 5.5 launch & 40% discount promo banner posted`},recentPostMeta:{ko:`2026-11-13 · 차하나 PD 공유 · 필요하면 배너 원본 소스나 추가 자료를 요청할 수 있습니다.`,en:`Nov 13, 2026 · Shared by PD Hana Cha · Ask if you need the banner source files or more materials.`},recentXNote:{ko:`X 게시물은 한국 X 계정 @xconda_ai(사용 중)에서 게시됐습니다.`,en:`The X post was published from the Korean X account @xconda_ai (in use).`},formTitle:{ko:`게시물 입력`,en:`Add / edit / delete posts`},formNote2:{ko:`시트를 열지 않고 여기서 바로 입력합니다.`,en:`Enter posts here, without opening the sheet.`},formNotice:{ko:`입력한 내용은 시트에 바로 저장됩니다. 대시보드 화면은 스냅샷이라 새로 입력한 내용이 보이는 건 다음 갱신 때입니다.`,en:`What you enter is saved to the sheet right away. This dashboard is a snapshot, so new entries appear here at the next refresh.`},modeLog:{ko:`게시 기록 추가`,en:`Add post log`},modeCal:{ko:`예정 추가`,en:`Add schedule`},modeUpdate:{ko:`수정`,en:`Edit`},modeDelete:{ko:`삭제`,en:`Delete`},formUpdateHint:{ko:`수정 모드: 채널과 content로 기존 항목을 찾습니다. 바꿀 칸만 채우고 나머지는 비워 두세요. 도착 URL은 대장 항목에, 주제·상태는 캘린더 항목에 적용됩니다.`,en:`Edit mode: the existing entry is found by channel + content. Fill in only the fields you want to change and leave the rest blank. Landing URL applies to the Log entry; topic and status apply to the Calendar entry.`},formDeleteHint:{ko:`삭제 모드: 삭제할 대상(대장 Log 또는 캘린더)을 고르고 채널과 content로 항목을 먼저 찾아보세요. 삭제는 시트에서 값만 비우는 방식이라 수식은 그대로 유지됩니다.`,en:`Delete mode: choose the target (Post log or Calendar), then find the entry by channel + content first. Deleting only clears the values in the sheet, so all formulas stay intact.`},labelDeleteTarget:{ko:`삭제 대상`,en:`Delete from`},targetLogOpt:{ko:`대장 Log`,en:`Post log (Log)`},targetCalOpt:{ko:`캘린더`,en:`Calendar`},lookupBtn:{ko:`찾아보기`,en:`Find entry`},lookupFoundTitle:{ko:`찾은 항목`,en:`Entry found`},deleteBtn:{ko:`삭제하기`,en:`Delete this entry`},deleteConfirmText:{ko:`정말 삭제할까요? 이 항목이 시트에서 지워집니다.`,en:`Really delete this entry? It will be removed from the sheet.`},deleteConfirmBtn:{ko:`삭제 확인`,en:`Yes, delete it`},deleteCancelBtn:{ko:`취소`,en:`Cancel`},labelCode:{ko:`팀 코드`,en:`Team code`},codeHint:{ko:`MHW와 공유한 팀 코드를 입력하세요.`,en:`Enter the team code shared with you.`},gateTitle:{ko:`팀 코드를 입력하세요`,en:`Enter the team code`},gateDesc:{ko:`게시·수정·삭제를 하려면 팀 코드가 필요합니다. 이 탭을 여는 동안 한 번만 입력하면 됩니다.`,en:`You need the team code to add, edit or delete posts. Enter it once — it lasts while this tab stays open.`},gateSubmit:{ko:`확인하고 시작하기`,en:`Confirm and start`},gateViewOnly:{ko:`보기만 하기`,en:`View only`},gateNote:{ko:`탭을 닫으면 입력한 코드는 사라지고, 다음에 열 때 다시 한 번 묻습니다.`,en:`Closing the tab clears the code, so you will be asked once again next time.`},lockedTitle:{ko:`팀 코드를 입력하면 게시할 수 있습니다`,en:`Enter the team code to post`},lockedDesc:{ko:`지금은 보기 전용입니다. 코드를 입력하면 입력 폼이 열립니다.`,en:`You are in view-only mode. Enter the code to unlock the entry form.`},unlockBtn:{ko:`팀 코드 입력`,en:`Enter team code`},labelDate:{ko:`날짜`,en:`Date`},labelChannel:{ko:`채널`,en:`Channel`},contentHint:{ko:`mhw_ 또는 cb_로 시작 · 소문자·숫자·밑줄만`,en:`Starts with mhw_ or cb_ · lowercase, numbers and underscores only`},labelTeam2:{ko:`팀`,en:`Team`},labelOwner2:{ko:`담당`,en:`Owner`},labelTopic:{ko:`주제`,en:`Topic`},labelStatus3:{ko:`상태`,en:`Status`},selectChannel:{ko:`채널 선택`,en:`Select a channel`},selectCampaign:{ko:`캠페인 선택`,en:`Select a campaign`},formPreviewLabel:{ko:`최종 링크 미리보기`,en:`Final link preview`},formPreviewEmpty:{ko:`채널·캠페인·content·도착 URL을 입력하면 최종 링크가 여기에 표시됩니다.`,en:`Fill in channel, campaign, content and landing URL to preview the final link.`},submitAdd:{ko:`시트에 저장`,en:`Save to sheet`},submitUpdate:{ko:`수정 저장`,en:`Save changes`},calImportBtn:{ko:`캘린더에서 가져오기`,en:`Import from calendar`},calImportNote:{ko:`캘린더에서 직접 만든 일정은 주제·날짜만 가져오고, 채널·캠페인·content는 폼에서 채워야 합니다.`,en:`Events created directly in the calendar import with topic and date only; fill in channel, campaign and content in the form.`},approvalTitle:{ko:`승인 대기`,en:`Approval queue`},approvalNote:{ko:`시트 「승인 대기 Approval」 탭에 등록된 항목입니다. MHW는 노션에서 글을 쓰고, 큐브베리가 여기서 승인합니다. 대기 항목은 나서영이 시트에 직접 추가합니다.`,en:`Items registered in the sheet’s “Approval” tab. MHW writes in Notion; Cubeberry approves here. Queue items are added directly to the sheet by Seo-yeong Na.`},approvalRefresh:{ko:`목록 새로고침`,en:`Refresh list`},approvalEmpty:{ko:`승인 대기 중인 항목이 없습니다`,en:`No items awaiting approval`},approvalNeedCodeTitle:{ko:`팀 코드를 입력하면 승인 대기 목록을 볼 수 있습니다`,en:`Enter the team code to view the approval queue`},approvalNeedCodeDesc:{ko:`지금은 보기 전용이라 목록이 표시되지 않습니다. 코드를 입력하면 대기 항목이 열립니다.`,en:`You are in view-only mode, so the list is hidden. Enter the code to open the pending items.`},approvalUnlockBtn:{ko:`팀 코드 입력`,en:`Enter team code`},publishTitle:{ko:`승인됨 · 게시 대기`,en:`Approved · Awaiting publish`},publishNote:{ko:`승인이 끝난 항목입니다. 허브에 게시한 뒤 Hub URL을 넣고 [게시 완료]를 누르면 노션 상태가 Published로 바뀌고 이 목록에서 사라집니다.`,en:`Approved items ready to publish. After posting to the Hub, enter the Hub URL and press “Mark as published” — the Notion status becomes Published and the item leaves this list.`},publishRefresh:{ko:`목록 새로고침`,en:`Refresh list`},publishEmpty:{ko:`게시 대기 중인 승인 항목이 없습니다`,en:`No approved items awaiting publish`},publishNeedCodeTitle:{ko:`팀 코드를 입력하면 게시 대기 목록을 볼 수 있습니다`,en:`Enter the team code to view the publish list`},publishNeedCodeDesc:{ko:`지금은 보기 전용이라 목록이 표시되지 않습니다. 코드를 입력하면 승인된 항목이 열립니다.`,en:`You are in view-only mode, so the list is hidden. Enter the code to open the approved items.`},publishUnlockBtn:{ko:`팀 코드 입력`,en:`Enter team code`},navCollab:{ko:`MHW 협업·권한 요약`,en:`Working with MHW — summary`},seoPending:{ko:`SE Ranking 연동 대기 — 데이터가 아직 없습니다.`,en:`Waiting for SE Ranking connection — no data yet.`},seoSource:{ko:`출처: Rankify (2026-12-03 스캔·순위 확인) · SE Ranking 연동 대기 — SE Ranking 수치는 아직 없습니다`,en:`Source: Rankify (scan and rankings checked Dec 3, 2026) · SE Ranking connection pending — no SE Ranking numbers yet`},seoScoreLabel:{ko:`SEO 점수 (Rankify)`,en:`SEO score (Rankify)`},seoBreakVis:{ko:`가시성`,en:`Visibility`},seoBreakHealth:{ko:`사이트 건강`,en:`Site health`},seoBreakContent:{ko:`콘텐츠`,en:`Content`},seoPage1Zero:{ko:`페이지 1 진입 0건`,en:`0 keywords on page 1`},seoAvgPosNone:{ko:`30위 밖이라 산출 불가`,en:`Not computable — all keywords rank beyond position 30`},seoAiVisLabel:{ko:`AI 가시성 (Rankify)`,en:`AI visibility (Rankify)`},seoAuditLabel:{ko:`홈페이지 감사`,en:`Homepage audit`},seoOppLabel:{ko:`키워드 기회`,en:`Keyword opportunities`},seoOppSub:{ko:`추적 중 3건 + 미추적 6건`,en:`3 tracked + 6 untracked`},seoIssuesLabel:{ko:`사이트 문제`,en:`Site issues`},seoCompetitorLabel:{ko:`주요 경쟁사`,en:`Top competitor`},seoTrendSingle:{ko:`추이 없음 — 측정 1회뿐입니다. 다음 측정부터 추이가 그려집니다.`,en:`No trend yet — only one measurement so far. The trend will appear from the next measurement.`},seoThDifficulty:{ko:`난이도`,en:`Difficulty`},seoThAiOverview:{ko:`AI Overview`,en:`AI Overview`},seoAiShown:{ko:`뜸 · 인용 없음`,en:`Shown · not cited`},seoBeyond30:{ko:`30위 밖`,en:`beyond top 30`},seoTrackedLabel:{ko:`추적 키워드`,en:`Tracked keywords`},seoTop10Label:{ko:`Top 10 키워드`,en:`Top 10 keywords`},seoAvgPosLabel:{ko:`평균 순위`,en:`Average position`},seoTrendTitle:{ko:`가시성 추이`,en:`Visibility trend`},seoKeywordsTitle:{ko:`키워드 순위`,en:`Keyword rankings`},seoThKeyword:{ko:`키워드`,en:`Keyword`},seoThPosition:{ko:`순위`,en:`Position`},seoThChange:{ko:`변화`,en:`Change`},seoThVolume:{ko:`검색량`,en:`Search volume`},seoNoKeywords:{ko:`표시할 키워드가 없습니다.`,en:`No keywords to show yet.`},seoUpdatedLabel:{ko:`마지막 업데이트`,en:`Last updated`},gscTitle:{ko:`Google Search Console 실측 (hub.xconda.ai, 2026-10-31~11-30)`,en:`Google Search Console actuals (hub.xconda.ai, Oct 31–Nov 30, 2026)`},gscRawNote:{ko:`Rankify 점수와는 다른, 구글 검색 실측 수치입니다 (가시성 점수가 아님).`,en:`Raw Google search performance — not a visibility score, and separate from the Rankify score.`},gscClicksLabel:{ko:`클릭`,en:`Clicks`},gscImprLabel:{ko:`노출`,en:`Impressions`},gscCtrLabel:{ko:`평균 CTR`,en:`Average CTR`},gscQueriesTitle:{ko:`상위 검색어`,en:`Top queries`},gscPagesTitle:{ko:`상위 페이지`,en:`Top pages`},gscThQuery:{ko:`검색어`,en:`Query`},gscThPage:{ko:`페이지`,en:`Page`},gscThClicks:{ko:`클릭`,en:`Clicks`},gscThImpr:{ko:`노출`,en:`Impressions`},gscThCtr:{ko:`CTR`,en:`CTR`},gscFootnote:{ko:`GSC 검색어 28건 중 상위 5건만 표시합니다. 표시된 검색어 합계는 클릭 5·노출 199로, 합계(클릭 15·노출 520)보다 작습니다. Search Console이 희귀 검색어를 익명화하기 때문입니다.`,en:`Top 5 of 28 GSC queries shown. Shown queries total 5 clicks / 199 impressions, below the totals (15 clicks / 520 impressions) because Search Console anonymizes rare queries.`},gscSource:{ko:`출처: Google Search Console (hub.xconda.ai) · 기간 2026-10-31~11-30 · 웹 검색 · 2026-12-03 확인`,en:`Source: Google Search Console (hub.xconda.ai) · Oct 31–Nov 30, 2026 · Web search · checked Dec 3, 2026`},navContent:{ko:`콘텐츠 대시보드`,en:`Content dashboard`},opsSnapshotLabel:{ko:`스냅샷 기준`,en:`Snapshot taken`},opsTestRowNote:{ko:`테스트 행은 실콘텐츠가 아니라 제외했습니다`,en:`Test rows are excluded — not real content`},contentTitle:{ko:`콘텐츠 대시보드`,en:`Content dashboard`},contentNote:{ko:`탭은 공통 · MHW · 큐브베리 3개입니다. MHW는 노션에 직접 업로드하고, 큐브베리는 엑셀에 업로드한 뒤 검수하고 노션에 올립니다.`,en:`Three tabs: Shared, MHW and Cubeberry. MHW uploads directly to Notion; Cubeberry uploads to Excel, reviews, then uploads to Notion.`},tabCommon:{ko:`공통`,en:`Shared`},tabMhw:{ko:`MHW`,en:`MHW`},tabCubeberry:{ko:`큐브베리`,en:`Cubeberry`},commonGeoTitle:{ko:`GEO 측정 — 함께 보는 수치`,en:`GEO measurement — shared numbers`},commonGeoNote:{ko:`AI 검색 답변에서 엑스콘다가 얼마나 언급되는지, 양쪽이 같은 수치를 봅니다. MHW GEO Score 50.4 / SoM 30.5%와는 측정 방식이 달라 직접 비교하지 않습니다.`,en:`How often Xconda is mentioned in AI search answers — both sides see the same numbers. Do not compare directly with the MHW GEO Score 50.4 / SoM 30.5%, which uses a different method.`},commonOpsTitle:{ko:`공유 운영 정보`,en:`Shared ops info`},commonOpsNote:{ko:`캠페인과 채널은 MHW와 공유하는 운영 시트 기준입니다. 새 캠페인은 나서영이 발급합니다.`,en:`Campaigns and channels follow the ops sheet shared with MHW. New campaigns are issued by Seo-yeong Na.`},commonScheduleTitle:{ko:`GEO 콘텐츠 10편 — 함께 보는 게시 일정`,en:`GEO content — 10-piece publishing schedule`},commonScheduleNote:{ko:`주차는 11/29 브리프 확정(12월 2주~1월 4주)입니다. 각 편은 허브 블로그글 2편(Q&A + 제작기) + 유튜브 3~5분 시연 1편입니다.`,en:`Weeks are fixed by the Nov 29 brief (Dec week 2 – Jan week 4). Each piece is 2 Hub blog posts (Q&A + production story) + 1 YouTube demo (3–5 min).`},commonScheduleCount:{ko:`콘텐츠 10편 = 블로그글 20편 + 유튜브 10편`,en:`10 pieces = 20 blog posts + 10 videos`},thTitle:{ko:`제목`,en:`Title`},thWeek:{ko:`게시 주`,en:`Week`},thDate:{ko:`날짜`,en:`Date`},mhwPathLabel:{ko:`업로드 경로`,en:`Upload path`},cbPathLabel:{ko:`업로드 경로`,en:`Upload path`},labelSource:{ko:`출처`,en:`Source`},labelSupport:{ko:`지원`,en:`Support`},videoPathNote:{ko:`유튜브 영상은 별도 게시 경로입니다 — 엑셀·노션 업로드 단계가 적용되지 않습니다.`,en:`YouTube videos follow a separate publishing path — the Excel / Notion upload steps do not apply.`},proposedDateTag:{ko:`제안일`,en:`Proposed date`},cbCountsPrefix:{ko:`큐브베리 —`,en:`Cubeberry —`},cbCountsSuffix:{ko:`건 (블로그글 20 · 유튜브 10)`,en:` items (20 blog posts · 10 videos)`},mhwNotes:{ko:`참고: GEO Score 50.4 / SoM 30.5%는 MHW 측정값이 아니라 대표(이진서)가 공유한 GEOcare 기준값(2026-10-22 측정)입니다. 영문 기사 19편 중 첫 3편 외 16편의 제목·상태는 확인되지 않아 표시하지 않았습니다.`,en:`Note: GEO Score 50.4 / SoM 30.5% is a GEOcare benchmark shared by the CEO (Oct 22, 2026 measurement), not an MHW measurement. Of the 19 English articles under review, only the first 3 are confirmed — the other 16 are not listed.`},articleReadKo:{ko:`한글 번역 보기`,en:`Read Korean translation`},articleKoNote:{ko:`한글 번역본입니다 · 원문은 Notion에서 확인하세요.`,en:`Korean translation — see the Notion original for the source text.`},articleFetched:{ko:`가져온 시간`,en:`Fetched`},articleTranslated:{ko:`번역`,en:`Translated`},articleClose:{ko:`닫기`,en:`Close`},articleImageLabel:{ko:`이미지`,en:`Image`},articleImagesNote:{ko:`이미지 {n}개는 노션 원문에서만 볼 수 있습니다 — 이 페이지에는 글 본문과 이미지 설명만 표시됩니다.`,en:`{n} images are only in the Notion original — this page shows the article text and image captions.`},articleReviewer:{ko:`검수자`,en:`Reviewer`},articleHubLink:{ko:`Hub 글`,en:`Hub post`},articleNotionLink:{ko:`Notion 원문`,en:`Notion original`},articleEdited:{ko:`노션 최종 수정`,en:`Last edited in Notion`},approveBtn:{ko:`승인`,en:`Approve`},approveApproved:{ko:`승인됨`,en:`Approved`},approveOnlyNote:{ko:`승인은 wjwn93@gmail.com만 할 수 있습니다 — 승인 비밀번호를 입력합니다. 메일 인증은 없습니다.`,en:`Only wjwn93@gmail.com can approve — enter the approval password. No email verification.`},approvePasswordPh:{ko:`승인 비밀번호`,en:`Approval password`},approveBadPassword:{ko:`비밀번호가 틀렸습니다.`,en:`Wrong password.`},approveSendCode:{ko:`인증 코드 받기`,en:`Send verification code`},approveCodeSent:{ko:`wjwn93@gmail.com으로 인증 코드를 보냈습니다. 1~2분 안에 도착합니다.`,en:`Verification code sent to wjwn93@gmail.com. It arrives in 1–2 minutes.`},approveCodePh:{ko:`인증 코드 6자리`,en:`6-digit verification code`},approveConfirm:{ko:`승인하기`,en:`Confirm approval`},approveCancel:{ko:`취소`,en:`Cancel`},approveBadCode:{ko:`인증 코드가 틀렸습니다.`,en:`Wrong verification code.`},approveCodeExpired:{ko:`인증 코드가 만료됐습니다. 코드를 다시 받아 주세요.`,en:`The code expired. Please request a new one.`},approveTooSoon:{ko:`방금 코드를 보냈습니다. 잠시 후 다시 시도해 주세요.`,en:`A code was just sent. Please try again shortly.`},approveRateLimited:{ko:`요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.`,en:`Too many requests. Please try again shortly.`},approveAlready:{ko:`이미 승인된 글입니다.`,en:`This article is already approved.`},approveError:{ko:`승인 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.`,en:`Something went wrong while approving. Please try again shortly.`},approveNotAllowed:{ko:`승인 권한이 없는 메일입니다. wjwn93@gmail.com으로만 승인할 수 있습니다.`,en:`This email is not allowed to approve. Only wjwn93@gmail.com can approve.`},approveBadToken:{ko:`인증이 만료됐습니다. 코드를 다시 받아 주세요.`,en:`Verification expired. Please request a new code.`},requestApprovalBtn:{ko:`승인 요청`,en:`Request approval`},approvalRequested:{ko:`승인 요청됨`,en:`Approval requested`},requestApprovalSent:{ko:`승인 요청을 보냈습니다. 승인 버튼이 활성화됐습니다.`,en:`Approval requested. The approval button is now enabled.`},approvalNeedsRequest:{ko:`승인 요청이 있어야 승인할 수 있습니다. 먼저 [승인 요청]을 눌러 주세요.`,en:`Approval is available only after an approval request. Please press [Request approval] first.`},requestApprovalError:{ko:`승인 요청 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.`,en:`Something went wrong while requesting approval. Please try again shortly.`}},f={ko:{idle:`대기 중 — 요청이 없습니다.`,pending:`요청 접수됨 — 측정 대기 중입니다.`,running:`측정 실행 중입니다 — 끝나면 결과가 이 페이지에 반영됩니다.`,done:`최근 실행 완료`,failed:`최근 실행에 실패했습니다 — 다시 요청해 주세요.`,requesting:`요청 중…`,badToken:`인증이 만료됐습니다. 코드를 다시 받아 주세요.`,queued:`이미 요청이 대기 중입니다.`,cooldown:`최근 실행 후 24시간이 지나야 다시 요청할 수 있습니다.`,error:`요청 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.`,emailPh:`이메일 입력`,codePh:`인증 코드 6자리`,sendCode:`코드 받기`,sendingCode:`코드 보내는 중…`,codeSent:`인증 코드를 보냈습니다. 1~2분 안에 도착합니다.`,badEmail:`이메일 주소를 확인해 주세요.`,notAllowed:`허용된 메일이 아닙니다.`,tooSoon:`방금 코드를 보냈습니다. 잠시 후 다시 시도해 주세요.`,rateLimited:`요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.`,badCode:`인증 코드가 틀렸습니다.`,codeExpired:`인증 코드가 만료됐습니다. 코드를 다시 받아 주세요.`,changeEmail:`메일 변경`,mention:`엑스콘다 언급률`},en:{idle:`Idle — no request yet.`,pending:`Request received — waiting for the run.`,running:`Measurement running — results will appear here when done.`,done:`Last run finished`,failed:`The last run failed — please request again.`,requesting:`Requesting…`,badToken:`Verification expired. Please request a new code.`,queued:`A request is already queued.`,cooldown:`You can request again 24 hours after the last run.`,error:`Something went wrong. Please try again shortly.`,emailPh:`Enter your email`,codePh:`6-digit verification code`,sendCode:`Send code`,sendingCode:`Sending code…`,codeSent:`Verification code sent. It arrives in 1–2 minutes.`,badEmail:`Please check the email address.`,notAllowed:`This email is not allowed.`,tooSoon:`A code was just sent. Please try again shortly.`,rateLimited:`Too many requests. Please try again shortly.`,badCode:`Wrong verification code.`,codeExpired:`The code expired. Please request a new one.`,changeEmail:`Change email`,mention:`Xconda mention rate`}},p=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),m=e(((e,t)=>{t.exports=p()}))();function h(e,t){let n=d[t];return n?n[e]??n.ko:t}function g({lang:e,k:t,className:n}){return(0,m.jsx)(`span`,{className:n,dangerouslySetInnerHTML:{__html:h(e,t)}})}function _({id:e,title:t,note:n,noteExtra:r,open:i,onToggle:a,children:o}){return(0,m.jsx)(`section`,{"aria-labelledby":e,className:`mt-12 scroll-mt-3`,children:(0,m.jsxs)(`div`,{children:[(0,m.jsxs)(`button`,{type:`button`,onClick:a,"aria-expanded":i,className:`flex w-full cursor-pointer items-start gap-2.5 text-left`,children:[(0,m.jsx)(`span`,{"aria-hidden":`true`,className:`flex-none text-xl leading-[1.25] text-zinc-500 transition-transform duration-150 ${i?`rotate-90`:``}`,children:`▸`}),(0,m.jsxs)(`span`,{className:`min-w-0 flex-1`,children:[(0,m.jsx)(`h2`,{id:e,className:`mb-1 text-[21px] font-bold tracking-[-0.01em] text-zinc-900`,children:t}),n?(0,m.jsx)(`p`,{className:`mb-0 text-sm text-zinc-500`,children:n}):null,r]})]}),i?(0,m.jsx)(`div`,{className:`mt-4`,children:o}):null]})})}function v({className:e=``,children:t}){return(0,m.jsx)(`div`,{className:`rounded-lg border border-zinc-200 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)] ${e}`,children:t})}function y({children:e}){return(0,m.jsx)(`div`,{className:`overflow-hidden rounded-lg border border-zinc-200 bg-white`,children:e})}function b({children:e,tone:t=`warn`}){return(0,m.jsx)(`p`,{className:`mt-3 rounded-lg px-3.5 py-2.5 text-sm font-semibold ${{warn:`bg-amber-50 text-amber-800`,ok:`bg-emerald-50 text-emerald-800`,err:`bg-red-50 text-red-800`,info:`bg-blue-50 text-blue-800`}[t]}`,children:e})}function x(e){return Number.isInteger(e)?String(e):e.toFixed(1)}function S({lang:e,analytics:t}){let n=t,r=e=>typeof e==`number`?e.toLocaleString(`en-US`):`—`,i=e=>typeof e==`number`?`${e}%`:`—`;if(!n||!n.core)return(0,m.jsx)(`p`,{className:`m-0 mt-4 rounded-lg border border-dashed border-zinc-300 px-3.5 py-3.5 text-sm text-zinc-500`,children:h(e,`analyticsPending`)});let a=n.core,o=n.funnel||{},s=o.conversion||{},c=o.dropout||{},l={A1:`anStageA1`,A2:`anStageA2`,A3:`anStageA3`,B1:`anStageB1`,B2:`anStageB2`,B3:`anStageB3`},u=t=>{let n=String(t||``).split(` `)[0];return l[n]?h(e,l[n]):t},d=t=>t===`Referral (유입)`?h(e,`anChannelReferral`):t,f=t=>t===`(미상)`?h(e,`anCountryUnknown`):t,p=[{label:h(e,`anVisitorsLabel`),value:r(a.visitors)},{label:h(e,`anNewMembersLabel`),value:r(a.newMembers)},{label:h(e,`anCreationMembersLabel`),value:r(a.creationMembers)},{label:h(e,`anCreationsLabel`),value:r(a.creations)},{label:h(e,`anSuccessRateLabel`),value:i(a.successRate)},{label:h(e,`anJudgedPromptsLabel`),value:r(a.judgedPrompts)}],g=[{key:`visitToSignup`,convLabel:h(e,`anConvVisitToSignup`),dropLabel:h(e,`anDropVisitToSignup`)},{key:`signupToCreation`,convLabel:h(e,`anConvSignupToCreation`),dropLabel:h(e,`anDropSignupToCreation`)},{key:`attemptToSuccess`,convLabel:h(e,`anConvAttemptToSuccess`),dropLabel:h(e,`anDropAttemptToSuccess`)}];return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(b,{tone:`info`,children:h(e,`analyticsScopeNote`)}),(0,m.jsx)(`h3`,{className:`mb-3 mt-6 text-[17px] font-bold text-zinc-900`,children:h(e,`anCoreTitle`)}),(0,m.jsx)(`div`,{className:`grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3`,children:p.map(e=>(0,m.jsxs)(v,{className:`p-4`,children:[(0,m.jsx)(`p`,{className:`m-0 text-[13px] font-bold text-zinc-500`,children:e.label}),(0,m.jsx)(`p`,{className:`m-0 mt-1 text-3xl font-extrabold text-zinc-900`,children:e.value})]},e.label))}),(0,m.jsx)(`h3`,{className:`mb-3 mt-6 text-[17px] font-bold text-zinc-900`,children:h(e,`anFunnelTitle`)}),(0,m.jsx)(`div`,{className:`grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3`,children:g.map(e=>(0,m.jsxs)(v,{className:`p-4`,children:[(0,m.jsx)(`p`,{className:`m-0 text-[13px] font-bold text-zinc-500`,children:e.convLabel}),(0,m.jsx)(`p`,{className:`m-0 mt-1 text-3xl font-extrabold text-zinc-900`,children:i(s[e.key])}),(0,m.jsxs)(`p`,{className:`m-0 mt-1 text-sm text-zinc-500`,children:[e.dropLabel,`: `,i(c[e.key])]})]},e.key))}),(0,m.jsx)(`h3`,{className:`mb-3 mt-6 text-[17px] font-bold text-zinc-900`,children:h(e,`anVisitorFunnelTitle`)}),(0,m.jsx)(y,{children:(0,m.jsxs)(`table`,{className:`w-full border-collapse text-[14.5px]`,children:[(0,m.jsx)(`thead`,{children:(0,m.jsxs)(`tr`,{className:`bg-zinc-100 text-left text-[13.5px] text-zinc-500`,children:[(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`anThStage`)}),(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`anThUsers`)})]})}),(0,m.jsx)(`tbody`,{children:(o.visitor||[]).map(e=>(0,m.jsxs)(`tr`,{className:`border-t border-zinc-200 align-top`,children:[(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:u(e.stage)}),(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:r(e.users)})]},e.stage))})]})}),(0,m.jsx)(`h3`,{className:`mb-3 mt-6 text-[17px] font-bold text-zinc-900`,children:h(e,`anMemberFunnelTitle`)}),(0,m.jsx)(y,{children:(0,m.jsxs)(`table`,{className:`w-full border-collapse text-[14.5px]`,children:[(0,m.jsx)(`thead`,{children:(0,m.jsxs)(`tr`,{className:`bg-zinc-100 text-left text-[13.5px] text-zinc-500`,children:[(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`anThStage`)}),(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`anThUsers`)})]})}),(0,m.jsx)(`tbody`,{children:(o.member||[]).map(e=>(0,m.jsxs)(`tr`,{className:`border-t border-zinc-200 align-top`,children:[(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:u(e.stage)}),(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:r(e.users)})]},e.stage))})]})}),(0,m.jsx)(`p`,{className:`mt-3 text-sm text-zinc-500`,children:h(e,`anFunnelNote`)}),(0,m.jsx)(`h3`,{className:`mb-3 mt-6 text-[17px] font-bold text-zinc-900`,children:h(e,`anChannelsTitle`)}),(0,m.jsx)(y,{children:(0,m.jsxs)(`table`,{className:`w-full border-collapse text-[14.5px]`,children:[(0,m.jsx)(`thead`,{children:(0,m.jsxs)(`tr`,{className:`bg-zinc-100 text-left text-[13.5px] text-zinc-500`,children:[(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`anThChannel`)}),(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`anThVisitors`)}),(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`anThSignups`)}),(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`anThCreationMembers`)}),(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`anThSignupRate`)})]})}),(0,m.jsx)(`tbody`,{children:(n.channels||[]).map(e=>(0,m.jsxs)(`tr`,{className:`border-t border-zinc-200 align-top`,children:[(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:d(e.channel)}),(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:r(e.visitors)}),(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:r(e.signups)}),(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:r(e.creationMembers)}),(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:i(e.signupRate)})]},e.channel))})]})}),(0,m.jsx)(`h3`,{className:`mb-3 mt-6 text-[17px] font-bold text-zinc-900`,children:h(e,`anCountriesTitle`)}),(0,m.jsx)(y,{children:(0,m.jsxs)(`table`,{className:`w-full border-collapse text-[14.5px]`,children:[(0,m.jsx)(`thead`,{children:(0,m.jsxs)(`tr`,{className:`bg-zinc-100 text-left text-[13.5px] text-zinc-500`,children:[(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`anThCountry`)}),(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`anThVisitors`)})]})}),(0,m.jsx)(`tbody`,{children:(n.countries||[]).map(e=>(0,m.jsxs)(`tr`,{className:`border-t border-zinc-200 align-top`,children:[(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:f(e.country)}),(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:r(e.visitors)})]},e.country))})]})}),(0,m.jsx)(`p`,{className:`mt-3 text-sm text-zinc-500`,children:h(e,`anCountriesNote`)}),(0,m.jsxs)(`p`,{className:`mt-3 text-sm text-zinc-500`,children:[h(e,`analyticsSourceLabel`),`: `,n.source,` · `,n.period,n.updatedAt?` · ${h(e,`analyticsUpdatedLabel`)}: ${n.updatedAt}`:``]}),n.internalAccountsExcluded?(0,m.jsx)(`p`,{className:`mt-1 text-sm text-zinc-500`,children:h(e,`analyticsInternalNote`)}):null]})}var ee=/(<code>.*?<\/code>|<b>.*?<\/b>|<i>.*?<\/i>|<br\s*\/>|<mention url="[^"]*">.*?<\/mention>|\[[^\]]+\]\([^)]+\)|_[^_\n<>]+_)/gs;function C(e){return e.replace(/<\/?[a-zA-Z][^>]*>/g,``)}function w(e,t){return String(e).split(ee).map((e,n)=>{if(!e)return null;let r;return(r=e.match(/^<code>(.*)<\/code>$/s))?(0,m.jsx)(`code`,{className:`rounded bg-zinc-100 px-1 py-0.5 font-mono text-[0.9em]`,children:C(r[1])},`${t}-${n}`):(r=e.match(/^<b>(.*)<\/b>$/s))?(0,m.jsx)(`b`,{children:w(r[1],`${t}-${n}`)},`${t}-${n}`):(r=e.match(/^<i>(.*)<\/i>$/s))?(0,m.jsx)(`i`,{children:w(r[1],`${t}-${n}`)},`${t}-${n}`):/^<br\s*\/>$/.test(e)?(0,m.jsx)(`br`,{},`${t}-${n}`):(r=e.match(/^<mention url="([^"]*)">(.*)<\/mention>$/s))?(0,m.jsx)(`a`,{href:r[1],target:`_blank`,rel:`noopener`,children:w(r[2],`${t}-${n}`)},`${t}-${n}`):(r=e.match(/^\[([^\]]+)\]\(([^)]+)\)$/))?(0,m.jsx)(`a`,{href:r[2],target:`_blank`,rel:`noopener`,children:r[1]},`${t}-${n}`):(r=e.match(/^_([^_\n<>]+)_$/))&&!r[1].includes(`_`)?(0,m.jsx)(`i`,{children:r[1]},`${t}-${n}`):(0,m.jsx)(`span`,{children:C(e)},`${t}-${n}`)})}function T(e,t){return String(e).split(`
`).map((e,n)=>(0,m.jsxs)(`span`,{children:[n>0?(0,m.jsx)(`br`,{}):null,w(e,`${t}-${n}`)]},`${t}-${n}`))}function E(e){let t=e.trim();return t.startsWith(`## `)||t.startsWith(`### `)||t.startsWith(`#### `)||t.startsWith(`|`)||t.startsWith(`<callout`)||t.startsWith(`<quote>`)||t.startsWith(`<columns>`)||t.startsWith(`<image`)||t.startsWith(`> `)||t.startsWith(`- `)||/^\d+\. /.test(t)||t===`---`}function te(e){let t=String(e).split(`
`),n=[],r=0;for(;r<t.length;){let e=t[r],i=e.trim();if(!i){r++;continue}let a;if(a=i.match(/^####\s+(.*)$/))n.push({type:`h4`,text:a[1]}),r++;else if(a=i.match(/^###\s+(.*)$/))n.push({type:`h3`,text:a[1]}),r++;else if(a=i.match(/^##\s+(.*)$/))n.push({type:`h2`,text:a[1]}),r++;else if(i.startsWith(`|`)){let e=[];for(;r<t.length&&t[r].trim().startsWith(`|`);)e.push(t[r].trim()),r++;let i=e.filter(e=>!/^\|\s*[-: |]+\|$/.test(e)).map(e=>e.replace(/^\|/,``).replace(/\|$/,``).split(`|`).map(e=>e.trim()));i.length>0&&n.push({type:`table`,rows:i})}else if(i.startsWith(`<callout`)||i.startsWith(`<quote>`)){let a=i.startsWith(`<callout`)?`callout`:`quote`,o=(i.match(/icon="([^"]*)"/)||[])[1]||``,s=[e];for(r++;r<t.length&&!t[r].includes(`</${a}>`);)s.push(t[r]),r++;r++;let c=s.join(`
`).replace(/^<callout[^>]*>/,``).replace(/^<quote>/,``).trim();n.push({type:a,icon:o,text:c})}else if(i.startsWith(`<columns>`)){let e=[];for(r++;r<t.length&&!t[r].includes(`</columns>`);)e.push(t[r]),r++;r++;let i=e.join(`
`).split(/<column>|<\/column>/).map(e=>e.trim()).filter(Boolean);n.push({type:`columns`,columns:i})}else if(i.startsWith(`<image`)){let a=[e];if(!i.includes(`</image>`)&&!i.endsWith(`/>`)){for(r++;r<t.length&&!t[r].includes(`</image>`);)a.push(t[r]),r++;r<t.length&&a.push(t[r])}r++;let o=a.join(`
`),s=(((o.match(/source="([^"]*)"/)||[])[1]||``).match(/[?&]name=([^&]+)/)||[])[1]||``,c=o.replace(/<image[^>]*>/,``).replace(/<\/image>/,``).trim();n.push({type:`image`,caption:c,name:decodeURIComponent(s||``)})}else if(i.startsWith(`> `)){let e=[];for(;r<t.length&&t[r].trim().startsWith(`> `);)e.push(t[r].trim().slice(2)),r++;n.push({type:`blockquote`,text:e.join(`
`)})}else if(i.startsWith(`- `)){let e=[];for(;r<t.length&&t[r].trim().startsWith(`- `);)e.push(t[r].trim().slice(2)),r++;n.push({type:`ul`,items:e})}else if(/^\d+\. /.test(i)){let e=[];for(;r<t.length&&/^\d+\. /.test(t[r].trim());)e.push(t[r].trim().replace(/^\d+\.\s*/,``)),r++;n.push({type:`ol`,items:e})}else if(i===`---`)n.push({type:`hr`}),r++;else{let e=[];for(;r<t.length;){let n=t[r];if(!n.trim()||E(n))break;e.push(n),r++}n.push({type:`p`,text:e.join(`
`)})}}return n}function ne({block:e,idx:t,lang:n}){let r=`b${t}`;switch(e.type){case`h2`:return(0,m.jsx)(`h2`,{className:`mt-7 mb-2.5 text-[20px] font-bold text-zinc-900`,children:w(e.text,r)},r);case`h3`:return(0,m.jsx)(`h3`,{className:`mt-6 mb-2 text-[17.5px] font-bold text-zinc-900`,children:w(e.text,r)},r);case`h4`:return(0,m.jsx)(`h4`,{className:`mt-5 mb-1.5 text-[15.5px] font-bold text-zinc-900`,children:w(e.text,r)},r);case`p`:return(0,m.jsx)(`p`,{className:`my-2.5 text-[15px] leading-[1.75] text-zinc-800`,children:T(e.text,r)},r);case`blockquote`:return(0,m.jsx)(`blockquote`,{className:`my-3 rounded-r-lg border-l-4 border-amber-500 bg-amber-50 px-4 py-2.5 text-[14.5px] leading-[1.7] text-zinc-800`,children:T(e.text,r)},r);case`ul`:return(0,m.jsx)(`ul`,{className:`my-2.5 list-disc space-y-1.5 pl-5 text-[15px] leading-[1.7] text-zinc-800`,children:e.items.map((e,t)=>(0,m.jsx)(`li`,{children:T(e,`${r}-${t}`)},t))},r);case`ol`:return(0,m.jsx)(`ol`,{className:`my-2.5 list-decimal space-y-1.5 pl-5 text-[15px] leading-[1.7] text-zinc-800`,children:e.items.map((e,t)=>(0,m.jsx)(`li`,{children:T(e,`${r}-${t}`)},t))},r);case`table`:{let[t,...n]=e.rows;return(0,m.jsx)(`div`,{className:`my-3 overflow-x-auto rounded-lg border border-zinc-200`,children:(0,m.jsxs)(`table`,{className:`w-full border-collapse text-[13.5px] leading-[1.6]`,children:[(0,m.jsx)(`thead`,{children:(0,m.jsx)(`tr`,{className:`bg-zinc-50 text-left`,children:t.map((e,t)=>(0,m.jsx)(`th`,{className:`border-b border-zinc-200 px-3 py-2 font-bold text-zinc-900`,children:w(e,`${r}-h${t}`)},t))})}),(0,m.jsx)(`tbody`,{children:n.map((e,t)=>(0,m.jsx)(`tr`,{className:`border-t border-zinc-100 align-top`,children:e.map((e,n)=>(0,m.jsx)(`td`,{className:`px-3 py-2 text-zinc-800`,children:w(e,`${r}-${t}-${n}`)},n))},t))})]})},r)}case`callout`:case`quote`:return(0,m.jsxs)(`div`,{className:`my-3 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-[14.5px] leading-[1.7] text-zinc-800`,children:[e.icon?(0,m.jsx)(`span`,{className:`mr-1.5`,children:e.icon}):null,T(e.text,r)]},r);case`columns`:return(0,m.jsx)(`div`,{className:`my-3 grid gap-3 sm:grid-cols-2`,children:e.columns.map((e,r)=>(0,m.jsx)(`div`,{className:`min-w-0`,children:te(e).map((e,i)=>(0,m.jsx)(ne,{block:e,idx:Number(`${t}${r}${i}`),lang:n},i))},r))},r);case`image`:return(0,m.jsx)(`figure`,{className:`my-3 rounded-lg border border-dashed border-zinc-300 bg-zinc-50 px-4 py-3 text-center`,children:(0,m.jsxs)(`figcaption`,{className:`text-[13.5px] leading-[1.6] text-zinc-500`,children:[h(n,`articleImageLabel`),` ·`,` `,e.caption?w(e.caption,`${r}-cap`):e.name||`Notion`]})},r);case`hr`:return(0,m.jsx)(`hr`,{className:`my-5 border-zinc-200`},r);default:return null}}function re({body:e,lang:t}){let n=te(e);return(0,m.jsx)(`div`,{children:n.map((e,n)=>(0,m.jsx)(ne,{block:e,idx:n,lang:t},n))})}function ie({lang:e,article:t,fetchedAt:n,onClose:r}){return(0,l.useEffect)(()=>{function e(e){e.key===`Escape`&&r()}window.addEventListener(`keydown`,e);let t=document.body.style.overflow;return document.body.style.overflow=`hidden`,()=>{window.removeEventListener(`keydown`,e),document.body.style.overflow=t}},[r]),t?(0,m.jsx)(`div`,{className:`fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-3 sm:p-6`,role:`dialog`,"aria-modal":`true`,"aria-label":t.title,onClick:r,children:(0,m.jsxs)(`div`,{className:`my-2 w-[min(760px,100%)] rounded-xl bg-white shadow-xl`,onClick:e=>e.stopPropagation(),children:[(0,m.jsxs)(`div`,{className:`sticky top-0 flex items-start justify-between gap-3 rounded-t-xl border-b border-zinc-200 bg-white px-5 py-4`,children:[(0,m.jsxs)(`div`,{className:`min-w-0`,children:[(0,m.jsx)(`h2`,{className:`m-0 text-[19px] leading-snug font-bold text-zinc-900`,children:t.title}),t.title_ko?(0,m.jsx)(`p`,{className:`mt-1 mb-0 text-[15px] leading-snug font-bold text-zinc-700`,children:t.title_ko}):null,(0,m.jsxs)(`p`,{className:`mt-1.5 mb-0 text-[13px] leading-relaxed text-zinc-500`,children:[t.reviewer?(0,m.jsxs)(m.Fragment,{children:[h(e,`articleReviewer`),`: `,t.reviewer,` ·`,` `]}):null,t.pageLastEditedAt?`${h(e,`articleEdited`)}: ${t.pageLastEditedAt.slice(0,10)} · `:null,n?`${h(e,`articleFetched`)}: ${n} · `:null,t.translatedAt?`${h(e,`articleTranslated`)}: ${t.translatedAt} · `:null,t.hubUrl?(0,m.jsxs)(`a`,{href:t.hubUrl,target:`_blank`,rel:`noopener`,children:[h(e,`articleHubLink`),` ↗`]}):null,t.hubUrl?` · `:null,(0,m.jsxs)(`a`,{href:t.notionUrl,target:`_blank`,rel:`noopener`,children:[h(e,`articleNotionLink`),` ↗`]})]})]}),(0,m.jsx)(`button`,{type:`button`,onClick:r,className:`flex-none cursor-pointer rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-sm font-bold text-zinc-700`,children:h(e,`articleClose`)})]}),(0,m.jsxs)(`div`,{className:`px-5 py-4`,children:[(0,m.jsx)(`p`,{className:`mt-0 mb-3 rounded-lg bg-zinc-100 px-3.5 py-2 text-[13px] font-semibold text-zinc-600`,children:h(e,`articleKoNote`)}),t.imageCount>0?(0,m.jsx)(`p`,{className:`mt-0 mb-3 rounded-lg bg-zinc-100 px-3.5 py-2 text-[13px] font-semibold text-zinc-600`,children:h(e,`articleImagesNote`).replace(`{n}`,String(t.imageCount))}):null,(0,m.jsx)(re,{body:t.body,lang:e})]}),(0,m.jsx)(`div`,{className:`flex justify-end rounded-b-xl border-t border-zinc-200 px-5 py-3`,children:(0,m.jsx)(`button`,{type:`button`,onClick:r,className:`cursor-pointer rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-bold text-zinc-700`,children:h(e,`articleClose`)})})]})}):null}var ae=`https://geo-run-request.wjwn93.workers.dev`,oe=`wjwn93@gmail.com`;function se(e,t){try{return new Date(e).toLocaleString(t===`en`?`en-US`:`ko-KR`,{timeZone:`Asia/Seoul`,year:`numeric`,month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`,hour12:!1})}catch{return e}}function ce({lang:e,item:t,article:n,approval:r,request:i,mhwPath:a,fetchedAt:o,onApproved:s,onRequested:c}){let[u,d]=(0,l.useState)(!1),[f,p]=(0,l.useState)(`idle`),[g,_]=(0,l.useState)(``),[y,b]=(0,l.useState)(!1),[x,S]=(0,l.useState)(!1),[ee,C]=(0,l.useState)(null),w=n.body_ko?{...n,body:n.body_ko}:null;async function T(){if(!g)C(`approveBadPassword`);else{b(!0),C(null);try{let e=await fetch(`${ae}/approve`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({email:oe,password:g,article_id:t.id})}),n=await e.json();b(!1),_(``),e.ok&&n.ok?(p(`idle`),C(null),s(t.id,n.approval)):n.error===`already_approved`?(p(`idle`),C(`approveAlready`),s(t.id,n.approval||null)):n.error===`not_requested`?C(`approvalNeedsRequest`):n.error===`bad_password`?C(`approveBadPassword`):n.error===`not_allowed`?C(`approveNotAllowed`):C(`approveError`)}catch{b(!1),_(``),C(`approveError`)}}}async function E(){S(!0),C(null);try{let e=await fetch(`${ae}/request-approval`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({article_id:t.id})}),n=await e.json();S(!1),e.ok&&n.ok?(c(t.id,n.request),C(`requestApprovalSent`)):n.error===`already_approved`?(C(`approveAlready`),s(t.id,n.approval||null)):C(`requestApprovalError`)}catch{S(!1),C(`requestApprovalError`)}}return(0,m.jsxs)(v,{className:`p-4`,children:[(0,m.jsxs)(`div`,{className:`flex flex-wrap items-baseline justify-between gap-2`,children:[(0,m.jsx)(`h3`,{className:`m-0 text-[15.5px] font-bold text-zinc-900`,children:t.title}),(0,m.jsx)(ue,{text:t.statusText,tone:de(t.status)})]}),(0,m.jsxs)(`p`,{className:`mt-1 mb-0 text-[13.5px] text-zinc-500`,children:[t.kindLabel,` · `,t.owner]}),(0,m.jsx)(`p`,{className:`mt-1.5 mb-0 text-[14px]`,children:t.detail}),(0,m.jsx)(le,{lang:e,path:a,stage:t.stage}),(0,m.jsxs)(`div`,{className:`mt-2.5 flex flex-wrap items-center gap-2`,children:[w?(0,m.jsx)(`button`,{type:`button`,onClick:()=>d(!0),className:`cursor-pointer rounded-md border border-zinc-300 bg-white px-3.5 py-2 text-sm font-bold text-zinc-800`,children:h(e,`articleReadKo`)}):null,r?(0,m.jsxs)(`span`,{className:`inline-flex items-center gap-1.5 rounded-md border border-emerald-600 bg-emerald-50 px-3.5 py-2 text-sm font-bold text-emerald-800`,children:[`✓ `,h(e,`approveApproved`),` · `,r.approved_by,` ·`,` `,se(r.approved_at,e)]}):i?f===`idle`?(0,m.jsxs)(m.Fragment,{children:[(0,m.jsxs)(`span`,{className:`inline-flex items-center gap-1.5 rounded-md border border-sky-600 bg-sky-50 px-3.5 py-2 text-sm font-bold text-sky-800`,children:[`✓ `,h(e,`approvalRequested`),` · `,se(i.requested_at,e)]}),(0,m.jsx)(`button`,{type:`button`,disabled:y,onClick:()=>p(`password`),className:`cursor-pointer rounded-md border border-amber-600 bg-amber-50 px-3.5 py-2 text-sm font-bold text-amber-800 disabled:opacity-55`,children:h(e,`approveBtn`)})]}):(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`input`,{type:`password`,autoComplete:`off`,value:g,placeholder:h(e,`approvePasswordPh`),onChange:e=>_(e.target.value),onKeyDown:e=>{e.key===`Enter`&&T()},className:`min-w-[150px] flex-1 rounded-md border border-zinc-300 bg-white px-2.5 py-2 text-sm text-zinc-900`}),(0,m.jsx)(`button`,{type:`button`,disabled:y,onClick:T,className:`cursor-pointer rounded-md border border-amber-600 bg-amber-50 px-3.5 py-2 text-sm font-bold text-amber-800 disabled:opacity-55`,children:y?h(e,`approveConfirm`)+`…`:h(e,`approveConfirm`)}),(0,m.jsx)(`button`,{type:`button`,disabled:y,onClick:()=>{p(`idle`),_(``),C(null)},className:`cursor-pointer rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-700 disabled:opacity-55`,children:h(e,`approveCancel`)})]}):(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`button`,{type:`button`,disabled:x,onClick:E,className:`cursor-pointer rounded-md border border-sky-600 bg-sky-50 px-3.5 py-2 text-sm font-bold text-sky-800 disabled:opacity-55`,children:x?h(e,`requestApprovalBtn`)+`…`:h(e,`requestApprovalBtn`)}),(0,m.jsx)(`button`,{type:`button`,disabled:!0,title:h(e,`approvalNeedsRequest`),className:`cursor-not-allowed rounded-md border border-zinc-300 bg-zinc-100 px-3.5 py-2 text-sm font-bold text-zinc-400`,children:h(e,`approveBtn`)})]}),(0,m.jsxs)(`a`,{className:`text-[13.5px] font-bold`,href:n.notionUrl,target:`_blank`,rel:`noopener`,children:[h(e,`articleNotionLink`),` ↗`]})]}),(0,m.jsx)(`p`,{className:`mt-2 mb-0 text-[12.5px] text-zinc-400`,children:h(e,`articleKoNote`)}),!r&&!i?(0,m.jsx)(`p`,{className:`mt-2 mb-0 text-[12.5px] text-zinc-400`,children:h(e,`approvalNeedsRequest`)}):null,(0,m.jsx)(`p`,{className:`mt-2 mb-0 text-[12.5px] text-zinc-400`,children:h(e,`approveOnlyNote`)}),ee?(0,m.jsx)(`p`,{className:`mt-2 mb-0 rounded-lg bg-amber-50 px-3.5 py-2 text-[13.5px] font-semibold text-amber-800`,children:h(e,ee)}):null,(0,m.jsxs)(`p`,{className:`mt-1.5 mb-0 text-[12.5px] text-zinc-400`,children:[h(e,`labelSource`),`: `,t.source]}),u&&w?(0,m.jsx)(ie,{lang:e,article:w,fetchedAt:o,onClose:()=>d(!1)}):null]})}function le({lang:e,path:t,stage:n}){return!t||n==null?null:(0,m.jsx)(`span`,{className:`mt-1 flex flex-wrap items-center gap-1`,children:t.map((e,t)=>(0,m.jsxs)(`span`,{className:`flex items-center gap-1`,children:[t>0?(0,m.jsx)(`span`,{className:`text-zinc-300`,children:`›`}):null,(0,m.jsx)(`span`,{className:`rounded-full px-2 py-0.5 text-[11.5px] font-bold whitespace-nowrap ${t===n?`bg-amber-100 text-amber-800`:t<n?`bg-emerald-50 text-emerald-800`:`bg-zinc-100 text-zinc-500`}`,children:e})]},e))})}function ue({text:e,tone:t}){let n={amber:`bg-amber-50 text-amber-800`,green:`bg-emerald-50 text-emerald-800`,grey:`bg-zinc-100 text-zinc-500`};return(0,m.jsx)(`span`,{className:`inline-block rounded-full px-2.5 py-0.5 text-[12px] font-bold whitespace-nowrap ${n[t]||n.grey}`,children:e})}function de(e){return e===`draft`||e===`notion_review`?`amber`:e===`video_done`||e===`received`?`green`:`grey`}function fe({lang:e,content:t,geo:n,ops:r,articles:i,sheetUrl:a}){let[o,s]=(0,l.useState)(`common`),c=t?.cubeberry??[],u=t?.mhw??[],d={};for(let e of i?.articles??[])d[e.id]=e;let[f,p]=(0,l.useState)({}),[g,_]=(0,l.useState)({});(0,l.useEffect)(()=>{fetch(`${ae}/approvals`,{cache:`no-store`}).then(e=>e.ok?e.json():null).then(e=>{e&&e.ok&&(p(e.approvals||{}),_(e.requests||{}))}).catch(()=>{})},[]);let y=t?.workflow??{},b=y.mhw?.path??[],x=y.cubeberry?.path??[],S=r?.channels??[],ee=r?.campaigns??[],C=r?.approval??[],w=C.filter(e=>!e.isTest),T=C.filter(e=>e.isTest),E=r?.geo??[],te=r?.counts?.geoTotal??E.length,ne=r?.counts?.geoCompleted??E.filter(e=>e.completed).length,re=[],ie=new Set;for(let e of c)ie.has(e.piece)||(ie.add(e.piece),re.push(e));let oe=[{id:`common`,label:h(e,`tabCommon`)},{id:`mhw`,label:h(e,`tabMhw`)},{id:`cubeberry`,label:h(e,`tabCubeberry`)}],se=n?.latest?.brands?.[0];return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`div`,{className:`mb-3 inline-flex flex-none items-center gap-0.5 rounded-full border border-zinc-200 bg-white p-[3px]`,role:`tablist`,"aria-label":h(e,`contentTitle`),children:oe.map(e=>(0,m.jsxs)(`button`,{type:`button`,role:`tab`,"aria-selected":o===e.id,onClick:()=>s(e.id),className:`min-h-8 cursor-pointer rounded-full border-0 px-3.5 py-1.5 text-[13.5px] font-bold ${o===e.id?`bg-amber-50 text-amber-800`:`bg-transparent text-zinc-500`}`,children:[e.label,e.id===`mhw`?` (${u.length})`:``,e.id===`cubeberry`?` (${c.length})`:``]},e.id))}),o===`common`?(0,m.jsxs)(m.Fragment,{children:[(0,m.jsxs)(`div`,{className:`grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-3`,children:[(0,m.jsxs)(v,{className:`p-4`,children:[(0,m.jsx)(`h3`,{className:`m-0 mb-2 text-base font-bold text-zinc-900`,children:h(e,`commonGeoTitle`)}),se?(0,m.jsx)(`p`,{className:`m-0 text-[14.5px]`,children:e===`ko`?(0,m.jsxs)(m.Fragment,{children:[`최신 `,n.latest.date,` · 엑스콘다 언급`,` `,(0,m.jsx)(`b`,{className:`text-amber-700`,children:se.mentions}),` (`,se.rate,`%)`]}):(0,m.jsxs)(m.Fragment,{children:[`Latest `,n.latest.date,` · Xconda mentions`,` `,(0,m.jsx)(`b`,{className:`text-amber-700`,children:se.mentions}),` (`,se.rate,`%)`]})}):null,(0,m.jsx)(`p`,{className:`mt-2 mb-0 text-[13px] text-zinc-500`,children:h(e,`commonGeoNote`)}),(0,m.jsxs)(`a`,{href:`#search-h`,className:`mt-2 inline-block text-[13.5px] font-bold`,children:[h(e,`navSearch`),` ↗`]})]}),(0,m.jsxs)(v,{className:`p-4`,children:[(0,m.jsx)(`h3`,{className:`m-0 mb-2 text-base font-bold text-zinc-900`,children:h(e,`commonOpsTitle`)}),(0,m.jsxs)(`p`,{className:`m-0 text-[14.5px]`,children:[h(e,`campTitle`),` `,ee.length,e===`ko`?`건`:``,` · `,h(e,`chTitle`),` `,S.length,e===`ko`?`개`:``,` · `,h(e,`approvalTitle`),` `,w.length,e===`ko`?`건`:``]}),r?.source?.snapshotAt?(0,m.jsxs)(`p`,{className:`mt-2 mb-0 text-[13px] text-zinc-500`,children:[h(e,`opsSnapshotLabel`),`: `,r.source.snapshotAt.slice(0,10),` ·`,` `,(0,m.jsx)(`a`,{href:a,target:`_blank`,rel:`noopener`,children:h(e,`openSheet`)})]}):null,(0,m.jsx)(`p`,{className:`mt-2 mb-0 text-[13px] text-zinc-500`,children:h(e,`commonOpsNote`)})]})]}),(0,m.jsxs)(`div`,{className:`mt-3 grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-3`,children:[(0,m.jsxs)(v,{className:`p-4`,children:[(0,m.jsxs)(`h3`,{className:`m-0 mb-2 text-base font-bold text-zinc-900`,children:[h(e,`campTitle`),` · `,ee.length]}),(0,m.jsx)(`ul`,{className:`m-0 list-none p-0 text-[14.5px]`,children:ee.map(t=>(0,m.jsxs)(`li`,{className:`mb-3 last:mb-0`,children:[(0,m.jsx)(`span`,{className:`font-mono text-[13.5px] font-bold`,children:t.utm_campaign}),(0,m.jsx)(`span`,{className:`ml-2 rounded-full bg-emerald-50 px-2 py-0.5 text-[12px] font-bold text-emerald-800`,children:h(e,`badgeConfirmed`)}),(0,m.jsx)(`span`,{className:`block text-zinc-500`,children:e===`en`?t.purpose.split(` / `).pop():t.purpose.split(` / `)[0]}),(0,m.jsx)(`a`,{className:`block truncate text-[13px] text-zinc-500`,href:t.landing_url,target:`_blank`,rel:`noopener`,children:t.landing_url}),(0,m.jsxs)(`span`,{className:`block text-[13px] text-zinc-500`,children:[h(e,`labelIssued`),`: `,t.issued]})]},t.utm_campaign))})]}),(0,m.jsxs)(v,{className:`p-4`,children:[(0,m.jsxs)(`h3`,{className:`m-0 mb-2 text-base font-bold text-zinc-900`,children:[h(e,`chTitle`),` · `,S.length]}),(0,m.jsx)(`ul`,{className:`m-0 list-none p-0 text-[14.5px]`,children:S.map(t=>(0,m.jsxs)(`li`,{className:`mb-1.5 last:mb-0`,children:[e===`en`?t.channel.split(` / `).pop():t.channel.split(` / `)[0],` `,(0,m.jsxs)(`span`,{className:`font-mono text-[12.5px] text-zinc-500`,children:[t.utm_source,` · `,t.utm_medium]}),t.notes?(0,m.jsx)(`span`,{className:`block text-[13px] text-zinc-500`,children:t.notes}):null]},t.channel))})]})]}),(0,m.jsxs)(v,{className:`mt-3 p-4`,children:[(0,m.jsxs)(`h3`,{className:`m-0 mb-2 text-base font-bold text-zinc-900`,children:[h(e,`approvalTitle`),w.length>0?` · ${w.length}`:``]}),w.length===0?(0,m.jsx)(`p`,{className:`m-0 text-[14.5px]`,children:h(e,`approvalEmpty`)}):(0,m.jsx)(`ul`,{className:`m-0 list-none p-0 text-[14.5px]`,children:w.map(e=>(0,m.jsxs)(`li`,{className:`mb-2 last:mb-0`,children:[(0,m.jsx)(`b`,{children:e.title}),` · `,e.channel,` · `,e.status,e.notion_url?(0,m.jsxs)(m.Fragment,{children:[` `,(0,m.jsx)(`a`,{href:e.notion_url,target:`_blank`,rel:`noopener`,children:`Notion ↗`})]}):null]},e.title))}),T.length>0?(0,m.jsxs)(`p`,{className:`mt-2 mb-0 text-[13px] text-zinc-500`,children:[h(e,`opsTestRowNote`),` (`,T.length,e===`ko`?`건`:T.length===1?` row`:` rows`,`)`]}):null,(0,m.jsx)(`p`,{className:`mt-2 mb-0 text-[13px] text-zinc-500`,children:h(e,`approvalNote`)})]}),(0,m.jsxs)(v,{className:`mt-3 p-4`,children:[(0,m.jsx)(`h3`,{className:`m-0 mb-2 text-base font-bold text-zinc-900`,children:h(e,`commonScheduleTitle`)}),(0,m.jsx)(`p`,{className:`m-0 mb-2 text-[13px] text-zinc-500`,children:h(e,`commonScheduleNote`)}),(0,m.jsx)(`div`,{className:`overflow-x-auto`,children:(0,m.jsxs)(`table`,{className:`w-full border-collapse text-[14px]`,children:[(0,m.jsx)(`thead`,{children:(0,m.jsxs)(`tr`,{className:`text-left text-[13px] text-zinc-500`,children:[(0,m.jsx)(`th`,{className:`py-1.5 pr-2 font-bold`,children:`#`}),(0,m.jsx)(`th`,{className:`py-1.5 pr-2 font-bold`,children:h(e,`thTitle`)}),(0,m.jsx)(`th`,{className:`py-1.5 pr-2 font-bold`,children:h(e,`thWeek`)}),(0,m.jsx)(`th`,{className:`py-1.5 font-bold`,children:h(e,`labelOwner`)})]})}),(0,m.jsx)(`tbody`,{children:re.map(e=>(0,m.jsxs)(`tr`,{className:`border-t border-zinc-100 align-top`,children:[(0,m.jsx)(`td`,{className:`py-2 pr-2 font-bold`,children:e.piece}),(0,m.jsx)(`td`,{className:`py-2 pr-2`,children:e.title}),(0,m.jsx)(`td`,{className:`py-2 pr-2 whitespace-nowrap`,children:e.week}),(0,m.jsx)(`td`,{className:`py-2 whitespace-nowrap`,children:e.owner})]},e.piece))})]})}),(0,m.jsxs)(`p`,{className:`mt-2 mb-0 text-[13px] text-zinc-500`,children:[(0,m.jsxs)(`a`,{href:`#gcal-h`,children:[h(e,`navCal`),` ↗`]}),` · `,h(e,`commonScheduleCount`)]})]}),(0,m.jsxs)(v,{className:`mt-3 p-4`,children:[(0,m.jsxs)(`h3`,{className:`m-0 mb-2 text-base font-bold text-zinc-900`,children:[e===`ko`?`GEO 콘텐츠 완료 체크`:`GEO content checklist`,te>0?` · ${e===`ko`?`완료`:`Done`} ${ne} / ${te}`:``]}),E.length>0?(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`div`,{className:`mb-2 h-2 overflow-hidden rounded-full bg-zinc-100`,role:`progressbar`,"aria-valuenow":ne,"aria-valuemin":0,"aria-valuemax":te,"aria-label":e===`ko`?`GEO 콘텐츠 완료율`:`GEO content completion`,children:(0,m.jsx)(`div`,{className:`h-full rounded-full bg-emerald-500`,style:{width:`${te?Math.round(ne/te*100):0}%`}})}),(0,m.jsxs)(`p`,{className:`m-0 mb-2 text-[13px] text-zinc-500`,children:[e===`ko`?`시트에서 체크한 그대로 보여줍니다. 체크는 구글시트에서 바꿉니다.`:`Shown exactly as checked in the sheet. Check items off in the Google Sheet.`,` `,(0,m.jsx)(`a`,{href:a,target:`_blank`,rel:`noopener`,children:h(e,`openSheet`)})]}),(0,m.jsx)(`div`,{className:`overflow-x-auto`,children:(0,m.jsxs)(`table`,{className:`w-full border-collapse text-[14px]`,children:[(0,m.jsx)(`thead`,{children:(0,m.jsxs)(`tr`,{className:`text-left text-[13px] text-zinc-500`,children:[(0,m.jsx)(`th`,{className:`py-1.5 pr-2 font-bold whitespace-nowrap`,children:e===`ko`?`날짜`:`Date`}),(0,m.jsx)(`th`,{className:`py-1.5 pr-2 font-bold`,children:h(e,`thTitle`)}),(0,m.jsx)(`th`,{className:`py-1.5 pr-2 font-bold whitespace-nowrap`,children:e===`ko`?`형식`:`Format`}),(0,m.jsx)(`th`,{className:`py-1.5 pr-2 font-bold whitespace-nowrap`,children:h(e,`labelOwner`)}),(0,m.jsx)(`th`,{className:`py-1.5 font-bold whitespace-nowrap`,children:e===`ko`?`체크`:`Done`})]})}),(0,m.jsx)(`tbody`,{children:E.map((t,n)=>(0,m.jsxs)(`tr`,{className:`border-t border-zinc-100 align-top`,children:[(0,m.jsx)(`td`,{className:`py-2 pr-2 whitespace-nowrap`,children:t.date}),(0,m.jsxs)(`td`,{className:`py-2 pr-2`,children:[(0,m.jsx)(`span`,{className:`font-bold text-amber-700`,children:t.piece}),` · `,t.title,t.statusNote?(0,m.jsx)(`span`,{className:`block text-[13px] text-zinc-500`,children:t.statusNote}):null]}),(0,m.jsx)(`td`,{className:`py-2 pr-2 whitespace-nowrap`,children:t.format}),(0,m.jsx)(`td`,{className:`py-2 pr-2 whitespace-nowrap`,children:t.owner}),(0,m.jsx)(`td`,{className:`py-2 whitespace-nowrap`,children:t.completed?(0,m.jsxs)(`span`,{className:`inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-[12px] font-bold text-emerald-800`,children:[`✓ `,e===`ko`?`완료`:`Done`]}):(0,m.jsx)(`span`,{className:`inline-block rounded-full bg-zinc-100 px-2.5 py-0.5 text-[12px] font-bold text-zinc-500`,children:e===`ko`?`미완료`:`Not done`})})]},`${t.date}-${t.piece}-${n}`))})]})}),r?.source?.snapshotAt?(0,m.jsxs)(`p`,{className:`mt-2 mb-0 text-[13px] text-zinc-500`,children:[h(e,`opsSnapshotLabel`),`: `,r.source.snapshotAt.slice(0,10)]}):null]}):(0,m.jsx)(`p`,{className:`m-0 text-[14.5px]`,children:e===`ko`?`스냅샷에 GEO 체크가 아직 없습니다. 스냅샷을 다시 뽑으면 표시됩니다.`:`The snapshot does not include the GEO checklist yet. Refresh the snapshot to show it.`})]})]}):null,o===`mhw`?(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`p`,{className:`m-0 text-[14.5px]`,children:y.mhw?.note}),(0,m.jsxs)(`p`,{className:`mt-2 text-[13px] text-zinc-500`,children:[h(e,`mhwPathLabel`),`: `,b.join(` → `)]}),(0,m.jsx)(`div`,{className:`mt-2 grid gap-2.5`,children:u.map(t=>{let n=d[t.id];return n?(0,m.jsx)(ce,{lang:e,item:t,article:n,approval:f[t.id]||null,request:g[t.id]||null,mhwPath:b,fetchedAt:i?.source?.fetchedAt,onApproved:(e,t)=>{t&&p(n=>({...n,[e]:t}))},onRequested:(e,t)=>{t&&_(n=>({...n,[e]:t}))}},t.id):(0,m.jsxs)(v,{className:`p-4`,children:[(0,m.jsxs)(`div`,{className:`flex flex-wrap items-baseline justify-between gap-2`,children:[(0,m.jsx)(`h3`,{className:`m-0 text-[15.5px] font-bold text-zinc-900`,children:t.title}),(0,m.jsx)(ue,{text:t.statusText,tone:de(t.status)})]}),(0,m.jsxs)(`p`,{className:`mt-1 mb-0 text-[13.5px] text-zinc-500`,children:[t.kindLabel,` · `,t.owner]}),(0,m.jsx)(`p`,{className:`mt-1.5 mb-0 text-[14px]`,children:t.detail}),(0,m.jsx)(le,{lang:e,path:b,stage:t.stage}),(0,m.jsxs)(`p`,{className:`mt-1.5 mb-0 text-[12.5px] text-zinc-400`,children:[h(e,`labelSource`),`: `,t.source]})]},t.id)})}),(0,m.jsx)(`div`,{className:`mt-3 rounded-lg bg-amber-50 px-3.5 py-2.5 text-[13.5px] font-semibold text-amber-800`,children:h(e,`mhwNotes`)})]}):null,o===`cubeberry`?(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`p`,{className:`m-0 text-[14.5px]`,children:y.cubeberry?.note}),(0,m.jsxs)(`p`,{className:`mt-2 text-[13px] text-zinc-500`,children:[h(e,`cbPathLabel`),`: `,x.join(` → `)]}),(0,m.jsxs)(`p`,{className:`mt-1 text-[13.5px] text-zinc-500`,children:[h(e,`cbCountsPrefix`),` `,c.length,h(e,`cbCountsSuffix`)]}),(0,m.jsx)(`div`,{className:`mt-2 grid gap-2.5`,children:c.map(t=>(0,m.jsxs)(v,{className:`p-4`,children:[(0,m.jsxs)(`div`,{className:`flex flex-wrap items-baseline justify-between gap-2`,children:[(0,m.jsxs)(`h3`,{className:`m-0 text-[15px] font-bold text-zinc-900`,children:[(0,m.jsx)(`span`,{className:`text-amber-700`,children:t.piece}),` · `,t.title]}),(0,m.jsx)(ue,{text:t.statusText,tone:de(t.status)})]}),(0,m.jsxs)(`p`,{className:`mt-1 mb-0 text-[13.5px] text-zinc-500`,children:[t.formatLabel,` · `,t.owner,t.support?` · ${h(e,`labelSupport`)}: ${t.support}`:``]}),(0,m.jsx)(`p`,{className:`mt-1 mb-0 text-[14px]`,children:t.format===`video`&&t.videoNote?t.videoNote:t.detail}),t.format===`video`?(0,m.jsx)(`p`,{className:`mt-1 mb-0 text-[13px] text-zinc-500`,children:h(e,`videoPathNote`)}):(0,m.jsx)(le,{lang:e,path:x,stage:t.stage}),(0,m.jsxs)(`p`,{className:`mt-1.5 mb-0 text-[13px] text-zinc-500`,children:[h(e,`thWeek`),`: `,t.week,` · `,h(e,`thDate`),`: `,t.proposedDate,` `,(0,m.jsx)(`span`,{className:`rounded-full bg-zinc-100 px-2 py-0.5 text-[11.5px] font-bold`,children:h(e,`proposedDateTag`)}),t.questions?` · Q ${t.questions}`:``]}),t.statusNote?(0,m.jsx)(`p`,{className:`mt-1 mb-0 text-[13px] text-zinc-500`,children:t.statusNote}):null]},t.id))})]}):null]})}var pe={latest:`#d97706`,baseline:`#d4d4d8`};function me({bars:e,latestLabel:t,baselineLabel:n,ariaLabel:r}){let i=34+e.labels.length*52;return(0,m.jsx)(`div`,{role:`img`,"aria-label":r,children:(0,m.jsxs)(`svg`,{viewBox:`0 0 680 ${i}`,className:`w-full`,role:`presentation`,children:[(0,m.jsxs)(`g`,{fontSize:`12`,fill:`#52525b`,children:[(0,m.jsx)(`rect`,{x:96,y:`8`,width:`12`,height:`12`,rx:`2`,fill:pe.latest}),(0,m.jsx)(`text`,{x:114,y:`18`,children:t}),(0,m.jsx)(`rect`,{x:246,y:`8`,width:`12`,height:`12`,rx:`2`,fill:pe.baseline}),(0,m.jsx)(`text`,{x:264,y:`18`,children:n})]}),e.labels.map((t,n)=>{let r=34+n*52,i=e.latest[n],a=e.baseline[n];return(0,m.jsxs)(`g`,{children:[(0,m.jsx)(`text`,{x:88,y:r+26,textAnchor:`end`,fontSize:`13`,fill:`#3f3f46`,children:t}),(0,m.jsx)(`rect`,{x:96,y:r+4,width:Math.max(i/70*536,i>0?2:0),height:15,rx:`2`,fill:pe.latest}),(0,m.jsxs)(`text`,{x:96+i/70*536+6,y:r+16,fontSize:`12`,fill:`#52525b`,children:[i,`%`]}),(0,m.jsx)(`rect`,{x:96,y:r+24,width:Math.max(a/70*536,a>0?2:0),height:15,rx:`2`,fill:pe.baseline}),(0,m.jsxs)(`text`,{x:96+a/70*536+6,y:r+36,fontSize:`12`,fill:`#52525b`,children:[a,`%`]})]},t)})]})})}function he({labels:e,series:t,ariaLabel:n,yMax:r=70}){let i=e.map((t,n)=>44+n/(e.length-1)*616),a=e=>248-e/r*218,o=[0,20,40,60],s=e=>e.map((e,t)=>e==null?null:`${i[t]},${a(e)}`).filter(Boolean).join(` `);return(0,m.jsx)(`div`,{role:`img`,"aria-label":n,children:(0,m.jsxs)(`svg`,{viewBox:`0 0 680 280`,className:`w-full`,role:`presentation`,children:[(0,m.jsxs)(`g`,{fontSize:`12`,fill:`#52525b`,children:[(0,m.jsx)(`rect`,{x:44,y:`8`,width:`12`,height:`12`,rx:`2`,fill:`#d97706`}),(0,m.jsx)(`text`,{x:62,y:`18`,children:`Xconda`}),(0,m.jsx)(`rect`,{x:134,y:`8`,width:`12`,height:`12`,rx:`2`,fill:`#2563eb`}),(0,m.jsx)(`text`,{x:152,y:`18`,children:`Runway`})]}),o.map(e=>(0,m.jsxs)(`g`,{children:[(0,m.jsx)(`line`,{x1:44,x2:660,y1:a(e),y2:a(e),stroke:`#e4e4e7`,strokeWidth:`1`}),(0,m.jsxs)(`text`,{x:36,y:a(e)+4,textAnchor:`end`,fontSize:`12`,fill:`#71717a`,children:[e,`%`]})]},e)),t.map(e=>(0,m.jsxs)(`g`,{children:[(0,m.jsx)(`polyline`,{points:s(e.values),fill:`none`,stroke:e.color,strokeWidth:`2.5`,strokeLinejoin:`round`,strokeLinecap:`round`}),e.values.map((t,n)=>t==null?null:(0,m.jsxs)(`g`,{children:[(0,m.jsx)(`circle`,{cx:i[n],cy:a(t),r:`4`,fill:e.color}),(0,m.jsxs)(`text`,{x:i[n],y:a(t)-10,textAnchor:`middle`,fontSize:`12`,fill:`#52525b`,children:[t,`%`]})]},n))]},e.name)),e.map((e,t)=>(0,m.jsx)(`text`,{x:i[t],y:272,textAnchor:`middle`,fontSize:`12`,fill:`#52525b`,children:e},e))]})})}function ge({lang:e,title:t,data:n}){return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`h3`,{className:`mb-3 mt-6 text-[17px] font-bold text-zinc-900`,children:t}),(0,m.jsx)(y,{children:(0,m.jsxs)(`table`,{className:`w-full border-collapse text-[14.5px]`,children:[(0,m.jsx)(`thead`,{children:(0,m.jsxs)(`tr`,{className:`bg-zinc-100 text-left text-[13.5px] text-zinc-500`,children:[(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`geoMeasureThBrand`)}),(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`geoMeasureThMentions`)}),(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`geoMeasureThRate`)}),(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:`SoM`}),(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:`출처 인용률 / Citation rate`}),(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:`평균 언급 순서 / Avg mention rank`})]})}),(0,m.jsx)(`tbody`,{children:n.brands.map(e=>(0,m.jsxs)(`tr`,{className:`border-t border-zinc-200 align-top`,children:[(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:e.name===`Xconda`?(0,m.jsx)(`b`,{children:e.name}):e.name}),(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:e.mentions}),(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:(0,m.jsxs)(`b`,{children:[x(e.rate),`%`]})}),(0,m.jsxs)(`td`,{className:`px-3.5 py-2.5`,children:[e.som.toFixed(1),`%`]}),(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:e.citation}),(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:e.rank})]},e.name))})]})})]})}function _e({lang:e,geo:t}){let n=t.latest,r=t.baseline,i=n.brands[0],a=r.brands[0],o=(i.rate-a.rate).toFixed(1),s=o===`0.0`?`0%p`:`${o>0?`+`:``}${o}%p`,c=e=>e.slice(5).replace(`-`,`/`),l=`경쟁사 언급률 막대 차트: ${c(n.date)} ${n.brands.slice(1).map(e=>`${e.name} ${x(e.rate)}%`).join(`, `)}, Xconda 0%`,u=(t,n,r)=>e===`ko`?`${n} — ${t.date} (${t.engine} ${t.runs}회 반복)`:`${r} — ${t.date} (${t.engine}, ${t.runs} run${t.runs>1?`s`:``})`,d=e=>t.trendChart.labels.map((t,n)=>e[n]==null?null:`${t} ${x(e[n])}%`).filter(Boolean).join(`, `),f=`주별 추이 꺾은선 차트: 엑스콘다 ${d(t.trendChart.xconda)}; Runway ${d(t.trendChart.runway)}`;return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsxs)(`div`,{className:`flex flex-wrap gap-2 rounded-[10px] border border-zinc-200 bg-white px-3.5 py-3`,"aria-label":h(e,`statusAria`),children:[(0,m.jsx)(`span`,{className:`inline-flex items-baseline gap-1.5 rounded-full bg-zinc-100 px-3 py-1.5 text-sm`,children:e===`ko`?(0,m.jsxs)(m.Fragment,{children:[`기준점 `,c(r.date),` · `,r.engine,` `,r.runs,`회`,` `,(0,m.jsxs)(`b`,{className:`text-[17px] text-amber-700`,children:[x(a.rate),`%`]}),` (`,a.mentions,`)`]}):(0,m.jsxs)(m.Fragment,{children:[`Baseline `,r.date.slice(5).replace(`-`,`/`),` · `,r.engine,` `,r.runs,` run `,(0,m.jsxs)(`b`,{className:`text-[17px] text-amber-700`,children:[x(a.rate),`%`]}),` `,`(`,a.mentions,`)`]})}),(0,m.jsx)(`span`,{className:`inline-flex items-baseline gap-1.5 rounded-full bg-zinc-100 px-3 py-1.5 text-sm`,children:e===`ko`?(0,m.jsxs)(m.Fragment,{children:[`최신 `,c(n.date),` · `,n.engine,` `,n.runs,`회`,` `,(0,m.jsxs)(`b`,{className:`text-[17px] text-amber-700`,children:[x(i.rate),`%`]}),` (`,i.mentions,`)`]}):(0,m.jsxs)(m.Fragment,{children:[`Latest `,n.date.slice(5).replace(`-`,`/`),` · `,n.engine,` `,n.runs,` runs`,` `,(0,m.jsxs)(`b`,{className:`text-[17px] text-amber-700`,children:[x(i.rate),`%`]}),` (`,i.mentions,`)`]})}),(0,m.jsxs)(`span`,{className:`inline-flex items-baseline gap-1.5 rounded-full bg-zinc-100 px-3 py-1.5 text-sm`,children:[h(e,`geoMeasureThChange`),` `,(0,m.jsx)(`b`,{className:`text-[17px] text-amber-700`,children:s})]})]}),(0,m.jsx)(ge,{lang:e,title:u(n,`최신 측정`,`Latest measurement`),data:n}),(0,m.jsx)(b,{children:n.note[e]}),(0,m.jsxs)(v,{className:`my-4`,children:[(0,m.jsx)(`div`,{className:`border-b border-zinc-200 px-4 py-3`,children:(0,m.jsxs)(`h3`,{className:`m-0 text-base font-bold text-zinc-900`,children:[`경쟁사 언급률 — `,c(n.date),` vs `,c(r.date),` / Competitor mention rates`]})}),(0,m.jsx)(`div`,{className:`p-4`,children:(0,m.jsx)(me,{bars:t.bars,latestLabel:`${c(n.date)} (${n.calls}개 답변)`,baselineLabel:`${c(r.date)} (${r.calls}개 답변)`,ariaLabel:l})})]}),(0,m.jsx)(ge,{lang:e,title:u(r,`기준점`,`Baseline`),data:r}),(0,m.jsx)(`h3`,{className:`mb-3 mt-6 text-[17px] font-bold text-zinc-900`,children:h(e,`geoMeasureEngineTitle`)}),(0,m.jsx)(y,{children:(0,m.jsxs)(`table`,{className:`w-full border-collapse text-[14.5px]`,children:[(0,m.jsx)(`thead`,{children:(0,m.jsxs)(`tr`,{className:`bg-zinc-100 text-left text-[13.5px] text-zinc-500`,children:[(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`geoMeasureThEngine`)}),(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`geoMeasureThStatus`)})]})}),(0,m.jsx)(`tbody`,{children:t.resultsByEngine.map(t=>(0,m.jsxs)(`tr`,{className:`border-t border-zinc-200 align-top`,children:[(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:t.engine}),(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:t.status[e]})]},t.engine))})]})}),(0,m.jsx)(`h3`,{className:`mb-3 mt-6 text-[17px] font-bold text-zinc-900`,children:`엔진별 측정 결과 / Results by engine`}),(0,m.jsx)(y,{children:(0,m.jsxs)(`table`,{className:`w-full border-collapse text-[14.5px]`,children:[(0,m.jsx)(`thead`,{children:(0,m.jsxs)(`tr`,{className:`bg-zinc-100 text-left text-[13.5px] text-zinc-500`,children:[(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:`엔진 / Engine`}),(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:`상태 / Status`}),(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:`호출 / Calls`}),(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:`엑스콘다 언급률 / Xconda mention rate`})]})}),(0,m.jsx)(`tbody`,{children:t.resultsByEngine.map(t=>(0,m.jsxs)(`tr`,{className:`border-t border-zinc-200 align-top`,children:[(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:t.engine}),(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:t.status[e]}),(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:t.calls}),(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:t.xcondaRate===`—`?`—`:(0,m.jsx)(`b`,{children:t.xcondaRate})})]},t.engine))})]})}),(0,m.jsx)(b,{children:e===`ko`?`2개 엔진(Gemini·Claude)으로 주 180호출입니다.`:`Running 2 engines (Gemini, Claude) is 180 calls/week.`}),(0,m.jsx)(`h3`,{className:`mb-3 mt-6 text-[17px] font-bold text-zinc-900`,children:h(e,`geoMeasureTrendTitle`)}),(0,m.jsx)(y,{children:(0,m.jsxs)(`table`,{className:`w-full border-collapse text-[14.5px]`,children:[(0,m.jsx)(`thead`,{children:(0,m.jsxs)(`tr`,{className:`bg-zinc-100 text-left text-[13.5px] text-zinc-500`,children:[(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`geoMeasureThDate`)}),(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`geoMeasureThCalls`)}),(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`geoMeasureThXconda`)}),(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`geoMeasureThChange`)})]})}),(0,m.jsx)(`tbody`,{children:t.trend.map(e=>(0,m.jsxs)(`tr`,{className:`border-t border-zinc-200 align-top`,children:[(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:e.date}),(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:e.calls}),(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:e.xcondaRate==null?(0,m.jsx)(`b`,{children:`—`}):(0,m.jsxs)(`b`,{children:[x(e.xcondaRate),`%`]})}),(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:e.change})]},e.date))})]})}),(0,m.jsx)(b,{children:e===`ko`?`12/7(월) 09:00 주간 측정 예정 — 2엔진(Gemini·Claude) × 30문항 × 3회. 측정 시점이 2개라 아직 추세 방향을 말하기는 이릅니다.`:`Next weekly measurement Mon Dec 7, 09:00 — 2 engines (Gemini, Claude) × 30 questions × 3 runs. Two time points are too few to call a direction.`}),(0,m.jsxs)(v,{className:`my-4`,children:[(0,m.jsx)(`div`,{className:`border-b border-zinc-200 px-4 py-3`,children:(0,m.jsx)(`h3`,{className:`m-0 text-base font-bold text-zinc-900`,children:`주별 추이 — 엑스콘다·Runway 언급률 / Weekly trend`})}),(0,m.jsx)(`div`,{className:`p-4`,children:(0,m.jsx)(he,{labels:t.trendChart.labels,series:[{name:`Xconda`,color:`#d97706`,values:t.trendChart.xconda},{name:`Runway`,color:`#2563eb`,values:t.trendChart.runway}],ariaLabel:f})})]})]})}var ve=`https://geo-run-request.wjwn93.workers.dev`;function ye({lang:e}){let[t,n]=(0,l.useState)(null),[r,i]=(0,l.useState)(``),[a,o]=(0,l.useState)(``),[s,c]=(0,l.useState)(`email`),[u,d]=(0,l.useState)(!1),[p,g]=(0,l.useState)(null),_=(0,l.useRef)(null),y=f[e]||f.ko;async function b(){try{let e=await(await fetch(`${ve}/status`)).json();n(e.state||{status:`idle`})}catch{}}(0,l.useEffect)(()=>{b()},[]),(0,l.useEffect)(()=>(_.current&&=(clearInterval(_.current),null),t&&(t.status===`pending`||t.status===`running`)&&(_.current=setInterval(b,3e4)),()=>{_.current&&clearInterval(_.current)}),[t?.status]);function x(){if(p)return y[p]||y.error;let e=t;if(!e||e.status===`idle`)return y.idle;if(e.status===`pending`)return y.pending+(e.requested_at?` (${e.requested_at})`:``);if(e.status===`running`)return y.running+(e.started_at?` (${e.started_at})`:``);if(e.status===`done`){let t=e.result||{};return y.done+(e.finished_at?` (${e.finished_at})`:``)+` — `+y.mention+` `+(t.xconda_rate==null?`—`:`${t.xconda_rate}%`)}return e.status===`failed`?y.failed:y.idle}async function S(){let e=r.trim().toLowerCase();if(!e||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e))g(`badEmail`);else{d(!0),g(null);try{let t=await fetch(`${ve}/request-code`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({email:e})}),n=await t.json();d(!1),t.ok&&n.ok?(c(`code`),g(`codeSent`)):n.error===`not_allowed`?g(`notAllowed`):n.error===`bad_email`?g(`badEmail`):n.error===`too_soon`?g(`tooSoon`):n.error===`rate_limited`?g(`rateLimited`):g(`error`)}catch{d(!1),g(`error`)}}}async function ee(){let e=r.trim().toLowerCase(),t=a.trim();if(!/^\d{6}$/.test(t))g(`badCode`);else{d(!0),g(null);try{let r=await fetch(`${ve}/verify`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({email:e,code:t})}),i=await r.json();if(!r.ok||!i.ok){d(!1),i.error===`bad_code`?g(`badCode`):i.error===`code_expired`?g(`codeExpired`):i.error===`too_many_attempts`?g(`rateLimited`):g(`error`);return}let a=await fetch(`${ve}/request`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({email:e,token:i.token})}),s=await a.json();d(!1),a.ok&&s.ok?(n(s.state),o(``),c(`email`),g(null)):s.error===`bad_token`?g(`badToken`):s.error===`already_queued`?n(s.state):s.error===`cooldown`?g(`cooldown`):g(`error`)}catch{d(!1),g(`error`)}}}return(0,m.jsx)(`section`,{"aria-labelledby":`geoRun-h`,className:`mt-12 scroll-mt-3`,children:(0,m.jsxs)(v,{children:[(0,m.jsx)(`div`,{className:`border-b border-zinc-200 px-4 py-3`,children:(0,m.jsx)(`h3`,{id:`geoRun-h`,className:`m-0 text-base font-bold text-zinc-900`,children:h(e,`geoRunTitle`)})}),(0,m.jsxs)(`div`,{className:`p-4`,children:[(0,m.jsx)(`p`,{className:`m-0 text-[15px]`,children:h(e,`geoRunNote`)}),s===`email`?(0,m.jsxs)(`div`,{className:`my-2 flex flex-wrap items-center gap-2`,children:[(0,m.jsx)(`input`,{id:`geoRunEmail`,type:`email`,autoComplete:`email`,value:r,placeholder:y.emailPh,onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`&&S()},className:`min-w-[180px] flex-1 rounded-md border border-zinc-300 bg-white px-2.5 py-2 text-sm text-zinc-900`}),(0,m.jsx)(`button`,{id:`geoRunSendCodeBtn`,type:`button`,disabled:u,onClick:S,className:`cursor-pointer rounded-md border border-amber-600 bg-amber-50 px-4 py-2 text-sm font-bold text-amber-800 disabled:opacity-55`,children:u?y.sendingCode:y.sendCode})]}):(0,m.jsxs)(`div`,{className:`my-2 flex flex-wrap items-center gap-2`,children:[(0,m.jsx)(`input`,{id:`geoRunCode`,type:`text`,inputMode:`numeric`,autoComplete:`one-time-code`,value:a,placeholder:y.codePh,onChange:e=>o(e.target.value.replace(/\D/g,``).slice(0,6)),onKeyDown:e=>{e.key===`Enter`&&ee()},className:`min-w-[180px] flex-1 rounded-md border border-zinc-300 bg-white px-2.5 py-2 text-sm text-zinc-900`}),(0,m.jsx)(`button`,{id:`geoRunBtn`,type:`button`,disabled:u,onClick:ee,className:`cursor-pointer rounded-md border border-amber-600 bg-amber-50 px-4 py-2 text-sm font-bold text-amber-800 disabled:opacity-55`,children:u?y.requesting:h(e,`geoRunBtn`)}),(0,m.jsx)(`button`,{type:`button`,disabled:u,onClick:()=>{c(`email`),o(``),g(null)},className:`cursor-pointer rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-700 disabled:opacity-55`,children:y.changeEmail})]}),(0,m.jsx)(`p`,{className:`m-0 mt-1 rounded-lg bg-amber-50 px-3.5 py-2.5 text-sm font-semibold text-amber-800`,children:x()})]})]})})}function be({lang:e,gsc:t}){let n=e=>{let t=String(e||``).replace(/^https:\/\/hub\.xconda\.ai/,``);return t===``?`/`:t};return(0,m.jsxs)(`div`,{className:`mt-10 border-t border-zinc-200 pt-6`,children:[(0,m.jsx)(`h3`,{className:`mb-3 mt-1 text-[18px] font-bold text-zinc-900`,children:h(e,`gscTitle`)}),(0,m.jsx)(`p`,{className:`m-0 text-sm text-zinc-500`,children:h(e,`gscRawNote`)}),(0,m.jsxs)(`div`,{className:`mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4`,children:[(0,m.jsxs)(v,{className:`p-4`,children:[(0,m.jsx)(`p`,{className:`m-0 text-[13px] font-bold text-zinc-500`,children:h(e,`gscClicksLabel`)}),(0,m.jsx)(`p`,{className:`m-0 mt-1 text-3xl font-extrabold text-zinc-900`,children:t.clicks??`—`})]}),(0,m.jsxs)(v,{className:`p-4`,children:[(0,m.jsx)(`p`,{className:`m-0 text-[13px] font-bold text-zinc-500`,children:h(e,`gscImprLabel`)}),(0,m.jsx)(`p`,{className:`m-0 mt-1 text-3xl font-extrabold text-zinc-900`,children:t.impressions??`—`})]}),(0,m.jsxs)(v,{className:`p-4`,children:[(0,m.jsx)(`p`,{className:`m-0 text-[13px] font-bold text-zinc-500`,children:h(e,`gscCtrLabel`)}),(0,m.jsx)(`p`,{className:`m-0 mt-1 text-3xl font-extrabold text-zinc-900`,children:t.ctr==null?`—`:`${t.ctr}%`})]}),(0,m.jsxs)(v,{className:`p-4`,children:[(0,m.jsx)(`p`,{className:`m-0 text-[13px] font-bold text-zinc-500`,children:h(e,`seoAvgPosLabel`)}),(0,m.jsx)(`p`,{className:`m-0 mt-1 text-3xl font-extrabold text-zinc-900`,children:t.avgPosition??`—`})]})]}),(0,m.jsx)(`h3`,{className:`mb-3 mt-6 text-[17px] font-bold text-zinc-900`,children:h(e,`gscQueriesTitle`)}),(0,m.jsx)(y,{children:(0,m.jsxs)(`table`,{className:`w-full border-collapse text-[14.5px]`,children:[(0,m.jsx)(`thead`,{children:(0,m.jsxs)(`tr`,{className:`bg-zinc-100 text-left text-[13.5px] text-zinc-500`,children:[(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`gscThQuery`)}),(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`gscThClicks`)}),(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`gscThImpr`)}),(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`gscThCtr`)}),(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`seoThPosition`)})]})}),(0,m.jsx)(`tbody`,{children:(t.queries||[]).map(e=>(0,m.jsxs)(`tr`,{className:`border-t border-zinc-200 align-top`,children:[(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:e.query}),(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:e.clicks??`—`}),(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:e.impressions??`—`}),(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:e.ctr==null?`—`:`${e.ctr}%`}),(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:e.position??`—`})]},e.query))})]})}),(0,m.jsx)(`h3`,{className:`mb-3 mt-6 text-[17px] font-bold text-zinc-900`,children:h(e,`gscPagesTitle`)}),(0,m.jsx)(y,{children:(0,m.jsxs)(`table`,{className:`w-full border-collapse text-[14.5px]`,children:[(0,m.jsx)(`thead`,{children:(0,m.jsxs)(`tr`,{className:`bg-zinc-100 text-left text-[13.5px] text-zinc-500`,children:[(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`gscThPage`)}),(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`gscThClicks`)}),(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`gscThImpr`)}),(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`gscThCtr`)}),(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`seoThPosition`)})]})}),(0,m.jsx)(`tbody`,{children:(t.pages||[]).map(e=>(0,m.jsxs)(`tr`,{className:`border-t border-zinc-200 align-top`,children:[(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:(0,m.jsx)(`a`,{href:e.page,target:`_blank`,rel:`noopener`,className:`break-all text-zinc-900 underline decoration-zinc-300 hover:decoration-zinc-600`,children:n(e.page)})}),(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:e.clicks??`—`}),(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:e.impressions??`—`}),(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:e.ctr==null?`—`:`${e.ctr}%`}),(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:e.position??`—`})]},e.page))})]})}),(0,m.jsx)(`p`,{className:`mt-3 text-sm text-zinc-500`,children:h(e,`gscFootnote`)}),(0,m.jsx)(`p`,{className:`mt-1 text-sm text-zinc-500`,children:h(e,`gscSource`)})]})}function xe({lang:e,seo:t}){let n=t&&t.status===`rankify`&&t.seoScore!=null,r=t?.seoScoreBreakdown;return n?(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(b,{tone:`info`,children:t?.note?.[e]??h(e,`seoPending`)}),(0,m.jsxs)(`div`,{className:`mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4`,children:[(0,m.jsxs)(v,{className:`p-4`,children:[(0,m.jsx)(`p`,{className:`m-0 text-[13px] font-bold text-zinc-500`,children:h(e,`seoScoreLabel`)}),(0,m.jsxs)(`p`,{className:`m-0 mt-1 text-3xl font-extrabold text-zinc-900`,children:[t.seoScore,`/100`]}),(0,m.jsx)(`p`,{className:`m-0 mt-1 text-sm text-zinc-500`,children:r?`${h(e,`seoBreakVis`)} ${r.visibility}/${r.visibilityMax} · ${h(e,`seoBreakHealth`)} ${r.siteHealth}/${r.siteHealthMax} · ${h(e,`seoBreakContent`)} ${r.content}/${r.contentMax}`:`—`})]}),(0,m.jsxs)(v,{className:`p-4`,children:[(0,m.jsx)(`p`,{className:`m-0 text-[13px] font-bold text-zinc-500`,children:h(e,`seoTrackedLabel`)}),(0,m.jsx)(`p`,{className:`m-0 mt-1 text-3xl font-extrabold text-zinc-900`,children:t.trackedKeywords??`—`}),(0,m.jsx)(`p`,{className:`m-0 mt-1 text-sm text-zinc-500`,children:h(e,`seoPage1Zero`)})]}),(0,m.jsxs)(v,{className:`p-4`,children:[(0,m.jsx)(`p`,{className:`m-0 text-[13px] font-bold text-zinc-500`,children:h(e,`seoTop10Label`)}),(0,m.jsx)(`p`,{className:`m-0 mt-1 text-3xl font-extrabold text-zinc-900`,children:t.top10??`—`})]}),(0,m.jsxs)(v,{className:`p-4`,children:[(0,m.jsx)(`p`,{className:`m-0 text-[13px] font-bold text-zinc-500`,children:h(e,`seoAvgPosLabel`)}),(0,m.jsx)(`p`,{className:`m-0 mt-1 text-3xl font-extrabold text-zinc-900`,children:`—`}),(0,m.jsx)(`p`,{className:`m-0 mt-1 text-sm text-zinc-500`,children:h(e,`seoAvgPosNone`)})]})]}),(0,m.jsxs)(`div`,{className:`mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4`,children:[(0,m.jsxs)(v,{className:`p-4`,children:[(0,m.jsx)(`p`,{className:`m-0 text-[13px] font-bold text-zinc-500`,children:h(e,`seoAiVisLabel`)}),(0,m.jsxs)(`p`,{className:`m-0 mt-1 text-3xl font-extrabold text-zinc-900`,children:[t.aiVisibilityScore??`—`,`/100`]})]}),(0,m.jsxs)(v,{className:`p-4`,children:[(0,m.jsx)(`p`,{className:`m-0 text-[13px] font-bold text-zinc-500`,children:h(e,`seoAuditLabel`)}),(0,m.jsxs)(`p`,{className:`m-0 mt-1 text-3xl font-extrabold text-zinc-900`,children:[t.auditScore??`—`,`/100`]})]}),(0,m.jsxs)(v,{className:`p-4`,children:[(0,m.jsx)(`p`,{className:`m-0 text-[13px] font-bold text-zinc-500`,children:h(e,`seoOppLabel`)}),(0,m.jsx)(`p`,{className:`m-0 mt-1 text-3xl font-extrabold text-zinc-900`,children:t.keywordOpportunities??`—`}),(0,m.jsx)(`p`,{className:`m-0 mt-1 text-sm text-zinc-500`,children:h(e,`seoOppSub`)})]}),(0,m.jsxs)(v,{className:`p-4`,children:[(0,m.jsx)(`p`,{className:`m-0 text-[13px] font-bold text-zinc-500`,children:h(e,`seoIssuesLabel`)}),(0,m.jsx)(`p`,{className:`m-0 mt-1 text-3xl font-extrabold text-zinc-900`,children:t.issueCount??`—`}),(0,m.jsxs)(`p`,{className:`m-0 mt-1 text-sm text-zinc-500`,children:[h(e,`seoCompetitorLabel`),`: `,t.competitor??`—`]})]})]}),(0,m.jsx)(`h3`,{className:`mb-3 mt-6 text-[17px] font-bold text-zinc-900`,children:h(e,`seoTrendTitle`)}),(0,m.jsx)(v,{className:`p-4`,children:(0,m.jsx)(`p`,{className:`m-0 rounded-lg border border-dashed border-zinc-300 px-3.5 py-3.5 text-sm text-zinc-500`,children:h(e,`seoTrendSingle`)})}),(0,m.jsx)(`h3`,{className:`mb-3 mt-6 text-[17px] font-bold text-zinc-900`,children:h(e,`seoKeywordsTitle`)}),(0,m.jsx)(y,{children:(0,m.jsxs)(`table`,{className:`w-full border-collapse text-[14.5px]`,children:[(0,m.jsx)(`thead`,{children:(0,m.jsxs)(`tr`,{className:`bg-zinc-100 text-left text-[13.5px] text-zinc-500`,children:[(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`seoThKeyword`)}),(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`seoThPosition`)}),(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`seoThDifficulty`)}),(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`seoThVolume`)}),(0,m.jsx)(`th`,{scope:`col`,className:`px-3.5 py-2.5`,children:h(e,`seoThAiOverview`)})]})}),(0,m.jsx)(`tbody`,{children:!t.keywords||t.keywords.length===0?(0,m.jsx)(`tr`,{className:`border-t border-zinc-200`,children:(0,m.jsx)(`td`,{colSpan:5,className:`px-3.5 py-3.5 text-center text-zinc-500`,children:h(e,`seoNoKeywords`)})}):t.keywords.map(t=>(0,m.jsxs)(`tr`,{className:`border-t border-zinc-200 align-top`,children:[(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:t.keyword}),(0,m.jsxs)(`td`,{className:`px-3.5 py-2.5`,children:[(0,m.jsx)(`b`,{children:t.position}),` `,(0,m.jsx)(`span`,{className:`text-zinc-500`,children:h(e,`seoBeyond30`)})]}),(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:t.difficulty??`—`}),(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:t.volume??`—`}),(0,m.jsx)(`td`,{className:`px-3.5 py-2.5`,children:h(e,`seoAiShown`)})]},t.keyword))})]})}),(0,m.jsxs)(`p`,{className:`mt-3 text-sm text-zinc-500`,children:[h(e,`seoSource`),t?.updatedAt?` · ${h(e,`seoUpdatedLabel`)}: ${t.updatedAt}`:``]}),t?.gsc?(0,m.jsx)(be,{lang:e,gsc:t.gsc}):null]}):(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(b,{tone:`info`,children:t?.note?.[e]??h(e,`seoPending`)}),(0,m.jsx)(`p`,{className:`m-0 mt-4 rounded-lg border border-dashed border-zinc-300 px-3.5 py-3.5 text-sm text-zinc-500`,children:h(e,`seoPending`)}),t?.gsc?(0,m.jsx)(be,{lang:e,gsc:t.gsc}):null]})}var Se=`https://calendar.google.com/calendar/embed?src=7049e01655e7c893b7685a6c0b493fe7224186f9feab77908a284726fb7ce03d%40group.calendar.google.com&ctz=Asia%2FSeoul`;function Ce({lang:e}){let[t,n]=(0,l.useState)(0),[r,i]=(0,l.useState)(!1),a=(0,l.useRef)(null),o=(0,l.useRef)(!1);(0,l.useEffect)(()=>(o.current=!1,i(!1),a.current&&clearTimeout(a.current),a.current=setTimeout(()=>{o.current||i(!0)},6e3),()=>{a.current&&clearTimeout(a.current)}),[t]);function s(){o.current=!0,a.current&&clearTimeout(a.current),i(!1)}function c(){n(e=>e+1)}return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsxs)(`div`,{className:`mb-3 flex flex-wrap items-center gap-2.5`,children:[(0,m.jsx)(`a`,{className:`inline-flex cursor-pointer items-center rounded-lg border border-amber-600 bg-amber-50 px-4 py-2 text-sm font-bold text-amber-800 no-underline`,href:Se,target:`_blank`,rel:`noopener`,children:h(e,`gcalOpen`)}),(0,m.jsx)(`button`,{type:`button`,onClick:c,className:`inline-flex cursor-pointer items-center rounded-lg border border-amber-600 bg-amber-50 px-4 py-2 text-sm font-bold text-amber-800`,children:h(e,`gcalReload`)})]}),(0,m.jsx)(`div`,{className:`overflow-hidden rounded-lg border border-zinc-200 bg-white`,children:(0,m.jsx)(`iframe`,{id:`gcalFrame`,src:Se,title:`XCONDA Calendar`,onLoad:s,className:`block h-[480px] w-full border-0 sm:h-[700px]`},t)}),r?(0,m.jsx)(`p`,{className:`mt-3 rounded-lg bg-amber-50 px-3.5 py-2.5 text-sm font-semibold text-amber-800`,children:h(e,`gcalFallback`)}):null,(0,m.jsxs)(`article`,{className:`mt-4 rounded-lg border border-zinc-200 bg-white p-[18px]`,children:[(0,m.jsx)(`h3`,{className:`m-0 mb-1 text-[17px] font-bold text-zinc-900`,children:h(e,`schedTitle`)}),(0,m.jsx)(`p`,{className:`m-0 mb-3.5 text-sm text-zinc-500`,children:h(e,`schedTopic`)}),(0,m.jsxs)(`div`,{className:`grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-x-[18px] gap-y-2.5 text-sm`,children:[(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`span`,{className:`mb-0.5 block text-[13px] text-zinc-500`,children:h(e,`labelDate`)}),`2026-11-15`]}),(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`span`,{className:`mb-0.5 block text-[13px] text-zinc-500`,children:h(e,`labelChannel`)}),`Instagram`]}),(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`span`,{className:`mb-0.5 block text-[13px] text-zinc-500`,children:h(e,`labelCampaign2`)}),(0,m.jsx)(`span`,{className:`font-mono text-[13.5px]`,children:`flexboard_202611`})]}),(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`span`,{className:`mb-0.5 block text-[13px] text-zinc-500`,children:`content`}),(0,m.jsx)(`span`,{className:`font-mono text-[13.5px]`,children:`mhw_reel01`})]}),(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`span`,{className:`mb-0.5 block text-[13px] text-zinc-500`,children:h(e,`labelStatus2`)}),(0,m.jsx)(g,{lang:e,k:`statusScheduled`})]})]})]})]})}var D=[{k:`summaryFlowKey`,v:`summaryFlow`},{k:`accessSocialKey`,v:`accessSocial`},{k:`accessPlanBKey`,v:`accessPlanB`},{k:`accessOpsKey`,v:`accessOps`,badge:`badgePending`},{k:`accessAnalyticsKey`,v:`accessAnalytics`},{k:`accessFactKey`,v:`accessFact`},{k:`accessCaseKey`,v:`accessCase`},{k:`accessPriceKey`,v:`accessPrice`}];function O({lang:e}){return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsxs)(`div`,{className:`grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-3`,children:[(0,m.jsxs)(v,{className:`p-4`,children:[(0,m.jsx)(`h3`,{className:`m-0 mb-2 text-base font-bold text-zinc-900`,children:h(e,`collabCommTitle`)}),(0,m.jsx)(`p`,{className:`m-0 text-[14.5px]`,children:h(e,`collabCommBody`)})]}),(0,m.jsxs)(v,{className:`p-4`,children:[(0,m.jsx)(`h3`,{className:`m-0 mb-2 text-base font-bold text-zinc-900`,children:h(e,`collabDocsTitle`)}),(0,m.jsx)(`ul`,{className:`m-0 mt-1.5 list-disc pl-[18px] text-[14.5px]`,children:[1,2,3,4,5].map(t=>(0,m.jsx)(`li`,{className:`my-1`,children:h(e,`collabDoc${t}`)},t))})]}),(0,m.jsxs)(v,{className:`p-4`,children:[(0,m.jsx)(`h3`,{className:`m-0 mb-2 text-base font-bold text-zinc-900`,children:h(e,`collabVerifyTitle`)}),(0,m.jsx)(`p`,{className:`m-0 text-[14.5px]`,children:h(e,`collabVerifyBody`)})]})]}),(0,m.jsxs)(v,{className:`mt-3 p-4`,children:[(0,m.jsx)(`h3`,{className:`m-0 mb-2 text-base font-bold text-zinc-900`,children:h(e,`collabRolesTitle`)}),(0,m.jsx)(`p`,{className:`m-0 text-[14.5px]`,children:h(e,`collabRoleCb`)}),(0,m.jsx)(`p`,{className:`mt-2 mb-0 text-[14.5px]`,children:h(e,`accessHub`)}),(0,m.jsx)(`p`,{className:`mt-2 text-[14.5px]`,children:h(e,`collabRoleMhw`)}),(0,m.jsxs)(`figure`,{className:`m-0 mt-4`,children:[(0,m.jsx)(`img`,{src:`./xconda-seo-geo-aeo-rr-matrix-20261201.png`,alt:`XCONDA SEO / GEO / AEO 역할 분담표 (Cubeberry × MHW) 2026.12`,className:`w-full rounded-lg border border-zinc-200`}),(0,m.jsx)(`figcaption`,{className:`mt-2 text-[13px] text-zinc-500`,children:`XCONDA SEO / GEO / AEO 역할 분담표 (Cubeberry × MHW) 2026.12`})]})]}),(0,m.jsxs)(v,{className:`mt-3 p-4`,children:[(0,m.jsx)(`h3`,{className:`m-0 mb-2 text-base font-bold text-zinc-900`,children:h(e,`summaryDecisionsTitle`)}),(0,m.jsx)(`div`,{className:`grid gap-2.5`,children:D.map(t=>(0,m.jsxs)(`div`,{className:`grid grid-cols-1 gap-x-3.5 gap-y-1.5 rounded-lg border border-zinc-200 bg-white px-4 py-3.5 text-[14.5px] sm:grid-cols-[132px_1fr]`,children:[(0,m.jsx)(`div`,{className:`font-bold text-zinc-900`,children:h(e,t.k)}),(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`p`,{className:`m-0`,children:h(e,t.v)}),t.badge?(0,m.jsx)(`span`,{className:`mt-1.5 inline-block rounded-full bg-amber-50 px-2.5 py-0.5 text-[12px] font-bold whitespace-nowrap text-amber-800`,children:h(e,t.badge)}):null]})]},t.k))})]})]})}var we={channels:[{channel:`Paid Social`,creationMembers:0,signupRate:0,signups:0,visitors:20955},{channel:`Direct`,creationMembers:3334,signupRate:23.88,signups:3520,visitors:14743},{channel:`Other`,creationMembers:206,signupRate:18.22,signups:1044,visitors:5731},{channel:`Referral (유입)`,creationMembers:7,signupRate:3.03,signups:19,visitors:628},{channel:`Organic Search`,creationMembers:53,signupRate:33.25,signups:127,visitors:382}],core:{creationMembers:3605,creations:14518,judgedPrompts:8763,newMembers:5477,successRate:93.2,visitors:42439},countries:[{country:`United States`,visitors:30593},{country:`United Kingdom`,visitors:3321},{country:`India`,visitors:2527},{country:`Canada`,visitors:1562},{country:`(미상)`,visitors:623}],funnel:{conversion:{attemptToSuccess:97.5,signupToCreation:61.9,visitToSignup:11.1},dropout:{attemptToSuccess:2.5,signupToCreation:38.1,visitToSignup:88.9},member:[{stage:`B1 가입`,users:5477},{stage:`B2 생성 시도`,users:3390},{stage:`B3 생성 성공`,users:3305}],visitor:[{stage:`A1 방문`,users:42439},{stage:`A2 툴 조회`,users:4378},{stage:`A3 가입`,users:4710}]},internalAccountsExcluded:!0,period:`2026-11-05 ~ 2026-12-02`,source:`Looker Studio — xconda.ai Analytics`,updatedAt:`2026-12-04 10:00 KST`},Te={source:{pdBrief:`06-content-10-brief-for-pds.html (GEO 콘텐츠 10편 상세 브리프, 2026-11-29)`,pdCalendar:`geo-content-10-calendar.xlsx (게시 목록 30건; 날짜는 제안일, 브리프 확정은 주차까지만)`,pdDraft:`XCONDA 허브 블로그 초안 ①②③ v0.3 (2026-12-01, 이진서; 파일명은 v0.2)`,mhwUpdate:`2026-12-03 Peter(MHW) 통합 업데이트 (memory/2026-12-03.md)`},tabs:[`공통`,`MHW`,`큐브베리`],workflow:{mhw:{path:[`노션 업로드`,`검수`,`승인`,`게시`],note:`MHW는 노션에 직접 업로드합니다 — 엑셀을 거치지 않습니다. SNS 직접 발행 · 사전 승인 없음 · 주간 캘린더는 공유용, Hub 장문·웹사이트 수정은 Cha 검수 후 발행.`},cubeberry:{path:[`초안`,`엑셀 업로드`,`검수`,`노션 업로드`,`게시`],note:`우리 쪽은 엑셀에 업로드 → 검수 → 노션에 업로드합니다. 엑셀 업로드 여부가 확인되지 않은 항목은 초안/미작성 단계로 표시합니다 — 확인되면 상태를 갱신합니다.`}},cubeberry:[{id:`pd-1-qa`,piece:1,title:`촬영 전에 배우 동선과 카메라 위치를 정한다 — Blocking Board 실전 워크플로우`,format:`qa`,formatLabel:`블로그글 · Q&A`,detail:`질문 11·26 직답 + 촬영 전 확정 항목 표 + 단계별 화면 5컷`,videoNote:``,owner:`차하나 PD`,support:`최종현 PD(화면·시연 자료), 개발팀(기능 사양)`,questions:`11, 26`,week:`12월 2주`,proposedDate:`2026-12-07`,proposedDateNote:`제안일 — 브리프 확정은 주차까지만`,status:`draft`,stage:0,statusText:`초안 있음`,statusNote:`v0.3 초안 있음 (12/1, 이진서) — 12/1 운영 사이트 시연(사무실 2인 신, 10초→15초, 검증 오류 2건→0건) 기반. 남은 것: 영문 링크, 단계별 화면 5컷 캡처, 전통 방식 비교 수치(없으면 삭제), 소요 시간 재측정.`},{id:`pd-2-qa`,piece:2,title:`AI 프리비주얼라이제이션(PREVIS)란 무엇인가 — 연출자가 촬영 전에 결정해야 할 7가지`,format:`qa`,formatLabel:`블로그글 · Q&A`,detail:`프리비즈 정의 + 연출자가 촬영 전에 결정할 7가지 체크리스트`,videoNote:``,owner:`황보민혁 PD`,support:`김재환 PD(파이프라인)`,questions:`19, 29`,week:`12월 2주`,proposedDate:`2026-12-08`,proposedDateNote:`제안일 — 브리프 확정은 주차까지만`,status:`draft`,stage:0,statusText:`출발 초안 있음`,statusNote:`v0.3에 출발 초안 있음 — 담당 PD에게 넘길 초안. 유튜브 구성은 집필 시 확정.`},{id:`pd-1-story`,piece:1,title:`촬영 전에 배우 동선과 카메라 위치를 정한다 — Blocking Board 실전 워크플로우`,format:`story`,formatLabel:`블로그글 · 제작기`,detail:`4편 중 블로킹 먼저 잡은 신 2개 before/after (없으면 웨비나 시연 장면 대체)`,videoNote:``,owner:`차하나 PD`,support:`최종현 PD(화면·시연 자료), 개발팀(기능 사양)`,questions:`11, 26`,week:`12월 2주`,proposedDate:`2026-12-09`,proposedDateNote:`제안일 — 브리프 확정은 주차까지만`,status:`draft`,stage:0,statusText:`초안 있음`,statusNote:`v0.3 초안 있음 (12/1, 이진서) — 12/1 운영 사이트 시연(사무실 2인 신, 10초→15초, 검증 오류 2건→0건) 기반. 남은 것: 영문 링크, 단계별 화면 5컷 캡처, 전통 방식 비교 수치(없으면 삭제), 소요 시간 재측정.`},{id:`pd-2-story`,piece:2,title:`AI 프리비주얼라이제이션(PREVIS)란 무엇인가 — 연출자가 촬영 전에 결정해야 할 7가지`,format:`story`,formatLabel:`블로그글 · 제작기`,detail:`4편 프리프로덕션 실제 문서(콘티·숏리스트·10블록 프롬프트) 공개 범위 내 예시`,videoNote:``,owner:`황보민혁 PD`,support:`김재환 PD(파이프라인)`,questions:`19, 29`,week:`12월 2주`,proposedDate:`2026-12-10`,proposedDateNote:`제안일 — 브리프 확정은 주차까지만`,status:`draft`,stage:0,statusText:`출발 초안 있음`,statusNote:`v0.3에 출발 초안 있음 — 담당 PD에게 넘길 초안. 유튜브 구성은 집필 시 확정.`},{id:`pd-1-video`,piece:1,title:`촬영 전에 배우 동선과 카메라 위치를 정한다 — Blocking Board 실전 워크플로우`,format:`video`,formatLabel:`유튜브 영상`,detail:`블로킹보드 시연 3~5분 (11/25 웨비나 18:00~18:25 구간)`,videoNote:`블로킹보드 시연 3~5분 (11/25 웨비나 18:00~18:25 구간)`,owner:`차하나 PD`,support:`최종현 PD(화면·시연 자료), 개발팀(기능 사양)`,questions:`11, 26`,week:`12월 2주`,proposedDate:`2026-12-11`,proposedDateNote:`제안일 — 브리프 확정은 주차까지만`,status:`video_done`,stage:null,statusText:`시연 v2 완료 · 영어 UI 재녹화 대기`,statusNote:`v0.3 초안 있음 (12/1, 이진서) — 12/1 운영 사이트 시연(사무실 2인 신, 10초→15초, 검증 오류 2건→0건) 기반. 남은 것: 영문 링크, 단계별 화면 5컷 캡처, 전통 방식 비교 수치(없으면 삭제), 소요 시간 재측정.`},{id:`pd-2-video`,piece:2,title:`AI 프리비주얼라이제이션(PREVIS)란 무엇인가 — 연출자가 촬영 전에 결정해야 할 7가지`,format:`video`,formatLabel:`유튜브 영상`,detail:`유튜브 영상 1편 (3~5분)`,videoNote:`집필 시 확정 (브리프에 별도 내용 없음)`,owner:`황보민혁 PD`,support:`김재환 PD(파이프라인)`,questions:`19, 29`,week:`12월 2주`,proposedDate:`2026-12-12`,proposedDateNote:`제안일 — 브리프 확정은 주차까지만`,status:`not_started`,stage:null,statusText:`미작성`,statusNote:`v0.3에 출발 초안 있음 — 담당 PD에게 넘길 초안. 유튜브 구성은 집필 시 확정.`},{id:`pd-3-qa`,piece:3,title:`대본 한 편이 컷별 콘티가 되기까지 — 시나리오→숏리스트→Flex Board 36컷`,format:`qa`,formatLabel:`블로그글 · Q&A`,detail:`대본 → 씬 분해 → 숏리스트 → 36컷 흐름, 사람 개입 지점 명시`,videoNote:``,owner:`최종현 PD`,support:`차하나 PD(연출 기준)`,questions:`3, 4, 24`,week:`12월 3주`,proposedDate:`2026-12-14`,proposedDateNote:`제안일 — 브리프 확정은 주차까지만`,status:`draft`,stage:0,statusText:`출발 초안 있음`,statusNote:`v0.3에 출발 초안 있음 — 담당 PD에게 넘길 초안.`},{id:`pd-4-qa`,piece:4,title:`Flex Board로 공간·의상·에셋을 먼저 고정하는 법 — 4편 실제 사례`,format:`qa`,formatLabel:`블로그글 · Q&A`,detail:`36컷 선행 + 에셋 재사용 방식, 에셋 재사용률·재생성률 수치`,videoNote:``,owner:`최종현 PD`,support:`차하나 PD(연출 기준)`,questions:`3, 9`,week:`12월 3주`,proposedDate:`2026-12-15`,proposedDateNote:`제안일 — 브리프 확정은 주차까지만`,status:`not_started`,stage:null,statusText:`미작성`,statusNote:`초안 없음 (미작성). 에셋 재사용률·재생성률 수치 미확인.`},{id:`pd-3-story`,piece:3,title:`대본 한 편이 컷별 콘티가 되기까지 — 시나리오→숏리스트→Flex Board 36컷`,format:`story`,formatLabel:`블로그글 · 제작기`,detail:`4편 중 1편의 대본 1씬 + 그 씬의 최종 콘티`,videoNote:``,owner:`최종현 PD`,support:`차하나 PD(연출 기준)`,questions:`3, 4, 24`,week:`12월 3주`,proposedDate:`2026-12-16`,proposedDateNote:`제안일 — 브리프 확정은 주차까지만`,status:`draft`,stage:0,statusText:`출발 초안 있음`,statusNote:`v0.3에 출발 초안 있음 — 담당 PD에게 넘길 초안.`},{id:`pd-4-story`,piece:4,title:`Flex Board로 공간·의상·에셋을 먼저 고정하는 법 — 4편 실제 사례`,format:`story`,formatLabel:`블로그글 · 제작기`,detail:`4편 중 에셋 재사용 사례`,videoNote:``,owner:`최종현 PD`,support:`차하나 PD(연출 기준)`,questions:`3, 9`,week:`12월 3주`,proposedDate:`2026-12-17`,proposedDateNote:`제안일 — 브리프 확정은 주차까지만`,status:`not_started`,stage:null,statusText:`미작성`,statusNote:`초안 없음 (미작성). 에셋 재사용률·재생성률 수치 미확인.`},{id:`pd-3-video`,piece:3,title:`대본 한 편이 컷별 콘티가 되기까지 — 시나리오→숏리스트→Flex Board 36컷`,format:`video`,formatLabel:`유튜브 영상`,detail:`Flex Board 화면 시연 (3~5분)`,videoNote:`Flex Board 화면 시연 — 구성은 집필 시 확정`,owner:`최종현 PD`,support:`차하나 PD(연출 기준)`,questions:`3, 4, 24`,week:`12월 3주`,proposedDate:`2026-12-18`,proposedDateNote:`제안일 — 브리프 확정은 주차까지만`,status:`not_started`,stage:null,statusText:`미작성`,statusNote:`v0.3에 출발 초안 있음 — 담당 PD에게 넘길 초안.`},{id:`pd-4-video`,piece:4,title:`Flex Board로 공간·의상·에셋을 먼저 고정하는 법 — 4편 실제 사례`,format:`video`,formatLabel:`유튜브 영상`,detail:`Flex Board 실화면 시연 (3~5분)`,videoNote:`Flex Board 실화면 시연 — 구성은 집필 시 확정`,owner:`최종현 PD`,support:`차하나 PD(연출 기준)`,questions:`3, 9`,week:`12월 3주`,proposedDate:`2026-12-19`,proposedDateNote:`제안일 — 브리프 확정은 주차까지만`,status:`not_started`,stage:null,statusText:`미작성`,statusNote:`초안 없음 (미작성). 에셋 재사용률·재생성률 수치 미확인.`},{id:`pd-5-qa`,piece:5,title:`컷마다 얼굴이 바뀌지 않게 — 공통 레퍼런스·캐릭터 시트 설계법`,format:`qa`,formatLabel:`블로그글 · Q&A`,detail:`캐릭터 시트 설계법 + 실패 유형(얼굴 흐려짐·의상 변경·나이 변화)과 대응`,videoNote:``,owner:`김재환 PD`,support:`차하나 PD(4편 사례), 최종현 PD(이미지 파이프라인)`,questions:`5, 28`,week:`12월 4주`,proposedDate:`2026-12-22`,proposedDateNote:`제안일 — 브리프 확정은 주차까지만`,status:`not_started`,stage:null,statusText:`미작성`,statusNote:`초안 없음 (미작성). 캐릭터 시트·레퍼런스 자료 보유 여부 미확인.`},{id:`pd-5-story`,piece:5,title:`컷마다 얼굴이 바뀌지 않게 — 공통 레퍼런스·캐릭터 시트 설계법`,format:`story`,formatLabel:`블로그글 · 제작기`,detail:`실패 → 수정 컷 비교 2쌍`,videoNote:``,owner:`김재환 PD`,support:`차하나 PD(4편 사례), 최종현 PD(이미지 파이프라인)`,questions:`5, 28`,week:`12월 4주`,proposedDate:`2026-12-24`,proposedDateNote:`제안일 — 브리프 확정은 주차까지만`,status:`not_started`,stage:null,statusText:`미작성`,statusNote:`초안 없음 (미작성). 캐릭터 시트·레퍼런스 자료 보유 여부 미확인.`},{id:`pd-5-video`,piece:5,title:`컷마다 얼굴이 바뀌지 않게 — 공통 레퍼런스·캐릭터 시트 설계법`,format:`video`,formatLabel:`유튜브 영상`,detail:`유튜브 영상 1편 (3~5분)`,videoNote:`집필 시 확정 (브리프에 별도 내용 없음)`,owner:`김재환 PD`,support:`차하나 PD(4편 사례), 최종현 PD(이미지 파이프라인)`,questions:`5, 28`,week:`12월 4주`,proposedDate:`2026-12-26`,proposedDateNote:`제안일 — 브리프 확정은 주차까지만`,status:`not_started`,stage:null,statusText:`미작성`,statusNote:`초안 없음 (미작성). 캐릭터 시트·레퍼런스 자료 보유 여부 미확인.`},{id:`pd-6-qa`,piece:6,title:`Seedance·Kling·Veo를 한 곳에서 — 모델별 강점과 컷별 선택 기준`,format:`qa`,formatLabel:`블로그글 · Q&A`,detail:`모델별 강점과 컷별 선택 기준 선택표`,videoNote:``,owner:`김재환 PD`,support:`개발팀(모델·크레딧 표), 나서영(요금 검증)`,questions:`6, 7, 8, 25`,week:`1월 1주`,proposedDate:`2026-12-29`,proposedDateNote:`제안일 — 브리프 확정은 주차까지만`,status:`not_started`,stage:null,statusText:`미작성`,statusNote:`초안 없음 (미작성). 크레딧 단가 최신값은 나서영 검증 전.`},{id:`pd-6-story`,piece:6,title:`Seedance·Kling·Veo를 한 곳에서 — 모델별 강점과 컷별 선택 기준`,format:`story`,formatLabel:`블로그글 · 제작기`,detail:`같은 프롬프트로 모델별 결과 비교(인물·군중·카메라 무브·길이·해상도·크레딧)`,videoNote:``,owner:`김재환 PD`,support:`개발팀(모델·크레딧 표), 나서영(요금 검증)`,questions:`6, 7, 8, 25`,week:`1월 1주`,proposedDate:`2026-12-31`,proposedDateNote:`제안일 — 브리프 확정은 주차까지만`,status:`not_started`,stage:null,statusText:`미작성`,statusNote:`초안 없음 (미작성). 크레딧 단가 최신값은 나서영 검증 전.`},{id:`pd-6-video`,piece:6,title:`Seedance·Kling·Veo를 한 곳에서 — 모델별 강점과 컷별 선택 기준`,format:`video`,formatLabel:`유튜브 영상`,detail:`유튜브 영상 1편 (3~5분)`,videoNote:`집필 시 확정 (브리프에 별도 내용 없음)`,owner:`김재환 PD`,support:`개발팀(모델·크레딧 표), 나서영(요금 검증)`,questions:`6, 7, 8, 25`,week:`1월 1주`,proposedDate:`2027-01-02`,proposedDateNote:`제안일 — 브리프 확정은 주차까지만`,status:`not_started`,stage:null,statusText:`미작성`,statusNote:`초안 없음 (미작성). 크레딧 단가 최신값은 나서영 검증 전.`},{id:`pd-7-qa`,piece:7,title:`AI 드라마 제작 파이프라인 전체 공정 — 기획→콘티→생성→검수→재생성 (4편 실측)`,format:`qa`,formatLabel:`블로그글 · Q&A`,detail:`4편 공정표 + 검수 14항목, 공정표 1장 이미지`,videoNote:``,owner:`김재환 PD`,support:`차하나 PD(연출), 황보민혁 PD(영상화)`,questions:`2, 10, 23, 27`,week:`1월 2주`,proposedDate:`2027-01-04`,proposedDateNote:`제안일 — 브리프 확정은 주차까지만`,status:`not_started`,stage:null,statusText:`미작성`,statusNote:`초안 없음 (미작성). 재생성률 수치 미확인.`},{id:`pd-8-qa`,piece:8,title:`사진 한 장으로 360° 가상 세트 — 로케이션 없이 드라마 찍기`,format:`qa`,formatLabel:`블로그글 · Q&A`,detail:`스틸 1장 → 360° 공간화 + 로케이션 비용·일정 비교`,videoNote:``,owner:`최종현 PD`,support:`김재환 PD(파이프라인)`,questions:`12`,week:`1월 2주`,proposedDate:`2027-01-05`,proposedDateNote:`제안일 — 브리프 확정은 주차까지만`,status:`not_started`,stage:null,statusText:`미작성`,statusNote:`초안 없음 (미작성). 콜드사이트 남극기지 가상 세트 실제 사용 여부 미확인.`},{id:`pd-7-story`,piece:7,title:`AI 드라마 제작 파이프라인 전체 공정 — 기획→콘티→생성→검수→재생성 (4편 실측)`,format:`story`,formatLabel:`블로그글 · 제작기`,detail:`4편의 실제 공정표(역할·기간·산출물)`,videoNote:``,owner:`김재환 PD`,support:`차하나 PD(연출), 황보민혁 PD(영상화)`,questions:`2, 10, 23, 27`,week:`1월 2주`,proposedDate:`2027-01-06`,proposedDateNote:`제안일 — 브리프 확정은 주차까지만`,status:`not_started`,stage:null,statusText:`미작성`,statusNote:`초안 없음 (미작성). 재생성률 수치 미확인.`},{id:`pd-8-story`,piece:8,title:`사진 한 장으로 360° 가상 세트 — 로케이션 없이 드라마 찍기`,format:`story`,formatLabel:`블로그글 · 제작기`,detail:`콜드사이트 남극기지 가상 세트 사용 사례 (사용 여부 미확인)`,videoNote:``,owner:`최종현 PD`,support:`김재환 PD(파이프라인)`,questions:`12`,week:`1월 2주`,proposedDate:`2027-01-07`,proposedDateNote:`제안일 — 브리프 확정은 주차까지만`,status:`not_started`,stage:null,statusText:`미작성`,statusNote:`초안 없음 (미작성). 콜드사이트 남극기지 가상 세트 실제 사용 여부 미확인.`},{id:`pd-7-video`,piece:7,title:`AI 드라마 제작 파이프라인 전체 공정 — 기획→콘티→생성→검수→재생성 (4편 실측)`,format:`video`,formatLabel:`유튜브 영상`,detail:`유튜브 영상 1편 (3~5분)`,videoNote:`집필 시 확정 (브리프에 별도 내용 없음)`,owner:`김재환 PD`,support:`차하나 PD(연출), 황보민혁 PD(영상화)`,questions:`2, 10, 23, 27`,week:`1월 2주`,proposedDate:`2027-01-08`,proposedDateNote:`제안일 — 브리프 확정은 주차까지만`,status:`not_started`,stage:null,statusText:`미작성`,statusNote:`초안 없음 (미작성). 재생성률 수치 미확인.`},{id:`pd-8-video`,piece:8,title:`사진 한 장으로 360° 가상 세트 — 로케이션 없이 드라마 찍기`,format:`video`,formatLabel:`유튜브 영상`,detail:`가상 세트 생성 예시 2개 시연 (3~5분)`,videoNote:`가상 세트 생성 예시 2개 시연 — 구성은 집필 시 확정`,owner:`최종현 PD`,support:`김재환 PD(파이프라인)`,questions:`12`,week:`1월 2주`,proposedDate:`2027-01-09`,proposedDateNote:`제안일 — 브리프 확정은 주차까지만`,status:`not_started`,stage:null,statusText:`미작성`,statusNote:`초안 없음 (미작성). 콜드사이트 남극기지 가상 세트 실제 사용 여부 미확인.`},{id:`pd-9-qa`,piece:9,title:`컷 하나만 다시 고치기 — 부분 재생성·구간 연장과 Turn`,format:`qa`,formatLabel:`블로그글 · Q&A`,detail:`전체 재생성 vs 구간만 재생성의 시간·크레딧 차이, 연속성 유지 조건`,videoNote:``,owner:`황보민혁 PD`,support:`최종현 PD(기능), 개발팀(사양)`,questions:`21 (+4)`,week:`1월 3주`,proposedDate:`2027-01-12`,proposedDateNote:`제안일 — 브리프 확정은 주차까지만`,status:`not_started`,stage:null,statusText:`미작성`,statusNote:`초안 없음 (미작성). 수정 1회당 크레딧·시간 수치 미확인.`},{id:`pd-9-story`,piece:9,title:`컷 하나만 다시 고치기 — 부분 재생성·구간 연장과 Turn`,format:`story`,formatLabel:`블로그글 · 제작기`,detail:`수정 요청 → 부분 재생성 실제 사례 1건`,videoNote:``,owner:`황보민혁 PD`,support:`최종현 PD(기능), 개발팀(사양)`,questions:`21 (+4)`,week:`1월 3주`,proposedDate:`2027-01-14`,proposedDateNote:`제안일 — 브리프 확정은 주차까지만`,status:`not_started`,stage:null,statusText:`미작성`,statusNote:`초안 없음 (미작성). 수정 1회당 크레딧·시간 수치 미확인.`},{id:`pd-9-video`,piece:9,title:`컷 하나만 다시 고치기 — 부분 재생성·구간 연장과 Turn`,format:`video`,formatLabel:`유튜브 영상`,detail:`유튜브 3분 시연`,videoNote:`유튜브 3분 시연 (브리프에 명시)`,owner:`황보민혁 PD`,support:`최종현 PD(기능), 개발팀(사양)`,questions:`21 (+4)`,week:`1월 3주`,proposedDate:`2027-01-15`,proposedDateNote:`제안일 — 브리프 확정은 주차까지만`,status:`not_started`,stage:null,statusText:`미작성`,statusNote:`초안 없음 (미작성). 수정 1회당 크레딧·시간 수치 미확인.`},{id:`pd-10-qa`,piece:10,title:`한국어로 AI 드라마 만들기 — 국내 제작자가 실제로 검색하는 조건`,format:`qa`,formatLabel:`블로그글 · Q&A`,detail:`한국어 UI·프롬프트, 한국 배우·의상·공간 레퍼런스, 국내 제작 현장 요구, 국산 플랫폼 선택 기준`,videoNote:``,owner:`황보민혁 PD`,support:`차하나 PD(한국어 프롬프트 사례), MHW(영문 대응판)`,questions:`15, 22, 30`,week:`1월 4주`,proposedDate:`2027-01-19`,proposedDateNote:`제안일 — 브리프 확정은 주차까지만`,status:`not_started`,stage:null,statusText:`미작성`,statusNote:`초안 없음 (미작성). 영문판은 MHW가 'Korean AI video platform' 각도로 재구성.`},{id:`pd-10-story`,piece:10,title:`한국어로 AI 드라마 만들기 — 국내 제작자가 실제로 검색하는 조건`,format:`story`,formatLabel:`블로그글 · 제작기`,detail:`4편 제작 중 언어 관련 이슈`,videoNote:``,owner:`황보민혁 PD`,support:`차하나 PD(한국어 프롬프트 사례), MHW(영문 대응판)`,questions:`15, 22, 30`,week:`1월 4주`,proposedDate:`2027-01-21`,proposedDateNote:`제안일 — 브리프 확정은 주차까지만`,status:`not_started`,stage:null,statusText:`미작성`,statusNote:`초안 없음 (미작성). 영문판은 MHW가 'Korean AI video platform' 각도로 재구성.`},{id:`pd-10-video`,piece:10,title:`한국어로 AI 드라마 만들기 — 국내 제작자가 실제로 검색하는 조건`,format:`video`,formatLabel:`유튜브 영상`,detail:`유튜브 영상 1편 (3~5분)`,videoNote:`집필 시 확정 (브리프에 별도 내용 없음)`,owner:`황보민혁 PD`,support:`차하나 PD(한국어 프롬프트 사례), MHW(영문 대응판)`,questions:`15, 22, 30`,week:`1월 4주`,proposedDate:`2027-01-22`,proposedDateNote:`제안일 — 브리프 확정은 주차까지만`,status:`not_started`,stage:null,statusText:`미작성`,statusNote:`초안 없음 (미작성). 영문판은 MHW가 'Korean AI video platform' 각도로 재구성.`}],mhw:[{id:`mhw-article-1`,title:`New to AI Video? Start in This Order`,kind:`article`,kindLabel:`영문 허브 글`,owner:`MHW`,status:`notion_review`,stage:0,statusText:`노션 업로드됨 · 검토 대상`,detail:`Notion 영문 기사 21편 중 검토 대상 19편의 첫 3편부터 시작 (12/3 Peter 업데이트).`,source:`2026-12-03 Peter(MHW) 통합 업데이트 (memory/2026-12-03.md)`},{id:`mhw-article-2`,title:`From One Scenario to a Finished Video`,kind:`article`,kindLabel:`영문 허브 글`,owner:`MHW`,status:`notion_review`,stage:0,statusText:`노션 업로드됨 · 검토 대상`,detail:`Notion 영문 기사 21편 중 검토 대상 19편의 첫 3편부터 시작 (12/3 Peter 업데이트).`,source:`2026-12-03 Peter(MHW) 통합 업데이트 (memory/2026-12-03.md)`},{id:`mhw-article-3`,title:`7 Steps to Cut-by-Cut Storyboards with FLEXBOARD`,kind:`article`,kindLabel:`영문 허브 글`,owner:`MHW`,status:`notion_review`,stage:0,statusText:`노션 업로드됨 · 검토 대상`,detail:`Notion 영문 기사 21편 중 검토 대상 19편의 첫 3편부터 시작 (12/3 Peter 업데이트). 만료 Seedance 프로모션 2편은 검토 대상에서 제외됨.`,source:`2026-12-03 Peter(MHW) 통합 업데이트 (memory/2026-12-03.md)`},{id:`mhw-geo-us`,title:`GEO 30문항 미국 영문판 (최종본)`,kind:`questions`,kindLabel:`GEO 측정 문항`,owner:`MHW`,status:`waiting`,stage:null,statusText:`최종본 공유 대기`,detail:`미국 영문 다듬음 1차 완료, 최종본 1~2일 내 공유 예정 (12/3 기준).`,source:`2026-12-03 Peter(MHW) 통합 업데이트 (memory/2026-12-03.md)`},{id:`mhw-brandbook-v9`,title:`브랜드북 First Edition v9 (29쪽)`,kind:`brandbook`,kindLabel:`브랜드북`,owner:`MHW`,status:`received`,stage:null,statusText:`수령·대조 완료`,detail:`태그라인 'Plan, direct, and generate AI video and images in one place.' / 디스크립터 'AI-Powered Creative Production Platform'. 대표 전달 전 확인 필요 항목 있음(LinkedIn URL TBD 등).`,source:`2026-12-03 브랜드북 v9 수령·대조 (memory/2026-12-03.md)`}],notes:[`GEO Score 50.4 / SoM 30.5%는 MHW 측정값이 아니라 대표(이진서)가 공유한 GEOcare 기준값(2026-10-22 측정)입니다 — MHW 콘텐츠와 직접 비교하지 않습니다 (2026-12-02 정정).`,`MHW 영문 기사 19편 중 첫 3편 외 16편의 제목·상태는 확인되지 않아 '확인 필요'로 남겼습니다 — 지어내지 않았습니다.`,`PD ①편 외의 엑셀 업로드 기록은 확인되지 않았습니다.`],counts:{cubeberryItems:30,cubeberryBlog:20,cubeberryVideo:10,mhwItems:5}},Ee={bars:{baseline:[63.3,20,13.3,10,3.3,0],labels:[`Runway`,`LTX Studio`,`Higgsfield`,`Krea`,`Freepik`,`Xconda`],latest:[65,26.7,26.7,8.3,2.8,0]},baseline:{brands:[{citation:`0 (0%)`,mentions:`0/30`,name:`Xconda`,rank:`—`,rate:0,som:0},{citation:`0 (0%)`,mentions:`19/30`,name:`Runway`,rank:`1.3`,rate:63.3,som:57.6},{citation:`0 (0%)`,mentions:`6/30`,name:`LTX Studio`,rank:`1.2`,rate:20,som:18.2},{citation:`4 (13.3%)`,mentions:`4/30`,name:`Higgsfield`,rank:`1.8`,rate:13.3,som:12.1},{citation:`0 (0%)`,mentions:`3/30`,name:`Krea`,rank:`1.3`,rate:10,som:9.1},{citation:`0 (0%)`,mentions:`1/30`,name:`Freepik`,rank:`1.0`,rate:3.3,som:3}],calls:30,date:`2026-11-29`,engine:`Gemini`,runs:1},engines:[{name:`Gemini`,statusKey:`geoMeasureGeminiStatus`},{name:`ChatGPT`,statusKey:`geoMeasureExcluded`},{name:`Perplexity`,statusKey:`geoMeasureExcluded`},{name:`Claude`,statusKey:`geoMeasureClaudeStatus`}],latest:{brands:[{citation:`0 (0%)`,mentions:`0/180`,name:`Xconda`,rank:`—`,rate:0,som:0},{citation:`1 (0.6%)`,mentions:`117/180`,name:`Runway`,rank:`1.3`,rate:65,som:50.2},{citation:`33 (18.3%)`,mentions:`48/180`,name:`Higgsfield`,rank:`1.9`,rate:26.7,som:20.6},{citation:`0 (0%)`,mentions:`48/180`,name:`LTX Studio`,rank:`1.4`,rate:26.7,som:20.6},{citation:`1 (0.6%)`,mentions:`15/180`,name:`Krea`,rank:`2.1`,rate:8.3,som:6.4},{citation:`0 (0%)`,mentions:`5/180`,name:`Freepik`,rank:`2.8`,rate:2.8,som:2.1}],calls:180,date:`2026-12-14`,engine:`Gemini + Claude`,note:{en:`All 180 calls succeeded, 0 failures. Xconda 0/180 — all 6 runs 0/30.`,ko:`180호출 전부 성공, 실패 0건. Xconda 0/180 — 6회 모두 0/30입니다.`},runs:3},resultsByEngine:[{calls:90,engine:`Gemini`,status:{en:`Measured (Dec 14, 3 runs)`,ko:`측정됨 (12/14, 3회 반복)`},xcondaRate:`0% (0/90)`},{calls:`—`,engine:`ChatGPT`,status:{en:`Excluded — not measured`,ko:`제외 — 측정 대상 아님`},xcondaRate:`—`},{calls:`—`,engine:`Perplexity`,status:{en:`Excluded — not measured`,ko:`제외 — 측정 대상 아님`},xcondaRate:`—`},{calls:90,engine:`Claude`,status:{en:`Measured (Dec 14, 3 runs)`,ko:`측정됨 (12/14, 3회 반복)`},xcondaRate:`0% (0/90)`}],trend:[{calls:30,change:`—`,date:`11/29`,xcondaRate:0},{calls:90,change:`0%p`,date:`11/30`,xcondaRate:0},{calls:180,change:`0%p`,date:`12/1`,xcondaRate:0},{calls:180,change:`0%p`,date:`12/7`,xcondaRate:0},{calls:180,change:`0%p`,date:`12/14`,xcondaRate:0}],trendChart:{labels:[`11/29`,`11/30`,`12/1`,`12/7`,`12/14`],runway:[63.3,61.1,66.7,69.4,65],xconda:[0,0,0,0,0]}},De={source:{spreadsheetId:`1XKUuIWapeVTnmbXXkqZKfsTAxmcLGahaxJ6EE3TmUWg`,title:`XCONDA 마케팅 운영 시트 / Marketing Ops (캘린더·UTM) — MHW 공유용`,snapshotAt:`2026-12-09T06:37:10Z`,note:`스냅샷 — 시트를 바꾸면 이 파일을 다시 뽑아야 대시보드에 반영됩니다.`},channels:[{channel:`Instagram (피드·릴스·스토리·프로필 / Feed·Reels·Stories·Bio)`,utm_source:`instagram`,utm_medium:`social`,notes:``},{channel:`YouTube 영상 설명란 / Video description`,utm_source:`youtube`,utm_medium:`video`,notes:`GA4 Organic Video`},{channel:`YouTube 커뮤니티 탭 / Community tab`,utm_source:`youtube`,utm_medium:`social`,notes:``},{channel:`Facebook (페이지·그룹 / Page·Group)`,utm_source:`facebook`,utm_medium:`social`,notes:``},{channel:`X`,utm_source:`x`,utm_medium:`social`,notes:`twitter 금지 / Do not use twitter`},{channel:`Threads`,utm_source:`threads`,utm_medium:`social`,notes:``},{channel:`LinkedIn`,utm_source:`linkedin`,utm_medium:`social`,notes:``},{channel:`Reddit`,utm_source:`reddit`,utm_medium:`community`,notes:`커스텀 채널 그룹 확인 필요 / Custom channel group to check`},{channel:`뉴스레터 / Newsletter`,utm_source:`newsletter`,utm_medium:`email`,notes:`발송 도구 이름 쓰지 않음 / No tool names`},{channel:`Instagram 광고 / Ads`,utm_source:`instagram`,utm_medium:`paid`,notes:``},{channel:`Facebook 광고 / Ads`,utm_source:`facebook`,utm_medium:`paid`,notes:``},{channel:`YouTube 광고 / Ads`,utm_source:`youtube`,utm_medium:`paid`,notes:`GA4 Paid Video`}],campaigns:[{utm_campaign:`flexboard_202611`,purpose:`FLEXBOARD 11월 노출·가입 / FLEXBOARD November reach & sign-ups`,landing_url:`https://www.xconda.ai/`,issued:`2026-11-09`,status:`확정 / Confirmed`},{utm_campaign:`case_kbs_202611`,purpose:`KBS 다큐 사례 확산 / KBS documentary case study`,landing_url:`https://hub.xconda.ai/en/post/kbs-documentary-seongmul-xconda/`,issued:`2026-11-09`,status:`확정 / Confirmed`},{utm_campaign:`hub_cta_202611`,purpose:`허브 글 하단 CTA → www 가입 / Hub post CTA → www sign-ups`,landing_url:`https://www.xconda.ai/`,issued:`2026-11-14`,status:`확정 / Confirmed`}],approval:[{title:`\\[TEST\\] 게시 역방향 테스트`,notion_url:`https://app.notion.com/p/4182ebc017ad81febc62c776a48eb3ea`,channel:`Hub Post`,requested:`2026-11-23`,status:`게시 Published`,note:``,hub_url:`https://hub.xconda.ai/en/post/test-publish-v7`,isTest:!0}],geo:[{date:`2026-12-07`,weekday:`월`,week:`12월 2주`,piece:1,title:`촬영 전에 배우 동선과 카메라 위치를 정한다 — Blocking Board 실전 워크플로우`,format:`블로그글 · 질의응답`,detail:`질문 11·26 직답 + 촬영 전 확정 항목 표 + 단계별 화면 5컷`,owner:`차하나 PD`,support:`최종현 PD(화면·시연 자료), 개발팀(기능 사양)`,questions:`11, 26`,statusNote:`질의응답 본문 초안 완료 (12/3)`,completed:!0},{date:`2026-12-08`,weekday:`화`,week:`12월 2주`,piece:2,title:`AI 프리비주얼라이제이션이란 무엇인가 — 연출자가 촬영 전에 결정해야 할 7가지`,format:`블로그글 · 질의응답`,detail:`프리비즈 정의 + 연출자가 촬영 전에 결정할 7가지 체크리스트`,owner:`황보민혁 PD`,support:`김재환 PD(파이프라인)`,questions:`19, 29`,statusNote:`출발 초안 있음`,completed:!1},{date:`2026-12-09`,weekday:`수`,week:`12월 2주`,piece:1,title:`촬영 전에 배우 동선과 카메라 위치를 정한다 — Blocking Board 실전 워크플로우`,format:`블로그글 · 제작기`,detail:`4편 중 블로킹 먼저 잡은 신 2개의 전후 비교 (없으면 웨비나 시연 장면 대체)`,owner:`차하나 PD`,support:`최종현 PD(화면·시연 자료), 개발팀(기능 사양)`,questions:`11, 26`,statusNote:`초안 있음`,completed:!0},{date:`2026-12-10`,weekday:`목`,week:`12월 2주`,piece:2,title:`AI 프리비주얼라이제이션이란 무엇인가 — 연출자가 촬영 전에 결정해야 할 7가지`,format:`블로그글 · 제작기`,detail:`4편 프리프로덕션 실제 문서(콘티·숏리스트·10블록 프롬프트) 공개 범위 내 예시`,owner:`황보민혁 PD`,support:`김재환 PD(파이프라인)`,questions:`19, 29`,statusNote:`출발 초안 있음`,completed:!1},{date:`2026-12-11`,weekday:`금`,week:`12월 2주`,piece:1,title:`촬영 전에 배우 동선과 카메라 위치를 정한다 — Blocking Board 실전 워크플로우`,format:`유튜브 영상`,detail:`블로킹보드 시연 3~5분 (11/25 웨비나 18:00~18:25 구간)`,owner:`차하나 PD`,support:`최종현 PD(화면·시연 자료), 개발팀(기능 사양)`,questions:`11, 26`,statusNote:`시연 v2 완료 · 영어 UI 재녹화 대기`,completed:!0},{date:`2026-12-12`,weekday:`토`,week:`12월 2주`,piece:2,title:`AI 프리비주얼라이제이션이란 무엇인가 — 연출자가 촬영 전에 결정해야 할 7가지`,format:`유튜브 영상`,detail:`유튜브 영상 1편 (3~5분)`,owner:`황보민혁 PD`,support:`김재환 PD(파이프라인)`,questions:`19, 29`,statusNote:`미작성 — 원본에 별도 내용 없음, 집필 시 확정`,completed:!1},{date:`2026-12-14`,weekday:`월`,week:`12월 3주`,piece:3,title:`대본 한 편이 컷별 콘티가 되기까지 — 시나리오→숏리스트→Flex Board 36컷`,format:`블로그글 · 질의응답`,detail:`대본 → 씬 분해 → 숏리스트 → 36컷 흐름, 사람 개입 지점 명시`,owner:`최종현 PD`,support:`차하나 PD(연출 기준)`,questions:`3, 4, 24`,statusNote:`출발 초안 있음`,completed:!1},{date:`2026-12-15`,weekday:`화`,week:`12월 3주`,piece:4,title:`Flex Board로 공간·의상·에셋을 먼저 고정하는 법 — 4편 실제 사례`,format:`블로그글 · 질의응답`,detail:`36컷 선행 + 에셋 재사용 방식, 에셋 재사용률·재생성률 수치`,owner:`최종현 PD`,support:`차하나 PD(연출 기준)`,questions:`3, 9`,statusNote:`미작성`,completed:!1},{date:`2026-12-16`,weekday:`수`,week:`12월 3주`,piece:3,title:`대본 한 편이 컷별 콘티가 되기까지 — 시나리오→숏리스트→Flex Board 36컷`,format:`블로그글 · 제작기`,detail:`4편 중 1편의 대본 1씬 + 그 씬의 최종 콘티`,owner:`최종현 PD`,support:`차하나 PD(연출 기준)`,questions:`3, 4, 24`,statusNote:`출발 초안 있음`,completed:!1},{date:`2026-12-17`,weekday:`목`,week:`12월 3주`,piece:4,title:`Flex Board로 공간·의상·에셋을 먼저 고정하는 법 — 4편 실제 사례`,format:`블로그글 · 제작기`,detail:`4편 중 에셋 재사용 사례`,owner:`최종현 PD`,support:`차하나 PD(연출 기준)`,questions:`3, 9`,statusNote:`미작성`,completed:!1},{date:`2026-12-18`,weekday:`금`,week:`12월 3주`,piece:3,title:`대본 한 편이 컷별 콘티가 되기까지 — 시나리오→숏리스트→Flex Board 36컷`,format:`유튜브 영상`,detail:`Flex Board 화면 시연 (3~5분)`,owner:`최종현 PD`,support:`차하나 PD(연출 기준)`,questions:`3, 4, 24`,statusNote:`미작성 — 구성은 집필 시 확정`,completed:!1},{date:`2026-12-19`,weekday:`토`,week:`12월 3주`,piece:4,title:`Flex Board로 공간·의상·에셋을 먼저 고정하는 법 — 4편 실제 사례`,format:`유튜브 영상`,detail:`Flex Board 실화면 시연 (3~5분)`,owner:`최종현 PD`,support:`차하나 PD(연출 기준)`,questions:`3, 9`,statusNote:`미작성 — 구성은 집필 시 확정`,completed:!1},{date:`2026-12-22`,weekday:`화`,week:`12월 4주`,piece:5,title:`컷마다 얼굴이 바뀌지 않게 — 공통 레퍼런스·캐릭터 시트 설계법`,format:`블로그글 · 질의응답`,detail:`캐릭터 시트 설계법 + 실패 유형(얼굴 흐려짐·의상 변경·나이 변화)과 대응`,owner:`김재환 PD`,support:`차하나 PD(4편 사례), 최종현 PD(이미지 파이프라인)`,questions:`5, 28`,statusNote:`미작성`,completed:!1},{date:`2026-12-24`,weekday:`목`,week:`12월 4주`,piece:5,title:`컷마다 얼굴이 바뀌지 않게 — 공통 레퍼런스·캐릭터 시트 설계법`,format:`블로그글 · 제작기`,detail:`실패 → 수정 컷 비교 2쌍`,owner:`김재환 PD`,support:`차하나 PD(4편 사례), 최종현 PD(이미지 파이프라인)`,questions:`5, 28`,statusNote:`미작성`,completed:!1},{date:`2026-12-26`,weekday:`토`,week:`12월 4주`,piece:5,title:`컷마다 얼굴이 바뀌지 않게 — 공통 레퍼런스·캐릭터 시트 설계법`,format:`유튜브 영상`,detail:`유튜브 영상 1편 (3~5분)`,owner:`김재환 PD`,support:`차하나 PD(4편 사례), 최종현 PD(이미지 파이프라인)`,questions:`5, 28`,statusNote:`미작성 — 금요일이 성탄절(공휴일)이라 토요일로 제안`,completed:!1},{date:`2026-12-29`,weekday:`화`,week:`1월 1주`,piece:6,title:`Seedance·Kling·Veo를 한 곳에서 — 모델별 강점과 컷별 선택 기준`,format:`블로그글 · 질의응답`,detail:`모델별 강점과 컷별 선택 기준 선택표`,owner:`김재환 PD`,support:`개발팀(모델·크레딧 표), 나서영(요금 검증)`,questions:`6, 7, 8, 25`,statusNote:`미작성`,completed:!1},{date:`2026-12-31`,weekday:`목`,week:`1월 1주`,piece:6,title:`Seedance·Kling·Veo를 한 곳에서 — 모델별 강점과 컷별 선택 기준`,format:`블로그글 · 제작기`,detail:`같은 프롬프트로 모델별 결과 비교(인물·군중·카메라 무브·길이·해상도·크레딧)`,owner:`김재환 PD`,support:`개발팀(모델·크레딧 표), 나서영(요금 검증)`,questions:`6, 7, 8, 25`,statusNote:`미작성`,completed:!1},{date:`2027-01-02`,weekday:`토`,week:`1월 1주`,piece:6,title:`Seedance·Kling·Veo를 한 곳에서 — 모델별 강점과 컷별 선택 기준`,format:`유튜브 영상`,detail:`유튜브 영상 1편 (3~5분)`,owner:`김재환 PD`,support:`개발팀(모델·크레딧 표), 나서영(요금 검증)`,questions:`6, 7, 8, 25`,statusNote:`미작성 — 금요일이 신정(공휴일)이라 토요일로 제안`,completed:!1},{date:`2027-01-04`,weekday:`월`,week:`1월 2주`,piece:7,title:`AI 드라마 제작 파이프라인 전체 공정 — 기획→콘티→생성→검수→재생성 (4편 실측)`,format:`블로그글 · 질의응답`,detail:`4편 공정표 + 검수 14항목, 공정표 1장 이미지`,owner:`김재환 PD`,support:`차하나 PD(연출), 황보민혁 PD(영상화)`,questions:`2, 10, 23, 27`,statusNote:`미작성`,completed:!1},{date:`2027-01-05`,weekday:`화`,week:`1월 2주`,piece:8,title:`사진 한 장으로 360° 가상 세트 — 로케이션 없이 드라마 찍기`,format:`블로그글 · 질의응답`,detail:`스틸 1장 → 360° 공간화 + 로케이션 비용·일정 비교`,owner:`최종현 PD`,support:`김재환 PD(파이프라인)`,questions:`12`,statusNote:`미작성`,completed:!1},{date:`2027-01-06`,weekday:`수`,week:`1월 2주`,piece:7,title:`AI 드라마 제작 파이프라인 전체 공정 — 기획→콘티→생성→검수→재생성 (4편 실측)`,format:`블로그글 · 제작기`,detail:`4편의 실제 공정표(역할·기간·산출물)`,owner:`김재환 PD`,support:`차하나 PD(연출), 황보민혁 PD(영상화)`,questions:`2, 10, 23, 27`,statusNote:`미작성`,completed:!1},{date:`2027-01-07`,weekday:`목`,week:`1월 2주`,piece:8,title:`사진 한 장으로 360° 가상 세트 — 로케이션 없이 드라마 찍기`,format:`블로그글 · 제작기`,detail:`콜드사이트 남극기지 가상 세트 사용 사례 (사용 여부 미확인)`,owner:`최종현 PD`,support:`김재환 PD(파이프라인)`,questions:`12`,statusNote:`미작성`,completed:!1},{date:`2027-01-08`,weekday:`금`,week:`1월 2주`,piece:7,title:`AI 드라마 제작 파이프라인 전체 공정 — 기획→콘티→생성→검수→재생성 (4편 실측)`,format:`유튜브 영상`,detail:`유튜브 영상 1편 (3~5분)`,owner:`김재환 PD`,support:`차하나 PD(연출), 황보민혁 PD(영상화)`,questions:`2, 10, 23, 27`,statusNote:`미작성 — 원본에 별도 내용 없음, 집필 시 확정`,completed:!1},{date:`2027-01-09`,weekday:`토`,week:`1월 2주`,piece:8,title:`사진 한 장으로 360° 가상 세트 — 로케이션 없이 드라마 찍기`,format:`유튜브 영상`,detail:`가상 세트 생성 예시 2개 시연 (3~5분)`,owner:`최종현 PD`,support:`김재환 PD(파이프라인)`,questions:`12`,statusNote:`미작성 — 구성은 집필 시 확정`,completed:!1},{date:`2027-01-12`,weekday:`화`,week:`1월 3주`,piece:9,title:`컷 하나만 다시 고치기 — 부분 재생성·구간 연장과 Turn`,format:`블로그글 · 질의응답`,detail:`전체 재생성 vs 구간만 재생성의 시간·크레딧 차이, 연속성 유지 조건`,owner:`황보민혁 PD`,support:`최종현 PD(기능), 개발팀(사양)`,questions:`21 (+4)`,statusNote:`미작성`,completed:!1},{date:`2027-01-14`,weekday:`목`,week:`1월 3주`,piece:9,title:`컷 하나만 다시 고치기 — 부분 재생성·구간 연장과 Turn`,format:`블로그글 · 제작기`,detail:`수정 요청 → 부분 재생성 실제 사례 1건`,owner:`황보민혁 PD`,support:`최종현 PD(기능), 개발팀(사양)`,questions:`21 (+4)`,statusNote:`미작성`,completed:!1},{date:`2027-01-15`,weekday:`금`,week:`1월 3주`,piece:9,title:`컷 하나만 다시 고치기 — 부분 재생성·구간 연장과 Turn`,format:`유튜브 영상`,detail:`유튜브 3분 시연`,owner:`황보민혁 PD`,support:`최종현 PD(기능), 개발팀(사양)`,questions:`21 (+4)`,statusNote:`미작성 — 원본에 명시 (유튜브 3분 시연)`,completed:!1},{date:`2027-01-19`,weekday:`화`,week:`1월 4주`,piece:10,title:`한국어로 AI 드라마 만들기 — 국내 제작자가 실제로 검색하는 조건`,format:`블로그글 · 질의응답`,detail:`한국어 UI·프롬프트, 한국 배우·의상·공간 레퍼런스, 국내 제작 현장 요구, 국산 플랫폼 선택 기준`,owner:`황보민혁 PD`,support:`차하나 PD(한국어 프롬프트 사례), MHW(영문 대응판)`,questions:`15, 22, 30`,statusNote:`미작성`,completed:!1},{date:`2027-01-21`,weekday:`목`,week:`1월 4주`,piece:10,title:`한국어로 AI 드라마 만들기 — 국내 제작자가 실제로 검색하는 조건`,format:`블로그글 · 제작기`,detail:`4편 제작 중 언어 관련 이슈`,owner:`황보민혁 PD`,support:`차하나 PD(한국어 프롬프트 사례), MHW(영문 대응판)`,questions:`15, 22, 30`,statusNote:`미작성`,completed:!1},{date:`2027-01-22`,weekday:`금`,week:`1월 4주`,piece:10,title:`한국어로 AI 드라마 만들기 — 국내 제작자가 실제로 검색하는 조건`,format:`유튜브 영상`,detail:`유튜브 영상 1편 (3~5분)`,owner:`황보민혁 PD`,support:`차하나 PD(한국어 프롬프트 사례), MHW(영문 대응판)`,questions:`15, 22, 30`,statusNote:`미작성 — 원본에 별도 내용 없음, 집필 시 확정`,completed:!1}],counts:{channels:12,campaigns:3,approvalTotal:1,approvalRealPending:0,approvalTestRows:1,geoTotal:30,geoCompleted:3}},Oe={source:{workspace:`XCONDA English Content Workspace / English Articles`,fetchedAt:`2026-12-03`,note:`Notion fetch (2026-12-02) snapshot. Bodies are verbatim; body_ko is the Korean translation (Gemini, 2026-12-03). Images are notion-file-block:// references with no downloadable URL, so the reader shows captions only. Re-run scripts/build_mhw_articles.py when the Notion pages change, then re-run scripts/translate_mhw_articles.py and rebuild.`},articles:[{id:`mhw-article-1`,title:`AI Video Beginner Guide: How to Make AI Video with Xconda, From Script to Video`,notionUrl:`https://app.notion.com/p/4252ebc017ad819d9997ec927aec37be?pvs=204`,pageLastEditedAt:`2026-12-15T16:46:54.779Z`,body:`A beginner's guide to Xconda, from writing a script to generating video

<b>Author:</b> Hwangbo Min-hyuk, PD · <b>Contact:</b> [leoxflux@gmail.com](mailto:leoxflux@gmail.com) · Based on the Seedance 2.5 screens

<p>
Scenes from the AI web dramas Cubeberry made with Xconda 
</p>

<image source="notion-file-block://4252ebc0-17ad-815d-b8a5-c053f9347112/d42025b2-b7f3-4524-b902-48f7d61e0816?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=d42025b2-b7f3-4524-b902-48f7d61e0816.png">
Scenes from the AI web dramas Cubeberry made with Xconda
</image>

Want to try making video with AI but don't know where to start? It's fine if you're new to both video and AI. This guide <b>explains every unfamiliar term in plain words</b> and also tells you <b>why professionals do things the way they do</b>. Once you know the reason, you'll remember it without memorizing.

Follow along to the end and you'll walk through the basic process on real Xconda screens: <b>write a story → split it into cuts → make assets (reference images) → make the video</b>.<br /><br />This AI video beginner guide shows how to make AI video with Xconda: you write a story, split it into cuts, create reference images, and then generate each cut in the video generator. Every step is shown on real Xconda screens.

<quote>
📌 <b>How to read this guide</b>

You'll see boxes like this throughout. <b>Why is this needed?</b> explains why professionals do it, <b>What if you skip it?</b> shows the problem you'll hit if you leave it out, and <b>How professionals do it</b> is the fix they actually use.

You don't have to read it all at once, and it's fine to skip parts you don't understand. There's a glossary at the bottom. <b>English words in the screenshots are the actual labels on the Xconda screen.</b>
</quote>

## <b>Examples of AI web dramas made with Xconda</b>

Many people can't picture what "AI video" looks like. Start with the [<b>four AI web dramas</b>](https://www.xconda.ai/hub/post/ai-web-drama-first-episode-guide/) Cubeberry made with Xconda. The people, stories and moods are all different.

<i>El in Wonderland</i>

<image source="notion-file-block://4252ebc0-17ad-81d4-9cf8-c4b3b1ac9734/a756c196-0052-472f-8012-9c1a1a5f9fd9?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=a756c196-0052-472f-8012-9c1a1a5f9fd9.png">
El in Wonderland
</image>

<i>DIVISION 0</i>

<image source="notion-file-block://4252ebc0-17ad-8131-b6d9-f1f4aaf69102/adbc5160-9741-45cf-9490-38a866485587?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=adbc5160-9741-45cf-9490-38a866485587.png">
DIVISION 0
</image>

<i>Cold Sight</i>

<image source="notion-file-block://4252ebc0-17ad-81a9-9561-ecf81025dfb8/e77cffcc-fb25-48d1-a907-8d74ac3badb4?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=e77cffcc-fb25-48d1-a907-8d74ac3badb4.png">
Cold Sight
</image>

<i>Mokguryeong Podocheong</i>

<image source="notion-file-block://4252ebc0-17ad-8189-9704-d373cd2989aa/7e3ee46c-8aa9-4008-8fe3-ce2946c6eadf?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=7e3ee46c-8aa9-4008-8fe3-ce2946c6eadf.png">
Mokguryeong Podocheong
</image>

<quote>
💡 <b>Why show these first?</b>

Once you've seen the results, the explanations that follow are much easier to understand.
</quote>

## <b>What is AI video and how does it work?</b>

### What is video?

Video is <b>flipping through pictures very quickly</b>. Remember drawing slightly different pictures in the corner of a notebook and flicking the pages so the drawing moved? That's how video works.

Video usually shows <b>about 24 to 30 pictures per second</b>. Your eyes join them together, so they look like they're moving.

Flip just 4 pictures quickly and it looks like a person walking

<image source="notion-file-block://4252ebc0-17ad-81a8-95ad-c1fbfcb0f1b9/511786bb-51c9-4e67-a110-d7b80c51bc4b?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=511786bb-51c9-4e67-a110-d7b80c51bc4b.png">
Flip just 4 pictures quickly and it looks like a person walking
</image>

<quote>
💡 <b>Why does this matter?</b>

AI also makes video by <b>drawing these pictures</b>. That's why a face or an object can quietly change partway through a scene. This is where the <b>"consistency"</b> topic later on begins.
</quote>

### What is AI?

AI stands for <b>"artificial intelligence"</b>: a smart program where the computer, not a person, learns and makes decisions on its own.

Image-making AI looks at a huge number of pictures and videos in advance and learns things like <b>"this is what a cat looks like"</b> and <b>"this is the color of a sunset."</b> So when we describe something in words, it <b>draws a new picture</b> based on what it learned.

Describe it in words, and AI draws a new picture based on what it learned

<image source="notion-file-block://4252ebc0-17ad-810d-978a-c66c54291c87/4f04f61d-8292-43a9-b684-8c4a8a54ac1b?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=4f04f61d-8292-43a9-b684-8c4a8a54ac1b.png">
Describe it in words, and AI draws a new picture based on what it learned
</image>

<quote>
💡 <b>Why does this matter?</b>

Think of it as a <b>new artist who has seen millions of pictures</b>. Talented, but <b>doesn't read between the lines</b>. It understands only what you say and decides everything else on its own. That's exactly why professionals write detailed requests and show reference pictures.
</quote>

### How is AI video different?

With AI video, you <b>give the computer text or images</b> and AI draws a matching video. No camera is involved.

|  | Traditional (filming) | AI video |
| --- | --- | --- |
| What you need | Camera, actors, location, lighting, crew | Text, reference images, a computer |
| Time | You have to schedule a shoot and gather everyone | Start right away at your computer |
| Hard scenes | Outer space or the Joseon era are hard to film | Describe it in words and AI draws it |

<quote>
💡 <b>Why is it so popular now?</b>

Video normally takes a lot of <b>people, locations, equipment and time</b>. With AI, a small team can make scenes that would be hard to film in real life, so many are giving it a try.
</quote>

<quote>
⚠️ <b>An honest limitation</b>

It <b>won't come out exactly as you said on the first try.</b> The same request gives slightly different results each time. That's why you need <b>know-how for getting good results</b>, and this guide teaches it.
</quote>

### <b>5 ways to make AI video: text-to-video, image-to-video, reference-to-video and more</b>

When you ask AI to make a video, the method depends on <b>what you hand it first</b>: just text, a picture, or a video you already made.

| Method | In plain words |
| --- | --- |
| Text-to-video<br />(T2V) | Make video from <b>text (a prompt) only</b>. (Order by words alone) |
| Image-to-video<br />(I2V) | Use <b>one image</b> as the first frame and bring it to life. (A photo starts moving) |
| First/last frame<br />(Start/End frame) | Give a <b>start image and an end image</b>, and AI fills in between. (Set only departure and arrival) |
| Reference-to-video<br />(Ref-to-video) | Give <b>several images of characters, backgrounds and props</b> as references. ("Use these people and this place") |
| Extend | Continue <b>from the end</b> of a video. (Keep the story going) |

<quote>
💡 <b>Why are there so many methods?</b>

Because you want to do different things. Text alone is simple, but AI decides a lot, so results vary each time. The more you hand over (images, start and end frames), <b>the less AI has to guess</b>, and the closer you get to what you want.
</quote>

<quote>
✅ <b>How professionals do it</b>

They don't give text alone; they <b>include images</b>. For work where the same character appears across many cuts, they often use <b>Ref-to-video</b>, handing over character, background and prop images. Steps 3 and 4 of this guide are based on this method.
</quote>

※ Available methods differ by service and model. We'll show where to choose a method on Xconda in the video generator in Step 4.

### Three terms for previewing before you shoot

Before filming, people often <b>build a rough version of the scene first</b>. The terms used for this are <b>previs, blockout and blocking</b>. They come up a lot when talking about video, so just learn what they mean.

| Term | Meaning |
| --- | --- |
| Previs | A <b>rough preview of the scene</b> made before shooting. |
| Blockout | A 3D scene made of <b>a plain gray space and color-coded mannequins</b>. |
| Blocking | Deciding <b>where characters stand and how they move</b>. |

A drawing made to show what a blockout scene feels like. Color mannequins stand in place, and the dotted lines are the characters' paths.

<image source="notion-file-block://4252ebc0-17ad-818d-bb1f-c3cd0ad26490/774680fc-4fa6-401e-9952-f40874f45c4d?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=774680fc-4fa6-401e-9952-f40874f45c4d.png">
A drawing made to show what a blockout scene feels like. Color mannequins stand in place, and the dotted lines are the characters' paths.
</image>

<quote>
💡 <b>Why preview first?</b>

If you only find out after shooting that "the character is too far away" or "the movement got tangled," you have to start over. After a shoot or after spending AI video credits, that's wasted time and money. A rough preview lets you <b>fix things cheaply and quickly</b>. The mannequins are gray so you ignore clothes and patterns and look only at <b>position, distance and composition</b>.
</quote>

<quote>
📌 <b>How this guide treats it</b>

Step 2, <b>splitting into cuts and making a storyboard</b>, plays a similar role to this kind of preview. These three terms are introduced so you'll recognize them; you don't need to do them yourself.
</quote>

## <b>AI video beginner guide: the 5-step workflow from story to finished video</b>

Here's the whole AI video process first. We'll go through each step in detail below.

1. <b>Write the story</b> Write down what the story is (the scenario) → Step 1
2. <b>Split into cuts</b> Break the story into short scene pieces. If that's hard, FlexBoard helps → Step 2
3. <b>Make assets (reference images)</b> Create character and background images in the image generator and register them → Step 3
4. <b>Make the video</b> Load the assets and generate with a prompt in the video generator → Step 4
5. <b>Join them together</b> Put the pieces in order to make one finished piece (not covered in this guide)

<quote>
💡 <b>Why plan first?</b>

When you build a house, you <b>draw the blueprint first</b>, right? Every time you generate video it costs time and <b>credits (prepaid units you spend like money)</b>, so <b>fixing things before you generate is far cheaper</b> than fixing them after.
</quote>

<quote>
💡 <b>Why is step 3 (making assets) separate?</b>

Video AI draws each cut from scratch, so without a <b>reference image</b>, every cut gets a different face. That's why you make reference images before making video. Step 3 explains this in detail.
</quote>

※ These five steps are a simplified overview of the whole video production process.

## Step 1 · Scenario: write the story down

A scenario is <b>the story written down</b>. You write who does what, where, in order. Think of it as the <b>script</b> for a film or drama.

<quote>
📝 <b>Scenario example (made up to help explain)</b>

A rainy night. Minsu stands outside a convenience store without an umbrella.

A stranger, a woman, walks up and silently holds out an umbrella.

Minsu takes the umbrella, looking surprised.
</quote>

<quote>
💡 <b>Why start with writing?</b>

A story in your head is <b>known only to you</b>. Once it's written, your collaborators and the AI <b>see the same story</b>. Writing it first also helps you spot early on that "this scene isn't needed" or "something's missing here."
</quote>

<quote>
⚠️ <b>What if you skip it?</b>

If you start generating straight from your head, the story drifts from scene to scene. You'll have to throw away videos you've made and <b>make them again</b>, wasting time and credits.
</quote>

<quote>
✅ <b>How professionals do it</b>

They <b>finish the scenario first</b>, before they start making video.
</quote>

## <b>Split your story into cuts and build an AI storyboard with FlexBoard</b>

### What is a cut?

A <b>cut</b> is a short piece the camera films in one go. In a drama, the screen keeps changing between a face, a hand, someone walking away, and so on. Each of those is a cut. Cuts make up a <b>scene</b>, and scenes make up <b>an episode</b>.

The same scene can be split into several cuts by changing camera distance (WS, MS and CU are explained below)

<image source="notion-file-block://4252ebc0-17ad-8110-b0a7-dfb16c254720/41fe65c2-9e02-43c8-bbe2-bd65c042af5c?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=41fe65c2-9e02-43c8-bbe2-bd65c042af5c.png">
The same scene can be split into several cuts by changing camera distance (WS, MS and CU are explained below)
</image>

<quote>
💡 <b>Why split it up?</b>

There's a <b>limit</b> to how long AI can generate in one go. Seedance 2.5, used in this guide, goes up to <b>30 seconds</b>. The longer it gets, the more likely something goes wrong in the middle. Keep cuts short and you <b>only remake the cut that went wrong</b>. Films and dramas are shot in cuts and joined together this way too.
</quote>

<quote>
⚠️ <b>What if you skip it?</b>

If you generate one long clip and only the end is wrong, you have to remake <b>the whole thing</b>, including the good part at the start. That takes far more credits and time.
</quote>

### If splitting into cuts is hard, use FlexBoard

[<b>FlexBoard</b>](https://www.xconda.ai/hub/guide/flexboard-storyboard-guide/) is a tool inside Xconda. <b>Type in your story</b> and it splits it into cuts, notes how each cut should be shot, and even makes a <b>picture storyboard</b>. A storyboard is a <b>blueprint</b> that lays out scenes panel by panel, like a comic.

|  | On your own | With FlexBoard |
| --- | --- | --- |
| Splitting the story into cuts | You figure out how many cuts you need and where to cut | Enter the story and it splits it into cuts |
| Choosing the camera for each cut | You first have to learn terms like "close-up" and "wide" | It labels each cut with a shot size (CU, MS, WS, FS) |
| Previewing in pictures | You draw every cut yourself | It shows a 6–36 cut picture storyboard |

<quote>
💡 <b>Why does it make things easier?</b>

What stops most beginners isn't the story itself; it's <b>splitting it into cuts and choosing the camera</b>. FlexBoard handles that hard part for you, so you can get started <b>just by writing your story in detail</b>. The more detail you write, the more specific the cuts.
</quote>

<quote>
🔎 <b>What do the letters next to each cut mean?</b>

<b>CU</b> Close-up: shows a face or hand large

<b>MS</b> Medium shot: shows from the waist up

<b>WS</b> Wide shot: shows the surroundings broadly

<b>FS</b> Full shot: shows head to toe
</quote>

### A tour of the FlexBoard screen

Open it from <b>Flex Board</b> in Xconda's top menu. If it's your first time, you can practice with <b>Try a sample project</b> on the screen.

A simplified drawing of the menu for explanation. The actual menu has more items.

<image source="notion-file-block://4252ebc0-17ad-81fa-bf32-e67a8693a403/0d919fd4-b948-4e2c-bea0-23b56f159897?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=0d919fd4-b948-4e2c-bea0-23b56f159897.png">
A simplified drawing of the menu for explanation. The actual menu has more items.
</image>

The FlexBoard screen, with its four-step menu numbered on the left

<image source="notion-file-block://4252ebc0-17ad-8109-8fe1-e80c39f1dbbf/1b4ce3d6-eaac-417c-99a1-e4ec5696c0b8?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=1b4ce3d6-eaac-417c-99a1-e4ec5696c0b8.png">
The FlexBoard screen, with its four-step menu numbered on the left
</image>

1. <b>Text Preview</b> Check your story first as a cut-by-cut text storyboard.
   - <i>Why? Fixing things in text before making images is the easiest and cheapest.</i>
2. <b>Cut Grid</b> Make a 6–36 cut picture storyboard.
   - <i>Why? You can see the story flow at a glance.</i>
3. <b>Cast & Face Lock</b> Lock characters and backgrounds to every cut with @image.
   - <i>Why? So the same face appears even when the cut changes. This is how you keep consistency.</i>
4. <b>Detailed Edit</b> Change only the shot size, angle or camera movement and regenerate.
   - <i>Why? To fix only the cuts you don't like.</i>

Once the storyboard is done, you can go straight on to make video with a model such as Seedance 2.5.

## <b>Make reference images (assets) for character consistency </b>

The most common problem in AI video is <b>"the face changes from cut to cut."</b> To solve it, you make <b>reference images (assets)</b> before making video.

### What is consistency, and why does it matter?

What if the main character had short hair and a blue jacket in episode 1, then suddenly appeared with a different face in episode 2? <b>Keeping faces, clothes and rooms the same even when the cut changes</b> is called <b>consistency</b>.

Three scenes where the same character and room appear even as the cut changes

<image source="notion-file-block://4252ebc0-17ad-81c2-b5d2-fca361016cf4/bf6224fd-7613-4840-9007-901ad066a4c7?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=bf6224fd-7613-4840-9007-901ad066a4c7.png">
Three scenes where the same character and room appear even as the cut changes
</image>

Three scenes where the character and room change with every cut

<image source="notion-file-block://4252ebc0-17ad-810a-b743-d6bddd542824/5699692f-a094-4404-bfb0-e18cb7014374?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=5699692f-a094-4404-bfb0-e18cb7014374.png">
Three scenes where the character and room change with every cut
</image>

<quote>
💡 <b>Why does it matter?</b>

· If viewers can't tell whether it's the same person, <b>they can't get into the story.</b>

· Cuts that break consistency <b>have to be remade</b>, wasting time and credits.

· It's not just people: <b>room colors, props and clothes</b> must match too, or it won't look like the same place and the same event.
</quote>

### Why is this hard for AI, and how do you solve it?

<quote>
💡 <b>Why is it hard?</b>

AI <b>draws every cut from scratch.</b> It doesn't remember the previous cut. It's like asking <b>a different artist</b> for each cut to "draw that person."
</quote>

Ask in words only and you get different people; hand over the same photo and you get the same person

<image source="notion-file-block://4252ebc0-17ad-810a-8165-f066db3c63fb/3fff06bd-88c5-4ad7-9d6b-12e0360a3b4d?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=3fff06bd-88c5-4ad7-9d6b-12e0360a3b4d.png">
Ask in words only and you get different people; hand over the same photo and you get the same person
</image>

<quote>
✅ <b>How professionals do it</b>

<b>① Show the same image for every cut.</b> It's like handing every artist the same photo.

<b>② Make a character sheet.</b> One image that gathers a person from several angles, such as front and back. How to make one is explained in the image generator section below.

<b>③ Write down what must not change.</b> Things like hairstyle and clothing color.
</quote>

Character sheet example (rooms and objects are organized the same way, not just people)

<image source="notion-file-block://4252ebc0-17ad-8194-91c3-c58b90d50935/1432c97b-8228-40f5-95c8-37ac2e86d3eb?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=1432c97b-8228-40f5-95c8-37ac2e86d3eb.png">
Character sheet example (rooms and objects are organized the same way, not just people)
</image>

### Reference images and assets

A <b>reference image</b> is a picture you show AI to say <b>"draw it like this."</b> If you register images you use often in Xconda, they're called <b>assets</b>. An asset is a <b>"material"</b> you pull in when making video.

Described only in words, thousands of people fit the description; show a photo and you can point to exactly this person

<image source="notion-file-block://4252ebc0-17ad-8136-83be-ffcbf09b01e2/25015ccf-7e2f-438f-aba3-4e886a69b9a3?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=25015ccf-7e2f-438f-aba3-4e886a69b9a3.png">
Described only in words, thousands of people fit the description; show a photo and you can point to exactly this person
</image>

| Term | Meaning |
| --- | --- |
| Reference image (this guide) | The term this guide uses: an image you show AI to say <b>"use this look as the standard"</b> |
| Reference image | Same meaning. The <b>Reference</b> tab on the Xconda screen means the same thing |
| Asset | That image <b>registered with a name</b> in the Xconda Library (you can register video and audio too) |

<quote>
💡 <b>Why show a picture, and why register it?</b>

Text describes; a picture <b>points with a finger</b>. With a picture, AI has less to guess and gets much closer to what you want.

Finding and uploading the same picture for every cut is tedious, and it's easy to <b>upload a similar but wrong picture</b>. Register it once and you just pick it.
</quote>

### Where do you make reference images?

The <b>image generator</b> is a tool that makes <b>a single image</b> when you describe it in words (with a reference picture if needed). Open it from <b>Image</b> in Xconda's top menu. Just remember: it makes <b>images (pictures)</b>, not video.

<quote>
💡 <b>Why make images before video?</b>

<b>① Video AI needs a "reference image."</b> Video AI draws every cut from scratch, so without a reference image, each cut gets a different person. You make the reference image first and show it to every cut.

<b>② The characters and places in your project are mostly fictional, so there are no photos of them.</b> Without photos, you have to create them as images first.

<b>③ Images are lighter to make and check than video.</b> In this guide's screenshots, one image shows 48 credits and one video shows 410 credits (it varies with settings, and prices may change). Locking things in as images first means throwing away fewer expensive videos.
</quote>

| What | What kind of image | Why |
| --- | --- | --- |
| Characters | Front full body, back full body and a face-visible upper body on one sheet (character sheet) | Same person from any angle |
| Backgrounds | A full view of the room or street | Same place even when the cut changes |
| Props | Objects that appear often | The object's shape stays the same |

<quote>
⚠️ <b>What if you skip straight to video?</b>

Faces and rooms change every cut, so you'll throw away and remake videos many times. It costs <b>far more credits and time</b>.
</quote>

### How to use the image generator

The image generator screen, with five areas numbered

<image source="notion-file-block://4252ebc0-17ad-811c-8154-f010cb5fd011/20a89bef-3780-49a6-831d-7a8e1c56305b?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=20a89bef-3780-49a6-831d-7a8e1c56305b.png">
The image generator screen, with five areas numbered
</image>

1. <b>Models</b> Choose which AI model will draw.
2. <b>Input Assets</b> Attach reference pictures. Optional.
3. <b>Prompt</b> Describe the image you want in words.
4. <b>Options</b> Set aspect ratio, sharpness (1K, etc.) and how many images to make at once.
5. <b>Generate</b> Click to create. The credit cost is shown next to it.

When the images are ready, several appear side by side on the right. Just pick <b>the one you like best</b>.

<quote>
📝 <b>Character image prompt example (made up to help explain)</b>

Draw one person three ways on a single image. Left: front full body; middle: back full body; right: upper body with the face visible. A man in his 30s, short black hair, round glasses, blue jacket. Plain white background.
</quote>

<quote>
💡 <b>Why make several at once?</b>

AI draws the same request a little differently each time. Comparing several lets you pick <b>the one you like best</b>. It's fine if it isn't perfect on the first try.
</quote>

<quote>
✅ <b>How professionals do it</b>

They keep the background <b>simple</b> (a solid color) so the character's appearance is easy to check.
</quote>

### Registering it as an asset

The Xconda Library screen, with the Uploads tab, Add asset button and a named card numbered

<image source="notion-file-block://4252ebc0-17ad-8104-be1b-ca9aa0011b06/1ccfc9ac-fb01-4858-9230-bb1238dff346?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=1ccfc9ac-fb01-4858-9230-bb1238dff346.png">
The Xconda Library screen, with the Uploads tab, Add asset button and a named card numbered
</image>

1. <b>Uploads tab</b>: Where your registered assets are kept. Images you make pile up in the <b>Generations tab</b>, so save them first with the <b>download icon</b>.
2. <b>Add asset</b>: Upload the saved image here. Enter a name, description and file, then click <b>Create</b>.
3. <b>Named card</b>: When registration is done, a card appears at the front.

<quote>
💡 <b>Why register it again?</b>

Generations keeps a running record of everything you make, so <b>images you don't like are mixed in</b>. Registering an asset means naming and collecting only the image you've confirmed as <b>"this is our lead character's official face."</b> That prevents picking the wrong image when you make video.
</quote>

A real Library card example. One image is registered as a <b>named card</b>, and the name under the card is the asset's name.

<image source="notion-file-block://4252ebc0-17ad-81b2-868f-c1bdb329e5d9/69def795-0f7a-4b84-bc38-5135d27bdee8?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=69def795-0f7a-4b84-bc38-5135d27bdee8.png">
A real Library card example. One image is registered as a <b>named card</b>, and the name under the card is the asset's name.
</image>

<quote>
⚠️ <b>Watch out</b>

Renaming later can be a hassle, so <b>choose a good name from the start.</b> It's also safest to <b>save important images to your own computer</b> as well.
</quote>

### Name it and register the asset

Click <b>Add asset</b>, shown above, and the <b>New Asset</b> window below opens. Images made in the image generator are registered this way too.

An example of Xconda's New Asset window (the name and note on screen are examples)

<image source="notion-file-block://4252ebc0-17ad-814e-ae9d-c254520a196f/0a0a776a-f49a-4d6d-bff2-759d67029a63?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=0a0a776a-f49a-4d6d-bff2-759d67029a63.png">
An example of Xconda's New Asset window (the name and note on screen are examples)
</image>

1. Enter a <b>name</b>. Follow the rules below.
2. In the <b>note</b>, briefly write what makes it distinctive.
3. Choose the image or video <b>file</b>.
4. Click <b>Create</b> to finish registering.

<quote>
💡 <b>Why and how should you name it?</b>

<b>Why?</b> The Library has no folders, tags or search box, so <b>the name is how you find things</b>. Once you have dozens of assets, you won't know which is which without names.

<b>How?</b> Put the type first: <code>char_</code> character, <code>bg_</code> background, <code>prop_</code> prop, <code>audio_</code> sound

e.g. <code>char_minsu_front</code>, <code>bg_convenience_wide</code>

The note (description) field holds up to 500 characters. Write <b>the conditions that must not change</b>. e.g. short black hair, round glasses, blue jacket
</quote>

## <b>Generate your video with a prompt in Xconda</b>

### <b>How to write an AI video prompt: your "order" to AI</b>

A [prompt](https://www.xconda.ai/hub/post/ai-prompt-editor/) is <b>what you want to tell AI, written down as an order</b>. At a restaurant, if you say <b>"something tasty, please,"</b> you don't know what you'll get. You have to say <b>"one kimchi stew, not too spicy."</b> AI is the same.

A vague order gives a different person every time; a specific order gives a similar person

<image source="notion-file-block://4252ebc0-17ad-8171-a3b3-e464aaef35ef/42dc164a-56e7-4118-8dd5-0875f3a16128?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=42dc164a-56e7-4118-8dd5-0875f3a16128.png">
A vague order gives a different person every time; a specific order gives a similar person
</image>

<quote>
💡 <b>Why write in detail?</b>

AI doesn't read between the lines, so <b>anything you don't write, it decides on its own</b>. Write only "a man walks" and AI picks his age, clothes, location and weather. That's why every regeneration gives a completely different video.
</quote>

<quote>
✅ <b>How professionals do it</b>

They <b>write down everything they want to decide</b>, leaving AI less room to guess.
</quote>

### What goes in the prompt?

| What to write | How to write it | Why |
| --- | --- | --- |
| Who | Age, looks, clothes | Otherwise AI picks anyone |
| Where | Place, night or day, weather | Changes color and mood |
| What | Actions, in order | Keeps the movement from getting jumbled |
| How it's shot | Far or close, whether the camera moves | The same scene feels different |
| Mood | Warm and bright, dark and tense | Sets lighting and color |

<quote>
📝 <b>Prompt example (made up to help explain)</b>

A rainy night outside a convenience store. A man in his 30s (black hair, gray coat) stands without an umbrella. The camera slowly moves in close on his face. A cold, lonely mood.
</quote>

<quote>
📌 <b>On Xconda</b>

The prompt box holds <b>up to 30,000 characters</b>. You point to reference images with <b>"@image number"</b>. It also helps to write <b>the conditions that must not change in the prompt itself</b>. The screen is shown below.
</quote>

### <b>The video generator and its modes (Seedance 2.5)</b>

Click <b>Video</b> in the top menu and choose the <b>Seedance 2.5</b> model to open the <b>Video Generator</b>. First there's a <b>Mode</b> field where you choose <b>how to make it</b>. (See the five methods above.)

The video generator's Mode selection screen, with the model, mode selector and four modes numbered

<image source="notion-file-block://4252ebc0-17ad-817e-8178-d03313b4b49f/df81d08c-047b-413d-bdd9-3ffc72f3e1df?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=df81d08c-047b-413d-bdd9-3ffc72f3e1df.png">
The video generator's Mode selection screen, with the model, mode selector and four modes numbered
</image>

1. Choose the AI model (Seedance 2.5)
2. Choose how to make it (Mode)
3. Four modes appear

| Mode | In plain words |
| --- | --- |
| Ref-to-video | Make a <b>new scene</b> using your images and videos as references (default) |
| Video edit | <b>Fix</b> an existing video |
| Video extend | <b>Continue</b> an existing video to make it longer |
| First/last frame | Set <b>a start and end frame</b> and AI fills in between |

<quote>
📌 <b>What is Seedance 2.5?</b>

A <b>model</b> is a type of AI that draws video. Besides Seedance 2.5, Xconda offers models such as Seedance 2.0, Google Veo 3.1 and Kling 3.0. This guide is based on the <b>Seedance 2.5</b> screens. It makes up to <b>30 seconds at up to 1080p</b> in one go, and supports sound and start/end frames.
</quote>

<quote>
💡 <b>Why choose a mode?</b>

The same tool is used differently depending on what you want to do. For your first video, the default <b>Ref-to-video</b> is enough.
</quote>

### Bringing in your registered assets

Click <b>Manage</b> next to <b>Input Assets</b> and a panel opens on the right. Check the cards that appear in this scene and click <b>Use Selected Assets</b> to load them into the video generator.

The Manage panel, with the Reference tab, Asset Library tab, card checkboxes and Use Selected Assets button numbered

<image source="notion-file-block://4252ebc0-17ad-81f1-ace2-c6ac3e4e86a6/659c630d-d1bb-42b3-a780-0a397d053d7d?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=659c630d-d1bb-42b3-a780-0a397d053d7d.png">
The Manage panel, with the Reference tab, Asset Library tab, card checkboxes and Use Selected Assets button numbered
</image>

1. <b>Reference</b> tab: Materials used just this once.
2. <b>Asset Library</b> tab: Assets you registered in advance.
3. Check only the cards that appear in this scene.
4. Click <b>Use Selected Assets</b> to load them.

<quote>
💡 <b>Why do they get numbers?</b>

Loaded images are <b>numbered automatically.</b> You can load up to 30. In the prompt you point to them by number, like <b>"@image 1 is the lead,"</b> so AI knows which picture is who. Pick only what appears in this scene so the numbers don't get confusing.
</quote>

### <b>What is video resolution</b>

A screen is filled with <b>tiny dots (pixels)</b>. The more dots, the sharper the picture. Resolution is <b>the number that tells you how sharp it is</b>. It's written like <b>480p, 720p, 1080p</b>, and the bigger the number, the sharper.

Fewer dots (low quality, like 480p)

<image source="notion-file-block://4252ebc0-17ad-81e8-b2ca-d56d5ace59d7/1822ce7f-7951-4257-8ed0-bac642356437?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=1822ce7f-7951-4257-8ed0-bac642356437.png">
Fewer dots (low quality, like 480p)
</image>

More dots (high quality, like 1080p)

<image source="notion-file-block://4252ebc0-17ad-81b2-bf8f-c948a34fd375/adbc5160-9741-45cf-9490-38a866485587?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=adbc5160-9741-45cf-9490-38a866485587.png">
More dots (high quality, like 1080p)
</image>

These are illustrations to help explain. They differ from actual video quality.

<quote>
💡 <b>Why choose a number?</b>

Sharper video makes the computer work harder, so it <b>often costs more credits.</b> Lower quality is less sharp but can be made with <b>fewer credits</b>.
</quote>

<quote>
✅ <b>How professionals do it</b>

They <b>start at low quality</b> to check that composition and movement are right, then make it in high quality once they're happy.
</quote>

### <b>AI video credits and Draft mode: how to save credits</b>

What are <b>credits</b>? You load money onto a transit card in advance and it's deducted each ride, right? <b>Credits work the same way.</b> They're the <b>prepaid balance</b> you use to make video on XCONDA. They cover the computer's work to draw the video, so a little is deducted each time you generate.

<b>Choosing and loading</b> assets costs no credits. Credits are deducted <b>when you click Generate to start making an image or video</b>. In this guide's screenshots, one image shows 48 credits and one video shows 410. It varies with settings, and prices may change.

<b>Draft mode</b> is a <b>practice draft</b>, like <b>sketching on a practice pad</b> before entering a drawing contest. Turn it on and it makes the video first at <b>low 480p quality</b>.

Three steps: make a draft with Draft, check composition and movement, then request 1080p if you like it

<image source="notion-file-block://4252ebc0-17ad-81fa-9767-e9e1e5e1d3c8/06295d8b-76af-4e10-842b-70e38ca9bfe7?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=06295d8b-76af-4e10-842b-70e38ca9bfe7.png">
Three steps: make a draft with Draft, check composition and movement, then request 1080p if you like it
</image>

<quote>
💡 <b>Why make a draft first?</b>

If you go straight to a sharp video and don't like it, you <b>spend a lot and throw it away</b>. Checking with a draft first lets you <b>catch mistakes with fewer credits</b> and make the final version only of what you like. On Xconda, you can request the 1080p final from the draft result card.
</quote>

### Turn on Draft and set the video's shape

Set the shape of the video in the <b>Options</b> tab. Write your order in the prompt box and point to reference images with <b>@image numbers</b>.

<p>
Turn Draft off to choose the quality 
</p>

<image source="notion-file-block://4252ebc0-17ad-81c1-95aa-c0e84018ac36/e14e06dc-4b3a-4d52-8120-5bdecb47fa60?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=e14e06dc-4b3a-4d52-8120-5bdecb47fa60.png">
Turn Draft off to choose the quality
</image>

Turn Draft on and it's fixed at 480p

<image source="notion-file-block://4252ebc0-17ad-81ad-bbe7-e1c7ffbc5716/7c271fa4-e2a4-4ab1-b397-7c03382a3277?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=7c271fa4-e2a4-4ab1-b397-7c03382a3277.png">
Turn Draft on and it's fixed at 480p
</image>

1. <b>Draft</b>: Turns draft mode on and off.
2. <b>Ratio (aspect ratio)</b>: 16:9 is horizontal (YouTube, TV), 9:16 is vertical (Shorts, Reels), 1:1 is square.
3. <b>Resolution</b>: With Draft on, only 480p is available.
4. <b>Duration (length)</b>: Set from 4 to 30 seconds.

<quote>
💡 <b>Why turn on Draft first?</b>

As shown above, you can <b>check composition and movement with fewer credits</b> first.
</quote>

### Click Generate and check the result

Click the yellow <b>Generate</b> button at the bottom and a confirmation window asks <b>"Generate this video?"</b> Click <b>OK</b> to start.

① The yellow Generate button

<image source="notion-file-block://4252ebc0-17ad-81f6-a66a-cbe7d9a54ff2/2381f823-7652-4388-b299-50b54a4651ae?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=2381f823-7652-4388-b299-50b54a4651ae.png">
① The yellow Generate button
</image>

② OK in the confirmation window

<image source="notion-file-block://4252ebc0-17ad-8148-8f01-c4b6e51b9146/b52c0f14-b247-4b56-99df-aaaefc077df9?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=b52c0f14-b247-4b56-99df-aaaefc077df9.png">
② OK in the confirmation window
</image>

Finished videos are <b>grouped by date</b> in the Library's <b>Generations</b> tab, and you can save them to your computer with the download icon.

The Library's Generations tab, with videos grouped by date, the DRAFT 480p label and the download icon numbered

<image source="notion-file-block://4252ebc0-17ad-8129-a5a6-e9ebecc4e02a/8bb845fb-65d8-4288-a9e4-b8e9cccd30d7?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=8bb845fb-65d8-4288-a9e4-b8e9cccd30d7.png">
The Library's Generations tab, with videos grouped by date, the DRAFT 480p label and the download icon numbered
</image>

1. <b>Generations</b> tab: Where your videos are collected.
2. <b>DRAFT · 480p</b> label: A video made as a draft.
3. <b>Download</b> icon: Saves it to your computer.

<quote>
💡 <b>Why check right away?</b>

You see right away whether the assets and scene <b>came out as intended</b>, and if something's off you fix the prompt and try again. <b>Make, review, fix</b>, repeated: that's AI video production.
</quote>

## The full flow of making video from assets

One reference image handed equally to cuts 1, 2 and 3 gives the same person

<image source="notion-file-block://4252ebc0-17ad-81d1-87b3-f6f16730733e/9d40fae1-e3aa-47db-b994-3624595d3f4e?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=9d40fae1-e3aa-47db-b994-3624595d3f4e.png">
One reference image handed equally to cuts 1, 2 and 3 gives the same person
</image>

1. Make character and background images in the <b>image generator</b>. (Step 3)
2. Pick the one you like and <b>download it.</b>
3. Register it with a name using <b>Add asset</b> in the Library.
4. Open the <b>video generator</b>. (Video → Seedance 2.5)
5. In <b>Manage → Asset Library</b>, check only the assets in this cut and click <b>Use selected assets</b>.
6. Write the scene in the prompt, calling the images by <b>@image number</b>.
7. Check with <b>Draft</b>, then click <b>Generate</b>. (Step 4)

<quote>
💡 <b>Why take the long way around?</b>

Give video AI text alone and it draws a different person every cut. So you first <b>make and lock in a reference image</b> (steps 1–3), then <b>hand over the same image</b> every time you make video (steps 4–7). With only one reference image, every cut gets the same face. It's the easiest way to keep consistency.
</quote>

<quote>
✅ <b>How professionals do it</b>

Many find it more stable to use <b>just one image per character</b>. They pick only the assets that appear in this cut so the numbers don't get confusing.
</quote>

## Follow an example: Minsu and the umbrella

Let's apply everything so far to one short story. It's <b>an example made up to help explain</b>.

1. <b>Scenario</b> A rainy night. Minsu stands outside a convenience store without an umbrella. A stranger holds out an umbrella, and Minsu takes it, looking surprised.
2. <b>Split into cuts</b> Cut 1 (WS) Minsu outside the store, full view / Cut 2 (MS) The woman holding out the umbrella / Cut 3 (CU) Minsu's surprised face
3. <b>Make assets</b> Make images in the image generator and register them in the Library with names. / <code>char_minsu_front</code> (Minsu, front) · <code>bg_convenience_wide</code> (store front, full view)
4. <b>Make the video (Cut 1)</b> Load those two assets in Manage and they become @image 1 and @image 2. Check with Draft, then click Generate.

<quote>
📝 <b>Cut 1 prompt example</b>

@image 1 is the lead, Minsu; @image 2 is the convenience store background. A rainy night: Minsu, standing without an umbrella, is shown from a distance in full. The camera slowly moves closer. A cold, lonely mood.
</quote>

<quote>
💡 <b>What about cuts 2 and 3?</b>

Load the same assets and make cuts 2 and 3 the same way. Because every cut gets the same reference images, you get closer to <b>the same Minsu at the same store</b>.
</quote>

## Failing is normal

<quote>
💡 <b>Why does it fail?</b>

AI doesn't pull out a fixed answer; it <b>draws something new that looks plausible.</b> Like rolling dice, the same request gives slightly different results. So not getting a perfect score on the first try isn't strange; it's <b>normal</b>. Professionals also generate several times and use <b>the best one</b>.
</quote>

### Common failures

- The face or clothes change from cut to cut
- The background or room looks different
- The character doesn't do the action you described, or does something odd
- Hands or body shapes look awkward

### Professionals use a checklist

They list what to check before and after generating and go through it item by item.

- <b>Before</b> Did you add reference images?
- <b>Before</b> Did you write down what must not change?
- <b>After</b> Are the face and clothes the same as the previous cut?
- <b>After</b> Are the background and actions as planned?

<quote>
💡 <b>Why use a checklist?</b>

<b>So you don't repeat the same mistakes.</b> It's like pilots running a checklist before takeoff. Fewer mistakes save credits and time.
</quote>

## Glossary

Look up unfamiliar terms here.

| Term | Meaning |
| --- | --- |
| Video | Flipping through pictures very quickly (usually about 24–30 per second) |
| AI (artificial intelligence) | A smart program that learns from many pictures and draws new ones. It doesn't read between the lines and understands only what you say. |
| Scenario | The story written down; the blueprint for the video. |
| Cut / Scene | A cut is a short piece filmed in one go; a scene is a group of cuts. Short cuts mean you only remake what went wrong. |
| Storyboard | A blueprint laying out scenes panel by panel. Check the flow before making video. |
| FlexBoard | A tool that splits a story into cuts and makes a picture storyboard. Use it when splitting cuts is hard. |
| Prompt | Your order to AI. Write in detail so AI doesn't decide on its own. |
| Reference image | An image you show to say "draw it like this." Same as a reference image used as the standard. |
| Image generator | A tool that makes one image from text. Use it to make reference images (assets) before video. |
| Asset | A reference image registered with a name in Xconda (video and audio too). Register once and reuse it. |
| Consistency | Keeping faces, clothes and rooms the same even when the cut changes. Without it, the story doesn't hold together. |
| Character sheet | One image showing a person from several angles, such as front, back and face. The standard for consistency. |
| Resolution | How sharp the picture is (480p, 720p, 1080p). Higher is sharper and tends to cost more credits. |
| Draft | A practice draft made first at 480p. Check it with fewer credits. |
| Credits | A prepaid balance deducted when you make images or video. |
| Generate | The yellow button that starts generation. Credits are deducted when you click it. |
| T2V / I2V | Make from text alone (Text to Video) / Bring one image to life as the first frame (Image to Video). |
| Ref-to-video | Make video from several reference images of characters, backgrounds and props. The default method in this guide. |
| Previs | A rough preview of a scene made before shooting. |
| Blockout / Blocking | A blockout is a 3D scene of a gray space and color mannequins; blocking is deciding where characters stand and move. |
| Seedance 2.5 | One of the video AI models you can choose on Xconda. Up to 30 seconds at 1080p. |
| Library | Where your registered assets (Uploads) and results (Generations) are kept. |

A one-page summary of the terms above. Save it for reference.

<image source="notion-file-block://4252ebc0-17ad-8199-afeb-c8a47515cc76/78aa7bb1-8aba-4262-a6d2-2e8694b0d7a8?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=78aa7bb1-8aba-4262-a6d2-2e8694b0d7a8.png">
A one-page summary of the terms above. Save it for reference.
</image>

### In short

- AI <b>doesn't read between the lines</b>, so it decides anything you don't write. That's why you write detailed prompts and hand over images.
- The order is <b>scenario → split into cuts → make assets → make video</b>. Fixing things before you generate is cheapest.
- Make <b>reference images (assets)</b> once and hand them to every cut, and it's easier to keep the same face.
- Check with <b>Draft</b> first. Failing is normal, so use a checklist and try again.

If you're just starting, try a quick practice run with <b>Try a sample project</b> in Xconda FlexBoard.<br /><br />Ready to try it?[ Open FlexBoard in Xconda](https://www.xconda.ai/hub/guide/flexboard-storyboard-guide/) and start with a sample project, or[ explore more guides in the Xconda Hub](https://www.xconda.ai/hub/).

## <b>Frequently asked questions</b>

### <b>How do I make AI video as a beginner?</b>

Write your story, split it into short cuts, create reference images for your characters and backgrounds, then generate each cut in the video generator. Xconda's FlexBoard can help split your story into cuts and build a picture storyboard.

### <b>What is a reference image in AI video?</b>

A reference image is a picture you show the AI to say "draw it like this." It helps keep characters, clothes and places looking the same from cut to cut. In Xconda, images you register with a name in the Library are called assets.

### <b>How do I keep the same character in every AI video cut?</b>

Use the same reference image for every cut. A character sheet (the same person from the front, back and face) and a written list of what must not change, such as hairstyle and clothing color, also help.

### <b>What is FlexBoard in Xconda?</b>

FlexBoard is an Xconda tool that turns your story into cuts, labels each cut with a shot size (CU, MS, WS, FS), and makes a picture storyboard.

### <b>What are credits in Xconda, and how can I save them?</b>

Credits are a prepaid balance used when you generate images or video. Choosing assets costs nothing. Credits are deducted when you click Generate. Draft mode makes a low-quality 480p preview first, so you can check the result before making the final version.

### <b>What is Draft mode?</b>

Draft mode makes a quick 480p version of your video so you can check composition and movement with fewer credits. If you like it, you can request the 1080p final from the draft result card.

### <b>Why does my AI video look different each time?</b>

AI draws something new each time, so the same request gives slightly different results. Reference images, a detailed prompt, and generating a few times to pick the best one all help.

<b>Author:</b> Hwangbo Min-hyuk, PD

<b>Contact:</b> [leoxflux@gmail.com](mailto:leoxflux@gmail.com)

Cubeberry · Xconda. The story and image examples in this guide were created to help explain, and the credit numbers and prices shown on screen may vary with settings or change.`,imageCount:33,hubUrl:`https://www.xconda.ai/hub/post/ai-video-beginner-guide/`,reviewer:`Hanah`,seoTitle:`AI Video for Beginners: A Step-by-Step Xconda Guide (Proposed - AI Video Beginner Guide: How to Make AI Videos)`,seoDescription:`From writing a script to generating video, a beginner's guide to AI video on Xconda, in plain language even if you're new to video and to AI. (Proposed - New to AI video? This beginner guide shows how to make AI video with Xconda, from writing a script and splitting cuts to making reference images and generating your first video.)`,primaryKeyword:`AI video beginner guide`,slug:`ai-video-beginner-guide`,status:`Published`,targetPublishDate:`2026-11-27`,body_ko:`대본 작성부터 영상 생성까지, 초보자를 위한 XCONDA 가이드

<b>작성자:</b> Hwangbo Min-hyuk, PD · <b>문의:</b> [leoxflux@gmail.com](mailto:leoxflux@gmail.com) · Seedance 2.5 화면 기준

<p>
Cubeberry가 XCONDA로 제작한 AI 웹드라마 장면들
</p>

<image source="notion-file-block://4252ebc0-17ad-815d-b8a5-c053f9347112/d42025b2-b7f3-4524-b902-48f7d61e0816?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=d42025b2-b7f3-4524-b902-48f7d61e0816.png">
Cubeberry가 XCONDA로 제작한 AI 웹드라마 장면들
</image>

AI로 영상을 만들어보고 싶지만 어디서부터 시작해야 할지 모르겠나요? 영상과 AI 모두 처음이어도 괜찮습니다. 이 가이드는 <b>모든 낯선 용어를 쉬운 말로 설명</b>하고, <b>전문가들이 왜 그런 방식으로 작업하는지 그 이유</b>도 함께 알려드립니다. 이유를 알고 나면 억지로 외우지 않아도 자연스럽게 기억하게 됩니다.

끝까지 따라오시면 실제 XCONDA 화면을 통해 기본 과정을 직접 경험해보실 수 있습니다: <b>스토리 작성 → 컷 나누기 → 에셋(레퍼런스 이미지) 제작 → 영상 만들기</b>.<br /><br />이 AI 영상 초보자 가이드는 Xconda로 AI 영상을 만드는 방법을 보여줍니다: 스토리를 작성하고, 컷으로 나누고, 레퍼런스 이미지를 만든 다음, 비디오 생성기에서 각 컷을 생성합니다. 모든 단계는 실제 Xconda 화면으로 보여드립니다.

<quote>
📌 <b>이 가이드를 읽는 방법</b>

글 중간중간에 이런 상자가 나옵니다. <b>왜 필요한가요?</b>에서는 전문가들이 그렇게 작업하는 이유를 설명하고, <b>건너뛰면 어떻게 되나요?</b>에서는 이를 생략했을 때 마주치게 될 문제를 보여주며, <b>전문가들은 이렇게 합니다</b>에서는 실제로 사용하는 해결법을 안내합니다.

한 번에 다 읽으실 필요는 없으며, 이해가 잘 안 되는 부분은 건너뛰셔도 괜찮습니다. 글 맨 아래에 용어 사전이 마련되어 있습니다. <b>스크린샷 속의 영어 단어들은 XCONDA 화면에 실제로 표시되는 레이블입니다.</b>
</quote>

## <b>Xconda로 제작한 AI 웹드라마 예시</b>

많은 분들이 "AI 영상"이 어떤 모습인지 잘 떠올리지 못합니다. Cubeberry가 XCONDA로 제작한 [<b>네 편의 AI 웹드라마</b>](https://www.xconda.ai/hub/post/ai-web-drama-first-episode-guide/)부터 살펴보세요. 등장인물도, 스토리도, 분위기도 모두 다릅니다.

<i>El in Wonderland</i>

<image source="notion-file-block://4252ebc0-17ad-81d4-9cf8-c4b3b1ac9734/a756c196-0052-472f-8012-9c1a1a5f9fd9?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=a756c196-0052-472f-8012-9c1a1a5f9fd9.png">
El in Wonderland
</image>

<i>DIVISION 0</i>

<image source="notion-file-block://4252ebc0-17ad-8131-b6d9-f1f4aaf69102/adbc5160-9741-45cf-9490-38a866485587?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=adbc5160-9741-45cf-9490-38a866485587.png">
DIVISION 0
</image>

<i>Cold Sight</i>

<image source="notion-file-block://4252ebc0-17ad-81a9-9561-ecf81025dfb8/e77cffcc-fb25-48d1-a907-8d74ac3badb4?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=e77cffcc-fb25-48d1-a907-8d74ac3badb4.png">
Cold Sight
</image>

<i>Mokguryeong Podocheong</i>

<image source="notion-file-block://4252ebc0-17ad-8189-9704-d373cd2989aa/7e3ee46c-8aa9-4008-8fe3-ce2946c6eadf?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=7e3ee46c-8aa9-4008-8fe3-ce2946c6eadf.png">
Mokguryeong Podocheong
</image>

<quote>
💡 <b>이것들을 먼저 보여드리는 이유는 무엇일까요?</b>

결과물을 먼저 보고 나면, 뒤이어 나오는 설명들을 훨씬 더 쉽게 이해할 수 있습니다.
</quote>

## <b>AI 영상이란 무엇이며 어떻게 작동할까요?</b>

### 영상이란 무엇일까요?

영상은 <b>그림을 아주 빠르게 넘겨서 보여주는 것</b>입니다. 공책 한구석에 조금씩 다른 그림을 그려놓고 빠르게 넘기면 그림이 움직이던 기억이 있으신가요? 영상도 바로 그런 방식으로 작동합니다.

영상은 보통 <b>1초에 약 24장 내지 30장의 그림</b>을 보여줍니다. 우리 눈이 이 그림들을 하나로 이어 붙여 보기 때문에, 마치 움직이는 것처럼 느끼게 됩니다.

단 4장의 그림만 빠르게 넘겨도 사람이 걷는 것처럼 보입니다

<image source="notion-file-block://4252ebc0-17ad-81a8-95ad-c1fbfcb0f1b9/511786bb-51c9-4e67-a110-d7b80c51bc4b?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=511786bb-51c9-4e67-a110-d7b80c51bc4b.png">
단 4장의 그림만 빠르게 넘겨도 사람이 걷는 것처럼 보입니다
</image>

<quote>
💡 <b>이 점이 왜 중요할까요?</b>

AI 역시 <b>이 그림들을 직접 그려서</b> 영상을 만듭니다. 그렇기 때문에 한 장면 중간에 얼굴이나 사물이 슬그머니 바뀌어버릴 수 있는 것입니다. 나중에 다룰 <b>"일관성"</b>이라는 주제가 바로 여기서 시작됩니다.
</quote>

### AI란 무엇일까요?

AI는 <b>"인공지능"</b>의 줄임말로, 사람이 아닌 컴퓨터가 스스로 학습하고 판단하는 똑똑한 프로그램을 뜻합니다.

이미지를 만드는 AI는 미리 엄청나게 많은 사진과 영상을 살펴보며 <b>"고양이는 이렇게 생겼구나"</b>, <b>"노을의 색깔은 이렇구나"</b> 같은 것들을 학습합니다. 그래서 우리가 글로 무언가를 설명하면, 자신이 배운 내용을 바탕으로 <b>새로운 그림을 그려냅니다</b>.

글로 설명하면, AI가 학습한 내용을 바탕으로 새로운 그림을 그립니다

<image source="notion-file-block://4252ebc0-17ad-810d-978a-c66c54291c87/4f04f61d-8292-43a9-b684-8c4a8a54ac1b?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=4f04f61d-8292-43a9-b684-8c4a8a54ac1b.png">
글로 설명하면, AI가 학습한 내용을 바탕으로 새로운 그림을 그립니다
</image>

<quote>
💡 <b>이 점이 왜 중요할까요?</b>

<b>수백만 장의 그림을 본 신인 화가</b>라고 생각해보세요. 실력은 뛰어나지만, <b>말귀를 알아서 눈치껏 알아듣지는 못합니다</b>. 여러분이 말한 것만 이해하고, 나머지 부분은 전부 제멋대로 결정해버립니다. 전문가들이 요청 사항을 아주 구체적으로 적고 레퍼런스 이미지를 보여주는 이유가 바로 여기에 있습니다.
</quote>

### AI 영상은 무엇이 다른가요?

AI 영상에서는 <b>컴퓨터에 텍스트나 이미지를 전달</b>하면 AI가 그에 맞는 영상을 그려냅니다. 카메라는 전혀 사용되지 않습니다.

|  | 기존 방식 (촬영) | AI 영상 |
| --- | --- | --- |
| 필요한 것 | 카메라, 배우, 장소, 조명, 제작진 | 텍스트, 레퍼런스 이미지, 컴퓨터 |
| 시간 | 촬영 일정을 잡고 사람들을 모아야 함 | 컴퓨터 앞에서 바로 시작 가능 |
| 어려운 장면 | 우주나 조선시대 같은 장면은 촬영하기 어려움 | 글로 묘사하면 AI가 그려줌 |

<quote>
💡 <b>지금 왜 이렇게 인기일까요?</b>

영상 제작에는 보통 많은 <b>인력, 장소, 장비, 시간</b>이 듭니다. AI를 활용하면 소규모 팀이라도 현실에서 촬영하기 어려운 장면을 만들 수 있어 많은 사람들이 도전하고 있습니다.
</quote>

<quote>
⚠️ <b>솔직한 한계점</b>

<b>첫 시도에 말한 그대로 완벽하게 나오지는 않습니다.</b> 같은 요청이라도 매번 조금씩 다른 결과가 나옵니다. 그렇기 때문에 <b>좋은 결과를 얻기 위한 노하우</b>가 필요하며, 이 가이드에서 이를 알려드립니다.
</quote>

### <b>AI 영상을 만드는 5가지 방법: text-to-video, image-to-video, reference-to-video 등</b>

AI에게 영상을 만들어 달라고 요청할 때, <b>처음에 무엇을 건네주느냐</b>에 따라 방식이 달라집니다. 텍스트만 주는지, 이미지인지, 아니면 이미 만든 영상인지에 따라 나뉩니다.

| 방식 | 쉽게 설명하면 |
| --- | --- |
| Text-to-video<br />(T2V) | <b>텍스트(프롬프트)만</b>으로 영상을 제작합니다. (말로만 주문하기) |
| Image-to-video<br />(I2V) | <b>이미지 1장</b>을 첫 프레임으로 삼아 생동감을 불어넣습니다. (사진이 움직이기 시작함) |
| First/last frame<br />(Start/End frame) | <b>시작 이미지와 끝 이미지</b>를 주면, AI가 그 사이를 채웁니다. (출발지와 도착지만 설정) |
| Reference-to-video<br />(Ref-to-video) | <b>인물, 배경, 소품 등의 여러 이미지</b>를 레퍼런스로 제공합니다. ("이 인물들과 이 장소를 써줘") |
| Extend | 영상의 <b>끝에서부터</b> 계속 이어붙입니다. (이야기를 계속 이어가기) |

<quote>
💡 <b>왜 이렇게 방법이 많을까요?</b>

목적에 따라 하고 싶은 작업이 다르기 때문입니다. 텍스트만 쓰는 방식은 간단하지만 AI가 임의로 결정하는 부분이 많아 매번 결과가 달라집니다. 건네주는 정보(이미지, 시작 및 끝 프레임)가 많을수록 <b>AI가 추측해야 할 부분이 줄어들어</b> 원하는 결과에 더 가까워집니다.
</quote>

<quote>
✅ <b>전문가들은 어떻게 작업할까요?</b>

전문가들은 텍스트만 주지 않고 <b>이미지를 함께 활용</b>합니다. 여러 컷에 걸쳐 동일한 인물이 등장하는 작업의 경우, 인물, 배경, 소품 이미지를 넘겨주는 <b>Ref-to-video</b> 방식을 자주 사용합니다. 이 가이드의 Step 3와 Step 4도 이 방식을 기반으로 진행됩니다.
</quote>

※ 이용 가능한 방식은 서비스와 모델마다 다릅니다. XCONDA의 video generator에서 방식을 선택하는 위치는 Step 4에서 보여드리겠습니다.

### 촬영 전 미리보기를 위한 세 가지 용어

촬영에 들어가기 전, 사람들은 종종 <b>장면의 대략적인 버전을 먼저 제작</b>합니다. 이때 사용되는 용어가 바로 <b>previs, blockout, blocking</b>입니다. 영상 분야에서 자주 등장하는 말이니 어떤 의미인지만 알아두세요.

| 용어 | 의미 |
| --- | --- |
| Previs | 촬영 전 제작하는 <b>장면의 대략적인 미리보기</b>. |
| Blockout | <b>단색 회색 공간과 색상으로 구분된 마네킹</b>으로 구성된 3D 장면. |
| Blocking | <b>인물이 어디에 서고 어떻게 움직일지</b> 결정하는 것. |

blockout 장면이 어떤 느낌인지 보여주기 위해 그린 그림입니다. 색깔 마네킹들이 제자리에 서 있고, 점선은 인물들의 동선입니다.

<image source="notion-file-block://4252ebc0-17ad-818d-bb1f-c3cd0ad26490/774680fc-4fa6-401e-9952-f40874f45c4d?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=774680fc-4fa6-401e-9952-f40874f45c4d.png">
blockout 장면이 어떤 느낌인지 보여주기 위해 그린 그림입니다. 색깔 마네킹들이 제자리에 서 있고, 점선은 인물들의 동선입니다.
</image>

<quote>
💡 <b>왜 미리보기를 먼저 할까요?</b>

촬영이 끝난 후에야 "인물이 너무 멀리 있다"거나 "동선이 엉켰다"는 사실을 알게 되면 처음부터 다시 시작해야 합니다. 실제 촬영 후이거나 AI 영상 크레딧을 소비한 후라면 시간과 돈을 낭비하게 됩니다. 대략적인 미리보기를 거치면 <b>적은 비용으로 빠르게 수정</b>할 수 있습니다. 마네킹이 회색인 이유는 옷이나 패턴에 신경 쓰지 않고 오직 <b>위치, 거리, 구도</b>만 확인하기 위함입니다.
</quote>

<quote>
📌 <b>이 가이드에서는 어떻게 다룰까요?</b>

Step 2인 <b>컷 분할 및 스토리보드 제작</b>이 바로 이러한 미리보기와 비슷한 역할을 합니다. 이 세 가지 용어는 알아두면 유용해서 소개해 드린 것이며, 직접 만드실 필요는 없습니다.
</quote>

## <b>AI 영상 초보자 가이드: 스토리부터 완성 영상까지의 5단계 워크플로우</b>

먼저 AI 영상 제작의 전체 프로세스를 소개합니다. 아래에서 각 단계를 자세히 다룰 예정입니다.

1. <b>스토리 작성하기</b> 어떤 이야기인지 내용(시나리오) 작성하기 → Step 1
2. <b>컷 분할하기</b> 이야기를 짧은 장면 단위로 나누기. 어렵다면 FlexBoard가 도와줍니다 → Step 2
3. <b>에셋(레퍼런스 이미지) 만들기</b> image generator에서 인물과 배경 이미지를 만들고 등록하기 → Step 3
4. <b>영상 제작하기</b> 에셋을 불러오고 video generator에서 프롬프트와 함께 생성하기 → Step 4
5. <b>하나로 이어붙이기</b> 조각들을 순서대로 이어붙여 하나의 완성작 만들기 (이 가이드에서는 다루지 않음)

<quote>
💡 <b>왜 기획을 먼저 해야 할까요?</b>

집을 지을 때도 <b>설계도를 먼저 그리는 법</b>이죠? 영상을 생성할 때마다 시간과 <b>크레딧(돈처럼 쓰는 선불 단위)</b>이 들기 때문에, 생성한 뒤에 고치는 것보다 <b>생성하기 전에 수정하는 것이 훨씬 비용이 적게 듭니다</b>.
</quote>

<quote>
💡 <b>왜 Step 3(에셋 만들기)가 따로 있을까요?</b>

비디오 AI는 매 컷을 처음부터 새로 그리기 때문에, <b>레퍼런스 이미지</b>가 없으면 컷마다 얼굴이 달라집니다. 그래서 영상을 만들기 전에 레퍼런스 이미지를 먼저 제작하는 것입니다. Step 3에서 이를 자세히 설명합니다.
</quote>

※ 이 5단계는 전체 영상 제작 과정을 알기 쉽게 정리한 개요입니다.

## Step 1 · 시나리오: 이야기를 글로 쓰기

시나리오는 <b>이야기를 글로 적은 것</b>입니다. 누가, 어디서, 무엇을 하는지 순서대로 적습니다. 영화나 드라마의 <b>대본</b>이라고 생각하면 됩니다.

<quote>
📝 <b>시나리오 예시 (설명을 돕기 위해 만든 예시)</b>

비 내리는 밤. Minsu가 우산 없이 편의점 앞에 서 있다.

낯선 여자가 다가와 말없이 우산을 건넨다.

Minsu는 놀란 표정으로 우산을 받는다.
</quote>

<quote>
💡 <b>왜 글로 먼저 써야 할까요?</b>

머릿속에만 있는 이야기는 <b>나만 아는 이야기</b>입니다. 글로 적어두어야 협업하는 사람도, AI도 <b>같은 이야기를 보게 됩니다</b>. 또한 먼저 적어보면 "이 장면은 필요 없겠네", "여기에 뭔가 빠졌네" 하는 점을 일찍 발견할 수 있습니다.
</quote>

<quote>
⚠️ <b>이 과정을 건너뛰면 어떻게 될까요?</b>

머릿속 생각만으로 바로 생성을 시작하면, 장면마다 이야기가 제각각으로 흘러갑니다. 결국 만들어 둔 영상을 버리고 <b>다시 만들어야 해서</b>, 시간과 크레딧을 낭비하게 됩니다.
</quote>

<quote>
✅ <b>전문가들은 어떻게 할까요?</b>

영상을 만들기 전에 <b>시나리오를 먼저 완성</b>합니다.
</quote>

## <b>이야기를 컷으로 나누고 FlexBoard로 AI 스토리보드 만들기</b>

### 컷이란 무엇인가요?

<b>컷(cut)</b>은 카메라가 한 번에 끊지 않고 촬영하는 짧은 조각입니다. 드라마를 보면 얼굴, 손, 멀어지는 뒷모습 등으로 화면이 계속 바뀝니다. 그 하나하나가 모두 컷입니다. 컷이 모여 <b>장면(scene)</b>이 되고, 장면이 모여 <b>한 편의 에피소드</b>가 됩니다.

카메라와의 거리를 바꾸면 같은 장면도 여러 개의 컷으로 나눌 수 있습니다 (WS, MS, CU는 아래에서 설명합니다)

<image source="notion-file-block://4252ebc0-17ad-8110-b0a7-dfb16c254720/41fe65c2-9e02-43c8-bbe2-bd65c042af5c?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=41fe65c2-9e02-43c8-bbe2-bd65c042af5c.png">
카메라와의 거리를 바꾸면 같은 장면도 여러 개의 컷으로 나눌 수 있습니다 (WS, MS, CU는 아래에서 설명합니다)
</image>

<quote>
💡 <b>왜 나눠야 할까요?</b>

AI가 한 번에 생성할 수 있는 길이에는 <b>한계</b>가 있습니다. 이 가이드에서 사용하는 Seedance 2.5는 최대 <b>30 seconds</b>까지 생성할 수 있습니다. 길이가 길어질수록 중간에 무언가 잘못될 가능성도 커집니다. 컷을 짧게 유지하면 <b>잘못된 컷만 다시 만들면 됩니다</b>. 영화와 드라마도 이런 방식으로 컷을 나눠 찍은 뒤 이어 붙입니다.
</quote>

<quote>
⚠️ <b>이 과정을 건너뛰면 어떻게 될까요?</b>

하나의 긴 클립으로 생성했다가 끝부분만 잘못되어도, 앞부분의 잘 나온 부분까지 포함해 <b>전체를 다시 만들어야</b> 합니다. 그러면 훨씬 더 많은 크레딧과 시간이 듭니다.
</quote>

### 컷 나누기가 어렵다면 FlexBoard를 사용해 보세요

[<b>FlexBoard</b>](https://www.xconda.ai/hub/guide/flexboard-storyboard-guide/)는 XCONDA 안에 있는 도구입니다. <b>이야기를 입력하기만 하면</b> 알아서 컷을 나누고, 각 컷을 어떻게 촬영해야 하는지 메모해 주며, <b>그림 스토리보드</b>까지 만들어 줍니다. 스토리보드는 만화처럼 장면을 칸별로 배치한 <b>설계도</b>입니다.

|  | 혼자서 할 때 | FlexBoard를 사용할 때 |
| --- | --- | --- |
| 이야기를 컷으로 나누기 | 몇 개의 컷이 필요한지, 어디서 잘라야 하는지 직접 고민해야 함 | 이야기를 입력하면 알아서 컷으로 나눠줌 |
| 각 컷의 카메라 구도 정하기 | "close-up", "wide" 같은 용어부터 배워야 함 | 각 컷에 샷 크기(CU, MS, WS, FS)를 자동으로 붙여줌 |
| 그림으로 미리보기 | 모든 컷을 직접 그려야 함 | 6–36 컷짜리 그림 스토리보드로 보여줌 |

<quote>
💡 <b>왜 작업이 더 쉬워질까요?</b>

초보자가 가장 막히는 부분은 이야기 자체가 아니라, <b>컷을 나누고 카메라 구도를 정하는 일</b>입니다. FlexBoard가 이 까다로운 부분을 대신 처리해 주기 때문에, <b>이야기를 자세히 적기만 해도</b> 바로 시작할 수 있습니다. 더 자세하게 적을수록 컷도 더욱 구체적으로 나옵니다.
</quote>

<quote>
🔎 <b>각 컷 옆에 적힌 글자는 무슨 뜻인가요?</b>

<b>CU</b> Close-up: 얼굴이나 손을 크게 보여줌

<b>MS</b> Medium shot: 허리 위 상반신을 보여줌

<b>WS</b> Wide shot: 주변 환경을 넓게 보여줌

<b>FS</b> Full shot: 머리부터 발끝까지 전체를 보여줌
</quote>

### FlexBoard 화면 둘러보기

XCONDA 상단 메뉴의 <b>Flex Board</b>에서 열 수 있습니다. 처음이라면 화면에 있는 <b>Try a sample project</b>로 연습해 볼 수 있습니다.

설명을 돕기 위해 메뉴를 단순화한 그림입니다. 실제 메뉴에는 더 많은 항목이 있습니다.

<image source="notion-file-block://4252ebc0-17ad-81fa-bf32-e67a8693a403/0d919fd4-b948-4e2c-bea0-23b56f159897?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=0d919fd4-b948-4e2c-bea0-23b56f159897.png">
설명을 돕기 위해 메뉴를 단순화한 그림입니다. 실제 메뉴에는 더 많은 항목이 있습니다.
</image>

왼쪽에 4단계 메뉴가 번호로 표시된 FlexBoard 화면

<image source="notion-file-block://4252ebc0-17ad-8109-8fe1-e80c39f1dbbf/1b4ce3d6-eaac-417c-99a1-e4ec5696c0b8?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=1b4ce3d6-eaac-417c-99a1-e4ec5696c0b8.png">
왼쪽에 4단계 메뉴가 번호로 표시된 FlexBoard 화면
</image>

1. <b>Text Preview</b> 내 이야기를 컷별 텍스트 스토리보드로 먼저 확인합니다.

   - <i>이유는? 이미지를 만들기 전에 텍스트 단계에서 수정하는 것이 가장 쉽고 비용도 적게 들기 때문입니다.</i>

2. <b>Cut Grid</b> 6–36 컷짜리 그림 스토리보드를 만듭니다.

   - <i>이유는? 이야기의 흐름을 한눈에 볼 수 있기 때문입니다.</i>

3. <b>Cast & Face Lock</b> @image를 사용해 인물과 배경을 모든 컷에 고정합니다.

   - <i>이유는? 컷이 바뀌어도 같은 얼굴이 나오게 하기 위해서입니다. 일관성을 유지하는 방법입니다.</i>

4. <b>Detailed Edit</b> 샷 크기, 앵글, 카메라 움직임만 변경하여 다시 생성합니다.

<i>왜 그럴까요? 마음에 들지 않는 컷만 수정하기 위해서입니다.</i>

스토리보드가 완성되면, Seedance 2.5와 같은 모델을 사용하여 곧바로 비디오 제작을 진행할 수 있습니다.

## <b>캐릭터 일관성을 위한 레퍼런스 이미지(에셋) 만들기 </b>

AI 비디오에서 가장 흔한 문제는 <b>"컷마다 얼굴이 바뀐다"</b>는 점입니다. 이를 해결하기 위해, 비디오를 만들기 전에 <b>레퍼런스 이미지(에셋)</b>를 제작합니다.

### 일관성이란 무엇이며, 왜 중요할까요?

1화에서 주인공이 짧은 머리에 파란색 재킷을 입고 있었는데, 2화에서 갑자기 다른 얼굴로 나타난다면 어떨까요? <b>컷이 바뀌어도 얼굴, 옷, 방의 모습을 동일하게 유지하는 것</b>을 <b>일관성</b>이라고 부릅니다.

컷이 바뀌어도 동일한 캐릭터와 방이 등장하는 세 장면

<image source="notion-file-block://4252ebc0-17ad-81c2-b5d2-fca361016cf4/bf6224fd-7613-4840-9007-901ad066a4c7?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=bf6224fd-7613-4840-9007-901ad066a4c7.png">
컷이 바뀌어도 동일한 캐릭터와 방이 등장하는 세 장면
</image>

컷마다 캐릭터와 방이 바뀌는 세 장면

<image source="notion-file-block://4252ebc0-17ad-810a-b743-d6bddd542824/5699692f-a094-4404-bfb0-e18cb7014374?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=5699692f-a094-4404-bfb0-e18cb7014374.png">
컷마다 캐릭터와 방이 바뀌는 세 장면
</image>

<quote>
💡 <b>왜 중요할까요?</b>

· 시청자가 동일 인물인지 알아볼 수 없다면, <b>이야기에 몰입할 수 없습니다.</b>

· 일관성이 깨진 컷은 <b>다시 만들어야 하므로</b>, 시간과 크레딧이 낭비됩니다.

· 인물뿐만이 아닙니다. <b>방의 색상, 소품, 옷</b>도 일치해야만 같은 장소와 같은 사건처럼 보입니다.
</quote>

### AI에게 이것이 왜 어렵고, 어떻게 해결할까요?

<quote>
💡 <b>왜 어려울까요?</b>

AI는 <b>모든 컷을 맨 처음부터 새로 그립니다.</b> 이전 컷을 기억하지 못합니다. 매 컷마다 <b>서로 다른 화가</b>에게 "그 사람을 그려줘"라고 부탁하는 것과 같습니다.
</quote>

말(글)로만 요청하면 서로 다른 사람이 나오고, 동일한 사진을 건네주면 동일한 사람이 나옵니다

<image source="notion-file-block://4252ebc0-17ad-810a-8165-f066db3c63fb/3fff06bd-88c5-4ad7-9d6b-12e0360a3b4d?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=3fff06bd-88c5-4ad7-9d6b-12e0360a3b4d.png">
말(글)로만 요청하면 서로 다른 사람이 나오고, 동일한 사진을 건네주면 동일한 사람이 나옵니다
</image>

<quote>
✅ <b>전문가들의 해결 방식</b>

<b>① 매 컷마다 동일한 이미지를 보여줍니다.</b> 모든 화가에게 동일한 사진을 건네주는 것과 같습니다.

<b>② 캐릭터 시트를 만듭니다.</b> 앞모습, 뒷모습 등 여러 각도에서 본 인물의 모습을 한 장에 모아둔 이미지입니다. 제작 방법은 아래 이미지 생성기 섹션에서 설명합니다.

<b>③ 바뀌지 말아야 할 점들을 적어둡니다.</b> 헤어스타일, 옷 색상과 같은 요소들입니다.
</quote>

캐릭터 시트 예시 (인물뿐만 아니라 방과 사물도 같은 방식으로 정리합니다)

<image source="notion-file-block://4252ebc0-17ad-8194-91c3-c58b90d50935/1432c97b-8228-40f5-95c8-37ac2e86d3eb?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=1432c97b-8228-40f5-95c8-37ac2e86d3eb.png">
캐릭터 시트 예시 (인물뿐만 아니라 방과 사물도 같은 방식으로 정리합니다)
</image>

### 레퍼런스 이미지와 에셋

<b>레퍼런스 이미지</b>란 AI에게 <b>"이렇게 그려줘"</b>라고 보여주는 그림입니다. 자주 사용하는 이미지를 XCONDA에 등록해 두면, 이를 <b>에셋</b>이라고 부릅니다. 에셋은 비디오를 만들 때 불러와서 사용하는 <b>"재료"</b>입니다.

말로만 설명하면 수천 명의 사람이 그 설명에 해당하지만, 사진을 보여주면 바로 이 사람이라고 정확히 가리킬 수 있습니다

<image source="notion-file-block://4252ebc0-17ad-8136-83be-ffcbf09b01e2/25015ccf-7e2f-438f-aba3-4e886a69b9a3?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=25015ccf-7e2f-438f-aba3-4e886a69b9a3.png">
말로만 설명하면 수천 명의 사람이 그 설명에 해당하지만, 사진을 보여주면 바로 이 사람이라고 정확히 가리킬 수 있습니다
</image>

| 용어 | 의미 |
| --- | --- |
| 레퍼런스 이미지 (본 가이드) | 본 가이드에서 사용하는 용어: AI에게 <b>"이 외모를 기준으로 삼아줘"</b>라고 보여주는 이미지 |
| Reference image | 동일한 의미입니다. XCONDA 화면의 <b>Reference</b> 탭도 같은 뜻입니다 |
| 에셋 | 해당 이미지를 XCONDA의 Library에 <b>이름을 붙여 등록한 것</b> (비디오나 오디오도 등록할 수 있습니다) |

<quote>
💡 <b>왜 그림을 보여주고, 왜 등록해 두어야 할까요?</b>

글은 묘사하지만, 그림은 <b>손가락으로 콕 집어 가리킵니다</b>. 그림이 있으면 AI가 짐작해야 할 부분이 줄어들어 원하는 결과물에 훨씬 가까워집니다.

매 컷마다 같은 사진을 찾아서 업로드하는 것은 번거롭고, <b>비슷하지만 잘못된 사진을 업로드</b>하기 쉽습니다. 한 번 등록해 두면 그냥 선택하기만 하면 됩니다.
</quote>

### 레퍼런스 이미지는 어디서 만드나요?

<b>이미지 생성기</b>는 말(필요한 경우 레퍼런스 사진 포함)로 묘사하면 <b>단일 이미지</b>를 만들어 주는 도구입니다. XCONDA 상단 메뉴의 <b>Image</b>에서 열 수 있습니다. 비디오가 아니라 <b>이미지(그림)</b>를 만드는 도구라는 점만 기억해 두세요.

<quote>
💡 <b>영상보다 이미지를 먼저 만드는 이유는 무엇일까요?</b>

<b>① 영상 AI에는 "레퍼런스 이미지"가 필요합니다.</b> 영상 AI는 모든 컷을 처음부터 새로 그리기 때문에, 레퍼런스 이미지가 없으면 컷마다 서로 다른 사람이 나오게 됩니다. 레퍼런스 이미지를 먼저 만들고 각 컷에 이를 제시해야 합니다.

<b>② 프로젝트에 등장하는 인물과 장소는 대부분 가상의 것이므로 실제 사진이 없습니다.</b> 사진이 없으므로 이미지로 먼저 생성해야 합니다.

<b>③ 이미지는 영상보다 만들고 확인하기가 더 가볍습니다.</b> 이 가이드의 스크린샷 기준으로 이미지 한 장은 48 credits, 영상 하나는 410 credits가 듭니다(설정에 따라 달라지며, 가격은 변동될 수 있습니다). 이미지로 먼저 확정해 두면 비용이 많이 드는 영상을 버리게 되는 일이 줄어듭니다.
</quote>

| 대상 | 어떤 이미지인가 | 이유 |
| --- | --- | --- |
| 인물 | 전신 앞모습, 전신 뒷모습, 얼굴이 보이는 상반신을 한 장에 담은 것 (캐릭터 시트) | 어느 각도에서든 동일한 인물 유지 |
| 배경 | 방이나 거리의 전체 모습 | 컷이 바뀌어도 동일한 장소 유지 |
| 소품 | 자주 등장하는 물건 | 물건의 형태 유지 |

<quote>
⚠️ <b>영상으로 바로 건너뛰면 어떻게 될까요?</b>

컷마다 얼굴과 방이 바뀌므로, 영상을 여러 번 버리고 다시 만들게 됩니다. <b>훨씬 더 많은 credits와 시간</b>이 듭니다.
</quote>

### 이미지 생성기 사용 방법

이미지 생성기 화면, 번호가 매겨진 5개 영역

<image source="notion-file-block://4252ebc0-17ad-811c-8154-f010cb5fd011/20a89bef-3780-49a6-831d-7a8e1c56305b?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=20a89bef-3780-49a6-831d-7a8e1c56305b.png">
이미지 생성기 화면, 번호가 매겨진 5개 영역
</image>

1. <b>Models</b> 이미지를 그릴 AI 모델을 선택합니다.
2. <b>Input Assets</b> 참고할 사진을 첨부합니다. 선택 사항입니다.
3. <b>Prompt</b> 원하는 이미지를 글(텍스트)로 묘사합니다.
4. <b>Options</b> 화면 비율, 선명도(1K 등), 한 번에 만들 이미지 수를 설정합니다.
5. <b>Generate</b> 클릭하여 생성합니다. 옆에 필요한 credit 비용이 표시됩니다.

이미지가 준비되면 오른쪽에 여러 장이 나란히 나타납니다. <b>가장 마음에 드는 것 하나</b>를 고르기만 하면 됩니다.

<quote>
📝 <b>인물 이미지 Prompt 예시 (이해를 돕기 위한 예시)</b>

Draw one person three ways on a single image. Left: front full body; middle: back full body; right: upper body with the face visible. A man in his 30s, short black hair, round glasses, blue jacket. Plain white background.
</quote>

<quote>
💡 <b>왜 한 번에 여러 장을 만들까요?</b>

AI는 같은 요청이라도 매번 조금씩 다르게 그립니다. 여러 장을 비교해 보고 <b>가장 마음에 드는 것</b>을 고를 수 있습니다. 첫 시도에 완벽하지 않아도 괜찮습니다.
</quote>

<quote>
✅ <b>전문가들의 팁</b>

인물의 외형을 쉽게 확인할 수 있도록 배경을 <b>단순하게</b>(단색으로) 유지합니다.
</quote>

### 에셋으로 등록하기

XCONDA Library 화면, 번호가 매겨진 Uploads 탭, Add asset 버튼, 이름이 붙은 카드

<image source="notion-file-block://4252ebc0-17ad-8104-be1b-ca9aa0011b06/1ccfc9ac-fb01-4858-9230-bb1238dff346?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=1ccfc9ac-fb01-4858-9230-bb1238dff346.png">
XCONDA Library 화면, 번호가 매겨진 Uploads 탭, Add asset 버튼, 이름이 붙은 카드
</image>

1. <b>Uploads 탭</b>: 등록된 에셋이 보관되는 곳입니다. 생성한 이미지는 <b>Generations 탭</b>에 계속 쌓이므로, 먼저 <b>다운로드 아이콘</b>을 눌러 저장하세요.
2. <b>Add asset</b>: 저장한 이미지를 여기에 업로드합니다. 이름, 설명, 파일을 입력한 후 <b>Create</b>를 클릭합니다.
3. <b>이름이 붙은 카드</b>: 등록이 완료되면 맨 앞에 카드가 나타납니다.

<quote>
💡 <b>왜 다시 등록해야 할까요?</b>

Generations에는 생성한 모든 결과물이 계속 기록되므로, <b>마음에 들지 않는 이미지도 섞여 있습니다</b>. 에셋으로 등록한다는 것은 <b>"이것이 주인공의 공식 얼굴이다"</b>라고 확정한 이미지만 이름을 붙여 따로 모아두는 것을 의미합니다. 이렇게 하면 영상을 만들 때 엉뚱한 이미지를 선택하는 실수를 방지할 수 있습니다.
</quote>

실제 Library 카드 예시입니다. 이미지 하나가 <b>이름이 붙은 카드</b>로 등록되어 있으며, 카드 아래의 이름이 에셋의 이름입니다.

<image source="notion-file-block://4252ebc0-17ad-81b2-868f-c1bdb329e5d9/69def795-0f7a-4b84-bc38-5135d27bdee8?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=69def795-0f7a-4b84-bc38-5135d27bdee8.png">
실제 Library 카드 예시입니다. 이미지 하나가 <b>이름이 붙은 카드</b>로 등록되어 있으며, 카드 아래의 이름이 에셋의 이름입니다.
</image>

<quote>
⚠️ <b>주의</b>

나중에 이름을 바꾸는 것은 번거로울 수 있으므로, <b>처음부터 적절한 이름을 지정하세요.</b> 중요한 이미지는 <b>본인 컴퓨터에도 함께 저장해 두는 것</b>이 가장 안전합니다.
</quote>

### 이름 지정 및 에셋 등록하기

위에 표시된 <b>Add asset</b>을 클릭하면 아래와 같은 <b>New Asset</b> 창이 열립니다. 이미지 생성기에서 만든 이미지도 이 방법으로 등록합니다.

XCONDA의 New Asset 창 예시 (화면의 이름과 메모는 예시입니다)

<image source="notion-file-block://4252ebc0-17ad-814e-ae9d-c254520a196f/0a0a776a-f49a-4d6d-bff2-759d67029a63?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=0a0a776a-f49a-4d6d-bff2-759d67029a63.png">
XCONDA의 New Asset 창 예시 (화면의 이름과 메모는 예시입니다)
</image>

1. <b>name</b>을 입력합니다. 아래 규칙을 따르세요.
2. <b>note</b>에는 특징적인 부분을 간단히 적습니다.
3. 이미지 또는 비디오 <b>file</b>을 선택합니다.
4. <b>Create</b>를 클릭하여 등록을 마칩니다.

<quote>
💡 <b>왜 이름을 붙여야 하고, 어떻게 이름을 붙여야 할까요?</b>

<b>왜일까요?</b> Library에는 폴더, 태그, 검색창이 없기 때문에 <b>이름으로 항목을 찾아야 합니다</b>. 에셋이 수십 개로 늘어나면 이름 없이는 어떤 것이 무엇인지 알 수 없게 됩니다.

<b>어떻게 할까요?</b> 유형을 맨 앞에 넣으세요: <code>char_</code> 캐릭터, <code>bg_</code> 배경, <code>prop_</code> 소품, <code>audio_</code> 사운드

예: <code>char_minsu_front</code>, <code>bg_convenience_wide</code>

note (description) 필드는 최대 500자까지 입력할 수 있습니다. <b>절대 바뀌면 안 되는 조건들</b>을 적어주세요. 예: 짧은 검은 머리, 둥근 안경, 파란색 재킷
</quote>

## <b>Xconda에서 프롬프트로 영상 생성하기</b>

### <b>AI 영상 프롬프트 작성법: AI에게 내리는 "주문서"</b>

[프롬프트](https://www.xconda.ai/hub/post/ai-prompt-editor/)는 <b>AI에게 전달하고 싶은 내용을 주문서 형태로 적어둔 것</b>입니다. 식당에서 <b>"맛있는 것 좀 주세요"</b>라고 하면 무엇이 나올지 알 수 없습니다. <b>"김치찌개 하나 덜 맵게 해주세요"</b>처럼 구체적으로 말해야 하죠. AI도 마찬가지입니다.

모호하게 주문하면 매번 다른 인물이 나오고, 구체적으로 주문하면 비슷한 인물이 나옵니다

<image source="notion-file-block://4252ebc0-17ad-8171-a3b3-e464aaef35ef/42dc164a-56e7-4118-8dd5-0875f3a16128?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=42dc164a-56e7-4118-8dd5-0875f3a16128.png">
모호하게 주문하면 매번 다른 인물이 나오고, 구체적으로 주문하면 비슷한 인물이 나옵니다
</image>

<quote>
💡 <b>왜 자세하게 적어야 할까요?</b>

AI는 뉘앙스나 행간을 읽지 못하므로, <b>적지 않은 내용은 모두 AI가 스스로 결정합니다</b>. "남자가 걷는다"라고만 적으면 AI가 나이, 옷차림, 장소, 날씨를 마음대로 정해버립니다. 다시 생성할 때마다 완전히 다른 영상이 나오는 이유가 바로 이 때문입니다.
</quote>

<quote>
✅ <b>전문가들의 작성 방식</b>

전문가들은 <b>직접 결정하고 싶은 모든 것을 적어서</b> AI가 제멋대로 추측할 여지를 줄입니다.
</quote>

### 프롬프트에는 어떤 내용이 들어갈까요?

| 작성할 내용 | 작성 방법 | 이유 |
| --- | --- | --- |
| 누구인지 | 나이, 외모, 옷차림 | 그렇지 않으면 AI가 아무나 골라버립니다 |
| 어디인지 | 장소, 낮인지 밤인지, 날씨 | 색감과 분위기가 달라집니다 |
| 무엇을 하는지 | 동작, 순서대로 | 동작이 뒤엉키지 않도록 방지합니다 |
| 어떻게 촬영하는지 | 멀리서 혹은 가까이서, 카메라 이동 여부 | 같은 장면이라도 느낌이 완전히 달라집니다 |
| 분위기 | 따뜻하고 밝게, 어둡고 긴장감 넘치게 | 조명과 색감을 결정짓습니다 |

<quote>
📝 <b>프롬프트 예시 (설명을 돕기 위해 구성한 가상의 예)</b>

비 내리는 밤, 편의점 밖. 30대 남성(검은 머리, 회색 코트)이 우산 없이 서 있다. 카메라는 그의 얼굴로 천천히 다가간다. 차갑고 쓸쓸한 분위기.
</quote>

<quote>
📌 <b>XCONDA에서는</b>

프롬프트 입력창은 <b>최대 30,000자</b>까지 입력할 수 있습니다. 참조 이미지는 <b>"@image 번호"</b>로 지정합니다. 또한 <b>절대 바뀌면 안 되는 조건들을 프롬프트 자체에 적어두는 것</b>도 좋습니다. 해당 화면은 아래와 같습니다.
</quote>

### <b>Video Generator와 모드 (Seedance 2.5)</b>

상단 메뉴에서 <b>Video</b>를 클릭하고 <b>Seedance 2.5</b> 모델을 선택하면 <b>Video Generator</b>가 열립니다. 가장 먼저 <b>어떻게 제작할지</b> 선택하는 <b>Mode</b> 필드가 나타납니다. (위의 5가지 방식을 참고하세요.)

모델, Mode 선택기, 4가지 Mode에 번호가 매겨진 Video Generator의 Mode 선택 화면

<image source="notion-file-block://4252ebc0-17ad-817e-8178-d03313b4b49f/df81d08c-047b-413d-bdd9-3ffc72f3e1df?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=df81d08c-047b-413d-bdd9-3ffc72f3e1df.png">
모델, Mode 선택기, 4가지 Mode에 번호가 매겨진 Video Generator의 Mode 선택 화면
</image>

1. AI 모델 선택 (Seedance 2.5)
2. 제작 방식 선택 (Mode)
3. 4가지 모드가 표시됨

| Mode | 알기 쉬운 설명 |
| --- | --- |
| Ref-to-video | 이미지와 영상을 레퍼런스로 활용하여 <b>새로운 장면</b> 만들기 (기본값) |
| Video edit | 기존 영상을 <b>수정</b>하기 |
| Video extend | 기존 영상을 <b>이어서</b> 더 길게 만들기 |
| First/last frame | <b>시작 프레임과 종료 프레임</b>을 설정하고 그 사이를 AI가 채우기 |

<quote>
📌 <b>Seedance 2.5란 무엇인가요?</b>

<b>모델</b>은 영상을 그려내는 AI의 한 종류입니다. XCONDA는 Seedance 2.5 외에도 Seedance 2.0, Google Veo 3.1, Kling 3.0 등의 모델을 제공합니다. 본 가이드는 <b>Seedance 2.5</b> 화면을 기준으로 작성되었습니다. 한 번에 <b>최대 1080p 화질로 최대 30초</b>까지 생성할 수 있으며 사운드와 시작/종료 프레임을 지원합니다.
</quote>

<quote>
💡 <b>왜 모드를 선택해야 할까요?</b>

무엇을 만들고자 하는지에 따라 동일한 도구도 다르게 사용됩니다. 첫 영상이라면 기본값인 <b>Ref-to-video</b>만으로도 충분합니다.
</quote>

### 등록한 에셋 불러오기

<b>Input Assets</b> 옆의 <b>Manage</b>를 클릭하면 오른쪽에 패널이 열립니다. 이번 장면에 등장하는 카드를 체크한 뒤 <b>Use Selected Assets</b>를 클릭하여 Video Generator로 불러오세요.

Reference 탭, Asset Library 탭, 카드 체크박스, Use Selected Assets 버튼에 번호가 매겨진 Manage 패널

<image source="notion-file-block://4252ebc0-17ad-81f1-ace2-c6ac3e4e86a6/659c630d-d1bb-42b3-a780-0a397d053d7d?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=659c630d-d1bb-42b3-a780-0a397d053d7d.png">
Reference 탭, Asset Library 탭, 카드 체크박스, Use Selected Assets 버튼에 번호가 매겨진 Manage 패널
</image>

1. <b>Reference</b> 탭: 이번 한 번만 사용하는 자료입니다.
2. <b>Asset Library</b> 탭: 미리 등록해 둔 에셋입니다.
3. 이번 장면에 등장하는 카드만 체크하세요.
4. <b>Use Selected Assets</b>를 클릭하여 불러오세요.

<quote>
💡 <b>왜 번호가 붙나요?</b>

불러온 이미지에는 <b>자동으로 번호가 매겨집니다.</b> 최대 30장까지 불러올 수 있습니다. 프롬프트에서 <b>"@image 1 is the lead"</b>처럼 번호로 지정해 주면, AI가 어떤 사진이 누구인지 알아봅니다. 번호가 헷갈리지 않도록 이번 장면에 등장하는 이미지만 선택하세요.
</quote>

### <b>영상 해상도란 무엇인가요</b>

화면은 <b>아주 작은 점(픽셀)</b>들로 가득 차 있습니다. 점이 많을수록 화면이 더 선명해집니다. 해상도는 <b>얼마나 선명한지를 나타내는 숫자</b>입니다. <b>480p, 720p, 1080p</b>와 같이 표기되며, 숫자가 클수록 더 선명합니다.

더 적은 점 (480p와 같은 저화질)

<image source="notion-file-block://4252ebc0-17ad-81e8-b2ca-d56d5ace59d7/1822ce7f-7951-4257-8ed0-bac642356437?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=1822ce7f-7951-4257-8ed0-bac642356437.png">
더 적은 점 (480p와 같은 저화질)
</image>

더 많은 점 (1080p와 같은 고화질)

<image source="notion-file-block://4252ebc0-17ad-81b2-bf8f-c948a34fd375/adbc5160-9741-45cf-9490-38a866485587?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=adbc5160-9741-45cf-9490-38a866485587.png">
더 많은 점 (1080p와 같은 고화질)
</image>

이해를 돕기 위한 예시 그림입니다. 실제 영상 화질과는 차이가 있습니다.

<quote>
💡 <b>왜 숫자를 선택할까요?</b>

더 선명한 영상일수록 컴퓨터가 더 많은 작업을 해야 하므로 <b>더 많은 크레딧이 드는 경우가 많습니다.</b> 낮은 화질은 덜 선명하지만 <b>더 적은 크레딧</b>으로 제작할 수 있습니다.
</quote>

<quote>
✅ <b>전문가들의 작업 방식</b>

먼저 <b>저화질로 시작</b>하여 구도와 움직임이 맞는지 확인한 다음, 마음에 들면 고화질로 제작합니다.
</quote>

### <b>AI 영상 크레딧과 Draft 모드: 크레딧 절약 방법</b>

<b>크레딧</b>이란 무엇일까요? 교통카드에 미리 돈을 충전해 두고 탈 때마다 차감되는 것과 같다고 보시면 됩니다. <b>크레딧도 똑같이 작동합니다.</b> XCONDA에서 영상을 제작할 때 사용하는 <b>선불 잔액</b>입니다. 영상을 그리는 컴퓨터 작업에 사용되므로, 생성할 때마다 조금씩 차감됩니다.

에셋을 <b>선택하고 불러오는 데</b>는 크레딧이 들지 않습니다. 크레딧은 <b>이미지나 영상 생성을 시작하기 위해 Generate를 클릭할 때</b> 차감됩니다. 이 가이드의 스크린샷에서는 이미지 한 장에 48 크레딧, 영상 하나에 410 크레딧으로 표시되어 있습니다. 설정에 따라 달라지며, 가격은 변경될 수 있습니다.

<b>Draft 모드</b>는 그림 대회에 나가기 전에 <b>연습장에 스케치</b>해보는 것과 같은 <b>연습용 초안</b>입니다. 이 모드를 켜면 먼저 <b>낮은 480p 화질</b>로 영상을 만듭니다.

3단계: Draft로 초안 제작, 구도와 움직임 확인, 마음에 들면 1080p 요청

<image source="notion-file-block://4252ebc0-17ad-81fa-9767-e9e1e5e1d3c8/06295d8b-76af-4e10-842b-70e38ca9bfe7?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=06295d8b-76af-4e10-842b-70e38ca9bfe7.png">
3단계: Draft로 초안 제작, 구도와 움직임 확인, 마음에 들면 1080p 요청
</image>

<quote>
💡 <b>왜 초안을 먼저 만드나요?</b>

곧바로 선명한 고화질 영상을 만들었다가 마음에 들지 않으면 <b>많은 비용을 쓰고 버리게 됩니다</b>. 초안으로 먼저 확인하면 <b>더 적은 크레딧으로 실수를 잡아내고</b>, 마음에 드는 것만 최종 버전으로 제작할 수 있습니다. XCONDA에서는 초안 결과 카드에서 바로 1080p 최종본을 요청할 수 있습니다.
</quote>

### Draft를 켜고 영상 형태 설정하기

<b>Options</b> 탭에서 영상 형태를 설정합니다. 프롬프트 창에 원하는 내용을 작성하고 <b>@image 번호</b>로 참조 이미지를 지정하세요.

<p>
Draft를 끄면 화질을 선택할 수 있습니다 
</p>

<image source="notion-file-block://4252ebc0-17ad-81c1-95aa-c0e84018ac36/e14e06dc-4b3a-4d52-8120-5bdecb47fa60?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=e14e06dc-4b3a-4d52-8120-5bdecb47fa60.png">
Draft를 끄면 화질을 선택할 수 있습니다
</image>

Draft를 켜면 480p로 고정됩니다

<image source="notion-file-block://4252ebc0-17ad-81ad-bbe7-e1c7ffbc5716/7c271fa4-e2a4-4ab1-b397-7c03382a3277?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=7c271fa4-e2a4-4ab1-b397-7c03382a3277.png">
Draft를 켜면 480p로 고정됩니다
</image>

1. <b>Draft</b>: 초안 모드를 켜고 끕니다.
2. <b>Ratio (화면 비율)</b>: 16:9는 가로형(YouTube, TV), 9:16은 세로형(Shorts, Reels), 1:1은 정사각형입니다.
3. <b>Resolution</b>: Draft를 켜면 480p만 사용할 수 있습니다.
4. <b>Duration (길이)</b>: 4초에서 30초까지 설정합니다.

<quote>
💡 <b>왜 Draft를 먼저 켜나요?</b>

위에서 설명했듯이, 먼저 <b>더 적은 크레딧으로 구도와 움직임을 확인</b>할 수 있기 때문입니다.
</quote>

### Generate를 클릭하고 결과 확인하기

하단의 노란색 <b>Generate</b> 버튼을 클릭하면 <b>"Generate this video?"</b>라는 확인 창이 나타납니다. <b>OK</b>를 클릭하여 시작하세요.

① 노란색 Generate 버튼

<image source="notion-file-block://4252ebc0-17ad-81f6-a66a-cbe7d9a54ff2/2381f823-7652-4388-b299-50b54a4651ae?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=2381f823-7652-4388-b299-50b54a4651ae.png">
① 노란색 Generate 버튼
</image>

② 확인 창의 OK

<image source="notion-file-block://4252ebc0-17ad-8148-8f01-c4b6e51b9146/b52c0f14-b247-4b56-99df-aaaefc077df9?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=b52c0f14-b247-4b56-99df-aaaefc077df9.png">
② 확인 창의 OK
</image>

완성된 영상은 Library의 <b>Generations</b> 탭에 <b>날짜별로 정리</b>되며, 다운로드 아이콘을 통해 컴퓨터에 저장할 수 있습니다.

Library의 Generations 탭: 날짜별로 그룹화된 영상, DRAFT 480p 라벨 및 번호가 매겨진 다운로드 아이콘

<image source="notion-file-block://4252ebc0-17ad-8129-a5a6-e9ebecc4e02a/8bb845fb-65d8-4288-a9e4-b8e9cccd30d7?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=8bb845fb-65d8-4288-a9e4-b8e9cccd30d7.png">
Library의 Generations 탭, 날짜별로 그룹화된 비디오, DRAFT 480p 라벨 및 번호가 매겨진 다운로드 아이콘
</image>

1. <b>Generations</b> 탭: 제작한 비디오가 모이는 곳입니다.
2. <b>DRAFT · 480p</b> 라벨: 초안으로 제작된 비디오입니다.
3. <b>Download</b> 아이콘: 컴퓨터에 저장합니다.

<quote>
💡 <b>왜 바로 확인해야 할까요?</b>

에셋과 장면이 <b>의도한 대로 나왔는지</b> 바로 확인하고, 무언가 잘못되었다면 프롬프트를 수정하여 다시 시도할 수 있습니다. <b>만들고, 확인하고, 수정하기</b>를 반복하는 것, 이것이 바로 AI 비디오 제작입니다.
</quote>

## 에셋으로 비디오를 만드는 전체 흐름

하나의 레퍼런스 이미지를 1, 2, 3컷에 동일하게 전달하면 같은 인물이 나옵니다

<image source="notion-file-block://4252ebc0-17ad-81d1-87b3-f6f16730733e/9d40fae1-e3aa-47db-b994-3624595d3f4e?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=9d40fae1-e3aa-47db-b994-3624595d3f4e.png">
하나의 레퍼런스 이미지를 1, 2, 3컷에 동일하게 전달하면 같은 인물이 나옵니다
</image>

1. <b>image generator</b>에서 캐릭터와 배경 이미지를 만듭니다. (3단계)
2. 마음에 드는 것을 골라 <b>다운로드합니다.</b>
3. Library의 <b>Add asset</b>을 사용하여 이름을 지정해 등록합니다.
4. <b>video generator</b>를 엽니다. (Video → Seedance 2.5)
5. <b>Manage → Asset Library</b>에서 이번 컷에 들어갈 에셋만 체크하고 <b>Use selected assets</b>를 클릭합니다.
6. <b>@image 번호</b>로 이미지를 호출하며 프롬프트에 장면을 작성합니다.
7. <b>Draft</b>로 확인한 다음, <b>Generate</b>를 클릭합니다. (4단계)

<quote>
💡 <b>왜 이렇게 돌아가는 방식을 쓸까요?</b>

비디오 AI에 텍스트만 주면 매 컷마다 다른 사람을 그립니다. 그래서 먼저 <b>레퍼런스 이미지를 만들어 고정하고</b>(1~3단계), 비디오를 만들 때마다 <b>동일한 이미지를 전달</b>합니다(4~7단계). 단 하나의 레퍼런스 이미지만 있으면 모든 컷에서 동일한 얼굴을 얻을 수 있습니다. 일관성을 유지하는 가장 쉬운 방법입니다.
</quote>

<quote>
✅ <b>전문가들의 작업 방식</b>

많은 이들이 <b>캐릭터당 단 하나의 이미지만 사용하는 것</b>이 더 안정적이라고 느낍니다. 번호가 헷갈리지 않도록 이번 컷에 등장하는 에셋만 선택합니다.
</quote>

## 예시 따라하기: 민수와 우산

지금까지의 모든 내용을 하나의 짧은 이야기에 적용해 봅시다. <b>설명을 돕기 위해 만든 예시</b>입니다.

1. <b>시나리오</b> 비 오는 밤. 민수가 우산 없이 편의점 밖에 서 있습니다. 한 낯선 사람이 우산을 건네고, 민수는 놀란 표정으로 우산을 받습니다.
2. <b>컷 나누기</b> 1컷 (WS) 편의점 밖 민수, 전체 뷰 / 2컷 (MS) 우산을 건네는 여성 / 3컷 (CU) 민수의 놀란 얼굴
3. <b>에셋 만들기</b> image generator에서 이미지를 만들고 이름을 붙여 Library에 등록합니다. / <code>char_minsu_front</code> (민수, 정면) · <code>bg_convenience_wide</code> (편의점 앞, 전체 뷰)
4. <b>비디오 만들기 (1컷)</b> Manage에서 해당 두 에셋을 불러오면 @image 1과 @image 2가 됩니다. Draft로 확인한 후 Generate를 클릭합니다.

<quote>
📝 <b>1컷 프롬프트 예시</b>

@image 1은 주인공 민수이고, @image 2는 편의점 배경입니다. 비 오는 밤: 우산 없이 서 있는 민수가 멀리서 전체적으로 보입니다. 카메라는 천천히 다가갑니다. 차갑고 쓸쓸한 분위기.
</quote>

<quote>
💡 <b>2컷과 3컷은 어떻게 하나요?</b>

동일한 에셋을 불러와 같은 방식으로 2컷과 3컷을 만듭니다. 모든 컷에 동일한 레퍼런스 이미지가 전달되기 때문에, <b>동일한 편의점에 있는 동일한 민수</b>에 더 가까워집니다.
</quote>

## 실패하는 것은 당연합니다

<quote>
💡 <b>왜 실패할까요?</b>

AI는 정해진 정답을 꺼내는 것이 아니라, <b>그럴듯해 보이는 새로운 것을 그립니다.</b> 주사위를 던지는 것처럼, 같은 요청에도 약간씩 다른 결과가 나옵니다. 따라서 첫 번째 시도에서 만점을 받지 못하는 것은 이상한 일이 아니며, <b>당연한 일</b>입니다. 전문가들도 여러 번 생성하여 <b>가장 좋은 것</b>을 사용합니다.
</quote>

### 흔한 실패 사례

- 컷마다 얼굴이나 옷이 바뀜
- 배경이나 방의 모습이 달라 보임
- 캐릭터가 설명한 행동을 하지 않거나 엉뚱한 행동을 함
- 손이나 몸의 형태가 어색해 보임

### 전문가들은 체크리스트를 사용합니다

전문가들은 생성 전과 후에 확인해야 할 사항을 목록으로 만들어 항목별로 하나씩 살펴봅니다.

- <b>생성 전</b> 레퍼런스 이미지를 추가했는가?
- <b>생성 전</b> 바뀌지 말아야 할 사항을 적었는가?
- <b>생성 후</b> 얼굴과 옷이 이전 컷과 동일한가?
- <b>생성 후</b> 배경과 동작이 계획대로 되었는가?

<quote>
💡 <b>왜 체크리스트를 사용할까요?</b>

<b>같은 실수를 반복하지 않기 위해서입니다.</b> 조종사가 이륙 전에 체크리스트를 실행하는 것과 같습니다. 실수를 줄이면 크레딧과 시간을 절약할 수 있습니다.
</quote>

## 용어 사전

생소한 용어는 여기에서 찾아보세요.

| 용어 | 의미 |
| --- | --- |
| 비디오 | 사진을 매우 빠르게 넘겨 보여주는 것 (보통 1초에 약 24~30장) |
| AI (인공지능) | 수많은 이미지를 학습하여 새로운 이미지를 그리는 똑똑한 프로그램. 행간을 읽지 못하며 사용자가 말한 내용만 이해합니다. |
| 시나리오 | 글로 적은 이야기; 비디오의 청사진. |
| 컷 / 씬 | 컷은 한 번에 촬영된 짧은 조각이며, 씬은 컷들의 묶음입니다. 컷이 짧을수록 잘못된 부분만 다시 만들 수 있습니다. |
| 스토리보드 | 장면을 칸별로 배치한 청사진. 비디오를 만들기 전에 흐름을 확인하세요. |
| FlexBoard | 이야기를 컷으로 나누고 그림 스토리보드를 만들어 주는 도구. 컷 나누기가 어려울 때 사용하세요. |
| 프롬프트 | AI에게 내리는 명령. AI가 마음대로 결정하지 않도록 구체적으로 작성하세요. |
| 레퍼런스 이미지 | "이렇게 그려줘"라고 보여주는 이미지. 기준 역할을 하는 레퍼런스 이미지와 같습니다. |
| 이미지 생성기 | 텍스트를 바탕으로 한 장의 이미지를 만들어 주는 도구. 비디오 제작 전에 레퍼런스 이미지(에셋)를 만들 때 사용하세요. |
| 에셋 | XCONDA에 이름과 함께 등록된 레퍼런스 이미지 (비디오와 오디오도 포함). 한 번 등록해 두고 재사용하세요. |
| 일관성 | 컷이 바뀌어도 얼굴, 옷, 방의 모습을 그대로 유지하는 것. 일관성이 없으면 이야기가 이어지지 않습니다. |
| 캐릭터 시트 | 정면, 후면, 얼굴 등 여러 각도에서 한 인물을 보여주는 한 장의 이미지. 일관성을 지키기 위한 기준입니다. |
| 해상도 | 화면이 얼마나 선명한지를 나타내는 수치 (480p, 720p, 1080p). 해상도가 높을수록 더 선명하며 크레딧이 더 많이 드는 편입니다. |
| Draft | 480p로 먼저 만들어 보는 연습용 초안. 더 적은 크레딧으로 확인해 보세요. |
| 크레딧 | 이미지나 비디오를 만들 때 차감되는 선불 잔액. |
| Generate | 생성을 시작하는 노란색 버튼. 클릭하면 크레딧이 차감됩니다. |
| T2V / I2V | 텍스트만으로 만들기 (Text to Video) / 한 장의 이미지를 첫 프레임 삼아 생동감 있게 만들기 (Image to Video). |
| Ref-to-video | 캐릭터, 배경, 소품의 여러 레퍼런스 이미지를 바탕으로 비디오를 만드는 방식. 본 가이드의 기본 방식입니다. |
| Previs | 본격적인 촬영 전에 장면을 대략적으로 미리 확인해 보는 프리뷰. |
| 블록아웃 / 블로킹 | 블록아웃은 회색 공간과 색상 마네킹으로 구성된 3D 씬을 의미하며, 블로킹은 캐릭터가 서 있는 위치와 움직임을 정하는 작업입니다. |
| Seedance 2.5 | XCONDA에서 선택할 수 있는 비디오 AI 모델 중 하나. 1080p 해상도로 최대 30초까지 지원합니다. |
| Library | 등록한 에셋(Uploads)과 결과물(Generations)이 보관되는 곳. |

위 용어들을 한 페이지로 정리한 요약본입니다. 참고용으로 저장해 두세요.

<image source="notion-file-block://4252ebc0-17ad-8199-afeb-c8a47515cc76/78aa7bb1-8aba-4262-a6d2-2e8694b0d7a8?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=78aa7bb1-8aba-4262-a6d2-2e8694b0d7a8.png">
위 용어들을 한 페이지로 정리한 요약본입니다. 참고용으로 저장해 두세요.
</image>

### 요약하자면

- AI는 <b>행간을 읽지 못하므로</b>, 적어주지 않은 내용은 마음대로 결정해 버립니다. 그렇기 때문에 프롬프트를 상세하게 작성하고 이미지를 전달해야 합니다.
- 순서는 <b>시나리오 → 컷 나누기 → 에셋 만들기 → 비디오 만들기</b>입니다. 생성 버튼을 누르기 전에 수정하는 것이 비용이 가장 적게 듭니다.
- <b>레퍼런스 이미지(에셋)</b>를 한 번 만들어 모든 컷에 넘겨주면 동일한 얼굴을 유지하기가 훨씬 쉬워집니다.
- 먼저 <b>Draft</b>로 확인하세요. 실패하는 것은 정상이니 체크리스트를 확인하며 다시 시도해 보세요.

이제 막 시작하셨다면 XCONDA FlexBoard의 <b>Try a sample project</b>로 빠르게 연습해 보세요.<br /><br />시작할 준비가 되셨나요?[ Xconda에서 FlexBoard 열기](https://www.xconda.ai/hub/guide/flexboard-storyboard-guide/)를 통해 샘플 프로젝트로 시작하거나,[ Xconda Hub에서 더 많은 가이드 살펴보기](https://www.xconda.ai/hub/)를 이용해 보세요.

## <b>자주 묻는 질문</b>

### <b>초보자는 AI 비디오를 어떻게 만드나요?</b>

이야기를 작성하고, 이를 짧은 컷으로 나눈 뒤, 캐릭터와 배경의 레퍼런스 이미지를 만들고, 비디오 생성기에서 각 컷을 생성하면 됩니다. Xconda의 FlexBoard를 활용하면 이야기를 컷으로 나누고 그림 스토리보드를 제작하는 데 도움을 받을 수 있습니다.

### <b>AI 비디오에서 레퍼런스 이미지란 무엇인가요?</b>

레퍼런스 이미지는 AI에게 "이렇게 그려줘"라고 보여주는 이미지입니다. 컷이 바뀌어도 캐릭터, 옷, 장소의 모습을 똑같이 유지하는 데 도움을 줍니다. Xconda에서는 Library에 이름을 지정해 등록한 이미지를 에셋이라고 부릅니다.

### <b>모든 AI 비디오 컷에서 동일한 캐릭터를 유지하려면 어떻게 해야 하나요?</b>

모든 컷에 동일한 레퍼런스 이미지를 사용하세요. 캐릭터 시트(정면, 후면, 얼굴이 담긴 한 인물의 이미지)와 헤어스타일, 옷 색상 등 바뀌면 안 되는 요소들을 글로 정리한 목록을 함께 활용해도 좋습니다.

### <b>Xconda의 FlexBoard란 무엇인가요?</b>

FlexBoard는 이야기를 컷으로 나누고, 각 컷에 샷 크기(CU, MS, WS, FS)를 표시하며, 그림 스토리보드를 만들어 주는 Xconda의 도구입니다.

### <b>Xconda의 크레딧이란 무엇이며, 어떻게 아낄 수 있나요?</b>

크레딧은 이미지나 비디오를 생성할 때 사용되는 선불 잔액입니다. 에셋을 선택하는 데는 비용이 들지 않습니다. Generate를 클릭할 때 크레딧이 차감됩니다. Draft 모드는 480p 저화질 프리뷰를 먼저 만들어 주므로, 최종 버전을 만들기 전에 결과를 확인할 수 있습니다.

### <b>Draft 모드란 무엇인가요?</b>

Draft 모드는 비디오를 480p 버전으로 빠르게 제작하여, 더 적은 크레딧으로 구도와 움직임을 확인할 수 있게 해 주는 기능입니다. 마음에 든다면 초안 결과 카드에서 1080p 최종 버전을 요청할 수 있습니다.

### <b>AI 비디오가 매번 다르게 나오는 이유는 무엇인가요?</b>

AI는 매번 새로운 이미지를 그리기 때문에, 동일한 요청을 하더라도 결과가 조금씩 달라집니다. 레퍼런스 이미지를 사용하고, 상세한 프롬프트를 작성하며, 여러 번 생성해 본 뒤 가장 마음에 드는 것을 선택하는 것이 모두 도움이 됩니다.

<b>작성자:</b> 황보민혁 PD

<b>문의:</b> [leoxflux@gmail.com](mailto:leoxflux@gmail.com)

Cubeberry · XCONDA. 이 가이드의 스토리와 이미지 예시는 이해를 돕기 위해 제작되었으며, 화면에 표시되는 크레딧 수량과 가격은 설정에 따라 달라지거나 변경될 수 있습니다.`,title_ko:`AI 영상 초보자 가이드: 스크립트부터 영상까지 XCONDA로 AI 영상 만드는 법`,translatedAt:`2026-12-15`},{id:`mhw-article-2`,title:`AI Video Production Workflow: From Scenario to Finished Video in 7 Steps`,notionUrl:`https://app.notion.com/p/4252ebc017ad8114a09bfb943b5f2681?pvs=204`,pageLastEditedAt:`2026-12-15T16:47:13.302Z`,body:`<image source="notion-file-block://4252ebc0-17ad-81cb-9ded-f27c7d08c048/1ef4cf7c-5019-4847-af77-07b0e9174243?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=xconda_map_without_06_07.png" />

<b>AI Video Production Course EP.00: The Big Picture</b> · New here? Start with this one

Hello, this is Xconda. Cubeberry's AI videos start from a scenario, are made on Xconda, get sound with Suno, and are finished in Premiere Pro. This article shows that whole process as a single map with step-by-step explanations. Detailed methods for each step continue in the series installments below.

<callout icon="📌" color="blue_bg">
<b>Key takeaway</b> The AI video production workflow has 7 steps: scenario, reference images, written storyboard, storyboard and blocking, video generation, sound, and edit. This guide shows what goes in, what comes out, and what to check at each step.
</callout>

<b>Who it's for</b>: [<b>People making AI video</b>](https://www.xconda.ai/hub/post/ai-video-beginner-guide/) for the first time, people who've used the tools but struggled with cuts not connecting, and teams that need to share a production order

## <b>What are the 7 steps of AI video production? The workflow at a glance</b>

<b>Scenario → References → Written storyboard → Storyboard & blocking → Video generation → Sound → Edit & finish</b>

| Phase | Step | What you do | Tools |
| --- | --- | --- | --- |
| Prep | 01 Scenario | Lock the scenario that everything starts from | Scenario, script |
| Prep | 02 Secure reference images | Create reference images for characters and spaces (character sheets, background sheets) | Claude, Flexboard skill, GPT Image, Xconda Turn |
| Prep | 03 Written storyboard & Flexboard prompt | Lay out each cut in text first | Claude, Flexboard skill |
| Prep | 04 Storyboard & blocking video | Check key images per cut and set character movement as video | Xconda FLEXBOARD, Xconda Blocking Board |
| Video | 05 Seedance prompt & video generation | Feed in all earlier outputs and generate the video | Claude, Seedance prompt skill, prompt editor, Xconda |
| Post | 06 Sound | Create the sound for the video | Suno |
| Post | 07 Combine video & sound | Combine video and sound to finish | Premiere Pro |

On the map, 04 Storyboard & blocking is outlined in yellow, because it's the link between prep and video. The outputs of earlier steps converge here, and the key images you lock here become the standard for the 05 prompt. If you don't like the result in 05, a loop forms where you fix the problem and regenerate.

## Why prepare four steps before generating video?

If you feed video AI only text, you get a different face, different clothes and different composition every time. Join the cuts together and it looks like a different actor played each one. The prep steps lock down that variation before you make any video.

The easiest analogy comes from our CEO's years directing dramas at KBS. On set, before rolling the camera, you cast the actors, build the set, and use a storyboard to work out the order and composition of cuts. Fixing things on paper costs almost nothing, but fixing them after shooting means reshooting. AI video costs credits every time you run it, too. Checking a video with the wrong composition and running it again from scratch is like reshooting the whole thing.

The key here is how text and images split the work. Each handles what the other can't.

| What text is responsible for | What images are responsible for |
| --- | --- |
| Cut order, composition, blocking, action, timing | Faces, costumes, textures, period accuracy |

No matter how carefully you describe a face or outfit in text, it doesn't come across as accurately as an image; and conversely, cut order and timing are hard to convey with images. So characters and spaces go to images, and flow and movement go to text.

<callout icon="🔎" color="gray_bg">
Why cuts jump is covered in more detail in "The '[<b>9-Cut Curse' of AI Video</b>](https://www.xconda.ai/hub/post/ai-video-9-cut-curse-fix/): Are You OK with 20 Minutes of Fixing per Cut?", and practical fixes in "The 9-Cut Curse and How to Reduce It with Xconda: 5 Steps to Keep Cuts from Jumping."
</callout>

## <b>The 7 steps of AI video production in detail</b>

Each step is organized as <b>Input → Output → Check before moving on</b>. "Check before moving on" is a checklist item to review yourself before going to the next step.

### 01. Write the scenario

- <b>Input</b>: Idea, concept proposal
- <b>Output</b>: Locked scenario
- <b>Check before moving on</b>: Are the characters and locations decided?

Everything starts here. If characters and locations aren't decided, you can't create references in the next step. Instead of just naming an emotion like "sad," write it as a visible action, like "hides a shard of broken pottery behind her back," which makes it easier to split into cuts later.

<image source="notion-file-block://4252ebc0-17ad-817c-9e47-f926799bf79e/04218fad-14d3-45a6-88a8-ae4dc7b711b7?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=flex_05.png">
In the scenario, write who does what, where, and choose a genre and mood (FLEXBOARD input screen)
</image>

### 02. <b>Secure reference images for consistent characters and spaces</b>

- <b>Tools</b>: Claude, Xconda Flexboard skill, GPT Image, Xconda Turn
- <b>Input</b>: Scenario
- <b>Output</b>: Face images per character (character sheets), location images (background sheets), and if needed, cut images made with Turn
- <b>Check before moving on</b>: Does each character have a face image? Is there a location image? Were hard-to-achieve cuts made with Turn?

If you already have references, just add them along with the scenario. If not, the Flexboard skill reads the scenario and writes prompts to create character and background sheets. Copy those prompts, create the images in GPT Image, and feed the images back in.

<callout icon="🎥" color="green_bg">
<b>Using Xconda Turn: two things you can make with a 360-degree virtual set</b><br />Turn is a tool that creates a virtual set you can rotate 360 degrees from a single photo or a text description. Because you build one space first and choose angles by turning the camera inside it, the positions of doors, windows and props stay the same when the cut changes.<br /><br /><b>Method A. Make background sheets</b><br />1. Put one side of the background sheet (the front image) into Turn.<br />2. Create the left, right and back sides based on that side.<br />3. Bundle the four sides as a background reference. This goes into 05 video generation as the background reference.<br /><br /><b>Method B. Make storyboard cut images</b><br />1. Create a 360-degree virtual set.<br />2. Place characters and props in the set.<br />3. Rotate to the angle you want and pull a cut image. This goes straight into 04 storyboard as a cut image.
</callout>

Why do it this way? If you generate the background separately for each cut, the arrangement of windows, furniture and props changes every cut. It's like a real shoot: build the set first and only move the camera inside it, locking the space and changing only the angle. Method B is especially useful for pulling complex compositions you place by hand, which are hard to get with text alone.

<image source="notion-file-block://4252ebc0-17ad-811a-8489-c18f2407e4c7/0bc35531-7764-4c96-bcad-7b99f45813a5?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=image.png">
Xconda Turn Preview screen
</image>

<image source="notion-file-block://4252ebc0-17ad-81a7-bdd3-c3236a02e20f/df16d5fa-4d7d-47bf-b9af-568c1ad86e1d?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=image.png">
Choose the angle you want in the 360-degree set and save it as a cut image (Turn)
</image>

<callout icon="⚠️" color="yellow_bg">
<b>Common mistake</b> Adding several face images of the same character at once blends and smears the face. The rule is one face image per character.
</callout>

### 03. Written storyboard and Flexboard prompt

- <b>Tools</b>: Claude, Xconda Flexboard skill
- <b>Input</b>: Scenario, reference images from 02
- <b>Output</b>: Written storyboard (length, camera, action, dialogue and sound effects per cut), Flexboard prompt
- <b>Check before moving on</b>: Does each cut list a starting action and an ending action?

A written storyboard is a storyboard written out in text first. At this stage you also check whether the cut lengths add up, whether too much action is crammed into one cut, whether cuts jump awkwardly, and whether the number of characters is right. Skill downloads and installation instructions are at the bottom of "The 9-Cut Curse and How to Reduce It with Xconda: 5 Steps to Keep Cuts from Jumping."

<image source="notion-file-block://4252ebc0-17ad-817d-81cc-cfb2143df51b/e3ac7370-221c-4b9f-a81c-e9bb338c7a37?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=flex_09.png">
The screen where the text storyboard for each cut appears before images are made (FLEXBOARD Text Preview)
</image>

### 04. Storyboard and blocking video

- <b>Tools</b>: Xconda FLEXBOARD, Xconda Blocking Board
- <b>Input</b>: Flexboard prompt from 03, cut images made in Turn in 02 (for hard-to-achieve cuts)
- <b>Output</b>: Key images per cut (storyboard images), blocking puppet video
- <b>Check before moving on</b>: Is each key frame composed as intended? Does the blocking in the puppet video match your intent?

FLEXBOARD is a storyboard tool that splits a scenario into cuts, creates an image for each, and lays them out on one screen. You can build up to 36 cuts on one screen, and leave good cuts as they are while fixing only the problem ones. A screen-by-screen walkthrough is in "[<b>7 Steps to Cut-by-Cut Storyboards with FLEXBOARD</b>](https://www.xconda.ai/hub/guide/flexboard-storyboard-guide/) (AI Video Production Course EP.03)."

<image source="notion-file-block://4252ebc0-17ad-819d-aa81-feef50a58c68/530ff496-b095-475b-82c6-3829a2d4ca6c?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=flex_10.png">
Sheet view gathers cut images on one page so you can see at a glance whether the cuts flow naturally
</image>

<columns>
<column>
<image source="notion-file-block://4252ebc0-17ad-811b-bed6-c0c46a1c57d6/7d56a367-8a08-436f-8ad2-bc8ec0ccae78?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=flex_13.png">
Before: POV · Low Angle · Handheld
</image>
</column>
<column>
<image source="notion-file-block://4252ebc0-17ad-8167-9b1f-fce61923cf73/e11c7f02-c85d-4ffd-93c3-5d3f7742586f?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=flex_14.png">
After: Extreme Wide Shot · Dutch Angle · Track Out
</image>
</column>
</columns>

<callout icon="🎬" color="orange_bg">
<b>Xconda Blocking Board: show character movement as video</b><br />Movement like "enters from the left door, walks around the table and stands by the window" can make the model walk in the wrong direction when written only as text. Scenes where several characters move at once go wrong especially easily. Blocking Board creates a video of gray mannequins (puppets) moving through the space, and when you add this video at generation time, Seedance reads the blocking from video rather than text.<br /><br />Reference images handle faces and costumes; the puppet video handles movement paths and timing.
</callout>

Blocking Board is currently available as a free beta (up to the step before video generation). Paste in a scene prompt and click Create to build the 3D space and characters, add a camera with Add camera, and send it to Seedance from the Output tab. For details, see the announcement "Blocking Board Beta Opens for Free: 3D Blocking from a Prompt, Straight to Seedance."

The puppets don't need to look like people. Only position, direction and speed need to be right. Just remember to attach the puppet video when generating in 05.

<image source="notion-file-block://4252ebc0-17ad-81ab-af50-cdc2a346d74c/b088bc45-c238-47b4-8063-d9e26f31c07f?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=step04_blocking.png" />

<callout icon="💰" color="yellow_bg">
<b>Fixing it here is cheapest.</b> If you generate video with the wrong composition, you'll have to regenerate several times at the video stage. Correct it in the storyboard first.
</callout>

### 05. Seedance prompt and video generation

- <b>Tools</b>: Claude, Seedance prompt skill, prompt editor, Xconda
- <b>Input</b>: Flexboard prompt and written storyboard, reference images, storyboard, blocking puppet video from 04, and audio references if needed
- <b>Output</b>: A two-column prompt editor with Korean and English side by side, and the video generated on Xconda
- <b>How to revise</b>: Look at the result and ask for changes in conversation; the editor revises and you regenerate. Repeat this loop until you're happy.

The Seedance prompt skill writes Seedance 2.5 prompts based on your key images. It's organized around a four-director system and a 10-block structure, and you can edit with Korean and English side by side. When you edit in Korean, the English is rewritten to match, so there's no need to edit the English separately. We're preparing this skill for download on the Xconda Hub.

<callout icon="✅" color="orange_bg">
<b>What goes into the Xconda video generation screen: all four are required</b><br /><br />① <b>Reference images</b> (character sheets, background sheets, Turn sheets, props): lock faces, costumes and space.<br />② <b>Storyboard</b> (cut images made in 04): locks composition, blocking and cut order.<br />③ <b>Seedance prompt</b> (finished in the editor): directs movement, timing and camera.<br />④ <b>Blocking puppet video</b> (made in Blocking Board in 04): locks character blocking and movement paths.
</callout>

If any one of the four is missing, the AI fills in that part however it likes. For example, without reference images, even if the prompt says "the woman from @image1," the AI can't tell who that is, so a different face appears in every cut. Without the storyboard, the composition changes every time even with the same prompt; without the puppet video, characters walk in directions that differ from the prompt, or several characters' paths clash.

In the [<b>video generation screen</b>](https://www.xconda.ai/hub/guide/xconda-video-generator-input-guide/), choose the reference mode (Ref-to-video) and type @ in the prompt to specify which reference is what. Choose aspect ratio, resolution, length and High Quality in the Options tab; Seedance 2.5 can make up to 30 seconds at a time.

<image source="notion-file-block://4252ebc0-17ad-81a4-ac58-c758667fdb2d/78716324-6862-48e2-a089-7543eb69fcc9?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=06_seedance_ref_draft.png">
Xconda video generation screen: Seedance 2.5 reference mode
</image>

<image source="notion-file-block://4252ebc0-17ad-8100-8cc6-ccc958b311a9/15ddde12-1526-4b46-b74c-19c2036d8ba5?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=08_seedance_options.png">
Choose aspect ratio, resolution, length and High Quality in the Options tab
</image>

When you're repeating revisions and regenerations, the recently added Draft feature helps. Check results with a 480p draft first, then turn only the drafts you like into a 1080p final. Note that the final is newly generated from the same assets as the draft, so some details may differ, and drafts are valid for only 7 days after creation. For details, see "Seedance 2.5 Adds Draft Mode: Preview in 480p, Finish in 1080p."

<image source="notion-file-block://4252ebc0-17ad-8174-b579-ea288da71fef/89923c2b-8220-486e-803b-e12fdd95d887?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=step05_draft.png" />

### 06. <b>Add sound to your AI video with Suno</b>

- <b>Tools</b>: Suno
- <b>Input</b>: The mood and length of the video finished in 05
- <b>Output</b>: Sound file for the video
- <b>Check before moving on</b>: Does it fit the video's length and mood?

Sound is made after the video is finished, based on its mood and length. Detailed methods for this step continue in the series.

<image source="notion-file-block://4252ebc0-17ad-8179-b101-c6f0c43a1654/26e76eb8-dcbf-4cc4-b709-2206deba8746?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=step06_sound.png" />

### 07. <b>Edit and finish your AI video in Premiere Pro</b>

- <b>Tools</b>: Premiere Pro
- <b>Input</b>: Video clips generated in 05, sound made in 06
- <b>Output</b>: Finished video
- <b>Check before moving on</b>: Cut transitions, volume, subtitles

This is the last step. Before joining the cuts, we recommend keeping the references from 02 and the written storyboard from 03 at hand and scanning once more to make sure costumes, props and backgrounds haven't changed from cut to cut.

<image source="notion-file-block://4252ebc0-17ad-81e2-9826-dae7541c1494/75d3978c-c21a-45c5-8e27-153f1e988637?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=step07_edit.png" />

## One-page summary by step

To check against the map right away, here are inputs, outputs and checks before moving on in one table.

| Step | Input | Output | Check before moving on |
| --- | --- | --- | --- |
| 01 Scenario | Idea, concept proposal | Locked scenario | Are characters and locations decided? |
| 02 References | Scenario | Character sheets, background sheets, Turn cut images | Does each character have a face image? Is there a location image? Were hard cuts made with Turn? |
| 03 Written storyboard | Scenario, reference images | Written storyboard, Flexboard prompt | Does each cut list start and end actions? |
| 04 Storyboard & blocking | Flexboard prompt, Turn cut images | Key images per cut, blocking puppet video | Do key frame compositions and puppet blocking match your intent? |
| 05 Video generation | References, storyboard, prompt, puppet video | Two-column prompt editor, generated video | Did you include all four? |
| 06 Sound | Mood and length of the finished video | Sound file | Does it fit the video's length and mood? |
| 07 Finish | Video clips, sound | Finished video | Cut transitions, volume, subtitles |

## <b>5 common mistakes in AI video production</b>

- <b>Running video first</b>: If you check with images first, you only need to regenerate the one wrong cut. Video has to be rerun in full.
- <b>Adding several face images of the same character</b>: Faces blend. One per character is the rule.
- <b>Adding only some of the four items to video generation</b>: The AI fills in whatever's missing from references, storyboard, prompt and puppet video however it likes.
- <b>Expecting faces and expressions from the puppet video</b>: Puppets handle only position, direction and speed. Faces are the job of reference images.
- <b>Regenerating cuts that came out fine</b>: Pick and fix only the cuts with problems.

## <b>Frequently asked questions</b>

### <b>What are the steps of AI video production?</b>

<b>The workflow has 7 steps: scenario, reference images, written storyboard, storyboard and blocking, video generation, sound, and edit. The first four are preparation, step 05 is video generation, and the last two are finishing.</b>

### <b>Why prepare before generating AI video?</b>

<b>If you give video AI only text, you get different faces, clothes and framing every time. Preparing reference images and a storyboard first locks those details. Fixing them before generation is cheaper because every video run uses credits.</b>

### <b>What do I need to add on the Xconda video generation screen?</b>

<b>Four things: reference images, a storyboard (the cut images), a Seedance prompt, and a blocking puppet video. If one is missing, the AI fills in that part on its own.</b>

### <b>How do I keep the same character and background across cuts?</b>

<b>Use one face image per character, because several face images of the same character blend the face. For spaces, Xconda Turn can build a 360-degree virtual set from one photo or a text description, so the layout stays the same when the angle changes.</b>

### <b>What is Blocking Board?</b>

<b>Blocking Board makes a video of gray mannequins moving through a space. When you add it at generation time, Seedance reads character movement from the video instead of from text.</b>

### <b>What is Draft mode?</b>

<b>Draft mode makes a 480p preview first, and you turn only the drafts you like into a 1080p final. The final is generated fresh from the same assets, so some details may differ. Drafts stay valid for a limited time after creation. </b>

### <b>How do I add sound and finish an AI video?</b>

<b>Make the sound after the video is finished, based on its mood and length. This workflow uses Suno for sound and Premiere Pro for the final edit. Before joining the cuts, skim once more to check that costumes, props and backgrounds haven't changed.</b>

## Series contents

The AI Video Production Course continues one step per installment. Published articles are linked; the rest will be released in order.

| Episode | Title | What it covers | Read |
| --- | --- | --- | --- |
| EP.00 | The big picture | How the 7 steps connect | This article |
| EP.01 | Start with the scenario | How to write a scenario for AI video | Coming soon |
| EP.02 | Making references | Character sheets, Xconda Turn background sheets and cut images | Coming soon |
| EP.03 | Written storyboard and Flexboard prompt | How to use the skill and read its output | Coming soon |
| EP.04 | Storyboard and Blocking Board | Setting key frames, locking blocking with puppet video | "7 Steps to Cut-by-Cut Storyboards with FLEXBOARD (EP.03)", "Blocking Board Beta Opens for Free" |
| EP.05 | Seedance prompt and video generation | How to read the editor, before-and-after comparisons | Coming soon |
| EP.06 | Making sound with Suno | Creating sound that fits the video | Coming soon |
| EP.07 | Finishing in Premiere Pro | Combining video and sound for final output | Coming soon |

Related reading includes "Raise Your Seedance Hit Rate: Pull a Storyboard Before You Render," which explains why to pull a storyboard before video, and "Why Backgrounds Jump in AI Video: Fixing Cut Consistency (feat. ByteDance Workshop)," a production case study on achieving cut consistency with Turn and FLEXBOARD.

## If you're just getting started

Xconda gives new sign-ups 500 credits. Check Xconda News for current promotions.

👉 [<b>Start your first AI video on Xconda</b>](https://www.xconda.ai/)

For adoption or collaboration inquiries, contact us below.

- <b>Contact:</b> [cubeberry@cuberry.kr](mailto:cubeberry@cuberry.kr)
- <b>Phone:</b> +82-70-8095-2302 (weekdays 10:00 AM – 5:00 PM KST)

Cubeberry AI Video Production Guide · Current as of October 21, 2026. Content may change as the tools are updated. Thanks for reading this long post!`,imageCount:14,hubUrl:`https://www.xconda.ai/hub/post/scenario-to-final-video/`,reviewer:`Hanah`,seoTitle:`AI Video Production Workflow: 7 Steps on Xconda `,seoDescription:`The AI video production workflow in 7 steps: scenario, references, storyboard, Seedance video, Suno sound and a Premiere Pro finish.`,primaryKeyword:`AI video production workflow`,slug:`scenario-to-final-video`,status:`Published`,targetPublishDate:`2026-10-10`,body_ko:`<image source="notion-file-block://4252ebc0-17ad-81cb-9ded-f27c7d08c048/1ef4cf7c-5019-4847-af77-07b0e9174243?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=xconda_map_without_06_07.png" />

<b>AI 영상 제작 코스 EP.00: 전체 그림</b> · 처음 오셨나요? 이 글부터 시작하세요

안녕하세요, XCONDA입니다. Cubeberry의 AI 영상은 시나리오에서 출발해 XCONDA에서 만들고, Suno로 사운드를 입혀 Premiere Pro에서 완성합니다. 이 글에서는 그 전체 과정을 하나의 맵과 단계별 설명으로 보여드립니다. 각 단계별 상세한 방법은 아래 시리즈 글로 이어집니다.

<callout icon="📌" color="blue_bg">
<b>핵심 요약</b> AI 영상 제작 워크플로우는 시나리오, 레퍼런스 이미지, 글 콘티, 스토리보드 및 블로킹, 영상 생성, 사운드, 편집의 7단계로 이루어집니다. 이 가이드는 각 단계에서 무엇이 들어가고 무엇이 나오며, 무엇을 확인해야 하는지 보여줍니다.
</callout>

<b>추천 대상</b>: [<b>AI 영상을 처음 만드는 분</b>](https://www.xconda.ai/hub/post/ai-video-beginner-guide/), 툴은 써봤지만 컷이 이어지지 않아 고민인 분, 제작 순서를 함께 맞춰야 하는 팀

## <b>AI 영상 제작 7단계는 무엇인가요? 한눈에 보는 워크플로우</b>

<b>시나리오 → 레퍼런스 → 글 콘티 → 스토리보드 & 블로킹 → 영상 생성 → 사운드 → 편집 & 완성</b>

| 단계 구분 | 단계 | 하는 일 | 도구 |
| --- | --- | --- | --- |
| 사전 준비 | 01 시나리오 | 모든 것의 출발점이 되는 시나리오 확정 | 시나리오, 대본 |
| 사전 준비 | 02 레퍼런스 이미지 확보 | 인물과 공간의 레퍼런스 이미지 생성 (캐릭터 시트, 배경 시트) | Claude, Flexboard skill, GPT Image, XCONDA Turn |
| 사전 준비 | 03 글 콘티 & Flexboard prompt | 각 컷을 텍스트로 먼저 정리 | Claude, Flexboard skill |
| 사전 준비 | 04 스토리보드 & 블로킹 영상 | 컷별 키 이미지를 확인하고 인물 움직임을 영상으로 설정 | XCONDA FLEXBOARD, XCONDA Blocking Board |
| 영상 생성 | 05 Seedance prompt & 영상 생성 | 앞선 산출물을 모두 입력해 영상 생성 | Claude, Seedance prompt skill, prompt editor, XCONDA |
| 후반 작업 | 06 사운드 | 영상에 맞는 사운드 제작 | Suno |
| 후반 작업 | 07 영상 & 사운드 결합 | 영상과 사운드를 합쳐 완성 | Premiere Pro |

맵에서 04 스토리보드 & 블로킹에 노란색 테두리가 둘러져 있는 이유는, 이곳이 사전 준비와 영상 생성 사이를 잇는 연결 고리이기 때문입니다. 앞 단계의 결과물들이 이곳에 모이며, 여기서 확정한 키 이미지가 05 prompt의 기준이 됩니다. 만약 05에서 결과가 마음에 들지 않으면 문제를 수정하고 다시 생성하는 루프가 형성됩니다.

## 영상을 만들기 전에 왜 4단계를 먼저 준비할까요?

영상 AI에 텍스트만 넣으면 매번 얼굴도, 옷도, 구도도 달라집니다. 컷들을 이어 붙이면 컷마다 다른 배우가 연기한 것처럼 보입니다. 사전 준비 단계는 영상을 만들기 전에 이러한 변화를 미리 통제합니다.

가장 쉬운 비유는 저희 대표가 KBS에서 오랫동안 드라마를 연출했던 경험에서 나옵니다. 촬영 현장에서는 카메라를 돌리기 전에 배우를 캐스팅하고, 세트를 짓고, 콘티를 통해 컷의 순서와 구도를 미리 맞춥니다. 종이 위에서 수정하는 것은 비용이 거의 들지 않지만, 촬영이 끝난 뒤에 수정하려면 재촬영을 해야 합니다. AI 영상 역시 실행할 때마다 크레딧이 듭니다. 구도가 틀린 영상을 확인하고 처음부터 다시 돌리는 것은 전체를 재촬영하는 것과 같습니다.

여기서 핵심은 텍스트와 이미지가 역할을 나누는 방식입니다. 서로가 할 수 없는 영역을 각각 맡아 처리합니다.

| 텍스트가 담당하는 것 | 이미지가 담당하는 것 |
| --- | --- |
| 컷 순서, 구도, 블로킹, 액션, 타이밍 | 얼굴, 의상, 질감, 시대적 고증 |

얼굴이나 의상을 텍스트로 아무리 정밀하게 묘사해도 이미지처럼 정확하게 전달되지는 않습니다. 반대로 컷 순서와 타이밍은 이미지로 전달하기 어렵습니다. 그래서 인물과 공간은 이미지에 맡기고, 흐름과 움직임은 텍스트에 맡깁니다.

<callout icon="🔎" color="gray_bg">
컷이 튀는 이유는 "AI 영상의 '[<b>9컷의 저주</b>](https://www.xconda.ai/hub/post/ai-video-9-cut-curse-fix/): 한 컷에 20분씩 수정해도 괜찮으신가요?"에서 더 자세히 다루며, 실전 해결책은 "9컷의 저주와 XCONDA로 이를 줄이는 법: 컷이 튀지 않게 하는 5단계"에서 확인하실 수 있습니다.
</callout>

## <b>AI 영상 제작 7단계 상세 가이드</b>

각 단계는 <b>Input → Output → 다음 단계 전 확인</b> 순서로 정리되어 있습니다. "다음 단계 전 확인"은 다음 단계로 넘어가기 전에 스스로 점검해보는 체크리스트 항목입니다.

### 01. 시나리오 쓰기

- <b>Input</b>: 아이디어, 기획안
- <b>Output</b>: 확정된 시나리오
- <b>다음 단계 전 확인</b>: 인물과 장소가 결정되었는가?

모든 것은 여기서 시작합니다. 인물과 장소가 정해지지 않으면 다음 단계에서 레퍼런스를 만들 수 없습니다. "슬프다"처럼 감정만 적기보다는 "깨진 도자기 조각을 등 뒤로 숨긴다"처럼 눈에 보이는 행동으로 적어야 나중에 컷을 나누기 쉬워집니다.

<image source="notion-file-block://4252ebc0-17ad-817c-9e47-f926799bf79e/04218fad-14d3-45a6-88a8-ae4dc7b711b7?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=flex_05.png">
시나리오에는 누가 어디서 무엇을 하는지 적고, 장르와 분위기를 선택합니다 (FLEXBOARD 입력 화면)
</image>

### 02. <b>일관된 인물과 공간을 위한 레퍼런스 이미지 확보</b>

- <b>Tools</b>: Claude, XCONDA Flexboard skill, GPT Image, XCONDA Turn
- <b>Input</b>: 시나리오
- <b>Output</b>: 캐릭터별 얼굴 이미지(캐릭터 시트), 장소 이미지(배경 시트), 그리고 필요한 경우 Turn으로 제작한 컷 이미지
- <b>Check before moving on</b>: 각 캐릭터마다 얼굴 이미지가 있나요? 장소 이미지가 있나요? 만들기 어려운 컷은 Turn으로 제작했나요?

이미 레퍼런스를 가지고 있다면, 시나리오와 함께 추가하기만 하면 됩니다. 레퍼런스가 없다면, Flexboard skill이 시나리오를 읽고 캐릭터 및 배경 시트를 생성할 프롬프트를 작성해 줍니다. 해당 프롬프트를 복사하여 GPT Image에서 이미지를 생성한 다음, 그 이미지를 다시 입력해 주면 됩니다.

<callout icon="🎥" color="green_bg">
<b>XCONDA Turn 활용법: 360도 가상 세트로 만들 수 있는 두 가지</b><br />Turn은 단 한 장의 사진이나 텍스트 설명만으로 360도 회전할 수 있는 가상 세트를 만들어 주는 툴입니다. 하나의 공간을 먼저 구축한 뒤 그 안에서 카메라를 돌려 앵글을 선택하기 때문에, 컷이 바뀌어도 문, 창문, 소품의 위치가 그대로 유지됩니다.<br /><br /><b>Method A. 배경 시트 만들기</b><br />1. 배경 시트의 한쪽 면(정면 이미지)을 Turn에 넣습니다.<br />2. 해당 면을 기준으로 좌측, 우측, 뒷면을 생성합니다.<br />3. 네 개 면을 하나의 배경 레퍼런스로 묶습니다. 이것은 05 영상 생성 단계의 배경 레퍼런스로 들어갑니다.<br /><br /><b>Method B. 스토리보드 컷 이미지 만들기</b><br />1. 360도 가상 세트를 생성합니다.<br />2. 세트 안에 캐릭터와 소품을 배치합니다.<br />3. 원하는 앵글로 회전하여 컷 이미지를 추출합니다. 이것은 04 스토리보드 단계의 컷 이미지로 바로 들어갑니다.
</callout>

왜 이렇게 해야 할까요? 컷마다 배경을 따로 생성하면, 컷이 바뀔 때마다 창문, 가구, 소품의 배치가 달라집니다. 실제 촬영처럼 세트를 먼저 짓고 그 안에서 카메라만 움직여, 공간은 고정한 채 앵글만 바꾸는 것입니다. Method B는 텍스트만으로는 구현하기 힘든, 직접 손으로 배치한 복잡한 구도를 뽑아낼 때 특히 유용합니다.

<image source="notion-file-block://4252ebc0-17ad-811a-8489-c18f2407e4c7/0bc35531-7764-4c96-bcad-7b99f45813a5?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=image.png">
XCONDA Turn Preview 화면
</image>

<image source="notion-file-block://4252ebc0-17ad-81a7-bdd3-c3236a02e20f/df16d5fa-4d7d-47bf-b9af-568c1ad86e1d?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=image.png">
360도 세트에서 원하는 앵글을 선택해 컷 이미지로 저장 (Turn)
</image>

<callout icon="⚠️" color="yellow_bg">
<b>흔히 하는 실수</b> 같은 캐릭터의 얼굴 이미지를 여러 장 한꺼번에 넣으면 얼굴이 뒤섞이고 뭉개집니다. 캐릭터당 얼굴 이미지는 한 장이 원칙입니다.
</callout>

### 03. Written storyboard and Flexboard prompt

- <b>Tools</b>: Claude, XCONDA Flexboard skill
- <b>Input</b>: 시나리오, 02 단계의 레퍼런스 이미지
- <b>Output</b>: 글 콘티(컷별 길이, 카메라, 액션, 대사 및 효과음), Flexboard 프롬프트
- <b>Check before moving on</b>: 각 컷마다 시작 액션과 끝 액션이 적혀 있나요?

글 콘티(written storyboard)는 스토리보드를 텍스트로 먼저 작성한 것입니다. 이 단계에서는 컷 길이의 합이 맞는지, 한 컷에 너무 많은 액션이 들어가 있지는 않은지, 컷 연결이 어색하게 튀지 않는지, 그리고 등장인물 수가 맞는지도 함께 확인합니다. Skill 다운로드 및 설치 방법은 "The 9-Cut Curse and How to Reduce It with XCONDA: 5 Steps to Keep Cuts from Jumping" 하단에 안내되어 있습니다.

<image source="notion-file-block://4252ebc0-17ad-817d-81cc-cfb2143df51b/e3ac7370-221c-4b9f-a81c-e9bb338c7a37?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=flex_09.png">
이미지가 만들어지기 전, 컷별 텍스트 스토리보드가 표시되는 화면 (FLEXBOARD Text Preview)
</image>

### 04. Storyboard and blocking video

- <b>Tools</b>: XCONDA FLEXBOARD, XCONDA Blocking Board
- <b>Input</b>: 03 단계의 Flexboard 프롬프트, 02 단계에서 Turn으로 제작한 컷 이미지(만들기 어려운 컷용)
- <b>Output</b>: 컷별 키 이미지(스토리보드 이미지), 블로킹 퍼핏 영상
- <b>Check before moving on</b>: 각 키 프레임이 의도한 대로 구도가 잡혔나요? 퍼핏 영상의 블로킹이 의도와 일치하나요?

FLEXBOARD는 시나리오를 컷별로 나누고, 각 컷의 이미지를 생성하여 한 화면에 배치해 주는 스토리보드 툴입니다. 한 화면에서 최대 36개 컷을 구성할 수 있으며, 잘 나온 컷은 그대로 두고 문제가 있는 컷만 수정할 수 있습니다. 화면별 상세 가이드는 "[<b>7 Steps to Cut-by-Cut Storyboards with FLEXBOARD</b>](https://www.xconda.ai/hub/guide/flexboard-storyboard-guide/) (AI Video Production Course EP.03)"에서 확인하실 수 있습니다.

<image source="notion-file-block://4252ebc0-17ad-819d-aa81-feef50a58c68/530ff496-b095-475b-82c6-3829a2d4ca6c?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=flex_10.png">
Sheet view는 컷 이미지를 한 페이지에 모아 보여주므로 컷의 흐름이 자연스러운지 한눈에 확인할 수 있습니다
</image>

<columns>
<column>
<image source="notion-file-block://4252ebc0-17ad-811b-bed6-c0c46a1c57d6/7d56a367-8a08-436f-8ad2-bc8ec0ccae78?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=flex_13.png">
Before: POV · Low Angle · Handheld
</image>
</column>
<column>
<image source="notion-file-block://4252ebc0-17ad-8167-9b1f-fce61923cf73/e11c7f02-c85d-4ffd-93c3-5d3f7742586f?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=flex_14.png">
After: Extreme Wide Shot · Dutch Angle · Track Out
</image>
</column>
</columns>

<callout icon="🎬" color="orange_bg">
<b>XCONDA Blocking Board: 캐릭터의 움직임을 영상으로 보여주기</b><br />"왼쪽 문으로 들어와 테이블을 돌아서 창가에 선다"와 같은 움직임은 텍스트로만 작성하면 모델이 엉뚱한 방향으로 걸어갈 수 있습니다. 특히 여러 캐릭터가 동시에 움직이는 장면은 오류가 발생하기 쉽습니다. Blocking Board는 회색 마네킹(퍼핏)이 공간 안에서 움직이는 영상을 생성하며, 영상 생성 시 이 영상을 추가하면 Seedance가 텍스트가 아닌 영상을 통해 블로킹을 파악합니다.<br /><br />얼굴과 의상은 레퍼런스 이미지가 담당하고, 이동 경로와 타이밍은 퍼핏 영상이 담당합니다.
</callout>

Blocking Board는 현재 무료 베타(영상 생성 전 단계까지)로 이용할 수 있습니다. 씬 프롬프트를 붙여넣고 Create를 클릭하여 3D 공간과 캐릭터를 구축하고, Add camera로 카메라를 추가한 뒤, Output 탭에서 Seedance로 전송하세요. 자세한 내용은 "Blocking Board Beta Opens for Free: 3D Blocking from a Prompt, Straight to Seedance" 공지사항을 참고하세요.

퍼핏이 사람처럼 보일 필요는 없습니다. 위치, 방향, 속도만 맞으면 됩니다. 05 단계에서 생성할 때 퍼핏 영상을 첨부하는 것만 잊지 마세요.

<image source="notion-file-block://4252ebc0-17ad-81ab-af50-cdc2a346d74c/b088bc45-c238-47b4-8063-d9e26f31c07f?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=step04_blocking.png" />

<callout icon="💰" color="yellow_bg">
<b>여기서 수정하는 것이 가장 비용이 적게 듭니다.</b> 구도가 잘못된 상태로 영상을 생성하면, 영상 단계에서 여러 번 다시 생성해야 합니다. 스토리보드 단계에서 먼저 수정하세요.
</callout>

### 05. Seedance 프롬프트 및 영상 생성

- <b>도구</b>: Claude, Seedance prompt skill, prompt editor, XCONDA
- <b>입력</b>: Flexboard 프롬프트 및 작성된 스토리보드, 레퍼런스 이미지, 스토리보드, 04 단계의 블로킹 퍼핏 영상, 필요시 오디오 레퍼런스
- <b>출력</b>: 한국어와 영어가 나란히 배치된 2열 형태의 prompt editor 및 XCONDA에서 생성된 영상
- <b>수정 방법</b>: 결과를 확인하고 대화를 통해 수정을 요청합니다. 에디터가 수정하면 다시 생성합니다. 만족할 때까지 이 과정을 반복합니다.

Seedance prompt skill은 주요 이미지를 기반으로 Seedance 2.5 프롬프트를 작성합니다. 4인 감독 시스템과 10개 블록 구조를 중심으로 구성되어 있으며, 한국어와 영어를 나란히 두고 편집할 수 있습니다. 한국어로 편집하면 이에 맞춰 영어가 다시 작성되므로 영어를 별도로 편집할 필요가 없습니다. 이 스킬은 XCONDA Hub에서 다운로드할 수 있도록 준비 중입니다.

<callout icon="✅" color="orange_bg">
<b>XCONDA 영상 생성 화면에 들어가는 요소: 4가지 모두 필수</b><br /><br />① <b>레퍼런스 이미지</b>(캐릭터 시트, 배경 시트, Turn 시트, 소품): 얼굴, 의상, 공간을 고정합니다.<br />② <b>스토리보드</b>(04 단계에서 제작한 컷 이미지): 구도, 블로킹, 컷 순서를 고정합니다.<br />③ <b>Seedance 프롬프트</b>(에디터에서 완성): 움직임, 타이밍, 카메라를 연출합니다.<br />④ <b>블로킹 퍼핏 영상</b>(04 단계의 Blocking Board에서 제작): 캐릭터 블로킹과 이동 경로를 고정합니다.
</callout>

4가지 중 하나라도 빠지면 AI가 해당 부분을 임의로 채워 넣습니다. 예를 들어 레퍼런스 이미지가 없으면 프롬프트에 "@image1의 여성"이라고 적혀 있어도 AI는 그 인물이 누구인지 알 수 없으므로 컷마다 다른 얼굴이 나타납니다. 스토리보드가 없으면 같은 프롬프트라도 매번 구도가 바뀌며, 퍼핏 영상이 없으면 캐릭터가 프롬프트와 다른 방향으로 걷거나 여러 캐릭터의 동선이 꼬이게 됩니다.

[<b>영상 생성 화면</b>](https://www.xconda.ai/hub/guide/xconda-video-generator-input-guide/)에서 레퍼런스 모드(Ref-to-video)를 선택하고, 프롬프트에 @를 입력하여 어떤 레퍼런스가 무엇인지 지정하세요. Options 탭에서 화면비, 해상도, 길이 및 High Quality를 선택합니다. Seedance 2.5는 한 번에 최대 30초까지 제작할 수 있습니다.

<image source="notion-file-block://4252ebc0-17ad-81a4-ac58-c758667fdb2d/78716324-6862-48e2-a089-7543eb69fcc9?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=06_seedance_ref_draft.png">
XCONDA video generation screen: Seedance 2.5 reference mode
</image>

<image source="notion-file-block://4252ebc0-17ad-8100-8cc6-ccc958b311a9/15ddde12-1526-4b46-b74c-19c2036d8ba5?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=08_seedance_options.png">
Choose aspect ratio, resolution, length and High Quality in the Options tab
</image>

수정과 재생성을 반복할 때는 최근 추가된 Draft 기능이 유용합니다. 먼저 480p 초안으로 결과를 확인한 다음, 마음에 드는 초안만 1080p 최종본으로 전환하세요. 최종본은 초안과 동일한 에셋을 바탕으로 새로 생성되므로 일부 디테일이 달라질 수 있으며, 초안은 생성 후 7일 동안만 유효합니다. 자세한 내용은 "Seedance 2.5 Adds Draft Mode: Preview in 480p, Finish in 1080p"를 참고하세요.

<image source="notion-file-block://4252ebc0-17ad-8174-b579-ea288da71fef/89923c2b-8220-486e-803b-e12fdd95d887?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=step05_draft.png" />

### 06. <b>Suno로 AI 영상에 사운드 추가하기</b>

- <b>도구</b>: Suno
- <b>입력값</b>: 05단계에서 완성된 영상의 분위기와 길이
- <b>결과물</b>: 영상용 사운드 파일
- <b>다음 단계 전 확인 사항</b>: 영상의 길이 및 분위기와 잘 어울리는가?

사운드는 영상이 완성된 후, 해당 영상의 분위기와 길이에 맞춰 제작합니다. 이 단계의 구체적인 방법은 시리즈를 통해 이어집니다.

<image source="notion-file-block://4252ebc0-17ad-8179-b101-c6f0c43a1654/26e76eb8-dcbf-4cc4-b709-2206deba8746?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=step06_sound.png" />

### 07. <b>Premiere Pro에서 AI 영상 편집 및 완성하기</b>

- <b>도구</b>: Premiere Pro
- <b>입력값</b>: 05단계에서 생성된 영상 클립, 06단계에서 제작된 사운드
- <b>결과물</b>: 완성된 영상
- <b>다음 단계 전 확인 사항</b>: 컷 전환, 음량, 자막

마지막 단계입니다. 컷을 이어 붙이기 전에, 02단계의 레퍼런스와 03단계의 줄글 스토리보드를 옆에 두고 의상, 소품, 배경이 컷마다 달라지지 않았는지 한 번 더 훑어보며 확인하는 것을 권장합니다.

<image source="notion-file-block://4252ebc0-17ad-81e2-9826-dae7541c1494/75d3978c-c21a-45c5-8e27-153f1e988637?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=step07_edit.png" />

## 단계별 한 페이지 요약

맵과 바로 대조해 볼 수 있도록 입력값, 결과물, 다음 단계 전 확인 사항을 한눈에 볼 수 있는 표로 정리했습니다.

| 단계 | 입력값 | 결과물 | 다음 단계 전 확인 사항 |
| --- | --- | --- | --- |
| 01 시나리오 | 아이디어, 기획안 | 확정된 시나리오 | 등장인물과 장소가 결정되었는가? |
| 02 레퍼런스 | 시나리오 | 캐릭터 시트, 배경 시트, Turn 컷 이미지 | 캐릭터마다 얼굴 이미지가 있는가? 장소 이미지가 있는가? 어려운 컷은 Turn으로 제작했는가? |
| 03 줄글 스토리보드 | 시나리오, 레퍼런스 이미지 | 줄글 스토리보드, Flexboard 프롬프트 | 컷마다 시작 및 종료 동작이 적혀 있는가? |
| 04 스토리보드 & 블로킹 | Flexboard 프롬프트, Turn 컷 이미지 | 컷별 키 이미지, 블로킹 퍼핏 영상 | 키 프레임 구도와 퍼핏 블로킹이 의도와 일치하는가? |
| 05 영상 생성 | 레퍼런스, 스토리보드, 프롬프트, 퍼핏 영상 | 2열 프롬프트 에디터, 생성된 영상 | 4가지를 모두 포함했는가? |
| 06 사운드 | 완성된 영상의 분위기와 길이 | 사운드 파일 | 영상의 길이 및 분위기와 잘 어울리는가? |
| 07 완성 | 영상 클립, 사운드 | 완성된 영상 | 컷 전환, 음량, 자막 |

## <b>AI 영상 제작에서 자주 하는 5가지 실수</b>

- <b>영상부터 먼저 돌리기</b>: 이미지로 먼저 확인하면 잘못된 하나의 컷만 다시 생성하면 됩니다. 영상은 전체를 다시 돌려야 합니다.
- <b>같은 캐릭터의 얼굴 이미지를 여러 장 넣기</b>: 얼굴이 섞이게 됩니다. 캐릭터당 한 장이 원칙입니다.
- <b>영상 생성 시 4가지 항목 중 일부만 넣기</b>: 레퍼런스, 스토리보드, 프롬프트, 퍼핏 영상 중 누락된 부분은 AI가 자기 마음대로 채워 넣습니다.
- <b>퍼핏 영상에서 얼굴과 표정까지 기대하기</b>: 퍼핏은 위치, 방향, 속도만 담당합니다. 얼굴은 레퍼런스 이미지가 담당할 몫입니다.
- <b>잘 나온 컷까지 다시 생성하기</b>: 문제가 있는 컷만 골라서 수정하세요.

## <b>자주 묻는 질문</b>

### <b>AI 영상 제작의 단계는 어떻게 되나요?</b>

<b>워크플로는 시나리오, 레퍼런스 이미지, 줄글 스토리보드, 스토리보드 및 블로킹, 영상 생성, 사운드, 편집의 7단계로 이루어집니다. 처음 4개는 준비 단계이고, 05단계는 영상 생성, 마지막 2개는 마무리 단계입니다.</b>

### <b>AI 영상을 생성하기 전에 사전 준비를 해야 하는 이유는 무엇인가요?</b>

<b>영상 AI에 텍스트만 입력하면 매번 얼굴, 옷, 구도가 달라집니다. 레퍼런스 이미지와 스토리보드를 먼저 준비해야 이러한 세부 요소를 고정할 수 있습니다. 영상은 한 번 돌릴 때마다 크레딧이 소모되므로 생성 전에 수정하는 것이 비용이 적게 듭니다.</b>

### <b>XCONDA 영상 생성 화면에는 무엇을 넣어야 하나요?</b>

<b>레퍼런스 이미지, 스토리보드(컷 이미지), Seedance 프롬프트, 블로킹 퍼핏 영상의 4가지입니다. 하나라도 빠지면 AI가 그 부분을 임의로 채워 넣습니다.</b>

### <b>컷마다 동일한 캐릭터와 배경을 유지하려면 어떻게 해야 하나요?</b>

<b>같은 캐릭터의 얼굴 이미지가 여러 장이면 얼굴이 섞이므로, 캐릭터당 얼굴 이미지는 한 장만 사용하세요. 공간의 경우, XCONDA Turn을 사용하면 사진 한 장이나 텍스트 설명으로 360도 가상 세트를 만들 수 있어 앵글이 바뀌어도 배치가 유지됩니다.</b>

### <b>Blocking Board란 무엇인가요?</b>

<b>Blocking Board는 회색 마네킹이 공간 안에서 움직이는 영상을 만듭니다. 생성 시 이를 추가하면 Seedance가 텍스트 대신 영상에서 캐릭터의 움직임을 읽어냅니다.</b>

### <b>Draft 모드란 무엇인가요?</b>

<b>Draft 모드는 480p 미리보기를 먼저 만들고, 마음에 드는 드래프트만 1080p 최종본으로 변환하는 기능입니다. 최종본은 동일한 에셋을 바탕으로 새로 생성되므로 일부 디테일이 달라질 수 있습니다. 드래프트는 생성 후 일정 기간 동안만 유효합니다.</b>

### <b>AI 영상에 사운드를 추가하고 완성하려면 어떻게 해야 하나요?</b>

<b>영상이 완성된 후, 분위기와 길이에 맞춰 사운드를 만듭니다. 본 워크플로에서는 사운드 작업에 Suno를, 최종 편집에 Premiere Pro를 사용합니다. 컷을 이어 붙이기 전에, 의상, 소품, 배경이 달라지지 않았는지 한 번 더 훑어보며 확인하세요.</b>

## 시리즈 목차

AI 영상 제작 코스는 회차마다 한 단계씩 이어집니다. 발행된 글은 링크로 연결되어 있으며, 나머지는 순서대로 공개될 예정입니다.

| 회차 | 제목 | 다루는 내용 | 읽기 |

| --- | --- | --- | --- |
| EP.00 | 전체 그림 | 7단계가 어떻게 이어지는지 | 이번 글 |
| EP.01 | 시나리오부터 시작하기 | AI 영상을 위한 시나리오 작성법 | 공개 예정 |
| EP.02 | 레퍼런스 만들기 | 캐릭터 시트, XCONDA Turn 배경 시트 및 컷 이미지 | 공개 예정 |
| EP.03 | 글 콘티와 Flexboard 프롬프트 | 스킬 사용법과 결과물 확인하는 법 | 공개 예정 |
| EP.04 | 스토리보드와 Blocking Board | 키프레임 설정, 퍼핏 영상으로 블로킹 고정하기 | "FLEXBOARD로 컷별 스토리보드 완성하는 7단계 (EP.03)", "Blocking Board 베타 무료 오픈" |
| EP.05 | Seedance 프롬프트와 영상 생성 | 에디터 확인법, 전후 비교 | 공개 예정 |
| EP.06 | Suno로 사운드 만들기 | 영상에 어울리는 사운드 제작하기 | 공개 예정 |
| EP.07 | Premiere Pro로 완성하기 | 영상과 사운드를 합쳐 최종 결과물 만들기 | 공개 예정 |

관련 추천 글로는 영상 생성 전에 왜 스토리보드를 먼저 뽑아야 하는지 설명하는 "Seedance 적중률 높이기: 렌더링 전에 스토리보드부터 뽑기", 그리고 Turn과 FLEXBOARD로 컷 간 일관성을 확보한 제작 사례를 다룬 "AI 영상에서 배경이 튀는 이유: 컷 일관성 해결하기 (feat. ByteDance Workshop)"가 있습니다.

## 이제 막 시작하셨다면

XCONDA는 신규 가입자에게 500 크레딧을 드립니다. 현재 진행 중인 프로모션은 XCONDA News에서 확인해 보세요.

👉 [<b>Xconda에서 첫 AI 영상 시작하기</b>](https://www.xconda.ai/)

도입 문의나 협업 제안은 아래로 연락해 주세요.

- <b>Contact:</b> [cubeberry@cuberry.kr](mailto:cubeberry@cuberry.kr)
- <b>Phone:</b> +82-70-8095-2302 (평일 10:00 AM – 5:00 PM KST)

Cubeberry AI 영상 제작 가이드 · 2026년 10월 21일 기준. 툴 업데이트에 따라 내용이 달라질 수 있습니다. 긴 글 읽어주셔서 감사합니다!`,title_ko:`AI 영상 제작 워크플로우: 시나리오부터 완성된 영상까지 7단계`,translatedAt:`2026-12-15`},{id:`mhw-article-3`,title:`AI Video Storyboard: How to Use FLEXBOARD in 7 Steps`,notionUrl:`https://app.notion.com/p/4252ebc017ad8135a5afdae9a9930352?pvs=204`,pageLastEditedAt:`2026-12-15T16:47:32.506Z`,body:`> <b>What you'll learn</b>: How to turn a scenario into a cut-by-cut storyboard, fix only the cuts with problems, and hand it off to Seedance 2.5

> <b>Who it's for</b>: People making AI video for the first time, and anyone who's wasted credits running video

> <b>What you need</b>: An Xconda account and credits, one scene of a scenario, and (if you have them) background images made with Turn. The credits needed for image generation and regeneration are shown on the buttons.

This is the storyboard installment of our "AI Video Production Course" series. Here we use the backgrounds and key images made in the previous article, "Building a 360-Degree Set with Xconda Turn."

## Where to Find FLEXBOARD in Xconda

In Xconda's left menu, go to Studio and open Storyboard, and you'll see the [FLEXBOARD](https://www.xconda.ai/hub/guide/flexboard-storyboard-guide/) card. It's the card labeled "Storyboard tool optimized for Seedance 2.5." Click the card and choose New Project to begin.

<image source="notion-file-block://4252ebc0-17ad-8178-b4bc-e4ee30418c29/a655b8aa-cccf-4da8-8744-cac40140d1d7?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=flex_01.png" />

### Step 1: Set Up Your Project

At the top of the screen, the workflow is shown as three buttons.

1. <b>Project settings</b>: Basic project setup
2. <b>Scene Settings</b>: Scenario, characters and backgrounds, number of cuts
3. <b>Edit Panel</b>: Review and fix the generated cuts

Steps 1–5 in this article correspond to the first two buttons, and steps 6–7 to Edit Panel. First, decide three things.

- <b>Working mode</b>
  - <b>Auto Refine</b>: Polishes your idea and splits it into cuts. Choose this if your scenario is still rough.
  - <b>Instant Apply</b>: Quickly applies an already organized scenario as is. If you've already made a written storyboard (a storyboard written out in text first) with the [<b>FLEXBOARD skill</b>](https://www.xconda.ai/hub/post/xconda-skill-set/) (<mention url="https://app.notion.com/p/3f42ebc017ad803cb53ad63a3dcd7491">시댄스 타율 올리는 법, 영상 돌리기 전에 콘티부터 뽑으세요</mention>), this is the easier option.
- <b>Image model</b>: Choose the model that draws your cut images from the dropdown at the top left. Four models are currently available.
  - GPT Image 2 (default)
  - Seedream 5.0 Pro
  - GPT Image 2.5 Flare
  - GPT Image 2.5 Sunburst

  <p>
  If it's your first time, start with the default, GPT Image 2. The selected model is shown next to the project name, like "0 CUTs · GPT Image 2." Switching models partway through a project can make the look differ from cut to cut, so we recommend sticking with your first choice to the end.
  </p>
- <b>Project name</b>: Use a name that's easy to find in the list later. Example: "WebDrama\\_Ep1\\_DaecheongMaruScene"

<image source="notion-file-block://4252ebc0-17ad-8129-bf78-f27e25e8f41f/c6ec396a-0297-471f-88f5-156a5eb48d70?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=flex_03.png" />

### Step 2: Write the Scenario, Genre, and Mood

Write the scene in the <b>Scenario</b> field. Including "who, where, what, and with what emotion" makes the cuts easier to review. If several things happen, write them in order.

For example:

> A rainy night on the wooden main floor (daecheong maru) of a hanok. Su-yeon stands holding a shard of broken pottery. Footsteps sound from the direction of the gate, and Su-yeon hides the shard behind her back. The door opens and her mother walks in. The two look at each other without a word.

Then choose a <b>Genre</b> (e.g., Suspense) and <b>Tone / Mood</b> (e.g., Tense), and save with <b>Save project</b>.

<image source="notion-file-block://4252ebc0-17ad-818d-b154-d27767375415/04218fad-14d3-45a6-88a8-ae4dc7b711b7?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=flex_05.png" />

### Step 3: Register Characters and Backgrounds (Reference Assets)

This step keeps the same characters and the same location even when cuts change. Register <b>Cast</b> (character) cards and <b>Background</b> cards in the <b>Reference Assets</b> area.

1. Click <b>Add Cast</b> to create a character card. Each card automatically gets a name tag (token) like <b>@image1, @image2</b>.
2. Add a face image and an easy-to-recognize name to the card. Example: Su-yeon, Mother
3. You can also register recurring props as cards. Example: broken pottery
4. Add a background card (Background). This is a good place for the space images you made with Turn in the previous article.

<b>What tokens do</b>: They appear in cut descriptions as "@image1," so you can see at a glance who's in each cut. Video prompts refer to characters the same way.

<image source="notion-file-block://4252ebc0-17ad-81a6-8b26-ee2006346354/ac8311d3-6d67-4e72-8eb2-a80876ba7f49?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=flex_06.png" />

<b>Caution</b>: Register each person with only one card. After replacing or deleting a card, double-check that token numbers and cut descriptions still match.

### Step 4: Set the Number and Length of Cuts

- <b>Number of Panels</b>: Sets the number of cuts. The example on screen uses 9 cuts.
- <b>Shot Length</b>: Sets the length of a single cut, adjustable from 4 to 30 seconds.

For example, 9 cuts × 15 seconds adds up to about 2 minutes 15 seconds. The actual final length may vary depending on later video work.

Set the number of cuts based on where the scene changes. In the example above, you could split it as "Su-yeon holding the pottery / footsteps / hiding hand / door opens / mother enters / the two facing each other."

<image source="notion-file-block://4252ebc0-17ad-81ed-b2df-e7804b4c345d/9bb4c641-7db9-426d-ba86-22303303ff70?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=flex_07.png" />

### Step 5: Check the Text Before Generating Images (Text Preview)

Click the yellow <b>Text Preview Generate</b> button at the bottom, and a text storyboard for each cut appears before any images are made. Check three things on each CUT card.

- Did the scene descriptions come out in the intended order?
- Does each @image token point to the right character?
- Does the SFX (sound effects) description at the bottom fit the mood of the scene?

If the cut order, characters or scene transitions feel off, go back to the scenario or number of cuts and fix them <b>before making images</b>. Fixing at the text stage is fastest.

<image source="notion-file-block://4252ebc0-17ad-8190-9658-da29d1c52f20/e3ac7370-221c-4b9f-a81c-e9bb338c7a37?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=flex_09.png" />

### Step 6: Review Cuts in Edit Panel (Panel and Sheet Views)

Once images are generated, you move to the <b>Edit Panel</b> step. Switch views with the <b>Panel / Sheet</b> buttons next to the model selector.

| <b>View</b> | <b>Screen</b> | <b>When to use it</b> |
| --- | --- | --- |
| <b>Panel</b> | One card per cut, with an Edit button, scene description, dialogue and SFX below the image | When reading and fixing cuts one by one |
| <b>Sheet</b> | Only the cut images, large, gathered on one sheet with no descriptions | When viewing the overall flow at a glance |

<b>Check the overall flow in Sheet view first.</b> Looking at just the images in sequence, without text, makes it easier to judge whether the cuts connect like a real video.

- Are any cuts out of order or missing?
- Do adjacent cuts connect naturally (costume, props, lighting, eyelines)?
- Does the same character have the same face in every cut?

<image source="notion-file-block://4252ebc0-17ad-8159-afdc-caac51e119d6/530ff496-b095-475b-82c6-3829a2d4ca6c?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=flex_10.png" />

There are three buttons at the top right of the screen.

- <b>Download CUT ZIP</b> (Panel view) / <b>Download Sheet</b> (Sheet view): Download all cut images at once, or as a single sheet. Use these to share the storyboard with teammates or clients.
- <b>Regenerate images</b>: Regenerates the images. The button shows the credits needed, so check before clicking.
- <b>Clear Sheet</b>: Empties the sheet. It may be hard to undo, so it's safer to use after downloading.

### Step 7: Fix Only the Cuts with Problems

Leave the good cuts as they are and fix only the problem cuts. In <b>Panel view</b>, click <b>Edit</b> on the cut card you want to fix to edit just that cut. Each cut card has these tools:

| <b>Tool</b> | <b>What it does</b> |
| --- | --- |
| Edit | Opens the quick edit window |
| + | Adds elements used in the cut |
| Trash | Deletes the cut |
| ↓ / ↑ | Download the cut image / replace it with an external image |

With ↑ (upload), you can drop a key image made in Turn straight into that cut. It's useful for compositions that are hard to get with prompts.

#### <b>Quick Edit</b>

1. Click <b>Edit</b> on the cut to fix, and check that the cut number at the top of the window (e.g., CUT 04) is right.
2. If needed, add reference images in <b>Reference images</b>.
3. Write what to change in one sentence in <b>Edit prompt</b>. You can refer to characters with @tokens.
4. Check the target cut, your instruction and the credit notice, then click <b>Apply edit</b>.

> <b>Tips for writing instructions</b>: Write both what to change and what to keep. Example: "Change only the glasses; keep the pose and background as is." Example: "Change only @image1's expression to surprised; keep the pottery in hand and the background as is."

<image source="notion-file-block://4252ebc0-17ad-8108-b4a2-e22aa3c7ca68/6207e7f0-52a6-4c08-b60e-cfc9b92f5bca?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=flex_12.png" />

<h4>
<b>Detailed Edit</b> 
</h4>

Use this when you want to change the camera. Adjust three things on the right.

- <b>Shot Size</b>: How much to fit in the frame (e.g., Extreme Wide Shot, Close-up)
- <b>Camera Angle</b>: Camera height and tilt (e.g., Low Angle, Dutch Angle)
- <b>Camera Movement</b>: Camera motion (e.g., Handheld, Track Out)

In the on-screen example, a tense close composition of "POV · Low Angle · Handheld" was changed to "Extreme Wide Shot · Dutch Angle · Track Out," regenerating it as a wide, tilted frame with the camera pulling back. Check the settings and click <b>Regenerate</b>; again, check the credits shown on screen.

<image source="notion-file-block://4252ebc0-17ad-81ec-8c7c-e348308a6066/7d56a367-8a08-436f-8ad2-bc8ec0ccae78?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=flex_13.png" />

<columns>
<column>
<image source="notion-file-block://4252ebc0-17ad-81bf-bee8-e1af424bc621/e11c7f02-c85d-4ffd-93c3-5d3f7742586f?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=flex_14.png" />
</column>
<column>
<h4>
<b>Reordering reference images</b> 
</h4>

The character and background cards used for cut generation are managed as a list. You can drag to reorder characters among characters and backgrounds among backgrounds, and click <b>Reset to automatic selection</b> to return to the default. After reordering, regenerate the cut images for the change to take effect.
</column>
</columns>

<image source="notion-file-block://4252ebc0-17ad-8106-a791-e4ee20019a96/4e5c257a-7f76-4c3c-a159-460194e8711a?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=flex_15.png" />

<image source="notion-file-block://4252ebc0-17ad-818b-bee7-d3af6a6177d8/f9a3bb4b-d4d7-4d0b-8917-9597e8c5e7f8?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=flex_16.png" />

### <b>Final check before handing off to Seedance</b>

Once the storyboard is complete, you move to the video stage. Before handing off, check the following.

- [ ] Did you confirm in Sheet view that the cuts connect naturally?
- [ ] Do the images and descriptions match for every cut?
- [ ] Are the character tokens correct in every cut?
- [ ] Are any cuts missing?
- [ ] Do cut length, shot size, camera angle and camera movement match each cut's intent?

The cut images you confirm here become the standard for the video prompt. This is the cheapest stage to fix composition, because fixing composition after moving to video means rerunning the video several times.

## Common Storyboard Mistakes

- <b>Skipping the text storyboard and going straight to images</b>: If you make images with the cut order wrong, you have to remake them.
- <b>Registering the same character with multiple cards</b>: Tokens get confusing and faces may blend.
- <b>Writing only what to change in edit instructions</b>: If you don't write what to keep, other parts may change too.
- <b>Regenerating cuts that came out fine</b>: Pick only the problem cuts and fix them with Edit in Panel view.
- <b>Reviewing only in Panel view</b>: While reading text, it's easy to miss whether the images actually flow. Always include a pass in Sheet view looking at just the images in sequence.
- <b>Switching image models midway</b>: The look may differ from cut to cut.

## FAQs

### What is FLEXBOARD?

FLEXBOARD is Xconda’s storyboard tool optimized for Seedance 2.5. It splits a scenario into cuts that you can review and fix before making video.

### How do I make an AI video storyboard in FLEXBOARD?

Set up a project, write your scenario, register characters and backgrounds, and choose the number and length of cuts. Check the text preview, review the images, and fix only the problem cuts.

### How do I keep characters consistent across cuts?

Register one card for each character in Reference Assets. Then use Sheet view to check that each face, costume, and prop stays consistent. Edit any cut that does not match.

### Can I fix one cut without regenerating the whole storyboard?

Yes. In Panel view, click Edit on that cut, describe what to change and what to keep, and apply the edit.

### Which image models can I use?

The article lists GPT Image 2 (default), Seedream 5.0 Pro, GPT Image 2.5 Flare, and GPT Image 2.5 Sunburst. The Korean Hub home page lists the same four.

### How long can each cut be?

You can set each cut from 4 to 30 seconds.

### Does regenerating images use credits?

Yes. Check the credit amount shown on the button before you click.

### <b>If you're just getting started</b>

Xconda gives new sign-ups 500 credits. Check Xconda News for current promotions.

## <b>Coming up next</b>

In the next article, we'll cover <b>how to set blocking by making puppet videos in Blocking Board</b>, so that movement doesn't get tangled in scenes with multiple characters.

## <b>AI Video Production Course series</b>

- EP.00 The big picture: From One Scenario to a Finished Video
- EP.02 References: Building a 360-Degree Set with Xconda Turn
- EP.03 Storyboard: Cut-by-Cut Storyboards with FLEXBOARD (this article)
- EP.04 Blocking: Setting Blocking with Blocking Board (coming soon)
- EP.05 Video generation: Four Things to Put into Seedance (coming soon)

👉 Get Started with Xconda: [https://www.Xconda.ai/](https://www.xconda.ai/)

For adoption or collaboration inquiries, contact us below.

- Email: [cubeberry@cuberry.kr](mailto:cubeberry@cuberry.kr)
- Phone: +82-70-8095-2302 (weekdays 10:00 AM – 5:00 PM KST)

Thanks for reading this long post!`,imageCount:12,hubUrl:`https://www.xconda.ai/hub/guide/flexboard-storyboard-guide/`,reviewer:`Hanah`,seoTitle:`AI Video Storyboard: 7 Steps with FLEXBOARD`,seoDescription:`Create an AI video storyboard in FLEXBOARD: turn one scenario into cuts, fix only the problem cuts, and hand it off to Seedance 2.5 in 7 steps.`,primaryKeyword:`AI video storyboard`,slug:`flexboard-storyboard-guide`,status:`Published`,targetPublishDate:`2026-10-19`,body_ko:`> <b>배우게 될 내용</b>: 시나리오를 컷별 스토리보드로 바꾸고, 문제가 있는 컷만 수정한 다음 Seedance 2.5로 넘기는 방법

> <b>대상 독자</b>: AI 영상을 처음 제작하는 분, 그리고 영상을 생성하느라 크레딧을 낭비해 본 적이 있는 모든 분

> <b>준비물</b>: XCONDA 계정과 크레딧, 시나리오 한 씬, 그리고 (가지고 있다면) Turn으로 만든 배경 이미지. 이미지 생성 및 재생성에 필요한 크레딧은 버튼에 표시되어 있습니다.

이번 편은 "AI 영상 제작 코스" 시리즈의 스토리보드 편입니다. 여기서는 이전 글인 "XCONDA Turn으로 360도 세트 구축하기"에서 만든 배경과 키 이미지를 활용합니다.

## XCONDA에서 FLEXBOARD를 찾는 방법

XCONDA의 왼쪽 메뉴에서 Studio로 이동하여 Storyboard를 열면, [FLEXBOARD](https://www.xconda.ai/hub/guide/flexboard-storyboard-guide/) 카드가 보입니다. "Seedance 2.5에 최적화된 스토리보드 도구"라는 라벨이 붙은 카드입니다. 카드를 클릭하고 New Project를 선택하여 시작하세요.

<image source="notion-file-block://4252ebc0-17ad-8178-b4bc-e4ee30418c29/a655b8aa-cccf-4da8-8744-cac40140d1d7?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=flex_01.png" />

### Step 1: 프로젝트 설정하기

화면 상단에 워크플로우가 세 개의 버튼으로 표시됩니다.

1. <b>Project settings</b>: 기본 프로젝트 설정
2. <b>Scene Settings</b>: 시나리오, 등장인물 및 배경, 컷 수
3. <b>Edit Panel</b>: 생성된 컷을 검토하고 수정

이 글의 Step 1~5는 앞의 두 버튼에 해당하며, Step 6~7은 Edit Panel에 해당합니다. 먼저 세 가지를 결정하세요.

- <b>Working mode</b>
  - <b>Auto Refine</b>: 아이디어를 다듬고 여러 컷으로 나눕니다. 시나리오가 아직 거친 상태라면 이것을 선택하세요.
  - <b>Instant Apply</b>: 이미 정리된 시나리오를 있는 그대로 빠르게 적용합니다. [<b>FLEXBOARD skill</b>](https://www.xconda.ai/hub/post/xconda-skill-set/)을 통해 텍스트 스토리보드(글로 먼저 작성한 스토리보드)를 이미 만들어 두었다면(<mention url="https://app.notion.com/p/3f42ebc017ad803cb53ad63a3dcd7491">시댄스 타율 올리는 법, 영상 돌리기 전에 콘티부터 뽑으세요</mention>), 이 옵션이 더 수월합니다.
- <b>Image model</b>: 좌측 상단의 드롭다운에서 컷 이미지를 그릴 모델을 선택하세요. 현재 네 가지 모델을 사용할 수 있습니다.
  - GPT Image 2 (기본값)
  - Seedream 5.0 Pro
  - GPT Image 2.5 Flare
  - GPT Image 2.5 Sunburst

  <p>
  처음이라면 기본값인 GPT Image 2로 시작하세요. 선택한 모델은 프로젝트 이름 옆에 "0 CUTs · GPT Image 2"와 같이 표시됩니다. 프로젝트 진행 도중에 모델을 변경하면 컷마다 느낌이 달라질 수 있으므로, 처음 선택한 모델을 끝까지 유지하는 것을 권장합니다.
  </p>

- <b>Project name</b>: 나중에 목록에서 찾기 쉬운 이름을 사용하세요. 예: "WebDrama\\_Ep1\\_DaecheongMaruScene"

<image source="notion-file-block://4252ebc0-17ad-8129-bf78-f27e25e8f41f/c6ec396a-0297-471f-88f5-156a5eb48d70?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=flex_03.png" />

### Step 2: 시나리오, 장르, 분위기 작성하기

<b>Scenario</b> 필드에 씬을 작성하세요. "누가, 어디서, 무엇을, 어떤 감정으로" 하는지를 포함하면 컷을 검토하기가 더 쉬워집니다. 여러 사건이 일어난다면 순서대로 작성하세요.

예시:

> 비 내리는 밤, 한옥의 대청마루. 수연이 깨진 도자기 조각을 쥐고 서 있다. 대문 쪽에서 발소리가 들려오고, 수연은 조각을 등 뒤로 숨긴다. 문이 열리며 어머니가 걸어 들어온다. 두 사람은 말없이 서로를 바라본다.

그런 다음 <b>Genre</b>(예: Suspense)와 <b>Tone / Mood</b>(예: Tense)를 선택하고 <b>Save project</b>로 저장하세요.

<image source="notion-file-block://4252ebc0-17ad-818d-b154-d27767375415/04218fad-14d3-45a6-88a8-ae4dc7b711b7?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=flex_05.png" />

### Step 3: 등장인물 및 배경 등록하기 (Reference Assets)

이 단계는 컷이 바뀌어도 동일한 인물과 동일한 장소를 유지해 줍니다. <b>Reference Assets</b> 영역에 <b>Cast</b> (등장인물) 카드와 <b>Background</b> 카드를 등록하세요.

1. <b>Add Cast</b>를 클릭하여 인물 카드를 만듭니다. 각 카드에는 <b>@image1, @image2</b>와 같은 네임 태그(토큰)가 자동으로 부여됩니다.
2. 카드에 얼굴 이미지와 알아보기 쉬운 이름을 추가하세요. 예: Su-yeon, Mother
3. 자주 나오는 소품도 카드로 등록할 수 있습니다. 예: broken pottery
4. 배경 카드를 추가합니다(Background). 이전 글에서 Turn으로 만든 공간 이미지를 넣기에 좋습니다.

<b>토큰의 역할</b>: 컷 설명에 "@image1"처럼 표시되므로, 각 컷에 누가 나오는지 한눈에 확인할 수 있습니다. 영상 프롬프트에서도 같은 방식으로 인물을 참조합니다.

<image source="notion-file-block://4252ebc0-17ad-81a6-8b26-ee2006346354/ac8311d3-6d67-4e72-8eb2-a80876ba7f49?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=flex_06.png" />

<b>주의</b>: 인물 한 명당 카드 하나만 등록하세요. 카드를 교체하거나 삭제한 후에는 토큰 번호와 컷 설명이 여전히 일치하는지 다시 확인하세요.

### Step 4: 컷 수와 길이 설정하기

- <b>Number of Panels</b>: 컷 수를 설정합니다. 화면의 예시에서는 9개 컷을 사용합니다.
- <b>Shot Length</b>: 단일 컷의 길이를 설정하며, 4초에서 30초까지 조절할 수 있습니다.

예를 들어, 9컷 × 15초는 총 약 2분 15초가 됩니다. 실제 최종 길이는 이후 영상 작업에 따라 달라질 수 있습니다.

장면이 전환되는 지점을 기준으로 컷 수를 설정하세요. 위의 예시에서는 "도자기를 든 수연 / 발소리 / 손을 숨김 / 문이 열림 / 어머니가 들어옴 / 마주 보는 두 사람"과 같이 나눌 수 있습니다.

<image source="notion-file-block://4252ebc0-17ad-81ed-b2df-e7804b4c345d/9bb4c641-7db9-426d-ba86-22303303ff70?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=flex_07.png" />

### Step 5: 이미지 생성 전 텍스트 확인하기 (Text Preview)

하단의 노란색 <b>Text Preview Generate</b> 버튼을 클릭하면, 이미지가 생성되기 전에 각 컷에 대한 텍스트 스토리보드가 먼저 나타납니다. 각 CUT 카드에서 세 가지를 확인하세요.

- 장면 설명이 의도한 순서대로 나왔는가?
- 각 @image 토큰이 올바른 캐릭터를 가리키고 있는가?
- 하단의 SFX(음향 효과) 설명이 장면 분위기와 잘 맞는가?

컷 순서, 캐릭터 또는 장면 전환이 어색하게 느껴진다면, <b>이미지를 만들기 전에</b> 시나리오나 컷 수로 돌아가 수정하세요. 텍스트 단계에서 수정하는 것이 가장 빠릅니다.

<image source="notion-file-block://4252ebc0-17ad-8190-9658-da29d1c52f20/e3ac7370-221c-4b9f-a81c-e9bb338c7a37?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=flex_09.png" />

### Step 6: Edit Panel에서 컷 검토하기 (Panel 및 Sheet 뷰)

이미지가 생성되면 <b>Edit Panel</b> 단계로 이동합니다. 모델 선택기 옆에 있는 <b>Panel / Sheet</b> 버튼으로 뷰를 전환할 수 있습니다.

| <b>View</b> | <b>Screen</b> | <b>When to use it</b> |
| --- | --- | --- |
| <b>Panel</b> | 컷당 카드 한 장으로 구성되며, 이미지 아래에 Edit 버튼, 장면 설명, 대사, SFX가 표시됨 | 컷을 하나씩 읽고 수정할 때 |
| <b>Sheet</b> | 설명 없이 컷 이미지만 크게 모아서 한 시트에 보여줌 | 전체적인 흐름을 한눈에 살펴볼 때 |

<b>먼저 Sheet 뷰에서 전체적인 흐름을 확인하세요.</b> 텍스트 없이 연속된 이미지만 보면 컷들이 실제 영상처럼 자연스럽게 연결되는지 판단하기가 더 쉽습니다.

- 순서가 잘못되거나 누락된 컷이 있는가?
- 인접한 컷들이 자연스럽게 이어지는가(의상, 소품, 조명, 시선 처리)?
- 동일한 캐릭터가 모든 컷에서 같은 얼굴을 유지하고 있는가?

<image source="notion-file-block://4252ebc0-17ad-8159-afdc-caac51e119d6/530ff496-b095-475b-82c6-3829a2d4ca6c?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=flex_10.png" />

화면 우측 상단에는 세 개의 버튼이 있습니다.

- <b>Download CUT ZIP</b> (Panel 뷰) / <b>Download Sheet</b> (Sheet 뷰): 모든 컷 이미지를 한 번에 다운로드하거나, 하나의 시트로 다운로드합니다. 팀원이나 클라이언트와 스토리보드를 공유할 때 사용하세요.
- <b>Regenerate images</b>: 이미지를 다시 생성합니다. 버튼에 필요한 크레딧이 표시되므로 클릭하기 전에 확인하세요.
- <b>Clear Sheet</b>: 시트를 비웁니다. 실행 취소가 어려울 수 있으므로 다운로드한 후에 사용하는 것이 안전합니다.

### Step 7: 문제가 있는 컷만 수정하기

잘 나온 컷은 그대로 두고 문제가 있는 컷만 수정하세요. <b>Panel 뷰</b>에서 수정하려는 컷 카드의 <b>Edit</b>을 클릭하면 해당 컷만 편집할 수 있습니다. 각 컷 카드에는 다음과 같은 도구가 있습니다.

| <b>Tool</b> | <b>What it does</b> |
| --- | --- |
| Edit | 빠른 편집 창을 엽니다 |
| + | 컷에 사용된 요소를 추가합니다 |
| Trash | 컷을 삭제합니다 |
| ↓ / ↑ | 컷 이미지를 다운로드하거나 / 외부 이미지로 교체합니다 |

↑(업로드)를 사용하면 Turn에서 만든 주요 이미지를 해당 컷에 바로 넣을 수 있습니다. 프롬프트로 구현하기 어려운 구도에 유용합니다.

#### <b>Quick Edit</b>

1. 수정할 컷의 <b>Edit</b>을 클릭하고, 창 상단의 컷 번호(예: CUT 04)가 맞는지 확인합니다.
2. 필요한 경우 <b>Reference images</b>에 참조 이미지를 추가합니다.
3. <b>Edit prompt</b>에 변경할 내용을 한 문장으로 작성합니다. @토큰을 사용하여 캐릭터를 지정할 수 있습니다.
4. 대상 컷, 지시 사항, 크레딧 안내를 확인한 후 <b>Apply edit</b>을 클릭합니다.

> <b>지시 사항 작성 팁</b>: 바꿀 점과 유지할 점을 모두 적으세요. 예시: "안경만 바꿔주세요. 포즈와 배경은 그대로 유지하세요." 예시: "@image1의 표정만 놀란 표정으로 바꿔주세요. 손에 든 도자기와 배경은 그대로 유지하세요."

<image source="notion-file-block://4252ebc0-17ad-8108-b4a2-e22aa3c7ca68/6207e7f0-52a6-4c08-b60e-cfc9b92f5bca?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=flex_12.png" />

<h4>
<b>Detailed Edit</b> 
</h4>

카메라를 변경하고 싶을 때 사용하세요. 우측에서 세 가지를 조절할 수 있습니다.

- <b>Shot Size</b>: 프레임에 담을 범위(예: Extreme Wide Shot, Close-up)
- <b>Camera Angle</b>: 카메라 높이와 기울기(예: Low Angle, Dutch Angle)
- <b>Camera Movement</b>: 카메라 움직임(예: Handheld, Track Out)

화면 예시에서는 긴장감 넘치는 근접 구도인 "POV · Low Angle · Handheld"를 "Extreme Wide Shot · Dutch Angle · Track Out"으로 변경하여, 카메라가 뒤로 빠지면서 기울어진 넓은 프레임으로 다시 생성했습니다. 설정을 확인하고 <b>Regenerate</b>를 클릭하세요. 이때도 화면에 표시되는 크레딧을 확인하세요.

<image source="notion-file-block://4252ebc0-17ad-81ec-8c7c-e348308a6066/7d56a367-8a08-436f-8ad2-bc8ec0ccae78?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=flex_13.png" />

<columns>
<column>
<image source="notion-file-block://4252ebc0-17ad-81bf-bee8-e1af424bc621/e11c7f02-c85d-4ffd-93c3-5d3f7742586f?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=flex_14.png" />
</column>
<column>
<h4>
<b>레퍼런스 이미지 순서 변경</b> 
</h4>

컷 생성에 사용되는 캐릭터 및 배경 카드는 목록 형태로 관리됩니다. 캐릭터는 캐릭터끼리, 배경은 배경끼리 드래그하여 순서를 변경할 수 있으며, <b>Reset to automatic selection</b>을 클릭하면 기본값으로 되돌아갑니다. 순서를 변경한 후에는 변경 사항이 적용되도록 컷 이미지를 다시 생성하세요.
</column>
</columns>

<image source="notion-file-block://4252ebc0-17ad-8106-a791-e4ee20019a96/4e5c257a-7f76-4c3c-a159-460194e8711a?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=flex_15.png" />

<image source="notion-file-block://4252ebc0-17ad-818b-bee7-d3af6a6177d8/f9a3bb4b-d4d7-4d0b-8917-9597e8c5e7f8?space_id=19e2ebc0-17ad-8144-8210-0003d7523b95&name=flex_16.png" />

### <b>Seedance로 넘어가기 전 최종 체크</b>

스토리보드가 완성되면 영상 단계로 넘어갑니다. 넘어가기 전에 다음 사항들을 확인하세요.

- [ ] Sheet view에서 컷들이 자연스럽게 연결되는지 확인했나요?
- [ ] 모든 컷에서 이미지와 설명이 일치하나요?
- [ ] 모든 컷에서 캐릭터 토큰이 올바르게 지정되었나요?
- [ ] 누락된 컷은 없나요?
- [ ] 컷 길이, 샷 사이즈, 카메라 앵글, 카메라 움직임이 각 컷의 의도와 일치하나요?

여기서 확정한 컷 이미지는 영상 프롬프트의 기준이 됩니다. 영상 단계로 넘어간 후 구도를 수정하려면 영상을 여러 번 다시 생성해야 하므로, 지금이 구도를 수정하기에 비용이 가장 적게 드는 단계입니다.

## 흔히 하는 스토리보드 실수

- <b>텍스트 스토리보드를 건너뛰고 바로 이미지로 넘어가는 경우</b>: 컷 순서가 잘못된 상태에서 이미지를 만들면 다시 제작해야 합니다.
- <b>동일한 캐릭터를 여러 개의 카드로 등록하는 경우</b>: 토큰에 혼선이 생겨 얼굴이 뒤섞일 수 있습니다.
- <b>수정 지시사항에 변경할 내용만 작성하는 경우</b>: 유지할 내용을 작성하지 않으면 다른 부분까지 함께 바뀔 수 있습니다.
- <b>잘 나온 컷까지 다시 생성하는 경우</b>: 문제가 있는 컷만 골라 Panel view의 Edit으로 수정하세요.
- <b>Panel view에서만 검토하는 경우</b>: 텍스트를 읽다 보면 이미지가 실제로 매끄럽게 이어지는지 놓치기 쉽습니다. 항상 Sheet view에서 이미지만 순서대로 살펴보는 검토 단계를 거치세요.
- <b>중간에 이미지 모델을 변경하는 경우</b>: 컷마다 전반적인 느낌이 달라질 수 있습니다.

## FAQs

### FLEXBOARD란 무엇인가요?

FLEXBOARD는 Seedance 2.5에 최적화된 Xconda의 스토리보드 도구입니다. 시나리오를 컷 단위로 나누어 영상을 만들기 전에 검토하고 수정할 수 있도록 해줍니다.

### FLEXBOARD에서 AI 영상 스토리보드는 어떻게 만드나요?

프로젝트를 설정하고, 시나리오를 작성한 뒤 캐릭터와 배경을 등록하고, 컷 수와 길이를 선택합니다. 텍스트 미리보기를 확인하고, 이미지를 검토한 후 문제가 있는 컷만 수정하세요.

### 컷 간에 캐릭터의 일관성을 어떻게 유지하나요?

Reference Assets에서 각 캐릭터당 카드 하나씩만 등록하세요. 그런 다음 Sheet view를 사용하여 각 얼굴, 의상, 소품이 일관되게 유지되는지 확인합니다. 일치하지 않는 컷은 수정하세요.

### 전체 스토리보드를 다시 생성하지 않고 한 컷만 수정할 수 있나요?

네. Panel view에서 해당 컷의 Edit을 클릭하고, 변경할 내용과 유지할 내용을 작성한 뒤 수정을 적용하세요.

### 어떤 이미지 모델을 사용할 수 있나요?

본문에는 GPT Image 2(기본값), Seedream 5.0 Pro, GPT Image 2.5 Flare, GPT Image 2.5 Sunburst가 안내되어 있습니다. 한국어 Hub 홈페이지에도 동일한 4개 모델이 안내되어 있습니다.

### 각 컷의 길이는 얼마나 설정할 수 있나요?

각 컷은 4초에서 30초까지 설정할 수 있습니다.

### 이미지를 다시 생성하면 크레딧이 소모되나요?

네. 클릭하기 전에 버튼에 표시된 크레딧 수량을 확인하세요.

### <b>이제 막 시작하시는 분들을 위해</b>

Xconda는 신규 가입자에게 500 크레딧을 제공합니다. 현재 진행 중인 프로모션은 Xconda News에서 확인하세요.

## <b>다음 편 예고</b>

다음 글에서는 여러 캐릭터가 등장하는 장면에서 움직임이 꼬이지 않도록, <b>Blocking Board에서 퍼펫 영상을 만들어 블로킹을 설정하는 방법</b>을 다룰 예정입니다.

## <b>AI Video Production Course series</b>

- EP.00 전체 그림: 하나의 시나리오에서 완성된 영상까지
- EP.02 레퍼런스: Xconda Turn으로 360도 세트 구축하기
- EP.03 스토리보드: FLEXBOARD로 만드는 컷별 스토리보드 (이번 글)
- EP.04 블로킹: Blocking Board로 블로킹 설정하기 (공개 예정)
- EP.05 영상 생성: Seedance에 입력해야 할 4가지 (공개 예정)

👉 Xconda 시작하기: [https://www.Xconda.ai/](https://www.xconda.ai/)

도입 및 협업 문의는 아래로 연락해 주세요.

- Email: [cubeberry@cuberry.kr](mailto:cubeberry@cuberry.kr)
- Phone: +82-70-8095-2302 (평일 10:00 AM – 5:00 PM KST)

긴 글 읽어주셔서 감사합니다!`,title_ko:`AI 영상 스토리보드: 7단계로 배우는 FLEXBOARD 사용법`,translatedAt:`2026-12-15`}]},k={aiVisibilityScore:41,auditScore:74,avgPosition:null,competitor:`nerdbot.com`,issueCount:3,keywordOpportunities:9,keywords:[{aiOverview:`shown · not cited`,difficulty:45,keyword:`ai storyboard generator`,position:`>30`,volume:`880/mo`},{aiOverview:`shown · not cited`,difficulty:37,keyword:`script to storyboard ai`,position:`>30`,volume:`30/mo`},{aiOverview:`shown · not cited`,difficulty:17,keyword:`storyboard software for filmmakers`,position:`>30`,volume:`10/mo`}],note:{en:`SE Ranking connection pending — no SE Ranking numbers yet. The numbers below are measured by Rankify (scan and rankings checked Dec 3, 2026).`,ko:`SE Ranking 연동 대기 — SE Ranking 수치는 아직 없습니다. 아래 숫자는 Rankify 실측(2026-12-03 스캔·순위 확인)입니다.`},page1:0,previous:null,seoScore:22,seoScoreBreakdown:{content:0,contentMax:20,siteHealth:22,siteHealthMax:30,visibility:0,visibilityMax:50},source:`rankify`,status:`rankify`,top10:0,trackedKeywords:3,trend:[{date:`2026-12-03`,seoScore:22}],updatedAt:`2026-12-03`,visibility:null,gsc:{source:`google_search_console`,property:`https://hub.xconda.ai/`,period:`2026-10-31~2026-11-30`,searchType:`web`,updatedAt:`2026-12-03`,clicks:15,impressions:520,ctr:2.9,avgPosition:6.9,queries:[{query:`엑스콘다`,clicks:3,impressions:91,ctr:3.3,position:3.1},{query:`opuscar 98`,clicks:1,impressions:4,ctr:25,position:11.3},{query:`opuscar98`,clicks:1,impressions:1,ctr:100,position:33},{query:`xconda`,clicks:0,impressions:55,ctr:0,position:4.5},{query:`flexboard`,clicks:0,impressions:13,ctr:0,position:34.2}],pages:[{page:`https://hub.xconda.ai/`,clicks:6,impressions:172,ctr:3.5,position:3.3},{page:`https://hub.xconda.ai/en/post/opus-5-5-github-trending/`,clicks:2,impressions:17,ctr:11.8,position:10},{page:`https://hub.xconda.ai/qna/what-is-xconda/`,clicks:1,impressions:53,ctr:1.9,position:3.8},{page:`https://hub.xconda.ai/qna/company-business-info/`,clicks:1,impressions:10,ctr:10,position:2.7},{page:`https://hub.xconda.ai/notice/kocca-ai-webdrama-showcase/`,clicks:1,impressions:6,ctr:16.7,position:3}],queryCount:28,shownQueryClicks:5,shownQueryImpressions:199}},ke=`https://docs.google.com/spreadsheets/d/1XKUuIWapeVTnmbXXkqZKfsTAxmcLGahaxJ6EE3TmUWg/edit?gid=1566450535#gid=1566450535`,Ae=[{id:`gcal`,hash:`gcal-h`,labelKey:`navCal`},{id:`search`,hash:`search-h`,labelKey:`navSearch`},{id:`analytics`,hash:`analytics-h`,labelKey:`navAnalytics`},{id:`request`,hash:`geoRun-h`,labelKey:`navRequest`},{id:`content`,hash:`content-h`,labelKey:`navContent`},{id:`collab`,hash:`collab-h`,labelKey:`navCollab`}],je=Ae.map(e=>e.id),Me={"gcal-h":`gcal`,"search-h":`search`,"geoMeasure-h":`search`,"seo-h":`search`,"analytics-h":`analytics`,"geoRun-h":`request`,"content-h":`content`,"collab-h":`collab`};function Ne(){try{return Me[window.location.hash.slice(1)]||`gcal`}catch{return`gcal`}}function Pe(){let[e,t]=(0,l.useState)(()=>{try{let e=localStorage.getItem(`xconda-mkt-lang`);return e===`en`||e===`ko`?e:`ko`}catch{return`ko`}}),[n,r]=(0,l.useState)(Ne),[i,a]=(0,l.useState)(()=>Object.fromEntries(je.map(e=>[e,!0]))),[o,s]=(0,l.useState)(Ee),[c,u]=(0,l.useState)(k),[d,f]=(0,l.useState)(we),[p,v]=(0,l.useState)(De),[y,b]=(0,l.useState)(Te),[x,ee]=(0,l.useState)(Oe);(0,l.useEffect)(()=>{document.documentElement.lang=e===`en`?`en`:`ko`,document.title=h(e,`docTitle`);try{localStorage.setItem(`xconda-mkt-lang`,e)}catch{}},[e]),(0,l.useEffect)(()=>{fetch(`./geo-data.json`,{cache:`no-store`}).then(e=>e.ok?e.json():null).then(e=>{e&&s(e)}).catch(()=>{}),fetch(`./seo-data.json`,{cache:`no-store`}).then(e=>e.ok?e.json():null).then(e=>{e&&u(e)}).catch(()=>{}),fetch(`./analytics-data.json`,{cache:`no-store`}).then(e=>e.ok?e.json():null).then(e=>{e&&f(e)}).catch(()=>{}),fetch(`./marketing-ops-data.json`,{cache:`no-store`}).then(e=>e.ok?e.json():null).then(e=>{e&&v(e)}).catch(()=>{}),fetch(`./content-data.json`,{cache:`no-store`}).then(e=>e.ok?e.json():null).then(e=>{e&&b(e)}).catch(()=>{}),fetch(`./mhw-articles.json`,{cache:`no-store`}).then(e=>e.ok?e.json():null).then(e=>{e&&ee(e)}).catch(()=>{})},[]);function C(e){let t=Ae.find(t=>t.id===e)||Ae[0];r(t.id);try{window.history.replaceState(null,``,`#${t.hash}`)}catch{}window.scrollTo(0,0)}(0,l.useEffect)(()=>{function e(){r(Ne())}return window.addEventListener(`hashchange`,e),()=>window.removeEventListener(`hashchange`,e)},[]);let w=o.latest.brands[0].rate,T=o.latest.date.slice(5).replace(`-`,`/`);return(0,m.jsxs)(`div`,{className:`mx-auto max-w-[1080px] px-5 pt-7 pb-14`,children:[(0,m.jsxs)(`header`,{className:`mb-[26px]`,children:[(0,m.jsxs)(`div`,{className:`flex items-start justify-between gap-4`,children:[(0,m.jsxs)(`h1`,{className:`m-0 mb-2 min-w-0 flex-1 text-[30px] leading-[1.25] font-bold tracking-[-0.01em] text-zinc-900`,children:[(0,m.jsx)(`span`,{className:`text-amber-700`,children:`XCONDA`}),` `,h(e,`docTitle`).replace(/^XCONDA\s*/,``)]}),(0,m.jsxs)(`div`,{className:`mt-0.5 inline-flex flex-none items-center gap-0.5 rounded-full border border-zinc-200 bg-white p-[3px]`,role:`group`,"aria-label":`Language / 언어`,children:[(0,m.jsx)(`button`,{type:`button`,id:`langKo`,"aria-pressed":e===`ko`,onClick:()=>t(`ko`),className:`min-h-8 cursor-pointer rounded-full border-0 px-3 py-1.5 text-[13.5px] font-bold ${e===`ko`?`bg-amber-50 text-amber-800`:`bg-transparent text-zinc-500`}`,children:`한`}),(0,m.jsx)(`span`,{className:`text-xs text-zinc-200 select-none`,"aria-hidden":`true`,children:`|`}),(0,m.jsx)(`button`,{type:`button`,id:`langEn`,"aria-pressed":e===`en`,onClick:()=>t(`en`),className:`min-h-8 cursor-pointer rounded-full border-0 px-3 py-1.5 text-[13.5px] font-bold ${e===`en`?`bg-amber-50 text-amber-800`:`bg-transparent text-zinc-500`}`,children:`EN`})]})]}),(0,m.jsxs)(`p`,{className:`m-0 mb-4 text-[15px] text-zinc-500`,children:[(0,m.jsx)(g,{lang:e,k:`subtitleText`}),` ·`,` `,(0,m.jsx)(`a`,{href:ke,target:`_blank`,rel:`noopener`,className:`font-semibold no-underline hover:underline`,children:h(e,`openSheet`)})]}),(0,m.jsx)(`div`,{className:`flex flex-wrap gap-2 rounded-[10px] border border-zinc-200 bg-white px-3.5 py-3`,"aria-label":h(e,`statusAria`),children:(0,m.jsx)(`span`,{className:`inline-flex items-baseline gap-1.5 rounded-full bg-zinc-100 px-3 py-1.5 text-sm`,children:e===`ko`?(0,m.jsxs)(m.Fragment,{children:[`GEO 측정 · Gemini `,(0,m.jsxs)(`b`,{className:`text-[17px] text-amber-700`,children:[w,`%`]}),` (`,T,`)`]}):(0,m.jsxs)(m.Fragment,{children:[`GEO measurement · Gemini `,(0,m.jsxs)(`b`,{className:`text-[17px] text-amber-700`,children:[w,`%`]}),` (`,o.latest.date,`)`]})})})]}),(0,m.jsx)(`nav`,{className:`mb-1 flex gap-2 overflow-x-auto pb-1 whitespace-nowrap`,role:`tablist`,"aria-label":h(e,`tabNavAria`),children:Ae.map(t=>(0,m.jsx)(`button`,{type:`button`,role:`tab`,id:`${t.id}-tab`,"aria-selected":n===t.id,"aria-controls":`${t.id}-panel`,onClick:()=>C(t.id),className:`flex-none cursor-pointer rounded-full border px-3.5 py-[7px] text-[13.5px] font-bold ${n===t.id?`border-amber-600 bg-amber-50 text-amber-800`:`border-zinc-200 bg-white text-zinc-900 hover:border-amber-600 hover:text-amber-800`}`,children:h(e,t.labelKey)},t.id))}),(0,m.jsxs)(`div`,{role:`tabpanel`,id:`${n}-panel`,"aria-labelledby":`${n}-tab`,children:[n===`gcal`?(0,m.jsx)(_,{id:`gcal-h`,title:h(e,`gcalTitle`),note:h(e,`gcalNote`),noteExtra:(0,m.jsx)(`p`,{className:`mt-2.5 mb-0 text-sm text-zinc-500`,children:`일정은 한글·영문 병기로 표시됩니다. / Events are shown in Korean and English.`}),open:i.gcal,onToggle:()=>a(e=>({...e,gcal:!e.gcal})),children:(0,m.jsx)(Ce,{lang:e})}):null,n===`search`?(0,m.jsxs)(_,{id:`search-h`,title:h(e,`searchTitle`),note:h(e,`searchNote`),open:i.search,onToggle:()=>a(e=>({...e,search:!e.search})),children:[(0,m.jsxs)(`h3`,{className:`mb-3 mt-1 flex flex-wrap items-center gap-2 text-[18px] font-bold text-zinc-900`,children:[h(e,`searchGeoSub`),(0,m.jsx)(`span`,{className:`rounded-full bg-amber-100 px-2.5 py-0.5 text-[12.5px] font-bold text-amber-800`,children:h(e,`searchGeoBadge`)})]}),(0,m.jsx)(_e,{lang:e,geo:o}),(0,m.jsxs)(`div`,{className:`mt-10 border-t border-zinc-200 pt-6`,children:[(0,m.jsxs)(`h3`,{className:`mb-3 mt-1 flex flex-wrap items-center gap-2 text-[18px] font-bold text-zinc-900`,children:[h(e,`searchSeoSub`),(0,m.jsx)(`span`,{className:`rounded-full bg-zinc-100 px-2.5 py-0.5 text-[12.5px] font-bold text-zinc-600`,children:h(e,`searchSeoBadge`)})]}),(0,m.jsx)(xe,{lang:e,seo:c})]})]}):null,n===`analytics`?(0,m.jsx)(_,{id:`analytics-h`,title:h(e,`analyticsTitle`),note:h(e,`analyticsNote`),open:i.analytics,onToggle:()=>a(e=>({...e,analytics:!e.analytics})),children:(0,m.jsx)(S,{lang:e,analytics:d})}):null,n===`request`?(0,m.jsx)(ye,{lang:e}):null,n===`content`?(0,m.jsx)(_,{id:`content-h`,title:h(e,`contentTitle`),note:h(e,`contentNote`),open:i.content,onToggle:()=>a(e=>({...e,content:!e.content})),children:(0,m.jsx)(fe,{lang:e,content:y,geo:o,ops:p,articles:x,sheetUrl:ke})}):null,n===`collab`?(0,m.jsx)(_,{id:`collab-h`,title:h(e,`collabSummaryTitle`),note:h(e,`collabSummaryNote`),open:i.collab,onToggle:()=>a(e=>({...e,collab:!e.collab})),children:(0,m.jsx)(O,{lang:e})}):null]}),(0,m.jsxs)(`footer`,{className:`mt-12 border-t border-zinc-200 pt-[18px] text-sm text-zinc-500`,children:[(0,m.jsx)(`p`,{className:`my-1`,children:h(e,`footerDate`)}),(0,m.jsxs)(`p`,{className:`my-1`,children:[(0,m.jsx)(g,{lang:e,k:`footerSheetLabel`}),` `,(0,m.jsx)(`a`,{href:ke,target:`_blank`,rel:`noopener`,children:h(e,`footerSheetName`)})]})]})]})}(0,u.createRoot)(document.getElementById(`root`)).render((0,m.jsx)(l.StrictMode,{children:(0,m.jsx)(Pe,{})}));