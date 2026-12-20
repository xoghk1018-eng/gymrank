var Dm=()=>{};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Am=function(r){let e=[],t=0;for(let n=0;n<r.length;n++){let s=r.charCodeAt(n);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&n+1<r.length&&(r.charCodeAt(n+1)&64512)===56320?(s=65536+((s&1023)<<10)+(r.charCodeAt(++n)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},AT=function(r){let e=[],t=0,n=0;for(;t<r.length;){let s=r[t++];if(s<128)e[n++]=String.fromCharCode(s);else if(s>191&&s<224){let i=r[t++];e[n++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){let i=r[t++],a=r[t++],o=r[t++],c=((s&7)<<18|(i&63)<<12|(a&63)<<6|o&63)-65536;e[n++]=String.fromCharCode(55296+(c>>10)),e[n++]=String.fromCharCode(56320+(c&1023))}else{let i=r[t++],a=r[t++];e[n++]=String.fromCharCode((s&15)<<12|(i&63)<<6|a&63)}}return e.join("")},bm={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(r,e){if(!Array.isArray(r))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,n=[];for(let s=0;s<r.length;s+=3){let i=r[s],a=s+1<r.length,o=a?r[s+1]:0,c=s+2<r.length,l=c?r[s+2]:0,B=i>>2,f=(i&3)<<4|o>>4,g=(o&15)<<2|l>>6,_=l&63;c||(_=64,a||(g=64)),n.push(t[B],t[f],t[g],t[_])}return n.join("")},encodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(r):this.encodeByteArray(Am(r),e)},decodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(r):AT(this.decodeStringToByteArray(r,e))},decodeStringToByteArray(r,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,n=[];for(let s=0;s<r.length;){let i=t[r.charAt(s++)],o=s<r.length?t[r.charAt(s)]:0;++s;let l=s<r.length?t[r.charAt(s)]:64;++s;let f=s<r.length?t[r.charAt(s)]:64;if(++s,i==null||o==null||l==null||f==null)throw new jB;let g=i<<2|o>>4;if(n.push(g),l!==64){let _=o<<4&240|l>>2;if(n.push(_),f!==64){let p=l<<6&192|f;n.push(p)}}}return n},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let r=0;r<this.ENCODED_VALS.length;r++)this.byteToCharMap_[r]=this.ENCODED_VALS.charAt(r),this.charToByteMap_[this.byteToCharMap_[r]]=r,this.byteToCharMapWebSafe_[r]=this.ENCODED_VALS_WEBSAFE.charAt(r),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[r]]=r,r>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(r)]=r,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(r)]=r)}}},jB=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},bT=function(r){let e=Am(r);return bm.encodeByteArray(e,!0)},Aa=function(r){return bT(r).replace(/\./g,"")},Nu=function(r){try{return bm.decodeString(r,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function JB(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vT=()=>JB().__FIREBASE_DEFAULTS__,ST=()=>{if(typeof process>"u"||typeof process.env>"u")return;let r=process.env.__FIREBASE_DEFAULTS__;if(r)return JSON.parse(r)},RT=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,PT=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,Im=new Set;function HB(r){Im.has(r)||(Im.add(r),console.warn(`[@firebase/util] ${r}`))}function NT(r){if(typeof r!="string")return!1;let e=PT.exec(r);if(!e)return!1;let t=Number(e[1]);return t>=1&&t<=65535}function OT(r){if(!r||typeof r!="object"||Array.isArray(r))return;let e=r;if("forceEnvironment"in e&&(HB("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){let t=typeof location<"u"&&location?location.hostname:document.location?.hostname;if(!t||!RT.test(t))HB(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${t||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(let n of Object.keys(e.emulatorHosts)){let s=e.emulatorHosts[n];NT(s)||(HB(`Ignoring \`emulatorHosts.${n}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(s)}' is not a loopback host, so '${n}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[n])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}var xT=()=>{if(typeof document>"u")return;let r;try{r=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=r&&Nu(r[1]);return e?OT(JSON.parse(e)):void 0},zB=()=>{try{return Dm()||vT()||ST()||xT()}catch(r){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${r}`);return}};var vm=()=>zB()?.config,Sm=r=>zB()?.[`_${r}`];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $s=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,n)=>{t?this.reject(t):this.resolve(n),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,n))}}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rm(r,e){if(r.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},n=e||"demo-project",s=r.iat||0,i=r.sub||r.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let a={iss:`https://securetoken.google.com/${n}`,aud:n,iat:s,exp:s+3600,auth_time:s,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}},...r};return[Aa(JSON.stringify(t)),Aa(JSON.stringify(a)),""].join(".")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qe(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Pm(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(qe())}function Nm(){let r=zB()?.forceEnvironment;if(r==="node")return!0;if(r==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function Om(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function xm(){let r=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof r=="object"&&r.id!==void 0}function Fm(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Lm(){let r=qe();return r.indexOf("MSIE ")>=0||r.indexOf("Trident/")>=0}function WB(){return!Nm()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function QB(){return!Nm()&&!!navigator.userAgent&&(navigator.userAgent.includes("Safari")||navigator.userAgent.includes("WebKit"))&&!navigator.userAgent.includes("Chrome")}function Ou(){try{return typeof indexedDB=="object"}catch{return!1}}function km(){return new Promise((r,e)=>{try{let t=!0,n="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(n);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(n),r(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{e(s.error?.message||"")}}catch(t){e(t)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var FT="FirebaseError",yt=class r extends Error{constructor(e,t,n){super(t),this.code=e,this.customData=n,this.name=FT,Object.setPrototypeOf(this,r.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Dn.prototype.create)}},Dn=class{constructor(e,t,n){this.service=e,this.serviceName=t,this.errors=n}create(e,...t){let n=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],a=i?LT(i,n):"Error",o=`${this.serviceName}: ${a} (${s}).`;return new yt(s,o,n)}};function LT(r,e){try{let t=0,n="";for(;t<r.length;){let s=r.indexOf("{$",t);if(s===-1){n+=r.substring(t);break}let i=r.indexOf("}",s+2);if(i===-1){n+=r.substring(t);break}let a=r.substring(s+2,i),o=e[a];n+=r.substring(t,s)+(o!=null?String(o):`<${a}?>`),t=i+1}return n}catch{return r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wt(r,e){if(r===e)return!0;let t=Object.keys(r),n=Object.keys(e);for(let s of t){if(!n.includes(s))return!1;let i=r[s],a=e[s];if(Tm(i)&&Tm(a)){if(!wt(i,a))return!1}else if(i!==a)return!1}for(let s of n)if(!t.includes(s))return!1;return!0}function Tm(r){return r!==null&&typeof r=="object"}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xu(r){let e=[];for(let[t,n]of Object.entries(r))Array.isArray(n)?n.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(n));return e.length?"&"+e.join("&"):""}function Ys(r){let e={};return r.replace(/^\?/,"").split("&").forEach(n=>{if(n){let[s,i]=n.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function Xs(r){let e=r.indexOf("?");if(!e)return"";let t=r.indexOf("#",e);return r.substring(e,t>0?t:void 0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vm(r,e){let t=new KB(r,e);return t.subscribe.bind(t)}var KB=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(n=>{this.error(n)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,n){let s;if(e===void 0&&t===void 0&&n===void 0)throw new Error("Missing Observer.");kT(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:n},s.next===void 0&&(s.next=qB),s.error===void 0&&(s.error=qB),s.complete===void 0&&(s.complete=qB);let i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(n){typeof console<"u"&&console.error&&console.error(n)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function kT(r,e){if(typeof r!="object"||r===null)return!1;for(let t of e)if(t in r&&typeof r[t]=="function")return!0;return!1}function qB(){}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var MR=4*60*60*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function De(r){return r&&r._delegate?r._delegate:r}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rr(r){try{return(r.startsWith("http://")||r.startsWith("https://")?new URL(r).hostname:r).endsWith(".cloudworkstations.dev")}catch{return!1}}async function ba(r){return(await fetch(r,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vt=class{constructor(e,t,n){this.name=e,this.instanceFactory=t,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zr="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $B=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let n=new $s;if(this.instancesDeferred.set(t,n),this.isInitialized(t)||this.shouldAutoInitialize())try{let s=this.getOrInitializeService({instanceIdentifier:t});s&&n.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),n=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(s){if(n)return null;throw s}else{if(n)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(MT(e))try{this.getOrInitializeService({instanceIdentifier:zr})}catch{}for(let[t,n]of this.instancesDeferred.entries()){let s=this.normalizeInstanceIdentifier(t);try{let i=this.getOrInitializeService({instanceIdentifier:s});n.resolve(i)}catch{}}}}clearInstance(e=zr){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=zr){return this.instances.has(e)}getOptions(e=zr){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,n=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(n))throw Error(`${this.name}(${n}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let s=this.getOrInitializeService({instanceIdentifier:n,options:t});for(let[i,a]of this.instancesDeferred.entries()){let o=this.normalizeInstanceIdentifier(i);n===o&&a.resolve(s)}return s}onInit(e,t){let n=this.normalizeInstanceIdentifier(t),s=this.onInitCallbacks.get(n)??new Set;s.add(e),this.onInitCallbacks.set(n,s);let i=this.instances.get(n);return i&&e(i,n),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){let n=this.onInitCallbacks.get(t);if(n)for(let s of n)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let n=this.instances.get(e);if(!n&&this.component&&(n=this.component.instanceFactory(this.container,{instanceIdentifier:VT(e),options:t}),this.instances.set(e,n),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(n,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,n)}catch{}return n||null}normalizeInstanceIdentifier(e=zr){return this.component?this.component.multipleInstances?e:zr:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function VT(r){return r===zr?void 0:r}function MT(r){return r.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fu=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new $B(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mm;(function(r){r.LAZY="LAZY",r.EAGER="EAGER",r.EXPLICIT="EXPLICIT"})(Mm||(Mm={}));var Gm;(function(r){r.PUBLIC="PUBLIC",r.PRIVATE="PRIVATE",r.VERSION="VERSION"})(Gm||(Gm={}));/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var GT=[],fe;(function(r){r[r.DEBUG=0]="DEBUG",r[r.VERBOSE=1]="VERBOSE",r[r.INFO=2]="INFO",r[r.WARN=3]="WARN",r[r.ERROR=4]="ERROR",r[r.SILENT=5]="SILENT"})(fe||(fe={}));var UT={debug:fe.DEBUG,verbose:fe.VERBOSE,info:fe.INFO,warn:fe.WARN,error:fe.ERROR,silent:fe.SILENT},HT=fe.INFO,qT={[fe.DEBUG]:"log",[fe.VERBOSE]:"log",[fe.INFO]:"info",[fe.WARN]:"warn",[fe.ERROR]:"error"},jT=(r,e,...t)=>{if(e<r.logLevel)return;let n=new Date().toISOString(),s=qT[e];if(s)console[s](`[${n}]  ${r.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},sr=class{constructor(e){this.name=e,this._logLevel=HT,this._logHandler=jT,this._userLogHandler=null,GT.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in fe))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?UT[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,fe.DEBUG,...e),this._logHandler(this,fe.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,fe.VERBOSE,...e),this._logHandler(this,fe.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,fe.INFO,...e),this._logHandler(this,fe.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,fe.WARN,...e),this._logHandler(this,fe.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,fe.ERROR,...e),this._logHandler(this,fe.ERROR,...e)}};var KT=(r,e)=>e.some(t=>r instanceof t),Um,Hm;function JT(){return Um||(Um=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function zT(){return Hm||(Hm=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var qm=new WeakMap,XB=new WeakMap,jm=new WeakMap,YB=new WeakMap,eh=new WeakMap;function WT(r){let e=new Promise((t,n)=>{let s=()=>{r.removeEventListener("success",i),r.removeEventListener("error",a)},i=()=>{t(nn(r.result)),s()},a=()=>{n(r.error),s()};r.addEventListener("success",i),r.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&qm.set(t,r)}).catch(()=>{}),eh.set(e,r),e}function QT(r){if(XB.has(r))return;let e=new Promise((t,n)=>{let s=()=>{r.removeEventListener("complete",i),r.removeEventListener("error",a),r.removeEventListener("abort",a)},i=()=>{t(),s()},a=()=>{n(r.error||new DOMException("AbortError","AbortError")),s()};r.addEventListener("complete",i),r.addEventListener("error",a),r.addEventListener("abort",a)});XB.set(r,e)}var ZB={get(r,e,t){if(r instanceof IDBTransaction){if(e==="done")return XB.get(r);if(e==="objectStoreNames")return r.objectStoreNames||jm.get(r);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return nn(r[e])},set(r,e,t){return r[e]=t,!0},has(r,e){return r instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in r}};function Km(r){ZB=r(ZB)}function $T(r){return r===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let n=r.call(Lu(this),e,...t);return jm.set(n,e.sort?e.sort():[e]),nn(n)}:zT().includes(r)?function(...e){return r.apply(Lu(this),e),nn(qm.get(this))}:function(...e){return nn(r.apply(Lu(this),e))}}function YT(r){return typeof r=="function"?$T(r):(r instanceof IDBTransaction&&QT(r),KT(r,JT())?new Proxy(r,ZB):r)}function nn(r){if(r instanceof IDBRequest)return WT(r);if(YB.has(r))return YB.get(r);let e=YT(r);return e!==r&&(YB.set(r,e),eh.set(e,r)),e}var Lu=r=>eh.get(r);function zm(r,e,{blocked:t,upgrade:n,blocking:s,terminated:i}={}){let a=indexedDB.open(r,e),o=nn(a);return n&&a.addEventListener("upgradeneeded",c=>{n(nn(a.result),c.oldVersion,c.newVersion,nn(a.transaction),c)}),t&&a.addEventListener("blocked",c=>t(c.oldVersion,c.newVersion,c)),o.then(c=>{i&&c.addEventListener("close",()=>i()),s&&c.addEventListener("versionchange",l=>s(l.oldVersion,l.newVersion,l))}).catch(()=>{}),o}var XT=["get","getKey","getAll","getAllKeys","count"],ZT=["put","add","delete","clear"],th=new Map;function Jm(r,e){if(!(r instanceof IDBDatabase&&!(e in r)&&typeof e=="string"))return;if(th.get(e))return th.get(e);let t=e.replace(/FromIndex$/,""),n=e!==t,s=ZT.includes(t);if(!(t in(n?IDBIndex:IDBObjectStore).prototype)||!(s||XT.includes(t)))return;let i=async function(a,...o){let c=this.transaction(a,s?"readwrite":"readonly"),l=c.store;return n&&(l=l.index(o.shift())),(await Promise.all([l[t](...o),s&&c.done]))[0]};return th.set(e,i),i}Km(r=>({...r,get:(e,t,n)=>Jm(e,t)||r.get(e,t,n),has:(e,t)=>!!Jm(e,t)||r.has(e,t)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rh=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(e0(t)){let n=t.getImmediate();return`${n.library}/${n.version}`}else return null}).filter(t=>t).join(" ")}};function e0(r){return r.getComponent()?.type==="VERSION"}var sh="@firebase/app",Wm="0.16.8";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rn=new sr("@firebase/app"),t0="@firebase/app-compat",n0="@firebase/analytics-compat",r0="@firebase/analytics",s0="@firebase/app-check-compat",i0="@firebase/app-check",a0="@firebase/auth",o0="@firebase/auth-compat",u0="@firebase/crashlytics",c0="@firebase/database",l0="@firebase/data-connect",B0="@firebase/database-compat",h0="@firebase/functions",f0="@firebase/functions-compat",d0="@firebase/installations",p0="@firebase/installations-compat",g0="@firebase/messaging",C0="@firebase/messaging-compat",m0="@firebase/performance",E0="@firebase/performance-compat",_0="@firebase/remote-config",y0="@firebase/remote-config-compat",w0="@firebase/storage",D0="@firebase/storage-compat",I0="@firebase/firestore",T0="@firebase/ai",A0="@firebase/firestore-compat",b0="firebase",v0="13.5.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var S0="[DEFAULT]",R0={[sh]:"fire-core",[t0]:"fire-core-compat",[r0]:"fire-analytics",[n0]:"fire-analytics-compat",[i0]:"fire-app-check",[s0]:"fire-app-check-compat",[a0]:"fire-auth",[o0]:"fire-auth-compat",[u0]:"fire-cls",[c0]:"fire-rtdb",[l0]:"fire-data-connect",[B0]:"fire-rtdb-compat",[h0]:"fire-fn",[f0]:"fire-fn-compat",[d0]:"fire-iid",[p0]:"fire-iid-compat",[g0]:"fire-fcm",[C0]:"fire-fcm-compat",[m0]:"fire-perf",[E0]:"fire-perf-compat",[_0]:"fire-rc",[y0]:"fire-rc-compat",[w0]:"fire-gcs",[D0]:"fire-gcs-compat",[I0]:"fire-fst",[A0]:"fire-fst-compat",[T0]:"fire-vertex","fire-js":"fire-js",[b0]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ih=new Map,P0=new Map,ah=new Map;function Qm(r,e){try{r.container.addComponent(e)}catch(t){rn.debug(`Component ${e.name} failed to register with FirebaseApp ${r.name}`,t)}}function ar(r){let e=r.name;if(ah.has(e))return rn.debug(`There were multiple attempts to register component ${e}.`),!1;ah.set(e,r);for(let t of ih.values())Qm(t,r);for(let t of P0.values())Qm(t,r);return!0}function Vu(r,e){let t=r.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),r.container.getProvider(e)}function St(r){return r==null?!1:r.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var N0={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},ir=new Dn("app","Firebase",N0);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var oh=class{constructor(e,t,n){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=n,this.container.addComponent(new Vt("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw ir.create("app-deleted",{appName:this._name})}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zs=v0;function O0(r,e={}){let t=r;typeof e!="object"&&(e={name:e});let n={name:S0,automaticDataCollectionEnabled:!0,...e},s=n.name;if(typeof s!="string"||!s)throw ir.create("bad-app-name",{appName:String(s)});if(t||(t=vm()),!t)throw ir.create("no-options");let i=ih.get(s);if(i)if(wt(t,i.options)){if(wt(n,i.config))return i;throw ir.create("duplicate-app",{appName:s,mismatchedParam:"config",oldValue:JSON.stringify(i.config),newValue:JSON.stringify(n)})}else throw ir.create("duplicate-app",{appName:s,mismatchedParam:"options",oldValue:JSON.stringify(i.options),newValue:JSON.stringify(t)});let a=new Fu(s);for(let c of ah.values())a.addComponent(c);let o=new oh(t,n,a);return ih.set(s,o),o}function Jt(r,e,t){let n=R0[r]??r;t&&(n+=`-${t}`);let s=n.match(/\s|\//),i=e.match(/\s|\//);if(s||i){let a=[`Unable to register library "${n}" with version "${e}":`];s&&a.push(`library name "${n}" contains illegal characters (whitespace or "/")`),s&&i&&a.push("and"),i&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),rn.warn(a.join(" "));return}ar(new Vt(`${n}-version`,()=>({library:n,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var x0="firebase-heartbeat-database",F0=1,va="firebase-heartbeat-store",nh=null;function Zm(){return nh||(nh=zm(x0,F0,{upgrade:(r,e)=>{switch(e){case 0:try{r.createObjectStore(va)}catch(t){console.warn(t)}}}}).catch(r=>{throw ir.create("idb-open",{originalErrorMessage:r.message})})),nh}async function L0(r){try{let t=(await Zm()).transaction(va),n=await t.objectStore(va).get(eE(r));return await t.done,n}catch(e){if(e instanceof yt)rn.warn(e.message);else{let t=ir.create("idb-get",{originalErrorMessage:e?.message});rn.warn(t.message)}}}async function $m(r,e){try{let n=(await Zm()).transaction(va,"readwrite");await n.objectStore(va).put(e,eE(r)),await n.done}catch(t){if(t instanceof yt)rn.warn(t.message);else{let n=ir.create("idb-set",{originalErrorMessage:t?.message});rn.warn(n.message)}}}function eE(r){return`${r.name}!${r.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var k0=1024,V0=30,uh=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new ch(t),this._heartbeatsCachePromise=this._storage.read().then(n=>(this._heartbeatsCache=n,n))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),n=Ym();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===n||this._heartbeatsCache.heartbeats.some(s=>s.date===n))return;if(this._heartbeatsCache.heartbeats.push({date:n,agent:t}),this._heartbeatsCache.heartbeats.length>V0){let s=G0(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(s,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){rn.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=Ym(),{heartbeatsToSend:t,unsentEntries:n}=M0(this._heartbeatsCache.heartbeats),s=Aa(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,n.length>0?(this._heartbeatsCache.heartbeats=n,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(e){return rn.warn(e),""}}};function Ym(){return new Date().toISOString().substring(0,10)}function M0(r,e=k0){let t=[],n=r.slice();for(let s of r){let i=t.find(a=>a.agent===s.agent);if(i){if(i.dates.push(s.date),Xm(t)>e){i.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),Xm(t)>e){t.pop();break}n=n.slice(1)}return{heartbeatsToSend:t,unsentEntries:n}}var ch=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Ou()?km().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await L0(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let n=await this.read();return $m(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let n=await this.read();return $m(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:[...n.heartbeats,...e.heartbeats]})}else return}};function Xm(r){return Aa(JSON.stringify({version:2,heartbeats:r})).length}function G0(r){if(r.length===0)return-1;let e=0,t=r[0].date;for(let n=1;n<r.length;n++)r[n].date<t&&(t=r[n].date,e=n);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function U0(r){ar(new Vt("platform-logger",e=>new rh(e),"PRIVATE")),ar(new Vt("heartbeat",e=>new uh(e),"PRIVATE")),Jt(sh,Wm,r),Jt(sh,Wm,"esm2020"),Jt("fire-js","")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lh="firebase-js-sdk-policy",H0=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"],ku,tE=!1;function nE(r){if(!H0.some(t=>r.startsWith(t)&&(r.length===t.length||r.charAt(t.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${r}`);return r}function q0(){if(ku===void 0){ku=null;let r=typeof window<"u"?window.trustedTypes:void 0;if(r?.createPolicy)try{ku=r.createPolicy(lh,{createScriptURL:nE})}catch{tE=!0}}return ku}function rE(r,e){nE(e);let t=q0();if(t){r.src=t.createScriptURL(e);return}try{r.src=e}catch(n){throw tE&&rn.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${lh}" Trusted Types policy. To fix this, add "${lh}" to the trusted-types directive of the page's Content-Security-Policy.`),n}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */U0("");var j0="firebase",K0="13.5.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Jt(j0,K0,"app");/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yE(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var wE=yE,DE=new Dn("auth","Firebase",yE());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hu=new sr("@firebase/auth");function Pa(r,...e){Hu.logLevel<=fe.WARN&&Hu.warn(`Auth (${Zs}): ${r}`,...e)}function Gu(r,...e){Hu.logLevel<=fe.ERROR&&Hu.error(`Auth (${Zs}): ${r}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cr(r,...e){throw xh(r,...e)}function Qr(r,...e){return xh(r,...e)}function qu(r,e,t){let n={...wE(),[e]:t};return new Dn("auth","Firebase",n).create(e,{appName:r.name})}function ur(r){return qu(r,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function xh(r,...e){if(typeof r!="string"){let t=e[0],n=[...e.slice(1)];return n[0]&&(n[0].appName=r.name),r._errorFactory.create(t,...n)}return DE.create(r,...e)}function ee(r,e,...t){if(!r)throw xh(e,...t)}function sn(r){let e="INTERNAL ASSERTION FAILED: "+r;throw Gu(e),new Error(e)}function La(r,e){r||sn(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function z0(){return sE()==="http:"||sE()==="https:"}function sE(){return typeof self<"u"&&self.location?.protocol||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function W0(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(z0()||xm()||"connection"in navigator)?navigator.onLine:!0}function Q0(){if(typeof navigator>"u")return null;let r=navigator;return r.languages&&r.languages[0]||r.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yr=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,La(t>e,"Short delay should be less than long delay!"),this.isMobile=Pm()||Fm()}get(){return W0()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $0(r,e){La(r.emulator,"Emulator should always be set here");let{url:t}=r.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ju=class{static initialize(e,t,n){this.fetchImpl=e,t&&(this.headersImpl=t),n&&(this.responseImpl=n)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;sn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;sn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;sn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Y0={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var X0=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Z0=new Yr(3e4,6e4),IE=new WeakMap;function eA(r){return r instanceof yt?IE.get(r):void 0}function Le(r,e){return r.tenantId&&!e.tenantId?{...e,tenantId:r.tenantId}:e}async function ut(r,e,t,n,s={}){return TE(r,s,async()=>{let i={},a={};n&&(e==="GET"?a=n:i={body:JSON.stringify(n)});let o=xu({...a,key:r.config.apiKey}).slice(1),c=await r._getAdditionalHeaders();c["Content-Type"]="application/json",r.languageCode&&(c["X-Firebase-Locale"]=r.languageCode);let l={method:e,headers:c,...i};return Om()||(l.referrerPolicy="strict-origin-when-cross-origin"),r.emulatorConfig&&rr(r.emulatorConfig.host)&&(l.credentials="include"),ju.fetch()(await AE(r,r.config.apiHost,t,o),l)})}async function TE(r,e,t){r._canInitEmulator=!1;let n={...Y0,...e};try{let s=new Ch(r),i=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();let a=await i.json();if("needConfirmation"in a)throw Ra(r,"account-exists-with-different-credential",a);if(i.ok&&!("errorMessage"in a))return a;{let o=i.ok?a.errorMessage:a.error.message,[c,l]=o.split(" : "),B;if(c==="FEDERATED_USER_ID_ALREADY_LINKED")B=Ra(r,"credential-already-in-use",a);else if(c==="EMAIL_EXISTS")B=Ra(r,"email-already-in-use",a);else if(c==="USER_DISABLED")B=Ra(r,"user-disabled",a);else{let f=n[c]||c.toLowerCase().replace(/[_\s]+/g,"-");B=l?qu(r,f,l):Qr(r,f)}throw i.ok||IE.set(B,i.status),B}}catch(s){if(s instanceof yt)throw s;cr(r,"network-request-failed",{message:String(s)})}}async function lr(r,e,t,n,s={}){let i=await ut(r,e,t,n,s);return"mfaPendingCredential"in i&&cr(r,"multi-factor-auth-required",{_serverResponse:i}),i}async function AE(r,e,t,n){let s=`${e}${t}?${n}`,i=r,a=i.config.emulator?$0(r.config,s):`${r.config.apiScheme}://${s}`;return X0.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(a).toString():a}function tA(r){switch(r){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var Ch=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,n)=>{this.timer=setTimeout(()=>n(Qr(this.auth,"network-request-failed")),Z0.get())})}};function Ra(r,e,t){let n={appName:r.name};t.email&&(n.email=t.email),t.phoneNumber&&(n.phoneNumber=t.phoneNumber);let s=Qr(r,e,n);return s.customData._tokenResponse=t,s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function iE(r){return r!==void 0&&r.enterprise!==void 0}var Ku=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return tA(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function bE(r,e){return ut(r,"GET","/v2/recaptchaConfig",Le(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function nA(r,e){return ut(r,"POST","/v1/accounts:delete",e)}async function Ju(r,e){return ut(r,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Na(r){if(r)try{let e=new Date(Number(r));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function vE(r,e=!1){let t=De(r),n=await t.getIdToken(e),s=Fh(n);ee(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");let i=typeof s.firebase=="object"?s.firebase:void 0,a=i?.sign_in_provider;return{claims:s,token:n,authTime:Na(Bh(s.auth_time)),issuedAtTime:Na(Bh(s.iat)),expirationTime:Na(Bh(s.exp)),signInProvider:a||null,signInSecondFactor:i?.sign_in_second_factor||null}}function Bh(r){return Number(r)*1e3}function Fh(r){let[e,t,n]=r.split(".");if(e===void 0||t===void 0||n===void 0)return Gu("JWT malformed, contained fewer than 3 sections"),null;try{let s=Nu(t);return s?JSON.parse(s):(Gu("Failed to decode base64 JWT payload"),null)}catch(s){return Gu("Caught error parsing JWT payload as JSON",s?.toString()),null}}function aE(r){let e=Fh(r);return ee(e,"internal-error"),ee(typeof e.exp<"u","internal-error"),ee(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ka(r,e,t=!1){if(t)return e;try{return await e}catch(n){throw Lh(n)&&r.auth.currentUser===r&&await r.auth.signOut(),n}}function Lh(r){return r instanceof yt?r.code==="auth/user-disabled"||r.code==="auth/user-token-expired":!1}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mh=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4,this.runId=0}_start(){this.isRunning||(this.isRunning=!0,this.runId++,this.schedule(this.runId))}_stop(){this.isRunning&&(this.isRunning=!1,this.runId++,this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null))}getInterval(e){if(e){let t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;let n=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,n)}}schedule(e,t=!1){if(!this.isRunning||e!==this.runId)return;this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null);let n=this.getInterval(t);this.timerId=setTimeout(async()=>{this.timerId=null,await this.iteration(e)},n)}isRetryableError(e){if(Lh(e))return!1;let t=e?.code;if(t==="auth/network-request-failed"||t==="auth/too-many-requests"||t==="auth/quota-exceeded"||t==="auth/try-again-later")return!0;let n=eA(e);return n!==void 0&&(n===429||n>=500&&n<600)}async iteration(e){if(!(!this.isRunning||e!==this.runId)){try{await this.user.getIdToken(!0)}catch(t){if(!this.isRunning||e!==this.runId)return;this.isRetryableError(t)?this.schedule(e,!0):this._stop();return}this.schedule(e)}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Va=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Na(this.lastLoginAt),this.creationTime=Na(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function zu(r){let e=r.auth,t=await r.getIdToken(),n=await ka(r,Ju(e,{idToken:t}));ee(n?.users.length,e,"internal-error");let s=n.users[0];r._notifyReloadListener(s);let i=s.providerUserInfo?.length?RE(s.providerUserInfo):[],a=rA(r.providerData,i),o=r.isAnonymous,c=!(r.email&&s.passwordHash)&&!a?.length,l=o?c:!1,B={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:a,metadata:new Va(s.createdAt,s.lastLoginAt),isAnonymous:l};Object.assign(r,B)}async function SE(r){let e=De(r);await zu(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function rA(r,e){return[...r.filter(n=>!e.some(s=>s.providerId===n.providerId)),...e]}function RE(r){return r.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function sA(r,e){let t=await TE(r,{},async()=>{let n=xu({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=r.config,a=await AE(r,s,"/v1/token",`key=${i}`),o=await r._getAdditionalHeaders();o["Content-Type"]="application/x-www-form-urlencoded";let c={method:"POST",headers:o,body:n};return r.emulatorConfig&&rr(r.emulatorConfig.host)&&(c.credentials="include"),ju.fetch()(a,c)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function iA(r,e){return ut(r,"POST","/v2/accounts:revokeToken",Le(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Oa=class r{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){ee(e.idToken,"internal-error"),ee(typeof e.idToken<"u","internal-error"),ee(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):aE(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){ee(e.length!==0,"internal-error");let t=aE(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(ee(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:n,refreshToken:s,expiresIn:i}=await sA(e,t);this.updateTokensAndExpiration(n,s,Number(i))}updateTokensAndExpiration(e,t,n){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+n*1e3}static fromJSON(e,t){let{refreshToken:n,accessToken:s,expirationTime:i}=t,a=new r;return n&&(ee(typeof n=="string","internal-error",{appName:e}),a.refreshToken=n),s&&(ee(typeof s=="string","internal-error",{appName:e}),a.accessToken=s),i&&(ee(typeof i=="number","internal-error",{appName:e}),a.expirationTime=i),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new r,this.toJSON())}_performRefresh(){return sn("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function or(r,e){ee(typeof r=="string"||typeof r>"u","internal-error",{appName:e})}var In=class r{constructor({uid:e,auth:t,stsTokenManager:n,...s}){this.providerId="firebase",this.proactiveRefresh=new mh(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=n,this.accessToken=n.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new Va(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){let t=await ka(this,this.stsTokenManager.getToken(this.auth,e));if(ee(t,this.auth,"internal-error"),this.accessToken!==t){this.accessToken=t;try{await this.auth._persistUserIfCurrent(this)}catch(n){Pa(`Failed to persist refreshed token: ${n}`)}this.auth._notifyListenersIfCurrent(this)}return t}getIdTokenResult(e){return vE(this,e)}reload(){return SE(this)}_assign(e){this!==e&&(ee(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(e){let t=new r({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){ee(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let n=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),n=!0),t&&await zu(this),await this.auth._persistUserIfCurrent(this),n&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(St(this.auth.app))return Promise.reject(ur(this.auth));let e=await this.getIdToken();return await ka(this,nA(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){let n=t.displayName??void 0,s=t.email??void 0,i=t.phoneNumber??void 0,a=t.photoURL??void 0,o=t.tenantId??void 0,c=t._redirectEventId??void 0,l=t.createdAt??void 0,B=t.lastLoginAt??void 0,{uid:f,emailVerified:g,isAnonymous:_,providerData:p,stsTokenManager:A}=t;ee(f&&A,e,"internal-error");let R=Oa.fromJSON(this.name,A);ee(typeof f=="string",e,"internal-error"),or(n,e.name),or(s,e.name),ee(typeof g=="boolean",e,"internal-error"),ee(typeof _=="boolean",e,"internal-error"),or(i,e.name),or(a,e.name),or(o,e.name),or(c,e.name),or(l,e.name),or(B,e.name);let H=new r({uid:f,auth:e,email:s,emailVerified:g,displayName:n,isAnonymous:_,photoURL:a,phoneNumber:i,tenantId:o,stsTokenManager:R,createdAt:l,lastLoginAt:B});return p&&Array.isArray(p)&&(H.providerData=p.map(W=>({...W}))),c&&(H._redirectEventId=c),H}static async _fromIdTokenResponse(e,t,n=!1){let s=new Oa;s.updateFromServerResponse(t);let i=new r({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:n});return await zu(i),i}static async _fromGetAccountInfoResponse(e,t,n){let s=t.users[0];ee(s.localId!==void 0,"internal-error");let i=s.providerUserInfo!==void 0?RE(s.providerUserInfo):[],a=!(s.email&&s.passwordHash)&&!i?.length,o=new Oa;o.updateFromIdToken(n);let c=new r({uid:s.localId,auth:e,stsTokenManager:o,isAnonymous:a}),l={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new Va(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!i?.length};return Object.assign(c,l),c}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var oE=new Map;function Wr(r){La(r instanceof Function,"Expected a class definition");let e=oE.get(r);return e?(La(e instanceof r,"Instance stored in cache mismatched with class"),e):(e=new r,oE.set(r,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wu=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};Wu.type="NONE";var Eh=Wu;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hh(r,e,t){return`firebase:${r}:${e}:${t}`}var xa=class r{constructor(e,t,n,s=null){this.persistence=e,this.auth=t,this.userKey=n;let{config:i,name:a}=this.auth;this.fullUserKey=hh(this.userKey,i.apiKey,a),this.fullPersistenceKey=hh("persistence",i.apiKey,a),this.initialUser=s,this.boundEventHandler=()=>{Promise.resolve(t._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){let e=this.initialUser;return this.clearInitialUser(),e}setCurrentUser(e){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,e.toJSON())}async setCurrentUserIfSameUid(e){if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,e.toJSON()),{persisted:!0};let t=await this.persistence._setIf(this.fullUserKey,e.toJSON(),s=>typeof s=="object"&&s!==null&&s.uid===e.uid);if(t.persisted)return{persisted:!0};let n=t.existingValue??null;if(!n||typeof n!="object")return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:In._fromJSON(this.auth,n)}}catch{return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await Ju(this.auth,{idToken:e}).catch(()=>{});return t?In._fromGetAccountInfoResponse(this.auth,t,e):null}return In._fromJSON(this.auth,e)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;this.clearInitialUser();let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,t,n="authUser"){if(!t.length)return new r(Wr(Eh),e,n);let s=hh(n,e.config.apiKey,e.name),i=null,a=null,o=new Set;for(let p of t){let A=null;try{A=await p._get(s)}catch{o.add(p);continue}if(A)try{let R;if(typeof A=="string"){let H=await Ju(e,{idToken:A}).catch(()=>{});if(!H)break;R=await In._fromGetAccountInfoResponse(e,H,A)}else R=In._fromJSON(e,A);i=R,a=p;break}catch{}}let c=new Set,l=(await Promise.all(t.map(async p=>{try{if(p._probeAvailability){let{available:A,timedOut:R}=await p._probeAvailability();if(A)return p;R&&(o.add(p),c.add(p));return}if(await p._isAvailable())return p}catch{return}}))).filter(p=>p),B=l[0]||Wr(Eh),f=null;a&&i&&(a!==B&&(f=i),B=a);let g=c.has(B)?i:null,_=l.filter(p=>p._shouldAllowMigration);return!B._shouldAllowMigration||!_.length&&!c.has(B)?new r(B,e,n,g):(c.has(B)||(B=_[0],f&&await B._set(s,f.toJSON())),await Promise.all(t.map(async p=>{if(p!==B&&!o.has(p))try{await p._remove(s)}catch{}})),new r(B,e,n,g))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function uE(r){let e=r.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(PE(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(aA(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(OE(e))return"Blackberry";if(xE(e))return"Webos";if(oA(e))return"Safari";if((e.includes("chrome/")||uA(e))&&!e.includes("edge/"))return"Chrome";if(NE(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,n=r.match(t);if(n?.length===2)return n[1]}return"Other"}function aA(r=qe()){return/firefox\//i.test(r)}function oA(r=qe()){let e=r.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function uA(r=qe()){return/crios\//i.test(r)}function PE(r=qe()){return/iemobile/i.test(r)}function NE(r=qe()){return/android/i.test(r)}function OE(r=qe()){return/blackberry/i.test(r)}function xE(r=qe()){return/webos/i.test(r)}function cA(r=qe()){return/iphone|ipad|ipod/i.test(r)||/macintosh/i.test(r)&&/mobile/i.test(r)}function lA(){return Lm()&&document.documentMode===10}function BA(r=qe()){return cA(r)||NE(r)||xE(r)||OE(r)||/windows phone/i.test(r)||PE(r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function FE(r,e=[]){let t;switch(r){case"Browser":t=uE(qe());break;case"Worker":t=`${uE(qe())}-${r}`;break;default:t=r}let n=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Zs}/${n}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _h=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let n=i=>new Promise((a,o)=>{try{let c=e(i);a(c)}catch(c){o(c)}});n.onAbort=t,this.queue.push(n);let s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let n of this.queue)await n(e),n.onAbort&&t.push(n.onAbort)}catch(n){t.reverse();for(let s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:n?.message})}}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function hA(r,e={}){return ut(r,"GET","/v2/passwordPolicy",Le(r,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fA=6,yh=class{constructor(e){let t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??fA,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){let n=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;n&&(t.meetsMinPasswordLength=e.length>=n),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let n;for(let s=0;s<e.length;s++)n=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,n>="a"&&n<="z",n>="A"&&n<="Z",n>="0"&&n<="9",this.allowedNonAlphanumericCharacters.includes(n))}updatePasswordCharacterOptionsStatuses(e,t,n,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=n)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wh=class{constructor(e,t,n,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=n,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Qu(this),this.idTokenSubscription=new Qu(this),this.beforeStateQueue=new _h(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=DE,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Wr(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted){try{this.persistenceManager=await xa.create(this,e)}catch(n){Pa(`Failed to initialize persistence: ${n}`),this.persistenceManager=await xa.create(this,[])}finally{this._resolvePersistenceManagerAvailable?.()}if(!this._deleted){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(t)}catch(n){Pa(`Failed to initialize current user: ${n}`)}this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=null;await this.queue(async()=>{if(this._deleted)return;let t=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&!(!this.currentUser&&!t)){if(this.currentUser&&t&&this.currentUser.uid===t.uid){let n=this._currentUser.stsTokenManager.accessToken;if(this._currentUser._assign(t),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired){n!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners();return}e=this._currentUser;return}t&&ee(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(t,!1,!0),this.notifyAuthListeners()}}),e&&!this._deleted&&await e.getIdToken()}async initializeCurrentUserFromIdToken(e){try{let t=await Ju(this,{idToken:e}),n=await In._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(n)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(St(this.app)){let a=this.app.settings.authIdToken;return a?new Promise(o=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(o,o))}):this.directlySetCurrentUser(null)}let t=this.assertedPersistence._consumeInitialUser()??await this.assertedPersistence.getCurrentUser(),n=t?JSON.stringify(t.toJSON()):null,s=t,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let a=this.redirectUser?._redirectEventId,o=s?._redirectEventId,c=await this.tryRedirectSignIn(e);(!a||a===o)&&c?.user&&(s=c.user,i=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(s)}catch(a){s=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return s?this.reloadAndSetCurrentUserOrClear(s,s===t?n:null):this.directlySetCurrentUser(null)}return ee(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s,!1,s===t):this.reloadAndSetCurrentUserOrClear(s,s===t?n:null)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e,t=null){try{await zu(e)}catch(i){if(Lh(i))return this.directlySetCurrentUser(null)}let n=t!==null,s=n&&JSON.stringify(e.toJSON())===t;return!n||s?this.directlySetCurrentUser(e,!1,s):(await this.directlySetCurrentUser(e,!1,!0),this.directlyPersistUserIfSameUid(e))}useDeviceLanguage(){this.languageCode=Q0()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(St(this.app))return Promise.reject(ur(this));let t=e?De(e):null;return t&&ee(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&ee(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(e,!0),this.notifyAuthListeners())})}async signOut(){return St(this.app)?Promise.reject(ur(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return St(this.app)?Promise.reject(ur(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Wr(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await hA(this),t=new yh(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Dn("auth","Firebase",e())}onAuthStateChanged(e,t,n){return this.registerStateListener(this.authStateSubscription,e,t,n)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,n){return this.registerStateListener(this.idTokenSubscription,e,t,n)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let n=this.onAuthStateChanged(()=>{n(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),n={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(n.tenantId=this.tenantId),await iA(this,n)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){let n=await this.getOrInitRedirectPersistenceManager(t);return e===null?n.removeCurrentUser():n.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&Wr(e)||this._popupRedirectResolver;ee(t,this,"argument-error"),this.redirectPersistenceManager=await xa.create(this,[Wr(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async directlyPersistUserIfSameUid(e){if(e!==this.currentUser||this._deleted||!this.persistenceManager)return;let t;try{t=await this.persistenceManager.setCurrentUserIfSameUid(e)}catch(n){let s=n?.message||String(n),i=qu(this,"internal-error",`An internal AuthError has occurred: ${s}`);throw i.customData={originalError:n},i}if(!(this._deleted||e!==this.currentUser)&&!t.persisted){let n=t.storedUser??null;n&&ee(this.tenantId===n.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(n,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,n,s){if(this._deleted)return()=>{};let i=typeof t=="function"?t:t.next.bind(t),a=!1,o=this._isInitialized?Promise.resolve():this._initializationPromise;if(ee(o,this,"internal-error"),o.then(()=>{a||i(this.currentUser)}).catch(c=>{if(!a)if(typeof t!="function"&&t.error)t.error(c);else if(n)n(c);else throw c}),typeof t=="function"){let c=e.addObserver(t,n,s);return()=>{a=!0,c()}}else{let c=e.addObserver(t);return()=>{a=!0,c()}}}async directlySetCurrentUser(e,t=!1,n=!1){let s=()=>{this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&!this._deleted&&e._startProactiveRefresh(),this.currentUser=e};if((!t||n)&&s(),this.persistenceManager&&!n)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(i){let a=i?.message||String(i),o=qu(this,"internal-error",`An internal AuthError has occurred: ${a}`);throw o.customData={originalError:i},o}if(t&&!n){if(this._deleted){this.currentUser&&this._currentUser._stopProactiveRefresh();return}s()}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return ee(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=FE(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);let n=await this._getAppCheckToken();return n&&(e["X-Firebase-AppCheck"]=n),e}async _getAppCheckToken(){if(St(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&Pa(`Error while retrieving App Check token: ${e.error}`),e?.token}};function Tn(r){return De(r)}var Qu=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=Vm(t=>this.observer=t)}get next(){return ee(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kh={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function dA(r){kh=r}function pA(r){return kh.loadJS(r)}function gA(){return kh.recaptchaEnterpriseScript}function CA(r){return`__${r}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Dh=class{constructor(){this.enterprise=new Ih}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},Ih=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mA="recaptcha-enterprise",Fa="NO_RECAPTCHA",cE="onFirebaseAuthREInstanceReady",Ma=class r{constructor(e){this.type=mA,this.auth=Tn(e)}async verify(e="verify",t=!1){async function n(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(a,o)=>{bE(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)o(new Error("recaptcha Enterprise site key undefined"));else{let l=new Ku(c);return i.tenantId==null?i._agentRecaptchaConfig=l:i._tenantRecaptchaConfigs[i.tenantId]=l,a(l.siteKey)}}).catch(c=>{o(c)})})}function s(i,a,o){let c=window.grecaptcha;iE(c)?c.enterprise.ready(()=>{c.enterprise.execute(i,{action:e}).then(l=>{a(l)}).catch(()=>{a(Fa)})}):o(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new Dh().execute("siteKey",{action:"verify"}):new Promise((i,a)=>{n(this.auth).then(async o=>{if(!t&&iE(window.grecaptcha)&&r.scriptInjectionDeferred)await r.scriptInjectionDeferred.promise,s(o,i,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let c=gA();c.length!==0&&(c+=o+`&onload=${cE}`),r.scriptInjectionDeferred=new $s,window[cE]=()=>{r.scriptInjectionDeferred?.resolve()},pA(c).then(()=>r.scriptInjectionDeferred?.promise).then(()=>{s(o,i,a)}).catch(l=>{a(l)})}}).catch(o=>{a(o)})})}};Ma.scriptInjectionDeferred=null;async function Sa(r,e,t,n=!1,s=!1){let i=new Ma(r),a;if(s)a=Fa;else try{a=await i.verify(t)}catch{a=await i.verify(t,!0)}let o={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in o){let c=o.phoneEnrollmentInfo.phoneNumber,l=o.phoneEnrollmentInfo.recaptchaToken;Object.assign(o,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:l,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in o){let c=o.phoneSignInInfo.recaptchaToken;Object.assign(o,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return o}return n?Object.assign(o,{captchaResp:a}):Object.assign(o,{captchaResponse:a}),Object.assign(o,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(o,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),o}async function $r(r,e,t,n,s){if(s==="EMAIL_PASSWORD_PROVIDER")if(r._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let i=await Sa(r,e,t,t==="getOobCode");return n(r,i)}else return n(r,e).catch(async i=>{if(i.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let a=await Sa(r,e,t,t==="getOobCode");return n(r,a)}else return Promise.reject(i)});else if(s==="PHONE_PROVIDER")if(r._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let i=await Sa(r,e,t);return n(r,i).catch(async a=>{if(r._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(a.code==="auth/missing-recaptcha-token"||a.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let o=await Sa(r,e,t,!1,!0);return n(r,o)}return Promise.reject(a)})}else{let i=await Sa(r,e,t,!1,!0);return n(r,i)}else return Promise.reject(s+" provider is not supported.")}async function EA(r){let e=Tn(r),t=await bE(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),n=new Ku(t);e.tenantId==null?e._agentRecaptchaConfig=n:e._tenantRecaptchaConfigs[e.tenantId]=n,n.isAnyProviderEnabled()&&new Ma(e).verify().catch(()=>{})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function LE(r,e){let t=Vu(r,"auth");if(t.isInitialized()){let s=t.getImmediate(),i=t.getOptions();if(wt(i,e??{}))return s;cr(s,"already-initialized")}return t.initialize({options:e})}function _A(r,e){let t=e?.persistence||[],n=(Array.isArray(t)?t:[t]).map(Wr);e?.errorMap&&r._updateErrorMap(e.errorMap),r._initializeWithPersistence(n,e?.popupRedirectResolver)}function kE(r,e,t){let n=Tn(r);ee(/^https?:\/\//.test(e),n,"invalid-emulator-scheme");let s=!!t?.disableWarnings,i=VE(e),{host:a,port:o}=yA(e),c=o===null?"":`:${o}`,l={url:`${i}//${a}${c}/`},B=Object.freeze({host:a,port:o,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!n._canInitEmulator){ee(n.config.emulator&&n.emulatorConfig,n,"emulator-config-failed"),ee(wt(l,n.config.emulator)&&wt(B,n.emulatorConfig),n,"emulator-config-failed");return}n.config.emulator=l,n.emulatorConfig=B,n.settings.appVerificationDisabledForTesting=!0,rr(a)?ba(`${i}//${a}${c}`):s||wA()}function VE(r){let e=r.indexOf(":");return e<0?"":r.substr(0,e+1)}function yA(r){let e=VE(r),t=/(\/\/)?([^?#/]+)/.exec(r.substr(e.length));if(!t)return{host:"",port:null};let n=t[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(n);if(s){let i=s[1];return{host:i,port:lE(n.substr(i.length+1))}}else{let[i,a]=n.split(":");return{host:i,port:lE(a)}}}function lE(r){if(!r)return null;let e=Number(r);return isNaN(e)?null:e}function wA(){function r(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",r):r())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xr=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return sn("not implemented")}_getIdTokenResponse(e){return sn("not implemented")}_linkToIdToken(e,t){return sn("not implemented")}_getReauthenticationResolver(e){return sn("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function DA(r,e){return ut(r,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function IA(r,e){return lr(r,"POST","/v1/accounts:signInWithPassword",Le(r,e))}async function ME(r,e){return ut(r,"POST","/v1/accounts:sendOobCode",Le(r,e))}async function TA(r,e){return ME(r,e)}async function AA(r,e){return ME(r,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function bA(r,e){return lr(r,"POST","/v1/accounts:signInWithEmailLink",Le(r,e))}async function vA(r,e){return lr(r,"POST","/v1/accounts:signInWithEmailLink",Le(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ga=class r extends Xr{constructor(e,t,n,s=null){super("password",n),this._email=e,this._password=t,this._tenantId=s}static _fromEmailAndPassword(e,t){return new r(e,t,"password")}static _fromEmailAndCode(e,t,n=null){return new r(e,t,"emailLink",n)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return $r(e,t,"signInWithPassword",IA,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return bA(e,{email:this._email,oobCode:this._password});default:cr(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let n={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return $r(e,n,"signUpPassword",DA,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return vA(e,{idToken:t,email:this._email,oobCode:this._password});default:cr(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ei(r,e){return lr(r,"POST","/v1/accounts:signInWithIdp",Le(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var SA="http://localhost",Zr=class r extends Xr{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new r(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):cr("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:n,signInMethod:s,...i}=t;if(!n||!s)return null;let a=new r(n,s);return a.idToken=i.idToken||void 0,a.accessToken=i.accessToken||void 0,a.secret=i.secret,a.nonce=i.nonce,a.pendingToken=i.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return ei(e,t)}_linkToIdToken(e,t){let n=this.buildRequest();return n.idToken=t,ei(e,n)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,ei(e,t)}buildRequest(){let e={requestUri:SA,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=xu(t)}return e}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function BE(r,e){return ut(r,"POST","/v1/accounts:sendVerificationCode",Le(r,e))}async function RA(r,e){return lr(r,"POST","/v1/accounts:signInWithPhoneNumber",Le(r,e))}async function PA(r,e){let t=await lr(r,"POST","/v1/accounts:signInWithPhoneNumber",Le(r,e));if(t.temporaryProof)throw Ra(r,"account-exists-with-different-credential",t);return t}var NA={USER_NOT_FOUND:"user-not-found"};async function OA(r,e){let t={...e,operation:"REAUTH"};return lr(r,"POST","/v1/accounts:signInWithPhoneNumber",Le(r,t),NA)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ua=class r extends Xr{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new r({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new r({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return RA(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return PA(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return OA(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:n,verificationCode:s}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:n,code:s}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:n,phoneNumber:s,temporaryProof:i}=e;return!n&&!t&&!s&&!i?null:new r({verificationId:t,verificationCode:n,phoneNumber:s,temporaryProof:i})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xA(r){switch(r){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function FA(r){let e=Ys(Xs(r)).link,t=e?Ys(Xs(e)).deep_link_id:null,n=Ys(Xs(r)).deep_link_id;return(n?Ys(Xs(n)).link:null)||n||t||e||r}var $u=class r{constructor(e){let t=Ys(Xs(e)),n=t.apiKey??null,s=t.oobCode??null,i=xA(t.mode??null);ee(n&&s&&i,"argument-error"),this.apiKey=n,this.operation=i,this.code=s,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){let t=FA(e);try{return new r(t)}catch{return null}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var es=class r{constructor(){this.providerId=r.PROVIDER_ID}static credential(e,t){return Ga._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let n=$u.parseLink(t);return ee(n,"argument-error"),Ga._fromEmailAndCode(e,n.code,n.tenantId)}};es.PROVIDER_ID="password";es.EMAIL_PASSWORD_SIGN_IN_METHOD="password";es.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Th=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ni=class extends Th{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ha=class r extends ni{constructor(){super("facebook.com")}static credential(e){return Zr._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return r.credential(e.oauthAccessToken)}catch{return null}}};Ha.FACEBOOK_SIGN_IN_METHOD="facebook.com";Ha.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qa=class r extends ni{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Zr._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:n}=e;if(!t&&!n)return null;try{return r.credential(t,n)}catch{return null}}};qa.GOOGLE_SIGN_IN_METHOD="google.com";qa.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ja=class r extends ni{constructor(){super("github.com")}static credential(e){return Zr._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return r.credential(e.oauthAccessToken)}catch{return null}}};ja.GITHUB_SIGN_IN_METHOD="github.com";ja.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ka=class r extends ni{constructor(){super("twitter.com")}static credential(e,t){return Zr._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:n}=e;if(!t||!n)return null;try{return r.credential(t,n)}catch{return null}}};Ka.TWITTER_SIGN_IN_METHOD="twitter.com";Ka.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function LA(r,e){return lr(r,"POST","/v1/accounts:signUp",Le(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ri=class r{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,n,s=!1){let i=await In._fromIdTokenResponse(e,n,s),a=hE(n);return new r({user:i,providerId:a,_tokenResponse:n,operationType:t})}static async _forOperation(e,t,n){await e._updateTokensIfNecessary(n,!0);let s=hE(n);return new r({user:e,providerId:s,_tokenResponse:n,operationType:t})}};function hE(r){return r.providerId?r.providerId:"phoneNumber"in r?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ah=class r extends yt{constructor(e,t,n,s){super(t.code,t.message),this.operationType=n,this.user=s,Object.setPrototypeOf(this,r.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:n}}static _fromErrorAndOperation(e,t,n,s){return new r(e,t,n,s)}};function GE(r,e,t,n){return(e==="reauthenticate"?t._getReauthenticationResolver(r):t._getIdTokenResponse(r)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Ah._fromErrorAndOperation(r,i,e,n):i})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function kA(r,e,t=!1){let n=await ka(r,e._linkToIdToken(r.auth,await r.getIdToken()),t);return ri._forOperation(r,"link",n)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function VA(r,e,t=!1){let{auth:n}=r;if(St(n.app))return Promise.reject(ur(n));let s="reauthenticate";try{let i=await ka(r,GE(n,s,e,r),t);ee(i.idToken,n,"internal-error");let a=Fh(i.idToken);ee(a,n,"internal-error");let{sub:o}=a;return ee(r.uid===o,n,"user-mismatch"),ri._forOperation(r,s,i)}catch(i){throw i?.code==="auth/user-not-found"&&cr(n,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function UE(r,e,t=!1){if(St(r.app))return Promise.reject(ur(r));let n="signIn",s=await GE(r,n,e),i=await ri._fromIdTokenResponse(r,n,s);return t||await r._updateCurrentUser(i.user),i}async function HE(r,e){return UE(Tn(r),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qE(r,e,t){ee(t.url?.length>0,r,"invalid-continue-uri"),ee(typeof t.dynamicLinkDomain>"u"||t.dynamicLinkDomain.length>0,r,"invalid-dynamic-link-domain"),ee(typeof t.linkDomain>"u"||t.linkDomain.length>0,r,"invalid-hosting-link-domain"),e.continueUrl=t.url,e.dynamicLinkDomain=t.dynamicLinkDomain,e.linkDomain=t.linkDomain,e.canHandleCodeInApp=t.handleCodeInApp,t.iOS&&(ee(t.iOS.bundleId.length>0,r,"missing-ios-bundle-id"),e.iOSBundleId=t.iOS.bundleId),t.android&&(ee(t.android.packageName.length>0,r,"missing-android-pkg-name"),e.androidInstallApp=t.android.installApp,e.androidMinimumVersionCode=t.android.minimumVersion,e.androidPackageName=t.android.packageName)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function jE(r){let e=Tn(r);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function KE(r,e,t){let n=Tn(r),s={requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"};t&&qE(n,s,t),await $r(n,s,"getOobCode",AA,"EMAIL_PASSWORD_PROVIDER")}async function JE(r,e,t){if(St(r.app))return Promise.reject(ur(r));let n=Tn(r),a=await $r(n,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",LA,"EMAIL_PASSWORD_PROVIDER").catch(c=>{throw c.code==="auth/password-does-not-meet-requirements"&&jE(r),c}),o=await ri._fromIdTokenResponse(n,"signIn",a);return await n._updateCurrentUser(o.user),o}function zE(r,e,t){return St(r.app)?Promise.reject(ur(r)):HE(De(r),es.credential(e,t)).catch(async n=>{throw n.code==="auth/password-does-not-meet-requirements"&&jE(r),n})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function WE(r,e){let t=De(r),s={requestType:"VERIFY_EMAIL",idToken:await r.getIdToken()};e&&qE(t.auth,s,e);let{email:i}=await TA(t.auth,s);i!==r.email&&await r.reload()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function QE(r,e,t,n){return De(r).onAuthStateChanged(e,t,n)}function $E(r){return De(r).signOut()}async function YE(r){return De(r).delete()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fE(r,e){return ut(r,"POST","/v2/accounts/mfaEnrollment:start",Le(r,e))}function MA(r,e){return ut(r,"POST","/v2/accounts/mfaEnrollment:finalize",Le(r,e))}function GA(r,e){return ut(r,"POST","/v2/accounts/mfaEnrollment:start",Le(r,e))}function UA(r,e){return ut(r,"POST","/v2/accounts/mfaEnrollment:finalize",Le(r,e))}var Yu="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xu=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Yu,"1"),this.storage.removeItem(Yu),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var HA=1e3,qA=10,Zu=class extends Xu{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=BA(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let n=this.storage.getItem(t),s=this.localCache[t];n!==s&&e(t,s,n)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,o,c)=>{this.notifyListeners(a,c)});return}let n=e.key;t?this.detachListener():this.stopPolling();let s=()=>{let a=this.storage.getItem(n);!t&&this.localCache[n]===a||this.notifyListeners(n,a)},i=this.storage.getItem(n);lA()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,qA):s()}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let s of Array.from(n))s(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,n)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:n}),!0)})},HA)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};Zu.type="LOCAL";var XE=Zu;/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jA=1e3;function fh(r){let e=r.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),t=RegExp(`${e}=([^;]+)`);return document.cookie.match(t)?.[1]??null}function dh(r){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${r.split(":")[3]}`}var bh=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=dh(e);return window.cookieStore?(await window.cookieStore.get(t))?.value:fh(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let n=dh(e);document.cookie=`${n}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let n=dh(e);if(window.cookieStore){let o=l=>{let B=l.changed.find(g=>g.name===n);B&&t(B.value),l.deleted.find(g=>g.name===n)&&t(null)},c=()=>window.cookieStore.removeEventListener("change",o);return this.listenerUnsubscribes.set(t,c),window.cookieStore.addEventListener("change",o)}let s=fh(n),i=setInterval(()=>{let o=fh(n);o!==s&&(t(o),s=o)},jA),a=()=>clearInterval(i);this.listenerUnsubscribes.set(t,a)}_removeListener(e,t){let n=this.listenerUnsubscribes.get(t);n&&(n(),this.listenerUnsubscribes.delete(t))}};bh.type="COOKIE";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vh=class extends Xu{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};vh.type="SESSION";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function KA(r){return Promise.all(r.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ec=class r{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;let n=new r(e);return this.receivers.push(n),n}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:n,eventType:s,data:i}=t.data,a=this.handlersMap[s];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:n,eventType:s});let o=Array.from(a).map(async l=>l(t.origin,i)),c=await KA(o);t.ports[0].postMessage({status:"done",eventId:n,eventType:s,response:c})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};ec.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ZE(r="",e=10){let t="";for(let n=0;n<e;n++)t+=Math.floor(Math.random()*10);return r+t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Sh=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,n=50){let s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,a;return new Promise((o,c)=>{let l=ZE("",20);s.port1.start();let B=setTimeout(()=>{c(new Error("unsupported_event"))},n);a={messageChannel:s,onMessage(f){let g=f;if(g.data.eventId===l)switch(g.data.status){case"ack":clearTimeout(B),i=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),o(g.data.response);break;default:clearTimeout(B),clearTimeout(i),c(new Error("invalid_response"));break}}},this.handlers.add(a),s.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:l,data:t},[s.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dE(){return window}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function e_(){return typeof dE().WorkerGlobalScope<"u"&&typeof dE().importScripts=="function"}async function JA(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function zA(){return navigator?.serviceWorker?.controller||null}function WA(){return e_()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var t_="firebaseLocalStorageDb",QA=1,si="firebaseLocalStorage",tc="fbase_key",pE="firebase:auth:idb",$A=800,YA=3,gE=800,Wa=2500,ti="DB_TIMEOUT",ts=class{constructor(e){this.request=e}toPromise(e=Wa){return new Promise((t,n)=>{let s=!1,i=setTimeout(()=>{if(!s){s=!0;try{this.request.transaction?.abort()}catch{}n(new Error(ti))}},e);this.request.addEventListener("success",()=>{s||(s=!0,clearTimeout(i),t(this.request.result))}),this.request.addEventListener("error",()=>{s||(s=!0,clearTimeout(i),n(this.request.error))})})}};function uc(r,e){return r.transaction([si],e?"readwrite":"readonly").objectStore(si)}function XA(){let r=indexedDB.deleteDatabase(t_);return new ts(r).toPromise()}function n_(){let r=indexedDB.open(t_,QA);return new Promise((e,t)=>{let n=!1,s=setTimeout(()=>{n||(n=!0,t(new Error(ti)))},Wa);r.addEventListener("error",()=>{n||(n=!0,clearTimeout(s),t(r.error))}),r.addEventListener("upgradeneeded",()=>{let i=r.result;try{i.createObjectStore(si,{keyPath:tc})}catch(a){n||(n=!0,clearTimeout(s),t(a))}}),r.addEventListener("success",async()=>{let i=r.result;if(n){i.close();return}if(clearTimeout(s),i.objectStoreNames.contains(si))n=!0,e(i);else{i.close();try{await XA();let a=await n_();n=!0,e(a)}catch(a){n||(n=!0,t(a))}}})})}async function ZA(r,e,t,n=Wa){let s=uc(r,!0).put({[tc]:e,value:t});return new ts(s).toPromise(n)}async function eb(r,e){let t=uc(r,!1).get(e),n=await new ts(t).toPromise();return n===void 0?null:n.value}function tb(r,e,t=Wa){let n=uc(r,!0).delete(e);return new ts(n).toPromise(t)}function nb(r){return r.error?r.error:typeof DOMException=="function"?new DOMException("Transaction aborted","AbortError"):new Error("Transaction aborted")}function CE(r,e){if(r===void 0)return!0;try{return JSON.stringify(r.value)!==JSON.stringify(e)}catch{return!0}}function ph(r,e,t,n=Wa){let s=r.transaction([si],"readwrite"),i=s.objectStore(si);return new Promise((a,o)=>{let c=!1,l=!1,B={changed:!0,skipped:!1,existingValue:null},f=setTimeout(()=>{if(!c){c=!0;try{s.abort()}catch{}o(new Error(ti))}},n),g=p=>{c||(c=!0,clearTimeout(f),a(p))},_=p=>{c||(c=!0,clearTimeout(f),o(p))};try{s.addEventListener("complete",()=>{l&&g(B)}),s.addEventListener("error",()=>_(s.error??new Error("IndexedDB transaction error"))),s.addEventListener("abort",()=>_(nb(s)));let p=i.get(e);p.addEventListener("error",()=>_(p.error)),p.addEventListener("success",()=>{if(!c)try{let A=p.result,R=A?.value??null,{request:H,changed:W}=t(i,A);if(!H){B={changed:!1,skipped:!0,existingValue:R},l=!0;return}B={changed:W,skipped:!1,existingValue:R},H.addEventListener("error",()=>_(H.error)),H.addEventListener("success",()=>{l=!0})}catch(A){try{s.abort()}catch{}_(A)}})}catch(p){_(p)}})}var nc=class{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),window.addEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow),window.removeEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{typeof document<"u"&&document.visibilityState==="visible"&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;let e=n_();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e,t=()=>!0){let n=0;for(;;){if(!t())return;let s,i=null;try{let a=this._openDb();return i=this.dbPromise,s=await a,t()?await e(s):void 0}catch(a){if(s)s.close(),i&&this.dbPromise===i&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===i){let c=this.dbPromise;this.dbPromise=null;try{(await c).close()}catch{}}if(a instanceof Error&&a.message===ti||!t()||n++>YA)throw a}}}async initializeServiceWorkerMessaging(){return e_()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=ec._getInstance(WA()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await JA(),!this.activeServiceWorker)return;this.sender=new Sh(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||zA()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _probeAvailability(){try{return typeof indexedDB>"u"||!indexedDB?{available:!1,timedOut:!1}:(await this._withRetries(async e=>{await ZA(e,Yu,"1",gE),await tb(e,Yu,gE)}),{available:!0,timedOut:!1})}catch(e){return{available:!1,timedOut:e instanceof Error&&e.message===ti}}}async _isAvailable(){let{available:e}=await this._probeAvailability();return e}async _withPendingWrite(e){this.pendingWrites++;try{return await e()}finally{this.pendingWrites--,this.pendingWrites===0&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(e,t){return(await this._withPendingWrite(async()=>{let s=await this._withRetries(i=>ph(i,e,(a,o)=>({changed:CE(o,t),request:a.put({[tc]:e,value:t})})));return this.localCache[e]=t,s})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _setIf(e,t,n){let s=await this._withPendingWrite(async()=>{let i=await this._withRetries(a=>ph(a,e,(o,c)=>{let l=c?.value??null;return n(l)?{changed:CE(c,t),request:o.put({[tc]:e,value:t})}:{request:null,changed:!1}}));return this.localCache[e]=i.skipped?i.existingValue:t,i});return s.skipped?{persisted:!1,existingValue:s.existingValue}:(s.changed&&this.notifyBroadcastChannel(e),await this.notifyServiceWorker(e),{persisted:!0})}async _get(e){try{let t=await this._withRetries(n=>eb(n,e));return this.localCache[e]=t,t}catch(t){if(t instanceof Error&&t.message===ti&&Object.prototype.hasOwnProperty.call(this.localCache,e))return this.localCache[e];throw t}}async _remove(e){return(await this._withPendingWrite(async()=>{let n=await this._withRetries(s=>ph(s,e,(i,a)=>({changed:a!==void 0,request:i.delete(e)})));return delete this.localCache[e],n})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _poll(){if(this.isClosing)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let e=this.pollGeneration;try{let t=await this._withRetries(i=>{let a=uc(i,!1).getAll();return new ts(a).toPromise()},()=>!this.isClosing&&e===this.pollGeneration);if(this.isClosing||e!==this.pollGeneration)return[];if(!t)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let n=[],s=new Set;if(t.length!==0)for(let{fbase_key:i,value:a}of t)s.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(a)&&(this.notifyListeners(i,a),n.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!s.has(i)&&(this.notifyListeners(i,null),n.push(i));return n}catch(t){return!this.isClosing&&e===this.pollGeneration&&Pa(`Firebase Auth cross-tab polling failed with error: ${t}`),[]}}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let s of Array.from(n))s(t)}schedulePoll(){if(!(this.isClosing||Object.keys(this.listeners).length===0)){if(this.activePollPromise){this.pollQueued=!0;return}this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())})}}startBroadcastChannel(){if(typeof BroadcastChannel!="function")return!1;try{let e=new BroadcastChannel(pE);return e.onmessage=t=>{let n=t.data?.key;typeof n=="string"&&!Object.prototype.hasOwnProperty.call(this.listeners,n)||this.schedulePoll()},this.broadcastChannel=e,!0}catch{return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(e){if(typeof BroadcastChannel=="function")try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:e});else{let t=new BroadcastChannel(pE);try{t.postMessage({key:e})}finally{t.close()}}}catch{}}startSync(){this.stopSync(),!this.startBroadcastChannel()&&this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},$A)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopSync(),this.unregisterLifecycleListeners())}};nc.type="LOCAL";var r_=nc;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mE(r,e){return ut(r,"POST","/v2/accounts/mfaSignIn:start",Le(r,e))}function rb(r,e){return ut(r,"POST","/v2/accounts/mfaSignIn:finalize",Le(r,e))}function sb(r,e){return ut(r,"POST","/v2/accounts/mfaSignIn:finalize",Le(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fP=CA("rcb"),dP=new Yr(3e4,6e4);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Uu="recaptcha";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ib(r,e,t){if(!r._getRecaptchaConfig())try{await EA(r)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let n;if(typeof e=="string"?n={phoneNumber:e}:n=e,"session"in n){let s=n.session;if("phoneNumber"in n){ee(s.type==="enroll",r,"internal-error");let i={idToken:s.credential,phoneEnrollmentInfo:{phoneNumber:n.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await $r(r,i,"mfaSmsEnrollment",async(l,B)=>{if(B.phoneEnrollmentInfo.captchaResponse===Fa){ee(t?.type===Uu,l,"argument-error");let f=await gh(l,B,t);return fE(l,f)}return fE(l,B)},"PHONE_PROVIDER").catch(l=>Promise.reject(l))).phoneSessionInfo.sessionInfo}else{ee(s.type==="signin",r,"internal-error");let i=n.multiFactorHint?.uid||n.multiFactorUid;ee(i,r,"missing-multi-factor-info");let a={mfaPendingCredential:s.credential,mfaEnrollmentId:i,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await $r(r,a,"mfaSmsSignIn",async(B,f)=>{if(f.phoneSignInInfo.captchaResponse===Fa){ee(t?.type===Uu,B,"argument-error");let g=await gh(B,f,t);return mE(B,g)}return mE(B,f)},"PHONE_PROVIDER").catch(B=>Promise.reject(B))).phoneResponseInfo.sessionInfo}}else{let s={phoneNumber:n.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await $r(r,s,"sendVerificationCode",async(c,l)=>{if(l.captchaResponse===Fa){ee(t?.type===Uu,c,"argument-error");let B=await gh(c,l,t);return BE(c,B)}return BE(c,l)},"PHONE_PROVIDER").catch(c=>Promise.reject(c))).sessionInfo}}finally{t?._reset()}}async function gh(r,e,t){ee(t.type===Uu,r,"argument-error");let n=await t.verify();ee(typeof n=="string",r,"argument-error");let s={...e};if("phoneEnrollmentInfo"in s){let i=s.phoneEnrollmentInfo.phoneNumber,a=s.phoneEnrollmentInfo.captchaResponse,o=s.phoneEnrollmentInfo.clientType,c=s.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(s,{phoneEnrollmentInfo:{phoneNumber:i,recaptchaToken:n,captchaResponse:a,clientType:o,recaptchaVersion:c}}),s}else if("phoneSignInInfo"in s){let i=s.phoneSignInInfo.captchaResponse,a=s.phoneSignInInfo.clientType,o=s.phoneSignInInfo.recaptchaVersion;return Object.assign(s,{phoneSignInInfo:{recaptchaToken:n,captchaResponse:i,clientType:a,recaptchaVersion:o}}),s}else return Object.assign(s,{recaptchaToken:n}),s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ja=class r{constructor(e){this.providerId=r.PROVIDER_ID,this.auth=Tn(e)}verifyPhoneNumber(e,t){return ib(this.auth,e,De(t))}static credential(e,t){return Ua._fromVerification(e,t)}static credentialFromResult(e){let t=e;return r.credentialFromTaggedObject(t)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:n}=e;return t&&n?Ua._fromTokenResponse(t,n):null}};Ja.PROVIDER_ID="phone";Ja.PHONE_SIGN_IN_METHOD="phone";/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var za=class extends Xr{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return ei(e,this._buildIdpRequest())}_linkToIdToken(e,t){return ei(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return ei(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function ab(r){return UE(r.auth,new za(r),r.bypassAuthState)}function ob(r){let{auth:e,user:t}=r;return ee(t,e,"internal-error"),VA(t,new za(r),r.bypassAuthState)}async function ub(r){let{auth:e,user:t}=r;return ee(t,e,"internal-error"),kA(t,new za(r),r.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Rh=class{constructor(e,t,n,s,i=!1){this.auth=e,this.resolver=n,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.isProcessingEvent=!1,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise||(await this.onExecution(),!this.pendingPromise))return;this.eventManager.registerConsumer(this)}catch(n){this.reject(n)}})}async onAuthEvent(e){if(!this.pendingPromise||this.isProcessingEvent)return;this.isProcessingEvent=!0,this.unregisterConsumer();let{urlResponse:t,sessionId:n,postBody:s,tenantId:i,error:a,type:o}=e;if(a){this.reject(a);return}let c={auth:this.auth,requestUri:t,sessionId:n,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState},l;try{l=await this.getIdpTask(o)(c)}catch(B){this.reject(B);return}this.resolve(l)}onError(e){this.isProcessingEvent||this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return ab;case"linkViaPopup":case"linkViaRedirect":return ub;case"reauthViaPopup":case"reauthViaRedirect":return ob;default:cr(this.auth,"internal-error")}}resolve(e){if(!this.pendingPromise)return;let{resolve:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}reject(e){if(!this.pendingPromise)return;let{reject:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}unregisterConsumer(){this.eventManager&&(this.eventManager.unregisterConsumer(this),this.eventManager=null)}unregisterAndCleanUp(){this.unregisterConsumer(),this.pendingPromise=null,this.cleanUp()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cb=new Yr(2e3,1e4);var Ph=class r extends Rh{constructor(e,t,n,s,i){super(e,t,s,i),this.provider=n,this.authWindow=null,this.pollId=null,this.pollStopped=!1,r.currentPopupAction&&r.currentPopupAction.cancel(),r.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return ee(e,this.auth,"internal-error"),e}async onExecution(){La(this.filter.length===1,"Popup operations only handle one event");let e=ZE();if(this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.pollStopped){this.authWindow.close(),this.authWindow=null;return}this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Qr(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}onAuthEvent(e){return this.stopPolling(),super.onAuthEvent(e)}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(Qr(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.stopPolling(),this.authWindow=null,r.currentPopupAction===this&&(r.currentPopupAction=null)}stopPolling(){this.pollStopped=!0,this.pollId!==null&&(window.clearTimeout(this.pollId),this.pollId=null)}pollUserCancellation(){let e=()=>{if(!this.pollStopped){if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,!this.pollStopped&&this.reject(Qr(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(e,cb.get())}};e()}};Ph.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pP=10*60*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gP=new Yr(3e4,6e4);/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var CP=new Yr(5e3,15e3);/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mP=encodeURIComponent("fac");/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rc=class{constructor(e){this.factorId=e}_process(e,t,n){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,n);case"signin":return this._finalizeSignIn(e,t.credential);default:return sn("unexpected MultiFactorSessionType")}}},Nh=class r extends rc{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new r(e)}_finalizeEnroll(e,t,n){return MA(e,{idToken:t,displayName:n,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return rb(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},sc=class{constructor(){}static assertion(e){return Nh._fromCredential(e)}};sc.FACTOR_ID="phone";var ic=class{static assertionForEnrollment(e,t){return ac._fromSecret(e,t)}static assertionForSignIn(e,t){return ac._fromEnrollmentId(e,t)}static async generateSecret(e){let t=e;ee(typeof t.user?.auth<"u","internal-error");let n=await GA(t.user.auth,{idToken:t.credential,totpEnrollmentInfo:{}});return oc._fromStartTotpMfaEnrollmentResponse(n,t.user.auth)}};ic.FACTOR_ID="totp";var ac=class r extends rc{constructor(e,t,n){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=n}static _fromSecret(e,t){return new r(t,void 0,e)}static _fromEnrollmentId(e,t){return new r(t,e)}async _finalizeEnroll(e,t,n){return ee(typeof this.secret<"u",e,"argument-error"),UA(e,{idToken:t,displayName:n,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){ee(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let n={verificationCode:this.otp};return sb(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:n})}},oc=class r{constructor(e,t,n,s,i,a,o){this.sessionInfo=a,this.auth=o,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=n,this.codeIntervalSeconds=s,this.enrollmentCompletionDeadline=i}static _fromStartTotpMfaEnrollmentResponse(e,t){return new r(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let n=!1;return(Mu(e)||Mu(t))&&(n=!0),n&&(Mu(e)&&(e=this.auth.currentUser?.email||"unknownuser"),Mu(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function Mu(r){return typeof r>"u"||r?.length===0}var EE="@firebase/auth",_E="1.13.13";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Oh=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(n=>{e(n?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){ee(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function lb(r){switch(r){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function Bb(r){ar(new Vt("auth",(e,{options:t})=>{let n=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:a,authDomain:o}=n.options;ee(a&&!a.includes(":"),"invalid-api-key",{appName:n.name});let c={apiKey:a,authDomain:o,clientPlatform:r,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:FE(r)},l=new wh(n,s,i,c);return _A(l,t),l},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,n)=>{e.getProvider("auth-internal").initialize()})),ar(new Vt("auth-internal",e=>{let t=Tn(e.getProvider("auth").getImmediate());return(n=>new Oh(n))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Jt(EE,_E,lb(r)),Jt(EE,_E,"esm2020")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hb(){return document.getElementsByTagName("head")?.[0]??document}function fb(r){return new Promise((e,t)=>{let n=document.createElement("script");try{rE(n,r)}catch(s){t(s);return}n.onload=e,n.onerror=s=>{let i=Qr("internal-error");i.customData=s,t(i)},n.type="text/javascript",n.charset="UTF-8",hb().appendChild(n)})}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var db=5*60,EP=Sm("authIdTokenMaxAge")||db;dA({loadJS:fb,gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});Bb("Browser");var s_=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},i_={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var An,Vh;(function(){var r;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(T,y){function D(){}D.prototype=y.prototype,T.F=y.prototype,T.prototype=new D,T.prototype.constructor=T,T.D=function(S,b,O){for(var w=Array(arguments.length-2),_t=2;_t<arguments.length;_t++)w[_t-2]=arguments[_t];return y.prototype[b].apply(S,w)}}function t(){this.blockSize=-1}function n(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(n,t),n.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(T,y,D){D||(D=0);let S=Array(16);if(typeof y=="string")for(var b=0;b<16;++b)S[b]=y.charCodeAt(D++)|y.charCodeAt(D++)<<8|y.charCodeAt(D++)<<16|y.charCodeAt(D++)<<24;else for(b=0;b<16;++b)S[b]=y[D++]|y[D++]<<8|y[D++]<<16|y[D++]<<24;y=T.g[0],D=T.g[1],b=T.g[2];let O=T.g[3],w;w=y+(O^D&(b^O))+S[0]+3614090360&4294967295,y=D+(w<<7&4294967295|w>>>25),w=O+(b^y&(D^b))+S[1]+3905402710&4294967295,O=y+(w<<12&4294967295|w>>>20),w=b+(D^O&(y^D))+S[2]+606105819&4294967295,b=O+(w<<17&4294967295|w>>>15),w=D+(y^b&(O^y))+S[3]+3250441966&4294967295,D=b+(w<<22&4294967295|w>>>10),w=y+(O^D&(b^O))+S[4]+4118548399&4294967295,y=D+(w<<7&4294967295|w>>>25),w=O+(b^y&(D^b))+S[5]+1200080426&4294967295,O=y+(w<<12&4294967295|w>>>20),w=b+(D^O&(y^D))+S[6]+2821735955&4294967295,b=O+(w<<17&4294967295|w>>>15),w=D+(y^b&(O^y))+S[7]+4249261313&4294967295,D=b+(w<<22&4294967295|w>>>10),w=y+(O^D&(b^O))+S[8]+1770035416&4294967295,y=D+(w<<7&4294967295|w>>>25),w=O+(b^y&(D^b))+S[9]+2336552879&4294967295,O=y+(w<<12&4294967295|w>>>20),w=b+(D^O&(y^D))+S[10]+4294925233&4294967295,b=O+(w<<17&4294967295|w>>>15),w=D+(y^b&(O^y))+S[11]+2304563134&4294967295,D=b+(w<<22&4294967295|w>>>10),w=y+(O^D&(b^O))+S[12]+1804603682&4294967295,y=D+(w<<7&4294967295|w>>>25),w=O+(b^y&(D^b))+S[13]+4254626195&4294967295,O=y+(w<<12&4294967295|w>>>20),w=b+(D^O&(y^D))+S[14]+2792965006&4294967295,b=O+(w<<17&4294967295|w>>>15),w=D+(y^b&(O^y))+S[15]+1236535329&4294967295,D=b+(w<<22&4294967295|w>>>10),w=y+(b^O&(D^b))+S[1]+4129170786&4294967295,y=D+(w<<5&4294967295|w>>>27),w=O+(D^b&(y^D))+S[6]+3225465664&4294967295,O=y+(w<<9&4294967295|w>>>23),w=b+(y^D&(O^y))+S[11]+643717713&4294967295,b=O+(w<<14&4294967295|w>>>18),w=D+(O^y&(b^O))+S[0]+3921069994&4294967295,D=b+(w<<20&4294967295|w>>>12),w=y+(b^O&(D^b))+S[5]+3593408605&4294967295,y=D+(w<<5&4294967295|w>>>27),w=O+(D^b&(y^D))+S[10]+38016083&4294967295,O=y+(w<<9&4294967295|w>>>23),w=b+(y^D&(O^y))+S[15]+3634488961&4294967295,b=O+(w<<14&4294967295|w>>>18),w=D+(O^y&(b^O))+S[4]+3889429448&4294967295,D=b+(w<<20&4294967295|w>>>12),w=y+(b^O&(D^b))+S[9]+568446438&4294967295,y=D+(w<<5&4294967295|w>>>27),w=O+(D^b&(y^D))+S[14]+3275163606&4294967295,O=y+(w<<9&4294967295|w>>>23),w=b+(y^D&(O^y))+S[3]+4107603335&4294967295,b=O+(w<<14&4294967295|w>>>18),w=D+(O^y&(b^O))+S[8]+1163531501&4294967295,D=b+(w<<20&4294967295|w>>>12),w=y+(b^O&(D^b))+S[13]+2850285829&4294967295,y=D+(w<<5&4294967295|w>>>27),w=O+(D^b&(y^D))+S[2]+4243563512&4294967295,O=y+(w<<9&4294967295|w>>>23),w=b+(y^D&(O^y))+S[7]+1735328473&4294967295,b=O+(w<<14&4294967295|w>>>18),w=D+(O^y&(b^O))+S[12]+2368359562&4294967295,D=b+(w<<20&4294967295|w>>>12),w=y+(D^b^O)+S[5]+4294588738&4294967295,y=D+(w<<4&4294967295|w>>>28),w=O+(y^D^b)+S[8]+2272392833&4294967295,O=y+(w<<11&4294967295|w>>>21),w=b+(O^y^D)+S[11]+1839030562&4294967295,b=O+(w<<16&4294967295|w>>>16),w=D+(b^O^y)+S[14]+4259657740&4294967295,D=b+(w<<23&4294967295|w>>>9),w=y+(D^b^O)+S[1]+2763975236&4294967295,y=D+(w<<4&4294967295|w>>>28),w=O+(y^D^b)+S[4]+1272893353&4294967295,O=y+(w<<11&4294967295|w>>>21),w=b+(O^y^D)+S[7]+4139469664&4294967295,b=O+(w<<16&4294967295|w>>>16),w=D+(b^O^y)+S[10]+3200236656&4294967295,D=b+(w<<23&4294967295|w>>>9),w=y+(D^b^O)+S[13]+681279174&4294967295,y=D+(w<<4&4294967295|w>>>28),w=O+(y^D^b)+S[0]+3936430074&4294967295,O=y+(w<<11&4294967295|w>>>21),w=b+(O^y^D)+S[3]+3572445317&4294967295,b=O+(w<<16&4294967295|w>>>16),w=D+(b^O^y)+S[6]+76029189&4294967295,D=b+(w<<23&4294967295|w>>>9),w=y+(D^b^O)+S[9]+3654602809&4294967295,y=D+(w<<4&4294967295|w>>>28),w=O+(y^D^b)+S[12]+3873151461&4294967295,O=y+(w<<11&4294967295|w>>>21),w=b+(O^y^D)+S[15]+530742520&4294967295,b=O+(w<<16&4294967295|w>>>16),w=D+(b^O^y)+S[2]+3299628645&4294967295,D=b+(w<<23&4294967295|w>>>9),w=y+(b^(D|~O))+S[0]+4096336452&4294967295,y=D+(w<<6&4294967295|w>>>26),w=O+(D^(y|~b))+S[7]+1126891415&4294967295,O=y+(w<<10&4294967295|w>>>22),w=b+(y^(O|~D))+S[14]+2878612391&4294967295,b=O+(w<<15&4294967295|w>>>17),w=D+(O^(b|~y))+S[5]+4237533241&4294967295,D=b+(w<<21&4294967295|w>>>11),w=y+(b^(D|~O))+S[12]+1700485571&4294967295,y=D+(w<<6&4294967295|w>>>26),w=O+(D^(y|~b))+S[3]+2399980690&4294967295,O=y+(w<<10&4294967295|w>>>22),w=b+(y^(O|~D))+S[10]+4293915773&4294967295,b=O+(w<<15&4294967295|w>>>17),w=D+(O^(b|~y))+S[1]+2240044497&4294967295,D=b+(w<<21&4294967295|w>>>11),w=y+(b^(D|~O))+S[8]+1873313359&4294967295,y=D+(w<<6&4294967295|w>>>26),w=O+(D^(y|~b))+S[15]+4264355552&4294967295,O=y+(w<<10&4294967295|w>>>22),w=b+(y^(O|~D))+S[6]+2734768916&4294967295,b=O+(w<<15&4294967295|w>>>17),w=D+(O^(b|~y))+S[13]+1309151649&4294967295,D=b+(w<<21&4294967295|w>>>11),w=y+(b^(D|~O))+S[4]+4149444226&4294967295,y=D+(w<<6&4294967295|w>>>26),w=O+(D^(y|~b))+S[11]+3174756917&4294967295,O=y+(w<<10&4294967295|w>>>22),w=b+(y^(O|~D))+S[2]+718787259&4294967295,b=O+(w<<15&4294967295|w>>>17),w=D+(O^(b|~y))+S[9]+3951481745&4294967295,T.g[0]=T.g[0]+y&4294967295,T.g[1]=T.g[1]+(b+(w<<21&4294967295|w>>>11))&4294967295,T.g[2]=T.g[2]+b&4294967295,T.g[3]=T.g[3]+O&4294967295}n.prototype.v=function(T,y){y===void 0&&(y=T.length);let D=y-this.blockSize,S=this.C,b=this.h,O=0;for(;O<y;){if(b==0)for(;O<=D;)s(this,T,O),O+=this.blockSize;if(typeof T=="string"){for(;O<y;)if(S[b++]=T.charCodeAt(O++),b==this.blockSize){s(this,S),b=0;break}}else for(;O<y;)if(S[b++]=T[O++],b==this.blockSize){s(this,S),b=0;break}}this.h=b,this.o+=y},n.prototype.A=function(){var T=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);T[0]=128;for(var y=1;y<T.length-8;++y)T[y]=0;y=this.o*8;for(var D=T.length-8;D<T.length;++D)T[D]=y&255,y/=256;for(this.v(T),T=Array(16),y=0,D=0;D<4;++D)for(let S=0;S<32;S+=8)T[y++]=this.g[D]>>>S&255;return T};function i(T,y){var D=o;return Object.prototype.hasOwnProperty.call(D,T)?D[T]:D[T]=y(T)}function a(T,y){this.h=y;let D=[],S=!0;for(let b=T.length-1;b>=0;b--){let O=T[b]|0;S&&O==y||(D[b]=O,S=!1)}this.g=D}var o={};function c(T){return-128<=T&&T<128?i(T,function(y){return new a([y|0],y<0?-1:0)}):new a([T|0],T<0?-1:0)}function l(T){if(isNaN(T)||!isFinite(T))return f;if(T<0)return R(l(-T));let y=[],D=1;for(let S=0;T>=D;S++)y[S]=T/D|0,D*=4294967296;return new a(y,0)}function B(T,y){if(T.length==0)throw Error("number format error: empty string");if(y=y||10,y<2||36<y)throw Error("radix out of range: "+y);if(T.charAt(0)=="-")return R(B(T.substring(1),y));if(T.indexOf("-")>=0)throw Error('number format error: interior "-" character');let D=l(Math.pow(y,8)),S=f;for(let O=0;O<T.length;O+=8){var b=Math.min(8,T.length-O);let w=parseInt(T.substring(O,O+b),y);b<8?(b=l(Math.pow(y,b)),S=S.j(b).add(l(w))):(S=S.j(D),S=S.add(l(w)))}return S}var f=c(0),g=c(1),_=c(16777216);r=a.prototype,r.m=function(){if(A(this))return-R(this).m();let T=0,y=1;for(let D=0;D<this.g.length;D++){let S=this.i(D);T+=(S>=0?S:4294967296+S)*y,y*=4294967296}return T},r.toString=function(T){if(T=T||10,T<2||36<T)throw Error("radix out of range: "+T);if(p(this))return"0";if(A(this))return"-"+R(this).toString(T);let y=l(Math.pow(T,6));var D=this;let S="";for(;;){let b=ne(D,y).g;D=H(D,b.j(y));let O=((D.g.length>0?D.g[0]:D.h)>>>0).toString(T);if(D=b,p(D))return O+S;for(;O.length<6;)O="0"+O;S=O+S}},r.i=function(T){return T<0?0:T<this.g.length?this.g[T]:this.h};function p(T){if(T.h!=0)return!1;for(let y=0;y<T.g.length;y++)if(T.g[y]!=0)return!1;return!0}function A(T){return T.h==-1}r.l=function(T){return T=H(this,T),A(T)?-1:p(T)?0:1};function R(T){let y=T.g.length,D=[];for(let S=0;S<y;S++)D[S]=~T.g[S];return new a(D,~T.h).add(g)}r.abs=function(){return A(this)?R(this):this},r.add=function(T){let y=Math.max(this.g.length,T.g.length),D=[],S=0;for(let b=0;b<=y;b++){let O=S+(this.i(b)&65535)+(T.i(b)&65535),w=(O>>>16)+(this.i(b)>>>16)+(T.i(b)>>>16);S=w>>>16,O&=65535,w&=65535,D[b]=w<<16|O}return new a(D,D[D.length-1]&-2147483648?-1:0)};function H(T,y){return T.add(R(y))}r.j=function(T){if(p(this)||p(T))return f;if(A(this))return A(T)?R(this).j(R(T)):R(R(this).j(T));if(A(T))return R(this.j(R(T)));if(this.l(_)<0&&T.l(_)<0)return l(this.m()*T.m());let y=this.g.length+T.g.length,D=[];for(var S=0;S<2*y;S++)D[S]=0;for(S=0;S<this.g.length;S++)for(let b=0;b<T.g.length;b++){let O=this.i(S)>>>16,w=this.i(S)&65535,_t=T.i(b)>>>16,Ur=T.i(b)&65535;D[2*S+2*b]+=w*Ur,W(D,2*S+2*b),D[2*S+2*b+1]+=O*Ur,W(D,2*S+2*b+1),D[2*S+2*b+1]+=w*_t,W(D,2*S+2*b+1),D[2*S+2*b+2]+=O*_t,W(D,2*S+2*b+2)}for(T=0;T<y;T++)D[T]=D[2*T+1]<<16|D[2*T];for(T=y;T<2*y;T++)D[T]=0;return new a(D,0)};function W(T,y){for(;(T[y]&65535)!=T[y];)T[y+1]+=T[y]>>>16,T[y]&=65535,y++}function j(T,y){this.g=T,this.h=y}function ne(T,y){if(p(y))throw Error("division by zero");if(p(T))return new j(f,f);if(A(T))return y=ne(R(T),y),new j(R(y.g),R(y.h));if(A(y))return y=ne(T,R(y)),new j(R(y.g),y.h);if(T.g.length>30){if(A(T)||A(y))throw Error("slowDivide_ only works with positive integers.");for(var D=g,S=y;S.l(T)<=0;)D=Be(D),S=Be(S);var b=oe(D,1),O=oe(S,1);for(S=oe(S,2),D=oe(D,2);!p(S);){var w=O.add(S);w.l(T)<=0&&(b=b.add(D),O=w),S=oe(S,1),D=oe(D,1)}return y=H(T,b.j(y)),new j(b,y)}for(b=f;T.l(y)>=0;){for(D=Math.max(1,Math.floor(T.m()/y.m())),S=Math.ceil(Math.log(D)/Math.LN2),S=S<=48?1:Math.pow(2,S-48),O=l(D),w=O.j(y);A(w)||w.l(T)>0;)D-=S,O=l(D),w=O.j(y);p(O)&&(O=g),b=b.add(O),T=H(T,w)}return new j(b,T)}r.B=function(T){return ne(this,T).h},r.and=function(T){let y=Math.max(this.g.length,T.g.length),D=[];for(let S=0;S<y;S++)D[S]=this.i(S)&T.i(S);return new a(D,this.h&T.h)},r.or=function(T){let y=Math.max(this.g.length,T.g.length),D=[];for(let S=0;S<y;S++)D[S]=this.i(S)|T.i(S);return new a(D,this.h|T.h)},r.xor=function(T){let y=Math.max(this.g.length,T.g.length),D=[];for(let S=0;S<y;S++)D[S]=this.i(S)^T.i(S);return new a(D,this.h^T.h)};function Be(T){let y=T.g.length+1,D=[];for(let S=0;S<y;S++)D[S]=T.i(S)<<1|T.i(S-1)>>>31;return new a(D,T.h)}function oe(T,y){let D=y>>5;y%=32;let S=T.g.length-D,b=[];for(let O=0;O<S;O++)b[O]=y>0?T.i(O+D)>>>y|T.i(O+D+1)<<32-y:T.i(O+D);return new a(b,T.h)}n.prototype.digest=n.prototype.A,n.prototype.reset=n.prototype.u,n.prototype.update=n.prototype.v,Vh=i_.Md5=n,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.B,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=l,a.fromString=B,An=i_.Integer=a}).apply(typeof s_<"u"?s_:typeof self<"u"?self:typeof window<"u"?window:{});function $e(r,e,t,n){if(t==="a"&&!n)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?r!==e||!n:!e.has(r))throw new TypeError("Cannot read private member from an object whose class did not declare it");return t==="m"?n:t==="a"?n.call(r):n?n.value:e.get(r)}var cc=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},bn={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Mh,pb,ii,Gh,Qa,lc,Uh,Hh,qh;(function(){var r,e=Object.defineProperty;function t(u){u=[typeof globalThis=="object"&&globalThis,u,typeof window=="object"&&window,typeof self=="object"&&self,typeof cc=="object"&&cc];for(var h=0;h<u.length;++h){var d=u[h];if(d&&d.Math==Math)return d}throw Error("Cannot find global object")}var n=t(this);function s(u,h){if(h)e:{var d=n;u=u.split(".");for(var C=0;C<u.length-1;C++){var P=u[C];if(!(P in d))break e;d=d[P]}u=u[u.length-1],C=d[u],h=h(C),h!=C&&h!=null&&e(d,u,{configurable:!0,writable:!0,value:h})}}s("Symbol.dispose",function(u){return u||Symbol("Symbol.dispose")}),s("Array.prototype.values",function(u){return u||function(){return this[Symbol.iterator]()}}),s("Object.entries",function(u){return u||function(h){var d=[],C;for(C in h)Object.prototype.hasOwnProperty.call(h,C)&&d.push([C,h[C]]);return d}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},a=this||self;function o(u){var h=typeof u;return h=="object"&&u!=null||h=="function"}function c(u,h,d){return u.call.apply(u.bind,arguments)}function l(u,h,d){return l=c,l.apply(null,arguments)}function B(u,h){var d=Array.prototype.slice.call(arguments,1);return function(){var C=d.slice();return C.push.apply(C,arguments),u.apply(this,C)}}function f(u,h){function d(){}d.prototype=h.prototype,u.Z=h.prototype,u.prototype=new d,u.prototype.constructor=u,u.Ob=function(C,P,F){for(var Q=Array(arguments.length-2),ce=2;ce<arguments.length;ce++)Q[ce-2]=arguments[ce];return h.prototype[P].apply(C,Q)}}var g=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?u=>u&&AsyncContext.Snapshot.wrap(u):u=>u;function _(u){let h=u.length;if(h>0){let d=Array(h);for(let C=0;C<h;C++)d[C]=u[C];return d}return[]}function p(u,h){for(let C=1;C<arguments.length;C++){let P=arguments[C];var d=typeof P;if(d=d!="object"?d:P?Array.isArray(P)?"array":d:"null",d=="array"||d=="object"&&typeof P.length=="number"){d=u.length||0;let F=P.length||0;u.length=d+F;for(let Q=0;Q<F;Q++)u[d+Q]=P[Q]}else u.push(P)}}class A{constructor(h,d){this.i=h,this.j=d,this.h=0,this.g=null}get(){let h;return this.h>0?(this.h--,h=this.g,this.g=h.next,h.next=null):h=this.i(),h}}function R(u){a.setTimeout(()=>{throw u},0)}function H(){var u=T;let h=null;return u.g&&(h=u.g,u.g=u.g.next,u.g||(u.h=null),h.next=null),h}class W{constructor(){this.h=this.g=null}add(h,d){let C=j.get();C.set(h,d),this.h?this.h.next=C:this.g=C,this.h=C}}var j=new A(()=>new ne,u=>u.reset());class ne{constructor(){this.next=this.g=this.h=null}set(h,d){this.h=h,this.g=d,this.next=null}reset(){this.next=this.g=this.h=null}}let Be,oe=!1,T=new W,y=()=>{let u=Promise.resolve(void 0);Be=()=>{u.then(D)}};function D(){for(var u;u=H();){try{u.h.call(u.g)}catch(d){R(d)}var h=j;h.j(u),h.h<100&&(h.h++,u.next=h.g,h.g=u)}oe=!1}function S(){this.u=this.u,this.C=this.C}S.prototype.u=!1,S.prototype.dispose=function(){this.u||(this.u=!0,this.N())},S.prototype[Symbol.dispose]=function(){this.dispose()},S.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function b(u,h){this.type=u,this.g=this.target=h,this.defaultPrevented=!1}b.prototype.h=function(){this.defaultPrevented=!0};var O=function(){if(!a.addEventListener||!Object.defineProperty)return!1;var u=!1,h=Object.defineProperty({},"passive",{get:function(){u=!0}});try{let d=()=>{};a.addEventListener("test",d,h),a.removeEventListener("test",d,h)}catch{}return u}();function w(u){return/^[\s\xa0]*$/.test(u)}function _t(u,h){b.call(this,u?u.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,u&&this.init(u,h)}f(_t,b),_t.prototype.init=function(u,h){let d=this.type=u.type,C=u.changedTouches&&u.changedTouches.length?u.changedTouches[0]:null;this.target=u.target||u.srcElement,this.g=h,h=u.relatedTarget,h||(d=="mouseover"?h=u.fromElement:d=="mouseout"&&(h=u.toElement)),this.relatedTarget=h,C?(this.clientX=C.clientX!==void 0?C.clientX:C.pageX,this.clientY=C.clientY!==void 0?C.clientY:C.pageY,this.screenX=C.screenX||0,this.screenY=C.screenY||0):(this.clientX=u.clientX!==void 0?u.clientX:u.pageX,this.clientY=u.clientY!==void 0?u.clientY:u.pageY,this.screenX=u.screenX||0,this.screenY=u.screenY||0),this.button=u.button,this.key=u.key||"",this.ctrlKey=u.ctrlKey,this.altKey=u.altKey,this.shiftKey=u.shiftKey,this.metaKey=u.metaKey,this.pointerId=u.pointerId||0,this.pointerType=u.pointerType,this.state=u.state,this.i=u,u.defaultPrevented&&_t.Z.h.call(this)},_t.prototype.h=function(){_t.Z.h.call(this);let u=this.i;u.preventDefault?u.preventDefault():u.returnValue=!1};var Ur="closure_listenable_"+(Math.random()*1e6|0),WI=0;function QI(u,h,d,C,P){this.listener=u,this.proxy=null,this.src=h,this.type=d,this.capture=!!C,this.ha=P,this.key=++WI,this.da=this.fa=!1}function gu(u){u.da=!0,u.listener=null,u.proxy=null,u.src=null,u.ha=null}function Cu(u,h,d){for(let C in u)h.call(d,u[C],C,u)}function $I(u,h){for(let d in u)h.call(void 0,u[d],d,u)}function wC(u){let h={};for(let d in u)h[d]=u[d];return h}let DC="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function IC(u,h){let d,C;for(let P=1;P<arguments.length;P++){C=arguments[P];for(d in C)u[d]=C[d];for(let F=0;F<DC.length;F++)d=DC[F],Object.prototype.hasOwnProperty.call(C,d)&&(u[d]=C[d])}}function mu(u){this.src=u,this.g={},this.h=0}mu.prototype.add=function(u,h,d,C,P){let F=u.toString();u=this.g[F],u||(u=this.g[F]=[],this.h++);let Q=_B(u,h,C,P);return Q>-1?(h=u[Q],d||(h.fa=!1)):(h=new QI(h,this.src,F,!!C,P),h.fa=d,u.push(h)),h};function EB(u,h){let d=h.type;if(d in u.g){var C=u.g[d],P=Array.prototype.indexOf.call(C,h,void 0),F;(F=P>=0)&&Array.prototype.splice.call(C,P,1),F&&(gu(h),u.g[d].length==0&&(delete u.g[d],u.h--))}}function _B(u,h,d,C){for(let P=0;P<u.length;++P){let F=u[P];if(!F.da&&F.listener==h&&F.capture==!!d&&F.ha==C)return P}return-1}var yB="closure_lm_"+(Math.random()*1e6|0),wB={};function TC(u,h,d,C,P){if(Array.isArray(h)){for(let F=0;F<h.length;F++)TC(u,h[F],d,C,P);return null}return d=vC(d),u&&u[Ur]?u.J(h,d,o(C)?!!C.capture:!1,P):YI(u,h,d,!1,C,P)}function YI(u,h,d,C,P,F){if(!h)throw Error("Invalid event type");let Q=o(P)?!!P.capture:!!P,ce=IB(u);if(ce||(u[yB]=ce=new mu(u)),d=ce.add(h,d,C,Q,F),d.proxy)return d;if(C=XI(),d.proxy=C,C.src=u,C.listener=d,u.addEventListener)O||(P=Q),P===void 0&&(P=!1),u.addEventListener(h.toString(),C,P);else if(u.attachEvent)u.attachEvent(bC(h.toString()),C);else if(u.addListener&&u.removeListener)u.addListener(C);else throw Error("addEventListener and attachEvent are unavailable.");return d}function XI(){function u(d){return h.call(u.src,u.listener,d)}let h=ZI;return u}function AC(u,h,d,C,P){if(Array.isArray(h))for(var F=0;F<h.length;F++)AC(u,h[F],d,C,P);else C=o(C)?!!C.capture:!!C,d=vC(d),u&&u[Ur]?(u=u.i,F=String(h).toString(),F in u.g&&(h=u.g[F],d=_B(h,d,C,P),d>-1&&(gu(h[d]),Array.prototype.splice.call(h,d,1),h.length==0&&(delete u.g[F],u.h--)))):u&&(u=IB(u))&&(h=u.g[h.toString()],u=-1,h&&(u=_B(h,d,C,P)),(d=u>-1?h[u]:null)&&DB(d))}function DB(u){if(typeof u!="number"&&u&&!u.da){var h=u.src;if(h&&h[Ur])EB(h.i,u);else{var d=u.type,C=u.proxy;h.removeEventListener?h.removeEventListener(d,C,u.capture):h.detachEvent?h.detachEvent(bC(d),C):h.addListener&&h.removeListener&&h.removeListener(C),(d=IB(h))?(EB(d,u),d.h==0&&(d.src=null,h[yB]=null)):gu(u)}}}function bC(u){return u in wB?wB[u]:wB[u]="on"+u}function ZI(u,h){if(u.da)u=!0;else{h=new _t(h,this);let d=u.listener,C=u.ha||u.src;u.fa&&DB(u),u=d.call(C,h)}return u}function IB(u){return u=u[yB],u instanceof mu?u:null}var TB="__closure_events_fn_"+(Math.random()*1e9>>>0);function vC(u){return typeof u=="function"?u:(u[TB]||(u[TB]=function(h){return u.handleEvent(h)}),u[TB])}function ot(){S.call(this),this.i=new mu(this),this.M=this,this.G=null}f(ot,S),ot.prototype[Ur]=!0,ot.prototype.removeEventListener=function(u,h,d,C){AC(this,u,h,d,C)};function gt(u,h){var d,C=u.G;if(C)for(d=[];C;C=C.G)d.push(C);if(u=u.M,C=h.type||h,typeof h=="string")h=new b(h,u);else if(h instanceof b)h.target=h.target||u;else{var P=h;h=new b(C,u),IC(h,P)}P=!0;let F,Q;if(d)for(Q=d.length-1;Q>=0;Q--)F=h.g=d[Q],P=Eu(F,C,!0,h)&&P;if(F=h.g=u,P=Eu(F,C,!0,h)&&P,P=Eu(F,C,!1,h)&&P,d)for(Q=0;Q<d.length;Q++)F=h.g=d[Q],P=Eu(F,C,!1,h)&&P}ot.prototype.N=function(){if(ot.Z.N.call(this),this.i){var u=this.i;for(let h in u.g){let d=u.g[h];for(let C=0;C<d.length;C++)gu(d[C]);delete u.g[h],u.h--}}this.G=null},ot.prototype.J=function(u,h,d,C){return this.i.add(String(u),h,!1,d,C)},ot.prototype.K=function(u,h,d,C){return this.i.add(String(u),h,!0,d,C)};function Eu(u,h,d,C){if(h=u.i.g[String(h)],!h)return!0;h=h.concat();let P=!0;for(let F=0;F<h.length;++F){let Q=h[F];if(Q&&!Q.da&&Q.capture==d){let ce=Q.listener,He=Q.ha||Q.src;Q.fa&&EB(u.i,Q),P=ce.call(He,C)!==!1&&P}}return P&&!C.defaultPrevented}function eT(u,h){if(typeof u!="function")if(u&&typeof u.handleEvent=="function")u=l(u.handleEvent,u);else throw Error("Invalid listener argument");return Number(h)>2147483647?-1:a.setTimeout(u,h||0)}function SC(u){u.g=eT(()=>{u.g=null,u.i&&(u.i=!1,SC(u))},u.l);let h=u.h;u.h=null,u.m.apply(null,h)}class tT extends S{constructor(h,d){super(),this.m=h,this.l=d,this.h=null,this.i=!1,this.g=null}j(h){this.h=arguments,this.g?this.i=!0:SC(this)}N(){super.N(),this.g&&(a.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function la(u){S.call(this),this.h=u,this.g={}}f(la,S);var RC=[];function PC(u){Cu(u.g,function(h,d){this.g.hasOwnProperty(d)&&DB(h)},u),u.g={}}la.prototype.N=function(){la.Z.N.call(this),PC(this)},la.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var AB=a.JSON.stringify,nT=a.JSON.parse,rT=class{stringify(u){return a.JSON.stringify(u,void 0)}parse(u){return a.JSON.parse(u,void 0)}};function NC(){}function OC(){}var Ba={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function bB(){b.call(this,"d")}f(bB,b);function vB(){b.call(this,"c")}f(vB,b);var Hr={},xC=null;function _u(){return xC=xC||new ot}Hr.Ia="serverreachability";function FC(u){b.call(this,Hr.Ia,u)}f(FC,b);function ha(u){let h=_u();gt(h,new FC(h))}Hr.STAT_EVENT="statevent";function LC(u,h){b.call(this,Hr.STAT_EVENT,u),this.stat=h}f(LC,b);function Ct(u){let h=_u();gt(h,new LC(h,u))}Hr.Ja="timingevent";function kC(u,h){b.call(this,Hr.Ja,u),this.size=h}f(kC,b);function fa(u,h){if(typeof u!="function")throw Error("Fn must not be null and must be a function");return a.setTimeout(function(){u()},h)}function da(){this.g=!0}da.prototype.ua=function(){this.g=!1};function sT(u,h,d,C,P,F){u.info(function(){if(u.g)if(F){var Q="",ce=F.split("&");for(let we=0;we<ce.length;we++){var He=ce[we].split("=");if(He.length>1){let Qe=He[0];He=He[1];let tn=Qe.split("_");Q=tn.length>=2&&tn[1]=="type"?Q+(Qe+"="+He+"&"):Q+(Qe+"=redacted&")}}}else Q=null;else Q=F;return"XMLHTTP REQ ("+C+") [attempt "+P+"]: "+h+`
`+d+`
`+Q})}function iT(u,h,d,C,P,F,Q){u.info(function(){return"XMLHTTP RESP ("+C+") [ attempt "+P+"]: "+h+`
`+d+`
`+F+" "+Q})}function zs(u,h,d,C){u.info(function(){return"XMLHTTP TEXT ("+h+"): "+oT(u,d)+(C?" "+C:"")})}function aT(u,h){u.info(function(){return"TIMEOUT: "+h})}da.prototype.info=function(){};function oT(u,h){if(!u.g)return h;if(!h)return null;try{let F=JSON.parse(h);if(F){for(u=0;u<F.length;u++)if(Array.isArray(F[u])){var d=F[u];if(!(d.length<2)){var C=d[1];if(Array.isArray(C)&&!(C.length<1)){var P=C[0];if(P!="noop"&&P!="stop"&&P!="close")for(let Q=1;Q<C.length;Q++)C[Q]=""}}}}return AB(F)}catch{return h}}var yu={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},VC={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},MC;function SB(){}f(SB,NC),SB.prototype.g=function(){return new XMLHttpRequest},MC=new SB;function pa(u){return encodeURIComponent(String(u))}function uT(u){var h=1;u=u.split(":");let d=[];for(;h>0&&u.length;)d.push(u.shift()),h--;return u.length&&d.push(u.join(":")),d}function Yn(u,h,d,C){this.j=u,this.i=h,this.l=d,this.S=C||1,this.V=new la(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new GC}function GC(){this.i=null,this.g="",this.h=!1}var UC={},RB={};function PB(u,h,d){u.M=1,u.A=Du(en(h)),u.u=d,u.R=!0,HC(u,null)}function HC(u,h){u.F=Date.now(),wu(u),u.B=en(u.A);var d=u.B,C=u.S;Array.isArray(C)||(C=[String(C)]),tm(d.i,"t",C),u.C=0,d=u.j.L,u.h=new GC,u.g=Em(u.j,d?h:null,!u.u),u.P>0&&(u.O=new tT(l(u.Y,u,u.g),u.P)),h=u.V,d=u.g,C=u.ba;var P="readystatechange";Array.isArray(P)||(P&&(RC[0]=P.toString()),P=RC);for(let F=0;F<P.length;F++){let Q=TC(d,P[F],C||h.handleEvent,!1,h.h||h);if(!Q)break;h.g[Q.key]=Q}h=u.J?wC(u.J):{},u.u?(u.v||(u.v="POST"),h["Content-Type"]="application/x-www-form-urlencoded",u.g.ea(u.B,u.v,u.u,h)):(u.v="GET",u.g.ea(u.B,u.v,null,h)),ha(),sT(u.i,u.v,u.B,u.l,u.S,u.u)}Yn.prototype.ba=function(u){u=u.target;let h=this.O;h&&er(u)==3?h.j():this.Y(u)},Yn.prototype.Y=function(u){try{if(u==this.g)e:{let ce=er(this.g),He=this.g.ya(),we=this.g.ca();if(!(ce<3)&&(ce!=3||this.g&&(this.h.h||this.g.la()||um(this.g)))){this.K||ce!=4||He==7||(He==8||we<=0?ha(3):ha(2)),NB(this);var h=this.g.ca();this.X=h;var d=cT(this);if(this.o=h==200,iT(this.i,this.v,this.B,this.l,this.S,ce,h),this.o){if(this.U&&!this.L){t:{if(this.g){var C,P=this.g;if((C=P.g?P.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!w(C)){var F=C;break t}}F=null}if(u=F)zs(this.i,this.l,u,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,OB(this,u);else{this.o=!1,this.m=3,Ct(12),qr(this),ga(this);break e}}if(this.R){u=!0;let Qe;for(;!this.K&&this.C<d.length;)if(Qe=lT(this,d),Qe==RB){ce==4&&(this.m=4,Ct(14),u=!1),zs(this.i,this.l,null,"[Incomplete Response]");break}else if(Qe==UC){this.m=4,Ct(15),zs(this.i,this.l,d,"[Invalid Chunk]"),u=!1;break}else zs(this.i,this.l,Qe,null),OB(this,Qe);if(qC(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),ce!=4||d.length!=0||this.h.h||(this.m=1,Ct(16),u=!1),this.o=this.o&&u,!u)zs(this.i,this.l,d,"[Invalid Chunked Response]"),qr(this),ga(this);else if(d.length>0&&!this.W){this.W=!0;var Q=this.j;Q.g==this&&Q.aa&&!Q.P&&(Q.j.info("Great, no buffering proxy detected. Bytes received: "+d.length),GB(Q),Q.P=!0,Ct(11))}}else zs(this.i,this.l,d,null),OB(this,d);ce==4&&qr(this),this.o&&!this.K&&(ce==4?pm(this.j,this):(this.o=!1,wu(this)))}else IT(this.g),h==400&&d.indexOf("Unknown SID")>0?(this.m=3,Ct(12)):(this.m=0,Ct(13)),qr(this),ga(this)}}}catch{}finally{}};function cT(u){if(!qC(u))return u.g.la();let h=um(u.g);if(h==="")return"";let d="",C=h.length,P=er(u.g)==4;if(!u.h.i){if(typeof TextDecoder>"u")return qr(u),ga(u),"";u.h.i=new a.TextDecoder}for(let F=0;F<C;F++)u.h.h=!0,d+=u.h.i.decode(h[F],{stream:!(P&&F==C-1)});return h.length=0,u.h.g+=d,u.C=0,u.h.g}function qC(u){return u.g?u.v=="GET"&&u.M!=2&&u.j.Aa:!1}function lT(u,h){var d=u.C,C=h.indexOf(`
`,d);return C==-1?RB:(d=Number(h.substring(d,C)),isNaN(d)?UC:(C+=1,C+d>h.length?RB:(h=h.slice(C,C+d),u.C=C+d,h)))}Yn.prototype.cancel=function(){this.K=!0,qr(this)};function wu(u){u.T=Date.now()+u.H,jC(u,u.H)}function jC(u,h){if(u.D!=null)throw Error("WatchDog timer not null");u.D=fa(l(u.aa,u),h)}function NB(u){u.D&&(a.clearTimeout(u.D),u.D=null)}Yn.prototype.aa=function(){this.D=null;let u=Date.now();u-this.T>=0?(aT(this.i,this.B),this.M!=2&&(ha(),Ct(17)),qr(this),this.m=2,ga(this)):jC(this,this.T-u)};function ga(u){u.j.I==0||u.K||pm(u.j,u)}function qr(u){NB(u);var h=u.O;h&&typeof h.dispose=="function"&&h.dispose(),u.O=null,PC(u.V),u.g&&(h=u.g,u.g=null,h.abort(),h.dispose())}function OB(u,h){try{var d=u.j;if(d.I!=0&&(d.g==u||xB(d.h,u))){if(!u.L&&xB(d.h,u)&&d.I==3){try{var C=d.Ba.g.parse(h)}catch{C=null}if(Array.isArray(C)&&C.length==3){var P=C;if(P[0]==0){e:if(!d.v){if(d.g)if(d.g.F+3e3<u.F)Su(d),bu(d);else break e;MB(d),Ct(18)}}else d.xa=P[1],0<d.xa-d.K&&P[2]<37500&&d.F&&d.A==0&&!d.C&&(d.C=fa(l(d.Va,d),6e3));zC(d.h)<=1&&d.ta&&(d.ta=void 0)}else Kr(d,11)}else if((u.L||d.g==u)&&Su(d),!w(h))for(P=d.Ba.g.parse(h),h=0;h<P.length;h++){let we=P[h],Qe=we[0];if(!(Qe<=d.K))if(d.K=Qe,we=we[1],d.I==2)if(we[0]=="c"){d.M=we[1],d.ba=we[2];let tn=we[3];tn!=null&&(d.ka=tn,d.j.info("VER="+d.ka));let Jr=we[4];Jr!=null&&(d.za=Jr,d.j.info("SVER="+d.za));let tr=we[5];tr!=null&&typeof tr=="number"&&tr>0&&(C=1.5*tr,d.O=C,d.j.info("backChannelRequestTimeoutMs_="+C)),C=d;let nr=u.g;if(nr){let Pu=nr.g?nr.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Pu){var F=C.h;F.g||Pu.indexOf("spdy")==-1&&Pu.indexOf("quic")==-1&&Pu.indexOf("h2")==-1||(F.j=F.l,F.g=new Set,F.h&&(FB(F,F.h),F.h=null))}if(C.G){let UB=nr.g?nr.g.getResponseHeader("X-HTTP-Session-Id"):null;UB&&(C.wa=UB,ve(C.J,C.G,UB))}}d.I=3,d.l&&d.l.ra(),d.aa&&(d.T=Date.now()-u.F,d.j.info("Handshake RTT: "+d.T+"ms")),C=d;var Q=u;if(C.na=mm(C,C.L?C.ba:null,C.W),Q.L){WC(C.h,Q);var ce=Q,He=C.O;He&&(ce.H=He),ce.D&&(NB(ce),wu(ce)),C.g=Q}else fm(C);d.i.length>0&&vu(d)}else we[0]!="stop"&&we[0]!="close"||Kr(d,7);else d.I==3&&(we[0]=="stop"||we[0]=="close"?we[0]=="stop"?Kr(d,7):VB(d):we[0]!="noop"&&d.l&&d.l.qa(we),d.A=0)}}ha(4)}catch{}}var BT=class{constructor(u,h){this.g=u,this.map=h}};function KC(u){this.l=u||10,a.PerformanceNavigationTiming?(u=a.performance.getEntriesByType("navigation"),u=u.length>0&&(u[0].nextHopProtocol=="hq"||u[0].nextHopProtocol=="h2")):u=!!(a.chrome&&a.chrome.loadTimes&&a.chrome.loadTimes()&&a.chrome.loadTimes().wasFetchedViaSpdy),this.j=u?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function JC(u){return u.h?!0:u.g?u.g.size>=u.j:!1}function zC(u){return u.h?1:u.g?u.g.size:0}function xB(u,h){return u.h?u.h==h:u.g?u.g.has(h):!1}function FB(u,h){u.g?u.g.add(h):u.h=h}function WC(u,h){u.h&&u.h==h?u.h=null:u.g&&u.g.has(h)&&u.g.delete(h)}KC.prototype.cancel=function(){if(this.i=QC(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let u of this.g.values())u.cancel();this.g.clear()}};function QC(u){if(u.h!=null)return u.i.concat(u.h.G);if(u.g!=null&&u.g.size!==0){let h=u.i;for(let d of u.g.values())h=h.concat(d.G);return h}return _(u.i)}var $C=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function hT(u,h){if(u){u=u.split("&");for(let d=0;d<u.length;d++){let C=u[d].indexOf("="),P,F=null;C>=0?(P=u[d].substring(0,C),F=u[d].substring(C+1)):P=u[d],h(P,F?decodeURIComponent(F.replace(/\+/g," ")):"")}}}function Xn(u){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let h;u instanceof Xn?(this.l=u.l,Ca(this,u.j),this.o=u.o,this.g=u.g,ma(this,u.u),this.h=u.h,LB(this,nm(u.i)),this.m=u.m):u&&(h=String(u).match($C))?(this.l=!1,Ca(this,h[1]||"",!0),this.o=Ea(h[2]||""),this.g=Ea(h[3]||"",!0),ma(this,h[4]),this.h=Ea(h[5]||"",!0),LB(this,h[6]||"",!0),this.m=Ea(h[7]||"")):(this.l=!1,this.i=new ya(null,this.l))}Xn.prototype.toString=function(){let u=[];var h=this.j;h&&u.push(_a(h,YC,!0),":");var d=this.g;return(d||h=="file")&&(u.push("//"),(h=this.o)&&u.push(_a(h,YC,!0),"@"),u.push(pa(d).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),d=this.u,d!=null&&u.push(":",String(d))),(d=this.h)&&(this.g&&d.charAt(0)!="/"&&u.push("/"),u.push(_a(d,d.charAt(0)=="/"?pT:dT,!0))),(d=this.i.toString())&&u.push("?",d),(d=this.m)&&u.push("#",_a(d,CT)),u.join("")},Xn.prototype.resolve=function(u){let h=en(this),d=!!u.j;d?Ca(h,u.j):d=!!u.o,d?h.o=u.o:d=!!u.g,d?h.g=u.g:d=u.u!=null;var C=u.h;if(d)ma(h,u.u);else if(d=!!u.h){if(C.charAt(0)!="/")if(this.g&&!this.h)C="/"+C;else{var P=h.h.lastIndexOf("/");P!=-1&&(C=h.h.slice(0,P+1)+C)}if(P=C,P==".."||P==".")C="";else if(P.indexOf("./")!=-1||P.indexOf("/.")!=-1){C=P.lastIndexOf("/",0)==0,P=P.split("/");let F=[];for(let Q=0;Q<P.length;){let ce=P[Q++];ce=="."?C&&Q==P.length&&F.push(""):ce==".."?((F.length>1||F.length==1&&F[0]!="")&&F.pop(),C&&Q==P.length&&F.push("")):(F.push(ce),C=!0)}C=F.join("/")}else C=P}return d?h.h=C:d=u.i.toString()!=="",d?LB(h,nm(u.i)):d=!!u.m,d&&(h.m=u.m),h};function en(u){return new Xn(u)}function Ca(u,h,d){u.j=d?Ea(h,!0):h,u.j&&(u.j=u.j.replace(/:$/,""))}function ma(u,h){if(h){if(h=Number(h),isNaN(h)||h<0)throw Error("Bad port number "+h);u.u=h}else u.u=null}function LB(u,h,d){h instanceof ya?(u.i=h,mT(u.i,u.l)):(d||(h=_a(h,gT)),u.i=new ya(h,u.l))}function ve(u,h,d){u.i.set(h,d)}function Du(u){return ve(u,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),u}function Ea(u,h){return u?h?decodeURI(u.replace(/%25/g,"%2525")):decodeURIComponent(u):""}function _a(u,h,d){return typeof u=="string"?(u=encodeURI(u).replace(h,fT),d&&(u=u.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),u):null}function fT(u){return u=u.charCodeAt(0),"%"+(u>>4&15).toString(16)+(u&15).toString(16)}var YC=/[#\/\?@]/g,dT=/[#\?:]/g,pT=/[#\?]/g,gT=/[#\?@]/g,CT=/#/g;function ya(u,h){this.h=this.g=null,this.i=u||null,this.j=!!h}function jr(u){u.g||(u.g=new Map,u.h=0,u.i&&hT(u.i,function(h,d){u.add(decodeURIComponent(h.replace(/\+/g," ")),d)}))}r=ya.prototype,r.add=function(u,h){jr(this),this.i=null,u=Ws(this,u);let d=this.g.get(u);return d||this.g.set(u,d=[]),d.push(h),this.h+=1,this};function XC(u,h){jr(u),h=Ws(u,h),u.g.has(h)&&(u.i=null,u.h-=u.g.get(h).length,u.g.delete(h))}function ZC(u,h){return jr(u),h=Ws(u,h),u.g.has(h)}r.forEach=function(u,h){jr(this),this.g.forEach(function(d,C){d.forEach(function(P){u.call(h,P,C,this)},this)},this)};function em(u,h){jr(u);let d=[];if(typeof h=="string")ZC(u,h)&&(d=d.concat(u.g.get(Ws(u,h))));else for(u=Array.from(u.g.values()),h=0;h<u.length;h++)d=d.concat(u[h]);return d}r.set=function(u,h){return jr(this),this.i=null,u=Ws(this,u),ZC(this,u)&&(this.h-=this.g.get(u).length),this.g.set(u,[h]),this.h+=1,this},r.get=function(u,h){return u?(u=em(this,u),u.length>0?String(u[0]):h):h};function tm(u,h,d){XC(u,h),d.length>0&&(u.i=null,u.g.set(Ws(u,h),_(d)),u.h+=d.length)}r.toString=function(){if(this.i)return this.i;if(!this.g)return"";let u=[],h=Array.from(this.g.keys());for(let C=0;C<h.length;C++){var d=h[C];let P=pa(d);d=em(this,d);for(let F=0;F<d.length;F++){let Q=P;d[F]!==""&&(Q+="="+pa(d[F])),u.push(Q)}}return this.i=u.join("&")};function nm(u){let h=new ya;return h.i=u.i,u.g&&(h.g=new Map(u.g),h.h=u.h),h}function Ws(u,h){return h=String(h),u.j&&(h=h.toLowerCase()),h}function mT(u,h){h&&!u.j&&(jr(u),u.i=null,u.g.forEach(function(d,C){let P=C.toLowerCase();C!=P&&(XC(this,C),tm(this,P,d))},u)),u.j=h}function ET(u,h){let d=new da;if(a.Image){let C=new Image;C.onload=B(Zn,d,"TestLoadImage: loaded",!0,h,C),C.onerror=B(Zn,d,"TestLoadImage: error",!1,h,C),C.onabort=B(Zn,d,"TestLoadImage: abort",!1,h,C),C.ontimeout=B(Zn,d,"TestLoadImage: timeout",!1,h,C),a.setTimeout(function(){C.ontimeout&&C.ontimeout()},1e4),C.src=u}else h(!1)}function _T(u,h){let d=new da,C=new AbortController,P=setTimeout(()=>{C.abort(),Zn(d,"TestPingServer: timeout",!1,h)},1e4);fetch(u,{signal:C.signal}).then(F=>{clearTimeout(P),F.ok?Zn(d,"TestPingServer: ok",!0,h):Zn(d,"TestPingServer: server error",!1,h)}).catch(()=>{clearTimeout(P),Zn(d,"TestPingServer: error",!1,h)})}function Zn(u,h,d,C,P){try{P&&(P.onload=null,P.onerror=null,P.onabort=null,P.ontimeout=null),C(d)}catch{}}function yT(){this.g=new rT}function Iu(u){this.i=u.Sb||null,this.h=u.ab||!1}f(Iu,NC),Iu.prototype.g=function(){return new Tu(this.i,this.h)};function Tu(u,h){ot.call(this),this.H=u,this.o=h,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}f(Tu,ot),r=Tu.prototype,r.open=function(u,h){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=u,this.D=h,this.readyState=1,Da(this)},r.send=function(u){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;let h={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};u&&(h.body=u),(this.H||a).fetch(new Request(this.D,h)).then(this.Pa.bind(this),this.ga.bind(this))},r.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,wa(this)),this.readyState=0},r.Pa=function(u){if(this.g&&(this.l=u,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=u.headers,this.readyState=2,Da(this)),this.g&&(this.readyState=3,Da(this),this.g)))if(this.responseType==="arraybuffer")u.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof a.ReadableStream<"u"&&"body"in u){if(this.j=u.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;rm(this)}else u.text().then(this.Oa.bind(this),this.ga.bind(this))};function rm(u){u.j.read().then(u.Ma.bind(u)).catch(u.ga.bind(u))}r.Ma=function(u){if(this.g){if(this.o&&u.value)this.response.push(u.value);else if(!this.o){var h=u.value?u.value:new Uint8Array(0);(h=this.B.decode(h,{stream:!u.done}))&&(this.response=this.responseText+=h)}u.done?wa(this):Da(this),this.readyState==3&&rm(this)}},r.Oa=function(u){this.g&&(this.response=this.responseText=u,wa(this))},r.Na=function(u){this.g&&(this.response=u,wa(this))},r.ga=function(){this.g&&wa(this)};function wa(u){u.readyState=4,u.l=null,u.j=null,u.B=null,Da(u)}r.setRequestHeader=function(u,h){this.A.append(u,h)},r.getResponseHeader=function(u){return this.h&&this.h.get(u.toLowerCase())||""},r.getAllResponseHeaders=function(){if(!this.h)return"";let u=[],h=this.h.entries();for(var d=h.next();!d.done;)d=d.value,u.push(d[0]+": "+d[1]),d=h.next();return u.join(`\r
`)};function Da(u){u.onreadystatechange&&u.onreadystatechange.call(u)}Object.defineProperty(Tu.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(u){this.m=u?"include":"same-origin"}});function sm(u){let h="";return Cu(u,function(d,C){h+=C,h+=":",h+=d,h+=`\r
`}),h}function kB(u,h,d){e:{for(C in d){var C=!1;break e}C=!0}C||(d=sm(d),typeof u=="string"?d!=null&&pa(d):ve(u,h,d))}function Se(u){ot.call(this),this.headers=new Map,this.L=u||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}f(Se,ot);var wT=/^https?$/i,DT=["POST","PUT"];r=Se.prototype,r.Fa=function(u){this.H=u},r.ea=function(u,h,d,C){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+u);h=h?h.toUpperCase():"GET",this.D=u,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():MC.g(),this.g.onreadystatechange=g(l(this.Ca,this));try{this.B=!0,this.g.open(h,String(u),!0),this.B=!1}catch(F){im(this,F);return}if(u=d||"",d=new Map(this.headers),C)if(Object.getPrototypeOf(C)===Object.prototype)for(var P in C)d.set(P,C[P]);else if(typeof C.keys=="function"&&typeof C.get=="function")for(let F of C.keys())d.set(F,C.get(F));else throw Error("Unknown input type for opt_headers: "+String(C));C=Array.from(d.keys()).find(F=>F.toLowerCase()=="content-type"),P=a.FormData&&u instanceof a.FormData,!(Array.prototype.indexOf.call(DT,h,void 0)>=0)||C||P||d.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[F,Q]of d)this.g.setRequestHeader(F,Q);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(u),this.v=!1}catch(F){im(this,F)}};function im(u,h){u.h=!1,u.g&&(u.j=!0,u.g.abort(),u.j=!1),u.l=h,u.o=5,am(u),Au(u)}function am(u){u.A||(u.A=!0,gt(u,"complete"),gt(u,"error"))}r.abort=function(u){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=u||7,gt(this,"complete"),gt(this,"abort"),Au(this))},r.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Au(this,!0)),Se.Z.N.call(this)},r.Ca=function(){this.u||(this.B||this.v||this.j?om(this):this.Xa())},r.Xa=function(){om(this)};function om(u){if(u.h&&typeof i<"u"){if(u.v&&er(u)==4)setTimeout(u.Ca.bind(u),0);else if(gt(u,"readystatechange"),er(u)==4){u.h=!1;try{let F=u.ca();e:switch(F){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var h=!0;break e;default:h=!1}var d;if(!(d=h)){var C;if(C=F===0){let Q=String(u.D).match($C)[1]||null;!Q&&a.self&&a.self.location&&(Q=a.self.location.protocol.slice(0,-1)),C=!wT.test(Q?Q.toLowerCase():"")}d=C}if(d)gt(u,"complete"),gt(u,"success");else{u.o=6;try{var P=er(u)>2?u.g.statusText:""}catch{P=""}u.l=P+" ["+u.ca()+"]",am(u)}}finally{Au(u)}}}}function Au(u,h){if(u.g){u.m&&(clearTimeout(u.m),u.m=null);let d=u.g;u.g=null,h||gt(u,"ready");try{d.onreadystatechange=null}catch{}}}r.isActive=function(){return!!this.g};function er(u){return u.g?u.g.readyState:0}r.ca=function(){try{return er(this)>2?this.g.status:-1}catch{return-1}},r.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},r.La=function(u){if(this.g){var h=this.g.responseText;return u&&h.indexOf(u)==0&&(h=h.substring(u.length)),nT(h)}};function um(u){try{if(!u.g)return null;if("response"in u.g)return u.g.response;switch(u.F){case"":case"text":return u.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in u.g)return u.g.mozResponseArrayBuffer}return null}catch{return null}}function IT(u){let h={};u=(u.g&&er(u)>=2&&u.g.getAllResponseHeaders()||"").split(`\r
`);for(let C=0;C<u.length;C++){if(w(u[C]))continue;var d=uT(u[C]);let P=d[0];if(d=d[1],typeof d!="string")continue;d=d.trim();let F=h[P]||[];h[P]=F,F.push(d)}$I(h,function(C){return C.join(", ")})}r.ya=function(){return this.o},r.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function Ia(u,h,d){return d&&d.internalChannelParams&&d.internalChannelParams[u]||h}function cm(u){this.za=0,this.i=[],this.j=new da,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=Ia("failFast",!1,u),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=Ia("baseRetryDelayMs",5e3,u),this.Za=Ia("retryDelaySeedMs",1e4,u),this.Ta=Ia("forwardChannelMaxRetries",2,u),this.va=Ia("forwardChannelRequestTimeoutMs",2e4,u),this.ma=u&&u.xmlHttpFactory||void 0,this.Ua=u&&u.Rb||void 0,this.Aa=u&&u.useFetchStreams||!1,this.O=void 0,this.L=u&&u.supportsCrossDomainXhr||!1,this.M="",this.h=new KC(u&&u.concurrentRequestLimit),this.Ba=new yT,this.S=u&&u.fastHandshake||!1,this.R=u&&u.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=u&&u.Pb||!1,u&&u.ua&&this.j.ua(),u&&u.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&u&&u.detectBufferingProxy||!1,this.ia=void 0,u&&u.longPollingTimeout&&u.longPollingTimeout>0&&(this.ia=u.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}r=cm.prototype,r.ka=8,r.I=1,r.connect=function(u,h,d,C){Ct(0),this.W=u,this.H=h||{},d&&C!==void 0&&(this.H.OSID=d,this.H.OAID=C),this.F=this.X,this.J=mm(this,null,this.W),vu(this)};function VB(u){if(lm(u),u.I==3){var h=u.V++,d=en(u.J);if(ve(d,"SID",u.M),ve(d,"RID",h),ve(d,"TYPE","terminate"),Ta(u,d),h=new Yn(u,u.j,h),h.M=2,h.A=Du(en(d)),d=!1,a.navigator&&a.navigator.sendBeacon)try{d=a.navigator.sendBeacon(h.A.toString(),"")}catch{}!d&&a.Image&&(new Image().src=h.A,d=!0),d||(h.g=Em(h.j,null),h.g.ea(h.A)),h.F=Date.now(),wu(h)}Cm(u)}function bu(u){u.g&&(GB(u),u.g.cancel(),u.g=null)}function lm(u){bu(u),u.v&&(a.clearTimeout(u.v),u.v=null),Su(u),u.h.cancel(),u.m&&(typeof u.m=="number"&&a.clearTimeout(u.m),u.m=null)}function vu(u){if(!JC(u.h)&&!u.m){u.m=!0;var h=u.Ea;Be||y(),oe||(Be(),oe=!0),T.add(h,u),u.D=0}}function TT(u,h){return zC(u.h)>=u.h.j-(u.m?1:0)?!1:u.m?(u.i=h.G.concat(u.i),!0):u.I==1||u.I==2||u.D>=(u.Sa?0:u.Ta)?!1:(u.m=fa(l(u.Ea,u,h),gm(u,u.D)),u.D++,!0)}r.Ea=function(u){if(this.m)if(this.m=null,this.I==1){if(!u){this.V=Math.floor(Math.random()*1e5),u=this.V++;let P=new Yn(this,this.j,u),F=this.o;if(this.U&&(F?(F=wC(F),IC(F,this.U)):F=this.U),this.u!==null||this.R||(P.J=F,F=null),this.S)e:{for(var h=0,d=0;d<this.i.length;d++){t:{var C=this.i[d];if("__data__"in C.map&&(C=C.map.__data__,typeof C=="string")){C=C.length;break t}C=void 0}if(C===void 0)break;if(h+=C,h>4096){h=d;break e}if(h===4096||d===this.i.length-1){h=d+1;break e}}h=1e3}else h=1e3;h=hm(this,P,h),d=en(this.J),ve(d,"RID",u),ve(d,"CVER",22),this.G&&ve(d,"X-HTTP-Session-Id",this.G),Ta(this,d),F&&(this.R?h="headers="+pa(sm(F))+"&"+h:this.u&&kB(d,this.u,F)),FB(this.h,P),this.Ra&&ve(d,"TYPE","init"),this.S?(ve(d,"$req",h),ve(d,"SID","null"),P.U=!0,PB(P,d,null)):PB(P,d,h),this.I=2}}else this.I==3&&(u?Bm(this,u):this.i.length==0||JC(this.h)||Bm(this))};function Bm(u,h){var d;h?d=h.l:d=u.V++;let C=en(u.J);ve(C,"SID",u.M),ve(C,"RID",d),ve(C,"AID",u.K),Ta(u,C),u.u&&u.o&&kB(C,u.u,u.o),d=new Yn(u,u.j,d,u.D+1),u.u===null&&(d.J=u.o),h&&(u.i=h.G.concat(u.i)),h=hm(u,d,1e3),d.H=Math.round(u.va*.5)+Math.round(u.va*.5*Math.random()),FB(u.h,d),PB(d,C,h)}function Ta(u,h){u.H&&Cu(u.H,function(d,C){ve(h,C,d)}),u.l&&Cu({},function(d,C){ve(h,C,d)})}function hm(u,h,d){d=Math.min(u.i.length,d);let C=u.l?l(u.l.Ka,u.l,u):null;e:{var P=u.i;let ce=-1;for(;;){let He=["count="+d];ce==-1?d>0?(ce=P[0].g,He.push("ofs="+ce)):ce=0:He.push("ofs="+ce);let we=!0;for(let Qe=0;Qe<d;Qe++){var F=P[Qe].g;let tn=P[Qe].map;if(F-=ce,F<0)ce=Math.max(0,P[Qe].g-100),we=!1;else try{F="req"+F+"_"||"";try{var Q=tn instanceof Map?tn:Object.entries(tn);for(let[Jr,tr]of Q){let nr=tr;o(tr)&&(nr=AB(tr)),He.push(F+Jr+"="+encodeURIComponent(nr))}}catch(Jr){throw He.push(F+"type="+encodeURIComponent("_badmap")),Jr}}catch{C&&C(tn)}}if(we){Q=He.join("&");break e}}Q=void 0}return u=u.i.splice(0,d),h.G=u,Q}function fm(u){if(!u.g&&!u.v){u.Y=1;var h=u.Da;Be||y(),oe||(Be(),oe=!0),T.add(h,u),u.A=0}}function MB(u){return u.g||u.v||u.A>=3?!1:(u.Y++,u.v=fa(l(u.Da,u),gm(u,u.A)),u.A++,!0)}r.Da=function(){if(this.v=null,dm(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var u=4*this.T;this.j.info("BP detection timer enabled: "+u),this.B=fa(l(this.Wa,this),u)}},r.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,Ct(10),bu(this),dm(this))};function GB(u){u.B!=null&&(a.clearTimeout(u.B),u.B=null)}function dm(u){u.g=new Yn(u,u.j,"rpc",u.Y),u.u===null&&(u.g.J=u.o),u.g.P=0;var h=en(u.na);ve(h,"RID","rpc"),ve(h,"SID",u.M),ve(h,"AID",u.K),ve(h,"CI",u.F?"0":"1"),!u.F&&u.ia&&ve(h,"TO",u.ia),ve(h,"TYPE","xmlhttp"),Ta(u,h),u.u&&u.o&&kB(h,u.u,u.o),u.O&&(u.g.H=u.O);var d=u.g;u=u.ba,d.M=1,d.A=Du(en(h)),d.u=null,d.R=!0,HC(d,u)}r.Va=function(){this.C!=null&&(this.C=null,bu(this),MB(this),Ct(19))};function Su(u){u.C!=null&&(a.clearTimeout(u.C),u.C=null)}function pm(u,h){var d=null;if(u.g==h){Su(u),GB(u),u.g=null;var C=2}else if(xB(u.h,h))d=h.G,WC(u.h,h),C=1;else return;if(u.I!=0){if(h.o)if(C==1){d=h.u?h.u.length:0,h=Date.now()-h.F;var P=u.D;C=_u(),gt(C,new kC(C,d)),vu(u)}else fm(u);else if(P=h.m,P==3||P==0&&h.X>0||!(C==1&&TT(u,h)||C==2&&MB(u)))switch(d&&d.length>0&&(h=u.h,h.i=h.i.concat(d)),P){case 1:Kr(u,5);break;case 4:Kr(u,10);break;case 3:Kr(u,6);break;default:Kr(u,2)}}}function gm(u,h){let d=u.Qa+Math.floor(Math.random()*u.Za);return u.isActive()||(d*=2),d*h}function Kr(u,h){if(u.j.info("Error code "+h),h==2){var d=l(u.bb,u),C=u.Ua;let P=!C;C=new Xn(C||"//www.google.com/images/cleardot.gif"),a.location&&a.location.protocol=="http"||Ca(C,"https"),Du(C),P?ET(C.toString(),d):_T(C.toString(),d)}else Ct(2);u.I=0,u.l&&u.l.pa(h),Cm(u),lm(u)}r.bb=function(u){u?(this.j.info("Successfully pinged google.com"),Ct(2)):(this.j.info("Failed to ping google.com"),Ct(1))};function Cm(u){if(u.I=0,u.ja=[],u.l){let h=QC(u.h);(h.length!=0||u.i.length!=0)&&(p(u.ja,h),p(u.ja,u.i),u.h.i.length=0,_(u.i),u.i.length=0),u.l.oa()}}function mm(u,h,d){var C=d instanceof Xn?en(d):new Xn(d);if(C.g!="")h&&(C.g=h+"."+C.g),ma(C,C.u);else{var P=a.location;C=P.protocol,h=h?h+"."+P.hostname:P.hostname,P=+P.port;let F=new Xn(null);C&&Ca(F,C),h&&(F.g=h),P&&ma(F,P),d&&(F.h=d),C=F}return d=u.G,h=u.wa,d&&h&&ve(C,d,h),ve(C,"VER",u.ka),Ta(u,C),C}function Em(u,h,d){if(h&&!u.L)throw Error("Can't create secondary domain capable XhrIo object.");return h=u.Aa&&!u.ma?new Se(new Iu({ab:d})):new Se(u.ma),h.Fa(u.L),h}r.isActive=function(){return!!this.l&&this.l.isActive(this)};function _m(){}r=_m.prototype,r.ra=function(){},r.qa=function(){},r.pa=function(){},r.oa=function(){},r.isActive=function(){return!0},r.Ka=function(){};function Ru(){}Ru.prototype.g=function(u,h){return new vt(u,h)};function vt(u,h){ot.call(this),this.g=new cm(h),this.l=u,this.h=h&&h.messageUrlParams||null,u=h&&h.messageHeaders||null,h&&h.clientProtocolHeaderRequired&&(u?u["X-Client-Protocol"]="webchannel":u={"X-Client-Protocol":"webchannel"}),this.g.o=u,u=h&&h.initMessageHeaders||null,h&&h.messageContentType&&(u?u["X-WebChannel-Content-Type"]=h.messageContentType:u={"X-WebChannel-Content-Type":h.messageContentType}),h&&h.sa&&(u?u["X-WebChannel-Client-Profile"]=h.sa:u={"X-WebChannel-Client-Profile":h.sa}),this.g.U=u,(u=h&&h.Qb)&&!w(u)&&(this.g.u=u),this.A=h&&h.supportsCrossDomainXhr||!1,this.v=h&&h.sendRawJson||!1,(h=h&&h.httpSessionIdParam)&&!w(h)&&(this.g.G=h,u=this.h,u!==null&&h in u&&(u=this.h,h in u&&delete u[h])),this.j=new Qs(this)}f(vt,ot),vt.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},vt.prototype.close=function(){VB(this.g)},vt.prototype.o=function(u){var h=this.g;if(typeof u=="string"){var d={};d.__data__=u,u=d}else this.v&&(d={},d.__data__=AB(u),u=d);h.i.push(new BT(h.Ya++,u)),h.I==3&&vu(h)},vt.prototype.N=function(){this.g.l=null,delete this.j,VB(this.g),delete this.g,vt.Z.N.call(this)};function ym(u){bB.call(this),u.__headers__&&(this.headers=u.__headers__,this.statusCode=u.__status__,delete u.__headers__,delete u.__status__);var h=u.__sm__;if(h){e:{for(let d in h){u=d;break e}u=void 0}(this.i=u)&&(u=this.i,h=h!==null&&u in h?h[u]:void 0),this.data=h}else this.data=u}f(ym,bB);function wm(){vB.call(this),this.status=1}f(wm,vB);function Qs(u){this.g=u}f(Qs,_m),Qs.prototype.ra=function(){gt(this.g,"a")},Qs.prototype.qa=function(u){gt(this.g,new ym(u))},Qs.prototype.pa=function(u){gt(this.g,new wm)},Qs.prototype.oa=function(){gt(this.g,"b")},Ru.prototype.createWebChannel=Ru.prototype.g,vt.prototype.send=vt.prototype.o,vt.prototype.open=vt.prototype.m,vt.prototype.close=vt.prototype.close,qh=bn.createWebChannelTransport=function(){return new Ru},Hh=bn.getStatEventTarget=function(){return _u()},Uh=bn.Event=Hr,lc=bn.Stat={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},yu.NO_ERROR=0,yu.TIMEOUT=8,yu.HTTP_ERROR=6,Qa=bn.ErrorCode=yu,VC.COMPLETE="complete",Gh=bn.EventType=VC,OC.EventType=Ba,Ba.OPEN="a",Ba.CLOSE="b",Ba.ERROR="c",Ba.MESSAGE="d",ot.prototype.listen=ot.prototype.J,ii=bn.WebChannel=OC,pb=bn.FetchXmlHttpFactory=Iu,Se.prototype.listenOnce=Se.prototype.K,Se.prototype.getLastError=Se.prototype.Ha,Se.prototype.getLastErrorCode=Se.prototype.ya,Se.prototype.getStatus=Se.prototype.ca,Se.prototype.getResponseJson=Se.prototype.La,Se.prototype.getResponseText=Se.prototype.la,Se.prototype.send=Se.prototype.ea,Se.prototype.setWithCredentials=Se.prototype.Fa,Mh=bn.XhrIo=Se}).apply(typeof cc<"u"?cc:typeof self<"u"?self:typeof window<"u"?window:{});/*!
* re2js
* RE2JS is the JavaScript port of RE2, a regular expression engine that provides linear time matching
*
* @version v2.11.0
* @author Oleksii Vasyliev
* @homepage https://github.com/le0pard/re2js#readme
* @repository [object Object]
* @license MIT
*/var V=class rs{static FOLD_CASE=1;static LITERAL=2;static CLASS_NL=4;static DOT_NL=8;static ONE_LINE=16;static NON_GREEDY=32;static PERL_X=64;static UNICODE_GROUPS=128;static WAS_DOLLAR=256;static LOOKBEHIND=512;static MATCH_NL=rs.CLASS_NL|rs.DOT_NL;static PERL=rs.CLASS_NL|rs.ONE_LINE|rs.PERL_X|rs.UNICODE_GROUPS;static POSIX=0;static UNANCHORED=0;static ANCHOR_START=1;static ANCHOR_BOTH=2},it={CASE_INSENSITIVE:1,DOTALL:2,MULTILINE:4,DISABLE_UNICODE_GROUPS:8,LONGEST_MATCH:16,LOOKBEHINDS:512},Za=128,Wh=new Int32Array(Za),Qh=new Int32Array(Za),Bc=65535;for(let r=0;r<Za;r++)r>=97&&r<=122?Wh[r]=r-32:Wh[r]=r,r>=65&&r<=90?Qh[r]=r+32:Qh[r]=r;var M=class{static CODES=Object.freeze({"\x07":7,"\b":8,"	":9,"\n":10,"\v":11,"\f":12,"\r":13," ":32,'"':34,$:36,"&":38,"'":39,"(":40,")":41,"*":42,"+":43,"-":45,".":46,0:48,1:49,2:50,3:51,4:52,5:53,6:54,7:55,8:56,9:57,":":58,"<":60,">":62,"?":63,A:65,B:66,C:67,F:70,P:80,Q:81,U:85,Z:90,"[":91,"\\":92,"]":93,"^":94,_:95,"`":96,a:97,b:98,f:102,i:105,m:109,n:110,r:114,s:115,t:116,v:118,x:120,z:122,"{":123,"|":124,"}":125});static toUpperCase(r){if(r<Za)return Wh[r];let e=String.fromCodePoint(r).toUpperCase(),t=e.codePointAt(0)>Bc?2:1;if(e.length>t)return r;let n=String.fromCodePoint(e.codePointAt(0)).toLowerCase(),s=n.codePointAt(0)>Bc?2:1;return n.length>s||n.codePointAt(0)!==r?r:e.codePointAt(0)}static toLowerCase(r){if(r<Za)return Qh[r];let e=String.fromCodePoint(r).toLowerCase(),t=e.codePointAt(0)>Bc?2:1;if(e.length>t)return r;let n=String.fromCodePoint(e.codePointAt(0)).toUpperCase(),s=n.codePointAt(0)>Bc?2:1;return n.length>s||n.codePointAt(0)!==r?r:e.codePointAt(0)}},m=class{constructor(r,e=!1){this.data=r,this.isStride1=e,this.SIZE=e?2:3}getLo(r){return this.data[r*this.SIZE]}getHi(r){return this.data[r*this.SIZE+1]}getStride(r){return this.isStride1?1:this.data[r*this.SIZE+2]}get length(){return this.data.length/this.SIZE}},gb="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-",k_=new Uint8Array(256);for(let r=0;r<64;r++)k_[gb.charCodeAt(r)]=r;var V_=r=>{let e=[],t=0,n=0;for(let s=0;s<r.length;s++){let i=k_[r.charCodeAt(s)];t|=(i&31)<<n,(i&32)===0?(e.push(t),t=0,n=0):n+=5}return e},E=(r,e)=>{let t=V_(r),n=e?t.length/2:t.length/3,s=new Uint32Array(n*3),i=0,a=0;for(let o=0;o<n;o++)i+=t[a++],s[o*3]=i,i+=t[a++],s[o*3+1]=i,s[o*3+2]=e?1:t[a++];return s},Cb=r=>{let e=V_(r),t=new Map,n=0;for(let s=0;s<e.length;s+=2){n+=e[s];let i=e[s+1],a=i>>>1^-(i&1);t.set(n,n+a)}return t},hc=class{constructor(r){this.initializer=r,this.cache=new Map}has(r){return Object.hasOwn(this.initializer,r)}get(r){if(this.cache.has(r))return this.cache.get(r);let e=this.has(r)?this.initializer[r]():null;return this.cache.set(r,e),e}},Rt=class{static _CASE_ORBIT=null;static get CASE_ORBIT(){return this._CASE_ORBIT||(this._CASE_ORBIT=Cb("rCgCIgCY+rQI4QiCuuBLgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCCgCBgCBgCBgCBgCBgCBgCB+7OB-BB-BB-BB-BB-BBskQB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BC-BB-BB-BB-BB-BB-BB-BByHBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBxHBCBBBCBBBCBBB3SBmMBkNBCBBBCBBB8MBCBBB6MB6MBCBBC+EB0MB2MBCBBB6MB+MBiGBmNBiNBCBBBmKBikzCBmNBqNBkIBsNBCBBBCBBBCBBB0NBCBBB0NDCBBB0NBCBBByNByNBCBBBCBBB2NBCBBDCBBCwDFCBCBDBCBCBDBCBCBDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB9EBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBCBDBCBBBhGBvDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBjICCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBH2iVBCBBBlKBwiVB+jVB+jVBCBBBlMBqEBuEBCBBBCBBBCBBBCBBBCBBB+hVB4hVB8hVBjNB7MC5MB5MCzMC1MB+0yCE5MB20yCC9MBu2yCBwyyCBo0yCChNBlNBo0yCBu-UBi0yCDlNC6-UBpNDrNIu+UDzNCm0yCBzNE0yyCBzNBpEBxNBxNBtEG1NLqxyCBkxyCnFoFrBCBBBCBBDCBBEkIBkIBkICoHHsCCqCBqCBqCCgEC+DB+DBmkOBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCC+BBgCBgCBgCBgCBgCBgCBgCBgCBrCBpCBpCBpCBmjOB-BB8BB-BB-BBgEB-BB-BByBBqgOBsDB-BBtwBB-BB-BB-BBsBBgDBCB-BB-BB-BBeB-BB-BB61OB-BB-BB-DB9DB9DBQB7DBmCE9CBrDBPBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBrFB-EBOBnHB3FB-FCCBBBNBCBBCjIBjIBjIBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB8kMB-BB6kMB-BB-BB-BB-BB-BB-BB-BB-BB-BBokMB-BB-BBkkMBkkMB-BB-BB-BB-BB-BB-BB-BB4jMB-BB-BB-BB-BB-BB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EBCBBBCBoiMBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBJCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBeBCBBBCBBBCBBBCBBBCBBBCBBBCBBBdBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDL-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-C64CgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOCgmOGgmODg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FDg8FBg8FBg8FhVg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBQBQBQBQBQBQDPBPBPBPBPBPjkC7mMB5mMBnmMBjmMBCBlmMB3lMBpiMBk8kCBCBBG-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FD-7FB-7FB-7F6FoglCEsuHRwjlCyDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCB0DBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBG1DD97OCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPEQCQCQCQCPCPCPCPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPB0EB0EBsFBsFBsFBsFBoGBoGBgIBgIBgHBgHB8HB8HDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQCSFPBPBzEBzEBRCxnOFSFrFBrFBrFBrFBREQBQClkOFPBPBnGBnGFQBQCljOCODPBPB-GB-GBNHSF-HB-HB7HB7HBRqJ53OE9tQBrmQH4Bc3BSgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfECBByZ0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzB34BgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CBCBBBt-UBruHBt+UB1iVBviVBCBBBCBBBCBBB3hVB5-UB9hVB7hVCCBBCCBBI9jVB9jVBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBICBBBCBBECBBN-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOC-lOG-lOzoeCBBBCBBBCBBBCBBBCBBBCBl8kCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBTCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBnECBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBKCBBBCBBBnglCBCBBBCBBBCBBBCBBBCBBECBBBvyyCDCBBBCBBBgDCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBn0yCB90yCB10yCBh0yCBn0yCCjxyCBzyyCBpxyCBg6BBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB-CBl0yCBvjlCBCBBBCBBBt2yCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBhkzCZCBB9a-5Bd-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCm6TCBB7gBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCH-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BmlBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvChDwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCFvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvC1DuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCCuCBuCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCCtCBtCk2BgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEO-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-D+CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCL-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-B74CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhrVgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BD1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BtxekCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjC")),this._CASE_ORBIT}static _Print=null;static get Print(){return this._Print||(this._Print=new m(E("hB9CBjBLBCpWBDFBFGBCCCBSBCsMBClBBDxBBDCBC2BBJaBFFBSVBC-FBCvBBD6BBDkDBP6BBDwBBDOBCbBDCCBJBGfBIqCBCgFBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYBDCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPBLCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGBCCBCHBDBBDVBCGBCBBCEBDIBDBBDCBICBFBBCEBDRBLBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBGMBCCBCWBCPBDIBCCBCDBIBBCCBCBBDDBDJBIVBCCBCWBCJBCEBDIBCCBCDBIBBGCBCDBDJBCCBNMBCCBCyBBCCBCFBFPBDZBCCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBN5BBFcBmBBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDBhBnCBCjBBFmBBCjBBCOBCMBmBlGBCGGD4LBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBH1CBDFBD-TBCbBE4CBIVBKXBKTBNMBCCBCBBN9CBDJBHJBHNBCKBH4CBIqBBGlCBLeBCLBFLBFEEBoBBDEBMrBBFZBHKBE9BBDgCBCcBDKBHJBHNBDtBBDLBVsCBClFBJ7BBEOBE9BBGqBBDKBJqBBG1QBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBSXBJuBBSBBDaBCMBEhBBPgBBQrEBF5UBXKBWz4BBD9LBGsBBCGGD3BBIBBPXBKGBCGBCGBCGBCGBCGBCGBCGBC9DBjBZBC4CBN1GBbPBC+BBC1CBDmDBGqBBC9CBC1CBKvBBCszcBE2BBK7KBV3FBJ8GBV7BBEJBH3BBJlCBJLBHzDBMdBEtCBCKBFgBBC2BBKNBDJBDmDBZbBLFBDFBDFBKGBCGBC7BBF9DBDJBHj9KBNWBFwBBloItLBDpDBnBGBNEBGZBCEBCCCBCCBCCBoUBhBpBBHyBBCSBCDBFEBCmEBF9FBEFBDFBDFBDCBEGBCGBOBBDLBCZBCSBCBBCOBDNBjB6DBGCBFsBBE3CBCMBEwBwBBsBBjEcBEwBBQbBFjBBKdBGqBBGdBCkBBFNBrB9EBDJBHjBBFjBBFnBBJzBBMLBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBCnCBJIBxBSBCBBGgBBEaBGaBnB3BBFTBDxBBCBBGHBCCBCcBDCBFJBIIBI-BBhBmBBFLBK1BBEcBDaBGZBIDBNGBxCoCB4ByBBOyBBItBBJJBHlBBEcBJBBxGeBCpBBCCBDBBRFBJIBiBtBBJpBBXZBnBbBVWBKtCBFjBBK9BBCEBOYBIJBH0BBCRBJmBBK-CBCTBMRBCuBB-BGBCCCBCBCOBCKBH6BBGJBHDBCHBDBBDVBCGBCBBCEBCJBDBBDCBDHHGGBDGBEEBMJBCDDClBBCJBCDDCDBCJBCBBJBBe7CBCEBfnCBJJBnF1BBDlBBjBkCBMJBHMBU5BBHJBHTBdaBDOBFWB6F7BBlDyCBNHBDDDBGBCBBCdBCBBDLBKJBnCHBDtBBDKBcnCBJyCBOoCBIJB3CHB5ChBBPJBHIBCsBBCNBLcBEfBDVBCNBqCGBCBBCrBBECCBCCBHBJJBHFBCBBCkBBCBBCFBIJBHrBBFJB3HYBIQBCoBBEcB2CQQBwBBO6cBnDuDBCEBMjGBtyCiDBOvhBBRVBL68DBGmSB61G5BBn2B4RBIeBCJBFwCBCJBHdBDFBLlCBLJBCGBCUBGSBxN5BBnG6CBGYBDYBtBqCBF4BBIQBhCEBMGBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBDDBh7D8HBEzNBHWBQQBQtBBDWBKzDB9B1HBLmBBDpCBJvDBWlCB7DTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBD9VBQEBCOBxiBeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBENBDJBFBBhKeBS5BBGxOxOBoBB3GqBBFhGhGBdBCVBJBBhHGBCDBCBBCOBCkGBDPBqBrCBFJBFBByYjCBtC8BBjGDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBBvIrBBFjDBNOBDOBCOBCkBBLtFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBmgB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIBnkzVvHB",!1))),this._Print}static CATEGORIES=new hc({C:()=>new m(E("AfBgDgBBOrWrWBHHBCBICCVuMuMnBBBzBBBE4B4BBGBcDBHQBXhGhGxBBB8BBBmDNB8BBByBBBQddBCCMEBhBGBsCiFiFJBBDBBXIICCBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBPMMBEB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKMMBDBbEByBPBDBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCB-FCBHBBHBBHBBECBIIIBLBDBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIB-BGGBLBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMBxhBPBXJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBF-6DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBrCHBxDUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIlkzVBxHvw-FB",!1)),Cc:()=>new m(E("AfgDgB",!0)),Cf:()=>new m(E("tFzqBzqBBEBXhGhGyBhMhMBxCxCs5D9-B9-BBDBbEByBEBCJBw03B6H6HBBBimEQQj7IPBhjiBDBwmFHBn0rYffB+CB",!1)),Cn:()=>new m(E("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBDBvzIBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-BB---BBB---BBB",!1)),Co:()=>new m(E("gg4B-nGh4hc9--BD9--B",!0)),Cs:()=>new m(E("gg2B--B",!0)),L:()=>new m(E("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICCiEEBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoCaBFDBuBqBBkBBBCiDBCQQBIIBLLBBBDRRCdBe4CBMZZBfBKBBFGGBUBFKKEYYBXBIKBGXBCGBRpBB7B1BBETTIJBQPBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNGB7BBBCCCBDBCXBCCCBIBCBBKDDBDBCWWBCBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNSSBkBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBkBFFkC4CBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBzC+C+CBtBBSHB3BdBOBBLrBBbjBBqBCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBhC1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBF1B1BB8zC8zCBjHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBxC2O2OBrBrBBDBGBBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBReBDlCByBIBDmDBDxCBVQBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBdRRBDBCJBLEBCoBBYCBCHBVWBEEEBwBBCEEBDDBDBDCCZCBDKBICBNFBDFBDFBKGBCGBCqBBCNBHyDBej9KBNWBFwBBloItLBDpDBnBGBNEBGCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBxB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOjBBnBbBKWB7HpBBHBBRFB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB1D-BBgBHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBqBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBGjCjCBLBhCBBCPPBNNB0mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBn7F0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFBmI9BBzEsBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCCBCBBCGBDEBKBBhHGBCDBCBBCOBCkGB8BjCBI1lB1lBBCBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),LC:()=>new m(E("hCZBHZB7BLLBVBCeBCiGBCDBFvGBDZBhGDBDBBECBCHHCCBCCCBSBCyCBCqEBJlFBClBBKoBB44ClBBCGGDqBBDCBhV1CBDFBjkCKBGqBBDCBhCrBBgCMBChBBmD1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGBmIFFDJBCEEBDBHGCBCBCFBFDDBCBGEBF1B1BB8zC8zCB6DBDmDBHDBEBBNlBBCGGzoetBBTbBnEtCBCWBEDBCsCBZBBE2Z2ZBpBBGIBIvCBh6TGBNEBqgBZBHZBmlBvCBhDjBBFjBB1DKBCOBCGBCBBCKBCOBCGBCBBk2ByBBOyBB+CVBLVB74C-BBhrV-BBhBYBDYBtpZ0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BJBCTBHFB2uCjCB",!1)),Ll:()=>new m(E("hDZB7BqBqBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDZBiGCCEEEBBBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBDCB5XFBjkCIBC2D2DBqBBgCMBChBBnD0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBBzIEEBEEcKFDBBJDBF2B2Bs1CvBBCEEBGCFCCBCCBEBGiDCBIICFFNlBBCGG0oesBCUaCoEMCBBBC+BCBGBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCbEE2ZqBBGIBIvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFB4vChBB",!1)),Lm:()=>new m(E("wVRBFLBPEBICCmEGG-OnHnHlFBBuIBBFgBgBKEEhFoFoF1mBgEgE2R72B72BsDkTkTxOFBvF+BBOjBjBBjBByVOORMBg-CBByHgGgG2OsBsBBDBGiDiDB+C+CBBB34bjnBjnBBEBvIzDzDdBB6DIBxCYYpDDBEBB2OXXqEtDtDWBBoDDBKngVngVuBBBh-BFBCpBBCIB0sBhBhB2K04D04DnrTDB9PCBpBBBnRMBhCBBCPPB9-P9-PBCBCGBCBByhM9BBqGGBud0Q0QsSAB",!1)),Lo:()=>new m(E("qFQQhIFFBCBxGBB7ZaBFDBuBfBCJBkBBBCiDBCZZBLLBBBDRRCdBe4CBMZZBfBWVBrBYBIKBGXBCGBRoBB8B1BBETTIJBROBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNFB8BBBCCCBDBCXBCCCBIBCBBKDDBDBYDBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNyDyDBnKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPByDrTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBpBkCkCBhBBC0BBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBxFuBBSHB3BdBOBBLrBBbjBBqBCBLdByDDBCFBCBBE7hB7hBBCB4-C3BBZWBKGBCGBCGBCGBCGBCGBCGBCGBoR2B2BF1CBJCCB4CBFGGBpBBC9CBSfBxBPBhQ-tGBhC0wUBC2jBBkCnBBJrIBFPBLBBjCyByBBkCBqFoDoDEGBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBuBEBDIBLEBCoBBYCBCHBVPBCFBEEEBwBBCEEBDDBDBDCCZBBEKBIPPBEBDFBDFBKGBCGByEiBBej9KBNWBFwBBloItLBDpDBkCCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBqDJBCsBBDeBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBhEtCBjDnBBJzBB9CzBBN2JBKVBLHB5EFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4FjBBnBDBCxJxJBoBBHBBRCBCBB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB0GHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBnBBCBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBB0BUBGSB0NnBB2MqCBGwFwFB0mHBqBfBiDyDBuwIiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBxzI2P2PBrBBiBiKiKBcBTrBBlPaBmHdBDwGwGBdBCCBCBBCGBDEBKiHiHBFBCDBCBBCOBCkGB8pBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Lt:()=>new m(E("lOGDnB2sH2sHBGBJHBJHBNQQwBAB",!1)),Lu:()=>new m(E("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBG+B+B9zCvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBB",!1)),M:()=>new m(E("gYvDB0IGBoIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCgBB3BCBCRBCGBLBBeCB5BCCBFBDBBDCBKLLBbbDCB5BCCBDBFBBDCBEffBEEMCB5BCCBGBCCBCCBVBBXFBCCB5BCCBFBDBBDCBICBLBBf8B8BBDBECBCDBKpBpBBDB4BCCBFBCCBCDBIBBMBBeCB5BCCBFBCCBCDBIBBMBBQNNBCB4BBBCGBCCBCDBKLLBeeBBBnCFFBEBCCCBGBTBB+BDDBFBNHBjDDDBHBMGBqCBBcECFBByBTBCBBGKBCjBBKlDlDBSBYDBFCBCCBDGBEDBOLBCLLBCBgWCBzdDBdCBeBBfBBhCfBKuBuBBBBC2D2DBjBjB3DLBFLB8GEB6BJBCcBDxBxBBsBBDLBVEBwBQBnBIBNCBfMB5BNBxBTB5ECBCUBFHHDCBnG-BBxWgBB--CCBuEhDhDBeBrRFBqDBB1udDBCJBhBBBxCBBxIEEFYYBDBF0C0CBzBzBBQBbRBOnBnBBGBaMBtBDBwBNBlBkCkCBMBNJJBuBuBBBBzBCCBBBDBBGBBCqBqBBDBGBBtHHBCBBx5TiXiXBOBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB7DCB2BOBqBDDBLLBCBuBKBI+B+BBBBlBNBRBBtBNNBBBxBNBJDBCBB9CLBHDD+ELBWDB4BBBCGBDBBDCBKLLBDDBFBEEBkCIBCDDCDBCEBCPPBzCzCBQBYyCyCBSBsHGBDIBcBBzCQBrDMBmDOBhIOB2HFBCBBDDBCCCBuEuEBFBDGBEddBIBpBGBCDBJKKBJBvBPBnGHBoGHBCHBzCVBCNB7DFBECCBCCBFBCjCjCBDBCBBCEB8KDBKBBCxBxBBFBEEBYmnFmnFHOBpmLRBhuCEB8BGB5gBCCB1BBIDByCMMBslTslTBizEizEBsBBDWB-QEBEFBJHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),Mc:()=>new m(E("joC4B4BDCBJDBCBBzBBB7BCBHBBDBBLsBsB7BCBjC7B7BBBBJCCB2B2BB7B7BCHHBDDBLLnDBBCBBECBCCBLqBqBBBB+BDB+BBB7BCCBDBDBBCBBKBBdPPB7B7BBBBGCBCCBLrBrBBsCsCBBBHHBTBBrKBBgCsFsFBFFHDDBaaBLLBBBDGBWBBDFBDLLBBB5zBffiEIIBGBCBB7KDBDCBFBBCFBhHBB7BCCKCCBJJBEByExBxBGCCBDBCBB+BffFBBD9B9BDCBCEEBxBxBBGBJBBsFWW35EBB0-dBBD5C5CBzBzBBOBvEBBwBxBxBBFFBDDBBBvDBBDBBZuBuBCuDuDDBBGuHuHBCCBCCBCC0gZCCgEuBuBBBBFBB0DZZB8B8BxBCBKBBO+C+CBBBEBBCrFrFBBBgBBB7BBBCDBDBBDCBKLLB1C1CBBBIDDCDBCBBCmDmDBBBJBBErDrDBBBHCCBCBDuHuHBBBHDBDyDyDBBBJBBCuDuDCBBHoDoDCBBFmImIBBBK4H4HBEBCBBFDDCvEvEBBBJDBF1C1CeBB-BqGqGECCoGPPrDIID2G2GBDBFBBC-K-KBNNxBBBJBBCpvQpvQBBBlxD2BBpDBB0rYBBHFB",!1)),Me:()=>new m(E("okBBB1xF-wB-wBBCBCCBsshBCB",!1)),Mn:()=>new m(E("gYvDB0IEBqIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCfB4BCCFHBFEEBFBLBBe7B7BFDBJVVBbbDBB6BFFBFFBDDBBBEffBEEMBB6BFFBDBCBBFVVBXXBEBC7B7BDCCBCBJIIBMMBff+BNNzBEE4BCCBBBGCBCDBIBBMBBe7B7BDHHGBBVBBdBB6BBBFDBJVVBeepCIIBBBC7C7CDGBNHBjDDDBHBMGBqCBBcEC4BNBCEBCBBGKBCjBBKnDnDBCBCFBCBBDBBaBBFCBRDBODDBHHQgWgWBBBzdCBeBBfBBfBBhCBBCGBJDDBJBKuBuBBBBC2D2DBjBjB3DCBFBBKHHBBB8GBBD7B7BCGBCCCDHBHJBDxBxBBMBCeBDLBVDBxBCCBDBCGGpBIBNBBhBDBDBBCCB5BCCBEECCB7BHBDBB5ECBCMBCGBFHHEBBnG-BBxWMBFEEBKB--CCBuEhDhDBeBrRDBsDBB1udFFBIBhBBBxCBBxIEEFaaBGG4EBBbRBOnBnBBGBaKBvBCBxBDDBCBDBBoBkCkCBEBDBBDBBNJJwB0B0BCCBDBBGBBCrBrBBJJvHDDFx5Tx5TiXPBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB8D3B3BBNBqBDDBLLBBByBDBDBBI+B+BBBBlBEBCHB-BNNB1B1BBHBLDBDgDgDBBBDCCBHHD+E+EEHBWBB6BBBEmBmBBFBEEBnCFBOECPBB2CHBDCBCYY1CFBCFFBCCBvHvHBCBHBBCBBcBB2CHBDCCBrDrDCDDBEBCmDmDCDDBCBCEBkIIBCBBhIBBCFFxEDBDBBFhBhBBIBpBFBDDBJKKBEBDCBvBMBCBBnGCCBBBCqGqGBFBCFBCzCzCBUBDGBCBBCBB7DFBECCBCCBFBCpCpCBEEC8K8KBMMB1B1BBDBGCCYmnFmnFHOBpmLLBECBhuCEB8BGB5gBgCgCBCByC5lT5lTBizEizEBsBBDWBhRCBSHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),N:()=>new m(E("wBJB5DBBGDDBBBitBJBnEJBnGJB9MJB3DJBFFBtDJB3DJB3DJBDFBvDMB0DJBJGBoDJBpDGBISBuDJBhDJB3DJBnCTBtIJBnCJBwWTBybCBwHJBHJBXJBtJJBhEKBmFJBHJB3FJB3CJBnEJBHJB3gBEEBEBHJBnGyBBDEB3W7BBvCVB3TdBqrBqYqYaIBPCB4KDBrEJBfHBCOBhBJBoBOBh7cJB9FJBhKFB7EJBnBJBnGJBXJB3CJB3MJB34UJBuPsBBN4BBSBB2KaBlBDBeJJnEEBrGJBvdHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBxBJBHJB3IeB-EJBrBDBxDGBnEdBhEJB9BJBxEJBITB8HJB3KJB3DJB3LJBnDJBHTBtCLBlNSB+CJB3UJB3CcBkHJBnCJB3BJBnLJBnDUBshBuDBimPJBnpCJB3CJBnEJBCGBvQJBnIWB+KCB6nXJBnuBTBNTBtDYB2iBxBBhqCJBnNJB3PJB4HJBtWIBhEJB4Y6BBCCBCDBtCsBBCOBjeMBk3CJB",!1)),Nd:()=>new m(E("wBJnxBJnEJnGJ9MJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJhDJ3DJnCJ3IJnCJn6BJnBJtJJhEJnFJHJ3FJ3CJnEJHJnuiBJnVJnBJnGJXJ3CJ3MJ34UJnsBJnkCJHJ9YJhEJ9BJxEJ3IJ3KJ3DJ3LJnDJHTtCJnNJnDJ3UJ3CJ3HJnCJ3BJnLJ3uQJnpCJ3CJnEJ3QJ37XJ12CxBhqCJnNJ3PJ4HJ2aJ30EJ",!0)),Nl:()=>new m(E("u3FCBwzCiBBDDB-zDaaBHBPCBs1dJBxyW0BBtOJJnEEBrhIuDBm8SCB",!1)),No:()=>new m(E("yFBBGDDBBB2pCFB5LFB5DCBmEGB6GGBSIByNJB2hBTB0jBJBhP20B20BEFBHJBnGPBqB3W3WB6BBvCVB3TdBqrB1kB1kBBCBrEJBfHBCOBhBJBoBOBxrdFBymWsBBiCDBSBB2KaBlBDB1pBHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBhLeB-EJBrBDBxDGBnETB8LTBmqBBBvNIBobSB0aUBn8SGB-YWBqhZTBNTBtDYBvqFIBid6BBCCBCDBtCsBBCOBjeMB",!1)),P:()=>new m(E("hBCBCFBCDBLBBEBBbCBCccCkBkBGEELBBEEE-VJJzOFBqBBB0BCCDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCmBmBBCBoCrCrCBDBFBBwDFBsFlTlTBHB4EuTuTtBBBvCCBoCBB+ECBCCBmBKB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBM9Z9ZBWBJTBCMBCLBfBBPBB6TDBeBB+hBNBwCBBgBJB0MVBgCDBhBBB8XDBCBBxDwEwEBtBBCfBDLBkNCBFJBDLBRNNjD7C7CjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HzqUzqUBxGxGBIBXiBBCNBCFFCBB2ECBCFBCDBLBBEBBbCBCccCCCBFB7MCB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDByO-J-JjBlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Pc:()=>new m(E("-Cg-Hg-HBUU-u3BBBZCBwHAB",!1)),Pd:()=>new m(E("tB9qB9qB0BiyDiyDmgBqgCqgCBEBiwDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Pe:()=>new m(E("pB0B0BgB+1D+1DC-6B-6BqtC4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECtBGCtNICEGCDBB-ozB6G6GeOCESSCCCrF0B0BgBGD",!1)),Pf:()=>new m(E("7F+6H+6HEddpuDCCFDDQEE",!1)),Pi:()=>new m(E("rFt7Ht7HDBBDaapuDCCFDDQEE",!1)),Po:()=>new m(E("hBCBCCBDECBLLBEEBcclCGGPBBI-V-VJzOzOBEBqB3B3BDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCxDxDrCEBFBBwDFBsFlTlTBHBmY9D9DBBBoCBB+ECBCCBmBFBCDB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBMjajaBJJBGBJIBDDBDCBEKBCCCBIB7kDDBCBBxDwEwEBFFBBBDDDBHBCBBCDDBLLBDBCJBDDBCCCBLBDCBtNCB6B+F+FjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HlxUlxUBFBDXXVBBDDBECBCDBICBHCCB2E2EBBBCCBDECBLLBEEBcclBDDB7M7MBBB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDB0ZlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Ps:()=>new m(E("oBzBzBgB-1D-1DC-6B-6B-rCEEnB4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECaTTCECtNICEGCDipzBipzB4GeeCMCESSCCCrFzBzBgBEEDAB",!1)),S:()=>new m(E("kBHHRCBgBCCcCCkBEBCBBDCCBCBDEEfgBgBrODBNNBGGBCCCBPB2DPPBxDxDsErIrIBBB3DCBDDDBvGvGLUUB4H4HIBBpEqLqLBHHB2H2H-DjEjEBGBlEwGwGqBmGmGiGCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WuLuLlL+E+EBgBBiLJBKIBhiBCCBBBMCBOCBOCBOBBmCOOoBCBOCBUhBB-BBBCDBCBBLCCBBBGFBCECFMMBFFBDBGDBC7B7BBFFB2LBFcBD+HBXKByCtCBXnTBtBwBBDeBLyMBX+BBFfBD1LBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBB8CBB0HBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BB6RWBKBBoDBB+EDBLDB+RCBiHPPB+9T+9TpEgBBuLPBhCBB3BHBtBDBjDCCBBBD7E7EHRRBBBgBCCcCCiEGBCGBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSmWmWBiKiKBGBnjC2kC2kCBbBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQQBgDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBrbaagBaagBaagBaagBaa9B-PB4BDBzBHBCNBCBBp2BwNwNttCEE+DiOiOBvIvIBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Sc:()=>new m(E("kB+D+DBCBqnB8D8DzPBBzPBBI2H2HoImSmS8sClmClmCBgBB37hBkuVkuVtD7E7E8GBBEBB3-HDB-4wBxtCxtC",!1)),Sk:()=>new m(E("+CCCoCHHFEEqQDBNNBGGBCCCBPB2DPPBjoBjoB15FCCBBBMCBOCBOCBOBB9kEBBkzdWBKBBoDBBxePPBniUniUBPB8bCCjF4g9B4g9BBDB",!1)),Sm:()=>new m(E("rBRRBBB+BCCuBFFmBgBgB-XwQwQBBB8xGOOoBCBOCBsEoBoBBDBHlClCBDBGBBFGDIgBgBBDDCgBgBBqIBhBBB7CffBXBpBFB2OKK3BHBwDxKxKBDBDeBLPBhIiEBX+BBFfBDhIBxBUBDFB9+zB5Z5ZCCBlFRRBBB+BCCkEHHBCBitDBBhrwBx+Bx+BagBgBagBgBagBgBagBgBat5Ft5FB-uC-uCBHB",!1)),So:()=>new m(E("mFDDFCCyerIrIBgEgEBvGvGLUUB4H4HkQ2L2LjEFBClElEwGqBqBoMCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WzWzW+EhBBiLJBKIBksBBBCDBCBBLCCBHHBEBCECFMMBPPCBBC7B7BBKKBDBDDBCBBCBBCGBCeBDBBCCCBdBtIHBFTBDGBDwCBCdBanBBHnCBXKByCtCBX2FBCIBC1BBJuDBC3HBtBrBBhC-HBhQvBBWBBHmBBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBBxKBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BBibDBLBBC+R+RBBBqqUPBuLPBhCBB3BHBuBCBlPEEFBBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSpgBpgBBGBnjC2kC2kCBGBFQBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQPBhDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBqlB-PB4BDBzBHBCNBCBBp2B96C96CiEyWyWBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E6HBG4WBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBB-B3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Z:()=>new m(E("gBgEgEgvFgsCgsCBJBeBBGwBwBh9DAB",!1)),Zl:()=>new m(E("ohIA",!0)),Zp:()=>new m(E("phIA",!0)),Zs:()=>new m(E("gBgEgEgvFgsCgsCBJBlBwBwBh9DAB",!1)),ASCII_Hex_Digit:()=>new m(E("wBJIFbF",!0)),Alphabetic:()=>new m(E("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICC3CeeBQBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoBNBCCCBCCBCCJaBFDBeKBG3BBCGBPlDBCHBFHBFCBLCBDRRBuBBOkDBZgBBKBBFGGBWBDSBUYBIKBGXBCGBIJJBoBBLLBEGBHrCBCPBCCBFOBOSBCHBDBBDVBCGBCEEBCBEHBDBBDBBCJJFBBCEBNBBLFFBBBCFBFBBDVBCGBCBBCBBCBBFEBFBBDBBFIIBCBCSSBEBMCBCIBCCBCVBCGBCBBCEBEIBCCBCBBEQQBCBWDBFCBCHBDBBDVBCGBCBBCEBEHBDBBDBBKBBFBBCEBORRBCCBEBECBCDBEBBCCCBEEBEEBBBELBFEBECBCCBEHHpBMBCCBCWBCPBEHBCCBCCBJBBCCBCBBDDBdDBCHBCCBCWBCJBCEBEHBCCBCCBJBBGCBCDBOCBNMBCCBCoBBDHBCCBCCBCGGBCBIEBXFBCCBCRBEXBCIBCDDBFBJFBCCCBGBTBBO5BBGGBH0B0BBECBDBCXBCCCBRBCCBDEBCHHPDBhBgCgCBGBCjBBFSBFPBCjBBkC2BBCDDBDBR-BBLDBDlBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBEKBITBMUBNTBNMBCCBCBBNzBBDSBPFFkC4CBIqBBGlCBLeBCLBFIBYdBDEBMrBBFZB3BbBF+BBDTBzBYYBMMBBByBzBBCOBCHB0BpBBDDBLrBBCKBP2BBXCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBUhBBM1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBFSSBnBBuZzBB34BkHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBCfBwB2O2OBBBaIBIEBDEBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBGHBEwDBoBIBDmDBDxCBVUBCgBBZzBBNjCBCtBtBBEBECCBBBLgBBGiBBOcBEyBBCLBQRRBOBLEBC2BBKNBTWBEkCBCCCZCBDPBDDBMFBDFBDFBKGBCGBCqBBCNBH6DBWj9KBNWBFwBBloItLBDpDBnBGBNEBGLBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmC0BBsIcBEwBBwBfBOdBGqBBGdBDjBBFHBCEBrB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCDBCBBGHBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOnBBjBbBEGGBVB7HpBBCBBEBBRFBzBCBEcBLJJBUBrBRBvBUBcWBKlCBsBEBL4BBKOOBXBYyBBSDBJiBBEKKB+BBCDBKBBLCCkBRBChBBDHHBCB-BGBCCCBCBCOBCJBI4BBYDBCHBDBBDVBCGBCBBCEBEHBDBBDBBEHHGGBdJBCDDClBBCJBCDDCDBCBBECCtBhCBCCBCDBVCBfhCBDBBC5F5FB0BBDGBaFBjB+BBCEE8B1BBDoCoCBZBDNBWGB6F4BBoD-BBgBHBDDDBGBCBBCdBCBBDBBDDB+CHBDtBBDFBCCCBccBxBBDJBSnCBGTTBnCBoDHB5CgBBgBIBCsBBCGBCyByBBcBDVBCNBqCGBCBBCrBBECCBCCBBBCDDBZZBEBCBBCkBBCBBCDBCYYBqBBlIWBKQBCoBBECBwDwCwCB4cBnDuDBSjGBtyCgDBQvhBBSFBa68DBGmSB61GuBBy2B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBF4BBIQBhCBBCNNBFBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBFi7Fi7FBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCVBJBBhHGBCDBCBBCOBCkGB8BjCBEEE1lBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1TZBHZBHZB3zD-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Dash:()=>new m(E("tB9qB9qB0BiyDiyDmgBqgCqgCBEB+BoBoBQnMnMlgDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Emoji:()=>new m(E("jBHHGJBwDFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDrGrGhFBBNBBPDDBIBsCZBCBBYVVDIBWBBvFhBBDvDBDBBCCBDyCBDCBCmIBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDDBEJBECCBEEDJBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Emoji_Component:()=>new m(E("jBHHGJB0+H2G2Gsp3B3+8B3+8BBYB8PEBxtBDBtzhY-CB",!1)),Emoji_Modifier:()=>new m(E("7-8DE",!0)),Emoji_Modifier_Base:()=>new m(E("9wJ8G8GRDB4jzD9B9BBBBDDDBBB2DBBDKBWSBEFFBBBCCBICCZqGqGBFFWFFBvFvFBBBEEB0CRRBBBKMMgSDDJHBHKKBIBDCB5B+B+BBCCBCCSCBCMBmHCBrBIB",!1)),Emoji_Presentation:()=>new m(E("64IBBuGDBEDDqQBBWBBzBLBsBUUOJJBSSBGGBJJGWWIBBCFFDIIFBBdkBkBCFFBBBC+B+BBBBZPP8aBB0BFFvlxDrGrG-FDDBIBsCZBCZZVDDBDBCCBWBBvFgBBNIBClCBCVBNqBBFEBNQBEEEBlCBCCCB5FBD+BBODBCXBTbbBOO3C0CBxBlCBHEEBBBDDBEDBMBBIIBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Extended_Pictographic:()=>new m(E("pFFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDoBoBBCBlDLBQBBQPPBmBmBBIBxDBBNBBPDDBIBU3BBcOBLVVDIBCDBKWBH7FBDvDBDBBCCBDyCBDCBCDBG9HBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDQBECCBEBDMB7GlBBNDB5BHBLFBpBHBfBBNDBDNBKmBBNuBBCJBC4FB5CHBPxEBhI9fB",!1)),Hex_Digit:()=>new m(E("wBJIFbFq1-BJIFbF",!0)),Lowercase:()=>new m(E("hDZBwBLLFlBlBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDiBBIBBfEBhDsBsBCEEDDBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBCDB5XFBjkCIBC2D2DB+FBiC0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBB6DOORMBuDEEBEEcKFDBBJDBFiBiBBOBFsasaBYBn6BvBBCEEBGCFCCBCCBGBEiDCBIICFFNlBBCGG0oesBCUaCBBBmEMCBBBC8BCBIBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCWDBCCCBBB2ZqBBCNBHvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBkODDBBBCpBBCIBmoByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFBmI9BB1lChBB",!1)),Math:()=>new m(E("rBRRBBBgBeeCuBuBFmBmBgB5W5WBBBDbbBDDBBBwQCBuwGccBBBMEEOPPBCBWEBMEBiCMBFEEBFFBDBTFFDJBCDDBEBHEEBDDBCCBBBCFBENBClClCBWBCFBCBBFBBFfBCHHBPPBqIBJDBVBB7CffBZBCZZMGB+NBBNJBFFBFBBDBBEEBPCCDFBMHBGBB6BCCeDBKCBxK-BBhI-PBxBUBDFB9+zB4Z4ZBEBCjFjFRCBeCCeCCkEHHBCBitDBBhrwBwoBwoBBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBBhwFDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB-uCIB",!1)),Quotation_Mark:()=>new m(E("iBFFkEQQ96HHBaBBowDqOqOBCBOCBixzBDB+FFF7CBB",!1)),Terminal_Punctuation:()=>new m(E("hBLLCMMBEE-ZJJiQ6B6BpCPPCCB1FsBsBBJBCsHsHB3B3BBEBCHBgBmImIB1nB1nBBtFtFFFB4JBB2YHBmY9D9DBBBoCBB+ECBEoBoBBCBDBB7JBBjLDBjFBBLBBCCBeCB8FEB-BBBldYYBKKBBBwlDCBzJOOFLLCBBEBBtNBB8ndBBuICBkHEB-LBB3CBBgD4E4EBBB0ECBgERRB6H6HnxUDDB6B6BBBBCDBqFLLCMMBEEiCDD7hBxBxBnkBoGoG3JBB5EFBlCFB6CDB5dEBtBDB+FGBxDDBgECBiEBBHRRB5C5CBDBtDrJrJB2D2DBBBNBBnLDBEOBqDBB6HCBmQCC8HBB4CBBFBB-MCBuBmUmUBrCrCBspBspBBDB6vRBBmEiCiCBBBLqRqRBoJoJBnwTnwTovHDB",!1)),Uppercase:()=>new m(E("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBGbbBOBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBBvgCZBHZBHZB",!1)),White_Space:()=>new m(E("JEBTlDlDbgvFgvFgsCKBeBBGwBwBh9DAB",!1))});static SCRIPTS=new hc({Adlam:()=>new m(E("go6DrCFJFB",!0)),Ahom:()=>new m(E("g4lCaDOFW",!0)),Anatolian_Hieroglyphs:()=>new m(E("ggxCmS",!0)),Arabic:()=>new m(E("gwBEBCFBCNBCCBCfBCJBMZBCrDBChBBxCvBBxHhBBGqCBCcBxy8BtPBDvEBhBPBxDEBCmEBk7DeBkCFBJIBiBFBh43BDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB",!1)),Armenian:()=>new m(E("xpBlBDxBDCks9BE",!0)),Avestan:()=>new m(E("g4iC1BEG",!0)),Balinese:()=>new m(E("g4GsCCxB",!0)),Bamum:()=>new m(E("g1pB3CpowB4R",!0)),Bassa_Vah:()=>new m(E("w26CdDF",!0)),Batak:()=>new m(E("g+GzBJD",!0)),Bengali:()=>new m(E("gsCDBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYB",!1)),Beria_Erfe:()=>new m(E("g17CYDY",!0)),Bhaiksuki:()=>new m(E("ggnCICsBCNLc",!0)),Bopomofo:()=>new m(E("qXB6wLqBxDf",!0)),Brahmi:()=>new m(E("ggkCtCFjBKA",!0)),Braille:()=>new m(E("ggK-H",!0)),Buginese:()=>new m(E("gwGbDB",!0)),Buhid:()=>new m(E("g6FT",!0)),Canadian_Aboriginal:()=>new m(E("ggF-TxRlC7tgCP",!0)),Carian:()=>new m(E("g1gCwB",!0)),Caucasian_Albanian:()=>new m(E("wphCzBMA",!0)),Chakma:()=>new m(E("gokC0BCR",!0)),Cham:()=>new m(E("gwqB2BKNDJDD",!0)),Cherokee:()=>new m(E("g9E1CDFz7lBvC",!0)),Chorasmian:()=>new m(E("w9jCb",!0)),Common:()=>new m(E("AgCBbFBbuBBCOBCEBYgBgBiOmBBGEBDTB1DKKHCC+THHPEEhB9E9ElQiEiEB6mB6mB2MDBjJwvBwvBBBBoCBBsGBBCumBumBOIIBCBCFBCCBDmYmYBKBD2CBCKBEKBCOBShBB-BlBBCCBDFBCaBCQBqBCBF5UBXKBW-cBhIzTBDpEBhQ9CBzMUBCCCBXBQHBFDB8CBBE7C7CB0E0EBOBhBlBBKxBxBB+BBgBwCBwB5C5CBmFBhuG-BBhoWhBBnDCBmFJB1HhFhFsMPPBzuUzuUBxGxGBIBXiBBCSBCDB0ECCBeBbFBbKBLuBuBBhChCBFBCGBLEBjICBFsBBEIBxCMB0BsBBlHaBltuBDB96D8HBEzNBHWBQQBgDzDB9B1HBLmBBD9BBEQBJBBIdBF8BB2GTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBByjFjCBtC8BBjWrBBFjDBNOBDOBCOBCkBBLtFB5BZBCBBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBnghYffB+CB",!1)),Coptic:()=>new m(E("ifNxkKzDGG",!0)),Cuneiform:()=>new m(E("ggoC5cnDuDCEMjG",!0)),Cypriot:()=>new m(E("ggiCFBDCCBqBBCBBEDD",!1)),Cypro_Minoan:()=>new m(E("w8rCiD",!0)),Cyrillic:()=>new m(E("ggBkEBDoFBx6FKBhFtCtCojEfBhie-CBv8VBBhw4B9BBiBAB",!1)),Deseret:()=>new m(E("gghCvC",!0)),Devanagari:()=>new m(E("goCwCFODZh7nBfhwcJ",!0)),Dives_Akuru:()=>new m(E("gomCGBDDDBGBCBBCdBCBBDLBKJB",!1)),Dogra:()=>new m(E("ggmC7B",!0)),Duployan:()=>new m(E("ggvDqDGMEIIJDD",!0)),Egyptian_Hieroglyphs:()=>new m(E("ggsC1iBL68D",!0)),Elbasan:()=>new m(E("gohCnB",!0)),Elymaic:()=>new m(E("g-jCW",!0)),Ethiopic:()=>new m(E("gwEoCBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBnvGWBKGBCGBCGBCGBCGBCGBCGBCGBjpfFBDFBDFBKGBCGBylvCGBCDBCBBCOB",!1)),Garay:()=>new m(E("gqjClBEcJB",!0)),Georgian:()=>new m(E("glElBBCGGDqBBCDBx8CqBBDCBhiElBBCGG",!1)),Glagolitic:()=>new m(E("ggL-Ch9sDGCQDGCBCE",!0)),Gothic:()=>new m(E("w5gCa",!0)),Grantha:()=>new m(E("g4kCDBCHBDBBDVBCGBCBBCEBDIBDBBDCBDHHGGBDGBEEB",!1)),Greek:()=>new m(E("wbDBCCBDDBCFFCCCBBBCCCBSBC+BBPPBnpGEBzBEBFEB1ChKhKBUBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBoJ-xiB-xiB7uVuCBSgj0Bgj0BBkCB",!1)),Gujarati:()=>new m(E("h0CCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGB",!1)),Gunjala_Gondi:()=>new m(E("grnCFCBCkBCBCFIJ",!0)),Gurmukhi:()=>new m(E("hwCCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPB",!1)),Gurung_Khema:()=>new m(E("go4C5B",!0)),Han:()=>new m(E("g0LZBC4CBN1GBwBCCaIBPDBle-tGBhC-vUBhoWtLBDpDBpodBBNGBqgkB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Hangul:()=>new m(E("goE-HvxHBiI9CyDeiCei3dckUj9KNWFwBl9JeEFDFDFDC",!0)),Hanifi_Rohingya:()=>new m(E("gojCnBJJ",!0)),Hanunoo:()=>new m(E("g5FU",!0)),Hatran:()=>new m(E("gniCSCBGE",!0)),Hebrew:()=>new m(E("xsB2BBJaBFFBpp9BZBCEBCCCBCCBCCBIB",!1)),Hiragana:()=>new m(E("hiM1CBHCBi7-C+IBTeeBBBulQAB",!1)),Imperial_Aramaic:()=>new m(E("giiCVCI",!0)),Inherited:()=>new m(E("gYvDB2IBBlOKBbhXhXBCB8qEtBBDLBlPCBCMBCGBFHHEBBnG-BBtQBBjGgBB65DDBsDBBmrzBPBRNBwejHjH7iEl+uBl+uBBsBBDWBhRCBSHBDGBfDBz6rYvHB",!1)),Inscriptional_Pahlavi:()=>new m(E("g7iCSGH",!0)),Inscriptional_Parthian:()=>new m(E("g6iCVDH",!0)),Javanese:()=>new m(E("gsqBtCDJFB",!0)),Kaithi:()=>new m(E("gkkCiCLA",!0)),Kannada:()=>new m(E("gkDMCCCWCJCEDICCCDIBGCCDDJCC",!0)),Katakana:()=>new m(E("hlM5CBDCBxHPBxGuBBC3CBvgzBJBCsBBzisBDBCGBCBBCgJgJBBBzBPPBCB",!1)),Kawi:()=>new m(E("g4nCQCoBEc",!0)),Kayah_Li:()=>new m(E("goqBtBCA",!0)),Kharoshthi:()=>new m(E("gwiCDCBGHCCCcDCFJII",!0)),Khitan_Small_Script:()=>new m(E("k-7C84G84GB0OBqBAB",!1)),Khmer:()=>new m(E("g8F9CDJHJnPf",!0)),Khojki:()=>new m(E("gwkCRCuB",!0)),Khudawadi:()=>new m(E("w1kC6BGJ",!0)),Kirat_Rai:()=>new m(E("gq7C5B",!0)),Lao:()=>new m(E("h0DBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDB",!1)),Latin:()=>new m(E("hCZBHZBwBQQGWBCeBCgOBoBEB8wGlBBHwBBGDBGMBClCBiC-HByLOORMBuEBBHccSoBB42CfBj1elDBExCBVOBxZqBBCIBCDB38TGB7gBZBHZBmhCFBCpBBCIBm61BeBHFB",!1)),Lepcha:()=>new m(E("ggH3BEOEC",!0)),Limbu:()=>new m(E("goGeBCLBFLBFEEBKB",!1)),Linear_A:()=>new m(E("gwhC2JKVLH",!0)),Linear_B:()=>new m(E("gggCLCZCSCBCODNjB6D",!0)),Lisu:()=>new m(E("wmpBvBx1eA",!0)),Lycian:()=>new m(E("g0gCc",!0)),Lydian:()=>new m(E("gpiCZGA",!0)),Mahajani:()=>new m(E("wqkCmB",!0)),Makasar:()=>new m(E("g3nCY",!0)),Malayalam:()=>new m(E("goDMCCCyBCCCFFPDZ",!0)),Mandaic:()=>new m(E("giCbDA",!0)),Manichaean:()=>new m(E("g2iCmBFL",!0)),Marchen:()=>new m(E("wjnCfDVCN",!0)),Masaram_Gondi:()=>new m(E("gonCGBCBBCrBBECCBCCBHBJJB",!1)),Medefaidrin:()=>new m(E("gy7C6C",!0)),Meetei_Mayek:()=>new m(E("g3qBWqGtBDJ",!0)),Mende_Kikakui:()=>new m(E("gg6DkGDP",!0)),Meroitic_Cursive:()=>new m(E("gtiCXFTDtB",!0)),Meroitic_Hieroglyphs:()=>new m(E("gsiCf",!0)),Miao:()=>new m(E("g47CqCF4BIQ",!0)),Modi:()=>new m(E("gwlCkCMJ",!0)),Mongolian:()=>new m(E("ggGBBDCCBSBH4CBIqBB2t-BMB",!1)),Mro:()=>new m(E("gy6CeCJFB",!0)),Multani:()=>new m(E("g0kCGBCCCBCBCOBCKB",!1)),Myanmar:()=>new m(E("ggE-EhqmBeiDfxibT",!0)),Nabataean:()=>new m(E("gkiCeJI",!0)),Nag_Mundari:()=>new m(E("wm5DpB",!0)),Nandinagari:()=>new m(E("gtmCHDtBDK",!0)),New_Tai_Lue:()=>new m(E("gsGrBFZHKEB",!0)),Newa:()=>new m(E("gglC7CCE",!0)),Nko:()=>new m(E("g+B6BDC",!0)),Nushu:()=>new m(E("h-7CvsQvsQBqMB",!1)),Nyiakeng_Puachue_Hmong:()=>new m(E("go4DsBENDJFB",!0)),Ogham:()=>new m(E("g0Fc",!0)),Ol_Chiki:()=>new m(E("wiHvB",!0)),Ol_Onal:()=>new m(E("wu5DqBFA",!0)),Old_Hungarian:()=>new m(E("gkjCyBOyBIF",!0)),Old_Italic:()=>new m(E("g4gCjBKC",!0)),Old_North_Arabian:()=>new m(E("g0iCf",!0)),Old_Permic:()=>new m(E("w6gCqB",!0)),Old_Persian:()=>new m(E("g9gCjBFN",!0)),Old_Sogdian:()=>new m(E("g4jCnB",!0)),Old_South_Arabian:()=>new m(E("gziCf",!0)),Old_Turkic:()=>new m(E("ggjCoC",!0)),Old_Uyghur:()=>new m(E("w7jCZ",!0)),Oriya:()=>new m(E("h4CCCHDBDVCGCBCEDIDBDCICFBCEDR",!0)),Osage:()=>new m(E("wlhCjBFjB",!0)),Osmanya:()=>new m(E("gkhCdDJ",!0)),Pahawh_Hmong:()=>new m(E("g46ClCLJCGCUGS",!0)),Palmyrene:()=>new m(E("gjiCf",!0)),Pau_Cin_Hau:()=>new m(E("g2mC4B",!0)),Phags_Pa:()=>new m(E("giqB3B",!0)),Phoenician:()=>new m(E("goiCbEA",!0)),Psalter_Pahlavi:()=>new m(E("g8iCRIDNG",!0)),Rejang:()=>new m(E("wpqBjBMA",!0)),Runic:()=>new m(E("g1FqCEK",!0)),Samaritan:()=>new m(E("ggCtBDO",!0)),Saurashtra:()=>new m(E("gkqBlCJL",!0)),Sharada:()=>new m(E("gskC-ChsCH",!0)),Shavian:()=>new m(E("wihCvB",!0)),Siddham:()=>new m(E("gslC1BDlB",!0)),Sidetic:()=>new m(E("gqiCZ",!0)),SignWriting:()=>new m(E("gg2DrUQECO",!0)),Sinhala:()=>new m(E("hsDCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBt-gCTB",!1)),Sogdian:()=>new m(E("w5jCpB",!0)),Sora_Sompeng:()=>new m(E("wmkCYIJ",!0)),Soyombo:()=>new m(E("wymCyC",!0)),Sundanese:()=>new m(E("g8G-BhIH",!0)),Sunuwar:()=>new m(E("g+mChBPJ",!0)),Syloti_Nagri:()=>new m(E("ggqBsB",!0)),Syriac:()=>new m(E("g4BNC7BDCxIK",!0)),Tagalog:()=>new m(E("g4FVKA",!0)),Tagbanwa:()=>new m(E("g7FMCCCB",!0)),Tai_Le:()=>new m(E("wqGdDE",!0)),Tai_Tham:()=>new m(E("gxG+BCcDKHJHN",!0)),Tai_Viet:()=>new m(E("g0qBiCZE",!0)),Tai_Yo:()=>new m(E("g25DeCVJB",!0)),Takri:()=>new m(E("g0lC5BHJ",!0)),Tamil:()=>new m(E("i8CBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBm+kCxBBOAB",!1)),Tangsa:()=>new m(E("wz6CuCCJ",!0)),Tangut:()=>new m(E("g-7CgBgBB+3GBhQeBiDyDB",!1)),Telugu:()=>new m(E("ggDMCCCWCPDICCCDIBCCCBDDDJII",!0)),Thaana:()=>new m(E("g8BxB",!0)),Thai:()=>new m(E("hwD5BGb",!0)),Tibetan:()=>new m(E("g4DnCCjBFmBCjBCOCGFB",!0)),Tifinagh:()=>new m(E("wpL3BIBPA",!0)),Tirhuta:()=>new m(E("gklCnCJJ",!0)),Todhri:()=>new m(E("guhCzB",!0)),Tolong_Siki:()=>new m(E("wtnCrBFJ",!0)),Toto:()=>new m(E("w04De",!0)),Tulu_Tigalari:()=>new m(E("g8kCJBCDDClBBCJBCDDCDBCJBCBBJBB",!1)),Ugaritic:()=>new m(E("g8gCdCA",!0)),Unknown:()=>new m(E("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-FB",!1)),Vai:()=>new m(E("gopBrJ",!0)),Vithkuqi:()=>new m(E("wrhCKCOCGCBCKCOCGCB",!0)),Wancho:()=>new m(E("g24D5BGA",!0)),Warang_Citi:()=>new m(E("glmCyCNA",!0)),Yezidi:()=>new m(E("g0jCpBCCDB",!0)),Yi:()=>new m(E("ggoBskBE2B",!0)),Zanabazar_Square:()=>new m(E("gwmCnC",!0))});static FOLD_CATEGORIES=new hc({L:()=>new m(E("laA",!0)),LC:()=>new m(E("laA",!0)),Ll:()=>new m(E("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGC3HrBrBCEEJHHCCBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHxC9zC9zCBuBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Lt:()=>new m(E("kOCCBCCBCClBCCtsHHBJHBJHBMQQwBAB",!1)),Lu:()=>new m(E("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpL2B2Bs1CvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1)),M:()=>new m(E("5cgBgBlgHAB",!1)),Mn:()=>new m(E("5cgBgBlgHAB",!1)),Emoji:()=>new m(E("8mJA",!0)),Extended_Pictographic:()=>new m(E("8mJA",!0)),Lowercase:()=>new m(E("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHuBPBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Math:()=>new m(E("ycGDCHHFMMDDDCHHFAB",!1)),Uppercase:()=>new m(E("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpLiBiBBOBFsasaBYBn6BvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1))});static FOLD_SCRIPT=new hc({Common:()=>new m(E("8cgBgB",!1)),Greek:()=>new m(E("1FwUwU",!1)),Inherited:()=>new m(E("5cgBgBlgHAB",!1))})},$=class It{static MAX_RUNE=1114111;static RUNE_ERROR=65533;static isUnsearchable(e){return e===It.RUNE_ERROR||e>=It.MIN_HIGH_SURROGATE&&e<=It.MAX_LOW_SURROGATE}static MAX_ASCII=127;static MAX_LATIN1=255;static MAX_BMP=65535;static MIN_FOLD=65;static MAX_FOLD=125251;static MIN_HIGH_SURROGATE=55296;static MAX_HIGH_SURROGATE=56319;static MIN_LOW_SURROGATE=56320;static MAX_LOW_SURROGATE=57343;static MIN_SUPPLEMENTARY_CODE_POINT=65536;static is32(e,t){let n=0,s=e.length;for(;n<s;){let i=n+Math.floor((s-n)/2),a=e.getLo(i),o=e.getHi(i);if(a<=t&&t<=o){let c=e.getStride(i);return(t-a)%c===0}t<a?s=i:n=i+1}return!1}static is(e,t){if(t<=It.MAX_LATIN1){for(let n=0;n<e.length;n++){if(t>e.getHi(n))continue;let s=e.getLo(n);if(t<s)return!1;let i=e.getStride(n);return(t-s)%i===0}return!1}return e.length>0&&t>=e.getLo(0)&&It.is32(e,t)}static isPrint(e){return e<=It.MAX_LATIN1?e>=32&&e<It.MAX_ASCII||e>=161&&e!==173:It.is(Rt.Print,e)}static simpleFold(e){if(Rt.CASE_ORBIT.has(e))return Rt.CASE_ORBIT.get(e);if(e<=It.MAX_ASCII){let t=M.toLowerCase(e);return t!==e?t:M.toUpperCase(e)}return e}static equalsIgnoreCase(e,t){if(e===t)return!0;if(e<0||t<0)return!1;if(e<=It.MAX_ASCII&&t<=It.MAX_ASCII)return 65<=e&&e<=90&&(e|=32),65<=t&&t<=90&&(t|=32),e===t;for(let n=It.simpleFold(e);n!==e;n=It.simpleFold(n))if(n===t)return!0;return!1}},eo=class extends Error{constructor(r){super(r),this.name="RE2JSException"}},me=class extends eo{constructor(r,e=null){let t=`error parsing regexp: ${r}`;e&&(t+=`: \`${e}\``),super(t),this.name="RE2JSSyntaxException",this.message=t,this.error=r,this.input=e}getDescription(){return this.error}getPattern(){return this.input}},Xa=class extends eo{constructor(r){super(r),this.name="RE2JSCompileException"}},Dt=class extends eo{constructor(r){super(r),this.name="RE2JSGroupException"}},M_=class extends eo{constructor(r){super(r),this.name="RE2JSFlagsException"}},Ec=class extends eo{constructor(r){super(r),this.name="RE2JSInternalException"}},Xh=256,G_=new Uint8Array(Xh);for(let r=0;r<Xh;r++)G_[r]=97<=r&&r<=122||65<=r&&r<=90||48<=r&&r<=57||r===95?1:0;var jh=null,Kh=null,J=class Ye{static METACHARACTERS="\\.+*?()|[]{}^$";static EMPTY_BEGIN_LINE=1;static EMPTY_END_LINE=2;static EMPTY_BEGIN_TEXT=4;static EMPTY_END_TEXT=8;static EMPTY_WORD_BOUNDARY=16;static EMPTY_NO_WORD_BOUNDARY=32;static EMPTY_ALL=-1;static emptyInts(){return[]}static isString(e){return typeof e=="string"||Object.prototype.toString.call(e)==="[object String]"}static typeName(e){return e===null||typeof e!="object"&&typeof e!="function"?e===null?"null":typeof e:Object.prototype.toString.call(e).slice(8,-1)}static checkPattern(e){if(!Ye.isString(e))throw new TypeError(`The pattern must be a string, not ${Ye.typeName(e)} (RE2JS.translateRegExp() converts a RegExp)`)}static checkInput(e){if(!Ye.isString(e)&&!Ye.isByteArray(e))throw new TypeError(`The input must be a string or a byte array (Uint8Array or number[]), not ${Ye.typeName(e)}`)}static checkFlags(e){let t=it.MULTILINE|it.DOTALL|it.CASE_INSENSITIVE|it.DISABLE_UNICODE_GROUPS|it.LONGEST_MATCH|it.LOOKBEHINDS;if(!Number.isInteger(e)||(e&~t)!==0)throw new M_("Flags should only be a combination of MULTILINE, DOTALL, CASE_INSENSITIVE, DISABLE_UNICODE_GROUPS, LONGEST_MATCH, LOOKBEHINDS")}static isByteArray(e){return Array.isArray(e)||Object.prototype.toString.call(e)==="[object Uint8Array]"}static isalnum(e){return M.CODES[0]<=e&&e<=M.CODES[9]||M.CODES.a<=e&&e<=M.CODES.z||M.CODES.A<=e&&e<=M.CODES.Z}static unhex(e){return M.CODES[0]<=e&&e<=M.CODES[9]?e-M.CODES[0]:M.CODES.a<=e&&e<=M.CODES.f?e-M.CODES.a+10:M.CODES.A<=e&&e<=M.CODES.F?e-M.CODES.A+10:-1}static escapeRune(e){let t="";if($.isPrint(e))Ye.METACHARACTERS.indexOf(String.fromCodePoint(e))>=0&&(t+="\\"),t+=String.fromCodePoint(e);else switch(e){case M.CODES['"']:t+='\\"';break;case M.CODES["\\"]:t+="\\\\";break;case M.CODES["	"]:t+="\\t";break;case M.CODES[`
`]:t+="\\n";break;case M.CODES["\r"]:t+="\\r";break;case M.CODES["\b"]:t+="\\b";break;case M.CODES["\f"]:t+="\\f";break;default:{let n=e.toString(16);e<256?(t+="\\x",n.length===1&&(t+="0"),t+=n):t+=`\\x{${n}}`;break}}return t}static stringToRunes(e){let t=String(e),n=[],s=0;for(;s<t.length;){let i=t.codePointAt(s);n.push(i),s+=i>$.MAX_BMP?2:1}return new Int32Array(n)}static runeToString(e){return String.fromCodePoint(e)}static isWordRune(e){return e<Xh?G_[e]===1:!1}static emptyOpContext(e,t){let n=0;return e<0&&(n|=Ye.EMPTY_BEGIN_TEXT|Ye.EMPTY_BEGIN_LINE),e===10&&(n|=Ye.EMPTY_BEGIN_LINE),t<0&&(n|=Ye.EMPTY_END_TEXT|Ye.EMPTY_END_LINE),t===10&&(n|=Ye.EMPTY_END_LINE),Ye.isWordRune(e)!==Ye.isWordRune(t)?n|=Ye.EMPTY_WORD_BOUNDARY:n|=Ye.EMPTY_NO_WORD_BOUNDARY,n}static quoteMeta(e){return e.split("").map(t=>Ye.METACHARACTERS.indexOf(t)>=0?`\\${t}`:t).join("")}static charCount(e){return e>$.MAX_BMP?2:1}static toArray(e){let t=e.length,n=new Array(t);for(let s=0;s<t;s++)n[s]=e[s];return n}static stringToUtf8ByteArray(e){if(globalThis.TextEncoder)return jh||(jh=new TextEncoder),jh.encode(e);{let t=[],n=0;for(let s=0;s<e.length;s++){let i=e.charCodeAt(s);i<128?t[n++]=i:i<2048?(t[n++]=i>>6|192,t[n++]=i&63|128):(i&64512)===$.MIN_HIGH_SURROGATE&&s+1<e.length&&(e.charCodeAt(s+1)&64512)===$.MIN_LOW_SURROGATE?(i=$.MIN_SUPPLEMENTARY_CODE_POINT+((i&1023)<<10)+(e.charCodeAt(++s)&1023),t[n++]=i>>18|240,t[n++]=i>>12&63|128,t[n++]=i>>6&63|128,t[n++]=i&63|128):(t[n++]=i>>12|224,t[n++]=i>>6&63|128,t[n++]=i&63|128)}return t}}static utf8ByteArrayToString(e){if(globalThis.TextDecoder){Kh||(Kh=new TextDecoder("utf-8"));let t=e instanceof Uint8Array?e:new Uint8Array(e);return Kh.decode(t)}else{let t=[],n=0,s=0;for(;n<e.length;){let i=e[n++];if(i<128)t[s++]=String.fromCharCode(i);else if(i>191&&i<224){let a=e[n++];t[s++]=String.fromCharCode((i&31)<<6|a&63)}else if(i>239&&i<365){let a=e[n++],o=e[n++],c=e[n++],l=((i&7)<<18|(a&63)<<12|(o&63)<<6|c&63)-$.MIN_SUPPLEMENTARY_CODE_POINT;t[s++]=String.fromCharCode($.MIN_HIGH_SURROGATE+(l>>10)),t[s++]=String.fromCharCode($.MIN_LOW_SURROGATE+(l&1023))}else{let a=e[n++],o=e[n++];t[s++]=String.fromCharCode((i&15)<<12|(a&63)<<6|o&63)}}return t.join("")}}},U_=(r=[],e=0)=>{let t=Object.create(null);for(let n=0;n<r.length;n++){let s=r[n],i=e+n;t[s]=i,t[i]=s}return Object.freeze(t)},os=class $h{static Encoding=U_(["UTF_16","UTF_8"]);getEncoding(){throw Error("not implemented")}asCharSequence(){throw Error("not implemented")}asBytes(){throw Error("not implemented")}length(){throw Error("not implemented")}isUTF8Encoding(){return this.getEncoding()===$h.Encoding.UTF_8}isUTF16Encoding(){return this.getEncoding()===$h.Encoding.UTF_16}},a_=class extends os{constructor(r=null){super(),this.bytes=r}getEncoding(){return os.Encoding.UTF_8}asCharSequence(){return J.utf8ByteArrayToString(this.bytes)}asBytes(){return this.bytes}length(){return this.bytes.length}},mb=class extends os{constructor(r=null){super(),this.charSequence=r}getEncoding(){return os.Encoding.UTF_16}asCharSequence(){return this.charSequence}asBytes(){return J.stringToUtf8ByteArray(this.charSequence.toString())}length(){return this.charSequence.length}},as=class{static utf16(r){return J.checkInput(r),new mb(r)}static utf8(r){return J.isByteArray(r)?new a_(r):new a_(J.stringToUtf8ByteArray(r))}},mt=class{static EOF(){return-8}constructor(){this.start=0,this.end=0}canCheckPrefix(){return!0}endPos(){return this.end-this.start}hasString(){return!1}hasAnyString(){return!1}prefixLength(){return 0}},Eb=class ai extends mt{static RUNE_ERROR_STEP=$.RUNE_ERROR<<3|1;constructor(e,t=0,n=e.length){super(),this.bytes=e,this.start=t,this.end=n}hasString(e,t){let n=e.bytes;if(n.length===0)return!0;let s=this.indexOf(this.bytes,n,this.start+t);return s!==-1&&s<=this.end-n.length}hasAnyString(e,t){return e.automaton8().searchUTF8(this.bytes,this.start+t,this.end)}step(e){if(e+=this.start,e>=this.end)return mt.EOF();let t=this.bytes[e]&255;if(t<128)return t<<3|1;let n,s,i=128,a=191;if(t>=194&&t<=223)n=2,s=t&31;else if(t>=224&&t<=239)n=3,s=t&15,t===224?i=160:t===237&&(a=159);else if(t>=240&&t<=244)n=4,s=t&7,t===240?i=144:t===244&&(a=143);else return ai.RUNE_ERROR_STEP;if(e+n>this.end)return ai.RUNE_ERROR_STEP;let o=this.bytes[e+1]&255;if(o<i||o>a)return ai.RUNE_ERROR_STEP;if(s=s<<6|o&63,n>2){let c=this.bytes[e+2]&255;if((c&192)!==128)return ai.RUNE_ERROR_STEP;if(s=s<<6|c&63,n>3){let l=this.bytes[e+3]&255;if((l&192)!==128)return ai.RUNE_ERROR_STEP;s=s<<6|l&63}}return s<<3|n}index(e,t){t+=this.start;let n=this.indexOf(this.bytes,e.prefixUTF8,t);return n<0?n:n-t}context(e){e+=this.start;let t=-1;if(e>this.start&&e<=this.end){let s=e-1;if(t=this.bytes[s--],t>=128){let i=e-4;for(i<this.start&&(i=this.start);s>=i&&(this.bytes[s]&192)===128;)s--;s<this.start&&(s=this.start);let a=this.step(s-this.start);t=s+(a&7)===e?a>>3:$.RUNE_ERROR}}let n=e<this.end?this.step(e-this.start)>>3:-1;return J.emptyOpContext(t,n)}indexOf(e,t,n=0){let s=t.length;if(s===0)return n<=this.end?n:-1;let i=t[0],a=this.end-s,o=typeof e.indexOf=="function",c=n;for(;c<=a;){if(o){if(c=e.indexOf(i,c),c===-1||c>a)return-1}else{for(;c<=a&&e[c]!==i;)c++;if(c>a)return-1}let l=!0;for(let B=1;B<s;B++)if(e[c+B]!==t[B]){l=!1;break}if(l)return c;c++}return-1}prefixLength(e){return e.prefixUTF8.length}},_b=class extends mt{constructor(r,e=0,t=r.length){super(),this.charSequence=r,this.start=e,this.end=t}hasString(r,e){let t=this.charSequence.indexOf(r.str,this.start+e);return t!==-1&&t<=this.end-r.str.length}hasAnyString(r,e){return r.automaton16().searchUTF16(this.charSequence,this.start+e,this.end)}step(r){if(r+=this.start,r>=this.end)return mt.EOF();let e=this.charSequence.charCodeAt(r);if(e<$.MIN_HIGH_SURROGATE||e>$.MAX_HIGH_SURROGATE||r+1>=this.end)return e<<3|1;let t=this.charSequence.charCodeAt(r+1);return t>=$.MIN_LOW_SURROGATE&&t<=$.MAX_LOW_SURROGATE?(e-$.MIN_HIGH_SURROGATE)*1024+(t-$.MIN_LOW_SURROGATE)+$.MIN_SUPPLEMENTARY_CODE_POINT<<3|2:e<<3|1}index(r,e){e+=this.start;let t=this.charSequence.indexOf(r.prefix,e);return t<0||t>this.end-r.prefix.length?-1:t-e}context(r){r+=this.start;let e=r>this.start&&r<=this.end?this.charSequence.charCodeAt(r-1):-1,t=r<this.end?this.charSequence.charCodeAt(r):-1;return J.emptyOpContext(e,t)}prefixLength(r){return r.prefix.length}},Ie=class{static fromUTF8(r,e=0,t=r.length){return new Eb(r,e,t)}static fromUTF16(r,e=0,t=void 0){return J.checkInput(r),new _b(r,e,t??r.length)}},o_=class H_{static MAX_REPLACER_ARGS=65535;static quoteReplacement(e,t=!1){return t?e.indexOf("\\")<0&&e.indexOf("$")<0?e:e.split("").map(n=>{let s=n.codePointAt(0);return s===M.CODES["\\"]||s===M.CODES.$?`\\${n}`:n}).join(""):e.indexOf("$")<0?e:e.split("").map(n=>n.codePointAt(0)===M.CODES.$?"$$":n).join("")}constructor(e,t){if(e===null)throw new Error("pattern is null");this.patternInput=e;let n=this.patternInput.re2();this.patternGroupCount=n.numberOfCapturingGroups(),this.groups=[],this.namedGroups=n.namedGroups,this.hasNamedGroups=Object.keys(this.namedGroups).length>0,this.numberOfInstructions=n.numberOfInstructions(),this.lookbehindState=null,t instanceof os?this.resetMatcherInput(t):J.isByteArray(t)?this.resetMatcherInput(as.utf8(t)):this.resetMatcherInput(as.utf16(t))}pattern(){return this.patternInput}reset(){return this.matcherInputLength=this.matcherInput.length(),this.appendPos=0,this.hasMatch=!1,this.hasGroups=!1,this.anchorFlag=0,this}resetMatcherInput(e){if(e===null)throw new Error("input is null");return e instanceof os||(J.isByteArray(e)?e=as.utf8(e):e=as.utf16(e)),this.matcherInput=e,this.lookbehindState!==null?this.lookbehindState.reset():this.lookbehindState=this.patternInput.re2().createLookbehindState(),this.reset(),this}start(e=0){if(typeof e=="string"){let t=this.namedGroups[e];if(!Number.isFinite(t))throw new Dt(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e]}end(e=0){if(typeof e=="string"){let t=this.namedGroups[e];if(!Number.isFinite(t))throw new Dt(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e+1]}programSize(){return this.numberOfInstructions}group(e=0){if(typeof e=="string"){let s=this.namedGroups[e];if(!Number.isFinite(s))throw new Dt(`group '${e}' not found`);e=s}let t=this.start(e),n=this.end(e);return t<0&&n<0?null:this.substring(t,n)}getNamedGroups(){if(!this.hasMatch)throw new Dt("perhaps no match attempted");let e=Object.create(null);for(let t of Object.keys(this.namedGroups))e[t]=this.group(t);return e}groupCount(){return this.patternGroupCount}loadGroup(e){if(!Number.isInteger(e)||e<0||e>this.patternGroupCount)throw new Dt(`Group index out of bounds: ${e}`);if(!this.hasMatch)throw new Dt("perhaps no match attempted");if(e===0||this.hasGroups)return;let t=this.matcherInputLength,n=this.patternInput.re2().matchMachineInput(this.matcherInput,this.groups[0],t,this.anchorFlag,1+this.patternGroupCount,this.lookbehindState);if(!n[0])throw new Dt("inconsistency in matching group data");this.groups=n[1],this.hasGroups=!0}matches(){return this.genMatch(0,V.ANCHOR_BOTH)}lookingAt(){return this.genMatch(0,V.ANCHOR_START)}find(e=null){if(e!==null){if(!Number.isInteger(e)||e<0||e>this.matcherInputLength)throw new Dt(`start index out of bounds: ${e}`);return this.reset(),this.genMatch(e,0)}if(e=0,this.hasMatch&&(e=this.groups[1],this.groups[0]===this.groups[1])){let t=(this.matcherInput.isUTF16Encoding()?Ie.fromUTF16(this.matcherInput.asCharSequence(),0,this.matcherInputLength):Ie.fromUTF8(this.matcherInput.asBytes(),0,this.matcherInputLength)).step(e);t<0?e++:e+=t&7}return this.genMatch(e,V.UNANCHORED)}genMatch(e,t){let n=this.patternInput.re2().matchMachineInput(this.matcherInput,e,this.matcherInputLength,t,1,this.lookbehindState);return n[0]?(this.groups=n[1],this.hasMatch=!0,this.hasGroups=this.patternGroupCount===0,this.anchorFlag=t,!0):(this.hasMatch=!1,!1)}substring(e,t){return this.matcherInput.isUTF8Encoding()?J.utf8ByteArrayToString(this.matcherInput.asBytes().slice(e,t)):this.matcherInput.asCharSequence().substring(e,t).toString()}inputLength(){return this.matcherInputLength}appendReplacement(e,t=!1){let n="",s=this.start(),i=this.end();return this.appendPos<s&&(n+=this.substring(this.appendPos,s)),this.appendPos=i,n+=t?this.appendReplacementInternalJava(e):this.appendReplacementInternalJs(e),n}appendReplacementInternalJava(e){let t="",n=0,s=e.length,i=0;for(;i<s;){let a=e.codePointAt(i);if(a===M.CODES["\\"]){if(n<i&&(t+=e.substring(n,i)),i++,i>=s)throw new Dt("character to be escaped is missing");n=i,i++;continue}if(a===M.CODES.$){if(n<i&&(t+=e.substring(n,i)),i+1>=s)throw new Dt("Illegal group reference: group index is missing");let o=e.codePointAt(i+1);if(M.CODES[0]<=o&&o<=M.CODES[9]){let c=o-M.CODES[0],l=i+2;for(;l<s;l++){let f=e.codePointAt(l);if(f<M.CODES[0]||f>M.CODES[9]||c*10+f-M.CODES[0]>this.patternGroupCount)break;c=c*10+f-M.CODES[0]}if(c>this.patternGroupCount)throw new Dt(`n > number of groups: ${c}`);let B=this.group(c);B!==null&&(t+=B),i=l,n=i}else if(o===M.CODES["{"]){let c=i+2;for(;c<s&&e.codePointAt(c)!==M.CODES["}"];)c++;if(c>=s)throw new Dt("named capture group is missing trailing '}'");let l=e.substring(i+2,c),B=this.group(l);B!==null&&(t+=B),i=c+1,n=i}else throw new Dt("Illegal group reference");continue}i++}return n<s&&(t+=e.substring(n,s)),t}appendReplacementInternalJs(e){let t=a=>a>=48&&a<=57,n=this.patternGroupCount,s="",i=0;for(;i<e.length;){let a=e.indexOf("$",i);if(a<0)break;s+=e.substring(i,a),i=a;let o=e.charCodeAt(i+1);if(o===M.CODES.$)s+="$",i+=2;else if(o===M.CODES["&"])s+=this.group(0),i+=2;else if(o===M.CODES["`"])s+=this.substring(0,this.start(0)),i+=2;else if(o===M.CODES["'"])s+=this.substring(this.end(0),this.matcherInputLength),i+=2;else if(t(o)){let c=1,l=o-48,B=e.charCodeAt(i+2);if(t(B)&&l*10+B-48<=n&&(c=2,l=l*10+B-48),l>=1&&l<=n){let f=this.group(l);f!==null&&(s+=f)}else s+=e.substring(i,i+1+c);i+=1+c}else if(o===M.CODES["<"]&&this.hasNamedGroups){let c=e.indexOf(">",i+2);if(c<0)s+="$<",i+=2;else{let l=e.substring(i+2,c);if(Object.hasOwn(this.namedGroups,l)){let B=this.group(l);B!==null&&(s+=B)}i=c+1}}else s+="$",i+=1}return s+e.substring(i)}appendTail(){return this.substring(this.appendPos,this.matcherInputLength)}replaceAll(e,t=!1){return this.replace(e,!0,t)}replaceFirst(e,t=!1){return this.replace(e,!1,t)}replace(e,t=!0,n=!1){let s="";this.reset();let i=typeof e=="function",a=null;if(i){if(this.groupCount()>=H_.MAX_REPLACER_ARGS)throw new Dt("Too many capture groups to safely invoke replacer function");a=this.matcherInput.isUTF8Encoding()?this.matcherInput.asBytes():this.matcherInput.asCharSequence()}for(;this.find()&&(s+=i?this.appendReplacementFunc(e,a):this.appendReplacement(e,n),!!t););return s+=this.appendTail(),s}appendReplacementFunc(e,t){let n="",s=this.start(),i=this.end();this.appendPos<s&&(n+=this.substring(this.appendPos,s)),this.appendPos=i;let a=this.matchArray();return a.push(s,t),this.hasNamedGroups&&a.push(this.namedGroupsObject()),n+=String(e(...a)),n}matchArray(){let e=[this.group(0)];for(let t=1;t<=this.patternGroupCount;t++){let n=this.group(t);e.push(n===null?void 0:n)}return e}namedGroupsObject(){if(!this.hasNamedGroups)return;let e=this.getNamedGroups();for(let t in e)e[t]===null&&(e[t]=void 0);return e}},L=class Xe{static ALT=1;static ALT_MATCH=2;static CAPTURE=3;static EMPTY_WIDTH=4;static FAIL=5;static MATCH=6;static NOP=7;static RUNE=8;static RUNE1=9;static RUNE_ANY=10;static RUNE_ANY_NOT_NL=11;static LB_WRITE=12;static LB_CHECK=13;static isRuneOp(e){return Xe.RUNE<=e&&e<=Xe.RUNE_ANY_NOT_NL}static escapeRunes(e){let t='"';for(let n of e)t+=J.escapeRune(n);return t+='"',t}constructor(e){this.op=e,this.out=0,this.arg=0,this.runes=new Int32Array(0),this.next=null}matchRune(e){if(this.runes.length===1){let a=this.runes[0];return(this.arg&V.FOLD_CASE)!==0?$.equalsIgnoreCase(a,e):e===a}let t=this.runes.length;if(t===0)return!1;if(t===2||t===4||t===6||t===8){for(let a=0;a<t;a+=2){if(e<this.runes[a])return!1;if(e<=this.runes[a+1])return!0}return!1}let n=0,s=t>>1;for(;s>1;){let a=s>>1;n+=this.runes[n+a<<1]<=e?a:0,s-=a}n+=this.runes[n<<1]<=e?1:0;let i=n-1;return i>=0&&e<=this.runes[i<<1|1]}matchRunePos(e){if(this.runes.length===1){let a=this.runes[0];return(this.arg&V.FOLD_CASE)!==0?$.equalsIgnoreCase(a,e)?0:-1:e===a?0:-1}let t=this.runes.length;if(t===0)return-1;if(t===2||t===4||t===6||t===8){for(let a=0;a<t;a+=2){if(e<this.runes[a])return-1;if(e<=this.runes[a+1])return Math.floor(a/2)}return-1}let n=0,s=t>>1;for(;s>1;){let a=s>>1;n+=this.runes[n+a<<1]<=e?a:0,s-=a}n+=this.runes[n<<1]<=e?1:0;let i=n-1;return i>=0&&e<=this.runes[i<<1|1]?i:-1}toString(){switch(this.op){case Xe.ALT:return`alt -> ${this.out}, ${this.arg}`;case Xe.ALT_MATCH:return`altmatch -> ${this.out}, ${this.arg}`;case Xe.CAPTURE:return`cap ${this.arg} -> ${this.out}`;case Xe.EMPTY_WIDTH:return`empty ${this.arg} -> ${this.out}`;case Xe.MATCH:return`match${this.arg!==0?` ${this.arg}`:""}`;case Xe.FAIL:return"fail";case Xe.NOP:return`nop -> ${this.out}`;case Xe.LB_WRITE:return`lbwrite ${this.arg} -> ${this.out}`;case Xe.LB_CHECK:return`lbcheck ${this.arg} -> ${this.out}`;case Xe.RUNE:return this.runes===null?"rune <null>":["rune ",Xe.escapeRunes(this.runes),(this.arg&V.FOLD_CASE)!==0?"/i":""," -> ",this.out].join("");case Xe.RUNE1:return`rune1 ${Xe.escapeRunes(this.runes)} -> ${this.out}`;case Xe.RUNE_ANY:return`any -> ${this.out}`;case Xe.RUNE_ANY_NOT_NL:return`anynotnl -> ${this.out}`;default:throw new Error("unhandled case in Inst.toString")}}},u_=class q_{constructor(e){this.sparse=new Int32Array(e),this.densePcs=new Int32Array(e),this.denseCaps=null,this.size=0,this.ncap=0,this.mainThreads=0}static INITIAL_THREADS=32;init(e){this.ncap=e;let t=Math.min(this.densePcs.length,q_.INITIAL_THREADS)*e;(!this.denseCaps||this.denseCaps.length<t)&&(this.denseCaps=new Int32Array(t))}growCaps(e){let t=this.densePcs.length*this.ncap,n=new Int32Array(Math.min(t,Math.max(e,2*this.denseCaps.length)));n.set(this.denseCaps),this.denseCaps=n}contains(e){let t=this.sparse[e];return t<this.size&&this.densePcs[t]===e}isEmpty(){return this.size===0}add(e){let t=this.size++;return this.sparse[e]=t,this.densePcs[t]=e,t}clear(){this.size=0,this.mainThreads=0}toString(){let e="{";for(let t=0;t<this.size;t++)t!==0&&(e+=", "),e+=this.densePcs[t];return e+="}",e}},yb=class{constructor(r){this.pos=-1,this.pcs=new Int32Array(r.numInst()),this.size=0,this.lbTable=new Int32Array(r.numLb+1)}reset(){this.pos=-1,this.size=0}},j_=class K_{static fromRE2(e){let t=new K_;return t.prog=e.prog,t.re2=e,t.q0=new u_(t.prog.numInst()),t.q1=new u_(t.prog.numInst()),t.addStack=new Int32Array(2*(t.prog.numInst()+1)),t.matched=!1,t.matchcap=new Int32Array(t.prog.numCap<2?2:t.prog.numCap),t.ncap=0,t}constructor(){this.prog=null,this.re2=null,this.q0=null,this.q1=null,this.addStack=null,this.matched=!1,this.matchcap=null,this.ncap=0,this.lbTable=null}init(e){this.ncap=e,e>this.matchcap.length?this.matchcap=new Int32Array(e).fill(-1):this.matchcap.fill(-1),this.q0.init(e),this.q1.init(e),this.prog.numLb>0&&((!this.lbTable||this.lbTable.length<this.prog.numLb+1)&&(this.lbTable=new Int32Array(this.prog.numLb+1)),this.lbTable.fill(-1))}submatches(){return this.ncap===0?J.emptyInts():J.toArray(this.matchcap.subarray(0,this.ncap))}match(e,t,n,s=null){let i=this.re2.cond;if(i===J.EMPTY_ALL||(n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&t!==0)return!1;this.matched=!1,this.matchcap.fill(-1);let a=this.prog.numLb>0,o=t,c=t,l=!1;a&&(s!==null&&s.pos>=0&&s.pos<=t?(c=s.pos,l=!0):c=0);let B=a&&s!==null,f=this.q0,g=this.q1,_=e.step(c),p=_>>3,A=_&7,R=-1,H=0;_!==mt.EOF()&&(_=e.step(c+A),R=_>>3,H=_&7);let W;for(c===0?W=J.emptyOpContext(-1,p):W=e.context(c),a&&(l?this.restoreLookbehinds(s,f,W):this.spawnLookbehinds(f,c,W));;){if(f.mainThreads===0){if((i&J.EMPTY_BEGIN_TEXT)!==0&&c!==0||(n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&c!==0||this.matched)break;if(this.prog.numLb===0&&f.isEmpty()&&this.re2.prefix.length!==0&&R!==this.re2.prefixRune&&e.canCheckPrefix()){let Be=e.index(this.re2,c);if(Be<0)break;c+=Be,_=e.step(c),p=_>>3,A=_&7,_=e.step(c+A),R=_>>3,H=_&7,W=e.context(c)}}c>=o&&(B&&(this.saveLookbehinds(s,f,c),B=!1),!this.matched&&(c===0||n===V.UNANCHORED)&&(this.ncap>0&&(this.matchcap[0]=c),this.add(f,this.prog.start,c,this.matchcap,0,W)));let j=c+A;if(W=e.context(j),this.step(f,g,c,j,p,W,n,c===e.endPos()),A===0||this.ncap===0&&this.matched)break;c+=A,p=R,A=H,p!==-1&&(_=e.step(c+A),R=_>>3,H=_&7);let ne=f;f=g,g=ne}return f.clear(),g.clear(),this.matched}matchSet(e,t,n){let s=this.re2.cond;if(s===J.EMPTY_ALL)return[];if((n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&t!==0)return[];let i=this.prog.numLb>0?0:t,a=t,o=this.q0,c=this.q1,l=e.step(i),B=l>>3,f=l&7,g=-1,_=0;l!==mt.EOF()&&(l=e.step(i+f),g=l>>3,_=l&7);let p=i===0?J.emptyOpContext(-1,B):e.context(i),A=new Set;for(this.prog.numLb>0&&this.spawnLookbehinds(o,i,p);!(o.mainThreads===0&&((s&J.EMPTY_BEGIN_TEXT)!==0&&i!==0||(n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&i!==0));){(i===0||n===V.UNANCHORED)&&i>=a&&this.add(o,this.prog.start,i,this.matchcap,0,p);let R=i+f;p=e.context(R);for(let W=0;W<o.size;W++){let j=o.densePcs[W],ne=this.prog.inst[j],Be=W*this.ncap,oe=!1;switch(ne.op){case L.MATCH:if(n===V.ANCHOR_BOTH&&i!==e.endPos())break;A.add(ne.arg);break;case L.RUNE:oe=ne.matchRune(B);break;case L.RUNE1:oe=B===ne.runes[0];break;case L.RUNE_ANY:oe=!0;break;case L.RUNE_ANY_NOT_NL:oe=B!==10;break;default:continue}oe&&this.add(c,ne.out,R,o.denseCaps,Be,p)}if(o.clear(),f===0)break;i+=f,B=g,f=_,B!==-1&&(l=e.step(i+f),g=l>>3,_=l&7);let H=o;o=c,c=H}return c.clear(),Array.from(A).sort((R,H)=>R-H)}step(e,t,n,s,i,a,o,c){let l=this.re2.longest;for(let B=0;B<e.size;B++){let f=e.densePcs[B],g=B*this.ncap;if(l&&this.matched&&this.ncap>0&&this.matchcap[0]<e.denseCaps[g])continue;let _=this.prog.inst[f],p=!1;switch(_.op){case L.MATCH:if(o===V.ANCHOR_BOTH&&!c)break;if(this.ncap>0&&(!l||!this.matched||this.matchcap[1]<n)){e.denseCaps[g+1]=n;for(let A=0;A<this.ncap;A++)this.matchcap[A]=e.denseCaps[g+A]}l||(e.size=0),this.matched=!0;break;case L.RUNE:p=_.matchRune(i);break;case L.RUNE1:p=i===_.runes[0];break;case L.RUNE_ANY:p=!0;break;case L.RUNE_ANY_NOT_NL:p=i!==10;break;default:continue}p&&this.add(t,_.out,s,e.denseCaps,g,a)}e.clear()}spawnLookbehinds(e,t,n){for(let s=0;s<this.prog.lbStarts.length;s++)this.add(e,this.prog.lbStarts[s],t,this.matchcap,0,n)}restoreLookbehinds(e,t,n){this.lbTable.set(e.lbTable);for(let s=0;s<e.size;s++)this.add(t,e.pcs[s],e.pos,this.matchcap,0,n)}saveLookbehinds(e,t,n){let s=0;for(let i=0;i<t.size;i++){let a=t.densePcs[i];this.prog.lbInst[a]===1&&L.isRuneOp(this.prog.inst[a].op)&&(e.pcs[s++]=a)}e.size=s,e.pos=n,e.lbTable.set(this.lbTable)}add(e,t,n,s,i,a){let o=this.addStack,c=0;for(;;){for(;t!==0&&!e.contains(t);){let B=e.add(t),f=this.prog.inst[t];switch(f.op){case L.FAIL:t=0;break;case L.ALT:case L.ALT_MATCH:o[c++]=f.arg,o[c++]=0,t=f.out;break;case L.EMPTY_WIDTH:t=(f.arg&~a)===0?f.out:0;break;case L.NOP:t=f.out;break;case L.CAPTURE:f.arg<this.ncap&&(o[c++]=-f.arg-1,o[c++]=s[i+f.arg],s[i+f.arg]=n),t=f.out;break;case L.LB_WRITE:this.lbTable[Math.abs(f.arg)]=n,t=f.out;break;case L.LB_CHECK:f.arg>0?t=this.lbTable[f.arg]===n?f.out:0:t=this.lbTable[-f.arg]!==n?f.out:0;break;case L.MATCH:case L.RUNE:case L.RUNE1:case L.RUNE_ANY:case L.RUNE_ANY_NOT_NL:if(this.prog.lbInst[t]===0&&e.mainThreads++,this.ncap>0){let g=B*this.ncap;g+this.ncap>e.denseCaps.length&&e.growCaps(g+this.ncap);for(let _=0;_<this.ncap;_++)e.denseCaps[g+_]=s[i+_]}t=0;break;default:throw new Ec("unhandled")}}if(c===0)return;c-=2;let l=o[c];l<0?(s[i-l-1]=o[c+1],t=0):t=l}}},wb=(r,e,t)=>{let n=-2128831035;for(let s=0;s<r.length;s++)n^=r[s],n=Math.imul(n,16777619);n^=e,n=Math.imul(n,16777619);for(let s=0;s<t.length;s++)n^=t[s],n=Math.imul(n,16777619);return n},c_=(r,e)=>{if(r.length!==e.length)return!1;for(let t=0;t<r.length;t++)if(r[t]!==e[t])return!1;return!0},l_=(r,e,t,n)=>r.flag===t&&c_(r.nfaStates,e)&&c_(r.matchIDs,n),Jh=[],$a=-1,fc=class{constructor(r,e,t){this.nfaStates=r,this.flag=e,this.isMatch=(e&Zh.FLAG_MATCH)!==0,this.matchIDs=t,this.next=null,this.nextAnchored=null}},Zh=class Ze{static FLAG_EMPTY_MASK=255;static FLAG_MATCH=256;static FLAG_LAST_WORD=512;static FLAG_NEED_SHIFT=16;static STATE_OVERHEAD=150;static ARRAY_OVERHEAD=40;static ELEMENT_SIZE=8;static TABLE_OVERHEAD=48;static PROGRESS_PER_STATE=10;constructor(e,t=8388608){this.prog=e,this.maxMem=t,this.stateCache=new Map,this.stateCount=0,this.startStates=new Map,this.failed=!1;for(let n=0;n<e.numInst();n++){let s=e.getInst(n).op;if(s===L.LB_WRITE||s===L.LB_CHECK){this.failed=!0;break}}this.computeRuneClasses(),this.stateBudget=t,this.memBudget=t}computeRuneClasses(){let e=new Set,t=(s,i)=>{e.add(s),e.add(i+1)};for(let s=0;s<this.prog.numInst();s++){let i=this.prog.getInst(s);switch(i.op){case L.RUNE:case L.RUNE1:if(i.runes.length===1){if(t(i.runes[0],i.runes[0]),(i.arg&V.FOLD_CASE)!==0)for(let a=$.simpleFold(i.runes[0]);a!==i.runes[0];a=$.simpleFold(a))t(a,a)}else for(let a=0;a<i.runes.length;a+=2)t(i.runes[a],i.runes[a+1]);break;case L.RUNE_ANY_NOT_NL:t(10,10);break;case L.EMPTY_WIDTH:(i.arg&(J.EMPTY_BEGIN_LINE|J.EMPTY_END_LINE))!==0&&t(10,10),(i.arg&(J.EMPTY_WORD_BOUNDARY|J.EMPTY_NO_WORD_BOUNDARY))!==0&&(t(48,57),t(65,90),t(95,95),t(97,122))}}e.delete(0),this.classBounds=Int32Array.from(e).sort(),this.numClasses=this.classBounds.length+1;let n=new Int32Array($.MAX_LATIN1+1);for(let s=0;s<=$.MAX_LATIN1;s++)n[s]=this.searchClass(s);this.latin1Class=n}runeClass(e){return e<=$.MAX_LATIN1?this.latin1Class[e]:this.searchClass(e)}searchClass(e){let t=this.classBounds,n=0,s=t.length;for(;n<s;){let i=n+s>>1;t[i]<=e?n=i+1:s=i}return n}closure(e,t){let n=new Set,s=Array.from(e),i=0;for(;s.length>0;){let a=s.pop();if(a===0||n.has(a))continue;n.add(a);let o=this.prog.getInst(a);switch(o.op){case L.ALT:case L.ALT_MATCH:s.push(o.out),s.push(o.arg);break;case L.NOP:case L.CAPTURE:s.push(o.out);break;case L.EMPTY_WIDTH:i|=o.arg,(o.arg&~t)===0&&s.push(o.out)}}return{pcs:Array.from(n).sort((a,o)=>a-o),needflags:i}}getState(e,t,n){let s=wb(e,t,n),i=this.stateCache.get(s);if(i instanceof fc){if(l_(i,e,t,n))return i}else if(i!==void 0){for(let c=0;c<i.length;c++)if(l_(i[c],e,t,n))return i[c]}let a=Ze.stateCost(e,n);if(this.memBudget<a)return null;this.memBudget-=a;let o=new fc(e,t,n);return i===void 0?this.stateCache.set(s,o):i instanceof fc?this.stateCache.set(s,[i,o]):i.push(o),this.stateCount++,o}static stateCost(e,t){let n=t.length===0?0:Ze.ARRAY_OVERHEAD+Ze.ELEMENT_SIZE*t.length;return Ze.STATE_OVERHEAD+Ze.ELEMENT_SIZE*e.length+n}*cachedStates(){for(let e of this.stateCache.values())e instanceof fc?yield e:yield*e}makeState(e,t,n){let s=this.closure(e,t&Ze.FLAG_EMPTY_MASK),i=t;return s.needflags===0&&(i&=Ze.FLAG_MATCH),i|=s.needflags<<Ze.FLAG_NEED_SHIFT,this.getState(s.pcs,i,n)}allocTable(e,t){let n=this.numClasses+1,s=Ze.TABLE_OVERHEAD+Ze.ELEMENT_SIZE*n;if(this.memBudget<s)return null;this.memBudget-=s;let i=new Array(n).fill(null);return t===V.UNANCHORED?e.next=i:e.nextAnchored=i,i}clearCache(){this.stateCache.clear(),this.stateCount=0,this.startStates.clear(),this.memBudget=this.stateBudget}resetCache(e){return this.clearCache(),this.getState(e.nfaStates,e.flag,e.matchIDs)}step(e,t,n,s){let i=s===V.UNANCHORED?e.next:e.nextAnchored;if(i!==null){let W=i[t];if(W!==null)return W}else if(i=this.allocTable(e,s),i===null)return null;let a=e.flag>>>Ze.FLAG_NEED_SHIFT,o=e.flag&Ze.FLAG_EMPTY_MASK,c=o,l=0;n===10&&(c|=J.EMPTY_END_LINE,l|=J.EMPTY_BEGIN_LINE),n===$a&&(c|=J.EMPTY_END_LINE|J.EMPTY_END_TEXT);let B=(e.flag&Ze.FLAG_LAST_WORD)!==0,f=n!==$a&&J.isWordRune(n);c|=f===B?J.EMPTY_NO_WORD_BOUNDARY:J.EMPTY_WORD_BOUNDARY;let g=e.nfaStates;(c&~o&a)!==0&&(g=this.closure(g,c).pcs);let _=[],p=!1,A=Jh;for(let W=0;W<g.length;W++){let j=this.prog.getInst(g[W]);j.op===L.MATCH?(p||(p=!0,A=[]),A.push(j.arg)):n!==$a&&L.isRuneOp(j.op)&&j.matchRune(n)&&_.push(j.out)}A.length>1&&A.sort((W,j)=>W-j),s===V.UNANCHORED&&n!==$a&&_.push(this.prog.start);let R=l;p&&(R|=Ze.FLAG_MATCH),f&&(R|=Ze.FLAG_LAST_WORD);let H=this.makeState(_,R,A);return H===null?null:(i[t]=H,H)}start(e,t){let n=e.context(t),s;if((n&J.EMPTY_BEGIN_TEXT)!==0)s=J.EMPTY_BEGIN_TEXT|J.EMPTY_BEGIN_LINE;else if((n&J.EMPTY_BEGIN_LINE)!==0)s=J.EMPTY_BEGIN_LINE;else{let a=e.step(t),o=a>=0&&J.isWordRune(a>>3);s=(n&J.EMPTY_WORD_BOUNDARY)!==0!==o?Ze.FLAG_LAST_WORD:0}let i=this.startStates.get(s);if(i===void 0){if(i=this.makeState([this.prog.start],s,Jh),i===null&&(this.clearCache(),i=this.makeState([this.prog.start],s,Jh),i===null))return null;this.startStates.set(s,i)}return i}stepOrReset(e,t,n,s,i,a){let o=this.step(e,t,n,s);if(o!==null)return o;if(a.resetPos>=0&&i-a.resetPos<Ze.PROGRESS_PER_STATE*this.stateCount)return null;a.resetPos=i;let c=this.resetCache(e);return c===null?null:(o=this.step(c,t,n,s),o)}run(e,t,n,s,i){let a=e.endPos(),o=this.latin1Class,c=n===V.UNANCHORED,l={resetPos:-1},B=t;for(;B<a;){let f=e.step(B),g=f>>3,_=f&7;if(_===0)break;let p=g<=$.MAX_LATIN1?o[g]:this.runeClass(g),A=c&&s.next!==null?s.next[p]:null;if(A===null&&(A=this.stepOrReset(s,p,g,n,B,l),A===null))return null;if(s=A,s.isMatch&&i(s,!1))return!0;if(!c&&s.nfaStates.length===0)return!1;B+=_}return s=this.stepOrReset(s,this.numClasses,$a,n,B,l),s===null?null:s.isMatch&&i(s,!0)}match(e,t,n){if(this.failed)return null;if((n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&t!==0)return!1;let s=this.start(e,t);return s===null?null:this.run(e,t,n,s,(i,a)=>n!==V.ANCHOR_BOTH||a)}matchSet(e,t,n){if(this.failed)return null;if((n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&t!==0)return[];let s=this.start(e,t);if(s===null)return null;let i=new Set,a=(o,c)=>{if(n!==V.ANCHOR_BOTH||c)for(let l=0;l<o.matchIDs.length;l++)i.add(o.matchIDs[l]);return!1};return this.run(e,t,n,s,a)===null?null:Array.from(i).sort((o,c)=>o-c)}},Db=32,Ib=500,zh=256,Tb=262144,Ab=class{constructor(){this.end=0,this.cap=new Int32Array(0),this.matchcap=new Int32Array(0),this.ncap=0,this.jobPc=new Int32Array(zh),this.jobArg=new Uint8Array(zh),this.jobPos=new Int32Array(zh),this.jobLen=0,this.visited=new Uint32Array(0)}reset(r,e,t){this.end=e,this.jobLen=0,this.ncap=t;let n=r.numInst()*(e+1)+Db-1>>>5;this.visited.length<n?this.visited=new Uint32Array(n):this.visited.fill(0,0,n),this.cap.length<t?this.cap=new Int32Array(t).fill(-1):this.cap.fill(-1,0,t),this.matchcap.length<t?this.matchcap=new Int32Array(t).fill(-1):this.matchcap.fill(-1,0,t)}shouldVisit(r,e){let t=r*(this.end+1)+e,n=t>>>5,s=1<<(t&31);return(this.visited[n]&s)!==0?!1:(this.visited[n]|=s,!0)}push(r,e,t,n){if(r.prog.getInst(e).op!==L.FAIL&&(n||this.shouldVisit(e,t))){if(this.jobLen>=this.jobPc.length){let s=this.jobPc.length*2,i=new Int32Array(s);i.set(this.jobPc),this.jobPc=i;let a=new Uint8Array(s);a.set(this.jobArg),this.jobArg=a;let o=new Int32Array(s);o.set(this.jobPos),this.jobPos=o}this.jobPc[this.jobLen]=e,this.jobArg[this.jobLen]=n?1:0,this.jobPos[this.jobLen]=t,this.jobLen++}}tryBacktrack(r,e,t,n,s){let i=r.longest;for(this.push(r,t,n,!1);this.jobLen>0;){this.jobLen--;let a=this.jobPc[this.jobLen],o=this.jobArg[this.jobLen]===1,c=this.jobPos[this.jobLen],l=!0;for(;!(!l&&!this.shouldVisit(a,c));){l=!1;let B=r.prog.getInst(a);switch(B.op){case L.FAIL:break;case L.ALT:if(o){o=!1,a=B.arg;continue}else{this.push(r,a,c,!0),a=B.out;continue}case L.ALT_MATCH:{let f=r.prog.getInst(B.out);if(L.isRuneOp(f.op)){this.push(r,B.arg,c,!1),a=B.arg,c=this.end;continue}this.push(r,B.out,this.end,!1),a=B.out;continue}case L.RUNE:{let f=e.step(c);if(f===mt.EOF()||!B.matchRune(f>>3))break;c+=f&7,a=B.out;continue}case L.RUNE1:{let f=e.step(c);if(f===mt.EOF()||f>>3!==B.runes[0])break;c+=f&7,a=B.out;continue}case L.RUNE_ANY_NOT_NL:{let f=e.step(c);if(f===mt.EOF()||f>>3===10)break;c+=f&7,a=B.out;continue}case L.RUNE_ANY:{let f=e.step(c);if(f===mt.EOF())break;c+=f&7,a=B.out;continue}case L.CAPTURE:if(o){this.cap[B.arg]=c;break}else{B.arg<this.ncap&&(this.push(r,a,this.cap[B.arg],!0),this.cap[B.arg]=c),a=B.out;continue}case L.EMPTY_WIDTH:{let f=e.context(c);if((B.arg&~f)!==0)break;a=B.out;continue}case L.NOP:a=B.out;continue;case L.MATCH:{if(s===V.ANCHOR_BOTH&&c!==this.end)break;if(this.ncap===0)return!0;this.ncap>1&&(this.cap[1]=c);let f=this.matchcap[1];if((f===-1||i&&c>0&&c>f)&&this.matchcap.set(this.cap),!i||c===this.end)return!0;break}case L.LB_WRITE:case L.LB_CHECK:throw new Ec("Backtracker cannot evaluate Lookbehind instructions");default:throw new Ec("bad inst")}break}}return i&&this.matchcap.length>1&&this.matchcap[1]>=0}},dc=[],pc=class J_{static shouldBacktrack(e){return e.numInst()<=Ib}static maxBitStateLen(e){return J_.shouldBacktrack(e)?Math.floor(Tb/e.numInst()):0}static execute(e,t,n,s,i){let a=e.cond;if(a===J.EMPTY_ALL||(s===V.ANCHOR_START||s===V.ANCHOR_BOTH)&&n!==0||(a&J.EMPTY_BEGIN_TEXT)!==0&&n!==0)return null;let o=dc.length>0?dc.pop():new Ab,c=t.endPos();o.reset(e.prog,c,i);let l=!1;if((a&J.EMPTY_BEGIN_TEXT)!==0||s===V.ANCHOR_START||s===V.ANCHOR_BOTH)o.ncap>0&&(o.cap[0]=n),o.tryBacktrack(e,t,e.prog.start,n,s)&&(l=!0);else{let f=-1;for(;n<=c&&f!==0;n+=f){if(e.prefix.length>0){let _=t.index(e,n);if(_<0)break;n+=_}if(o.ncap>0&&(o.cap[0]=n),o.tryBacktrack(e,t,e.prog.start,n,s)){l=!0;break}let g=t.step(n);f=g===mt.EOF()?0:g&7}}if(!l)return dc.push(o),null;let B=i===0?[]:J.toArray(o.matchcap.subarray(0,i));return dc.push(o),B}},B_=class{constructor(r){this.sparse=new Uint32Array(r),this.dense=new Uint32Array(r),this.size=0,this.nextIndex=0}empty(){return this.nextIndex>=this.size}next(){return this.dense[this.nextIndex++]}clear(){this.size=0,this.nextIndex=0}contains(r){return r<this.sparse.length&&this.sparse[r]<this.size&&this.dense[this.sparse[r]]===r}insert(r){this.contains(r)||this.insertNew(r)}insertNew(r){r>=this.sparse.length||(this.sparse[r]=this.size,this.dense[this.size]=r,this.size++)}},bb=(r,e,t,n)=>{let s=r.length,i=e.length,a=0,o=0,c=[],l=[],B=!0,f=-1,g=_=>{let p=_?r:e,A=_?a:o,R=_?t:n;return f>0&&p[A]<=c[f]?!1:(c.push(p[A],p[A+1]),_?a+=2:o+=2,f+=2,l.push(R),!0)};for(;a<s||o<i;)if(o>=i?B=g(!0):a>=s||e[o]<r[a]?B=g(!1):B=g(!0),!B)return null;return{merged:c,next:l}},vb=class{constructor(r){this.start=r.start,this.numCap=r.numCap,this.inst=new Array(r.inst.length);for(let e=0;e<r.inst.length;e++){let t=r.inst[e],n=new L(t.op);n.out=t.out,n.arg=t.arg,n.runes=t.runes?new Int32Array(t.runes):new Int32Array(0),n.next=null,this.inst[e]=n}}},Sb=r=>{let e=new vb(r);for(let t=0;t<e.inst.length;t++){let n=e.inst[t];if(n.op!==L.ALT&&n.op!==L.ALT_MATCH)continue;let s="out",i="arg",a=e.inst[n[i]];if(a.op!==L.ALT&&a.op!==L.ALT_MATCH&&(s="arg",i="out",a=e.inst[n[i]],a.op!==L.ALT&&a.op!==L.ALT_MATCH))continue;let o=e.inst[n[s]];if(o.op===L.ALT||o.op===L.ALT_MATCH)continue;let c="out",l="arg",B=!1;a.out===t?B=!0:a.arg===t&&(B=!0,c="arg",l="out"),B&&(a[c]=n[s]),n[s]===a[c]&&(n[i]=a[l])}return e},Rb=r=>{if(r.inst.length>=1e3)return null;let e=new B_(r.inst.length),t=new B_(r.inst.length),n=new Array(r.inst.length),s=new Array(r.inst.length).fill(!1),i=a=>{let o=!0,c=r.inst[a];if(t.contains(a))return!0;switch(t.insert(a),c.op){case L.ALT:case L.ALT_MATCH:{o=i(c.out)&&i(c.arg);let l=s[c.out],B=s[c.arg];if(l&&B)return!1;if(B){let p=c.out;c.out=c.arg,c.arg=p;let A=l;l=B,B=A}l&&(s[a]=!0,c.op=L.ALT_MATCH);let f=n[c.out]||[],g=n[c.arg]||[],_=bb(f,g,c.out,c.arg);if(!_)return!1;n[a]=new Int32Array(_.merged),c.next=new Uint32Array(_.next);break}case L.CAPTURE:case L.EMPTY_WIDTH:case L.NOP:o=i(c.out),s[a]=s[c.out],n[a]=n[c.out]?new Int32Array(n[c.out]):new Int32Array(0),c.next=new Uint32Array(Math.floor(n[a].length/2)+1).fill(c.out);break;case L.MATCH:case L.FAIL:s[a]=c.op===L.MATCH;break;case L.RUNE:{if(s[a]=!1,c.next&&c.next.length>0)break;if(e.insert(c.out),!c.runes||c.runes.length===0){n[a]=new Int32Array(0),c.next=new Uint32Array([c.out]);break}let l=[];if(c.runes.length===1&&(c.arg&V.FOLD_CASE)!==0){let B=c.runes[0];l.push(B,B);for(let f=$.simpleFold(B);f!==B;f=$.simpleFold(f))l.push(f,f);l.sort((f,g)=>f-g)}else for(let B=0;B<c.runes.length;B++)l.push(c.runes[B]);n[a]=new Int32Array(l),c.next=new Uint32Array(Math.floor(l.length/2)+1).fill(c.out),c.op=L.RUNE;break}case L.RUNE1:{if(s[a]=!1,c.next&&c.next.length>0)break;e.insert(c.out);let l=[];if((c.arg&V.FOLD_CASE)!==0){let B=c.runes[0];l.push(B,B);for(let f=$.simpleFold(B);f!==B;f=$.simpleFold(f))l.push(f,f);l.sort((f,g)=>f-g)}else l.push(c.runes[0],c.runes[0]);n[a]=new Int32Array(l),c.next=new Uint32Array(Math.floor(l.length/2)+1).fill(c.out),c.op=L.RUNE;break}case L.RUNE_ANY:if(s[a]=!1,c.next&&c.next.length>0)break;e.insert(c.out),n[a]=new Int32Array([0,$.MAX_RUNE]),c.next=new Uint32Array([c.out]);break;case L.RUNE_ANY_NOT_NL:if(s[a]=!1,c.next&&c.next.length>0)break;e.insert(c.out),n[a]=new Int32Array([0,9,11,$.MAX_RUNE]),c.next=new Uint32Array(Math.floor(n[a].length/2)+1).fill(c.out)}return o};for(e.clear(),e.insert(r.start);!e.empty();)if(t.clear(),!i(e.next()))return null;for(let a=0;a<r.inst.length;a++)n[a]&&(r.inst[a].runes=n[a]);return r},Pb=(r,e)=>{for(let t=0;t<e.inst.length;t++){let n=e.inst[t];switch(n.op){case L.ALT:case L.ALT_MATCH:case L.RUNE:break;case L.CAPTURE:case L.EMPTY_WIDTH:case L.NOP:case L.MATCH:case L.FAIL:r.inst[t].next=null;break;case L.RUNE1:case L.RUNE_ANY:case L.RUNE_ANY_NOT_NL:r.inst[t].next=null,r.inst[t].op=n.op,r.inst[t].runes=n.runes?new Int32Array(n.runes):new Int32Array(0)}}},h_=class z_{static compile(e){if(e.start===0||e.numLb>0)return null;let t=e.inst[e.start];if(t.op!==L.EMPTY_WIDTH||(t.arg&J.EMPTY_BEGIN_TEXT)===0)return null;let n=!1;for(let i=0;i<e.inst.length;i++)if(e.inst[i].op===L.ALT||e.inst[i].op===L.ALT_MATCH){n=!0;break}for(let i=0;i<e.inst.length;i++){let a=e.inst[i],o=e.inst[a.out].op;switch(a.op){case L.ALT:case L.ALT_MATCH:if(o===L.MATCH||e.inst[a.arg].op===L.MATCH)return null;break;case L.EMPTY_WIDTH:if(o===L.MATCH){if((a.arg&J.EMPTY_END_TEXT)===J.EMPTY_END_TEXT)continue;return null}break;default:if(o===L.MATCH&&n)return null}}let s=Sb(e);return s=Rb(s),s!==null&&Pb(s,e),s}static next(e,t){let n=e.matchRunePos(t);return n>=0?e.next[n]:e.op===L.ALT_MATCH?e.out:0}static execute(e,t,n,s,i){let a=e.onepass;if(!a)return null;let o=new Int32Array(i).fill(-1),c=!1,l=t.step(n),B=l>>3,f=l&7,g=mt.EOF(),_=-1,p=0;l!==mt.EOF()&&(g=t.step(n+f),g!==mt.EOF()&&(_=g>>3,p=g&7));let A=n===0?J.emptyOpContext(-1,B):t.context(n),R=a.start,H;for(;;){switch(H=a.inst[R],R=H.out,H.op){case L.MATCH:return s===V.ANCHOR_BOTH&&n!==t.endPos()?null:(c=!0,o.length>0&&(o[0]=0,o[1]=n),i===0?[]:J.toArray(o));case L.RUNE:if(!H.matchRune(B))return null;break;case L.RUNE1:if(B!==H.runes[0])return null;break;case L.RUNE_ANY:break;case L.RUNE_ANY_NOT_NL:if(B===10)return null;break;case L.ALT:case L.ALT_MATCH:R=z_.next(H,B);continue;case L.FAIL:return null;case L.NOP:continue;case L.EMPTY_WIDTH:if((H.arg&~A)!==0)return null;continue;case L.CAPTURE:H.arg<o.length&&(o[H.arg]=n);continue;default:throw new Ec("bad inst")}if(f===0)break;A=J.emptyOpContext(B,_),n+=f,B=_,f=p,B!==-1&&(g=t.step(n+f),g!==mt.EOF()?(_=g>>3,p=g&7):(_=-1,p=0))}return c?i===0?[]:J.toArray(o):null}},I=class se{static Op=U_(["NO_MATCH","EMPTY_MATCH","LITERAL","CHAR_CLASS","ANY_CHAR_NOT_NL","ANY_CHAR","BEGIN_LINE","END_LINE","BEGIN_TEXT","END_TEXT","WORD_BOUNDARY","NO_WORD_BOUNDARY","CAPTURE","STAR","PLUS","QUEST","REPEAT","CONCAT","ALTERNATE","PLB","NLB","LEFT_PAREN","VERTICAL_BAR"]);static isPseudoOp(e){return e>=se.Op.LEFT_PAREN}static emptySubs(){return[]}static quoteIfHyphen(e){return e===M.CODES["-"]?"\\":""}static fromRegexp(e){let t=new se(e.op);return t.flags=e.flags,t.subs=e.subs,t.runes=e.runes,t.cap=e.cap,t.min=e.min,t.max=e.max,t.name=e.name,t.namedGroups=e.namedGroups,t.lb=e.lb,t}constructor(e){this.op=e,this.flags=0,this.subs=se.emptySubs(),this.runes=new Int32Array(0),this.min=0,this.max=0,this.cap=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}reinit(){this.flags=0,this.subs=se.emptySubs(),this.runes=new Int32Array(0),this.cap=0,this.min=0,this.max=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}toString(){return this.appendTo()}appendTo(){let e="";switch(this.op){case se.Op.NO_MATCH:e+="[^\\x00-\\x{10FFFF}]";break;case se.Op.EMPTY_MATCH:e+="(?:)";break;case se.Op.STAR:case se.Op.PLUS:case se.Op.QUEST:case se.Op.REPEAT:{let t=this.subs[0];switch(t.op>se.Op.CAPTURE||t.op===se.Op.LITERAL&&t.runes.length>1?e+=`(?:${t.appendTo()})`:e+=t.appendTo(),this.op){case se.Op.STAR:e+="*";break;case se.Op.PLUS:e+="+";break;case se.Op.QUEST:e+="?";break;case se.Op.REPEAT:e+=`{${this.min}`,this.min!==this.max&&(e+=",",this.max>=0&&(e+=this.max)),e+="}"}(this.flags&V.NON_GREEDY)!==0&&(e+="?");break}case se.Op.CONCAT:for(let t of this.subs)t.op===se.Op.ALTERNATE?e+=`(?:${t.appendTo()})`:e+=t.appendTo();break;case se.Op.ALTERNATE:{let t="";for(let n of this.subs)e+=t,t="|",e+=n.appendTo();break}case se.Op.LITERAL:(this.flags&V.FOLD_CASE)!==0&&(e+="(?i:");for(let t of this.runes)e+=J.escapeRune(t);(this.flags&V.FOLD_CASE)!==0&&(e+=")");break;case se.Op.ANY_CHAR_NOT_NL:e+="(?-s:.)";break;case se.Op.ANY_CHAR:e+="(?s:.)";break;case se.Op.PLB:e+=`(?<=${this.subs[0].appendTo()})`;break;case se.Op.NLB:e+=`(?<!${this.subs[0].appendTo()})`;break;case se.Op.CAPTURE:this.name===null||this.name.length===0?e+="(":e+=`(?P<${this.name}>`,this.subs[0].op!==se.Op.EMPTY_MATCH&&(e+=this.subs[0].appendTo()),e+=")";break;case se.Op.BEGIN_TEXT:e+="\\A";break;case se.Op.END_TEXT:(this.flags&V.WAS_DOLLAR)!==0?e+="(?-m:$)":e+="\\z";break;case se.Op.BEGIN_LINE:e+="^";break;case se.Op.END_LINE:e+="$";break;case se.Op.WORD_BOUNDARY:e+="\\b";break;case se.Op.NO_WORD_BOUNDARY:e+="\\B";break;case se.Op.CHAR_CLASS:if(this.runes.length%2!==0){e+="[invalid char class]";break}if(e+="[",this.runes.length===0)e+="^\\x00-\\x{10FFFF}";else if(this.runes[0]===0&&this.runes[this.runes.length-1]===$.MAX_RUNE){e+="^";for(let t=1;t<this.runes.length-1;t+=2){let n=this.runes[t]+1,s=this.runes[t+1]-1;e+=se.quoteIfHyphen(n),e+=J.escapeRune(n),n!==s&&(e+="-",e+=se.quoteIfHyphen(s),e+=J.escapeRune(s))}}else for(let t=0;t<this.runes.length;t+=2){let n=this.runes[t],s=this.runes[t+1];e+=se.quoteIfHyphen(n),e+=J.escapeRune(n),n!==s&&(e+="-",e+=se.quoteIfHyphen(s),e+=J.escapeRune(s))}e+="]";break;default:e+=this.op}return e}maxCap(){let e=0;if(this.op===se.Op.CAPTURE&&(e=this.cap),this.subs!==null)for(let t of this.subs){let n=t.maxCap();e<n&&(e=n)}return e}equals(e){if(!(e!==null&&e instanceof se)||this.op!==e.op)return!1;switch(this.op){case se.Op.END_TEXT:if((this.flags&V.WAS_DOLLAR)!==(e.flags&V.WAS_DOLLAR))return!1;break;case se.Op.LITERAL:case se.Op.CHAR_CLASS:if((this.flags&V.FOLD_CASE)!==(e.flags&V.FOLD_CASE))return!1;if(this.runes===null&&e.runes===null)break;if(this.runes===null||e.runes===null||this.runes.length!==e.runes.length)return!1;for(let t=0;t<this.runes.length;t++)if(this.runes[t]!==e.runes[t])return!1;break;case se.Op.ALTERNATE:case se.Op.CONCAT:if(this.subs.length!==e.subs.length)return!1;for(let t=0;t<this.subs.length;++t)if(!this.subs[t].equals(e.subs[t]))return!1;break;case se.Op.STAR:case se.Op.PLUS:case se.Op.QUEST:if((this.flags&V.NON_GREEDY)!==(e.flags&V.NON_GREEDY)||!this.subs[0].equals(e.subs[0]))return!1;break;case se.Op.REPEAT:if((this.flags&V.NON_GREEDY)!==(e.flags&V.NON_GREEDY)||this.min!==e.min||this.max!==e.max||!this.subs[0].equals(e.subs[0]))return!1;break;case se.Op.CAPTURE:if(this.cap!==e.cap||(this.name===null?e.name!==null:this.name!==e.name)||!this.subs[0].equals(e.subs[0]))return!1;break;case se.Op.PLB:case se.Op.NLB:if(this.lb!==e.lb||!this.subs[0].equals(e.subs[0]))return!1}return!0}},ef=class{static walk(r,e){let t=[],n=r,s;for(;;){if(n.subs.length===0)s=e.leaf(n);else{let i=e.enter(n);if(i.result===void 0){t.push({re:n,state:i,i:0}),n=n.subs[0];continue}s=i.result}for(;;){if(t.length===0)return s;let i=t[t.length-1];if(e.child(i.re,i.state,s,i.i),i.i++,i.state.result===void 0&&i.i<i.re.subs.length){n=i.re.subs[i.i];break}t.pop(),s=i.state.result!==void 0?i.state.result:e.leave(i.re,i.state)}}}},f_=class{constructor(r,e){let t=new Map,n=[0],s=[0],i=[0],a=[0];for(let p of r){let A=0;for(let R=0;R<p.length;R++){let H=A*e+p[R],W=t.get(H);W===void 0&&(W=n.length,t.set(H,W),n.push(A),s.push(p[R]),i.push(i[A]+1),a.push(0)),A=W}a[A]=1}let o=n.length,c=new Int32Array(o-1);for(let p=1;p<o;p++)c[p-1]=p;c.sort((p,A)=>n[p]-n[A]||s[p]-s[A]);let l=new Int32Array(o+1);for(let p=1;p<o;p++)l[n[p]+1]++;for(let p=0;p<o;p++)l[p+1]+=l[p];let B=new Int32Array(o-1);for(let p=0;p<c.length;p++)B[p]=s[c[p]];this.childStart=l,this.childUnit=B,this.childNode=c;let f=new Int32Array(o);for(let p=0;p<o;p++)f[p]=p;f.sort((p,A)=>i[p]-i[A]);let g=new Int32Array(o),_=Uint8Array.from(a);for(let p=1;p<o;p++){let A=f[p],R=n[A];if(R!==0){let H=g[R],W=this.next(H,s[A]);for(;W<0&&H!==0;)H=g[H],W=this.next(H,s[A]);g[A]=W>=0?W:0}_[A]|=_[g[A]]}this.fail=g,this.match=_}next(r,e){let t=this.childStart[r],n=this.childStart[r+1],s=this.childUnit;for(;t<n;){let i=t+n>>1,a=s[i];if(a===e)return this.childNode[i];a<e?t=i+1:n=i}return-1}advance(r,e){for(;;){let t=this.next(r,e);if(t>=0)return t;if(r===0)return 0;r=this.fail[r]}}searchUTF16(r,e,t){let n=0;for(let s=e;s<t;s++)if(n=this.advance(n,r.charCodeAt(s)),this.match[n]===1)return!0;return!1}searchUTF8(r,e,t){let n=0;for(let s=e;s<t;s++)if(n=this.advance(n,r[s]),this.match[n]===1)return!0;return!1}},le=class oi{static Type={NONE:0,EXACT:1,AND:2,OR:3};static MAX_SCANS=32;static MAX_AC_UNITS=1<<18;constructor(e){this.type=e,this.subs=[],this.str="",this.bytes=null,this.cost=e===oi.Type.EXACT?1:0,this.allExact=!1,this.ac16=null,this.ac8=null}automaton16(){if(this.ac16===null){let e=this.subs.map(t=>{let n=new Array(t.str.length);for(let s=0;s<t.str.length;s++)n[s]=t.str.charCodeAt(s);return n});this.ac16=new f_(e,65536)}return this.ac16}automaton8(){return this.ac8===null&&(this.ac8=new f_(this.subs.map(e=>e.bytes),256)),this.ac8}eval(e,t){switch(this.type){case oi.Type.NONE:return!0;case oi.Type.EXACT:return e.hasString(this,t);case oi.Type.AND:for(let n=0;n<this.subs.length;n++)if(!this.subs[n].eval(e,t))return!1;return!0;case oi.Type.OR:if(this.allExact)return e.hasAnyString(this,t);for(let n=0;n<this.subs.length;n++)if(this.subs[n].eval(e,t))return!0;return!1;default:return!0}}},Nb=class ui{static build(e){return e?ef.walk(e,ui.WALKER):new le(le.Type.NONE)}static WALKER={leaf:e=>ui.leaf(e),enter:e=>ui.enter(e),child:(e,t,n)=>ui.child(e,t,n),leave:(e,t)=>ui.leave(e,t)};static leaf(e){if(e.op!==I.Op.LITERAL)return new le(le.Type.NONE);if(e.runes.length===0||(e.flags&V.FOLD_CASE)!==0)return new le(le.Type.NONE);let t="";for(let s=0;s<e.runes.length;s++){if($.isUnsearchable(e.runes[s]))return new le(le.Type.NONE);t+=String.fromCodePoint(e.runes[s])}let n=new le(le.Type.EXACT);return n.str=t,n.bytes=J.stringToUtf8ByteArray(n.str),n}static enter(e){switch(e.op){case I.Op.CAPTURE:case I.Op.PLUS:return{sub:null};case I.Op.REPEAT:return e.min>=1?{sub:null}:{result:new le(le.Type.NONE)};case I.Op.CONCAT:return{pf:new le(le.Type.AND),subs:[]};case I.Op.ALTERNATE:return{pf:new le(le.Type.OR),subs:[]};default:return{result:new le(le.Type.NONE)}}}static child(e,t,n){if(t.subs===void 0){t.sub=n;return}if(t.pf.type===le.Type.AND){if(n.type===le.Type.NONE)return;if(n.type===le.Type.AND){for(let s=0;s<n.subs.length;s++)t.subs.push(n.subs[s]);return}t.subs.push(n);return}if(n.type===le.Type.NONE){t.result=new le(le.Type.NONE);return}if(n.type===le.Type.OR){for(let s=0;s<n.subs.length;s++)t.subs.push(n.subs[s]);return}t.subs.push(n)}static leave(e,t){if(t.subs===void 0)return t.sub;let n=t.pf,s=new Set,i=[];for(let l of t.subs){if(l.type===le.Type.EXACT){if(s.has(l.str))continue;s.add(l.str)}i.push(l)}if(n.type===le.Type.AND){let l=[],B=0;for(let f of i)B+f.cost>le.MAX_SCANS||(l.push(f),B+=f.cost);return l.length===0?new le(le.Type.NONE):l.length===1?l[0]:(n.subs=l,n.cost=B,n)}if(i.length===0)return new le(le.Type.NONE);if(i.length===1)return i[0];n.subs=i;let a=!0,o=0,c=0;for(let l of i)l.type!==le.Type.EXACT?a=!1:c+=l.bytes.length,o+=l.cost;return a?c>le.MAX_AC_UNITS?new le(le.Type.NONE):(n.allExact=!0,n.cost=1,n):o>le.MAX_SCANS?new le(le.Type.NONE):(n.cost=o,n)}},Mt=class{constructor(r=0,e=0){this.head=r,this.tail=e}},Ob=class{constructor(){this.inst=[],this.start=0,this.numCap=2,this.lbStarts=[],this.numLb=0,this.lbInst=null}getInst(r){return this.inst[r]}numInst(){return this.inst.length}addInst(r){this.inst.push(new L(r))}markLookbehindInsts(){let r=new Uint8Array(this.inst.length),e=this.lbStarts.slice();for(;e.length>0;){let t=e.pop();if(t===0||r[t]===1)continue;r[t]=1;let n=this.inst[t];switch(n.op){case L.ALT:case L.ALT_MATCH:e.push(n.out,n.arg);break;case L.MATCH:case L.FAIL:break;default:e.push(n.out)}}this.lbInst=r}skipNop(r){let e=this.inst[r];for(;e.op===L.NOP||e.op===L.CAPTURE;)e=this.inst[r],r=e.out;return e}prefix(){let r="",e=this.skipNop(this.start);if(!L.isRuneOp(e.op)||e.runes.length!==1)return[e.op===L.MATCH,r];for(;L.isRuneOp(e.op)&&e.runes.length===1&&(e.arg&V.FOLD_CASE)===0&&!$.isUnsearchable(e.runes[0]);)r+=String.fromCodePoint(e.runes[0]),e=this.skipNop(e.out);return[e.op===L.MATCH,r]}startCond(){let r=0,e=this.start;e:for(;;){let t=this.inst[e];switch(t.op){case L.EMPTY_WIDTH:r|=t.arg;break;case L.FAIL:return-1;case L.CAPTURE:case L.NOP:break;default:break e}e=t.out}return r}patch(r,e){let t=r.head;for(;t!==0;){let n=this.inst[t>>1];(t&1)===0?(t=n.out,n.out=e):(t=n.arg,n.arg=e)}}append(r,e){if(r.head===0)return e;if(e.head===0)return r;let t=this.inst[r.tail>>1];return(r.tail&1)===0?t.out=e.head:t.arg=e.head,new Mt(r.head,e.tail)}toString(){let r="";for(let e=0;e<this.inst.length;e++){let t=r.length;r+=e,e===this.start&&(r+="*"),r+="        ".substring(r.length-t),r+=this.inst[e],r+=`
`}return r}},xb=new Int32Array([0,M.CODES[`
`]-1,M.CODES[`
`]+1,$.MAX_RUNE]),d_=new Int32Array([0,$.MAX_RUNE]),gc=class{constructor(r=0,e=new Mt,t=!1){this.i=r,this.out=e,this.nullable=t}},W_=class Yh{static compileRegexp(e){let t=new Yh,n=t.compile(e);return t.prog.patch(n.out,t.newInst(L.MATCH).i),t.prog.start=n.i,t.prog.markLookbehindInsts(),t.prog}static compileSet(e){let t=new Yh;if(e.length===0)return t.prog.start=t.newInst(L.FAIL).i,t.prog.markLookbehindInsts(),t.prog;let n=[];for(let i=0;i<e.length;i++){t.lbOffset=t.prog.numLb;let a=t.compile(e[i]),o=t.newInst(L.MATCH);t.prog.getInst(o.i).arg=i,t.prog.patch(a.out,o.i),n.push(a.i)}let s=n[0];for(let i=1;i<n.length;i++){let a=t.newInst(L.ALT),o=t.prog.getInst(a.i);o.out=s,o.arg=n[i],s=a.i}return t.prog.start=s,t.prog.markLookbehindInsts(),t.prog}constructor(){this.prog=new Ob,this.newInst(L.FAIL),this.lbOffset=0,this.runeCache=new Map,this.walker={leaf:e=>this.leaf(e),enter:e=>this.enter(e),child:(e,t,n)=>this.child(e,t,n),leave:(e,t)=>this.leave(e,t)}}newInst(e){return this.prog.addInst(e),new gc(this.prog.numInst()-1,new Mt,!0)}nop(){let e=this.newInst(L.NOP);return e.out=new Mt(e.i<<1,e.i<<1),e}fail(){return new gc}cap(e){let t=this.newInst(L.CAPTURE);return t.out=new Mt(t.i<<1,t.i<<1),this.prog.getInst(t.i).arg=e,this.prog.numCap<e+1&&(this.prog.numCap=e+1),t}cat(e,t){return e.i===0||t.i===0?(this.prog.patch(e.out,0),this.prog.patch(t.out,0),this.fail()):(this.prog.patch(e.out,t.i),new gc(e.i,t.out,e.nullable&&t.nullable))}alt(e,t){if(e.i===0)return t;if(t.i===0)return e;let n=this.newInst(L.ALT),s=this.prog.getInst(n.i);return s.out=e.i,s.arg=t.i,n.out=this.prog.append(e.out,t.out),n.nullable=e.nullable||t.nullable,n}loop(e,t){let n=this.newInst(L.ALT),s=this.prog.getInst(n.i);return t?(s.arg=e.i,n.out=new Mt(n.i<<1,n.i<<1)):(s.out=e.i,n.out=new Mt(n.i<<1|1,n.i<<1|1)),this.prog.patch(e.out,n.i),n}quest(e,t){if(e.i===0)return this.nop();let n=this.newInst(L.ALT),s=this.prog.getInst(n.i);return t?(s.arg=e.i,n.out=new Mt(n.i<<1,n.i<<1)):(s.out=e.i,n.out=new Mt(n.i<<1|1,n.i<<1|1)),n.out=this.prog.append(n.out,e.out),n}star(e,t){return e.i===0?this.nop():e.nullable?this.quest(this.plus(e,t),t):this.loop(e,t)}plus(e,t){return e.i===0?this.fail():new gc(e.i,this.loop(e,t).out,e.nullable)}empty(e){let t=this.newInst(L.EMPTY_WIDTH);return this.prog.getInst(t.i).arg=e,t.out=new Mt(t.i<<1,t.i<<1),t}rune(e,t){let n=this.newInst(L.RUNE);n.nullable=!1;let s=this.prog.getInst(n.i);return s.runes=e,t&=V.FOLD_CASE,(e.length!==1||$.simpleFold(e[0])===e[0])&&(t&=~V.FOLD_CASE),s.arg=t,n.out=new Mt(n.i<<1,n.i<<1),(t&V.FOLD_CASE)===0&&e.length===1||e.length===2&&e[0]===e[1]?s.op=L.RUNE1:e.length===2&&e[0]===0&&e[1]===$.MAX_RUNE?s.op=L.RUNE_ANY:e.length===4&&e[0]===0&&e[1]===M.CODES[`
`]-1&&e[2]===M.CODES[`
`]+1&&e[3]===$.MAX_RUNE&&(s.op=L.RUNE_ANY_NOT_NL),n}lookBehind(e,t){let n=Math.sign(t)*(Math.abs(t)+this.lbOffset),s=this.newInst(L.LB_WRITE);this.prog.getInst(s.i).arg=n;let i=this.rune(d_,0),a=this.star(i,!0),o=this.cat(a,e);this.prog.patch(o.out,s.i);let c=this.newInst(L.LB_CHECK);return this.prog.getInst(c.i).arg=n,this.prog.lbStarts.push(o.i),Math.abs(n)>this.prog.numLb&&(this.prog.numLb=Math.abs(n)),c.out=new Mt(c.i<<1,c.i<<1),c}compile(e){return ef.walk(e,this.walker)}leaf(e){switch(e.op){case I.Op.NO_MATCH:return this.fail();case I.Op.EMPTY_MATCH:return this.nop();case I.Op.LITERAL:{if(e.runes.length===0)return this.nop();let t=null;for(let n of e.runes){let s=this.runeCache.get(n);s===void 0&&(s=new Int32Array([n]),this.runeCache.set(n,s));let i=this.rune(s,e.flags);t=t===null?i:this.cat(t,i)}return t}case I.Op.CHAR_CLASS:return this.rune(e.runes,e.flags);case I.Op.ANY_CHAR_NOT_NL:return this.rune(xb,0);case I.Op.ANY_CHAR:return this.rune(d_,0);case I.Op.BEGIN_LINE:return this.empty(J.EMPTY_BEGIN_LINE);case I.Op.END_LINE:return this.empty(J.EMPTY_END_LINE);case I.Op.BEGIN_TEXT:return this.empty(J.EMPTY_BEGIN_TEXT);case I.Op.END_TEXT:return this.empty(J.EMPTY_END_TEXT);case I.Op.WORD_BOUNDARY:return this.empty(J.EMPTY_WORD_BOUNDARY);case I.Op.NO_WORD_BOUNDARY:return this.empty(J.EMPTY_NO_WORD_BOUNDARY);case I.Op.CONCAT:case I.Op.ALTERNATE:return this.nop();default:throw new Xa("regexp: unhandled case in compile")}}enter(e){switch(e.op){case I.Op.PLB:case I.Op.NLB:case I.Op.STAR:case I.Op.PLUS:case I.Op.QUEST:return{sub:null};case I.Op.CAPTURE:return{bra:this.cap(e.cap<<1),sub:null};case I.Op.CONCAT:case I.Op.ALTERNATE:return{f:null};default:throw new Xa("regexp: unhandled case in compile")}}child(e,t,n){e.op===I.Op.CONCAT?t.f=t.f===null?n:this.cat(t.f,n):e.op===I.Op.ALTERNATE?t.f=t.f===null?n:this.alt(t.f,n):t.sub=n}leave(e,t){switch(e.op){case I.Op.PLB:case I.Op.NLB:return this.lookBehind(t.sub,e.lb);case I.Op.CAPTURE:{let n=this.cap(e.cap<<1|1);return this.cat(this.cat(t.bra,t.sub),n)}case I.Op.STAR:return this.star(t.sub,(e.flags&V.NON_GREEDY)!==0);case I.Op.PLUS:return this.plus(t.sub,(e.flags&V.NON_GREEDY)!==0);case I.Op.QUEST:return this.quest(t.sub,(e.flags&V.NON_GREEDY)!==0);case I.Op.CONCAT:case I.Op.ALTERNATE:return t.f;default:throw new Xa("regexp: unhandled case in compile")}}},Q_=class ct{static simplify(e){return e===null?null:ef.walk(e,ct.WALKER)}static WALKER={leaf:e=>ct.leaf(e),enter:e=>ct.enter(e),child:(e,t,n,s)=>ct.child(e,t,n,s),leave:(e,t)=>ct.leave(e,t)};static leaf(e){if(e.op===I.Op.CHAR_CLASS){if(e.runes===null)return e;if(e.runes.length===0)return new I(I.Op.NO_MATCH);if(e.runes.length===2&&e.runes[0]===0&&e.runes[1]===$.MAX_RUNE)return new I(I.Op.ANY_CHAR);if(e.runes.length===4&&e.runes[0]===0&&e.runes[1]===M.CODES[`
`]-1&&e.runes[2]===M.CODES[`
`]+1&&e.runes[3]===$.MAX_RUNE)return new I(I.Op.ANY_CHAR_NOT_NL)}return e}static enter(e){switch(e.op){case I.Op.PLB:case I.Op.NLB:case I.Op.CAPTURE:case I.Op.STAR:case I.Op.PLUS:case I.Op.QUEST:return{sub:null};case I.Op.CONCAT:case I.Op.ALTERNATE:return{subs:[],changed:!1};case I.Op.REPEAT:return e.min===0&&e.max===0?{result:new I(I.Op.EMPTY_MATCH)}:{sub:null};default:return{result:e}}}static child(e,t,n,s){if(t.subs===void 0){t.sub=n;return}if(n!==e.subs[s]&&(t.changed=!0),e.op===I.Op.CONCAT){if(n.op===I.Op.NO_MATCH){t.result=new I(I.Op.NO_MATCH);return}if(n.op===I.Op.EMPTY_MATCH){t.changed=!0;return}if(n.op===I.Op.CONCAT){t.changed=!0;for(let i=0;i<n.subs.length;i++)t.subs.push(n.subs[i]);return}}else{if(n.op===I.Op.NO_MATCH){t.changed=!0;return}if(n.op===I.Op.ALTERNATE){t.changed=!0;for(let i=0;i<n.subs.length;i++)t.subs.push(n.subs[i]);return}}t.subs.push(n)}static leave(e,t){switch(e.op){case I.Op.PLB:case I.Op.NLB:case I.Op.CAPTURE:{let n=t.sub;if(n!==e.subs[0]){let s=I.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=[n],s}return e}case I.Op.CONCAT:case I.Op.ALTERNATE:if(t.changed){let n=t.subs;if(n.length===0)return new I(e.op===I.Op.CONCAT?I.Op.EMPTY_MATCH:I.Op.NO_MATCH);if(n.length===1)return n[0];let s=I.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=n,s}return e;case I.Op.STAR:case I.Op.PLUS:case I.Op.QUEST:return ct.simplify1(e.op,e.flags,t.sub,e);case I.Op.REPEAT:return ct.simplifyRepeat(e,t.sub);default:return e}}static simplifyRepeat(e,t){if(e.max===-1){if(e.min===0)return ct.simplify1(I.Op.STAR,e.flags,t,null);if(e.min===1)return ct.simplify1(I.Op.PLUS,e.flags,t,null);let s=[];for(let i=0;i<e.min-1;i++)s.push(t);return s.push(ct.simplify1(I.Op.PLUS,e.flags,t,null)),ct.concat(s)}if(e.min===1&&e.max===1)return t;let n=null;if(e.min>0){n=[];for(let s=0;s<e.min;s++)n.push(t)}if(e.max>e.min){let s=ct.simplify1(I.Op.QUEST,e.flags,t,null);for(let i=e.min+1;i<e.max;i++)s=ct.simplify1(I.Op.QUEST,e.flags,ct.concat([t,s]),null);if(n===null)return s;n.push(s)}return n!==null?ct.concat(n):new I(I.Op.NO_MATCH)}static concat(e){let t=[];for(let s=0;s<e.length;s++){let i=e[s];if(i.op===I.Op.NO_MATCH)return new I(I.Op.NO_MATCH);if(i.op!==I.Op.EMPTY_MATCH){if(i.op===I.Op.CONCAT){for(let a=0;a<i.subs.length;a++)t.push(i.subs[a]);continue}t.push(i)}}if(t.length===0)return new I(I.Op.EMPTY_MATCH);if(t.length===1)return t[0];let n=new I(I.Op.CONCAT);return n.subs=t,n}static simplify1(e,t,n,s){if(n.op===I.Op.EMPTY_MATCH)return n;if(n.op===I.Op.NO_MATCH)return e===I.Op.PLUS?n:new I(I.Op.EMPTY_MATCH);if(e===n.op&&(t&V.NON_GREEDY)===(n.flags&V.NON_GREEDY))return n;if(s!==null&&s.op===e&&(s.flags&V.NON_GREEDY)===(t&V.NON_GREEDY)&&n===s.subs[0])return s;let i=new I(e);return i.flags=t,i.subs=[n],i}},pe=class{constructor(r,e){this.sign=r,this.cls=e}},p_=[48,57],g_=[9,10,12,13,32,32],C_=[48,57,65,90,95,95,97,122],m_=new Map([["\\d",new pe(1,p_)],["\\D",new pe(-1,p_)],["\\s",new pe(1,g_)],["\\S",new pe(-1,g_)],["\\w",new pe(1,C_)],["\\W",new pe(-1,C_)]]),E_=[48,57,65,90,97,122],__=[65,90,97,122],y_=[0,127],w_=[9,9,32,32],D_=[0,31,127,127],I_=[48,57],T_=[33,126],A_=[97,122],b_=[32,126],v_=[33,47,58,64,91,96,123,126],S_=[9,13,32,32],R_=[65,90],P_=[48,57,65,90,95,95,97,122],N_=[48,57,65,70,97,102],O_=new Map([["[:alnum:]",new pe(1,E_)],["[:^alnum:]",new pe(-1,E_)],["[:alpha:]",new pe(1,__)],["[:^alpha:]",new pe(-1,__)],["[:ascii:]",new pe(1,y_)],["[:^ascii:]",new pe(-1,y_)],["[:blank:]",new pe(1,w_)],["[:^blank:]",new pe(-1,w_)],["[:cntrl:]",new pe(1,D_)],["[:^cntrl:]",new pe(-1,D_)],["[:digit:]",new pe(1,I_)],["[:^digit:]",new pe(-1,I_)],["[:graph:]",new pe(1,T_)],["[:^graph:]",new pe(-1,T_)],["[:lower:]",new pe(1,A_)],["[:^lower:]",new pe(-1,A_)],["[:print:]",new pe(1,b_)],["[:^print:]",new pe(-1,b_)],["[:punct:]",new pe(1,v_)],["[:^punct:]",new pe(-1,v_)],["[:space:]",new pe(1,S_)],["[:^space:]",new pe(-1,S_)],["[:upper:]",new pe(1,R_)],["[:^upper:]",new pe(-1,R_)],["[:word:]",new pe(1,P_)],["[:^word:]",new pe(-1,P_)],["[:xdigit:]",new pe(1,N_)],["[:^xdigit:]",new pe(-1,N_)]]),ns=class Cc{static charClassToString(e,t){let n="[";for(let s=0;s<t;s+=2){s>0&&(n+=" ");let i=e[s],a=e[s+1];i===a?n+=`0x${i.toString(16)}`:n+=`0x${i.toString(16)}-0x${a.toString(16)}`}return n+="]",n}static sortRanges(e,t){let n=t>>1,s=new Array(n);for(let a=0;a<n;a++)s[a]=a;s.sort((a,o)=>e[2*a]-e[2*o]||e[2*o+1]-e[2*a+1]);let i=e.slice(0,t);for(let a=0;a<n;a++)e[2*a]=i[2*s[a]],e[2*a+1]=i[2*s[a]+1]}constructor(e=J.emptyInts()){this.r=e,this.len=e.length}toArray(){return this.r instanceof Int32Array?this.len===this.r.length?this.r:this.r.subarray(0,this.len):new Int32Array(this.len===this.r.length?this.r:this.r.slice(0,this.len))}toGrowableArray(){return Array.isArray(this.r)?(this.r.length=this.len,this.r):Array.from(this.r.subarray(0,this.len))}cleanClass(){if(this.len<4)return this;Cc.sortRanges(this.r,this.len);let e=2;for(let t=2;t<this.len;t+=2){let n=this.r[t],s=this.r[t+1];if(n<=this.r[e-1]+1){s>this.r[e-1]&&(this.r[e-1]=s);continue}this.r[e]=n,this.r[e+1]=s,e+=2}return this.len=e,this}appendLiteral(e,t){return(t&V.FOLD_CASE)!==0?this.appendFoldedRange(e,e):this.appendRange(e,e)}appendRange(e,t){if(this.len>0){for(let n=2;n<=4;n+=2)if(this.len>=n){let s=this.r[this.len-n],i=this.r[this.len-n+1];if(e<=i+1&&s<=t+1)return e<s&&(this.r[this.len-n]=e),t>i&&(this.r[this.len-n+1]=t),this}}return this.r[this.len++]=e,this.r[this.len++]=t,this}appendFoldedRange(e,t){if(e<=$.MIN_FOLD&&t>=$.MAX_FOLD)return this.appendRange(e,t);if(t<$.MIN_FOLD||e>$.MAX_FOLD)return this.appendRange(e,t);e<$.MIN_FOLD&&(this.appendRange(e,$.MIN_FOLD-1),e=$.MIN_FOLD),t>$.MAX_FOLD&&(this.appendRange($.MAX_FOLD+1,t),t=$.MAX_FOLD);for(let n=e;n<=t;n++){this.appendRange(n,n);for(let s=$.simpleFold(n);s!==n;s=$.simpleFold(s))this.appendRange(s,s)}return this}appendClass(e){for(let t=0;t<e.length;t+=2)this.appendRange(e[t],e[t+1]);return this}appendFoldedClass(e){for(let t=0;t<e.length;t+=2)this.appendFoldedRange(e[t],e[t+1]);return this}appendNegatedClass(e){let t=0;for(let n=0;n<e.length;n+=2){let s=e[n],i=e[n+1];t<=s-1&&this.appendRange(t,s-1),t=i+1}return t<=$.MAX_RUNE&&this.appendRange(t,$.MAX_RUNE),this}appendTable(e){for(let t=0;t<e.length;++t){let n=e.getLo(t),s=e.getHi(t),i=e.getStride(t);if(i===1){this.appendRange(n,s);continue}for(let a=n;a<=s;a+=i)this.appendRange(a,a)}return this}appendNegatedTable(e){let t=0;for(let n=0;n<e.length;++n){let s=e.getLo(n),i=e.getHi(n),a=e.getStride(n);if(a===1){t<=s-1&&this.appendRange(t,s-1),t=i+1;continue}for(let o=s;o<=i;o+=a)t<=o-1&&this.appendRange(t,o-1),t=o+1}return t<=$.MAX_RUNE&&this.appendRange(t,$.MAX_RUNE),this}appendTableWithSign(e,t){return t<0?this.appendNegatedTable(e):this.appendTable(e)}negateClass(){let e=0,t=0;for(let n=0;n<this.len;n+=2){let s=this.r[n],i=this.r[n+1];e<=s-1&&(this.r[t]=e,this.r[t+1]=s-1,t+=2),e=i+1}return this.len=t,e<=$.MAX_RUNE&&(this.r[this.len++]=e,this.r[this.len++]=$.MAX_RUNE),this}appendClassWithSign(e,t){return t<0?this.appendNegatedClass(e):this.appendClass(e)}appendGroup(e,t){let n=e.cls;return t&&(n=new Cc().appendFoldedClass(n).cleanClass().toArray()),this.appendClassWithSign(n,e.sign)}toString(){return Cc.charClassToString(this.r,this.len)}},Fb=class{constructor(r){this.str=r,this.position=0}pos(){return this.position}rewindTo(r){this.position=r}more(){return this.position<this.str.length}peek(){return this.str.codePointAt(this.position)}skip(r){this.position+=r}skipString(r){this.position+=r.length}pop(){let r=this.str.codePointAt(this.position);return this.position+=J.charCount(r),r}lookingAt(r){return this.str.startsWith(r,this.position)}rest(){return this.str.substring(this.position)}from(r){return this.str.substring(r,this.position)}toString(){return this.rest()}},Ya=class Z{static ERR_INTERNAL_ERROR="regexp/syntax: internal error";static ERR_INVALID_CHAR_RANGE="invalid character class range";static ERR_INVALID_ESCAPE="invalid escape sequence";static ERR_INVALID_NAMED_CAPTURE="invalid named capture";static ERR_INVALID_PERL_OP="invalid or unsupported Perl syntax";static ERR_INVALID_REPEAT_OP="invalid nested repetition operator";static ERR_INVALID_REPEAT_SIZE="invalid repeat count";static ERR_MISSING_BRACKET="missing closing ]";static ERR_MISSING_PAREN="missing closing )";static ERR_MISSING_REPEAT_ARGUMENT="missing argument to repetition operator";static ERR_TRAILING_BACKSLASH="trailing backslash at end of expression";static ERR_DUPLICATE_NAMED_CAPTURE="duplicate capture group name";static ERR_UNEXPECTED_PAREN="unexpected )";static ERR_NESTING_DEPTH="expression nests too deeply";static ERR_LARGE="expression too large";static ERR_INVALID_CAPTURE_IN_LOOKBEHIND="invalid capture in lookbehind";static MAX_HEIGHT=1e3;static MAX_SIZE=1398101;static MAX_RUNES=33554432;static ANY_TABLE=new m(new Uint32Array([0,$.MAX_RUNE,1]));static ASCII_TABLE=new m(new Uint32Array([0,127,1]));static ASCII_FOLD_TABLE=new m(new Uint32Array([0,127,1,383,383,1,8490,8490,1]));static unicodeTable(e){return e==="Any"?{tab:Z.ANY_TABLE,fold:Z.ANY_TABLE,sign:1}:e==="Ascii"?{tab:Z.ASCII_TABLE,fold:Z.ASCII_FOLD_TABLE,sign:1}:e==="Assigned"?{tab:Rt.CATEGORIES.get("Cn"),fold:Rt.CATEGORIES.get("Cn"),sign:-1}:e==="Lc"?{tab:Rt.CATEGORIES.get("LC"),fold:Rt.FOLD_CATEGORIES.get("LC"),sign:1}:Rt.CATEGORIES.has(e)?{tab:Rt.CATEGORIES.get(e),fold:Rt.FOLD_CATEGORIES.get(e),sign:1}:Rt.SCRIPTS.has(e)?{tab:Rt.SCRIPTS.get(e),fold:Rt.FOLD_SCRIPT.get(e),sign:1}:null}static minFoldRune(e){if(e<$.MIN_FOLD||e>$.MAX_FOLD)return e;let t=e,n=e;for(e=$.simpleFold(e);e!==n;e=$.simpleFold(e))t>e&&(t=e);return t}static leadingRegexp(e){if(e.op===I.Op.EMPTY_MATCH)return null;if(e.op===I.Op.CONCAT&&e.subs.length>0){let t=e.subs[0];return t.op===I.Op.EMPTY_MATCH?null:t}return e}static literalRegexp(e,t){let n=new I(I.Op.LITERAL);return n.flags=t,n.runes=J.stringToRunes(e),n}static parse(e,t){return new Z(e,t).parseInternal()}static parseRepeat(e){let t=e.pos();if(!e.more()||!e.lookingAt("{"))return-1;e.skip(1);let n=Z.parseInt(e);if(n===-1||!e.more())return-1;let s;if(!e.lookingAt(","))s=n;else{if(e.skip(1),!e.more())return-1;if(e.lookingAt("}"))s=-1;else if((s=Z.parseInt(e))===-1)return-1}if(!e.more()||!e.lookingAt("}"))return-1;if(e.skip(1),n<0||n>1e3||s===-2||s>1e3||s>=0&&n>s)throw new me(Z.ERR_INVALID_REPEAT_SIZE,e.from(t));return n<<16|s&$.MAX_BMP}static isValidCaptureName(e){if(e.length===0)return!1;for(let t=0;t<e.length;t++){let n=e.codePointAt(t);if(n!==M.CODES._&&!J.isalnum(n))return!1}return!0}static parseInt(e){let t=e.pos();for(;e.more()&&e.peek()>=M.CODES[0]&&e.peek()<=M.CODES[9];)e.skip(1);let n=e.from(t);return n.length===0||n.length>1&&n.codePointAt(0)===M.CODES[0]?-1:n.length>8?-2:parseInt(n,10)}static isCharClass(e){return e.op===I.Op.LITERAL&&e.runes.length===1||e.op===I.Op.CHAR_CLASS||e.op===I.Op.ANY_CHAR_NOT_NL||e.op===I.Op.ANY_CHAR}static matchRune(e,t){switch(e.op){case I.Op.LITERAL:return e.runes.length===1&&e.runes[0]===t;case I.Op.CHAR_CLASS:for(let n=0;n<e.runes.length;n+=2)if(e.runes[n]<=t&&t<=e.runes[n+1])return!0;return!1;case I.Op.ANY_CHAR_NOT_NL:return t!==M.CODES[`
`];case I.Op.ANY_CHAR:return!0}return!1}static mergeCharClass(e,t){switch(e.op){case I.Op.ANY_CHAR:break;case I.Op.ANY_CHAR_NOT_NL:Z.matchRune(t,M.CODES[`
`])&&(e.op=I.Op.ANY_CHAR);break;case I.Op.CHAR_CLASS:{let n=new ns(Array.isArray(e.runes)?e.runes:Array.from(e.runes));t.op===I.Op.LITERAL?n.appendLiteral(t.runes[0],t.flags):n.appendClass(t.runes),e.runes=n.toGrowableArray();break}case I.Op.LITERAL:if(t.runes[0]===e.runes[0]&&t.flags===e.flags)break;e.op=I.Op.CHAR_CLASS,e.runes=new ns().appendLiteral(e.runes[0],e.flags).appendLiteral(t.runes[0],t.flags).toGrowableArray()}}static parseEscape(e){let t=e.pos();if(e.skip(1),!e.more())throw new me(Z.ERR_TRAILING_BACKSLASH);let n=e.pop();e:switch(n){case M.CODES[1]:case M.CODES[2]:case M.CODES[3]:case M.CODES[4]:case M.CODES[5]:case M.CODES[6]:case M.CODES[7]:if(!e.more()||e.peek()<M.CODES[0]||e.peek()>M.CODES[7])break;case M.CODES[0]:{let s=n-M.CODES[0];for(let i=1;i<3&&!(!e.more()||e.peek()<M.CODES[0]||e.peek()>M.CODES[7]);i++)s=s*8+e.peek()-M.CODES[0],e.skip(1);return s}case M.CODES.x:{if(!e.more())break;if(n=e.pop(),n===M.CODES["{"]){let a=0,o=0;for(;;){if(!e.more())break e;if(n=e.pop(),n===M.CODES["}"])break;let c=J.unhex(n);if(c<0||(o=o*16+c,o>$.MAX_RUNE))break e;a++}if(a===0)break e;return o}let s=J.unhex(n);if(!e.more())break;n=e.pop();let i=J.unhex(n);if(s<0||i<0)break;return s*16+i}case M.CODES.a:return M.CODES["\x07"];case M.CODES.f:return M.CODES["\f"];case M.CODES.n:return M.CODES[`
`];case M.CODES.r:return M.CODES["\r"];case M.CODES.t:return M.CODES["	"];case M.CODES.v:return M.CODES["\v"];default:if(n<=$.MAX_ASCII&&!J.isalnum(n))return n}throw new me(Z.ERR_INVALID_ESCAPE,e.from(t))}static parseClassChar(e,t){if(!e.more())throw new me(Z.ERR_MISSING_BRACKET,e.from(t));return e.lookingAt("\\")?Z.parseEscape(e):e.pop()}static hasCapture(e){if(e===null)return!1;if(e.op===I.Op.CAPTURE)return!0;if(e.subs){for(let t of e.subs)if(Z.hasCapture(t))return!0}return!1}constructor(e,t=0){this.wholeRegexp=e,this.flags=t,this.numCap=0,this.namedGroups=Object.create(null),this.stack=[],this.free=null,this.numRegexp=0,this.numRunes=0,this.repeats=0,this.height=null,this.size=null,this.nlb=0}newRegexp(e){let t=this.free;return t!==null&&t.subs!==null&&t.subs.length>0?(this.free=t.subs[0],t.reinit(),t.op=e):(t=new I(e),this.numRegexp+=1),t}reuse(e){this.height!==null&&this.height.has(e)&&this.height.delete(e),e.subs!==null&&e.subs.length>0&&(e.subs[0]=this.free),this.free=e}checkLimits(e){if(this.numRunes>Z.MAX_RUNES)throw new me(Z.ERR_LARGE);this.checkSize(e),this.checkHeight(e)}checkSize(e){if(this.size===null){if(this.repeats===0&&(this.repeats=1),e.op===I.Op.REPEAT){let t=e.max;t===-1&&(t=e.min),t<=0&&(t=1),t>Math.floor(Z.MAX_SIZE/this.repeats)?this.repeats=Z.MAX_SIZE:this.repeats*=t}if(this.numRegexp<Math.floor(Z.MAX_SIZE/this.repeats))return;this.size=new Map;for(let t of this.stack)this.checkSize(t)}if(this.calcSize(e,!0)>Z.MAX_SIZE)throw new me(Z.ERR_LARGE)}calcSize(e,t=!1){if(!t&&this.size!==null&&this.size.has(e))return this.size.get(e);let n=0;switch(e.op){case I.Op.LITERAL:n=e.runes.length;break;case I.Op.PLB:case I.Op.NLB:case I.Op.CAPTURE:case I.Op.STAR:n=2+this.calcSize(e.subs[0]);break;case I.Op.PLUS:case I.Op.QUEST:n=1+this.calcSize(e.subs[0]);break;case I.Op.CONCAT:for(let s of e.subs)n=n+this.calcSize(s);break;case I.Op.ALTERNATE:for(let s of e.subs)n=n+this.calcSize(s);e.subs.length>1&&(n=n+e.subs.length-1);break;case I.Op.REPEAT:{let s=this.calcSize(e.subs[0]);if(e.max===-1){e.min===0?n=2+s:n=1+e.min*s;break}n=e.max*s+(e.max-e.min);break}}return n=Math.max(1,n),this.size===null&&(this.size=new Map),this.size.set(e,n),n}checkHeight(e){if(!(this.numRegexp<Z.MAX_HEIGHT)){if(this.height===null){this.height=new Map;for(let t of this.stack)this.checkHeight(t)}if(this.calcHeight(e,!0)>Z.MAX_HEIGHT)throw new me(Z.ERR_NESTING_DEPTH)}}calcHeight(e,t=!1){if(!t&&this.height!==null&&this.height.has(e))return this.height.get(e);let n=1;for(let s of e.subs){let i=this.calcHeight(s);n<1+i&&(n=1+i)}return this.height===null&&(this.height=new Map),this.height.set(e,n),n}pop(){return this.stack.pop()}popToPseudo(){let e=this.stack.length,t=e;for(;t>0&&!I.isPseudoOp(this.stack[t-1].op);)t--;return this.stack.splice(t,e-t)}push(e){if(this.numRunes+=e.runes.length,e.op===I.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]===e.runes[1]){if(this.maybeConcat(e.runes[0],this.flags&~V.FOLD_CASE))return null;e.op=I.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags&~V.FOLD_CASE}else if(e.op===I.Op.CHAR_CLASS&&e.runes.length===4&&e.runes[0]===e.runes[1]&&e.runes[2]===e.runes[3]&&$.simpleFold(e.runes[0])===e.runes[2]&&$.simpleFold(e.runes[2])===e.runes[0]||e.op===I.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]+1===e.runes[1]&&$.simpleFold(e.runes[0])===e.runes[1]&&$.simpleFold(e.runes[1])===e.runes[0]){if(this.maybeConcat(e.runes[0],this.flags|V.FOLD_CASE))return null;e.op=I.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags|V.FOLD_CASE}else this.maybeConcat(-1,0);return this.stack.push(e),this.checkLimits(e),e}maybeConcat(e,t){let n=this.stack.length;if(n<2)return!1;let s=this.stack[n-1],i=this.stack[n-2];if(s.op!==I.Op.LITERAL||i.op!==I.Op.LITERAL||(s.flags&V.FOLD_CASE)!==(i.flags&V.FOLD_CASE))return!1;Array.isArray(i.runes)||(i.runes=Array.from(i.runes));for(let a=0;a<s.runes.length;a++)i.runes.push(s.runes[a]);return e>=0?(s.runes=[e],s.flags=t,!0):(this.pop(),this.reuse(s),!1)}newLiteral(e,t){let n=this.newRegexp(I.Op.LITERAL);return n.flags=t,(t&V.FOLD_CASE)!==0&&(e=Z.minFoldRune(e)),n.runes=[e],n}literal(e){this.push(this.newLiteral(e,this.flags))}op(e){let t=this.newRegexp(e);return t.flags=this.flags,this.push(t)}repeat(e,t,n,s,i,a){let o=this.flags;if((o&V.PERL_X)!==0&&(i.more()&&i.lookingAt("?")&&(i.skip(1),o^=V.NON_GREEDY),a!==-1))throw new me(Z.ERR_INVALID_REPEAT_OP,i.from(a));let c=this.stack.length;if(c===0)throw new me(Z.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let l=this.stack[c-1];if(I.isPseudoOp(l.op))throw new me(Z.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let B=this.newRegexp(e);if(B.min=t,B.max=n,B.flags=o,B.subs=[l],this.stack[c-1]=B,this.checkLimits(B),e===I.Op.REPEAT&&(t>=2||n>=2)&&!this.repeatIsValid(B,1e3))throw new me(Z.ERR_INVALID_REPEAT_SIZE,i.from(s))}repeatIsValid(e,t){if(e.op===I.Op.REPEAT){let n=e.max;if(n===0)return!0;if(n<0&&(n=e.min),n>t)return!1;n>0&&(t=Math.trunc(t/n))}for(let n of e.subs)if(!this.repeatIsValid(n,t))return!1;return!0}concat(){this.maybeConcat(-1,0);let e=this.popToPseudo();return e.length===0?this.push(this.newRegexp(I.Op.EMPTY_MATCH)):this.push(this.collapse(e,I.Op.CONCAT))}alternate(){let e=this.popToPseudo();return e.length>0&&this.cleanAlt(e[e.length-1]),e.length===0?this.push(this.newRegexp(I.Op.NO_MATCH)):this.push(this.collapse(e,I.Op.ALTERNATE))}cleanAlt(e){e.op===I.Op.CHAR_CLASS&&(e.runes=new ns(Array.from(e.runes)).cleanClass().toArray(),e.runes.length===2&&e.runes[0]===0&&e.runes[1]===$.MAX_RUNE?(e.runes=new Int32Array(0),e.op=I.Op.ANY_CHAR):e.runes.length===4&&e.runes[0]===0&&e.runes[1]===M.CODES[`
`]-1&&e.runes[2]===M.CODES[`
`]+1&&e.runes[3]===$.MAX_RUNE&&(e.runes=new Int32Array(0),e.op=I.Op.ANY_CHAR_NOT_NL))}collapse(e,t){if(e.length===1)return e[0];let n=0;for(let o of e)n+=o.op===t?o.subs.length:1;let s=new Array(n).fill(null),i=0;for(let o of e)if(o.op===t){for(let c=0;c<o.subs.length;c++)s[i++]=o.subs[c];this.reuse(o)}else s[i++]=o;let a=this.newRegexp(t);if(a.subs=s,t===I.Op.ALTERNATE&&(a.subs=this.factor(a.subs),a.subs.length===1)){let o=a;a=a.subs[0],this.reuse(o)}return a}factor(e){if(e.length<2)return e;let t=0,n=e.length,s=0,i=null,a=0,o=0,c=0;for(let B=0;B<=n;B++){let f=null,g=0,_=0;if(B<n){let p=e[t+B];if(p.op===I.Op.CONCAT&&p.subs.length>0&&(p=p.subs[0]),p.op===I.Op.LITERAL&&(f=p.runes,g=p.runes.length,_=p.flags&V.FOLD_CASE),_===o){let A=0;for(;A<a&&A<g&&i[A]===f[A];)A++;if(A>0){a=A;continue}}}if(B!==c)if(B===c+1)e[s++]=e[t+c];else{let p=this.newRegexp(I.Op.LITERAL);p.flags=o,p.runes=i.slice(0,a);for(let H=c;H<B;H++)e[t+H]=this.removeLeadingString(e[t+H],a),this.checkLimits(e[t+H]);let A=this.collapse(e.slice(t+c,t+B),I.Op.ALTERNATE),R=this.newRegexp(I.Op.CONCAT);R.subs=[p,A],e[s++]=R}c=B,i=f,a=g,o=_}n=s,t=0,c=0,s=0;let l=null;for(let B=0;B<=n;B++){let f=null;if(!(B<n&&(f=Z.leadingRegexp(e[t+B]),l!==null&&l.equals(f)&&(Z.isCharClass(l)||l.op===I.Op.REPEAT&&l.min===l.max&&Z.isCharClass(l.subs[0]))))){if(B!==c)if(B===c+1)e[s++]=e[t+c];else{let g=l;for(let A=c;A<B;A++){let R=A!==c;e[t+A]=this.removeLeadingRegexp(e[t+A],R),this.checkLimits(e[t+A])}let _=this.collapse(e.slice(t+c,t+B),I.Op.ALTERNATE),p=this.newRegexp(I.Op.CONCAT);p.subs=[g,_],e[s++]=p}c=B,l=f}}n=s,t=0,c=0,s=0;for(let B=0;B<=n;B++)if(!(B<n&&Z.isCharClass(e[t+B]))){if(B!==c)if(B===c+1)e[s++]=e[t+c];else{let f=c;for(let _=c+1;_<B;_++){let p=e[t+f],A=e[t+_];(p.op<A.op||p.op===A.op&&(p.runes!==null?p.runes.length:0)<(A.runes!==null?A.runes.length:0))&&(f=_)}let g=e[t+c];e[t+c]=e[t+f],e[t+f]=g;for(let _=c+1;_<B;_++)Z.mergeCharClass(e[t+c],e[t+_]),this.reuse(e[t+_]);this.cleanAlt(e[t+c]),e[s++]=e[t+c]}B<n&&(e[s++]=e[t+B]),c=B+1}n=s,t=0,c=0,s=0;for(let B=0;B<n;++B)B+1<n&&e[t+B].op===I.Op.EMPTY_MATCH&&e[t+B+1].op===I.Op.EMPTY_MATCH||(e[s++]=e[t+B]);return n=s,t=0,e.slice(t,n)}removeLeadingString(e,t){if(e.op===I.Op.CONCAT&&e.subs.length>0){let n=this.removeLeadingString(e.subs[0],t);if(e.subs[0]=n,n.op===I.Op.EMPTY_MATCH)switch(this.reuse(n),e.subs.length){case 0:case 1:e.op=I.Op.EMPTY_MATCH,e.subs=I.emptySubs();break;case 2:{let s=e;e=e.subs[1],this.reuse(s);break}default:e.subs=e.subs.slice(1,e.subs.length)}return e}return e.op===I.Op.LITERAL&&(e.runes=e.runes.slice(t,e.runes.length),e.runes.length===0&&(e.op=I.Op.EMPTY_MATCH)),e}removeLeadingRegexp(e,t){if(e.op===I.Op.CONCAT&&e.subs.length>0){switch(t&&this.reuse(e.subs[0]),e.subs=e.subs.slice(1,e.subs.length),e.subs.length){case 0:e.op=I.Op.EMPTY_MATCH,e.subs=I.emptySubs();break;case 1:{let n=e;e=e.subs[0],this.reuse(n);break}}return e}return t&&this.reuse(e),this.newRegexp(I.Op.EMPTY_MATCH)}parseInternal(){if((this.flags&V.LITERAL)!==0)return Z.literalRegexp(this.wholeRegexp,this.flags);let e=-1,t=-1,n=-1,s=new Fb(this.wholeRegexp);for(;s.more();){let i=-1;e:switch(s.peek()){case M.CODES["("]:if((this.flags&V.LOOKBEHIND)!==0){if(s.lookingAt("(?<=")){this.parsePosLookBehind(),s.skip(4);break}if(s.lookingAt("(?<!")){this.parseNegLookBehind(),s.skip(4);break}}if((this.flags&V.PERL_X)!==0&&s.lookingAt("(?")){this.parsePerlFlags(s);break}this.op(I.Op.LEFT_PAREN).cap=++this.numCap,s.skip(1);break;case M.CODES["|"]:this.parseVerticalBar(),s.skip(1);break;case M.CODES[")"]:this.parseRightParen(),s.skip(1);break;case M.CODES["^"]:(this.flags&V.ONE_LINE)!==0?this.op(I.Op.BEGIN_TEXT):this.op(I.Op.BEGIN_LINE),s.skip(1);break;case M.CODES.$:(this.flags&V.ONE_LINE)!==0?this.op(I.Op.END_TEXT).flags|=V.WAS_DOLLAR:this.op(I.Op.END_LINE),s.skip(1);break;case M.CODES["."]:(this.flags&V.DOT_NL)!==0?this.op(I.Op.ANY_CHAR):this.op(I.Op.ANY_CHAR_NOT_NL),s.skip(1);break;case M.CODES["["]:this.parseClass(s);break;case M.CODES["*"]:case M.CODES["+"]:case M.CODES["?"]:{i=s.pos();let a=null;switch(s.pop()){case M.CODES["*"]:a=I.Op.STAR;break;case M.CODES["+"]:a=I.Op.PLUS;break;case M.CODES["?"]:a=I.Op.QUEST}this.repeat(a,t,n,i,s,e);break}case M.CODES["{"]:{let a=s.pos(),o=Z.parseRepeat(s);if(o<0){s.rewindTo(a),this.literal(s.pop());break}i=a,t=o>>16,n=(o&$.MAX_BMP)<<16>>16,this.repeat(I.Op.REPEAT,t,n,i,s,e);break}case M.CODES["\\"]:{let a=s.pos();if(s.skip(1),(this.flags&V.PERL_X)!==0&&s.more())switch(s.pop()){case M.CODES.A:this.op(I.Op.BEGIN_TEXT);break e;case M.CODES.b:this.op(I.Op.WORD_BOUNDARY);break e;case M.CODES.B:this.op(I.Op.NO_WORD_BOUNDARY);break e;case M.CODES.C:throw new me(Z.ERR_INVALID_ESCAPE,"\\C");case M.CODES.Q:{let l=s.rest(),B=l.indexOf("\\E");B>=0?(l=l.substring(0,B),s.skipString(l),s.skipString("\\E")):s.skipString(l);let f=0;for(;f<l.length;){let g=l.codePointAt(f);this.literal(g),f+=J.charCount(g)}break e}case M.CODES.z:this.op(I.Op.END_TEXT);break e;default:s.rewindTo(a)}else s.rewindTo(a);let o=this.newRegexp(I.Op.CHAR_CLASS);if(o.flags=this.flags,s.lookingAt("\\p")||s.lookingAt("\\P")){let l=new ns;if(this.parseUnicodeClass(s,l)){o.runes=l.toArray(),this.push(o);break e}}let c=new ns;if(this.parsePerlClassEscape(s,c)){o.runes=c.toArray(),this.push(o);break e}s.rewindTo(a),this.reuse(o),this.literal(Z.parseEscape(s));break}default:this.literal(s.pop())}e=i}if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length!==1)throw new me(Z.ERR_MISSING_PAREN,this.wholeRegexp);return this.stack[0].namedGroups=this.namedGroups,this.stack[0]}parsePerlFlags(e){let t=e.pos(),n=e.rest();if(n.startsWith("(?P<")||n.startsWith("(?<")){let o=n.charAt(2)==="P"?4:3,c=n.indexOf(">");if(c<0)throw new me(Z.ERR_INVALID_NAMED_CAPTURE,n);let l=n.substring(o,c);if(e.skipString(l),e.skip(o+1),!Z.isValidCaptureName(l))throw new me(Z.ERR_INVALID_NAMED_CAPTURE,n.substring(0,c+1));let B=this.op(I.Op.LEFT_PAREN);if(B.cap=++this.numCap,this.namedGroups[l])throw new me(Z.ERR_DUPLICATE_NAMED_CAPTURE,l);this.namedGroups[l]=this.numCap,B.name=l;return}e.skip(2);let s=this.flags,i=1,a=!1;e:for(;e.more();){let o=e.pop();switch(o){case M.CODES.i:s|=V.FOLD_CASE,a=!0;break;case M.CODES.m:s&=~V.ONE_LINE,a=!0;break;case M.CODES.s:s|=V.DOT_NL,a=!0;break;case M.CODES.U:s|=V.NON_GREEDY,a=!0;break;case M.CODES["-"]:if(i<0)break e;i=-1,s=~s,a=!1;break;case M.CODES[":"]:case M.CODES[")"]:if(i<0){if(!a)break e;s=~s}o===M.CODES[":"]&&this.op(I.Op.LEFT_PAREN),this.flags=s;return;default:break e}}throw new me(Z.ERR_INVALID_PERL_OP,e.from(t))}parsePosLookBehind(){let e=this.newRegexp(I.Op.LEFT_PAREN);return e.flags=this.flags,e.lb=++this.nlb,this.push(e)}parseNegLookBehind(){let e=this.newRegexp(I.Op.LEFT_PAREN);return e.flags=this.flags,e.lb=-++this.nlb,this.push(e)}parseVerticalBar(){this.concat(),this.swapVerticalBar()||this.op(I.Op.VERTICAL_BAR)}swapVerticalBar(){let e=this.stack.length;if(e>=3&&this.stack[e-2].op===I.Op.VERTICAL_BAR&&Z.isCharClass(this.stack[e-1])&&Z.isCharClass(this.stack[e-3])){let t=this.stack[e-1],n=this.stack[e-3];if(t.op>n.op){let s=n;n=t,t=s,this.stack[e-3]=n}return Z.mergeCharClass(n,t),this.reuse(t),this.pop(),!0}if(e>=2){let t=this.stack[e-1],n=this.stack[e-2];if(n.op===I.Op.VERTICAL_BAR)return e>=3&&this.cleanAlt(this.stack[e-3]),this.stack[e-2]=t,this.stack[e-1]=n,!0}return!1}parseRightParen(){if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length<2)throw new me(Z.ERR_UNEXPECTED_PAREN,this.wholeRegexp);let e=this.pop(),t=this.pop();if(t.op!==I.Op.LEFT_PAREN)throw new me(Z.ERR_UNEXPECTED_PAREN,this.wholeRegexp);if(this.flags=t.flags,t.lb!==0){if(Z.hasCapture(e))throw new me(Z.ERR_INVALID_CAPTURE_IN_LOOKBEHIND,this.wholeRegexp);t.lb>0?t.op=I.Op.PLB:t.op=I.Op.NLB,t.subs=[e],this.push(t);return}t.cap===0?this.push(e):(t.op=I.Op.CAPTURE,t.subs=[e],this.push(t))}parsePerlClassEscape(e,t){let n=e.pos();if((this.flags&V.PERL_X)===0||!e.more()||e.pop()!==M.CODES["\\"]||!e.more())return!1;e.pop();let s=e.from(n),i=m_.has(s)?m_.get(s):null;return i===null?!1:(t.appendGroup(i,(this.flags&V.FOLD_CASE)!==0),!0)}parseNamedClass(e,t){let n=e.rest(),s=n.indexOf(":]");if(s<0)return!1;let i=n.substring(0,s+2);e.skipString(i);let a=O_.has(i)?O_.get(i):null;if(a===null)throw new me(Z.ERR_INVALID_CHAR_RANGE,i);return t.appendGroup(a,(this.flags&V.FOLD_CASE)!==0),!0}parseUnicodeClass(e,t){let n=e.pos();if((this.flags&V.UNICODE_GROUPS)===0||!e.lookingAt("\\p")&&!e.lookingAt("\\P"))return!1;e.skip(1);let s=1,i=e.pop();if(i===M.CODES.P&&(s=-1),!e.more())throw e.rewindTo(n),new me(Z.ERR_INVALID_CHAR_RANGE,e.rest());i=e.pop();let a;if(i!==M.CODES["{"])a=J.runeToString(i);else{let B=e.rest(),f=B.indexOf("}");if(f<0)throw e.rewindTo(n),new me(Z.ERR_INVALID_CHAR_RANGE,e.rest());a=B.substring(0,f),e.skipString(a),e.skip(1)}a.length!==0&&a.codePointAt(0)===M.CODES["^"]&&(s=0-s,a=a.substring(1));let o=Z.unicodeTable(a);if(o===null)throw new me(Z.ERR_INVALID_CHAR_RANGE,e.from(n));o.sign<0&&(s=0-s);let c=o.tab,l=o.fold;if((this.flags&V.FOLD_CASE)===0||l===null)t.appendTableWithSign(c,s);else{let B=new ns().appendTable(c).appendTable(l).cleanClass().toArray();t.appendClassWithSign(Array.from(B),s)}return!0}parseClass(e){let t=e.pos();e.skip(1);let n=this.newRegexp(I.Op.CHAR_CLASS);n.flags=this.flags;let s=new ns,i=1;e.more()&&e.lookingAt("^")&&(i=-1,e.skip(1),(this.flags&V.CLASS_NL)===0&&s.appendRange(M.CODES[`
`],M.CODES[`
`]));let a=!0;for(;!e.more()||e.peek()!==M.CODES["]"]||a;){if(e.more()&&e.lookingAt("-")&&(this.flags&V.PERL_X)===0&&!a){let B=e.rest();if(B==="-"||!B.startsWith("-]"))throw e.rewindTo(t),new me(Z.ERR_INVALID_CHAR_RANGE,e.rest())}a=!1;let o=e.pos();if(e.lookingAt("[:")){if(this.parseNamedClass(e,s))continue;e.rewindTo(o)}if(this.parseUnicodeClass(e,s)||this.parsePerlClassEscape(e,s))continue;e.rewindTo(o);let c=Z.parseClassChar(e,t),l=c;if(e.more()&&e.lookingAt("-")){if(e.skip(1),e.more()&&e.lookingAt("]"))e.skip(-1);else if(l=Z.parseClassChar(e,t),l<c)throw new me(Z.ERR_INVALID_CHAR_RANGE,e.from(o))}(this.flags&V.FOLD_CASE)===0?s.appendRange(c,l):s.appendFoldedRange(c,l)}e.skip(1),s.cleanClass(),i<0&&s.negateClass(),n.runes=s.toArray(),this.push(n)}},Lb=class ss{static initTest(e){let t=ss.compile(e),n=new ss(t.expr,t.prog,t.numSubexp,t.longest);return n.cond=t.cond,n.prefix=t.prefix,n.prefixUTF8=t.prefixUTF8,n.prefixComplete=t.prefixComplete,n.prefixRune=t.prefixRune,n.prefilter=t.prefilter,n.namedGroups=t.namedGroups,n}static compile(e){return ss.compileImpl(e,V.PERL,!1)}static compilePOSIX(e){return ss.compileImpl(e,V.POSIX,!0)}static compileImpl(e,t,n){let s=Ya.parse(e,t),i=s.maxCap(),a=s.namedGroups;s=Q_.simplify(s);let o=Nb.build(s),c=W_.compileRegexp(s),l=new ss(e,c,i,n);l.prefilter=o.type===le.Type.NONE?null:o;let[B,f]=c.prefix();return l.prefixComplete=B,l.prefix=f,l.prefixUTF8=J.stringToUtf8ByteArray(l.prefix),l.prefix.length>0&&(l.prefixRune=l.prefix.codePointAt(0)),l.namedGroups=a,l}static match(e,t){return ss.compile(e).match(t)}constructor(e,t,n=0,s=0){this.expr=e,this.prog=t,this.numSubexp=n,this.longest=s,this.cond=t.startCond(),this.prefix=null,this.prefixUTF8=null,this.prefixComplete=!1,this.prefixRune=0,this.namedGroups=Object.create(null),this.machinePool=[],this.lazyDFA=null,this.onepass=h_.compile(this.prog),this.prefilter=null}get dfa(){return this.lazyDFA===null&&(this.lazyDFA=new Zh(this.prog)),this.lazyDFA}matchPrefixComplete(e,t,n,s){if((n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&t!==0)return null;let i=-1,a=-1,o=e.prefixLength(this);if(n===V.UNANCHORED){let c=e.index(this,t);if(c<0)return null;i=t+c,a=i+o}else if(n===V.ANCHOR_BOTH){if(e.endPos()!==o||e.index(this,0)!==0)return null;i=0,a=o}else if(n===V.ANCHOR_START){if(e.index(this,0)!==0)return null;i=0,a=o}if(i<0)return null;if(s>0){let c=new Int32Array(s).fill(-1);return c[0]=i,c[1]=a,Array.from(c)}return[]}createLookbehindState(){return this.prog.numLb>0?new yb(this.prog):null}executeEngine(e,t,n,s,i=null){if(this.prefixComplete&&(s===0||this.numSubexp===0))return this.matchPrefixComplete(e,t,n,s);if(this.prefilter!==null&&n===V.UNANCHORED&&!this.prefilter.eval(e,t))return null;if(this.onepass!==null)return h_.execute(this,e,t,n,s);if(s>0)return this.prog.numLb===0&&e.endPos()<=pc.maxBitStateLen(this.prog)?pc.execute(this,e,t,n,s):this.doExecuteNFA(e,t,n,s,i);if(this.prog.numLb===0){let a=this.dfa.match(e,t,n);if(a!==null)return a?[]:null;if(e.endPos()<=pc.maxBitStateLen(this.prog))return pc.execute(this,e,t,n,s)}return this.doExecuteNFA(e,t,n,s,i)}numberOfCapturingGroups(){return this.numSubexp}numberOfInstructions(){return this.prog.numInst()}get(){return this.machinePool.length>0?this.machinePool.pop():null}reset(){this.machinePool.length=0}put(e){this.machinePool.push(e)}toString(){return this.expr}doExecuteNFA(e,t,n,s,i=null){let a=this.get();a||(a=j_.fromRE2(this)),a.init(s);let o=a.match(e,t,n,i)?a.submatches():null;return this.put(a),o}match(e){return this.executeEngine(Ie.fromUTF16(e),0,V.UNANCHORED,0)!==null}matchWithGroup(e,t,n,s,i,a=null){return e instanceof os||(J.isByteArray(e)?e=as.utf8(e):e=as.utf16(e)),this.matchMachineInput(e,t,n,s,i,a)}matchMachineInput(e,t,n,s,i,a=null){if(t>n)return[!1,null];let o=e.isUTF16Encoding()?Ie.fromUTF16(e.asCharSequence(),0,n):Ie.fromUTF8(e.asBytes(),0,n),c=this.executeEngine(o,t,s,2*i,a);return c===null?[!1,null]:[!0,c]}matchUTF8(e){return this.executeEngine(Ie.fromUTF8(e),0,V.UNANCHORED,0)!==null}replaceAll(e,t){return this.replaceAllFunc(e,()=>t,2*e.length+1)}replaceFirst(e,t){return this.replaceAllFunc(e,()=>t,1)}replaceAllFunc(e,t,n){let s=0,i=0,a="",o=Ie.fromUTF16(e),c=this.createLookbehindState(),l=0;for(;i<=e.length;){let B=this.executeEngine(o,i,V.UNANCHORED,2,c);if(B===null||B.length===0)break;a+=e.substring(s,B[0]),(B[1]>s||B[0]===0)&&(a+=t(e.substring(B[0],B[1])),l++),s=B[1];let f=o.step(i)&7;if(i+f>B[1]?i+=f:i+1>B[1]?i++:i=B[1],l>=n)break}return a+=e.substring(s),a}pad(e){if(e===null)return null;let t=(1+this.numSubexp)*2;if(e.length<t){let n=new Array(t).fill(-1);for(let s=0;s<e.length;s++)n[s]=e[s];e=n}return e}allMatches(e,t,n=s=>s){let s=[],i=e.endPos();t<0&&(t=i+1);let a=0,o=0,c=-1,l=this.createLookbehindState();for(;o<t&&a<=i;){let B=this.executeEngine(e,a,V.UNANCHORED,this.prog.numCap,l);if(B===null||B.length===0)break;let f=!0;if(B[1]===a){B[0]===c&&(f=!1);let g=e.step(a);g<0?a=i+1:a+=g&7}else a=B[1];c=B[1],f&&(s.push(n(this.pad(B))),o++)}return s}findUTF8(e){let t=this.executeEngine(Ie.fromUTF8(e),0,V.UNANCHORED,2);return t===null?null:e.slice(t[0],t[1])}findUTF8Index(e){let t=this.executeEngine(Ie.fromUTF8(e),0,V.UNANCHORED,2);return t===null?null:t.slice(0,2)}find(e){let t=this.executeEngine(Ie.fromUTF16(e),0,V.UNANCHORED,2);return t===null?"":e.substring(t[0],t[1])}findIndex(e){return this.executeEngine(Ie.fromUTF16(e),0,V.UNANCHORED,2)}findUTF8Submatch(e){let t=this.executeEngine(Ie.fromUTF8(e),0,V.UNANCHORED,this.prog.numCap);if(t===null)return null;let n=new Array(1+this.numSubexp).fill(null);for(let s=0;s<n.length;s++)2*s<t.length&&t[2*s]>=0&&(n[s]=e.slice(t[2*s],t[2*s+1]));return n}findUTF8SubmatchIndex(e){return this.pad(this.executeEngine(Ie.fromUTF8(e),0,V.UNANCHORED,this.prog.numCap))}findSubmatch(e){let t=this.executeEngine(Ie.fromUTF16(e),0,V.UNANCHORED,this.prog.numCap);if(t===null)return null;let n=new Array(1+this.numSubexp).fill(null);for(let s=0;s<n.length;s++)2*s<t.length&&t[2*s]>=0&&(n[s]=e.substring(t[2*s],t[2*s+1]));return n}findSubmatchIndex(e){return this.pad(this.executeEngine(Ie.fromUTF16(e),0,V.UNANCHORED,this.prog.numCap))}findAllUTF8(e,t){let n=this.allMatches(Ie.fromUTF8(e),t,s=>e.slice(s[0],s[1]));return n.length===0?null:n}findAllUTF8Index(e,t){let n=this.allMatches(Ie.fromUTF8(e),t,s=>s.slice(0,2));return n.length===0?null:n}findAll(e,t){let n=this.allMatches(Ie.fromUTF16(e),t,s=>e.substring(s[0],s[1]));return n.length===0?null:n}findAllIndex(e,t){let n=this.allMatches(Ie.fromUTF16(e),t,s=>s.slice(0,2));return n.length===0?null:n}findAllUTF8Submatch(e,t){let n=this.allMatches(Ie.fromUTF8(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let a=0;a<i.length;a++)s[2*a]>=0&&(i[a]=e.slice(s[2*a],s[2*a+1]));return i});return n.length===0?null:n}findAllUTF8SubmatchIndex(e,t){let n=this.allMatches(Ie.fromUTF8(e),t);return n.length===0?null:n}findAllSubmatch(e,t){let n=this.allMatches(Ie.fromUTF16(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let a=0;a<i.length;a++)s[2*a]>=0&&(i[a]=e.substring(s[2*a],s[2*a+1]));return i});return n.length===0?null:n}findAllSubmatchIndex(e,t){let n=this.allMatches(Ie.fromUTF16(e),t);return n.length===0?null:n}},FN=class is{static UNANCHORED=V.UNANCHORED;static ANCHOR_START=V.ANCHOR_START;static ANCHOR_BOTH=V.ANCHOR_BOTH;constructor(e=is.UNANCHORED,t=0,n=8388608){if(![is.UNANCHORED,is.ANCHOR_START,is.ANCHOR_BOTH].includes(e))throw new M_("The anchor should be RE2Set.UNANCHORED, RE2Set.ANCHOR_START or RE2Set.ANCHOR_BOTH");J.checkFlags(t),this.anchor=e,this.jsFlags=t,this.maxMem=n;let s=V.PERL;(t&it.DISABLE_UNICODE_GROUPS)!==0&&(s&=~V.UNICODE_GROUPS),(t&it.LOOKBEHINDS)!==0&&(s|=V.LOOKBEHIND),this.re2Flags=s,this.regexps=[],this.prog=null,this.dfa=null,this.dummyRe2=null}add(e){if(this.prog)throw new Xa("Cannot add patterns after compile");J.checkPattern(e);let t=e;(this.jsFlags&it.CASE_INSENSITIVE)!==0&&(t=`(?i)${t}`),(this.jsFlags&it.DOTALL)!==0&&(t=`(?s)${t}`),(this.jsFlags&it.MULTILINE)!==0&&(t=`(?m)${t}`);let n=Ya.parse(t,this.re2Flags);return this.regexps.push(Q_.simplify(n)),this.regexps.length-1}compile(){if(this.prog)return;let e=W_.compileSet(this.regexps);if(e.numInst()>Ya.MAX_SIZE)throw new Xa(`${Ya.ERR_LARGE}: the set compiles to ${e.numInst()} instructions, more than ${Ya.MAX_SIZE}`);this.prog=e,this.dfa=new Zh(this.prog,this.maxMem),this.dummyRe2={prog:this.prog,cond:this.prog.startCond(),prefix:"",prefixRune:0,longest:!1}}match(e){this.prog||this.compile();let t=J.isByteArray(e)?Ie.fromUTF8(e):Ie.fromUTF16(e),n=V.UNANCHORED;this.anchor===is.ANCHOR_START?n=V.ANCHOR_START:this.anchor===is.ANCHOR_BOTH&&(n=V.ANCHOR_BOTH);let s=this.dfa.matchSet(t,0,n);if(s!==null)return s;let i=j_.fromRE2(this.dummyRe2);return i.init(0),i.matchSet(t,0,n)}},$_=[[9,13],[32,32],[160,160],[5760,5760],[8192,8202],[8232,8233],[8239,8239],[8287,8287],[12288,12288],[65279,65279]],kb=r=>{let e=[],t=0;for(let[n,s]of r)n>t&&e.push([t,n-1]),t=s+1;return t<=$.MAX_RUNE&&e.push([t,$.MAX_RUNE]),e},mc=r=>`\\x{${r.toString(16).toUpperCase()}}`,Y_=r=>r.map(([e,t])=>e===t?mc(e):`${mc(e)}-${mc(t)}`).join(""),x_=Y_($_),Vb=Y_(kb($_)),Mb="[^\\n\\r\\x{2028}\\x{2029}]",Gb="unsupported named backreference",F_="unsupported class set syntax of the v flag",Ub=class vn{static isHexadecimal(e){return"0"<=e&&e<="9"||"A"<=e&&e<="F"||"a"<=e&&e<="f"}static unicodeEscapeAt(e,t){if(e[t]!=="\\"||e[t+1]!=="u"||t+5>=e.length)return-1;for(let n=t+2;n<t+6;n++)if(!vn.isHexadecimal(e[n]))return-1;return parseInt(e.substring(t+2,t+6),16)}static dotAllInGroup(e,t,n){let s=n,i=!0;for(let a=t;a<e.length;a++){let o=e[a];if(o===":")return s;if(o==="-"&&i)i=!1;else if(o==="s")s=i;else if(o!=="i"&&o!=="m")break}return n}static translate(e){let t="",n=!1,s=!1,i=!1;if(Object.prototype.toString.call(e)==="[object RegExp]"&&(e.ignoreCase&&(t+="i"),e.multiline&&(t+="m"),e.dotAll&&(t+="s"),n=!0,s=e.dotAll===!0,i=e.unicodeSets===!0,e=e.source),typeof e!="string")return e;let a="",o=!1,c=e.length;c===0&&(a="(?:)",o=!0);let l=!1,B=0,f=[],g=!1,_=null,p=0;for(;p<c;){let R=e[p];if(R==="\\"){if(p+1<c)switch(R=e[p+1],R){case"\\":a+="\\\\",p+=2;continue;case"c":if(p+2<c){let j=e[p+2].charCodeAt(0);if(j>=65&&j<=90||j>=97&&j<=122){let ne=j%32;a+="\\x",a+=(ne>>4).toString(16).toUpperCase(),a+=(ne&15).toString(16).toUpperCase(),p+=3,o=!0;continue}}a+="c",p+=2,o=!0;continue;case"u":if(p+2<c)if(e[p+2]==="{"){let j=p+3,ne=!1,Be=!1;for(;j<c;){let oe=e[j];if(oe==="}"){Be=!0;break}if(!vn.isHexadecimal(oe))break;ne=!0,j++}if(Be&&ne){a+="\\x",p+=2,o=!0;continue}}else{let j=vn.unicodeEscapeAt(e,p);if(j>=0){let ne=j>=55296&&j<=56319?vn.unicodeEscapeAt(e,p+6):-1;ne>=56320&&ne<=57343?(a+=mc((j-55296<<10)+(ne-56320)+65536),p+=12):(a+="\\x{"+e.substring(p+2,p+6)+"}",p+=6),o=!0;continue}}a+="u",p+=2,o=!0;continue;case"x":{let j=!1;if(p+2<c&&e[p+2]==="{"){let ne=p+3,Be=!1,oe=!1;for(;ne<c;){let T=e[ne];if(T==="}"){oe=!0;break}if(!vn.isHexadecimal(T))break;Be=!0,ne++}oe&&Be&&(j=!0)}else p+3<c&&vn.isHexadecimal(e[p+2])&&vn.isHexadecimal(e[p+3])&&(j=!0);j?(a+="\\x",p+=2):(a+="x",p+=2,o=!0);continue}case"s":case"S":{l?(a+=R==="s"?x_:Vb,p+=2,e[p]==="-"&&!i&&(a+="\\-",p+=1)):(a+=(R==="s"?"[":"[^")+x_+"]",p+=2),o=!0;continue}case"k":if(!l&&_===null){let j=e[p+2]==="<"?e.indexOf(">",p+3):-1;_=j<0?"\\k":e.substring(p,j+1)}a+="k",p+=2,o=!0;continue;case"n":case"r":case"t":case"a":case"f":case"v":case"d":case"D":case"w":case"W":case"b":case"B":case"p":case"P":case"A":case"z":case"Q":case"E":case"0":case"1":case"2":case"3":case"4":case"5":case"6":case"7":a+="\\"+R,p+=2;continue;default:{if(R==="q"&&l&&i)throw new me(F_,e.substring(B));let j=e.codePointAt(p+1);if(j>=48&&j<=57||j>=65&&j<=90||j>=97&&j<=122){let ne=J.charCount(j);a+=e.substring(p+1,p+1+ne),p+=ne+1,o=!0}else{a+="\\";let ne=J.charCount(j);a+=e.substring(p+1,p+1+ne),p+=ne+1}continue}}}else if(R==="/"){a+="\\/",p+=1,o=!0;continue}else if(R==="."&&!l&&n&&!s){a+=Mb,p+=1,o=!0;continue}else{if(l&&i&&(R==="["||(R==="-"||R==="&")&&e[p+1]===R))throw new me(F_,e.substring(B));if(l&&R==="-"&&e[p+1]==="\\"&&(e[p+2]==="s"||e[p+2]==="S")){a+="\\-",p+=1,o=!0;continue}else if(R==="["){if(!l&&e[p+1]==="]"){a+="[^\\x00-\\x{10FFFF}]",p+=2,o=!0;continue}if(!l&&e[p+1]==="^"&&e[p+2]==="]"){a+="[\\x00-\\x{10FFFF}]",p+=3,o=!0;continue}l||(B=p),l=!0}else if(R==="]")l=!1;else if(!l&&R==="("){if(f.push(s),e[p+1]==="?"){if(e[p+2]==="<"&&p+3<c&&!"=!>)".includes(e[p+3])){g=!0,a+="(?P<",p+=3,o=!0;continue}s=vn.dotAllInGroup(e,p+2,s)}}else!l&&R===")"&&f.length>0&&(s=f.pop())}let H=e.codePointAt(p),W=J.charCount(H);a+=e.substring(p,p+W),p+=W}if(g&&_!==null)throw new me(Gb,_);let A=o?a:e;return t.length>0?`(?${t})${A}`:A}},L_=(r,e)=>{let t=r.matchArray();return t.index=r.start(0),t.input=e,t.groups=r.namedGroupsObject(),t},_c=class an{static CASE_INSENSITIVE=it.CASE_INSENSITIVE;static DOTALL=it.DOTALL;static MULTILINE=it.MULTILINE;static DISABLE_UNICODE_GROUPS=it.DISABLE_UNICODE_GROUPS;static LONGEST_MATCH=it.LONGEST_MATCH;static LOOKBEHINDS=it.LOOKBEHINDS;static quote(e){return J.quoteMeta(e)}static quoteReplacement(e,t=!1){return o_.quoteReplacement(e,t)}static translateRegExp(e){return Ub.translate(e)}static compile(e,t=0){J.checkPattern(e),J.checkFlags(t);let n=e;(t&an.CASE_INSENSITIVE)!==0&&(n=`(?i)${n}`),(t&an.DOTALL)!==0&&(n=`(?s)${n}`),(t&an.MULTILINE)!==0&&(n=`(?m)${n}`);let s=V.PERL;(t&an.DISABLE_UNICODE_GROUPS)!==0&&(s&=~V.UNICODE_GROUPS),(t&an.LOOKBEHINDS)!==0&&(s|=V.LOOKBEHIND);let i=new an(e,t);return i.re2Input=Lb.compileImpl(n,s,(t&an.LONGEST_MATCH)!==0),i}static matches(e,t){return an.compile(e).testExact(t)}static initTest(e,t,n){if(e==null)throw new Error("pattern is null");if(n==null)throw new Error("re2 is null");let s=new an(e,t);return s.re2Input=n,s}constructor(e,t){this.patternInput=e,this.flagsInput=t,this.re2Input=null}reset(){this.re2Input.reset()}flags(){return this.flagsInput}pattern(){return this.patternInput}re2(){return this.re2Input}matches(e){return this.testExact(e)}matcher(e){return J.isByteArray(e)&&(e=as.utf8(e)),new o_(this,e)}test(e){return J.isByteArray(e)?this.re2Input.matchUTF8(e):this.re2Input.match(e)}testExact(e){let t=J.isByteArray(e)?Ie.fromUTF8(e):Ie.fromUTF16(e);return this.re2Input.executeEngine(t,0,V.ANCHOR_BOTH,0)!==null}exec(e){let t=this.matcher(e);return t.find()?L_(t,e):null}split(e,t=0){let n=this.matcher(e),s=[],i=0,a=0;for(;n.find();){if(a===0&&n.end()===0){a=n.end();continue}if(t>0&&s.length===t-1)break;if(a===n.start()){if(t===0){i+=1,a=n.end();continue}}else for(;i>0;)s.push(""),i-=1;s.push(n.substring(a,n.start())),a=n.end()}if(t===0&&a!==n.inputLength()){for(;i>0;)s.push(""),i-=1;s.push(n.substring(a,n.inputLength()))}return(t!==0||s.length===0&&!(a===n.inputLength()&&a>0))&&s.push(n.substring(a,n.inputLength())),s}*matchAll(e){let t=this.matcher(e);for(;t.find();)yield L_(t,e)}toString(){return this.patternInput}programSize(){return this.re2Input.numberOfInstructions()}groupCount(){return this.re2Input.numberOfCapturingGroups()}namedGroups(){return this.re2Input.namedGroups}equals(e){return this===e?!0:e===null||this.constructor!==e.constructor?!1:this.flagsInput===e.flagsInput&&this.patternInput===e.patternInput}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kc=class{constructor(e,t,n){this.alias=e,this.aggregateType=t,this.fieldPath=n}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var na="13.5.0";function ow(r){na=r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bs=new sr("@firebase/firestore");function gi(){return bs.logLevel}function U(r,...e){if(bs.logLevel<=fe.DEBUG){let t=e.map(Dg);bs.debug(`Firestore (${na}): ${r}`,...t)}}function xe(r,...e){if(bs.logLevel<=fe.ERROR){let t=e.map(Dg);bs.error(`Firestore (${na}): ${r}`,...t)}}function kt(r,...e){if(bs.logLevel<=fe.WARN){let t=e.map(Dg);bs.warn(`Firestore (${na}): ${r}`,...t)}}function Dg(r){if(typeof r=="string")return r;try{return function(t){return JSON.stringify(t)}(r)}catch{return r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Y(r,e,t){let n="Unexpected state";typeof e=="string"?n=e:t=e,uw(r,n,t)}function uw(r,e,t){let n=`FIRESTORE (${na}) INTERNAL ASSERTION FAILED: ${e} (ID: ${r.toString(16)})`;if(t!==void 0)try{n+=" CONTEXT: "+JSON.stringify(t)}catch{n+=" CONTEXT: "+t}throw xe(n),new Error(n)}function q(r,e,t,n){let s="Unexpected state";typeof t=="string"?s=t:n=t,r||uw(e,s,n)}function X(r,e){return r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Hb(r){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(r);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let n=0;n<r;n++)t[n]=Math.floor(256*Math.random());return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ii=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),n="";for(;n.length<20;){let s=Hb(40);for(let i=0;i<s.length;++i)n.length<20&&s[i]<t&&(n+=e.charAt(s[i]%62))}return n}};function ae(r,e){return r<e?-1:r>e?1:0}function Eo(r,e){let t=Math.min(r.length,e.length);for(let n=0;n<t;n++){let s=r.charAt(n),i=e.charAt(n);if(s!==i)return tf(s)===tf(i)?ae(s,i):tf(s)?1:-1}return ae(r.length,e.length)}var qb=55296,jb=57343;function tf(r){let e=r.charCodeAt(0);return e>=qb&&e<=jb}function Ti(r,e,t){return r.length===e.length&&r.every((n,s)=>t(n,e[s]))}function cw(r){return r+"\0"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var be=class r{constructor(e,t){this.comparator=e,this.root=t||fn.EMPTY}insert(e,t){return new r(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,fn.BLACK,null,null))}remove(e){return new r(this.comparator,this.root.remove(e,this.comparator).copy(null,null,fn.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let n=this.comparator(e,t.key);if(n===0)return t.value;n<0?t=t.left:n>0&&(t=t.right)}return null}indexOf(e){let t=0,n=this.root;for(;!n.isEmpty();){let s=this.comparator(e,n.key);if(s===0)return t+n.left.size;s<0?n=n.left:(t+=n.left.size+1,n=n.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,n)=>(e(t,n),!1))}toString(){let e=[];return this.inorderTraversal((t,n)=>(e.push(`${t}:${n}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new _i(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new _i(this.root,e,this.comparator,!1)}getReverseIterator(){return new _i(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new _i(this.root,e,this.comparator,!0)}},_i=class{constructor(e,t,n,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?n(e.key,t):1,t&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},fn=class r{constructor(e,t,n,s,i){this.key=e,this.value=t,this.color=n??r.RED,this.left=s??r.EMPTY,this.right=i??r.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,n,s,i){return new r(e??this.key,t??this.value,n??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,n){let s=this,i=n(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,t,n),null):i===0?s.copy(null,t,null,null,null):s.copy(null,null,null,null,s.right.insert(e,t,n)),s.fixUp()}removeMin(){if(this.left.isEmpty())return r.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let n,s=this;if(t(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),t(e,s.key)===0){if(s.right.isEmpty())return r.EMPTY;n=s.right.min(),s=s.copy(n.key,n.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,r.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,r.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw Y(43730,{key:this.key,value:this.value});if(this.right.isRed())throw Y(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw Y(27949);return e+(this.isRed()?0:1)}};fn.EMPTY=null,fn.RED=!0,fn.BLACK=!1;fn.EMPTY=new class{constructor(){this.size=0}get key(){throw Y(57766)}get value(){throw Y(16141)}get color(){throw Y(16727)}get left(){throw Y(29726)}get right(){throw Y(36894)}copy(e,t,n,s,i){return this}insert(e,t,n){return new fn(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ee=class r{constructor(e){this.comparator=e,this.data=new be(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,n)=>(e(t),!1))}forEachInRange(e,t){let n=this.data.getIteratorFrom(e[0]);for(;n.hasNext();){let s=n.getNext();if(this.comparator(s.key,e[1])>=0)return;t(s.key)}}forEachWhile(e,t){let n;for(n=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();n.hasNext();)if(!e(n.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Vc(this.data.getIterator())}getIteratorFrom(e){return new Vc(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(n=>{t=t.add(n)}),t}isEqual(e){if(!(e instanceof r)||this.size!==e.size)return!1;let t=this.data.getIterator(),n=e.data.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=n.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){let e=[];return this.forEach(t=>{e.push(t)}),e}toString(){let e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){let t=new r(this.comparator);return t.data=e,t}},Vc=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};function ci(r){return r.hasNext()?r.getNext():void 0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var x={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},G=class extends yt{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var un="__name__",Mc=class r{constructor(e,t,n){t===void 0?t=0:t>e.length&&Y(637,{offset:t,range:e.length}),n===void 0?n=e.length-t:n>e.length-t&&Y(1746,{length:n,range:e.length-t}),this.segments=e,this.offset=t,this.len=n}get length(){return this.len}isEqual(e){return r.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof r?e.forEach(n=>{t.push(n)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,n=this.limit();t<n;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let n=Math.min(e.length,t.length);for(let s=0;s<n;s++){let i=r.compareSegments(e.get(s),t.get(s));if(i!==0)return i}return ae(e.length,t.length)}static compareSegments(e,t){let n=r.isNumericId(e),s=r.isNumericId(t);return n&&!s?-1:!n&&s?1:n&&s?r.extractNumericId(e).compare(r.extractNumericId(t)):Eo(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return An.fromString(e.substring(4,e.length-2))}},he=class r extends Mc{construct(e,t,n){return new r(e,t,n)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toStringWithLeadingSlash(){return`/${this.canonicalString()}`}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let n of e){if(n.indexOf("//")>=0)throw new G(x.INVALID_ARGUMENT,`Invalid segment (${n}). Paths must not contain // in them.`);t.push(...n.split("/").filter(s=>s.length>0))}return new r(t)}static emptyPath(){return new r([])}},Kb=/^[_a-zA-Z][_a-zA-Z0-9]*$/,Ge=class Ci extends Mc{construct(e,t,n){return new Ci(e,t,n)}static isValidIdentifier(e){return Kb.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Ci.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===un}static keyField(){return new Ci([un])}static fromServerFormat(e){let t=[],n="",s=0,i=()=>{if(n.length===0)throw new G(x.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(n),n=""},a=!1;for(;s<e.length;){let o=e[s];if(o==="\\"){if(s+1===e.length)throw new G(x.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let c=e[s+1];if(c!=="\\"&&c!=="."&&c!=="`")throw new G(x.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);n+=c,s+=2}else o==="`"?(a=!a,s++):o!=="."||a?(n+=o,s++):(i(),s++)}if(i(),a)throw new G(x.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Ci(t)}static emptyPath(){return new Ci([])}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ot=class r{constructor(e){this.fields=e,e.sort(Ge.comparator)}static empty(){return new r([])}unionWith(e){let t=new Ee(Ge.comparator);for(let n of this.fields)t=t.add(n);for(let n of e)t=t.add(n);return new r(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Ti(this.fields,e.fields,(t,n)=>t.isEqual(n))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vs(r){let e=0;for(let t in r)Object.prototype.hasOwnProperty.call(r,t)&&e++;return e}function Fr(r,e){for(let t in r)Object.prototype.hasOwnProperty.call(r,t)&&e(t,r[t])}function Ig(r,e){let t=[];for(let n in r)Object.prototype.hasOwnProperty.call(r,n)&&t.push(e(r[n],n,r));return t}function lw(r){for(let e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var z=class r{constructor(e){this.path=e}static fromPath(e){return new r(he.fromString(e))}static fromName(e){return new r(he.fromString(e).popFirst(5))}static empty(){return new r(he.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&he.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return he.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new r(new he(e.slice()))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Bw(r,e,t){if(!t)throw new G(x.INVALID_ARGUMENT,`Function ${r}() cannot be called with an empty ${e}.`)}function hw(r,e,t,n){if(e===!0&&n===!0)throw new G(x.INVALID_ARGUMENT,`${r} and ${t} cannot be used together.`)}function X_(r){if(!z.isDocumentKey(r))throw new G(x.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${r} has ${r.length}.`)}function Z_(r){if(z.isDocumentKey(r))throw new G(x.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${r} has ${r.length}.`)}function ru(r){return typeof r=="object"&&r!==null&&(Object.getPrototypeOf(r)===Object.prototype||Object.getPrototypeOf(r)===null)}function su(r){if(r===void 0)return"undefined";if(r===null)return"null";if(typeof r=="string")return r.length>20&&(r=`${r.substring(0,20)}...`),JSON.stringify(r);if(typeof r=="number"||typeof r=="boolean")return""+r;if(typeof r=="object"){if(r instanceof Array)return"an array";{let e=function(n){return n.constructor?n.constructor.name:null}(r);return e?`a custom ${e} object`:"an object"}}return typeof r=="function"?"a function":Y(12329,{type:typeof r})}function ze(r,e){if("_delegate"in r&&(r=r._delegate),!(r instanceof e)){if(e.name===r.constructor.name)throw new G(x.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=su(r);throw new G(x.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return r}function fw(r,e){if(e<=0)throw new G(x.INVALID_ARGUMENT,`Function ${r}() requires a positive number, but it was: ${e}.`)}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Fe(r,e){let t={typeString:r};return e&&(t.value=e),t}function iu(r,e){if(!ru(r))throw new G(x.INVALID_ARGUMENT,"JSON must be an object");let t;for(let n in e)if(e[n]){let s=e[n].typeString,i="value"in e[n]?{value:e[n].value}:void 0,a=e[n].optional;if(!(n in r)){if(a)continue;t=`JSON missing required field: '${n}'`;break}let o=r[n];if(s&&typeof o!==s){t=`JSON field '${n}' must be a ${s}.`;break}if(i!==void 0&&o!==i.value){t=`Expected '${n}' field to equal '${i.value}'`;break}}if(t)throw new G(x.INVALID_ARGUMENT,t);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ey=-62135596800,ty=1e6,Te=class r{static now(){return r.fromMillis(Date.now())}static fromDate(e){return r.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),n=Math.floor((e-1e3*t)*ty);return new r(t,n)}static fromInstant(e){if(!e||typeof e.i!="bigint")throw new G(x.INVALID_ARGUMENT,"Invalid Temporal.Instant object provided.");return r._fromEpochNanoseconds(e.i)}static _fromEpochNanoseconds(e){let t,n;if(e>=0n)t=Number(e/1000000000n),n=Number(e%1000000000n);else{let s=e%1000000000n;s===0n?(t=Number(e/1000000000n),n=0):(t=Number(e/1000000000n-1n),n=Number(s+1000000000n))}return new r(t,n)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new G(x.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new G(x.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<ey)throw new G(x.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new G(x.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/ty}toInstant(){if(typeof Temporal>"u"||!Temporal.Instant)throw new G(x.FAILED_PRECONDITION,"The Temporal object is not available in the current environment.");let e=1000000000n*BigInt(this.seconds)+BigInt(this.nanoseconds);return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e)}_compareTo(e){return this.seconds===e.seconds?ae(this.nanoseconds,e.nanoseconds):ae(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:r._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(iu(e,r._jsonSchema))return new r(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-ey;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};Te._jsonSchemaVersion="firestore/timestamp/1.0",Te._jsonSchema={type:Fe("string",Te._jsonSchemaVersion),seconds:Fe("number"),nanoseconds:Fe("number")};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gc=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ye=class r{constructor(e){this.binaryString=e}static fromBase64String(e){let t=function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Gc("Invalid base64 string: "+i):i}}(e);return new r(t)}static fromUint8Array(e){let t=function(s){let i="";for(let a=0;a<s.length;++a)i+=String.fromCharCode(s[a]);return i}(e);return new r(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(t){return btoa(t)}(this.binaryString)}toUint8Array(){return function(t){let n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return n}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return ae(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};ye.EMPTY_BYTE_STRING=new ye("");var Jb=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Mn(r){if(q(!!r,39018),typeof r=="string"){let e=0,t=Jb.exec(r);if(q(!!t,46558,{timestamp:r}),t[1]){let s=t[1];s=(s+"000000000").substr(0,9),e=Number(s)}let n=new Date(r);return{seconds:Math.floor(n.getTime()/1e3),nanos:e}}return{seconds:Ae(r.seconds),nanos:Ae(r.nanos)}}function Ae(r){return typeof r=="number"?r:typeof r=="string"?Number(r):0}function Wt(r){return typeof r=="string"?ye.fromBase64String(r):ye.fromUint8Array(r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dw="server_timestamp",pw="__type__",gw="__previous_value__",Cw="__local_write_time__";function au(r){return(r?.mapValue?.fields||{})[pw]?.stringValue===dw}function ou(r){let e=r.mapValue.fields[gw];return au(e)?ou(e):e}function Ai(r){let e=Mn(r.mapValue.fields[Cw].timestampValue);return new Te(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hf=class{constructor(e,t,n,s,i,a,o,c,l,B,f,g,_){this.databaseId=e,this.appId=t,this.persistenceKey=n,this.host=s,this.ssl=i,this.forceLongPolling=a,this.autoDetectLongPolling=o,this.longPollingOptions=c,this.useFetchStreams=l,this.isUsingEmulator=B,this.apiKey=f,this._customHeaders=g,this.grpcFlowControlWindow=_}},Uc="(default)",Er=class r{constructor(e,t){this.projectId=e,this.database=t||Uc}static empty(){return new r("","")}get isDefaultDatabase(){return this.database===Uc}isEqual(e){return e instanceof r&&e.projectId===this.projectId&&e.database===this.database}};function mw(r,e){if(!Object.prototype.hasOwnProperty.apply(r.options,["projectId"]))throw new G(x.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Er(r.options.projectId,e)}/**
 * Copyright 2021 M.Vokhmentsev
 *
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Oe=class r{constructor(){this.exponent=0,this.u=0n,this.l=0n,this.h=new Array(4).fill(0n),this.T=new Array(6).fill(0n),this.P=new Array(6).fill(0n),this.I=new Array(6).fill(0n),this.R=new Array(12).fill(0n)}static A(e,t){let n=new r;return n.parse(e,t),n}parse(e,t){t+=e.length-1,this.exponent=0,this.u=0n,this.l=0n;let n=this.I,s=this.V(e,n);if(s==0&&this.isEmpty(n)||(t+=s)<r.m)return;if(t>r.p)return void(this.exponent=Number(r.S));let i=this.v(t,n);this.D(t,i,n)}V(e,t){for(let i=0;i<6;i++)t[i]=0n;let n=0;for(;n<e.length&&e[n]==0;)n+=1;if(n==e.length)return 0;let s=-n;if(e.length-n>r.C){let i=e[r.C]>=5,a=new Array(r.C).fill(0);for(let o=0;o<r.C;o++)a[o]=e[o+n];i&&(s+=this.F(a)),e=a,n=0}for(let i=e.length-1;i>=n;i--)t[0]|=BigInt(e[i])<<32n,this.O(t);return s}O(e){let t=e.length;for(let n=0;n<t;n++){let s=e[n]%10n;e[n]=e[n]/10n,n+1<t&&(e[n+1]+=s<<32n)}}isEmpty(e){for(let t=0;t<e.length;t++)if(e[t]!=0n)return!1;return!0}F(e){for(let t=e.length-1;t>=0;t--){if(e[t]!=9)return e[t]=e[t]+1,0;e[t]=0}return e[0]=1,1}v(e,t){let n=t[0]<<31n|t[1]>>1n,s=Number(n)/r.M;return Math.floor(Number(e)*r.N+this.log2(s))}log2(e){return r.B*Math.log(e)}D(e,t,n){let s=this.h;this.L(-t,s);let i=this.R;this.$(n,s,i),this.U(i),BigInt(s[0])!=BigInt(-e)&&this.U(i),t+=this.k(i),(t+=r.q)<=0||(t+=this.K(i),BigInt(t)>=r.S?this.exponent=Number(r.S):(this.exponent=Number(t),this.u=(i[0]<<32n)+i[1]&0xffffffffffffffffn,this.l=(i[2]<<32n)+i[3]&0xffffffffffffffffn))}L(e,t){if(e==0)return void this.W(r.G[0],t);let n=r.G;e<0&&(e=-e,n=r.j);let s=r.H,i=32,a=!0;for(;e>0;)e>=s&&(a?(this.W(n[i],t),a=!1):this.J(t,n[i],t),e-=s),i-=1,s*=.5}W(e,t){for(let n=0;n<t.length;n++)t[n]=e[n]}J(e,t,n){this.Y(e,t,this.R);let s=this.Z(this.R);this.X(this.R,n),n[0]=e[0]+t[0]+BigInt(s)}Y(e,t,n){for(let s=0;s<n.length;s++)n[s]=0n;this.ee(e,this.T),this.ee(t,this.P);for(let s=5;s>=0;s--)for(let i=5;i>=0;i--){let a=this.T[s]*this.P[i];n[i+s+1]=n[i+s+1]+(a&r.te)&0xffffffffffffffffn,n[i+s]=n[i+s]+(a>>32n)&0xffffffffffffffffn}for(let s=11;s>=1;s--)n[s-1]=n[s-1]+(n[s]>>32n)&0xffffffffffffffffn,n[s]&=r.te}Z(e){let t=0;for(;this.ne(e);)this.U(e),t-=1;return t}ne(e){if(e[0]<0x19999999n)return!0;if(e[0]>0x19999999n)return!1;for(let t=1;t<e.length;t++){if(e[t]<0x99999999n)return!0;if(e[t]>0x99999999n)return!1}return!1}$(e,t,n){for(let a=0;a<n.length;a++)n[a]=0n;let s=this.P;this.ee(t,s);let i=e.length;for(let a=i-1;a>=0;a--)for(let o=i-1;o>=0;o--){let c=e[a]*s[o];n[o+a+1]=n[o+a+1]+(c&r.te)&0xffffffffffffffffn,n[o+a]=n[o+a]+(c>>32n)&0xffffffffffffffffn}for(let a=11;a>=1;a--)n[a-1]=n[a-1]+(n[a]>>32n)&0xffffffffffffffffn,n[a]&=r.te}U(e){let t=e.length-1;e[0]&=r.te,e[t]*=10n;for(let n=t-1;n>=0;n--)e[n]=10n*e[n]+(e[n+1]>>32n)&0xffffffffffffffffn,e[n+1]&=r.te}k(e){let t=31-r.re(e[0]);return t!=0&&this.ie(e,t),t}K(e){return this.se(e,5,100n),this.se(e,4,0x80000000n),(e[0]&r._e<<1n)!=0n?(this.ie(e,1),1):0}X(e,t){t[1]=(e[0]<<32n)+e[1],t[2]=(e[2]<<32n)+e[3],t[3]=(e[4]<<32n)+e[5]}ee(e,t){t[0]=e[1]>>32n,t[1]=e[1]&r.te,t[2]=e[2]>>32n,t[3]=e[2]&r.te,t[4]=e[3]>>32n,t[5]=e[3]&r.te}ie(e,t){let n=e.length-1,s=BigInt(32-Math.abs(t));if(t>0){let i=BigInt(t);for(let a=n+1-1;a>=1;a--)e[a]=e[a]>>i|e[a-1]<<s&r.te;e[0]=e[0]>>i}else if(t<0){let i=BigInt(-t);e[0]=0xffffffffffffffffn&(e[0]<<i|e[1]>>s);for(let a=1;a<n;a++)e[a]=0xffffffffffffffffn&(e[a]<<i&r.te|e[a+1]>>s);e[n]=e[n]<<i&r.te}}se(e,t,n){let s=t;e[s]=e[s]+n&0xffffffffffffffffn;for(let i=s+1-1;i>=1&&(e[i]&r._e)!=0n;i--)e[i]&=r.te,e[i-1]+=1n}static re(e){let t=Number(e>>32n);return t==0?32+Math.clz32(Number(BigInt.asUintN(32,e))):Math.clz32(t)}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var et,yi,ff,vc,Sc,ao;Oe.C=59,Oe.p=646456993,Oe.m=-646457032,Oe.M=0xccccccccccccd00,Oe.oe=0x8000000000000000n,Oe.H=2147483648,Oe.te=0x00000000ffffffffn,Oe._e=0xffffffff00000000n,Oe.N=Math.log(10)/Math.log(2),Oe.B=1/Math.log(2),Oe.q=2147483647,Oe.S=0xffffffffn,Oe.G=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[1n,0x3333333333333333n,0x3333333333333333n,0x3333333333333334n],[1n,0x6666666666666666n,0x6666666666666666n,0x6666666666666667n],[2n,0x28f5c28f5c28f5c2n,0x8f5c28f5c28f5c28n,0xf5c28f5c28f5c290n],[3n,0x4189374bc6a7ef9dn,0xb22d0e5604189374n,0xbc6a7ef9db22d0e6n],[5n,0xa7c5ac471b478423n,0x0fcf80dc33721d53n,0xcddd6e04c0592104n],[10n,0x6df37f675ef6eadfn,0x5ab9a2072d44268dn,0x97df837e6748956en],[20n,0x2f394219248446ban,0xa23d2ec729af3d61n,0x0607aa0167dd94cbn],[39n,0x571cbec554b60dbbn,0xd5f64baf0506840dn,0x451db70d5904029bn],[78n,0x1da48ce468e7c702n,0x6520247d3556476dn,0x1469caf6db224cfan],[155n,0x2252f0e5b39769dcn,0x9ae2eea30ca3ade0n,0xeeaa3c08dfe84e30n],[309n,0x2e055c9a3f6ba793n,0x16583a816eb60a59n,0x22c4b0826cf1ebf7n],[617n,0x52bb45e9cf23f17fn,0x7688c07606e50364n,0xb34479aa9d449a57n],[1234n,0x1abc81c8ff5f846cn,0x8f5e3c9853e38c97n,0x45060097f3bf9296n],[2467n,0x1bec53b510daa7b4n,0x48369ed77dbb0eb1n,0x3b05587b2187b41en],[4933n,0x1e75063a5ba91326n,0x8abfb8e460016ae3n,0x28008702d29e8a3cn],[9865n,0x243c5d8bb5c5fa55n,0x40c6d248c5881915n,0x4c0fd99fd5befc22n],[19729n,0x334a5570c3f4ef3cn,0xa13c36c43f979c90n,0xda7ac473555fb7a8n],[39457n,0x66c304445dd98f3bn,0xa8c293a20e47a41bn,0x4c5b03dc12604964n],[78914n,0x293ffbf5fb028cc4n,0x89d3e5ff44238406n,0x369a339e1bfe8c9bn],[157827n,0x427792fbb68e5d20n,0x7b297cd9fc154b62n,0xf09142114aa9a20cn],[315653n,0xac92bc65ad5c08fcn,0x00beeb115a566c19n,0x4ba882d8a4622437n],[631306n,0x745581440f92e80en,0x4da822cf7f896f41n,0x509d598678164ecdn],[1262612n,0x34dd99b4c69523a5n,0x64bc2e8f0d8b1044n,0xb03b1c96da5dd349n],[2525223n,0x6d2bbea9d6d25a08n,0xa0a4606a88e96b70n,0x182063bbc2fe8520n],[5050446n,0x2e8e47d63bfdd6e3n,0x2b55fa8976eaa3e9n,0x1a6b9d3086412a73n],[10100891n,0x54aa68efa1d719dfn,0xd8505806612c5c8fn,0xad068837fee8b43an],[20201782n,0x1c00464ccb7bae77n,0x9e3877784c77982cn,0xd94af3b61717404fn],[40403563n,0x1ea099c8be2b6cd0n,0x8bfb6d539fa50466n,0x6d3bc37e69a84218n],[80807125n,0x24a457f466ce8d18n,0xf2c8f3b81bc6bb59n,0xa78c757692e02d49n],[161614249n,0x347256677aba6b53n,0x3fbf90d30611a67cn,0x1e039d87e0bdb32bn],[323228497n,0x6b727daf0fd3432an,0x71f71121f9e4200fn,0x8fcd9942d486c10cn],[646456994n,0x2d18e84484d91f78n,0x4079bfe7829dec6fn,0x21551643e365abc6n]],Oe.j=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[0n,0x8000000000000000n,0x0000000000000000n,0x0000000000000000n],[0n,0x4000000000000000n,0x0000000000000000n,0x0000000000000001n],[-1n,0xa000000000000000n,0x0000000000000000n,0x0000000000000000n],[-2n,0x6400000000000000n,0x0000000000000000n,0x0000000000000000n],[-4n,0x2710000000000000n,0x0000000000000000n,0x0000000000000001n],[-9n,0x3b9aca0000000000n,0x0000000000000000n,0x0000000000000001n],[-19n,0x8ac7230489e80000n,0x0000000000000000n,0x0000000000000000n],[-38n,0x4b3b4ca85a86c47an,0x098a224000000000n,0x0000000000000001n],[-77n,0xdd15fe86affad912n,0x49ef0eb713f39eben,0xaa987b6e6fd2a002n],[-154n,0xbeeefb584aff8603n,0xaafb550ffacfd8fan,0x5ca47e4f88d45371n],[-308n,0x8e679c2f5e44ff8fn,0x570f09eaa7ea7648n,0x5961db50c6d2b888n],[-616n,0x4f371b3399fc2ab0n,0x8170041c9feb05aan,0xc7c343447c75bcf6n],[-1233n,0xf51e928179013fd3n,0xde4bd12cde4d985cn,0x4a573ca6f94bff14n],[-2466n,0xeab388127bccaff7n,0x1667639142b9fbaen,0x775ec9995e1039fbn],[-4932n,0xd72cb2a95c7ef6ccn,0xe81bf1e825ba7515n,0xc2feb521d6cb5dcdn],[-9864n,0xb4dc1be6604502dcn,0xd491079b8eef6535n,0x578d3965d24de84dn],[-19728n,0x7fc6447bee60ea43n,0x2548da5c8b125b27n,0x5f42d1142f41d349n],[-39456n,0x3fc65180f88af8fbn,0x6a6915f383349413n,0x063c3708b6ceb291n],[-78913n,0x9ee0197c8dcd55bfn,0x2b2b9b942c38f4a2n,0x0f8ba634e9c706aen],[-157826n,0x629963a25b8b2d79n,0xd00b9d2286f70876n,0xe97004700c3644fcn],[-315652n,0x25f9cc308ceef4f3n,0x40f19543911a4546n,0xa2cd389452cfc366n],[-631305n,0x385597b0d47e76b8n,0x1b9f67e103bf2329n,0xc3119848595985f7n],[-1262611n,0x7bf795d276c12f66n,0x66a61d62a446659an,0xa1a4d73bebf093d5n],[-2525222n,0x3c07d96ab1ed7799n,0xcb7355c22cc05ac0n,0x4ffc0ab73b1f6a49n],[-5050445n,0x8cc4cd8c3edefb9an,0x6c8ff86a90a97e0cn,0x166cfddbf98b71bfn],[-10100890n,0x4d67d81cc88e1228n,0x1d7cfb06666b79b3n,0x7b916728aaa4e70dn],[-20201781n,0xea0c55494e7a552dn,0xb88cb9484bb86c61n,0x8d44893c610bb7dfn],[-40403562n,0xd5fa8c821ec0c24an,0xa80e46e764e0f8b0n,0xa7276bfa432fac7en],[-80807124n,0xb2dae307426f6791n,0xc970b82f58b12918n,0x0472592f7f39190en],[-161614248n,0x7cf51edd8a15f1c9n,0x656dab3498f8e697n,0x12daa2a80e53c807n],[-323228496n,0x3cfe609ab5883c50n,0xbec8b5d22b198871n,0xe18477703b4622b4n],[-646456993n,0x9152447b9d7cda9an,0x3b4d3f6110d77aadn,0xfa81bad1c394adb4n]];var _e=class r{constructor(e,t,n,s){this.negative=e,this.ae=t,this.u=n,this.l=s}exponent(){return this.ae-Oe.q}ue(){return this.ae===0&&this.u===0n&&this.l===0n}ce(){return this.ae===$e(r,et,"f",yi)&&this.u===0n&&this.l===0n}isNaN(){return this.ae===$e(r,et,"f",yi)&&!(this.u===0n&&this.l===0n)}compareTo(e){if(this.isNaN())return e.isNaN()?0:1;if(e.isNaN())return-1;let t,n;if(this.negative){if(!e.negative)return-1;t=1,n=-1}else{if(e.negative)return 1;t=-1,n=1}return this.ae<e.ae?t:this.ae>e.ae?n:this.u<e.u?t:this.u>e.u?n:this.l<e.l?t:this.l>e.l?n:0}debug(){return(this.negative?"+":"-")+$e(r,et,"m",ff).call(r,this.u)+$e(r,et,"m",ff).call(r,this.l)+"*2^"+this.exponent()}static fromNumber(e){if(isNaN(e))return r.NaN;if(!isFinite(e))return e<0?r.le:r.Ee;if(e===0)return Math.sign(1/e)>0?r.he:r.Te;let t=new DataView(new ArrayBuffer(8));t.setFloat64(0,e);let n=t.getBigUint64(0),s=BigInt.asUintN(64,n<<12n),i=2047&Number(n>>52n);if(i===0){let a=Oe.re(s);s=a<63?s<<BigInt(a+1):0n,i=-a}return new r(e<0,$e(r,et,"m",ao).call(r,i-1023),s,0n)}static fromString(e){if(e==="NaN")return r.NaN;if(e==="-Infinity")return r.le;if(e==="Infinity"||e==="+Infinity")return r.Ee;let t=new Array(e.length).fill(0),n=0,s=0,i=0,a=!1;for(e[n]==="-"?(a=!0,n++):e[n]==="+"&&n++;$e(r,et,"m",vc).call(r,e,n);)t[s++]=$e(r,et,"m",Sc).call(r,e,n++);if(e[n]==="."){let c=++n;for(;$e(r,et,"m",vc).call(r,e,n);)t[s++]=$e(r,et,"m",Sc).call(r,e,n++);i=c-n}if(e[n]==="e"||e[n]==="E"){let c=0;n++;let l=1;e[n]==="-"?(l=-1,n++):e[n]==="+"&&n++;let B=n;for(;$e(r,et,"m",vc).call(r,e,n);)if(c=10*c+$e(r,et,"m",Sc).call(r,e,n++),n-B>9)throw new Error("Exponent too large "+e);if(n===B)throw new Error("Invalid number "+e);i+=c*l}if(s===0||n!==e.length)throw new Error("Invalid number "+e);let o=Oe.A(t.slice(0,s),i);return new r(a,o.exponent,o.u,o.l)}};et=_e,ff=function(e){return e.toString(16).padStart(16,"0")},vc=function(e,t){let n=e.codePointAt(t);return n!==void 0&&n>=48&&n<=57},Sc=function(e,t){return e.codePointAt(t)-48},ao=function(e){return e+Oe.q},yi={value:Number(Oe.S)},_e.he=new _e(!1,0,0n,0n),_e.Te=new _e(!0,0,0n,0n),_e.NaN=new _e(!1,$e(_e,et,"f",yi),1n<<63n,0n),_e.le=new _e(!0,$e(_e,et,"f",yi),0n,0n),_e.Ee=new _e(!1,$e(_e,et,"f",yi),0n,0n),new _e(!0,$e(_e,et,"m",ao).call(_e,63),0n,0n),new _e(!1,$e(_e,et,"m",ao).call(_e,0),0n,0n),new _e(!0,$e(_e,et,"m",ao).call(_e,0),0n,0n);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Es=-1;function uu(r){return r==null}function bi(r){return r===0&&1/r==-1/0}function Ew(r){return typeof r=="number"&&Number.isInteger(r)&&!bi(r)&&r<=Number.MAX_SAFE_INTEGER&&r>=Number.MIN_SAFE_INTEGER}function _w(r){return typeof r=="string"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $l="__type__",Yl="__vector__",Ss="value",zb="server_timestamp",Tg="__min__",cu="__max__",cn="__regex__",vi="pattern",Si="options",Rs="__oid__",Lr="__int__",Gn="__decimal128__",Pn="__request_timestamp__",_o="seconds",yo="increment",Ri="__binary__",Un={nullValue:"NULL_VALUE"},ps={mapValue:{fields:{__type__:{stringValue:cu}}}},yw={mapValue:{fields:{[$l]:{stringValue:Yl},[Ss]:{arrayValue:{}}}}},Ag={mapValue:{fields:{[Tg]:{nullValue:"NULL_VALUE"}}}},bg={mapValue:{fields:{[cu]:{nullValue:"NULL_VALUE"}}}},ww={mapValue:{fields:{[Rs]:{stringValue:""}}}},Dw={mapValue:{fields:{[Pn]:{mapValue:{fields:{[_o]:{integerValue:0},[yo]:{integerValue:0}}}}}}},Iw={mapValue:{fields:{[cn]:{mapValue:{fields:{[vi]:{stringValue:""},[Si]:{stringValue:""}}}}}}},re,Gt;(Gt=re||(re={})).Pe="regexValue",Gt.Ie="bsonObjectIdValue",Gt.Re="int32Value",Gt.Ae="decimal128Value",Gt.Ve="bsonTimestampValue",Gt.de="bsonBinaryValue",Gt.fe="minKeyValue",Gt.me="maxKeyValue",Gt.pe="maxValue",Gt.ge="vectorValue",Gt.ye="serverTimestampValue",Gt.we="regularMapValue";var ny={[Yl]:re.ge,[cu]:re.pe,[zb]:re.ye},Tw={[cn]:re.Pe,[Rs]:re.Ie,[Lr]:re.Re,[Gn]:re.Ae,[Pn]:re.Ve,[Ri]:re.de,[Tg]:re.fe,[cu]:re.me},Wb=new Set(Object.values(Tw)),bt={booleanValue:!0},nt={booleanValue:!1};function Ue(r){if("nullValue"in r)return 0;if("booleanValue"in r)return 2;if("integerValue"in r||"doubleValue"in r)return 3;if("timestampValue"in r)return 4;if("stringValue"in r)return 7;if("bytesValue"in r)return 8;if("referenceValue"in r)return 9;if("geoPointValue"in r)return 11;if("arrayValue"in r)return 13;if(!("mapValue"in r))return Y(28295,{value:r});switch(lu(r)){case re.ye:return 6;case re.pe:return 9007199254740991;case re.ge:return 14;case re.Pe:return 12;case re.Ie:return 10;case re.Re:case re.Ae:return 3;case re.Ve:return 5;case re.de:return 8;case re.fe:return 1;case re.me:return 16;default:return 15}}function qt(r,e,t){if(r===e)return!0;let n=Ue(r);if(n!==Ue(e))return!1;switch(n){case 0:case 9007199254740991:case 16:case 1:return!0;case 2:return r.booleanValue===e.booleanValue;case 6:return Ai(r).isEqual(Ai(e));case 4:return function(i,a){if(typeof i.timestampValue=="string"&&typeof a.timestampValue=="string"&&i.timestampValue.length===a.timestampValue.length)return i.timestampValue===a.timestampValue;let o=Mn(i.timestampValue),c=Mn(a.timestampValue);return o.seconds===c.seconds&&o.nanos===c.nanos}(r,e);case 7:return r.stringValue===e.stringValue;case 8:return function(i,a){return Sw(i,a)===0}(r,e);case 9:return r.referenceValue===e.referenceValue;case 11:return function(i,a){return Ae(i.geoPointValue.latitude)===Ae(a.geoPointValue.latitude)&&Ae(i.geoPointValue.longitude)===Ae(a.geoPointValue.longitude)}(r,e);case 3:return function(i,a,o){if(jt(i)&&jt(a))return bw(i,a)===0;if("integerValue"in i&&"integerValue"in a||_r(i)&&_r(a))return Do(i)===Do(a);let c,l;if("doubleValue"in i&&"doubleValue"in a)c=Ae(i.doubleValue),l=Ae(a.doubleValue);else{if(!o?.be)return!1;c=Ae(i.integerValue??i.doubleValue),l=Ae(a.integerValue??a.doubleValue)}return c===l?!!o?.Se||bi(c)===bi(l):!!(o===void 0||o.xe)&&isNaN(c)&&isNaN(l)}(r,e,t);case 13:return Ti(r.arrayValue.values||[],e.arrayValue.values||[],(s,i)=>qt(s,i,t));case 14:case 15:return function(i,a,o){let c=i.mapValue.fields||{},l=a.mapValue.fields||{};if(vs(c)!==vs(l))return!1;for(let B in c)if(c.hasOwnProperty(B)&&(l[B]===void 0||!qt(c[B],l[B],o)))return!1;return!0}(r,e,t);case 5:return vw(r,e)===0;case 12:return Rw(r,e)===0;case 10:return Pw(r,e)===0;default:return Y(52216,{left:r})}}function wo(r,e){return(r.values||[]).find(t=>qt(t,e))!==void 0}function ft(r,e){if(r===e)return 0;let t=Ue(r),n=Ue(e);if(t!==n)return ae(t,n);switch(t){case 0:case 1:case 16:case 9007199254740991:return 0;case 2:return ae(r.booleanValue,e.booleanValue);case 3:return Io(r,e);case 4:return sy(r.timestampValue,e.timestampValue);case 6:return sy(Ai(r),Ai(e));case 7:return Eo(r.stringValue,e.stringValue);case 8:return Sw(r,e);case 9:return function(i,a){let o=i.split("/"),c=a.split("/");for(let l=0;l<o.length&&l<c.length;l++){let B=ae(o[l],c[l]);if(B!==0)return B}return ae(o.length,c.length)}(r.referenceValue,e.referenceValue);case 11:return function(i,a){let o=ae(Ae(i.latitude),Ae(a.latitude));return o!==0?o:ae(Ae(i.longitude),Ae(a.longitude))}(r.geoPointValue,e.geoPointValue);case 13:return iy(r.arrayValue,e.arrayValue);case 14:return function(i,a){let o=i.fields||{},c=a.fields||{},l=o[Ss]?.arrayValue,B=c[Ss]?.arrayValue,f=ae(l?.values?.length||0,B?.values?.length||0);return f!==0?f:iy(l,B)}(r.mapValue,e.mapValue);case 15:return function(i,a){if(i===ps.mapValue&&a===ps.mapValue)return 0;if(i===ps.mapValue)return 1;if(a===ps.mapValue)return-1;let o=i.fields||{},c=Object.keys(o),l=a.fields||{},B=Object.keys(l);c.sort(),B.sort();for(let f=0;f<c.length&&f<B.length;++f){let g=Eo(c[f],B[f]);if(g!==0)return g;let _=ft(o[c[f]],l[B[f]]);if(_!==0)return _}return ae(c.length,B.length)}(r.mapValue,e.mapValue);case 5:return vw(r,e);case 12:return Rw(r,e);case 10:return Pw(r,e);default:throw Y(23264,{ve:t})}}function Do(r){let e;return e=_r(r)?r.mapValue.fields[Lr].integerValue:r.integerValue||r.doubleValue,Ae(e)}function Aw(r){return r.mapValue.fields[Gn].stringValue}function Io(r,e){if(jt(r)||jt(e))return bw(r,e);let t=Do(r),n=Do(e);return isNaN(t)?isNaN(n)?0:-1:isNaN(n)?1:ae(t,n)}function bw(r,e){let t=ry(r),n=ry(e);return t.ue()&&n.ue()?0:t.isNaN()?n.isNaN()?0:-1:n.isNaN()?1:t.compareTo(n)}function ry(r){return jt(r)?_e.fromString(Aw(r)):_e.fromNumber(Do(r))}function sy(r,e){if(typeof r=="string"&&typeof e=="string"&&r.length===e.length)return ae(r,e);let t=Mn(r),n=Mn(e),s=ae(t.seconds,n.seconds);return s!==0?s:ae(t.nanos,n.nanos)}function iy(r,e){let t=r.values||[],n=e.values||[];for(let s=0;s<t.length&&s<n.length;++s){let i=ft(t[s],n[s]);if(i!==void 0&&i!==0)return i}return ae(t.length,n.length)}function vw(r,e){let t=r.mapValue.fields?.[Pn].mapValue?.fields?.[_o],n=e.mapValue.fields?.[Pn].mapValue?.fields?.[_o],s=r.mapValue.fields?.[Pn].mapValue?.fields?.[yo],i=e.mapValue.fields?.[Pn].mapValue?.fields?.[yo],a=Io(t,n);return a!==0?a:Io(s,i)}function ay(r){if("bytesValue"in r)return{subtype:0,bytes:Wt(r.bytesValue)};let e=r.mapValue?.fields,t=e?.[Ri],n=t?.bytesValue;if(!n)throw new Error("Received incorrect value for BsonBinaryData");let s=Wt(n).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for BsonBinaryData");let i=s[0],a=s.slice(1);return{subtype:i,bytes:ye.fromUint8Array(a)}}function Sw(r,e){let t=ay(r),n=ay(e);return t.subtype!==n.subtype?t.subtype<n.subtype?-1:1:t.bytes.compareTo(n.bytes)}function Rw(r,e){let t=r.mapValue.fields,n=t?.[cn]?.mapValue?.fields?.[vi]?.stringValue??"",s=t?.[cn]?.mapValue?.fields?.[Si]?.stringValue??"",i=e.mapValue.fields,a=i?.[cn]?.mapValue?.fields?.[vi]?.stringValue??"",o=i?.[cn]?.mapValue?.fields?.[Si]?.stringValue??"",c=Eo(n,a);return c!==0?c:ae(s,o)}function Pw(r,e){return Eo(r.mapValue.fields?.[Rs]?.stringValue??"",e.mapValue.fields?.[Rs]?.stringValue??"")}function Pi(r){return df(r)}function df(r){return"nullValue"in r?"null":"booleanValue"in r?""+r.booleanValue:"integerValue"in r?""+r.integerValue:"doubleValue"in r?""+r.doubleValue:"timestampValue"in r?function(t){let n=Mn(t);return`time(${n.seconds},${n.nanos})`}(r.timestampValue):"stringValue"in r?r.stringValue:"bytesValue"in r?function(t){return Wt(t).toBase64()}(r.bytesValue):"referenceValue"in r?function(t){return z.fromName(t).toString()}(r.referenceValue):"geoPointValue"in r?function(t){return`geo(${t.latitude},${t.longitude})`}(r.geoPointValue):"arrayValue"in r?function(t){let n="[",s=!0;for(let i of t.values||[])s?s=!1:n+=",",n+=df(i);return n+"]"}(r.arrayValue):"mapValue"in r?function(t){let n=Object.keys(t.fields||{}).sort(),s="{",i=!0;for(let a of n)i?i=!1:s+=",",s+=`${a}:${df(t.fields[a])}`;return s+"}"}(r.mapValue):Y(61005,{value:r})}function Hc(r){switch(Ue(r)){case 0:case 2:return 4;case 3:return jt(r)?16:8;case 4:case 11:return 16;case 6:let e=ou(r);return e?16+Hc(e):16;case 7:return 2*r.stringValue.length;case 8:return"bytesValue"in r?Wt(r.bytesValue).approximateByteSize():oy(r.mapValue);case 9:return r.referenceValue.length;case 13:return function(n){return(n.values||[]).reduce((s,i)=>s+Hc(i),0)}(r.arrayValue);case 14:case 15:case 12:case 10:case 5:case 1:case 16:return oy(r.mapValue);default:throw Y(13486,{value:r})}}function oy(r){let e=0;return Fr(r.fields,(t,n)=>{e+=t.length+Hc(n)}),e}function Hn(r,e){return{referenceValue:`projects/${r.projectId}/databases/${r.database}/documents/${e.path.canonicalString()}`}}function ln(r){return!!r&&"integerValue"in r}function Bn(r){return!!r&&"doubleValue"in r}function jt(r){if(!r.mapValue?.fields)return!1;let e=r.mapValue.fields;return vs(e)===1&&e[Gn]&&!!e[Gn].stringValue}function _r(r){if(!r.mapValue?.fields)return!1;let e=r.mapValue.fields;return vs(e)===1&&e[Lr]?.integerValue!==void 0}function qn(r){return ln(r)||Bn(r)||!!r&&_r(r)||!!r&&jt(r)}function yr(r){return!!r&&"arrayValue"in r}function xt(r){return!!r&&"nullValue"in r}function rt(r){return!(!Bn(r)||!isNaN(Number(r.doubleValue)))||!(!jt(r)||Aw(r)!=="NaN")}function _s(r){return!!r&&"mapValue"in r}function lu(r){if(!r.mapValue?.fields)return re.we;let e=r.mapValue.fields,t=e[$l]?.stringValue;if(t&&ny[t])return ny[t];if(vs(e)===1){let n=Object.keys(e);return Tw[n[0]]??re.we}return re.we}function pf(r){return(r?.mapValue?.fields||{})[$l]?.stringValue===Yl}function gf(r){return(r?.mapValue?.fields||{})[Ss]?.arrayValue}function uo(r){if(r.geoPointValue)return{geoPointValue:{...r.geoPointValue}};if(r.timestampValue&&typeof r.timestampValue=="object")return{timestampValue:{...r.timestampValue}};if(r.mapValue){let e={mapValue:{fields:{}}};return Fr(r.mapValue.fields,(t,n)=>e.mapValue.fields[t]=uo(n)),e}if(r.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(r.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=uo(r.arrayValue.values[t]);return e}return{...r}}function Qb(r){if("nullValue"in r)return Un;if("booleanValue"in r)return{booleanValue:!1};if("integerValue"in r||"doubleValue"in r)return{doubleValue:NaN};if("timestampValue"in r)return{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}};if("stringValue"in r)return{stringValue:""};if("bytesValue"in r)return{bytesValue:""};if("referenceValue"in r)return Hn(Er.empty(),z.empty());if("geoPointValue"in r)return{geoPointValue:{latitude:-90,longitude:-180}};if("arrayValue"in r)return{arrayValue:{}};if(!("mapValue"in r))return Y(35942,{value:r});switch(lu(r)){case re.ge:return yw;case re.Ie:return ww;case re.Ve:return Dw;case re.de:return{bytesValue:""};case re.Pe:return Iw;case re.Re:case re.Ae:return{doubleValue:NaN};case re.fe:return Ag;case re.me:return bg;default:return{mapValue:{}}}}function $b(r){if("nullValue"in r)return Ag;if("booleanValue"in r)return{doubleValue:NaN};if("integerValue"in r||"doubleValue"in r)return{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}};if("timestampValue"in r)return Dw;if("stringValue"in r)return{bytesValue:""};if("bytesValue"in r)return Hn(Er.empty(),z.empty());if("referenceValue"in r)return ww;if("geoPointValue"in r)return Iw;if("arrayValue"in r)return yw;if(!("mapValue"in r))return Y(61959,{value:r});switch(lu(r)){case re.ge:return{mapValue:{}};case re.Ie:return{geoPointValue:{latitude:-90,longitude:-180}};case re.Ve:return{stringValue:""};case re.de:return Hn(Er.empty(),z.empty());case re.Pe:return{arrayValue:{}};case re.Re:case re.Ae:return{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}};case re.fe:return{booleanValue:!1};case re.me:return ps;default:return bg}}function uy(r,e){let t=ft(r.value,e.value);return t!==0?t:r.inclusive&&!e.inclusive?-1:!r.inclusive&&e.inclusive?1:0}function cy(r,e){let t=ft(r.value,e.value);return t!==0?t:r.inclusive&&!e.inclusive?1:!r.inclusive&&e.inclusive?-1:0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var je=class r{constructor(e){this.value=e}static empty(){return new r({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let n=0;n<e.length-1;++n)if(t=(t.mapValue.fields||{})[e.get(n)],!_s(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=uo(t)}setAll(e){let t=Ge.emptyPath(),n={},s=[];e.forEach((a,o)=>{if(!t.isImmediateParentOf(o)){let c=this.getFieldsMap(t);this.applyChanges(c,n,s),n={},s=[],t=o.popLast()}a?n[o.lastSegment()]=uo(a):s.push(o.lastSegment())});let i=this.getFieldsMap(t);this.applyChanges(i,n,s)}delete(e){let t=this.field(e.popLast());_s(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return qt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let n=0;n<e.length;++n){let s=t.mapValue.fields[e.get(n)];_s(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},t.mapValue.fields[e.get(n)]=s),t=s}return t.mapValue.fields}applyChanges(e,t,n){Fr(t,(s,i)=>e[s]=i);for(let s of n)delete e[s]}clone(){return new r(uo(this.value))}};function Nw(r){let e=[];return Fr(r.fields,(t,n)=>{let s=new Ge([t]);if(_s(n)&&!function(a){return Wb.has(lu(a))}(n)){let i=Nw(n.mapValue).fields;if(i.length===0)e.push(s);else for(let a of i)e.push(s.child(a))}else e.push(s)}),new Ot(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vg(r,e){if(r.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:bi(e)?"-0":e}}function wi(r){return{integerValue:""+r}}function Bu(r,e,t){return Ew(e)?wi(e):vg(r,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ni=class{constructor(){this._=void 0}};function Yb(r,e,t){return r instanceof wr?function(s,i){let a={fields:{[pw]:{stringValue:dw},[Cw]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&au(i)&&(i=ou(i)),i&&(a.fields[gw]=i),{mapValue:a}}(t,e):r instanceof jn?xw(r,e):r instanceof Kn?Fw(r,e):r instanceof Jn?function(s,i){let a=Ow(s,i),o=ly(a)+ly(s.De);return jt(a)||jt(s.De)?{mapValue:{fields:{[Gn]:{stringValue:o.toString()}}}}:_r(a)?Bn(s.De)?{doubleValue:o}:ln(s.De)?{integerValue:o.toString()}:{mapValue:{fields:{[Lr]:wi(o)}}}:ln(a)&&(ln(s.De)||_r(s.De))?wi(o):vg(s.serializer,o)}(r,e):r instanceof Ps?function(s,i){return!qn(i)||rt(s.De)?s.De:rt(i)?i:Io(s.De,i)<0?s.De:i}(r,e):r instanceof Ns?function(s,i){return!qn(i)||rt(s.De)?s.De:rt(i)?i:Io(s.De,i)>0?s.De:i}(r,e):void 0}function Xb(r,e,t){return r instanceof jn?xw(r,e):r instanceof Kn?Fw(r,e):t}function Ow(r,e){return r instanceof Jn?qn(e)?e:{integerValue:0}:null}var wr=class extends Ni{},jn=class extends Ni{constructor(e){super(),this.elements=e}};function xw(r,e){let t=Lw(e);for(let n of r.elements)t.some(s=>qt(s,n))||t.push(n);return{arrayValue:{values:t}}}var Kn=class extends Ni{constructor(e){super(),this.elements=e}};function Fw(r,e){let t=Lw(e);for(let n of r.elements)t=t.filter(s=>!qt(s,n));return{arrayValue:{values:t}}}var To=class extends Ni{constructor(e,t){super(),this.serializer=e,this.De=t}},Jn=class extends To{},Ps=class extends To{},Ns=class extends To{};function ly(r){return ln(r)?Ae(r.integerValue):Bn(r)?Ae(r.doubleValue):_r(r)?Ae(r.mapValue.fields[Lr].integerValue):jt(r)?parseFloat(r.mapValue.fields[Gn].stringValue):0}function Lw(r){return yr(r)&&r.arrayValue.values?r.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Os=class{constructor(e,t){this.field=e,this.transform=t}};function Zb(r,e){return r.field.isEqual(e.field)&&function(n,s){return n instanceof jn&&s instanceof jn||n instanceof Kn&&s instanceof Kn?Ti(n.elements,s.elements,qt):n instanceof Jn&&s instanceof Jn||n instanceof Ps&&s instanceof Ps||n instanceof Ns&&s instanceof Ns?qt(n.De,s.De):n instanceof wr&&s instanceof wr}(r.transform,e.transform)}var Cf=class{constructor(e,t){this.version=e,this.transformResults=t}},Re=class r{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new r}static exists(e){return new r(void 0,e)}static updateTime(e){return new r(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function Rc(r,e){return r.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(r.updateTime):r.exists===void 0||r.exists===e.isFoundDocument()}var Oi=class{};function kw(r,e){if(!r.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return r.isNoDocument()?new zn(r.key,Re.none()):new Dr(r.key,r.data,Re.none());{let t=r.data,n=je.empty(),s=new Ee(Ge.comparator);for(let i of e.fields)if(!s.has(i)){let a=t.field(i);a===null&&i.length>1&&(i=i.popLast(),a=t.field(i)),a===null?n.delete(i):n.set(i,a),s=s.add(i)}return new $t(r.key,n,new Ot(s.toArray()),Re.none())}}function ev(r,e,t){r instanceof Dr?function(s,i,a){let o=s.value.clone(),c=hy(s.fieldTransforms,i,a.transformResults);o.setAll(c),i.convertToFoundDocument(a.version,o).setHasCommittedMutations()}(r,e,t):r instanceof $t?function(s,i,a){if(!Rc(s.precondition,i))return void i.convertToUnknownDocument(a.version);let o=hy(s.fieldTransforms,i,a.transformResults),c=i.data;c.setAll(Vw(s)),c.setAll(o),i.convertToFoundDocument(a.version,c).setHasCommittedMutations()}(r,e,t):function(s,i,a){i.convertToNoDocument(a.version).setHasCommittedMutations()}(0,e,t)}function co(r,e,t,n){return r instanceof Dr?function(i,a,o,c){if(!Rc(i.precondition,a))return o;let l=i.value.clone(),B=fy(i.fieldTransforms,c,a);return l.setAll(B),a.convertToFoundDocument(a.version,l).setHasLocalMutations(),null}(r,e,t,n):r instanceof $t?function(i,a,o,c){if(!Rc(i.precondition,a))return o;let l=fy(i.fieldTransforms,c,a),B=a.data;return B.setAll(Vw(i)),B.setAll(l),a.convertToFoundDocument(a.version,B).setHasLocalMutations(),o===null?null:o.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(f=>f.field))}(r,e,t,n):function(i,a,o){return Rc(i.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):o}(r,e,t)}function tv(r,e){let t=null;for(let n of r.fieldTransforms){let s=e.data.field(n.field),i=Ow(n.transform,s||null);i!=null&&(t===null&&(t=je.empty()),t.set(n.field,i))}return t||null}function By(r,e){return r.type===e.type&&!!r.key.isEqual(e.key)&&!!r.precondition.isEqual(e.precondition)&&!!function(n,s){return n===void 0&&s===void 0||!(!n||!s)&&Ti(n,s,(i,a)=>Zb(i,a))}(r.fieldTransforms,e.fieldTransforms)&&(r.type===0?r.value.isEqual(e.value):r.type!==1||r.data.isEqual(e.data)&&r.fieldMask.isEqual(e.fieldMask))}var Dr=class extends Oi{constructor(e,t,n,s=[]){super(),this.key=e,this.value=t,this.precondition=n,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}},$t=class extends Oi{constructor(e,t,n,s,i=[]){super(),this.key=e,this.data=t,this.fieldMask=n,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}};function Vw(r){let e=new Map;return r.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){let n=r.data.field(t);e.set(t,n)}}),e}function hy(r,e,t){let n=new Map;q(r.length===t.length,32656,{Ce:t.length,Fe:r.length});for(let s=0;s<t.length;s++){let i=r[s],a=i.transform,o=e.data.field(i.field);n.set(i.field,Xb(a,o,t[s]))}return n}function fy(r,e,t){let n=new Map;for(let s of r){let i=s.transform,a=t.data.field(s.field);n.set(s.field,Yb(i,a,e))}return n}var zn=class extends Oi{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},Ao=class extends Oi{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yt=class{constructor(e,t){this.position=e,this.inclusive=t}};function dy(r,e,t){let n=0;for(let s=0;s<r.position.length;s++){let i=e[s],a=r.position[s];if(i.field.isKeyField()?n=z.comparator(z.fromName(a.referenceValue),t.key):n=ft(a,t.data.field(i.field)),i.dir==="desc"&&(n*=-1),n!==0)break}return n}function py(r,e){if(r===null)return e===null;if(e===null||r.inclusive!==e.inclusive||r.position.length!==e.position.length)return!1;for(let t=0;t<r.position.length;t++)if(!qt(r.position[t],e.position[t]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qc=class{},de=class r extends qc{constructor(e,t,n){super(),this.field=e,this.op=t,this.value=n}static create(e,t,n){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,n):new _f(e,t,n):t==="array-contains"?new Df(e,n):t==="in"?new jc(e,n):t==="not-in"?new If(e,n):t==="array-contains-any"?new Tf(e,n):new r(e,t,n)}static createKeyFieldInFilter(e,t,n){return t==="in"?new yf(e,n):new wf(e,n)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(ft(t,this.value)):t!==null&&Ue(this.value)===Ue(t)&&this.matchesComparison(ft(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return Y(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},Ce=class r extends qc{constructor(e,t){super(),this.filters=e,this.op=t,this.Oe=null}static create(e,t){return new r(e,t)}matches(e){return xi(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.Oe!==null||(this.Oe=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.Oe}getFilters(){return Object.assign([],this.filters)}};function xi(r){return r.op==="and"}function mf(r){return r.op==="or"}function Sg(r){return Mw(r)&&xi(r)}function Mw(r){for(let e of r.filters)if(e instanceof Ce)return!1;return!0}function Ef(r){if(r instanceof de)return r.field.canonicalString()+r.op.toString()+Pi(r.value);if(Sg(r))return r.filters.map(e=>Ef(e)).join(",");{let e=r.filters.map(t=>Ef(t)).join(",");return`${r.op}(${e})`}}function Gw(r,e){return r instanceof de?function(n,s){return s instanceof de&&n.op===s.op&&n.field.isEqual(s.field)&&qt(n.value,s.value)}(r,e):r instanceof Ce?function(n,s){return s instanceof Ce&&n.op===s.op&&n.filters.length===s.filters.length?n.filters.reduce((i,a,o)=>i&&Gw(a,s.filters[o]),!0):!1}(r,e):void Y(19439)}function Uw(r,e){let t=r.filters.concat(e);return Ce.create(t,r.op)}function Hw(r){return r instanceof de?function(t){return`${t.field.canonicalString()} ${t.op} ${Pi(t.value)}`}(r):r instanceof Ce?function(t){return t.op.toString()+" {"+t.getFilters().map(Hw).join(" ,")+"}"}(r):"Filter"}var _f=class extends de{constructor(e,t,n){super(e,t,n),this.key=z.fromName(n.referenceValue)}matches(e){let t=z.comparator(e.key,this.key);return this.matchesComparison(t)}},yf=class extends de{constructor(e,t){super(e,"in",t),this.keys=qw("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}},wf=class extends de{constructor(e,t){super(e,"not-in",t),this.keys=qw("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}};function qw(r,e){return(e.arrayValue?.values||[]).map(t=>z.fromName(t.referenceValue))}var Df=class extends de{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return yr(t)&&wo(t.arrayValue,this.value)}},jc=class extends de{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&wo(this.value.arrayValue,t)}},If=class extends de{constructor(e,t){super(e,"not-in",t)}matches(e){if(wo(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!wo(this.value.arrayValue,t)}},Tf=class extends de{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!yr(t)||!t.arrayValue.values)&&t.arrayValue.values.some(n=>wo(this.value.arrayValue,n))}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ir=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function nv(r,e){return r.dir===e.dir&&r.field.isEqual(e.field)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var te=class r{static fromTimestamp(e){return new r(e)}static min(){return new r(new Te(0,0))}static max(){return new r(new Te(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Je=class r{constructor(e,t,n,s,i,a,o){this.key=e,this.documentType=t,this.version=n,this.readTime=s,this.createTime=i,this.data=a,this.documentState=o}static newInvalidDocument(e){return new r(e,0,te.min(),te.min(),te.min(),je.empty(),0)}static newFoundDocument(e,t,n,s){return new r(e,1,t,te.min(),n,s,0)}static newNoDocument(e,t){return new r(e,2,t,te.min(),te.min(),je.empty(),0)}static newUnknownDocument(e,t){return new r(e,3,t,te.min(),te.min(),je.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(te.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=je.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=je.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=te.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof r&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new r(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fi=-1,xs=class{constructor(e,t,n,s){this.indexId=e,this.collectionGroup=t,this.fields=n,this.indexState=s}};function Af(r){return r.fields.find(e=>e.kind===2)}function us(r){return r.fields.filter(e=>e.kind!==2)}xs.UNKNOWN_ID=-1;var ys=class{constructor(e,t){this.fieldPath=e,this.kind=t}};var Li=class r{constructor(e,t){this.sequenceNumber=e,this.offset=t}static empty(){return new r(0,Kt.min())}};function jw(r,e){let t=r.toTimestamp().seconds,n=r.toTimestamp().nanoseconds+1,s=te.fromTimestamp(n===1e9?new Te(t+1,0):new Te(t,n));return new Kt(s,z.empty(),e)}function Kw(r){return new Kt(r.readTime,r.key,Fi)}var Kt=class r{constructor(e,t,n){this.readTime=e,this.documentKey=t,this.largestBatchId=n}static min(){return new r(te.min(),z.empty(),Fi)}static max(){return new r(te.max(),z.empty(),Fi)}};function Rg(r,e){let t=r.readTime.compareTo(e.readTime);return t!==0?t:(t=z.comparator(r.documentKey,e.documentKey),t!==0?t:ae(r.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bf=class{constructor(e,t=null,n=[],s=[],i=null,a=null,o=null){this.path=e,this.collectionGroup=t,this.orderBy=n,this.filters=s,this.limit=i,this.startAt=a,this.endAt=o,this.Me=null}};function vf(r,e=null,t=[],n=[],s=null,i=null,a=null){return new bf(r,e,t,n,s,i,a)}function Kc(r){let e=X(r);if(e.Me===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(n=>Ef(n)).join(","),t+="|ob:",t+=e.orderBy.map(n=>function(i){return i.field.canonicalString()+i.dir}(n)).join(","),uu(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(n=>Pi(n)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(n=>Pi(n)).join(",")),e.Me=t}return e.Me}function Pg(r,e){if(r.limit!==e.limit||r.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<r.orderBy.length;t++)if(!nv(r.orderBy[t],e.orderBy[t]))return!1;if(r.filters.length!==e.filters.length)return!1;for(let t=0;t<r.filters.length;t++)if(!Gw(r.filters[t],e.filters[t]))return!1;return r.collectionGroup===e.collectionGroup&&!!r.path.isEqual(e.path)&&!!py(r.startAt,e.startAt)&&py(r.endAt,e.endAt)}function Sn(r){return!!r.isCorePipeline}function Ng(r){return!!r.path&&z.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}function Jc(r,e){return r.filters.filter(t=>t instanceof de&&t.field.isEqual(e))}function gy(r,e,t){let n=Un,s=!0;for(let i of Jc(r,e)){let a=Un,o=!0;switch(i.op){case"<":case"<=":a=Qb(i.value);break;case"==":case"in":case">=":a=i.value;break;case">":a=i.value,o=!1;break;case"!=":case"not-in":a=Ag}uy({value:n,inclusive:s},{value:a,inclusive:o})<0&&(n=a,s=o)}if(t!==null){for(let i=0;i<r.orderBy.length;++i)if(r.orderBy[i].field.isEqual(e)){let a=t.position[i];uy({value:n,inclusive:s},{value:a,inclusive:t.inclusive})<0&&(n=a,s=t.inclusive);break}}return{value:n,inclusive:s}}function Cy(r,e,t){let n=ps,s=!0;for(let i of Jc(r,e)){let a=ps,o=!0;switch(i.op){case">=":case">":a=$b(i.value),o=!1;break;case"==":case"in":case"<=":a=i.value;break;case"<":a=i.value,o=!1;break;case"!=":case"not-in":a=bg}cy({value:n,inclusive:s},{value:a,inclusive:o})>0&&(n=a,s=o)}if(t!==null){for(let i=0;i<r.orderBy.length;++i)if(r.orderBy[i].field.isEqual(e)){let a=t.position[i];cy({value:n,inclusive:s},{value:a,inclusive:t.inclusive})>0&&(n=a,s=t.inclusive);break}}return{value:n,inclusive:s}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wn=class{constructor(e,t=null,n=[],s=[],i=null,a="F",o=null,c=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=n,this.filters=s,this.limit=i,this.limitType=a,this.startAt=o,this.endAt=c,this.Ne=null,this.Be=null,this.Le=null,this.startAt,this.endAt}};function Jw(r,e,t,n,s,i,a,o){return new Wn(r,e,t,n,s,i,a,o)}function ra(r){return new Wn(r)}function my(r){return r.filters.length===0&&r.limit===null&&r.startAt==null&&r.endAt==null&&(r.explicitOrderBy.length===0||r.explicitOrderBy.length===1&&r.explicitOrderBy[0].field.isKeyField())}function rv(r){return z.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}function Xl(r){return r.collectionGroup!==null}function ws(r){let e=X(r);if(e.Ne===null){e.Ne=[];let t=new Set;for(let i of e.explicitOrderBy)e.Ne.push(i),t.add(i.field.canonicalString());let n=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let o=new Ee(Ge.comparator);return a.filters.forEach(c=>{c.getFlattenedFilters().forEach(l=>{l.isInequality()&&(o=o.add(l.field))})}),o})(e).forEach(i=>{t.has(i.canonicalString())||i.isKeyField()||e.Ne.push(new Ir(i,n))}),t.has(Ge.keyField().canonicalString())||e.Ne.push(new Ir(Ge.keyField(),n))}return e.Ne}function Ft(r){let e=X(r);return e.Be||(e.Be=zw(e,ws(r))),e.Be}function sv(r){let e=X(r);return e.Le||(e.Le=zw(e,r.explicitOrderBy)),e.Le}function zw(r,e){if(r.limitType==="F")return vf(r.path,r.collectionGroup,e,r.filters,r.limit,r.startAt,r.endAt);{e=e.map(s=>{let i=s.dir==="desc"?"asc":"desc";return new Ir(s.field,i)});let t=r.endAt?new Yt(r.endAt.position,r.endAt.inclusive):null,n=r.startAt?new Yt(r.startAt.position,r.startAt.inclusive):null;return vf(r.path,r.collectionGroup,e,r.filters,r.limit,t,n)}}function Zl(r,e){let t=r.filters.concat([e]);return new Wn(r.path,r.collectionGroup,r.explicitOrderBy.slice(),t,r.limit,r.limitType,r.startAt,r.endAt)}function Ww(r,e){let t=r.explicitOrderBy.concat([e]);return new Wn(r.path,r.collectionGroup,t,r.filters.slice(),r.limit,r.limitType,r.startAt,r.endAt)}function bo(r,e,t){return new Wn(r.path,r.collectionGroup,r.explicitOrderBy.slice(),r.filters.slice(),e,t,r.startAt,r.endAt)}function Qw(r,e){return new Wn(r.path,r.collectionGroup,r.explicitOrderBy.slice(),r.filters.slice(),r.limit,r.limitType,e,r.endAt)}function iv(r,e){return Pg(Ft(r),Ft(e))&&r.limitType===e.limitType}function lo(r){return`Query(target=${function(t){let n=t.path.canonicalString();return t.collectionGroup!==null&&(n+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(n+=`, filters: [${t.filters.map(s=>Hw(s)).join(", ")}]`),uu(t.limit)||(n+=", limit: "+t.limit),t.orderBy.length>0&&(n+=`, orderBy: [${t.orderBy.map(s=>function(a){return`${a.field.canonicalString()} (${a.dir})`}(s)).join(", ")}]`),t.startAt&&(n+=", startAt: ",n+=t.startAt.inclusive?"b:":"a:",n+=t.startAt.position.map(s=>Pi(s)).join(",")),t.endAt&&(n+=", endAt: ",n+=t.endAt.inclusive?"a:":"b:",n+=t.endAt.position.map(s=>Pi(s)).join(",")),`Target(${n})`}(Ft(r))}; limitType=${r.limitType})`}function eB(r,e){return e.isFoundDocument()&&function(n,s){let i=s.key.path;return n.collectionGroup!==null?s.key.hasCollectionId(n.collectionGroup)&&n.path.isPrefixOf(i):z.isDocumentKey(n.path)?n.path.isEqual(i):n.path.isImmediateParentOf(i)}(r,e)&&function(n,s){for(let i of ws(n))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0}(r,e)&&function(n,s){for(let i of n.filters)if(!i.matches(s))return!1;return!0}(r,e)&&function(n,s){return!(n.startAt&&!function(a,o,c){let l=dy(a,o,c);return a.inclusive?l<=0:l<0}(n.startAt,ws(n),s)||n.endAt&&!function(a,o,c){let l=dy(a,o,c);return a.inclusive?l>=0:l>0}(n.endAt,ws(n),s))}(r,e)}function Og(r){return(e,t)=>{let n=!1;for(let s of ws(r)){let i=av(s,e,t);if(i!==0)return i;n=n||s.field.isKeyField()}return 0}}function av(r,e,t){let n=r.field.isKeyField()?z.comparator(e.key,t.key):function(i,a,o){let c=a.data.field(i),l=o.data.field(i);return c!==null&&l!==null?ft(c,l):Y(42886)}(r.field,e,t);switch(r.dir){case"asc":return n;case"desc":return-1*n;default:return Y(19790,{direction:r.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Sf=class{constructor(e,t){this.count=e,this.unchangedNames=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ke,ge;function $w(r){switch(r){case x.OK:return Y(64938);case x.CANCELLED:case x.UNKNOWN:case x.DEADLINE_EXCEEDED:case x.RESOURCE_EXHAUSTED:case x.INTERNAL:case x.UNAVAILABLE:case x.UNAUTHENTICATED:return!1;case x.INVALID_ARGUMENT:case x.NOT_FOUND:case x.ALREADY_EXISTS:case x.PERMISSION_DENIED:case x.FAILED_PRECONDITION:case x.ABORTED:case x.OUT_OF_RANGE:case x.UNIMPLEMENTED:case x.DATA_LOSS:return!0;default:return Y(15467,{code:r})}}function Yw(r){if(r===void 0)return xe("GRPC error has no .code"),x.UNKNOWN;switch(r){case ke.OK:return x.OK;case ke.CANCELLED:return x.CANCELLED;case ke.UNKNOWN:return x.UNKNOWN;case ke.DEADLINE_EXCEEDED:return x.DEADLINE_EXCEEDED;case ke.RESOURCE_EXHAUSTED:return x.RESOURCE_EXHAUSTED;case ke.INTERNAL:return x.INTERNAL;case ke.UNAVAILABLE:return x.UNAVAILABLE;case ke.UNAUTHENTICATED:return x.UNAUTHENTICATED;case ke.INVALID_ARGUMENT:return x.INVALID_ARGUMENT;case ke.NOT_FOUND:return x.NOT_FOUND;case ke.ALREADY_EXISTS:return x.ALREADY_EXISTS;case ke.PERMISSION_DENIED:return x.PERMISSION_DENIED;case ke.FAILED_PRECONDITION:return x.FAILED_PRECONDITION;case ke.ABORTED:return x.ABORTED;case ke.OUT_OF_RANGE:return x.OUT_OF_RANGE;case ke.UNIMPLEMENTED:return x.UNIMPLEMENTED;case ke.DATA_LOSS:return x.DATA_LOSS;default:return Y(39323,{code:r})}}(ge=ke||(ke={}))[ge.OK=0]="OK",ge[ge.CANCELLED=1]="CANCELLED",ge[ge.UNKNOWN=2]="UNKNOWN",ge[ge.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ge[ge.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ge[ge.NOT_FOUND=5]="NOT_FOUND",ge[ge.ALREADY_EXISTS=6]="ALREADY_EXISTS",ge[ge.PERMISSION_DENIED=7]="PERMISSION_DENIED",ge[ge.UNAUTHENTICATED=16]="UNAUTHENTICATED",ge[ge.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ge[ge.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ge[ge.ABORTED=10]="ABORTED",ge[ge.OUT_OF_RANGE=11]="OUT_OF_RANGE",ge[ge.UNIMPLEMENTED=12]="UNIMPLEMENTED",ge[ge.INTERNAL=13]="INTERNAL",ge[ge.UNAVAILABLE=14]="UNAVAILABLE",ge[ge.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xt=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),n=this.inner[t];if(n!==void 0){for(let[s,i]of n)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){let n=this.mapKeyFn(e),s=this.inner[n];if(s===void 0)return this.inner[n]=[[e,t]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,t]);s.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),n=this.inner[t];if(n===void 0)return!1;for(let s=0;s<n.length;s++)if(this.equalsFn(n[s][0],e))return n.length===1?delete this.inner[t]:n.splice(s,1),this.innerSize--,!0;return!1}forEach(e){Fr(this.inner,(t,n)=>{for(let[s,i]of n)e(s,i)})}isEmpty(){return lw(this.inner)}size(){return this.innerSize}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ov=new be(z.comparator);function Ke(){return ov}var Xw=new be(z.comparator);function ls(...r){let e=Xw;for(let t of r)e=e.insert(t.key,t);return e}function Zw(r){let e=Xw;return r.forEach((t,n)=>e=e.insert(t,n.overlayedDocument)),e}function Ut(){return Bo()}function eD(){return Bo()}function Bo(){return new Xt(r=>r.toString(),(r,e)=>r.isEqual(e))}var uv=new be(z.comparator),cv=new Ee(z.comparator);function ue(...r){let e=cv;for(let t of r)e=e.add(t);return e}var lv=new Ee(ae);function xg(){return lv}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bv=null;/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hv(){return new TextEncoder}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fv=new An([4294967295,4294967295],0);function Ey(r){let e=hv().encode(r),t=new Vh;return t.update(e),new Uint8Array(t.digest())}function _y(r){let e=new DataView(r.buffer),t=e.getUint32(0,!0),n=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new An([t,n],0),new An([s,i],0)]}var Rf=class r{constructor(e,t,n){if(this.bitmap=e,this.padding=t,this.hashCount=n,t<0||t>=8)throw new gs(`Invalid padding: ${t}`);if(n<0)throw new gs(`Invalid hash count: ${n}`);if(e.length>0&&this.hashCount===0)throw new gs(`Invalid hash count: ${n}`);if(e.length===0&&t!==0)throw new gs(`Invalid padding when bitmap length is 0: ${t}`);this.$e=8*e.length-t,this.Ue=An.fromNumber(this.$e)}ke(e,t,n){let s=e.add(t.multiply(An.fromNumber(n)));return s.compare(fv)===1&&(s=new An([s.getBits(0),s.getBits(1)],0)),s.modulo(this.Ue).toNumber()}Qe(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.$e===0)return!1;let t=Ey(e),[n,s]=_y(t);for(let i=0;i<this.hashCount;i++){let a=this.ke(n,s,i);if(!this.Qe(a))return!1}return!0}static create(e,t,n){let s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),a=new r(i,s,t);return n.forEach(o=>a.insert(o)),a}insert(e){if(this.$e===0)return;let t=Ey(e),[n,s]=_y(t);for(let i=0;i<this.hashCount;i++){let a=this.ke(n,s,i);this.qe(a)}}qe(e){let t=Math.floor(e/8),n=e%8;this.bitmap[t]|=1<<n}},gs=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ki=class r{constructor(e,t,n,s,i,a){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=n,this.documentUpdates=s,this.augmentedDocumentUpdates=i,this.resolvedLimboDocuments=a}static createSynthesizedRemoteEventForCurrentChange(e,t,n){let s=new Map;return s.set(e,vo.createSynthesizedTargetChangeForCurrentChange(e,t,n)),new r(te.min(),s,new be(ae),Ke(),Ke(),ue())}},vo=class r{constructor(e,t,n,s,i){this.resumeToken=e,this.current=t,this.addedDocuments=n,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,n){return new r(n,t,ue(),ue(),ue())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Di=class{constructor(e,t,n,s){this.Ke=e,this.removedTargetIds=t,this.key=n,this.We=s}},zc=class{constructor(e,t){this.targetId=e,this.Ge=t}},Wc=class{constructor(e,t,n=ye.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=t,this.resumeToken=n,this.cause=s}},Qc=class{constructor(e){this.targetId=e,this.je=0,this.ze=yy(),this.He=ye.EMPTY_BYTE_STRING,this.Je=!1,this.Ye=!0}get current(){return this.Je}get resumeToken(){return this.He}get Ze(){return this.je!==0}get Xe(){return this.Ye}et(e){e.approximateByteSize()>0&&(this.Ye=!0,this.He=e)}tt(){let e=ue(),t=ue(),n=ue();return this.ze.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:t=t.add(s);break;case 1:n=n.add(s);break;default:Y(38017,{changeType:i})}}),new vo(this.He,this.Je,e,t,n)}nt(){this.Ye=!1,this.ze=yy()}rt(e,t){this.Ye=!0,this.ze=this.ze.insert(e,t)}it(e){this.Ye=!0,this.ze=this.ze.remove(e)}st(){this.je+=1}_t(){this.je-=1,q(this.je>=0,3241,{je:this.je,targetId:this.targetId})}ot(){this.Ye=!0,this.Je=!0}},to="WatchChangeAggregator",Pf=class{constructor(e){this.ut=e,this.ct=new Map,this.lt=Ke(),this.Et=yc(),this.ht=Ke(),this.Tt=yc(),this.Pt=new be(ae)}It(e){for(let t of e.Ke)e.We&&e.We.isFoundDocument()?this.Rt(t,e.We):this.At(t,e.key,e.We);for(let t of e.removedTargetIds)this.At(t,e.key,e.We)}Vt(e){this.forEachTarget(e,t=>{let n=this.ct.get(t);if(n)switch(e.state){case 0:this.dt(t)&&n.et(e.resumeToken);break;case 1:n._t(),n.Ze||n.nt(),n.et(e.resumeToken);break;case 2:n._t(),n.Ze||this.removeTarget(t);break;case 3:this.dt(t)&&(n.ot(),n.et(e.resumeToken));break;case 4:this.dt(t)&&(this.ft(t),n.et(e.resumeToken));break;default:Y(56790,{state:e.state})}else U(to,`handleTargetChange received targetChange for untracked target ID (${t}) with state (${e.state})`)})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ct.forEach((n,s)=>{this.dt(s)&&t(s)})}gt(e){return Sn(e)?e.getPipelineSourceType()==="documents"&&e.getPipelineDocuments()?.length===1:Ng(e)}yt(e){let t=e.targetId,n=e.Ge.count,s=this.wt(t);if(s){let i=s.target;if(this.gt(i))if(n===0){let a=new z(Sn(i)?he.fromString(i.getPipelineDocuments()[0]):i.path);this.At(t,a,Je.newNoDocument(a,te.min()))}else q(n===1,20013,"Single document existence filter with count: "+n);else{let a=this.bt(t);if(a!==n){let o=this.St(e),c=o?this.xt(o,e,a):1;if(c!==0){this.ft(t);let l=c===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Pt=this.Pt.insert(t,l)}Bv?.o(function(B,f,g,_,p){let A={localCacheCount:B,existenceFilterCount:f.count,databaseId:g.database,projectId:g.projectId},R=f.unchangedNames;return R&&(A.bloomFilter={applied:p===0,hashCount:R?.hashCount??0,bitmapLength:R?.bits?.bitmap?.length??0,padding:R?.bits?.padding??0,mightContain:H=>_?.mightContain(H)??!1}),A}(a,e.Ge,this.ut.vt(),o,c))}}}}St(e){let t=e.Ge.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:n="",padding:s=0},hashCount:i=0}=t,a,o;try{a=Wt(n).toUint8Array()}catch(c){if(c instanceof Gc)return kt("Decoding the base64 bloom filter in existence filter failed ("+c.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw c}try{o=new Rf(a,s,i)}catch(c){return kt(c instanceof gs?"BloomFilter error: ":"Applying bloom filter failed: ",c),null}return o.$e===0?null:o}xt(e,t,n){return t.Ge.count===n-this.Dt(e,t.targetId)?0:2}Dt(e,t){let n=this.ut.getRemoteKeysForTarget(t),s=0;return n.forEach(i=>{let a=this.ut.vt(),o=`projects/${a.projectId}/databases/${a.database}/documents/${i.path.canonicalString()}`;e.mightContain(o)||(this.At(t,i,null),s++)}),s}Ct(e){let t=new Map;this.ct.forEach((i,a)=>{let o=this.wt(a);if(o){if(i.current&&this.gt(o.target)){let c=Sn(o.target)?he.fromString(o.target.getPipelineDocuments()[0]):o.target.path,l=new z(c);this.Ft(l).has(a)||this.Ot(a,l)||this.At(a,l,Je.newNoDocument(l,e))}i.Xe&&(t.set(a,i.tt()),i.nt())}});let n=ue();this.Tt.forEach((i,a)=>{let o=!0;a.forEachWhile(c=>{let l=this.wt(c);return!l||l.purpose==="TargetPurposeLimboResolution"||(o=!1,!1)}),o&&(n=n.add(i))}),this.lt.forEach((i,a)=>a.setReadTime(e)),this.ht.forEach((i,a)=>a.setReadTime(e));let s=new ki(e,t,this.Pt,this.lt,this.ht,n);return this.lt=Ke(),this.Et=yc(),this.ht=Ke(),this.Tt=yc(),this.Pt=new be(ae),s}Rt(e,t){let n=this.ct.get(e);if(!n||!this.dt(e))return void U(to,`addDocumentToTarget received document for unknown inactive target (${e})`);let s=this.Ot(e,t.key)?2:0;n.rt(t.key,s),Sn(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t.key,t):this.lt=this.lt.insert(t.key,t),this.Et=this.Et.insert(t.key,this.Ft(t.key).add(e)),this.Tt=this.Tt.insert(t.key,this.Mt(t.key).add(e))}At(e,t,n){let s=this.ct.get(e);s&&this.dt(e)?(this.Ot(e,t)?s.rt(t,1):s.it(t),this.Tt=this.Tt.insert(t,this.Mt(t).delete(e)),this.Tt=this.Tt.insert(t,this.Mt(t).add(e)),n&&(Sn(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t,n):this.lt=this.lt.insert(t,n))):U(to,`removeDocumentFromTarget received document for unknown or inactive target (${e})`)}removeTarget(e){this.ct.delete(e)}bt(e){let t=this.ct.get(e);if(!t)return 0;let n=t.tt();return this.ut.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}st(e){let t=this.ct.get(e);t||(U(to,`recordPendingTargetRequest set up tracking for target ID ${e}`),t=new Qc(e),this.ct.set(e,t)),t.st()}Mt(e){let t=this.Tt.get(e);return t||(t=new Ee(ae),this.Tt=this.Tt.insert(e,t)),t}Ft(e){let t=this.Et.get(e);return t||(t=new Ee(ae),this.Et=this.Et.insert(e,t)),t}dt(e){let t=this.wt(e)!==null;return t||U(to,"Detected inactive target",e),t}wt(e){let t=this.ct.get(e);return t===void 0||t.Ze?null:this.ut.Nt(e)}ft(e){this.ct.set(e,new Qc(e)),this.ut.getRemoteKeysForTarget(e).forEach(t=>{this.At(e,t,null)})}Ot(e,t){return this.ut.getRemoteKeysForTarget(e).has(t)}};function yc(){return new be(z.comparator)}function yy(){return new be(z.comparator)}var dv={asc:"ASCENDING",desc:"DESCENDING"},pv={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},gv={and:"AND",or:"OR"},Nf=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function Of(r,e){return r.useProto3Json||uu(e)?e:{value:e}}function Ds(r,e){return r.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Fg(r){let e=Mn(r);return new Te(e.seconds,e.nanos)}function xf(r,e){return r.useProto3Json?e.toBase64():e.toUint8Array()}function Pc(r,e){return Ds(r,e.toTimestamp())}function st(r){return q(!!r,49232),te.fromTimestamp(Fg(r))}function Lg(r,e){return Ff(r,e).canonicalString()}function Ff(r,e){let t=function(s){return new he(["projects",s.projectId,"databases",s.database])}(r).child("documents");return e===void 0?t:t.child(e)}function tD(r){let e=he.fromString(r);return q(lD(e),10190,{key:e.toString()}),e}function Vi(r,e){return Lg(r.databaseId,e.path)}function On(r,e){let t=tD(e);if(t.get(1)!==r.databaseId.projectId)throw new G(x.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+r.databaseId.projectId);if(t.get(3)!==r.databaseId.database)throw new G(x.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+r.databaseId.database);return new z(sD(t))}function nD(r,e){return Lg(r.databaseId,e)}function rD(r){let e=tD(r);return e.length===4?he.emptyPath():sD(e)}function Lf(r){return new he(["projects",r.databaseId.projectId,"databases",r.databaseId.database]).canonicalString()}function sD(r){return q(r.length>4&&r.get(4)==="documents",29091,{key:r.toString()}),r.popFirst(5)}function wy(r,e,t){return{name:Vi(r,e),fields:t.value.mapValue.fields}}function Cv(r,e,t){let n=On(r,e.name),s=st(e.updateTime),i=e.createTime?st(e.createTime):te.min(),a=new je({mapValue:{fields:e.fields}}),o=Je.newFoundDocument(n,s,i,a);return t&&o.setHasCommittedMutations(),t?o.setHasCommittedMutations():o}function mv(r,e){return"found"in e?function(n,s){q(!!s.found,43571),s.found.name,s.found.updateTime;let i=On(n,s.found.name),a=st(s.found.updateTime),o=s.found.createTime?st(s.found.createTime):te.min(),c=new je({mapValue:{fields:s.found.fields}});return Je.newFoundDocument(i,a,o,c)}(r,e):"missing"in e?function(n,s){q(!!s.missing,3894),q(!!s.readTime,22933);let i=On(n,s.missing),a=st(s.readTime);return Je.newNoDocument(i,a)}(r,e):Y(7234,{result:e})}function Ev(r,e){let t;if("targetChange"in e){e.targetChange;let n=function(l){return l==="NO_CHANGE"?0:l==="ADD"?1:l==="REMOVE"?2:l==="CURRENT"?3:l==="RESET"?4:Y(39313,{state:l})}(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=function(l,B){return l.useProto3Json?(q(B===void 0||typeof B=="string",58123),ye.fromBase64String(B||"")):(q(B===void 0||B instanceof Buffer||B instanceof Uint8Array,16193),ye.fromUint8Array(B||new Uint8Array))}(r,e.targetChange.resumeToken),a=e.targetChange.cause,o=a&&function(l){let B=l.code===void 0?x.UNKNOWN:Yw(l.code);return new G(B,l.message||"")}(a);t=new Wc(n,s,i,o||null)}else if("documentChange"in e){e.documentChange;let n=e.documentChange;n.document,n.document.name,n.document.updateTime;let s=On(r,n.document.name),i=st(n.document.updateTime),a=n.document.createTime?st(n.document.createTime):te.min(),o=new je({mapValue:{fields:n.document.fields}}),c=Je.newFoundDocument(s,i,a,o),l=n.targetIds||[],B=n.removedTargetIds||[];t=new Di(l,B,c.key,c)}else if("documentDelete"in e){e.documentDelete;let n=e.documentDelete;n.document;let s=On(r,n.document),i=n.readTime?st(n.readTime):te.min(),a=Je.newNoDocument(s,i),o=n.removedTargetIds||[];t=new Di([],o,a.key,a)}else if("documentRemove"in e){e.documentRemove;let n=e.documentRemove;n.document;let s=On(r,n.document),i=n.removedTargetIds||[];t=new Di([],i,s,null)}else{if(!("filter"in e))return Y(11601,{Bt:e});{e.filter;let n=e.filter;n.targetId;let{count:s=0,unchangedNames:i}=n,a=new Sf(s,i),o=n.targetId;t=new zc(o,a)}}return t}function So(r,e){let t;if(e instanceof Dr)t={update:wy(r,e.key,e.value)};else if(e instanceof zn)t={delete:Vi(r,e.key)};else if(e instanceof $t)t={update:wy(r,e.key,e.data),updateMask:Av(e.fieldMask)};else{if(!(e instanceof Ao))return Y(16599,{Lt:e.type});t={verify:Vi(r,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(n=>function(i,a){let o=a.transform;if(o instanceof wr)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(o instanceof jn)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:o.elements}};if(o instanceof Kn)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:o.elements}};if(o instanceof Jn)return{fieldPath:a.field.canonicalString(),increment:o.De};if(o instanceof Ps)return{fieldPath:a.field.canonicalString(),minimum:o.De};if(o instanceof Ns)return{fieldPath:a.field.canonicalString(),maximum:o.De};throw Y(20930,{transform:a.transform})}(0,n))),e.precondition.isNone||(t.currentDocument=function(s,i){return i.updateTime!==void 0?{updateTime:Pc(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:Y(27497)}(r,e.precondition)),t}function kf(r,e){let t=e.currentDocument?function(i){return i.updateTime!==void 0?Re.updateTime(st(i.updateTime)):i.exists!==void 0?Re.exists(i.exists):Re.none()}(e.currentDocument):Re.none(),n=e.updateTransforms?e.updateTransforms.map(s=>function(a,o){let c=null;if("setToServerValue"in o)q(o.setToServerValue==="REQUEST_TIME",16630,{proto:o}),c=new wr;else if("appendMissingElements"in o){let B=o.appendMissingElements.values||[];c=new jn(B)}else if("removeAllFromArray"in o){let B=o.removeAllFromArray.values||[];c=new Kn(B)}else"increment"in o?c=new Jn(a,o.increment):"minimum"in o?c=new Ps(a,o.minimum):"maximum"in o?c=new Ns(a,o.maximum):Y(16584,{proto:o});let l=Ge.fromServerFormat(o.fieldPath);return new Os(l,c)}(r,s)):[];if(e.update){e.update.name;let s=On(r,e.update.name),i=new je({mapValue:{fields:e.update.fields}});if(e.updateMask){let a=function(c){let l=c.fieldPaths||[];return new Ot(l.map(B=>Ge.fromServerFormat(B)))}(e.updateMask);return new $t(s,i,a,t,n)}return new Dr(s,i,t,n)}if(e.delete){let s=On(r,e.delete);return new zn(s,t)}if(e.verify){let s=On(r,e.verify);return new Ao(s,t)}return Y(1463,{proto:e})}function _v(r,e){return r&&r.length>0?(q(e!==void 0,14353),r.map(t=>function(s,i){let a=s.updateTime?st(s.updateTime):st(i);return a.isEqual(te.min())&&(a=st(i)),new Cf(a,s.transformResults||[])}(t,e))):[]}function iD(r,e){return{documents:[nD(r,e.path)]}}function kg(r,e){let t={structuredQuery:{}},n=e.path,s;e.collectionGroup!==null?(s=n,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=n.popLast(),t.structuredQuery.from=[{collectionId:n.lastSegment()}]),t.parent=nD(r,s);let i=function(l){if(l.length!==0)return cD(Ce.create(l,"and"))}(e.filters);i&&(t.structuredQuery.where=i);let a=function(l){if(l.length!==0)return l.map(B=>function(g){return{field:pr(g.field),direction:Dv(g.dir)}}(B))}(e.orderBy);a&&(t.structuredQuery.orderBy=a);let o=Of(r,e.limit);return o!==null&&(t.structuredQuery.limit=o),e.startAt&&(t.structuredQuery.startAt=function(l){return{before:l.inclusive,values:l.position}}(e.startAt)),e.endAt&&(t.structuredQuery.endAt=function(l){return{before:!l.inclusive,values:l.position}}(e.endAt)),{$t:t,parent:s}}function yv(r,e,t,n){let{$t:s,parent:i}=kg(r,e),a={},o=[],c=0;return t.forEach(l=>{let B=n?l.alias:"aggregate_"+c++;a[B]=l.alias,l.aggregateType==="count"?o.push({alias:B,count:{}}):l.aggregateType==="avg"?o.push({alias:B,avg:{field:pr(l.fieldPath)}}):l.aggregateType==="sum"&&o.push({alias:B,sum:{field:pr(l.fieldPath)}})}),{request:{structuredAggregationQuery:{aggregations:o,structuredQuery:s.structuredQuery},parent:s.parent},Ut:a,parent:i}}function aD(r){let e=rD(r.parent),t=r.structuredQuery,n=t.from?t.from.length:0,s=null;if(n>0){q(n===1,65062);let B=t.from[0];B.allDescendants?s=B.collectionId:e=e.child(B.collectionId)}let i=[];t.where&&(i=function(f){let g=uD(f);return g instanceof Ce&&Sg(g)?g.getFilters():[g]}(t.where));let a=[];t.orderBy&&(a=function(f){return f.map(g=>function(p){return new Ir(mi(p.field),function(R){switch(R){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(p.direction))}(g))}(t.orderBy));let o=null;t.limit&&(o=function(f){let g;return g=typeof f=="object"?f.value:f,uu(g)?null:g}(t.limit));let c=null;t.startAt&&(c=function(f){let g=!!f.before,_=f.values||[];return new Yt(_,g)}(t.startAt));let l=null;return t.endAt&&(l=function(f){let g=!f.before,_=f.values||[];return new Yt(_,g)}(t.endAt)),Jw(e,s,a,i,o,"F",c,l)}function wv(r,e){let t=function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return Y(28987,{purpose:s})}}(e.purpose);return t==null?null:{"goog-listen-tags":t}}function oD(r,e){return{structuredPipeline:{pipeline:{stages:e.stages.map(t=>t._toProto(r))}}}}function uD(r){return r.unaryFilter!==void 0?function(t){switch(t.unaryFilter.op){case"IS_NAN":let n=mi(t.unaryFilter.field);return de.create(n,"==",{doubleValue:NaN});case"IS_NULL":let s=mi(t.unaryFilter.field);return de.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let i=mi(t.unaryFilter.field);return de.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=mi(t.unaryFilter.field);return de.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return Y(61313);default:return Y(60726)}}(r):r.fieldFilter!==void 0?function(t){return de.create(mi(t.fieldFilter.field),function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return Y(58110);default:return Y(50506)}}(t.fieldFilter.op),t.fieldFilter.value)}(r):r.compositeFilter!==void 0?function(t){return Ce.create(t.compositeFilter.filters.map(n=>uD(n)),function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return Y(1026)}}(t.compositeFilter.op))}(r):Y(30097,{filter:r})}function Dv(r){return dv[r]}function Iv(r){return pv[r]}function Tv(r){return gv[r]}function pr(r){return{fieldPath:r.canonicalString()}}function mi(r){return Ge.fromServerFormat(r.fieldPath)}function cD(r){return r instanceof de?function(t){if(t.op==="=="){if(rt(t.value))return{unaryFilter:{field:pr(t.field),op:"IS_NAN"}};if(xt(t.value))return{unaryFilter:{field:pr(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(rt(t.value))return{unaryFilter:{field:pr(t.field),op:"IS_NOT_NAN"}};if(xt(t.value))return{unaryFilter:{field:pr(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:pr(t.field),op:Iv(t.op),value:t.value}}}(r):r instanceof Ce?function(t){let n=t.getFilters().map(s=>cD(s));return n.length===1?n[0]:{compositeFilter:{op:Tv(t.op),filters:n}}}(r):Y(54877,{filter:r})}function Av(r){let e=[];return r.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function lD(r){return r.length>=4&&r.get(0)==="projects"&&r.get(2)==="databases"}function BD(r){return!!r&&typeof r._toProto=="function"&&r._protoValueType==="ProtoValue"}function Ro(r,e){let t={fields:{}};return e.forEach((n,s)=>{if(typeof s!="string")throw new Error(`Cannot encode map with non-string key: ${s}`);t.fields[s]=n._toProto(r)}),{mapValue:t}}function $c(r){return{stringValue:r}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tB(r){return new Nf(r,!0)}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mi=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gi=class{constructor(e,t){if(this.seconds=e,this.increment=t,!Number.isInteger(e)||e<0||e>4294967295)throw new Error("BsonTimestamp 'seconds' must be in the range of a 32-bit unsigned integer (0-4294967295).");if(!Number.isInteger(t)||t<0||t>4294967295)throw new Error("BsonTimestamp 'increment' must be in the range of a 32-bit unsigned integer (0-4294967295).")}isEqual(e){return this.seconds===e.seconds&&this.increment===e.increment}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qt=class r{constructor(e,t=0){if(this.subtype=t,!Number.isInteger(t)||t<0||t>255)throw new G(x.INVALID_ARGUMENT,"The subtype for Bytes must be a value in the inclusive [0, 255] range.");this._byteString=e}static fromBase64String(e,t=0){try{return new r(ye.fromBase64String(e),t)}catch(n){throw new G(x.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e,t=0){return new r(ye.fromUint8Array(e),t)}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}get data(){return this.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+", subtype: "+this.subtype+")"}isEqual(e){return this.subtype===e.subtype&&this._byteString.isEqual(e._byteString)}toJSON(){let e={type:r._jsonSchemaVersion,bytes:this.toBase64()};return this.subtype!==0&&(e.subtype=this.subtype),e}static fromJSON(e){if(iu(e,r._jsonSchema)){let t=e.subtype??0;return r.fromBase64String(e.bytes,t)}}};Qt._jsonSchemaVersion="firestore/bytes/1.0",Qt._jsonSchema={type:Fe("string",Qt._jsonSchemaVersion),bytes:Fe("string"),subtype:{...Fe("number"),optional:!0}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ui=class{constructor(e){this.stringValue=e,this.value=_e.fromString(e)}isEqual(e){return!(!this.value.ue()||!e.value.ue())||this.value.compareTo(e.value)===0}toJSON(){return{kt:{stringValue:this.stringValue}}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dn=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new G(x.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Ge(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};function Vg(){return new dn(un)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pn=class{constructor(e){this._methodName=e}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xn=class r{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new G(x.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new G(x.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return ae(this._lat,e._lat)||ae(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:r._jsonSchemaVersion}}static fromJSON(e){if(iu(e,r._jsonSchema))return new r(e.latitude,e.longitude)}};xn._jsonSchemaVersion="firestore/geoPoint/1.0",xn._jsonSchema={type:Fe("string",xn._jsonSchemaVersion),latitude:Fe("number"),longitude:Fe("number")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hi=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fs=class r{constructor(){this.type="MaxKey"}static instance(){return r.MAX_KEY_VALUE_INSTANCE||(r.MAX_KEY_VALUE_INSTANCE=new r),r.MAX_KEY_VALUE_INSTANCE}};Fs.MAX_KEY_VALUE_INSTANCE=null;/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ls=class r{constructor(){this.type="MinKey"}static instance(){return r.MIN_KEY_VALUE_INSTANCE||(r.MIN_KEY_VALUE_INSTANCE=new r),r.MIN_KEY_VALUE_INSTANCE}};Ls.MIN_KEY_VALUE_INSTANCE=null;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Me=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};Me.UNAUTHENTICATED=new Me(null),Me.GOOGLE_CREDENTIALS=new Me("google-credentials-uid"),Me.FIRST_PARTY=new Me("first-party-uid"),Me.MOCK_USER=new Me("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var At=class{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yc=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},Xc=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(Me.UNAUTHENTICATED))}shutdown(){}},Vf=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable(()=>t(this.token.user))}shutdown(){this.changeListener=null}},Zc=class{constructor(e){this.Qt=e,this.currentUser=Me.UNAUTHENTICATED,this.qt=0,this.forceRefresh=!1,this.auth=null}start(e,t){q(this.Kt===void 0,42304);let n=this.qt,s=c=>this.qt!==n?(n=this.qt,t(c)):Promise.resolve(),i=new At;this.Kt=()=>{this.qt++,this.currentUser=this.Wt(),i.resolve(),i=new At,e.enqueueRetryable(()=>s(this.currentUser))};let a=()=>{let c=i;e.enqueueRetryable(async()=>{await c.promise,await s(this.currentUser)})},o=c=>{U("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=c,this.Kt&&(this.auth.addAuthTokenListener(this.Kt),a())};this.Qt.onInit(c=>o(c)),setTimeout(()=>{if(!this.auth){let c=this.Qt.getImmediate({optional:!0});c?o(c):(U("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new At)}},0),a()}getToken(){let e=this.qt,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(n=>this.qt!==e?(U("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):n?(q(typeof n.accessToken=="string",31837,{Gt:n}),new Yc(n.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.Kt&&this.auth.removeAuthTokenListener(this.Kt),this.Kt=void 0}Wt(){let e=this.auth&&this.auth.getUid();return q(e===null||typeof e=="string",2055,{jt:e}),new Me(e)}},Mf=class{constructor(e,t,n){this.zt=e,this.Ht=t,this.Jt=n,this.type="FirstParty",this.user=Me.FIRST_PARTY,this.Yt=new Map}Zt(){return this.Jt?this.Jt():null}get headers(){this.Yt.set("X-Goog-AuthUser",this.zt);let e=this.Zt();return e&&this.Yt.set("Authorization",e),this.Ht&&this.Yt.set("X-Goog-Iam-Authorization-Token",this.Ht),this.Yt}},Gf=class{constructor(e,t,n){this.zt=e,this.Ht=t,this.Jt=n}getToken(){return Promise.resolve(new Mf(this.zt,this.Ht,this.Jt))}start(e,t){e.enqueueRetryable(()=>t(Me.FIRST_PARTY))}shutdown(){}invalidateToken(){}},el=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},tl=class{constructor(e,t){this.Xt=t,this.forceRefresh=!1,this.appCheck=null,this.en=null,this.tn=null,St(e)&&e.settings.appCheckToken&&(this.tn=e.settings.appCheckToken)}start(e,t){q(this.Kt===void 0,3512);let n=i=>{if(i.error!=null)return U("FirebaseAppCheckTokenProvider",`Error getting App Check token; keeping existing streams until App Check provides a valid token. Error: ${i.error.message}`),Promise.resolve();let a=i.token!==this.en;return this.en=i.token,U("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(i.token):Promise.resolve()};this.Kt=i=>{e.enqueueRetryable(()=>n(i))};let s=i=>{U("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.Kt&&this.appCheck.addTokenListener(this.Kt)};this.Xt.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){let i=this.Xt.getImmediate({optional:!0});i?s(i):U("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.tn)return Promise.resolve(new el(this.tn));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(q(typeof t.token=="string",44558,{tokenResult:t}),t.error==null&&(this.en=t.token),new el(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.Kt&&this.appCheck.removeTokenListener(this.Kt),this.Kt=void 0}};function hD(r){let e={};return r.timeoutSeconds!==void 0&&(e.timeoutSeconds=r.timeoutSeconds),e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Uf=class{nn(e){}shutdown(){}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Dy="ConnectivityMonitor",nl=class{constructor(){this.rn=()=>this.sn(),this._n=()=>this.an(),this.un=[],this.cn()}nn(e){this.un.push(e)}shutdown(){window.removeEventListener("online",this.rn),window.removeEventListener("offline",this._n)}cn(){window.addEventListener("online",this.rn),window.addEventListener("offline",this._n)}sn(){U(Dy,"Network connectivity changed: AVAILABLE");for(let e of this.un)e(0)}an(){U(Dy,"Network connectivity changed: UNAVAILABLE");for(let e of this.un)e(1)}static En(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wc=null;function Hf(){return wc===null?wc=function(){return 268435456+Math.round(2147483648*Math.random())}():wc++,"0x"+wc.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nf="RestConnection",bv={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery",ExecutePipeline:"executePipeline"},qf=class{get hn(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",n=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Tn=t+"://"+e.host,this.Pn=`projects/${n}/databases/${s}`,this.In=this.databaseId.database===Uc?`project_id=${n}`:`project_id=${n}&database_id=${s}`}Rn(e,t,n,s,i){let a=Hf(),o=this.An(e,t.toUriEncodedString());U(nf,`Sending RPC '${e}' ${a}:`,o,n);let c={"google-cloud-resource-prefix":this.Pn,"x-goog-request-params":this.In};this.Vn(c,s,i);let{host:l}=new URL(o),B=rr(l);return this.dn(e,o,c,n,B).then(f=>(U(nf,`Received RPC '${e}' ${a}: `,f),f),f=>{throw kt(nf,`RPC '${e}' ${a} failed with error: `,f,"url: ",o,"request:",n),f})}fn(e,t,n,s,i,a){return this.Rn(e,t,n,s,i)}Vn(e,t,n){if(e["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+na}(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((s,i)=>e[i]=s),n&&n.headers.forEach((s,i)=>e[i]=s),this.databaseInfo._customHeaders)for(let s of Object.keys(this.databaseInfo._customHeaders))e[s]=this.databaseInfo._customHeaders[s]}An(e,t){let n=bv[e],s=`${this.Tn}/v1/${t}:${n}`;return this.databaseInfo.apiKey&&(s=`${s}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`),s}terminate(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jf=class{constructor(e){this.mn=e.mn,this.pn=e.pn}gn(e){this.yn=e}wn(e){this.bn=e}Sn(e){this.xn=e}onMessage(e){this.vn=e}close(){this.pn()}send(e){this.mn(e)}Dn(){this.yn()}Cn(){this.bn()}Fn(e){this.xn(e)}On(e){this.vn(e)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lt="WebChannelConnection",no=(r,e,t)=>{r.listen(e,n=>{try{t(n)}catch(s){setTimeout(()=>{throw s},0)}})},rl=class r extends qf{constructor(e){super(e),this.Mn=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}static Nn(){if(!r.Bn){let e=Hh();no(e,Uh.STAT_EVENT,t=>{t.stat===lc.PROXY?U(lt,"STAT_EVENT: detected buffering proxy"):t.stat===lc.NOPROXY&&U(lt,"STAT_EVENT: detected no buffering proxy")}),r.Bn=!0}}dn(e,t,n,s,i){let a=Hf();return new Promise((o,c)=>{let l=new Mh;l.setWithCredentials(!0),l.listenOnce(Gh.COMPLETE,()=>{try{switch(l.getLastErrorCode()){case Qa.NO_ERROR:let f=l.getResponseJson();U(lt,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(f)),o(f);break;case Qa.TIMEOUT:U(lt,`RPC '${e}' ${a} timed out`),c(new G(x.DEADLINE_EXCEEDED,"Request time out"));break;case Qa.HTTP_ERROR:let g=l.getStatus();if(U(lt,`RPC '${e}' ${a} failed with status:`,g,"response text:",l.getResponseText()),g>0){let _=l.getResponseJson();Array.isArray(_)&&(_=_[0]);let p=_?.error;if(p&&p.status&&p.message){let A=function(H){let W=H.toLowerCase().replace(/_/g,"-");return Object.values(x).indexOf(W)>=0?W:x.UNKNOWN}(p.status);c(new G(A,p.message))}else c(new G(x.UNKNOWN,"Server responded with status "+l.getStatus()))}else c(new G(x.UNAVAILABLE,"Connection failed."));break;default:Y(9055,{Ln:e,streamId:a,$n:l.getLastErrorCode(),Un:l.getLastError()})}}finally{U(lt,`RPC '${e}' ${a} completed.`)}});let B=JSON.stringify(s);U(lt,`RPC '${e}' ${a} sending request:`,s),l.send(t,"POST",B,n,15)})}kn(e,t,n){let s=Hf(),i=[this.Tn,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=this.createWebChannelTransport(),o={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},c=this.longPollingOptions.timeoutSeconds;c!==void 0&&(o.longPollingTimeout=Math.round(1e3*c)),this.useFetchStreams&&(o.useFetchStreams=!0),this.Vn(o.initMessageHeaders,t,n),o.encodeInitMessageHeaders=!0;let l=i.join("");U(lt,`Creating RPC '${e}' stream ${s}: ${l}`,o);let B=a.createWebChannel(l,o);this.Qn(B);let f=!1,g=!1,_=new jf({mn:p=>{g?U(lt,`Not sending because RPC '${e}' stream ${s} is closed:`,p):(f||(U(lt,`Opening RPC '${e}' stream ${s} transport.`),B.open(),f=!0),U(lt,`RPC '${e}' stream ${s} sending:`,p),B.send(p))},pn:()=>B.close()});return no(B,ii.EventType.OPEN,()=>{g||(U(lt,`RPC '${e}' stream ${s} transport opened.`),_.Dn())}),no(B,ii.EventType.CLOSE,()=>{g||(g=!0,U(lt,`RPC '${e}' stream ${s} transport closed`),_.Fn(),this.qn(B))}),no(B,ii.EventType.ERROR,p=>{g||(g=!0,kt(lt,`RPC '${e}' stream ${s} transport errored. Name:`,p.name,"Message:",p.message),_.Fn(new G(x.UNAVAILABLE,"The operation could not be completed")))}),no(B,ii.EventType.MESSAGE,p=>{if(!g){let A=p.data[0];q(!!A,16349);let R=A,H=R?.error||R[0]?.error;if(H){U(lt,`RPC '${e}' stream ${s} received error:`,H);let W=H.status,j=function(oe){let T=ke[oe];if(T!==void 0)return Yw(T)}(W),ne=H.message;W==="NOT_FOUND"&&ne.includes("database")&&ne.includes("does not exist")&&ne.includes(this.databaseId.database)&&kt(`Database '${this.databaseId.database}' not found. Please check your project configuration.`),j===void 0&&(j=x.INTERNAL,ne="Unknown error status: "+W+" with message "+H.message),g=!0,_.Fn(new G(j,ne)),B.close()}else U(lt,`RPC '${e}' stream ${s} received:`,A),_.On(A)}}),r.Nn(),setTimeout(()=>{_.Cn()},0),_}terminate(){this.Mn.forEach(e=>e.close()),this.Mn=[]}Qn(e){this.Mn.push(e)}qn(e){this.Mn=this.Mn.filter(t=>t===e)}Vn(e,t,n){super.Vn(e,t,n),this.databaseInfo.apiKey&&(e["x-goog-api-key"]=this.databaseInfo.apiKey)}createWebChannelTransport(){return qh()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vv(r){return new rl(r)}rl.Bn=!1;var Po=class{constructor(e,t,n=1e3,s=1.5,i=6e4){this.Kn=e,this.timerId=t,this.Wn=n,this.Gn=s,this.jn=i,this.zn=0,this.Hn=null,this.Jn=Date.now(),this.reset()}reset(){this.zn=0}Yn(){this.zn=this.jn}Zn(e){this.cancel();let t=Math.floor(this.zn+this.Xn()),n=Math.max(0,Date.now()-this.Jn),s=Math.max(0,t-n);s>0&&U("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.zn} ms, delay with jitter: ${t} ms, last attempt: ${n} ms ago)`),this.Hn=this.Kn.enqueueAfterDelay(this.timerId,s,()=>(this.Jn=Date.now(),e())),this.zn*=this.Gn,this.zn<this.Wn&&(this.zn=this.Wn),this.zn>this.jn&&(this.zn=this.jn)}er(){this.Hn!==null&&(this.Hn.skipDelay(),this.Hn=null)}cancel(){this.Hn!==null&&(this.Hn.cancel(),this.Hn=null)}Xn(){return(Math.random()-.5)*this.zn}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Iy="PersistentStream",sl=class{constructor(e,t,n,s,i,a,o,c){this.Kn=e,this.tr=n,this.nr=s,this.connection=i,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=o,this.listener=c,this.state=0,this.rr=0,this.ir=null,this.sr=null,this.stream=null,this._r=0,this.ar=new Po(e,t)}ur(){return this.state===1||this.state===5||this.cr()}cr(){return this.state===2||this.state===3}start(){this._r=0,this.state!==4?this.auth():this.lr()}async stop(){this.ur()&&await this.close(0)}Er(){this.state=0,this.ar.reset()}hr(){this.cr()&&this.ir===null&&(this.ir=this.Kn.enqueueAfterDelay(this.tr,6e4,()=>this.Tr()))}Pr(e){this.Ir(),this.stream.send(e)}async Tr(){if(this.cr())return this.close(0)}Ir(){this.ir&&(this.ir.cancel(),this.ir=null)}Rr(){this.sr&&(this.sr.cancel(),this.sr=null)}async close(e,t){this.Ir(),this.Rr(),this.ar.cancel(),this.rr++,e!==4?this.ar.reset():t&&t.code===x.RESOURCE_EXHAUSTED?(xe(t.toString()),xe("Using maximum backoff delay to prevent overloading the backend."),this.ar.Yn()):t&&t.code===x.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.Ar(),this.stream.close(),this.stream=null),this.state=e,await this.listener.Sn(t)}Ar(){}auth(){this.state=1;let e=this.Vr(this.rr),t=this.rr;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([n,s])=>{this.rr===t&&this.dr(n,s)},n=>{e(()=>{let s=new G(x.UNKNOWN,"Fetching auth token failed: "+n.message);return this.mr(s)})})}dr(e,t){let n=this.Vr(this.rr);this.stream=this.pr(e,t),this.stream.gn(()=>{n(()=>this.listener.gn())}),this.stream.wn(()=>{n(()=>(this.state=2,this.sr=this.Kn.enqueueAfterDelay(this.nr,1e4,()=>(this.cr()&&(this.state=3),Promise.resolve())),this.listener.wn()))}),this.stream.Sn(s=>{n(()=>this.mr(s))}),this.stream.onMessage(s=>{n(()=>++this._r===1?this.gr(s):this.onNext(s))})}lr(){this.state=5,this.ar.Zn(async()=>{this.state=0,this.start()})}mr(e){return U(Iy,`close with error: ${e}`),this.stream=null,this.close(4,e)}Vr(e){return t=>{this.Kn.enqueueAndForget(()=>this.rr===e?t():(U(Iy,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}},Kf=class extends sl{constructor(e,t,n,s,i,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,n,s,a),this.serializer=i}pr(e,t){return this.connection.kn("Listen",e,t)}gr(e){return this.onNext(e)}onNext(e){this.ar.reset();let t=Ev(this.serializer,e),n=function(i){if(!("targetChange"in i))return te.min();let a=i.targetChange;return a.targetIds&&a.targetIds.length?te.min():a.readTime?st(a.readTime):te.min()}(e);return this.listener.yr(t,n)}wr(e){let t={};t.database=Lf(this.serializer),t.addTarget=function(i,a){let o,c=a.target;if(o=Sn(c)?{pipelineQuery:oD(i,c)}:Ng(c)?{documents:iD(i,c)}:{query:kg(i,c).$t},o.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){o.resumeToken=xf(i,a.resumeToken);let l=Of(i,a.expectedCount);l!==null&&(o.expectedCount=l)}else if(a.snapshotVersion.compareTo(te.min())>0){o.readTime=Ds(i,a.snapshotVersion.toTimestamp());let l=Of(i,a.expectedCount);l!==null&&(o.expectedCount=l)}return o}(this.serializer,e);let n=wv(this.serializer,e);n&&(t.labels=n),this.Pr(t)}br(e){let t={};t.database=Lf(this.serializer),t.removeTarget=e,this.Pr(t)}},Jf=class extends sl{constructor(e,t,n,s,i,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,n,s,a),this.serializer=i}get Sr(){return this._r>0}start(){this.lastStreamToken=void 0,super.start()}Ar(){this.Sr&&this.vr([])}pr(e,t){return this.connection.kn("Write",e,t)}gr(e){return q(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,q(!e.writeResults||e.writeResults.length===0,55816),this.listener.Dr()}onNext(e){q(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.ar.reset();let t=_v(e.writeResults,e.commitTime),n=st(e.commitTime);return this.listener.Cr(n,t)}Fr(){let e={};e.database=Lf(this.serializer),this.Pr(e)}vr(e){let t={streamToken:this.lastStreamToken,writes:e.map(n=>So(this.serializer,n))};this.Pr(t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zf=class{},Wf=class extends zf{constructor(e,t,n,s){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=n,this.serializer=s,this.Or=!1}Mr(){if(this.Or)throw new G(x.FAILED_PRECONDITION,"The client has already been terminated.")}Rn(e,t,n,s){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,a])=>this.connection.Rn(e,Ff(t,n),s,i,a)).catch(i=>{throw i.name==="FirebaseError"?(i.code===x.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new G(x.UNKNOWN,i.toString())})}fn(e,t,n,s,i){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([a,o])=>this.connection.fn(e,Ff(t,n),s,a,o,i)).catch(a=>{throw a.name==="FirebaseError"?(a.code===x.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new G(x.UNKNOWN,a.toString())})}terminate(){this.Or=!0,this.connection.terminate()}};function Sv(r,e,t,n){return new Wf(r,e,t,n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Rv="ComponentProvider",Ty=new Map;function Pv(r,e,t,n,s){return new hf(r,e,t,s.host,s.ssl,s.experimentalForceLongPolling,s.experimentalAutoDetectLongPolling,hD(s.experimentalLongPollingOptions),s.useFetchStreams,s.isUsingEmulator,n,s._customHeaders,s.grpcFlowControlWindow)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ay={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},fD=41943040,Tt=class r{static withCacheSize(e){return new r(e,r.DEFAULT_COLLECTION_PERCENTILE,r.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,n){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=n}};Tt.DEFAULT_COLLECTION_PERCENTILE=10,Tt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Tt.DEFAULT=new Tt(fD,Tt.DEFAULT_COLLECTION_PERCENTILE,Tt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Tt.DISABLED=new Tt(-1,0,0);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bt=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=n=>this.Nr(n),this.Br=n=>t.writeSequenceNumber(n))}Nr(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.Br&&this.Br(e),e}};Bt.Lr=-1;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dD="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",il=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function kr(r){if(r.code!==x.FAILED_PRECONDITION||r.message!==dD)throw r;U("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var N=class r{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&Y(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new r((n,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(n,s)},this.catchCallback=i=>{this.wrapFailure(t,i).next(n,s)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{let t=e();return t instanceof r?t:r.resolve(t)}catch(t){return r.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):r.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):r.reject(t)}static resolve(e){return new r((t,n)=>{t(e)})}static reject(e){return new r((t,n)=>{n(e)})}static waitFor(e){return new r((t,n)=>{let s=0,i=0,a=!1;e.forEach(o=>{++s,o.next(()=>{++i,a&&i===s&&t()},c=>n(c))}),a=!0,i===s&&t()})}static or(e){let t=r.resolve(!1);for(let n of e)t=t.next(s=>s?r.resolve(s):n());return t}static forEach(e,t){let n=[];return e.forEach((s,i)=>{n.push(t.call(this,s,i))}),this.waitFor(n)}static mapArray(e,t){return new r((n,s)=>{let i=e.length,a=new Array(i),o=0;for(let c=0;c<i;c++){let l=c;t(e[l]).next(B=>{a[l]=B,++o,o===i&&n(a)},B=>s(B))}})}static doWhile(e,t){return new r((n,s)=>{let i=()=>{e()===!0?t().next(()=>{i()},s):n()};i()})}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nt="SimpleDb",al=class r{static open(e,t,n,s){try{return new r(t,e.transaction(s,n))}catch(i){throw new Is(t,i)}}constructor(e,t){this.action=e,this.transaction=t,this.aborted=!1,this.$r=new At,this.transaction.oncomplete=()=>{this.$r.resolve()},this.transaction.onabort=()=>{t.error?this.$r.reject(new Is(e,t.error)):this.$r.resolve()},this.transaction.onerror=n=>{let s=Mg(n.target.error);this.$r.reject(new Is(e,s))}}get Ur(){return this.$r.promise}abort(e){e&&this.$r.reject(e),this.aborted||(U(Nt,"Aborting transaction:",e?e.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}kr(){let e=this.transaction;this.aborted||typeof e.commit!="function"||e.commit()}store(e){let t=this.transaction.objectStore(e);return new $f(t)}},qi=class r{static delete(e){return U(Nt,"Removing database:",e),Bs(JB().indexedDB.deleteDatabase(e)).toPromise()}static En(){if(!Ou())return!1;if(r.Qr())return!0;let e=qe(),t=r.qr(e),n=0<t&&t<10,s=pD(e),i=0<s&&s<4.5;return!(e.indexOf("MSIE ")>0||e.indexOf("Trident/")>0||e.indexOf("Edge/")>0||n||i)}static Qr(){return typeof process<"u"&&process.__PRIVATE_env?.__PRIVATE_USE_MOCK_PERSISTENCE==="YES"}static Kr(e,t){return e.store(t)}static qr(e){let t=e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),n=t?t[1].split("_").slice(0,2).join("."):"-1";return Number(n)}constructor(e,t,n){this.name=e,this.version=t,this.Wr=n,this.Gr=null,r.qr(qe())===12.2&&xe("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}async jr(e){return this.db||(U(Nt,"Opening database:",this.name),this.db=await new Promise((t,n)=>{let s=indexedDB.open(this.name,this.version);s.onsuccess=i=>{let a=i.target.result;t(a)},s.onblocked=()=>{n(new Is(e,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},s.onerror=i=>{let a=i.target.error;a.name==="VersionError"?n(new G(x.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):a.name==="InvalidStateError"?n(new G(x.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+a)):n(new Is(e,a))},s.onupgradeneeded=i=>{U(Nt,'Database "'+this.name+'" requires upgrade from version:',i.oldVersion);let a=i.target.result;this.Wr.zr(a,s.transaction,i.oldVersion,this.version).next(()=>{U(Nt,"Database upgrade to version "+this.version+" complete")})}})),this.Hr&&(this.db.onversionchange=t=>this.Hr(t)),this.db}Jr(e){this.Hr=e,this.db&&(this.db.onversionchange=t=>e(t))}async runTransaction(e,t,n,s){let i=t==="readonly",a=0;for(;;){++a;try{this.db=await this.jr(e);let o=al.open(this.db,e,i?"readonly":"readwrite",n),c=s(o).next(l=>(o.kr(),l)).catch(l=>(o.abort(l),N.reject(l))).toPromise();return c.catch(()=>{}),await o.Ur,c}catch(o){let c=o,l=c.name!=="FirebaseError"&&a<3;if(U(Nt,"Transaction failed with error:",c.message,"Retrying:",l),this.close(),!l)return Promise.reject(c)}}}close(){this.db&&this.db.close(),this.db=void 0}};function pD(r){let e=r.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}var Qf=class{constructor(e){this.Yr=e,this.Zr=!1,this.Xr=null}get isDone(){return this.Zr}get ei(){return this.Xr}set cursor(e){this.Yr=e}done(){this.Zr=!0}ti(e){this.Xr=e}delete(){return Bs(this.Yr.delete())}},Is=class extends G{constructor(e,t){super(x.UNAVAILABLE,`IndexedDB transaction '${e}' failed: ${t}`),this.name="IndexedDbTransactionError"}};function Vr(r){return r.name==="IndexedDbTransactionError"}var $f=class{constructor(e){this.store=e}put(e,t){let n;return t!==void 0?(U(Nt,"PUT",this.store.name,e,t),n=this.store.put(t,e)):(U(Nt,"PUT",this.store.name,"<auto-key>",e),n=this.store.put(e)),Bs(n)}add(e){return U(Nt,"ADD",this.store.name,e,e),Bs(this.store.add(e))}get(e){return Bs(this.store.get(e)).next(t=>(t===void 0&&(t=null),U(Nt,"GET",this.store.name,e,t),t))}delete(e){return U(Nt,"DELETE",this.store.name,e),Bs(this.store.delete(e))}count(){return U(Nt,"COUNT",this.store.name),Bs(this.store.count())}ni(e,t){let n=this.options(e,t),s=n.index?this.store.index(n.index):this.store;if(typeof s.getAll=="function"){let i=s.getAll(n.range);return new N((a,o)=>{i.onerror=c=>{o(c.target.error)},i.onsuccess=c=>{a(c.target.result)}})}{let i=this.cursor(n),a=[];return this.ri(i,(o,c)=>{a.push(c)}).next(()=>a)}}ii(e,t){let n=this.store.getAll(e,t===null?void 0:t);return new N((s,i)=>{n.onerror=a=>{i(a.target.error)},n.onsuccess=a=>{s(a.target.result)}})}si(e,t){U(Nt,"DELETE ALL",this.store.name);let n=this.options(e,t);n._i=!1;let s=this.cursor(n);return this.ri(s,(i,a,o)=>o.delete())}oi(e,t){let n;t?n=e:(n={},t=e);let s=this.cursor(n);return this.ri(s,t)}ai(e){let t=this.cursor({});return new N((n,s)=>{t.onerror=i=>{let a=Mg(i.target.error);s(a)},t.onsuccess=i=>{let a=i.target.result;a?e(a.primaryKey,a.value).next(o=>{o?a.continue():n()}):n()}})}ri(e,t){let n=[];return new N((s,i)=>{e.onerror=a=>{i(a.target.error)},e.onsuccess=a=>{let o=a.target.result;if(!o)return void s();let c=new Qf(o),l=t(o.primaryKey,o.value,c);if(l instanceof N){let B=l.catch(f=>(c.done(),N.reject(f)));n.push(B)}c.isDone?s():c.ei===null?o.continue():o.continue(c.ei)}}).next(()=>N.waitFor(n))}options(e,t){let n;return e!==void 0&&(typeof e=="string"?n=e:t=e),{index:n,range:t}}cursor(e){let t="next";if(e.reverse&&(t="prev"),e.index){let n=this.store.index(e.index);return e._i?n.openKeyCursor(e.range,t):n.openCursor(e.range,t)}return this.store.openCursor(e.range,t)}};function Bs(r){return new N((e,t)=>{r.onsuccess=n=>{let s=n.target.result;e(s)},r.onerror=n=>{let s=Mg(n.target.error);t(s)}})}var by=!1;function Mg(r){let e=qi.qr(qe());if(e>=12.2&&e<13){let t="An internal error was encountered in the Indexed Database server";if(r.message.indexOf(t)>=0){let n=new G("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${t}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return by||(by=!0,setTimeout(()=>{throw n},0)),n}}return r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vy="LruGarbageCollector",gD=1048576;function Sy([r,e],[t,n]){let s=ae(r,t);return s===0?ae(e,n):s}var Yf=class{constructor(e){this.ui=e,this.buffer=new Ee(Sy),this.ci=0}li(){return++this.ci}Ei(e){let t=[e,this.li()];if(this.buffer.size<this.ui)this.buffer=this.buffer.add(t);else{let n=this.buffer.last();Sy(t,n)<0&&(this.buffer=this.buffer.delete(n).add(t))}}get maxValue(){return this.buffer.last()[0]}},ol=class{constructor(e,t,n){this.garbageCollector=e,this.asyncQueue=t,this.localStore=n,this.hi=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Ti(6e4)}stop(){this.hi&&(this.hi.cancel(),this.hi=null)}get started(){return this.hi!==null}Ti(e){U(vy,`Garbage collection scheduled in ${e}ms`),this.hi=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.hi=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){Vr(t)?U(vy,"Ignoring IndexedDB error during garbage collection: ",t):await kr(t)}await this.Ti(3e5)})}},Xf=class{constructor(e,t){this.Pi=e,this.params=t}calculateTargetCount(e,t){return this.Pi.Ii(e).next(n=>Math.floor(t/100*n))}nthSequenceNumber(e,t){if(t===0)return N.resolve(Bt.Lr);let n=new Yf(t);return this.Pi.forEachTarget(e,s=>n.Ei(s.sequenceNumber)).next(()=>this.Pi.Ri(e,s=>n.Ei(s))).next(()=>n.maxValue)}removeTargets(e,t,n){return this.Pi.removeTargets(e,t,n)}removeOrphanedDocuments(e,t){return this.Pi.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(U("LruGarbageCollector","Garbage collection skipped; disabled"),N.resolve(Ay)):this.getCacheSize(e).next(n=>n<this.params.cacheSizeCollectionThreshold?(U("LruGarbageCollector",`Garbage collection skipped; Cache size ${n} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Ay):this.Ai(e,t))}getCacheSize(e){return this.Pi.getCacheSize(e)}Ai(e,t){let n,s,i,a,o,c,l,B=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(f=>(f>this.params.maximumSequenceNumbersToCollect?(U("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${f}`),s=this.params.maximumSequenceNumbersToCollect):s=f,a=Date.now(),this.nthSequenceNumber(e,s))).next(f=>(n=f,o=Date.now(),this.removeTargets(e,n,t))).next(f=>(i=f,c=Date.now(),this.removeOrphanedDocuments(e,n))).next(f=>(l=Date.now(),gi()<=fe.DEBUG&&U("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-B}ms
	Determined least recently used ${s} in `+(o-a)+`ms
	Removed ${i} targets in `+(c-o)+`ms
	Removed ${f} documents in `+(l-c)+`ms
Total Duration: ${l-B}ms`),N.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:f})))}};function CD(r,e){return new Xf(r,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mD="firestore.googleapis.com",Ry=!0,ul=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new G(x.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=mD,this.ssl=Ry}else this.host=e.host,this.ssl=e.ssl??Ry;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e._customHeaders&&(this._customHeaders={...e._customHeaders}),e.cacheSizeBytes===void 0)this.cacheSizeBytes=fD;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<gD)throw new G(x.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}if(hw("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=hD(e.experimentalLongPollingOptions??{}),function(n){if(n.timeoutSeconds!==void 0){if(isNaN(n.timeoutSeconds))throw new G(x.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (must not be NaN)`);if(n.timeoutSeconds<5)throw new G(x.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (minimum allowed value is 5)`);if(n.timeoutSeconds>30)throw new G(x.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams,e.grpcFlowControlWindow!==void 0){if(typeof e.grpcFlowControlWindow!="number"||e.grpcFlowControlWindow<=0||e.grpcFlowControlWindow>2147483647||!Number.isInteger(e.grpcFlowControlWindow))throw new G(x.INVALID_ARGUMENT,"grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");this.grpcFlowControlWindow=e.grpcFlowControlWindow}}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(n,s){return n.timeoutSeconds===s.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams&&this.grpcFlowControlWindow===e.grpcFlowControlWindow&&function(n,s){if(n===s)return!0;if(!n||!s)return!1;let i=Object.keys(n),a=Object.keys(s);if(i.length!==a.length)return!1;for(let o of i)if(n[o]!==s[o])return!1;return!0}(this._customHeaders,e._customHeaders)}},nB=class{constructor(e,t,n,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=n,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new ul({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new G(x.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new G(x.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new ul(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=function(n){if(!n)return new Xc;switch(n.type){case"firstParty":return new Gf(n.sessionIndex||"0",n.iamToken||null,n.authTokenFactory||null);case"provider":return n.client;default:throw new G(x.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(t){let n=Ty.get(t);n&&(U(Rv,"Removing Datastore"),Ty.delete(t),n.terminate())}(this),Promise.resolve()}};function ED(r,e,t,n={}){r=ze(r,nB);let s=rr(e),i=r._getSettings(),a={...i,emulatorOptions:r._getEmulatorOptions()},o=`${e}:${t}`;s&&ba(`https://${o}`),i.host!==mD&&i.host!==o&&kt("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let c={...i,host:o,ssl:s,emulatorOptions:n};if(!wt(c,a)&&(r._setSettings(c),n.mockUserToken)){let l,B;if(typeof n.mockUserToken=="string")l=n.mockUserToken,B=Me.MOCK_USER;else{l=Rm(n.mockUserToken,r._app?.options.projectId);let f=n.mockUserToken.sub||n.mockUserToken.user_id;if(!f)throw new G(x.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");B=new Me(f)}r._authCredentials=new Vf(new Yc(l,B))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zt=class r{constructor(e,t,n){this.converter=t,this._query=n,this.type="query",this.firestore=e}withConverter(e){return new r(this.firestore,e,this._query)}},Ne=class r{constructor(e,t,n){this.converter=t,this._key=n,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Fn(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new r(this.firestore,e,this._key)}toJSON(){return{type:r._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,n){if(iu(t,r._jsonSchema))return new r(e,n||null,new z(he.fromString(t.referencePath)))}};Ne._jsonSchemaVersion="firestore/documentReference/1.0",Ne._jsonSchema={type:Fe("string",Ne._jsonSchemaVersion),referencePath:Fe("string")};var Fn=class r extends Zt{constructor(e,t,n){super(e,t,ra(n)),this._path=n,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new Ne(this.firestore,null,new z(e))}withConverter(e){return new r(this.firestore,e,this._path)}};function _D(r,e,...t){if(r=De(r),Bw("collection","path",e),r instanceof nB){let n=he.fromString(e,...t);return Z_(n),new Fn(r,null,n)}{if(!(r instanceof Ne||r instanceof Fn))throw new G(x.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(he.fromString(e,...t));return Z_(n),new Fn(r.firestore,null,n)}}function yD(r,e,...t){if(r=De(r),arguments.length===1&&(e=Ii.newId()),Bw("doc","path",e),r instanceof nB){let n=he.fromString(e,...t);return X_(n),new Ne(r,null,new z(n))}{if(!(r instanceof Ne||r instanceof Fn))throw new G(x.INVALID_ARGUMENT,"Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(he.fromString(e,...t));return X_(n),new Ne(r.firestore,r instanceof Fn?r.converter:null,new z(n))}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ji=class{constructor(e,t){this.pattern=e,this.options=t}isEqual(e){return this.pattern===e.pattern&&this.options===e.options}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Lt=class r{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(n,s){if(n.length!==s.length)return!1;for(let i=0;i<n.length;++i)if(n[i]!==s[i])return!1;return!0}(this._values,e._values)}toJSON(){return{type:r._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(iu(e,r._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(t=>typeof t=="number"))return new r(e.vectorValues);throw new G(x.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};Lt._jsonSchemaVersion="firestore/vectorValue/1.0",Lt._jsonSchema={type:Fe("string",Lt._jsonSchemaVersion),vectorValues:Fe("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nv=/^__.*__$/,Zf=class{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return this.fieldMask!==null?new $t(e,this.data,this.fieldMask,t,this.fieldTransforms):new Dr(e,this.data,t,this.fieldTransforms)}},cl=class{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return new $t(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function wD(r){switch(r){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw Y(40011,{dataSource:r})}}var ll=class r{constructor(e,t,n,s,i,a){this.settings=e,this.databaseId=t,this.serializer=n,this.ignoreUndefinedProperties=s,i===void 0&&this.validatePath(),this.fieldTransforms=i||[],this.fieldMask=a||[]}get path(){return this.settings.path}get dataSource(){return this.settings.dataSource}contextWith(e){return new r({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}childContextForField(e){let t=this.path?.child(e),n=this.contextWith({path:t,arrayElement:!1});return n.validatePathSegment(e),n}childContextForFieldPath(e){let t=this.path?.child(e),n=this.contextWith({path:t,arrayElement:!1});return n.validatePath(),n}childContextForArray(e){return this.contextWith({path:void 0,arrayElement:!0})}createError(e){return Bl(e,this.settings.methodName,this.settings.hasConverter||!1,this.path,this.settings.targetDoc)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}validatePath(){if(this.path)for(let e=0;e<this.path.length;e++)this.validatePathSegment(this.path.get(e))}validatePathSegment(e){if(e.length===0)throw this.createError("Document fields must not be empty");if(wD(this.dataSource)&&Nv.test(e))throw this.createError('Document fields cannot begin and end with "__"')}},ed=class{constructor(e,t,n){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=n||tB(e)}createContext(e,t,n,s=!1){return new ll({dataSource:e,methodName:t,targetDoc:n,path:Ge.emptyPath(),arrayElement:!1,hasConverter:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function Ks(r){let e=r._freezeSettings(),t=tB(r._databaseId);return new ed(r._databaseId,!!e.ignoreUndefinedProperties,t)}function rB(r,e,t,n,s,i={}){let a=r.createContext(i.merge||i.mergeFields?2:0,e,t,s);Ug("Data must be an object, but it was:",a,n);let o=ID(n,a),c,l;if(i.merge)c=new Ot(a.fieldMask),l=a.fieldTransforms;else if(i.mergeFields){let B=[];for(let f of i.mergeFields){let g=Cn(e,f,t);if(!a.contains(g))throw new G(x.INVALID_ARGUMENT,`Field '${g}' is specified in your field mask but missing from your input data.`);bD(B,g)||B.push(g)}c=new Ot(B),l=a.fieldTransforms.filter(f=>c.covers(f.field))}else c=null,l=a.fieldTransforms;return new Zf(new je(o),c,l)}var No=class r extends pn{_toFieldTransform(e){if(e.dataSource!==2)throw e.dataSource===1?e.createError(`${this._methodName}() can only appear at the top level of your update data`):e.createError(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof r}};function DD(r,e,t){return new ll({dataSource:3,targetDoc:e.settings.targetDoc,methodName:r._methodName,arrayElement:t},e.databaseId,e.serializer,e.ignoreUndefinedProperties)}var td=class r extends pn{_toFieldTransform(e){return new Os(e.path,new wr)}isEqual(e){return e instanceof r}},nd=class r extends pn{constructor(e,t){super(e),this.Vi=t}_toFieldTransform(e){let t=DD(this,e,!0),n=this.Vi.map(i=>gn(i,t)),s=new jn(n);return new Os(e.path,s)}isEqual(e){return e instanceof r&&wt(this.Vi,e.Vi)}},rd=class r extends pn{constructor(e,t){super(e),this.Vi=t}_toFieldTransform(e){let t=DD(this,e,!0),n=this.Vi.map(i=>gn(i,t)),s=new Kn(n);return new Os(e.path,s)}isEqual(e){return e instanceof r&&wt(this.Vi,e.Vi)}},sd=class r extends pn{constructor(e,t){super(e),this.di=t}_toFieldTransform(e){let t=new Jn(e.serializer,Bu(e.serializer,this.di));return new Os(e.path,t)}isEqual(e){return e instanceof r&&(this.di===e.di||Number.isNaN(this.di)&&Number.isNaN(e.di))}};function sB(r,e,t,n){let s=r.createContext(1,e,t);Ug("Data must be an object, but it was:",s,n);let i=[],a=je.empty();Fr(n,(c,l)=>{let B=Hg(e,c,t);l=De(l);let f=s.childContextForFieldPath(B);if(l instanceof No)i.push(B);else{let g=gn(l,f);g!=null&&(i.push(B),a.set(B,g))}});let o=new Ot(i);return new cl(a,o,s.fieldTransforms)}function iB(r,e,t,n,s,i){let a=r.createContext(1,e,t),o=[Cn(e,n,t)],c=[s];if(i.length%2!=0)throw new G(x.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let g=0;g<i.length;g+=2)o.push(Cn(e,i[g])),c.push(i[g+1]);let l=[],B=je.empty();for(let g=o.length-1;g>=0;--g)if(!bD(l,o[g])){let _=o[g],p=c[g];p=De(p);let A=a.childContextForFieldPath(_);if(p instanceof No)l.push(_);else{let R=gn(p,A);R!=null&&(l.push(_),B.set(_,R))}}let f=new Ot(l);return new cl(B,f,a.fieldTransforms)}function Gg(r,e,t,n=!1){return gn(t,r.createContext(n?4:3,e))}function gn(r,e,t){if(AD(r=De(r)))return Ug("Unsupported field value:",e,r),ID(r,e);if(r instanceof pn)return function(s,i){if(!wD(i.dataSource))throw i.createError(`${s._methodName}() can only be used with update() and set()`);if(!i.path)throw i.createError(`${s._methodName}() is not currently supported inside arrays`);let a=s._toFieldTransform(i);a&&i.fieldTransforms.push(a)}(r,e),null;if(r===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),r instanceof Array){if(e.settings.arrayElement&&e.dataSource!==4)throw e.createError("Nested arrays are not supported");return function(s,i){let a=[],o=0;for(let c of s){let l=gn(c,i.childContextForArray(o));l==null&&(l={nullValue:"NULL_VALUE"}),a.push(l),o++}return{arrayValue:{values:a}}}(r,e)}return function(s,i,a){if((s=De(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return Bu(i.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){let o=Te.fromDate(s);return{timestampValue:Ds(i.serializer,o)}}if(s instanceof Te){let o=new Te(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:Ds(i.serializer,o)}}if(TD(s)){let o=Te.fromInstant(s),c=new Te(o.seconds,1e3*Math.floor(o.nanoseconds/1e3));return{timestampValue:Ds(i.serializer,c)}}if(s instanceof xn)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof Qt)return s.subtype===0?{bytesValue:xf(i.serializer,s._byteString)}:function(c,l){let B=l.toUint8Array(),f=new Uint8Array(B.length+1);return f[0]=l.subtype,f.set(B,1),{mapValue:{fields:{[Ri]:{bytesValue:xf(c,ye.fromUint8Array(f))}}}}}(i.serializer,s);if(s instanceof Ne){let o=i.databaseId,c=s.firestore._databaseId;if(!c.isEqual(o))throw i.createError(`Document reference is for database ${c.projectId}/${c.database} but should be for database ${o.projectId}/${o.database}`);return{referenceValue:Lg(s.firestore._databaseId||i.databaseId,s._key.path)}}if(s instanceof Lt)return function(c,l){let B=c instanceof Lt?c.toArray():c;return{mapValue:{fields:{[$l]:{stringValue:Yl},[Ss]:{arrayValue:{values:B.map(g=>{if(typeof g!="number")throw l.createError("VectorValues must only contain numeric values.");return vg(l.serializer,g)})}}}}}}(s,i);if(s instanceof ji)return function(c){return{mapValue:{fields:{[cn]:{mapValue:{fields:{[vi]:{stringValue:c.pattern},[Si]:{stringValue:c.options}}}}}}}}(s);if(s instanceof Mi)return function(c){return{mapValue:{fields:{[Rs]:{stringValue:c.value}}}}}(s);if(s instanceof Hi)return function(c){return{mapValue:{fields:{[Lr]:wi(c.value)}}}}(s);if(s instanceof Ui)return function(c){return{mapValue:{fields:{[Gn]:{stringValue:c.stringValue}}}}}(s);if(s instanceof Gi)return function(c){return{mapValue:{fields:{[Pn]:{mapValue:{fields:{[_o]:wi(c.seconds),[yo]:wi(c.increment)}}}}}}}(s);if(s instanceof Ls)return function(){return{mapValue:{fields:{[Tg]:{nullValue:"NULL_VALUE"}}}}}();if(s instanceof Fs)return function(){return{mapValue:{fields:{[cu]:{nullValue:"NULL_VALUE"}}}}}();if(BD(s))return s._toProto(i.serializer);throw i.createError(`Unsupported field value: ${su(s)}`)}(r,e)}function ID(r,e){let t={};return lw(r)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Fr(r,(n,s)=>{let i=gn(s,e.childContextForField(n));i!=null&&(t[n]=i)}),{mapValue:{fields:t}}}function TD(r){if(typeof r!="object"||r===null)return!1;if(typeof Temporal<"u"&&typeof Temporal.Instant=="function"&&r instanceof Temporal.Instant)return!0;let e=r;return e[Symbol.toStringTag]==="Temporal.Instant"&&typeof e.i=="bigint"}function AD(r){return!(typeof r!="object"||r===null||r instanceof Array||r instanceof Date||r instanceof Te||r instanceof xn||r instanceof Qt||r instanceof Ne||r instanceof pn||r instanceof Lt||r instanceof Ls||r instanceof Fs||r instanceof Hi||r instanceof Ui||r instanceof ji||r instanceof Mi||r instanceof Gi||TD(r)||BD(r))}function Ug(r,e,t){if(!AD(t)||!ru(t)){let n=su(t);throw n==="an object"?e.createError(r+" a custom object"):e.createError(r+" "+n)}}function Cn(r,e,t){if((e=De(e))instanceof dn)return e._internalPath;if(typeof e=="string")return Hg(r,e);throw Bl("Field path arguments must be of type string or ",r,!1,void 0,t)}var Ov=new RegExp("[~\\*/\\[\\]]");function Hg(r,e,t){if(e.search(Ov)>=0)throw Bl(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,r,!1,void 0,t);try{return new dn(...e.split("."))._internalPath}catch{throw Bl(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,r,!1,void 0,t)}}function Bl(r,e,t,n,s){let i=n&&!n.isEmpty(),a=s!==void 0,o=`Function ${e}() called with invalid data`;t&&(o+=" (via `toFirestore()`)"),o+=". ";let c="";return(i||a)&&(c+=" (found",i&&(c+=` in field ${n}`),a&&(c+=` in document ${s}`),c+=")"),new G(x.INVALID_ARGUMENT,o+r+c)}function bD(r,e){return r.some(t=>t.isEqual(e))}function vD(r){return typeof r._readUserData=="function"}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dt=class r{constructor(e){this.optionDefinitions=e}_getKnownOptions(e,t){let n=je.empty();for(let s in this.optionDefinitions)if(this.optionDefinitions.hasOwnProperty(s)){let i=this.optionDefinitions[s];if(s in e){let a=e[s],o;i.nestedOptions&&ru(a)?o={mapValue:{fields:new r(i.nestedOptions).getOptionsProto(t,a)}}:a&&(o=gn(a,t)??void 0),o&&n.set(Ge.fromServerFormat(i.serverName),o)}}return n}getOptionsProto(e,t,n){let s=this._getKnownOptions(t,e);if(n){let i=new Map(Ig(n,(a,o)=>[Ge.fromServerFormat(o),a!==void 0?gn(a,e):null]));s.setAll(i)}return s.value.mapValue.fields??{}}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xv(r){return typeof r=="object"&&r!==null&&!!("nullValue"in r&&(r.nullValue===null||r.nullValue==="NULL_VALUE")||"booleanValue"in r&&(r.booleanValue===null||typeof r.booleanValue=="boolean")||"integerValue"in r&&(r.integerValue===null||typeof r.integerValue=="number"||typeof r.integerValue=="string")||"doubleValue"in r&&(r.doubleValue===null||typeof r.doubleValue=="number")||"timestampValue"in r&&(r.timestampValue===null||function(t){return typeof t=="object"&&t!==null&&"seconds"in t&&(t.seconds===null||typeof t.seconds=="number"||typeof t.seconds=="string")&&"nanos"in t&&(t.nanos===null||typeof t.nanos=="number")}(r.timestampValue))||"stringValue"in r&&(r.stringValue===null||typeof r.stringValue=="string")||"bytesValue"in r&&(r.bytesValue===null||r.bytesValue instanceof Uint8Array)||"referenceValue"in r&&(r.referenceValue===null||typeof r.referenceValue=="string")||"geoPointValue"in r&&(r.geoPointValue===null||function(t){return typeof t=="object"&&t!==null&&"latitude"in t&&(t.latitude===null||typeof t.latitude=="number")&&"longitude"in t&&(t.longitude===null||typeof t.longitude=="number")}(r.geoPointValue))||"arrayValue"in r&&(r.arrayValue===null||function(t){return typeof t=="object"&&t!==null&&!(!("values"in t)||t.values!==null&&!Array.isArray(t.values))}(r.arrayValue))||"mapValue"in r&&(r.mapValue===null||function(t){return typeof t=="object"&&t!==null&&!(!("fields"in t)||t.fields!==null&&!ru(t.fields))}(r.mapValue))||"fieldReferenceValue"in r&&(r.fieldReferenceValue===null||typeof r.fieldReferenceValue=="string")||"functionValue"in r&&(r.functionValue===null||function(t){return typeof t=="object"&&t!==null&&!(!("name"in t)||t.name!==null&&typeof t.name!="string"||!("args"in t)||t.args!==null&&!Array.isArray(t.args))}(r.functionValue))||"pipelineValue"in r&&(r.pipelineValue===null||function(t){return typeof t=="object"&&t!==null&&!(!("stages"in t)||t.stages!==null&&!Array.isArray(t.stages))}(r.pipelineValue)))}function SD(){return new No("deleteField")}function RD(){return new td("serverTimestamp")}function PD(...r){return new nd("arrayUnion",r)}function ND(...r){return new rd("arrayRemove",r)}function OD(r){return new sd("increment",r)}function xD(r){return new Lt(r)}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function K(r){let e;return r instanceof mn?r:(e=ru(r)?Lv(r):r instanceof Array?kv(r):FD(r,void 0),e)}function rf(r){if(r instanceof mn)return r;if(r instanceof Lt)return Oo(r);if(Array.isArray(r))return Oo(xD(r));throw new Error("Unsupported value: "+typeof r)}function aB(r){return _w(r)?Nc(r):K(r)}var mn=class{constructor(){this._protoValueType="ProtoValue"}add(e){return new k("add",[this,K(e)],"add")}asBoolean(){if(this instanceof Tr)return this;if(this instanceof ks)return new fl(this);if(this instanceof Qn)return new od(this);if(this instanceof k)return new hl(this);throw new G("invalid-argument",`Conversion of type ${typeof this} to BooleanExpression not supported.`)}subtract(e){return new k("subtract",[this,K(e)],"subtract")}multiply(e){return new k("multiply",[this,K(e)],"multiply")}divide(e){return new k("divide",[this,K(e)],"divide")}mod(e){return new k("mod",[this,K(e)],"mod")}equal(e){return new k("equal",[this,K(e)],"equal").asBoolean()}notEqual(e){return new k("not_equal",[this,K(e)],"notEqual").asBoolean()}lessThan(e){return new k("less_than",[this,K(e)],"lessThan").asBoolean()}lessThanOrEqual(e){return new k("less_than_or_equal",[this,K(e)],"lessThanOrEqual").asBoolean()}greaterThan(e){return new k("greater_than",[this,K(e)],"greaterThan").asBoolean()}greaterThanOrEqual(e){return new k("greater_than_or_equal",[this,K(e)],"greaterThanOrEqual").asBoolean()}arrayConcat(e,...t){let n=[e,...t].map(s=>K(s));return new k("array_concat",[this,...n],"arrayConcat")}arrayContains(e){return new k("array_contains",[this,K(e)],"arrayContains").asBoolean()}arrayContainsAll(e){let t=Array.isArray(e)?new Cs(e.map(K),"arrayContainsAll"):e;return new k("array_contains_all",[this,t],"arrayContainsAll").asBoolean()}arrayContainsAny(e){let t=Array.isArray(e)?new Cs(e.map(K),"arrayContainsAny"):e;return new k("array_contains_any",[this,t],"arrayContainsAny").asBoolean()}arrayReverse(){return new k("array_reverse",[this])}arrayLength(){return new k("array_length",[this],"arrayLength")}equalAny(e){let t=Array.isArray(e)?new Cs(e.map(K),"equalAny"):e;return new k("equal_any",[this,t],"equalAny").asBoolean()}notEqualAny(e){let t=Array.isArray(e)?new Cs(e.map(K),"notEqualAny"):e;return new k("not_equal_any",[this,t],"notEqualAny").asBoolean()}exists(){return new k("exists",[this],"exists").asBoolean()}charLength(){return new k("char_length",[this],"charLength")}like(e){return new k("like",[this,K(e)],"like").asBoolean()}regexContains(e){return new k("regex_contains",[this,K(e)],"regexContains").asBoolean()}regexFind(e){return new k("regex_find",[this,K(e)],"regexFind")}regexFindAll(e){return new k("regex_find_all",[this,K(e)],"regexFindAll")}regexMatch(e){return new k("regex_match",[this,K(e)],"regexMatch").asBoolean()}stringContains(e){return new k("string_contains",[this,K(e)],"stringContains").asBoolean()}startsWith(e){return new k("starts_with",[this,K(e)],"startsWith").asBoolean()}endsWith(e){return new k("ends_with",[this,K(e)],"endsWith").asBoolean()}toLower(){return new k("to_lower",[this],"toLower")}toUpper(){return new k("to_upper",[this],"toUpper")}trim(e){let t=[this];return e&&t.push(K(e)),new k("trim",t,"trim")}ltrim(e){let t=[this];return e&&t.push(K(e)),new k("ltrim",t,"ltrim")}rtrim(e){let t=[this];return e&&t.push(K(e)),new k("rtrim",t,"rtrim")}type(){return new k("type",[this])}isType(e){return new k("is_type",[this,Oo(e)],"isType").asBoolean()}stringConcat(e,...t){let n=[e,...t].map(K);return new k("string_concat",[this,...n],"stringConcat")}stringIndexOf(e){return new k("string_index_of",[this,K(e)],"stringIndexOf")}stringRepeat(e){return new k("string_repeat",[this,K(e)],"stringRepeat")}stringReplaceAll(e,t){return new k("string_replace_all",[this,K(e),K(t)],"stringReplaceAll")}stringReplaceOne(e,t){return new k("string_replace_one",[this,K(e),K(t)],"stringReplaceOne")}concat(e,...t){let n=[e,...t].map(K);return new k("concat",[this,...n],"concat")}reverse(){return new k("reverse",[this],"reverse")}arrayFilter(e,t){return new k("array_filter",[this,K(e),t],"arrayFilter")}arrayTransform(e,t){return new k("array_transform",[this,K(e),t],"arrayTransform")}arrayTransformWithIndex(e,t,n){return new k("array_transform",[this,K(e),K(t),n],"arrayTransformWithIndex")}arraySlice(e,t){let n=[this,K(e)];return t!==void 0&&n.push(K(t)),new k("array_slice",n,"arraySlice")}arrayFirst(){return new k("array_first",[this],"arrayFirst")}arrayFirstN(e){return new k("array_first_n",[this,K(e)],"arrayFirstN")}arrayLast(){return new k("array_last",[this],"arrayLast")}arrayLastN(e){return new k("array_last_n",[this,K(e)],"arrayLastN")}arrayMaximum(){return new k("maximum",[this],"arrayMaximum")}arrayMaximumN(e){return new k("maximum_n",[this,K(e)],"arrayMaximumN")}arrayMinimum(){return new k("minimum",[this],"arrayMinimum")}arrayMinimumN(e){return new k("minimum_n",[this,K(e)],"arrayMinimumN")}arrayIndexOf(e){return new k("array_index_of",[this,K(e),K("first")],"arrayIndexOf")}arrayLastIndexOf(e){return new k("array_index_of",[this,K(e),K("last")],"arrayLastIndexOf")}arrayIndexOfAll(e){return new k("array_index_of_all",[this,K(e)],"arrayIndexOfAll")}byteLength(){return new k("byte_length",[this],"byteLength")}ceil(){return new k("ceil",[this])}floor(){return new k("floor",[this])}abs(){return new k("abs",[this])}exp(){return new k("exp",[this])}mapGet(e){return new k("map_get",[this,Oo(e)],"mapGet")}mapSet(e,t,...n){let s=[this,K(e),K(t),...n.map(K)];return new k("map_set",s,"mapSet")}mapKeys(){return new k("map_keys",[this],"mapKeys")}mapValues(){return new k("map_values",[this],"mapValues")}mapEntries(){return new k("map_entries",[this],"mapEntries")}getField(e){return new k("get_field",[this,K(e)],"get_field")}count(){return Pt._create("count",[this],"count")}sum(){return Pt._create("sum",[this],"sum")}average(){return Pt._create("average",[this],"average")}minimum(){return Pt._create("minimum",[this],"minimum")}maximum(){return Pt._create("maximum",[this],"maximum")}first(){return Pt._create("first",[this],"first")}last(){return Pt._create("last",[this],"last")}arrayAgg(){return Pt._create("array_agg",[this],"arrayAgg")}arrayAggDistinct(){return Pt._create("array_agg_distinct",[this],"arrayAggDistinct")}countDistinct(){return Pt._create("count_distinct",[this],"countDistinct")}logicalMaximum(e,...t){let n=[e,...t];return new k("maximum",[this,...n.map(K)],"logicalMaximum")}logicalMinimum(e,...t){let n=[e,...t];return new k("minimum",[this,...n.map(K)],"minimum")}vectorLength(){return new k("vector_length",[this],"vectorLength")}cosineDistance(e){return new k("cosine_distance",[this,rf(e)],"cosineDistance")}dotProduct(e){return new k("dot_product",[this,rf(e)],"dotProduct")}euclideanDistance(e){return new k("euclidean_distance",[this,rf(e)],"euclideanDistance")}unixMicrosToTimestamp(){return new k("unix_micros_to_timestamp",[this],"unixMicrosToTimestamp")}timestampToUnixMicros(){return new k("timestamp_to_unix_micros",[this],"timestampToUnixMicros")}unixMillisToTimestamp(){return new k("unix_millis_to_timestamp",[this],"unixMillisToTimestamp")}timestampToUnixMillis(){return new k("timestamp_to_unix_millis",[this],"timestampToUnixMillis")}unixSecondsToTimestamp(){return new k("unix_seconds_to_timestamp",[this],"unixSecondsToTimestamp")}timestampToUnixSeconds(){return new k("timestamp_to_unix_seconds",[this],"timestampToUnixSeconds")}timestampAdd(e,t){return new k("timestamp_add",[this,K(e),K(t)],"timestampAdd")}timestampSubtract(e,t){return new k("timestamp_subtract",[this,K(e),K(t)],"timestampSubtract")}timestampDiff(e,t){return new k("timestamp_diff",[this,aB(e),K(t)],"timestampDiff")}timestampExtract(e,t){let n=[this,K(e)];return t&&n.push(K(t)),new k("timestamp_extract",n,"timestampExtract")}documentId(){return new k("document_id",[this],"documentId")}parent(){return new k("parent",[this],"parent")}substring(e,t){let n=K(e);return new k("substring",t===void 0?[this,n]:[this,n,K(t)],"substring")}arrayGet(e){return new k("array_get",[this,K(e)],"arrayGet")}isError(){return new k("is_error",[this],"isError").asBoolean()}ifError(e){let t=new k("if_error",[this,K(e)],"ifError");return e instanceof Tr?t.asBoolean():t}isAbsent(){return new k("is_absent",[this],"isAbsent").asBoolean()}mapRemove(e){return new k("map_remove",[this,K(e)],"mapRemove")}mapMerge(e,...t){let n=K(e),s=t.map(K);return new k("map_merge",[this,n,...s],"mapMerge")}pow(e){return new k("pow",[this,K(e)])}trunc(e){return e===void 0?new k("trunc",[this]):new k("trunc",[this,K(e)],"trunc")}round(e){return e===void 0?new k("round",[this]):new k("round",[this,K(e)],"round")}collectionId(){return new k("collection_id",[this])}length(){return new k("length",[this])}ln(){return new k("ln",[this])}sqrt(){return new k("sqrt",[this])}stringReverse(){return new k("string_reverse",[this])}ifAbsent(e){return new k("if_absent",[this,K(e)],"ifAbsent")}ifNull(e){return new k("if_null",[this,K(e)],"ifNull")}coalesce(e,...t){return new k("coalesce",[this,K(e),...t.map(K)],"coalesce")}join(e){return new k("join",[this,K(e)],"join")}log10(){return new k("log10",[this])}arraySum(){return new k("sum",[this])}split(e){return new k("split",[this,K(e)])}timestampTruncate(e,t){let n=[this,K(e)];return t&&n.push(K(t)),new k("timestamp_trunc",n)}ascending(){return Vv(this)}descending(){return Mv(this)}as(e){return new ad(this,e,"as")}},Pt=class r{constructor(e,t){this.name=e,this.params=t,this.exprType="AggregateFunction",this._protoValueType="ProtoValue"}static _create(e,t,n){let s=new r(e,t);return s._methodName=n,s}as(e){return new id(this,e,"as")}over(e){return new cd(this.name,this.params,new ud(e),"over")}_toProto(e){return{functionValue:{name:this.name,args:this.params.map(t=>t._toProto(e))}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e))}},id=class{constructor(e,t,n){this.aggregate=e,this.alias=t,this._methodName=n}_readUserData(e){this.aggregate._readUserData(e)}},ad=class{constructor(e,t,n){this.expr=e,this.alias=t,this._methodName=n,this.exprType="AliasedExpression",this.selectable=!0}_readUserData(e){this.expr._readUserData(e)}},Cs=class extends mn{constructor(e,t){super(),this.fi=e,this._methodName=t,this.expressionType="ListOfExpressions"}_toProto(e){return{arrayValue:{values:this.fi.map(t=>t._toProto(e))}}}_readUserData(e){this.fi.forEach(t=>t._readUserData(e))}},Qn=class extends mn{constructor(e,t){super(),this.fieldPath=e,this._methodName=t,this.expressionType="Field",this.selectable=!0}get _fieldPath(){return this.fieldPath}get fieldName(){return this.fieldPath.canonicalString()}get alias(){return this.fieldName}get expr(){return this}geoDistance(e){return new k("geo_distance",[this,K(e)],"geoDistance")}_toProto(e){return{fieldReferenceValue:this.fieldPath.canonicalString()}}_readUserData(e){}};function Nc(r){return Fv(r,"field")}function Fv(r,e){return new Qn(typeof r=="string"?un===r?Vg()._internalPath:Cn("field",r):r._internalPath,e)}var ks=class r extends mn{constructor(e,t){super(),this.value=e,this._methodName=t,this.expressionType="Constant"}static _fromProto(e){let t=new r(e,void 0);return t._protoValue=e,t}_toProto(e){return q(this._protoValue!==void 0,237),this._protoValue}_getValue(){return this._protoValue}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,xv(this._protoValue)||(this._protoValue=gn(this.value,e))}};function Oo(r,e){return FD(r,"constant")}function FD(r,e){let t=new ks(r,e);return typeof r=="boolean"?new fl(t):t}var k=class extends mn{constructor(e,t,n,s){super(),this.name=e,this.params=t,this.expressionType="Function",this._optionsProto=void 0,n!==void 0&&(this._methodName=n),s!==void 0&&(this._options=s)}get _optionsUtil(){return new dt({})}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(n=>n._toProto(e))}};return this._optionsProto&&(t.functionValue.options=this._optionsProto),t}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this._options&&(this._optionsProto=this._optionsUtil.getOptionsProto(e,this._options))}},Tr=class r extends mn{get _methodName(){return this._expr._methodName}countIf(){return Pt._create("count_if",[this],"countIf")}not(){return new k("not",[this],"not").asBoolean()}conditional(e,t){return new k("conditional",[this,e,t],"conditional")}ifError(e){let t=K(e),n=new k("if_error",[this,t],"ifError");return t instanceof r?n.asBoolean():n}_toProto(e){return this._expr._toProto(e)}_readUserData(e){this._expr._readUserData(e)}},hl=class extends Tr{constructor(e){super(),this._expr=e,this.expressionType="Function"}},fl=class extends Tr{constructor(e){super(),this._expr=e,this.expressionType="Constant"}_getValue(){return this._expr._getValue()}},od=class extends Tr{constructor(e){super(),this._expr=e,this.expressionType="Field"}};function Lv(r,e){let t=[];for(let n in r)if(Object.prototype.hasOwnProperty.call(r,n)){let s=r[n];t.push(Oo(n)),t.push(K(s))}return new k("map",t,"map")}function kv(r){return function(t,n){return new k("array",t.map(s=>K(s)),n)}(r,"array")}function Vv(r){return new xo(aB(r),"ascending","ascending")}function Mv(r){return new xo(aB(r),"descending","descending")}var xo=class{constructor(e,t,n){this.expr=e,this.direction=t,this._methodName=n,this._protoValueType="ProtoValue"}_toProto(e){return{mapValue:{fields:{direction:$c(this.direction),expression:this.expr._toProto(e)}}}}_readUserData(e){this.expr._readUserData(e)}};function sf(r){return r instanceof mn}var ud=class{constructor(e){this._protoValueType="ProtoValue";let t=e.sort;this.partition=(e.partition??[]).map(aB),this.sort=t===void 0?[]:Array.isArray(t)?t:[t],this.documents=e.documents,this.range=e.range}_toProto(e){let t={};return this.partition.length>0&&(t.partition={arrayValue:{values:this.partition.map(n=>n._toProto(e))}}),this.sort.length>0&&(t.sort={arrayValue:{values:this.sort.map(n=>n._toProto(e))}}),this.documents!==void 0&&(t.documents=this.frameToProto(e,this.documents)),this.range!==void 0&&(t.range=this.frameToProto(e,this.range)),{mapValue:{fields:t}}}_readUserData(e){this.partition.forEach(t=>t._readUserData(e)),this.sort.forEach(t=>t._readUserData(e));for(let t of[this.documents,this.range])t!==void 0&&(sf(t.preceding)&&t.preceding._readUserData(e),sf(t.following)&&t.following._readUserData(e))}frameToProto(e,t){let n={};t.preceding!==void 0&&(n.preceding=this.frameBoundToProto(e,t.preceding,"preceding")),t.following!==void 0&&(n.following=this.frameBoundToProto(e,t.following,"following"));let s=t.unit;return s!==void 0&&(n.unit=$c(s)),{mapValue:{fields:n}}}frameBoundToProto(e,t,n){if(typeof t=="number")return Bu(e,t);if(_w(t))return $c(t);if(sf(t))return t._toProto(e);throw new G("invalid-argument",`Invalid window frame bound: '${n}'. Expected a number, 'current', 'unbounded', or an Expression.`)}},cd=class{constructor(e,t=[],n,s){this.name=e,this.params=t,this.window=n,this._methodName=s,this.exprType="WindowFunction",this._protoValueType="ProtoValue"}as(e){return new ld(this,e,"as")}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(n=>n._toProto(e))}};return this.window===void 0?t:{functionValue:{name:"over",args:[t,this.window._toProto(e)]}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this.window?._readUserData(e)}},ld=class{constructor(e,t,n){this.windowFunction=e,this.alias=t,this._methodName=n}_readUserData(e){this.windowFunction._readUserData(e)}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Et=class{constructor(e){this.optionsProto=void 0,{rawOptions:this.rawOptions,...this.knownOptions}=e}_readUserData(e){this.optionsProto=this._optionsUtil.getOptionsProto(e,this.knownOptions,this.rawOptions)}_toProto(e){return{name:this._name,options:this.optionsProto}}},dl=class extends Et{get _name(){return"add_fields"}get _optionsUtil(){return new dt({})}constructor(e,t){super(t),this.fields=e}_toProto(e){return{...super._toProto(e),args:[Ro(e,this.fields)]}}_readUserData(e){super._readUserData(e),Ar(this.fields,e)}};var pl=class extends Et{get _name(){return"aggregate"}get _optionsUtil(){return new dt({})}constructor(e,t,n){super(n),this.groups=e,this.accumulators=t}_toProto(e){return{...super._toProto(e),args:[Ro(e,this.accumulators),Ro(e,this.groups)]}}_readUserData(e){super._readUserData(e),Ar(this.groups,e),Ar(this.accumulators,e)}},gl=class extends Et{get _name(){return"distinct"}get _optionsUtil(){return new dt({})}constructor(e,t){super(t),this.groups=e}_toProto(e){return{...super._toProto(e),args:[Ro(e,this.groups)]}}_readUserData(e){super._readUserData(e),Ar(this.groups,e)}},Vs=class extends Et{get _name(){return"collection"}get _optionsUtil(){return new dt({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.gi=Gv(e)}_toProto(e){return{...super._toProto(e),args:[{referenceValue:this.gi}]}}_readUserData(e){super._readUserData(e)}},Ms=class extends Et{get _name(){return"collection_group"}get _optionsUtil(){return new dt({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.collectionId=e}_toProto(e){return{...super._toProto(e),args:[{referenceValue:""},{stringValue:this.collectionId}]}}_readUserData(e){super._readUserData(e)}};var Ki=class extends Et{get _name(){return"database"}get _optionsUtil(){return new dt({})}_toProto(e){return{...super._toProto(e)}}_readUserData(e){super._readUserData(e)}},Ji=class extends Et{get _name(){return"documents"}get _optionsUtil(){return new dt({})}constructor(e,t){if(super(t),!e||e.length===0)throw new G(x.INVALID_ARGUMENT,"Empty document paths are not allowed in DocumentsSource");let n=e.map(i=>i.startsWith("/")?i:"/"+i),s=new Set(n);if(s.size!==n.length)throw new G(x.INVALID_ARGUMENT,"Duplicate document paths are not allowed in DocumentsSource");this.yi=n,this.wi=s}_toProto(e){return{...super._toProto(e),args:this.yi.map(t=>({referenceValue:t}))}}_readUserData(e){super._readUserData(e)}};var Gs=class extends Et{get _name(){return"where"}get _optionsUtil(){return new dt({})}constructor(e,t){super(t),this.condition=e}_toProto(e){return{...super._toProto(e),args:[this.condition._toProto(e)]}}_readUserData(e){super._readUserData(e),Ar(this.condition,e)}};var En=class extends Et{get _name(){return"limit"}get _optionsUtil(){return new dt({})}constructor(e,t){q(!isNaN(e)&&e!==1/0&&e!==-1/0,34860),super(t),this.limit=e}_toProto(e){return{...super._toProto(e),args:[Bu(e,this.limit)]}}},Cl=class extends Et{get _name(){return"offset"}get _optionsUtil(){return new dt({})}constructor(e,t){super(t),this.offset=e}_toProto(e){return{...super._toProto(e),args:[Bu(e,this.offset)]}}},Bd=class extends Et{get _name(){return"select"}get _optionsUtil(){return new dt({})}constructor(e,t){super(t),this.selections=e}_toProto(e){return{...super._toProto(e),args:[Ro(e,this.selections)]}}_readUserData(e){super._readUserData(e),Ar(this.selections,e)}},Ht=class extends Et{get _name(){return"sort"}get _optionsUtil(){return new dt({})}constructor(e,t){super(t),this.orderings=e}_toProto(e){return{...super._toProto(e),args:this.orderings.map(t=>t._toProto(e))}}_readUserData(e){super._readUserData(e),Ar(this.orderings,e)}};var hd=class r extends Et{get _name(){return"replace_with"}get _optionsUtil(){return new dt({})}constructor(e,t){super(t),this.map=e}_toProto(e){return{...super._toProto(e),args:[this.map._toProto(e),$c(r.Si)]}}_readUserData(e){super._readUserData(e),Ar(this.map,e)}};hd.Si="full_replace";function Gv(r){let e=typeof r=="string"?r:r.path;return e.startsWith("/")?e:"/"+e}function Ar(r,e){return vD(r)?r._readUserData(e):Array.isArray(r)?r.forEach(t=>t._readUserData(e)):r instanceof Map?r.forEach(t=>t._readUserData(e)):Object.values(r).forEach(t=>t._readUserData(e)),r}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fd=class r{constructor(e,t,n,s){this._db=e,this.userDataReader=t,this._userDataWriter=n,this.stages=s}Fi(e,t){let n=this.userDataReader.createContext(3,e);return vD(t)?t._readUserData(n):Array.isArray(t)?t.forEach(s=>s._readUserData(n)):t.forEach(s=>s._readUserData(n)),t}where(e){let t=this.stages.map(n=>n);return this.Fi("where",e),t.push(new Gs(e,{})),new r(this._db,this.userDataReader,this._userDataWriter,t)}limit(e){let t=this.stages.map(n=>n);return t.push(new En(e,{})),new r(this._db,this.userDataReader,this._userDataWriter,t)}sort(e,...t){let n=this.stages.map(s=>s);return"orderings"in e?n.push(new Ht(this.Fi("sort",e.orderings),{})):n.push(new Ht(this.Fi("sort",[e,...t]),{})),new r(this._db,this.userDataReader,this._userDataWriter,n)}Oi(e){return{pipeline:{stages:this.stages.map(t=>t._toProto(e))}}}};// Copyright 2024 Google LLC* @license
var tt=class{constructor(e,t,n){this.serializer=e,this.stages=t,this.listenOptions=n,this.isCorePipeline=!0}getPipelineCollection(){return hu(this)}getPipelineCollectionGroup(){return qg(this)}getPipelineCollectionId(){return LD(this)}getPipelineDocuments(){return ml(this)}getPipelineFlavor(){return function(t){let n="exact";return t.stages.forEach((s,i)=>{s._name!==gl.name&&s._name!==pl.name||(n="keyless"),s._name===Bd.name&&n==="exact"&&(n="augmented"),s._name===dl.name&&i<t.stages.length-1&&n==="exact"&&(n="augmented")}),n}(this)}getPipelineSourceType(){return Ln(this)}};function Ln(r){let e=r.stages[0];return e instanceof Vs||e instanceof Ms||e instanceof Ki||e instanceof Ji?e._name:"unknown"}function hu(r){if(Ln(r)==="collection")return r.stages[0].gi}function qg(r){if(Ln(r)==="collection_group")return r.stages[0].collectionId}function LD(r){switch(Ln(r)){case"collection":return he.fromString(hu(r)).lastSegment();case"collection_group":return qg(r);default:return}}function ml(r){if(Ln(r)==="documents")return r.stages[0].yi}var v=class r{constructor(e,t){this.type=e,this.value=t}static Mi(){return new r("ERROR",void 0)}static Ni(){return new r("UNSET",void 0)}static Bi(){return new r("NULL",Un)}static newValue(e){return xt(e)?new r("NULL",Un):function(n){return!!n&&"booleanValue"in n}(e)?new r("BOOLEAN",e):ln(e)?new r("INT",e):Bn(e)?new r("DOUBLE",e):function(n){return!!n&&"timestampValue"in n&&!!n.timestampValue}(e)?new r("TIMESTAMP",e):function(n){return!!n&&"stringValue"in n}(e)?new r("STRING",e):function(n){return!!n&&"bytesValue"in n}(e)?new r("BYTES",e):e.referenceValue?new r("REFERENCE",e):e.geoPointValue?new r("GEO_POINT",e):yr(e)?new r("ARRAY",e):pf(e)?new r("VECTOR",e):_s(e)?new r("MAP",e):new r("ERROR",void 0)}Li(){return this.type==="ERROR"||this.type==="UNSET"}$i(){return this.type==="NULL"}};function ho(r){if(!r.Li())return r.value}function kD(r){return r instanceof Tr?r._expr:r}function ie(r){if((r=kD(r))instanceof Qn)return new dd(r);if(r instanceof ks)return new pd(r);if(r instanceof Cs)return new gd(r);if(r instanceof k){if(r.name==="add")return new Cd(r);if(r.name==="subtract")return new md(r);if(r.name==="multiply")return new Ed(r);if(r.name==="divide")return new _d(r);if(r.name==="mod")return new yd(r);if(r.name==="and")return new wd(r);if(r.name==="equal")return new Fd(r);if(r.name==="not_equal")return new Ld(r);if(r.name==="less_than")return new kd(r);if(r.name==="less_than_or_equal")return new Vd(r);if(r.name==="greater_than")return new Md(r);if(r.name==="greater_than_or_equal")return new Gd(r);if(r.name==="array_concat")return new Ud(r);if(r.name==="array_reverse")return new Hd(r);if(r.name==="array_contains")return new qd(r);if(r.name==="array_contains_all")return new jd(r);if(r.name==="array_contains_any")return new Kd(r);if(r.name==="array_length")return new Jd(r);if(r.name==="array_element")return new zd(r);if(r.name==="equal_any")return new El(r);if(r.name==="not_equal_any")return new Td(r);if(r.name==="is_nan")return new Ad(r);if(r.name==="is_not_nan")return new bd(r);if(r.name==="is_null")return new vd(r);if(r.name==="is_not_null")return new Sd(r);if(r.name==="is_error")return new Rd(r);if(r.name==="exists")return new Pd(r);if(r.name==="not")return new zi(r);if(r.name==="or")return new Dd(r);if(r.name==="xor")return new Id(r);if(r.name==="conditional")return new Nd(r);if(r.name==="maximum")return new Od(r);if(r.name==="minimum")return new xd(r);if(r.name==="reverse")return new Wd(r);if(r.name==="replace_first")return new Qd(r);if(r.name==="replace_all")return new $d(r);if(r.name==="char_length")return new Yd(r);if(r.name==="byte_length")return new Xd(r);if(r.name==="like")return new Zd(r);if(r.name==="regex_contains")return new ep(r);if(r.name==="regex_match")return new tp(r);if(r.name==="string_contains")return new np(r);if(r.name==="starts_with")return new rp(r);if(r.name==="ends_with")return new sp(r);if(r.name==="to_lower")return new ip(r);if(r.name==="to_upper")return new ap(r);if(r.name==="trim")return new op(r);if(r.name==="string_concat")return new up(r);if(r.name==="map_get")return new cp(r);if(r.name==="cosine_distance")return new lp(r);if(r.name==="dot_product")return new Bp(r);if(r.name==="euclidean_distance")return new hp(r);if(r.name==="vector_length")return new fp(r);if(r.name==="unix_micros_to_timestamp")return new dp(r);if(r.name==="timestamp_to_unix_micros")return new Cp(r);if(r.name==="unix_millis_to_timestamp")return new pp(r);if(r.name==="timestamp_to_unix_millis")return new mp(r);if(r.name==="unix_seconds_to_timestamp")return new gp(r);if(r.name==="timestamp_to_unix_seconds")return new Ep(r);if(r.name==="timestamp_add")return new _p(r);if(r.name==="timestamp_subtract")return new yp(r)}throw new Error(`Unknown Expr : ${r}`)}var dd=class{constructor(e){this.expr=e}evaluate(e,t){if(this.expr.fieldName===un)return v.newValue({referenceValue:Vi(e.serializer,t.key)});if(this.expr.fieldName==="__update_time__")return v.newValue({timestampValue:Pc(e.serializer,t.version)});if(this.expr.fieldName==="__create_time__")return v.newValue({timestampValue:Pc(e.serializer,t.createTime)});let n=t.data.field(this.expr._fieldPath);return n?au(n)?v.newValue(function(i,a){if(i.serverTimestampBehavior==="estimate")return{timestampValue:Pc(i.serializer,te.fromTimestamp(Ai(a)))};if(i.serverTimestampBehavior==="previous"){let o=ou(a);if(o)return o}return{nullValue:"NULL_VALUE"}}(e,n)):v.newValue(n):v.Ni()}},pd=class{constructor(e){this.expr=e}evaluate(e,t){return v.newValue(this.expr._getValue())}},gd=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.fi.map(s=>ie(s).evaluate(e,t));return n.some(s=>s.Li())?v.Mi():v.newValue({arrayValue:{values:n.map(s=>s.value)}})}};function at(r){return Bn(r)?Number(r.doubleValue):Number(r.integerValue)}function _n(r){return BigInt(r.integerValue)}var Uv=BigInt("0x7fffffffffffffff"),Hv=-BigInt("0x8000000000000000"),Us=class{constructor(e){this.expr=e}evaluate(e,t){q(this.expr.params.length>=2,24778);let n=ie(this.expr.params[0]).evaluate(e,t),s=ie(this.expr.params[1]).evaluate(e,t),i=this.Ui(n,s);for(let a of this.expr.params.slice(2)){let o=ie(a).evaluate(e,t);i=this.Ui(i,o)}return i}Ui(e,t){if(e.Li()||t.Li())return v.Mi();if(e.$i()||t.$i())return v.Bi();let n=e.value,s=t.value;if(!Bn(n)&&!ln(n)||!Bn(s)&&!ln(s))return v.Mi();if(Bn(n)||Bn(s)){let i=this.ki(n,s);return i?v.newValue(i):v.Mi()}if(ln(n)&&ln(s)){let i=this.Qi(n,s);return i===void 0?v.Mi():typeof i=="number"?v.newValue({doubleValue:i}):i<Hv||i>Uv?v.Mi():v.newValue({integerValue:`${i}`})}return v.Mi()}};function $n(r,e){return Ue(r)!==Ue(e)?"TYPE_MISMATCH":rt(r)||rt(e)?"NOT_EQ":xt(r)&&xt(e)?"EQ":xt(r)||xt(e)?"NULL":yr(r)&&yr(e)?function(n,s){if(n.values?.length!==s.values?.length)return"NOT_EQ";let i=!1;for(let a=0;a<(n.values?.length??0);a++){let o=n.values[a],c=s.values[a];switch($n(o,c)){case"EQ":break;case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":i=!0;break;default:Y(44609,{qi:o,Ki:c})}}return i?"NULL":"EQ"}(r.arrayValue,e.arrayValue):pf(r)&&pf(e)||_s(r)&&_s(e)?function(n,s){let i=n.fields||{},a=s.fields||{};if(vs(i)!==vs(a))return"NOT_EQ";let o=!1;for(let c in i)if(i.hasOwnProperty(c)){if(a[c]===void 0)return"NOT_EQ";switch($n(i[c],a[c])){case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":o=!0}}return o?"NULL":"EQ"}(r.mapValue,e.mapValue):function(n,s){return qt(n,s,{xe:!1,be:!0,Se:!0})}(r,e)?"EQ":"NOT_EQ"}var Cd=class extends Us{Qi(e,t){return _n(e)+_n(t)}ki(e,t){return{doubleValue:at(e)+at(t)}}},md=class extends Us{constructor(e){super(e),this.expr=e}Qi(e,t){return _n(e)-_n(t)}ki(e,t){return{doubleValue:at(e)-at(t)}}},Ed=class extends Us{constructor(e){super(e),this.expr=e}Qi(e,t){return _n(e)*_n(t)}ki(e,t){return{doubleValue:at(e)*at(t)}}},_d=class extends Us{constructor(e){super(e),this.expr=e}Qi(e,t){let n=_n(t);if(n!==BigInt(0))return _n(e)/n}ki(e,t){let n=at(t);return n===0?{doubleValue:bi(n)?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY}:{doubleValue:at(e)/n}}},yd=class extends Us{constructor(e){super(e),this.expr=e}Qi(e,t){let n=_n(t);if(n!==BigInt(0))return _n(e)%n}ki(e,t){let n=at(t);if(n!==0)return{doubleValue:at(e)%n}}},wd=class{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=ie(i).evaluate(e,t);switch(a.type){case"BOOLEAN":if(!a.value?.booleanValue)return v.newValue(nt);break;case"NULL":s=!0;break;default:n=!0}}return n?v.Mi():s?v.Bi():v.newValue(bt)}},zi=class{constructor(e){this.expr=e}evaluate(e,t){q(this.expr.params.length===1,9634);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BOOLEAN":return v.newValue({booleanValue:!n.value?.booleanValue});case"NULL":return v.Bi();default:return v.Mi()}}},Dd=class{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=ie(i).evaluate(e,t);switch(a.type){case"BOOLEAN":if(a.value?.booleanValue)return v.newValue(bt);break;case"NULL":s=!0;break;default:n=!0}}return n?v.Mi():s?v.Bi():v.newValue(nt)}},Id=class r{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=ie(i).evaluate(e,t);switch(a.type){case"BOOLEAN":n=r.xor(n,!!a.value?.booleanValue);break;case"NULL":s=!0;break;default:return v.Mi()}}return s?v.Bi():v.newValue({booleanValue:n})}static xor(e,t){return(e||t)&&!(e&&t)}},El=class{constructor(e){this.expr=e}evaluate(e,t){q(this.expr.params.length===2,55094);let n=!1,s=ie(this.expr.params[0]).evaluate(e,t);switch(s.type){case"NULL":n=!0;break;case"ERROR":case"UNSET":return v.Mi()}let i=ie(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return v.Mi()}if(n)return v.Bi();for(let a of i.value?.arrayValue?.values??[])switch(xt(s.value)&&xt(a)?"EQ":$n(s.value,a)){case"EQ":return v.newValue(bt);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:Y(44608,{value:s.value,candidate:a})}return n?v.Bi():v.newValue(nt)}},Td=class{constructor(e){this.expr=e}evaluate(e,t){return new zi(new k("not",[new k("equal_any",this.expr.params)])).evaluate(e,t)}},Ad=class{constructor(e){this.expr=e}evaluate(e,t){q(this.expr.params.length===1,23322);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"INT":return v.newValue(nt);case"DOUBLE":return v.newValue({booleanValue:isNaN(at(n.value))});case"NULL":return v.Bi();default:return v.Mi()}}},bd=class{constructor(e){this.expr=e}evaluate(e,t){return q(this.expr.params.length===1,50406),new zi(new k("not",[new k("is_nan",this.expr.params)])).evaluate(e,t)}},vd=class{constructor(e){this.expr=e}evaluate(e,t){switch(q(this.expr.params.length===1,23123),ie(this.expr.params[0]).evaluate(e,t).type){case"NULL":return v.newValue(bt);case"UNSET":case"ERROR":return v.Mi();default:return v.newValue(nt)}}},Sd=class{constructor(e){this.expr=e}evaluate(e,t){return q(this.expr.params.length===1,23167),new zi(new k("not",[new k("is_null",this.expr.params)])).evaluate(e,t)}},Rd=class{constructor(e){this.expr=e}evaluate(e,t){return q(this.expr.params.length===1,5228),ie(this.expr.params[0]).evaluate(e,t).type==="ERROR"?v.newValue(bt):v.newValue(nt)}},Pd=class{constructor(e){this.expr=e}evaluate(e,t){switch(q(this.expr.params.length===1,6877),ie(this.expr.params[0]).evaluate(e,t).type){case"ERROR":return v.Mi();case"UNSET":return v.newValue(nt);default:return v.newValue(bt)}}},Nd=class{constructor(e){this.expr=e}evaluate(e,t){q(this.expr.params.length===3,11706);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BOOLEAN":return n.value?.booleanValue?ie(this.expr.params[1]).evaluate(e,t):ie(this.expr.params[2]).evaluate(e,t);case"NULL":return ie(this.expr.params[2]).evaluate(e,t);default:return v.Mi()}}},Od=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(i=>ie(i).evaluate(e,t)),s;for(let i of n)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||ft(i.value,s.value)>0?i:s}return s===void 0?v.Bi():s}},xd=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(i=>ie(i).evaluate(e,t)),s;for(let i of n)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||ft(i.value,s.value)<0?i:s}return s===void 0?v.Bi():s}},br=class{constructor(e){this.expr=e}evaluate(e,t){q(this.expr.params.length===2,31033,`${this.expr.name}() function should have exactly 2 params`);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"ERROR":case"UNSET":return v.Mi()}let s=ie(this.expr.params[1]).evaluate(e,t);switch(s.type){case"ERROR":case"UNSET":return v.Mi()}return this.Wi(n,s)}},Fd=class extends br{constructor(e){super(e),this.expr=e}Wi(e,t){if(e.$i()&&t.$i())return v.newValue(bt);if(e.$i()||t.$i()||rt(e.value)||rt(t.value)||Ue(e.value)!==Ue(t.value))return v.newValue(nt);switch($n(e.value,t.value)){case"EQ":return v.newValue(bt);case"NOT_EQ":return v.newValue(nt);case"NULL":return v.Bi();default:Y(44615,{left:e,right:t})}}},Ld=class extends br{constructor(e){super(e),this.expr=e}Wi(e,t){switch($n(e.value,t.value)){case"EQ":return v.newValue(nt);case"NOT_EQ":case"TYPE_MISMATCH":return v.newValue(bt);case"NULL":return v.Bi();default:Y(44614,{left:e,right:t})}}},kd=class extends br{constructor(e){super(e),this.expr=e}Wi(e,t){return Ue(e.value)!==Ue(t.value)||rt(e.value)||rt(t.value)?v.newValue(nt):v.newValue({booleanValue:ft(e.value,t.value)<0})}},Vd=class extends br{constructor(e){super(e),this.expr=e}Wi(e,t){return Ue(e.value)!==Ue(t.value)||rt(e.value)||rt(t.value)?v.newValue(nt):$n(e.value,t.value)==="EQ"?v.newValue(bt):v.newValue({booleanValue:ft(e.value,t.value)<0})}},Md=class extends br{constructor(e){super(e),this.expr=e}Wi(e,t){return Ue(e.value)!==Ue(t.value)||rt(e.value)||rt(t.value)?v.newValue(nt):v.newValue({booleanValue:ft(e.value,t.value)>0})}},Gd=class extends br{constructor(e){super(e),this.expr=e}Wi(e,t){return Ue(e.value)!==Ue(t.value)||rt(e.value)||rt(t.value)?v.newValue(nt):$n(e.value,t.value)==="EQ"?v.newValue(bt):v.newValue({booleanValue:ft(e.value,t.value)>0})}},Ud=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},Hd=class{constructor(e){this.expr=e}evaluate(e,t){q(this.expr.params.length===1,216);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return v.Bi();case"ARRAY":{let s=n.value.arrayValue?.values??[];return v.newValue({arrayValue:{values:[...s].reverse()}})}default:return v.Mi()}}},qd=class{constructor(e){this.expr=e}evaluate(e,t){return q(this.expr.params.length===2,52884),new El(new k("eq_any",[this.expr.params[1],this.expr.params[0]])).evaluate(e,t)}},jd=class{constructor(e){this.expr=e}evaluate(e,t){q(this.expr.params.length===2,1392);let n=!1,s=ie(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":n=!0;break;default:return v.Mi()}let i=ie(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return v.Mi()}if(n)return v.Bi();let a=i.value?.arrayValue?.values??[],o=s.value?.arrayValue?.values??[];for(let c of a){let l=!1;n=!1;for(let B of o){switch(xt(c)&&xt(B)?"EQ":$n(c,B)){case"EQ":l=!0;break;case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:Y(44613,{value:B,search:c})}if(l)break}if(!l)return v.newValue(nt)}return v.newValue(bt)}},Kd=class{constructor(e){this.expr=e}evaluate(e,t){q(this.expr.params.length===2,2680);let n=!1,s=ie(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":n=!0;break;default:return v.Mi()}let i=ie(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return v.Mi()}if(n)return v.Bi();let a=i.value?.arrayValue?.values??[],o=s.value?.arrayValue?.values??[];for(let c of o)for(let l of a)switch(xt(c)&&xt(l)?"EQ":$n(c,l)){case"EQ":return v.newValue(bt);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:Y(60403,{value:c,search:l})}return n?v.Bi():v.newValue(nt)}},Jd=class{constructor(e){this.expr=e}evaluate(e,t){q(this.expr.params.length===1,38605);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return v.Bi();case"ARRAY":return v.newValue({integerValue:`${n.value?.arrayValue?.values?.length??0}`});default:return v.Mi()}}},zd=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},Wd=class{constructor(e){this.expr=e}evaluate(e,t){q(this.expr.params.length===1,1508);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return v.Bi();case"BYTES":{let s=n.value?.bytesValue;if(typeof s=="string"){let i=ye.fromBase64String(s).toUint8Array();return i.reverse(),v.newValue({bytesValue:ye.fromUint8Array(i).toBase64()})}return v.newValue({bytesValue:new Uint8Array(s).reverse()})}case"STRING":{let s=n.value?.stringValue,i=new Intl.__PRIVATE_Segmenter(void 0,{granularity:"grapheme"}).segment(s),a=Array.from(i,o=>o.segment).reverse();return v.newValue({stringValue:a.join("")})}default:return v.Mi()}}},Qd=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},$d=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},Yd=class{constructor(e){this.expr=e}evaluate(e,t){q(this.expr.params.length===1,19400);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return v.Bi();case"STRING":{let s=function(a){let o=0;for(let c=0;c<a.length;c++){let l=a.codePointAt(c);if(l===void 0)return;if(l<=65535)if(l>=55296&&l<=57343)if(l<=56319){let B=a.codePointAt(c+1);B!==void 0&&B>=56320&&B<=57343?(o+=1,c++):o+=1}else o+=1;else o+=1;else{if(!(l<=1114111))return;o+=1,c++}}return o}(n.value.stringValue);return s===void 0?v.Mi():v.newValue({integerValue:s})}default:return v.Mi()}}},Xd=class{constructor(e){this.expr=e}evaluate(e,t){q(this.expr.params.length===1,8486);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BYTES":{let s=n.value?.bytesValue;return typeof s=="string"?v.newValue({integerValue:ye.fromBase64String(s).toUint8Array().length}):v.newValue({integerValue:new Uint8Array(s).length})}case"STRING":{let s=function(a){let o=0;for(let c=0;c<a.length;c++){let l=a.codePointAt(c);if(l===void 0)return;if(l>=55296&&l<=57343){if(!(l<=56319))return;{let B=a.codePointAt(c+1);if(B===void 0||!(B>=56320&&B<=57343))return;o+=4,c++}}else if(l<=127)o+=1;else if(l<=2047)o+=2;else if(l<=65535)o+=3;else{if(!(l<=1114111))return;o+=4,c++}}return o}(n.value?.stringValue);return s===void 0?v.Mi():v.newValue({integerValue:s})}case"NULL":return v.Bi();default:return v.Mi()}}},vr=class{constructor(e){this.expr=e}evaluate(e,t){q(this.expr.params.length===2,39773,`${this.expr.name}() function should have exactly two parameters`);let n=!1,s=ie(this.expr.params[0]).evaluate(e,t);switch(s.type){case"STRING":break;case"NULL":n=!0;break;default:return v.Mi()}let i=ie(this.expr.params[1]).evaluate(e,t);switch(i.type){case"STRING":break;case"NULL":n=!0;break;default:return v.Mi()}return n?v.Bi():this.Gi(s.value?.stringValue,i.value?.stringValue)}},Zd=class extends vr{Gi(e,t){try{let n=function(a){let o="";for(let c=0;c<a.length;c++){let l=a.charAt(c);switch(l){case"_":o+=".";break;case"%":o+=".*";break;case"\\":case".":case"*":case"?":case"+":case"^":case"$":case"|":case"(":case")":case"[":case"]":case"{":case"}":o+="\\"+l;break;default:o+=l}}return"^"+o+"$"}(t),s=_c.compile(n);return v.newValue({booleanValue:s.matches(e)})}catch(n){return kt(`Invalid LIKE pattern converted to regex: ${t}, returning error. Error: ${n}`),v.Mi()}}},ep=class extends vr{Gi(e,t){try{let n=_c.compile(t);return v.newValue({booleanValue:n.test(e)})}catch{return kt(`Invalid regex pattern found in regex_contains: ${t}, returning error`),v.Mi()}}},tp=class extends vr{Gi(e,t){try{return v.newValue({booleanValue:_c.compile(t).matches(e)})}catch{return kt(`Invalid regex pattern found in regex_match: ${t}, returning error`),v.Mi()}}},np=class extends vr{Gi(e,t){return v.newValue({booleanValue:e.includes(t)})}},rp=class extends vr{Gi(e,t){return v.newValue({booleanValue:e.startsWith(t)})}},sp=class extends vr{Gi(e,t){return v.newValue({booleanValue:e.endsWith(t)})}},ip=class{constructor(e){this.expr=e}evaluate(e,t){q(this.expr.params.length===1,29079);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return v.newValue({stringValue:n.value?.stringValue?.toLowerCase()});case"NULL":return v.Bi();default:return v.Mi()}}},ap=class{constructor(e){this.expr=e}evaluate(e,t){q(this.expr.params.length===1,60487);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return v.newValue({stringValue:n.value?.stringValue?.toUpperCase()});case"NULL":return v.Bi();default:return v.Mi()}}},op=class{constructor(e){this.expr=e}evaluate(e,t){q(this.expr.params.length===1,28544);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return v.newValue({stringValue:n.value?.stringValue?.trim()});case"NULL":return v.Bi();default:return v.Mi()}}},up=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(a=>ie(a).evaluate(e,t)),s="",i=!1;for(let a of n)switch(a.type){case"STRING":s+=a.value.stringValue;break;case"NULL":i=!0;break;default:return v.Mi()}return i?v.Bi():v.newValue({stringValue:s})}},cp=class{constructor(e){this.expr=e}evaluate(e,t){q(this.expr.params.length===2,4483);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"UNSET":return v.Ni();case"MAP":break;default:return v.Mi()}let s=ie(this.expr.params[1]).evaluate(e,t);if(s.type!=="STRING")return v.Mi();let i=n.value?.mapValue?.fields?.[s.value?.stringValue];return i===void 0?v.Ni():v.newValue(i)}},Fo=class{constructor(e){this.expr=e}evaluate(e,t){q(this.expr.params.length===2,25231,`${this.expr.name}() function should have exactly 2 params`);let n=!1,s=ie(this.expr.params[0]).evaluate(e,t);switch(s.type){case"VECTOR":break;case"NULL":n=!0;break;default:return v.Mi()}let i=ie(this.expr.params[1]).evaluate(e,t);switch(i.type){case"VECTOR":break;case"NULL":n=!0;break;default:return v.Mi()}if(n)return v.Bi();let a=gf(s.value),o=gf(i.value);if(a===void 0||o===void 0||a.values?.length!==o.values?.length)return v.Mi();let c=this.ji(a,o);return c===void 0||isNaN(c)?v.Mi():v.newValue({doubleValue:c})}},lp=class extends Fo{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return;let i=0,a=0,o=0;for(let l=0;l<n.length;l++){if(!qn(n[l])||!qn(s[l]))return;let B=at(n[l]),f=at(s[l]);i+=B*f,a+=B*B,o+=f*f}let c=Math.sqrt(a)*Math.sqrt(o);if(c!==0)return 1-Math.max(-1,Math.min(1,i/c))}},Bp=class extends Fo{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return 0;let i=0;for(let a=0;a<n.length;a++){if(!qn(n[a])||!qn(s[a]))return;i+=at(n[a])*at(s[a])}return i}},hp=class extends Fo{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return 0;let i=0;for(let a=0;a<n.length;a++){if(!qn(n[a])||!qn(s[a]))return;let o=at(n[a]),c=at(s[a]);i+=Math.pow(o-c,2)}return Math.sqrt(i)}},fp=class{constructor(e){this.expr=e}evaluate(e,t){q(this.expr.params.length===1,39044);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"VECTOR":{let s=gf(n.value);return v.newValue({integerValue:s?.values?.length??0})}case"NULL":return v.Bi();default:return v.Mi()}}},Lo=BigInt(-62135596800),ko=BigInt(253402300799),_l=BigInt(1e3),Cr=BigInt(1e6),qv=Lo*_l,jv=ko*_l+BigInt(999),Kv=Lo*Cr,Jv=ko*Cr+BigInt(999999);function jg(r){return r>=Kv&&r<=Jv}function VD(r){return r>=Lo&&r<=ko}function Vo(r,e){let t=BigInt(r);return!(t<Lo||t>ko)&&!(e<0||e>=1e9)&&(t!==Lo||e===0)&&!(t===ko&&e>999999999)}function MD(r,e){return e<0?{seconds:r-1,nanos:e+1e9}:{seconds:r,nanos:e}}function Kg(r){return BigInt(r.seconds)*Cr+BigInt(Math.trunc(r.nanoseconds/1e3))}var Mo=class{constructor(e){this.expr=e}evaluate(e,t){q(this.expr.params.length===1,49262,`${this.expr.name}() function should have exactly one parameter`);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"INT":return this.toTimestamp(BigInt(n.value.integerValue));case"NULL":return v.Bi();default:return v.Mi()}}},dp=class extends Mo{toTimestamp(e){if(!jg(e))return v.Mi();let t=Number(e/Cr),n=Number(e%Cr*BigInt(1e3)),s=MD(t,n);return t=s.seconds,n=s.nanos,Vo(t,n)?v.newValue({timestampValue:{seconds:t,nanos:n}}):v.Mi()}},pp=class extends Mo{toTimestamp(e){if(!function(a){return a>=qv&&a<=jv}(e))return v.Mi();let t=Number(e/_l),n=Number(e%_l*BigInt(1e6)),s=MD(t,n);return t=s.seconds,n=s.nanos,Vo(t,n)?v.newValue({timestampValue:{seconds:t,nanos:n}}):v.Mi()}},gp=class extends Mo{toTimestamp(e){if(!VD(e))return v.Mi();let t=Number(e);return v.newValue({timestampValue:{seconds:t,nanos:0}})}},Go=class{constructor(e){this.expr=e}evaluate(e,t){q(this.expr.params.length===1,1265,`${this.expr.name}() function should have exactly one parameter`);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"TIMESTAMP":break;case"NULL":return v.Bi();default:return v.Mi()}let s=Fg(n.value.timestampValue);return Vo(s.seconds,s.nanoseconds)?this.zi(s):v.Mi()}},Cp=class extends Go{zi(e){let t=Kg(e);return jg(t)?v.newValue({integerValue:`${t.toString()}`}):v.Mi()}},mp=class extends Go{zi(e){let t=Kg(e),n=t/BigInt(1e3),s=t%BigInt(1e3);return n>BigInt(0)||s===BigInt(0)?v.newValue({integerValue:n.toString()}):v.newValue({integerValue:(n-BigInt(1)).toString()})}},Ep=class extends Go{zi(e){let t=BigInt(e.seconds);return VD(t)?v.newValue({integerValue:t.toString()}):v.Mi()}},yl=class{constructor(e){this.expr=e}evaluate(e,t){q(this.expr.params.length===3,2775,`${this.expr.name}() function should have exactly 3 parameters`);let n=!1,s=ie(this.expr.params[0]).evaluate(e,t);switch(s.type){case"TIMESTAMP":break;case"NULL":n=!0;break;default:return v.Mi()}let i=ie(this.expr.params[1]).evaluate(e,t),a;switch(i.type){case"STRING":if(a=function(W){switch(W){case"microsecond":return"microsecond";case"millisecond":return"millisecond";case"second":return"second";case"minute":return"minute";case"hour":return"hour";case"day":return"day";default:return}}(i.value.stringValue),a===void 0)return v.Mi();break;case"NULL":n=!0;break;default:return v.Mi()}let o=ie(this.expr.params[2]).evaluate(e,t);switch(o.type){case"INT":break;case"NULL":n=!0;break;default:return v.Mi()}if(n)return v.Bi();let c=BigInt(o.value.integerValue),l;try{switch(a){case"microsecond":l=c;break;case"millisecond":l=c*BigInt(1e3);break;case"second":l=c*BigInt(1e6);break;case"minute":l=c*BigInt(6e7);break;case"hour":l=c*BigInt(36e8);break;case"day":l=c*BigInt(864e8);break;default:return v.Mi()}if(a!=="microsecond"&&c!==BigInt(0)&&l/c!==BigInt(this.Hi(a)))return v.Mi()}catch(H){return kt(`Error during timestamp arithmetic: ${H}`),v.Mi()}let B=Fg(s.value.timestampValue);if(!Vo(B.seconds,B.nanoseconds))return v.Mi();let f=Kg(B),g=this.Ji(f,l);if(!jg(g))return v.Mi();let _=Number(g/Cr),p=g%Cr,A=Number((p<0?p+Cr:p)*BigInt(1e3)),R=p<0?_-1:_;return Vo(R,A)?v.newValue({timestampValue:{seconds:R,nanos:A}}):v.Mi()}Hi(e){switch(e){case"millisecond":return 1e3;case"second":return 1e6;case"minute":return 6e7;case"hour":return 36e8;case"day":return 864e8;default:return 1}}},_p=class extends yl{Ji(e,t){return e+t}},yp=class extends yl{Ji(e,t){return e-t}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Uo(r){if((r=kD(r))instanceof Qn)return`fld(${r.fieldName})`;if(r instanceof ks)return`cst(${function(t){return t===null?"null":typeof t=="number"?t.toString():typeof t=="string"?`"${t}"`:t instanceof Ne?`ref(${t.path})`:t instanceof Lt?`vec(${JSON.stringify(t)})`:JSON.stringify(t)}(r.value)})`;if(r instanceof k)return`fn(${r.name},[${r.params.map(Uo).join(",")}])`;if(r.expressionType==="ListOfExpressions")return`list([${r.fi.map(Uo).join(",")}])`;throw new Error(`Unrecognized expr ${JSON.stringify(r,null,2)}`)}function zv(r){if(r instanceof dl)return`${r._name}(${Dc(r.fields)})`;if(r instanceof pl){let e=`${r._name}(${Dc(r.accumulators)})`;return r.groups.size>0&&(e+=`grouping(${Dc(r.groups)})`),e}if(r instanceof gl)return`${r._name}(${Dc(r.groups)})`;if(r instanceof Vs)return`${r._name}(${r.gi})`;if(r instanceof Ms)return`${r._name}(${r.collectionId})`;if(r instanceof Ki)return`${r._name}()`;if(r instanceof Ji)return`${r._name}(${r.yi.sort()})`;if(r instanceof Gs)return`${r._name}(${Uo(r.condition)})`;if(r instanceof En)return`${r._name}(${r.limit})`;if(r instanceof Ht)return`${r._name}(${function(t){return t.map(n=>`${Uo(n.expr)}${n.direction}`).join(",")}(r.orderings)})`;throw new Error(`Unrecognized stage ${r._name}`)}function Dc(r){return`${Array.from(r.entries()).sort().map(([e,t])=>`${e}=${Uo(t)}`).join(",")}`}function kn(r){return r.stages.map(e=>zv(e)).join("|")}function GD(r,e){return kn(r)===kn(e)}function Pe(r){return r instanceof tt}function Py(r){return Pe(r)?kn(r):lo(r)}function UD(r){return Pe(r)?kn(r):function(t){return`${Kc(Ft(t))}|lt:${t.limitType}`}(r)}function oB(r,e){return r instanceof tt&&e instanceof tt?GD(r,e):!(r instanceof tt&&!(e instanceof tt)||!(r instanceof tt)&&e instanceof tt)&&iv(r,e)}function uB(r){return Sn(r)?kn(r):Kc(r)}function Jg(r,e){return r instanceof tt&&e instanceof tt?GD(r,e):!(r instanceof tt&&!(e instanceof tt)||!(r instanceof tt)&&e instanceof tt)&&Pg(r,e)}function Wv(r,e){let t=function(s){let i=!1,a=[];for(let o of s)if(o instanceof Ht)if(i=!0,o.orderings.some(c=>c.expr instanceof Qn&&c.expr.fieldName===un))a.push(o);else{let c=o.orderings.map(l=>l);c.push(Nc(un).ascending()),a.push(new Ht(c,{}))}else o instanceof En&&(i||(a.push(new Ht([Nc(un).ascending()],{})),i=!0)),a.push(o);return i||a.push(new Ht([Nc(un).ascending()],{})),a}(r.stages);if(r.userDataReader){let n=r.userDataReader.createContext(3,"toCorePipeline");t.forEach(s=>s._readUserData(n))}return new tt(r.userDataReader.serializer,t,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ho=class{constructor(e,t,n,s){this.batchId=e,this.localWriteTime=t,this.baseMutations=n,this.mutations=s}applyToRemoteDocument(e,t){let n=t.mutationResults;for(let s=0;s<this.mutations.length;s++){let i=this.mutations[s];i.key.isEqual(e.key)&&ev(i,e,n[s])}}applyToLocalView(e,t){for(let n of this.baseMutations)n.key.isEqual(e.key)&&(t=co(n,e,t,this.localWriteTime));for(let n of this.mutations)n.key.isEqual(e.key)&&(t=co(n,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let n=eD();return this.mutations.forEach(s=>{let i=e.get(s.key),a=i.overlayedDocument,o=this.applyToLocalView(a,i.mutatedFields);o=t.has(s.key)?null:o;let c=kw(a,o);c!==null&&n.set(s.key,c),a.isValidDocument()||a.convertToNoDocument(te.min())}),n}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),ue())}isEqual(e){return this.batchId===e.batchId&&Ti(this.mutations,e.mutations,(t,n)=>By(t,n))&&Ti(this.baseMutations,e.baseMutations,(t,n)=>By(t,n))}},wp=class r{constructor(e,t,n,s){this.batch=e,this.commitVersion=t,this.mutationResults=n,this.docVersions=s}static from(e,t,n){q(e.mutations.length===n.length,58842,{Yi:e.mutations.length,Zi:n.length});let s=function(){return uv}(),i=e.mutations;for(let a=0;a<i.length;a++)s=s.insert(i[a].key,n[a].version);return new r(e,t,n,s)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wl="";function ht(r){let e="";for(let t=0;t<r.length;t++)e.length>0&&(e=Ny(e)),e=Qv(r.get(t),e);return Ny(e)}function Qv(r,e){let t=e,n=r.length;for(let s=0;s<n;s++){let i=r.charAt(s);switch(i){case"\0":t+="";break;case wl:t+="";break;default:t+=i}}return t}function Ny(r){return r+wl+""}function hn(r){let e=r.length;if(q(e>=2,64408,{path:r}),e===2)return q(r.charAt(0)===wl&&r.charAt(1)==="",56145,{path:r}),he.emptyPath();let t=e-2,n=[],s="";for(let i=0;i<e;){let a=r.indexOf(wl,i);switch((a<0||a>t)&&Y(50515,{path:r}),r.charAt(a+1)){case"":let o=r.substring(i,a),c;s.length===0?c=o:(s+=o,c=s,s=""),n.push(c);break;case"":s+=r.substring(i,a),s+="\0";break;case"":s+=r.substring(i,a+1);break;default:Y(61167,{path:r})}i=a+2}return new he(n)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cs="remoteDocuments",fu="owner",li="owner",qo="mutationQueues",$v="userId",zt="mutations",Oy="batchId",ms="userMutationsIndex",xy=["userId","batchId"];/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Oc(r,e){return[r,ht(e)]}function HD(r,e,t){return[r,ht(e),t]}var Yv={},Wi="documentMutations",Dl="remoteDocumentsV14",Xv=["prefixPath","collectionGroup","readTime","documentId"],xc="documentKeyIndex",Zv=["prefixPath","collectionGroup","documentId"],qD="collectionGroupIndex",eS=["collectionGroup","readTime","prefixPath","documentId"],jo="remoteDocumentGlobal",Dp="remoteDocumentGlobalKey",Qi="targets",jD="queryTargetsIndex",tS=["canonicalId","targetId"],$i="targetDocuments",nS=["targetId","path"],zg="documentTargetsIndex",rS=["path","targetId"],Il="targetGlobalKey",Ts="targetGlobal",Ko="collectionParents",sS=["collectionId","parent"],Yi="clientMetadata",iS="clientId",cB="bundles",aS="bundleId",lB="namedQueries",oS="name",Wg="indexConfiguration",uS="indexId",Ip="collectionGroupIndex",cS="collectionGroup",fo="indexState",lS=["indexId","uid"],KD="sequenceNumberIndex",BS=["uid","sequenceNumber"],po="indexEntries",hS=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],JD="documentKeyIndex",fS=["indexId","uid","orderedDocumentKey"],BB="documentOverlays",dS=["userId","collectionPath","documentId"],Tp="collectionPathOverlayIndex",pS=["userId","collectionPath","largestBatchId"],zD="collectionGroupOverlayIndex",gS=["userId","collectionGroup","largestBatchId"],Qg="globals",CS="name",WD=[qo,zt,Wi,cs,Qi,fu,Ts,$i,Yi,jo,Ko,cB,lB],mS=[...WD,BB],QD=[qo,zt,Wi,Dl,Qi,fu,Ts,$i,Yi,jo,Ko,cB,lB,BB],$D=QD,$g=[...$D,Wg,fo,po],ES=$g,YD=[...$g,Qg],_S=YD;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function XD(r,e,t){let n=r.store(zt),s=r.store(Wi),i=[],a=IDBKeyRange.only(t.batchId),o=0,c=n.oi({range:a},(B,f,g)=>(o++,g.delete()));i.push(c.next(()=>{q(o===1,47070,{batchId:t.batchId})}));let l=[];for(let B of t.mutations){let f=HD(e,B.key.path,t.batchId);i.push(s.delete(f)),l.push(B.key)}return N.waitFor(i).next(()=>l)}function Tl(r){if(!r)return 0;let e;if(r.document)e=r.document;else if(r.unknownDocument)e=r.unknownDocument;else{if(!r.noDocument)throw Y(14731);e=r.noDocument}return JSON.stringify(e).length}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Jo=class extends il{constructor(e,t){super(),this.Xi=e,this.currentSequenceNumber=t}};function We(r,e){let t=X(r);return qi.Kr(t.Xi,e)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zo=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hs=class r{constructor(e,t,n,s,i=te.min(),a=te.min(),o=ye.EMPTY_BYTE_STRING,c=null){this.target=e,this.targetId=t,this.purpose=n,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=o,this.expectedCount=c}withSequenceNumber(e){return new r(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Al=class{constructor(e){this.es=e}};function yS(r,e){let t;if(e.document)t=Cv(r.es,e.document,!!e.hasCommittedMutations);else if(e.noDocument){let n=z.fromSegments(e.noDocument.path),s=js(e.noDocument.readTime);t=Je.newNoDocument(n,s),e.hasCommittedMutations&&t.setHasCommittedMutations()}else{if(!e.unknownDocument)return Y(56709);{let n=z.fromSegments(e.unknownDocument.path),s=js(e.unknownDocument.version);t=Je.newUnknownDocument(n,s)}}return e.readTime&&t.setReadTime(function(s){let i=new Te(s[0],s[1]);return te.fromTimestamp(i)}(e.readTime)),t}function Fy(r,e){let t=e.key,n={prefixPath:t.getCollectionPath().popLast().toArray(),collectionGroup:t.collectionGroup,documentId:t.path.lastSegment(),readTime:bl(e.readTime),hasCommittedMutations:e.hasCommittedMutations};if(e.isFoundDocument())n.document=function(i,a){return{name:Vi(i,a.key),fields:a.data.value.mapValue.fields,updateTime:Ds(i,a.version.toTimestamp()),createTime:Ds(i,a.createTime.toTimestamp())}}(r.es,e);else if(e.isNoDocument())n.noDocument={path:t.path.toArray(),readTime:qs(e.version)};else{if(!e.isUnknownDocument())return Y(57904,{document:e});n.unknownDocument={path:t.path.toArray(),version:qs(e.version)}}return n}function bl(r){let e=r.toTimestamp();return[e.seconds,e.nanoseconds]}function qs(r){let e=r.toTimestamp();return{seconds:e.seconds,nanoseconds:e.nanoseconds}}function js(r){let e=new Te(r.seconds,r.nanoseconds);return te.fromTimestamp(e)}function hs(r,e){let t=(e.baseMutations||[]).map(i=>kf(r.es,i));for(let i=0;i<e.mutations.length-1;++i){let a=e.mutations[i];if(i+1<e.mutations.length&&e.mutations[i+1].transform!==void 0){let o=e.mutations[i+1];a.updateTransforms=o.transform.fieldTransforms,e.mutations.splice(i+1,1),++i}}let n=e.mutations.map(i=>kf(r.es,i)),s=Te.fromMillis(e.localWriteTimeMs);return new Ho(e.batchId,s,t,n)}function oo(r,e){let t=js(e.readTime),n=e.lastLimboFreeSnapshotVersion!==void 0?js(e.lastLimboFreeSnapshotVersion):te.min(),s;return s=function(a){return a.structuredPipeline!==void 0}(e.query)?function(a,o){let c=a.structuredPipeline;q((c?.pipeline?.stages??[]).length>0,1845);let l=c?.pipeline?.stages.map(wS);return new tt(o,l)}(e.query,r.es):function(a){return a.documents!==void 0}(e.query)?function(a){let o=a.documents.length;return q(o===1,1966,{count:o}),Ft(ra(rD(a.documents[0])))}(e.query):function(a){return Ft(aD(a))}(e.query),new Hs(s,e.targetId,"TargetPurposeListen",e.lastListenSequenceNumber,t,n,ye.fromBase64String(e.resumeToken))}function ZD(r,e){let t=qs(e.snapshotVersion),n=qs(e.lastLimboFreeSnapshotVersion),s;s=Sn(e.target)?oD(r.es,e.target):Ng(e.target)?iD(r.es,e.target):kg(r.es,e.target).$t;let i=e.resumeToken.toBase64();return{targetId:e.targetId,canonicalId:uB(e.target),readTime:t,resumeToken:i,lastListenSequenceNumber:e.sequenceNumber,lastLimboFreeSnapshotVersion:n,query:s}}function eI(r){let e=aD({parent:r.parent,structuredQuery:r.structuredQuery});return r.limitType==="LAST"?bo(e,e.limit,"L"):e}function Ic(r,e){return new zo(e.largestBatchId,kf(r.es,e.overlayMutation))}function Ly(r,e){let t=e.path.lastSegment();return[r,ht(e.path.popLast()),t]}function ky(r,e,t,n){return{indexId:r,uid:e,sequenceNumber:t,readTime:qs(n.readTime),documentKey:ht(n.documentKey.path),largestBatchId:n.largestBatchId}}function wS(r){switch(r.name){case"collection":return new Vs(r.args[0].referenceValue,{});case"collection_group":return new Ms(r.args[1].stringValue,{});case"database":return new Ki({});case"documents":return new Ji(r.args.map(e=>e.referenceValue),{});case"where":return new Gs(Ap(r.args[0]),{});case"limit":{let e=r.args[0].integerValue??r.args[0].doubleValue;return new En(typeof e=="number"?e:Number(e),{})}case"sort":return new Ht(r.args.map(e=>function(n){let s=n.mapValue?.fields;return new xo(Ap(s.expression),s.direction?.stringValue,"orderingFromProto")}(e)),{});default:throw new Error(`Stage type: ${r.name} not supported.`)}}function Ap(r){return r.fieldReferenceValue?new Qn(Cn("_exprFromProto",r.fieldReferenceValue),"_exprFromProto"):r.functionValue?function(t){return new k(t.functionValue.name,t.functionValue.args?.map(Ap)||[])}(r):ks._fromProto(r)}var vl=class r{constructor(e,t,n,s){this.userId=e,this.serializer=t,this.indexManager=n,this.referenceDelegate=s,this.ts={}}static ns(e,t,n,s){q(e.uid!=="",64387);let i=e.isAuthenticated()?e.uid:"";return new r(i,t,n,s)}checkEmpty(e){let t=!0,n=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return Br(e).oi({index:ms,range:n},(s,i,a)=>{t=!1,a.done()}).next(()=>t)}addMutationBatch(e,t,n,s){let i=Ei(e),a=Br(e);return a.add({}).next(o=>{q(typeof o=="number",49019);let c=new Ho(o,t,n,s),l=function(_,p,A){let R=A.baseMutations.map(W=>So(_.es,W)),H=A.mutations.map(W=>So(_.es,W));return{userId:p,batchId:A.batchId,localWriteTimeMs:A.localWriteTime.toMillis(),baseMutations:R,mutations:H}}(this.serializer,this.userId,c),B=[],f=new Ee((g,_)=>ae(g.canonicalString(),_.canonicalString()));for(let g of s){let _=HD(this.userId,g.key.path,o);f=f.add(g.key.path.popLast()),B.push(a.put(l)),B.push(i.put(_,Yv))}return f.forEach(g=>{B.push(this.indexManager.addToCollectionParentIndex(e,g))}),e.addOnCommittedListener(()=>{this.ts[o]=c.keys()}),N.waitFor(B).next(()=>c)})}lookupMutationBatch(e,t){return Br(e).get(t).next(n=>n?(q(n.userId===this.userId,48,"Unexpected user for mutation batch",{userId:n.userId,batchId:t}),hs(this.serializer,n)):null)}rs(e,t){return this.ts[t]?N.resolve(this.ts[t]):this.lookupMutationBatch(e,t).next(n=>{if(n){let s=n.keys();return this.ts[t]=s,s}return null})}getNextMutationBatchAfterBatchId(e,t){let n=t+1,s=IDBKeyRange.lowerBound([this.userId,n]),i=null;return Br(e).oi({index:ms,range:s},(a,o,c)=>{o.userId===this.userId&&(q(o.batchId>=n,47524,{ss:n}),i=hs(this.serializer,o)),c.done()}).next(()=>i)}getHighestUnacknowledgedBatchId(e){let t=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]),n=Es;return Br(e).oi({index:ms,range:t,reverse:!0},(s,i,a)=>{n=i.batchId,a.done()}).next(()=>n)}getAllMutationBatches(e){let t=IDBKeyRange.bound([this.userId,Es],[this.userId,Number.POSITIVE_INFINITY]);return Br(e).ni(ms,t).next(n=>n.map(s=>hs(this.serializer,s)))}getAllMutationBatchesAffectingDocumentKey(e,t){let n=Oc(this.userId,t.path),s=IDBKeyRange.lowerBound(n),i=[];return Ei(e).oi({range:s},(a,o,c)=>{let[l,B,f]=a,g=hn(B);if(l===this.userId&&t.path.isEqual(g))return Br(e).get(f).next(_=>{if(!_)throw Y(61480,{_s:a,batchId:f});q(_.userId===this.userId,10503,"Unexpected user for mutation batch",{userId:_.userId,batchId:f}),i.push(hs(this.serializer,_))});c.done()}).next(()=>i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new Ee(ae),s=[];return t.forEach(i=>{let a=Oc(this.userId,i.path),o=IDBKeyRange.lowerBound(a),c=Ei(e).oi({range:o},(l,B,f)=>{let[g,_,p]=l,A=hn(_);g===this.userId&&i.path.isEqual(A)?n=n.add(p):f.done()});s.push(c)}),N.waitFor(s).next(()=>this.us(e,n))}getAllMutationBatchesAffectingQuery(e,t){let n=t.path,s=n.length+1,i=Oc(this.userId,n),a=IDBKeyRange.lowerBound(i),o=new Ee(ae);return Ei(e).oi({range:a},(c,l,B)=>{let[f,g,_]=c,p=hn(g);f===this.userId&&n.isPrefixOf(p)?p.length===s&&(o=o.add(_)):B.done()}).next(()=>this.us(e,o))}us(e,t){let n=[],s=[];return t.forEach(i=>{s.push(Br(e).get(i).next(a=>{if(a===null)throw Y(35274,{batchId:i});q(a.userId===this.userId,9748,"Unexpected user for mutation batch",{userId:a.userId,batchId:i}),n.push(hs(this.serializer,a))}))}),N.waitFor(s).next(()=>n)}removeMutationBatch(e,t){return XD(e.Xi,this.userId,t).next(n=>(e.addOnCommittedListener(()=>{this.cs(t.batchId)}),N.forEach(n,s=>this.referenceDelegate.markPotentiallyOrphaned(e,s))))}cs(e){delete this.ts[e]}performConsistencyCheck(e){return this.checkEmpty(e).next(t=>{if(!t)return N.resolve();let n=IDBKeyRange.lowerBound(function(a){return[a]}(this.userId)),s=[];return Ei(e).oi({range:n},(i,a,o)=>{if(i[0]===this.userId){let c=hn(i[1]);s.push(c)}else o.done()}).next(()=>{q(s.length===0,56720,{ls:s.map(i=>i.canonicalString())})})})}containsKey(e,t){return tI(e,this.userId,t)}Es(e){return nI(e).get(this.userId).next(t=>t||{userId:this.userId,lastAcknowledgedBatchId:Es,lastStreamToken:""})}};function tI(r,e,t){let n=Oc(e,t.path),s=n[1],i=IDBKeyRange.lowerBound(n),a=!1;return Ei(r).oi({range:i,_i:!0},(o,c,l)=>{let[B,f,g]=o;B===e&&f===s&&(a=!0),l.done()}).next(()=>a)}function Br(r){return We(r,zt)}function Ei(r){return We(r,Wi)}function nI(r){return We(r,qo)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bp=class{getBundleMetadata(e,t){return Vy(e).get(t).next(n=>{if(n)return function(i){return{id:i.bundleId,createTime:js(i.createTime),version:i.version}}(n)})}saveBundleMetadata(e,t){return Vy(e).put(function(s){return{bundleId:s.id,createTime:qs(st(s.createTime)),version:s.version}}(t))}getNamedQuery(e,t){return My(e).get(t).next(n=>{if(n)return function(i){return{name:i.name,query:eI(i.bundledQuery),readTime:js(i.readTime)}}(n)})}saveNamedQuery(e,t){return My(e).put(function(s){return{name:s.name,readTime:qs(st(s.readTime)),bundledQuery:s.bundledQuery}}(t))}};function Vy(r){return We(r,cB)}function My(r){return We(r,lB)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Sl=class r{constructor(e,t){this.serializer=e,this.userId=t}static ns(e,t){let n=t.uid||"";return new r(e,n)}getOverlay(e,t){return Bi(e).get(Ly(this.userId,t)).next(n=>n?Ic(this.serializer,n):null)}getOverlays(e,t){let n=Ut();return N.forEach(t,s=>this.getOverlay(e,s).next(i=>{i!==null&&n.set(s,i)})).next(()=>n)}getAllOverlays(e,t){let n=Ut();return Bi(e).oi((s,i)=>{let a=Ic(this.serializer,i);a.largestBatchId>t&&n.set(a.getKey(),a)}).next(()=>n)}saveOverlays(e,t,n){let s=[];return n.forEach((i,a)=>{let o=new zo(t,a);s.push(this.hs(e,o))}),N.waitFor(s)}removeOverlaysForBatchId(e,t,n){let s=new Set;t.forEach(a=>s.add(ht(a.getCollectionPath())));let i=[];return s.forEach(a=>{let o=IDBKeyRange.bound([this.userId,a,n],[this.userId,a,n+1],!1,!0);i.push(Bi(e).si(Tp,o))}),N.waitFor(i)}getOverlaysForCollection(e,t,n){let s=Ut(),i=ht(t),a=IDBKeyRange.bound([this.userId,i,n],[this.userId,i,Number.POSITIVE_INFINITY],!0);return Bi(e).ni(Tp,a).next(o=>{for(let c of o){let l=Ic(this.serializer,c);s.set(l.getKey(),l)}return s})}getOverlaysForCollectionGroup(e,t,n,s){let i=Ut(),a,o=IDBKeyRange.bound([this.userId,t,n],[this.userId,t,Number.POSITIVE_INFINITY],!0);return Bi(e).oi({index:zD,range:o},(c,l,B)=>{let f=Ic(this.serializer,l);i.size()<s||f.largestBatchId===a?(i.set(f.getKey(),f),a=f.largestBatchId):B.done()}).next(()=>i)}hs(e,t){return Bi(e).put(function(s,i,a){let[o,c,l]=Ly(i,a.mutation.key);return{userId:i,collectionPath:c,documentId:l,collectionGroup:a.mutation.key.getCollectionGroup(),largestBatchId:a.largestBatchId,overlayMutation:So(s.es,a.mutation)}}(this.serializer,this.userId,t))}};function Bi(r){return We(r,BB)}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vp=class{Ts(e){return We(e,Qg)}getSessionToken(e){return this.Ts(e).get("sessionToken").next(t=>{let n=t?.value;return n?ye.fromUint8Array(n):ye.EMPTY_BYTE_STRING})}setSessionToken(e,t){return this.Ts(e).put({name:"sessionToken",value:t.toUint8Array()})}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Rn=class{constructor(){}Ps(e,t){this.Is(e,t),t.Rs()}Is(e,t){if("nullValue"in e)this.As(t,5);else if("booleanValue"in e)this.As(t,10),t.Vs(e.booleanValue?1:0);else if("integerValue"in e)this.As(t,15),t.Vs(Ae(e.integerValue));else if("doubleValue"in e){let n=Ae(e.doubleValue);this.ds(n,t)}else if("timestampValue"in e)this.fs(e.timestampValue,t);else if("stringValue"in e)this.ps(e.stringValue,t),this.gs(t);else if("bytesValue"in e)this.As(t,30),t.ys(Wt(e.bytesValue)),this.gs(t);else if("referenceValue"in e)this.ws(e.referenceValue,t);else if("geoPointValue"in e)this.bs(e.geoPointValue,t);else if("mapValue"in e){let n=lu(e);if(n===re.pe)this.As(t,Number.MAX_SAFE_INTEGER);else if(n===re.ge)this.Ss(e.mapValue,t);else if(n===re.me)this.As(t,999);else if(n===re.fe)this.As(t,7);else if(n===re.de){let s=e.mapValue?.fields,i=s?.[Ri],a=i?.bytesValue,o=Wt(a).toUint8Array();if(o[0]===0){let c=o.slice(1);this.As(t,30),t.ys(ye.fromUint8Array(c)),this.gs(t)}else this.xs(e.mapValue,t)}else if(n===re.Pe)this.vs(e.mapValue,t);else if(n===re.Ve)this.Ds(e.mapValue,t);else if(n===re.Ie)this.Cs(e.mapValue,t);else if(n===re.Re)this.Fs(e.mapValue,t);else if(n===re.Ae){let s=parseFloat(e.mapValue.fields[Gn].stringValue);this.ds(s,t)}else this.Os(e.mapValue,t),this.gs(t)}else"arrayValue"in e?(this.Ms(e.arrayValue,t),this.gs(t)):Y(19022,{Ns:e})}ps(e,t){this.As(t,25),this.Bs(e,t)}Bs(e,t){t.Ls(e)}ds(e,t){isNaN(e)?this.As(t,13):(this.As(t,15),bi(e)?t.Vs(0):t.Vs(e))}Fs(e,t){this.As(t,15),t.Vs(Ae(e.fields[Lr].integerValue))}fs(e,t){this.As(t,20),typeof e=="string"&&(e=Mn(e)),t.Ls(`${e.seconds||""}`),t.Vs(e.nanos||0)}bs(e,t){this.As(t,45),t.Vs(e.latitude||0),t.Vs(e.longitude||0)}Os(e,t){let n=e.fields||{};this.As(t,55);for(let s of Object.keys(n))this.ps(s,t),this.Is(n[s],t)}Ss(e,t){let n=e.fields||{};this.As(t,53);let s=Ss,i=n[s].arrayValue?.values?.length||0;this.As(t,15),t.Vs(Ae(i)),this.ps(s,t),this.Is(n[s],t)}Ms(e,t){let n=e.values||[];this.As(t,50);for(let s of n)this.Is(s,t)}ws(e,t){this.As(t,37);let n=e.split("/").filter(s=>s.length>0);z.fromSegments(n.slice(5)).path.forEach(s=>{this.As(t,60),this.Bs(s,t)})}As(e,t){e.Vs(t)}gs(e){e.Vs(2)}Ds(e,t){this.As(t,22);let n=e.fields||{};n&&this.Os(n[Pn].mapValue,t)}Cs(e,t){this.As(t,43);let n=e.fields||{},s=n[Rs]?.stringValue||"";t.ys(Wt(s))}xs(e,t){this.As(t,31);let n=e.fields||{},s=n[Ri]?.bytesValue||"";t.ys(Wt(s)),this.gs(t)}vs(e,t){this.As(t,47);let n=e.fields||{},s=n[cn]?.mapValue?.fields||{};s&&(t.Ls(s[vi]?.stringValue||""),t.Ls(s[Si]?.stringValue||"")),this.gs(t)}};Rn.$s=new Rn;/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law | agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES | CONDITIONS OF ANY KIND, either express | implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hi=255;function DS(r){if(r===0)return 8;let e=0;return r>>4||(e+=4,r<<=4),r>>6||(e+=2,r<<=2),r>>7||(e+=1),e}function Gy(r){let e=64-function(n){let s=0;for(let i=0;i<8;++i){let a=DS(255&n[i]);if(s+=a,a!==8)break}return s}(r);return Math.ceil(e/8)}var Sp=class{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Us(e){let t=e[Symbol.iterator](),n=t.next();for(;!n.done;)this.ks(n.value),n=t.next();this.Qs()}qs(e){let t=e[Symbol.iterator](),n=t.next();for(;!n.done;)this.Ks(n.value),n=t.next();this.Ws()}Gs(e){for(let t of e){let n=t.charCodeAt(0);if(n<128)this.ks(n);else if(n<2048)this.ks(960|n>>>6),this.ks(128|63&n);else if(t<"\uD800"||"\uDBFF"<t)this.ks(480|n>>>12),this.ks(128|63&n>>>6),this.ks(128|63&n);else{let s=t.codePointAt(0);this.ks(240|s>>>18),this.ks(128|63&s>>>12),this.ks(128|63&s>>>6),this.ks(128|63&s)}}this.Qs()}js(e){for(let t of e){let n=t.charCodeAt(0);if(n<128)this.Ks(n);else if(n<2048)this.Ks(960|n>>>6),this.Ks(128|63&n);else if(t<"\uD800"||"\uDBFF"<t)this.Ks(480|n>>>12),this.Ks(128|63&n>>>6),this.Ks(128|63&n);else{let s=t.codePointAt(0);this.Ks(240|s>>>18),this.Ks(128|63&s>>>12),this.Ks(128|63&s>>>6),this.Ks(128|63&s)}}this.Ws()}zs(e){let t=this.Hs(e),n=Gy(t);this.Js(1+n),this.buffer[this.position++]=255&n;for(let s=t.length-n;s<t.length;++s)this.buffer[this.position++]=255&t[s]}Ys(e){let t=this.Hs(e),n=Gy(t);this.Js(1+n),this.buffer[this.position++]=~(255&n);for(let s=t.length-n;s<t.length;++s)this.buffer[this.position++]=~(255&t[s])}Zs(){this.Xs(hi),this.Xs(255)}e_(){this.t_(hi),this.t_(255)}reset(){this.position=0}seed(e){this.Js(e.length),this.buffer.set(e,this.position),this.position+=e.length}n_(){return this.buffer.slice(0,this.position)}Hs(e){let t=function(i){let a=new DataView(new ArrayBuffer(8));return a.setFloat64(0,i,!1),new Uint8Array(a.buffer)}(e),n=!!(128&t[0]);t[0]^=n?255:128;for(let s=1;s<t.length;++s)t[s]^=n?255:0;return t}ks(e){let t=255&e;t===0?(this.Xs(0),this.Xs(255)):t===hi?(this.Xs(hi),this.Xs(0)):this.Xs(t)}Ks(e){let t=255&e;t===0?(this.t_(0),this.t_(255)):t===hi?(this.t_(hi),this.t_(0)):this.t_(e)}Qs(){this.Xs(0),this.Xs(1)}Ws(){this.t_(0),this.t_(1)}Xs(e){this.Js(1),this.buffer[this.position++]=e}t_(e){this.Js(1),this.buffer[this.position++]=~e}Js(e){let t=e+this.position;if(t<=this.buffer.length)return;let n=2*this.buffer.length;n<t&&(n=t);let s=new Uint8Array(n);s.set(this.buffer),this.buffer=s}},Rp=class{constructor(e){this.r_=e}ys(e){this.r_.Us(e)}Ls(e){this.r_.Gs(e)}Vs(e){this.r_.zs(e)}Rs(){this.r_.Zs()}},Pp=class{constructor(e){this.r_=e}ys(e){this.r_.qs(e)}Ls(e){this.r_.js(e)}Vs(e){this.r_.Ys(e)}Rs(){this.r_.e_()}},fs=class{constructor(){this.r_=new Sp,this.ascending=new Rp(this.r_),this.descending=new Pp(this.r_)}seed(e){this.r_.seed(e)}i_(e){return e===0?this.ascending:this.descending}n_(){return this.r_.n_()}reset(){this.r_.reset()}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ds=class r{constructor(e,t,n,s){this.s_=e,this.__=t,this.o_=n,this.a_=s}u_(){let e=this.a_.length,t=e===0||this.a_[e-1]===255?e+1:e,n=new Uint8Array(t);return n.set(this.a_,0),t!==e?n.set([0],this.a_.length):++n[n.length-1],new r(this.s_,this.__,this.o_,n)}c_(e,t,n){return{indexId:this.s_,uid:e,arrayValue:Fc(this.o_),directionalValue:Fc(this.a_),orderedDocumentKey:Fc(t),documentKey:n.path.toArray()}}l_(e,t,n){let s=this.c_(e,t,n);return[s.indexId,s.uid,s.arrayValue,s.directionalValue,s.orderedDocumentKey,s.documentKey]}};function hr(r,e){let t=r.s_-e.s_;return t!==0?t:(t=Uy(r.o_,e.o_),t!==0?t:(t=Uy(r.a_,e.a_),t!==0?t:z.comparator(r.__,e.__)))}function Uy(r,e){for(let t=0;t<r.length&&t<e.length;++t){let n=r[t]-e[t];if(n!==0)return n}return r.length-e.length}function Fc(r){return QB()?function(t){let n="";for(let s=0;s<t.length;s++)n+=String.fromCharCode(t[s]);return n}(r):r}function Hy(r){return typeof r!="string"?r:function(t){let n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return n}(r)}var Rl=class{constructor(e){this.E_=new Ee((t,n)=>Ge.comparator(t.field,n.field)),this.collectionId=e.collectionGroup!=null?e.collectionGroup:e.path.lastSegment(),this.h_=e.orderBy,this.T_=[];for(let t of e.filters){let n=t;n.isInequality()?this.E_=this.E_.add(n):this.T_.push(n)}}get P_(){return this.E_.size>1}I_(e){if(q(e.collectionGroup===this.collectionId,49279),this.P_)return!1;let t=Af(e);if(t!==void 0&&!this.R_(t))return!1;let n=us(e),s=new Set,i=0,a=0;for(;i<n.length&&this.R_(n[i]);++i)s=s.add(n[i].fieldPath.canonicalString());if(i===n.length)return!0;if(this.E_.size>0){let o=this.E_.getIterator().getNext();if(!s.has(o.field.canonicalString())){let c=n[i];if(!this.A_(o,c)||!this.V_(this.h_[a++],c))return!1}++i}for(;i<n.length;++i){let o=n[i];if(a>=this.h_.length||!this.V_(this.h_[a++],o))return!1}return!0}d_(){if(this.P_)return null;let e=new Ee(Ge.comparator),t=[];for(let n of this.T_)if(!n.field.isKeyField())if(n.op==="array-contains"||n.op==="array-contains-any")t.push(new ys(n.field,2));else{if(e.has(n.field))continue;e=e.add(n.field),t.push(new ys(n.field,0))}for(let n of this.h_)n.field.isKeyField()||e.has(n.field)||(e=e.add(n.field),t.push(new ys(n.field,n.dir==="asc"?0:1)));return new xs(xs.UNKNOWN_ID,this.collectionId,t,Li.empty())}R_(e){for(let t of this.T_)if(this.A_(t,e))return!0;return!1}A_(e,t){if(e===void 0||!e.field.isEqual(t.fieldPath))return!1;let n=e.op==="array-contains"||e.op==="array-contains-any";return t.kind===2===n}V_(e,t){return!!e.field.isEqual(t.fieldPath)&&(t.kind===0&&e.dir==="asc"||t.kind===1&&e.dir==="desc")}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rI(r){if(q(r instanceof de||r instanceof Ce,20012),r instanceof de){if(r instanceof jc){let t=r.value.arrayValue?.values?.map(n=>de.create(r.field,"==",n))||[];return Ce.create(t,"or")}return r}let e=r.filters.map(t=>rI(t));return Ce.create(e,r.op)}function IS(r){if(r.getFilters().length===0)return[];let e=xp(rI(r));return q(sI(e),7391),Np(e)||Op(e)?[e]:e.getFilters()}function Np(r){return r instanceof de}function Op(r){return r instanceof Ce&&Sg(r)}function sI(r){return Np(r)||Op(r)||function(t){if(t instanceof Ce&&mf(t)){for(let n of t.getFilters())if(!Np(n)&&!Op(n))return!1;return!0}return!1}(r)}function xp(r){if(q(r instanceof de||r instanceof Ce,34018),r instanceof de)return r;if(r.filters.length===1)return xp(r.filters[0]);let e=r.filters.map(n=>xp(n)),t=Ce.create(e,r.op);return t=Pl(t),sI(t)?t:(q(t instanceof Ce,64498),q(xi(t),40251),q(t.filters.length>1,57927),t.filters.reduce((n,s)=>Yg(n,s)))}function Yg(r,e){let t;return q(r instanceof de||r instanceof Ce,38388),q(e instanceof de||e instanceof Ce,25473),t=r instanceof de?e instanceof de?function(s,i){return Ce.create([s,i],"and")}(r,e):qy(r,e):e instanceof de?qy(e,r):function(s,i){if(q(s.filters.length>0&&i.filters.length>0,48005),xi(s)&&xi(i))return Uw(s,i.getFilters());let a=mf(s)?s:i,o=mf(s)?i:s,c=a.filters.map(l=>Yg(l,o));return Ce.create(c,"or")}(r,e),Pl(t)}function qy(r,e){if(xi(e))return Uw(e,r.getFilters());{let t=e.filters.map(n=>Yg(r,n));return Ce.create(t,"or")}}function Pl(r){if(q(r instanceof de||r instanceof Ce,11850),r instanceof de)return r;let e=r.getFilters();if(e.length===1)return Pl(e[0]);if(Mw(r))return r;let t=e.map(s=>Pl(s)),n=[];return t.forEach(s=>{s instanceof de?n.push(s):s instanceof Ce&&(s.op===r.op?n.push(...s.filters):n.push(s))}),n.length===1?n[0]:Ce.create(n,r.op)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fp=class{constructor(){this.f_=new Wo}addToCollectionParentIndex(e,t){return this.f_.add(t),N.resolve()}getCollectionParents(e,t){return N.resolve(this.f_.getEntries(t))}addFieldIndex(e,t){return N.resolve()}deleteFieldIndex(e,t){return N.resolve()}deleteAllFieldIndexes(e){return N.resolve()}createTargetIndexes(e,t){return N.resolve()}getDocumentsMatchingTarget(e,t){return N.resolve(null)}getIndexType(e,t){return N.resolve(0)}getFieldIndexes(e,t){return N.resolve([])}getNextCollectionGroupToUpdate(e){return N.resolve(null)}getMinOffset(e,t){return N.resolve(Kt.min())}getMinOffsetFromCollectionGroup(e,t){return N.resolve(Kt.min())}updateCollectionGroup(e,t,n){return N.resolve()}updateIndexEntries(e,t){return N.resolve()}},Wo=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),n=e.popLast(),s=this.index[t]||new Ee(he.comparator),i=!s.has(n);return this.index[t]=s.add(n),i}has(e){let t=e.lastSegment(),n=e.popLast(),s=this.index[t];return s&&s.has(n)}getEntries(e){return(this.index[e]||new Ee(he.comparator)).toArray()}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jy="IndexedDbIndexManager",Tc=new Uint8Array(0),Lp=class{constructor(e,t){this.databaseId=t,this.m_=new Wo,this.p_=new Xt(n=>Kc(n),(n,s)=>Pg(n,s)),this.uid=e.uid||""}addToCollectionParentIndex(e,t){if(!this.m_.has(t)){let n=t.lastSegment(),s=t.popLast();e.addOnCommittedListener(()=>{this.m_.add(t)});let i={collectionId:n,parent:ht(s)};return Ky(e).put(i)}return N.resolve()}getCollectionParents(e,t){let n=[],s=IDBKeyRange.bound([t,""],[cw(t),""],!1,!0);return Ky(e).ni(s).next(i=>{for(let a of i){if(a.collectionId!==t)break;n.push(hn(a.parent))}return n})}addFieldIndex(e,t){let n=ro(e),s=function(o){return{indexId:o.indexId,collectionGroup:o.collectionGroup,fields:o.fields.map(c=>[c.fieldPath.canonicalString(),c.kind])}}(t);delete s.indexId;let i=n.add(s);if(t.indexState){let a=di(e);return i.next(o=>{a.put(ky(o,this.uid,t.indexState.sequenceNumber,t.indexState.offset))})}return i.next()}deleteFieldIndex(e,t){let n=ro(e),s=di(e),i=fi(e);return n.delete(t.indexId).next(()=>s.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0))).next(()=>i.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0)))}deleteAllFieldIndexes(e){let t=ro(e),n=fi(e),s=di(e);return t.si().next(()=>n.si()).next(()=>s.si())}createTargetIndexes(e,t){return N.forEach(this.g_(t),n=>this.getIndexType(e,n).next(s=>{if(s===0||s===1){let i=new Rl(n).d_();if(i!=null)return this.addFieldIndex(e,i)}}))}getDocumentsMatchingTarget(e,t){let n=fi(e),s=!0,i=new Map;return N.forEach(this.g_(t),a=>this.y_(e,a).next(o=>{s&&(s=!!o),i.set(a,o)})).next(()=>{if(s){let a=ue(),o=[];return N.forEach(i,(c,l)=>{U(jy,`Using index ${function(j){return`id=${j.indexId}|cg=${j.collectionGroup}|f=${j.fields.map(ne=>`${ne.fieldPath}:${ne.kind}`).join(",")}`}(c)} to execute ${Kc(t)}`);let B=function(j,ne){let Be=Af(ne);if(Be===void 0)return null;for(let oe of Jc(j,Be.fieldPath))switch(oe.op){case"array-contains-any":return oe.value.arrayValue.values||[];case"array-contains":return[oe.value]}return null}(l,c),f=function(j,ne){let Be=new Map;for(let oe of us(ne))for(let T of Jc(j,oe.fieldPath))switch(T.op){case"==":case"in":Be.set(oe.fieldPath.canonicalString(),T.value);break;case"not-in":case"!=":return Be.set(oe.fieldPath.canonicalString(),T.value),Array.from(Be.values())}return null}(l,c),g=function(j,ne){let Be=[],oe=!0;for(let T of us(ne)){let y=T.kind===0?gy(j,T.fieldPath,j.startAt):Cy(j,T.fieldPath,j.startAt);Be.push(y.value),oe&&(oe=y.inclusive)}return new Yt(Be,oe)}(l,c),_=function(j,ne){let Be=[],oe=!0;for(let T of us(ne)){let y=T.kind===0?Cy(j,T.fieldPath,j.endAt):gy(j,T.fieldPath,j.endAt);Be.push(y.value),oe&&(oe=y.inclusive)}return new Yt(Be,oe)}(l,c),p=this.w_(c,l,g),A=this.w_(c,l,_),R=this.b_(c,l,f),H=this.S_(c.indexId,B,p,g.inclusive,A,_.inclusive,R);return N.forEach(H,W=>n.ii(W,t.limit).next(j=>{j.forEach(ne=>{let Be=z.fromSegments(ne.documentKey);a.has(Be)||(a=a.add(Be),o.push(Be))})}))}).next(()=>o)}return N.resolve(null)})}g_(e){let t=this.p_.get(e);return t||(e.filters.length===0?t=[e]:t=IS(Ce.create(e.filters,"and")).map(n=>vf(e.path,e.collectionGroup,e.orderBy,n.getFilters(),e.limit,e.startAt,e.endAt)),this.p_.set(e,t),t)}S_(e,t,n,s,i,a,o){let c=(t!=null?t.length:1)*Math.max(n.length,i.length),l=c/(t!=null?t.length:1),B=[];for(let f=0;f<c;++f){let g=t?this.x_(t[f/l]):Tc,_=this.v_(e,g,n[f%l],s),p=this.D_(e,g,i[f%l],a),A=o.map(R=>this.v_(e,g,R,!0));B.push(...this.createRange(_,p,A))}return B}v_(e,t,n,s){let i=new ds(e,z.empty(),t,n);return s?i:i.u_()}D_(e,t,n,s){let i=new ds(e,z.empty(),t,n);return s?i.u_():i}y_(e,t){let n=new Rl(t),s=t.collectionGroup!=null?t.collectionGroup:t.path.lastSegment();return this.getFieldIndexes(e,s).next(i=>{let a=null;for(let o of i)n.I_(o)&&(!a||o.fields.length>a.fields.length)&&(a=o);return a})}getIndexType(e,t){let n=2,s=this.g_(t);return N.forEach(s,i=>this.y_(e,i).next(a=>{a?n!==0&&a.fields.length<function(c){let l=new Ee(Ge.comparator),B=!1;for(let f of c.filters)for(let g of f.getFlattenedFilters())g.field.isKeyField()||(g.op==="array-contains"||g.op==="array-contains-any"?B=!0:l=l.add(g.field));for(let f of c.orderBy)f.field.isKeyField()||(l=l.add(f.field));return l.size+(B?1:0)}(i)&&(n=1):n=0})).next(()=>function(a){return a.limit!==null}(t)&&s.length>1&&n===2?1:n)}C_(e,t){let n=new fs;for(let s of us(e)){let i=t.data.field(s.fieldPath);if(i==null)return null;let a=n.i_(s.kind);Rn.$s.Ps(i,a)}return n.n_()}x_(e){let t=new fs;return Rn.$s.Ps(e,t.i_(0)),t.n_()}F_(e,t){let n=new fs;return Rn.$s.Ps(Hn(this.databaseId,t),n.i_(function(i){let a=us(i);return a.length===0?0:a[a.length-1].kind}(e))),n.n_()}b_(e,t,n){if(n===null)return[];let s=[];s.push(new fs);let i=0;for(let a of us(e)){let o=n[i++];for(let c of s)if(this.O_(t,a.fieldPath)&&yr(o))s=this.M_(s,a,o);else{let l=c.i_(a.kind);Rn.$s.Ps(o,l)}}return this.N_(s)}w_(e,t,n){return this.b_(e,t,n.position)}N_(e){let t=[];for(let n=0;n<e.length;++n)t[n]=e[n].n_();return t}M_(e,t,n){let s=[...e],i=[];for(let a of n.arrayValue.values||[])for(let o of s){let c=new fs;c.seed(o.n_()),Rn.$s.Ps(a,c.i_(t.kind)),i.push(c)}return i}O_(e,t){return!!e.filters.find(n=>n instanceof de&&n.field.isEqual(t)&&(n.op==="in"||n.op==="not-in"))}getFieldIndexes(e,t){let n=ro(e),s=di(e);return(t?n.ni(Ip,IDBKeyRange.bound(t,t)):n.ni()).next(i=>{let a=[];return N.forEach(i,o=>s.get([o.indexId,this.uid]).next(c=>{a.push(function(B,f){let g=f?new Li(f.sequenceNumber,new Kt(js(f.readTime),new z(hn(f.documentKey)),f.largestBatchId)):Li.empty(),_=B.fields.map(([p,A])=>new ys(Ge.fromServerFormat(p),A));return new xs(B.indexId,B.collectionGroup,_,g)}(o,c))})).next(()=>a)})}getNextCollectionGroupToUpdate(e){return this.getFieldIndexes(e).next(t=>t.length===0?null:(t.sort((n,s)=>{let i=n.indexState.sequenceNumber-s.indexState.sequenceNumber;return i!==0?i:ae(n.collectionGroup,s.collectionGroup)}),t[0].collectionGroup))}updateCollectionGroup(e,t,n){let s=ro(e),i=di(e);return this.B_(e).next(a=>s.ni(Ip,IDBKeyRange.bound(t,t)).next(o=>N.forEach(o,c=>i.put(ky(c.indexId,this.uid,a,n)))))}updateIndexEntries(e,t){let n=new Map;return N.forEach(t,(s,i)=>{let a=n.get(s.collectionGroup);return(a?N.resolve(a):this.getFieldIndexes(e,s.collectionGroup)).next(o=>(n.set(s.collectionGroup,o),N.forEach(o,c=>this.L_(e,s,c).next(l=>{let B=this.U_(i,c);return l.isEqual(B)?N.resolve():this.k_(e,i,c,l,B)}))))})}Q_(e,t,n,s){return fi(e).put(s.c_(this.uid,this.F_(n,t.key),t.key))}q_(e,t,n,s){return fi(e).delete(s.l_(this.uid,this.F_(n,t.key),t.key))}L_(e,t,n){let s=fi(e),i=new Ee(hr);return s.oi({index:JD,range:IDBKeyRange.only([n.indexId,this.uid,Fc(this.F_(n,t))])},(a,o)=>{i=i.add(new ds(n.indexId,t,Hy(o.arrayValue),Hy(o.directionalValue)))}).next(()=>i)}U_(e,t){let n=new Ee(hr),s=this.C_(t,e);if(s==null)return n;let i=Af(t);if(i!=null){let a=e.data.field(i.fieldPath);if(yr(a))for(let o of a.arrayValue.values||[])n=n.add(new ds(t.indexId,e.key,this.x_(o),s))}else n=n.add(new ds(t.indexId,e.key,Tc,s));return n}k_(e,t,n,s,i){U(jy,"Updating index entries for document '%s'",t.key);let a=[];return function(c,l,B,f,g){let _=c.getIterator(),p=l.getIterator(),A=ci(_),R=ci(p);for(;A||R;){let H=!1,W=!1;if(A&&R){let j=B(A,R);j<0?W=!0:j>0&&(H=!0)}else A!=null?W=!0:H=!0;H?(f(R),R=ci(p)):W?(g(A),A=ci(_)):(A=ci(_),R=ci(p))}}(s,i,hr,o=>{a.push(this.Q_(e,t,n,o))},o=>{a.push(this.q_(e,t,n,o))}),N.waitFor(a)}B_(e){let t=1;return di(e).oi({index:KD,reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},(n,s,i)=>{i.done(),t=s.sequenceNumber+1}).next(()=>t)}createRange(e,t,n){n=n.sort((a,o)=>hr(a,o)).filter((a,o,c)=>!o||hr(a,c[o-1])!==0);let s=[];s.push(e);for(let a of n){let o=hr(a,e),c=hr(a,t);if(o===0)s[0]=e.u_();else if(o>0&&c<0)s.push(a),s.push(a.u_());else if(c>0)break}s.push(t);let i=[];for(let a=0;a<s.length;a+=2){if(this.K_(s[a],s[a+1]))return[];let o=s[a].l_(this.uid,Tc,z.empty()),c=s[a+1].l_(this.uid,Tc,z.empty());i.push(IDBKeyRange.bound(o,c))}return i}K_(e,t){return hr(e,t)>0}getMinOffsetFromCollectionGroup(e,t){return this.getFieldIndexes(e,t).next(Jy)}getMinOffset(e,t){return N.mapArray(this.g_(t),n=>this.y_(e,n).next(s=>s||Y(44426))).next(Jy)}};function Ky(r){return We(r,Ko)}function fi(r){return We(r,po)}function ro(r){return We(r,Wg)}function di(r){return We(r,fo)}function Jy(r){q(r.length!==0,28825);let e=r[0].indexState.offset,t=e.largestBatchId;for(let n=1;n<r.length;n++){let s=r[n].indexState.offset;Rg(s,e)<0&&(e=s),t<s.largestBatchId&&(t=s.largestBatchId)}return new Kt(e.readTime,e.documentKey,t)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Sr=class r{constructor(e){this.W_=e}next(){return this.W_+=2,this.W_}static G_(){return new r(0)}static j_(){return new r(-1)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kp=class{constructor(e,t){this.referenceDelegate=e,this.serializer=t}allocateTargetId(e){return this.z_(e).next(t=>{let n=new Sr(t.highestTargetId);return t.highestTargetId=n.next(),this.H_(e,t).next(()=>t.highestTargetId)})}getLastRemoteSnapshotVersion(e){return this.z_(e).next(t=>te.fromTimestamp(new Te(t.lastRemoteSnapshotVersion.seconds,t.lastRemoteSnapshotVersion.nanoseconds)))}getHighestSequenceNumber(e){return this.z_(e).next(t=>t.highestListenSequenceNumber)}setTargetsMetadata(e,t,n){return this.z_(e).next(s=>(s.highestListenSequenceNumber=t,n&&(s.lastRemoteSnapshotVersion=n.toTimestamp()),t>s.highestListenSequenceNumber&&(s.highestListenSequenceNumber=t),this.H_(e,s)))}addTargetData(e,t){return this.J_(e,t).next(()=>this.z_(e).next(n=>(n.targetCount+=1,this.Y_(t,n),this.H_(e,n))))}updateTargetData(e,t){return this.J_(e,t)}removeTargetData(e,t){return this.removeMatchingKeysForTargetId(e,t.targetId).next(()=>pi(e).delete(t.targetId)).next(()=>this.z_(e)).next(n=>(q(n.targetCount>0,8065),n.targetCount-=1,this.H_(e,n)))}removeTargets(e,t,n){let s=0,i=[];return pi(e).oi((a,o)=>{let c=oo(this.serializer,o);c.sequenceNumber<=t&&n.get(c.targetId)===null&&(s++,i.push(this.removeTargetData(e,c)))}).next(()=>N.waitFor(i)).next(()=>s)}forEachTarget(e,t){return pi(e).oi((n,s)=>{let i=oo(this.serializer,s);t(i)})}z_(e){return zy(e).get(Il).next(t=>(q(t!==null,2888),t))}H_(e,t){return zy(e).put(Il,t)}J_(e,t){return pi(e).put(ZD(this.serializer,t))}Y_(e,t){let n=!1;return e.targetId>t.highestTargetId&&(t.highestTargetId=e.targetId,n=!0),e.sequenceNumber>t.highestListenSequenceNumber&&(t.highestListenSequenceNumber=e.sequenceNumber,n=!0),n}getTargetCount(e){return this.z_(e).next(t=>t.targetCount)}getTargetData(e,t){let n=uB(t),s=IDBKeyRange.bound([n,Number.NEGATIVE_INFINITY],[n,Number.POSITIVE_INFINITY]),i=null;return pi(e).oi({range:s,index:jD},(a,o,c)=>{let l=oo(this.serializer,o);Jg(t,l.target)&&(i=l,c.done())}).next(()=>i)}addMatchingKeys(e,t,n){let s=[],i=gr(e);return t.forEach(a=>{let o=ht(a.path);s.push(i.put({targetId:n,path:o})),s.push(this.referenceDelegate.addReference(e,n,a))}),N.waitFor(s)}removeMatchingKeys(e,t,n){let s=gr(e);return N.forEach(t,i=>{let a=ht(i.path);return N.waitFor([s.delete([n,a]),this.referenceDelegate.removeReference(e,n,i)])})}removeMatchingKeysForTargetId(e,t){let n=gr(e),s=IDBKeyRange.bound([t],[t+1],!1,!0);return n.delete(s)}getMatchingKeysForTargetId(e,t){let n=IDBKeyRange.bound([t],[t+1],!1,!0),s=gr(e),i=ue();return s.oi({range:n,_i:!0},(a,o,c)=>{let l=hn(a[1]),B=new z(l);i=i.add(B)}).next(()=>i)}containsKey(e,t){let n=ht(t.path),s=IDBKeyRange.bound([n],[cw(n)],!1,!0),i=0;return gr(e).oi({index:zg,_i:!0,range:s},([a,o],c,l)=>{a!==0&&(i++,l.done())}).next(()=>i>0)}Nt(e,t){return pi(e).get(t).next(n=>n?oo(this.serializer,n):null)}};function pi(r){return We(r,Qi)}function zy(r){return We(r,Ts)}function gr(r){return We(r,$i)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vp=class{constructor(e,t){this.db=e,this.garbageCollector=CD(this,t)}Ii(e){let t=this.Z_(e);return this.db.getTargetCache().getTargetCount(e).next(n=>t.next(s=>n+s))}Z_(e){let t=0;return this.Ri(e,n=>{t++}).next(()=>t)}forEachTarget(e,t){return this.db.getTargetCache().forEachTarget(e,t)}Ri(e,t){return this.X_(e,(n,s)=>t(s))}addReference(e,t,n){return Ac(e,n)}removeReference(e,t,n){return Ac(e,n)}removeTargets(e,t,n){return this.db.getTargetCache().removeTargets(e,t,n)}markPotentiallyOrphaned(e,t){return Ac(e,t)}eo(e,t){return function(s,i){let a=!1;return nI(s).ai(o=>tI(s,o,i).next(c=>(c&&(a=!0),N.resolve(!c)))).next(()=>a)}(e,t)}removeOrphanedDocuments(e,t){let n=this.db.getRemoteDocumentCache().newChangeBuffer(),s=[],i=0;return this.X_(e,(a,o)=>{if(o<=t){let c=this.eo(e,a).next(l=>{if(!l)return i++,n.getEntry(e,a).next(()=>(n.removeEntry(a,te.min()),gr(e).delete(function(f){return[0,ht(f.path)]}(a))))});s.push(c)}}).next(()=>N.waitFor(s)).next(()=>n.apply(e)).next(()=>i)}removeTarget(e,t){let n=t.withSequenceNumber(e.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(e,n)}updateLimboDocument(e,t){return Ac(e,t)}X_(e,t){let n=gr(e),s,i=Bt.Lr;return n.oi({index:zg},([a,o],{path:c,sequenceNumber:l})=>{a===0?(i!==Bt.Lr&&t(new z(hn(s)),i),i=l,s=c):i=Bt.Lr}).next(()=>{i!==Bt.Lr&&t(new z(hn(s)),i)})}getCacheSize(e){return this.db.getRemoteDocumentCache().getSize(e)}};function Ac(r,e){return gr(r).put(function(n,s){return{targetId:0,path:ht(n.path),sequenceNumber:s}}(e,r.currentSequenceNumber))}// Copyright 2024 Google LLC* @license
function iI(r,e){let t=e;for(let n of r.stages)t=TS({serializer:r.serializer,serverTimestampBehavior:r.listenOptions?.serverTimestampBehavior},n,t);return t}function hB(r,e){return iI(r,[e]).length>0}function aI(r,e){return Pe(r)?hB(r,e):eB(r,e)}function TS(r,e,t){if(e instanceof Vs)return function(s,i,a){return a.filter(o=>o.isFoundDocument()&&`/${o.key.getCollectionPath().canonicalString()}`===i.gi)}(0,e,t);if(e instanceof Gs)return function(s,i,a){return a.filter(o=>{let c=ho(ie(i.condition).evaluate(s,o));return c!==void 0&&qt(c,bt)})}(r,e,t);if(e instanceof Ms)return function(s,i,a){return a.filter(o=>o.isFoundDocument()&&o.key.getCollectionPath().lastSegment()===i.collectionId)}(0,e,t);if(e instanceof Ki)return function(s,i,a){return a.filter(o=>o.isFoundDocument())}(0,0,t);if(e instanceof Ji)return function(s,i,a){return a.filter(o=>o.isFoundDocument()&&i.wi.has(o.key.path.toStringWithLeadingSlash()))}(0,e,t);if(e instanceof En)return function(s,i,a){return a.slice(0,i.limit)}(0,e,t);if(e instanceof Ht)return function(s,i,a){let o=i.orderings.map(c=>({no:ie(c.expr),direction:c.direction}));return[...a].sort((c,l)=>{for(let{no:B,direction:f}of o){let g=ho(B.evaluate(s,c)),_=ho(B.evaluate(s,l)),p=ft(g??Un,_??Un);if(p!==0)return f==="ascending"?p:-p}return 0})}(r,e,t);throw new Error(`Unknown stage: ${e._name}`)}function Mp(r){let e=function(n){for(let s=n.stages.length-1;s>=0;s--){let i=n.stages[s];if(i instanceof Ht)return i.orderings}throw new Error("Pipeline must contain at least one Sort stage")}(r);return(t,n)=>{for(let s of e){let i=ho(ie(s.expr).evaluate({serializer:r.serializer},t)),a=ho(ie(s.expr).evaluate({serializer:r.serializer},n)),o=ft(i||Un,a||Un);if(o!==0)return s.direction==="ascending"?o:-o}return 0}}function af(r){for(let e=r.stages.length-1;e>=0;e--){let t=r.stages[e];if(t instanceof En)return{limit:t.limit}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nl=class{constructor(){this.changes=new Xt(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Je.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let n=this.changes.get(t);return n!==void 0?N.resolve(n):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gp=class{constructor(e){this.serializer=e}setIndexManager(e){this.indexManager=e}addEntry(e,t,n){return fr(e).put(n)}removeEntry(e,t,n){return fr(e).delete(function(i,a){let o=i.path.toArray();return[o.slice(0,o.length-2),o[o.length-2],bl(a),o[o.length-1]]}(t,n))}updateMetadata(e,t){return this.getMetadata(e).next(n=>(n.byteSize+=t,this.ro(e,n)))}getEntry(e,t){let n=Je.newInvalidDocument(t);return fr(e).oi({index:xc,range:IDBKeyRange.only(so(t))},(s,i)=>{n=this.io(t,i)}).next(()=>n)}so(e,t){let n={size:0,document:Je.newInvalidDocument(t)};return fr(e).oi({index:xc,range:IDBKeyRange.only(so(t))},(s,i)=>{n={document:this.io(t,i),size:Tl(i)}}).next(()=>n)}getEntries(e,t){let n=Ke();return this._o(e,t,(s,i)=>{let a=this.io(s,i);n=n.insert(s,a)}).next(()=>n)}getAllEntries(e){let t=Ke();return fr(e).oi((n,s)=>{let i=this.io(z.fromSegments(s.prefixPath.concat(s.collectionGroup,s.documentId)),s);t=t.insert(i.key,i)}).next(()=>t)}oo(e,t){let n=Ke(),s=new be(z.comparator);return this._o(e,t,(i,a)=>{let o=this.io(i,a);n=n.insert(i,o),s=s.insert(i,Tl(a))}).next(()=>({documents:n,ao:s}))}_o(e,t,n){if(t.isEmpty())return N.resolve();let s=new Ee($y);t.forEach(c=>s=s.add(c));let i=IDBKeyRange.bound(so(s.first()),so(s.last())),a=s.getIterator(),o=a.getNext();return fr(e).oi({index:xc,range:i},(c,l,B)=>{let f=z.fromSegments([...l.prefixPath,l.collectionGroup,l.documentId]);for(;o&&$y(o,f)<0;)n(o,null),o=a.getNext();o&&o.isEqual(f)&&(n(o,l),o=a.hasNext()?a.getNext():null),o?B.ti(so(o)):B.done()}).next(()=>{for(;o;)n(o,null),o=a.hasNext()?a.getNext():null})}getDocumentsMatchingQuery(e,t,n,s,i){let a=Pe(t)?he.fromString(hu(t)):t.path,o=[a.popLast().toArray(),a.lastSegment(),bl(n.readTime),n.documentKey.path.isEmpty()?"":n.documentKey.path.lastSegment()],c=[a.popLast().toArray(),a.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return fr(e).ni(IDBKeyRange.bound(o,c,!0)).next(l=>{i?.incrementDocumentReadCount(l.length);let B=Ke();for(let f of l){let g=this.io(z.fromSegments(f.prefixPath.concat(f.collectionGroup,f.documentId)),f);g.isFoundDocument()&&(aI(t,g)||s.has(g.key))&&(B=B.insert(g.key,g))}return B})}getAllFromCollectionGroup(e,t,n,s){let i=Ke(),a=Qy(t,n),o=Qy(t,Kt.max());return fr(e).oi({index:qD,range:IDBKeyRange.bound(a,o,!0)},(c,l,B)=>{let f=this.io(z.fromSegments(l.prefixPath.concat(l.collectionGroup,l.documentId)),l);i=i.insert(f.key,f),i.size===s&&B.done()}).next(()=>i)}newChangeBuffer(e){return new Up(this,!!e&&e.trackRemovals)}getSize(e){return this.getMetadata(e).next(t=>t.byteSize)}getMetadata(e){return Wy(e).get(Dp).next(t=>(q(!!t,20021),t))}ro(e,t){return Wy(e).put(Dp,t)}io(e,t){if(t){let n=yS(this.serializer,t);if(!(n.isNoDocument()&&n.version.isEqual(te.min())))return n}return Je.newInvalidDocument(e)}};function oI(r){return new Gp(r)}var Up=class extends Nl{constructor(e,t){super(),this.uo=e,this.trackRemovals=t,this.co=new Xt(n=>n.toString(),(n,s)=>n.isEqual(s))}applyChanges(e){let t=[],n=0,s=new Ee((i,a)=>ae(i.canonicalString(),a.canonicalString()));return this.changes.forEach((i,a)=>{let o=this.co.get(i);if(t.push(this.uo.removeEntry(e,i,o.readTime)),a.isValidDocument()){let c=Fy(this.uo.serializer,a);s=s.add(i.path.popLast());let l=Tl(c);n+=l-o.size,t.push(this.uo.addEntry(e,i,c))}else if(n-=o.size,this.trackRemovals){let c=Fy(this.uo.serializer,a.convertToNoDocument(te.min()));t.push(this.uo.addEntry(e,i,c))}}),s.forEach(i=>{t.push(this.uo.indexManager.addToCollectionParentIndex(e,i))}),t.push(this.uo.updateMetadata(e,n)),N.waitFor(t)}getFromCache(e,t){return this.uo.so(e,t).next(n=>(this.co.set(t,{size:n.size,readTime:n.document.readTime}),n.document))}getAllFromCache(e,t){return this.uo.oo(e,t).next(({documents:n,ao:s})=>(s.forEach((i,a)=>{this.co.set(i,{size:a,readTime:n.get(i).readTime})}),n))}};function Wy(r){return We(r,jo)}function fr(r){return We(r,Dl)}function so(r){let e=r.path.toArray();return[e.slice(0,e.length-2),e[e.length-2],e[e.length-1]]}function Qy(r,e){let t=e.documentKey.path.toArray();return[r,bl(e.readTime),t.slice(0,t.length-2),t.length>0?t[t.length-1]:""]}function $y(r,e){let t=r.path.toArray(),n=e.path.toArray(),s=0;for(let i=0;i<t.length-2&&i<n.length-2;++i)if(s=ae(t[i],n[i]),s)return s;return s=ae(t.length,n.length),s||(s=ae(t[t.length-2],n[n.length-2]),s||ae(t[t.length-1],n[n.length-1]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hp=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ol=class{constructor(e,t,n,s){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=n,this.indexManager=s}getDocument(e,t){let n=null;return this.documentOverlayCache.getOverlay(e,t).next(s=>(n=s,this.remoteDocumentCache.getEntry(e,t))).next(s=>(n!==null&&co(n.mutation,s,Ot.empty(),Te.now()),s))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.getLocalViewOfDocuments(e,n,ue()).next(()=>n))}getLocalViewOfDocuments(e,t,n=ue()){let s=Ut();return this.populateOverlays(e,s,t).next(()=>this.computeViews(e,t,s,n).next(i=>{let a=ls();return i.forEach((o,c)=>{a=a.insert(o,c.overlayedDocument)}),a}))}getOverlayedDocuments(e,t){let n=Ut();return this.populateOverlays(e,n,t).next(()=>this.computeViews(e,t,n,ue()))}populateOverlays(e,t,n){let s=[];return n.forEach(i=>{t.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((a,o)=>{t.set(a,o)})})}computeViews(e,t,n,s){let i=Ke(),a=Bo(),o=function(){return Bo()}();return t.forEach((c,l)=>{let B=n.get(l.key);s.has(l.key)&&(B===void 0||B.mutation instanceof $t)?i=i.insert(l.key,l):B!==void 0?(a.set(l.key,B.mutation.getFieldMask()),co(B.mutation,l,B.mutation.getFieldMask(),Te.now())):a.set(l.key,Ot.empty())}),this.recalculateAndSaveOverlays(e,i).next(c=>(c.forEach((l,B)=>a.set(l,B)),t.forEach((l,B)=>o.set(l,new Hp(B,a.get(l)??null))),o))}recalculateAndSaveOverlays(e,t){let n=Bo(),s=new be((a,o)=>a-o),i=ue();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(a=>{for(let o of a)o.keys().forEach(c=>{let l=t.get(c);if(l===null)return;let B=n.get(c)||Ot.empty();B=o.applyToLocalView(l,B),n.set(c,B);let f=(s.get(o.batchId)||ue()).add(c);s=s.insert(o.batchId,f)})}).next(()=>{let a=[],o=s.getReverseIterator();for(;o.hasNext();){let c=o.getNext(),l=c.key,B=c.value,f=eD();B.forEach(g=>{if(!i.has(g)){let _=kw(t.get(g),n.get(g));_!==null&&f.set(g,_),i=i.add(g)}}),a.push(this.documentOverlayCache.saveOverlays(e,l,f))}return N.waitFor(a)}).next(()=>n)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.recalculateAndSaveOverlays(e,n))}getDocumentsMatchingQuery(e,t,n,s){return Pe(t)?this.getDocumentsMatchingPipeline(e,t,n,s):rv(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Xl(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,n,s):this.getDocumentsMatchingCollectionQuery(e,t,n,s)}getNextDocuments(e,t,n,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,n,s).next(i=>{let a=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,n.largestBatchId,s-i.size):N.resolve(Ut()),o=Fi,c=i;return a.next(l=>N.forEach(l,(B,f)=>(o<f.largestBatchId&&(o=f.largestBatchId),i.get(B)?N.resolve():this.remoteDocumentCache.getEntry(e,B).next(g=>{c=c.insert(B,g)}))).next(()=>this.populateOverlays(e,l,i)).next(()=>this.computeViews(e,c,l,ue())).next(B=>({batchId:o,changes:Zw(B)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new z(t)).next(n=>{let s=ls();return n.isFoundDocument()&&(s=s.insert(n.key,n)),s})}getDocumentsMatchingCollectionGroupQuery(e,t,n,s){let i=t.collectionGroup,a=ls();return this.indexManager.getCollectionParents(e,i).next(o=>N.forEach(o,c=>{let l=function(f,g){return new Wn(g,null,f.explicitOrderBy.slice(),f.filters.slice(),f.limit,f.limitType,f.startAt,f.endAt)}(t,c.child(i));return this.getDocumentsMatchingCollectionQuery(e,l,n,s).next(B=>{B.forEach((f,g)=>{a=a.insert(f,g)})})}).next(()=>a))}getDocumentsMatchingCollectionQuery(e,t,n,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,n.largestBatchId).next(a=>(i=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,i,s))).next(a=>this.retrieveMatchingLocalDocuments(i,a,o=>eB(t,o)))}getDocumentsMatchingPipeline(e,t,n,s){if(Ln(t)==="collection_group"){let i=qg(t),a=ls();return this.indexManager.getCollectionParents(e,i).next(o=>N.forEach(o,c=>{let l=function(f,g){let _=f.stages.map(p=>p instanceof Ms?new Vs(g.canonicalString(),{}):p);return new tt(f.serializer,_)}(t,c.child(i));return this.getDocumentsMatchingPipeline(e,l,n,s).next(B=>{B.forEach((f,g)=>{a=a.insert(f,g)})})}).next(()=>a))}{let i;return this.getOverlaysForPipeline(e,t,n.largestBatchId).next(a=>{switch(i=a,Ln(t)){case"collection":return this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,i,s);case"documents":let o=ue();for(let c of ml(t))o=o.add(z.fromPath(c));return this.remoteDocumentCache.getEntries(e,o);case"database":return this.remoteDocumentCache.getAllEntries(e);default:throw new G("invalid-argument",`Invalid pipeline source to execute offline: ${kn(t)}`)}}).next(a=>this.retrieveMatchingLocalDocuments(i,a,o=>hB(t,o)))}}retrieveMatchingLocalDocuments(e,t,n){e.forEach((i,a)=>{let o=a.getKey();t.get(o)===null&&(t=t.insert(o,Je.newInvalidDocument(o)))});let s=ls();return t.forEach((i,a)=>{let o=e.get(i);o!==void 0&&co(o.mutation,a,Ot.empty(),Te.now()),n(a)&&(s=s.insert(i,a))}),s}getOverlaysForPipeline(e,t,n){switch(Ln(t)){case"collection":return this.documentOverlayCache.getOverlaysForCollection(e,he.fromString(hu(t)),n);case"collection_group":throw new G("invalid-argument",`Unexpected collection group pipeline: ${kn(t)}`);case"documents":return this.documentOverlayCache.getOverlays(e,ml(t).map(s=>z.fromPath(s)));case"database":return this.documentOverlayCache.getAllOverlays(e,n);default:throw new G("invalid-argument",`Failed to get overlays for pipeline: ${kn(t)}`)}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qp=class{constructor(e){this.serializer=e,this.lo=new Map,this.Eo=new Map}getBundleMetadata(e,t){return N.resolve(this.lo.get(t))}saveBundleMetadata(e,t){return this.lo.set(t.id,function(s){return{id:s.id,version:s.version,createTime:st(s.createTime)}}(t)),N.resolve()}getNamedQuery(e,t){return N.resolve(this.Eo.get(t))}saveNamedQuery(e,t){return this.Eo.set(t.name,function(s){return{name:s.name,query:eI(s.bundledQuery),readTime:st(s.readTime)}}(t)),N.resolve()}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jp=class{constructor(){this.overlays=new be(z.comparator),this.ho=new Map}getOverlay(e,t){return N.resolve(this.overlays.get(t))}getOverlays(e,t){let n=Ut();return N.forEach(t,s=>this.getOverlay(e,s).next(i=>{i!==null&&n.set(s,i)})).next(()=>n)}getAllOverlays(e,t){let n=Ut();return this.overlays.forEach((s,i)=>{i.largestBatchId>t&&n.set(s,i)}),N.resolve(n)}saveOverlays(e,t,n){return n.forEach((s,i)=>{this.hs(e,t,i)}),N.resolve()}removeOverlaysForBatchId(e,t,n){let s=this.ho.get(n);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.ho.delete(n)),N.resolve()}getOverlaysForCollection(e,t,n){let s=Ut(),i=t.length+1,a=new z(t.child("")),o=this.overlays.getIteratorFrom(a);for(;o.hasNext();){let c=o.getNext().value,l=c.getKey();if(!t.isPrefixOf(l.path))break;l.path.length===i&&c.largestBatchId>n&&s.set(c.getKey(),c)}return N.resolve(s)}getOverlaysForCollectionGroup(e,t,n,s){let i=new be((l,B)=>l-B),a=this.overlays.getIterator();for(;a.hasNext();){let l=a.getNext().value;if(l.getKey().getCollectionGroup()===t&&l.largestBatchId>n){let B=i.get(l.largestBatchId);B===null&&(B=Ut(),i=i.insert(l.largestBatchId,B)),B.set(l.getKey(),l)}}let o=Ut(),c=i.getIterator();for(;c.hasNext()&&(c.getNext().value.forEach((l,B)=>o.set(l,B)),!(o.size()>=s)););return N.resolve(o)}hs(e,t,n){let s=this.overlays.get(n.key);if(s!==null){let a=this.ho.get(s.largestBatchId).delete(n.key);this.ho.set(s.largestBatchId,a)}this.overlays=this.overlays.insert(n.key,new zo(t,n));let i=this.ho.get(t);i===void 0&&(i=ue(),this.ho.set(t,i)),this.ho.set(t,i.add(n.key))}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Kp=class{constructor(){this.sessionToken=ye.EMPTY_BYTE_STRING}getSessionToken(e){return N.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,N.resolve()}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qo=class{constructor(){this.To=new Ee(Ve.Po),this.Io=new Ee(Ve.Ro)}isEmpty(){return this.To.isEmpty()}addReference(e,t){let n=new Ve(e,t);this.To=this.To.add(n),this.Io=this.Io.add(n)}Ao(e,t){e.forEach(n=>this.addReference(n,t))}removeReference(e,t){this.Vo(new Ve(e,t))}fo(e,t){e.forEach(n=>this.removeReference(n,t))}mo(e){let t=new z(new he([])),n=new Ve(t,e),s=new Ve(t,e+1),i=[];return this.Io.forEachInRange([n,s],a=>{this.Vo(a),i.push(a.key)}),i}po(){this.To.forEach(e=>this.Vo(e))}Vo(e){this.To=this.To.delete(e),this.Io=this.Io.delete(e)}yo(e){let t=new z(new he([])),n=new Ve(t,e),s=new Ve(t,e+1),i=ue();return this.Io.forEachInRange([n,s],a=>{i=i.add(a.key)}),i}containsKey(e){let t=new Ve(e,0),n=this.To.firstAfterOrEqual(t);return n!==null&&e.isEqual(n.key)}},Ve=class{constructor(e,t){this.key=e,this.wo=t}static Po(e,t){return z.comparator(e.key,t.key)||ae(e.wo,t.wo)}static Ro(e,t){return ae(e.wo,t.wo)||z.comparator(e.key,t.key)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Jp=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.ss=1,this.bo=new Ee(Ve.Po)}checkEmpty(e){return N.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,n,s){let i=this.ss;this.ss++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new Ho(i,t,n,s);this.mutationQueue.push(a);for(let o of s)this.bo=this.bo.add(new Ve(o.key,i)),this.indexManager.addToCollectionParentIndex(e,o.key.path.popLast());return N.resolve(a)}lookupMutationBatch(e,t){return N.resolve(this.So(t))}getNextMutationBatchAfterBatchId(e,t){let n=t+1,s=this.xo(n),i=s<0?0:s;return N.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return N.resolve(this.mutationQueue.length===0?Es:this.ss-1)}getAllMutationBatches(e){return N.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let n=new Ve(t,0),s=new Ve(t,Number.POSITIVE_INFINITY),i=[];return this.bo.forEachInRange([n,s],a=>{let o=this.So(a.wo);i.push(o)}),N.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new Ee(ae);return t.forEach(s=>{let i=new Ve(s,0),a=new Ve(s,Number.POSITIVE_INFINITY);this.bo.forEachInRange([i,a],o=>{n=n.add(o.wo)})}),N.resolve(this.vo(n))}getAllMutationBatchesAffectingQuery(e,t){let n=t.path,s=n.length+1,i=n;z.isDocumentKey(i)||(i=i.child(""));let a=new Ve(new z(i),0),o=new Ee(ae);return this.bo.forEachWhile(c=>{let l=c.key.path;return!!n.isPrefixOf(l)&&(l.length===s&&(o=o.add(c.wo)),!0)},a),N.resolve(this.vo(o))}vo(e){let t=[];return e.forEach(n=>{let s=this.So(n);s!==null&&t.push(s)}),t}removeMutationBatch(e,t){q(this.Do(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let n=this.bo;return N.forEach(t.mutations,s=>{let i=new Ve(s.key,t.batchId);return n=n.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.bo=n})}cs(e){}containsKey(e,t){let n=new Ve(t,0),s=this.bo.firstAfterOrEqual(n);return N.resolve(t.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,N.resolve()}Do(e,t){return this.xo(e)}xo(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}So(e){let t=this.xo(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zp=class{constructor(e){this.Co=e,this.docs=function(){return new be(z.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let n=t.key,s=this.docs.get(n),i=s?s.size:0,a=this.Co(t);return this.docs=this.docs.insert(n,{document:t.mutableCopy(),size:a}),this.size+=a-i,this.indexManager.addToCollectionParentIndex(e,n.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let n=this.docs.get(t);return N.resolve(n?n.document.mutableCopy():Je.newInvalidDocument(t))}getEntries(e,t){let n=Ke();return t.forEach(s=>{let i=this.docs.get(s);n=n.insert(s,i?i.document.mutableCopy():Je.newInvalidDocument(s))}),N.resolve(n)}getAllEntries(e){let t=Ke();return this.docs.forEach((n,s)=>{t=t.insert(n,s.document)}),N.resolve(t)}getDocumentsMatchingQuery(e,t,n,s){let i,a;Pe(t)?(i=he.fromString(hu(t)),a=B=>hB(t,B)):(i=t.path,a=B=>eB(t,B));let o=Ke(),c=new z(i.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(c);for(;l.hasNext();){let{key:B,value:{document:f}}=l.getNext();if(!i.isPrefixOf(B.path))break;B.path.length>i.length+1||Rg(Kw(f),n)<=0||(s.has(f.key)||a(f))&&(o=o.insert(f.key,f.mutableCopy()))}return N.resolve(o)}getAllFromCollectionGroup(e,t,n,s){Y(9500)}Fo(e,t){return N.forEach(this.docs,n=>t(n))}newChangeBuffer(e){return new Wp(this)}getSize(e){return N.resolve(this.size)}},Wp=class extends Nl{constructor(e){super(),this.uo=e}applyChanges(e){let t=[];return this.changes.forEach((n,s)=>{s.isValidDocument()?t.push(this.uo.addEntry(e,s)):this.uo.removeEntry(n)}),N.waitFor(t)}getFromCache(e,t){return this.uo.getEntry(e,t)}getAllFromCache(e,t){return this.uo.getEntries(e,t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qp=class{constructor(e){this.persistence=e,this.Oo=new Xt(t=>uB(t),Jg),this.lastRemoteSnapshotVersion=te.min(),this.highestTargetId=0,this.Mo=0,this.No=new Qo,this.targetCount=0,this.Bo=Sr.G_()}forEachTarget(e,t){return this.Oo.forEach((n,s)=>t(s)),N.resolve()}getLastRemoteSnapshotVersion(e){return N.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return N.resolve(this.Mo)}allocateTargetId(e){return this.highestTargetId=this.Bo.next(),N.resolve(this.highestTargetId)}setTargetsMetadata(e,t,n){return n&&(this.lastRemoteSnapshotVersion=n),t>this.Mo&&(this.Mo=t),N.resolve()}J_(e){this.Oo.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.Bo=new Sr(t),this.highestTargetId=t),e.sequenceNumber>this.Mo&&(this.Mo=e.sequenceNumber)}addTargetData(e,t){return this.J_(t),this.targetCount+=1,N.resolve()}updateTargetData(e,t){return this.J_(t),N.resolve()}removeTargetData(e,t){return this.Oo.delete(t.target),this.No.mo(t.targetId),this.targetCount-=1,N.resolve()}removeTargets(e,t,n){let s=0,i=[];return this.Oo.forEach((a,o)=>{o.sequenceNumber<=t&&n.get(o.targetId)===null&&(this.Oo.delete(a),i.push(this.removeMatchingKeysForTargetId(e,o.targetId)),s++)}),N.waitFor(i).next(()=>s)}getTargetCount(e){return N.resolve(this.targetCount)}getTargetData(e,t){let n=this.Oo.get(t)||null;return N.resolve(n)}addMatchingKeys(e,t,n){return this.No.Ao(t,n),N.resolve()}removeMatchingKeys(e,t,n){this.No.fo(t,n);let s=this.persistence.referenceDelegate,i=[];return s&&t.forEach(a=>{i.push(s.markPotentiallyOrphaned(e,a))}),N.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.No.mo(t),N.resolve()}getMatchingKeysForTargetId(e,t){let n=this.No.yo(t);return N.resolve(n)}containsKey(e,t){return N.resolve(this.No.containsKey(t))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $o=class{constructor(e,t){this.Lo={},this.overlays={},this.$o=new Bt(0),this.Uo=!1,this.Uo=!0,this.ko=new Kp,this.referenceDelegate=e(this),this.Qo=new Qp(this),this.indexManager=new Fp,this.remoteDocumentCache=function(s){return new zp(s)}(n=>this.referenceDelegate.qo(n)),this.serializer=new Al(t),this.Ko=new qp(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Uo=!1,Promise.resolve()}get started(){return this.Uo}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new jp,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let n=this.Lo[e.toKey()];return n||(n=new Jp(t,this.referenceDelegate),this.Lo[e.toKey()]=n),n}getGlobalsCache(){return this.ko}getTargetCache(){return this.Qo}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ko}runTransaction(e,t,n){U("MemoryPersistence","Starting transaction:",e);let s=new $p(this.$o.next());return this.referenceDelegate.Wo(),n(s).next(i=>this.referenceDelegate.Go(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}jo(e,t){return N.or(Object.values(this.Lo).map(n=>()=>n.containsKey(e,t)))}},$p=class extends il{constructor(e){super(),this.currentSequenceNumber=e}},xl=class r{constructor(e){this.persistence=e,this.zo=new Qo,this.Ho=null}static Jo(e){return new r(e)}get Yo(){if(this.Ho)return this.Ho;throw Y(60996)}addReference(e,t,n){return this.zo.addReference(n,t),this.Yo.delete(n.toString()),N.resolve()}removeReference(e,t,n){return this.zo.removeReference(n,t),this.Yo.add(n.toString()),N.resolve()}markPotentiallyOrphaned(e,t){return this.Yo.add(t.toString()),N.resolve()}removeTarget(e,t){this.zo.mo(t.targetId).forEach(s=>this.Yo.add(s.toString()));let n=this.persistence.getTargetCache();return n.getMatchingKeysForTargetId(e,t.targetId).next(s=>{s.forEach(i=>this.Yo.add(i.toString()))}).next(()=>n.removeTargetData(e,t))}Wo(){this.Ho=new Set}Go(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return N.forEach(this.Yo,n=>{let s=z.fromPath(n);return this.Zo(e,s).next(i=>{i||t.removeEntry(s,te.min())})}).next(()=>(this.Ho=null,t.apply(e)))}updateLimboDocument(e,t){return this.Zo(e,t).next(n=>{n?this.Yo.delete(t.toString()):this.Yo.add(t.toString())})}qo(e){return 0}Zo(e,t){return N.or([()=>N.resolve(this.zo.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.jo(e,t)])}},Fl=class r{constructor(e,t){this.persistence=e,this.Xo=new Xt(n=>ht(n.path),(n,s)=>n.isEqual(s)),this.garbageCollector=CD(this,t)}static Jo(e,t){return new r(e,t)}Wo(){}Go(e){return N.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}Ii(e){let t=this.Z_(e);return this.persistence.getTargetCache().getTargetCount(e).next(n=>t.next(s=>n+s))}Z_(e){let t=0;return this.Ri(e,n=>{t++}).next(()=>t)}Ri(e,t){return N.forEach(this.Xo,(n,s)=>this.eo(e,n,s).next(i=>i?N.resolve():t(s)))}removeTargets(e,t,n){return this.persistence.getTargetCache().removeTargets(e,t,n)}removeOrphanedDocuments(e,t){let n=0,s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.Fo(e,a=>this.eo(e,a,t).next(o=>{o||(n++,i.removeEntry(a,te.min()))})).next(()=>i.apply(e)).next(()=>n)}markPotentiallyOrphaned(e,t){return this.Xo.set(t,e.currentSequenceNumber),N.resolve()}removeTarget(e,t){let n=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,n)}addReference(e,t,n){return this.Xo.set(n,e.currentSequenceNumber),N.resolve()}removeReference(e,t,n){return this.Xo.set(n,e.currentSequenceNumber),N.resolve()}updateLimboDocument(e,t){return this.Xo.set(t,e.currentSequenceNumber),N.resolve()}qo(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Hc(e.data.value)),t}eo(e,t,n){return N.or([()=>this.persistence.jo(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let s=this.Xo.get(t);return N.resolve(s!==void 0&&s>n)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yp=class{constructor(e){this.serializer=e}zr(e,t,n,s){let i=new al("createOrUpgrade",t);n<1&&s>=1&&(function(c){c.createObjectStore(fu)}(e),function(c){c.createObjectStore(qo,{keyPath:$v}),c.createObjectStore(zt,{keyPath:Oy,autoIncrement:!0}).createIndex(ms,xy,{unique:!0}),c.createObjectStore(Wi)}(e),Yy(e),function(c){c.createObjectStore(cs)}(e));let a=N.resolve();return n<3&&s>=3&&(n!==0&&(function(c){c.deleteObjectStore($i),c.deleteObjectStore(Qi),c.deleteObjectStore(Ts)}(e),Yy(e)),a=a.next(()=>function(c){let l=c.store(Ts),B={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:te.min().toTimestamp(),targetCount:0};return l.put(Il,B)}(i))),n<4&&s>=4&&(n!==0&&(a=a.next(()=>function(c,l){return l.store(zt).ni().next(f=>{c.deleteObjectStore(zt),c.createObjectStore(zt,{keyPath:Oy,autoIncrement:!0}).createIndex(ms,xy,{unique:!0});let g=l.store(zt),_=f.map(p=>g.put(p));return N.waitFor(_)})}(e,i))),a=a.next(()=>{(function(c){c.createObjectStore(Yi,{keyPath:iS})})(e)})),n<5&&s>=5&&(a=a.next(()=>this.ea(i))),n<6&&s>=6&&(a=a.next(()=>(function(c){c.createObjectStore(jo)}(e),this.ta(i)))),n<7&&s>=7&&(a=a.next(()=>this.na(i))),n<8&&s>=8&&(a=a.next(()=>this.ra(e,i))),n<9&&s>=9&&(a=a.next(()=>{(function(c){c.objectStoreNames.contains("remoteDocumentChanges")&&c.deleteObjectStore("remoteDocumentChanges")})(e)})),n<10&&s>=10&&(a=a.next(()=>this.ia(i))),n<11&&s>=11&&(a=a.next(()=>{(function(c){c.createObjectStore(cB,{keyPath:aS})})(e),function(c){c.createObjectStore(lB,{keyPath:oS})}(e)})),n<12&&s>=12&&(a=a.next(()=>{(function(c){let l=c.createObjectStore(BB,{keyPath:dS});l.createIndex(Tp,pS,{unique:!1}),l.createIndex(zD,gS,{unique:!1})})(e)})),n<13&&s>=13&&(a=a.next(()=>function(c){let l=c.createObjectStore(Dl,{keyPath:Xv});l.createIndex(xc,Zv),l.createIndex(qD,eS)}(e)).next(()=>this.sa(e,i)).next(()=>e.deleteObjectStore(cs))),n<14&&s>=14&&(a=a.next(()=>this._a(e,i))),n<15&&s>=15&&(a=a.next(()=>function(c){c.createObjectStore(Wg,{keyPath:uS,autoIncrement:!0}).createIndex(Ip,cS,{unique:!1}),c.createObjectStore(fo,{keyPath:lS}).createIndex(KD,BS,{unique:!1}),c.createObjectStore(po,{keyPath:hS}).createIndex(JD,fS,{unique:!1})}(e))),n<16&&s>=16&&(a=a.next(()=>{t.objectStore(fo).clear()}).next(()=>{t.objectStore(po).clear()})),n<17&&s>=17&&(a=a.next(()=>{(function(c){c.createObjectStore(Qg,{keyPath:CS})})(e)})),n<18&&s>=18&&QB()&&(a=a.next(()=>{t.objectStore(fo).clear()}).next(()=>{t.objectStore(po).clear()})),a}ta(e){let t=0;return e.store(cs).oi((n,s)=>{t+=Tl(s)}).next(()=>{let n={byteSize:t};return e.store(jo).put(Dp,n)})}ea(e){let t=e.store(qo),n=e.store(zt);return t.ni().next(s=>N.forEach(s,i=>{let a=IDBKeyRange.bound([i.userId,Es],[i.userId,i.lastAcknowledgedBatchId]);return n.ni(ms,a).next(o=>N.forEach(o,c=>{q(c.userId===i.userId,18650,"Cannot process batch from unexpected user",{batchId:c.batchId});let l=hs(this.serializer,c);return XD(e,i.userId,l).next(()=>{})}))}))}na(e){let t=e.store($i),n=e.store(cs);return e.store(Ts).get(Il).next(s=>{let i=[];return n.oi((a,o)=>{let c=new he(a),l=function(f){return[0,ht(f)]}(c);i.push(t.get(l).next(B=>B?N.resolve():(f=>t.put({targetId:0,path:ht(f),sequenceNumber:s.highestListenSequenceNumber}))(c)))}).next(()=>N.waitFor(i))})}ra(e,t){e.createObjectStore(Ko,{keyPath:sS});let n=t.store(Ko),s=new Wo,i=a=>{if(s.add(a)){let o=a.lastSegment(),c=a.popLast();return n.put({collectionId:o,parent:ht(c)})}};return t.store(cs).oi({_i:!0},(a,o)=>{let c=new he(a);return i(c.popLast())}).next(()=>t.store(Wi).oi({_i:!0},([a,o,c],l)=>{let B=hn(o);return i(B.popLast())}))}ia(e){let t=e.store(Qi);return t.oi((n,s)=>{let i=oo(this.serializer,s),a=ZD(this.serializer,i);return t.put(a)})}sa(e,t){let n=t.store(cs),s=[];return n.oi((i,a)=>{let o=t.store(Dl),c=function(f){return f.document?new z(he.fromString(f.document.name).popFirst(5)):f.noDocument?z.fromSegments(f.noDocument.path):f.unknownDocument?z.fromSegments(f.unknownDocument.path):Y(36783)}(a).path.toArray(),l={prefixPath:c.slice(0,c.length-2),collectionGroup:c[c.length-2],documentId:c[c.length-1],readTime:a.readTime||[0,0],unknownDocument:a.unknownDocument,noDocument:a.noDocument,document:a.document,hasCommittedMutations:!!a.hasCommittedMutations};s.push(o.put(l))}).next(()=>N.waitFor(s))}_a(e,t){let n=t.store(zt),s=oI(this.serializer),i=new $o(xl.Jo,this.serializer.es);return n.ni().next(a=>{let o=new Map;return a.forEach(c=>{let l=o.get(c.userId)??ue();hs(this.serializer,c).keys().forEach(B=>l=l.add(B)),o.set(c.userId,l)}),N.forEach(o,(c,l)=>{let B=new Me(l),f=Sl.ns(this.serializer,B),g=i.getIndexManager(B),_=vl.ns(B,this.serializer,g,i.referenceDelegate);return new Ol(s,_,f,g).recalculateAndSaveOverlaysForDocumentKeys(new Jo(t,Bt.Lr),c).next()})})}};function Yy(r){r.createObjectStore($i,{keyPath:nS}).createIndex(zg,rS,{unique:!0}),r.createObjectStore(Qi,{keyPath:"targetId"}).createIndex(jD,tS,{unique:!0}),r.createObjectStore(Ts)}var dr="IndexedDbPersistence",of=18e5,uf=5e3,cf="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.",AS="main",Xp=class r{constructor(e,t,n,s,i,a,o,c,l,B,f=18){if(this.allowTabSynchronization=e,this.persistenceKey=t,this.clientId=n,this.Kn=i,this.window=a,this.document=o,this.oa=l,this.aa=B,this.ua=f,this.$o=null,this.Uo=!1,this.isPrimary=!1,this.networkEnabled=!0,this.ca=null,this.inForeground=!1,this.la=null,this.Ea=null,this.ha=Number.NEGATIVE_INFINITY,this.Ta=g=>Promise.resolve(),!r.En())throw new G(x.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new Vp(this,s),this.Pa=t+AS,this.serializer=new Al(c),this.Ia=new qi(this.Pa,this.ua,new Yp(this.serializer)),this.ko=new vp,this.Qo=new kp(this.referenceDelegate,this.serializer),this.remoteDocumentCache=oI(this.serializer),this.Ko=new bp,this.window&&this.window.localStorage?this.Ra=this.window.localStorage:(this.Ra=null,B===!1&&xe(dr,"LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.Aa().then(()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new G(x.FAILED_PRECONDITION,cf);return this.Va(),this.da(),this.fa(),this.runTransaction("getHighestListenSequenceNumber","readonly",e=>this.Qo.getHighestSequenceNumber(e))}).then(e=>{this.$o=new Bt(e,this.oa)}).then(()=>{this.Uo=!0}).catch(e=>(this.Ia&&this.Ia.close(),Promise.reject(e)))}ma(e){return this.Ta=async t=>{if(this.started)return e(t)},e(this.isPrimary)}setDatabaseDeletedListener(e){this.Ia.Jr(async t=>{t.newVersion===null&&await e()})}setNetworkEnabled(e){this.networkEnabled!==e&&(this.networkEnabled=e,this.Kn.enqueueAndForget(async()=>{this.started&&await this.Aa()}))}Aa(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",e=>bc(e).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next(()=>{if(this.isPrimary)return this.pa(e).next(t=>{t||(this.isPrimary=!1,this.Kn.enqueueRetryable(()=>this.Ta(!1)))})}).next(()=>this.ga(e)).next(t=>this.isPrimary&&!t?this.ya(e).next(()=>!1):!!t&&this.wa(e).next(()=>!0))).catch(e=>{if(Vr(e))return U(dr,"Failed to extend owner lease: ",e),this.isPrimary;if(!this.allowTabSynchronization)throw e;return U(dr,"Releasing owner lease after error during lease refresh",e),!1}).then(e=>{this.isPrimary!==e&&this.Kn.enqueueRetryable(()=>this.Ta(e)),this.isPrimary=e})}pa(e){return io(e).get(li).next(t=>N.resolve(this.ba(t)))}Sa(e){return bc(e).delete(this.clientId)}async xa(){if(this.isPrimary&&!this.va(this.ha,of)){this.ha=Date.now();let e=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",t=>{let n=We(t,Yi);return n.ni().next(s=>{let i=this.Da(s,of),a=s.filter(o=>i.indexOf(o)===-1);return N.forEach(a,o=>n.delete(o.clientId)).next(()=>a)})}).catch(()=>[]);if(this.Ra)for(let t of e)this.Ra.removeItem(this.Ca(t.clientId))}}fa(){this.Ea=this.Kn.enqueueAfterDelay("client_metadata_refresh",4e3,()=>this.Aa().then(()=>this.xa()).then(()=>this.fa()))}ba(e){return!!e&&e.ownerId===this.clientId}ga(e){return this.aa?N.resolve(!0):io(e).get(li).next(t=>{if(t!==null&&this.va(t.leaseTimestampMs,uf)&&!this.Fa(t.ownerId)){if(this.ba(t)&&this.networkEnabled)return!0;if(!this.ba(t)){if(!t.allowTabSynchronization)throw new G(x.FAILED_PRECONDITION,cf);return!1}}return!(!this.networkEnabled||!this.inForeground)||bc(e).ni().next(n=>this.Da(n,uf).find(s=>{if(this.clientId!==s.clientId){let i=!this.networkEnabled&&s.networkEnabled,a=!this.inForeground&&s.inForeground,o=this.networkEnabled===s.networkEnabled;if(i||a&&o)return!0}return!1})===void 0)}).next(t=>(this.isPrimary!==t&&U(dr,`Client ${t?"is":"is not"} eligible for a primary lease.`),t))}async shutdown(){this.Uo=!1,this.Oa(),this.Ea&&(this.Ea.cancel(),this.Ea=null),this.Ma(),this.Na(),await this.Ia.runTransaction("shutdown","readwrite",[fu,Yi],e=>{let t=new Jo(e,Bt.Lr);return this.ya(t).next(()=>this.Sa(t))}),this.Ia.close(),this.Ba()}Da(e,t){return e.filter(n=>this.va(n.updateTimeMs,t)&&!this.Fa(n.clientId))}La(){return this.runTransaction("getActiveClients","readonly",e=>bc(e).ni().next(t=>this.Da(t,of).map(n=>n.clientId)))}get started(){return this.Uo}getGlobalsCache(){return this.ko}getMutationQueue(e,t){return vl.ns(e,this.serializer,t,this.referenceDelegate)}getTargetCache(){return this.Qo}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(e){return new Lp(e,this.serializer.es.databaseId)}getDocumentOverlayCache(e){return Sl.ns(this.serializer,e)}getBundleCache(){return this.Ko}runTransaction(e,t,n){U(dr,"Starting transaction:",e);let s=t==="readonly"?"readonly":"readwrite",i=function(c){return c===18?_S:c===17?YD:c===16?ES:c===15?$g:c===14?$D:c===13?QD:c===12?mS:c===11?WD:void Y(60245)}(this.ua),a;return this.Ia.runTransaction(e,s,i,o=>(a=new Jo(o,this.$o?this.$o.next():Bt.Lr),t==="readwrite-primary"?this.pa(a).next(c=>!!c||this.ga(a)).next(c=>{if(!c)throw xe(`Failed to obtain primary lease for action '${e}'.`),this.isPrimary=!1,this.Kn.enqueueRetryable(()=>this.Ta(!1)),new G(x.FAILED_PRECONDITION,dD);return n(a)}).next(c=>this.wa(a).next(()=>c)):this.$a(a).next(()=>n(a)))).then(o=>(a.raiseOnCommittedEvent(),o))}$a(e){return io(e).get(li).next(t=>{if(t!==null&&this.va(t.leaseTimestampMs,uf)&&!this.Fa(t.ownerId)&&!this.ba(t)&&!(this.aa||this.allowTabSynchronization&&t.allowTabSynchronization))throw new G(x.FAILED_PRECONDITION,cf)})}wa(e){let t={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return io(e).put(li,t)}static En(){return qi.En()}ya(e){let t=io(e);return t.get(li).next(n=>this.ba(n)?(U(dr,"Releasing primary lease."),t.delete(li)):N.resolve())}va(e,t){let n=Date.now();return!(e<n-t)&&(!(e>n)||(xe(`Detected an update time that is in the future: ${e} > ${n}`),!1))}Va(){this.document!==null&&typeof this.document.addEventListener=="function"&&(this.la=()=>{this.Kn.enqueueAndForget(()=>(this.inForeground=this.document.visibilityState==="visible",this.Aa()))},this.document.addEventListener("visibilitychange",this.la),this.inForeground=this.document.visibilityState==="visible")}Ma(){this.la&&(this.document.removeEventListener("visibilitychange",this.la),this.la=null)}da(){typeof this.window?.addEventListener=="function"&&(this.ca=()=>{this.Oa();let e=/(?:Version|Mobile)\/1[456]/;WB()&&(navigator.appVersion.match(e)||navigator.userAgent.match(e))&&this.Kn.enterRestrictedMode(!0),this.Kn.enqueueAndForget(()=>this.shutdown())},this.window.addEventListener("pagehide",this.ca))}Na(){this.ca&&(this.window.removeEventListener("pagehide",this.ca),this.ca=null)}Fa(e){try{let t=this.Ra?.getItem(this.Ca(e))!==null;return U(dr,`Client '${e}' ${t?"is":"is not"} zombied in LocalStorage`),t}catch(t){return xe(dr,"Failed to get zombied client id.",t),!1}}Oa(){if(this.Ra)try{this.Ra.setItem(this.Ca(this.clientId),String(Date.now()))}catch(e){xe("Failed to set zombie client id.",e)}}Ba(){if(this.Ra)try{this.Ra.removeItem(this.Ca(this.clientId))}catch{}}Ca(e){return`firestore_zombie_${this.persistenceKey}_${e}`}};function io(r){return We(r,fu)}function bc(r){return We(r,Yi)}function uI(r,e){let t=r.projectId;return r.isDefaultDatabase||(t+="."+r.database),"firestore/"+e+"/"+t+"/"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zp=class r{constructor(e,t,n,s){this.targetId=e,this.fromCache=t,this.Ua=n,this.ka=s}static Qa(e,t){let n=ue(),s=ue();for(let i of t.docChanges)switch(i.type){case 0:n=n.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new r(e,t.fromCache,n,s)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bS(r,e){return z.comparator(r.key,e.key)}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var eg=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ll=class{constructor(){this.qa=!1,this.Ka=!1,this.Wa=100,this.Ga=function(){return WB()?8:pD(qe())>0?6:4}()}initialize(e,t){this.ja=e,this.indexManager=t,this.qa=!0}getDocumentsMatchingQuery(e,t,n,s){let i={result:null};return this.za(e,t).next(a=>{i.result=a}).next(()=>{if(!i.result)return this.Ha(e,t,s,n).next(a=>{i.result=a})}).next(()=>{if(i.result)return;let a=new eg;return this.Ja(e,t,a).next(o=>{if(i.result=o,this.Ka)return this.Ya(e,t,a,o.size)})}).next(()=>i.result)}Ya(e,t,n,s){return Pe(t)?N.resolve():n.documentReadCount<this.Wa?(gi()<=fe.DEBUG&&U("QueryEngine","SDK will not create cache indexes for query:",lo(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Wa,"documents"),N.resolve()):(gi()<=fe.DEBUG&&U("QueryEngine","Query:",lo(t),"scans",n.documentReadCount,"local documents and returns",s,"documents as results."),n.documentReadCount>this.Ga*s?(gi()<=fe.DEBUG&&U("QueryEngine","The SDK decides to create cache indexes for query:",lo(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Ft(t))):N.resolve())}za(e,t){if(Pe(t))return N.resolve(null);let n=t;if(my(n))return N.resolve(null);let s=Ft(n);return this.indexManager.getIndexType(e,s).next(i=>i===0?null:(n.limit!==null&&i===1&&(n=bo(n,null,"F"),s=Ft(n)),this.indexManager.getDocumentsMatchingTarget(e,s).next(a=>{let o=ue(...a);return this.ja.getDocuments(e,o).next(c=>this.indexManager.getMinOffset(e,s).next(l=>{let B=this.Za(n,c);return this.Xa(n,B,o,l.readTime)?this.za(e,bo(n,null,"F")):this.eu(e,B,n,l)}))})))}Ha(e,t,n,s){return(Pe(t)?function(a){for(let o of a.stages){if(o instanceof En||o instanceof Cl)return!1;if(o instanceof Gs){if(o.condition instanceof hl&&o.condition._expr.name==="exists"&&o.condition._expr.params[0]instanceof Qn&&o.condition._expr.params[0].fieldName===un)continue;return!1}}return!0}(t):my(t))||s.isEqual(te.min())?N.resolve(null):this.ja.getDocuments(e,n).next(i=>{let a=this.Za(t,i);return this.Xa(t,a,n,s)?N.resolve(null):(gi()<=fe.DEBUG&&U("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),Py(t)),this.eu(e,a,t,jw(s,Fi)).next(o=>o))})}Za(e,t){let n,s;return Pe(e)?(n=new Ee(bS),s=i=>hB(e,i)):(n=new Ee(Og(e)),s=i=>eB(e,i)),t.forEach((i,a)=>{s(a)&&(n=n.add(a))}),n}Xa(e,t,n,s){if(Pe(e))return function(o){return o.stages.some(c=>c instanceof En||c instanceof Cl)}(e);if(e.limit===null)return!1;if(n.size!==t.size)return!0;let i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Ja(e,t,n){return gi()<=fe.DEBUG&&U("QueryEngine","Using full collection scan to execute query:",Py(t)),this.ja.getDocumentsMatchingQuery(e,t,Kt.min(),n)}eu(e,t,n,s){return this.ja.getDocumentsMatchingQuery(e,n,s).next(i=>(t.forEach(a=>{i=i.insert(a.key,a)}),i))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xg="LocalStore",vS=3e8,tg=class{constructor(e,t,n,s){this.persistence=e,this.tu=t,this.serializer=s,this.nu=new be(ae),this.ru=new Xt(i=>uB(i),Jg),this.iu=new Map,this.su=e.getRemoteDocumentCache(),this.Qo=e.getTargetCache(),this.Ko=e.getBundleCache(),this._u(n)}_u(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Ol(this.su,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.su.setIndexManager(this.indexManager),this.tu.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.nu))}};function cI(r,e,t,n){return new tg(r,e,t,n)}async function lI(r,e){let t=X(r);return await t.persistence.runTransaction("Handle user change","readonly",n=>{let s;return t.mutationQueue.getAllMutationBatches(n).next(i=>(s=i,t._u(e),t.mutationQueue.getAllMutationBatches(n))).next(i=>{let a=[],o=[],c=ue();for(let l of s){a.push(l.batchId);for(let B of l.mutations)c=c.add(B.key)}for(let l of i){o.push(l.batchId);for(let B of l.mutations)c=c.add(B.key)}return t.localDocuments.getDocuments(n,c).next(l=>({ou:l,removedBatchIds:a,addedBatchIds:o}))})})}function SS(r,e){let t=X(r);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",n=>{let s=e.batch.keys(),i=t.su.newChangeBuffer({trackRemovals:!0});return function(o,c,l,B){let f=l.batch,g=f.keys(),_=N.resolve();return g.forEach(p=>{_=_.next(()=>B.getEntry(c,p)).next(A=>{let R=l.docVersions.get(p);q(R!==null,48541),A.version.compareTo(R)<0&&(f.applyToRemoteDocument(A,l),A.isValidDocument()&&(A.setReadTime(l.commitVersion),B.addEntry(A)))})}),_.next(()=>o.mutationQueue.removeMutationBatch(c,f))}(t,n,e,i).next(()=>i.apply(n)).next(()=>t.mutationQueue.performConsistencyCheck(n)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(n,s,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(n,function(o){let c=ue();for(let l=0;l<o.mutationResults.length;++l)o.mutationResults[l].transformResults.length>0&&(c=c.add(o.batch.mutations[l].key));return c}(e))).next(()=>t.localDocuments.getDocuments(n,s))})}function BI(r){let e=X(r);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.Qo.getLastRemoteSnapshotVersion(t))}function RS(r,e){let t=X(r),n=e.snapshotVersion,s=t.nu;return t.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{let a=t.su.newChangeBuffer({trackRemovals:!0});s=t.nu;let o=[];e.targetChanges.forEach((B,f)=>{let g=s.get(f);if(!g)return;o.push(t.Qo.removeMatchingKeys(i,B.removedDocuments,f).next(()=>t.Qo.addMatchingKeys(i,B.addedDocuments,f)));let _=g.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(f)!==null?_=_.withResumeToken(ye.EMPTY_BYTE_STRING,te.min()).withLastLimboFreeSnapshotVersion(te.min()):B.resumeToken.approximateByteSize()>0&&(_=_.withResumeToken(B.resumeToken,n)),s=s.insert(f,_),function(A,R,H){return A.resumeToken.approximateByteSize()===0||R.snapshotVersion.toMicroseconds()-A.snapshotVersion.toMicroseconds()>=vS?!0:H.addedDocuments.size+H.modifiedDocuments.size+H.removedDocuments.size>0}(g,_,B)&&o.push(t.Qo.updateTargetData(i,_))});let c=Ke(),l=ue();if(e.documentUpdates.forEach(B=>{e.resolvedLimboDocuments.has(B)&&o.push(t.persistence.referenceDelegate.updateLimboDocument(i,B))}),o.push(PS(i,a,e.documentUpdates).next(B=>{c=B.au,l=B.uu})),!n.isEqual(te.min())){let B=t.Qo.getLastRemoteSnapshotVersion(i).next(f=>t.Qo.setTargetsMetadata(i,i.currentSequenceNumber,n));o.push(B)}return N.waitFor(o).next(()=>a.apply(i)).next(()=>t.localDocuments.getLocalViewOfDocuments(i,c,l)).next(()=>c)}).then(i=>(t.nu=s,i))}function PS(r,e,t){let n=ue(),s=ue();return t.forEach(i=>n=n.add(i)),e.getEntries(r,n).next(i=>{let a=Ke();return t.forEach((o,c)=>{let l=i.get(o);c.isFoundDocument()!==l.isFoundDocument()&&(s=s.add(o)),c.isNoDocument()&&c.version.isEqual(te.min())?(e.removeEntry(o,c.readTime),a=a.insert(o,c)):!l.isValidDocument()||c.version.compareTo(l.version)>0||c.version.compareTo(l.version)===0&&l.hasPendingWrites?(e.addEntry(c),a=a.insert(o,c)):U(Xg,"Ignoring outdated watch update for ",o,". Current version:",l.version," Watch version:",c.version)}),{au:a,uu:s}})}function NS(r,e){let t=X(r);return t.persistence.runTransaction("Get next mutation batch","readonly",n=>(e===void 0&&(e=Es),t.mutationQueue.getNextMutationBatchAfterBatchId(n,e)))}function kl(r,e){let t=X(r);return t.persistence.runTransaction("Allocate target","readwrite",n=>{let s;return t.Qo.getTargetData(n,e).next(i=>i?(s=i,N.resolve(s)):t.Qo.allocateTargetId(n).next(a=>(s=new Hs(e,a,"TargetPurposeListen",n.currentSequenceNumber),t.Qo.addTargetData(n,s).next(()=>s))))}).then(n=>{let s=t.nu.get(n.targetId);return(s===null||n.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(t.nu=t.nu.insert(n.targetId,n),t.ru.set(e,n.targetId)),n})}async function Xi(r,e,t){let n=X(r),s=n.nu.get(e),i=t?"readwrite":"readwrite-primary";try{t||await n.persistence.runTransaction("Release target",i,a=>n.persistence.referenceDelegate.removeTarget(a,s))}catch(a){if(!Vr(a))throw a;U(Xg,`Failed to update sequence numbers for target ${e}: ${a}`)}n.nu=n.nu.remove(e),n.ru.delete(s.target)}function ng(r,e,t){let n=X(r),s=te.min(),i=ue();return n.persistence.runTransaction("Execute query","readwrite",a=>function(c,l,B){let f=X(c),g=f.ru.get(B);return g!==void 0?N.resolve(f.nu.get(g)):f.Qo.getTargetData(l,B)}(n,a,Pe(e)?e:Ft(e)).next(o=>{if(o)return s=o.lastLimboFreeSnapshotVersion,n.Qo.getMatchingKeysForTargetId(a,o.targetId).next(c=>{i=c})}).next(()=>n.tu.getDocumentsMatchingQuery(a,e,t?s:te.min(),t?i:ue())).next(o=>(fI(n,o),{documents:o,cu:i})))}function hI(r,e){let t=X(r),n=X(t.Qo),s=t.nu.get(e);return s?Promise.resolve(s.target??null):t.persistence.runTransaction("Get target data","readonly",i=>n.Nt(i,e).next(a=>a?.target??null))}function rg(r,e){let t=X(r),n=t.iu.get(e)||te.min();return t.persistence.runTransaction("Get new document changes","readonly",s=>t.su.getAllFromCollectionGroup(s,e,jw(n,Fi),Number.MAX_SAFE_INTEGER)).then(s=>(fI(t,s),s))}function fI(r,e){e.forEach((t,n)=>{let s=n.key.getCollectionGroup(),i=r.iu.get(s)||te.min();n.readTime.compareTo(i)>0&&r.iu.set(s,n.readTime)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sg=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.Iu=0,this.Ru=null,this.Au=!0}Vu(){this.Iu===0&&(this.du("Unknown"),this.Ru=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.Ru=null,this.fu("Backend didn't respond within 10 seconds."),this.du("Offline"),Promise.resolve())))}mu(e){this.state==="Online"?this.du("Unknown"):(this.Iu++,this.Iu>=1&&(this.pu(),this.fu(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.du("Offline")))}set(e){this.pu(),this.Iu=0,e==="Online"&&(this.Au=!1),this.du(e)}du(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}fu(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.Au?(xe(t),this.Au=!1):U("OnlineStateTracker",t)}pu(){this.Ru!==null&&(this.Ru.cancel(),this.Ru=null)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yn="RemoteStore",ig=class{constructor(e,t,n,s,i){this.localStore=e,this.datastore=t,this.asyncQueue=n,this.remoteSyncer={},this.gu=[],this.yu=new Map,this.wu=new Map,this.bu=new Map,this.Su=new Sr(1e3),this.xu=new Sr(1001),this.vu=new Set,this.Du=[],this.Cu=i,this.Cu.nn(a=>{n.enqueueAndForget(async()=>{Js(this)&&(U(yn,"Restarting streams for network reachability change."),await async function(c){let l=X(c);l.vu.add(4),await sa(l),l.Fu.set("Unknown"),l.vu.delete(4),await du(l)}(this))})}),this.Fu=new sg(n,s)}};async function du(r){if(Js(r))for(let e of r.Du)await e(!0)}async function sa(r){for(let e of r.Du)await e(!1)}function ag(r,e){return r.wu.get(e)||void 0}function fB(r,e){let t=X(r),n=ag(t,e.targetId);if(n!==void 0&&t.yu.has(n))return;let s=function(o,c){let l=ag(o,c);l!==void 0&&o.bu.delete(l);let B=function(g,_){return _%2!=0?g.xu.next():g.Su.next()}(o,c);return o.wu.set(c,B),o.bu.set(B,c),B}(t,e.targetId);U(yn,"remoteStoreListen mapping SDK target ID to remote",e.targetId,s);let i=new Hs(e.target,s,e.purpose,e.sequenceNumber,e.snapshotVersion,e.lastLimboFreeSnapshotVersion,e.resumeToken);t.yu.set(s,i),tC(t)?eC(t):aa(t).cr()&&Zg(t,i)}function Zi(r,e){let t=X(r),n=aa(t),s=ag(t,e);U(yn,"remoteStoreUnlisten removing mapping of SDK target ID to remote",e,s),t.yu.delete(s),t.wu.delete(e),t.bu.delete(s),n.cr()&&dI(t,s),t.yu.size===0&&(n.cr()?n.hr():Js(t)&&t.Fu.set("Unknown"))}function Zg(r,e){if(r.Ou.st(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(te.min())>0){let t=r.bu.get(e.targetId);if(t===void 0)return void U(yn,"SDK target ID not found for remote ID: "+e.targetId);let n=r.remoteSyncer.getRemoteKeysForTarget(t).size;e=e.withExpectedCount(n)}aa(r).wr(e)}function dI(r,e){r.Ou.st(e),aa(r).br(e)}function eC(r){r.Ou=new Pf({getRemoteKeysForTarget:e=>{let t=r.bu.get(e);return t!==void 0?r.remoteSyncer.getRemoteKeysForTarget(t):ue()},Nt:e=>r.yu.get(e)||null,vt:()=>r.datastore.serializer.databaseId}),aa(r).start(),r.Fu.Vu()}function tC(r){return Js(r)&&!aa(r).ur()&&r.yu.size>0}function Js(r){return X(r).vu.size===0}function pI(r){r.Ou=void 0}async function OS(r){r.Fu.set("Online")}async function xS(r){r.yu.forEach((e,t)=>{Zg(r,e)})}async function FS(r,e){pI(r),tC(r)?(r.Fu.mu(e),eC(r)):r.Fu.set("Unknown")}async function LS(r,e,t){if(r.Fu.set("Online"),e instanceof Wc&&e.state===2&&e.cause)try{await async function(s,i){let a=i.cause;for(let o of i.targetIds){if(s.yu.has(o)){let c=s.bu.get(o);c!==void 0&&(await s.remoteSyncer.rejectListen(c,a),s.wu.delete(c),s.bu.delete(o)),s.yu.delete(o)}s.Ou.removeTarget(o)}}(r,e)}catch(n){U(yn,"Failed to remove targets %s: %s ",e.targetIds.join(","),n),await Vl(r,n)}else if(e instanceof Di?r.Ou.It(e):e instanceof zc?r.Ou.yt(e):r.Ou.Vt(e),!t.isEqual(te.min()))try{let n=await BI(r.localStore);t.compareTo(n)>=0&&await function(i,a){let o=i.Ou.Ct(a);o.targetChanges.forEach((l,B)=>{if(l.resumeToken.approximateByteSize()>0){let f=i.yu.get(B);f&&i.yu.set(B,f.withResumeToken(l.resumeToken,a))}}),o.targetMismatches.forEach((l,B)=>{let f=i.yu.get(l);if(!f)return;i.yu.set(l,f.withResumeToken(ye.EMPTY_BYTE_STRING,f.snapshotVersion)),dI(i,l);let g=new Hs(f.target,l,B,f.sequenceNumber);Zg(i,g)});let c=function(B,f){let g=new Map;f.targetChanges.forEach((p,A)=>{let R=B.bu.get(A);R!==void 0&&g.set(R,p)});let _=new be(ae);return f.targetMismatches.forEach((p,A)=>{let R=B.bu.get(p);R!==void 0&&(_=_.insert(R,A))}),new ki(f.snapshotVersion,g,_,f.documentUpdates,f.augmentedDocumentUpdates,f.resolvedLimboDocuments)}(i,o);return i.remoteSyncer.applyRemoteEvent(c)}(r,t)}catch(n){U(yn,"Failed to raise snapshot:",n),await Vl(r,n)}}async function Vl(r,e,t){if(!Vr(e))throw e;r.vu.add(1),await sa(r),r.Fu.set("Offline"),t||(t=()=>BI(r.localStore)),r.asyncQueue.enqueueRetryable(async()=>{U(yn,"Retrying IndexedDB access"),await t(),r.vu.delete(1),await du(r)})}function gI(r,e){return e().catch(t=>Vl(r,t,e))}async function ia(r){let e=X(r),t=Rr(e),n=e.gu.length>0?e.gu[e.gu.length-1].batchId:Es;for(;kS(e);)try{let s=await NS(e.localStore,n);if(s===null){e.gu.length===0&&t.hr();break}n=s.batchId,VS(e,s)}catch(s){await Vl(e,s)}CI(e)&&mI(e)}function kS(r){return Js(r)&&r.gu.length<10}function VS(r,e){r.gu.push(e);let t=Rr(r);t.cr()&&t.Sr&&t.vr(e.mutations)}function CI(r){return Js(r)&&!Rr(r).ur()&&r.gu.length>0}function mI(r){Rr(r).start()}async function MS(r){Rr(r).Fr()}async function GS(r){let e=Rr(r);for(let t of r.gu)e.vr(t.mutations)}async function US(r,e,t){let n=r.gu.shift(),s=wp.from(n,e,t);await gI(r,()=>r.remoteSyncer.applySuccessfulWrite(s)),await ia(r)}async function HS(r,e){e&&Rr(r).Sr&&await async function(n,s){if(function(a){return $w(a)&&a!==x.ABORTED}(s.code)){let i=n.gu.shift();Rr(n).Er(),await gI(n,()=>n.remoteSyncer.rejectFailedWrite(i.batchId,s)),await ia(n)}}(r,e),CI(r)&&mI(r)}async function Xy(r,e){let t=X(r);t.asyncQueue.verifyOperationInProgress(),U(yn,"RemoteStore received new credentials");let n=Js(t);t.vu.add(3),await sa(t),n&&t.Fu.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.vu.delete(3),await du(t)}async function og(r,e){let t=X(r);e?(t.vu.delete(2),await du(t)):e||(t.vu.add(2),await sa(t),t.Fu.set("Unknown"))}function aa(r){return r.Mu||(r.Mu=function(t,n,s){let i=X(t);return i.Mr(),new Kf(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(r.datastore,r.asyncQueue,{gn:OS.bind(null,r),wn:xS.bind(null,r),Sn:FS.bind(null,r),yr:LS.bind(null,r)}),r.Du.push(async e=>{e?(r.Mu.Er(),tC(r)?eC(r):r.Fu.set("Unknown")):(await r.Mu.stop(),pI(r))})),r.Mu}function Rr(r){return r.Nu||(r.Nu=function(t,n,s){let i=X(t);return i.Mr(),new Jf(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(r.datastore,r.asyncQueue,{gn:()=>Promise.resolve(),wn:MS.bind(null,r),Sn:HS.bind(null,r),Dr:GS.bind(null,r),Cr:US.bind(null,r)}),r.Du.push(async e=>{e?(r.Nu.Er(),await ia(r)):(await r.Nu.stop(),r.gu.length>0&&(U(yn,`Stopping write stream with ${r.gu.length} pending writes`),r.gu=[]))})),r.Nu}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yo=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Bu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Bu(this.observer.error,e):xe("Uncaught Error in snapshot listener:",e.toString()))}Lu(){this.muted=!0}Bu(e,t){setTimeout(()=>{this.muted||e(t)},0)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ug=class r{constructor(e,t,n,s,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=n,this.op=s,this.removalCallback=i,this.deferred=new At,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(a=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,n,s,i){let a=Date.now()+n,o=new r(e,t,a,s,i);return o.start(n),o}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new G(x.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function nC(r,e){if(xe("AsyncQueue",`${e}: ${r}`),Vr(r))return new G(x.UNAVAILABLE,`${e}: ${r}`);throw r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var go="IndexBackfiller",cg=class{constructor(e,t){this.asyncQueue=e,this.Hu=t,this.task=null}start(){this.Ju(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return this.task!==null}Ju(e){U(go,`Scheduled in ${e}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",e,async()=>{this.task=null;try{let t=await this.Hu.Yu();U(go,`Documents written: ${t}`)}catch(t){Vr(t)?U(go,"Ignoring IndexedDB error during index backfill: ",t):await kr(t)}await this.Ju(6e4)})}},lg=class{constructor(e,t){this.localStore=e,this.persistence=t}async Yu(e=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",t=>this.Zu(t,e))}Zu(e,t){let n=new Set,s=t,i=!0;return N.doWhile(()=>i===!0&&s>0,()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next(a=>{if(a!==null&&!n.has(a))return U(go,`Processing collection: ${a}`),this.Xu(e,a,s).next(o=>{s-=o,n.add(a)});i=!1})).next(()=>t-s)}Xu(e,t,n){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e,t).next(s=>this.localStore.localDocuments.getNextDocuments(e,t,s,n).next(i=>{let a=i.changes;return this.localStore.indexManager.updateIndexEntries(e,a).next(()=>this.ec(s,i)).next(o=>(U(go,`Updating offset: ${o}`),this.localStore.indexManager.updateCollectionGroup(e,t,o))).next(()=>a.size)}))}ec(e,t){let n=e;return t.changes.forEach((s,i)=>{let a=Kw(i);Rg(a,n)>0&&(n=a)}),new Kt(n.readTime,n.documentKey,Math.max(t.batchId,e.largestBatchId))}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var EI="firestore_clients";function Zy(r,e){return`${EI}_${r}_${e}`}var _I="firestore_mutations";function ew(r,e,t){let n=`${_I}_${r}_${t}`;return e.isAuthenticated()&&(n+=`_${e.uid}`),n}var yI="firestore_targets";function lf(r,e){return`${yI}_${r}_${e}`}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var on="SharedClientState",Ml=class r{constructor(e,t,n,s){this.user=e,this.batchId=t,this.state=n,this.error=s}static tc(e,t,n){let s=JSON.parse(n),i,a=typeof s=="object"&&["pending","acknowledged","rejected"].indexOf(s.state)!==-1&&(s.error===void 0||typeof s.error=="object");return a&&s.error&&(a=typeof s.error.message=="string"&&typeof s.error.code=="string",a&&(i=new G(s.error.code,s.error.message))),a?new r(e,t,s.state,i):(xe(on,`Failed to parse mutation state for ID '${t}': ${n}`),null)}nc(){let e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}},Co=class r{constructor(e,t,n){this.targetId=e,this.state=t,this.error=n}static tc(e,t){let n=JSON.parse(t),s,i=typeof n=="object"&&["not-current","current","rejected"].indexOf(n.state)!==-1&&(n.error===void 0||typeof n.error=="object");return i&&n.error&&(i=typeof n.error.message=="string"&&typeof n.error.code=="string",i&&(s=new G(n.error.code,n.error.message))),i?new r(e,n.state,s):(xe(on,`Failed to parse target state for ID '${e}': ${t}`),null)}nc(){let e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}},Gl=class r{constructor(e,t){this.clientId=e,this.activeTargetIds=t}static tc(e,t){let n=JSON.parse(t),s=typeof n=="object"&&n.activeTargetIds instanceof Array,i=xg();for(let a=0;s&&a<n.activeTargetIds.length;++a)s=Ew(n.activeTargetIds[a]),i=i.add(n.activeTargetIds[a]);return s?new r(e,i):(xe(on,`Failed to parse client data for instance '${e}': ${t}`),null)}},Bg=class r{constructor(e,t){this.clientId=e,this.onlineState=t}static tc(e){let t=JSON.parse(e);return typeof t=="object"&&["Unknown","Online","Offline"].indexOf(t.onlineState)!==-1&&typeof t.clientId=="string"?new r(t.clientId,t.onlineState):(xe(on,`Failed to parse online state: ${e}`),null)}},Xo=class{constructor(){this.activeTargetIds=xg()}rc(e){this.activeTargetIds=this.activeTargetIds.add(e)}sc(e){this.activeTargetIds=this.activeTargetIds.delete(e)}nc(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}},mo=class{constructor(e,t,n,s,i){this.window=e,this.Kn=t,this.persistenceKey=n,this._c=s,this.syncEngine=null,this.onlineStateHandler=null,this.sequenceNumberHandler=null,this.oc=this.ac.bind(this),this.uc=new be(ae),this.started=!1,this.cc=[];let a=n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");this.storage=this.window.localStorage,this.currentUser=i,this.lc=Zy(this.persistenceKey,this._c),this.Ec=function(c){return`firestore_sequence_number_${c}`}(this.persistenceKey),this.uc=this.uc.insert(this._c,new Xo),this.hc=new RegExp(`^${EI}_${a}_([^_]*)$`),this.Tc=new RegExp(`^${_I}_${a}_(\\d+)(?:_(.*))?$`),this.Pc=new RegExp(`^${yI}_${a}_(\\d+)$`),this.Ic=function(c){return`firestore_online_state_${c}`}(this.persistenceKey),this.Rc=function(c){return`firestore_bundle_loaded_v2_${c}`}(this.persistenceKey),this.window.addEventListener("storage",this.oc)}static En(e){return!(!e||!e.localStorage)}async start(){let e=await this.syncEngine.La();for(let n of e){if(n===this._c)continue;let s=this.getItem(Zy(this.persistenceKey,n));if(s){let i=Gl.tc(n,s);i&&(this.uc=this.uc.insert(i.clientId,i))}}this.Ac();let t=this.storage.getItem(this.Ic);if(t){let n=this.Vc(t);n&&this.dc(n)}for(let n of this.cc)this.ac(n);this.cc=[],this.window.addEventListener("pagehide",()=>this.shutdown()),this.started=!0}writeSequenceNumber(e){this.setItem(this.Ec,JSON.stringify(e))}getAllActiveQueryTargets(){return this.fc(this.uc)}isActiveQueryTarget(e){let t=!1;return this.uc.forEach((n,s)=>{s.activeTargetIds.has(e)&&(t=!0)}),t}addPendingMutation(e){this.mc(e,"pending")}updateMutationState(e,t,n){this.mc(e,t,n),this.gc(e)}addLocalQueryTarget(e,t=!0){let n="not-current";if(this.isActiveQueryTarget(e)){let s=this.storage.getItem(lf(this.persistenceKey,e));if(s){let i=Co.tc(e,s);i&&(n=i.state)}}return t&&this.yc.rc(e),this.Ac(),n}removeLocalQueryTarget(e){this.yc.sc(e),this.Ac()}isLocalQueryTarget(e){return this.yc.activeTargetIds.has(e)}clearQueryState(e){this.removeItem(lf(this.persistenceKey,e))}updateQueryState(e,t,n){this.wc(e,t,n)}handleUserChange(e,t,n){t.forEach(s=>{this.gc(s)}),this.currentUser=e,n.forEach(s=>{this.addPendingMutation(s)})}setOnlineState(e){this.bc(e)}notifyBundleLoaded(e){this.Sc(e)}shutdown(){this.started&&(this.window.removeEventListener("storage",this.oc),this.removeItem(this.lc),this.started=!1)}getItem(e){let t=this.storage.getItem(e);return U(on,"READ",e,t),t}setItem(e,t){U(on,"SET",e,t),this.storage.setItem(e,t)}removeItem(e){U(on,"REMOVE",e),this.storage.removeItem(e)}ac(e){let t=e;if(t.storageArea===this.storage){if(U(on,"EVENT",t.key,t.newValue),t.key===this.lc)return void xe("Received WebStorage notification for local change. Another client might have garbage-collected our state");this.Kn.enqueueRetryable(async()=>{if(this.started){if(t.key!==null){if(this.hc.test(t.key)){if(t.newValue==null){let n=this.xc(t.key);return this.vc(n,null)}{let n=this.Dc(t.key,t.newValue);if(n)return this.vc(n.clientId,n)}}else if(this.Tc.test(t.key)){if(t.newValue!==null){let n=this.Cc(t.key,t.newValue);if(n)return this.Fc(n)}}else if(this.Pc.test(t.key)){if(t.newValue!==null){let n=this.Oc(t.key,t.newValue);if(n)return this.Mc(n)}}else if(t.key===this.Ic){if(t.newValue!==null){let n=this.Vc(t.newValue);if(n)return this.dc(n)}}else if(t.key===this.Ec){let n=function(i){let a=Bt.Lr;if(i!=null)try{let o=JSON.parse(i);q(typeof o=="number",30636,{Nc:i}),a=o}catch(o){xe(on,"Failed to read sequence number from WebStorage",o)}return a}(t.newValue);n!==Bt.Lr&&this.sequenceNumberHandler(n)}else if(t.key===this.Rc){let n=this.Bc(t.newValue);await Promise.all(n.map(s=>this.syncEngine.Lc(s)))}}}else this.cc.push(t)})}}get yc(){return this.uc.get(this._c)}Ac(){this.setItem(this.lc,this.yc.nc())}mc(e,t,n){let s=new Ml(this.currentUser,e,t,n),i=ew(this.persistenceKey,this.currentUser,e);this.setItem(i,s.nc())}gc(e){let t=ew(this.persistenceKey,this.currentUser,e);this.removeItem(t)}bc(e){let t={clientId:this._c,onlineState:e};this.storage.setItem(this.Ic,JSON.stringify(t))}wc(e,t,n){let s=lf(this.persistenceKey,e),i=new Co(e,t,n);this.setItem(s,i.nc())}Sc(e){let t=JSON.stringify(Array.from(e));this.setItem(this.Rc,t)}xc(e){let t=this.hc.exec(e);return t?t[1]:null}Dc(e,t){let n=this.xc(e);return Gl.tc(n,t)}Cc(e,t){let n=this.Tc.exec(e),s=Number(n[1]),i=n[2]!==void 0?n[2]:null;return Ml.tc(new Me(i),s,t)}Oc(e,t){let n=this.Pc.exec(e),s=Number(n[1]);return Co.tc(s,t)}Vc(e){return Bg.tc(e)}Bc(e){return JSON.parse(e)}async Fc(e){if(e.user.uid===this.currentUser.uid)return this.syncEngine.$c(e.batchId,e.state,e.error);U(on,`Ignoring mutation for non-active user ${e.user.uid}`)}Mc(e){return this.syncEngine.Uc(e.targetId,e.state,e.error)}vc(e,t){let n=t?this.uc.insert(e,t):this.uc.remove(e),s=this.fc(this.uc),i=this.fc(n),a=[],o=[];return i.forEach(c=>{s.has(c)||a.push(c)}),s.forEach(c=>{i.has(c)||o.push(c)}),this.syncEngine.kc(a,o).then(()=>{this.uc=n})}dc(e){this.uc.get(e.clientId)&&this.onlineStateHandler(e.onlineState)}fc(e){let t=xg();return e.forEach((n,s)=>{t=t.unionWith(s.activeTargetIds)}),t}},Ul=class{constructor(){this.Qc=new Xo,this.qc={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,n){}addLocalQueryTarget(e,t=!0){return t&&this.Qc.rc(e),this.qc[e]||"not-current"}updateQueryState(e,t,n){this.qc[e]=t}removeLocalQueryTarget(e){this.Qc.sc(e)}isLocalQueryTarget(e){return this.Qc.activeTargetIds.has(e)}clearQueryState(e){delete this.qc[e]}getAllActiveQueryTargets(){return this.Qc.activeTargetIds}isActiveQueryTarget(e){return this.Qc.activeTargetIds.has(e)}start(){return this.Qc=new Xo,Promise.resolve()}handleUserChange(e,t,n){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wI(){return typeof window<"u"?window:null}function Lc(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zo=class r{static emptySet(e){return new r(e.comparator)}constructor(e){this.comparator=e?(t,n)=>e(t,n)||z.comparator(t.key,n.key):(t,n)=>z.comparator(t.key,n.key),this.keyedMap=ls(),this.sortedSet=new be(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,n)=>(e(t),!1))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof r)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),n=e.sortedSet.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=n.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){let e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let n=new r;return n.comparator=this.comparator,n.keyedMap=e,n.sortedSet=t,n}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hl=class{constructor(){this.Kc=new be(z.comparator)}track(e){let t=e.doc.key,n=this.Kc.get(t);n?e.type!==0&&n.type===3?this.Kc=this.Kc.insert(t,e):e.type===3&&n.type!==1?this.Kc=this.Kc.insert(t,{type:n.type,doc:e.doc}):e.type===2&&n.type===2?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):e.type===2&&n.type===0?this.Kc=this.Kc.insert(t,{type:0,doc:e.doc}):e.type===1&&n.type===0?this.Kc=this.Kc.remove(t):e.type===1&&n.type===2?this.Kc=this.Kc.insert(t,{type:1,doc:n.doc}):e.type===0&&n.type===1?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):Y(63341,{Bt:e,Wc:n}):this.Kc=this.Kc.insert(t,e)}Gc(){let e=[];return this.Kc.inorderTraversal((t,n)=>{e.push(n)}),e}},ea=class r{constructor(e,t,n,s,i,a,o,c,l){this.query=e,this.docs=t,this.oldDocs=n,this.docChanges=s,this.mutatedKeys=i,this.fromCache=a,this.syncStateChanged=o,this.excludesMetadataChanges=c,this.hasCachedResults=l}static fromInitialDocuments(e,t,n,s,i){let a=[];return t.forEach(o=>{a.push({type:0,doc:o})}),new r(e,t,Zo.emptySet(t),a,n,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&oB(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,n=e.docChanges;if(t.length!==n.length)return!1;for(let s=0;s<t.length;s++)if(t[s].type!==n[s].type||!t[s].doc.isEqual(n[s].doc))return!1;return!0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hg=class{constructor(){this.jc=void 0,this.zc=[]}Hc(){return this.zc.some(e=>e.Jc())}},fg=class{constructor(){this.queries=tw(),this.onlineState="Unknown",this.Yc=new Set}terminate(){(function(t,n){let s=X(t),i=s.queries;s.queries=tw(),i.forEach((a,o)=>{for(let c of o.zc)c.onError(n)})})(this,new G(x.ABORTED,"Firestore shutting down"))}};function tw(){return new Xt(r=>UD(r),oB)}async function rC(r,e){let t=X(r),n=3,s=e.query,i=t.queries.get(s);i?!i.Hc()&&e.Jc()&&(n=2):(i=new hg,n=e.Jc()?0:1);try{switch(n){case 0:i.jc=await t.onListen(s,!0);break;case 1:i.jc=await t.onListen(s,!1);break;case 2:await t.onFirstRemoteStoreListen(s)}}catch(a){let o=nC(a,`Initialization of query '${Pe(e.query)?kn(e.query):lo(e.query)}' failed`);return void e.onError(o)}t.queries.set(s,i),i.zc.push(e),e.Zc(t.onlineState),i.jc&&e.Xc(i.jc)&&iC(t)}async function sC(r,e){let t=X(r),n=e.query,s=3,i=t.queries.get(n);if(i){let a=i.zc.indexOf(e);a>=0&&(i.zc.splice(a,1),i.zc.length===0?s=e.Jc()?0:1:!i.Hc()&&e.Jc()&&(s=2))}switch(s){case 0:return t.queries.delete(n),t.onUnlisten(n,!0);case 1:return t.queries.delete(n),t.onUnlisten(n,!1);case 2:return t.onLastRemoteStoreUnlisten(n);default:return}}function qS(r,e){let t=X(r),n=!1;for(let s of e){let i=s.query,a=t.queries.get(i);if(a){for(let o of a.zc)o.Xc(s)&&(n=!0);a.jc=s}}n&&iC(t)}function jS(r,e,t){let n=X(r),s=n.queries.get(e);if(s)for(let i of s.zc)i.onError(t);n.queries.delete(e)}function iC(r){r.Yc.forEach(e=>{e.next()})}var dg;(function(r){r.Default="default",r.Cache="cache"})(dg||(dg={}));var eu=class{constructor(e,t,n){this.query=e,this.el=t,this.tl=!1,this.nl=null,this.onlineState="Unknown",this.options=n||{}}Xc(e){if(!this.options.includeMetadataChanges){let n=[];for(let s of e.docChanges)s.type!==3&&n.push(s);e=new ea(e.query,e.docs,e.oldDocs,n,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.tl?this.rl(e)&&(this.el.next(e),t=!0):this.il(e,this.onlineState)&&(this.sl(e),t=!0),this.nl=e,t}onError(e){this.el.error(e)}Zc(e){this.onlineState=e;let t=!1;return this.nl&&!this.tl&&this.il(this.nl,e)&&(this.sl(this.nl),t=!0),t}il(e,t){if(!e.fromCache||!this.Jc())return!0;let n=t!=="Offline";return(!this.options.waitForSyncWhenOnline||!n)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}rl(e){if(e.docChanges.length>0)return!0;let t=this.nl&&this.nl.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}sl(e){e=ea.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.tl=!0,this.el.next(e)}Jc(){return this.options.source!==dg.Cache}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ql=class{constructor(e){this.key=e}},jl=class{constructor(e){this.key=e}},pg=class{constructor(e,t){this.query=e,this.Tl=t,this.Pl=null,this.hasCachedResults=!1,this.current=!1,this.Il=ue(),this.mutatedKeys=ue(),this.Rl=Pe(e)?Mp(e):Og(e),this.Al=new Zo(this.Rl)}get Vl(){return this.Tl}dl(e,t){let n=t?t.fl:new Hl,s=t?t.Al:this.Al,i=t?t.mutatedKeys:this.mutatedKeys,a=s,o=!1,[c,l]=this.ml(this.query,s);e.inorderTraversal((f,g)=>{let _=s.get(f),p=aI(this.query,g)?g:null,A=!!_&&this.mutatedKeys.has(_.key),R=!!p&&(p.hasLocalMutations||this.mutatedKeys.has(p.key)&&p.hasCommittedMutations),H=!1;_&&p?_.data.isEqual(p.data)?A!==R&&(n.track({type:3,doc:p}),H=!0):this.pl(_,p)||(n.track({type:2,doc:p}),H=!0,(c&&this.Rl(p,c)>0||l&&this.Rl(p,l)<0)&&(o=!0)):!_&&p?(n.track({type:0,doc:p}),H=!0):_&&!p&&(n.track({type:1,doc:_}),H=!0,(c||l)&&(o=!0)),H&&(p?(a=a.add(p),i=R?i.add(f):i.delete(f)):(a=a.delete(f),i=i.delete(f)))});let B=this.gl(this.query);if(B)if(Pe(this.query)){let f=[];a.forEach(p=>f.push(p));let g=iI(this.query,f),_=new Zo(Mp(this.query));for(let p of g)_=_.add(p);a.forEach(p=>{_.has(p.key)||(i=i.delete(p.key),n.track({type:1,doc:p}))}),a=_}else{let f=this.yl(this.query);for(;a.size>B;){let g=f==="F"?a.last():a.first();a=a.delete(g.key),i=i.delete(g.key),n.track({type:1,doc:g})}}return{Al:a,fl:n,Xa:o,mutatedKeys:i}}gl(e){return Pe(e)?af(e)?.limit:e.limit||void 0}yl(e){if(Pe(e)){let t=af(e);return t&&t.limit<0?"L":"F"}return e.limitType}ml(e,t){if(Pe(e)){let n=af(e)?.limit;return[t.size===n?t.last():null,null]}return[e.limitType==="F"&&t.size===this.gl(this.query)?t.last():null,e.limitType==="L"&&t.size===this.gl(this.query)?t.first():null]}pl(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,n,s){let i=this.Al;this.Al=e.Al,this.mutatedKeys=e.mutatedKeys;let a=e.fl.Gc();a.sort((B,f)=>function(_,p){let A=R=>{switch(R){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return Y(20277,{Bt:R})}};return A(_)-A(p)}(B.type,f.type)||this.Rl(B.doc,f.doc)),this.wl(n),s=s??!1;let o=t&&!s?this.bl():[],c=this.Il.size===0&&this.current&&!s?1:0,l=c!==this.Pl;return this.Pl=c,a.length!==0||l?{snapshot:new ea(this.query,e.Al,i,a,e.mutatedKeys,c===0,l,!1,!!n&&n.resumeToken.approximateByteSize()>0),Sl:o}:{Sl:o}}Zc(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Al:this.Al,fl:new Hl,mutatedKeys:this.mutatedKeys,Xa:!1},!1)):{Sl:[]}}xl(e){return!this.Tl.has(e)&&!!this.Al.has(e)&&!this.Al.get(e).hasLocalMutations}wl(e){e&&(e.addedDocuments.forEach(t=>this.Tl=this.Tl.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Tl=this.Tl.delete(t)),this.current=e.current)}bl(){if(!this.current)return[];let e=this.Il;this.Il=ue(),this.Al.forEach(n=>{this.xl(n.key)&&(this.Il=this.Il.add(n.key))});let t=[];return e.forEach(n=>{this.Il.has(n)||t.push(new jl(n))}),this.Il.forEach(n=>{e.has(n)||t.push(new ql(n))}),t}vl(e){this.Tl=e.cu,this.Il=ue();let t=this.dl(e.documents);return this.applyChanges(t,!0)}Dl(){return ea.fromInitialDocuments(this.query,this.Al,this.mutatedKeys,this.Pl===0,this.hasCachedResults)}},oa="SyncEngine",gg=class{constructor(e,t,n){this.query=e,this.targetId=t,this.view=n}},Cg=class{constructor(e){this.key=e,this.Cl=!1}},mg=class{constructor(e,t,n,s,i,a){this.localStore=e,this.remoteStore=t,this.eventManager=n,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=a,this.Fl={},this.Ol=new Xt(o=>UD(o),oB),this.Ml=new Map,this.Nl=new Set,this.Bl=new be(z.comparator),this.Ll=new Map,this.$l=new Qo,this.Ul={},this.kl=new Map,this.Ql=Sr.j_(),this.onlineState="Unknown",this.ql=void 0}get isPrimaryClient(){return this.ql===!0}};async function KS(r,e,t=!0){let n=dB(r),s,i=n.Ol.get(e);return i?(n.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.Dl()):s=await DI(n,e,t,!0),s}async function JS(r,e){let t=dB(r);await DI(t,e,!0,!1)}async function DI(r,e,t,n){let s=await kl(r.localStore,Pe(e)?e:Ft(e)),i=s.targetId,a=r.sharedClientState.addLocalQueryTarget(i,t),o;return n&&(o=await aC(r,e,i,a==="current",s.resumeToken)),r.isPrimaryClient&&t&&fB(r.remoteStore,s),o}async function aC(r,e,t,n,s){r.Kl=(f,g,_)=>async function(A,R,H,W){let j=R.view.dl(H);j.Xa&&(j=await ng(A.localStore,R.query,!1).then(({documents:T})=>R.view.dl(T,j)));let ne=W&&W.targetChanges.get(R.targetId),Be=W&&W.targetMismatches.get(R.targetId)!=null,oe=R.view.applyChanges(j,A.isPrimaryClient,ne,Be);return Eg(A,R.targetId,oe.Sl),oe.snapshot}(r,f,g,_);let i=await ng(r.localStore,e,!0),a=new pg(e,i.cu),o=a.dl(i.documents),c=vo.createSynthesizedTargetChangeForCurrentChange(t,n&&r.onlineState!=="Offline",s),l=a.applyChanges(o,r.isPrimaryClient,c);Eg(r,t,l.Sl);let B=new gg(e,t,a);return r.Ol.set(e,B),r.Ml.has(t)?r.Ml.get(t).push(e):r.Ml.set(t,[e]),l.snapshot}async function zS(r,e,t){let n=X(r),s=n.Ol.get(e),i=n.Ml.get(s.targetId);if(i.length>1)return n.Ml.set(s.targetId,i.filter(a=>!oB(a,e))),void n.Ol.delete(e);n.isPrimaryClient?(n.sharedClientState.removeLocalQueryTarget(s.targetId),n.sharedClientState.isActiveQueryTarget(s.targetId)||await Xi(n.localStore,s.targetId,!1).then(()=>{n.sharedClientState.clearQueryState(s.targetId),t&&Zi(n.remoteStore,s.targetId),ta(n,s.targetId)}).catch(kr)):(ta(n,s.targetId),await Xi(n.localStore,s.targetId,!0))}async function WS(r,e){let t=X(r),n=t.Ol.get(e),s=t.Ml.get(n.targetId);t.isPrimaryClient&&s.length===1&&(t.sharedClientState.removeLocalQueryTarget(n.targetId),Zi(t.remoteStore,n.targetId))}async function QS(r,e,t){let n=lC(r);try{let s=await function(a,o){let c=X(a),l=Te.now(),B=o.reduce((_,p)=>_.add(p.key),ue()),f,g;return c.persistence.runTransaction("Locally write mutations","readwrite",_=>{let p=Ke(),A=ue();return c.su.getEntries(_,B).next(R=>{p=R,p.forEach((H,W)=>{W.isValidDocument()||(A=A.add(H))})}).next(()=>c.localDocuments.getOverlayedDocuments(_,p)).next(R=>{f=R;let H=[];for(let W of o){let j=tv(W,f.get(W.key).overlayedDocument);j!=null&&H.push(new $t(W.key,j,Nw(j.value.mapValue),Re.exists(!0)))}return c.mutationQueue.addMutationBatch(_,l,H,o)}).next(R=>{g=R;let H=R.applyToLocalDocumentSet(f,A);return c.documentOverlayCache.saveOverlays(_,R.batchId,H)})}).then(()=>({batchId:g.batchId,changes:Zw(f)}))}(n.localStore,e);n.sharedClientState.addPendingMutation(s.batchId),function(a,o,c){let l=a.Ul[a.currentUser.toKey()];l||(l=new be(ae)),l=l.insert(o,c),a.Ul[a.currentUser.toKey()]=l}(n,s.batchId,t),await Mr(n,s.changes),await ia(n.remoteStore)}catch(s){let i=nC(s,"Failed to persist write");t.reject(i)}}async function II(r,e){let t=X(r);try{let n=await RS(t.localStore,e);e.targetChanges.forEach((s,i)=>{let a=t.Ll.get(i);a&&(q(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?a.Cl=!0:s.modifiedDocuments.size>0?q(a.Cl,14607):s.removedDocuments.size>0&&(q(a.Cl,42227),a.Cl=!1))}),await Mr(t,n,e)}catch(n){await kr(n)}}function nw(r,e,t){let n=X(r);if(n.isPrimaryClient&&t===0||!n.isPrimaryClient&&t===1){let s=[];n.Ol.forEach((i,a)=>{let o=a.view.Zc(e);o.snapshot&&s.push(o.snapshot)}),function(a,o){let c=X(a);c.onlineState=o;let l=!1;c.queries.forEach((B,f)=>{for(let g of f.zc)g.Zc(o)&&(l=!0)}),l&&iC(c)}(n.eventManager,e),s.length&&n.Fl.yr(s),n.onlineState=e,n.isPrimaryClient&&n.sharedClientState.setOnlineState(e)}}async function $S(r,e,t){let n=X(r);n.sharedClientState.updateQueryState(e,"rejected",t);let s=n.Ll.get(e),i=s&&s.key;if(i){let a=new be(z.comparator);a=a.insert(i,Je.newNoDocument(i,te.min()));let o=ue().add(i),c=new ki(te.min(),new Map,new be(ae),a,Ke(),o);await II(n,c),n.Bl=n.Bl.remove(i),n.Ll.delete(e),cC(n)}else await Xi(n.localStore,e,!1).then(()=>ta(n,e,t)).catch(kr)}async function YS(r,e){let t=X(r),n=e.batch.batchId;try{let s=await SS(t.localStore,e);uC(t,n,null),oC(t,n),t.sharedClientState.updateMutationState(n,"acknowledged"),await Mr(t,s)}catch(s){await kr(s)}}async function XS(r,e,t){let n=X(r);try{let s=await function(a,o){let c=X(a);return c.persistence.runTransaction("Reject batch","readwrite-primary",l=>{let B;return c.mutationQueue.lookupMutationBatch(l,o).next(f=>(q(f!==null,37113),B=f.keys(),c.mutationQueue.removeMutationBatch(l,f))).next(()=>c.mutationQueue.performConsistencyCheck(l)).next(()=>c.documentOverlayCache.removeOverlaysForBatchId(l,B,o)).next(()=>c.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(l,B)).next(()=>c.localDocuments.getDocuments(l,B))})}(n.localStore,e);uC(n,e,t),oC(n,e),n.sharedClientState.updateMutationState(e,"rejected",t),await Mr(n,s)}catch(s){await kr(s)}}function oC(r,e){(r.kl.get(e)||[]).forEach(t=>{t.resolve()}),r.kl.delete(e)}function uC(r,e,t){let n=X(r),s=n.Ul[n.currentUser.toKey()];if(s){let i=s.get(e);i&&(t?i.reject(t):i.resolve(),s=s.remove(e)),n.Ul[n.currentUser.toKey()]=s}}function ta(r,e,t=null){r.sharedClientState.removeLocalQueryTarget(e);for(let n of r.Ml.get(e))r.Ol.delete(n),t&&r.Fl.Wl(n,t);r.Ml.delete(e),r.isPrimaryClient&&r.$l.mo(e).forEach(n=>{r.$l.containsKey(n)||TI(r,n)})}function TI(r,e){r.Nl.delete(e.path.canonicalString());let t=r.Bl.get(e);t!==null&&(Zi(r.remoteStore,t),r.Bl=r.Bl.remove(e),r.Ll.delete(t),cC(r))}function Eg(r,e,t){for(let n of t)n instanceof ql?(r.$l.addReference(n.key,e),ZS(r,n)):n instanceof jl?(U(oa,"Document no longer in limbo: "+n.key),r.$l.removeReference(n.key,e),r.$l.containsKey(n.key)||TI(r,n.key)):Y(19791,{Gl:n})}function ZS(r,e){let t=e.key,n=t.path.canonicalString();r.Bl.get(t)||r.Nl.has(n)||(U(oa,"New document in limbo: "+t),r.Nl.add(n),cC(r))}function cC(r){for(;r.Nl.size>0&&r.Bl.size<r.maxConcurrentLimboResolutions;){let e=r.Nl.values().next().value;r.Nl.delete(e);let t=new z(he.fromString(e)),n=r.Ql.next();r.Ll.set(n,new Cg(t)),r.Bl=r.Bl.insert(t,n),fB(r.remoteStore,new Hs(Ft(ra(t.path)),n,"TargetPurposeLimboResolution",Bt.Lr))}}async function Mr(r,e,t){let n=X(r),s=[],i=[],a=[];n.Ol.isEmpty()||(n.Ol.forEach((o,c)=>{a.push(n.Kl(c,e,t).then(l=>{if((l||t)&&n.isPrimaryClient){let B=l?!l.fromCache:t?.targetChanges.get(c.targetId)?.current;n.sharedClientState.updateQueryState(c.targetId,B?"current":"not-current")}if(l){s.push(l);let B=Zp.Qa(c.targetId,l);i.push(B)}}))}),await Promise.all(a),n.Fl.yr(s),await async function(c,l){let B=X(c);try{await B.persistence.runTransaction("notifyLocalViewChanges","readwrite",f=>N.forEach(l,g=>N.forEach(g.Ua,_=>B.persistence.referenceDelegate.addReference(f,g.targetId,_)).next(()=>N.forEach(g.ka,_=>B.persistence.referenceDelegate.removeReference(f,g.targetId,_)))))}catch(f){if(!Vr(f))throw f;U(Xg,"Failed to update sequence numbers: "+f)}for(let f of l){let g=f.targetId;if(!f.fromCache){let _=B.nu.get(g),p=_.snapshotVersion,A=_.withLastLimboFreeSnapshotVersion(p);B.nu=B.nu.insert(g,A)}}}(n.localStore,i))}async function eR(r,e){let t=X(r);if(!t.currentUser.isEqual(e)){U(oa,"User change. New user:",e.toKey());let n=await lI(t.localStore,e);t.currentUser=e,function(i,a){i.kl.forEach(o=>{o.forEach(c=>{c.reject(new G(x.CANCELLED,a))})}),i.kl.clear()}(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,n.removedBatchIds,n.addedBatchIds),await Mr(t,n.ou)}}function tR(r,e){let t=X(r),n=t.Ll.get(e);if(n&&n.Cl)return ue().add(n.key);{let s=ue(),i=t.Ml.get(e);if(!i)return s;for(let a of i??[]){let o=t.Ol.get(a);s=s.unionWith(o.view.Vl)}return s}}async function nR(r,e){let t=X(r),n=await ng(t.localStore,e.query,!0),s=e.view.vl(n);return t.isPrimaryClient&&Eg(t,e.targetId,s.Sl),s}async function rR(r,e){let t=X(r);return rg(t.localStore,e).then(n=>Mr(t,n))}async function sR(r,e,t,n){let s=X(r),i=await function(o,c){let l=X(o),B=X(l.mutationQueue);return l.persistence.runTransaction("Lookup mutation documents","readonly",f=>B.rs(f,c).next(g=>g?l.localDocuments.getDocuments(f,g):N.resolve(null)))}(s.localStore,e);i!==null?(t==="pending"?await ia(s.remoteStore):t==="acknowledged"||t==="rejected"?(uC(s,e,n||null),oC(s,e),function(o,c){X(X(o).mutationQueue).cs(c)}(s.localStore,e)):Y(6720,"Unknown batchState",{jl:t}),await Mr(s,i)):U(oa,"Cannot apply mutation batch with id: "+e)}async function iR(r,e){let t=X(r);if(dB(t),lC(t),e===!0&&t.ql!==!0){let n=t.sharedClientState.getAllActiveQueryTargets(),s=await rw(t,n.toArray());t.ql=!0,await og(t.remoteStore,!0);for(let i of s)fB(t.remoteStore,i)}else if(e===!1&&t.ql!==!1){let n=[],s=Promise.resolve();t.Ml.forEach((i,a)=>{t.sharedClientState.isLocalQueryTarget(a)?n.push(a):s=s.then(()=>(ta(t,a),Xi(t.localStore,a,!0))),Zi(t.remoteStore,a)}),await s,await rw(t,n),function(a){let o=X(a);o.Ll.forEach((c,l)=>{Zi(o.remoteStore,l)}),o.$l.po(),o.Ll=new Map,o.Bl=new be(z.comparator)}(t),t.ql=!1,await og(t.remoteStore,!1)}}async function rw(r,e,t){let n=X(r),s=[],i=[];for(let a of e){let o,c=n.Ml.get(a);if(c&&c.length!==0){o=await kl(n.localStore,Pe(c[0])?c[0]:Ft(c[0]));for(let l of c){let B=n.Ol.get(l),f=await nR(n,B);f.snapshot&&i.push(f.snapshot)}}else{let l=await hI(n.localStore,a);o=await kl(n.localStore,l),await aC(n,AI(l),a,!1,o.resumeToken)}s.push(o)}return n.Fl.yr(i),s}function AI(r){return Sn(r)?r:Jw(r.path,r.collectionGroup,r.orderBy,r.filters,r.limit,"F",r.startAt,r.endAt)}function aR(r){return function(t){return X(X(t).persistence).La()}(X(r).localStore)}async function oR(r,e,t,n){let s=X(r);if(s.ql)return void U(oa,"Ignoring unexpected query state notification.");let i=s.Ml.get(e);if(i&&i.length>0)switch(t){case"current":case"not-current":{let a;if(Pe(i[0]))switch(Ln(i[0])){case"collection_group":case"collection":a=await rg(s.localStore,LD(i[0]));break;case"documents":a=await function(l,B){let f=X(l),g=ue(...ml(B).map(_=>z.fromPath(_)));return f.persistence.runTransaction("Get documents for pipeline","readonly",_=>f.su.getEntries(_,g)).then(_=>_)}(s.localStore,i[0]);break;default:kt(""),a=ls()}else a=await rg(s.localStore,function(l){return l.collectionGroup||(l.path.length%2==1?l.path.lastSegment():l.path.get(l.path.length-2))}(i[0]));let o=ki.createSynthesizedRemoteEventForCurrentChange(e,t==="current",ye.EMPTY_BYTE_STRING);await Mr(s,a,o);break}case"rejected":await Xi(s.localStore,e,!0),ta(s,e,n);break;default:Y(64155,t)}}async function uR(r,e,t){let n=dB(r);if(n.ql){for(let s of e){if(n.Ml.has(s)&&n.sharedClientState.isActiveQueryTarget(s)){U(oa,"Adding an already active target "+s);continue}let i=await hI(n.localStore,s),a=await kl(n.localStore,i);await aC(n,AI(i),a.targetId,!1,a.resumeToken),fB(n.remoteStore,a)}for(let s of t)n.Ml.has(s)&&await Xi(n.localStore,s,!1).then(()=>{Zi(n.remoteStore,s),ta(n,s)}).catch(kr)}}function dB(r){let e=X(r);return e.remoteStore.remoteSyncer.applyRemoteEvent=II.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=tR.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=$S.bind(null,e),e.Fl.yr=qS.bind(null,e.eventManager),e.Fl.Wl=jS.bind(null,e.eventManager),e}function lC(r){let e=X(r);return e.remoteStore.remoteSyncer.applySuccessfulWrite=YS.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=XS.bind(null,e),e}var Pr=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=tB(e.databaseInfo.databaseId),this.sharedClientState=this.zl(e),this.persistence=this.Hl(e),await this.persistence.start(),this.localStore=this.Jl(e),this.gcScheduler=this.Yl(e,this.localStore),this.indexBackfillerScheduler=this.Zl(e,this.localStore)}Yl(e,t){return null}Zl(e,t){return null}Jl(e){return cI(this.persistence,new Ll,e.initialUser,this.serializer)}Hl(e){return new $o(xl.Jo,this.serializer)}zl(e){return new Ul}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};Pr.provider={build:()=>new Pr};var Kl=class extends Pr{constructor(e){super(),this.cacheSizeBytes=e}Yl(e,t){q(this.persistence.referenceDelegate instanceof Fl,46915);let n=this.persistence.referenceDelegate.garbageCollector;return new ol(n,e.asyncQueue,t)}Hl(e){let t=this.cacheSizeBytes!==void 0?Tt.withCacheSize(this.cacheSizeBytes):Tt.DEFAULT;return new $o(n=>Fl.Jo(n,t),this.serializer)}},tu=class extends Pr{constructor(e,t,n){super(),this.Xl=e,this.cacheSizeBytes=t,this.forceOwnership=n,this.kind="persistent",this.synchronizeTabs=!1}async initialize(e){await super.initialize(e),await this.Xl.initialize(this,e),await lC(this.Xl.syncEngine),await ia(this.Xl.remoteStore),await this.persistence.ma(()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve()))}Jl(e){return cI(this.persistence,new Ll,e.initialUser,this.serializer)}Yl(e,t){let n=this.persistence.referenceDelegate.garbageCollector;return new ol(n,e.asyncQueue,t)}Zl(e,t){let n=new lg(t,this.persistence);return new cg(e.asyncQueue,n)}Hl(e){let t=uI(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey),n=this.cacheSizeBytes!==void 0?Tt.withCacheSize(this.cacheSizeBytes):Tt.DEFAULT;return new Xp(this.synchronizeTabs,t,e.clientId,n,e.asyncQueue,wI(),Lc(),this.serializer,this.sharedClientState,!!this.forceOwnership)}zl(e){return new Ul}},Jl=class extends tu{constructor(e,t){super(e,t,!1),this.Xl=e,this.cacheSizeBytes=t,this.synchronizeTabs=!0}async initialize(e){await super.initialize(e);let t=this.Xl.syncEngine;this.sharedClientState instanceof mo&&(this.sharedClientState.syncEngine={$c:sR.bind(null,t),Uc:oR.bind(null,t),kc:uR.bind(null,t),La:aR.bind(null,t),Lc:rR.bind(null,t)},await this.sharedClientState.start()),await this.persistence.ma(async n=>{await iR(this.Xl.syncEngine,n),this.gcScheduler&&(n&&!this.gcScheduler.started?this.gcScheduler.start():n||this.gcScheduler.stop()),this.indexBackfillerScheduler&&(n&&!this.indexBackfillerScheduler.started?this.indexBackfillerScheduler.start():n||this.indexBackfillerScheduler.stop())})}zl(e){let t=wI();if(!mo.En(t))throw new G(x.UNIMPLEMENTED,"IndexedDB persistence is only available on platforms that support LocalStorage.");let n=uI(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey);return new mo(t,e.asyncQueue,n,e.clientId,e.initialUser)}},Nr=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=n=>nw(this.syncEngine,n,1),this.remoteStore.remoteSyncer.handleCredentialChange=eR.bind(null,this.syncEngine),await og(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new fg}()}createDatastore(e){let t=tB(e.databaseInfo.databaseId),n=vv(e.databaseInfo);return Sv(e.authCredentials,e.appCheckCredentials,n,t)}createRemoteStore(e){return function(n,s,i,a,o){return new ig(n,s,i,a,o)}(this.localStore,this.datastore,e.asyncQueue,t=>nw(this.syncEngine,t,0),function(){return nl.En()?new nl:new Uf}())}createSyncEngine(e,t){return function(s,i,a,o,c,l,B){let f=new mg(s,i,a,o,c,l);return B&&(f.ql=!0),f}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){await async function(t){let n=X(t);U(yn,"RemoteStore shutting down."),n.vu.add(5),await sa(n),n.Cu.shutdown(),n.Fu.set("Unknown")}(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}};Nr.provider={build:()=>new Nr};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _g=class{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new G(x.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;let t=await async function(s,i){let a=X(s),o={documents:i.map(f=>Vi(a.serializer,f))},c=await a.fn("BatchGetDocuments",a.serializer.databaseId,he.emptyPath(),o,i.length),l=new Map;c.forEach(f=>{let g=mv(a.serializer,f);l.set(g.key.toString(),g)});let B=[];return i.forEach(f=>{let g=l.get(f.toString());q(!!g,55234,{key:f}),B.push(g)}),B}(this.datastore,e);return t.forEach(n=>this.recordVersion(n)),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(n){this.lastTransactionError=n}this.writtenDocs.add(e.toString())}delete(e){this.write(new zn(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;let e=this.readVersions;this.mutations.forEach(t=>{e.delete(t.key.toString())}),e.forEach((t,n)=>{let s=z.fromPath(n);this.mutations.push(new Ao(s,this.precondition(s)))}),await async function(n,s){let i=X(n),a={writes:s.map(o=>So(i.serializer,o))};await i.Rn("Commit",i.serializer.databaseId,he.emptyPath(),a)}(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw Y(50498,{eE:e.constructor.name});t=te.min()}let n=this.readVersions.get(e.key.toString());if(n){if(!t.isEqual(n))throw new G(x.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){let t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(te.min())?Re.exists(!1):Re.updateTime(t):Re.none()}preconditionForUpdate(e){let t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(te.min()))throw new G(x.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return Re.updateTime(t)}return Re.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yg=class{constructor(e,t,n,s,i){this.asyncQueue=e,this.datastore=t,this.options=n,this.updateFunction=s,this.deferred=i,this.tE=n.maxAttempts,this.ar=new Po(this.asyncQueue,"transaction_retry")}nE(){this.tE-=1,this.rE()}rE(){this.ar.Zn(async()=>{let e=new _g(this.datastore),t=this.iE(e);t&&t.then(n=>{this.asyncQueue.enqueueAndForget(()=>e.commit().then(()=>{this.deferred.resolve(n)}).catch(s=>{this.sE(s)}))}).catch(n=>{this.sE(n)})})}iE(e){try{let t=this.updateFunction(e);return!uu(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}sE(e){this.tE>0&&this._E(e)?(this.tE-=1,this.asyncQueue.enqueueAndForget(()=>(this.rE(),Promise.resolve()))):this.deferred.reject(e)}_E(e){if(e?.name==="FirebaseError"){let t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!$w(t)}return!1}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Or="FirestoreClient",wg=class{constructor(e,t,n,s,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=n,this._databaseInfo=s,this.user=Me.UNAUTHENTICATED,this.clientId=Ii.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(n,async a=>{U(Or,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a}),this.appCheckCredentials.start(n,a=>(U(Or,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this._databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new At;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let n=nC(t,"Failed to shutdown persistence");e.reject(n)}}),e.promise}};async function Bf(r,e){r.asyncQueue.verifyOperationInProgress(),U(Or,"Initializing OfflineComponentProvider");let t=r.configuration;await e.initialize(t);let n=t.initialUser;r.setCredentialChangeListener(async s=>{n.isEqual(s)||(await lI(e.localStore,s),n=s)}),e.persistence.setDatabaseDeletedListener(()=>r.terminate()),r._offlineComponents=e}async function sw(r,e){r.asyncQueue.verifyOperationInProgress();let t=await bI(r);U(Or,"Initializing OnlineComponentProvider"),await e.initialize(t,r.configuration),r.setCredentialChangeListener(n=>Xy(e.remoteStore,n)),r.setAppCheckTokenChangeListener((n,s)=>Xy(e.remoteStore,s)),r._onlineComponents=e}async function bI(r){if(!r._offlineComponents)if(r._uninitializedComponentsProvider){U(Or,"Using user provided OfflineComponentProvider");try{await Bf(r,r._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!function(s){return s.name==="FirebaseError"?s.code===x.FAILED_PRECONDITION||s.code===x.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11}(t))throw t;kt("Error using user provided cache. Falling back to memory cache: "+t),await Bf(r,new Pr)}}else U(Or,"Using default OfflineComponentProvider"),await Bf(r,new Kl(void 0));return r._offlineComponents}async function pB(r){return r._onlineComponents||(r._uninitializedComponentsProvider?(U(Or,"Using user provided OnlineComponentProvider"),await sw(r,r._uninitializedComponentsProvider._online)):(U(Or,"Using default OnlineComponentProvider"),await sw(r,new Nr))),r._onlineComponents}function vI(r){return bI(r).then(e=>e.persistence)}function SI(r){return pB(r).then(e=>e.remoteStore)}function cR(r){return pB(r).then(e=>e.syncEngine)}function RI(r){return pB(r).then(e=>e.datastore)}async function zl(r){let e=await pB(r),t=e.eventManager;return t.onListen=KS.bind(null,e.syncEngine),t.onUnlisten=zS.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=JS.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=WS.bind(null,e.syncEngine),t}function lR(r){return r.asyncQueue.enqueue(async()=>{let e=await vI(r),t=await SI(r);return e.setNetworkEnabled(!0),function(s){let i=X(s);return i.vu.delete(0),du(i)}(t)})}function BR(r){return r.asyncQueue.enqueue(async()=>{let e=await vI(r),t=await SI(r);return e.setNetworkEnabled(!1),async function(s){let i=X(s);i.vu.add(0),await sa(i),i.Fu.set("Offline")}(t)})}function PI(r,e,t,n){let s=new Yo(n),i=new eu(e,s,t);return r.asyncQueue.enqueueAndForget(async()=>rC(await zl(r),i)),()=>{s.Lu(),r.asyncQueue.enqueueAndForget(async()=>sC(await zl(r),i))}}function NI(r,e,t={}){let n=new At;return r.asyncQueue.enqueueAndForget(async()=>function(i,a,o,c,l){let B=new Yo({next:g=>{B.Lu(),a.enqueueAndForget(()=>sC(i,f));let _=g.docs.has(o);!_&&g.fromCache?l.reject(new G(x.UNAVAILABLE,"Failed to get document because the client is offline.")):_&&g.fromCache&&c&&c.source==="server"?l.reject(new G(x.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):l.resolve(g)},error:g=>l.reject(g)}),f=new eu(ra(o.path),B,{includeMetadataChanges:!0,waitForSyncWhenOnline:!0});return rC(i,f)}(await zl(r),r.asyncQueue,e,t,n)),n.promise}function OI(r,e,t={}){let n=new At;return r.asyncQueue.enqueueAndForget(async()=>function(i,a,o,c,l){let B=new Yo({next:g=>{B.Lu(),a.enqueueAndForget(()=>sC(i,f)),g.fromCache&&c.source==="server"?l.reject(new G(x.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):l.resolve(g)},error:g=>l.reject(g)}),f=new eu(o instanceof fd?Wv(o):o,B,{includeMetadataChanges:!0,waitForSyncWhenOnline:!0});return rC(i,f)}(await zl(r),r.asyncQueue,e,t,n)),n.promise}function xI(r,e,t){let n=new At;return r.asyncQueue.enqueueAndForget(async()=>{try{let s=await RI(r);n.resolve(async function(a,o,c){let l=X(a),{request:B,Ut:f,parent:g}=yv(l.serializer,sv(o),c);l.connection.hn||delete B.parent;let _=(await l.fn("RunAggregationQuery",l.serializer.databaseId,g,B,1)).filter(A=>!!A.result);q(_.length===1,64727);let p=_[0].result?.aggregateFields;return Object.keys(p).reduce((A,R)=>(A[f[R]]=p[R],A),{})}(s,e,t))}catch(s){n.reject(s)}}),n.promise}function FI(r,e){let t=new At;return r.asyncQueue.enqueueAndForget(async()=>QS(await cR(r),e,t)),t.promise}function LI(r,e,t){let n=new At;return r.asyncQueue.enqueueAndForget(async()=>{let s=await RI(r);new yg(r.asyncQueue,s,t,e,n).nE()}),n.promise}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ua=class{constructor(e,t,n,s,i){this._firestore=e,this._userDataWriter=t,this._key=n,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new Ne(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new hR(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}_fieldsProto(){return this._document?.data.clone().value.mapValue.fields??void 0}get(e){if(this._document){let t=this._document.data.field(Cn("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},hR=class extends ua{data(){return super.data()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nu=class{convertValue(e,t="none"){switch(Ue(e)){case 0:return null;case 2:return e.booleanValue;case 3:if("mapValue"in e){if(_r(e))return this.convertToInt32Value(e.mapValue);if(jt(e))return this.convertToDecimal128Value(e.mapValue)}return Ae(e.integerValue||e.doubleValue);case 4:return this.convertTimestamp(e.timestampValue);case 6:return this.convertServerTimestamp(e,t);case 7:return e.stringValue;case 8:return"bytesValue"in e?this.convertBytes(Wt(e.bytesValue)):this.convertToBytesWithSubtype(e.mapValue);case 9:return this.convertReference(e.referenceValue);case 11:return this.convertGeoPoint(e.geoPointValue);case 13:return this.convertArray(e.arrayValue,t);case 15:return this.convertObject(e.mapValue,t);case 14:return this.convertVectorValue(e.mapValue);case 12:return this.convertToRegexValue(e.mapValue);case 10:return this.convertToBsonObjectId(e.mapValue);case 5:return this.convertToBsonTimestamp(e.mapValue);case 16:return Fs.instance();case 1:return Ls.instance();default:throw Y(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let n={};return Fr(e,(s,i)=>{n[s]=this.convertValue(i,t)}),n}convertVectorValue(e){let t=e.fields?.[Ss].arrayValue?.values?.map(n=>Ae(n.doubleValue));return new Lt(t)}convertToBsonObjectId(e){let t=e.fields?.[Rs]?.stringValue??"";return new Mi(t)}convertToBytesWithSubtype(e){let t=e.fields?.[Ri],n=t?.bytesValue;if(!n)throw new Error("Received incorrect bytesValue for Bytes with subtype");let s=Wt(n).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for Bytes with subtype");let i=s[0],a=s.slice(1);return new Qt(ye.fromUint8Array(a),i)}convertToBsonTimestamp(e){let t=e.fields?.[Pn],n=Number(t?.mapValue?.fields?.[_o]?.integerValue),s=Number(t?.mapValue?.fields?.[yo]?.integerValue);return new Gi(n,s)}convertToRegexValue(e){let t=e.fields?.[cn]?.mapValue?.fields?.[vi]?.stringValue??"",n=e.fields?.[cn]?.mapValue?.fields?.[Si]?.stringValue??"";return new ji(t,n)}convertToInt32Value(e){let t=Number(e.fields?.[Lr]?.integerValue);return new Hi(t)}convertToDecimal128Value(e){let t=e.fields?.[Gn]?.stringValue??"";return new Ui(t)}convertGeoPoint(e){return new xn(Ae(e.latitude),Ae(e.longitude))}convertArray(e,t){return(e.values||[]).map(n=>this.convertValue(n,t))}convertServerTimestamp(e,t){switch(t){case"previous":let n=ou(e);return n==null?null:this.convertValue(n,t);case"estimate":return this.convertTimestamp(Ai(e));default:return null}}convertTimestamp(e){let t=Mn(e);return new Te(t.seconds,t.nanos)}convertDocumentKey(e,t){let n=he.fromString(e);q(lD(n),9688,{name:e});let s=new Er(n.get(1),n.get(3)),i=new z(n.popFirst(5));return s.isEqual(t)||xe(`A document reference to ${i} refers to a different database (${s.projectId}/${s.database}), which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gB(r,e,t){let n;return n=r?t&&(t.merge||t.mergeFields)?r.toFirestore(e,t):r.toFirestore(e):e,n}var Wl=class extends nu{constructor(e){super(),this.firestore=e}convertBytes(e){return new Qt(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Ne(this.firestore,null,t)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var iw="AsyncQueue",Ql=class{constructor(e=Promise.resolve()){this.oE=[],this.aE=!1,this.uE=[],this.cE=null,this.lE=!1,this.EE=!1,this.hE=[],this.ar=new Po(this,"async_queue_retry"),this.TE=()=>{let n=Lc();n&&U(iw,"Visibility state changed to "+n.visibilityState),this.ar.er()},this.PE=e;let t=Lc();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.TE)}get isShuttingDown(){return this.aE}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.IE(),this.RE(e)}enterRestrictedMode(e){if(!this.aE){this.aE=!0,this.EE=e||!1;let t=Lc();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.TE)}}enqueue(e){if(this.IE(),this.aE)return new Promise(()=>{});let t=new At;return this.RE(()=>this.aE&&this.EE?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.oE.push(e),this.AE()))}async AE(){if(this.oE.length!==0){try{await this.oE[0](),this.oE.shift(),this.ar.reset()}catch(e){if(!Vr(e))throw e;U(iw,"Operation failed with retryable error: "+e)}this.oE.length>0&&this.ar.Zn(()=>this.AE())}}RE(e){let t=this.PE.then(()=>(this.lE=!0,e().catch(n=>{throw this.cE=n,this.lE=!1,xe("INTERNAL UNHANDLED ERROR: ",aw(n)),n}).then(n=>(this.lE=!1,n))));return this.PE=t,t}enqueueAfterDelay(e,t,n){this.IE(),this.hE.indexOf(e)>-1&&(t=0);let s=ug.createAndSchedule(this,e,t,n,i=>this.VE(i));return this.uE.push(s),s}IE(){this.cE&&Y(47125,{dE:aw(this.cE)})}verifyOperationInProgress(){}async fE(){let e;do e=this.PE,await e;while(e!==this.PE)}mE(e){for(let t of this.uE)if(t.timerId===e)return!0;return!1}pE(e){return this.fE().then(()=>{this.uE.sort((t,n)=>t.targetTimeMs-n.targetTimeMs);for(let t of this.uE)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.fE()})}gE(e){this.hE.push(e)}VE(e){let t=this.uE.indexOf(e);this.uE.splice(t,1)}};function aw(r){let e=r.message||"";return r.stack&&(e=r.stack.includes(r.message)?r.stack:r.message+`
`+r.stack),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pt=class extends nB{constructor(e,t,n,s){super(e,t,n,s),this.type="firestore",this._queue=new Ql,this._persistenceKey=s?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new Ql(e),this._firestoreClient=void 0,await e}}};function kI(r,e,t){t||(t=Uc);let n=Vu(r,"firestore");if(n.isInitialized(t)){let s=n.getImmediate({identifier:t}),i=n.getOptions(t);if(wt(i,e))return s;throw new G(x.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new G(x.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<gD)throw new G(x.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return e.host&&rr(e.host)&&ba(e.host),n.initialize({options:e,instanceIdentifier:t})}function wn(r){if(r._terminated)throw new G(x.FAILED_PRECONDITION,"The client has already been terminated.");return r._firestoreClient||fR(r),r._firestoreClient}function fR(r){let e=r._freezeSettings(),t=Pv(r._databaseId,r._app?.options.appId||"",r._persistenceKey,r._app?.options.apiKey,e);r._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(r._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),r._firestoreClient=new wg(r._authCredentials,r._appCheckCredentials,r._queue,t,r._componentsProvider&&function(s){let i=s?._online.build();return{_offline:s?._offline.build(i),_online:i}}(r._componentsProvider))}function VI(r){return lR(wn(r=ze(r,pt)))}function MI(r){return BR(wn(r=ze(r,pt)))}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xr=class extends nu{constructor(e){super(),this.firestore=e}convertBytes(e){return new Qt(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Ne(this.firestore,null,t)}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nn=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},Vn=class r extends ua{constructor(e,t,n,s,i,a){super(e,t,n,s,a),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new As(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let n=this._document.data.field(Cn("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new G(x.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=r._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};Vn._jsonSchemaVersion="firestore/documentSnapshot/1.0",Vn._jsonSchema={type:Fe("string",Vn._jsonSchemaVersion),bundleSource:Fe("string","DocumentSnapshot"),bundleName:Fe("string"),bundle:Fe("string")};var As=class extends Vn{data(e={}){return super.data(e)}},mr=class r{constructor(e,t,n,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new Nn(s.hasPendingWrites,s.fromCache),this.query=n}get docs(){let e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(n=>{e.call(t,new As(this._firestore,this._userDataWriter,n.key,n,new Nn(this._snapshot.mutatedKeys.has(n.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new G(x.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=function(s,i){if(s._snapshot.oldDocs.isEmpty()){let a=0;return s._snapshot.docChanges.map(o=>{Pe(s._snapshot.query)?Mp(s._snapshot.query):Og(s.query._query);let c=new As(s._firestore,s._userDataWriter,o.doc.key,o.doc,new Nn(s._snapshot.mutatedKeys.has(o.doc.key),s._snapshot.fromCache),s.query.converter);return o.doc,{type:"added",doc:c,oldIndex:-1,newIndex:a++}})}{let a=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(o=>i||o.type!==3).map(o=>{let c=new As(s._firestore,s._userDataWriter,o.doc.key,o.doc,new Nn(s._snapshot.mutatedKeys.has(o.doc.key),s._snapshot.fromCache),s.query.converter),l=-1,B=-1;return o.type!==0&&(l=a.indexOf(o.doc.key),a=a.delete(o.doc.key)),o.type!==1&&(a=a.add(o.doc),B=a.indexOf(o.doc.key)),{type:dR(o.type),doc:c,oldIndex:l,newIndex:B}})}}(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new G(x.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=r._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Ii.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],n=[],s=[];return this.docs.forEach(i=>{i._document!==null&&(t.push(i._document),n.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function dR(r){switch(r){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return Y(61501,{type:r})}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */mr._jsonSchemaVersion="firestore/querySnapshot/1.0",mr._jsonSchema={type:Fe("string",mr._jsonSchemaVersion),bundleSource:Fe("string","QuerySnapshot"),bundleName:Fe("string"),bundle:Fe("string")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var BC=class{constructor(e="count",t){this._internalFieldPath=t,this.type="AggregateField",this.aggregateType=e}},hC=class{constructor(e,t,n){this._userDataWriter=t,this._data=n,this.type="AggregateQuerySnapshot",this.query=e}data(){return this._userDataWriter.convertObjectMap(this._data)}_fieldsProto(){return new je({mapValue:{fields:this._data}}).clone().value.mapValue.fields}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function KI(r){if(r.limitType==="L"&&r.explicitOrderBy.length===0)throw new G(x.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var pu=class{},ca=class extends pu{};function pR(r,e,...t){let n=[];e instanceof pu&&n.push(e),n=n.concat(t),function(i){let a=i.filter(c=>c instanceof fC).length,o=i.filter(c=>c instanceof CB).length;if(a>1||a>0&&o>0)throw new G(x.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")}(n);for(let s of n)r=s._apply(r);return r}var CB=class r extends ca{constructor(e,t,n){super(),this._field=e,this._op=t,this._value=n,this.type="where"}static _create(e,t,n){return new r(e,t,n)}_apply(e){let t=this._parse(e);return JI(e._query,t),new Zt(e.firestore,e.converter,Zl(e._query,t))}_parse(e){let t=Ks(e.firestore);return function(i,a,o,c,l,B,f){let g;if(function(A,R){if(typeof A=="number"&&isNaN(A)&&R!=="=="&&R!=="!="&&R!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on NaN.");if(A===null&&R!=="=="&&R!=="!="&&R!=="array-contains")throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on Null.")}(f,B),l.isKeyField()){if(B==="array-contains"||B==="array-contains-any")throw new G(x.INVALID_ARGUMENT,`Invalid Query. You can't perform '${B}' queries on documentId().`);if(B==="in"||B==="not-in"){UI(f,B);let p=[];for(let A of f)p.push(GI(c,i,A));g={arrayValue:{values:p}}}else g=GI(c,i,f)}else B!=="in"&&B!=="not-in"&&B!=="array-contains-any"||UI(f,B),g=Gg(o,a,f,B==="in"||B==="not-in");return de.create(l,B,g)}(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function gR(r,e,t){let n=e,s=Cn("where",r);return CB._create(s,n,t)}var fC=class r extends pu{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new r(e,t)}_parse(e){let t=this._queryConstraints.map(n=>n._parse(e)).filter(n=>n.getFilters().length>0);return t.length===1?t[0]:Ce.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:(function(s,i){let a=s,o=i.getFlattenedFilters();for(let c of o)JI(a,c),a=Zl(a,c)}(e._query,t),new Zt(e.firestore,e.converter,Zl(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};var dC=class r extends ca{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new r(e,t)}_apply(e){let t=function(s,i,a){if(s.startAt!==null)throw new G(x.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(s.endAt!==null)throw new G(x.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new Ir(i,a)}(e._query,this._field,this._direction);return new Zt(e.firestore,e.converter,Ww(e._query,t))}};function CR(r,e="asc"){let t=e,n=Cn("orderBy",r);return dC._create(n,t)}var pC=class r extends ca{constructor(e,t,n){super(),this.type=e,this._limit=t,this._limitType=n}static _create(e,t,n){return new r(e,t,n)}_apply(e){return new Zt(e.firestore,e.converter,bo(e._query,this._limit,this._limitType))}};function mR(r){return fw("limit",r),pC._create("limit",r,"F")}var gC=class r extends ca{constructor(e,t,n){super(),this.type=e,this._docOrFields=t,this._inclusive=n}static _create(e,t,n){return new r(e,t,n)}_apply(e){let t=_R(e,this.type,this._docOrFields,this._inclusive);return new Zt(e.firestore,e.converter,Qw(e._query,t))}};function ER(...r){return gC._create("startAfter",r,!1)}function _R(r,e,t,n){if(t[0]=De(t[0]),t[0]instanceof ua)return function(i,a,o,c,l){if(!c)throw new G(x.NOT_FOUND,`Can't use a DocumentSnapshot that doesn't exist for ${o}().`);let B=[];for(let f of ws(i))if(f.field.isKeyField())B.push(Hn(a,c.key));else{let g=c.data.field(f.field);if(au(g))throw new G(x.INVALID_ARGUMENT,'Invalid query. You are trying to start or end a query using a document for which the field "'+f.field+'" is an uncommitted server timestamp. (Since the value of this field is unknown, you cannot start/end a query with it.)');if(g===null){let _=f.field.canonicalString();throw new G(x.INVALID_ARGUMENT,`Invalid query. You are trying to start or end a query using a document for which the field '${_}' (used as the orderBy) does not exist.`)}B.push(g)}return new Yt(B,l)}(r._query,r.firestore._databaseId,e,t[0]._document,n);{let s=Ks(r.firestore);return function(a,o,c,l,B,f){let g=a.explicitOrderBy;if(B.length>g.length)throw new G(x.INVALID_ARGUMENT,`Too many arguments provided to ${l}(). The number of arguments must be less than or equal to the number of orderBy() clauses`);let _=[];for(let p=0;p<B.length;p++){let A=B[p];if(g[p].field.isKeyField()){if(typeof A!="string")throw new G(x.INVALID_ARGUMENT,`Invalid query. Expected a string for document ID in ${l}(), but got a ${typeof A}`);if(!Xl(a)&&A.indexOf("/")!==-1)throw new G(x.INVALID_ARGUMENT,`Invalid query. When querying a collection and ordering by documentId(), the value passed to ${l}() must be a plain document ID, but '${A}' contains a slash.`);let R=a.path.child(he.fromString(A));if(!z.isDocumentKey(R))throw new G(x.INVALID_ARGUMENT,`Invalid query. When querying a collection group and ordering by documentId(), the value passed to ${l}() must result in a valid document path, but '${R}' is not because it contains an odd number of segments.`);let H=new z(R);_.push(Hn(o,H))}else{let R=Gg(c,l,A);_.push(R)}}return new Yt(_,f)}(r._query,r.firestore._databaseId,s,e,t,n)}}function GI(r,e,t){if(typeof(t=De(t))=="string"){if(t==="")throw new G(x.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Xl(e)&&t.indexOf("/")!==-1)throw new G(x.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let n=e.path.child(he.fromString(t));if(!z.isDocumentKey(n))throw new G(x.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${n}' is not because it has an odd number of segments (${n.length}).`);return Hn(r,new z(n))}if(t instanceof Ne)return Hn(r,t._key);throw new G(x.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${su(t)}.`)}function UI(r,e){if(!Array.isArray(r)||r.length===0)throw new G(x.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function JI(r,e){let t=function(s,i){for(let a of s)for(let o of a.getFlattenedFilters())if(i.indexOf(o.op)>=0)return o.op;return null}(r.filters,function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}}(e.op));if(t!==null)throw t===e.op?new G(x.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new G(x.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}function yR(){return new BC("count")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function HI(r){return function(t,n){if(typeof t!="object"||t===null)return!1;let s=t;for(let i of n)if(i in s&&typeof s[i]=="function")return!0;return!1}(r,["next","error","complete"])}function wR(r){return DR(r,{count:yR()})}function DR(r,e){let t=ze(r.firestore,pt),n=wn(t),s=Ig(e,(i,a)=>new kc(a,i.aggregateType,i._internalFieldPath));return xI(n,r._query,s).then(i=>function(o,c,l){let B=new xr(o);return new hC(c,B,l)}(t,r,i))}var CC=class{constructor(e){let t;this.kind="persistent",e?.tabManager?(e.tabManager._initialize(e),t=e.tabManager):(t=TR(void 0),t._initialize(e)),this._onlineComponentProvider=t._onlineComponentProvider,this._offlineComponentProvider=t._offlineComponentProvider}toJSON(){return{kind:this.kind}}};function IR(r){return new CC(r)}var mC=class{constructor(e){this.forceOwnership=e,this.kind="persistentSingleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=Nr.provider,this._offlineComponentProvider={build:t=>new tu(t,e?.cacheSizeBytes,this.forceOwnership)}}},EC=class{constructor(){this.kind="PersistentMultipleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=Nr.provider,this._offlineComponentProvider={build:t=>new Jl(t,e?.cacheSizeBytes)}}};function TR(r){return new mC(r?.forceOwnership)}function AR(){return new EC}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bR={maxAttempts:5};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _C=class{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=Ks(e)}set(e,t,n){this._verifyNotCommitted();let s=Gr(e,this._firestore),i=gB(s.converter,t,n),a=rB(this._dataReader,"WriteBatch.set",s._key,i,s.converter!==null,n);return this._mutations.push(a.toMutation(s._key,Re.none())),this}update(e,t,n,...s){this._verifyNotCommitted();let i=Gr(e,this._firestore),a;return a=typeof(t=De(t))=="string"||t instanceof dn?iB(this._dataReader,"WriteBatch.update",i._key,t,n,s):sB(this._dataReader,"WriteBatch.update",i._key,t),this._mutations.push(a.toMutation(i._key,Re.exists(!0))),this}delete(e){this._verifyNotCommitted();let t=Gr(e,this._firestore);return this._mutations=this._mutations.concat(new zn(t._key,Re.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new G(x.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}};function Gr(r,e){if((r=De(r)).firestore!==e)throw new G(x.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vR=class{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=Ks(e)}get(e){let t=Gr(e,this._firestore),n=new Wl(this._firestore);return this._transaction.lookup([t._key]).then(s=>{if(!s||s.length!==1)return Y(24041);let i=s[0];if(i.isFoundDocument())return new ua(this._firestore,n,i.key,i,t.converter);if(i.isNoDocument())return new ua(this._firestore,n,t._key,null,t.converter);throw Y(18433,{doc:i})})}set(e,t,n){let s=Gr(e,this._firestore),i=gB(s.converter,t,n),a=rB(this._dataReader,"Transaction.set",s._key,i,s.converter!==null,n);return this._transaction.set(s._key,a),this}update(e,t,n,...s){let i=Gr(e,this._firestore),a;return a=typeof(t=De(t))=="string"||t instanceof dn?iB(this._dataReader,"Transaction.update",i._key,t,n,s):sB(this._dataReader,"Transaction.update",i._key,t),this._transaction.update(i._key,a),this}delete(e){let t=Gr(e,this._firestore);return this._transaction.delete(t._key),this}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yC=class extends vR{constructor(e,t){super(e,t),this._firestore=e}get(e){let t=Gr(e,this._firestore),n=new xr(this._firestore);return super.get(e).then(s=>new Vn(this._firestore,n,t._key,s._document,new Nn(!1,!1),t.converter))}};function SR(r,e,t){r=ze(r,pt);let n={...bR,...t};(function(a){if(a.maxAttempts<1)throw new G(x.INVALID_ARGUMENT,"Max attempts must be at least 1")})(n);let s=wn(r);return LI(s,i=>e(new yC(r,i)),n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function RR(r){r=ze(r,Ne);let e=ze(r.firestore,pt),t=wn(e);return NI(t,r._key).then(n=>zI(e,r,n))}function PR(r){r=ze(r,Zt);let e=ze(r.firestore,pt),t=wn(e),n=new xr(e);return KI(r._query),OI(t,r._query).then(s=>new mr(e,n,r,s))}function NR(r,e,t){r=ze(r,Ne);let n=ze(r.firestore,pt),s=gB(r.converter,e,t),i=Ks(n);return mB(n,[rB(i,"setDoc",r._key,s,r.converter!==null,t).toMutation(r._key,Re.none())])}function OR(r,e,t,...n){r=ze(r,Ne);let s=ze(r.firestore,pt),i=Ks(s),a;return a=typeof(e=De(e))=="string"||e instanceof dn?iB(i,"updateDoc",r._key,e,t,n):sB(i,"updateDoc",r._key,e),mB(s,[a.toMutation(r._key,Re.exists(!0))])}function xR(r){return mB(ze(r.firestore,pt),[new zn(r._key,Re.none())])}function FR(r,...e){r=De(r);let t={includeMetadataChanges:!1,source:"default"},n=0;typeof e[n]!="object"||HI(e[n])||(t=e[n++]);let s={includeMetadataChanges:t.includeMetadataChanges,source:t.source};if(HI(e[n])){let l=e[n];e[n]=l.next?.bind(l),e[n+1]=l.error?.bind(l),e[n+2]=l.complete?.bind(l)}let i,a,o;if(r instanceof Ne)a=ze(r.firestore,pt),o=ra(r._key.path),i={next:l=>{e[n]&&e[n](zI(a,r,l))},error:e[n+1],complete:e[n+2]};else{let l=ze(r,Zt);a=ze(l.firestore,pt),o=l._query;let B=new xr(a);i={next:f=>{e[n]&&e[n](new mr(a,B,l,f))},error:e[n+1],complete:e[n+2]},KI(r._query)}let c=wn(a);return PI(c,o,s,i)}function mB(r,e){let t=wn(r);return FI(t,e)}function zI(r,e,t){let n=t.docs.get(e._key),s=new xr(r);return new Vn(r,s,e._key,n,new Nn(t.hasPendingWrites,t.fromCache),e.converter)}function LR(r){return r=ze(r,pt),wn(r),new _C(r,e=>mB(r,e))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qI="@firebase/firestore",jI="4.21.0";(function(e,t=!0){ow(Zs),ar(new Vt("firestore",(n,{instanceIdentifier:s,options:i})=>{let a=n.getProvider("app").getImmediate(),o=new pt(new Zc(n.getProvider("auth-internal")),new tl(a,n.getProvider("app-check-internal")),mw(a,s),a);return i={useFetchStreams:t,...i},o._setSettings(i),o},"PUBLIC").setMultipleInstances(!0)),Jt(qI,jI,e),Jt(qI,jI,"esm2020")})();export{dn as FieldPath,ND as arrayRemove,PD as arrayUnion,XE as browserLocalPersistence,_D as collection,kE as connectAuthEmulator,ED as connectFirestoreEmulator,JE as createUserWithEmailAndPassword,xR as deleteDoc,SD as deleteField,YE as deleteUser,MI as disableNetwork,yD as doc,Vg as documentId,VI as enableNetwork,wR as getCountFromServer,RR as getDoc,PR as getDocs,OD as increment,r_ as indexedDBLocalPersistence,O0 as initializeApp,LE as initializeAuth,kI as initializeFirestore,mR as limit,QE as onAuthStateChanged,FR as onSnapshot,CR as orderBy,IR as persistentLocalCache,AR as persistentMultipleTabManager,pR as query,SR as runTransaction,WE as sendEmailVerification,KE as sendPasswordResetEmail,RD as serverTimestamp,NR as setDoc,zE as signInWithEmailAndPassword,$E as signOut,ER as startAfter,OR as updateDoc,gR as where,LR as writeBatch};
