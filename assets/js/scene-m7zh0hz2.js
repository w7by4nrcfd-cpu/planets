import{a,t,n,i,l,c}from"./main-v5embrnt.js";var $l="187",kn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},fn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Kl=0,va=1,jl=2;var ls=1,Ql=2,ki=3,Gn=0,Ge=1,tn=2,ai=0,cs=1,Hn=2,ya=3,Sa=4,tc=5;var Gi=100,ec=101,nc=102,ic=103,sc=104,rc=200,ac=201,oc=202,lc=203,cc=204,hc=205,uc=206,dc=207,fc=208,pc=209,mc=210,gc=211,_c=212,xc=213,vc=214,yc=0,Sc=1,Mc=2,Ma=3,bc=4,Ec=5,Tc=6,wc=7,Ac=0,Rc=1,Cc=2,_n=0,ba=1,Ea=2,Ta=3,hs=4,wa=5,Aa=6,Ra=7;var us=301,Hi=302,ur=303,dr=304,Pc=1000,fr=1001,Ic=1002,Wn=1003,Lc=1004;var ds=1005;var sn=1006,pr=1007;var Vn=1008;var pn=1009,Dc=1010,Nc=1011,fs=1012,Ca=1013,Xn=1014,Ln=1015,xn=1016,Pa=1017,Ia=1018,oi=1020,Uc=35902,Fc=35899,Oc=1021,Bc=1022,Dn=1023,Wi=1026,qn=1027,zc=1028,La=1029,li=1030,Da=1031;var Na=1033,mr=33776,gr=33777,_r=33778,xr=33779,Ua=35840,Fa=35841,Oa=35842,Ba=35843,za=36196,ka=37492,Ga=37496,Ha=37488,Wa=37489,vr=37490,Va=37491,Xa=37808,qa=37809,Ya=37810,Za=37811,Ja=37812,$a=37813,Ka=37814,ja=37815,Qa=37816,to=37817,eo=37818,no=37819,io=37820,so=37821,ro=36492,ao=36494,oo=36495,lo=36283,co=36284,yr=36285,ho=36286;var uo=0,kc=1,ci="",hi="srgb",fo="srgb-linear",po="linear",ce="srgb";var Gc=512,Hc=513,Wc=514,mo=515,Vc=516,Xc=517,go=518,_o=519;var xo="300 es",vo=2000;function nu(e){for(let s=e.length-1;s>=0;--s)if(e[s]>=65535)return!0;return!1}function iu(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Oi(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function qc(){let e=Oi("canvas");return e.style.display="block",e}var gl={},Bi=null;function as(...e){let s="THREE."+e.shift();if(Bi)Bi("log",s,...e);else console.log(s,...e)}function Yc(e){let s=e[0];if(typeof s==="string"&&s.startsWith("TSL:")){let r=e[1];if(r&&r.isStackTrace)e[0]+=" "+r.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Bt(...e){e=Yc(e);let s="THREE."+e.shift();if(Bi)Bi("warn",s,...e);else{let r=e[0];if(r&&r.isStackTrace)console.warn(r.getError(s));else console.warn(s,...e)}}function zt(...e){e=Yc(e);let s="THREE."+e.shift();if(Bi)Bi("error",s,...e);else{let r=e[0];if(r&&r.isStackTrace)console.error(r.getError(s));else console.error(s,...e)}}function is(...e){let s=e.join(" ");if(s in gl)return;gl[s]=!0,Bt(...e)}function Zc(e,s,r){return new Promise(function(o,h){function u(){switch(e.clientWaitSync(s,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:h();break;case e.TIMEOUT_EXPIRED:setTimeout(u,r);break;default:o()}}setTimeout(u,r)})}var Jc={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class vn{addEventListener(e,s){if(this._listeners===void 0)this._listeners={};let r=this._listeners;if(r[e]===void 0)r[e]=[];if(r[e].indexOf(s)===-1)r[e].push(s)}hasEventListener(e,s){let r=this._listeners;if(r===void 0)return!1;return r[e]!==void 0&&r[e].indexOf(s)!==-1}removeEventListener(e,s){let r=this._listeners;if(r===void 0)return;let o=r[e];if(o!==void 0){let h=o.indexOf(s);if(h!==-1)o.splice(h,1)}}dispatchEvent(e){let s=this._listeners;if(s===void 0)return;let r=s[e.type];if(r!==void 0){e.target=this;let o=r.slice(0);for(let h=0,u=o.length;h<u;h++)o[h].call(this,e);e.target=null}}}var ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_l=1234567,ss=Math.PI/180,zi=180/Math.PI;function Yn(){let e=Math.random()*4294967295|0,s=Math.random()*4294967295|0,r=Math.random()*4294967295|0,o=Math.random()*4294967295|0;return(ze[e&255]+ze[e>>8&255]+ze[e>>16&255]+ze[e>>24&255]+"-"+ze[s&255]+ze[s>>8&255]+"-"+ze[s>>16&15|64]+ze[s>>24&255]+"-"+ze[r&63|128]+ze[r>>8&255]+"-"+ze[r>>16&255]+ze[r>>24&255]+ze[o&255]+ze[o>>8&255]+ze[o>>16&255]+ze[o>>24&255]).toLowerCase()}function Zt(e,s,r){return Math.max(s,Math.min(r,e))}function yo(e,s){return(e%s+s)%s}function su(e,s,r,o,h){return o+(e-s)*(h-o)/(r-s)}function ru(e,s,r){if(e!==s)return(r-e)/(s-e);else return 0}function rs(e,s,r){return(1-r)*e+r*s}function au(e,s,r,o){return rs(e,s,1-Math.exp(-r*o))}function ou(e,s=1){return s-Math.abs(yo(e,s*2)-s)}function lu(e,s,r){if(e<=s)return 0;if(e>=r)return 1;return e=(e-s)/(r-s),e*e*(3-2*e)}function cu(e,s,r){if(e<=s)return 0;if(e>=r)return 1;return e=(e-s)/(r-s),e*e*e*(e*(e*6-15)+10)}function hu(e,s){return e+Math.floor(Math.random()*(s-e+1))}function uu(e,s){return e+Math.random()*(s-e)}function du(e){return e*(0.5-Math.random())}function fu(e){if(e!==void 0)_l=e;let s=_l+=1831565813;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296}function pu(e){return e*ss}function mu(e){return e*zi}function gu(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function _u(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function So(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function xu(e,s,r,o,h){let{cos:u,sin:d}=Math,f=u(r/2),p=d(r/2),m=u((s+o)/2),v=d((s+o)/2),_=u((s-o)/2),x=d((s-o)/2),M=u((o-s)/2),w=d((o-s)/2);switch(h){case"XYX":e.set(f*v,p*_,p*x,f*m);break;case"YZY":e.set(p*x,f*v,p*_,f*m);break;case"ZXZ":e.set(p*_,p*x,f*v,f*m);break;case"XZX":e.set(f*v,p*w,p*M,f*m);break;case"YXY":e.set(p*M,f*v,p*w,f*m);break;case"ZYZ":e.set(p*w,p*M,f*v,f*m);break;default:Bt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+h)}}function Sr(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mo(e,s){if(s.constructor===Float32Array)return e;let r=Sr(s);if(r===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/r,-1)}function bo(e,s){if(s.constructor===Float32Array)return e;let r=Sr(s);if(r===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*r)}var Eo={DEG2RAD:ss,RAD2DEG:zi,generateUUID:Yn,clamp:Zt,euclideanModulo:yo,mapLinear:su,inverseLerp:ru,lerp:rs,damp:au,pingpong:ou,smoothstep:lu,smootherstep:cu,randInt:hu,randFloat:uu,randFloatSpread:du,seededRandom:fu,degToRad:pu,radToDeg:mu,isPowerOfTwo:gu,ceilPowerOfTwo:_u,floorPowerOfTwo:So,setQuaternionFromProperEuler:xu,normalize:bo,denormalize:Mo};class It{static{this.prototype.isVector2=!0}constructor(e=0,s=0){this.x=e,this.y=s}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,s){return this.x=e,this.y=s,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,s){switch(e){case 0:this.x=s;break;case 1:this.y=s;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,s){return this.x=e.x+s.x,this.y=e.y+s.y,this}addScaledVector(e,s){return this.x+=e.x*s,this.y+=e.y*s,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,s){return this.x=e.x-s.x,this.y=e.y-s.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let s=this.x,r=this.y,o=e.elements;return this.x=o[0]*s+o[3]*r+o[6],this.y=o[1]*s+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,s){return this.x=Zt(this.x,e.x,s.x),this.y=Zt(this.y,e.y,s.y),this}clampScalar(e,s){return this.x=Zt(this.x,e,s),this.y=Zt(this.y,e,s),this}clampLength(e,s){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Zt(r,e,s))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let s=Math.sqrt(this.lengthSq()*e.lengthSq());if(s===0)return Math.PI/2;let r=this.dot(e)/s;return Math.acos(Zt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let s=this.x-e.x,r=this.y-e.y;return s*s+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,s){return this.x+=(e.x-this.x)*s,this.y+=(e.y-this.y)*s,this}lerpVectors(e,s,r){return this.x=e.x+(s.x-e.x)*r,this.y=e.y+(s.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,s=0){return this.x=e[s],this.y=e[s+1],this}toArray(e=[],s=0){return e[s]=this.x,e[s+1]=this.y,e}fromBufferAttribute(e,s){return this.x=e.getX(s),this.y=e.getY(s),this}rotateAround(e,s){let r=Math.cos(s),o=Math.sin(s),h=this.x-e.x,u=this.y-e.y;return this.x=h*r-u*o+e.x,this.y=h*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class rn{constructor(e=0,s=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=s,this._z=r,this._w=o}static slerpFlat(e,s,r,o,h,u,d){let f=r[o+0],p=r[o+1],m=r[o+2],v=r[o+3],_=h[u+0],x=h[u+1],M=h[u+2],w=h[u+3];if(v!==w||f!==_||p!==x||m!==M){let R=f*_+p*x+m*M+v*w;if(R<0)_=-_,x=-x,M=-M,w=-w,R=-R;let y=1-d;if(R<0.9995){let S=Math.acos(R),P=Math.sin(S);y=Math.sin(y*S)/P,d=Math.sin(d*S)/P,f=f*y+_*d,p=p*y+x*d,m=m*y+M*d,v=v*y+w*d}else{f=f*y+_*d,p=p*y+x*d,m=m*y+M*d,v=v*y+w*d;let S=1/Math.sqrt(f*f+p*p+m*m+v*v);f*=S,p*=S,m*=S,v*=S}}e[s]=f,e[s+1]=p,e[s+2]=m,e[s+3]=v}static multiplyQuaternionsFlat(e,s,r,o,h,u){let d=r[o],f=r[o+1],p=r[o+2],m=r[o+3],v=h[u],_=h[u+1],x=h[u+2],M=h[u+3];return e[s]=d*M+m*v+f*x-p*_,e[s+1]=f*M+m*_+p*v-d*x,e[s+2]=p*M+m*x+d*_-f*v,e[s+3]=m*M-d*v-f*_-p*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,s,r,o){return this._x=e,this._y=s,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,s=!0){let{_x:r,_y:o,_z:h,_order:u}=e,{cos:d,sin:f}=Math,p=d(r/2),m=d(o/2),v=d(h/2),_=f(r/2),x=f(o/2),M=f(h/2);switch(u){case"XYZ":this._x=_*m*v+p*x*M,this._y=p*x*v-_*m*M,this._z=p*m*M+_*x*v,this._w=p*m*v-_*x*M;break;case"YXZ":this._x=_*m*v+p*x*M,this._y=p*x*v-_*m*M,this._z=p*m*M-_*x*v,this._w=p*m*v+_*x*M;break;case"ZXY":this._x=_*m*v-p*x*M,this._y=p*x*v+_*m*M,this._z=p*m*M+_*x*v,this._w=p*m*v-_*x*M;break;case"ZYX":this._x=_*m*v-p*x*M,this._y=p*x*v+_*m*M,this._z=p*m*M-_*x*v,this._w=p*m*v+_*x*M;break;case"YZX":this._x=_*m*v+p*x*M,this._y=p*x*v+_*m*M,this._z=p*m*M-_*x*v,this._w=p*m*v-_*x*M;break;case"XZY":this._x=_*m*v-p*x*M,this._y=p*x*v-_*m*M,this._z=p*m*M+_*x*v,this._w=p*m*v+_*x*M;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+u)}if(s===!0)this._onChangeCallback();return this}setFromAxisAngle(e,s){let r=s/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){let s=e.elements,r=s[0],o=s[4],h=s[8],u=s[1],d=s[5],f=s[9],p=s[2],m=s[6],v=s[10],_=r+d+v;if(_>0){let x=0.5/Math.sqrt(_+1);this._w=0.25/x,this._x=(m-f)*x,this._y=(h-p)*x,this._z=(u-o)*x}else if(r>d&&r>v){let x=2*Math.sqrt(1+r-d-v);this._w=(m-f)/x,this._x=0.25*x,this._y=(o+u)/x,this._z=(h+p)/x}else if(d>v){let x=2*Math.sqrt(1+d-r-v);this._w=(h-p)/x,this._x=(o+u)/x,this._y=0.25*x,this._z=(f+m)/x}else{let x=2*Math.sqrt(1+v-r-d);this._w=(u-o)/x,this._x=(h+p)/x,this._y=(f+m)/x,this._z=0.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,s){let r=e.dot(s)+1;if(r<0.00000001)if(r=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=r;else this._x=0,this._y=-e.z,this._z=e.y,this._w=r;else this._x=e.y*s.z-e.z*s.y,this._y=e.z*s.x-e.x*s.z,this._z=e.x*s.y-e.y*s.x,this._w=r;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Zt(this.dot(e),-1,1)))}rotateTowards(e,s){let r=this.angleTo(e);if(r===0)return this;let o=Math.min(1,s/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,s){let{_x:r,_y:o,_z:h,_w:u}=e,{_x:d,_y:f,_z:p,_w:m}=s;return this._x=r*m+u*d+o*p-h*f,this._y=o*m+u*f+h*d-r*p,this._z=h*m+u*p+r*f-o*d,this._w=u*m-r*d-o*f-h*p,this._onChangeCallback(),this}slerp(e,s){let{_x:r,_y:o,_z:h,_w:u}=e,d=this.dot(e);if(d<0)r=-r,o=-o,h=-h,u=-u,d=-d;let f=1-s;if(d<0.9995){let p=Math.acos(d),m=Math.sin(p);f=Math.sin(f*p)/m,s=Math.sin(s*p)/m,this._x=this._x*f+r*s,this._y=this._y*f+o*s,this._z=this._z*f+h*s,this._w=this._w*f+u*s,this._onChangeCallback()}else this._x=this._x*f+r*s,this._y=this._y*f+o*s,this._z=this._z*f+h*s,this._w=this._w*f+u*s,this.normalize();return this}slerpQuaternions(e,s,r){return this.copy(e).slerp(s,r)}random(){let e=2*Math.PI*Math.random(),s=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),h=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),h*Math.sin(s),h*Math.cos(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,s=0){return this._x=e[s],this._y=e[s+1],this._z=e[s+2],this._w=e[s+3],this._onChangeCallback(),this}toArray(e=[],s=0){return e[s]=this._x,e[s+1]=this._y,e[s+2]=this._z,e[s+3]=this._w,e}fromBufferAttribute(e,s){return this._x=e.getX(s),this._y=e.getY(s),this._z=e.getZ(s),this._w=e.getW(s),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{static{this.prototype.isVector3=!0}constructor(e=0,s=0,r=0){this.x=e,this.y=s,this.z=r}set(e,s,r){if(r===void 0)r=this.z;return this.x=e,this.y=s,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,s){switch(e){case 0:this.x=s;break;case 1:this.y=s;break;case 2:this.z=s;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,s){return this.x=e.x+s.x,this.y=e.y+s.y,this.z=e.z+s.z,this}addScaledVector(e,s){return this.x+=e.x*s,this.y+=e.y*s,this.z+=e.z*s,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,s){return this.x=e.x-s.x,this.y=e.y-s.y,this.z=e.z-s.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,s){return this.x=e.x*s.x,this.y=e.y*s.y,this.z=e.z*s.z,this}applyEuler(e){return this.applyQuaternion(xl.setFromEuler(e))}applyAxisAngle(e,s){return this.applyQuaternion(xl.setFromAxisAngle(e,s))}applyMatrix3(e){let s=this.x,r=this.y,o=this.z,h=e.elements;return this.x=h[0]*s+h[3]*r+h[6]*o,this.y=h[1]*s+h[4]*r+h[7]*o,this.z=h[2]*s+h[5]*r+h[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let s=this.x,r=this.y,o=this.z,h=e.elements,u=1/(h[3]*s+h[7]*r+h[11]*o+h[15]);return this.x=(h[0]*s+h[4]*r+h[8]*o+h[12])*u,this.y=(h[1]*s+h[5]*r+h[9]*o+h[13])*u,this.z=(h[2]*s+h[6]*r+h[10]*o+h[14])*u,this}applyQuaternion(e){let s=this.x,r=this.y,o=this.z,{x:h,y:u,z:d,w:f}=e,p=2*(u*o-d*r),m=2*(d*s-h*o),v=2*(h*r-u*s);return this.x=s+f*p+u*v-d*m,this.y=r+f*m+d*p-h*v,this.z=o+f*v+h*m-u*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let s=this.x,r=this.y,o=this.z,h=e.elements;return this.x=h[0]*s+h[4]*r+h[8]*o,this.y=h[1]*s+h[5]*r+h[9]*o,this.z=h[2]*s+h[6]*r+h[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,s){return this.x=Zt(this.x,e.x,s.x),this.y=Zt(this.y,e.y,s.y),this.z=Zt(this.z,e.z,s.z),this}clampScalar(e,s){return this.x=Zt(this.x,e,s),this.y=Zt(this.y,e,s),this.z=Zt(this.z,e,s),this}clampLength(e,s){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Zt(r,e,s))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,s){return this.x+=(e.x-this.x)*s,this.y+=(e.y-this.y)*s,this.z+=(e.z-this.z)*s,this}lerpVectors(e,s,r){return this.x=e.x+(s.x-e.x)*r,this.y=e.y+(s.y-e.y)*r,this.z=e.z+(s.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,s){let{x:r,y:o,z:h}=e,{x:u,y:d,z:f}=s;return this.x=o*f-h*d,this.y=h*u-r*f,this.z=r*d-o*u,this}projectOnVector(e){let s=e.lengthSq();if(s===0)return this.set(0,0,0);let r=e.dot(this)/s;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Jr.copy(this).projectOnVector(e),this.sub(Jr)}reflect(e){return this.sub(Jr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let s=Math.sqrt(this.lengthSq()*e.lengthSq());if(s===0)return Math.PI/2;let r=this.dot(e)/s;return Math.acos(Zt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let s=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return s*s+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,s,r){let o=Math.sin(s)*e;return this.x=o*Math.sin(r),this.y=Math.cos(s)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,s,r){return this.x=e*Math.sin(s),this.y=r,this.z=e*Math.cos(s),this}setFromMatrixPosition(e){let s=e.elements;return this.x=s[12],this.y=s[13],this.z=s[14],this}setFromMatrixScale(e){let s=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=s,this.y=r,this.z=o,this}setFromMatrixColumn(e,s){return this.fromArray(e.elements,s*4)}setFromMatrix3Column(e,s){return this.fromArray(e.elements,s*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,s=0){return this.x=e[s],this.y=e[s+1],this.z=e[s+2],this}toArray(e=[],s=0){return e[s]=this.x,e[s+1]=this.y,e[s+2]=this.z,e}fromBufferAttribute(e,s){return this.x=e.getX(s),this.y=e.getY(s),this.z=e.getZ(s),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,s=Math.random()*2-1,r=Math.sqrt(1-s*s);return this.x=r*Math.cos(e),this.y=s,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Jr=new G,xl=new rn;class Gt{static{this.prototype.isMatrix3=!0}constructor(e,s,r,o,h,u,d,f,p){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,s,r,o,h,u,d,f,p)}set(e,s,r,o,h,u,d,f,p){let m=this.elements;return m[0]=e,m[1]=o,m[2]=d,m[3]=s,m[4]=h,m[5]=f,m[6]=r,m[7]=u,m[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let s=this.elements,r=e.elements;return s[0]=r[0],s[1]=r[1],s[2]=r[2],s[3]=r[3],s[4]=r[4],s[5]=r[5],s[6]=r[6],s[7]=r[7],s[8]=r[8],this}extractBasis(e,s,r){return e.setFromMatrix3Column(this,0),s.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let s=e.elements;return this.set(s[0],s[4],s[8],s[1],s[5],s[9],s[2],s[6],s[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,s){let r=e.elements,o=s.elements,h=this.elements,u=r[0],d=r[3],f=r[6],p=r[1],m=r[4],v=r[7],_=r[2],x=r[5],M=r[8],w=o[0],R=o[3],y=o[6],S=o[1],P=o[4],I=o[7],C=o[2],L=o[5],F=o[8];return h[0]=u*w+d*S+f*C,h[3]=u*R+d*P+f*L,h[6]=u*y+d*I+f*F,h[1]=p*w+m*S+v*C,h[4]=p*R+m*P+v*L,h[7]=p*y+m*I+v*F,h[2]=_*w+x*S+M*C,h[5]=_*R+x*P+M*L,h[8]=_*y+x*I+M*F,this}multiplyScalar(e){let s=this.elements;return s[0]*=e,s[3]*=e,s[6]*=e,s[1]*=e,s[4]*=e,s[7]*=e,s[2]*=e,s[5]*=e,s[8]*=e,this}determinant(){let e=this.elements,s=e[0],r=e[1],o=e[2],h=e[3],u=e[4],d=e[5],f=e[6],p=e[7],m=e[8];return s*u*m-s*d*p-r*h*m+r*d*f+o*h*p-o*u*f}invert(){let e=this.elements,s=e[0],r=e[1],o=e[2],h=e[3],u=e[4],d=e[5],f=e[6],p=e[7],m=e[8],v=m*u-d*p,_=d*f-m*h,x=p*h-u*f,M=s*v+r*_+o*x;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/M;return e[0]=v*w,e[1]=(o*p-m*r)*w,e[2]=(d*r-o*u)*w,e[3]=_*w,e[4]=(m*s-o*f)*w,e[5]=(o*h-d*s)*w,e[6]=x*w,e[7]=(r*f-p*s)*w,e[8]=(u*s-r*h)*w,this}transpose(){let e,s=this.elements;return e=s[1],s[1]=s[3],s[3]=e,e=s[2],s[2]=s[6],s[6]=e,e=s[5],s[5]=s[7],s[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let s=this.elements;return e[0]=s[0],e[1]=s[3],e[2]=s[6],e[3]=s[1],e[4]=s[4],e[5]=s[7],e[6]=s[2],e[7]=s[5],e[8]=s[8],this}setUvTransform(e,s,r,o,h,u,d){let f=Math.cos(h),p=Math.sin(h);return this.set(r*f,r*p,-r*(f*u+p*d)+u+e,-o*p,o*f,-o*(-p*u+f*d)+d+s,0,0,1),this}scale(e,s){return is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($r.makeScale(e,s)),this}rotate(e){return is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($r.makeRotation(-e)),this}translate(e,s){return is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($r.makeTranslation(e,s)),this}makeTranslation(e,s){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,s,0,0,1);return this}makeRotation(e){let s=Math.cos(e),r=Math.sin(e);return this.set(s,-r,0,r,s,0,0,0,1),this}makeScale(e,s){return this.set(e,0,0,0,s,0,0,0,1),this}equals(e){let s=this.elements,r=e.elements;for(let o=0;o<9;o++)if(s[o]!==r[o])return!1;return!0}fromArray(e,s=0){for(let r=0;r<9;r++)this.elements[r]=e[r+s];return this}toArray(e=[],s=0){let r=this.elements;return e[s]=r[0],e[s+1]=r[1],e[s+2]=r[2],e[s+3]=r[3],e[s+4]=r[4],e[s+5]=r[5],e[s+6]=r[6],e[s+7]=r[7],e[s+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var $r=new Gt,vl=new Gt().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),yl=new Gt().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function vu(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(h,u,d){if(this.enabled===!1||u===d||!u||!d)return h;if(this.spaces[u].transfer==="srgb")h.r=Pn(h.r),h.g=Pn(h.g),h.b=Pn(h.b);if(this.spaces[u].primaries!==this.spaces[d].primaries)h.applyMatrix3(this.spaces[u].toXYZ),h.applyMatrix3(this.spaces[d].fromXYZ);if(this.spaces[d].transfer==="srgb")h.r=Fi(h.r),h.g=Fi(h.g),h.b=Fi(h.b);return h},workingToColorSpace:function(h,u){return this.convert(h,this.workingColorSpace,u)},colorSpaceToWorking:function(h,u){return this.convert(h,u,this.workingColorSpace)},getPrimaries:function(h){return this.spaces[h].primaries},getTransfer:function(h){if(h==="")return"linear";return this.spaces[h].transfer},getToneMappingMode:function(h){return this.spaces[h].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(h,u=this.workingColorSpace){return h.fromArray(this.spaces[u].luminanceCoefficients)},define:function(h){Object.assign(this.spaces,h)},_getMatrix:function(h,u,d){return h.copy(this.spaces[d].fromXYZ).multiply(this.spaces[u].toXYZ)},_getDrawingBufferColorSpace:function(h){return this.spaces[h].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(h=this.workingColorSpace){return this.spaces[h].workingColorSpaceConfig.unpackColorSpace}},s=[0.64,0.33,0.3,0.6,0.15,0.06],r=[0.2126,0.7152,0.0722],o=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:s,whitePoint:o,transfer:"linear",toXYZ:vl,fromXYZ:yl,luminanceCoefficients:r,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:s,whitePoint:o,transfer:"srgb",toXYZ:vl,fromXYZ:yl,luminanceCoefficients:r,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var jt=vu();function Pn(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Fi(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var xi;class To{static getDataURL(e,s="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{if(xi===void 0)xi=Oi("canvas");xi.width=e.width,xi.height=e.height;let o=xi.getContext("2d");if(e instanceof ImageData)o.putImageData(e,0,0);else o.drawImage(e,0,0,e.width,e.height);r=xi}return r.toDataURL(s)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let s=Oi("canvas");s.width=e.width,s.height=e.height;let r=s.getContext("2d");r.drawImage(e,0,0,e.width,e.height);let o=r.getImageData(0,0,e.width,e.height),h=o.data;for(let u=0;u<h.length;u++)h[u]=Pn(h[u]/255)*255;return r.putImageData(o,0,0),s}else if(e.data){let s=e.data.slice(0);for(let r=0;r<s.length;r++)if(s instanceof Uint8Array||s instanceof Uint8ClampedArray)s[r]=Math.floor(Pn(s[r]/255)*255);else s[r]=Pn(s[r]);return{data:s,width:e.width,height:e.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var yu=0;class ps{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=Yn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let s=this.data;if(typeof HTMLVideoElement<"u"&&s instanceof HTMLVideoElement)e.set(s.videoWidth,s.videoHeight,0);else if(typeof VideoFrame<"u"&&s instanceof VideoFrame)e.set(s.displayWidth,s.displayHeight,0);else if(s!==null)e.set(s.width||0,s.height||0,s.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let s=e===void 0||typeof e==="string";if(!s&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let h;if(Array.isArray(o)){h=[];for(let u=0,d=o.length;u<d;u++)if(o[u].isDataTexture)h.push(Kr(o[u].image));else h.push(Kr(o[u]))}else h=Kr(o);r.url=h}if(!s)e.images[this.uuid]=r;return r}}function Kr(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return To.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return Bt("Texture: Unable to serialize Texture."),{}}var Su=0,jr=new G;class Ie extends vn{constructor(e=Ie.DEFAULT_IMAGE,s=Ie.DEFAULT_MAPPING,r=1001,o=1001,h=1006,u=1008,d=1023,f=1009,p=Ie.DEFAULT_ANISOTROPY,m=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=Yn(),this.name="",this.source=new ps(e),this.mipmaps=[],this.mapping=s,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=h,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jr).x}get height(){return this.source.getSize(jr).y}get depth(){return this.source.getSize(jr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,s){this.updateRanges.push({start:e,count:s})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let s in e){let r=e[s];if(r===void 0){Bt(`Texture.setValues(): parameter '${s}' has value of undefined.`);continue}let o=this[s];if(o===void 0){Bt(`Texture.setValues(): property '${s}' does not exist.`);continue}if(o&&r&&(o.isVector2&&r.isVector2))o.copy(r);else if(o&&r&&(o.isVector3&&r.isVector3))o.copy(r);else if(o&&r&&(o.isMatrix3&&r.isMatrix3))o.copy(r);else this[s]=r}}toJSON(e){let s=e===void 0||typeof e==="string";if(!s&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)r.userData=this.userData;if(!s)e.textures[this.uuid]=r;return r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Ie.DEFAULT_IMAGE=null;Ie.DEFAULT_MAPPING=300;Ie.DEFAULT_ANISOTROPY=1;class ge{static{this.prototype.isVector4=!0}constructor(e=0,s=0,r=0,o=1){this.x=e,this.y=s,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,s,r,o){return this.x=e,this.y=s,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,s){switch(e){case 0:this.x=s;break;case 1:this.y=s;break;case 2:this.z=s;break;case 3:this.w=s;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,s){return this.x=e.x+s.x,this.y=e.y+s.y,this.z=e.z+s.z,this.w=e.w+s.w,this}addScaledVector(e,s){return this.x+=e.x*s,this.y+=e.y*s,this.z+=e.z*s,this.w+=e.w*s,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,s){return this.x=e.x-s.x,this.y=e.y-s.y,this.z=e.z-s.z,this.w=e.w-s.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let s=this.x,r=this.y,o=this.z,h=this.w,u=e.elements;return this.x=u[0]*s+u[4]*r+u[8]*o+u[12]*h,this.y=u[1]*s+u[5]*r+u[9]*o+u[13]*h,this.z=u[2]*s+u[6]*r+u[10]*o+u[14]*h,this.w=u[3]*s+u[7]*r+u[11]*o+u[15]*h,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let s=Math.sqrt(1-e.w*e.w);if(s<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/s,this.y=e.y/s,this.z=e.z/s;return this}setAxisAngleFromRotationMatrix(e){let s,r,o,h,u=0.01,d=0.1,f=e.elements,p=f[0],m=f[4],v=f[8],_=f[1],x=f[5],M=f[9],w=f[2],R=f[6],y=f[10];if(Math.abs(m-_)<0.01&&Math.abs(v-w)<0.01&&Math.abs(M-R)<0.01){if(Math.abs(m+_)<0.1&&Math.abs(v+w)<0.1&&Math.abs(M+R)<0.1&&Math.abs(p+x+y-3)<0.1)return this.set(1,0,0,0),this;s=Math.PI;let P=(p+1)/2,I=(x+1)/2,C=(y+1)/2,L=(m+_)/4,F=(v+w)/4,b=(M+R)/4;if(P>I&&P>C)if(P<0.01)r=0,o=0.707106781,h=0.707106781;else r=Math.sqrt(P),o=L/r,h=F/r;else if(I>C)if(I<0.01)r=0.707106781,o=0,h=0.707106781;else o=Math.sqrt(I),r=L/o,h=b/o;else if(C<0.01)r=0.707106781,o=0.707106781,h=0;else h=Math.sqrt(C),r=F/h,o=b/h;return this.set(r,o,h,s),this}let S=Math.sqrt((R-M)*(R-M)+(v-w)*(v-w)+(_-m)*(_-m));if(Math.abs(S)<0.001)S=1;return this.x=(R-M)/S,this.y=(v-w)/S,this.z=(_-m)/S,this.w=Math.acos((p+x+y-1)/2),this}setFromMatrixPosition(e){let s=e.elements;return this.x=s[12],this.y=s[13],this.z=s[14],this.w=s[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,s){return this.x=Zt(this.x,e.x,s.x),this.y=Zt(this.y,e.y,s.y),this.z=Zt(this.z,e.z,s.z),this.w=Zt(this.w,e.w,s.w),this}clampScalar(e,s){return this.x=Zt(this.x,e,s),this.y=Zt(this.y,e,s),this.z=Zt(this.z,e,s),this.w=Zt(this.w,e,s),this}clampLength(e,s){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Zt(r,e,s))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,s){return this.x+=(e.x-this.x)*s,this.y+=(e.y-this.y)*s,this.z+=(e.z-this.z)*s,this.w+=(e.w-this.w)*s,this}lerpVectors(e,s,r){return this.x=e.x+(s.x-e.x)*r,this.y=e.y+(s.y-e.y)*r,this.z=e.z+(s.z-e.z)*r,this.w=e.w+(s.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,s=0){return this.x=e[s],this.y=e[s+1],this.z=e[s+2],this.w=e[s+3],this}toArray(e=[],s=0){return e[s]=this.x,e[s+1]=this.y,e[s+2]=this.z,e[s+3]=this.w,e}fromBufferAttribute(e,s){return this.x=e.getX(s),this.y=e.getY(s),this.z=e.getZ(s),this.w=e.getW(s),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wo extends vn{constructor(e=1,s=1,r={}){super();r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=s,this.depth=r.depth,this.scissor=new ge(0,0,e,s),this.scissorTest=!1,this.viewport=new ge(0,0,e,s),this.textures=[];let o=r.count;for(let h=0;h<o;h++)this.textures[h]=new Ie({width:e,height:s,depth:r.depth}),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){let s={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)s.mapping=e.mapping;if(e.wrapS!==void 0)s.wrapS=e.wrapS;if(e.wrapT!==void 0)s.wrapT=e.wrapT;if(e.wrapR!==void 0)s.wrapR=e.wrapR;if(e.magFilter!==void 0)s.magFilter=e.magFilter;if(e.minFilter!==void 0)s.minFilter=e.minFilter;if(e.format!==void 0)s.format=e.format;if(e.type!==void 0)s.type=e.type;if(e.anisotropy!==void 0)s.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)s.colorSpace=e.colorSpace;if(e.flipY!==void 0)s.flipY=e.flipY;if(e.generateMipmaps!==void 0)s.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)s.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)s.internalFormat=e.internalFormat;for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(s)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,s,r=1){if(this.width!==e||this.height!==s||this.depth!==r){this.width=e,this.height=s,this.depth=r;for(let o=0,h=this.textures.length;o<h;o++)if(this.textures[o].image.width=e,this.textures[o].image.height=s,this.textures[o].image.depth=r,this.textures[o].isData3DTexture!==!0)this.textures[o].isArrayTexture=this.textures[o].image.depth>1;this.dispose()}this.viewport.set(0,0,e,s),this.scissor.set(0,0,e,s)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let s=0,r=e.textures.length;s<r;s++){this.textures[s]=e.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;let o=Object.assign({},e.textures[s].image);this.textures[s].source=new ps(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let s=e.depthTexture.clone();s.renderTarget=null,this.depthTexture=s}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class an extends wo{constructor(e=1,s=1,r={}){super(e,s,r);this.isWebGLRenderTarget=!0}}class Mr extends Ie{constructor(e=null,s=1,r=1,o=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:s,height:r,depth:o},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ao extends Ie{constructor(e=null,s=1,r=1,o=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:s,height:r,depth:o},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class oe{static{this.prototype.isMatrix4=!0}constructor(e,s,r,o,h,u,d,f,p,m,v,_,x,M,w,R){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,s,r,o,h,u,d,f,p,m,v,_,x,M,w,R)}set(e,s,r,o,h,u,d,f,p,m,v,_,x,M,w,R){let y=this.elements;return y[0]=e,y[4]=s,y[8]=r,y[12]=o,y[1]=h,y[5]=u,y[9]=d,y[13]=f,y[2]=p,y[6]=m,y[10]=v,y[14]=_,y[3]=x,y[7]=M,y[11]=w,y[15]=R,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oe().fromArray(this.elements)}copy(e){let s=this.elements,r=e.elements;return s[0]=r[0],s[1]=r[1],s[2]=r[2],s[3]=r[3],s[4]=r[4],s[5]=r[5],s[6]=r[6],s[7]=r[7],s[8]=r[8],s[9]=r[9],s[10]=r[10],s[11]=r[11],s[12]=r[12],s[13]=r[13],s[14]=r[14],s[15]=r[15],this}copyPosition(e){let s=this.elements,r=e.elements;return s[12]=r[12],s[13]=r[13],s[14]=r[14],this}setFromMatrix3(e){let s=e.elements;return this.set(s[0],s[3],s[6],0,s[1],s[4],s[7],0,s[2],s[5],s[8],0,0,0,0,1),this}extractBasis(e,s,r){if(this.determinantAffine()===0)return e.set(1,0,0),s.set(0,1,0),r.set(0,0,1),this;return e.setFromMatrixColumn(this,0),s.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,s,r){return this.set(e.x,s.x,r.x,0,e.y,s.y,r.y,0,e.z,s.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let s=this.elements,r=e.elements,o=1/vi.setFromMatrixColumn(e,0).length(),h=1/vi.setFromMatrixColumn(e,1).length(),u=1/vi.setFromMatrixColumn(e,2).length();return s[0]=r[0]*o,s[1]=r[1]*o,s[2]=r[2]*o,s[3]=0,s[4]=r[4]*h,s[5]=r[5]*h,s[6]=r[6]*h,s[7]=0,s[8]=r[8]*u,s[9]=r[9]*u,s[10]=r[10]*u,s[11]=0,s[12]=0,s[13]=0,s[14]=0,s[15]=1,this}makeRotationFromEuler(e){let s=this.elements,{x:r,y:o,z:h}=e,u=Math.cos(r),d=Math.sin(r),f=Math.cos(o),p=Math.sin(o),m=Math.cos(h),v=Math.sin(h);if(e.order==="XYZ"){let _=u*m,x=u*v,M=d*m,w=d*v;s[0]=f*m,s[4]=-f*v,s[8]=p,s[1]=x+M*p,s[5]=_-w*p,s[9]=-d*f,s[2]=w-_*p,s[6]=M+x*p,s[10]=u*f}else if(e.order==="YXZ"){let _=f*m,x=f*v,M=p*m,w=p*v;s[0]=_+w*d,s[4]=M*d-x,s[8]=u*p,s[1]=u*v,s[5]=u*m,s[9]=-d,s[2]=x*d-M,s[6]=w+_*d,s[10]=u*f}else if(e.order==="ZXY"){let _=f*m,x=f*v,M=p*m,w=p*v;s[0]=_-w*d,s[4]=-u*v,s[8]=M+x*d,s[1]=x+M*d,s[5]=u*m,s[9]=w-_*d,s[2]=-u*p,s[6]=d,s[10]=u*f}else if(e.order==="ZYX"){let _=u*m,x=u*v,M=d*m,w=d*v;s[0]=f*m,s[4]=M*p-x,s[8]=_*p+w,s[1]=f*v,s[5]=w*p+_,s[9]=x*p-M,s[2]=-p,s[6]=d*f,s[10]=u*f}else if(e.order==="YZX"){let _=u*f,x=u*p,M=d*f,w=d*p;s[0]=f*m,s[4]=w-_*v,s[8]=M*v+x,s[1]=v,s[5]=u*m,s[9]=-d*m,s[2]=-p*m,s[6]=x*v+M,s[10]=_-w*v}else if(e.order==="XZY"){let _=u*f,x=u*p,M=d*f,w=d*p;s[0]=f*m,s[4]=-v,s[8]=p*m,s[1]=_*v+w,s[5]=u*m,s[9]=x*v-M,s[2]=M*v-x,s[6]=d*m,s[10]=w*v+_}return s[3]=0,s[7]=0,s[11]=0,s[12]=0,s[13]=0,s[14]=0,s[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mu,e,bu)}lookAt(e,s,r){let o=this.elements;if($e.subVectors(e,s),$e.lengthSq()===0)$e.z=1;if($e.normalize(),Un.crossVectors(r,$e),Un.lengthSq()===0){if(Math.abs(r.z)===1)$e.x+=0.0001;else $e.z+=0.0001;$e.normalize(),Un.crossVectors(r,$e)}return Un.normalize(),Us.crossVectors($e,Un),o[0]=Un.x,o[4]=Us.x,o[8]=$e.x,o[1]=Un.y,o[5]=Us.y,o[9]=$e.y,o[2]=Un.z,o[6]=Us.z,o[10]=$e.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,s){let r=e.elements,o=s.elements,h=this.elements,u=r[0],d=r[4],f=r[8],p=r[12],m=r[1],v=r[5],_=r[9],x=r[13],M=r[2],w=r[6],R=r[10],y=r[14],S=r[3],P=r[7],I=r[11],C=r[15],L=o[0],F=o[4],b=o[8],A=o[12],B=o[1],K=o[5],k=o[9],J=o[13],at=o[2],N=o[6],nt=o[10],st=o[14],H=o[3],dt=o[7],Q=o[11],rt=o[15];return h[0]=u*L+d*B+f*at+p*H,h[4]=u*F+d*K+f*N+p*dt,h[8]=u*b+d*k+f*nt+p*Q,h[12]=u*A+d*J+f*st+p*rt,h[1]=m*L+v*B+_*at+x*H,h[5]=m*F+v*K+_*N+x*dt,h[9]=m*b+v*k+_*nt+x*Q,h[13]=m*A+v*J+_*st+x*rt,h[2]=M*L+w*B+R*at+y*H,h[6]=M*F+w*K+R*N+y*dt,h[10]=M*b+w*k+R*nt+y*Q,h[14]=M*A+w*J+R*st+y*rt,h[3]=S*L+P*B+I*at+C*H,h[7]=S*F+P*K+I*N+C*dt,h[11]=S*b+P*k+I*nt+C*Q,h[15]=S*A+P*J+I*st+C*rt,this}multiplyScalar(e){let s=this.elements;return s[0]*=e,s[4]*=e,s[8]*=e,s[12]*=e,s[1]*=e,s[5]*=e,s[9]*=e,s[13]*=e,s[2]*=e,s[6]*=e,s[10]*=e,s[14]*=e,s[3]*=e,s[7]*=e,s[11]*=e,s[15]*=e,this}determinant(){let e=this.elements,s=e[0],r=e[4],o=e[8],h=e[12],u=e[1],d=e[5],f=e[9],p=e[13],m=e[2],v=e[6],_=e[10],x=e[14],M=e[3],w=e[7],R=e[11],y=e[15],S=f*x-p*_,P=d*x-p*v,I=d*_-f*v,C=u*x-p*m,L=u*_-f*m,F=u*v-d*m;return s*(w*S-R*P+y*I)-r*(M*S-R*C+y*L)+o*(M*P-w*C+y*F)-h*(M*I-w*L+R*F)}determinantAffine(){let e=this.elements,s=e[0],r=e[4],o=e[8],h=e[1],u=e[5],d=e[9],f=e[2],p=e[6],m=e[10];return s*(u*m-d*p)-r*(h*m-d*f)+o*(h*p-u*f)}transpose(){let e=this.elements,s;return s=e[1],e[1]=e[4],e[4]=s,s=e[2],e[2]=e[8],e[8]=s,s=e[6],e[6]=e[9],e[9]=s,s=e[3],e[3]=e[12],e[12]=s,s=e[7],e[7]=e[13],e[13]=s,s=e[11],e[11]=e[14],e[14]=s,this}setPosition(e,s,r){let o=this.elements;if(e.isVector3)o[12]=e.x,o[13]=e.y,o[14]=e.z;else o[12]=e,o[13]=s,o[14]=r;return this}invert(){let e=this.elements,s=e[0],r=e[1],o=e[2],h=e[3],u=e[4],d=e[5],f=e[6],p=e[7],m=e[8],v=e[9],_=e[10],x=e[11],M=e[12],w=e[13],R=e[14],y=e[15],S=s*d-r*u,P=s*f-o*u,I=s*p-h*u,C=r*f-o*d,L=r*p-h*d,F=o*p-h*f,b=m*w-v*M,A=m*R-_*M,B=m*y-x*M,K=v*R-_*w,k=v*y-x*w,J=_*y-x*R,at=S*J-P*k+I*K+C*B-L*A+F*b;if(at===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/at;return e[0]=(d*J-f*k+p*K)*N,e[1]=(o*k-r*J-h*K)*N,e[2]=(w*F-R*L+y*C)*N,e[3]=(_*L-v*F-x*C)*N,e[4]=(f*B-u*J-p*A)*N,e[5]=(s*J-o*B+h*A)*N,e[6]=(R*I-M*F-y*P)*N,e[7]=(m*F-_*I+x*P)*N,e[8]=(u*k-d*B+p*b)*N,e[9]=(r*B-s*k-h*b)*N,e[10]=(M*L-w*I+y*S)*N,e[11]=(v*I-m*L-x*S)*N,e[12]=(d*A-u*K-f*b)*N,e[13]=(s*K-r*A+o*b)*N,e[14]=(w*P-M*C-R*S)*N,e[15]=(m*C-v*P+_*S)*N,this}scale(e){let s=this.elements,{x:r,y:o,z:h}=e;return s[0]*=r,s[4]*=o,s[8]*=h,s[1]*=r,s[5]*=o,s[9]*=h,s[2]*=r,s[6]*=o,s[10]*=h,s[3]*=r,s[7]*=o,s[11]*=h,this}getMaxScaleOnAxis(){let e=this.elements,s=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(s,r,o))}makeTranslation(e,s,r){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,s,0,0,1,r,0,0,0,1);return this}makeRotationX(e){let s=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,s,-r,0,0,r,s,0,0,0,0,1),this}makeRotationY(e){let s=Math.cos(e),r=Math.sin(e);return this.set(s,0,r,0,0,1,0,0,-r,0,s,0,0,0,0,1),this}makeRotationZ(e){let s=Math.cos(e),r=Math.sin(e);return this.set(s,-r,0,0,r,s,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,s){let r=Math.cos(s),o=Math.sin(s),h=1-r,{x:u,y:d,z:f}=e,p=h*u,m=h*d;return this.set(p*u+r,p*d-o*f,p*f+o*d,0,p*d+o*f,m*d+r,m*f-o*u,0,p*f-o*d,m*f+o*u,h*f*f+r,0,0,0,0,1),this}makeScale(e,s,r){return this.set(e,0,0,0,0,s,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,s,r,o,h,u){return this.set(1,r,h,0,e,1,u,0,s,o,1,0,0,0,0,1),this}compose(e,s,r){let o=this.elements,{_x:h,_y:u,_z:d,_w:f}=s,p=h+h,m=u+u,v=d+d,_=h*p,x=h*m,M=h*v,w=u*m,R=u*v,y=d*v,S=f*p,P=f*m,I=f*v,{x:C,y:L,z:F}=r;return o[0]=(1-(w+y))*C,o[1]=(x+I)*C,o[2]=(M-P)*C,o[3]=0,o[4]=(x-I)*L,o[5]=(1-(_+y))*L,o[6]=(R+S)*L,o[7]=0,o[8]=(M+P)*F,o[9]=(R-S)*F,o[10]=(1-(_+w))*F,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,s,r){let o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];let h=this.determinantAffine();if(h===0)return r.set(1,1,1),s.identity(),this;let u=vi.set(o[0],o[1],o[2]).length(),d=vi.set(o[4],o[5],o[6]).length(),f=vi.set(o[8],o[9],o[10]).length();if(h<0)u=-u;hn.copy(this);let p=1/u,m=1/d,v=1/f;return hn.elements[0]*=p,hn.elements[1]*=p,hn.elements[2]*=p,hn.elements[4]*=m,hn.elements[5]*=m,hn.elements[6]*=m,hn.elements[8]*=v,hn.elements[9]*=v,hn.elements[10]*=v,s.setFromRotationMatrix(hn),r.x=u,r.y=d,r.z=f,this}makePerspective(e,s,r,o,h,u,d=2000,f=!1){let p=this.elements,m=2*h/(s-e),v=2*h/(r-o),_=(s+e)/(s-e),x=(r+o)/(r-o),M,w;if(f)M=h/(u-h),w=u*h/(u-h);else if(d===2000)M=-(u+h)/(u-h),w=-2*u*h/(u-h);else if(d===2001)M=-u/(u-h),w=-u*h/(u-h);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=m,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=v,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=w,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,s,r,o,h,u,d=2000,f=!1){let p=this.elements,m=2/(s-e),v=2/(r-o),_=-(s+e)/(s-e),x=-(r+o)/(r-o),M,w;if(f)M=1/(u-h),w=u/(u-h);else if(d===2000)M=-2/(u-h),w=-(u+h)/(u-h);else if(d===2001)M=-1/(u-h),w=-h/(u-h);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=m,p[4]=0,p[8]=0,p[12]=_,p[1]=0,p[5]=v,p[9]=0,p[13]=x,p[2]=0,p[6]=0,p[10]=M,p[14]=w,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){let s=this.elements,r=e.elements;for(let o=0;o<16;o++)if(s[o]!==r[o])return!1;return!0}fromArray(e,s=0){for(let r=0;r<16;r++)this.elements[r]=e[r+s];return this}toArray(e=[],s=0){let r=this.elements;return e[s]=r[0],e[s+1]=r[1],e[s+2]=r[2],e[s+3]=r[3],e[s+4]=r[4],e[s+5]=r[5],e[s+6]=r[6],e[s+7]=r[7],e[s+8]=r[8],e[s+9]=r[9],e[s+10]=r[10],e[s+11]=r[11],e[s+12]=r[12],e[s+13]=r[13],e[s+14]=r[14],e[s+15]=r[15],e}}var vi=new G,hn=new oe,Mu=new G(0,0,0),bu=new G(1,1,1),Un=new G,Us=new G,$e=new G,Sl=new oe,Ml=new rn;class In{constructor(e=0,s=0,r=0,o=In.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=s,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,s,r,o=this._order){return this._x=e,this._y=s,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,s=this._order,r=!0){let o=e.elements,h=o[0],u=o[4],d=o[8],f=o[1],p=o[5],m=o[9],v=o[2],_=o[6],x=o[10];switch(s){case"XYZ":if(this._y=Math.asin(Zt(d,-1,1)),Math.abs(d)<0.9999999)this._x=Math.atan2(-m,x),this._z=Math.atan2(-u,h);else this._x=Math.atan2(_,p),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Zt(m,-1,1)),Math.abs(m)<0.9999999)this._y=Math.atan2(d,x),this._z=Math.atan2(f,p);else this._y=Math.atan2(-v,h),this._z=0;break;case"ZXY":if(this._x=Math.asin(Zt(_,-1,1)),Math.abs(_)<0.9999999)this._y=Math.atan2(-v,x),this._z=Math.atan2(-u,p);else this._y=0,this._z=Math.atan2(f,h);break;case"ZYX":if(this._y=Math.asin(-Zt(v,-1,1)),Math.abs(v)<0.9999999)this._x=Math.atan2(_,x),this._z=Math.atan2(f,h);else this._x=0,this._z=Math.atan2(-u,p);break;case"YZX":if(this._z=Math.asin(Zt(f,-1,1)),Math.abs(f)<0.9999999)this._x=Math.atan2(-m,p),this._y=Math.atan2(-v,h);else this._x=0,this._y=Math.atan2(d,x);break;case"XZY":if(this._z=Math.asin(-Zt(u,-1,1)),Math.abs(u)<0.9999999)this._x=Math.atan2(_,p),this._y=Math.atan2(d,h);else this._x=Math.atan2(-m,x),this._y=0;break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+s)}if(this._order=s,r===!0)this._onChangeCallback();return this}setFromQuaternion(e,s,r){return Sl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sl,s,r)}setFromVector3(e,s=this._order){return this.set(e.x,e.y,e.z,s)}reorder(e){return Ml.setFromEuler(this),this.setFromQuaternion(Ml,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],s=0){return e[s]=this._x,e[s+1]=this._y,e[s+2]=this._z,e[s+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}In.DEFAULT_ORDER="XYZ";class ms{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Eu=0,bl=new G,yi=new rn,Tn=new oe,Fs=new G,Ji=new G,Tu=new G,wu=new rn,El=new G(1,0,0),Tl=new G(0,1,0),wl=new G(0,0,1),Al={type:"added"},Au={type:"removed"},Si={type:"childadded",child:null},Qr={type:"childremoved",child:null};class Le extends vn{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=Yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Le.DEFAULT_UP.clone();let e=new G,s=new In,r=new rn,o=new G(1,1,1);function h(){r.setFromEuler(s,!1)}function u(){s.setFromQuaternion(r,void 0,!1)}s._onChange(h),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:s},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new oe},normalMatrix:{value:new Gt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=Le.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ms,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,s){this.quaternion.setFromAxisAngle(e,s)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,s){return yi.setFromAxisAngle(e,s),this.quaternion.multiply(yi),this}rotateOnWorldAxis(e,s){return yi.setFromAxisAngle(e,s),this.quaternion.premultiply(yi),this}rotateX(e){return this.rotateOnAxis(El,e)}rotateY(e){return this.rotateOnAxis(Tl,e)}rotateZ(e){return this.rotateOnAxis(wl,e)}translateOnAxis(e,s){return bl.copy(e).applyQuaternion(this.quaternion),this.position.add(bl.multiplyScalar(s)),this}translateX(e){return this.translateOnAxis(El,e)}translateY(e){return this.translateOnAxis(Tl,e)}translateZ(e){return this.translateOnAxis(wl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(e,s,r){if(e.isVector3)Fs.copy(e);else Fs.set(e,s,r);let o=this.parent;if(this.updateWorldMatrix(!0,!1),Ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Tn.lookAt(Ji,Fs,this.up);else Tn.lookAt(Fs,Ji,this.up);if(this.quaternion.setFromRotationMatrix(Tn),o)Tn.extractRotation(o.matrixWorld),yi.setFromRotationMatrix(Tn),this.quaternion.premultiply(yi.invert())}add(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.add(arguments[s]);return this}if(e===this)return zt("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Al),Si.child=e,this.dispatchEvent(Si),Si.child=null;else zt("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let s=this.children.indexOf(e);if(s!==-1)e.parent=null,this.children.splice(s,1),e.dispatchEvent(Au),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Tn.multiply(e.parent.matrixWorld);return e.applyMatrix4(Tn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Al),Si.child=e,this.dispatchEvent(Si),Si.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,s){if(this[e]===s)return this;for(let r=0,o=this.children.length;r<o;r++){let u=this.children[r].getObjectByProperty(e,s);if(u!==void 0)return u}return}getObjectsByProperty(e,s,r=[]){if(this[e]===s)r.push(this);let o=this.children;for(let h=0,u=o.length;h<u;h++)o[h].getObjectsByProperty(e,s,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ji,e,Tu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ji,wu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let s=this.matrixWorld.elements;return e.set(s[8],s[9],s[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].traverseVisible(e)}traverseAncestors(e){let s=this.parent;if(s!==null)e(s),s.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:s,y:r,z:o}=e,h=this.matrix.elements;h[12]+=s-h[0]*s-h[4]*r-h[8]*o,h[13]+=r-h[1]*s-h[5]*r-h[9]*o,h[14]+=o-h[2]*s-h[6]*r-h[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateMatrixWorld(e)}updateWorldMatrix(e,s,r=!1){let o=this.parent;if(e===!0&&o!==null)o.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||r){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,r=!0}if(s===!0){let h=this.children;for(let u=0,d=h.length;u<d;u++)h[u].updateWorldMatrix(!1,!0,r)}}toJSON(e){let s=e===void 0||typeof e==="string",r={};if(s)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let o={};if(o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)o.userData=this.userData;if(o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null)o.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)o.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)o.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map((d)=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map((d)=>({...d})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)o.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)o.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)o.boundingBox=this.boundingBox.toJSON()}function h(d,f){if(d[f.uuid]===void 0)d[f.uuid]=f.toJSON(e);return f.uuid}if(this.isScene){if(this.background){if(this.background.isColor)o.background=this.background.toJSON();else if(this.background.isTexture)o.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)o.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){o.geometry=h(e.geometries,this.geometry);let d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){let f=d.shapes;if(Array.isArray(f))for(let p=0,m=f.length;p<m;p++){let v=f[p];h(e.shapes,v)}else h(e.shapes,f)}}if(this.isSkinnedMesh){if(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)h(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let d=[];for(let f=0,p=this.material.length;f<p;f++)d.push(h(e.materials,this.material[f]));o.material=d}else o.material=h(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){let f=this.animations[d];o.animations.push(h(e.animations,f))}}if(s){let d=u(e.geometries),f=u(e.materials),p=u(e.textures),m=u(e.images),v=u(e.shapes),_=u(e.skeletons),x=u(e.animations),M=u(e.nodes);if(d.length>0)r.geometries=d;if(f.length>0)r.materials=f;if(p.length>0)r.textures=p;if(m.length>0)r.images=m;if(v.length>0)r.shapes=v;if(_.length>0)r.skeletons=_;if(x.length>0)r.animations=x;if(M.length>0)r.nodes=M}return r.object=o,r;function u(d){let f=[];for(let p in d){let m=d[p];delete m.metadata,f.push(m)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,s=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),s===!0)for(let r=0;r<e.children.length;r++){let o=e.children[r];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Le.DEFAULT_UP=new G(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Qe extends Le{constructor(){super();this.isGroup=!0,this.type="Group"}}var Ru={type:"move"};class gs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let s=this._hand;if(s)for(let r of e.hand.values())this._getHandJoint(s,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,s,r){let o=null,h=null,u=null,d=this._targetRay,f=this._grip,p=this._hand;if(e&&s.session.visibilityState!=="visible-blurred"){if(p&&e.hand){u=!0;for(let w of e.hand.values()){let R=s.getJointPose(w,r),y=this._getHandJoint(p,w);if(R!==null)y.matrix.fromArray(R.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=R.radius;y.visible=R!==null}let m=p.joints["index-finger-tip"],v=p.joints["thumb-tip"],_=m.position.distanceTo(v.position),x=0.02,M=0.005;if(p.inputState.pinching&&_>x+M)p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!p.inputState.pinching&&_<=x-M)p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(f!==null&&e.gripSpace){if(h=s.getPose(e.gripSpace,r),h!==null){if(f.matrix.fromArray(h.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,h.linearVelocity)f.hasLinearVelocity=!0,f.linearVelocity.copy(h.linearVelocity);else f.hasLinearVelocity=!1;if(h.angularVelocity)f.hasAngularVelocity=!0,f.angularVelocity.copy(h.angularVelocity);else f.hasAngularVelocity=!1;if(f.eventsEnabled)f.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(d!==null){if(o=s.getPose(e.targetRaySpace,r),o===null&&h!==null)o=h;if(o!==null){if(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity)d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity);else d.hasLinearVelocity=!1;if(o.angularVelocity)d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity);else d.hasAngularVelocity=!1;this.dispatchEvent(Ru)}}}if(d!==null)d.visible=o!==null;if(f!==null)f.visible=h!==null;if(p!==null)p.visible=u!==null;return this}_getHandJoint(e,s){if(e.joints[s.jointName]===void 0){let r=new Qe;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[s.jointName]=r,e.add(r)}return e.joints[s.jointName]}}var $c={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Os={h:0,s:0,l:0};function ta(e,s,r){if(r<0)r+=1;if(r>1)r-=1;if(r<0.16666666666666666)return e+(s-e)*6*r;if(r<0.5)return s;if(r<0.6666666666666666)return e+(s-e)*6*(0.6666666666666666-r);return e}class Wt{constructor(e,s,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,s,r)}set(e,s,r){if(s===void 0&&r===void 0){let o=e;if(o&&o.isColor)this.copy(o);else if(typeof o==="number")this.setHex(o);else if(typeof o==="string")this.setStyle(o)}else this.setRGB(e,s,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,s="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,jt.colorSpaceToWorking(this,s),this}setRGB(e,s,r,o=jt.workingColorSpace){return this.r=e,this.g=s,this.b=r,jt.colorSpaceToWorking(this,o),this}setHSL(e,s,r,o=jt.workingColorSpace){if(e=yo(e,1),s=Zt(s,0,1),r=Zt(r,0,1),s===0)this.r=this.g=this.b=r;else{let h=r<=0.5?r*(1+s):r+s-r*s,u=2*r-h;this.r=ta(u,h,e+0.3333333333333333),this.g=ta(u,h,e),this.b=ta(u,h,e-0.3333333333333333)}return jt.colorSpaceToWorking(this,o),this}setStyle(e,s="srgb"){function r(h){if(h===void 0)return;if(parseFloat(h)<1)Bt("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let h,u=o[1],d=o[2];switch(u){case"rgb":case"rgba":if(h=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(h[4]),this.setRGB(Math.min(255,parseInt(h[1],10))/255,Math.min(255,parseInt(h[2],10))/255,Math.min(255,parseInt(h[3],10))/255,s);if(h=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(h[4]),this.setRGB(Math.min(100,parseFloat(h[1]))/100,Math.min(100,parseFloat(h[2]))/100,Math.min(100,parseFloat(h[3]))/100,s);break;case"hsl":case"hsla":if(h=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(h[4]),this.setHSL(parseFloat(h[1])/360,parseFloat(h[2])/100,parseFloat(h[3])/100,s);break;default:Bt("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){let h=o[1],u=h.length;if(u===3)return this.setRGB(parseInt(h.charAt(0),16)/15,parseInt(h.charAt(1),16)/15,parseInt(h.charAt(2),16)/15,s);else if(u===6)return this.setHex(parseInt(h,16),s);else Bt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,s);return this}setColorName(e,s="srgb"){let r=$c[e.toLowerCase()];if(r!==void 0)this.setHex(r,s);else Bt("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pn(e.r),this.g=Pn(e.g),this.b=Pn(e.b),this}copyLinearToSRGB(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return jt.workingToColorSpace(ke.copy(this),e),Math.round(Zt(ke.r*255,0,255))*65536+Math.round(Zt(ke.g*255,0,255))*256+Math.round(Zt(ke.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,s=jt.workingColorSpace){jt.workingToColorSpace(ke.copy(this),s);let{r,g:o,b:h}=ke,u=Math.max(r,o,h),d=Math.min(r,o,h),f,p,m=(d+u)/2;if(d===u)f=0,p=0;else{let v=u-d;switch(p=m<=0.5?v/(u+d):v/(2-u-d),u){case r:f=(o-h)/v+(o<h?6:0);break;case o:f=(h-r)/v+2;break;case h:f=(r-o)/v+4;break}f/=6}return e.h=f,e.s=p,e.l=m,e}getRGB(e,s=jt.workingColorSpace){return jt.workingToColorSpace(ke.copy(this),s),e.r=ke.r,e.g=ke.g,e.b=ke.b,e}getStyle(e="srgb"){jt.workingToColorSpace(ke.copy(this),e);let{r:s,g:r,b:o}=ke;if(e!=="srgb")return`color(${e} ${s.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`;return`rgb(${Math.round(s*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,s,r){return this.getHSL(Fn),this.setHSL(Fn.h+e,Fn.s+s,Fn.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,s){return this.r=e.r+s.r,this.g=e.g+s.g,this.b=e.b+s.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,s){return this.r+=(e.r-this.r)*s,this.g+=(e.g-this.g)*s,this.b+=(e.b-this.b)*s,this}lerpColors(e,s,r){return this.r=e.r+(s.r-e.r)*r,this.g=e.g+(s.g-e.g)*r,this.b=e.b+(s.b-e.b)*r,this}lerpHSL(e,s){this.getHSL(Fn),e.getHSL(Os);let r=rs(Fn.h,Os.h,s),o=rs(Fn.s,Os.s,s),h=rs(Fn.l,Os.l,s);return this.setHSL(r,o,h),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let s=this.r,r=this.g,o=this.b,h=e.elements;return this.r=h[0]*s+h[3]*r+h[6]*o,this.g=h[1]*s+h[4]*r+h[7]*o,this.b=h[2]*s+h[5]*r+h[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,s=0){return this.r=e[s],this.g=e[s+1],this.b=e[s+2],this}toArray(e=[],s=0){return e[s]=this.r,e[s+1]=this.g,e[s+2]=this.b,e}fromBufferAttribute(e,s){return this.r=e.getX(s),this.g=e.getY(s),this.b=e.getZ(s),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var ke=new Wt;Wt.NAMES=$c;class br extends Le{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,s){return super.copy(e,s),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let s=super.toJSON(e);if(this.fog!==null)s.object.fog=this.fog.toJSON();return s.object.backgroundBlurriness=this.backgroundBlurriness,s.object.backgroundIntensity=this.backgroundIntensity,s.object.backgroundRotation=this.backgroundRotation.toArray(),s.object.environmentIntensity=this.environmentIntensity,s.object.environmentRotation=this.environmentRotation.toArray(),s}}var un=new G,wn=new G,ea=new G,An=new G,Mi=new G,bi=new G,Rl=new G,na=new G,ia=new G,sa=new G,ra=new ge,aa=new ge,oa=new ge;class je{constructor(e=new G,s=new G,r=new G){this.a=e,this.b=s,this.c=r}static getNormal(e,s,r,o){o.subVectors(r,s),un.subVectors(e,s),o.cross(un);let h=o.lengthSq();if(h>0)return o.multiplyScalar(1/Math.sqrt(h));return o.set(0,0,0)}static getBarycoord(e,s,r,o,h){un.subVectors(o,s),wn.subVectors(r,s),ea.subVectors(e,s);let u=un.dot(un),d=un.dot(wn),f=un.dot(ea),p=wn.dot(wn),m=wn.dot(ea),v=u*p-d*d;if(v===0)return h.set(0,0,0),null;let _=1/v,x=(p*f-d*m)*_,M=(u*m-d*f)*_;return h.set(1-x-M,M,x)}static containsPoint(e,s,r,o){if(this.getBarycoord(e,s,r,o,An)===null)return!1;return An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(e,s,r,o,h,u,d,f){if(this.getBarycoord(e,s,r,o,An)===null){if(f.x=0,f.y=0,"z"in f)f.z=0;if("w"in f)f.w=0;return null}return f.setScalar(0),f.addScaledVector(h,An.x),f.addScaledVector(u,An.y),f.addScaledVector(d,An.z),f}static getInterpolatedAttribute(e,s,r,o,h,u){return ra.setScalar(0),aa.setScalar(0),oa.setScalar(0),ra.fromBufferAttribute(e,s),aa.fromBufferAttribute(e,r),oa.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(ra,h.x),u.addScaledVector(aa,h.y),u.addScaledVector(oa,h.z),u}static isFrontFacing(e,s,r,o){return un.subVectors(r,s),wn.subVectors(e,s),un.cross(wn).dot(o)<0}set(e,s,r){return this.a.copy(e),this.b.copy(s),this.c.copy(r),this}setFromPointsAndIndices(e,s,r,o){return this.a.copy(e[s]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,s,r,o){return this.a.fromBufferAttribute(e,s),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),un.cross(wn).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return je.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,s){return je.getBarycoord(e,this.a,this.b,this.c,s)}getInterpolation(e,s,r,o,h){return je.getInterpolation(e,this.a,this.b,this.c,s,r,o,h)}containsPoint(e){return je.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return je.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,s){let r=this.a,o=this.b,h=this.c,u,d;Mi.subVectors(o,r),bi.subVectors(h,r),na.subVectors(e,r);let f=Mi.dot(na),p=bi.dot(na);if(f<=0&&p<=0)return s.copy(r);ia.subVectors(e,o);let m=Mi.dot(ia),v=bi.dot(ia);if(m>=0&&v<=m)return s.copy(o);let _=f*v-m*p;if(_<=0&&f>=0&&m<=0&&f-m>0)return u=f/(f-m),s.copy(r).addScaledVector(Mi,u);sa.subVectors(e,h);let x=Mi.dot(sa),M=bi.dot(sa);if(M>=0&&x<=M)return s.copy(h);let w=x*p-f*M;if(w<=0&&p>=0&&M<=0)return d=p/(p-M),s.copy(r).addScaledVector(bi,d);let R=m*M-x*v;if(R<=0&&v-m>=0&&x-M>=0)return Rl.subVectors(h,o),d=(v-m)/(v-m+(x-M)),s.copy(o).addScaledVector(Rl,d);let y=1/(R+w+_);return u=w*y,d=_*y,s.copy(r).addScaledVector(Mi,u).addScaledVector(bi,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ui{constructor(e=new G(1/0,1/0,1/0),s=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=s}set(e,s){return this.min.copy(e),this.max.copy(s),this}setFromArray(e){this.makeEmpty();for(let s=0,r=e.length;s<r;s+=3)this.expandByPoint(dn.fromArray(e,s));return this}setFromBufferAttribute(e){this.makeEmpty();for(let s=0,r=e.count;s<r;s++)this.expandByPoint(dn.fromBufferAttribute(e,s));return this}setFromPoints(e){this.makeEmpty();for(let s=0,r=e.length;s<r;s++)this.expandByPoint(e[s]);return this}setFromCenterAndSize(e,s){let r=dn.copy(s).multiplyScalar(0.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,s=!1){return this.makeEmpty(),this.expandByObject(e,s)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,s=!1){e.updateWorldMatrix(!1,!1);let r=e.geometry;if(r!==void 0){let h=r.getAttribute("position");if(s===!0&&h!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let u=0,d=h.count;u<d;u++){if(e.isMesh===!0)e.getVertexPosition(u,dn);else dn.fromBufferAttribute(h,u);dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Bs.copy(e.boundingBox)}else{if(r.boundingBox===null)r.computeBoundingBox();Bs.copy(r.boundingBox)}Bs.applyMatrix4(e.matrixWorld),this.union(Bs)}}let o=e.children;for(let h=0,u=o.length;h<u;h++)this.expandByObject(o[h],s);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,s){return s.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let s,r;if(e.normal.x>0)s=e.normal.x*this.min.x,r=e.normal.x*this.max.x;else s=e.normal.x*this.max.x,r=e.normal.x*this.min.x;if(e.normal.y>0)s+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y;else s+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y;if(e.normal.z>0)s+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z;else s+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z;return s<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($i),zs.subVectors(this.max,$i),Ei.subVectors(e.a,$i),Ti.subVectors(e.b,$i),wi.subVectors(e.c,$i),On.subVectors(Ti,Ei),Bn.subVectors(wi,Ti),ei.subVectors(Ei,wi);let s=[0,-On.z,On.y,0,-Bn.z,Bn.y,0,-ei.z,ei.y,On.z,0,-On.x,Bn.z,0,-Bn.x,ei.z,0,-ei.x,-On.y,On.x,0,-Bn.y,Bn.x,0,-ei.y,ei.x,0];if(!la(s,Ei,Ti,wi,zs))return!1;if(s=[1,0,0,0,1,0,0,0,1],!la(s,Ei,Ti,wi,zs))return!1;return ks.crossVectors(On,Bn),s=[ks.x,ks.y,ks.z],la(s,Ei,Ti,wi,zs)}clampPoint(e,s){return s.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(dn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Rn),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Rn=[new G,new G,new G,new G,new G,new G,new G,new G],dn=new G,Bs=new ui,Ei=new G,Ti=new G,wi=new G,On=new G,Bn=new G,ei=new G,$i=new G,zs=new G,ks=new G,ni=new G;function la(e,s,r,o,h){for(let u=0,d=e.length-3;u<=d;u+=3){ni.fromArray(e,u);let f=h.x*Math.abs(ni.x)+h.y*Math.abs(ni.y)+h.z*Math.abs(ni.z),p=s.dot(ni),m=r.dot(ni),v=o.dot(ni);if(Math.max(-Math.max(p,m,v),Math.min(p,m,v))>f)return!1}return!0}var Me=new G,Gs=new It,Cu=0;class Ze extends vn{constructor(e,s,r=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cu++}),this.name="",this.array=e,this.itemSize=s,this.count=e!==void 0?e.length/s:0,this.normalized=r,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Sr(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,s){this.updateRanges.push({start:e,count:s})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,s,r){e*=this.itemSize,r*=s.itemSize;for(let o=0,h=this.itemSize;o<h;o++)this.array[e+o]=s.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let s=0,r=this.count;s<r;s++)Gs.fromBufferAttribute(this,s),Gs.applyMatrix3(e),this.setXY(s,Gs.x,Gs.y);else if(this.itemSize===3)for(let s=0,r=this.count;s<r;s++)Me.fromBufferAttribute(this,s),Me.applyMatrix3(e),this.setXYZ(s,Me.x,Me.y,Me.z);return this}applyMatrix4(e){for(let s=0,r=this.count;s<r;s++)Me.fromBufferAttribute(this,s),Me.applyMatrix4(e),this.setXYZ(s,Me.x,Me.y,Me.z);return this}applyNormalMatrix(e){for(let s=0,r=this.count;s<r;s++)Me.fromBufferAttribute(this,s),Me.applyNormalMatrix(e),this.setXYZ(s,Me.x,Me.y,Me.z);return this}transformDirection(e){for(let s=0,r=this.count;s<r;s++)Me.fromBufferAttribute(this,s),Me.transformDirection(e),this.setXYZ(s,Me.x,Me.y,Me.z);return this}set(e,s=0){return this.array.set(e,s),this}getComponent(e,s){let r=this.array[e*this.itemSize+s];if(this.normalized)r=this._denormalize(r);return r}setComponent(e,s,r){if(this.normalized)r=this._normalize(r);return this.array[e*this.itemSize+s]=r,this}getX(e){let s=this.array[e*this.itemSize];if(this.normalized)s=this._denormalize(s);return s}setX(e,s){if(this.normalized)s=this._normalize(s);return this.array[e*this.itemSize]=s,this}getY(e){let s=this.array[e*this.itemSize+1];if(this.normalized)s=this._denormalize(s);return s}setY(e,s){if(this.normalized)s=this._normalize(s);return this.array[e*this.itemSize+1]=s,this}getZ(e){let s=this.array[e*this.itemSize+2];if(this.normalized)s=this._denormalize(s);return s}setZ(e,s){if(this.normalized)s=this._normalize(s);return this.array[e*this.itemSize+2]=s,this}getW(e){let s=this.array[e*this.itemSize+3];if(this.normalized)s=this._denormalize(s);return s}setW(e,s){if(this.normalized)s=this._normalize(s);return this.array[e*this.itemSize+3]=s,this}setXY(e,s,r){if(e*=this.itemSize,this.normalized)s=this._normalize(s),r=this._normalize(r);return this.array[e+0]=s,this.array[e+1]=r,this}setXYZ(e,s,r,o){if(e*=this.itemSize,this.normalized)s=this._normalize(s),r=this._normalize(r),o=this._normalize(o);return this.array[e+0]=s,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,s,r,o,h){if(e*=this.itemSize,this.normalized)s=this._normalize(s),r=this._normalize(r),o=this._normalize(o),h=this._normalize(h);return this.array[e+0]=s,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=h,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let s=this._normalizationScale;return s!==void 0?Math.max(e/s,-1):Mo(e,this.array)}_normalize(e){let s=this._normalizationScale;return s!==void 0?Math.round(e*s):bo(e,this.array)}}class Er extends Ze{constructor(e,s,r){super(new Uint16Array(e),s,r)}}class Tr extends Ze{constructor(e,s,r){super(new Uint32Array(e),s,r)}}class xe extends Ze{constructor(e,s,r){super(new Float32Array(e),s,r)}}var Pu=new ui,Ki=new G,ca=new G;class di{constructor(e=new G,s=-1){this.isSphere=!0,this.center=e,this.radius=s}set(e,s){return this.center.copy(e),this.radius=s,this}setFromPoints(e,s){let r=this.center;if(s!==void 0)r.copy(s);else Pu.setFromPoints(e).getCenter(r);let o=0;for(let h=0,u=e.length;h<u;h++)o=Math.max(o,r.distanceToSquared(e[h]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let s=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=s*s}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,s){let r=this.center.distanceToSquared(e);if(s.copy(e),r>this.radius*this.radius)s.sub(this.center).normalize(),s.multiplyScalar(this.radius).add(this.center);return s}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ki.subVectors(e,this.center);let s=Ki.lengthSq();if(s>this.radius*this.radius){let r=Math.sqrt(s),o=(r-this.radius)*0.5;this.center.addScaledVector(Ki,o/r),this.radius+=o}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else ca.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ki.copy(e.center).add(ca)),this.expandByPoint(Ki.copy(e.center).sub(ca));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Iu=0,en=new oe,ha=new Le,Ai=new G,Ke=new ui,ji=new ui,Pe=new G;class De extends vn{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=Yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((nu(e))?Tr:Er)(e,1);else this.index=e;return this}setIndirect(e,s=0){return this.indirect=e,this.indirectOffset=s,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,s){return this.attributes[e]=s,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,s,r=0){this.groups.push({start:e,count:s,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,s){this.drawRange.start=e,this.drawRange.count=s}applyMatrix4(e){let s=this.attributes.position;if(s!==void 0)s.applyMatrix4(e),s.needsUpdate=!0;let r=this.attributes.normal;if(r!==void 0){let h=new Gt().getNormalMatrix(e);r.applyNormalMatrix(h),r.needsUpdate=!0}let o=this.attributes.tangent;if(o!==void 0)o.transformDirection(e),o.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return en.makeRotationFromQuaternion(e),this.applyMatrix4(en),this}rotateX(e){return en.makeRotationX(e),this.applyMatrix4(en),this}rotateY(e){return en.makeRotationY(e),this.applyMatrix4(en),this}rotateZ(e){return en.makeRotationZ(e),this.applyMatrix4(en),this}translate(e,s,r){return en.makeTranslation(e,s,r),this.applyMatrix4(en),this}scale(e,s,r){return en.makeScale(e,s,r),this.applyMatrix4(en),this}lookAt(e){return ha.lookAt(e),ha.updateMatrix(),this.applyMatrix4(ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ai).negate(),this.translate(Ai.x,Ai.y,Ai.z),this}setFromPoints(e){let s=this.getAttribute("position");if(s===void 0){let r=[];for(let o=0,h=e.length;o<h;o++){let u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new xe(r,3))}else{let r=Math.min(e.length,s.count);for(let o=0;o<r;o++){let h=e[o];s.setXYZ(o,h.x,h.y,h.z||0)}if(e.length>s.count)Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");s.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new ui;let e=this.attributes.position,s=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),s)for(let r=0,o=s.length;r<o;r++){let h=s[r];if(Ke.setFromBufferAttribute(h),this.morphTargetsRelative)Pe.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Pe);else this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new di;let e=this.attributes.position,s=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let r=this.boundingSphere.center;if(Ke.setFromBufferAttribute(e),s)for(let h=0,u=s.length;h<u;h++){let d=s[h];if(ji.setFromBufferAttribute(d),this.morphTargetsRelative)Pe.addVectors(Ke.min,ji.min),Ke.expandByPoint(Pe),Pe.addVectors(Ke.max,ji.max),Ke.expandByPoint(Pe);else Ke.expandByPoint(ji.min),Ke.expandByPoint(ji.max)}Ke.getCenter(r);let o=0;for(let h=0,u=e.count;h<u;h++)Pe.fromBufferAttribute(e,h),o=Math.max(o,r.distanceToSquared(Pe));if(s)for(let h=0,u=s.length;h<u;h++){let d=s[h],f=this.morphTargetsRelative;for(let p=0,m=d.count;p<m;p++){if(Pe.fromBufferAttribute(d,p),f)Ai.fromBufferAttribute(e,p),Pe.add(Ai);o=Math.max(o,r.distanceToSquared(Pe))}}if(this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius))zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,s=this.attributes;if(e===null||s.position===void 0||s.normal===void 0||s.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:r,normal:o,uv:h}=s,u=this.getAttribute("tangent");if(u===void 0||u.count!==r.count)u=new Ze(new Float32Array(4*r.count),4),this.setAttribute("tangent",u);let d=[],f=[],p=new Uint8Array(r.count);for(let A=0;A<r.count;A++)d[A]=new G,f[A]=new G;let m=new G,v=new G,_=new G,x=new It,M=new It,w=new It,R=new G,y=new G;function S(A,B,K){p[A]=p[B]=p[K]=1,m.fromBufferAttribute(r,A),v.fromBufferAttribute(r,B),_.fromBufferAttribute(r,K),x.fromBufferAttribute(h,A),M.fromBufferAttribute(h,B),w.fromBufferAttribute(h,K),v.sub(m),_.sub(m),M.sub(x),w.sub(x);let k=1/(M.x*w.y-w.x*M.y);if(!isFinite(k))return;R.copy(v).multiplyScalar(w.y).addScaledVector(_,-M.y).multiplyScalar(k),y.copy(_).multiplyScalar(M.x).addScaledVector(v,-w.x).multiplyScalar(k),d[A].add(R),d[B].add(R),d[K].add(R),f[A].add(y),f[B].add(y),f[K].add(y)}let P=this.groups;if(P.length===0)P=[{start:0,count:e.count}];for(let A=0,B=P.length;A<B;++A){let K=P[A],{start:k,count:J}=K;for(let at=k,N=k+J;at<N;at+=3)S(e.getX(at+0),e.getX(at+1),e.getX(at+2))}let I=new G,C=new G,L=new G,F=new G;function b(A){L.fromBufferAttribute(o,A),F.copy(L);let B=d[A];I.copy(B),I.sub(L.multiplyScalar(L.dot(B))).normalize(),C.crossVectors(F,B);let k=C.dot(f[A])<0?-1:1;u.setXYZW(A,I.x,I.y,I.z,k)}for(let A=0,B=r.count;A<B;++A)if(p[A])b(A);this._transformed=!0}computeVertexNormals(){let e=this.index,s=this.getAttribute("position");if(s!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==s.count)r=new Ze(new Float32Array(s.count*3),3),this.setAttribute("normal",r);else for(let _=0,x=r.count;_<x;_++)r.setXYZ(_,0,0,0);let o=new G,h=new G,u=new G,d=new G,f=new G,p=new G,m=new G,v=new G;if(e)for(let _=0,x=e.count;_<x;_+=3){let M=e.getX(_+0),w=e.getX(_+1),R=e.getX(_+2);o.fromBufferAttribute(s,M),h.fromBufferAttribute(s,w),u.fromBufferAttribute(s,R),m.subVectors(u,h),v.subVectors(o,h),m.cross(v),d.fromBufferAttribute(r,M),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,R),d.add(m),f.add(m),p.add(m),r.setXYZ(M,d.x,d.y,d.z),r.setXYZ(w,f.x,f.y,f.z),r.setXYZ(R,p.x,p.y,p.z)}else for(let _=0,x=s.count;_<x;_+=3)o.fromBufferAttribute(s,_+0),h.fromBufferAttribute(s,_+1),u.fromBufferAttribute(s,_+2),m.subVectors(u,h),v.subVectors(o,h),m.cross(v),r.setXYZ(_+0,m.x,m.y,m.z),r.setXYZ(_+1,m.x,m.y,m.z),r.setXYZ(_+2,m.x,m.y,m.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let s=0,r=e.count;s<r;s++)Pe.fromBufferAttribute(e,s),Pe.normalize(),e.setXYZ(s,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function e(d,f){let{array:p,itemSize:m,normalized:v}=d,_=new p.constructor(f.length*m),x=0,M=0;for(let w=0,R=f.length;w<R;w++){if(d.isInterleavedBufferAttribute)x=f[w]*d.data.stride+d.offset;else x=f[w]*m;for(let y=0;y<m;y++)_[M++]=p[x++]}return new Ze(_,m,v)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let s=new De,r=this.index.array,o=this.attributes;for(let d in o){let f=o[d],p=e(f,r);s.setAttribute(d,p)}let h=this.morphAttributes;for(let d in h){let f=[],p=h[d];for(let m=0,v=p.length;m<v;m++){let _=p[m],x=e(_,r);f.push(x)}s.morphAttributes[d]=f}s.morphTargetsRelative=this.morphTargetsRelative;let u=this.groups;for(let d=0,f=u.length;d<f;d++){let p=u[d];s.addGroup(p.start,p.count,p.materialIndex)}return s}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let f=this.parameters;for(let p in f)if(f[p]!==void 0)e[p]=f[p];return e}e.data={attributes:{}};let s=this.index;if(s!==null)e.data.index={type:s.array.constructor.name,array:Array.prototype.slice.call(s.array)};let r=this.attributes;for(let f in r){let p=r[f];e.data.attributes[f]=p.toJSON(e.data)}let o={},h=!1;for(let f in this.morphAttributes){let p=this.morphAttributes[f],m=[];for(let v=0,_=p.length;v<_;v++){let x=p[v];m.push(x.toJSON(e.data))}if(m.length>0)o[f]=m,h=!0}if(h)e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative;let u=this.groups;if(u.length>0)e.data.groups=JSON.parse(JSON.stringify(u));let d=this.boundingSphere;if(d!==null)e.data.boundingSphere=d.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let s={};this.name=e.name;let r=e.index;if(r!==null)this.setIndex(r.clone());let o=e.attributes;for(let p in o){let m=o[p];this.setAttribute(p,m.clone(s))}let h=e.morphAttributes;for(let p in h){let m=[],v=h[p];for(let _=0,x=v.length;_<x;_++)m.push(v[_].clone(s));this.morphAttributes[p]=m}this.morphTargetsRelative=e.morphTargetsRelative;let u=e.groups;for(let p=0,m=u.length;p<m;p++){let v=u[p];this.addGroup(v.start,v.count,v.materialIndex)}let d=e.boundingBox;if(d!==null)this.boundingBox=d.clone();let f=e.boundingSphere;if(f!==null)this.boundingSphere=f.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ro{constructor(e,s){this.isInterleavedBuffer=!0,this.array=e,this.stride=s,this.count=e!==void 0?e.length/s:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Yn()}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,s){this.updateRanges.push({start:e,count:s})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,s,r){e*=this.stride,r*=s.stride;for(let o=0,h=this.stride;o<h;o++)this.array[e+o]=s.array[r+o];return this}set(e,s=0){return this.array.set(e,s),this}clone(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};let s=Cl(this.array);if(e.arrayBuffers[s]===void 0)e.arrayBuffers[s]=this.array.slice(0).buffer;let r=new this.array.constructor(e.arrayBuffers[s]),o=new this.constructor(r,this.stride);return o.setUsage(this.usage),o}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};let s=Cl(this.array);if(e.arrayBuffers[s]===void 0)e.arrayBuffers[s]=Array.from(new Uint32Array(this.array.slice(0).buffer));let r={uuid:this.uuid,buffer:s,type:this.array.constructor.name,stride:this.stride};return r.usage=this.usage,r}}function Cl(e){if(e.buffer._uuid===void 0)e.buffer._uuid=Yn();if(e.byteOffset===0&&e.byteLength===e.buffer.byteLength)return e.buffer._uuid;return e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}var Ve=new G;class os{constructor(e,s,r,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=s,this.offset=r,this.normalized=o,this._normalizationScale=e!==void 0?Sr(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let s=0,r=this.data.count;s<r;s++)Ve.fromBufferAttribute(this,s),Ve.applyMatrix4(e),this.setXYZ(s,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(e){for(let s=0,r=this.count;s<r;s++)Ve.fromBufferAttribute(this,s),Ve.applyNormalMatrix(e),this.setXYZ(s,Ve.x,Ve.y,Ve.z);return this}transformDirection(e){for(let s=0,r=this.count;s<r;s++)Ve.fromBufferAttribute(this,s),Ve.transformDirection(e),this.setXYZ(s,Ve.x,Ve.y,Ve.z);return this}getComponent(e,s){let r=this.array[e*this.data.stride+this.offset+s];if(this.normalized)r=this._denormalize(r);return r}setComponent(e,s,r){if(this.normalized)r=this._normalize(r);return this.data.array[e*this.data.stride+this.offset+s]=r,this}setX(e,s){if(this.normalized)s=this._normalize(s);return this.data.array[e*this.data.stride+this.offset]=s,this}setY(e,s){if(this.normalized)s=this._normalize(s);return this.data.array[e*this.data.stride+this.offset+1]=s,this}setZ(e,s){if(this.normalized)s=this._normalize(s);return this.data.array[e*this.data.stride+this.offset+2]=s,this}setW(e,s){if(this.normalized)s=this._normalize(s);return this.data.array[e*this.data.stride+this.offset+3]=s,this}getX(e){let s=this.data.array[e*this.data.stride+this.offset];if(this.normalized)s=this._denormalize(s);return s}getY(e){let s=this.data.array[e*this.data.stride+this.offset+1];if(this.normalized)s=this._denormalize(s);return s}getZ(e){let s=this.data.array[e*this.data.stride+this.offset+2];if(this.normalized)s=this._denormalize(s);return s}getW(e){let s=this.data.array[e*this.data.stride+this.offset+3];if(this.normalized)s=this._denormalize(s);return s}setXY(e,s,r){if(e=e*this.data.stride+this.offset,this.normalized)s=this._normalize(s),r=this._normalize(r);return this.data.array[e+0]=s,this.data.array[e+1]=r,this}setXYZ(e,s,r,o){if(e=e*this.data.stride+this.offset,this.normalized)s=this._normalize(s),r=this._normalize(r),o=this._normalize(o);return this.data.array[e+0]=s,this.data.array[e+1]=r,this.data.array[e+2]=o,this}setXYZW(e,s,r,o,h){if(e=e*this.data.stride+this.offset,this.normalized)s=this._normalize(s),r=this._normalize(r),o=this._normalize(o),h=this._normalize(h);return this.data.array[e+0]=s,this.data.array[e+1]=r,this.data.array[e+2]=o,this.data.array[e+3]=h,this}clone(e){if(e===void 0){as("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let s=[];for(let r=0;r<this.count;r++){let o=r*this.data.stride+this.offset;for(let h=0;h<this.itemSize;h++)s.push(this.data.array[o+h])}return new Ze(new this.array.constructor(s),this.itemSize,this.normalized)}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.clone(e);return new os(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(e){if(e===void 0){as("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let s=[];for(let r=0;r<this.count;r++){let o=r*this.data.stride+this.offset;for(let h=0;h<this.itemSize;h++)s.push(this.data.array[o+h])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:s,normalized:this.normalized}}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(e){let s=this._normalizationScale;return s!==void 0?Math.max(e/s,-1):Mo(e,this.data.array)}_normalize(e){let s=this._normalizationScale;return s!==void 0?Math.round(e*s):bo(e,this.data.array)}}var ua=new G,Lu=new G,Du=new Gt;class nn{constructor(e=new G(1,0,0),s=0){this.isPlane=!0,this.normal=e,this.constant=s}set(e,s){return this.normal.copy(e),this.constant=s,this}setComponents(e,s,r,o){return this.normal.set(e,s,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,s){return this.normal.copy(e),this.constant=-s.dot(this.normal),this}setFromCoplanarPoints(e,s,r){let o=ua.subVectors(r,s).cross(Lu.subVectors(e,s)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,s){return s.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,s,r=!0){let o=e.delta(ua),h=this.normal.dot(o);if(h===0){if(this.distanceToPoint(e.start)===0)return s.copy(e.start);return null}let u=-(e.start.dot(this.normal)+this.constant)/h;if(r===!0&&(u<0||u>1))return null;return s.copy(e.start).addScaledVector(o,u)}intersectsLine(e){let s=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return s<0&&r>0||r<0&&s>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,s){let r=s||Du.getNormalMatrix(e),o=this.coplanarPoint(ua).applyMatrix4(e),h=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(h),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var Nu=0;class yn extends vn{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=Yn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let s in e){let r=e[s];if(r===void 0){Bt(`Material: parameter '${s}' has value of undefined.`);continue}let o=this[s];if(o===void 0){Bt(`Material: '${s}' is not a property of THREE.${this.type}.`);continue}if(o&&o.isColor)o.set(r);else if(o&&o.isVector2&&(r&&r.isVector2)||o&&o.isEuler&&(r&&r.isEuler)||o&&o.isVector3&&(r&&r.isVector3))o.copy(r);else this[s]=r}}toJSON(e){let s=e===void 0||typeof e==="string";if(s)e={textures:{},images:{}};let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor)r.color=this.color.getHex();if(this.roughness!==void 0)r.roughness=this.roughness;if(this.metalness!==void 0)r.metalness=this.metalness;if(this.sheen!==void 0)r.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)r.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)r.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)r.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)r.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)r.specular=this.specular.getHex();if(this.specularIntensity!==void 0)r.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)r.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)r.shininess=this.shininess;if(this.clearcoat!==void 0)r.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)r.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)r.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)r.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)r.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)r.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)r.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)r.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)r.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)r.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)r.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)r.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)r.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)r.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)r.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)r.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)r.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)r.combine=this.combine}if(this.envMapRotation!==void 0)r.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)r.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)r.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)r.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)r.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)r.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)r.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)r.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)r.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)r.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)r.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)r.size=this.size;if(this.sizeAttenuation!==void 0)r.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)r.clippingPlanes=this.clippingPlanes.map((h)=>h.toJSON());if(this.rotation!==void 0)r.rotation=this.rotation;if(this.depthPacking!==void 0)r.depthPacking=this.depthPacking;if(this.linewidth!==void 0)r.linewidth=this.linewidth;if(this.linecap!==void 0)r.linecap=this.linecap;if(this.linejoin!==void 0)r.linejoin=this.linejoin;if(this.dashSize!==void 0)r.dashSize=this.dashSize;if(this.gapSize!==void 0)r.gapSize=this.gapSize;if(this.scale!==void 0)r.scale=this.scale;if(this.wireframe!==void 0)r.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)r.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)r.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)r.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)r.flatShading=this.flatShading;if(this.fog!==void 0)r.fog=this.fog;if(Object.keys(this.userData).length>0)r.userData=this.userData;function o(h){let u=[];for(let d in h){let f=h[d];delete f.metadata,u.push(f)}return u}if(s){let h=o(e.textures),u=o(e.images);if(h.length>0)r.textures=h;if(u.length>0)r.images=u}return r}fromJSON(e,s){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new Wt().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((r)=>new nn().fromJSON(r));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=s[e.map]||null;if(e.matcap!==void 0)this.matcap=s[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=s[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=s[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=s[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let r=e.normalScale;if(Array.isArray(r)===!1)r=[r,r];this.normalScale=new It().fromArray(r)}if(e.displacementMap!==void 0)this.displacementMap=s[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=s[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=s[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=s[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=s[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=s[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=s[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=s[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=s[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=s[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=s[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=s[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=s[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=s[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new It().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=s[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=s[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=s[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=s[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=s[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=s[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=s[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=s[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let s=e.clippingPlanes,r=null;if(s!==null){let o=s.length;r=Array(o);for(let h=0;h!==o;++h)r[h]=s[h].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}class _s extends yn{constructor(e){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Ri,Qi=new G,Ci=new G,Pi=new G,Ii=new It,ts=new It,Kc=new oe,Hs=new G,es=new G,Ws=new G,Pl=new It,da=new It,Il=new It;class wr extends Le{constructor(e=new _s){super();if(this.isSprite=!0,this.type="Sprite",Ri===void 0){Ri=new De;let s=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),r=new Ro(s,5);Ri.setIndex([0,1,2,0,2,3]),Ri.setAttribute("position",new os(r,3,0,!1)),Ri.setAttribute("uv",new os(r,2,3,!1))}this.geometry=Ri,this.material=e,this.center=new It(0.5,0.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,s){if(e.camera===null)zt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(Ci.setFromMatrixScale(this.matrixWorld),Kc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Pi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)Ci.multiplyScalar(-Pi.z);let r=this.material.rotation,o,h;if(r!==0)h=Math.cos(r),o=Math.sin(r);let u=this.center;Vs(Hs.set(-0.5,-0.5,0),Pi,u,Ci,o,h),Vs(es.set(0.5,-0.5,0),Pi,u,Ci,o,h),Vs(Ws.set(0.5,0.5,0),Pi,u,Ci,o,h),Pl.set(0,0),da.set(1,0),Il.set(1,1);let d=e.ray.intersectTriangle(Hs,es,Ws,!1,Qi);if(d===null){if(Vs(es.set(-0.5,0.5,0),Pi,u,Ci,o,h),da.set(0,1),d=e.ray.intersectTriangle(Hs,Ws,es,!1,Qi),d===null)return}let f=e.ray.origin.distanceTo(Qi);if(f<e.near||f>e.far)return;s.push({distance:f,point:Qi.clone(),uv:je.getInterpolation(Qi,Hs,es,Ws,Pl,da,Il,new It),face:null,object:this})}copy(e,s){if(super.copy(e,s),e.center!==void 0)this.center.copy(e.center);return this.material=e.material,this}toJSON(e){let s=super.toJSON(e);return s.object.center=this.center.toArray(),s}}function Vs(e,s,r,o,h,u){if(Ii.subVectors(e,r).addScalar(0.5).multiply(o),h!==void 0)ts.x=u*Ii.x-h*Ii.y,ts.y=h*Ii.x+u*Ii.y;else ts.copy(Ii);e.copy(s),e.x+=ts.x,e.y+=ts.y,e.applyMatrix4(Kc)}var Cn=new G,fa=new G,Xs=new G,qs=new G;class Zn{constructor(e=new G,s=new G(0,0,-1)){this.origin=e,this.direction=s}set(e,s){return this.origin.copy(e),this.direction.copy(s),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,s){return s.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cn)),this}closestPointToPoint(e,s){s.subVectors(e,this.origin);let r=s.dot(this.direction);if(r<0)return s.copy(this.origin);return s.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let s=Cn.subVectors(e,this.origin).dot(this.direction);if(s<0)return this.origin.distanceToSquared(e);return Cn.copy(this.origin).addScaledVector(this.direction,s),Cn.distanceToSquared(e)}distanceSqToSegment(e,s,r,o){fa.copy(e).add(s).multiplyScalar(0.5),Xs.copy(s).sub(e).normalize(),qs.copy(this.origin).sub(fa);let h=e.distanceTo(s)*0.5,u=-this.direction.dot(Xs),d=qs.dot(this.direction),f=-qs.dot(Xs),p=qs.lengthSq(),m=Math.abs(1-u*u),v,_,x,M;if(m>0)if(v=u*f-d,_=u*d-f,M=h*m,v>=0)if(_>=-M)if(_<=M){let w=1/m;v*=w,_*=w,x=v*(v+u*_+2*d)+_*(u*v+_+2*f)+p}else _=h,v=Math.max(0,-(u*_+d)),x=-v*v+_*(_+2*f)+p;else _=-h,v=Math.max(0,-(u*_+d)),x=-v*v+_*(_+2*f)+p;else if(_<=-M)v=Math.max(0,-(-u*h+d)),_=v>0?-h:Math.min(Math.max(-h,-f),h),x=-v*v+_*(_+2*f)+p;else if(_<=M)v=0,_=Math.min(Math.max(-h,-f),h),x=_*(_+2*f)+p;else v=Math.max(0,-(u*h+d)),_=v>0?h:Math.min(Math.max(-h,-f),h),x=-v*v+_*(_+2*f)+p;else _=u>0?-h:h,v=Math.max(0,-(u*_+d)),x=-v*v+_*(_+2*f)+p;if(r)r.copy(this.origin).addScaledVector(this.direction,v);if(o)o.copy(fa).addScaledVector(Xs,_);return x}intersectSphere(e,s){if(e.radius<0)return null;Cn.subVectors(e.center,this.origin);let r=Cn.dot(this.direction),o=Cn.dot(Cn)-r*r,h=e.radius*e.radius;if(o>h)return null;let u=Math.sqrt(h-o),d=r-u,f=r+u;if(f<0)return null;if(d<0)return this.at(f,s);return this.at(d,s)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let s=e.normal.dot(this.direction);if(s===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let r=-(this.origin.dot(e.normal)+e.constant)/s;return r>=0?r:null}intersectPlane(e,s){let r=this.distanceToPlane(e);if(r===null)return null;return this.at(r,s)}intersectsPlane(e){let s=e.distanceToPoint(this.origin);if(s===0)return!0;if(e.normal.dot(this.direction)*s<0)return!0;return!1}intersectBox(e,s){let r,o,h,u,d,f,p=1/this.direction.x,m=1/this.direction.y,v=1/this.direction.z,_=this.origin;if(p>=0)r=(e.min.x-_.x)*p,o=(e.max.x-_.x)*p;else r=(e.max.x-_.x)*p,o=(e.min.x-_.x)*p;if(m>=0)h=(e.min.y-_.y)*m,u=(e.max.y-_.y)*m;else h=(e.max.y-_.y)*m,u=(e.min.y-_.y)*m;if(r>u||h>o)return null;if(h>r||isNaN(r))r=h;if(u<o||isNaN(o))o=u;if(v>=0)d=(e.min.z-_.z)*v,f=(e.max.z-_.z)*v;else d=(e.max.z-_.z)*v,f=(e.min.z-_.z)*v;if(r>f||d>o)return null;if(d>r||r!==r)r=d;if(f<o||o!==o)o=f;if(o<0)return null;return this.at(r>=0?r:o,s)}intersectsBox(e){return this.intersectBox(e,Cn)!==null}intersectTriangle(e,s,r,o,h){let u=this.origin,d=this.direction,{x:f,y:p,z:m}=d,v=e.x-u.x,_=e.y-u.y,x=e.z-u.z,M=s.x-u.x,w=s.y-u.y,R=s.z-u.z,y=r.x-u.x,S=r.y-u.y,P=r.z-u.z,I=Math.abs(f),C=Math.abs(p),L=Math.abs(m),F,b,A,B,K,k,J,at,N,nt,st,H;if(I>=C&&I>=L)if(A=f,k=v,N=M,H=y,f>=0)F=p,b=m,B=_,K=x,J=w,at=R,nt=S,st=P;else F=m,b=p,B=x,K=_,J=R,at=w,nt=P,st=S;else if(C>=L)if(A=p,k=_,N=w,H=S,p>=0)F=m,b=f,B=x,K=v,J=R,at=M,nt=P,st=y;else F=f,b=m,B=v,K=x,J=M,at=R,nt=y,st=P;else if(A=m,k=x,N=R,H=P,m>=0)F=f,b=p,B=v,K=_,J=M,at=w,nt=y,st=S;else F=p,b=f,B=_,K=v,J=w,at=M,nt=S,st=y;if(A===0)return null;let dt=F/A,Q=b/A,rt=1/A,ut=B-dt*k,Rt=K-Q*k,it=J-dt*N,ft=at-Q*N,Et=nt-dt*H,Lt=st-Q*H,Ft=Et*ft-Lt*it,xt=ut*Lt-Rt*Et,Nt=it*Rt-ft*ut;if(o){if(Ft<0||xt<0||Nt<0)return null}else if((Ft<0||xt<0||Nt<0)&&(Ft>0||xt>0||Nt>0))return null;let Xt=Ft+xt+Nt;if(Xt===0)return null;let Vt=rt*(Ft*k+xt*N+Nt*H);if(Xt>0?Vt<0:Vt>0)return null;return this.at(Vt/Xt,h)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Jn extends yn{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Ll=new oe,ii=new Zn,Ys=new di,Dl=new G,Zs=new G,Js=new G,$s=new G,pa=new G,Ks=new G,Nl=new G,js=new G;class be extends Le{constructor(e=new De,s=new Jn){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=s,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,s){if(super.copy(e,s),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let s=this.geometry.morphAttributes,r=Object.keys(s);if(r.length>0){let o=s[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let h=0,u=o.length;h<u;h++){let d=o[h].name||String(h);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=h}}}}getVertexPosition(e,s){let r=this.geometry,o=r.attributes.position,h=r.morphAttributes.position,u=r.morphTargetsRelative;s.fromBufferAttribute(o,e);let d=this.morphTargetInfluences;if(h&&d){Ks.set(0,0,0);for(let f=0,p=h.length;f<p;f++){let m=d[f],v=h[f];if(m===0)continue;if(pa.fromBufferAttribute(v,e),u)Ks.addScaledVector(pa,m);else Ks.addScaledVector(pa.sub(s),m)}s.add(Ks)}return s}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,s){let r=this.geometry,o=this.material,h=this.matrixWorld;if(o===void 0)return;if(r.boundingSphere===null)r.computeBoundingSphere();if(Ys.copy(r.boundingSphere),Ys.applyMatrix4(h),ii.copy(e.ray).recast(e.near),Ys.containsPoint(ii.origin)===!1){if(ii.intersectSphere(Ys,Dl)===null)return;if(ii.origin.distanceToSquared(Dl)>(e.far-e.near)**2)return}if(Ll.copy(h).invert(),ii.copy(e.ray).applyMatrix4(Ll),r.boundingBox!==null){if(ii.intersectsBox(r.boundingBox)===!1)return}this._computeIntersections(e,s,ii)}_computeIntersections(e,s,r){let o,h=this.geometry,u=this.material,d=h.index,f=h.attributes.position,p=h.attributes.uv,m=h.attributes.uv1,v=h.attributes.normal,{groups:_,drawRange:x}=h;if(d!==null)if(Array.isArray(u))for(let M=0,w=_.length;M<w;M++){let R=_[M],y=u[R.materialIndex],S=Math.max(R.start,x.start),P=Math.min(d.count,Math.min(R.start+R.count,x.start+x.count));for(let I=S,C=P;I<C;I+=3){let L=d.getX(I),F=d.getX(I+1),b=d.getX(I+2);if(o=Qs(this,y,e,r,p,m,v,L,F,b),o)o.faceIndex=Math.floor(I/3),o.face.materialIndex=R.materialIndex,s.push(o)}}else{let M=Math.max(0,x.start),w=Math.min(d.count,x.start+x.count);for(let R=M,y=w;R<y;R+=3){let S=d.getX(R),P=d.getX(R+1),I=d.getX(R+2);if(o=Qs(this,u,e,r,p,m,v,S,P,I),o)o.faceIndex=Math.floor(R/3),s.push(o)}}else if(f!==void 0)if(Array.isArray(u))for(let M=0,w=_.length;M<w;M++){let R=_[M],y=u[R.materialIndex],S=Math.max(R.start,x.start),P=Math.min(f.count,Math.min(R.start+R.count,x.start+x.count));for(let I=S,C=P;I<C;I+=3){let L=I,F=I+1,b=I+2;if(o=Qs(this,y,e,r,p,m,v,L,F,b),o)o.faceIndex=Math.floor(I/3),o.face.materialIndex=R.materialIndex,s.push(o)}}else{let M=Math.max(0,x.start),w=Math.min(f.count,x.start+x.count);for(let R=M,y=w;R<y;R+=3){let S=R,P=R+1,I=R+2;if(o=Qs(this,u,e,r,p,m,v,S,P,I),o)o.faceIndex=Math.floor(R/3),s.push(o)}}}}function Uu(e,s,r,o,h,u,d,f){let p;if(s.side===1)p=o.intersectTriangle(d,u,h,!0,f);else p=o.intersectTriangle(h,u,d,s.side===0,f);if(p===null)return null;js.copy(f),js.applyMatrix4(e.matrixWorld);let m=r.ray.origin.distanceTo(js);if(m<r.near||m>r.far)return null;return{distance:m,point:js.clone(),object:e}}function Qs(e,s,r,o,h,u,d,f,p,m){e.getVertexPosition(f,Zs),e.getVertexPosition(p,Js),e.getVertexPosition(m,$s);let v=Uu(e,s,r,o,Zs,Js,$s,Nl);if(v){let _=new G;if(je.getBarycoord(Nl,Zs,Js,$s,_),h)v.uv=je.getInterpolatedAttribute(h,f,p,m,_,new It);if(u)v.uv1=je.getInterpolatedAttribute(u,f,p,m,_,new It);if(d){if(v.normal=je.getInterpolatedAttribute(d,f,p,m,_,new G),v.normal.dot(o.direction)>0)v.normal.multiplyScalar(-1)}let x={a:f,b:p,c:m,normal:new G,materialIndex:0};je.getNormal(Zs,Js,$s,x.normal),v.face=x,v.barycoord=_}return v}class Co extends Ie{constructor(e=null,s=1,r=1,o,h,u,d,f,p=1003,m=1003,v,_){super(null,u,d,f,p,m,o,h,v,_);this.isDataTexture=!0,this.image={data:e,width:s,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var si=new di,Fu=new It(0.5,0.5),tr=new G;class ri{constructor(e=new nn,s=new nn,r=new nn,o=new nn,h=new nn,u=new nn){this.planes=[e,s,r,o,h,u]}set(e,s,r,o,h,u){let d=this.planes;return d[0].copy(e),d[1].copy(s),d[2].copy(r),d[3].copy(o),d[4].copy(h),d[5].copy(u),this}copy(e){let s=this.planes;for(let r=0;r<6;r++)s[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,s=2000,r=!1){let o=this.planes,h=e.elements,u=h[0],d=h[1],f=h[2],p=h[3],m=h[4],v=h[5],_=h[6],x=h[7],M=h[8],w=h[9],R=h[10],y=h[11],S=h[12],P=h[13],I=h[14],C=h[15];if(o[0].setComponents(p-u,x-m,y-M,C-S).normalize(),o[1].setComponents(p+u,x+m,y+M,C+S).normalize(),o[2].setComponents(p+d,x+v,y+w,C+P).normalize(),o[3].setComponents(p-d,x-v,y-w,C-P).normalize(),r)o[4].setComponents(f,_,R,I).normalize(),o[5].setComponents(p-f,x-_,y-R,C-I).normalize();else if(o[4].setComponents(p-f,x-_,y-R,C-I).normalize(),s===2000)o[5].setComponents(p+f,x+_,y+R,C+I).normalize();else if(s===2001)o[5].setComponents(f,_,R,I).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+s);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();si.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let s=e.geometry;if(s.boundingSphere===null)s.computeBoundingSphere();si.copy(s.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(si)}intersectsSprite(e){si.center.set(0,0,0);let s=Fu.distanceTo(e.center);return si.radius=0.7071067811865476+s,si.applyMatrix4(e.matrixWorld),this.intersectsSphere(si)}intersectsSphere(e){let s=this.planes,r=e.center,o=-e.radius;for(let h=0;h<6;h++)if(s[h].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){let s=this.planes;for(let r=0;r<6;r++){let o=s[r];if(tr.x=o.normal.x>0?e.max.x:e.min.x,tr.y=o.normal.y>0?e.max.y:e.min.y,tr.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(tr)<0)return!1}return!0}containsPoint(e){let s=this.planes;for(let r=0;r<6;r++)if(s[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Ul=new oe;class Ar{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let s=e.cameras,r=this._frustums;for(let o=0;o<s.length;o++){let h=s[o];if(Ul.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse),r[o]===void 0)r[o]=new ri;r[o].setFromProjectionMatrix(Ul,h.coordinateSystem,h.reversedDepth)}return this._count=s.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let s=this._frustums;for(let r=0;r<this._count;r++)if(s[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){let s=this._frustums;for(let r=0;r<this._count;r++)if(s[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let s=this._frustums;for(let r=0;r<this._count;r++)if(s[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){let s=this._frustums;for(let r=0;r<this._count;r++)if(s[r].intersectsBox(e))return!0;return!1}containsPoint(e){let s=this._frustums;for(let r=0;r<this._count;r++)if(s[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let s=this._frustums,r=e._frustums;for(let o=0;o<e._count;o++){if(s[o]===void 0)s[o]=new ri;s[o].copy(r[o])}return this._count=e._count,this}clone(){return new Ar().copy(this)}}class Vi extends yn{constructor(e){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}var cr=new G,hr=new G,Fl=new oe,ns=new Zn,er=new di,ma=new G,Ol=new G;class xs extends Le{constructor(e=new De,s=new Vi){super();this.isLine=!0,this.type="Line",this.geometry=e,this.material=s,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,s){if(super.copy(e,s),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let s=e.attributes.position,r=[0];for(let o=1,h=s.count;o<h;o++)cr.fromBufferAttribute(s,o-1),hr.fromBufferAttribute(s,o),r[o]=r[o-1],r[o]+=cr.distanceTo(hr);e.setAttribute("lineDistance",new xe(r,1))}else Bt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,s){let r=this.geometry,o=this.matrixWorld,h=e.params.Line.threshold,u=r.drawRange;if(r.boundingSphere===null)r.computeBoundingSphere();if(er.copy(r.boundingSphere),er.applyMatrix4(o),er.radius+=h,e.ray.intersectsSphere(er)===!1)return;Fl.copy(o).invert(),ns.copy(e.ray).applyMatrix4(Fl);let d=h/((this.scale.x+this.scale.y+this.scale.z)/3),f=d*d,p=this.isLineSegments?2:1,m=r.index,_=r.attributes.position;if(m!==null){let x=Math.max(0,u.start),M=Math.min(m.count,u.start+u.count);for(let w=x,R=M-1;w<R;w+=p){let y=m.getX(w),S=m.getX(w+1),P=nr(this,e,ns,f,y,S,w);if(P)s.push(P)}if(this.isLineLoop){let w=m.getX(M-1),R=m.getX(x),y=nr(this,e,ns,f,w,R,M-1);if(y)s.push(y)}}else{let x=Math.max(0,u.start),M=Math.min(_.count,u.start+u.count);for(let w=x,R=M-1;w<R;w+=p){let y=nr(this,e,ns,f,w,w+1,w);if(y)s.push(y)}if(this.isLineLoop){let w=nr(this,e,ns,f,M-1,x,M-1);if(w)s.push(w)}}}updateMorphTargets(){let s=this.geometry.morphAttributes,r=Object.keys(s);if(r.length>0){let o=s[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let h=0,u=o.length;h<u;h++){let d=o[h].name||String(h);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=h}}}}}function nr(e,s,r,o,h,u,d){let f=e.geometry.attributes.position;if(cr.fromBufferAttribute(f,h),hr.fromBufferAttribute(f,u),r.distanceSqToSegment(cr,hr,ma,Ol)>o)return;ma.applyMatrix4(e.matrixWorld);let m=s.ray.origin.distanceTo(ma);if(m<s.near||m>s.far)return;return{distance:m,point:Ol.clone().applyMatrix4(e.matrixWorld),index:d,face:null,faceIndex:null,barycoord:null,object:e}}class vs extends yn{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Bl=new oe,_a=new Zn,ir=new di,sr=new G;class Rr extends Le{constructor(e=new De,s=new vs){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=s,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,s){if(super.copy(e,s),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,s){let r=this.geometry,o=this.matrixWorld,h=e.params.Points.threshold,u=r.drawRange;if(r.boundingSphere===null)r.computeBoundingSphere();if(ir.copy(r.boundingSphere),ir.applyMatrix4(o),ir.radius+=h,e.ray.intersectsSphere(ir)===!1)return;Bl.copy(o).invert(),_a.copy(e.ray).applyMatrix4(Bl);let d=h/((this.scale.x+this.scale.y+this.scale.z)/3),f=d*d,p=r.index,v=r.attributes.position;if(p!==null){let _=Math.max(0,u.start),x=Math.min(p.count,u.start+u.count);for(let M=_,w=x;M<w;M++){let R=p.getX(M);sr.fromBufferAttribute(v,R),zl(sr,R,f,o,e,s,this)}}else{let _=Math.max(0,u.start),x=Math.min(v.count,u.start+u.count);for(let M=_,w=x;M<w;M++)sr.fromBufferAttribute(v,M),zl(sr,M,f,o,e,s,this)}}updateMorphTargets(){let s=this.geometry.morphAttributes,r=Object.keys(s);if(r.length>0){let o=s[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let h=0,u=o.length;h<u;h++){let d=o[h].name||String(h);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=h}}}}}function zl(e,s,r,o,h,u,d){let f=_a.distanceSqToPoint(e);if(f<r){let p=new G;_a.closestPointToPoint(e,p),p.applyMatrix4(o);let m=h.ray.origin.distanceTo(p);if(m<h.near||m>h.far)return;u.push({distance:m,distanceToRay:Math.sqrt(f),point:p,index:s,face:null,faceIndex:null,barycoord:null,object:d})}}class Cr extends Ie{constructor(e=[],s=301,r,o,h,u,d,f,p,m){super(e,s,r,o,h,u,d,f,p,m);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Pr extends Ie{constructor(e,s,r,o,h,u,d,f,p){super(e,s,r,o,h,u,d,f,p);this.isCanvasTexture=!0,this.needsUpdate=!0}}class $n extends Ie{constructor(e,s,r=1014,o,h,u,d=1003,f=1003,p,m=1026,v=1){if(m!==1026&&m!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let _={width:e,height:s,depth:v};super(_,o,h,u,d,f,m,r,p);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ps(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let s=super.toJSON(e);return s.compareFunction=this.compareFunction,s}}class Ir extends $n{constructor(e,s=1014,r=301,o,h,u=1003,d=1003,f,p=1026){let m={width:e,height:e,depth:1},v=[m,m,m,m,m,m];super(e,e,s,r,o,h,u,d,f,p);this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Lr extends Ie{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Xi extends De{constructor(e=1,s=1,r=1,o=1,h=1,u=1){super();this.type="BoxGeometry",this.parameters={width:e,height:s,depth:r,widthSegments:o,heightSegments:h,depthSegments:u};let d=this;o=Math.floor(o),h=Math.floor(h),u=Math.floor(u);let f=[],p=[],m=[],v=[],_=0,x=0;M("z","y","x",-1,-1,r,s,e,u,h,0),M("z","y","x",1,-1,r,s,-e,u,h,1),M("x","z","y",1,1,e,r,s,o,u,2),M("x","z","y",1,-1,e,r,-s,o,u,3),M("x","y","z",1,-1,e,s,r,o,h,4),M("x","y","z",-1,-1,e,s,-r,o,h,5),this.setIndex(f),this.setAttribute("position",new xe(p,3)),this.setAttribute("normal",new xe(m,3)),this.setAttribute("uv",new xe(v,2));function M(w,R,y,S,P,I,C,L,F,b,A){let B=I/F,K=C/b,k=I/2,J=C/2,at=L/2,N=F+1,nt=b+1,st=0,H=0,dt=new G;for(let Q=0;Q<nt;Q++){let rt=Q*K-J;for(let ut=0;ut<N;ut++){let Rt=ut*B-k;dt[w]=Rt*S,dt[R]=rt*P,dt[y]=at,p.push(dt.x,dt.y,dt.z),dt[w]=0,dt[R]=0,dt[y]=L>0?1:-1,m.push(dt.x,dt.y,dt.z),v.push(ut/F),v.push(1-Q/b),st+=1}}for(let Q=0;Q<b;Q++)for(let rt=0;rt<F;rt++){let ut=_+rt+N*Q,Rt=_+rt+N*(Q+1),it=_+(rt+1)+N*(Q+1),ft=_+(rt+1)+N*Q;f.push(ut,Rt,ft),f.push(Rt,it,ft),H+=6}d.addGroup(x,H,A),x+=H,_+=st}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ys extends De{constructor(e=1,s=32,r=0,o=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:s,thetaStart:r,thetaLength:o},s=Math.max(3,s);let h=[],u=[],d=[],f=[],p=new G,m=new It;u.push(0,0,0),d.push(0,0,1),f.push(0.5,0.5);for(let v=0,_=3;v<=s;v++,_+=3){let x=r+v/s*o;p.x=e*Math.cos(x),p.y=e*Math.sin(x),u.push(p.x,p.y,p.z),d.push(0,0,1),m.x=(u[_]/e+1)/2,m.y=(u[_+1]/e+1)/2,f.push(m.x,m.y)}for(let v=1;v<=s;v++)h.push(v,v+1,0);this.setIndex(h),this.setAttribute("position",new xe(u,3)),this.setAttribute("normal",new xe(d,3)),this.setAttribute("uv",new xe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ys(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ss extends De{constructor(e=1,s=1,r=1,o=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:s,widthSegments:r,heightSegments:o};let h=e/2,u=s/2,d=Math.floor(r),f=Math.floor(o),p=d+1,m=f+1,v=e/d,_=s/f,x=[],M=[],w=[],R=[];for(let y=0;y<m;y++){let S=y*_-u;for(let P=0;P<p;P++){let I=P*v-h;M.push(I,-S,0),w.push(0,0,1),R.push(P/d),R.push(1-y/f)}}for(let y=0;y<f;y++)for(let S=0;S<d;S++){let P=S+p*y,I=S+p*(y+1),C=S+1+p*(y+1),L=S+1+p*y;x.push(P,I,L),x.push(I,C,L)}this.setIndex(x),this.setAttribute("position",new xe(M,3)),this.setAttribute("normal",new xe(w,3)),this.setAttribute("uv",new xe(R,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ss(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ms extends De{constructor(e=0.5,s=1,r=32,o=1,h=0,u=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:s,thetaSegments:r,phiSegments:o,thetaStart:h,thetaLength:u},r=Math.max(3,r),o=Math.max(1,o);let d=[],f=[],p=[],m=[],v=e,_=(s-e)/o,x=new G,M=new It;for(let w=0;w<=o;w++){for(let R=0;R<=r;R++){let y=h+R/r*u;x.x=v*Math.cos(y),x.y=v*Math.sin(y),f.push(x.x,x.y,x.z),p.push(0,0,1),M.x=(x.x/s+1)/2,M.y=(x.y/s+1)/2,m.push(M.x,M.y)}v+=_}for(let w=0;w<o;w++){let R=w*(r+1);for(let y=0;y<r;y++){let S=y+R,P=S,I=S+r+1,C=S+r+2,L=S+1;d.push(P,I,L),d.push(I,C,L)}}this.setIndex(d),this.setAttribute("position",new xe(f,3)),this.setAttribute("normal",new xe(p,3)),this.setAttribute("uv",new xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ms(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class mn extends De{constructor(e=1,s=32,r=16,o=0,h=Math.PI*2,u=0,d=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:s,heightSegments:r,phiStart:o,phiLength:h,thetaStart:u,thetaLength:d},s=Math.max(3,Math.floor(s)),r=Math.max(2,Math.floor(r));let f=Math.min(u+d,Math.PI),p=0,m=[],v=new G,_=new G,x=[],M=[],w=[],R=[];for(let y=0;y<=r;y++){let S=[],P=y/r,I=u+P*d,C=e*Math.cos(I),L=Math.sqrt(e*e-C*C),F=0;if(y===0&&u===0)F=0.5/s;else if(y===r&&f===Math.PI)F=-0.5/s;for(let b=0;b<=s;b++){let A=b/s,B=o+A*h;v.x=-L*Math.cos(B),v.y=C,v.z=L*Math.sin(B),M.push(v.x,v.y,v.z),_.copy(v).normalize(),w.push(_.x,_.y,_.z),R.push(A+F,1-P),S.push(p++)}m.push(S)}for(let y=0;y<r;y++)for(let S=0;S<s;S++){let P=m[y][S+1],I=m[y][S],C=m[y+1][S],L=m[y+1][S+1];if(y!==0||u>0)x.push(P,I,L);if(y!==r-1||f<Math.PI)x.push(I,C,L)}this.setIndex(x),this.setAttribute("position",new xe(M,3)),this.setAttribute("normal",new xe(w,3)),this.setAttribute("uv",new xe(R,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function fi(e){let s={};for(let r in e){s[r]={};for(let o in e[r]){let h=e[r][o];if(kl(h))if(h.isRenderTargetTexture)Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),s[r][o]=null;else s[r][o]=h.clone();else if(Array.isArray(h))if(kl(h[0])){let u=[];for(let d=0,f=h.length;d<f;d++)u[d]=h[d].clone();s[r][o]=u}else s[r][o]=h.slice();else s[r][o]=h}}return s}function He(e){let s={};for(let r=0;r<e.length;r++){let o=fi(e[r]);for(let h in o)s[h]=o[h]}return s}function kl(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ou(e){let s=[];for(let r=0;r<e.length;r++)s.push(e[r].clone());return s}function Po(e){let s=e.getRenderTarget();if(s===null)return e.outputColorSpace;if(s.isXRRenderTarget===!0)return s.texture.colorSpace;return jt.workingColorSpace}var jc={clone:fi,merge:He},Bu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class on extends yn{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bu,this.fragmentShader=zu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fi(e.uniforms),this.uniformsGroups=Ou(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let s=super.toJSON(e);s.glslVersion=this.glslVersion,s.uniforms={};for(let o in this.uniforms){let u=this.uniforms[o].value;if(u&&u.isTexture)s.uniforms[o]={type:"t",value:u.toJSON(e).uuid};else if(u&&u.isColor)s.uniforms[o]={type:"c",value:u.getHex()};else if(u&&u.isVector2)s.uniforms[o]={type:"v2",value:u.toArray()};else if(u&&u.isVector3)s.uniforms[o]={type:"v3",value:u.toArray()};else if(u&&u.isVector4)s.uniforms[o]={type:"v4",value:u.toArray()};else if(u&&u.isMatrix3)s.uniforms[o]={type:"m3",value:u.toArray()};else if(u&&u.isMatrix4)s.uniforms[o]={type:"m4",value:u.toArray()};else s.uniforms[o]={value:u}}if(Object.keys(this.defines).length>0)s.defines=this.defines;s.vertexShader=this.vertexShader,s.fragmentShader=this.fragmentShader,s.lights=this.lights,s.clipping=this.clipping;let r={};for(let o in this.extensions)if(this.extensions[o]===!0)r[o]=!0;if(Object.keys(r).length>0)s.extensions=r;return s}fromJSON(e,s){if(super.fromJSON(e,s),e.uniforms!==void 0)for(let r in e.uniforms){let o=e.uniforms[r];switch(this.uniforms[r]={},o.type){case"t":this.uniforms[r].value=s[o.value]||null;break;case"c":this.uniforms[r].value=new Wt().setHex(o.value);break;case"v2":this.uniforms[r].value=new It().fromArray(o.value);break;case"v3":this.uniforms[r].value=new G().fromArray(o.value);break;case"v4":this.uniforms[r].value=new ge().fromArray(o.value);break;case"m3":this.uniforms[r].value=new Gt().fromArray(o.value);break;case"m4":this.uniforms[r].value=new oe().fromArray(o.value);break;default:this.uniforms[r].value=o.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let r in e.extensions)this.extensions[r]=e.extensions[r];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class Io extends on{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class qi extends yn{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Lo extends yn{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Do extends yn{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Li(e,s){if(!e||e.constructor===s)return e;if(typeof s.BYTES_PER_ELEMENT==="number")return new s(e);return Array.prototype.slice.call(e)}function rr(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class pi{constructor(e,s,r,o){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=o!==void 0?o:new s.constructor(r),this.sampleValues=s,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(e){let s=this.parameterPositions,r=this._cachedIndex,o=s[r],h=s[r-1];n:{t:{let u;e:{i:if(!(e<o)){for(let d=r+2;;){if(o===void 0){if(e<h)break i;return r=s.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===d)break;if(h=o,o=s[++r],e<o)break t}u=s.length;break e}if(!(e>=h)){let d=s[1];if(e<d)r=2,h=d;for(let f=r-2;;){if(h===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===f)break;if(o=h,h=s[--r-1],e>=h)break t}u=r,r=0;break e}break n}while(r<u){let d=r+u>>>1;if(e<s[d])u=d;else r=d+1}if(o=s[r],h=s[r-1],h===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===void 0)return r=s.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,h,o)}return this.interpolate_(r,h,e,o)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,h=e*o;for(let u=0;u!==o;++u)s[u]=r[h+u];return s}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class No extends pi{constructor(e,s,r,o){super(e,s,r,o);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,s,r){let o=this.parameterPositions,h=e-2,u=e+1,d=o[h],f=o[u];if(d===void 0)switch(this.getSettings_().endingStart){case 2401:h=e,d=2*s-r;break;case 2402:h=o.length-2,d=s+o[h]-o[h+1];break;default:h=e,d=r}if(f===void 0)switch(this.getSettings_().endingEnd){case 2401:u=e,f=2*r-s;break;case 2402:u=1,f=r+o[1]-o[0];break;default:u=e-1,f=s}let p=(r-s)*0.5,m=this.valueSize;this._weightPrev=p/(s-d),this._weightNext=p/(f-r),this._offsetPrev=h*m,this._offsetNext=u*m}interpolate_(e,s,r,o){let h=this.resultBuffer,u=this.sampleValues,d=this.valueSize,f=e*d,p=f-d,m=this._offsetPrev,v=this._offsetNext,_=this._weightPrev,x=this._weightNext,M=(r-s)/(o-s),w=M*M,R=w*M,y=-_*R+2*_*w-_*M,S=(1+_)*R+(-1.5-2*_)*w+(-0.5+_)*M+1,P=(-1-x)*R+(1.5+x)*w+0.5*M,I=x*R-x*w;for(let C=0;C!==d;++C)h[C]=y*u[m+C]+S*u[p+C]+P*u[f+C]+I*u[v+C];return h}}class Uo extends pi{constructor(e,s,r,o){super(e,s,r,o)}interpolate_(e,s,r,o){let h=this.resultBuffer,u=this.sampleValues,d=this.valueSize,f=e*d,p=f-d,m=(r-s)/(o-s),v=1-m;for(let _=0;_!==d;++_)h[_]=u[p+_]*v+u[f+_]*m;return h}}class Fo extends pi{constructor(e,s,r,o){super(e,s,r,o)}interpolate_(e){return this.copySampleValue_(e-1)}}class Oo extends pi{interpolate_(e,s,r,o){let h=this.resultBuffer,u=this.sampleValues,d=this.valueSize,f=e*d,p=f-d,m=this.inTangents,v=this.outTangents;if(!m||!v){let M=(r-s)/(o-s),w=1-M;for(let R=0;R!==d;++R)h[R]=u[p+R]*w+u[f+R]*M;return h}let _=d*2,x=e-1;for(let M=0;M!==d;++M){let w=u[p+M],R=u[f+M],y=x*_+M*2,S=v[y],P=v[y+1],I=e*_+M*2,C=m[I],L=m[I+1],F=Gu(r,s,S,C,o);h[M]=Qc(F,w,P,L,R)}return h}}function Qc(e,s,r,o,h){let u=1-e;return u*u*u*s+3*u*u*e*r+3*u*e*e*o+e*e*e*h}function ku(e,s,r,o,h){let u=1-e;return 3*u*u*(r-s)+6*u*e*(o-r)+3*e*e*(h-o)}function Gu(e,s,r,o,h){let u=(e-s)/(h-s);for(let d=0;d<8;d++){let f=Qc(u,s,r,o,h)-e;if(Math.abs(f)<0.0000000001)break;let p=ku(u,s,r,o,h);if(Math.abs(p)<0.0000000001)break;u=Math.max(0,Math.min(1,u-f/p))}return u}class ln{constructor(e,s,r,o){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(s===void 0||s.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Li(s,this.TimeBufferType),this.values=Li(r,this.ValueBufferType),this.setInterpolation(o||this.DefaultInterpolation)}static toJSON(e){let s=e.constructor,r;if(s.toJSON!==this.toJSON)r=s.toJSON(e);else{r={name:e.name,times:Li(e.times,Array),values:Li(e.values,Array)};let o=e.getInterpolation();if(o!==e.DefaultInterpolation)r.interpolation=o;if(rr(e.settings))r.settings={inTangents:Li(e.settings.inTangents,Array),outTangents:Li(e.settings.outTangents,Array)}}return r.type=e.ValueTypeName,r}InterpolantFactoryMethodDiscrete(e){return new Fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new No(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let s=new Oo(this.times,this.values,this.getValueSize(),e);if(this.settings)s.inTangents=this.settings.inTangents,s.outTangents=this.settings.outTangents;return s}setInterpolation(e){let s;switch(e){case 2300:s=this.InterpolantFactoryMethodDiscrete;break;case 2301:s=this.InterpolantFactoryMethodLinear;break;case 2302:s=this.InterpolantFactoryMethodSmooth;break;case 2303:s=this.InterpolantFactoryMethodBezier;break}if(s===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(r);return Bt("KeyframeTrack:",r),this}return this.createInterpolant=s,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let s=this.times;for(let r=0,o=s.length;r!==o;++r)s[r]+=e;if(rr(this.settings))Gl(this.settings.inTangents,e),Gl(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let s=this.times;for(let r=0,o=s.length;r!==o;++r)s[r]*=e;if(rr(this.settings))Hl(this.settings.inTangents,e),Hl(this.settings.outTangents,e)}return this}trim(e,s){let r=this.times,o=r.length,h=0,u=o-1;while(h!==o&&r[h]<e)++h;while(u!==-1&&r[u]>s)--u;if(++u,h!==0||u!==o){if(h>=u)u=Math.max(u,1),h=u-1;let d=this.getValueSize();this.times=r.slice(h,u),this.values=this.values.slice(h*d,u*d)}return this}validate(){let e=!0,s=this.getValueSize();if(s-Math.floor(s)!==0)zt("KeyframeTrack: Invalid value size in track.",this),e=!1;let r=this.times,o=this.values,h=r.length;if(h===0)zt("KeyframeTrack: Track is empty.",this),e=!1;let u=null;for(let d=0;d!==h;d++){let f=r[d];if(typeof f==="number"&&isNaN(f)){zt("KeyframeTrack: Time is not a valid number.",this,d,f),e=!1;break}if(u!==null&&u>f){zt("KeyframeTrack: Out of order keys.",this,d,f,u),e=!1;break}u=f}if(o!==void 0){if(iu(o))for(let d=0,f=o.length;d!==f;++d){let p=o[d];if(isNaN(p)){zt("KeyframeTrack: Value is not a valid number.",this,d,p),e=!1;break}}}return e}optimize(){let e=this.times.slice(),s=this.values.slice(),r=this.getValueSize(),o=this.getInterpolation()===2302,h=e.length-1,u=1;for(let d=1;d<h;++d){let f=!1,p=e[d],m=e[d+1];if(p!==m&&(d!==1||p!==e[0]))if(!o){let v=d*r,_=v-r,x=v+r;for(let M=0;M!==r;++M){let w=s[v+M];if(w!==s[_+M]||w!==s[x+M]){f=!0;break}}}else f=!0;if(f){if(d!==u){e[u]=e[d];let v=d*r,_=u*r;for(let x=0;x!==r;++x)s[_+x]=s[v+x]}++u}}if(h>0){e[u]=e[h];for(let d=h*r,f=u*r,p=0;p!==r;++p)s[f+p]=s[d+p];++u}if(u!==e.length)this.times=e.slice(0,u),this.values=s.slice(0,u*r);else this.times=e,this.values=s;return this}clone(){let e=this.times.slice(),s=this.values.slice(),o=new this.constructor(this.name,e,s);if(o.createInterpolant=this.createInterpolant,rr(this.settings))o.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return o}}function Gl(e,s){for(let r=0,o=e.length;r!==o;r+=2)e[r]+=s}function Hl(e,s){for(let r=0,o=e.length;r!==o;r+=2)e[r]*=s}ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=2301;class mi extends ln{constructor(e,s,r){super(e,s,r)}}mi.prototype.ValueTypeName="bool";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=2300;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;class Bo extends ln{constructor(e,s,r,o){super(e,s,r,o)}}Bo.prototype.ValueTypeName="color";class zo extends ln{constructor(e,s,r,o){super(e,s,r,o)}}zo.prototype.ValueTypeName="number";class ko extends pi{constructor(e,s,r,o){super(e,s,r,o)}interpolate_(e,s,r,o){let h=this.resultBuffer,u=this.sampleValues,d=this.valueSize,f=(r-s)/(o-s),p=e*d;for(let m=p+d;p!==m;p+=4)rn.slerpFlat(h,0,u,p-d,u,p,f);return h}}class Dr extends ln{constructor(e,s,r,o){super(e,s,r,o)}InterpolantFactoryMethodLinear(e){return new ko(this.times,this.values,this.getValueSize(),e)}}Dr.prototype.ValueTypeName="quaternion";Dr.prototype.InterpolantFactoryMethodSmooth=void 0;class gi extends ln{constructor(e,s,r){super(e,s,r)}}gi.prototype.ValueTypeName="string";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=2300;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;class Go extends ln{constructor(e,s,r,o){super(e,s,r,o)}}Go.prototype.ValueTypeName="vector";var lr={enabled:!1,files:{},add:function(e,s){if(this.enabled===!1)return;if(Wl(e))return;this.files[e]=s},get:function(e){if(this.enabled===!1)return;if(Wl(e))return;return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Wl(e){try{let s=e.slice(e.indexOf(":")+1);return new URL(s).protocol==="blob:"}catch(s){return!1}}class bs{constructor(e,s,r){let o=this,h=!1,u=0,d=0,f=void 0,p=[];this.onStart=void 0,this.onLoad=e,this.onProgress=s,this.onError=r,this._abortController=null,this.itemStart=function(m){if(d++,h===!1){if(o.onStart!==void 0)o.onStart(m,u,d)}h=!0},this.itemEnd=function(m){if(u++,o.onProgress!==void 0)o.onProgress(m,u,d);if(u===d){if(h=!1,o.onLoad!==void 0)o.onLoad()}},this.itemError=function(m){if(o.onError!==void 0)o.onError(m)},this.resolveURL=function(m){if(m=m.normalize("NFC"),f)return f(m);return m},this.setURLModifier=function(m){return f=m,this},this.addHandler=function(m,v){return p.push(m,v),this},this.removeHandler=function(m){let v=p.indexOf(m);if(v!==-1)p.splice(v,2);return this},this.getHandler=function(m){for(let v=0,_=p.length;v<_;v+=2){let x=p[v],M=p[v+1];if(x.global)x.lastIndex=0;if(x.test(m))return M}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var th=new bs;class Es{constructor(e){if(this.manager=e!==void 0?e:th,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,s){let r=this;return new Promise(function(o,h){r.load(e,o,s,h)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Es.DEFAULT_MATERIAL_NAME="__DEFAULT";var Di=new WeakMap;class Ho extends Es{constructor(e){super(e)}load(e,s,r,o){if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let h=this,u=lr.get(`image:${e}`);if(u!==void 0){if(u.complete===!0)h.manager.itemStart(e),setTimeout(function(){if(s)s(u);h.manager.itemEnd(e)},0);else{let v=Di.get(u);if(v===void 0)v=[],Di.set(u,v);v.push({onLoad:s,onError:o})}return u}let d=Oi("img");function f(){if(m(),s)s(this);let v=Di.get(this)||[];for(let _=0;_<v.length;_++){let x=v[_];if(x.onLoad)x.onLoad(this)}Di.delete(this),h.manager.itemEnd(e)}function p(v){if(m(),o)o(v);lr.remove(`image:${e}`);let _=Di.get(this)||[];for(let x=0;x<_.length;x++){let M=_[x];if(M.onError)M.onError(v)}Di.delete(this),h.manager.itemError(e),h.manager.itemEnd(e)}function m(){d.removeEventListener("load",f,!1),d.removeEventListener("error",p,!1)}if(d.addEventListener("load",f,!1),d.addEventListener("error",p,!1),e.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)d.crossOrigin=this.crossOrigin}return lr.add(`image:${e}`,d),h.manager.itemStart(e),d.fetchPriority=this.priority,d.src=e,d}}class Ts extends Es{constructor(e){super(e)}load(e,s,r,o){let h=new Ie,u=new Ho(this.manager);return u.setPriority(this.priority),u.setCache(this.cache),u.setCrossOrigin(this.crossOrigin),u.setPath(this.path),u.load(e,function(d){if(h.image=d,h.needsUpdate=!0,s!==void 0)s(h)},r,o),h}}class Nr extends Le{static registerNode(e){this.prototype._lightNode=e}constructor(e,s=1){super();this.isLight=!0,this.type="Light",this.color=new Wt(e),this.intensity=s}copy(e,s){return super.copy(e,s),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let s=super.toJSON(e);return s.object.color=this.color.getHex(),s.object.intensity=this.intensity,s}}var ga=new oe,Vl=new G,Xl=new G;class Wo{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ri,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let s=this.camera;Vl.setFromMatrixPosition(e.matrixWorld),s.position.copy(Vl),Xl.setFromMatrixPosition(e.target.matrixWorld),s.lookAt(Xl),s.updateMatrixWorld(),this._updateMatrix(s,this.matrix,this._frustum)}_updateMatrix(e,s,r,o){ga.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(ga,e.coordinateSystem,e.reversedDepth);let h=this._frameExtents,u=o?o.z/h.x:1,d=o?o.w/h.y:1,f=o?o.x/h.x:0,p=o?o.y/h.y:0;if(e.coordinateSystem===2001||e.reversedDepth)s.set(0.5*u,0,0,0.5*u+f,0,0.5*d,0,0.5*d+p,0,0,1,0,0,0,0,1);else s.set(0.5*u,0,0,0.5*u+f,0,0.5*d,0,0.5*d+p,0,0,0.5,0.5,0,0,0,1);s.multiply(ga)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var ar=new G,or=new rn,gn=new G;class Ur extends Le{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,s){return super.copy(e,s),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(ar,or,gn),gn.x===1&&gn.y===1&&gn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(ar,or,gn.set(1,1,1)).invert()}updateWorldMatrix(e,s,r=!1){if(super.updateWorldMatrix(e,s,r),this.matrixWorld.decompose(ar,or,gn),gn.x===1&&gn.y===1&&gn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(ar,or,gn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var zn=new G,ql=new It,Yl=new It;class Xe extends Ur{constructor(e=50,s=1,r=0.1,o=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=s,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,s){return super.copy(e,s),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let s=0.5*this.getFilmHeight()/e;this.fov=zi*2*Math.atan(s),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ss*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return zi*2*Math.atan(Math.tan(ss*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,s,r){zn.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),s.set(zn.x,zn.y).multiplyScalar(-e/zn.z),zn.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),r.set(zn.x,zn.y).multiplyScalar(-e/zn.z)}getViewSize(e,s){return this.getViewBounds(e,ql,Yl),s.subVectors(Yl,ql)}setViewOffset(e,s,r,o,h,u){if(this.aspect=e/s,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=s,this.view.offsetX=r,this.view.offsetY=o,this.view.width=h,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,s=e*Math.tan(ss*0.5*this.fov)/this.zoom,r=2*s,o=this.aspect*r,h=-0.5*o,u=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:f,fullHeight:p}=u;h+=u.offsetX*o/f,s-=u.offsetY*r/p,o*=u.width/f,r*=u.height/p}let d=this.filmOffset;if(d!==0)h+=e*d/this.getFilmWidth();this.projectionMatrix.makePerspective(h,h+o,s,s-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let s=super.toJSON(e);if(s.object.fov=this.fov,s.object.zoom=this.zoom,s.object.near=this.near,s.object.far=this.far,s.object.focus=this.focus,s.object.aspect=this.aspect,this.view!==null)s.object.view=Object.assign({},this.view);return s.object.filmGauge=this.filmGauge,s.object.filmOffset=this.filmOffset,s}}class eh extends Wo{constructor(){super(new Xe(90,1,0.5,500));this.isPointLightShadow=!0}}class Fr extends Nr{constructor(e,s,r=0,o=2){super(e,s);this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=o,this.shadow=new eh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,s){return super.copy(e,s),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let s=super.toJSON(e);return s.object.distance=this.distance,s.object.decay=this.decay,s.object.shadow=this.shadow.toJSON(),s}}class Vo extends Ur{constructor(e=-1,s=1,r=1,o=-1,h=0.1,u=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=s,this.top=r,this.bottom=o,this.near=h,this.far=u,this.updateProjectionMatrix()}copy(e,s){return super.copy(e,s),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,s,r,o,h,u){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=s,this.view.offsetX=r,this.view.offsetY=o,this.view.width=h,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),s=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2,h=r-e,u=r+e,d=o+s,f=o-s;if(this.view!==null&&this.view.enabled){let p=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;h+=p*this.view.offsetX,u=h+p*this.view.width,d-=m*this.view.offsetY,f=d-m*this.view.height}this.projectionMatrix.makeOrthographic(h,u,d,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let s=super.toJSON(e);if(s.object.zoom=this.zoom,s.object.left=this.left,s.object.right=this.right,s.object.top=this.top,s.object.bottom=this.bottom,s.object.near=this.near,s.object.far=this.far,this.view!==null)s.object.view=Object.assign({},this.view);return s}}class Or extends Nr{constructor(e,s){super(e,s);this.isAmbientLight=!0,this.type="AmbientLight"}}var Ni=-90,Ui=1;class ws extends Le{constructor(e,s,r){super();this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let o=new Xe(Ni,Ui,e,s);o.layers=this.layers,this.add(o);let h=new Xe(Ni,Ui,e,s);h.layers=this.layers,this.add(h);let u=new Xe(Ni,Ui,e,s);u.layers=this.layers,this.add(u);let d=new Xe(Ni,Ui,e,s);d.layers=this.layers,this.add(d);let f=new Xe(Ni,Ui,e,s);f.layers=this.layers,this.add(f);let p=new Xe(Ni,Ui,e,s);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){let e=this.coordinateSystem,s=this.children.concat(),[r,o,h,u,d,f]=s;for(let p of s)this.remove(p);if(e===2000)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),h.up.set(0,0,-1),h.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===2001)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),h.up.set(0,0,1),h.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let p of s)this.add(p),p.updateMatrixWorld()}update(e,s){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:o}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[h,u,d,f,p,m]=this.children,v=e.getRenderTarget(),_=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;let w=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let R=!1;if(e.isWebGLRenderer===!0)R=e.state.buffers.depth.getReversed();else R=e.reversedDepthBuffer;if(e.setRenderTarget(r,0,o),R&&e.autoClear===!1)e.clearDepth();if(e.render(s,h),e.setRenderTarget(r,1,o),R&&e.autoClear===!1)e.clearDepth();if(e.render(s,u),e.setRenderTarget(r,2,o),R&&e.autoClear===!1)e.clearDepth();if(e.render(s,d),e.setRenderTarget(r,3,o),R&&e.autoClear===!1)e.clearDepth();if(e.render(s,f),e.setRenderTarget(r,4,o),R&&e.autoClear===!1)e.clearDepth();if(e.render(s,p),r.texture.mipmapsAutoUpdate=w,e.setRenderTarget(r,5,o),R&&e.autoClear===!1)e.clearDepth();e.render(s,m),e.setRenderTarget(v,_,x),e.xr.enabled=M,r.texture.needsPMREMUpdate=!0}}class Xo extends Xe{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var qo="\\[\\]\\.:\\/",Hu=new RegExp("["+qo+"]","g"),Yo="[^"+qo+"]",Wu="[^"+qo.replace("\\.","")+"]",Vu=/((?:WC+[\/:])*)/.source.replace("WC",Yo),Xu=/(WCOD+)?/.source.replace("WCOD",Wu),qu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yo),Yu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yo),Zu=new RegExp("^"+Vu+Xu+qu+Yu+"$"),Ju=["material","materials","bones","map"];class nh{constructor(e,s,r){let o=r||se.parseTrackName(s);this._targetGroup=e,this._bindings=e.subscribe_(s,o)}getValue(e,s){this.bind();let r=this._targetGroup.nCachedObjects_,o=this._bindings[r];if(o!==void 0)o.getValue(e,s)}setValue(e,s){let r=this._bindings;for(let o=this._targetGroup.nCachedObjects_,h=r.length;o!==h;++o)r[o].setValue(e,s)}bind(){let e=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=e.length;s!==r;++s)e[s].bind()}unbind(){let e=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=e.length;s!==r;++s)e[s].unbind()}}class se{constructor(e,s,r){this.path=s,this.parsedPath=r||se.parseTrackName(s),this.node=se.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,s,r){if(!(e&&e.isAnimationObjectGroup))return new se(e,s,r);else return new se.Composite(e,s,r)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hu,"")}static parseTrackName(e){let s=Zu.exec(e);if(s===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let r={nodeName:s[2],objectName:s[3],objectIndex:s[4],propertyName:s[5],propertyIndex:s[6]},o=r.nodeName&&r.nodeName.lastIndexOf(".");if(o!==void 0&&o!==-1){let h=r.nodeName.substring(o+1);if(Ju.indexOf(h)!==-1)r.nodeName=r.nodeName.substring(0,o),r.objectName=h}if(r.propertyName===null||r.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return r}static findNode(e,s){if(s===void 0||s===""||s==="."||s===-1||s===e.name||s===e.uuid)return e;if(e.skeleton){let r=e.skeleton.getBoneByName(s);if(r!==void 0)return r}if(e.children){let r=function(h){for(let u=0;u<h.length;u++){let d=h[u];if(d.name===s||d.uuid===s)return d;let f=r(d.children);if(f)return f}return null},o=r(e.children);if(o)return o}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,s){e[s]=this.targetObject[this.propertyName]}_getValue_array(e,s){let r=this.resolvedProperty;for(let o=0,h=r.length;o!==h;++o)e[s++]=r[o]}_getValue_arrayElement(e,s){e[s]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,s){this.resolvedProperty.toArray(e,s)}_setValue_direct(e,s){this.targetObject[this.propertyName]=e[s]}_setValue_direct_setNeedsUpdate(e,s){this.targetObject[this.propertyName]=e[s],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,s){this.targetObject[this.propertyName]=e[s],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,s){let r=this.resolvedProperty;for(let o=0,h=r.length;o!==h;++o)r[o]=e[s++]}_setValue_array_setNeedsUpdate(e,s){let r=this.resolvedProperty;for(let o=0,h=r.length;o!==h;++o)r[o]=e[s++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,s){let r=this.resolvedProperty;for(let o=0,h=r.length;o!==h;++o)r[o]=e[s++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,s){this.resolvedProperty[this.propertyIndex]=e[s]}_setValue_arrayElement_setNeedsUpdate(e,s){this.resolvedProperty[this.propertyIndex]=e[s],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,s){this.resolvedProperty[this.propertyIndex]=e[s],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,s){this.resolvedProperty.fromArray(e,s)}_setValue_fromArray_setNeedsUpdate(e,s){this.resolvedProperty.fromArray(e,s),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,s){this.resolvedProperty.fromArray(e,s),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,s){this.bind(),this.getValue(e,s)}_setValue_unbound(e,s){this.bind(),this.setValue(e,s)}bind(){let e=this.node,s=this.parsedPath,{objectName:r,propertyName:o,propertyIndex:h}=s;if(!e)e=se.findNode(this.rootNode,s.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let p=s.objectIndex;switch(r){case"materials":if(!e.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let m=0;m<e.length;m++)if(e[m].name===p){p=m;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[r]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[r]}if(p!==void 0){if(e[p]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[p]}}let u=e[o];if(u===void 0){let p=s.nodeName;zt("PropertyBinding: Trying to update property for track: "+p+"."+o+" but it wasn't found.",e);return}let d=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)d=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)d=this.Versioning.MatrixWorldNeedsUpdate;let f=this.BindingType.Direct;if(h!==void 0){if(o==="morphTargetInfluences"){if(!e.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[h]!==void 0)h=e.morphTargetDictionary[h]}f=this.BindingType.ArrayElement,this.resolvedProperty=u,this.propertyIndex=h}else if(u.fromArray!==void 0&&u.toArray!==void 0)f=this.BindingType.HasFromToArray,this.resolvedProperty=u;else if(Array.isArray(u))f=this.BindingType.EntireArray,this.resolvedProperty=u;else this.propertyName=o;this.getValue=this.GetterByBindingType[f],this.setValue=this.SetterByBindingTypeAndVersioning[f][d]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}se.Composite=nh;se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};se.prototype.GetterByBindingType=[se.prototype._getValue_direct,se.prototype._getValue_array,se.prototype._getValue_arrayElement,se.prototype._getValue_toArray];se.prototype.SetterByBindingTypeAndVersioning=[[se.prototype._setValue_direct,se.prototype._setValue_direct_setNeedsUpdate,se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[se.prototype._setValue_array,se.prototype._setValue_array_setNeedsUpdate,se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[se.prototype._setValue_arrayElement,se.prototype._setValue_arrayElement_setNeedsUpdate,se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[se.prototype._setValue_fromArray,se.prototype._setValue_fromArray_setNeedsUpdate,se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s_=new Float32Array(1);var Zl=new oe;class Br{constructor(e,s,r=0,o=1/0){this.ray=new Zn(e,s),this.near=r,this.far=o,this.camera=null,this.layers=new ms,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,s){this.ray.set(e,s)}setFromCamera(e,s){if(s.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(s.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(s).sub(this.ray.origin).normalize(),this.camera=s;else if(s.isOrthographicCamera)this.ray.origin.set(e.x,e.y,s.projectionMatrix.elements[14]).unproject(s),this.ray.direction.set(0,0,-1).transformDirection(s.matrixWorld),this.camera=s;else zt("Raycaster: Unsupported camera type: "+s.type)}setFromXRController(e){return Zl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zl),this}intersectObject(e,s=!0,r=[]){return xa(e,this,r,s),r.sort(Jl),r}intersectObjects(e,s=!0,r=[]){for(let o=0,h=e.length;o<h;o++)xa(e[o],this,r,s);return r.sort(Jl),r}}function Jl(e,s){return e.distance-s.distance}function xa(e,s,r,o){let h=!0;if(e.layers.test(s.layers)){if(e.raycast(s,r)===!1)h=!1}if(h===!0&&o===!0){let u=e.children;for(let d=0,f=u.length;d<f;d++)xa(u[d],s,r,!0)}}class As{constructor(e=1,s=0,r=0){this.radius=e,this.phi=s,this.theta=r}set(e,s,r){return this.radius=e,this.phi=s,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Zt(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,s,r){if(this.radius=Math.sqrt(e*e+s*s+r*r),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(e,r),this.phi=Math.acos(Zt(s/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class ih{static{this.prototype.isMatrix2=!0}constructor(e,s,r,o){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,s,r,o)}identity(){return this.set(1,0,0,1),this}fromArray(e,s=0){for(let r=0;r<4;r++)this.elements[r]=e[r+s];return this}set(e,s,r,o){let h=this.elements;return h[0]=e,h[2]=s,h[1]=r,h[3]=o,this}}class zr extends vn{constructor(e,s=null){super();this.object=e,this.domElement=s,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(this.domElement!==null)this.disconnect();this.domElement=e}disconnect(){}dispose(){}update(){}}function Zo(e,s,r,o){let h=$u(o);switch(r){case 1021:return e*s;case 1028:return e*s/h.components*h.byteLength;case 1029:return e*s/h.components*h.byteLength;case 1030:return e*s*2/h.components*h.byteLength;case 1031:return e*s*2/h.components*h.byteLength;case 1022:return e*s*3/h.components*h.byteLength;case 1023:return e*s*4/h.components*h.byteLength;case 1033:return e*s*4/h.components*h.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((s+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((s+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(s,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(s,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((s+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((s+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((s+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((s+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((s+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((s+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((s+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((s+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((s+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((s+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((s+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((s+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((s+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((s+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((s+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((s+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(s/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(s/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(s/4)*16}throw Error(`Unable to determine texture byte length for ${r} format.`)}function $u(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)Bt("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function Th(){let e=null,s=!1,r=null,o=null;function h(u,d){o=e.requestAnimationFrame(h),r(u,d)}return{start:function(){if(s===!0)return;if(r===null)return;if(e===null)return;o=e.requestAnimationFrame(h),s=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(o);s=!1},setAnimationLoop:function(u){r=u},setContext:function(u){e=u}}}function Ku(e){let s=new WeakMap;function r(f,p){let{array:m,usage:v}=f,_=m.byteLength,x=e.createBuffer();e.bindBuffer(p,x),e.bufferData(p,m,v),f.onUploadCallback();let M;if(m instanceof Float32Array)M=e.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)M=e.HALF_FLOAT;else if(m instanceof Uint16Array)if(f.isFloat16BufferAttribute)M=e.HALF_FLOAT;else M=e.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=e.SHORT;else if(m instanceof Uint32Array)M=e.UNSIGNED_INT;else if(m instanceof Int32Array)M=e.INT;else if(m instanceof Int8Array)M=e.BYTE;else if(m instanceof Uint8Array)M=e.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:f.version,size:_}}function o(f,p,m){let{array:v,updateRanges:_}=p;if(e.bindBuffer(m,f),_.length===0)e.bufferSubData(m,0,v);else{_.sort((M,w)=>M.start-w.start);let x=0;for(let M=1;M<_.length;M++){let w=_[x],R=_[M];if(R.start<=w.start+w.count+1)w.count=Math.max(w.count,R.start+R.count-w.start);else++x,_[x]=R}_.length=x+1;for(let M=0,w=_.length;M<w;M++){let R=_[M];e.bufferSubData(m,R.start*v.BYTES_PER_ELEMENT,v,R.start,R.count)}p.clearUpdateRanges()}p.onUploadCallback()}function h(f){if(f.isInterleavedBufferAttribute)f=f.data;return s.get(f)}function u(f){if(f.isInterleavedBufferAttribute)f=f.data;let p=s.get(f);if(p)e.deleteBuffer(p.buffer),s.delete(f)}function d(f,p){if(f.isInterleavedBufferAttribute)f=f.data;if(f.isGLBufferAttribute){let v=s.get(f);if(!v||v.version<f.version)s.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}let m=s.get(f);if(m===void 0)s.set(f,r(f,p));else if(m.version<f.version){if(m.size!==f.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");o(m.buffer,f,p),m.version=f.version}}return{get:h,remove:u,update:d}}var ju=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qu=`#ifdef USE_ALPHAHASH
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
#endif`,td=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ed=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,id=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sd=`#ifdef USE_AOMAP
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
#endif`,rd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ad=`#ifdef USE_BATCHING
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
#endif`,od=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ld=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ud=`#ifdef USE_IRIDESCENCE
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
#endif`,dd=`#ifdef USE_BUMPMAP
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
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_d=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sd=`#define PI 3.141592653589793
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
} // validated`,Md=`vec3 transformedNormal = objectNormal;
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
#endif`,bd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ed=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Td=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ad="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cd=`#ifdef USE_ENVMAP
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
#endif`,Pd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Id=`#ifdef USE_ENVMAP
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
#endif`,Ld=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dd=`#ifdef USE_ENVMAP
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
#endif`,Nd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ud=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Od=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bd=`#ifdef USE_GRADIENTMAP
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
}`,zd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zd=`PhysicalMaterial material;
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
#endif`,Jd=`uniform sampler2D dfgLUT;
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
}`,$d=`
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
#endif`,Kd=`#if defined( RE_IndirectDiffuse )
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
#endif`,jd=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,tf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ef=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,af=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,of=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lf=`#if defined( USE_POINTS_UV )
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
#endif`,cf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,uf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,df=`#if defined( USE_MORPHCOLORS )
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
#endif`,ff=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pf=`#ifdef USE_MORPHTARGETS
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
#endif`,mf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_f=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sf=`#ifdef USE_NORMALMAP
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
#endif`,Mf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ef=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Af=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,If=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Df=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Uf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ff=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Of=`float getShadowMask() {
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
}`,Bf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zf=`#ifdef USE_SKINNING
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
#endif`,kf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gf=`#ifdef USE_SKINNING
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
#endif`,Hf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qf=`#ifdef USE_TRANSMISSION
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
#endif`,Yf=`#ifdef USE_TRANSMISSION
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
#endif`,Zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$f=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var Kf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qf=`uniform sampler2D t2D;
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
}`,tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ep=`uniform float backgroundBlurriness;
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
}`,np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ip=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sp=`#include <common>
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
}`,rp=`#if DEPTH_PACKING == 3200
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
}`,ap=`#define DISTANCE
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
}`,op=`#define DISTANCE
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
}`,lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hp=`uniform float scale;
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
}`,up=`uniform vec3 diffuse;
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
}`,dp=`#include <common>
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
}`,fp=`uniform vec3 diffuse;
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
}`,pp=`#define LAMBERT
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
}`,mp=`#define LAMBERT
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
}`,gp=`#define MATCAP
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
}`,_p=`#define MATCAP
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
}`,xp=`#define NORMAL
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
}`,vp=`#define NORMAL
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
}`,yp=`#define PHONG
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
}`,Sp=`#define PHONG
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
}`,Mp=`#define STANDARD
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
}`,bp=`#define STANDARD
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
}`,Ep=`#define TOON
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
}`,Tp=`#define TOON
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
}`,wp=`uniform float size;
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
}`,Ap=`uniform vec3 diffuse;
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
}`,Rp=`#include <common>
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
}`,Cp=`uniform vec3 color;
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
}`,Pp=`uniform float rotation;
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
}`,Ip=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:ju,alphahash_pars_fragment:Qu,alphamap_fragment:td,alphamap_pars_fragment:ed,alphatest_fragment:nd,alphatest_pars_fragment:id,aomap_fragment:sd,aomap_pars_fragment:rd,batching_pars_vertex:ad,batching_vertex:od,begin_vertex:ld,beginnormal_vertex:cd,bsdfs:hd,iridescence_fragment:ud,bumpmap_pars_fragment:dd,clipping_planes_fragment:fd,clipping_planes_pars_fragment:pd,clipping_planes_pars_vertex:md,clipping_planes_vertex:gd,color_fragment:_d,color_pars_fragment:xd,color_pars_vertex:vd,color_vertex:yd,common:Sd,defaultnormal_vertex:Md,displacementmap_pars_vertex:bd,displacementmap_vertex:Ed,emissivemap_fragment:Td,emissivemap_pars_fragment:wd,colorspace_fragment:Ad,colorspace_pars_fragment:Rd,envmap_fragment:Cd,envmap_common_pars_fragment:Pd,envmap_pars_fragment:Id,envmap_pars_vertex:Ld,envmap_physical_pars_fragment:Wd,envmap_vertex:Dd,fog_vertex:Nd,fog_pars_vertex:Ud,fog_fragment:Fd,fog_pars_fragment:Od,gradientmap_pars_fragment:Bd,lightmap_pars_fragment:zd,lights_lambert_fragment:kd,lights_lambert_pars_fragment:Gd,lights_pars_begin:Hd,lights_toon_fragment:Vd,lights_toon_pars_fragment:Xd,lights_phong_fragment:qd,lights_phong_pars_fragment:Yd,lights_physical_fragment:Zd,lights_physical_pars_fragment:Jd,lights_fragment_begin:$d,lights_fragment_maps:Kd,lights_fragment_end:jd,lightprobes_pars_fragment:Qd,logdepthbuf_fragment:tf,logdepthbuf_pars_fragment:ef,logdepthbuf_pars_vertex:nf,logdepthbuf_vertex:sf,map_fragment:rf,map_pars_fragment:af,map_particle_fragment:of,map_particle_pars_fragment:lf,metalnessmap_fragment:cf,metalnessmap_pars_fragment:hf,morphinstance_vertex:uf,morphcolor_vertex:df,morphnormal_vertex:ff,morphtarget_pars_vertex:pf,morphtarget_vertex:mf,normal_fragment_begin:gf,normal_fragment_maps:_f,normal_pars_fragment:xf,normal_pars_vertex:vf,normal_vertex:yf,normalmap_pars_fragment:Sf,clearcoat_normal_fragment_begin:Mf,clearcoat_normal_fragment_maps:bf,clearcoat_pars_fragment:Ef,iridescence_pars_fragment:Tf,opaque_fragment:wf,packing:Af,premultiplied_alpha_fragment:Rf,project_vertex:Cf,dithering_fragment:Pf,dithering_pars_fragment:If,roughnessmap_fragment:Lf,roughnessmap_pars_fragment:Df,shadowmap_pars_fragment:Nf,shadowmap_pars_vertex:Uf,shadowmap_vertex:Ff,shadowmask_pars_fragment:Of,skinbase_vertex:Bf,skinning_pars_vertex:zf,skinning_vertex:kf,skinnormal_vertex:Gf,specularmap_fragment:Hf,specularmap_pars_fragment:Wf,tonemapping_fragment:Vf,tonemapping_pars_fragment:Xf,transmission_fragment:qf,transmission_pars_fragment:Yf,uv_pars_fragment:Zf,uv_pars_vertex:Jf,uv_vertex:$f,worldpos_vertex:Kf,background_vert:jf,background_frag:Qf,backgroundCube_vert:tp,backgroundCube_frag:ep,cube_vert:np,cube_frag:ip,depth_vert:sp,depth_frag:rp,distance_vert:ap,distance_frag:op,equirect_vert:lp,equirect_frag:cp,linedashed_vert:hp,linedashed_frag:up,meshbasic_vert:dp,meshbasic_frag:fp,meshlambert_vert:pp,meshlambert_frag:mp,meshmatcap_vert:gp,meshmatcap_frag:_p,meshnormal_vert:xp,meshnormal_frag:vp,meshphong_vert:yp,meshphong_frag:Sp,meshphysical_vert:Mp,meshphysical_frag:bp,meshtoon_vert:Ep,meshtoon_frag:Tp,points_vert:wp,points_frag:Ap,shadow_vert:Rp,shadow_frag:Cp,sprite_vert:Pp,sprite_frag:Ip},yt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new It(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Mn={basic:{uniforms:He([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:He([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:He([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:He([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:He([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:He([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:He([yt.points,yt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:He([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:He([yt.common,yt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:He([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:He([yt.sprite,yt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:He([yt.common,yt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:He([yt.lights,yt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Mn.physical={uniforms:He([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var kr={r:0,b:0,g:0},Lp=new oe,wh=new Gt;wh.set(-1,0,0,0,1,0,0,0,1);function Dp(e,s,r,o,h,u){let d=new Wt(0),f=h===!0?0:1,p,m,v=null,_=0,x=null;function M(P){let I=P.isScene===!0?P.background:null;if(I&&I.isTexture){let C=P.backgroundBlurriness>0;I=s.get(I,C)}return I}function w(P){let I=!1,C=M(P);if(C===null)y(d,f);else if(C&&C.isColor)y(C,1),I=!0;let L=e.xr.getEnvironmentBlendMode();if(L==="additive")r.buffers.color.setClear(0,0,0,1,u);else if(L==="alpha-blend")r.buffers.color.setClear(0,0,0,0,u);if(e.autoClear||I)r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function R(P,I){let C=M(I);if(C&&C.isCubeTexture){if(m===void 0)m=new be(new Xi(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:fi(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(L,F,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(m);if(m.material.uniforms.envMap.value=C,m.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(Lp.makeRotationFromEuler(I.backgroundRotation)).transpose(),C.isRenderTargetTexture===!1)m.material.uniforms.backgroundRotation.value.premultiply(wh);if(m.material.toneMapped=jt.getTransfer(C.colorSpace)!==ce,v!==C||_!==C.version||x!==e.toneMapping)m.material.needsUpdate=!0,v=C,_=C.version,x=e.toneMapping;m.layers.enableAll(),P.unshift(m,m.geometry,m.material,0,0,null)}else if(C&&C.isTexture){if(p===void 0)p=new be(new Ss(2,2),new on({name:"BackgroundMaterial",uniforms:fi(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(p);if(p.material.uniforms.t2D.value=C,p.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,p.material.toneMapped=jt.getTransfer(C.colorSpace)!==ce,C.matrixAutoUpdate===!0)C.updateMatrix();if(p.material.uniforms.uvTransform.value.copy(C.matrix),v!==C||_!==C.version||x!==e.toneMapping)p.material.needsUpdate=!0,v=C,_=C.version,x=e.toneMapping;p.layers.enableAll(),P.unshift(p,p.geometry,p.material,0,0,null)}}function y(P,I){P.getRGB(kr,Po(e)),r.buffers.color.setClear(kr.r,kr.g,kr.b,I,u)}function S(){if(m!==void 0)m.geometry.dispose(),m.material.dispose(),m=void 0;if(p!==void 0)p.geometry.dispose(),p.material.dispose(),p=void 0}return{getClearColor:function(){return d},setClearColor:function(P,I=1){d.set(P),f=I,y(d,f)},getClearAlpha:function(){return f},setClearAlpha:function(P){f=P,y(d,f)},render:w,addToRenderList:R,dispose:S}}function Np(e,s){let r=e.getParameter(e.MAX_VERTEX_ATTRIBS),o={},h=x(null),u=h,d=!1;function f(k,J,at,N,nt){let st=!1,H=_(k,N,at,J);if(u!==H)u=H,m(u.object);if(st=M(k,N,at,nt),st)w(k,N,at,nt);if(nt!==null)s.update(nt,e.ELEMENT_ARRAY_BUFFER);if(st||d){if(d=!1,C(k,J,at,N),nt!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,s.get(nt).buffer)}}function p(){return e.createVertexArray()}function m(k){return e.bindVertexArray(k)}function v(k){return e.deleteVertexArray(k)}function _(k,J,at,N){let nt=N.wireframe===!0,st=o[J.id];if(st===void 0)st={},o[J.id]=st;let H=k.isInstancedMesh===!0?k.id:0,dt=st[H];if(dt===void 0)dt={},st[H]=dt;let Q=dt[at.id];if(Q===void 0)Q={},dt[at.id]=Q;let rt=Q[nt];if(rt===void 0)rt=x(p()),Q[nt]=rt;return rt}function x(k){let J=[],at=[],N=[];for(let nt=0;nt<r;nt++)J[nt]=0,at[nt]=0,N[nt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:at,attributeDivisors:N,object:k,attributes:{},index:null}}function M(k,J,at,N){let nt=u.attributes,st=J.attributes,H=0,dt=at.getAttributes();for(let Q in dt)if(dt[Q].location>=0){let ut=nt[Q],Rt=st[Q];if(Rt===void 0){if(Q==="instanceMatrix"&&k.instanceMatrix)Rt=k.instanceMatrix;if(Q==="instanceColor"&&k.instanceColor)Rt=k.instanceColor}if(ut===void 0)return!0;if(ut.attribute!==Rt)return!0;if(Rt&&ut.data!==Rt.data)return!0;H++}if(u.attributesNum!==H)return!0;if(u.index!==N)return!0;return!1}function w(k,J,at,N){let nt={},st=J.attributes,H=0,dt=at.getAttributes();for(let Q in dt)if(dt[Q].location>=0){let ut=st[Q];if(ut===void 0){if(Q==="instanceMatrix"&&k.instanceMatrix)ut=k.instanceMatrix;if(Q==="instanceColor"&&k.instanceColor)ut=k.instanceColor}let Rt={};if(Rt.attribute=ut,ut&&ut.data)Rt.data=ut.data;nt[Q]=Rt,H++}u.attributes=nt,u.attributesNum=H,u.index=N}function R(){let k=u.newAttributes;for(let J=0,at=k.length;J<at;J++)k[J]=0}function y(k){S(k,0)}function S(k,J){let at=u.newAttributes,N=u.enabledAttributes,nt=u.attributeDivisors;if(at[k]=1,N[k]===0)e.enableVertexAttribArray(k),N[k]=1;if(nt[k]!==J)e.vertexAttribDivisor(k,J),nt[k]=J}function P(){let k=u.newAttributes,J=u.enabledAttributes;for(let at=0,N=J.length;at<N;at++)if(J[at]!==k[at])e.disableVertexAttribArray(at),J[at]=0}function I(k,J,at,N,nt,st,H){if(H===!0)e.vertexAttribIPointer(k,J,at,nt,st);else e.vertexAttribPointer(k,J,at,N,nt,st)}function C(k,J,at,N){R();let nt=N.attributes,st=at.getAttributes(),H=J.defaultAttributeValues;for(let dt in st){let Q=st[dt];if(Q.location>=0){let rt=nt[dt];if(rt===void 0){if(dt==="instanceMatrix"&&k.instanceMatrix)rt=k.instanceMatrix;if(dt==="instanceColor"&&k.instanceColor)rt=k.instanceColor}if(rt!==void 0){let ut=rt.normalized,Rt=rt.itemSize,it=s.get(rt);if(it===void 0)continue;let{buffer:ft,type:Et,bytesPerElement:Lt}=it,Ft=Et===e.INT||Et===e.UNSIGNED_INT||rt.gpuType===Ca;if(rt.isInterleavedBufferAttribute){let xt=rt.data,Nt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Xt=rt.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Vt=0;Vt<Q.locationSize;Vt++)S(Q.location+Vt,xt.meshPerAttribute);if(k.isInstancedMesh!==!0&&N._maxInstanceCount===void 0)N._maxInstanceCount=xt.meshPerAttribute*xt.count}else for(let Vt=0;Vt<Q.locationSize;Vt++)y(Q.location+Vt);e.bindBuffer(e.ARRAY_BUFFER,ft);for(let Vt=0;Vt<Q.locationSize;Vt++)I(Q.location+Vt,Rt/Q.locationSize,Et,ut,Nt*Lt,(Xt+Rt/Q.locationSize*Vt)*Lt,Ft)}else{if(rt.isInstancedBufferAttribute){for(let xt=0;xt<Q.locationSize;xt++)S(Q.location+xt,rt.meshPerAttribute);if(k.isInstancedMesh!==!0&&N._maxInstanceCount===void 0)N._maxInstanceCount=rt.meshPerAttribute*rt.count}else for(let xt=0;xt<Q.locationSize;xt++)y(Q.location+xt);e.bindBuffer(e.ARRAY_BUFFER,ft);for(let xt=0;xt<Q.locationSize;xt++)I(Q.location+xt,Rt/Q.locationSize,Et,ut,Rt*Lt,Rt/Q.locationSize*xt*Lt,Ft)}}else if(H!==void 0){let ut=H[dt];if(ut!==void 0)switch(ut.length){case 2:e.vertexAttrib2fv(Q.location,ut);break;case 3:e.vertexAttrib3fv(Q.location,ut);break;case 4:e.vertexAttrib4fv(Q.location,ut);break;default:e.vertexAttrib1fv(Q.location,ut)}}}}P()}function L(){B();for(let k in o){let J=o[k];for(let at in J){let N=J[at];for(let nt in N){let st=N[nt];for(let H in st)v(st[H].object),delete st[H];delete N[nt]}}delete o[k]}}function F(k){if(o[k.id]===void 0)return;let J=o[k.id];for(let at in J){let N=J[at];for(let nt in N){let st=N[nt];for(let H in st)v(st[H].object),delete st[H];delete N[nt]}}delete o[k.id]}function b(k){for(let J in o){let at=o[J];for(let N in at){let nt=at[N];if(nt[k.id]===void 0)continue;let st=nt[k.id];for(let H in st)v(st[H].object),delete st[H];delete nt[k.id]}}}function A(k){for(let J in o){let at=o[J],N=k.isInstancedMesh===!0?k.id:0,nt=at[N];if(nt===void 0)continue;for(let st in nt){let H=nt[st];for(let dt in H)v(H[dt].object),delete H[dt];delete nt[st]}if(delete at[N],Object.keys(at).length===0)delete o[J]}}function B(){if(K(),d=!0,u===h)return;u=h,m(u.object)}function K(){h.geometry=null,h.program=null,h.wireframe=!1}return{setup:f,reset:B,resetDefaultState:K,dispose:L,releaseStatesOfGeometry:F,releaseStatesOfObject:A,releaseStatesOfProgram:b,initAttributes:R,enableAttribute:y,disableUnusedAttributes:P}}function Up(e,s,r){let o;function h(p){o=p}function u(p,m){e.drawArrays(o,p,m),r.update(m,o,1)}function d(p,m,v){if(v===0)return;e.drawArraysInstanced(o,p,m,v),r.update(m,o,v)}function f(p,m,v){if(v===0)return;s.get("WEBGL_multi_draw").multiDrawArraysWEBGL(o,p,0,m,0,v);let x=0;for(let M=0;M<v;M++)x+=m[M];r.update(x,o,1)}this.setMode=h,this.render=u,this.renderInstances=d,this.renderMultiDraw=f}function Fp(e,s,r,o){let h;function u(){if(h!==void 0)return h;if(s.has("EXT_texture_filter_anisotropic")===!0){let b=s.get("EXT_texture_filter_anisotropic");h=e.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else h=0;return h}function d(b){if(b!==Dn&&o.convert(b)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function f(b){let A=b===xn&&(s.has("EXT_color_buffer_half_float")||s.has("EXT_color_buffer_float"));if(b!==pn&&b!==Ln&&!A&&o.convert(b)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function p(b){if(b==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";b="mediump"}if(b==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let m=r.precision!==void 0?r.precision:"highp",v=p(m);if(v!==m)Bt("WebGLRenderer:",m,"not supported, using",v,"instead."),m=v;let _=r.reversedDepthBuffer===!0&&s.has("EXT_clip_control"),x=r.logarithmicDepthBuffer===!0&&_===!1;if(r.reversedDepthBuffer===!0&&_===!1)Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(r.logarithmicDepthBuffer===!0&&_===!0)Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let M=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),w=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=e.getParameter(e.MAX_TEXTURE_SIZE),y=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),S=e.getParameter(e.MAX_VERTEX_ATTRIBS),P=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),I=e.getParameter(e.MAX_VARYING_VECTORS),C=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),L=e.getParameter(e.MAX_SAMPLES),F=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:f,precision:m,logarithmicDepthBuffer:x,reversedDepthBuffer:_,maxTextures:M,maxVertexTextures:w,maxTextureSize:R,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:P,maxVaryings:I,maxFragmentUniforms:C,maxSamples:L,samples:F}}function Op(e){let s=this,r=null,o=0,h=!1,u=!1,d=new nn,f=new Gt,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,x){let M=_.length!==0||x||o!==0||h;return h=x,o=_.length,M},this.beginShadows=function(){u=!0,v(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(_,x){r=v(_,x,0)},this.setState=function(_,x,M){let{clippingPlanes:w,clipIntersection:R,clipShadows:y}=_,S=e.get(_);if(!h||w===null||w.length===0||u&&!y)if(u)v(null);else m();else{let P=u?0:o,I=P*4,C=S.clippingState||null;p.value=C,C=v(w,x,I,M);for(let L=0;L!==I;++L)C[L]=r[L];S.clippingState=C,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=P}};function m(){if(p.value!==r)p.value=r,p.needsUpdate=o>0;s.numPlanes=o,s.numIntersection=0}function v(_,x,M,w){let R=_!==null?_.length:0,y=null;if(R!==0){if(y=p.value,w!==!0||y===null){let S=M+R*4,P=x.matrixWorldInverse;if(f.getNormalMatrix(P),y===null||y.length<S)y=new Float32Array(S);for(let I=0,C=M;I!==R;++I,C+=4)d.copy(_[I]).applyMatrix4(P,f),d.normal.toArray(y,C),y[C+3]=d.constant}p.value=y,p.needsUpdate=!0}return s.numPlanes=R,s.numIntersection=0,y}}class Wr extends an{constructor(e=1,s={}){super(e,e,s);this.isWebGLCubeRenderTarget=!0;let r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new Cr(o),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,s){this.texture.type=s.type,this.texture.colorSpace=s.colorSpace,this.texture.generateMipmaps=s.generateMipmaps,this.texture.minFilter=s.minFilter,this.texture.magFilter=s.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Xi(5,5,5),h=new on({name:"CubemapFromEquirect",uniforms:fi(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Ge,blending:ai});h.uniforms.tEquirect.value=s;let u=new be(o,h),d=s.minFilter;if(s.minFilter===Vn)s.minFilter=sn;return new ws(1,10,this).update(e,u),s.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,s=!0,r=!0,o=!0){let h=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(s,r,o);e.setRenderTarget(h)}}var sh=256,Bp=3,zp=20,Ah=256,Rh=16,kp=3,Gp=new G,Hp=new Wt;class Hr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ws(1,10,null),this._boxMesh=new be(new Xi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,s=0,r=0.1,o=100,h={}){let{size:u=256,position:d=Gp}=h,f=this._renderer;this._setSize(u);let p=this._allocateTarget(),m=this._getSourceTarget(!0);if(s>0)m.texture.mipmapsAutoUpdate=!1;let{autoClear:v,autoClearColor:_,autoClearDepth:x,autoClearStencil:M}=f,w=e.background;if(f.autoClear=!0,f.autoClearColor=!0,f.autoClearDepth=!0,f.autoClearStencil=!0,w===null)e.background=f.getClearColor(Hp);let R=new ws(r,o,m);if(R.position.copy(d),R.update(f,e),f.autoClear=v,f.autoClearColor=_,f.autoClearDepth=x,f.autoClearStencil=M,e.background=w,s>0)m.texture.mipmapsAutoUpdate=!0,this._blur(p,s);return this._applyPMREM(p),p}fromEquirectangular(e,s=null){return this._fromTexture(e,s)}fromCubemap(e,s=null){return this._fromTexture(e,s)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=oh(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=ah(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(e,s){return s>0?1-Math.sqrt(1-e/s):0}_setSize(e){this._cubeSize=Math.max(sh,So(e))}_fromTexture(e,s){if(e.mapping===us||e.mapping===Hi)this._setSize(e.image.length===0?sh:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let r=s||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(r),r}_allocateTarget(){let e=this._cubeSize,s=rh(e,!1,!1),r=Math.log2(e)-Bp;for(let o=0;o<=r;o++)s.texture.mipmaps.push({width:e>>o,height:e>>o});return s.texture.name="PMREM",s.texture.isPMREMTexture=!0,s}_getSourceTarget(e=!1){let s=this._cubeSize,r=this._sourceTarget;if(r===null||r.width!==s||e&&r.depthBuffer===!1){if(r!==null)r.dispose();this._sourceTarget=rh(s,!0,e)}return this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,s,r){let o=this._boxMesh,h=this._cubeCamera;o.material=r,h.renderTarget=e,h.activeMipmapLevel=s;let u=e.width>>s;e.viewport.set(0,0,u,u),h.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let s;if(e.mapping===us||e.mapping===Hi){if(this._cubemapMaterial===null)this._cubemapMaterial=oh();s=this._cubemapMaterial,s.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=ah();s=this._equirectMaterial}s.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,s)}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=Wp(),this._integrationMaterial=Vp();let s=this._cubeSize,r=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;let h=this._integrationMaterial.uniforms;h.envMap.value=this._sourceTarget.texture,h.sourceLod.value=Math.log2(s/Rh);for(let u=0;u<=r;u++){let d=Hr.lodToRoughness(u,r);if(u>r-kp)h.roughness.value=d,this._renderCube(e,u,this._integrationMaterial);else{let f=d>0?Math.log2(s)+0.5*Math.log2(6/(Ah*Math.pow(d,4)))+0.5:0;o.roughness.value=d,o.lodBias.value=f,this._renderCube(e,u,this._ggxMaterial)}}}_blur(e,s){if(this._blurMaterial===null)this._blurMaterial=Xp();let r=this._blurMaterial,o=r.uniforms,h=this._sourceTarget;o.sigma.value=Math.min(s,Math.PI)/Math.SQRT2,o.envMap.value=h.texture,this._renderCube(e,0,r),o.envMap.value=e.texture,this._renderCube(h,0,r)}}function rh(e,s,r){return new Wr(e,{minFilter:Vn,generateMipmaps:s,type:xn,colorSpace:fo,depthBuffer:r})}function Is(e,s,r){return new on({name:e,uniforms:s,vertexShader:Yt.cube_vert,fragmentShader:r,side:Ge,blending:ai,depthTest:!1,depthWrite:!1})}function Wp(){return Is("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ah}u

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
	`)}function Vp(){return Is("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rh}},`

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
	`)}function Xp(){return Is("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zp}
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
	`)}function ah(){return Is("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function oh(){return Is("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function qp(e){let s=new WeakMap,r=new WeakMap,o=null;function h(x,M=!1){if(x===null||x===void 0)return null;if(M)return d(x);return u(x)}function u(x){if(x&&x.isTexture){let M=x.mapping;if(M===ur||M===dr)if(s.has(x)){let w=s.get(x).texture;return f(w,x.mapping)}else{let w=x.image;if(w&&w.height>0){let R=new Wr(w.height);return R.fromEquirectangularTexture(e,x),s.set(x,R),x.addEventListener("dispose",m),f(R.texture,x.mapping)}else return null}}return x}function d(x){if(x&&x.isTexture&&x.isPMREMTexture!==!0){let M=x.mapping,w=M===ur||M===dr,R=M===us||M===Hi;if(w||R){let y=r.get(x),S=y!==void 0?y.texture.pmremVersion:0;if(x.isRenderTargetTexture&&x.pmremVersion!==S){if(o===null)o=new Hr(e);return y=w?o.fromEquirectangular(x,y):o.fromCubemap(x,y),y.texture.pmremVersion=x.pmremVersion,r.set(x,y),y.texture}else if(y!==void 0)return y.texture;else{let P=x.image;if(w&&P&&P.height>0||R&&P&&p(P)){if(o===null)o=new Hr(e);return y=w?o.fromEquirectangular(x):o.fromCubemap(x),y.texture.pmremVersion=x.pmremVersion,r.set(x,y),x.addEventListener("dispose",v),y.texture}else return null}}}return x}function f(x,M){if(M===ur)x.mapping=us;else if(M===dr)x.mapping=Hi;return x}function p(x){let M=0,w=6;for(let R=0;R<w;R++)if(x[R]!==void 0)M++;return M===w}function m(x){let M=x.target;M.removeEventListener("dispose",m);let w=s.get(M);if(w!==void 0)s.delete(M),w.dispose()}function v(x){let M=x.target;M.removeEventListener("dispose",v);let w=r.get(M);if(w!==void 0)r.delete(M),w.dispose()}function _(){if(s=new WeakMap,r=new WeakMap,o!==null)o.dispose(),o=null}return{get:h,dispose:_}}function Yp(e){let s={};function r(o){if(s[o]!==void 0)return s[o];let h=e.getExtension(o);return s[o]=h,h}return{has:function(o){return r(o)!==null},init:function(){r("EXT_color_buffer_float"),r("WEBGL_clip_cull_distance"),r("OES_texture_float_linear"),r("EXT_color_buffer_half_float"),r("WEBGL_multisampled_render_to_texture"),r("WEBGL_render_shared_exponent")},get:function(o){let h=r(o);if(h===null)is("WebGLRenderer: "+o+" extension not supported.");return h}}}function Zp(e,s,r,o){let h={},u=new WeakMap,d=new FinalizationRegistry((w)=>delete h[w]);function f(w){p(w.target)}function p(w){if(w.index!==null)s.remove(w.index);for(let y in w.attributes)s.remove(w.attributes[y]);w.removeEventListener("dispose",f),delete h[w.id],d.unregister(w);let R=u.get(w);if(R)s.remove(R),u.delete(w);if(o.releaseStatesOfGeometry(w),w.isInstancedBufferGeometry===!0)delete w._maxInstanceCount;r.memory.geometries--}function m(w,R){if(h[R.id]!==void 0)return R;return R.addEventListener("dispose",f),h[R.id]=new WeakRef(R),d.register(R,R.id,R),r.memory.geometries++,R}function v(w){let R=w.attributes;for(let y in R)s.update(R[y],e.ARRAY_BUFFER)}function _(w){let R=w.index,y=w.attributes.position,S=0;if(y===void 0)return;let P=R!==null?R.array.length:y.array.length/3-1,C=new(y.count>=65535?Tr:Er)(Math.ceil(P/3)*6,1),L=C.array;if(R!==null){let b=R.array;S=R.version;for(let A=0,B=0;A<P;A+=3){let K=b[A+0],k=b[A+1],J=b[A+2];L[B++]=K,L[B++]=k,L[B++]=k,L[B++]=J,L[B++]=J,L[B++]=K}}else{S=y.version;for(let b=0,A=0;b<P;b+=3){let B=b+0,K=b+1,k=b+2;L[A++]=B,L[A++]=K,L[A++]=K,L[A++]=k,L[A++]=k,L[A++]=B}}C.version=S;let F=u.get(w);if(F)s.remove(F);u.set(w,C)}function x(w){let R=u.get(w);if(R){let y=w.index;if(y!==null){if(R.version<y.version)_(w)}}else _(w);return u.get(w)}function M(){for(let w in h){let R=h[w].deref();if(R!==void 0)p(R)}}return{get:m,update:v,getWireframeAttribute:x,dispose:M}}function Jp(e,s,r){let o;function h(_){o=_}let u,d;function f(_){u=_.type,d=_.bytesPerElement}function p(_,x){e.drawElements(o,x,u,_*d),r.update(x,o,1)}function m(_,x,M){if(M===0)return;e.drawElementsInstanced(o,x,u,_*d,M),r.update(x,o,M)}function v(_,x,M){if(M===0)return;s.get("WEBGL_multi_draw").multiDrawElementsWEBGL(o,x,0,u,_,0,M);let R=0;for(let y=0;y<M;y++)R+=x[y];r.update(R,o,1)}this.setMode=h,this.setIndex=f,this.render=p,this.renderInstances=m,this.renderMultiDraw=v}function $p(e){let s={geometries:0,textures:0},r={frame:0,calls:0,triangles:0,points:0,lines:0};function o(u,d,f){switch(r.calls++,d){case e.TRIANGLES:r.triangles+=f*(u/3);break;case e.LINES:r.lines+=f*(u/2);break;case e.LINE_STRIP:r.lines+=f*(u-1);break;case e.LINE_LOOP:r.lines+=f*u;break;case e.POINTS:r.points+=f*u;break;default:zt("WebGLInfo: Unknown draw mode:",d);break}}function h(){r.calls=0,r.triangles=0,r.points=0,r.lines=0}return{memory:s,render:r,programs:null,autoReset:!0,reset:h,update:o}}function Kp(e,s,r){let o=new WeakMap,h=new ge;function u(d,f,p){let m=d.morphTargetInfluences,v=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,_=v!==void 0?v.length:0,x=o.get(f);if(x===void 0||x.count!==_){let B=function(){b.dispose(),o.delete(f),f.removeEventListener("dispose",B)};if(x!==void 0)x.texture.dispose();let M=f.morphAttributes.position!==void 0,w=f.morphAttributes.normal!==void 0,R=f.morphAttributes.color!==void 0,y=f.morphAttributes.position||[],S=f.morphAttributes.normal||[],P=f.morphAttributes.color||[],I=0;if(M===!0)I=1;if(w===!0)I=2;if(R===!0)I=3;let C=f.attributes.position.count*I,L=1;if(C>s.maxTextureSize)L=Math.ceil(C/s.maxTextureSize),C=s.maxTextureSize;let F=new Float32Array(C*L*4*_),b=new Mr(F,C,L,_);b.type=Ln,b.needsUpdate=!0;let A=I*4;for(let K=0;K<_;K++){let k=y[K],J=S[K],at=P[K],N=C*L*4*K;for(let nt=0;nt<k.count;nt++){let st=nt*A;if(M===!0)h.fromBufferAttribute(k,nt),F[N+st+0]=h.x,F[N+st+1]=h.y,F[N+st+2]=h.z,F[N+st+3]=0;if(w===!0)h.fromBufferAttribute(J,nt),F[N+st+4]=h.x,F[N+st+5]=h.y,F[N+st+6]=h.z,F[N+st+7]=0;if(R===!0)h.fromBufferAttribute(at,nt),F[N+st+8]=h.x,F[N+st+9]=h.y,F[N+st+10]=h.z,F[N+st+11]=at.itemSize===4?h.w:1}}x={count:_,texture:b,size:new It(C,L)},o.set(f,x),f.addEventListener("dispose",B)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(e,"morphTexture",d.morphTexture,r);else{let M=0;for(let R=0;R<m.length;R++)M+=m[R];let w=f.morphTargetsRelative?1:1-M;p.getUniforms().setValue(e,"morphTargetBaseInfluence",w),p.getUniforms().setValue(e,"morphTargetInfluences",m)}p.getUniforms().setValue(e,"morphTargetsTexture",x.texture,r),p.getUniforms().setValue(e,"morphTargetsTextureSize",x.size)}return{update:u}}function jp(e,s,r,o,h){let u=new WeakMap;function d(m){let v=h.render.frame,_=m.geometry,x=s.get(m,_);if(u.get(x)!==v)s.update(x),u.set(x,v);if(m.isInstancedMesh){if(m.hasEventListener("dispose",p)===!1)m.addEventListener("dispose",p);if(u.get(m)!==v){if(r.update(m.instanceMatrix,e.ARRAY_BUFFER),m.instanceColor!==null)r.update(m.instanceColor,e.ARRAY_BUFFER);u.set(m,v)}}if(m.isSkinnedMesh){let M=m.skeleton;if(u.get(M)!==v)M.update(),u.set(M,v)}return x}function f(){u=new WeakMap}function p(m){let v=m.target;if(v.removeEventListener("dispose",p),o.releaseStatesOfObject(v),r.remove(v.instanceMatrix),v.instanceColor!==null)r.remove(v.instanceColor)}return{update:d,dispose:f}}var Qp={[ba]:"LINEAR_TONE_MAPPING",[Ea]:"REINHARD_TONE_MAPPING",[Ta]:"CINEON_TONE_MAPPING",[hs]:"ACES_FILMIC_TONE_MAPPING",[Aa]:"AGX_TONE_MAPPING",[Ra]:"NEUTRAL_TONE_MAPPING",[wa]:"CUSTOM_TONE_MAPPING"};function tm(e,s,r,o,h,u){let d=new an(s,r,{type:e,depthBuffer:h,stencilBuffer:u,samples:o?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),f=null,p=null,m=null,v=new De;v.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),v.setAttribute("uv",new xe([0,2,0,0,2,0],2));let _=new Io({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),x=new be(v,_),M=new Vo(-1,1,1,-1,0,1),w=null,R=null,y=!1,S,P=null,I=[],C=!1;this.setSize=function(L,F){if(d.setSize(L,F),f!==null)f.setSize(L,F);if(p!==null)p.setSize(L,F);for(let b=0;b<I.length;b++){let A=I[b];if(A.setSize)A.setSize(L,F)}},this.setEffects=function(L){I=L,C=I.length>0&&I[0].isRenderPass===!0;let{width:F,height:b}=d;if(I.length>0&&f===null)f=new an(F,b,{type:xn,depthBuffer:!1,stencilBuffer:!1}),p=new an(F,b,{type:xn,depthBuffer:!1,stencilBuffer:!1});let A=h===!0&&I.some((B)=>B.needsDepthTexture===!0);if(A!==(d.depthTexture!==null)){if(A===!0&&m===null){if(m=new $n(F,b),u===!0)m.format=qn,m.type=oi}d.dispose(),d.depthTexture=A?m:null,d.resolveDepthBuffer=A,d.storeMultisampledDepthBuffer=A}for(let B=0;B<I.length;B++){let K=I[B];if(K.setSize)K.setSize(F,b);if(A&&K.needsDepthTexture===!0&&K.setDepthTexture)K.setDepthTexture(m)}},this.begin=function(L,F){if(y)return!1;if(L.toneMapping===_n&&I.length===0)return!1;if(P=F,F!==null){let{width:b,height:A}=F;if(d.width!==b||d.height!==A)this.setSize(b,A)}if(C===!1)L.setRenderTarget(d);return S=L.toneMapping,L.toneMapping=_n,!0},this.hasRenderPass=function(){return C},this.end=function(L,F){L.toneMapping=S,y=!0;let b=d,A=f;for(let B=0;B<I.length;B++){let K=I[B];if(K.enabled===!1)continue;if(K.render(L,A,b,F),K.needsSwap!==!1)b=A,A=A===f?p:f}if(w!==L.outputColorSpace||R!==L.toneMapping){if(w=L.outputColorSpace,R=L.toneMapping,_.defines={},jt.getTransfer(w)===ce)_.defines.SRGB_TRANSFER="";let B=Qp[R];if(B)_.defines[B]="";_.needsUpdate=!0}_.uniforms.tDiffuse.value=b.texture,L.setRenderTarget(P),L.render(x,M),P=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){if(d.dispose(),f!==null)f.dispose();if(p!==null)p.dispose();v.dispose(),_.dispose()}}var Ch=new Ie,Ph=new $n(1,1),Ih=new Ir(1),Lh=new Mr,Dh=new Ao,Nh=new Cr,lh=[],ch=[],hh=new Float32Array(16),uh=new Float32Array(9),dh=new Float32Array(4);function Yi(e,s,r){let o=e[0];if(o<=0||o>0)return e;let h=s*r,u=lh[h];if(u===void 0)u=new Float32Array(h),lh[h]=u;if(s!==0){o.toArray(u,0);for(let d=1,f=0;d!==s;++d)f+=r,e[d].toArray(u,f)}return u}function Ee(e,s){if(e.length!==s.length)return!1;for(let r=0,o=e.length;r<o;r++)if(e[r]!==s[r])return!1;return!0}function Te(e,s){for(let r=0,o=s.length;r<o;r++)e[r]=s[r]}function Vr(e,s){let r=ch[s];if(r===void 0)r=new Int32Array(s),ch[s]=r;for(let o=0;o!==s;++o)r[o]=e.allocateTextureUnit();return r}function em(e,s){let r=this.cache;if(r[0]===s)return;e.uniform1f(this.addr,s),r[0]=s}function nm(e,s){let r=this.cache;if(s.x!==void 0){if(r[0]!==s.x||r[1]!==s.y)e.uniform2f(this.addr,s.x,s.y),r[0]=s.x,r[1]=s.y}else{if(Ee(r,s))return;e.uniform2fv(this.addr,s),Te(r,s)}}function im(e,s){let r=this.cache;if(s.x!==void 0){if(r[0]!==s.x||r[1]!==s.y||r[2]!==s.z)e.uniform3f(this.addr,s.x,s.y,s.z),r[0]=s.x,r[1]=s.y,r[2]=s.z}else if(s.r!==void 0){if(r[0]!==s.r||r[1]!==s.g||r[2]!==s.b)e.uniform3f(this.addr,s.r,s.g,s.b),r[0]=s.r,r[1]=s.g,r[2]=s.b}else{if(Ee(r,s))return;e.uniform3fv(this.addr,s),Te(r,s)}}function sm(e,s){let r=this.cache;if(s.x!==void 0){if(r[0]!==s.x||r[1]!==s.y||r[2]!==s.z||r[3]!==s.w)e.uniform4f(this.addr,s.x,s.y,s.z,s.w),r[0]=s.x,r[1]=s.y,r[2]=s.z,r[3]=s.w}else{if(Ee(r,s))return;e.uniform4fv(this.addr,s),Te(r,s)}}function rm(e,s){let r=this.cache,o=s.elements;if(o===void 0){if(Ee(r,s))return;e.uniformMatrix2fv(this.addr,!1,s),Te(r,s)}else{if(Ee(r,o))return;dh.set(o),e.uniformMatrix2fv(this.addr,!1,dh),Te(r,o)}}function am(e,s){let r=this.cache,o=s.elements;if(o===void 0){if(Ee(r,s))return;e.uniformMatrix3fv(this.addr,!1,s),Te(r,s)}else{if(Ee(r,o))return;uh.set(o),e.uniformMatrix3fv(this.addr,!1,uh),Te(r,o)}}function om(e,s){let r=this.cache,o=s.elements;if(o===void 0){if(Ee(r,s))return;e.uniformMatrix4fv(this.addr,!1,s),Te(r,s)}else{if(Ee(r,o))return;hh.set(o),e.uniformMatrix4fv(this.addr,!1,hh),Te(r,o)}}function lm(e,s){let r=this.cache;if(r[0]===s)return;e.uniform1i(this.addr,s),r[0]=s}function cm(e,s){let r=this.cache;if(s.x!==void 0){if(r[0]!==s.x||r[1]!==s.y)e.uniform2i(this.addr,s.x,s.y),r[0]=s.x,r[1]=s.y}else{if(Ee(r,s))return;e.uniform2iv(this.addr,s),Te(r,s)}}function hm(e,s){let r=this.cache;if(s.x!==void 0){if(r[0]!==s.x||r[1]!==s.y||r[2]!==s.z)e.uniform3i(this.addr,s.x,s.y,s.z),r[0]=s.x,r[1]=s.y,r[2]=s.z}else{if(Ee(r,s))return;e.uniform3iv(this.addr,s),Te(r,s)}}function um(e,s){let r=this.cache;if(s.x!==void 0){if(r[0]!==s.x||r[1]!==s.y||r[2]!==s.z||r[3]!==s.w)e.uniform4i(this.addr,s.x,s.y,s.z,s.w),r[0]=s.x,r[1]=s.y,r[2]=s.z,r[3]=s.w}else{if(Ee(r,s))return;e.uniform4iv(this.addr,s),Te(r,s)}}function dm(e,s){let r=this.cache;if(r[0]===s)return;e.uniform1ui(this.addr,s),r[0]=s}function fm(e,s){let r=this.cache;if(s.x!==void 0){if(r[0]!==s.x||r[1]!==s.y)e.uniform2ui(this.addr,s.x,s.y),r[0]=s.x,r[1]=s.y}else{if(Ee(r,s))return;e.uniform2uiv(this.addr,s),Te(r,s)}}function pm(e,s){let r=this.cache;if(s.x!==void 0){if(r[0]!==s.x||r[1]!==s.y||r[2]!==s.z)e.uniform3ui(this.addr,s.x,s.y,s.z),r[0]=s.x,r[1]=s.y,r[2]=s.z}else{if(Ee(r,s))return;e.uniform3uiv(this.addr,s),Te(r,s)}}function mm(e,s){let r=this.cache;if(s.x!==void 0){if(r[0]!==s.x||r[1]!==s.y||r[2]!==s.z||r[3]!==s.w)e.uniform4ui(this.addr,s.x,s.y,s.z,s.w),r[0]=s.x,r[1]=s.y,r[2]=s.z,r[3]=s.w}else{if(Ee(r,s))return;e.uniform4uiv(this.addr,s),Te(r,s)}}function Xr(e){if(e.version===0)e.compareFunction=_o,e.needsUpdate=!0;return e}function gm(e,s,r){let o=this.cache,h=r.allocateTextureUnit();if(o[0]!==h)e.uniform1i(this.addr,h),o[0]=h;let u;if(this.type===e.SAMPLER_2D_SHADOW)u=Xr(Ph);else u=Ch;r.setTexture2D(s||u,h)}function _m(e,s,r){let o=this.cache,h=r.allocateTextureUnit();if(o[0]!==h)e.uniform1i(this.addr,h),o[0]=h;r.setTexture3D(s||Dh,h)}function xm(e,s,r){let o=this.cache,h=r.allocateTextureUnit();if(o[0]!==h)e.uniform1i(this.addr,h),o[0]=h;let u;if(this.type===e.SAMPLER_CUBE_SHADOW)u=Xr(Ih);else u=Nh;r.setTextureCube(s||u,h)}function vm(e,s,r){let o=this.cache,h=r.allocateTextureUnit();if(o[0]!==h)e.uniform1i(this.addr,h),o[0]=h;r.setTexture2DArray(s||Lh,h)}function ym(e){switch(e){case 5126:return em;case 35664:return nm;case 35665:return im;case 35666:return sm;case 35674:return rm;case 35675:return am;case 35676:return om;case 5124:case 35670:return lm;case 35667:case 35671:return cm;case 35668:case 35672:return hm;case 35669:case 35673:return um;case 5125:return dm;case 36294:return fm;case 36295:return pm;case 36296:return mm;case 35678:case 36198:case 36298:case 36306:case 35682:return gm;case 35679:case 36299:case 36307:return _m;case 35680:case 36300:case 36308:case 36293:return xm;case 36289:case 36303:case 36311:case 36292:return vm}}function Sm(e,s){e.uniform1fv(this.addr,s)}function Mm(e,s){let r=Yi(s,this.size,2);e.uniform2fv(this.addr,r)}function bm(e,s){let r=Yi(s,this.size,3);e.uniform3fv(this.addr,r)}function Em(e,s){let r=Yi(s,this.size,4);e.uniform4fv(this.addr,r)}function Tm(e,s){let r=Yi(s,this.size,4);e.uniformMatrix2fv(this.addr,!1,r)}function wm(e,s){let r=Yi(s,this.size,9);e.uniformMatrix3fv(this.addr,!1,r)}function Am(e,s){let r=Yi(s,this.size,16);e.uniformMatrix4fv(this.addr,!1,r)}function Rm(e,s){e.uniform1iv(this.addr,s)}function Cm(e,s){e.uniform2iv(this.addr,s)}function Pm(e,s){e.uniform3iv(this.addr,s)}function Im(e,s){e.uniform4iv(this.addr,s)}function Lm(e,s){e.uniform1uiv(this.addr,s)}function Dm(e,s){e.uniform2uiv(this.addr,s)}function Nm(e,s){e.uniform3uiv(this.addr,s)}function Um(e,s){e.uniform4uiv(this.addr,s)}function Fm(e,s,r){let o=this.cache,h=s.length,u=Vr(r,h);if(!Ee(o,u))e.uniform1iv(this.addr,u),Te(o,u);let d;if(this.type===e.SAMPLER_2D_SHADOW)d=Xr(Ph);else d=Ch;for(let f=0;f!==h;++f)r.setTexture2D(s[f]||d,u[f])}function Om(e,s,r){let o=this.cache,h=s.length,u=Vr(r,h);if(!Ee(o,u))e.uniform1iv(this.addr,u),Te(o,u);for(let d=0;d!==h;++d)r.setTexture3D(s[d]||Dh,u[d])}function Bm(e,s,r){let o=this.cache,h=s.length,u=Vr(r,h);if(!Ee(o,u))e.uniform1iv(this.addr,u),Te(o,u);let d;if(this.type===e.SAMPLER_CUBE_SHADOW)d=Xr(Ih);else d=Nh;for(let f=0;f!==h;++f)r.setTextureCube(s[f]||d,u[f])}function zm(e,s,r){let o=this.cache,h=s.length,u=Vr(r,h);if(!Ee(o,u))e.uniform1iv(this.addr,u),Te(o,u);for(let d=0;d!==h;++d)r.setTexture2DArray(s[d]||Lh,u[d])}function km(e){switch(e){case 5126:return Sm;case 35664:return Mm;case 35665:return bm;case 35666:return Em;case 35674:return Tm;case 35675:return wm;case 35676:return Am;case 5124:case 35670:return Rm;case 35667:case 35671:return Cm;case 35668:case 35672:return Pm;case 35669:case 35673:return Im;case 5125:return Lm;case 36294:return Dm;case 36295:return Nm;case 36296:return Um;case 35678:case 36198:case 36298:case 36306:case 35682:return Fm;case 35679:case 36299:case 36307:return Om;case 35680:case 36300:case 36308:case 36293:return Bm;case 36289:case 36303:case 36311:case 36292:return zm}}class Uh{constructor(e,s,r){this.id=e,this.addr=r,this.cache=[],this.type=s.type,this.setValue=ym(s.type)}}class Fh{constructor(e,s,r){this.id=e,this.addr=r,this.cache=[],this.type=s.type,this.size=s.size,this.setValue=km(s.type)}}class Oh{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,s,r){let o=this.seq;for(let h=0,u=o.length;h!==u;++h){let d=o[h];d.setValue(e,s[d.id],r)}}}var Jo=/(\w+)(\])?(\[|\.)?/g;function fh(e,s){e.seq.push(s),e.map[s.id]=s}function Gm(e,s,r){let o=e.name,h=o.length;Jo.lastIndex=0;while(!0){let u=Jo.exec(o),d=Jo.lastIndex,f=u[1],p=u[2]==="]",m=u[3];if(p)f=f|0;if(m===void 0||m==="["&&d+2===h){fh(r,m===void 0?new Uh(f,e,s):new Fh(f,e,s));break}else{let _=r.map[f];if(_===void 0)_=new Oh(f),fh(r,_);r=_}}}class Ps{constructor(e,s){this.seq=[],this.map={};let r=e.getProgramParameter(s,e.ACTIVE_UNIFORMS);for(let u=0;u<r;++u){let d=e.getActiveUniform(s,u),f=e.getUniformLocation(s,d.name);Gm(d,f,this)}let o=[],h=[];for(let u of this.seq)if(u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW)o.push(u);else h.push(u);if(o.length>0)this.seq=o.concat(h)}setValue(e,s,r,o){let h=this.map[s];if(h!==void 0)h.setValue(e,r,o)}setOptional(e,s,r){let o=s[r];if(o!==void 0)this.setValue(e,r,o)}static upload(e,s,r,o){for(let h=0,u=s.length;h!==u;++h){let d=s[h],f=r[d.id];if(f.needsUpdate!==!1)d.setValue(e,f.value,o)}}static seqWithValue(e,s){let r=[];for(let o=0,h=e.length;o!==h;++o){let u=e[o];if(u.id in s)r.push(u)}return r}}function ph(e,s,r){let o=e.createShader(s);return e.shaderSource(o,r),e.compileShader(o),o}var Hm=37297,Wm=0;function Vm(e,s){let r=e.split(`
`),o=[],h=Math.max(s-6,0),u=Math.min(s+6,r.length);for(let d=h;d<u;d++){let f=d+1;o.push(`${f===s?">":" "} ${f}: ${r[d]}`)}return o.join(`
`)}var mh=new Gt;function Xm(e){jt._getMatrix(mh,jt.workingColorSpace,e);let s=`mat3( ${mh.elements.map((r)=>r.toFixed(4))} )`;switch(jt.getTransfer(e)){case po:return[s,"LinearTransferOETF"];case ce:return[s,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",e),[s,"LinearTransferOETF"]}}function gh(e,s,r){let o=e.getShaderParameter(s,e.COMPILE_STATUS),u=(e.getShaderInfoLog(s)||"").trim();if(o&&u==="")return"";let d=/ERROR: 0:(\d+)/.exec(u);if(d){let f=parseInt(d[1]);return r.toUpperCase()+`

`+u+`

`+Vm(e.getShaderSource(s),f)}else return u}function qm(e,s){let r=Xm(s);return[`vec4 ${e}( vec4 value ) {`,`	return ${r[1]}( vec4( ${r[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ym={[ba]:"Linear",[Ea]:"Reinhard",[Ta]:"Cineon",[hs]:"ACESFilmic",[Aa]:"AgX",[Ra]:"Neutral",[wa]:"Custom"};function Zm(e,s){let r=Ym[s];if(r===void 0)return Bt("WebGLProgram: Unsupported toneMapping:",s),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+r+"ToneMapping( color ); }"}var Gr=new G;function Jm(){jt.getLuminanceCoefficients(Gr);let e=Gr.x.toFixed(4),s=Gr.y.toFixed(4),r=Gr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${s}, ${r} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function $m(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cs).join(`
`)}function Km(e){let s=[];for(let r in e){let o=e[r];if(o===!1)continue;s.push("#define "+r+" "+o)}return s.join(`
`)}function jm(e,s){let r={},o=e.getProgramParameter(s,e.ACTIVE_ATTRIBUTES);for(let h=0;h<o;h++){let u=e.getActiveAttrib(s,h),d=u.name,f=1;if(u.type===e.FLOAT_MAT2)f=2;if(u.type===e.FLOAT_MAT3)f=3;if(u.type===e.FLOAT_MAT4)f=4;r[d]={type:u.type,location:e.getAttribLocation(s,d),locationSize:f}}return r}function Cs(e){return e!==""}function _h(e,s){let r=s.numSpotLightShadows+s.numSpotLightMaps-s.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,s.numSunLights).replace(/NUM_DIR_LIGHTS/g,s.numDirLights).replace(/NUM_SPOT_LIGHTS/g,s.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,s.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,r).replace(/NUM_RECT_AREA_LIGHTS/g,s.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,s.numPointLights).replace(/NUM_HEMI_LIGHTS/g,s.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,s.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,s.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,s.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,s.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,s.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,s.numLightProbeGrids)}function xh(e,s){return e.replace(/NUM_CLIPPING_PLANES/g,s.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,s.numClippingPlanes-s.numClipIntersection)}var Qm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ko(e){return e.replace(Qm,tg)}function tg(e,s){let r=Yt[s];if(r===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+s+">");return Ko(r)}var eg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vh(e){return e.replace(eg,ng)}function ng(e,s,r,o){let h="";for(let u=parseInt(s);u<parseInt(r);u++)h+=o.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return h}function yh(e){let s=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;if(e.precision==="highp")s+=`
#define HIGH_PRECISION`;else if(e.precision==="mediump")s+=`
#define MEDIUM_PRECISION`;else if(e.precision==="lowp")s+=`
#define LOW_PRECISION`;return s}var ig={[ls]:"SHADOWMAP_TYPE_PCF",[ki]:"SHADOWMAP_TYPE_VSM"};function sg(e){return ig[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rg={[Hi]:"ENVMAP_MODE_REFRACTION"};function ag(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return rg[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var og={[Ac]:"ENVMAP_BLENDING_MULTIPLY",[Rc]:"ENVMAP_BLENDING_MIX",[Cc]:"ENVMAP_BLENDING_ADD"};function lg(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return og[e.combine]||"ENVMAP_BLENDING_NONE"}function cg(e,s,r,o){let h=e.getContext(),{defines:u,vertexShader:d,fragmentShader:f}=r,p=sg(r),m=r.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",v=ag(r),_=lg(r),x=$m(r),M=Km(u),w=h.createProgram(),R,y,S=r.glslVersion?"#version "+r.glslVersion+`
`:"";if(r.isRawShaderMaterial){if(R=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,M].filter(Cs).join(`
`),R.length>0)R+=`
`;if(y=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,M].filter(Cs).join(`
`),y.length>0)y+=`
`}else R=[yh(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,M,r.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",r.batching?"#define USE_BATCHING":"",r.batchingColor?"#define USE_BATCHING_COLOR":"",r.instancing?"#define USE_INSTANCING":"",r.instancingColor?"#define USE_INSTANCING_COLOR":"",r.instancingMorph?"#define USE_INSTANCING_MORPH":"",r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.map?"#define USE_MAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+v:"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.displacementMap?"#define USE_DISPLACEMENTMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.mapUv?"#define MAP_UV "+r.mapUv:"",r.alphaMapUv?"#define ALPHAMAP_UV "+r.alphaMapUv:"",r.lightMapUv?"#define LIGHTMAP_UV "+r.lightMapUv:"",r.aoMapUv?"#define AOMAP_UV "+r.aoMapUv:"",r.emissiveMapUv?"#define EMISSIVEMAP_UV "+r.emissiveMapUv:"",r.bumpMapUv?"#define BUMPMAP_UV "+r.bumpMapUv:"",r.normalMapUv?"#define NORMALMAP_UV "+r.normalMapUv:"",r.displacementMapUv?"#define DISPLACEMENTMAP_UV "+r.displacementMapUv:"",r.metalnessMapUv?"#define METALNESSMAP_UV "+r.metalnessMapUv:"",r.roughnessMapUv?"#define ROUGHNESSMAP_UV "+r.roughnessMapUv:"",r.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+r.anisotropyMapUv:"",r.clearcoatMapUv?"#define CLEARCOATMAP_UV "+r.clearcoatMapUv:"",r.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+r.clearcoatNormalMapUv:"",r.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+r.clearcoatRoughnessMapUv:"",r.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+r.diffuseRoughnessMapUv:"",r.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+r.iridescenceMapUv:"",r.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+r.iridescenceThicknessMapUv:"",r.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+r.sheenColorMapUv:"",r.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+r.sheenRoughnessMapUv:"",r.specularMapUv?"#define SPECULARMAP_UV "+r.specularMapUv:"",r.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+r.specularColorMapUv:"",r.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+r.specularIntensityMapUv:"",r.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+r.transmissionMapUv:"",r.thicknessMapUv?"#define THICKNESSMAP_UV "+r.thicknessMapUv:"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexNormals?"#define HAS_NORMAL":"",r.vertexColors?"#define USE_COLOR":"",r.vertexAlphas?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.flatShading?"#define FLAT_SHADED":"",r.skinning?"#define USE_SKINNING":"",r.morphTargets?"#define USE_MORPHTARGETS":"",r.morphNormals&&r.flatShading===!1?"#define USE_MORPHNORMALS":"",r.morphColors?"#define USE_MORPHCOLORS":"",r.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+r.morphTextureStride:"",r.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+r.morphTargetsCount:"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+p:"",r.sizeAttenuation?"#define USE_SIZEATTENUATION":"",r.numLightProbes>0?"#define USE_LIGHT_PROBES":"",r.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",r.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Cs).join(`
`),y=[yh(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,M,r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",r.map?"#define USE_MAP":"",r.matcap?"#define USE_MATCAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+m:"",r.envMap?"#define "+v:"",r.envMap?"#define "+_:"",r.envMapPMREM?"#define ENVMAP_MAX_LOD "+r.envMapMaxLod+".0":"",r.envMapPMREM?"#define ENVMAP_SIZE "+r.envMapSize+".0":"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoat?"#define USE_CLEARCOAT":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",r.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",r.dispersion?"#define USE_DISPERSION":"",r.retroreflection?"#define USE_RETROREFLECTION":"",r.iridescence?"#define USE_IRIDESCENCE":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaTest?"#define USE_ALPHATEST":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.sheen?"#define USE_SHEEN":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexColors||r.instancingColor?"#define USE_COLOR":"",r.vertexAlphas||r.batchingColor?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.gradientMap?"#define USE_GRADIENTMAP":"",r.flatShading?"#define FLAT_SHADED":"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+p:"",r.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",r.numLightProbes>0?"#define USE_LIGHT_PROBES":"",r.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",r.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",r.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",r.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",r.toneMapping!==_n?"#define TONE_MAPPING":"",r.toneMapping!==_n?Yt.tonemapping_pars_fragment:"",r.toneMapping!==_n?Zm("toneMapping",r.toneMapping):"",r.dithering?"#define DITHERING":"",r.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,qm("linearToOutputTexel",r.outputColorSpace),Jm(),r.useDepthPacking?"#define DEPTH_PACKING "+r.depthPacking:"",`
`].filter(Cs).join(`
`);if(d=Ko(d),d=_h(d,r),d=xh(d,r),f=Ko(f),f=_h(f,r),f=xh(f,r),d=vh(d),f=vh(f),r.isRawShaderMaterial!==!0)S=`#version 300 es
`,R=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,y=["#define varying in",r.glslVersion===xo?"":"layout(location = 0) out highp vec4 pc_fragColor;",r.glslVersion===xo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y;let P=S+R+d,I=S+y+f,C=ph(h,h.VERTEX_SHADER,P),L=ph(h,h.FRAGMENT_SHADER,I);if(h.attachShader(w,C),h.attachShader(w,L),r.index0AttributeName!==void 0)h.bindAttribLocation(w,0,r.index0AttributeName);else if(r.hasPositionAttribute===!0)h.bindAttribLocation(w,0,"position");h.linkProgram(w);function F(K){if(e.debug.checkShaderErrors){let k=h.getProgramInfoLog(w)||"",J=h.getShaderInfoLog(C)||"",at=h.getShaderInfoLog(L)||"",N=k.trim(),nt=J.trim(),st=at.trim(),H=!0,dt=!0;if(h.getProgramParameter(w,h.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(h,w,C,L);else{let Q=gh(h,C,"vertex"),rt=gh(h,L,"fragment");zt("WebGLProgram: Shader Error "+h.getError()+" - VALIDATE_STATUS "+h.getProgramParameter(w,h.VALIDATE_STATUS)+`

Material Name: `+K.name+`
Material Type: `+K.type+`

Program Info Log: `+N+`
`+Q+`
`+rt)}else if(N!=="")Bt("WebGLProgram: Program Info Log:",N);else if(nt===""||st==="")dt=!1;if(dt)K.diagnostics={runnable:H,programLog:N,vertexShader:{log:nt,prefix:R},fragmentShader:{log:st,prefix:y}}}h.deleteShader(C),h.deleteShader(L),b=new Ps(h,w),A=jm(h,w)}let b;this.getUniforms=function(){if(b===void 0)F(this);return b};let A;this.getAttributes=function(){if(A===void 0)F(this);return A};let B=r.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(B===!1)B=h.getProgramParameter(w,Hm);return B},this.destroy=function(){o.releaseStatesOfProgram(this),h.deleteProgram(w),this.program=void 0},this.type=r.shaderType,this.name=r.shaderName,this.id=Wm++,this.cacheKey=s,this.usedTimes=1,this.program=w,this.vertexShader=C,this.fragmentShader=L,this}var hg=0;class Bh{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,s,r){let o=this._getShaderCacheForMaterial(e);if(o.has(s)===!1)o.add(s),s.usedTimes++;if(o.has(r)===!1)o.add(r),r.usedTimes++;return this}remove(e){let s=this.materialCache.get(e);for(let r of s)if(r.usedTimes--,r.usedTimes===0)this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let s=this.materialCache,r=s.get(e);if(r===void 0)r=new Set,s.set(e,r);return r}_getShaderStage(e){let s=this.shaderCache,r=s.get(e);if(r===void 0)r=new zh(e),s.set(e,r);return r}}class zh{constructor(e){this.id=hg++,this.code=e,this.usedTimes=0}}function ug(e){return e===li||e===vr||e===yr}function dg(e,s,r,o,h,u){let d=new ms,f=new Bh,p=new Set,m=[],v=new Map,_=o.logarithmicDepthBuffer,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(b){if(p.add(b),b===0)return"uv";return`uv${b}`}function w(b,A,B,K,k,J){let at=K.fog,N=k.geometry,nt=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?K.environment:null,st=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,H=s.get(b.envMap||nt,st),dt=x[b.type],Q=o.precision;if(b.precision!==null){if(Q=o.getMaxPrecision(b.precision),Q!==b.precision)Bt("WebGLProgram.getParameters:",b.precision,"not supported, using",Q,"instead.")}let rt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ut=rt!==void 0?rt.length:0,Rt=0;if(N.morphAttributes.position!==void 0)Rt=1;if(N.morphAttributes.normal!==void 0)Rt=2;if(N.morphAttributes.color!==void 0)Rt=3;let it,ft,Et,Lt;if(dt){let Mt=Mn[dt];it=Mt.vertexShader,ft=Mt.fragmentShader}else{it=b.vertexShader,ft=b.fragmentShader;let Mt=f.getVertexShaderStage(b),ae=f.getFragmentShaderStage(b);f.update(b,Mt,ae),Et=Mt.id,Lt=ae.id}let Ft=e.getRenderTarget(),xt=e.state.buffers.depth.getReversed(),Nt=k.isInstancedMesh===!0,Xt=k.isBatchedMesh===!0,Vt=!!b.map,re=!!b.matcap,Jt=!!H,ue=Jt&&H.isPMREMTexture===!0,de=!!b.aoMap,Ue=!!b.lightMap,Fe=!!b.bumpMap&&b.wireframe===!1,fe=!!b.normalMap,pe=!!b.displacementMap,ve=!!b.emissiveMap,ye=!!b.metalnessMap,qe=!!b.roughnessMap,z=b.anisotropy>0,Ye=b.clearcoat>0,te=b.diffuseRoughness>0,_e=b.dispersion>0,mt=b.retroreflectivity>0,ie=b.iridescence>0,Ot=b.sheen>0,kt=b.transmission>0,Ae=z&&!!b.anisotropyMap,E=Ye&&!!b.clearcoatMap,g=Ye&&!!b.clearcoatNormalMap,U=Ye&&!!b.clearcoatRoughnessMap,tt=te&&!!b.diffuseRoughnessMap,X=ie&&!!b.iridescenceMap,lt=ie&&!!b.iridescenceThicknessMap,ot=Ot&&!!b.sheenColorMap,q=Ot&&!!b.sheenRoughnessMap,Y=!!b.specularMap,ct=!!b.specularColorMap,D=!!b.specularIntensityMap,et=kt&&!!b.transmissionMap,j=kt&&!!b.thicknessMap,ht=!!b.gradientMap,pt=!!b.alphaMap,vt=b.alphaTest>0,Dt=!!b.alphaHash,Pt=!!b.extensions,St=_n;if(b.toneMapped){if(Ft===null||Ft.isXRRenderTarget===!0)St=e.toneMapping}let Ut=ue?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,qt={shaderID:dt,shaderType:b.type,shaderName:b.name,vertexShader:it,fragmentShader:ft,defines:b.defines,customVertexShaderID:Et,customFragmentShaderID:Lt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:Q,batching:Xt,batchingColor:Xt&&k._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&k.instanceColor!==null,instancingMorph:Nt&&k.morphTexture!==null,outputColorSpace:Ft===null?e.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Vt,matcap:re,envMap:Jt,envMapMode:Jt&&H.mapping,envMapPMREM:ue,envMapMaxLod:ue?Ut.length-1:null,envMapSize:ue?Ut[0].width:null,aoMap:de,lightMap:Ue,bumpMap:Fe,normalMap:fe,displacementMap:pe,emissiveMap:ve,normalMapObjectSpace:fe&&b.normalMapType===kc,normalMapTangentSpace:fe&&b.normalMapType===uo,packedNormalMap:fe&&b.normalMapType===uo&&ug(b.normalMap.format),metalnessMap:ye,roughnessMap:qe,anisotropy:z,anisotropyMap:Ae,clearcoat:Ye,clearcoatMap:E,clearcoatNormalMap:g,clearcoatRoughnessMap:U,diffuseRoughness:te,diffuseRoughnessMap:tt,dispersion:_e,retroreflection:mt,iridescence:ie,iridescenceMap:X,iridescenceThicknessMap:lt,sheen:Ot,sheenColorMap:ot,sheenRoughnessMap:q,specularMap:Y,specularColorMap:ct,specularIntensityMap:D,transmission:kt,transmissionMap:et,thicknessMap:j,gradientMap:ht,opaque:b.transparent===!1&&b.blending===cs&&b.alphaToCoverage===!1,alphaMap:pt,alphaTest:vt,alphaHash:Dt,combine:b.combine,mapUv:Vt&&M(b.map.channel),aoMapUv:de&&M(b.aoMap.channel),lightMapUv:Ue&&M(b.lightMap.channel),bumpMapUv:Fe&&M(b.bumpMap.channel),normalMapUv:fe&&M(b.normalMap.channel),displacementMapUv:pe&&M(b.displacementMap.channel),emissiveMapUv:ve&&M(b.emissiveMap.channel),metalnessMapUv:ye&&M(b.metalnessMap.channel),roughnessMapUv:qe&&M(b.roughnessMap.channel),anisotropyMapUv:Ae&&M(b.anisotropyMap.channel),clearcoatMapUv:E&&M(b.clearcoatMap.channel),clearcoatNormalMapUv:g&&M(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&M(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&M(b.diffuseRoughnessMap.channel),iridescenceMapUv:X&&M(b.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&M(b.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&M(b.sheenColorMap.channel),sheenRoughnessMapUv:q&&M(b.sheenRoughnessMap.channel),specularMapUv:Y&&M(b.specularMap.channel),specularColorMapUv:ct&&M(b.specularColorMap.channel),specularIntensityMapUv:D&&M(b.specularIntensityMap.channel),transmissionMapUv:et&&M(b.transmissionMap.channel),thicknessMapUv:j&&M(b.thicknessMap.channel),alphaMapUv:pt&&M(b.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(fe||z),vertexNormals:!!N.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!N.attributes.uv&&(Vt||pt),fog:!!at,useFog:b.fog===!0,fogExp2:!!at&&at.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||N.attributes.normal===void 0&&fe===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:xt,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:Rt,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:J.filter((Mt)=>Mt.texture!==null).length,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:b.dithering,shadowMapEnabled:e.shadowMap.enabled&&B.length>0,shadowMapType:e.shadowMap.type,toneMapping:St,decodeVideoTexture:Vt&&b.map.isVideoTexture===!0&&jt.getTransfer(b.map.colorSpace)===ce,decodeVideoTextureEmissive:ve&&b.emissiveMap.isVideoTexture===!0&&jt.getTransfer(b.emissiveMap.colorSpace)===ce,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===tn,flipSided:b.side===Ge,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Pt&&b.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&b.extensions.multiDraw===!0||Xt)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return qt.vertexUv1s=p.has(1),qt.vertexUv2s=p.has(2),qt.vertexUv3s=p.has(3),p.clear(),qt}function R(b){let A=[];if(b.shaderID)A.push(b.shaderID);else A.push(b.customVertexShaderID),A.push(b.customFragmentShaderID);if(b.defines!==void 0)for(let B in b.defines)A.push(B),A.push(b.defines[B]);if(b.isRawShaderMaterial===!1)y(A,b),S(A,b),A.push(e.outputColorSpace);return A.push(b.customProgramCacheKey),A.join()}function y(b,A){b.push(A.precision),b.push(A.outputColorSpace),b.push(A.envMapMode),b.push(A.envMapPMREM),b.push(A.envMapMaxLod),b.push(A.envMapSize),b.push(A.mapUv),b.push(A.alphaMapUv),b.push(A.lightMapUv),b.push(A.aoMapUv),b.push(A.bumpMapUv),b.push(A.normalMapUv),b.push(A.displacementMapUv),b.push(A.emissiveMapUv),b.push(A.metalnessMapUv),b.push(A.roughnessMapUv),b.push(A.anisotropyMapUv),b.push(A.clearcoatMapUv),b.push(A.clearcoatNormalMapUv),b.push(A.clearcoatRoughnessMapUv),b.push(A.diffuseRoughnessMapUv),b.push(A.iridescenceMapUv),b.push(A.iridescenceThicknessMapUv),b.push(A.sheenColorMapUv),b.push(A.sheenRoughnessMapUv),b.push(A.specularMapUv),b.push(A.specularColorMapUv),b.push(A.specularIntensityMapUv),b.push(A.transmissionMapUv),b.push(A.thicknessMapUv),b.push(A.combine),b.push(A.fogExp2),b.push(A.sizeAttenuation),b.push(A.morphTargetsCount),b.push(A.numSunLights),b.push(A.numDirLights),b.push(A.numPointLights),b.push(A.numSpotLights),b.push(A.numSpotLightMaps),b.push(A.numHemiLights),b.push(A.numRectAreaLights),b.push(A.numSunLightShadows),b.push(A.numDirLightShadows),b.push(A.numPointLightShadows),b.push(A.numSpotLightShadows),b.push(A.numSpotLightShadowsWithMaps),b.push(A.numLightProbes),b.push(A.numLightProbeGrids),b.push(A.shadowMapType),b.push(A.toneMapping),b.push(A.numClippingPlanes),b.push(A.numClipIntersection),b.push(A.depthPacking)}function S(b,A){if(d.disableAll(),A.instancing)d.enable(0);if(A.instancingColor)d.enable(1);if(A.instancingMorph)d.enable(2);if(A.matcap)d.enable(3);if(A.envMap)d.enable(4);if(A.normalMapObjectSpace)d.enable(5);if(A.normalMapTangentSpace)d.enable(6);if(A.clearcoat)d.enable(7);if(A.iridescence)d.enable(8);if(A.alphaTest)d.enable(9);if(A.vertexColors)d.enable(10);if(A.vertexAlphas)d.enable(11);if(A.vertexUv1s)d.enable(12);if(A.vertexUv2s)d.enable(13);if(A.vertexUv3s)d.enable(14);if(A.vertexTangents)d.enable(15);if(A.anisotropy)d.enable(16);if(A.alphaHash)d.enable(17);if(A.batching)d.enable(18);if(A.dispersion)d.enable(19);if(A.retroreflection)d.enable(24);if(A.diffuseRoughness)d.enable(25);if(A.batchingColor)d.enable(20);if(A.gradientMap)d.enable(21);if(A.packedNormalMap)d.enable(22);if(A.vertexNormals)d.enable(23);if(b.push(d.mask),d.disableAll(),A.fog)d.enable(0);if(A.useFog)d.enable(1);if(A.flatShading)d.enable(2);if(A.logarithmicDepthBuffer)d.enable(3);if(A.reversedDepthBuffer)d.enable(4);if(A.skinning)d.enable(5);if(A.morphTargets)d.enable(6);if(A.morphNormals)d.enable(7);if(A.morphColors)d.enable(8);if(A.premultipliedAlpha)d.enable(9);if(A.shadowMapEnabled)d.enable(10);if(A.doubleSided)d.enable(11);if(A.flipSided)d.enable(12);if(A.useDepthPacking)d.enable(13);if(A.dithering)d.enable(14);if(A.transmission)d.enable(15);if(A.sheen)d.enable(16);if(A.opaque)d.enable(17);if(A.pointsUvs)d.enable(18);if(A.decodeVideoTexture)d.enable(19);if(A.decodeVideoTextureEmissive)d.enable(20);if(A.alphaToCoverage)d.enable(21);if(A.numLightProbeGrids>0)d.enable(22);if(A.hasPositionAttribute)d.enable(23);b.push(d.mask)}function P(b){let A=x[b.type],B;if(A){let K=Mn[A];B=jc.clone(K.uniforms)}else B=b.uniforms;return B}function I(b,A){let B=v.get(A);if(B!==void 0)++B.usedTimes;else B=new cg(e,A,b,h),m.push(B),v.set(A,B);return B}function C(b){if(--b.usedTimes===0){let A=m.indexOf(b);m[A]=m[m.length-1],m.pop(),v.delete(b.cacheKey),b.destroy()}}function L(b){f.remove(b)}function F(){f.dispose()}return{getParameters:w,getProgramCacheKey:R,getUniforms:P,acquireProgram:I,releaseProgram:C,releaseShaderCache:L,programs:m,dispose:F}}function fg(){let e=new WeakMap;function s(d){return e.has(d)}function r(d){let f=e.get(d);if(f===void 0)f={},e.set(d,f);return f}function o(d){e.delete(d)}function h(d,f,p){e.get(d)[f]=p}function u(){e=new WeakMap}return{has:s,get:r,remove:o,update:h,dispose:u}}function pg(e,s){if(e.groupOrder!==s.groupOrder)return e.groupOrder-s.groupOrder;else if(e.renderOrder!==s.renderOrder)return e.renderOrder-s.renderOrder;else if(e.material.id!==s.material.id)return e.material.id-s.material.id;else if(e.materialVariant!==s.materialVariant)return e.materialVariant-s.materialVariant;else if(e.z!==s.z)return e.z-s.z;else return e.id-s.id}function Sh(e,s){if(e.groupOrder!==s.groupOrder)return e.groupOrder-s.groupOrder;else if(e.renderOrder!==s.renderOrder)return e.renderOrder-s.renderOrder;else if(e.z!==s.z)return s.z-e.z;else return e.id-s.id}function Mh(){let e=[],s=0,r=[],o=[],h=[];function u(){s=0,r.length=0,o.length=0,h.length=0}function d(x){let M=0;if(x.isInstancedMesh)M+=2;if(x.isSkinnedMesh)M+=1;return M}function f(x,M,w,R,y,S){let P=e[s];if(P===void 0)P={id:x.id,object:x,geometry:M,material:w,materialVariant:d(x),groupOrder:R,renderOrder:x.renderOrder,z:y,group:S},e[s]=P;else P.id=x.id,P.object=x,P.geometry=M,P.material=w,P.materialVariant=d(x),P.groupOrder=R,P.renderOrder=x.renderOrder,P.z=y,P.group=S;return s++,P}function p(x,M,w,R,y,S,P){if(P.reversedDepth===!0)y=-y;let I=f(x,M,w,R,y,S);if(w.transmission>0)o.push(I);else if(w.transparent===!0)h.push(I);else r.push(I)}function m(x,M,w,R,y,S){let P=f(x,M,w,R,y,S);if(w.transmission>0)o.unshift(P);else if(w.transparent===!0)h.unshift(P);else r.unshift(P)}function v(x,M){if(r.length>1)r.sort(x||pg);if(o.length>1)o.sort(M||Sh);if(h.length>1)h.sort(M||Sh)}function _(){for(let x=s,M=e.length;x<M;x++){let w=e[x];if(w.id===null)break;w.id=null,w.object=null,w.geometry=null,w.material=null,w.group=null}}return{opaque:r,transmissive:o,transparent:h,init:u,push:p,unshift:m,finish:_,sort:v}}function mg(){let e=new WeakMap;function s(o,h){let u=e.get(o),d;if(u===void 0)d=new Mh,e.set(o,[d]);else if(h>=u.length)d=new Mh,u.push(d);else d=u[h];return d}function r(){e=new WeakMap}return{get:s,dispose:r}}function gg(){let e={};return{get:function(s){if(e[s.id]!==void 0)return e[s.id];let r;switch(s.type){case"SunLight":case"DirectionalLight":r={direction:new G,color:new Wt};break;case"SpotLight":r={position:new G,direction:new G,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":r={position:new G,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":r={direction:new G,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":r={color:new Wt,position:new G,halfWidth:new G,halfHeight:new G};break}return e[s.id]=r,r}}}function _g(){let e={};return{get:function(s){if(e[s.id]!==void 0)return e[s.id];let r;switch(s.type){case"SunLight":case"DirectionalLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1000};break}return e[s.id]=r,r}}}var xg=0;function vg(e,s){return(s.castShadow?2:0)-(e.castShadow?2:0)+(s.map?1:0)-(e.map?1:0)}function yg(e){let s=new gg,r=_g(),o={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)o.probe.push(new G);let h=new G,u=new oe,d=new oe;function f(m){let v=0,_=0,x=0;for(let J=0;J<9;J++)o.probe[J].set(0,0,0);let M=0,w=0,R=0,y=0,S=0,P=0,I=0,C=0,L=0,F=0,b=0,A=0,B=0,K=0;m.sort(vg);for(let J=0,at=m.length;J<at;J++){let N=m[J],{color:nt,intensity:st,distance:H}=N,dt=null;if(N.shadow&&N.shadow.map)if(N.shadow.map.texture.format===li)dt=N.shadow.map.texture;else dt=N.shadow.map.depthTexture||N.shadow.map.texture;if(N.isAmbientLight)v+=nt.r*st,_+=nt.g*st,x+=nt.b*st;else if(N.isLightProbe){for(let Q=0;Q<9;Q++)o.probe[Q].addScaledVector(N.sh.coefficients[Q],st);K++}else if(N.isSunLight){let Q=s.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let rt=N.shadow,ut=r.get(N);ut.shadowIntensity=rt.intensity,ut.shadowBias=rt.bias,ut.shadowNormalBias=rt.normalBias,ut.shadowRadius=rt.radius,ut.shadowMapSize.copy(rt.mapSize).multiply(rt.getFrameExtents()),o.sunShadow[w]=ut,o.sunShadowMap[w]=dt;let Rt=rt.getViewportCount();for(let it=0;it<Rt;it++)o.sunShadowMatrix[R+it]=rt.getMatrix(it),o.sunShadowCascade[R+it]=rt._cascadeData[it];R+=Rt,w++}o.sun[M]=Q,M++}else if(N.isDirectionalLight){let Q=s.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let rt=N.shadow,ut=r.get(N);ut.shadowIntensity=rt.intensity,ut.shadowBias=rt.bias,ut.shadowNormalBias=rt.normalBias,ut.shadowRadius=rt.radius,ut.shadowMapSize=rt.mapSize,o.directionalShadow[y]=ut,o.directionalShadowMap[y]=dt,o.directionalShadowMatrix[y]=N.shadow.matrix,L++}o.directional[y]=Q,y++}else if(N.isSpotLight){let Q=s.get(N);Q.position.setFromMatrixPosition(N.matrixWorld),Q.color.copy(nt).multiplyScalar(st),Q.distance=H,Q.coneCos=Math.cos(N.angle),Q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Q.decay=N.decay,o.spot[P]=Q;let rt=N.shadow;if(N.map){if(o.spotLightMap[A]=N.map,A++,rt.updateMatrices(N),N.castShadow)B++}if(o.spotLightMatrix[P]=rt.matrix,N.castShadow){let ut=r.get(N);ut.shadowIntensity=rt.intensity,ut.shadowBias=rt.bias,ut.shadowNormalBias=rt.normalBias,ut.shadowRadius=rt.radius,ut.shadowMapSize=rt.mapSize,o.spotShadow[P]=ut,o.spotShadowMap[P]=dt,b++}P++}else if(N.isRectAreaLight){let Q=s.get(N);Q.color.copy(nt).multiplyScalar(st),Q.halfWidth.set(N.width*0.5,0,0),Q.halfHeight.set(0,N.height*0.5,0),o.rectArea[I]=Q,I++}else if(N.isPointLight){let Q=s.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),Q.distance=N.distance,Q.decay=N.decay,N.castShadow){let rt=N.shadow,ut=r.get(N);ut.shadowIntensity=rt.intensity,ut.shadowBias=rt.bias,ut.shadowNormalBias=rt.normalBias,ut.shadowRadius=rt.radius,ut.shadowMapSize=rt.mapSize,ut.shadowCameraNear=rt.camera.near,ut.shadowCameraFar=rt.camera.far,o.pointShadow[S]=ut,o.pointShadowMap[S]=dt,o.pointShadowMatrix[S]=N.shadow.matrix,F++}o.point[S]=Q,S++}else if(N.isHemisphereLight){let Q=s.get(N);Q.skyColor.copy(N.color).multiplyScalar(st),Q.groundColor.copy(N.groundColor).multiplyScalar(st),o.hemi[C]=Q,C++}}if(I>0)if(e.has("OES_texture_float_linear")===!0)o.rectAreaLTC1=yt.LTC_FLOAT_1,o.rectAreaLTC2=yt.LTC_FLOAT_2;else o.rectAreaLTC1=yt.LTC_HALF_1,o.rectAreaLTC2=yt.LTC_HALF_2;o.ambient[0]=v,o.ambient[1]=_,o.ambient[2]=x;let k=o.hash;if(k.sunLength!==M||k.directionalLength!==y||k.pointLength!==S||k.spotLength!==P||k.rectAreaLength!==I||k.hemiLength!==C||k.numSunShadows!==w||k.numDirectionalShadows!==L||k.numPointShadows!==F||k.numSpotShadows!==b||k.numSpotMaps!==A||k.numLightProbes!==K)o.sun.length=M,o.directional.length=y,o.spot.length=P,o.rectArea.length=I,o.point.length=S,o.hemi.length=C,o.sunShadow.length=w,o.sunShadowMap.length=w,o.sunShadowMatrix.length=R,o.sunShadowCascade.length=R,o.directionalShadow.length=L,o.directionalShadowMap.length=L,o.directionalShadowMatrix.length=L,o.pointShadow.length=F,o.pointShadowMap.length=F,o.pointShadowMatrix.length=F,o.spotShadow.length=b,o.spotShadowMap.length=b,o.spotLightMatrix.length=b+A-B,o.spotLightMap.length=A,o.numSpotLightShadowsWithMaps=B,o.numLightProbes=K,k.sunLength=M,k.directionalLength=y,k.pointLength=S,k.spotLength=P,k.rectAreaLength=I,k.hemiLength=C,k.numSunShadows=w,k.numDirectionalShadows=L,k.numPointShadows=F,k.numSpotShadows=b,k.numSpotMaps=A,k.numLightProbes=K,o.version=xg++}function p(m,v){let _=0,x=0,M=0,w=0,R=0,y=0,S=v.matrixWorldInverse;for(let P=0,I=m.length;P<I;P++){let C=m[P];if(C.isSunLight){let L=o.sun[_];L.direction.setFromMatrixPosition(C.matrixWorld),L.direction.transformDirection(S),_++}else if(C.isDirectionalLight){let L=o.directional[x];L.direction.setFromMatrixPosition(C.matrixWorld),h.setFromMatrixPosition(C.target.matrixWorld),L.direction.sub(h),L.direction.transformDirection(S),x++}else if(C.isSpotLight){let L=o.spot[w];L.position.setFromMatrixPosition(C.matrixWorld),L.position.applyMatrix4(S),L.direction.setFromMatrixPosition(C.matrixWorld),h.setFromMatrixPosition(C.target.matrixWorld),L.direction.sub(h),L.direction.transformDirection(S),w++}else if(C.isRectAreaLight){let L=o.rectArea[R];L.position.setFromMatrixPosition(C.matrixWorld),L.position.applyMatrix4(S),d.identity(),u.copy(C.matrixWorld),u.premultiply(S),d.extractRotation(u),L.halfWidth.set(C.width*0.5,0,0),L.halfHeight.set(0,C.height*0.5,0),L.halfWidth.applyMatrix4(d),L.halfHeight.applyMatrix4(d),R++}else if(C.isPointLight){let L=o.point[M];L.position.setFromMatrixPosition(C.matrixWorld),L.position.applyMatrix4(S),M++}else if(C.isHemisphereLight){let L=o.hemi[y];L.direction.setFromMatrixPosition(C.matrixWorld),L.direction.transformDirection(S),y++}}}return{setup:f,setupView:p,state:o}}function bh(e){let s=new yg(e),r=[],o=[],h=[];function u(_){v.camera=_,r.length=0,o.length=0,h.length=0}function d(_){if(_.isLightProbeGrid)h.push(_);else r.push(_)}function f(_){o.push(_)}function p(){s.setup(r),h.sort((_,x)=>_.priority-x.priority||_.id-x.id)}function m(_){s.setupView(r,_)}let v={lightsArray:r,shadowsArray:o,lightProbeGridArray:h,camera:null,lights:s,transmissionRenderTarget:{},textureUnits:0};return{init:u,state:v,setupLights:p,setupLightsView:m,pushLight:d,pushShadow:f}}function Sg(e){let s=new WeakMap;function r(h,u=0){let d=s.get(h),f;if(d===void 0)f=new bh(e),s.set(h,[f]);else if(u>=d.length)f=new bh(e),d.push(f);else f=d[u];return f}function o(){s=new WeakMap}return{get:r,dispose:o}}var Mg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bg=`uniform sampler2D shadow_pass;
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
}`,Eg=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Tg=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Eh=new oe,Rs=new G,$o=new G;function wg(e,s,r){let o=new ri,h=new It,u=new It,d=new ge,f=new Lo,p=new Do,m={},v=r.maxTextureSize,_={[Gn]:Ge,[Ge]:Gn,[tn]:tn},x=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:Mg,fragmentShader:bg}),M=x.clone();M.defines.HORIZONTAL_PASS=1;let w=new De;w.setAttribute("position",new Ze(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let R=new be(w,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ls;let S=this.type;this.render=function(F,b,A){if(y.enabled===!1)return;if(y.autoUpdate===!1&&y.needsUpdate===!1)return;if(F.length===0)return;if(this.type===Ql)Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ls;let B=e.getRenderTarget(),K=e.getActiveCubeFace(),k=e.getActiveMipmapLevel(),J=e.state;if(J.setBlending(ai),J.buffers.depth.getReversed()===!0)J.buffers.color.setClear(0,0,0,0);else J.buffers.color.setClear(1,1,1,1);J.buffers.depth.setTest(!0),J.setScissorTest(!1);let at=S!==this.type;if(at)b.traverse(function(N){if(N.material)if(Array.isArray(N.material))N.material.forEach((nt)=>nt.needsUpdate=!0);else N.material.needsUpdate=!0});for(let N=0,nt=F.length;N<nt;N++){let st=F[N],H=st.shadow;if(H===void 0){Bt("WebGLShadowMap:",st,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;h.copy(H.mapSize);let dt=H.getFrameExtents();if(h.multiply(dt),u.copy(H.mapSize),h.x>v||h.y>v){if(h.x>v)u.x=Math.floor(v/dt.x),h.x=u.x*dt.x,H.mapSize.x=u.x;if(h.y>v)u.y=Math.floor(v/dt.y),h.y=u.y*dt.y,H.mapSize.y=u.y}let Q=e.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Q,H.map===null||at===!0){if(H.map!==null){if(H.map.depthTexture!==null)H.map.depthTexture.dispose(),H.map.depthTexture=null;H.map.dispose()}if(this.type===ki){if(st.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new an(h.x,h.y,{format:li,type:xn,minFilter:sn,magFilter:sn,generateMipmaps:!1}),H.map.texture.name=st.name+".shadowMap",H.map.depthTexture=new $n(h.x,h.y,Ln),H.map.depthTexture.name=st.name+".shadowMapDepth",H.map.depthTexture.format=Wi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Wn,H.map.depthTexture.magFilter=Wn}else{if(st.isPointLight)H.map=new Wr(h.x),H.map.depthTexture=new Ir(h.x,Xn);else H.map=new an(h.x,h.y),H.map.depthTexture=new $n(h.x,h.y,Xn);if(H.map.depthTexture.name=st.name+".shadowMap",H.map.depthTexture.format=Wi,this.type===ls)H.map.depthTexture.compareFunction=Q?go:mo,H.map.depthTexture.minFilter=sn,H.map.depthTexture.magFilter=sn;else H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Wn,H.map.depthTexture.magFilter=Wn}H.camera.updateProjectionMatrix()}if(H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==h.x||H.map.height!==h.y))H.map.setSize(h.x,h.y);let rt=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();if(st.isPointLight!==!0)H.updateMatrices(st,A);let ut=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:A.layers;for(let Rt=0;Rt<rt;Rt++){let it=H.getCamera(Rt);if(st.isPointLight){let{camera:ft,matrix:Et}=H,Lt=st.distance||ft.far;if(Lt!==ft.far)ft.far=Lt,ft.updateProjectionMatrix();Rs.setFromMatrixPosition(st.matrixWorld),ft.position.copy(Rs),$o.copy(ft.position),$o.add(Eg[Rt]),ft.up.copy(Tg[Rt]),ft.lookAt($o),ft.updateMatrixWorld(),Et.makeTranslation(-Rs.x,-Rs.y,-Rs.z),Eh.multiplyMatrices(ft.projectionMatrix,ft.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Eh,ft.coordinateSystem,ft.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)e.setRenderTarget(H.map,Rt),e.clear();else{if(Rt===0)e.setRenderTarget(H.map),e.clear();let ft=H.getViewport(Rt);d.set(u.x*ft.x,u.y*ft.y,u.x*ft.z,u.y*ft.w),J.viewport(d)}o=H.getFrustum(Rt),C(b,A,it,st,ut,this.type)}if(H.isPointLightShadow!==!0&&this.type===ki)P(H,A);H.needsUpdate=!1}S=this.type,y.needsUpdate=!1,e.setRenderTarget(B,K,k)};function P(F,b){let A=s.update(R);if(x.defines.VSM_SAMPLES!==F.blurSamples)x.defines.VSM_SAMPLES=F.blurSamples,M.defines.VSM_SAMPLES=F.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0;if(F.mapPass===null)F.mapPass=new an(h.x,h.y,{format:li,type:xn});else if(F.mapPass.width!==F.map.width||F.mapPass.height!==F.map.height)F.mapPass.setSize(F.map.width,F.map.height);x.uniforms.shadow_pass.value=F.map.depthTexture,x.uniforms.resolution.value.set(F.map.width,F.map.height),x.uniforms.radius.value=F.radius,e.setRenderTarget(F.mapPass),e.clear(),e.renderBufferDirect(b,null,A,x,R,null),M.uniforms.shadow_pass.value=F.mapPass.texture,M.uniforms.resolution.value.set(F.map.width,F.map.height),M.uniforms.radius.value=F.radius,e.setRenderTarget(F.map),e.clear(),e.renderBufferDirect(b,null,A,M,R,null)}function I(F,b,A,B){let K=null,k=A.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(k!==void 0)K=k;else if(K=A.isPointLight===!0?p:f,e.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let J=K.uuid,at=b.uuid,N=m[J];if(N===void 0)N={},m[J]=N;let nt=N[at];if(nt===void 0)nt=K.clone(),N[at]=nt,b.addEventListener("dispose",L);K=nt}if(K.visible=b.visible,K.wireframe=b.wireframe,B===ki)K.side=b.shadowSide!==null?b.shadowSide:b.side;else K.side=b.shadowSide!==null?b.shadowSide:_[b.side];if(K.alphaMap=b.alphaMap,K.alphaTest=b.alphaToCoverage===!0?0.5:b.alphaTest,K.map=b.map,K.clipShadows=b.clipShadows,K.clippingPlanes=b.clippingPlanes,K.clipIntersection=b.clipIntersection,K.displacementMap=b.displacementMap,K.displacementScale=b.displacementScale,K.displacementBias=b.displacementBias,K.wireframeLinewidth=b.wireframeLinewidth,K.linewidth=b.linewidth,A.isPointLight===!0&&K.isMeshDistanceMaterial===!0){let J=e.properties.get(K);J.light=A}return K}function C(F,b,A,B,K,k){if(F.visible===!1)return;if(F.layers.test(K)&&(F.isMesh||F.isLine||F.isPoints)){if((F.castShadow||F.receiveShadow&&k===ki)&&(!F.frustumCulled||F.intersectsFrustum(o))){F.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,F.matrixWorld);let N=s.update(F),nt=F.material;if(Array.isArray(nt)){let st=N.groups;for(let H=0,dt=st.length;H<dt;H++){let Q=st[H],rt=nt[Q.materialIndex];if(rt&&rt.visible){let ut=I(F,rt,B,k);F.onBeforeShadow(e,F,b,A,N,ut,Q),e.renderBufferDirect(A,null,N,ut,F,Q),F.onAfterShadow(e,F,b,A,N,ut,Q)}}}else if(nt.visible){let st=I(F,nt,B,k);F.onBeforeShadow(e,F,b,A,N,st,null),e.renderBufferDirect(A,null,N,st,F,null),F.onAfterShadow(e,F,b,A,N,st,null)}}}let at=F.children;for(let N=0,nt=at.length;N<nt;N++)C(at[N],b,A,B,K,k)}function L(F){F.target.removeEventListener("dispose",L);for(let A in m){let B=m[A],K=F.target.uuid;if(K in B)B[K].dispose(),delete B[K]}}}function Ag(e,s){function r(){let D=!1,et=new ge,j=null,ht=new ge(0,0,0,0);return{setMask:function(pt){if(j!==pt&&!D)e.colorMask(pt,pt,pt,pt),j=pt},setLocked:function(pt){D=pt},setClear:function(pt,vt,Dt,Pt,St){if(St===!0)pt*=Pt,vt*=Pt,Dt*=Pt;if(et.set(pt,vt,Dt,Pt),ht.equals(et)===!1)e.clearColor(pt,vt,Dt,Pt),ht.copy(et)},reset:function(){D=!1,j=null,ht.set(-1,0,0,0)}}}function o(){let D=!1,et=!1,j=null,ht=null,pt=null;return{setReversed:function(vt){if(et!==vt){let Dt=s.get("EXT_clip_control");if(vt)Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT);else Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT);et=vt;let Pt=pt;pt=null,this.setClear(Pt)}},getReversed:function(){return et},setTest:function(vt){if(vt)xt(e.DEPTH_TEST);else Nt(e.DEPTH_TEST)},setMask:function(vt){if(j!==vt&&!D)e.depthMask(vt),j=vt},setFunc:function(vt){if(et)vt=Jc[vt];if(ht!==vt){switch(vt){case yc:e.depthFunc(e.NEVER);break;case Sc:e.depthFunc(e.ALWAYS);break;case Mc:e.depthFunc(e.LESS);break;case Ma:e.depthFunc(e.LEQUAL);break;case bc:e.depthFunc(e.EQUAL);break;case Ec:e.depthFunc(e.GEQUAL);break;case Tc:e.depthFunc(e.GREATER);break;case wc:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ht=vt}},setLocked:function(vt){D=vt},setClear:function(vt){if(pt!==vt){if(pt=vt,et)vt=1-vt;e.clearDepth(vt)}},reset:function(){D=!1,j=null,ht=null,pt=null,et=!1}}}function h(){let D=!1,et=null,j=null,ht=null,pt=null,vt=null,Dt=null,Pt=null,St=null;return{setTest:function(Ut){if(!D)if(Ut)xt(e.STENCIL_TEST);else Nt(e.STENCIL_TEST)},setMask:function(Ut){if(et!==Ut&&!D)e.stencilMask(Ut),et=Ut},setFunc:function(Ut,qt,Mt){if(j!==Ut||ht!==qt||pt!==Mt)e.stencilFunc(Ut,qt,Mt),j=Ut,ht=qt,pt=Mt},setOp:function(Ut,qt,Mt){if(vt!==Ut||Dt!==qt||Pt!==Mt)e.stencilOp(Ut,qt,Mt),vt=Ut,Dt=qt,Pt=Mt},setLocked:function(Ut){D=Ut},setClear:function(Ut){if(St!==Ut)e.clearStencil(Ut),St=Ut},reset:function(){D=!1,et=null,j=null,ht=null,pt=null,vt=null,Dt=null,Pt=null,St=null}}}let u=new r,d=new o,f=new h,p={},m=new WeakMap,v={},_={},x={},M=new WeakMap,w=[],R=null,y=!1,S=null,P=null,I=null,C=null,L=null,F=null,b=null,A=new Wt(0,0,0),B=0,K=!1,k=null,J=null,at=null,N=null,nt=null,st=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,dt=0,Q=e.getParameter(e.VERSION);if(Q.indexOf("WebGL")!==-1)dt=parseFloat(/^WebGL (\d)/.exec(Q)[1]),H=dt>=1;else if(Q.indexOf("OpenGL ES")!==-1)dt=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),H=dt>=2;let rt=null,ut={},Rt=e.getParameter(e.SCISSOR_BOX),it=e.getParameter(e.VIEWPORT),ft=new ge().fromArray(Rt),Et=new ge().fromArray(it);function Lt(D,et,j,ht){let pt=new Uint8Array(4),vt=e.createTexture();e.bindTexture(D,vt),e.texParameteri(D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(D,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Dt=0;Dt<j;Dt++)if(D===e.TEXTURE_3D||D===e.TEXTURE_2D_ARRAY)e.texImage3D(et,0,e.RGBA,1,1,ht,0,e.RGBA,e.UNSIGNED_BYTE,pt);else e.texImage2D(et+Dt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,pt);return vt}let Ft={};Ft[e.TEXTURE_2D]=Lt(e.TEXTURE_2D,e.TEXTURE_2D,1),Ft[e.TEXTURE_CUBE_MAP]=Lt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[e.TEXTURE_2D_ARRAY]=Lt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ft[e.TEXTURE_3D]=Lt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),u.setClear(0,0,0,1),d.setClear(1),f.setClear(0),xt(e.DEPTH_TEST),d.setFunc(Ma),Fe(!1),fe(va),xt(e.CULL_FACE),de(ai);function xt(D){if(v[D]!==!0)e.enable(D),v[D]=!0}function Nt(D){if(v[D]!==!1)e.disable(D),v[D]=!1}function Xt(D,et){if(x[D]!==et){if(e.bindFramebuffer(D,et),x[D]=et,D===e.DRAW_FRAMEBUFFER)x[e.FRAMEBUFFER]=et;if(D===e.FRAMEBUFFER)x[e.DRAW_FRAMEBUFFER]=et;return!0}return!1}function Vt(D,et){let j=w,ht=!1;if(D){if(j=M.get(et),j===void 0)j=[],M.set(et,j);let pt=D.textures;if(j.length!==pt.length||j[0]!==e.COLOR_ATTACHMENT0){for(let vt=0,Dt=pt.length;vt<Dt;vt++)j[vt]=e.COLOR_ATTACHMENT0+vt;j.length=pt.length,ht=!0}}else if(j[0]!==e.BACK)j[0]=e.BACK,ht=!0;if(ht)e.drawBuffers(j)}function re(D){if(R!==D)return e.useProgram(D),R=D,!0;return!1}let Jt={[Gi]:e.FUNC_ADD,[ec]:e.FUNC_SUBTRACT,[nc]:e.FUNC_REVERSE_SUBTRACT};Jt[ic]=e.MIN,Jt[sc]=e.MAX;let ue={[rc]:e.ZERO,[ac]:e.ONE,[oc]:e.SRC_COLOR,[cc]:e.SRC_ALPHA,[mc]:e.SRC_ALPHA_SATURATE,[fc]:e.DST_COLOR,[uc]:e.DST_ALPHA,[lc]:e.ONE_MINUS_SRC_COLOR,[hc]:e.ONE_MINUS_SRC_ALPHA,[pc]:e.ONE_MINUS_DST_COLOR,[dc]:e.ONE_MINUS_DST_ALPHA,[gc]:e.CONSTANT_COLOR,[_c]:e.ONE_MINUS_CONSTANT_COLOR,[xc]:e.CONSTANT_ALPHA,[vc]:e.ONE_MINUS_CONSTANT_ALPHA};function de(D,et,j,ht,pt,vt,Dt,Pt,St,Ut){if(D===ai){if(y===!0)Nt(e.BLEND),y=!1;return}if(y===!1)xt(e.BLEND),y=!0;if(D!==tc){if(D!==S||Ut!==K){if(P!==Gi||L!==Gi)e.blendEquation(e.FUNC_ADD),P=Gi,L=Gi;if(Ut)switch(D){case cs:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Hn:e.blendFunc(e.ONE,e.ONE);break;case ya:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Sa:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:zt("WebGLState: Invalid blending: ",D);break}else switch(D){case cs:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Hn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case ya:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sa:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",D);break}I=null,C=null,F=null,b=null,A.set(0,0,0),B=0,S=D,K=Ut}return}if(pt=pt||et,vt=vt||j,Dt=Dt||ht,et!==P||pt!==L)e.blendEquationSeparate(Jt[et],Jt[pt]),P=et,L=pt;if(j!==I||ht!==C||vt!==F||Dt!==b)e.blendFuncSeparate(ue[j],ue[ht],ue[vt],ue[Dt]),I=j,C=ht,F=vt,b=Dt;if(Pt.equals(A)===!1||St!==B)e.blendColor(Pt.r,Pt.g,Pt.b,St),A.copy(Pt),B=St;S=D,K=!1}function Ue(D,et){D.side===tn?Nt(e.CULL_FACE):xt(e.CULL_FACE);let j=D.side===Ge;if(et)j=!j;Fe(j),D.blending===cs&&D.transparent===!1?de(ai):de(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),d.setFunc(D.depthFunc),d.setTest(D.depthTest),d.setMask(D.depthWrite),u.setMask(D.colorWrite);let ht=D.stencilWrite;if(f.setTest(ht),ht)f.setMask(D.stencilWriteMask),f.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),f.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass);ve(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?xt(e.SAMPLE_ALPHA_TO_COVERAGE):Nt(e.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(D){if(k!==D){if(D)e.frontFace(e.CW);else e.frontFace(e.CCW);k=D}}function fe(D){if(D!==Kl){if(xt(e.CULL_FACE),D!==J)if(D===va)e.cullFace(e.BACK);else if(D===jl)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else Nt(e.CULL_FACE);J=D}function pe(D){if(D!==at){if(H)e.lineWidth(D);at=D}}function ve(D,et,j){if(D){if(xt(e.POLYGON_OFFSET_FILL),N!==et||nt!==j){if(N=et,nt=j,d.getReversed())et=-et,j=-j;e.polygonOffset(et,j)}}else Nt(e.POLYGON_OFFSET_FILL)}function ye(D){if(D)xt(e.SCISSOR_TEST);else Nt(e.SCISSOR_TEST)}function qe(D){if(D===void 0)D=e.TEXTURE0+st-1;if(rt!==D)e.activeTexture(D),rt=D}function z(D,et,j){if(j===void 0)if(rt===null)j=e.TEXTURE0+st-1;else j=rt;let ht=ut[j];if(ht===void 0)ht={type:void 0,texture:void 0},ut[j]=ht;if(ht.type!==D||ht.texture!==et){if(rt!==j)e.activeTexture(j),rt=j;e.bindTexture(D,et||Ft[D]),ht.type=D,ht.texture=et}}function Ye(){let D=ut[rt];if(D!==void 0&&D.type!==void 0)e.bindTexture(D.type,null),D.type=void 0,D.texture=void 0}function te(){try{e.compressedTexImage2D(...arguments)}catch(D){zt("WebGLState:",D)}}function _e(){try{e.compressedTexImage3D(...arguments)}catch(D){zt("WebGLState:",D)}}function mt(){try{e.texSubImage2D(...arguments)}catch(D){zt("WebGLState:",D)}}function ie(){try{e.texSubImage3D(...arguments)}catch(D){zt("WebGLState:",D)}}function Ot(){try{e.compressedTexSubImage2D(...arguments)}catch(D){zt("WebGLState:",D)}}function kt(){try{e.compressedTexSubImage3D(...arguments)}catch(D){zt("WebGLState:",D)}}function Ae(){try{e.texStorage2D(...arguments)}catch(D){zt("WebGLState:",D)}}function E(){try{e.texStorage3D(...arguments)}catch(D){zt("WebGLState:",D)}}function g(){try{e.texImage2D(...arguments)}catch(D){zt("WebGLState:",D)}}function U(){try{e.texImage3D(...arguments)}catch(D){zt("WebGLState:",D)}}function tt(D){if(_[D]!==void 0)return _[D];else return e.getParameter(D)}function X(D,et){if(_[D]!==et)e.pixelStorei(D,et),_[D]=et}function lt(D){if(ft.equals(D)===!1)e.scissor(D.x,D.y,D.z,D.w),ft.copy(D)}function ot(D){if(Et.equals(D)===!1)e.viewport(D.x,D.y,D.z,D.w),Et.copy(D)}function q(D,et){let j=m.get(et);if(j===void 0)j=new WeakMap,m.set(et,j);let ht=j.get(D);if(ht===void 0)ht=e.getUniformBlockIndex(et,D.name),e.uniformBlockBinding(et,ht,ht),j.set(D,ht)}function Y(D,et,j){let pt=m.get(et).get(D);if(p[pt]!==j)e.bindBufferBase(e.UNIFORM_BUFFER,pt,j),p[pt]=j}function ct(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),d.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),v={},_={},rt=null,ut={},x={},p={},M=new WeakMap,w=[],R=null,y=!1,S=null,P=null,I=null,C=null,L=null,F=null,b=null,A=new Wt(0,0,0),B=0,K=!1,k=null,J=null,at=null,N=null,nt=null,ft.set(0,0,e.canvas.width,e.canvas.height),Et.set(0,0,e.canvas.width,e.canvas.height),u.reset(),d.reset(),f.reset()}return{buffers:{color:u,depth:d,stencil:f},enable:xt,disable:Nt,bindFramebuffer:Xt,drawBuffers:Vt,useProgram:re,setBlending:de,setMaterial:Ue,setFlipSided:Fe,setCullFace:fe,setLineWidth:pe,setPolygonOffset:ve,setScissorTest:ye,activeTexture:qe,bindTexture:z,unbindTexture:Ye,compressedTexImage2D:te,compressedTexImage3D:_e,texImage2D:g,texImage3D:U,pixelStorei:X,getParameter:tt,updateUBOMapping:q,uniformBlockBinding:Y,texStorage2D:Ae,texStorage3D:E,texSubImage2D:mt,texSubImage3D:ie,compressedTexSubImage2D:Ot,compressedTexSubImage3D:kt,scissor:lt,viewport:ot,reset:ct}}function Rg(e,s,r,o,h,u,d){let f=s.has("WEBGL_multisampled_render_to_texture")?s.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new It,v=new WeakMap,_=new Set,x,M=new WeakMap,w=new Set,R=new FinalizationRegistry((E)=>w.delete(E)),y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(E){}function S(E,g){return y?new OffscreenCanvas(E,g):Oi("canvas")}function P(E,g,U){let tt=1,X=Ae(E);if(X.width>U||X.height>U)tt=U/Math.max(X.width,X.height);if(tt<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let lt=Math.floor(tt*X.width),ot=Math.floor(tt*X.height);if(x===void 0)x=S(lt,ot);let q=g?S(lt,ot):x;return q.width=lt,q.height=ot,q.getContext("2d").drawImage(E,0,0,lt,ot),Bt("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+lt+"x"+ot+")."),q}else{if("data"in E)Bt("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+").");return E}return E}function I(E){return E.generateMipmaps}function C(E){e.generateMipmap(E)}function L(E){if(E.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(E.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function F(E,g,U,tt,X,lt=!1){if(E!==null){if(e[E]!==void 0)return e[E];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ot;if(tt){if(ot=s.get("EXT_texture_norm16"),!ot)Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let q=g;if(g===e.RED){if(U===e.FLOAT)q=e.R32F;if(U===e.HALF_FLOAT)q=e.R16F;if(U===e.UNSIGNED_BYTE)q=e.R8;if(U===e.UNSIGNED_SHORT&&ot)q=ot.R16_EXT;if(U===e.SHORT&&ot)q=ot.R16_SNORM_EXT}if(g===e.RED_INTEGER){if(U===e.UNSIGNED_BYTE)q=e.R8UI;if(U===e.UNSIGNED_SHORT)q=e.R16UI;if(U===e.UNSIGNED_INT)q=e.R32UI;if(U===e.BYTE)q=e.R8I;if(U===e.SHORT)q=e.R16I;if(U===e.INT)q=e.R32I}if(g===e.RG){if(U===e.FLOAT)q=e.RG32F;if(U===e.HALF_FLOAT)q=e.RG16F;if(U===e.UNSIGNED_BYTE)q=e.RG8;if(U===e.UNSIGNED_SHORT&&ot)q=ot.RG16_EXT;if(U===e.SHORT&&ot)q=ot.RG16_SNORM_EXT}if(g===e.RG_INTEGER){if(U===e.UNSIGNED_BYTE)q=e.RG8UI;if(U===e.UNSIGNED_SHORT)q=e.RG16UI;if(U===e.UNSIGNED_INT)q=e.RG32UI;if(U===e.BYTE)q=e.RG8I;if(U===e.SHORT)q=e.RG16I;if(U===e.INT)q=e.RG32I}if(g===e.RGB_INTEGER){if(U===e.UNSIGNED_BYTE)q=e.RGB8UI;if(U===e.UNSIGNED_SHORT)q=e.RGB16UI;if(U===e.UNSIGNED_INT)q=e.RGB32UI;if(U===e.BYTE)q=e.RGB8I;if(U===e.SHORT)q=e.RGB16I;if(U===e.INT)q=e.RGB32I}if(g===e.RGBA_INTEGER){if(U===e.UNSIGNED_BYTE)q=e.RGBA8UI;if(U===e.UNSIGNED_SHORT)q=e.RGBA16UI;if(U===e.UNSIGNED_INT)q=e.RGBA32UI;if(U===e.BYTE)q=e.RGBA8I;if(U===e.SHORT)q=e.RGBA16I;if(U===e.INT)q=e.RGBA32I}if(g===e.RGB){if(U===e.UNSIGNED_SHORT&&ot)q=ot.RGB16_EXT;if(U===e.SHORT&&ot)q=ot.RGB16_SNORM_EXT;if(U===e.UNSIGNED_INT_5_9_9_9_REV)q=e.RGB9_E5;if(U===e.UNSIGNED_INT_10F_11F_11F_REV)q=e.R11F_G11F_B10F}if(g===e.RGBA){let Y=lt?po:jt.getTransfer(X);if(U===e.FLOAT)q=e.RGBA32F;if(U===e.HALF_FLOAT)q=e.RGBA16F;if(U===e.UNSIGNED_BYTE)q=Y===ce?e.SRGB8_ALPHA8:e.RGBA8;if(U===e.UNSIGNED_SHORT&&ot)q=ot.RGBA16_EXT;if(U===e.SHORT&&ot)q=ot.RGBA16_SNORM_EXT;if(U===e.UNSIGNED_SHORT_4_4_4_4)q=e.RGBA4;if(U===e.UNSIGNED_SHORT_5_5_5_1)q=e.RGB5_A1}if(q===e.R16F||q===e.R32F||q===e.RG16F||q===e.RG32F||q===e.RGBA16F||q===e.RGBA32F)s.get("EXT_color_buffer_float");return q}function b(E,g){let U;if(E){if(g===null||g===Xn||g===oi)U=e.DEPTH24_STENCIL8;else if(g===Ln)U=e.DEPTH32F_STENCIL8;else if(g===fs)U=e.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(g===null||g===Xn||g===oi)U=e.DEPTH_COMPONENT24;else if(g===Ln)U=e.DEPTH_COMPONENT32F;else if(g===fs)U=e.DEPTH_COMPONENT16;return U}function A(E,g){if(I(E)===!0||E.isFramebufferTexture&&E.minFilter!==Wn&&E.minFilter!==sn)return Math.log2(Math.max(g.width,g.height))+1;else if(E.mipmaps.length>0)return E.mipmaps.length;else if(E.isCompressedTexture&&Array.isArray(E.image))return g.mipmaps.length;else return 1}function B(E){let g=new WeakRef(E);o.get(E).__ref=g,w.add(g),R.register(E,g,g)}function K(E){let g=o.get(E).__ref;if(g===void 0)return;w.delete(g),R.unregister(g)}function k(E){at(E.target)}function J(E){N(E.target)}function at(E){if(E.removeEventListener("dispose",k),K(E),st(E),E.isVideoTexture)v.delete(E);if(E.isHTMLTexture)_.delete(E)}function N(E){E.removeEventListener("dispose",J),K(E),dt(E)}function nt(){for(let E of w){let g=E.deref();if(g===void 0)continue;if(g.isRenderTarget===!0)N(g);else at(g)}w.clear(),_.clear()}function st(E){let g=o.get(E);if(g.__webglInit===void 0)return;let U=E.source,tt=M.get(U);if(tt){let X=tt[g.__cacheKey];if(X.usedTimes--,X.usedTimes===0)H(E);if(Object.keys(tt).length===0)M.delete(U)}o.remove(E)}function H(E){let g=o.get(E);e.deleteTexture(g.__webglTexture);let U=E.source,tt=M.get(U);delete tt[g.__cacheKey],d.memory.textures--}function dt(E){let g=o.get(E);if(g.__depthDisposeCallback)g.__depthDisposeCallback();let U=E.depthTexture;if(U&&U.renderTarget===E)at(U);if(E.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(g.__webglFramebuffer[X]))for(let lt=0;lt<g.__webglFramebuffer[X].length;lt++)e.deleteFramebuffer(g.__webglFramebuffer[X][lt]);else e.deleteFramebuffer(g.__webglFramebuffer[X]);if(g.__webglDepthbuffer)e.deleteRenderbuffer(g.__webglDepthbuffer[X])}else{if(Array.isArray(g.__webglFramebuffer))for(let X=0;X<g.__webglFramebuffer.length;X++)e.deleteFramebuffer(g.__webglFramebuffer[X]);else e.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer)e.deleteRenderbuffer(g.__webglDepthbuffer);if(g.__webglMultisampledFramebuffer)e.deleteFramebuffer(g.__webglMultisampledFramebuffer);if(g.__webglColorRenderbuffer){for(let X=0;X<g.__webglColorRenderbuffer.length;X++)if(g.__webglColorRenderbuffer[X])e.deleteRenderbuffer(g.__webglColorRenderbuffer[X])}if(g.__webglDepthRenderbuffer)e.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let tt=E.textures;for(let X=0,lt=tt.length;X<lt;X++){let ot=o.get(tt[X]);if(ot.__webglTexture)e.deleteTexture(ot.__webglTexture),d.memory.textures--;o.remove(tt[X])}o.remove(E)}let Q=0;function rt(){Q=0}function ut(){return Q}function Rt(E){Q=E}function it(){let E=Q;if(E>=h.maxTextures)Bt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+h.maxTextures);return Q+=1,E}function ft(E){let g=[];return g.push(E.wrapS),g.push(E.wrapT),g.push(E.wrapR||0),g.push(E.magFilter),g.push(E.minFilter),g.push(E.anisotropy),g.push(E.internalFormat),g.push(E.format),g.push(E.type),g.push(E.generateMipmaps),g.push(E.mipmapsAutoUpdate),g.push(E.premultiplyAlpha),g.push(E.flipY),g.push(E.unpackAlignment),g.push(E.colorSpace),g.join()}function Et(E,g){let U=o.get(E);if(E.isVideoTexture)Ot(E);if(E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&U.__version!==E.version){let tt=E.image;if(tt===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ue(U,E,g);return}}else if(E.isExternalTexture)U.__webglTexture=E.sourceTexture?E.sourceTexture:null;r.bindTexture(e.TEXTURE_2D,U.__webglTexture,e.TEXTURE0+g)}function Lt(E,g){let U=o.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&U.__version!==E.version){Ue(U,E,g);return}else if(E.isExternalTexture)U.__webglTexture=E.sourceTexture?E.sourceTexture:null;r.bindTexture(e.TEXTURE_2D_ARRAY,U.__webglTexture,e.TEXTURE0+g)}function Ft(E,g){let U=o.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&U.__version!==E.version){Ue(U,E,g);return}r.bindTexture(e.TEXTURE_3D,U.__webglTexture,e.TEXTURE0+g)}function xt(E,g){let U=o.get(E);if(E.version>0&&U.__version!==E.version){Fe(U,E,g);return}r.bindTexture(e.TEXTURE_CUBE_MAP,U.__webglTexture,e.TEXTURE0+g)}let Nt={[Pc]:e.REPEAT,[fr]:e.CLAMP_TO_EDGE,[Ic]:e.MIRRORED_REPEAT},Xt={[Wn]:e.NEAREST,[Lc]:e.NEAREST_MIPMAP_NEAREST,[ds]:e.NEAREST_MIPMAP_LINEAR,[sn]:e.LINEAR,[pr]:e.LINEAR_MIPMAP_NEAREST,[Vn]:e.LINEAR_MIPMAP_LINEAR},Vt={[Gc]:e.NEVER,[_o]:e.ALWAYS,[Hc]:e.LESS,[mo]:e.LEQUAL,[Wc]:e.EQUAL,[go]:e.GEQUAL,[Vc]:e.GREATER,[Xc]:e.NOTEQUAL};function re(E,g){if(g.type===Ln&&s.has("OES_texture_float_linear")===!1&&(g.magFilter===sn||g.magFilter===pr||g.magFilter===ds||g.magFilter===Vn||g.minFilter===sn||g.minFilter===pr||g.minFilter===ds||g.minFilter===Vn))Bt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(e.texParameteri(E,e.TEXTURE_WRAP_S,Nt[g.wrapS]),e.texParameteri(E,e.TEXTURE_WRAP_T,Nt[g.wrapT]),E===e.TEXTURE_3D||E===e.TEXTURE_2D_ARRAY)e.texParameteri(E,e.TEXTURE_WRAP_R,Nt[g.wrapR]);if(e.texParameteri(E,e.TEXTURE_MAG_FILTER,Xt[g.magFilter]),e.texParameteri(E,e.TEXTURE_MIN_FILTER,Xt[g.minFilter]),g.compareFunction)e.texParameteri(E,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(E,e.TEXTURE_COMPARE_FUNC,Vt[g.compareFunction]);if(s.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Wn)return;if(g.minFilter!==ds&&g.minFilter!==Vn)return;if(g.type===Ln&&s.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||o.get(g).__currentAnisotropy){let U=s.get("EXT_texture_filter_anisotropic");e.texParameterf(E,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,h.getMaxAnisotropy())),o.get(g).__currentAnisotropy=g.anisotropy}}}function Jt(E,g){let U=!1;if(E.__webglInit===void 0)E.__webglInit=!0,g.addEventListener("dispose",k),B(g);let tt=g.source,X=M.get(tt);if(X===void 0)X={},M.set(tt,X);let lt=ft(g);if(lt!==E.__cacheKey){if(X[lt]===void 0)X[lt]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,U=!0;X[lt].usedTimes++;let ot=X[E.__cacheKey];if(ot!==void 0){if(X[E.__cacheKey].usedTimes--,ot.usedTimes===0)H(g)}E.__cacheKey=lt,E.__webglTexture=X[lt].texture}return U}function ue(E,g,U){return Math.floor(Math.floor(E/U)/g)}function de(E,g,U,tt){let lt=E.updateRanges;if(lt.length===0)r.texSubImage2D(e.TEXTURE_2D,0,0,0,g.width,g.height,U,tt,g.data);else{lt.sort((D,et)=>D.start-et.start);let ot=0;for(let D=1;D<lt.length;D++){let et=lt[ot],j=lt[D],ht=et.start+et.count,pt=ue(j.start,g.width,4),vt=ue(et.start,g.width,4);if(j.start<=ht+1&&pt===vt&&ue(j.start+j.count-1,g.width,4)===pt)et.count=Math.max(et.count,j.start+j.count-et.start);else++ot,lt[ot]=j}lt.length=ot+1;let q=r.getParameter(e.UNPACK_ROW_LENGTH),Y=r.getParameter(e.UNPACK_SKIP_PIXELS),ct=r.getParameter(e.UNPACK_SKIP_ROWS);r.pixelStorei(e.UNPACK_ROW_LENGTH,g.width);for(let D=0,et=lt.length;D<et;D++){let j=lt[D],ht=Math.floor(j.start/4),pt=Math.ceil(j.count/4),vt=ht%g.width,Dt=Math.floor(ht/g.width),Pt=pt,St=1;r.pixelStorei(e.UNPACK_SKIP_PIXELS,vt),r.pixelStorei(e.UNPACK_SKIP_ROWS,Dt),r.texSubImage2D(e.TEXTURE_2D,0,vt,Dt,Pt,1,U,tt,g.data)}E.clearUpdateRanges(),r.pixelStorei(e.UNPACK_ROW_LENGTH,q),r.pixelStorei(e.UNPACK_SKIP_PIXELS,Y),r.pixelStorei(e.UNPACK_SKIP_ROWS,ct)}}function Ue(E,g,U){let tt=e.TEXTURE_2D;if(g.isDataArrayTexture||g.isCompressedArrayTexture)tt=e.TEXTURE_2D_ARRAY;if(g.isData3DTexture)tt=e.TEXTURE_3D;let X=Jt(E,g),lt=g.source;r.bindTexture(tt,E.__webglTexture,e.TEXTURE0+U);let ot=o.get(lt);if(lt.version!==ot.__version||X===!0){if(r.activeTexture(e.TEXTURE0+U),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){let St=jt.getPrimaries(jt.workingColorSpace),Ut=g.colorSpace===ci?null:jt.getPrimaries(g.colorSpace),qt=g.colorSpace===ci||St===Ut?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}r.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment);let Y=P(g.image,!1,h.maxTextureSize);Y=kt(g,Y);let ct=u.convert(g.format,g.colorSpace),D=u.convert(g.type),et=F(g.internalFormat,ct,D,g.normalized,g.colorSpace,g.isVideoTexture);re(tt,g);let j,ht=g.mipmaps,pt=g.isVideoTexture!==!0,vt=ot.__version===void 0||X===!0,Dt=lt.dataReady,Pt=A(g,Y);if(g.isDepthTexture){if(et=b(g.format===qn,g.type),vt)if(pt)r.texStorage2D(e.TEXTURE_2D,1,et,Y.width,Y.height);else r.texImage2D(e.TEXTURE_2D,0,et,Y.width,Y.height,0,ct,D,null)}else if(g.isDataTexture)if(ht.length>0){if(pt&&vt)r.texStorage2D(e.TEXTURE_2D,Pt,et,ht[0].width,ht[0].height);for(let St=0,Ut=ht.length;St<Ut;St++)if(j=ht[St],pt){if(Dt)r.texSubImage2D(e.TEXTURE_2D,St,0,0,j.width,j.height,ct,D,j.data)}else r.texImage2D(e.TEXTURE_2D,St,et,j.width,j.height,0,ct,D,j.data);g.generateMipmaps=!1}else if(pt){if(vt)r.texStorage2D(e.TEXTURE_2D,Pt,et,Y.width,Y.height);if(Dt)de(g,Y,ct,D)}else r.texImage2D(e.TEXTURE_2D,0,et,Y.width,Y.height,0,ct,D,Y.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){if(pt&&vt)r.texStorage3D(e.TEXTURE_2D_ARRAY,Pt,et,ht[0].width,ht[0].height,Y.depth);for(let St=0,Ut=ht.length;St<Ut;St++)if(j=ht[St],g.format!==Dn)if(ct!==null)if(pt){if(Dt)if(g.layerUpdates.size>0){let qt=Zo(j.width,j.height,g.format,g.type);for(let Mt of g.layerUpdates){let ae=j.data.subarray(Mt*qt/j.data.BYTES_PER_ELEMENT,(Mt+1)*qt/j.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,St,0,0,Mt,j.width,j.height,1,ct,ae)}}else r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,St,0,0,0,j.width,j.height,Y.depth,ct,j.data)}else r.compressedTexImage3D(e.TEXTURE_2D_ARRAY,St,et,j.width,j.height,Y.depth,0,j.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(pt){if(Dt)r.texSubImage3D(e.TEXTURE_2D_ARRAY,St,0,0,0,j.width,j.height,Y.depth,ct,D,j.data)}else r.texImage3D(e.TEXTURE_2D_ARRAY,St,et,j.width,j.height,Y.depth,0,ct,D,j.data);if(g.layerUpdates.size>0)g.clearLayerUpdates()}else{if(pt&&vt)r.texStorage2D(e.TEXTURE_2D,Pt,et,ht[0].width,ht[0].height);for(let St=0,Ut=ht.length;St<Ut;St++)if(j=ht[St],g.format!==Dn)if(ct!==null)if(pt){if(Dt)r.compressedTexSubImage2D(e.TEXTURE_2D,St,0,0,j.width,j.height,ct,j.data)}else r.compressedTexImage2D(e.TEXTURE_2D,St,et,j.width,j.height,0,j.data);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(pt){if(Dt)r.texSubImage2D(e.TEXTURE_2D,St,0,0,j.width,j.height,ct,D,j.data)}else r.texImage2D(e.TEXTURE_2D,St,et,j.width,j.height,0,ct,D,j.data)}else if(g.isDataArrayTexture)if(pt){if(vt)r.texStorage3D(e.TEXTURE_2D_ARRAY,Pt,et,Y.width,Y.height,Y.depth);if(Dt)if(g.layerUpdates.size>0){let St=Zo(Y.width,Y.height,g.format,g.type);for(let Ut of g.layerUpdates){let qt=Y.data.subarray(Ut*St/Y.data.BYTES_PER_ELEMENT,(Ut+1)*St/Y.data.BYTES_PER_ELEMENT);r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ut,Y.width,Y.height,1,ct,D,qt)}g.clearLayerUpdates()}else r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,ct,D,Y.data)}else r.texImage3D(e.TEXTURE_2D_ARRAY,0,et,Y.width,Y.height,Y.depth,0,ct,D,Y.data);else if(g.isData3DTexture)if(pt){if(vt)r.texStorage3D(e.TEXTURE_3D,Pt,et,Y.width,Y.height,Y.depth);if(Dt)r.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,ct,D,Y.data)}else r.texImage3D(e.TEXTURE_3D,0,et,Y.width,Y.height,Y.depth,0,ct,D,Y.data);else if(g.isFramebufferTexture){if(vt)if(pt)r.texStorage2D(e.TEXTURE_2D,Pt,et,Y.width,Y.height);else{let St=Y.width,Ut=Y.height;for(let qt=0;qt<Pt;qt++)r.texImage2D(e.TEXTURE_2D,qt,et,St,Ut,0,ct,D,null),St>>=1,Ut>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in e){let St=e.canvas;if(!St.hasAttribute("layoutsubtree"))St.setAttribute("layoutsubtree","true");if(Y.parentNode!==St){St.appendChild(Y),_.add(g),St.onpaint=(Ut)=>{let qt=Ut.changedElements;for(let Mt of _)if(qt.includes(Mt.image))Mt.needsUpdate=!0},St.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,Y);else{let{RGBA:qt,RGBA:Mt,UNSIGNED_BYTE:ae}=e;e.texElementImage2D(e.TEXTURE_2D,0,qt,Mt,ae,Y)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ht.length>0){if(pt&&vt){let St=Ae(ht[0]);r.texStorage2D(e.TEXTURE_2D,Pt,et,St.width,St.height)}for(let St=0,Ut=ht.length;St<Ut;St++)if(j=ht[St],pt){if(Dt)r.texSubImage2D(e.TEXTURE_2D,St,0,0,ct,D,j)}else r.texImage2D(e.TEXTURE_2D,St,et,ct,D,j);g.generateMipmaps=!1}else if(pt){if(vt){let St=Ae(Y);r.texStorage2D(e.TEXTURE_2D,Pt,et,St.width,St.height)}if(Dt)r.texSubImage2D(e.TEXTURE_2D,0,0,0,ct,D,Y)}else r.texImage2D(e.TEXTURE_2D,0,et,ct,D,Y);if(I(g)&&g.mipmapsAutoUpdate===!0)C(tt);if(ot.__version=lt.version,g.onUpdate)g.onUpdate(g)}E.__version=g.version}function Fe(E,g,U){if(g.image.length!==6)return;let tt=Jt(E,g),X=g.source;r.bindTexture(e.TEXTURE_CUBE_MAP,E.__webglTexture,e.TEXTURE0+U);let lt=o.get(X);if(X.version!==lt.__version||tt===!0){r.activeTexture(e.TEXTURE0+U);let ot=jt.getPrimaries(jt.workingColorSpace),q=g.colorSpace===ci?null:jt.getPrimaries(g.colorSpace),Y=g.colorSpace===ci||ot===q?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),r.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let ct=g.isCompressedTexture||g.image[0].isCompressedTexture,D=g.image[0]&&g.image[0].isDataTexture,et=[];for(let Mt=0;Mt<6;Mt++){if(!ct&&!D)et[Mt]=P(g.image[Mt],!0,h.maxCubemapSize);else et[Mt]=D?g.image[Mt].image:g.image[Mt];et[Mt]=kt(g,et[Mt])}let j=et[0],ht=u.convert(g.format,g.colorSpace),pt=u.convert(g.type),vt=F(g.internalFormat,ht,pt,g.normalized,g.colorSpace),Dt=g.isVideoTexture!==!0,Pt=lt.__version===void 0||tt===!0,St=X.dataReady,Ut=A(g,j);re(e.TEXTURE_CUBE_MAP,g);let qt;if(g.isDepthTexture){if(vt=b(g.format===qn,g.type),Pt)if(Dt)r.texStorage2D(e.TEXTURE_CUBE_MAP,1,vt,j.width,j.height);else for(let Mt=0;Mt<6;Mt++)r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,vt,j.width,j.height,0,ht,pt,null)}else if(ct){if(Dt&&Pt)r.texStorage2D(e.TEXTURE_CUBE_MAP,Ut,vt,j.width,j.height);for(let Mt=0;Mt<6;Mt++){qt=et[Mt].mipmaps;for(let ae=0;ae<qt.length;ae++){let Re=qt[ae];if(g.format!==Dn)if(ht!==null)if(Dt){if(St)r.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ae,0,0,Re.width,Re.height,ht,Re.data)}else r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ae,vt,Re.width,Re.height,0,Re.data);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Dt){if(St)r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ae,0,0,Re.width,Re.height,ht,pt,Re.data)}else r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ae,vt,Re.width,Re.height,0,ht,pt,Re.data)}}}else{if(qt=g.mipmaps,Dt&&Pt){if(qt.length>0)Ut++;let Mt=Ae(et[0]);r.texStorage2D(e.TEXTURE_CUBE_MAP,Ut,vt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(D){if(Dt){if(St)r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,et[Mt].width,et[Mt].height,ht,pt,et[Mt].data)}else r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,vt,et[Mt].width,et[Mt].height,0,ht,pt,et[Mt].data);for(let ae=0;ae<qt.length;ae++){let bn=qt[ae].image[Mt].image;if(Dt){if(St)r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ae+1,0,0,bn.width,bn.height,ht,pt,bn.data)}else r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ae+1,vt,bn.width,bn.height,0,ht,pt,bn.data)}}else{if(Dt){if(St)r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,ht,pt,et[Mt])}else r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,vt,ht,pt,et[Mt]);for(let ae=0;ae<qt.length;ae++){let Re=qt[ae];if(Dt){if(St)r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ae+1,0,0,ht,pt,Re.image[Mt])}else r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ae+1,vt,ht,pt,Re.image[Mt])}}}if(I(g)&&g.mipmapsAutoUpdate===!0)C(e.TEXTURE_CUBE_MAP);if(lt.__version=X.version,g.onUpdate)g.onUpdate(g)}E.__version=g.version}function fe(E,g,U,tt,X,lt){let ot=u.convert(U.format,U.colorSpace),q=u.convert(U.type),Y=F(U.internalFormat,ot,q,U.normalized,U.colorSpace),ct=o.get(g),D=o.get(U);if(D.__renderTarget=g,!ct.__hasExternalTextures){let et=Math.max(1,g.width>>lt),j=Math.max(1,g.height>>lt);if(X===e.TEXTURE_3D||X===e.TEXTURE_2D_ARRAY)r.texImage3D(X,lt,Y,et,j,g.depth,0,ot,q,null);else r.texImage2D(X,lt,Y,et,j,0,ot,q,null)}if(r.bindFramebuffer(e.FRAMEBUFFER,E),ie(g))f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,tt,X,D.__webglTexture,0,mt(g));else if(X===e.TEXTURE_2D||X>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,tt,X,D.__webglTexture,lt);r.bindFramebuffer(e.FRAMEBUFFER,null)}function pe(E,g,U){if(e.bindRenderbuffer(e.RENDERBUFFER,E),g.depthBuffer){let tt=g.depthTexture,X=tt&&tt.isDepthTexture?tt.type:null,lt=b(g.stencilBuffer,X),ot=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(ie(g))f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,mt(g),lt,g.width,g.height);else if(U)e.renderbufferStorageMultisample(e.RENDERBUFFER,mt(g),lt,g.width,g.height);else e.renderbufferStorage(e.RENDERBUFFER,lt,g.width,g.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,ot,e.RENDERBUFFER,E)}else{let tt=g.textures;for(let X=0;X<tt.length;X++){let lt=tt[X],ot=u.convert(lt.format,lt.colorSpace),q=u.convert(lt.type),Y=F(lt.internalFormat,ot,q,lt.normalized,lt.colorSpace);if(ie(g))f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,mt(g),Y,g.width,g.height);else if(U)e.renderbufferStorageMultisample(e.RENDERBUFFER,mt(g),Y,g.width,g.height);else e.renderbufferStorage(e.RENDERBUFFER,Y,g.width,g.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ve(E,g,U){let tt=g.isWebGLCubeRenderTarget===!0;if(r.bindFramebuffer(e.FRAMEBUFFER,E),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let X=o.get(g.depthTexture);X.__renderTarget=g;let lt=tt?g.depthTexture.image[0]:g.depthTexture.image;if(!X.__webglTexture||lt.width!==g.width||lt.height!==g.height)lt.width=g.width,lt.height=g.height,g.depthTexture.needsUpdate=!0;if(tt)xt(g.depthTexture,0);else Et(g.depthTexture,0);let ot=X.__webglTexture,q=mt(g),Y=tt?e.TEXTURE_CUBE_MAP_POSITIVE_X+U:e.TEXTURE_2D,ct=g.depthTexture.format===qn?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(g.depthTexture.format===Wi)if(ie(g))f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ct,Y,ot,0,q);else e.framebufferTexture2D(e.FRAMEBUFFER,ct,Y,ot,0);else if(g.depthTexture.format===qn)if(ie(g))f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ct,Y,ot,0,q);else e.framebufferTexture2D(e.FRAMEBUFFER,ct,Y,ot,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ye(E){let g=o.get(E),U=E.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==E.depthTexture){let tt=E.depthTexture;if(g.__depthDisposeCallback)g.__depthDisposeCallback();if(tt){let X=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,tt.removeEventListener("dispose",X)};tt.addEventListener("dispose",X),g.__depthDisposeCallback=X}g.__boundDepthTexture=tt}if(E.depthTexture&&!g.__autoAllocateDepthBuffer)if(U)for(let tt=0;tt<6;tt++)ve(g.__webglFramebuffer[tt],E,tt);else if(E.texture.mipmaps.length>0)ve(g.__webglFramebuffer[0],E,0);else ve(g.__webglFramebuffer,E,0);else if(U){g.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(r.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[tt]),g.__webglDepthbuffer[tt]===void 0)g.__webglDepthbuffer[tt]=e.createRenderbuffer(),pe(g.__webglDepthbuffer[tt],E,!1);else{let X=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,lt=g.__webglDepthbuffer[tt];e.bindRenderbuffer(e.RENDERBUFFER,lt),e.framebufferRenderbuffer(e.FRAMEBUFFER,X,e.RENDERBUFFER,lt)}}else{if(E.texture.mipmaps.length>0)r.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[0]);else r.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer);if(g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=e.createRenderbuffer(),pe(g.__webglDepthbuffer,E,!1);else{let X=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,lt=g.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,lt),e.framebufferRenderbuffer(e.FRAMEBUFFER,X,e.RENDERBUFFER,lt)}}r.bindFramebuffer(e.FRAMEBUFFER,null)}function qe(E,g,U){let tt=o.get(E);if(g!==void 0)fe(tt.__webglFramebuffer,E,E.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(U!==void 0)ye(E)}function z(E){let g=E.texture,U=o.get(E),tt=o.get(g);E.addEventListener("dispose",J),B(E);let X=E.textures,lt=E.isWebGLCubeRenderTarget===!0,ot=X.length>1;if(!ot){if(tt.__webglTexture===void 0)tt.__webglTexture=e.createTexture();tt.__version=g.version,d.memory.textures++}if(lt){U.__webglFramebuffer=[];for(let q=0;q<6;q++)if(g.mipmaps.length>0){U.__webglFramebuffer[q]=[];for(let Y=0;Y<g.mipmaps.length;Y++)U.__webglFramebuffer[q][Y]=e.createFramebuffer()}else U.__webglFramebuffer[q]=e.createFramebuffer()}else{if(g.mipmaps.length>0){U.__webglFramebuffer=[];for(let q=0;q<g.mipmaps.length;q++)U.__webglFramebuffer[q]=e.createFramebuffer()}else U.__webglFramebuffer=e.createFramebuffer();if(ot)for(let q=0,Y=X.length;q<Y;q++){let ct=o.get(X[q]);if(ct.__webglTexture===void 0)ct.__webglTexture=e.createTexture(),d.memory.textures++}if(E.samples>0&&ie(E)===!1){U.__webglMultisampledFramebuffer=e.createFramebuffer(),U.__webglColorRenderbuffer=[],r.bindFramebuffer(e.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let q=0;q<X.length;q++){let Y=X[q];U.__webglColorRenderbuffer[q]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,U.__webglColorRenderbuffer[q]);let ct=u.convert(Y.format,Y.colorSpace),D=u.convert(Y.type),et=F(Y.internalFormat,ct,D,Y.normalized,Y.colorSpace,E.isXRRenderTarget===!0),j=mt(E);e.renderbufferStorageMultisample(e.RENDERBUFFER,j,et,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+q,e.RENDERBUFFER,U.__webglColorRenderbuffer[q])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),E.depthBuffer)U.__webglDepthRenderbuffer=e.createRenderbuffer(),pe(U.__webglDepthRenderbuffer,E,!0);r.bindFramebuffer(e.FRAMEBUFFER,null)}}if(lt){r.bindTexture(e.TEXTURE_CUBE_MAP,tt.__webglTexture),re(e.TEXTURE_CUBE_MAP,g);for(let q=0;q<6;q++)if(g.mipmaps.length>0)for(let Y=0;Y<g.mipmaps.length;Y++)fe(U.__webglFramebuffer[q][Y],E,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else fe(U.__webglFramebuffer[q],E,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);if(I(g))C(e.TEXTURE_CUBE_MAP);else if(g.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,g.mipmaps.length-1);r.unbindTexture()}else if(ot){for(let q=0,Y=X.length;q<Y;q++){let ct=X[q],D=o.get(ct),et=e.TEXTURE_2D;if(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)et=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(r.bindTexture(et,D.__webglTexture),re(et,ct),fe(U.__webglFramebuffer,E,ct,e.COLOR_ATTACHMENT0+q,et,0),I(ct))C(et)}r.unbindTexture()}else{let q=e.TEXTURE_2D;if(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)q=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(r.bindTexture(q,tt.__webglTexture),re(q,g),g.mipmaps.length>0)for(let Y=0;Y<g.mipmaps.length;Y++)fe(U.__webglFramebuffer[Y],E,g,e.COLOR_ATTACHMENT0,q,Y);else fe(U.__webglFramebuffer,E,g,e.COLOR_ATTACHMENT0,q,0);if(I(g))C(q);else if(g.mipmaps.length>0)e.texParameteri(q,e.TEXTURE_MAX_LEVEL,g.mipmaps.length-1);r.unbindTexture()}if(E.depthBuffer)ye(E)}function Ye(E){let g=E.textures;for(let U=0,tt=g.length;U<tt;U++){let X=g[U];if(I(X)&&X.mipmapsAutoUpdate===!0){let lt=L(E),ot=o.get(X).__webglTexture;r.bindTexture(lt,ot),C(lt),r.unbindTexture()}}}let te=[];function _e(E){if(E.samples>0){if(ie(E)===!1){let{textures:g,width:U,height:tt}=E,X=e.COLOR_BUFFER_BIT,lt=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ot=o.get(E),q=g.length>1;if(q)for(let ct=0;ct<g.length;ct++)r.bindFramebuffer(e.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ct,e.RENDERBUFFER,null),r.bindFramebuffer(e.FRAMEBUFFER,ot.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ct,e.TEXTURE_2D,null,0);if(r.bindFramebuffer(e.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0)r.bindFramebuffer(e.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]);else r.bindFramebuffer(e.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let ct=0;ct<g.length;ct++){if(E.resolveDepthBuffer){if(E.depthBuffer)X|=e.DEPTH_BUFFER_BIT;if(E.stencilBuffer&&E.resolveStencilBuffer)X|=e.STENCIL_BUFFER_BIT}if(q){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ot.__webglColorRenderbuffer[ct]);let D=o.get(g[ct]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,D,0)}if(e.blitFramebuffer(0,0,U,tt,0,0,U,tt,X,e.NEAREST),p===!0){if(te.length=0,te.push(e.COLOR_ATTACHMENT0+ct),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1)te.push(lt);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,te)}}if(r.bindFramebuffer(e.READ_FRAMEBUFFER,null),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),q)for(let ct=0;ct<g.length;ct++){r.bindFramebuffer(e.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ct,e.RENDERBUFFER,ot.__webglColorRenderbuffer[ct]);let D=o.get(g[ct]).__webglTexture;r.bindFramebuffer(e.FRAMEBUFFER,ot.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ct,e.TEXTURE_2D,D,0)}r.bindFramebuffer(e.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&p){let g=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[g])}}}function mt(E){return Math.min(h.maxSamples,E.samples)}function ie(E){let g=o.get(E);return E.samples>0&&s.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Ot(E){let g=d.render.frame;if(v.get(E)!==g)v.set(E,g),E.update()}function kt(E,g){let{colorSpace:U,format:tt,type:X}=E;if(E.isCompressedTexture===!0||E.isVideoTexture===!0)return g;if(U!==fo&&U!==ci)if(jt.getTransfer(U)===ce){if(tt!==Dn||X!==pn)Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else zt("WebGLTextures: Unsupported texture color space:",U);return g}function Ae(E){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement)m.width=E.naturalWidth||E.width,m.height=E.naturalHeight||E.height;else if(typeof VideoFrame<"u"&&E instanceof VideoFrame)m.width=E.displayWidth,m.height=E.displayHeight;else m.width=E.width,m.height=E.height;return m}this.allocateTextureUnit=it,this.resetTextureUnits=rt,this.getTextureUnits=ut,this.setTextureUnits=Rt,this.setTexture2D=Et,this.setTexture2DArray=Lt,this.setTexture3D=Ft,this.setTextureCube=xt,this.rebindTextures=qe,this.setupRenderTarget=z,this.updateRenderTargetMipmap=Ye,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ie,this.dispose=nt}function Cg(e,s){function r(o,h=ci){let u,d=jt.getTransfer(h);if(o===pn)return e.UNSIGNED_BYTE;if(o===Pa)return e.UNSIGNED_SHORT_4_4_4_4;if(o===Ia)return e.UNSIGNED_SHORT_5_5_5_1;if(o===Uc)return e.UNSIGNED_INT_5_9_9_9_REV;if(o===Fc)return e.UNSIGNED_INT_10F_11F_11F_REV;if(o===Dc)return e.BYTE;if(o===Nc)return e.SHORT;if(o===fs)return e.UNSIGNED_SHORT;if(o===Ca)return e.INT;if(o===Xn)return e.UNSIGNED_INT;if(o===Ln)return e.FLOAT;if(o===xn)return e.HALF_FLOAT;if(o===Oc)return e.ALPHA;if(o===Bc)return e.RGB;if(o===Dn)return e.RGBA;if(o===Wi)return e.DEPTH_COMPONENT;if(o===qn)return e.DEPTH_STENCIL;if(o===zc)return e.RED;if(o===La)return e.RED_INTEGER;if(o===li)return e.RG;if(o===Da)return e.RG_INTEGER;if(o===Na)return e.RGBA_INTEGER;if(o===mr||o===gr||o===_r||o===xr)if(d===ce)if(u=s.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(o===mr)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(o===gr)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(o===_r)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(o===xr)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=s.get("WEBGL_compressed_texture_s3tc"),u!==null){if(o===mr)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(o===gr)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(o===_r)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(o===xr)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(o===Ua||o===Fa||o===Oa||o===Ba)if(u=s.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(o===Ua)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(o===Fa)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(o===Oa)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(o===Ba)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(o===za||o===ka||o===Ga||o===Ha||o===Wa||o===vr||o===Va)if(u=s.get("WEBGL_compressed_texture_etc"),u!==null){if(o===za||o===ka)return d===ce?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(o===Ga)return d===ce?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC;if(o===Ha)return u.COMPRESSED_R11_EAC;if(o===Wa)return u.COMPRESSED_SIGNED_R11_EAC;if(o===vr)return u.COMPRESSED_RG11_EAC;if(o===Va)return u.COMPRESSED_SIGNED_RG11_EAC}else return null;if(o===Xa||o===qa||o===Ya||o===Za||o===Ja||o===$a||o===Ka||o===ja||o===Qa||o===to||o===eo||o===no||o===io||o===so)if(u=s.get("WEBGL_compressed_texture_astc"),u!==null){if(o===Xa)return d===ce?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(o===qa)return d===ce?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(o===Ya)return d===ce?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(o===Za)return d===ce?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(o===Ja)return d===ce?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(o===$a)return d===ce?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(o===Ka)return d===ce?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(o===ja)return d===ce?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(o===Qa)return d===ce?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(o===to)return d===ce?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(o===eo)return d===ce?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(o===no)return d===ce?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(o===io)return d===ce?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(o===so)return d===ce?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(o===ro||o===ao||o===oo)if(u=s.get("EXT_texture_compression_bptc"),u!==null){if(o===ro)return d===ce?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(o===ao)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(o===oo)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(o===lo||o===co||o===yr||o===ho)if(u=s.get("EXT_texture_compression_rgtc"),u!==null){if(o===lo)return u.COMPRESSED_RED_RGTC1_EXT;if(o===co)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(o===yr)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(o===ho)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(o===oi)return e.UNSIGNED_INT_24_8;return e[o]!==void 0?e[o]:null}return{convert:r}}var Pg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ig=`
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

}`;class kh{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,s){if(this.texture===null){let r=new Lr(e.texture);if(e.depthNear!==s.depthNear||e.depthFar!==s.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=r}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let s=e.cameras[0].viewport,r=new on({vertexShader:Pg,fragmentShader:Ig,uniforms:{depthColor:{value:this.texture},depthWidth:{value:s.z},depthHeight:{value:s.w}}});this.mesh=new be(new Ss(20,20),r)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Gh extends vn{constructor(e,s){super();let r=this,o=null,h=1,u=null,d="local-floor",f=1,p=null,m=null,v=null,_=null,x=null,M=null,w=typeof XRWebGLBinding<"u",R=new kh,y={},S=s.getContextAttributes(),P=null,I=null,C=[],L=[],F=new It,b=null,A=null,B=new Xe;B.viewport=new ge;let K=new Xe;K.viewport=new ge;let k=[B,K],J=new Xo,at=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let ft=C[it];if(ft===void 0)ft=new gs,C[it]=ft;return ft.getTargetRaySpace()},this.getControllerGrip=function(it){let ft=C[it];if(ft===void 0)ft=new gs,C[it]=ft;return ft.getGripSpace()},this.getHand=function(it){let ft=C[it];if(ft===void 0)ft=new gs,C[it]=ft;return ft.getHandSpace()};function nt(it){let ft=L.indexOf(it.inputSource);if(ft===-1)return;let Et=C[ft];if(Et!==void 0)Et.update(it.inputSource,it.frame,p||u),Et.dispatchEvent({type:it.type,data:it.inputSource})}function st(){o.removeEventListener("select",nt),o.removeEventListener("selectstart",nt),o.removeEventListener("selectend",nt),o.removeEventListener("squeeze",nt),o.removeEventListener("squeezestart",nt),o.removeEventListener("squeezeend",nt),o.removeEventListener("end",st),o.removeEventListener("inputsourceschange",H);for(let it=0;it<C.length;it++){let ft=L[it];if(ft===null)continue;L[it]=null,C[it].disconnect(ft)}at=null,N=null,R.reset();for(let it in y)delete y[it];if(e.setRenderTarget(P),x=null,_=null,v=null,o=null,I=null,Rt.stop(),r.isPresenting=!1,e.setPixelRatio(b),e.setSize(F.width,F.height,!1),A!==null){let it=A.camera;it.fov=A.fov,it.zoom=A.zoom,it.updateProjectionMatrix(),A=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){if(h=it,r.isPresenting===!0)Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){if(d=it,r.isPresenting===!0)Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||u},this.setReferenceSpace=function(it){p=it},this.getBaseLayer=function(){return _!==null?_:x},this.getBinding=function(){if(v===null&&w)v=new XRWebGLBinding(o,s);return v},this.getFrame=function(){return M},this.getSession=function(){return o},this.setSession=async function(it){if(o=it,o!==null){if(P=e.getRenderTarget(),o.addEventListener("select",nt),o.addEventListener("selectstart",nt),o.addEventListener("selectend",nt),o.addEventListener("squeeze",nt),o.addEventListener("squeezestart",nt),o.addEventListener("squeezeend",nt),o.addEventListener("end",st),o.addEventListener("inputsourceschange",H),S.xrCompatible!==!0)await s.makeXRCompatible();if(b=e.getPixelRatio(),e.getSize(F),!(w&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Et={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:h};x=new XRWebGLLayer(o,s,Et),o.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),I=new an(x.framebufferWidth,x.framebufferHeight,{format:Dn,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}else{let Et=null,Lt=null,Ft=null;if(S.depth)Ft=S.stencil?s.DEPTH24_STENCIL8:s.DEPTH_COMPONENT24,Et=S.stencil?qn:Wi,Lt=S.stencil?oi:Xn;let xt={colorFormat:s.RGBA8,depthFormat:Ft,scaleFactor:h};v=this.getBinding(),_=v.createProjectionLayer(xt),o.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),I=new an(_.textureWidth,_.textureHeight,{format:Dn,type:pn,depthTexture:new $n(_.textureWidth,_.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(f),p=null,u=await o.requestReferenceSpace(d),Rt.setContext(o),Rt.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function H(it){for(let ft=0;ft<it.removed.length;ft++){let Et=it.removed[ft],Lt=L.indexOf(Et);if(Lt>=0)L[Lt]=null,C[Lt].disconnect(Et)}for(let ft=0;ft<it.added.length;ft++){let Et=it.added[ft],Lt=L.indexOf(Et);if(Lt===-1){for(let xt=0;xt<C.length;xt++)if(xt>=L.length){L.push(Et),Lt=xt;break}else if(L[xt]===null){L[xt]=Et,Lt=xt;break}if(Lt===-1)break}let Ft=C[Lt];if(Ft)Ft.connect(Et)}}function dt(it,ft){if(ft===null)it.matrixWorld.copy(it.matrix);else it.matrixWorld.multiplyMatrices(ft.matrixWorld,it.matrix);it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(o===null)return;let{near:ft,far:Et}=it;if(R.texture!==null){if(R.depthNear>0)ft=R.depthNear;if(R.depthFar>0)Et=R.depthFar}if(J.near=K.near=B.near=ft,J.far=K.far=B.far=Et,at!==J.near||N!==J.far)o.updateRenderState({depthNear:J.near,depthFar:J.far}),at=J.near,N=J.far;J.layers.mask=it.layers.mask|6,B.layers.mask=J.layers.mask&-5,K.layers.mask=J.layers.mask&-3;let Lt=it.parent,Ft=J.cameras;dt(J,Lt);for(let xt=0;xt<Ft.length;xt++)dt(Ft[xt],Lt);if(J.projectionMatrix.copy(B.projectionMatrix),J.projectionMatrixInverse.copy(B.projectionMatrixInverse),A===null&&it.isPerspectiveCamera)A={camera:it,fov:it.fov,zoom:it.zoom};Q(it,J,Lt)};function Q(it,ft,Et){if(Et===null)it.matrix.copy(ft.matrixWorld);else it.matrix.copy(Et.matrixWorld),it.matrix.invert(),it.matrix.multiply(ft.matrixWorld);if(it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(ft.projectionMatrix),it.projectionMatrixInverse.copy(ft.projectionMatrixInverse),it.isPerspectiveCamera)it.fov=zi*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1}this.getCamera=function(){return J},this.getFoveation=function(){if(_===null&&x===null)return;return f},this.setFoveation=function(it){if(f=it,_!==null)_.fixedFoveation=it;if(x!==null&&x.fixedFoveation!==void 0)x.fixedFoveation=it},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(J)},this.getCameraTexture=function(it){return y[it]};let rt=null;function ut(it,ft){if(m=ft.getViewerPose(p||u),M=ft,m!==null){let Et=m.views;if(x!==null)e.setRenderTargetFramebuffer(I,x.framebuffer),e.setRenderTarget(I);let Lt=!1;if(Et.length!==J.cameras.length)J.cameras.length=0,Lt=!0;for(let Xt=0;Xt<Et.length;Xt++){let Vt=Et[Xt],re=null;if(x!==null)re=x.getViewport(Vt);else{let ue=v.getViewSubImage(_,Vt);if(re=ue.viewport,Xt===0)e.setRenderTargetTextures(I,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(I)}let Jt=k[Xt];if(Jt===void 0)Jt=new Xe,Jt.layers.enable(Xt),Jt.viewport=new ge,k[Xt]=Jt;if(Jt.matrix.fromArray(Vt.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(Vt.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(re.x,re.y,re.width,re.height),Xt===0)J.matrix.copy(Jt.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale);if(Lt===!0)J.cameras.push(Jt)}let Ft=o.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&w){v=r.getBinding();let Xt=v.getDepthInformation(Et[0]);if(Xt&&Xt.isValid&&Xt.texture)R.init(Xt,o.renderState)}if(Ft&&Ft.includes("camera-access")&&w){e.state.unbindTexture(),v=r.getBinding();for(let Xt=0;Xt<Et.length;Xt++){let Vt=Et[Xt].camera;if(Vt){let re=y[Vt];if(!re)re=new Lr,y[Vt]=re;let Jt=v.getCameraImage(Vt);re.sourceTexture=Jt}}}}for(let Et=0;Et<C.length;Et++){let Lt=L[Et],Ft=C[Et];if(Lt!==null&&Ft!==void 0)Ft.update(Lt,ft,p||u)}if(rt)rt(it,ft);if(ft.detectedPlanes)r.dispatchEvent({type:"planesdetected",data:ft});M=null}let Rt=new Th;Rt.setAnimationLoop(ut),this.setAnimationLoop=function(it){rt=it},this.dispose=function(){}}}var Lg=new oe,Hh=new Gt;Hh.set(-1,0,0,0,1,0,0,0,1);function Dg(e,s){function r(y,S){if(y.matrixAutoUpdate===!0)y.updateMatrix();S.value.copy(y.matrix)}function o(y,S){if(S.color.getRGB(y.fogColor.value,Po(e)),S.isFog)y.fogNear.value=S.near,y.fogFar.value=S.far;else if(S.isFogExp2)y.fogDensity.value=S.density}function h(y,S,P,I,C){if(S.isNodeMaterial)S.uniformsNeedUpdate=!1;else if(S.isMeshBasicMaterial)u(y,S);else if(S.isMeshLambertMaterial){if(u(y,S),S.envMap)y.envMapIntensity.value=S.envMapIntensity}else if(S.isMeshToonMaterial)u(y,S),_(y,S);else if(S.isMeshPhongMaterial){if(u(y,S),v(y,S),S.envMap)y.envMapIntensity.value=S.envMapIntensity}else if(S.isMeshStandardMaterial){if(u(y,S),x(y,S),S.isMeshPhysicalMaterial)M(y,S,C)}else if(S.isMeshMatcapMaterial)u(y,S),w(y,S);else if(S.isMeshDepthMaterial)u(y,S);else if(S.isMeshDistanceMaterial)u(y,S),R(y,S);else if(S.isMeshNormalMaterial)u(y,S);else if(S.isLineBasicMaterial){if(d(y,S),S.isLineDashedMaterial)f(y,S)}else if(S.isPointsMaterial)p(y,S,P,I);else if(S.isSpriteMaterial)m(y,S);else if(S.isShadowMaterial)y.color.value.copy(S.color),y.opacity.value=S.opacity;else if(S.isShaderMaterial)S.uniformsNeedUpdate=!1}function u(y,S){if(y.opacity.value=S.opacity,S.color)y.diffuse.value.copy(S.color);if(S.emissive)y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity);if(S.map)y.map.value=S.map,r(S.map,y.mapTransform);if(S.alphaMap)y.alphaMap.value=S.alphaMap,r(S.alphaMap,y.alphaMapTransform);if(S.bumpMap){if(y.bumpMap.value=S.bumpMap,r(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===Ge)y.bumpScale.value*=-1}if(S.normalMap){if(y.normalMap.value=S.normalMap,r(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===Ge)y.normalScale.value.negate()}if(S.displacementMap)y.displacementMap.value=S.displacementMap,r(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias;if(S.emissiveMap)y.emissiveMap.value=S.emissiveMap,r(S.emissiveMap,y.emissiveMapTransform);if(S.specularMap)y.specularMap.value=S.specularMap,r(S.specularMap,y.specularMapTransform);if(S.alphaTest>0)y.alphaTest.value=S.alphaTest;let P=s.get(S),{envMap:I,envMapRotation:C}=P;if(I){if(y.envMap.value=I,y.envMapRotation.value.setFromMatrix4(Lg.makeRotationFromEuler(C)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1)y.envMapRotation.value.premultiply(Hh);y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio}if(S.lightMap)y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,r(S.lightMap,y.lightMapTransform);if(S.aoMap)y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,r(S.aoMap,y.aoMapTransform)}function d(y,S){if(y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map)y.map.value=S.map,r(S.map,y.mapTransform)}function f(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function p(y,S,P,I){if(y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*P,y.scale.value=I*0.5,S.map)y.map.value=S.map,r(S.map,y.uvTransform);if(S.alphaMap)y.alphaMap.value=S.alphaMap,r(S.alphaMap,y.alphaMapTransform);if(S.alphaTest>0)y.alphaTest.value=S.alphaTest}function m(y,S){if(y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map)y.map.value=S.map,r(S.map,y.mapTransform);if(S.alphaMap)y.alphaMap.value=S.alphaMap,r(S.alphaMap,y.alphaMapTransform);if(S.alphaTest>0)y.alphaTest.value=S.alphaTest}function v(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,0.0001)}function _(y,S){if(S.gradientMap)y.gradientMap.value=S.gradientMap}function x(y,S){if(y.metalness.value=S.metalness,S.metalnessMap)y.metalnessMap.value=S.metalnessMap,r(S.metalnessMap,y.metalnessMapTransform);if(y.roughness.value=S.roughness,S.roughnessMap)y.roughnessMap.value=S.roughnessMap,r(S.roughnessMap,y.roughnessMapTransform);if(S.envMap)y.envMapIntensity.value=S.envMapIntensity}function M(y,S,P){if(y.ior.value=S.ior,S.diffuseRoughness>0){if(y.diffuseRoughness.value=S.diffuseRoughness,S.diffuseRoughnessMap)y.diffuseRoughnessMap.value=S.diffuseRoughnessMap,r(S.diffuseRoughnessMap,y.diffuseRoughnessMapTransform)}if(S.sheen>0){if(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap)y.sheenColorMap.value=S.sheenColorMap,r(S.sheenColorMap,y.sheenColorMapTransform);if(S.sheenRoughnessMap)y.sheenRoughnessMap.value=S.sheenRoughnessMap,r(S.sheenRoughnessMap,y.sheenRoughnessMapTransform)}if(S.clearcoat>0){if(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap)y.clearcoatMap.value=S.clearcoatMap,r(S.clearcoatMap,y.clearcoatMapTransform);if(S.clearcoatRoughnessMap)y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,r(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform);if(S.clearcoatNormalMap){if(y.clearcoatNormalMap.value=S.clearcoatNormalMap,r(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===Ge)y.clearcoatNormalScale.value.negate()}}if(S.dispersion>0)y.dispersion.value=S.dispersion;if(S.retroreflectivity>0)y.retroreflectivity.value=S.retroreflectivity;if(S.iridescence>0){if(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=S.iridescenceThicknessMaximum,S.iridescenceMap)y.iridescenceMap.value=S.iridescenceMap,r(S.iridescenceMap,y.iridescenceMapTransform);if(S.iridescenceThicknessMap)y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,r(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform)}if(S.transmission>0){if(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=P.texture,y.transmissionSamplerSize.value.set(P.width,P.height),S.transmissionMap)y.transmissionMap.value=S.transmissionMap,r(S.transmissionMap,y.transmissionMapTransform);if(y.thickness.value=S.thickness,S.thicknessMap)y.thicknessMap.value=S.thicknessMap,r(S.thicknessMap,y.thicknessMapTransform);y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)}if(S.anisotropy>0){if(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap)y.anisotropyMap.value=S.anisotropyMap,r(S.anisotropyMap,y.anisotropyMapTransform)}if(y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap)y.specularColorMap.value=S.specularColorMap,r(S.specularColorMap,y.specularColorMapTransform);if(S.specularIntensityMap)y.specularIntensityMap.value=S.specularIntensityMap,r(S.specularIntensityMap,y.specularIntensityMapTransform)}function w(y,S){if(S.matcap)y.matcap.value=S.matcap}function R(y,S){let P=s.get(S).light;y.referencePosition.value.setFromMatrixPosition(P.matrixWorld),y.nearDistance.value=P.shadow.camera.near,y.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:o,refreshMaterialUniforms:h}}function Ng(e,s,r,o){let h={},u={};function d(P,I){let C=I.program;o.uniformBlockBinding(P,C,h[P.id])}function f(P,I){let C=h[P.id];if(C===void 0)w(P),C=p(P),h[P.id]=C,P.addEventListener("dispose",y);let L=I.program;o.updateUBOMapping(P,L);let F=s.render.frame;if(u[P.id]!==F)m(P),u[P.id]=F}function p(P){let I=e.createBuffer(),{__size:C,usage:L}=P;return e.bindBuffer(e.UNIFORM_BUFFER,I),e.bufferData(e.UNIFORM_BUFFER,C,L),e.bindBuffer(e.UNIFORM_BUFFER,null),I}function m(P){let I=h[P.id],{uniforms:C,__cache:L}=P;e.bindBuffer(e.UNIFORM_BUFFER,I);for(let F=0,b=C.length;F<b;F++){let A=C[F];if(Array.isArray(A))for(let B=0,K=A.length;B<K;B++)v(A[B],F,B,L);else v(A,F,0,L)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function v(P,I,C,L){if(x(P,I,C,L)===!0){let{__offset:F,value:b}=P;if(Array.isArray(b)){let A=0;for(let B=0;B<b.length;B++){let K=b[B],k=R(K,!0);_(K,P.__data,A),A+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else _(b,P.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,F,P.__data)}}function _(P,I,C){if(typeof P==="number"||typeof P==="boolean")I[C]=P;else if(P.isMatrix3)I[C]=P.elements[0],I[C+1]=P.elements[1],I[C+2]=P.elements[2],I[C+3]=0,I[C+4]=P.elements[3],I[C+5]=P.elements[4],I[C+6]=P.elements[5],I[C+7]=0,I[C+8]=P.elements[6],I[C+9]=P.elements[7],I[C+10]=P.elements[8],I[C+11]=0;else if(ArrayBuffer.isView(P))I.set(P.subarray(0,I.length-C),C);else P.toArray(I,C)}function x(P,I,C,L){let F=P.value,b=I+"_"+C;if(Array.isArray(F)){if(L[b]===void 0)L[b]=[];let A=L[b],B=!1;for(let K=0;K<F.length;K++)if(M(F[K],A,K)===!0)B=!0;return B}return M(F,L,b)}function M(P,I,C){if(I[C]===void 0){if(typeof P==="number"||typeof P==="boolean")I[C]=P;else if(ArrayBuffer.isView(P))I[C]=P.slice();else I[C]=P.clone();return!0}else{let L=I[C];if(typeof P==="number"||typeof P==="boolean"){if(L!==P)return I[C]=P,!0}else if(ArrayBuffer.isView(P))return!0;else if(L.equals(P)===!1)return L.copy(P),!0}return!1}function w(P){let I=P.uniforms,C=0,L=16;for(let b=0,A=I.length;b<A;b++){let B=Array.isArray(I[b])?I[b]:[I[b]];for(let K=0,k=B.length;K<k;K++){let J=B[K],at=Array.isArray(J.value)?J.value:[J.value],N=Array.isArray(I[b])||Array.isArray(J.value),nt=C;for(let H=0,dt=at.length;H<dt;H++){let Q=at[H],rt=R(Q,N),ut=C%L,Rt=ut%rt.boundary,it=ut+Rt;if(C+=Rt,it!==0&&L-it<rt.storage)C+=L-it;if(H===0)nt=C;C+=rt.storage}let st=J.type==="int"?Int32Array:J.type==="uint"?Uint32Array:Float32Array;J.__data=new st((C-nt)/Float32Array.BYTES_PER_ELEMENT),J.__offset=nt}}let F=C%L;if(F>0)C+=L-F;return P.__size=C,P.__cache={},this}function R(P,I){let C={boundary:0,storage:0};if(typeof P==="number"||typeof P==="boolean")C.boundary=4,C.storage=4;else if(P.isVector2)C.boundary=8,C.storage=8;else if(P.isVector3||P.isColor)C.boundary=16,C.storage=12;else if(P.isVector4)C.boundary=16,C.storage=16;else if(P.isMatrix3)C.boundary=16,C.storage=48;else if(P.isMatrix4)C.boundary=16,C.storage=64;else if(P.isTexture)Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(P))C.boundary=16,C.storage=P.byteLength;else Bt("WebGLRenderer: Unsupported uniform value type.",P);if(I===!0)C.boundary=16,C.storage=Math.ceil(C.storage/16)*16;return C}function y(P){let I=P.target;I.removeEventListener("dispose",y),e.deleteBuffer(h[I.id]),delete h[I.id],delete u[I.id]}function S(){for(let P in h)e.deleteBuffer(h[P]);h={},u={}}return{bind:d,update:f,dispose:S}}var Ug=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Sn=null;function Fg(){if(Sn===null)Sn=new Co(Ug,16,16,li,xn),Sn.name="DFG_LUT",Sn.minFilter=sn,Sn.magFilter=sn,Sn.wrapS=fr,Sn.wrapT=fr,Sn.generateMipmaps=!1,Sn.needsUpdate=!0;return Sn}class jo{constructor(e={}){let{canvas:s=qc(),context:r=null,depth:o=!0,stencil:h=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:p=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:_=!1,outputBufferType:x=pn}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=u;let w=x,R=new Set([Na,Da,La]),y=new Set([pn,Xn,fs,oi,Pa,Ia]),S=new Uint32Array(4),P=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[]},C=null,L=null,F=[],b=[],A=null;this.domElement=s,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,K=!1,k=null,J=null,at=null,N=null;this._outputColorSpace=hi;let nt=0,st=0,H=null,dt=-1,Q=null,rt=new ge,ut=new ge,Rt=null,it=new Wt(0),ft=0,{width:Et,height:Lt}=s,Ft=1,xt=null,Nt=null,Xt=new ge(0,0,Et,Lt),Vt=new ge(0,0,Et,Lt),re=!1,Jt=new ri,ue=new Ar,de=!1,Ue=!1,Fe=new oe,fe=new G,pe=new ge,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function qe(){return H===null?Ft:1}let z=r;function Ye(T,O){return s.getContext(T,O)}let te,_e,mt,ie,Ot,kt,Ae,E,g,U,tt,X,lt,ot,q,Y,ct,D,et,j,ht,pt,vt;try{let T={alpha:!0,depth:o,stencil:h,antialias:d,premultipliedAlpha:f,preserveDrawingBuffer:p,powerPreference:m,failIfMajorPerformanceCaveat:v};if("setAttribute"in s)s.setAttribute("data-engine",`three.js r${$l}`);if(s.addEventListener("webglcontextlost",St,!1),s.addEventListener("webglcontextrestored",Ut,!1),s.addEventListener("webglcontextcreationerror",qt,!1),z===null){if(z=Ye("webgl2",T),z===null)if(Ye("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dt()}catch(T){throw s.removeEventListener("webglcontextlost",St,!1),s.removeEventListener("webglcontextrestored",Ut,!1),s.removeEventListener("webglcontextcreationerror",qt,!1),zt("WebGLRenderer: "+T.message),T}function Dt(){if(te=new Yp(z),te.init(),ht=new Cg(z,te),_e=new Fp(z,te,e,ht),mt=new Ag(z,te),_e.reversedDepthBuffer&&_)mt.buffers.depth.setReversed(!0);J=z.createFramebuffer(),at=z.createFramebuffer(),N=z.createFramebuffer(),ie=new $p(z),Ot=new fg,kt=new Rg(z,te,mt,Ot,_e,ht,ie),Ae=new qp(B),E=new Ku(z),pt=new Np(z,E),g=new Zp(z,E,ie,pt),U=new jp(z,g,E,pt,ie),D=new Kp(z,_e,kt),q=new Op(Ot),tt=new dg(B,Ae,te,_e,pt,q),X=new Dg(B,Ot),lt=new mg,ot=new Sg(te),ct=new Dp(B,Ae,mt,U,M,f),Y=new wg(B,U,_e),vt=new Ng(z,ie,_e,mt),et=new Up(z,te,ie),j=new Jp(z,te,ie),ie.programs=tt.programs,B.capabilities=_e,B.extensions=te,B.properties=Ot,B.renderLists=lt,B.shadowMap=Y,B.state=mt,B.info=ie}if(w!==pn)A=new tm(w,s.width,s.height,d,o,h);let Pt=new Gh(B,z);this.xr=Pt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=te.get("WEBGL_lose_context");if(T)T.loseContext()},this.forceContextRestore=function(){let T=te.get("WEBGL_lose_context");if(T)T.restoreContext()},this.getPixelRatio=function(){return Ft},this.setPixelRatio=function(T){if(T===void 0)return;Ft=T,this.setSize(Et,Lt,!1)},this.getSize=function(T){return T.set(Et,Lt)},this.setSize=function(T,O,Z=!0){if(Pt.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Et=T,Lt=O,s.width=Math.floor(T*Ft),s.height=Math.floor(O*Ft),Z===!0)s.style.width=T+"px",s.style.height=O+"px";if(A!==null)A.setSize(s.width,s.height);this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(Et*Ft,Lt*Ft).floor()},this.setDrawingBufferSize=function(T,O,Z){Et=T,Lt=O,Ft=Z,s.width=Math.floor(T*Z),s.height=Math.floor(O*Z),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(w===pn){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(rt)},this.getViewport=function(T){return T.copy(Xt)},this.setViewport=function(T,O,Z,W){if(T.isVector4)Xt.set(T.x,T.y,T.z,T.w);else Xt.set(T,O,Z,W);mt.viewport(rt.copy(Xt).multiplyScalar(qe()).round())},this.getScissor=function(T){return T.copy(Vt)},this.setScissor=function(T,O,Z,W){if(T.isVector4)Vt.set(T.x,T.y,T.z,T.w);else Vt.set(T,O,Z,W);mt.scissor(ut.copy(Vt).multiplyScalar(qe()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(T){mt.setScissorTest(re=T)},this.setOpaqueSort=function(T){xt=T},this.setTransparentSort=function(T){Nt=T},this.getClearColor=function(T){return T.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor(...arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,Z=!0){let W=0;if(T){let V=!1;if(H!==null){let _t=H.texture.format;V=R.has(_t)}if(V){let _t=H.texture.type,Tt=y.has(_t),gt=ct.getClearColor(),bt=ct.getClearAlpha(),{r:Ct,g:Ht,b:$t}=gt;if(Tt)S[0]=Ct,S[1]=Ht,S[2]=$t,S[3]=bt,z.clearBufferuiv(z.COLOR,0,S);else P[0]=Ct,P[1]=Ht,P[2]=$t,P[3]=bt,z.clearBufferiv(z.COLOR,0,P)}else W|=z.COLOR_BUFFER_BIT}if(O)W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(Z)W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(W!==0)z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),k=T},this.dispose=function(){s.removeEventListener("webglcontextlost",St,!1),s.removeEventListener("webglcontextrestored",Ut,!1),s.removeEventListener("webglcontextcreationerror",qt,!1),ct.dispose(),lt.dispose(),ot.dispose(),kt.dispose(),Ot.dispose(),Ae.dispose(),U.dispose(),g.dispose(),pt.dispose(),vt.dispose(),tt.dispose(),Pt.dispose(),Pt.removeEventListener("sessionstart",al),Pt.removeEventListener("sessionend",ol),jn.stop()};function St(T){T.preventDefault(),as("WebGLRenderer: Context Lost."),K=!0}function Ut(){as("WebGLRenderer: Context Restored."),K=!1;let T=ie.autoReset,O=Y.enabled,Z=Y.autoUpdate,W=Y.needsUpdate,V=Y.type;Dt(),ie.autoReset=T,Y.enabled=O,Y.autoUpdate=Z,Y.needsUpdate=W,Y.type=V}function qt(T){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Mt(T){let O=T.target;O.removeEventListener("dispose",Mt),ae(O)}function ae(T){Re(T),Ot.remove(T)}function Re(T){let O=Ot.get(T).programs;if(O!==void 0){if(O.forEach(function(Z){tt.releaseProgram(Z)}),T.isShaderMaterial)tt.releaseShaderCache(T)}}this.renderBufferDirect=function(T,O,Z,W,V,_t){if(O===null)O=ve;let Tt=V.isMesh&&V.matrixWorld.determinantAffine()<0,gt=Qh(T,O,Z,W,V);mt.setMaterial(W,Tt);let bt=Z.index,Ct=1;if(W.wireframe===!0){if(bt=g.getWireframeAttribute(Z),bt===void 0)return;Ct=2}let Ht=Z.drawRange,$t=Z.attributes.position,wt=Ht.start*Ct,Kt=(Ht.start+Ht.count)*Ct;if(_t!==null)wt=Math.max(wt,_t.start*Ct),Kt=Math.min(Kt,(_t.start+_t.count)*Ct);if(bt!==null)wt=Math.max(wt,0),Kt=Math.min(Kt,bt.count);else if($t!==void 0&&$t!==null)wt=Math.max(wt,0),Kt=Math.min(Kt,$t.count);let Se=Kt-wt;if(Se<0||Se===1/0)return;pt.setup(V,W,gt,Z,bt);let he,le=et;if(bt!==null)he=E.get(bt),le=j,le.setIndex(he);if(V.isMesh)if(W.wireframe===!0)mt.setLineWidth(W.wireframeLinewidth*qe()),le.setMode(z.LINES);else le.setMode(z.TRIANGLES);else if(V.isLine){let Oe=W.linewidth;if(Oe===void 0)Oe=1;if(mt.setLineWidth(Oe*qe()),V.isLineSegments)le.setMode(z.LINES);else if(V.isLineLoop)le.setMode(z.LINE_LOOP);else le.setMode(z.LINE_STRIP)}else if(V.isPoints)le.setMode(z.POINTS);else if(V.isSprite)le.setMode(z.TRIANGLES);if(V.isBatchedMesh)if(!te.get("WEBGL_multi_draw")){let{_multiDrawStarts:Oe,_multiDrawCounts:At,_multiDrawCount:We}=V,ee=bt?E.get(bt).bytesPerElement:1,Qn=Ot.get(W).currentProgram.getUniforms();for(let Be=0;Be<We;Be++)Qn.setValue(z,"_gl_DrawID",Be),le.render(Oe[Be]/ee,At[Be])}else le.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else if(V.isInstancedMesh)le.renderInstances(wt,Se,V.count);else if(Z.isInstancedBufferGeometry){let Oe=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,At=Math.min(Z.instanceCount,Oe);le.renderInstances(wt,Se,At)}else le.render(wt,Se)};function bn(T,O,Z,W){if(k!==null&&T.isNodeMaterial)k.setObject(W,T);if(de===!0)q.setState(T,Z,!1);if(T.transparent===!0&&T.side===tn&&T.forceSinglePass===!1)T.side=Ge,T.needsUpdate=!0,Zi(T,O,W),T.side=Gn,T.needsUpdate=!0,Zi(T,O,W),T.side=tn;else Zi(T,O,W)}this.compile=function(T,O,Z=null){if(Z===null)Z=T;if(k!==null)k.renderStart(T,O,Z);if(L=ot.get(Z),L.init(O),b.push(L),Z.traverseVisible(function(V){if(V.isLight&&V.layers.test(O.layers)){if(L.pushLight(V),V.castShadow)L.pushShadow(V)}}),T!==Z)T.traverseVisible(function(V){if(V.isLight&&V.layers.test(O.layers)){if(L.pushLight(V),V.castShadow)L.pushShadow(V)}});if(L.setupLights(),k!==null)k.updateLights(L.state.lightsArray);if(Ue=this.localClippingEnabled,de=q.init(this.clippingPlanes,Ue),de===!0)q.setGlobalState(this.clippingPlanes,O);if(k!==null)Y.render(L.state.shadowsArray,Z,O);let W=new Set;if(T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let _t=V.material;if(_t)if(Array.isArray(_t))for(let Tt=0;Tt<_t.length;Tt++){let gt=_t[Tt];bn(gt,Z,O,V),W.add(gt)}else bn(_t,Z,O,V),W.add(_t)}),L=b.pop(),k!==null)k.renderEnd();return W},this.compileAsync=function(T,O,Z=null){let W=this.compile(T,O,Z);return new Promise((V)=>{function _t(){if(W.forEach(function(Tt){let bt=Ot.get(Tt).currentProgram;if(bt===void 0||bt.isReady())W.delete(Tt)}),W.size===0){V(T);return}setTimeout(_t,10)}if(te.get("KHR_parallel_shader_compile")!==null)_t();else setTimeout(_t,10)})};let Yr=null;function Kh(T){if(Yr)Yr(T)}function al(){jn.stop()}function ol(){jn.start()}let jn=new Th;if(jn.setAnimationLoop(Kh),typeof self<"u")jn.setContext(self);this.setAnimationLoop=function(T){Yr=T,Pt.setAnimationLoop(T),T===null?jn.stop():jn.start()},Pt.addEventListener("sessionstart",al),Pt.addEventListener("sessionend",ol),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(K===!0)return;if(k!==null)k.renderStart(T,O);let Z=Pt.enabled===!0&&Pt.isPresenting===!0,W=A!==null&&(H===null||Z)&&A.begin(B,H);if(T.matrixWorldAutoUpdate===!0)T.updateMatrixWorld();if(O.parent===null&&O.matrixWorldAutoUpdate===!0)O.updateMatrixWorld();if(Pt.enabled===!0&&Pt.isPresenting===!0&&(A===null||A.isCompositing()===!1)){if(Pt.cameraAutoUpdate===!0)Pt.updateCamera(O);O=Pt.getCamera()}if(T.isScene===!0)T.onBeforeRender(B,T,O,H);if(L=ot.get(T,b.length),L.init(O),L.state.textureUnits=kt.getTextureUnits(),b.push(L),Fe.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera)ue.setFromArrayCamera(O);else Jt.setFromProjectionMatrix(Fe,vo,O.reversedDepth);if(Ue=this.localClippingEnabled,de=q.init(this.clippingPlanes,Ue),C=lt.get(T,F.length),C.init(),F.push(C),this.info.render.frame++,Pt.enabled===!0&&Pt.isPresenting===!0){let Tt=B.xr.getDepthSensingMesh();if(Tt!==null)Zr(Tt,O,-1/0,B.sortObjects)}if(Zr(T,O,0,B.sortObjects),C.finish(),k!==null)k.updateLights(L.state.lightsArray);if(B.sortObjects===!0)C.sort(xt,Nt);if(ye=Pt.enabled===!1||Pt.isPresenting===!1||Pt.hasDepthSensing()===!1,ye)ct.addToRenderList(C,T);if(this.info.autoReset===!0)this.info.reset();if(de===!0)q.beginShadows();let V=L.state.shadowsArray;if(Y.render(V,T,O),de===!0)q.endShadows();if((W&&A.hasRenderPass())===!1){let Tt=C.opaque,gt=C.transmissive;if(L.setupLights(),O.isArrayCamera){let bt=O.cameras;if(gt.length>0)for(let Ct=0,Ht=bt.length;Ct<Ht;Ct++){let $t=bt[Ct];cl(Tt,gt,T,$t)}if(ye)ct.render(T);for(let Ct=0,Ht=bt.length;Ct<Ht;Ct++){let $t=bt[Ct];ll(C,T,$t,$t.viewport)}}else{if(gt.length>0)cl(Tt,gt,T,O);if(ye)ct.render(T);ll(C,T,O)}}if(H!==null&&st===0)kt.updateMultisampleRenderTarget(H),kt.updateRenderTargetMipmap(H);if(W)A.end(B);if(T.isScene===!0)T.onAfterRender(B,T,O);if(pt.resetDefaultState(),dt=-1,Q=null,b.pop(),b.length>0){if(L=b[b.length-1],kt.setTextureUnits(L.state.textureUnits),de===!0)q.setGlobalState(B.clippingPlanes,L.state.camera)}else L=null;if(F.pop(),F.length>0)C=F[F.length-1];else C=null;if(k!==null)k.renderEnd()};function Zr(T,O,Z,W){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD){if(T.autoUpdate===!0)T.update(O)}else if(T.isLight){if(L.pushLight(T),T.castShadow)L.pushShadow(T)}else if(T.isSprite){let Tt=O.isArrayCamera?ue:Jt;if(!T.frustumCulled||T.intersectsFrustum(Tt)){if(W)pe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Fe);let gt=U.update(T),bt=T.material;if(bt.visible)C.push(T,gt,bt,Z,pe.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let Tt=O.isArrayCamera?ue:Jt;if(!T.frustumCulled||T.intersectsFrustum(Tt)){let gt=U.update(T),bt=T.material;if(W){if(T.boundingSphere!==void 0){if(T.boundingSphere===null)T.computeBoundingSphere();pe.copy(T.boundingSphere.center)}else{if(gt.boundingSphere===null)gt.computeBoundingSphere();pe.copy(gt.boundingSphere.center)}pe.applyMatrix4(T.matrixWorld).applyMatrix4(Fe)}if(Array.isArray(bt)){let Ct=gt.groups;for(let Ht=0,$t=Ct.length;Ht<$t;Ht++){let wt=Ct[Ht],Kt=bt[wt.materialIndex];if(Kt&&Kt.visible)C.push(T,gt,Kt,Z,pe.z,wt,O)}}else if(bt.visible)C.push(T,gt,bt,Z,pe.z,null,O)}}}let _t=T.children;for(let Tt=0,gt=_t.length;Tt<gt;Tt++)Zr(_t[Tt],O,Z,W)}function ll(T,O,Z,W){let{opaque:V,transmissive:_t,transparent:Tt}=T;if(L.setupLightsView(Z),de===!0)q.setGlobalState(B.clippingPlanes,Z);if(W)mt.viewport(rt.copy(W));if(V.length>0)Ds(V,O,Z);if(_t.length>0)Ds(_t,O,Z);if(Tt.length>0)Ds(Tt,O,Z);mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function cl(T,O,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[W.id]===void 0){let wt=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[W.id]=new an(1,1,{generateMipmaps:!0,type:wt?xn:pn,minFilter:Vn,samples:Math.max(4,_e.samples),stencilBuffer:h,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}let _t=L.state.transmissionRenderTarget[W.id],Tt=W.viewport||rt;_t.setSize(Tt.z*B.transmissionResolutionScale,Tt.w*B.transmissionResolutionScale);let gt=B.getRenderTarget(),bt=B.getActiveCubeFace(),Ct=B.getActiveMipmapLevel();if(B.setRenderTarget(_t),B.getClearColor(it),ft=B.getClearAlpha(),ft<1)B.setClearColor(16777215,0.5);if(B.clear(),ye)ct.render(Z);let Ht=B.toneMapping;B.toneMapping=_n;let $t=W.viewport;if(W.viewport!==void 0)W.viewport=void 0;if(L.setupLightsView(W),de===!0)q.setGlobalState(B.clippingPlanes,W);if(Ds(T,Z,W),kt.updateMultisampleRenderTarget(_t),kt.updateRenderTargetMipmap(_t),te.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let Kt=0,Se=O.length;Kt<Se;Kt++){let he=O[Kt],{object:le,geometry:Oe,material:At,group:We}=he;if(At.side===tn&&le.layers.test(W.layers)){let ee=At.side;At.side=Ge,At.needsUpdate=!0,hl(le,Z,W,Oe,At,We),At.side=ee,At.needsUpdate=!0,wt=!0}}if(wt===!0)kt.updateMultisampleRenderTarget(_t),kt.updateRenderTargetMipmap(_t)}if(B.setRenderTarget(gt,bt,Ct),B.setClearColor(it,ft),$t!==void 0)W.viewport=$t;B.toneMapping=Ht}function Ds(T,O,Z){let W=O.isScene===!0?O.overrideMaterial:null;for(let V=0,_t=T.length;V<_t;V++){let Tt=T[V],{object:gt,geometry:bt,group:Ct}=Tt,Ht=Tt.material;if(Ht.allowOverride===!0&&W!==null)Ht=W;if(gt.layers.test(Z.layers))hl(gt,O,Z,bt,Ht,Ct)}}function hl(T,O,Z,W,V,_t){if(k!==null&&V.isNodeMaterial)k.setObject(T,V);if(T.onBeforeRender(B,O,Z,W,V,_t),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(B,O,Z,W,T,_t),V.transparent===!0&&V.side===tn&&V.forceSinglePass===!1)V.side=Ge,V.needsUpdate=!0,B.renderBufferDirect(Z,O,W,V,T,_t),V.side=Gn,V.needsUpdate=!0,B.renderBufferDirect(Z,O,W,V,T,_t),V.side=tn;else B.renderBufferDirect(Z,O,W,V,T,_t);T.onAfterRender(B,O,Z,W,V,_t)}function ul(T){let O=0;for(let Z of T)if(Z.texture!==null)O++;return O}function Zi(T,O,Z){if(O.isScene!==!0)O=ve;let W=Ot.get(T),V=L.state.lights,_t=L.state.shadowsArray,Tt=V.state.version,gt=tt.getParameters(T,V.state,_t,O,Z,L.state.lightProbeGridArray),bt=tt.getProgramCacheKey(gt),Ct=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let Ht=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;if(W.envMap=Ae.get(T.envMap||W.environment,Ht),W.envMapRotation=W.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Ct===void 0)T.addEventListener("dispose",Mt),Ct=new Map,W.programs=Ct,W.programVariants=new Map;let $t=Ct.get(bt);if($t!==void 0){if(W.currentProgram===$t&&W.lightsStateVersion===Tt)return fl(T,gt),$t}else{if(gt.uniforms=tt.getUniforms(T),k!==null&&T.isNodeMaterial)k.build(T,Z,gt);T.onBeforeCompile(gt,B),$t=tt.acquireProgram(gt,bt),Ct.set(bt,$t),W.uniforms=gt.uniforms}let wt=W.uniforms;if(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)wt.clippingPlanes=q.uniform;if(fl(T,gt),W.needsLights=eu(T),W.lightsStateVersion=Tt,W.needsLights)wt.ambientLightColor.value=V.state.ambient,wt.lightProbe.value=V.state.probe,wt.sunLights.value=V.state.sun,wt.sunLightShadows.value=V.state.sunShadow,wt.directionalLights.value=V.state.directional,wt.directionalLightShadows.value=V.state.directionalShadow,wt.spotLights.value=V.state.spot,wt.spotLightShadows.value=V.state.spotShadow,wt.rectAreaLights.value=V.state.rectArea,wt.ltc_1.value=V.state.rectAreaLTC1,wt.ltc_2.value=V.state.rectAreaLTC2,wt.pointLights.value=V.state.point,wt.pointLightShadows.value=V.state.pointShadow,wt.hemisphereLights.value=V.state.hemi,wt.sunShadowMatrix.value=V.state.sunShadowMatrix,wt.sunShadowCascade.value=V.state.sunShadowCascade,wt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,wt.spotLightMatrix.value=V.state.spotLightMatrix,wt.spotLightMap.value=V.state.spotLightMap,wt.pointShadowMatrix.value=V.state.pointShadowMatrix;return W.numLightProbeGrids=ul(L.state.lightProbeGridArray),W.currentProgram=$t,W.uniformsList=null,$t}function jh(T,O,Z,W,V){let _t=Ot.get(T),Tt=_t.currentProgram.id+","+W+","+V,gt=_t.programVariants.get(Tt);if(gt===void 0)gt=Zi(T,O,Z),_t.programVariants.set(Tt,gt);else _t.currentProgram=gt,_t.uniformsList=null,_t.outputColorSpace=W,_t.toneMapping=V;return gt}function dl(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=Ps.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function fl(T,O){let Z=Ot.get(T);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function Qh(T,O,Z,W,V){if(O.isScene!==!0)O=ve;kt.resetTextureUnits();let _t=O.fog,Tt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,gt=H===null?B.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:jt.workingColorSpace,bt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ct=Ae.get(W.envMap||Tt,bt),Ht=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,$t=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),wt=!!Z.morphAttributes.position,Kt=!!Z.morphAttributes.normal,Se=!!Z.morphAttributes.color,he=_n;if(W.toneMapped){if(H===null||H.isXRRenderTarget===!0)he=B.toneMapping}let le=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Oe=le!==void 0?le.length:0,At=Ot.get(W),We=L.state.lights;if(de===!0){if(Ue===!0||T!==Q){let me=T===Q&&W.id===dt;q.setState(W,T,me)}}let ee=!1,Qn=!1;if(W.version===At.__version){if(At.needsLights&&At.lightsStateVersion!==We.state.version)ee=!0;else if(V.isBatchedMesh&&At.batching===!1)ee=!0;else if(!V.isBatchedMesh&&At.batching===!0)ee=!0;else if(V.isBatchedMesh&&At.batchingColor===!0&&V._colorsTexture===null)ee=!0;else if(V.isBatchedMesh&&At.batchingColor===!1&&V._colorsTexture!==null)ee=!0;else if(V.isInstancedMesh&&At.instancing===!1)ee=!0;else if(!V.isInstancedMesh&&At.instancing===!0)ee=!0;else if(V.isSkinnedMesh&&At.skinning===!1)ee=!0;else if(!V.isSkinnedMesh&&At.skinning===!0)ee=!0;else if(V.isInstancedMesh&&At.instancingColor===!0&&V.instanceColor===null)ee=!0;else if(V.isInstancedMesh&&At.instancingColor===!1&&V.instanceColor!==null)ee=!0;else if(V.isInstancedMesh&&At.instancingMorph===!0&&V.morphTexture===null)ee=!0;else if(V.isInstancedMesh&&At.instancingMorph===!1&&V.morphTexture!==null)ee=!0;else if(At.envMap!==Ct)ee=!0;else if(W.fog===!0&&At.fog!==_t)ee=!0;else if(At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==q.numPlanes||At.numIntersection!==q.numIntersection))ee=!0;else if(At.vertexAlphas!==Ht)ee=!0;else if(At.vertexTangents!==$t)ee=!0;else if(At.morphTargets!==wt)ee=!0;else if(At.morphNormals!==Kt)ee=!0;else if(At.morphColors!==Se)ee=!0;else if(At.morphTargetsCount!==Oe)ee=!0;else if(At.numLightProbeGrids!==ul(L.state.lightProbeGridArray))ee=!0;else if(At.outputColorSpace!==gt||At.toneMapping!==he)Qn=!0}else ee=!0,At.__version=W.version;let Be=At.currentProgram;if(ee===!0||Qn===!0){if(Be=Qn===!0?jh(W,O,V,gt,he):Zi(W,O,V),k&&W.isNodeMaterial)k.onUpdateProgram(W,Be,At)}let Ns=!1,Nn=!1,ti=!1,Qt=Be.getUniforms(),Ne=At.uniforms;if(mt.useProgram(Be.program))Ns=!0,Nn=!0,ti=!0;if(W.id!==dt)dt=W.id,Nn=!0;if(Ns||Q!==T){if(mt.buffers.depth.getReversed()&&T.reversedDepth!==!0)T._reversedDepth=!0,T.updateProjectionMatrix();Qt.setValue(z,"projectionMatrix",T.projectionMatrix),Qt.setValue(z,"viewMatrix",T.matrixWorldInverse);let Ce=Qt.map.cameraPosition;if(Ce!==void 0)Ce.setValue(z,fe.setFromMatrixPosition(T.matrixWorld));if(_e.logarithmicDepthBuffer)Qt.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2));if(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)Qt.setValue(z,"isOrthographic",T.isOrthographicCamera===!0);if(Q!==T)Q=T,Nn=!0,ti=!0}if(At.needsLights){if(We.state.sunShadowMap.length>0)Qt.setValue(z,"sunShadowMap",We.state.sunShadowMap,kt);if(We.state.directionalShadowMap.length>0)Qt.setValue(z,"directionalShadowMap",We.state.directionalShadowMap,kt);if(We.state.spotShadowMap.length>0)Qt.setValue(z,"spotShadowMap",We.state.spotShadowMap,kt);if(We.state.pointShadowMap.length>0)Qt.setValue(z,"pointShadowMap",We.state.pointShadowMap,kt)}if(V.isSkinnedMesh){Qt.setOptional(z,V,"bindMatrix"),Qt.setOptional(z,V,"bindMatrixInverse");let me=V.skeleton;if(me){if(me.boneTexture===null)me.computeBoneTexture();Qt.setValue(z,"boneTexture",me.boneTexture,kt)}}if(V.isBatchedMesh){if(Qt.setOptional(z,V,"batchingTexture"),Qt.setValue(z,"batchingTexture",V._matricesTexture,kt),Qt.setOptional(z,V,"batchingIdTexture"),Qt.setValue(z,"batchingIdTexture",V._indirectTexture,kt),Qt.setOptional(z,V,"batchingColorTexture"),V._colorsTexture!==null)Qt.setValue(z,"batchingColorTexture",V._colorsTexture,kt)}let cn=Z.morphAttributes;if(cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)D.update(V,Z,Be);if(Nn||At.receiveShadow!==V.receiveShadow)At.receiveShadow=V.receiveShadow,Qt.setValue(z,"receiveShadow",V.receiveShadow);if((W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null)Ne.envMapIntensity.value=O.environmentIntensity;if(Ne.dfgLUT!==void 0)Ne.dfgLUT.value=Fg();if(Nn){if(Qt.setValue(z,"toneMappingExposure",B.toneMappingExposure),At.needsLights)tu(Ne,ti);if(_t&&W.fog===!0)X.refreshFogUniforms(Ne,_t);if(X.refreshMaterialUniforms(Ne,W,Ft,Lt,L.state.transmissionRenderTarget[T.id]),At.needsLights&&At.numLightProbeGrids>0){let me=I,Ce=0;for(let En of L.state.lightProbeGridArray){if(En.texture===null)continue;me.textures[Ce]=En.texture,me.min[Ce]=En.boundingBox.min,me.max[Ce]=En.boundingBox.max,me.resolution[Ce]=En.resolution,Ce++}for(let En in me)me[En].length=Ce;Ne.probesSH.value=me.textures,Ne.probesMin.value=me.min,Ne.probesMax.value=me.max,Ne.probesResolution.value=me.resolution}Ps.upload(z,dl(At),Ne,kt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0)Ps.upload(z,dl(At),Ne,kt),W.uniformsNeedUpdate=!1;if(W.isSpriteMaterial)Qt.setValue(z,"center",V.center);if(Qt.setValue(z,"modelViewMatrix",V.modelViewMatrix),Qt.setValue(z,"normalMatrix",V.normalMatrix),Qt.setValue(z,"modelMatrix",V.matrixWorld),W.uniformsGroups!==void 0){let me=W.uniformsGroups;for(let Ce=0,En=me.length;Ce<En;Ce++){let ml=me[Ce];vt.update(ml,Be),vt.bind(ml,Be)}}return Be}function tu(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function eu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return nt},this.getActiveMipmapLevel=function(){return st},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(T,O,Z){let W=Ot.get(T);if(W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1)W.__useRenderToTexture=!1;Ot.get(T.texture).__webglTexture=O,Ot.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let Z=Ot.get(T);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,Z=0){H=T,nt=O,st=Z;let W=null,V=!1,_t=!1;if(T){let gt=Ot.get(T);if(gt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(z.FRAMEBUFFER,gt.__webglFramebuffer),rt.copy(T.viewport),ut.copy(T.scissor),Rt=T.scissorTest,mt.viewport(rt),mt.scissor(ut),mt.setScissorTest(Rt),dt=-1;return}else if(gt.__webglFramebuffer===void 0)kt.setupRenderTarget(T);else if(gt.__hasExternalTextures)kt.rebindTextures(T,Ot.get(T.texture).__webglTexture,Ot.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ht=T.depthTexture;if(gt.__boundDepthTexture!==Ht){if(Ht!==null&&Ot.has(Ht)&&(T.width!==Ht.image.width||T.height!==Ht.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(T)}}let bt=T.texture;if(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)_t=!0;let Ct=Ot.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget){if(Array.isArray(Ct[O]))W=Ct[O][Z];else W=Ct[O];V=!0}else if(T.samples>0&&kt.useMultisampledRTT(T)===!1)W=Ot.get(T).__webglMultisampledFramebuffer;else if(Array.isArray(Ct))W=Ct[Z];else W=Ct;rt.copy(T.viewport),ut.copy(T.scissor),Rt=T.scissorTest}else rt.copy(Xt).multiplyScalar(Ft).floor(),ut.copy(Vt).multiplyScalar(Ft).floor(),Rt=re;if(Z!==0)W=J;if(mt.bindFramebuffer(z.FRAMEBUFFER,W))mt.drawBuffers(T,W);if(mt.viewport(rt),mt.scissor(ut),mt.setScissorTest(Rt),V){let gt=Ot.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,gt.__webglTexture,Z)}else if(_t){let gt=O;for(let bt=0;bt<T.textures.length;bt++){let Ct=Ot.get(T.textures[bt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+bt,Ct.__webglTexture,Z,gt)}}else if(T!==null&&Z!==0){let gt=Ot.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,gt.__webglTexture,Z)}dt=-1};function pl(T){let O=Ot.get(T);if(O.__readFormat!==T.format||O.__readType!==T.type)O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=_e.textureFormatReadable(T.format),O.__typeReadable=_e.textureTypeReadable(T.type);return O}if(this.readRenderTargetPixels=function(T,O,Z,W,V,_t,Tt,gt=0){if(!(T&&T.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Ot.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0){if(bt=bt[Tt],Array.isArray(bt))bt=bt[0]}if(bt){mt.bindFramebuffer(z.FRAMEBUFFER,bt);try{let Ct=T.textures[gt],{format:Ht,type:$t}=Ct;if(T.textures.length>1)z.readBuffer(z.COLOR_ATTACHMENT0+gt);let wt=pl(Ct);if(wt.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(wt.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(O>=0&&O<=T.width-W&&(Z>=0&&Z<=T.height-V))z.readPixels(O,Z,W,V,ht.convert(Ht),ht.convert($t),_t)}finally{let Ct=H!==null?Ot.get(H).__webglFramebuffer:null;mt.bindFramebuffer(z.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(T,O,Z,W,V,_t,Tt,gt=0){if(!(T&&T.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Ot.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0){if(bt=bt[Tt],Array.isArray(bt))bt=bt[0]}if(bt)if(O>=0&&O<=T.width-W&&(Z>=0&&Z<=T.height-V)){mt.bindFramebuffer(z.FRAMEBUFFER,bt);let Ct=T.textures[gt],{format:Ht,type:$t}=Ct;if(T.textures.length>1)z.readBuffer(z.COLOR_ATTACHMENT0+gt);let wt=pl(Ct);if(wt.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(wt.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Kt),z.bufferData(z.PIXEL_PACK_BUFFER,_t.byteLength,z.STREAM_READ),z.readPixels(O,Z,W,V,ht.convert(Ht),ht.convert($t),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Se=H!==null?Ot.get(H).__webglFramebuffer:null;mt.bindFramebuffer(z.FRAMEBUFFER,Se);let he=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Zc(z,he,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Kt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,_t),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Kt),z.deleteSync(he),_t}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,Z=0){let W=Math.pow(2,-Z),V=Math.floor(T.image.width*W),_t=Math.floor(T.image.height*W),Tt=O!==null?O.x:0,gt=O!==null?O.y:0;kt.setTexture2D(T,0),z.copyTexSubImage2D(z.TEXTURE_2D,Z,0,0,Tt,gt,V,_t),mt.unbindTexture()},this.copyTextureToTexture=function(T,O,Z=null,W=null,V=0,_t=0){let Tt,gt,bt,Ct,Ht,$t,wt,Kt,Se,he=T.isCompressedTexture?T.mipmaps[_t]:T.image;if(Z!==null)Tt=Z.max.x-Z.min.x,gt=Z.max.y-Z.min.y,bt=Z.isBox3?Z.max.z-Z.min.z:1,Ct=Z.min.x,Ht=Z.min.y,$t=Z.isBox3?Z.min.z:0;else{let Qt=Math.pow(2,-V);if(Tt=Math.floor(he.width*Qt),gt=Math.floor(he.height*Qt),T.isDataArrayTexture)bt=he.depth;else if(T.isData3DTexture)bt=Math.floor(he.depth*Qt);else bt=1;Ct=0,Ht=0,$t=0}if(W!==null)wt=W.x,Kt=W.y,Se=W.z;else wt=0,Kt=0,Se=0;let le=ht.convert(O.format),Oe=ht.convert(O.type),At;if(O.isData3DTexture)kt.setTexture3D(O,0),At=z.TEXTURE_3D;else if(O.isDataArrayTexture||O.isCompressedArrayTexture)kt.setTexture2DArray(O,0),At=z.TEXTURE_2D_ARRAY;else kt.setTexture2D(O,0),At=z.TEXTURE_2D;mt.activeTexture(z.TEXTURE0),mt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),mt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),mt.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let We=mt.getParameter(z.UNPACK_ROW_LENGTH),ee=mt.getParameter(z.UNPACK_IMAGE_HEIGHT),Qn=mt.getParameter(z.UNPACK_SKIP_PIXELS),Be=mt.getParameter(z.UNPACK_SKIP_ROWS),Ns=mt.getParameter(z.UNPACK_SKIP_IMAGES);mt.pixelStorei(z.UNPACK_ROW_LENGTH,he.width),mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,he.height),mt.pixelStorei(z.UNPACK_SKIP_PIXELS,Ct),mt.pixelStorei(z.UNPACK_SKIP_ROWS,Ht),mt.pixelStorei(z.UNPACK_SKIP_IMAGES,$t);let Nn=T.isDataArrayTexture||T.isData3DTexture,ti=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let Qt=Ot.get(T),Ne=Ot.get(O),cn=Ot.get(Qt.__renderTarget),me=Ot.get(Ne.__renderTarget);mt.bindFramebuffer(z.READ_FRAMEBUFFER,cn.__webglFramebuffer),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Ce=0;Ce<bt;Ce++){if(Nn)z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ot.get(T).__webglTexture,V,$t+Ce),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ot.get(O).__webglTexture,_t,Se+Ce);z.blitFramebuffer(Ct,Ht,Ct+Tt,Ht+gt,wt,Kt,wt+Tt,Kt+gt,z.DEPTH_BUFFER_BIT,z.NEAREST)}mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||Ot.has(T)){let Qt=Ot.get(T),Ne=Ot.get(O);mt.bindFramebuffer(z.READ_FRAMEBUFFER,at),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,N);for(let cn=0;cn<bt;cn++){if(Nn)z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Qt.__webglTexture,V,$t+cn);else z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Qt.__webglTexture,V);if(ti)z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ne.__webglTexture,_t,Se+cn);else z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ne.__webglTexture,_t);if(V!==0)z.blitFramebuffer(Ct,Ht,Ct+Tt,Ht+gt,wt,Kt,wt+Tt,Kt+gt,z.COLOR_BUFFER_BIT,z.NEAREST);else if(ti)z.copyTexSubImage3D(At,_t,wt,Kt,Se+cn,Ct,Ht,Tt,gt);else z.copyTexSubImage2D(At,_t,wt,Kt,Ct,Ht,Tt,gt)}mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(ti)if(T.isDataTexture||T.isData3DTexture)z.texSubImage3D(At,_t,wt,Kt,Se,Tt,gt,bt,le,Oe,he.data);else if(O.isCompressedArrayTexture)z.compressedTexSubImage3D(At,_t,wt,Kt,Se,Tt,gt,bt,le,he.data);else z.texSubImage3D(At,_t,wt,Kt,Se,Tt,gt,bt,le,Oe,he);else if(T.isDataTexture)z.texSubImage2D(z.TEXTURE_2D,_t,wt,Kt,Tt,gt,le,Oe,he.data);else if(T.isCompressedTexture)z.compressedTexSubImage2D(z.TEXTURE_2D,_t,wt,Kt,he.width,he.height,le,he.data);else z.texSubImage2D(z.TEXTURE_2D,_t,wt,Kt,Tt,gt,le,Oe,he);if(mt.pixelStorei(z.UNPACK_ROW_LENGTH,We),mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ee),mt.pixelStorei(z.UNPACK_SKIP_PIXELS,Qn),mt.pixelStorei(z.UNPACK_SKIP_ROWS,Be),mt.pixelStorei(z.UNPACK_SKIP_IMAGES,Ns),_t===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0)z.generateMipmap(At);mt.unbindTexture()},this.initRenderTarget=function(T){if(Ot.get(T).__webglFramebuffer===void 0)kt.setupRenderTarget(T)},this.initTexture=function(T){if(T.isCubeTexture)kt.setTextureCube(T,0);else if(T.isData3DTexture)kt.setTexture3D(T,0);else if(T.isDataArrayTexture||T.isCompressedArrayTexture)kt.setTexture2DArray(T,0);else kt.setTexture2D(T,0);mt.unbindTexture()},this.resetState=function(){nt=0,st=0,H=null,mt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vo}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let s=this.getContext();s.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(e),s.unpackColorSpace=jt._getUnpackColorSpace()}}var Wh={type:"change"},tl={type:"start"},Xh={type:"end"},qr=new Zn,Vh=new nn,Bg=Math.cos(70*Eo.DEG2RAD),we=new G,Je=2*Math.PI,ne={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Qo=0.000001;class el extends zr{constructor(e,s=null){super(e,s);if(this.state=ne.NONE,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:kn.ROTATE,MIDDLE:kn.DOLLY,RIGHT:kn.PAN},this.touches={ONE:fn.ROTATE,TWO:fn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new rn,this._lastTargetPosition=new G,this._quat=new rn().setFromUnitVectors(e.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new As,this._sphericalDelta=new As,this._scale=1,this._panOffset=new G,this._rotateStart=new It,this._rotateEnd=new It,this._rotateDelta=new It,this._panStart=new It,this._panEnd=new It,this._panDelta=new It,this._dollyStart=new It,this._dollyEnd=new It,this._dollyDelta=new It,this._dollyDirection=new G,this._mouse=new It,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=kg.bind(this),this._onPointerDown=zg.bind(this),this._onPointerUp=Gg.bind(this),this._onContextMenu=Zg.bind(this),this._onMouseWheel=Vg.bind(this),this._onKeyDown=Xg.bind(this),this._onTouchStart=qg.bind(this),this._onTouchMove=Yg.bind(this),this._onMouseDown=Hg.bind(this),this._onMouseMove=Wg.bind(this),this._interceptControlDown=Jg.bind(this),this._interceptControlUp=$g.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(e){if(this._cursorStyle=e,e==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ne.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Wh),this.update(),this.state=ne.NONE}pan(e,s){this._pan(e,s),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let s=this.object.position;if(we.copy(s).sub(this.target),we.applyQuaternion(this._quat),this._spherical.setFromVector3(we),this.autoRotate&&this.state===ne.NONE)this._rotateLeft(this._getAutoRotationAngle(e));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let r=this.minAzimuthAngle,o=this.maxAzimuthAngle;if(isFinite(r)&&isFinite(o)){if(r<-Math.PI)r+=Je;else if(r>Math.PI)r-=Je;if(o<-Math.PI)o+=Je;else if(o>Math.PI)o-=Je;if(r<=o)this._spherical.theta=Math.max(r,Math.min(o,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(r+o)/2?Math.max(r,this._spherical.theta):Math.min(o,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let h=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),h=u!=this._spherical.radius}if(we.setFromSpherical(this._spherical),we.applyQuaternion(this._quatInverse),s.copy(this.target).add(we),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){let d=we.length();u=this._clampDistance(d*this._scale);let f=d-u;this.object.position.addScaledVector(this._dollyDirection,f),this.object.updateMatrixWorld(),h=!!f}else if(this.object.isOrthographicCamera){let d=new G(this._mouse.x,this._mouse.y,0);d.unproject(this.object);let f=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),h=f!==this.object.zoom;let p=new G(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(d),this.object.updateMatrixWorld(),u=we.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(u!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position);else if(qr.origin.copy(this.object.position),qr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(qr.direction))<Bg)this.object.lookAt(this.target);else Vh.setFromNormalAndCoplanarPoint(this.object.up,this.target),qr.intersectPlane(Vh,this.target)}else if(this.object.isOrthographicCamera){let u=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom)this.object.updateProjectionMatrix(),h=!0}if(this._scale=1,this._performCursorZoom=!1,h||this._lastPosition.distanceToSquared(this.object.position)>Qo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Qo||this._lastTargetPosition.distanceToSquared(this.target)>Qo)return this.dispatchEvent(Wh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(e){if(e!==null)return Je/60*this.autoRotateSpeed*e;else return Je/60/60*this.autoRotateSpeed}_getZoomScale(e){let s=Math.abs(e*0.01);return Math.pow(0.95,this.zoomSpeed*s)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,s){we.setFromMatrixColumn(s,0),we.multiplyScalar(-e),this._panOffset.add(we)}_panUp(e,s){if(this.screenSpacePanning===!0)we.setFromMatrixColumn(s,1);else we.setFromMatrixColumn(s,0),we.crossVectors(this.object.up,we);we.multiplyScalar(e),this._panOffset.add(we)}_pan(e,s){let r=this.domElement;if(this.object.isPerspectiveCamera){let o=this.object.position;we.copy(o).sub(this.target);let h=we.length();h*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*h/r.clientHeight,this.object.matrix),this._panUp(2*s*h/r.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(s*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(e,s){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let r=this.domElement.getBoundingClientRect(),o=e-r.left,h=s-r.top,{width:u,height:d}=r;this._mouse.x=o/u*2-1,this._mouse.y=-(h/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let s=this.domElement;this._rotateLeft(Je*this._rotateDelta.x/s.clientHeight),this._rotateUp(Je*this._rotateDelta.y/s.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){if(this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){if(this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0)this._dollyIn(this._getZoomScale(e.deltaY));else if(e.deltaY>0)this._dollyOut(this._getZoomScale(e.deltaY));this.update()}_handleKeyDown(e){let s=!1;switch(e.code){case this.keys.UP:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(Je*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);s=!0;break;case this.keys.BOTTOM:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(-Je*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);s=!0;break;case this.keys.LEFT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(Je*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);s=!0;break;case this.keys.RIGHT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(-Je*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);s=!0;break}if(s)e.preventDefault(),this.update()}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let s=this._getSecondPointerPosition(e),r=0.5*(e.pageX+s.x),o=0.5*(e.pageY+s.y);this._rotateStart.set(r,o)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let s=this._getSecondPointerPosition(e),r=0.5*(e.pageX+s.x),o=0.5*(e.pageY+s.y);this._panStart.set(r,o)}}_handleTouchStartDolly(e){let s=this._getSecondPointerPosition(e),r=e.pageX-s.x,o=e.pageY-s.y,h=Math.sqrt(r*r+o*o);this._dollyStart.set(0,h)}_handleTouchStartDollyPan(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enablePan)this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enableRotate)this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let r=this._getSecondPointerPosition(e),o=0.5*(e.pageX+r.x),h=0.5*(e.pageY+r.y);this._rotateEnd.set(o,h)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let s=this.domElement;this._rotateLeft(Je*this._rotateDelta.x/s.clientHeight),this._rotateUp(Je*this._rotateDelta.y/s.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let s=this._getSecondPointerPosition(e),r=0.5*(e.pageX+s.x),o=0.5*(e.pageY+s.y);this._panEnd.set(r,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let s=this._getSecondPointerPosition(e),r=e.pageX-s.x,o=e.pageY-s.y,h=Math.sqrt(r*r+o*o);this._dollyEnd.set(0,h),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let u=(e.pageX+s.x)*0.5,d=(e.pageY+s.y)*0.5;this._updateZoomParameters(u,d)}_handleTouchMoveDollyPan(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enablePan)this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enableRotate)this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let s=0;s<this._pointers.length;s++)if(this._pointers[s]==e.pointerId){this._pointers.splice(s,1);return}}_isTrackingPointer(e){for(let s=0;s<this._pointers.length;s++)if(this._pointers[s]==e.pointerId)return!0;return!1}_trackPointer(e){let s=this._pointerPositions[e.pointerId];if(s===void 0)s=new It,this._pointerPositions[e.pointerId]=s;s.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let s=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[s]}_customWheelEvent(e){let s=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(s){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}if(e.ctrlKey&&!this._controlActive)r.deltaY*=10;return r}}function zg(e){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(e))return;if(this._addPointer(e),e.pointerType==="touch")this._onTouchStart(e);else this._onMouseDown(e);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function kg(e){if(this.enabled===!1)return;if(e.pointerType==="touch")this._onTouchMove(e);else this._onMouseMove(e)}function Gg(e){switch(this._removePointer(e),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Xh),this.state=ne.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let s=this._pointers[0],r=this._pointerPositions[s];this._onTouchStart({pointerId:s,pageX:r.x,pageY:r.y});break}}function Hg(e){let s;switch(e.button){case 0:s=this.mouseButtons.LEFT;break;case 1:s=this.mouseButtons.MIDDLE;break;case 2:s=this.mouseButtons.RIGHT;break;default:s=-1}switch(s){case kn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=ne.DOLLY;break;case kn.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=ne.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=ne.ROTATE}break;case kn.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=ne.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=ne.PAN}break;default:this.state=ne.NONE}if(this.state!==ne.NONE)this.dispatchEvent(tl)}function Wg(e){switch(this.state){case ne.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case ne.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case ne.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function Vg(e){if(this.enabled===!1||this.enableZoom===!1||this.state!==ne.NONE)return;e.preventDefault(),this.dispatchEvent(tl),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Xh)}function Xg(e){if(this.enabled===!1)return;this._handleKeyDown(e)}function qg(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case fn.ROTATE:if(this.enableRotate===!1){this.state=ne.NONE;break}this._handleTouchStartRotate(e),this.state=ne.TOUCH_ROTATE;break;case fn.PAN:if(this.enablePan===!1){this.state=ne.NONE;break}this._handleTouchStartPan(e),this.state=ne.TOUCH_PAN;break;default:this.state=ne.NONE}break;case 2:switch(this.touches.TWO){case fn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=ne.TOUCH_DOLLY_PAN;break;case fn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=ne.TOUCH_DOLLY_ROTATE;break;default:this.state=ne.NONE}break;default:this.state=ne.NONE}if(this.state!==ne.NONE)this.dispatchEvent(tl)}function Yg(e){switch(this._trackPointer(e),this.state){case ne.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case ne.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case ne.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case ne.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=ne.NONE}}function Zg(e){if(this.enabled===!1)return;e.preventDefault()}function Jg(e){if(e.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function $g(e){if(e.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}var _i=5.2,qh=(e)=>0.62*Math.pow(e/12756,0.52)+(e<8000?0.12:0),Jh=(e)=>11+17.5*Math.sqrt(e),Kn=100,nl=(e)=>e/2/i*Kn,Kg=28,Yh=2.6,$h=(e)=>e==="pluto"?1:3,Ls=Math.PI/180,il=(e,s,r)=>e+(s-e)*r,Zh=(e,s,r)=>e*Math.pow(s/e,r);function zv({canvas:e,labelsEl:s,quality:r,onSelect:o,onReady:h,onProgress:u}){let d=new jo({canvas:e,antialias:r!=="low",powerPreference:"high-performance",alpha:!1});d.setPixelRatio(Math.min(window.devicePixelRatio||1,r==="high"?2:1.5)),d.outputColorSpace=hi,d.toneMapping=hs,d.toneMappingExposure=1.05;let f=new br;f.background=new Wt(131848);let p=new Xe(45,1,0.05,4000),m=new G(0,70,150),v=()=>e.clientWidth<e.clientHeight?m.set(0,150,118):m.set(0,70,150);v(),p.position.copy(m);let _=new el(p,e);_.enableDamping=!0,_.dampingFactor=0.07,_.rotateSpeed=0.55,_.zoomSpeed=0.9,_.enablePan=!1,_.minDistance=2,_.maxDistance=420,_.maxPolarAngle=Math.PI*0.92,_.touches={ONE:fn.ROTATE,TWO:fn.DOLLY_ROTATE};let x=new bs;x.onProgress=(E,g,U)=>u&&u(g/U),x.onLoad=()=>h&&h();let M=new Ts(x),w=r==="high"?"2k":"1k",R=(E,g=!0)=>{let U=M.load(`assets/textures/${w}/${E}.webp`);if(g)U.colorSpace=hi;return U.anisotropy=Math.min(4,d.capabilities.getMaxAnisotropy()),U},y=new be(new mn(1800,48,24),new Jn({map:R("stars"),side:Ge,color:9080744,depthWrite:!1,depthTest:!1}));y.renderOrder=-2,f.add(y);let S=i_(r==="low"?1500:3500);S.renderOrder=-1,f.add(S),f.add(new Or(4213350,0.55));let P=new Fr(16774368,3.2,0,0);f.add(P);let I={},C=[],L=new be(new mn(_i,64,32),new Jn({map:R("sun"),color:16777215})),F=new Qe,b=new Qe;b.add(L),F.add(b);let A=new wr(new _s({map:e_(),color:16757325,blending:Hn,depthWrite:!1,transparent:!0}));A.scale.setScalar(_i*6.5),F.add(A);let B=A.clone();B.material=A.material.clone(),B.material.color=new Wt(16742938),B.material.opacity=0.45,B.scale.setScalar(_i*13),F.add(B),f.add(F),I.sun={group:F,mesh:L,spin:L,r:_i,rReal:nl(t.sun.diameterKm),tilt:b},at("sun",b,_i*1.05);let K=r==="low"?40:64;for(let E of n){let g=t[E],U=qh(g.diameterKm),tt=new Qe,X=new Qe;if(X.rotation.z=-(g.obliquity>90?180-g.obliquity:g.obliquity)*Ls,E==="pluto")X.quaternion.setFromUnitVectors(new G(0,1,0),jg());tt.add(X);let lt=new qi({map:R(E),roughness:0.92,metalness:0}),ot=new be(new mn(U,K,K/2),lt);if(X.add(ot),E==="earth"){let Y=new qi({alphaMap:R("earth-clouds",!1),color:16777215,transparent:!0,opacity:0.85,depthWrite:!1,roughness:1}),ct=new be(new mn(U*1.012,K,K/2),Y);X.add(ct),I.earthClouds=ct,X.add(rl(U*1.06,5939455))}if(E==="venus")X.add(rl(U*1.05,16767136,0.6));if(E==="uranus"||E==="neptune")X.add(rl(U*1.05,E==="uranus"?10479856:7310591,0.5));if(E==="saturn")X.add(n_(U*1.24,U*2.3,R("saturn-ring")));f.add(tt);let q=Qg(E);f.add(q),I[E]={group:tt,mesh:ot,spin:ot,r:U,rReal:nl(g.diameterKm),orbit:q,tilt:X,disp:new G,real:new G},at(E,X,Math.max(U*1.6,1.6))}let k=I.earth.r*2.6,J=384400/i*Kn;{let E=qh(t.moon.diameterKm)*0.85,g=new Qe;I.earth.group.add(g);let U=new be(new mn(E,32,16),new qi({map:R("moon"),roughness:1}));U.position.set(k,0,0),g.add(U),g.rotation.x=5.1*Ls,I.moon={group:U,mesh:U,spin:U,r:E,rReal:nl(t.moon.diameterKm),pivot:g,tilt:U},at("moon",U,Math.max(E*2,0.55))}function at(E,g,U){let tt=new be(new mn(U,12,8),new Jn({visible:!1}));tt.userData.id=E,g.add(tt),C.push(tt)}let N=t_();N.visible=!1,f.add(N);let nt={};for(let E of a){let g=document.createElement("button");g.type="button",g.className="label"+(E.id==="moon"?" label--minor":"")+(E.id==="sun"?" label--sun":"")+(E.dwarf?" label--dwarf":""),g.textContent=E.nameAr,g.setAttribute("aria-label",`افتح بطاقة ${E.nameAr}`),g.style.setProperty("--c",E.color),g.addEventListener("click",(U)=>{U.stopPropagation(),o(E.id)}),s.appendChild(g),nt[E.id]=g}let st=0,H=0,dt=0,Q=()=>il(1,Kg,dt),rt=(E)=>Zh(1,I[E].rReal/I[E].r,dt),ut=(E)=>I[E].r*rt(E);function Rt(){for(let g of["sun",...n,"moon"])I[g].tilt.scale.setScalar(rt(g));let E=Zh(1,0.5,dt);A.scale.setScalar(_i*6.5*E),B.scale.setScalar(_i*13*E),I.moon.mesh.position.x=il(k,J,dt);for(let g of n){let U=I[g].orbit,tt=U.geometry.attributes.position,{disp:X,real:lt}=U.userData;for(let ot=0;ot<tt.array.length;ot++)tt.array[ot]=X[ot]+(lt[ot]-X[ot])*dt;tt.needsUpdate=!0,U.geometry.computeBoundingSphere()}_.maxDistance=420*Q()}let it=Date.now(),ft=2,Et=!1;function Lt(){let E=c(it);for(let U of n){let tt=I[U],X=l(U,E),lt=Jh(X.a)/X.a;tt.disp.set(X.x*lt,X.z*lt*$h(U),-X.y*lt),tt.real.set(X.x*Kn,X.z*Kn,-X.y*Kn),tt.rAU=X.r,tt.group.position.lerpVectors(tt.disp,tt.real,dt)}let g=it/86400000/27.3*Math.PI*2;I.moon.pivot.rotation.y=g}function Ft(E){let g=[[0,0]];for(let ot of n){let q=I[ot].group.position;g.push([I[ot].rAU,Math.hypot(q.x,q.z)])}g.sort((ot,q)=>ot[0]-q[0]);for(let ot=1;ot<g.length;ot++)if(E<=g[ot][0]){let[q,Y]=g[ot-1],[ct,D]=g[ot];return Y+(E-q)/(ct-q)*(D-Y)}let[U,tt]=g[g.length-2],[X,lt]=g[g.length-1];return lt+(E-X)/(X-U)*(lt-tt)}let xt=null,Nt={active:!1,t:0,fromPos:new G,fromTarget:new G,offset:new G},Xt=new G,Vt=()=>m.clone().multiplyScalar(Q());function re(E,g){return I[E].mesh.getWorldPosition(g)}function Jt(E){xt=E;for(let g of n)I[g].orbit.material.opacity=g===E?0.75:0.16,I[g].orbit.material.color.set(g===E?t[g].color:9280452);for(let[g,U]of Object.entries(nt))U.classList.toggle("is-active",g===E);if(Nt.active=!0,Nt.t=0,Nt.fromPos.copy(p.position),Nt.fromTarget.copy(_.target),E){let g=ut(E),U=E==="sun"?g*5.2:g*5.5+1.2*rt(E),tt=re(E,Xt),X=tt.lengthSq()>0?tt.clone().normalize().multiplyScalar(-1):new G(0,0,1);X.applyAxisAngle(new G(0,1,0),0.6).add(new G(0,0.35,0)).normalize(),Nt.offset.copy(X.multiplyScalar(U)),_.minDistance=g*1.6}else _.minDistance=2*Q()}function ue(){Jt(null)}let de=new Set;function Ue(E){if(w==="2k"||de.has(E)||!I[E])return;de.add(E),new Ts().load(`assets/textures/2k/${E}.webp`,(g)=>{g.colorSpace=hi,g.anisotropy=Math.min(4,d.capabilities.getMaxAnisotropy());let U=I[E].mesh.material,tt=U.map;U.map=g,U.needsUpdate=!0,tt&&tt.dispose()})}let Fe=new Br,fe=new It,pe=null;e.addEventListener("pointerdown",(E)=>{pe={x:E.clientX,y:E.clientY,t:performance.now()},document.body.classList.add("interacted")}),e.addEventListener("pointerup",(E)=>{if(!pe)return;let g=Math.hypot(E.clientX-pe.x,E.clientY-pe.y),U=performance.now()-pe.t;if(pe=null,g>8||U>500)return;let tt=e.getBoundingClientRect();fe.set((E.clientX-tt.left)/tt.width*2-1,-((E.clientY-tt.top)/tt.height)*2+1),Fe.setFromCamera(fe,p);let X=Fe.intersectObjects(C,!1);if(X.length)o(X[0].object.userData.id)});let ve=1,ye=1;function qe(){ve=e.clientWidth,ye=e.clientHeight,d.setSize(ve,ye,!1),p.aspect=ve/ye,p.fov=ve<ye?58:45,p.updateProjectionMatrix(),v()}new ResizeObserver(qe).observe(e),qe();let z=performance.now(),Ye=!0;document.addEventListener("visibilitychange",()=>{Ye=!document.hidden,z=performance.now()});let te=[];function _e(){if(requestAnimationFrame(_e),!Ye)return;let E=performance.now(),g=Math.min((E-z)/1000,0.1);z=E;let U=1,tt=1;if(H!==st){let Y=Q(),ct=xt?ut(xt):1;if(H=st>H?Math.min(1,H+g/Yh):Math.max(0,H-g/Yh),dt=sl(H),Rt(),U=Q()/Y,tt=xt?ut(xt)/ct:1,xt)_.minDistance=ut(xt)*1.6;else _.minDistance=2*Q()}let X=Et?0:ft*g;it+=X*86400000,Lt();let lt=X*24;for(let Y of[...n,"sun","moon"]){let ct=t[Y],D=ct.rotationHours??ct.dayHours,et=lt/Math.abs(D)*Math.PI*2;if(et=Math.min(et,1.6*g)*Math.sign(D),Et)et=0.02*g*Math.sign(D);I[Y].spin.rotation.y+=et}if(I.earthClouds)I.earthClouds.rotation.y+=Et?0.004*g:Math.min(0.0004*lt,0.25*g);if(xt){let Y=re(xt,Xt);if(tt!==1){if(Nt.offset.multiplyScalar(tt),!Nt.active)p.position.sub(_.target).multiplyScalar(tt).add(_.target)}if(Nt.active){Nt.t=Math.min(1,Nt.t+g/1.4);let ct=sl(Nt.t);if(_.target.lerpVectors(Nt.fromTarget,Y,ct),p.position.lerpVectors(Nt.fromPos,Y.clone().add(Nt.offset),ct),Nt.t>=1)Nt.active=!1}else{let ct=Y.clone().sub(_.target);_.target.add(ct),p.position.add(ct)}}else if(Nt.active){Nt.t=Math.min(1,Nt.t+g/1.4);let Y=sl(Nt.t);if(_.target.lerpVectors(Nt.fromTarget,new G,Y),p.position.lerpVectors(Nt.fromPos,Vt(),Y),Nt.t>=1)Nt.active=!1}else if(U!==1)p.position.sub(_.target).multiplyScalar(U).add(_.target);_.update();let ot=p.position.distanceTo(_.target),q=Q();p.near=Math.min(0.5,Math.max(0.00001,ot*0.004)),p.far=2300*q+ot,p.updateProjectionMatrix(),y.position.copy(p.position),y.scale.setScalar(q),S.position.copy(p.position),S.scale.setScalar(q),d.render(f,p),Ae();for(let Y of te)Y(it)}let mt=new G,ie=["sun","earth","jupiter","saturn","mars","venus","mercury","uranus","neptune","pluto","moon"],Ot={},kt=[];function Ae(){let E=p.position.distanceTo(_.target);kt.length=0;let g=xt?[xt,...ie.filter((X)=>X!==xt)]:ie,U=dt<0.5?40:3,tt=il(2.5,0.05,dt);for(let X of g){let lt=nt[X];I[X].mesh.getWorldPosition(mt);let q=mt.distanceTo(p.position);mt.y+=ut(X)*1.15,mt.project(p);let Y=!(mt.z>1||X==="moon"&&E>U&&xt!=="moon"&&xt!=="earth");if(xt&&xt!==X&&q<tt)Y=!1;let ct=(mt.x*0.5+0.5)*ve,D=(-mt.y*0.5+0.5)*ye;if(Y){let et=Ot[X]||(Ot[X]={w:lt.offsetWidth||60,h:lt.offsetHeight||24}),j={l:ct-et.w/2-3,r:ct+et.w/2+3,t:D-et.h-2,b:D+2};if(kt.some((ht)=>j.l<ht.r&&j.r>ht.l&&j.t<ht.b&&j.b>ht.t))Y=!1;else kt.push(j)}lt.style.transform=`translate(-50%, -100%) translate(${ct.toFixed(1)}px, ${D.toFixed(1)}px)`,lt.style.opacity=Y?"1":"0",lt.style.pointerEvents=Y?"auto":"none"}}return Lt(),_e(),{focus:Jt,home:ue,upgrade:Ue,get focusId(){return xt},setSpeed(E){ft=E},get speed(){return ft},setPaused(E){Et=E},get paused(){return Et},setDate(E){it=E},get date(){return it},onTime(E){te.push(E)},setRealScale(E){st=E?1:0},get realScale(){return st===1},distanceAU(E){return I[E]&&I[E].rAU},setLightFront(E){if(E==null){N.visible=!1;return}N.visible=!0,N.scale.setScalar(Math.max(0.01,Ft(E)))},flash(E){let g=nt[E];if(!g)return;g.classList.remove("is-lit"),g.offsetWidth,g.classList.add("is-lit")},clearFlash(){for(let E of Object.values(nt))E.classList.remove("is-lit")}}}function jg(){let e=132.993*Ls,s=-6.163*Ls,r=23.4393*Ls,o=Math.cos(s)*Math.cos(e),h=Math.cos(s)*Math.sin(e),u=Math.sin(s),d=h*Math.cos(r)+u*Math.sin(r),f=-h*Math.sin(r)+u*Math.cos(r);return new G(o,f,-d).normalize()}function sl(e){return e<0.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2}function Qg(e){let r=new Float32Array(771),o=new Float32Array(771),h=t[e].yearDays,u=2461000.5;for(let p=0;p<=256;p++){let m=l(e,2461000.5+h*p/256),v=Jh(m.a)/m.a;r.set([m.x*v,m.z*v*$h(e),-m.y*v],p*3),o.set([m.x*Kn,m.z*Kn,-m.y*Kn],p*3)}let d=new De;d.setAttribute("position",new Ze(r.slice(),3));let f=new xs(d,new Vi({color:9280452,transparent:!0,opacity:0.16,depthWrite:!1}));return f.userData={disp:r,real:o},f}function t_(){let e=new Qe,s=new be(new ys(1,160),new on({uniforms:{c:{value:new Wt(16769704)}},vertexShader:"varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:"uniform vec3 c; varying vec2 vP; void main(){ float r = length(vP); float a = pow(r, 10.0) * 0.55 + 0.035; gl_FragColor = vec4(c, a); }",transparent:!0,blending:Hn,depthWrite:!1,side:tn}));s.rotation.x=-Math.PI/2,e.add(s);let r=[];for(let h=0;h<=256;h++){let u=h/256*Math.PI*2;r.push(new G(Math.cos(u),0,Math.sin(u)))}let o=new xs(new De().setFromPoints(r),new Vi({color:16773583,transparent:!0,opacity:0.95,blending:Hn,depthWrite:!1}));return e.add(o),e}function e_(){let e=document.createElement("canvas");e.width=e.height=256;let s=e.getContext("2d"),r=s.createRadialGradient(128,128,0,128,128,128);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(0.18,"rgba(255,240,200,0.85)"),r.addColorStop(0.35,"rgba(255,180,80,0.35)"),r.addColorStop(0.6,"rgba(255,120,40,0.08)"),r.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=r,s.fillRect(0,0,256,256);let o=new Pr(e);return o.colorSpace=hi,o}function rl(e,s,r=1){let o=new on({uniforms:{c:{value:new Wt(s)},s:{value:r}},vertexShader:"varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",fragmentShader:"uniform vec3 c; uniform float s; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0 - max(dot(vN, vV), 0.0), 3.0); gl_FragColor = vec4(c, f*0.9*s); }",transparent:!0,blending:Hn,depthWrite:!1,side:Gn});return new be(new mn(e,48,24),o)}function n_(e,s,r){let o=new Ms(e,s,128,1),h=o.attributes.position,u=o.attributes.uv,d=new G;for(let m=0;m<h.count;m++){d.fromBufferAttribute(h,m);let v=(d.length()-e)/(s-e);u.setXY(m,v,0.5)}let f=new Jn({map:r,transparent:!0,side:tn,depthWrite:!1,color:12432806});f.alphaTest=0.02;let p=new be(o,f);return p.rotation.x=-Math.PI/2,p}function i_(e){let s=new De,r=new Float32Array(e*3),o=new Float32Array(e*3),h=new Wt;for(let u=0;u<e;u++){let d=Math.random()*2-1,f=Math.random()*Math.PI*2,p=900+Math.random()*600,m=Math.sqrt(1-d*d);r.set([p*m*Math.cos(f),p*d,p*m*Math.sin(f)],u*3),h.setHSL(0.55+Math.random()*0.12,0.35,0.65+Math.random()*0.35),o.set([h.r,h.g,h.b],u*3)}return s.setAttribute("position",new Ze(r,3)),s.setAttribute("color",new Ze(o,3)),new Rr(s,new vs({size:1.6,sizeAttenuation:!1,vertexColors:!0,transparent:!0,opacity:0.85,depthWrite:!1,depthTest:!1}))}export{zv as createScene};
