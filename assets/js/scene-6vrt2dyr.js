import{o,t,n,i,s,c}from"./main-h7ms165y.js";var $l="187",kn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},fn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Kl=0,va=1,jl=2;var ls=1,Ql=2,ki=3,Hn=0,He=1,tn=2,ai=0,cs=1,Gn=2,ya=3,Sa=4,tc=5;var Hi=100,ec=101,nc=102,ic=103,sc=104,rc=200,ac=201,oc=202,lc=203,cc=204,hc=205,uc=206,dc=207,fc=208,pc=209,mc=210,gc=211,_c=212,xc=213,vc=214,yc=0,Sc=1,Mc=2,Ma=3,bc=4,Ec=5,Tc=6,wc=7,Ac=0,Rc=1,Cc=2,_n=0,ba=1,Ea=2,Ta=3,hs=4,wa=5,Aa=6,Ra=7;var us=301,Gi=302,ur=303,dr=304,Pc=1000,fr=1001,Ic=1002,Wn=1003,Lc=1004;var ds=1005;var sn=1006,pr=1007;var Vn=1008;var pn=1009,Dc=1010,Nc=1011,fs=1012,Ca=1013,Xn=1014,Ln=1015,xn=1016,Pa=1017,Ia=1018,oi=1020,Uc=35902,Fc=35899,Oc=1021,Bc=1022,Dn=1023,Wi=1026,qn=1027,zc=1028,La=1029,li=1030,Da=1031;var Na=1033,mr=33776,gr=33777,_r=33778,xr=33779,Ua=35840,Fa=35841,Oa=35842,Ba=35843,za=36196,ka=37492,Ha=37496,Ga=37488,Wa=37489,vr=37490,Va=37491,Xa=37808,qa=37809,Ya=37810,Za=37811,Ja=37812,$a=37813,Ka=37814,ja=37815,Qa=37816,to=37817,eo=37818,no=37819,io=37820,so=37821,ro=36492,ao=36494,oo=36495,lo=36283,co=36284,yr=36285,ho=36286;var uo=0,kc=1,ci="",hi="srgb",fo="srgb-linear",po="linear",ce="srgb";var Hc=512,Gc=513,Wc=514,mo=515,Vc=516,Xc=517,go=518,_o=519;var xo="300 es",vo=2000;function nu(e){for(let r=e.length-1;r>=0;--r)if(e[r]>=65535)return!0;return!1}function iu(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Oi(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function qc(){let e=Oi("canvas");return e.style.display="block",e}var gl={},Bi=null;function as(...e){let r="THREE."+e.shift();if(Bi)Bi("log",r,...e);else console.log(r,...e)}function Yc(e){let r=e[0];if(typeof r==="string"&&r.startsWith("TSL:")){let a=e[1];if(a&&a.isStackTrace)e[0]+=" "+a.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Bt(...e){e=Yc(e);let r="THREE."+e.shift();if(Bi)Bi("warn",r,...e);else{let a=e[0];if(a&&a.isStackTrace)console.warn(a.getError(r));else console.warn(r,...e)}}function zt(...e){e=Yc(e);let r="THREE."+e.shift();if(Bi)Bi("error",r,...e);else{let a=e[0];if(a&&a.isStackTrace)console.error(a.getError(r));else console.error(r,...e)}}function is(...e){let r=e.join(" ");if(r in gl)return;gl[r]=!0,Bt(...e)}function Zc(e,r,a){return new Promise(function(l,h){function u(){switch(e.clientWaitSync(r,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:h();break;case e.TIMEOUT_EXPIRED:setTimeout(u,a);break;default:l()}}setTimeout(u,a)})}var Jc={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class vn{addEventListener(e,r){if(this._listeners===void 0)this._listeners={};let a=this._listeners;if(a[e]===void 0)a[e]=[];if(a[e].indexOf(r)===-1)a[e].push(r)}hasEventListener(e,r){let a=this._listeners;if(a===void 0)return!1;return a[e]!==void 0&&a[e].indexOf(r)!==-1}removeEventListener(e,r){let a=this._listeners;if(a===void 0)return;let l=a[e];if(l!==void 0){let h=l.indexOf(r);if(h!==-1)l.splice(h,1)}}dispatchEvent(e){let r=this._listeners;if(r===void 0)return;let a=r[e.type];if(a!==void 0){e.target=this;let l=a.slice(0);for(let h=0,u=l.length;h<u;h++)l[h].call(this,e);e.target=null}}}var ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_l=1234567,ss=Math.PI/180,zi=180/Math.PI;function Yn(){let e=Math.random()*4294967295|0,r=Math.random()*4294967295|0,a=Math.random()*4294967295|0,l=Math.random()*4294967295|0;return(ze[e&255]+ze[e>>8&255]+ze[e>>16&255]+ze[e>>24&255]+"-"+ze[r&255]+ze[r>>8&255]+"-"+ze[r>>16&15|64]+ze[r>>24&255]+"-"+ze[a&63|128]+ze[a>>8&255]+"-"+ze[a>>16&255]+ze[a>>24&255]+ze[l&255]+ze[l>>8&255]+ze[l>>16&255]+ze[l>>24&255]).toLowerCase()}function Zt(e,r,a){return Math.max(r,Math.min(a,e))}function yo(e,r){return(e%r+r)%r}function su(e,r,a,l,h){return l+(e-r)*(h-l)/(a-r)}function ru(e,r,a){if(e!==r)return(a-e)/(r-e);else return 0}function rs(e,r,a){return(1-a)*e+a*r}function au(e,r,a,l){return rs(e,r,1-Math.exp(-a*l))}function ou(e,r=1){return r-Math.abs(yo(e,r*2)-r)}function lu(e,r,a){if(e<=r)return 0;if(e>=a)return 1;return e=(e-r)/(a-r),e*e*(3-2*e)}function cu(e,r,a){if(e<=r)return 0;if(e>=a)return 1;return e=(e-r)/(a-r),e*e*e*(e*(e*6-15)+10)}function hu(e,r){return e+Math.floor(Math.random()*(r-e+1))}function uu(e,r){return e+Math.random()*(r-e)}function du(e){return e*(0.5-Math.random())}function fu(e){if(e!==void 0)_l=e;let r=_l+=1831565813;return r=Math.imul(r^r>>>15,r|1),r^=r+Math.imul(r^r>>>7,r|61),((r^r>>>14)>>>0)/4294967296}function pu(e){return e*ss}function mu(e){return e*zi}function gu(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function _u(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function So(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function xu(e,r,a,l,h){let{cos:u,sin:d}=Math,f=u(a/2),p=d(a/2),m=u((r+l)/2),v=d((r+l)/2),_=u((r-l)/2),x=d((r-l)/2),M=u((l-r)/2),T=d((l-r)/2);switch(h){case"XYX":e.set(f*v,p*_,p*x,f*m);break;case"YZY":e.set(p*x,f*v,p*_,f*m);break;case"ZXZ":e.set(p*_,p*x,f*v,f*m);break;case"XZX":e.set(f*v,p*T,p*M,f*m);break;case"YXY":e.set(p*M,f*v,p*T,f*m);break;case"ZYZ":e.set(p*T,p*M,f*v,f*m);break;default:Bt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+h)}}function Sr(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mo(e,r){if(r.constructor===Float32Array)return e;let a=Sr(r);if(a===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/a,-1)}function bo(e,r){if(r.constructor===Float32Array)return e;let a=Sr(r);if(a===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*a)}var Eo={DEG2RAD:ss,RAD2DEG:zi,generateUUID:Yn,clamp:Zt,euclideanModulo:yo,mapLinear:su,inverseLerp:ru,lerp:rs,damp:au,pingpong:ou,smoothstep:lu,smootherstep:cu,randInt:hu,randFloat:uu,randFloatSpread:du,seededRandom:fu,degToRad:pu,radToDeg:mu,isPowerOfTwo:gu,ceilPowerOfTwo:_u,floorPowerOfTwo:So,setQuaternionFromProperEuler:xu,normalize:bo,denormalize:Mo};class Dt{static{this.prototype.isVector2=!0}constructor(e=0,r=0){this.x=e,this.y=r}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,r){return this.x=e,this.y=r,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,r){switch(e){case 0:this.x=r;break;case 1:this.y=r;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,r){return this.x=e.x+r.x,this.y=e.y+r.y,this}addScaledVector(e,r){return this.x+=e.x*r,this.y+=e.y*r,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,r){return this.x=e.x-r.x,this.y=e.y-r.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let r=this.x,a=this.y,l=e.elements;return this.x=l[0]*r+l[3]*a+l[6],this.y=l[1]*r+l[4]*a+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,r){return this.x=Zt(this.x,e.x,r.x),this.y=Zt(this.y,e.y,r.y),this}clampScalar(e,r){return this.x=Zt(this.x,e,r),this.y=Zt(this.y,e,r),this}clampLength(e,r){let a=this.length();return this.divideScalar(a||1).multiplyScalar(Zt(a,e,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let r=Math.sqrt(this.lengthSq()*e.lengthSq());if(r===0)return Math.PI/2;let a=this.dot(e)/r;return Math.acos(Zt(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let r=this.x-e.x,a=this.y-e.y;return r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,r){return this.x+=(e.x-this.x)*r,this.y+=(e.y-this.y)*r,this}lerpVectors(e,r,a){return this.x=e.x+(r.x-e.x)*a,this.y=e.y+(r.y-e.y)*a,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,r=0){return this.x=e[r],this.y=e[r+1],this}toArray(e=[],r=0){return e[r]=this.x,e[r+1]=this.y,e}fromBufferAttribute(e,r){return this.x=e.getX(r),this.y=e.getY(r),this}rotateAround(e,r){let a=Math.cos(r),l=Math.sin(r),h=this.x-e.x,u=this.y-e.y;return this.x=h*a-u*l+e.x,this.y=h*l+u*a+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class rn{constructor(e=0,r=0,a=0,l=1){this.isQuaternion=!0,this._x=e,this._y=r,this._z=a,this._w=l}static slerpFlat(e,r,a,l,h,u,d){let f=a[l+0],p=a[l+1],m=a[l+2],v=a[l+3],_=h[u+0],x=h[u+1],M=h[u+2],T=h[u+3];if(v!==T||f!==_||p!==x||m!==M){let A=f*_+p*x+m*M+v*T;if(A<0)_=-_,x=-x,M=-M,T=-T,A=-A;let y=1-d;if(A<0.9995){let S=Math.acos(A),P=Math.sin(S);y=Math.sin(y*S)/P,d=Math.sin(d*S)/P,f=f*y+_*d,p=p*y+x*d,m=m*y+M*d,v=v*y+T*d}else{f=f*y+_*d,p=p*y+x*d,m=m*y+M*d,v=v*y+T*d;let S=1/Math.sqrt(f*f+p*p+m*m+v*v);f*=S,p*=S,m*=S,v*=S}}e[r]=f,e[r+1]=p,e[r+2]=m,e[r+3]=v}static multiplyQuaternionsFlat(e,r,a,l,h,u){let d=a[l],f=a[l+1],p=a[l+2],m=a[l+3],v=h[u],_=h[u+1],x=h[u+2],M=h[u+3];return e[r]=d*M+m*v+f*x-p*_,e[r+1]=f*M+m*_+p*v-d*x,e[r+2]=p*M+m*x+d*_-f*v,e[r+3]=m*M-d*v-f*_-p*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,r,a,l){return this._x=e,this._y=r,this._z=a,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,r=!0){let{_x:a,_y:l,_z:h,_order:u}=e,{cos:d,sin:f}=Math,p=d(a/2),m=d(l/2),v=d(h/2),_=f(a/2),x=f(l/2),M=f(h/2);switch(u){case"XYZ":this._x=_*m*v+p*x*M,this._y=p*x*v-_*m*M,this._z=p*m*M+_*x*v,this._w=p*m*v-_*x*M;break;case"YXZ":this._x=_*m*v+p*x*M,this._y=p*x*v-_*m*M,this._z=p*m*M-_*x*v,this._w=p*m*v+_*x*M;break;case"ZXY":this._x=_*m*v-p*x*M,this._y=p*x*v+_*m*M,this._z=p*m*M+_*x*v,this._w=p*m*v-_*x*M;break;case"ZYX":this._x=_*m*v-p*x*M,this._y=p*x*v+_*m*M,this._z=p*m*M-_*x*v,this._w=p*m*v+_*x*M;break;case"YZX":this._x=_*m*v+p*x*M,this._y=p*x*v+_*m*M,this._z=p*m*M-_*x*v,this._w=p*m*v-_*x*M;break;case"XZY":this._x=_*m*v-p*x*M,this._y=p*x*v-_*m*M,this._z=p*m*M+_*x*v,this._w=p*m*v+_*x*M;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+u)}if(r===!0)this._onChangeCallback();return this}setFromAxisAngle(e,r){let a=r/2,l=Math.sin(a);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(e){let r=e.elements,a=r[0],l=r[4],h=r[8],u=r[1],d=r[5],f=r[9],p=r[2],m=r[6],v=r[10],_=a+d+v;if(_>0){let x=0.5/Math.sqrt(_+1);this._w=0.25/x,this._x=(m-f)*x,this._y=(h-p)*x,this._z=(u-l)*x}else if(a>d&&a>v){let x=2*Math.sqrt(1+a-d-v);this._w=(m-f)/x,this._x=0.25*x,this._y=(l+u)/x,this._z=(h+p)/x}else if(d>v){let x=2*Math.sqrt(1+d-a-v);this._w=(h-p)/x,this._x=(l+u)/x,this._y=0.25*x,this._z=(f+m)/x}else{let x=2*Math.sqrt(1+v-a-d);this._w=(u-l)/x,this._x=(h+p)/x,this._y=(f+m)/x,this._z=0.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,r){let a=e.dot(r)+1;if(a<0.00000001)if(a=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=a;else this._x=0,this._y=-e.z,this._z=e.y,this._w=a;else this._x=e.y*r.z-e.z*r.y,this._y=e.z*r.x-e.x*r.z,this._z=e.x*r.y-e.y*r.x,this._w=a;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Zt(this.dot(e),-1,1)))}rotateTowards(e,r){let a=this.angleTo(e);if(a===0)return this;let l=Math.min(1,r/a);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,r){let{_x:a,_y:l,_z:h,_w:u}=e,{_x:d,_y:f,_z:p,_w:m}=r;return this._x=a*m+u*d+l*p-h*f,this._y=l*m+u*f+h*d-a*p,this._z=h*m+u*p+a*f-l*d,this._w=u*m-a*d-l*f-h*p,this._onChangeCallback(),this}slerp(e,r){let{_x:a,_y:l,_z:h,_w:u}=e,d=this.dot(e);if(d<0)a=-a,l=-l,h=-h,u=-u,d=-d;let f=1-r;if(d<0.9995){let p=Math.acos(d),m=Math.sin(p);f=Math.sin(f*p)/m,r=Math.sin(r*p)/m,this._x=this._x*f+a*r,this._y=this._y*f+l*r,this._z=this._z*f+h*r,this._w=this._w*f+u*r,this._onChangeCallback()}else this._x=this._x*f+a*r,this._y=this._y*f+l*r,this._z=this._z*f+h*r,this._w=this._w*f+u*r,this.normalize();return this}slerpQuaternions(e,r,a){return this.copy(e).slerp(r,a)}random(){let e=2*Math.PI*Math.random(),r=2*Math.PI*Math.random(),a=Math.random(),l=Math.sqrt(1-a),h=Math.sqrt(a);return this.set(l*Math.sin(e),l*Math.cos(e),h*Math.sin(r),h*Math.cos(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,r=0){return this._x=e[r],this._y=e[r+1],this._z=e[r+2],this._w=e[r+3],this._onChangeCallback(),this}toArray(e=[],r=0){return e[r]=this._x,e[r+1]=this._y,e[r+2]=this._z,e[r+3]=this._w,e}fromBufferAttribute(e,r){return this._x=e.getX(r),this._y=e.getY(r),this._z=e.getZ(r),this._w=e.getW(r),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{static{this.prototype.isVector3=!0}constructor(e=0,r=0,a=0){this.x=e,this.y=r,this.z=a}set(e,r,a){if(a===void 0)a=this.z;return this.x=e,this.y=r,this.z=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,r){switch(e){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,r){return this.x=e.x+r.x,this.y=e.y+r.y,this.z=e.z+r.z,this}addScaledVector(e,r){return this.x+=e.x*r,this.y+=e.y*r,this.z+=e.z*r,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,r){return this.x=e.x-r.x,this.y=e.y-r.y,this.z=e.z-r.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,r){return this.x=e.x*r.x,this.y=e.y*r.y,this.z=e.z*r.z,this}applyEuler(e){return this.applyQuaternion(xl.setFromEuler(e))}applyAxisAngle(e,r){return this.applyQuaternion(xl.setFromAxisAngle(e,r))}applyMatrix3(e){let r=this.x,a=this.y,l=this.z,h=e.elements;return this.x=h[0]*r+h[3]*a+h[6]*l,this.y=h[1]*r+h[4]*a+h[7]*l,this.z=h[2]*r+h[5]*a+h[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let r=this.x,a=this.y,l=this.z,h=e.elements,u=1/(h[3]*r+h[7]*a+h[11]*l+h[15]);return this.x=(h[0]*r+h[4]*a+h[8]*l+h[12])*u,this.y=(h[1]*r+h[5]*a+h[9]*l+h[13])*u,this.z=(h[2]*r+h[6]*a+h[10]*l+h[14])*u,this}applyQuaternion(e){let r=this.x,a=this.y,l=this.z,{x:h,y:u,z:d,w:f}=e,p=2*(u*l-d*a),m=2*(d*r-h*l),v=2*(h*a-u*r);return this.x=r+f*p+u*v-d*m,this.y=a+f*m+d*p-h*v,this.z=l+f*v+h*m-u*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let r=this.x,a=this.y,l=this.z,h=e.elements;return this.x=h[0]*r+h[4]*a+h[8]*l,this.y=h[1]*r+h[5]*a+h[9]*l,this.z=h[2]*r+h[6]*a+h[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,r){return this.x=Zt(this.x,e.x,r.x),this.y=Zt(this.y,e.y,r.y),this.z=Zt(this.z,e.z,r.z),this}clampScalar(e,r){return this.x=Zt(this.x,e,r),this.y=Zt(this.y,e,r),this.z=Zt(this.z,e,r),this}clampLength(e,r){let a=this.length();return this.divideScalar(a||1).multiplyScalar(Zt(a,e,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,r){return this.x+=(e.x-this.x)*r,this.y+=(e.y-this.y)*r,this.z+=(e.z-this.z)*r,this}lerpVectors(e,r,a){return this.x=e.x+(r.x-e.x)*a,this.y=e.y+(r.y-e.y)*a,this.z=e.z+(r.z-e.z)*a,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,r){let{x:a,y:l,z:h}=e,{x:u,y:d,z:f}=r;return this.x=l*f-h*d,this.y=h*u-a*f,this.z=a*d-l*u,this}projectOnVector(e){let r=e.lengthSq();if(r===0)return this.set(0,0,0);let a=e.dot(this)/r;return this.copy(e).multiplyScalar(a)}projectOnPlane(e){return Jr.copy(this).projectOnVector(e),this.sub(Jr)}reflect(e){return this.sub(Jr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let r=Math.sqrt(this.lengthSq()*e.lengthSq());if(r===0)return Math.PI/2;let a=this.dot(e)/r;return Math.acos(Zt(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let r=this.x-e.x,a=this.y-e.y,l=this.z-e.z;return r*r+a*a+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,r,a){let l=Math.sin(r)*e;return this.x=l*Math.sin(a),this.y=Math.cos(r)*e,this.z=l*Math.cos(a),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,r,a){return this.x=e*Math.sin(r),this.y=a,this.z=e*Math.cos(r),this}setFromMatrixPosition(e){let r=e.elements;return this.x=r[12],this.y=r[13],this.z=r[14],this}setFromMatrixScale(e){let r=this.setFromMatrixColumn(e,0).length(),a=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=r,this.y=a,this.z=l,this}setFromMatrixColumn(e,r){return this.fromArray(e.elements,r*4)}setFromMatrix3Column(e,r){return this.fromArray(e.elements,r*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,r=0){return this.x=e[r],this.y=e[r+1],this.z=e[r+2],this}toArray(e=[],r=0){return e[r]=this.x,e[r+1]=this.y,e[r+2]=this.z,e}fromBufferAttribute(e,r){return this.x=e.getX(r),this.y=e.getY(r),this.z=e.getZ(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,r=Math.random()*2-1,a=Math.sqrt(1-r*r);return this.x=a*Math.cos(e),this.y=r,this.z=a*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Jr=new H,xl=new rn;class Wt{static{this.prototype.isMatrix3=!0}constructor(e,r,a,l,h,u,d,f,p){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,r,a,l,h,u,d,f,p)}set(e,r,a,l,h,u,d,f,p){let m=this.elements;return m[0]=e,m[1]=l,m[2]=d,m[3]=r,m[4]=h,m[5]=f,m[6]=a,m[7]=u,m[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let r=this.elements,a=e.elements;return r[0]=a[0],r[1]=a[1],r[2]=a[2],r[3]=a[3],r[4]=a[4],r[5]=a[5],r[6]=a[6],r[7]=a[7],r[8]=a[8],this}extractBasis(e,r,a){return e.setFromMatrix3Column(this,0),r.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let r=e.elements;return this.set(r[0],r[4],r[8],r[1],r[5],r[9],r[2],r[6],r[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,r){let a=e.elements,l=r.elements,h=this.elements,u=a[0],d=a[3],f=a[6],p=a[1],m=a[4],v=a[7],_=a[2],x=a[5],M=a[8],T=l[0],A=l[3],y=l[6],S=l[1],P=l[4],I=l[7],C=l[2],D=l[5],F=l[8];return h[0]=u*T+d*S+f*C,h[3]=u*A+d*P+f*D,h[6]=u*y+d*I+f*F,h[1]=p*T+m*S+v*C,h[4]=p*A+m*P+v*D,h[7]=p*y+m*I+v*F,h[2]=_*T+x*S+M*C,h[5]=_*A+x*P+M*D,h[8]=_*y+x*I+M*F,this}multiplyScalar(e){let r=this.elements;return r[0]*=e,r[3]*=e,r[6]*=e,r[1]*=e,r[4]*=e,r[7]*=e,r[2]*=e,r[5]*=e,r[8]*=e,this}determinant(){let e=this.elements,r=e[0],a=e[1],l=e[2],h=e[3],u=e[4],d=e[5],f=e[6],p=e[7],m=e[8];return r*u*m-r*d*p-a*h*m+a*d*f+l*h*p-l*u*f}invert(){let e=this.elements,r=e[0],a=e[1],l=e[2],h=e[3],u=e[4],d=e[5],f=e[6],p=e[7],m=e[8],v=m*u-d*p,_=d*f-m*h,x=p*h-u*f,M=r*v+a*_+l*x;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/M;return e[0]=v*T,e[1]=(l*p-m*a)*T,e[2]=(d*a-l*u)*T,e[3]=_*T,e[4]=(m*r-l*f)*T,e[5]=(l*h-d*r)*T,e[6]=x*T,e[7]=(a*f-p*r)*T,e[8]=(u*r-a*h)*T,this}transpose(){let e,r=this.elements;return e=r[1],r[1]=r[3],r[3]=e,e=r[2],r[2]=r[6],r[6]=e,e=r[5],r[5]=r[7],r[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let r=this.elements;return e[0]=r[0],e[1]=r[3],e[2]=r[6],e[3]=r[1],e[4]=r[4],e[5]=r[7],e[6]=r[2],e[7]=r[5],e[8]=r[8],this}setUvTransform(e,r,a,l,h,u,d){let f=Math.cos(h),p=Math.sin(h);return this.set(a*f,a*p,-a*(f*u+p*d)+u+e,-l*p,l*f,-l*(-p*u+f*d)+d+r,0,0,1),this}scale(e,r){return is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($r.makeScale(e,r)),this}rotate(e){return is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($r.makeRotation(-e)),this}translate(e,r){return is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($r.makeTranslation(e,r)),this}makeTranslation(e,r){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,r,0,0,1);return this}makeRotation(e){let r=Math.cos(e),a=Math.sin(e);return this.set(r,-a,0,a,r,0,0,0,1),this}makeScale(e,r){return this.set(e,0,0,0,r,0,0,0,1),this}equals(e){let r=this.elements,a=e.elements;for(let l=0;l<9;l++)if(r[l]!==a[l])return!1;return!0}fromArray(e,r=0){for(let a=0;a<9;a++)this.elements[a]=e[a+r];return this}toArray(e=[],r=0){let a=this.elements;return e[r]=a[0],e[r+1]=a[1],e[r+2]=a[2],e[r+3]=a[3],e[r+4]=a[4],e[r+5]=a[5],e[r+6]=a[6],e[r+7]=a[7],e[r+8]=a[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var $r=new Wt,vl=new Wt().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),yl=new Wt().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function vu(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(h,u,d){if(this.enabled===!1||u===d||!u||!d)return h;if(this.spaces[u].transfer==="srgb")h.r=Pn(h.r),h.g=Pn(h.g),h.b=Pn(h.b);if(this.spaces[u].primaries!==this.spaces[d].primaries)h.applyMatrix3(this.spaces[u].toXYZ),h.applyMatrix3(this.spaces[d].fromXYZ);if(this.spaces[d].transfer==="srgb")h.r=Fi(h.r),h.g=Fi(h.g),h.b=Fi(h.b);return h},workingToColorSpace:function(h,u){return this.convert(h,this.workingColorSpace,u)},colorSpaceToWorking:function(h,u){return this.convert(h,u,this.workingColorSpace)},getPrimaries:function(h){return this.spaces[h].primaries},getTransfer:function(h){if(h==="")return"linear";return this.spaces[h].transfer},getToneMappingMode:function(h){return this.spaces[h].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(h,u=this.workingColorSpace){return h.fromArray(this.spaces[u].luminanceCoefficients)},define:function(h){Object.assign(this.spaces,h)},_getMatrix:function(h,u,d){return h.copy(this.spaces[d].fromXYZ).multiply(this.spaces[u].toXYZ)},_getDrawingBufferColorSpace:function(h){return this.spaces[h].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(h=this.workingColorSpace){return this.spaces[h].workingColorSpaceConfig.unpackColorSpace}},r=[0.64,0.33,0.3,0.6,0.15,0.06],a=[0.2126,0.7152,0.0722],l=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:r,whitePoint:l,transfer:"linear",toXYZ:vl,fromXYZ:yl,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:r,whitePoint:l,transfer:"srgb",toXYZ:vl,fromXYZ:yl,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var jt=vu();function Pn(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Fi(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var xi;class To{static getDataURL(e,r="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let a;if(e instanceof HTMLCanvasElement)a=e;else{if(xi===void 0)xi=Oi("canvas");xi.width=e.width,xi.height=e.height;let l=xi.getContext("2d");if(e instanceof ImageData)l.putImageData(e,0,0);else l.drawImage(e,0,0,e.width,e.height);a=xi}return a.toDataURL(r)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let r=Oi("canvas");r.width=e.width,r.height=e.height;let a=r.getContext("2d");a.drawImage(e,0,0,e.width,e.height);let l=a.getImageData(0,0,e.width,e.height),h=l.data;for(let u=0;u<h.length;u++)h[u]=Pn(h[u]/255)*255;return a.putImageData(l,0,0),r}else if(e.data){let r=e.data.slice(0);for(let a=0;a<r.length;a++)if(r instanceof Uint8Array||r instanceof Uint8ClampedArray)r[a]=Math.floor(Pn(r[a]/255)*255);else r[a]=Pn(r[a]);return{data:r,width:e.width,height:e.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var yu=0;class ps{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=Yn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let r=this.data;if(typeof HTMLVideoElement<"u"&&r instanceof HTMLVideoElement)e.set(r.videoWidth,r.videoHeight,0);else if(typeof VideoFrame<"u"&&r instanceof VideoFrame)e.set(r.displayWidth,r.displayHeight,0);else if(r!==null)e.set(r.width||0,r.height||0,r.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let r=e===void 0||typeof e==="string";if(!r&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let a={uuid:this.uuid,url:""},l=this.data;if(l!==null){let h;if(Array.isArray(l)){h=[];for(let u=0,d=l.length;u<d;u++)if(l[u].isDataTexture)h.push(Kr(l[u].image));else h.push(Kr(l[u]))}else h=Kr(l);a.url=h}if(!r)e.images[this.uuid]=a;return a}}function Kr(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return To.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return Bt("Texture: Unable to serialize Texture."),{}}var Su=0,jr=new H;class Ie extends vn{constructor(e=Ie.DEFAULT_IMAGE,r=Ie.DEFAULT_MAPPING,a=1001,l=1001,h=1006,u=1008,d=1023,f=1009,p=Ie.DEFAULT_ANISOTROPY,m=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=Yn(),this.name="",this.source=new ps(e),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=a,this.wrapT=l,this.magFilter=h,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jr).x}get height(){return this.source.getSize(jr).y}get depth(){return this.source.getSize(jr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,r){this.updateRanges.push({start:e,count:r})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let r in e){let a=e[r];if(a===void 0){Bt(`Texture.setValues(): parameter '${r}' has value of undefined.`);continue}let l=this[r];if(l===void 0){Bt(`Texture.setValues(): property '${r}' does not exist.`);continue}if(l&&a&&(l.isVector2&&a.isVector2))l.copy(a);else if(l&&a&&(l.isVector3&&a.isVector3))l.copy(a);else if(l&&a&&(l.isMatrix3&&a.isMatrix3))l.copy(a);else this[r]=a}}toJSON(e){let r=e===void 0||typeof e==="string";if(!r&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)a.userData=this.userData;if(!r)e.textures[this.uuid]=a;return a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Ie.DEFAULT_IMAGE=null;Ie.DEFAULT_MAPPING=300;Ie.DEFAULT_ANISOTROPY=1;class pe{static{this.prototype.isVector4=!0}constructor(e=0,r=0,a=0,l=1){this.x=e,this.y=r,this.z=a,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,r,a,l){return this.x=e,this.y=r,this.z=a,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,r){switch(e){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;case 3:this.w=r;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,r){return this.x=e.x+r.x,this.y=e.y+r.y,this.z=e.z+r.z,this.w=e.w+r.w,this}addScaledVector(e,r){return this.x+=e.x*r,this.y+=e.y*r,this.z+=e.z*r,this.w+=e.w*r,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,r){return this.x=e.x-r.x,this.y=e.y-r.y,this.z=e.z-r.z,this.w=e.w-r.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let r=this.x,a=this.y,l=this.z,h=this.w,u=e.elements;return this.x=u[0]*r+u[4]*a+u[8]*l+u[12]*h,this.y=u[1]*r+u[5]*a+u[9]*l+u[13]*h,this.z=u[2]*r+u[6]*a+u[10]*l+u[14]*h,this.w=u[3]*r+u[7]*a+u[11]*l+u[15]*h,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let r=Math.sqrt(1-e.w*e.w);if(r<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/r,this.y=e.y/r,this.z=e.z/r;return this}setAxisAngleFromRotationMatrix(e){let r,a,l,h,u=0.01,d=0.1,f=e.elements,p=f[0],m=f[4],v=f[8],_=f[1],x=f[5],M=f[9],T=f[2],A=f[6],y=f[10];if(Math.abs(m-_)<0.01&&Math.abs(v-T)<0.01&&Math.abs(M-A)<0.01){if(Math.abs(m+_)<0.1&&Math.abs(v+T)<0.1&&Math.abs(M+A)<0.1&&Math.abs(p+x+y-3)<0.1)return this.set(1,0,0,0),this;r=Math.PI;let P=(p+1)/2,I=(x+1)/2,C=(y+1)/2,D=(m+_)/4,F=(v+T)/4,b=(M+A)/4;if(P>I&&P>C)if(P<0.01)a=0,l=0.707106781,h=0.707106781;else a=Math.sqrt(P),l=D/a,h=F/a;else if(I>C)if(I<0.01)a=0.707106781,l=0,h=0.707106781;else l=Math.sqrt(I),a=D/l,h=b/l;else if(C<0.01)a=0.707106781,l=0.707106781,h=0;else h=Math.sqrt(C),a=F/h,l=b/h;return this.set(a,l,h,r),this}let S=Math.sqrt((A-M)*(A-M)+(v-T)*(v-T)+(_-m)*(_-m));if(Math.abs(S)<0.001)S=1;return this.x=(A-M)/S,this.y=(v-T)/S,this.z=(_-m)/S,this.w=Math.acos((p+x+y-1)/2),this}setFromMatrixPosition(e){let r=e.elements;return this.x=r[12],this.y=r[13],this.z=r[14],this.w=r[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,r){return this.x=Zt(this.x,e.x,r.x),this.y=Zt(this.y,e.y,r.y),this.z=Zt(this.z,e.z,r.z),this.w=Zt(this.w,e.w,r.w),this}clampScalar(e,r){return this.x=Zt(this.x,e,r),this.y=Zt(this.y,e,r),this.z=Zt(this.z,e,r),this.w=Zt(this.w,e,r),this}clampLength(e,r){let a=this.length();return this.divideScalar(a||1).multiplyScalar(Zt(a,e,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,r){return this.x+=(e.x-this.x)*r,this.y+=(e.y-this.y)*r,this.z+=(e.z-this.z)*r,this.w+=(e.w-this.w)*r,this}lerpVectors(e,r,a){return this.x=e.x+(r.x-e.x)*a,this.y=e.y+(r.y-e.y)*a,this.z=e.z+(r.z-e.z)*a,this.w=e.w+(r.w-e.w)*a,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,r=0){return this.x=e[r],this.y=e[r+1],this.z=e[r+2],this.w=e[r+3],this}toArray(e=[],r=0){return e[r]=this.x,e[r+1]=this.y,e[r+2]=this.z,e[r+3]=this.w,e}fromBufferAttribute(e,r){return this.x=e.getX(r),this.y=e.getY(r),this.z=e.getZ(r),this.w=e.getW(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wo extends vn{constructor(e=1,r=1,a={}){super();a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},a),this.isRenderTarget=!0,this.width=e,this.height=r,this.depth=a.depth,this.scissor=new pe(0,0,e,r),this.scissorTest=!1,this.viewport=new pe(0,0,e,r),this.textures=[];let l=a.count;for(let h=0;h<l;h++)this.textures[h]=new Ie({width:e,height:r,depth:a.depth}),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(a),this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveColorBuffer=a.resolveColorBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this.storeMultisampledColorBuffer=a.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=a.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=a.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=a.depthTexture,this.samples=a.samples,this.multiview=a.multiview,this.useArrayDepthTexture=a.useArrayDepthTexture}_setTextureOptions(e={}){let r={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)r.mapping=e.mapping;if(e.wrapS!==void 0)r.wrapS=e.wrapS;if(e.wrapT!==void 0)r.wrapT=e.wrapT;if(e.wrapR!==void 0)r.wrapR=e.wrapR;if(e.magFilter!==void 0)r.magFilter=e.magFilter;if(e.minFilter!==void 0)r.minFilter=e.minFilter;if(e.format!==void 0)r.format=e.format;if(e.type!==void 0)r.type=e.type;if(e.anisotropy!==void 0)r.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)r.colorSpace=e.colorSpace;if(e.flipY!==void 0)r.flipY=e.flipY;if(e.generateMipmaps!==void 0)r.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)r.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)r.internalFormat=e.internalFormat;for(let a=0;a<this.textures.length;a++)this.textures[a].setValues(r)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,r,a=1){if(this.width!==e||this.height!==r||this.depth!==a){this.width=e,this.height=r,this.depth=a;for(let l=0,h=this.textures.length;l<h;l++)if(this.textures[l].image.width=e,this.textures[l].image.height=r,this.textures[l].image.depth=a,this.textures[l].isData3DTexture!==!0)this.textures[l].isArrayTexture=this.textures[l].image.depth>1;this.dispose()}this.viewport.set(0,0,e,r),this.scissor.set(0,0,e,r)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,a=e.textures.length;r<a;r++){this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;let l=Object.assign({},e.textures[r].image);this.textures[r].source=new ps(l)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let r=e.depthTexture.clone();r.renderTarget=null,this.depthTexture=r}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class an extends wo{constructor(e=1,r=1,a={}){super(e,r,a);this.isWebGLRenderTarget=!0}}class Mr extends Ie{constructor(e=null,r=1,a=1,l=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:r,height:a,depth:l},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ao extends Ie{constructor(e=null,r=1,a=1,l=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:r,height:a,depth:l},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class ae{static{this.prototype.isMatrix4=!0}constructor(e,r,a,l,h,u,d,f,p,m,v,_,x,M,T,A){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,r,a,l,h,u,d,f,p,m,v,_,x,M,T,A)}set(e,r,a,l,h,u,d,f,p,m,v,_,x,M,T,A){let y=this.elements;return y[0]=e,y[4]=r,y[8]=a,y[12]=l,y[1]=h,y[5]=u,y[9]=d,y[13]=f,y[2]=p,y[6]=m,y[10]=v,y[14]=_,y[3]=x,y[7]=M,y[11]=T,y[15]=A,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ae().fromArray(this.elements)}copy(e){let r=this.elements,a=e.elements;return r[0]=a[0],r[1]=a[1],r[2]=a[2],r[3]=a[3],r[4]=a[4],r[5]=a[5],r[6]=a[6],r[7]=a[7],r[8]=a[8],r[9]=a[9],r[10]=a[10],r[11]=a[11],r[12]=a[12],r[13]=a[13],r[14]=a[14],r[15]=a[15],this}copyPosition(e){let r=this.elements,a=e.elements;return r[12]=a[12],r[13]=a[13],r[14]=a[14],this}setFromMatrix3(e){let r=e.elements;return this.set(r[0],r[3],r[6],0,r[1],r[4],r[7],0,r[2],r[5],r[8],0,0,0,0,1),this}extractBasis(e,r,a){if(this.determinantAffine()===0)return e.set(1,0,0),r.set(0,1,0),a.set(0,0,1),this;return e.setFromMatrixColumn(this,0),r.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this}makeBasis(e,r,a){return this.set(e.x,r.x,a.x,0,e.y,r.y,a.y,0,e.z,r.z,a.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let r=this.elements,a=e.elements,l=1/vi.setFromMatrixColumn(e,0).length(),h=1/vi.setFromMatrixColumn(e,1).length(),u=1/vi.setFromMatrixColumn(e,2).length();return r[0]=a[0]*l,r[1]=a[1]*l,r[2]=a[2]*l,r[3]=0,r[4]=a[4]*h,r[5]=a[5]*h,r[6]=a[6]*h,r[7]=0,r[8]=a[8]*u,r[9]=a[9]*u,r[10]=a[10]*u,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromEuler(e){let r=this.elements,{x:a,y:l,z:h}=e,u=Math.cos(a),d=Math.sin(a),f=Math.cos(l),p=Math.sin(l),m=Math.cos(h),v=Math.sin(h);if(e.order==="XYZ"){let _=u*m,x=u*v,M=d*m,T=d*v;r[0]=f*m,r[4]=-f*v,r[8]=p,r[1]=x+M*p,r[5]=_-T*p,r[9]=-d*f,r[2]=T-_*p,r[6]=M+x*p,r[10]=u*f}else if(e.order==="YXZ"){let _=f*m,x=f*v,M=p*m,T=p*v;r[0]=_+T*d,r[4]=M*d-x,r[8]=u*p,r[1]=u*v,r[5]=u*m,r[9]=-d,r[2]=x*d-M,r[6]=T+_*d,r[10]=u*f}else if(e.order==="ZXY"){let _=f*m,x=f*v,M=p*m,T=p*v;r[0]=_-T*d,r[4]=-u*v,r[8]=M+x*d,r[1]=x+M*d,r[5]=u*m,r[9]=T-_*d,r[2]=-u*p,r[6]=d,r[10]=u*f}else if(e.order==="ZYX"){let _=u*m,x=u*v,M=d*m,T=d*v;r[0]=f*m,r[4]=M*p-x,r[8]=_*p+T,r[1]=f*v,r[5]=T*p+_,r[9]=x*p-M,r[2]=-p,r[6]=d*f,r[10]=u*f}else if(e.order==="YZX"){let _=u*f,x=u*p,M=d*f,T=d*p;r[0]=f*m,r[4]=T-_*v,r[8]=M*v+x,r[1]=v,r[5]=u*m,r[9]=-d*m,r[2]=-p*m,r[6]=x*v+M,r[10]=_-T*v}else if(e.order==="XZY"){let _=u*f,x=u*p,M=d*f,T=d*p;r[0]=f*m,r[4]=-v,r[8]=p*m,r[1]=_*v+T,r[5]=u*m,r[9]=x*v-M,r[2]=M*v-x,r[6]=d*m,r[10]=T*v+_}return r[3]=0,r[7]=0,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mu,e,bu)}lookAt(e,r,a){let l=this.elements;if($e.subVectors(e,r),$e.lengthSq()===0)$e.z=1;if($e.normalize(),Un.crossVectors(a,$e),Un.lengthSq()===0){if(Math.abs(a.z)===1)$e.x+=0.0001;else $e.z+=0.0001;$e.normalize(),Un.crossVectors(a,$e)}return Un.normalize(),Us.crossVectors($e,Un),l[0]=Un.x,l[4]=Us.x,l[8]=$e.x,l[1]=Un.y,l[5]=Us.y,l[9]=$e.y,l[2]=Un.z,l[6]=Us.z,l[10]=$e.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,r){let a=e.elements,l=r.elements,h=this.elements,u=a[0],d=a[4],f=a[8],p=a[12],m=a[1],v=a[5],_=a[9],x=a[13],M=a[2],T=a[6],A=a[10],y=a[14],S=a[3],P=a[7],I=a[11],C=a[15],D=l[0],F=l[4],b=l[8],w=l[12],B=l[1],Q=l[5],z=l[9],J=l[13],lt=l[2],U=l[6],it=l[10],st=l[14],V=l[3],pt=l[7],j=l[11],rt=l[15];return h[0]=u*D+d*B+f*lt+p*V,h[4]=u*F+d*Q+f*U+p*pt,h[8]=u*b+d*z+f*it+p*j,h[12]=u*w+d*J+f*st+p*rt,h[1]=m*D+v*B+_*lt+x*V,h[5]=m*F+v*Q+_*U+x*pt,h[9]=m*b+v*z+_*it+x*j,h[13]=m*w+v*J+_*st+x*rt,h[2]=M*D+T*B+A*lt+y*V,h[6]=M*F+T*Q+A*U+y*pt,h[10]=M*b+T*z+A*it+y*j,h[14]=M*w+T*J+A*st+y*rt,h[3]=S*D+P*B+I*lt+C*V,h[7]=S*F+P*Q+I*U+C*pt,h[11]=S*b+P*z+I*it+C*j,h[15]=S*w+P*J+I*st+C*rt,this}multiplyScalar(e){let r=this.elements;return r[0]*=e,r[4]*=e,r[8]*=e,r[12]*=e,r[1]*=e,r[5]*=e,r[9]*=e,r[13]*=e,r[2]*=e,r[6]*=e,r[10]*=e,r[14]*=e,r[3]*=e,r[7]*=e,r[11]*=e,r[15]*=e,this}determinant(){let e=this.elements,r=e[0],a=e[4],l=e[8],h=e[12],u=e[1],d=e[5],f=e[9],p=e[13],m=e[2],v=e[6],_=e[10],x=e[14],M=e[3],T=e[7],A=e[11],y=e[15],S=f*x-p*_,P=d*x-p*v,I=d*_-f*v,C=u*x-p*m,D=u*_-f*m,F=u*v-d*m;return r*(T*S-A*P+y*I)-a*(M*S-A*C+y*D)+l*(M*P-T*C+y*F)-h*(M*I-T*D+A*F)}determinantAffine(){let e=this.elements,r=e[0],a=e[4],l=e[8],h=e[1],u=e[5],d=e[9],f=e[2],p=e[6],m=e[10];return r*(u*m-d*p)-a*(h*m-d*f)+l*(h*p-u*f)}transpose(){let e=this.elements,r;return r=e[1],e[1]=e[4],e[4]=r,r=e[2],e[2]=e[8],e[8]=r,r=e[6],e[6]=e[9],e[9]=r,r=e[3],e[3]=e[12],e[12]=r,r=e[7],e[7]=e[13],e[13]=r,r=e[11],e[11]=e[14],e[14]=r,this}setPosition(e,r,a){let l=this.elements;if(e.isVector3)l[12]=e.x,l[13]=e.y,l[14]=e.z;else l[12]=e,l[13]=r,l[14]=a;return this}invert(){let e=this.elements,r=e[0],a=e[1],l=e[2],h=e[3],u=e[4],d=e[5],f=e[6],p=e[7],m=e[8],v=e[9],_=e[10],x=e[11],M=e[12],T=e[13],A=e[14],y=e[15],S=r*d-a*u,P=r*f-l*u,I=r*p-h*u,C=a*f-l*d,D=a*p-h*d,F=l*p-h*f,b=m*T-v*M,w=m*A-_*M,B=m*y-x*M,Q=v*A-_*T,z=v*y-x*T,J=_*y-x*A,lt=S*J-P*z+I*Q+C*B-D*w+F*b;if(lt===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/lt;return e[0]=(d*J-f*z+p*Q)*U,e[1]=(l*z-a*J-h*Q)*U,e[2]=(T*F-A*D+y*C)*U,e[3]=(_*D-v*F-x*C)*U,e[4]=(f*B-u*J-p*w)*U,e[5]=(r*J-l*B+h*w)*U,e[6]=(A*I-M*F-y*P)*U,e[7]=(m*F-_*I+x*P)*U,e[8]=(u*z-d*B+p*b)*U,e[9]=(a*B-r*z-h*b)*U,e[10]=(M*D-T*I+y*S)*U,e[11]=(v*I-m*D-x*S)*U,e[12]=(d*w-u*Q-f*b)*U,e[13]=(r*Q-a*w+l*b)*U,e[14]=(T*P-M*C-A*S)*U,e[15]=(m*C-v*P+_*S)*U,this}scale(e){let r=this.elements,{x:a,y:l,z:h}=e;return r[0]*=a,r[4]*=l,r[8]*=h,r[1]*=a,r[5]*=l,r[9]*=h,r[2]*=a,r[6]*=l,r[10]*=h,r[3]*=a,r[7]*=l,r[11]*=h,this}getMaxScaleOnAxis(){let e=this.elements,r=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],a=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(r,a,l))}makeTranslation(e,r,a){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,r,0,0,1,a,0,0,0,1);return this}makeRotationX(e){let r=Math.cos(e),a=Math.sin(e);return this.set(1,0,0,0,0,r,-a,0,0,a,r,0,0,0,0,1),this}makeRotationY(e){let r=Math.cos(e),a=Math.sin(e);return this.set(r,0,a,0,0,1,0,0,-a,0,r,0,0,0,0,1),this}makeRotationZ(e){let r=Math.cos(e),a=Math.sin(e);return this.set(r,-a,0,0,a,r,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,r){let a=Math.cos(r),l=Math.sin(r),h=1-a,{x:u,y:d,z:f}=e,p=h*u,m=h*d;return this.set(p*u+a,p*d-l*f,p*f+l*d,0,p*d+l*f,m*d+a,m*f-l*u,0,p*f-l*d,m*f+l*u,h*f*f+a,0,0,0,0,1),this}makeScale(e,r,a){return this.set(e,0,0,0,0,r,0,0,0,0,a,0,0,0,0,1),this}makeShear(e,r,a,l,h,u){return this.set(1,a,h,0,e,1,u,0,r,l,1,0,0,0,0,1),this}compose(e,r,a){let l=this.elements,{_x:h,_y:u,_z:d,_w:f}=r,p=h+h,m=u+u,v=d+d,_=h*p,x=h*m,M=h*v,T=u*m,A=u*v,y=d*v,S=f*p,P=f*m,I=f*v,{x:C,y:D,z:F}=a;return l[0]=(1-(T+y))*C,l[1]=(x+I)*C,l[2]=(M-P)*C,l[3]=0,l[4]=(x-I)*D,l[5]=(1-(_+y))*D,l[6]=(A+S)*D,l[7]=0,l[8]=(M+P)*F,l[9]=(A-S)*F,l[10]=(1-(_+T))*F,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,r,a){let l=this.elements;e.x=l[12],e.y=l[13],e.z=l[14];let h=this.determinantAffine();if(h===0)return a.set(1,1,1),r.identity(),this;let u=vi.set(l[0],l[1],l[2]).length(),d=vi.set(l[4],l[5],l[6]).length(),f=vi.set(l[8],l[9],l[10]).length();if(h<0)u=-u;hn.copy(this);let p=1/u,m=1/d,v=1/f;return hn.elements[0]*=p,hn.elements[1]*=p,hn.elements[2]*=p,hn.elements[4]*=m,hn.elements[5]*=m,hn.elements[6]*=m,hn.elements[8]*=v,hn.elements[9]*=v,hn.elements[10]*=v,r.setFromRotationMatrix(hn),a.x=u,a.y=d,a.z=f,this}makePerspective(e,r,a,l,h,u,d=2000,f=!1){let p=this.elements,m=2*h/(r-e),v=2*h/(a-l),_=(r+e)/(r-e),x=(a+l)/(a-l),M,T;if(f)M=h/(u-h),T=u*h/(u-h);else if(d===2000)M=-(u+h)/(u-h),T=-2*u*h/(u-h);else if(d===2001)M=-u/(u-h),T=-u*h/(u-h);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=m,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=v,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=T,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,r,a,l,h,u,d=2000,f=!1){let p=this.elements,m=2/(r-e),v=2/(a-l),_=-(r+e)/(r-e),x=-(a+l)/(a-l),M,T;if(f)M=1/(u-h),T=u/(u-h);else if(d===2000)M=-2/(u-h),T=-(u+h)/(u-h);else if(d===2001)M=-1/(u-h),T=-h/(u-h);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=m,p[4]=0,p[8]=0,p[12]=_,p[1]=0,p[5]=v,p[9]=0,p[13]=x,p[2]=0,p[6]=0,p[10]=M,p[14]=T,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){let r=this.elements,a=e.elements;for(let l=0;l<16;l++)if(r[l]!==a[l])return!1;return!0}fromArray(e,r=0){for(let a=0;a<16;a++)this.elements[a]=e[a+r];return this}toArray(e=[],r=0){let a=this.elements;return e[r]=a[0],e[r+1]=a[1],e[r+2]=a[2],e[r+3]=a[3],e[r+4]=a[4],e[r+5]=a[5],e[r+6]=a[6],e[r+7]=a[7],e[r+8]=a[8],e[r+9]=a[9],e[r+10]=a[10],e[r+11]=a[11],e[r+12]=a[12],e[r+13]=a[13],e[r+14]=a[14],e[r+15]=a[15],e}}var vi=new H,hn=new ae,Mu=new H(0,0,0),bu=new H(1,1,1),Un=new H,Us=new H,$e=new H,Sl=new ae,Ml=new rn;class In{constructor(e=0,r=0,a=0,l=In.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=r,this._z=a,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,r,a,l=this._order){return this._x=e,this._y=r,this._z=a,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,r=this._order,a=!0){let l=e.elements,h=l[0],u=l[4],d=l[8],f=l[1],p=l[5],m=l[9],v=l[2],_=l[6],x=l[10];switch(r){case"XYZ":if(this._y=Math.asin(Zt(d,-1,1)),Math.abs(d)<0.9999999)this._x=Math.atan2(-m,x),this._z=Math.atan2(-u,h);else this._x=Math.atan2(_,p),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Zt(m,-1,1)),Math.abs(m)<0.9999999)this._y=Math.atan2(d,x),this._z=Math.atan2(f,p);else this._y=Math.atan2(-v,h),this._z=0;break;case"ZXY":if(this._x=Math.asin(Zt(_,-1,1)),Math.abs(_)<0.9999999)this._y=Math.atan2(-v,x),this._z=Math.atan2(-u,p);else this._y=0,this._z=Math.atan2(f,h);break;case"ZYX":if(this._y=Math.asin(-Zt(v,-1,1)),Math.abs(v)<0.9999999)this._x=Math.atan2(_,x),this._z=Math.atan2(f,h);else this._x=0,this._z=Math.atan2(-u,p);break;case"YZX":if(this._z=Math.asin(Zt(f,-1,1)),Math.abs(f)<0.9999999)this._x=Math.atan2(-m,p),this._y=Math.atan2(-v,h);else this._x=0,this._y=Math.atan2(d,x);break;case"XZY":if(this._z=Math.asin(-Zt(u,-1,1)),Math.abs(u)<0.9999999)this._x=Math.atan2(_,p),this._y=Math.atan2(d,h);else this._x=Math.atan2(-m,x),this._y=0;break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+r)}if(this._order=r,a===!0)this._onChangeCallback();return this}setFromQuaternion(e,r,a){return Sl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sl,r,a)}setFromVector3(e,r=this._order){return this.set(e.x,e.y,e.z,r)}reorder(e){return Ml.setFromEuler(this),this.setFromQuaternion(Ml,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],r=0){return e[r]=this._x,e[r+1]=this._y,e[r+2]=this._z,e[r+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}In.DEFAULT_ORDER="XYZ";class ms{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Eu=0,bl=new H,yi=new rn,Tn=new ae,Fs=new H,Ji=new H,Tu=new H,wu=new rn,El=new H(1,0,0),Tl=new H(0,1,0),wl=new H(0,0,1),Al={type:"added"},Au={type:"removed"},Si={type:"childadded",child:null},Qr={type:"childremoved",child:null};class Le extends vn{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=Yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Le.DEFAULT_UP.clone();let e=new H,r=new In,a=new rn,l=new H(1,1,1);function h(){a.setFromEuler(r,!1)}function u(){r.setFromQuaternion(a,void 0,!1)}r._onChange(h),a._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:r},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new ae},normalMatrix:{value:new Wt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=Le.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ms,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,r){this.quaternion.setFromAxisAngle(e,r)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,r){return yi.setFromAxisAngle(e,r),this.quaternion.multiply(yi),this}rotateOnWorldAxis(e,r){return yi.setFromAxisAngle(e,r),this.quaternion.premultiply(yi),this}rotateX(e){return this.rotateOnAxis(El,e)}rotateY(e){return this.rotateOnAxis(Tl,e)}rotateZ(e){return this.rotateOnAxis(wl,e)}translateOnAxis(e,r){return bl.copy(e).applyQuaternion(this.quaternion),this.position.add(bl.multiplyScalar(r)),this}translateX(e){return this.translateOnAxis(El,e)}translateY(e){return this.translateOnAxis(Tl,e)}translateZ(e){return this.translateOnAxis(wl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(e,r,a){if(e.isVector3)Fs.copy(e);else Fs.set(e,r,a);let l=this.parent;if(this.updateWorldMatrix(!0,!1),Ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Tn.lookAt(Ji,Fs,this.up);else Tn.lookAt(Fs,Ji,this.up);if(this.quaternion.setFromRotationMatrix(Tn),l)Tn.extractRotation(l.matrixWorld),yi.setFromRotationMatrix(Tn),this.quaternion.premultiply(yi.invert())}add(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.add(arguments[r]);return this}if(e===this)return zt("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Al),Si.child=e,this.dispatchEvent(Si),Si.child=null;else zt("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}let r=this.children.indexOf(e);if(r!==-1)e.parent=null,this.children.splice(r,1),e.dispatchEvent(Au),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Tn.multiply(e.parent.matrixWorld);return e.applyMatrix4(Tn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Al),Si.child=e,this.dispatchEvent(Si),Si.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,r){if(this[e]===r)return this;for(let a=0,l=this.children.length;a<l;a++){let u=this.children[a].getObjectByProperty(e,r);if(u!==void 0)return u}return}getObjectsByProperty(e,r,a=[]){if(this[e]===r)a.push(this);let l=this.children;for(let h=0,u=l.length;h<u;h++)l[h].getObjectsByProperty(e,r,a);return a}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ji,e,Tu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ji,wu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let r=this.matrixWorld.elements;return e.set(r[8],r[9],r[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].traverseVisible(e)}traverseAncestors(e){let r=this.parent;if(r!==null)e(r),r.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:r,y:a,z:l}=e,h=this.matrix.elements;h[12]+=r-h[0]*r-h[4]*a-h[8]*l,h[13]+=a-h[1]*r-h[5]*a-h[9]*l,h[14]+=l-h[2]*r-h[6]*a-h[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateMatrixWorld(e)}updateWorldMatrix(e,r,a=!1){let l=this.parent;if(e===!0&&l!==null)l.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||a){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,a=!0}if(r===!0){let h=this.children;for(let u=0,d=h.length;u<d;u++)h[u].updateWorldMatrix(!1,!0,a)}}toJSON(e){let r=e===void 0||typeof e==="string",a={};if(r)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let l={};if(l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)l.userData=this.userData;if(l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null)l.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)l.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)l.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map((d)=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map((d)=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)l.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)l.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)l.boundingBox=this.boundingBox.toJSON()}function h(d,f){if(d[f.uuid]===void 0)d[f.uuid]=f.toJSON(e);return f.uuid}if(this.isScene){if(this.background){if(this.background.isColor)l.background=this.background.toJSON();else if(this.background.isTexture)l.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)l.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){l.geometry=h(e.geometries,this.geometry);let d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){let f=d.shapes;if(Array.isArray(f))for(let p=0,m=f.length;p<m;p++){let v=f[p];h(e.shapes,v)}else h(e.shapes,f)}}if(this.isSkinnedMesh){if(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)h(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let d=[];for(let f=0,p=this.material.length;f<p;f++)d.push(h(e.materials,this.material[f]));l.material=d}else l.material=h(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){let f=this.animations[d];l.animations.push(h(e.animations,f))}}if(r){let d=u(e.geometries),f=u(e.materials),p=u(e.textures),m=u(e.images),v=u(e.shapes),_=u(e.skeletons),x=u(e.animations),M=u(e.nodes);if(d.length>0)a.geometries=d;if(f.length>0)a.materials=f;if(p.length>0)a.textures=p;if(m.length>0)a.images=m;if(v.length>0)a.shapes=v;if(_.length>0)a.skeletons=_;if(x.length>0)a.animations=x;if(M.length>0)a.nodes=M}return a.object=l,a;function u(d){let f=[];for(let p in d){let m=d[p];delete m.metadata,f.push(m)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,r=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),r===!0)for(let a=0;a<e.children.length;a++){let l=e.children[a];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Le.DEFAULT_UP=new H(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Qe extends Le{constructor(){super();this.isGroup=!0,this.type="Group"}}var Ru={type:"move"};class gs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let r=this._hand;if(r)for(let a of e.hand.values())this._getHandJoint(r,a)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,r,a){let l=null,h=null,u=null,d=this._targetRay,f=this._grip,p=this._hand;if(e&&r.session.visibilityState!=="visible-blurred"){if(p&&e.hand){u=!0;for(let T of e.hand.values()){let A=r.getJointPose(T,a),y=this._getHandJoint(p,T);if(A!==null)y.matrix.fromArray(A.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=A.radius;y.visible=A!==null}let m=p.joints["index-finger-tip"],v=p.joints["thumb-tip"],_=m.position.distanceTo(v.position),x=0.02,M=0.005;if(p.inputState.pinching&&_>x+M)p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!p.inputState.pinching&&_<=x-M)p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(f!==null&&e.gripSpace){if(h=r.getPose(e.gripSpace,a),h!==null){if(f.matrix.fromArray(h.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,h.linearVelocity)f.hasLinearVelocity=!0,f.linearVelocity.copy(h.linearVelocity);else f.hasLinearVelocity=!1;if(h.angularVelocity)f.hasAngularVelocity=!0,f.angularVelocity.copy(h.angularVelocity);else f.hasAngularVelocity=!1;if(f.eventsEnabled)f.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(d!==null){if(l=r.getPose(e.targetRaySpace,a),l===null&&h!==null)l=h;if(l!==null){if(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity)d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity);else d.hasLinearVelocity=!1;if(l.angularVelocity)d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity);else d.hasAngularVelocity=!1;this.dispatchEvent(Ru)}}}if(d!==null)d.visible=l!==null;if(f!==null)f.visible=h!==null;if(p!==null)p.visible=u!==null;return this}_getHandJoint(e,r){if(e.joints[r.jointName]===void 0){let a=new Qe;a.matrixAutoUpdate=!1,a.visible=!1,e.joints[r.jointName]=a,e.add(a)}return e.joints[r.jointName]}}var $c={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Os={h:0,s:0,l:0};function ta(e,r,a){if(a<0)a+=1;if(a>1)a-=1;if(a<0.16666666666666666)return e+(r-e)*6*a;if(a<0.5)return r;if(a<0.6666666666666666)return e+(r-e)*6*(0.6666666666666666-a);return e}class Gt{constructor(e,r,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,r,a)}set(e,r,a){if(r===void 0&&a===void 0){let l=e;if(l&&l.isColor)this.copy(l);else if(typeof l==="number")this.setHex(l);else if(typeof l==="string")this.setStyle(l)}else this.setRGB(e,r,a);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,r="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,jt.colorSpaceToWorking(this,r),this}setRGB(e,r,a,l=jt.workingColorSpace){return this.r=e,this.g=r,this.b=a,jt.colorSpaceToWorking(this,l),this}setHSL(e,r,a,l=jt.workingColorSpace){if(e=yo(e,1),r=Zt(r,0,1),a=Zt(a,0,1),r===0)this.r=this.g=this.b=a;else{let h=a<=0.5?a*(1+r):a+r-a*r,u=2*a-h;this.r=ta(u,h,e+0.3333333333333333),this.g=ta(u,h,e),this.b=ta(u,h,e-0.3333333333333333)}return jt.colorSpaceToWorking(this,l),this}setStyle(e,r="srgb"){function a(h){if(h===void 0)return;if(parseFloat(h)<1)Bt("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let h,u=l[1],d=l[2];switch(u){case"rgb":case"rgba":if(h=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return a(h[4]),this.setRGB(Math.min(255,parseInt(h[1],10))/255,Math.min(255,parseInt(h[2],10))/255,Math.min(255,parseInt(h[3],10))/255,r);if(h=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return a(h[4]),this.setRGB(Math.min(100,parseFloat(h[1]))/100,Math.min(100,parseFloat(h[2]))/100,Math.min(100,parseFloat(h[3]))/100,r);break;case"hsl":case"hsla":if(h=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return a(h[4]),this.setHSL(parseFloat(h[1])/360,parseFloat(h[2])/100,parseFloat(h[3])/100,r);break;default:Bt("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){let h=l[1],u=h.length;if(u===3)return this.setRGB(parseInt(h.charAt(0),16)/15,parseInt(h.charAt(1),16)/15,parseInt(h.charAt(2),16)/15,r);else if(u===6)return this.setHex(parseInt(h,16),r);else Bt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,r);return this}setColorName(e,r="srgb"){let a=$c[e.toLowerCase()];if(a!==void 0)this.setHex(a,r);else Bt("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pn(e.r),this.g=Pn(e.g),this.b=Pn(e.b),this}copyLinearToSRGB(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return jt.workingToColorSpace(ke.copy(this),e),Math.round(Zt(ke.r*255,0,255))*65536+Math.round(Zt(ke.g*255,0,255))*256+Math.round(Zt(ke.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,r=jt.workingColorSpace){jt.workingToColorSpace(ke.copy(this),r);let{r:a,g:l,b:h}=ke,u=Math.max(a,l,h),d=Math.min(a,l,h),f,p,m=(d+u)/2;if(d===u)f=0,p=0;else{let v=u-d;switch(p=m<=0.5?v/(u+d):v/(2-u-d),u){case a:f=(l-h)/v+(l<h?6:0);break;case l:f=(h-a)/v+2;break;case h:f=(a-l)/v+4;break}f/=6}return e.h=f,e.s=p,e.l=m,e}getRGB(e,r=jt.workingColorSpace){return jt.workingToColorSpace(ke.copy(this),r),e.r=ke.r,e.g=ke.g,e.b=ke.b,e}getStyle(e="srgb"){jt.workingToColorSpace(ke.copy(this),e);let{r,g:a,b:l}=ke;if(e!=="srgb")return`color(${e} ${r.toFixed(3)} ${a.toFixed(3)} ${l.toFixed(3)})`;return`rgb(${Math.round(r*255)},${Math.round(a*255)},${Math.round(l*255)})`}offsetHSL(e,r,a){return this.getHSL(Fn),this.setHSL(Fn.h+e,Fn.s+r,Fn.l+a)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,r){return this.r=e.r+r.r,this.g=e.g+r.g,this.b=e.b+r.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,r){return this.r+=(e.r-this.r)*r,this.g+=(e.g-this.g)*r,this.b+=(e.b-this.b)*r,this}lerpColors(e,r,a){return this.r=e.r+(r.r-e.r)*a,this.g=e.g+(r.g-e.g)*a,this.b=e.b+(r.b-e.b)*a,this}lerpHSL(e,r){this.getHSL(Fn),e.getHSL(Os);let a=rs(Fn.h,Os.h,r),l=rs(Fn.s,Os.s,r),h=rs(Fn.l,Os.l,r);return this.setHSL(a,l,h),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let r=this.r,a=this.g,l=this.b,h=e.elements;return this.r=h[0]*r+h[3]*a+h[6]*l,this.g=h[1]*r+h[4]*a+h[7]*l,this.b=h[2]*r+h[5]*a+h[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,r=0){return this.r=e[r],this.g=e[r+1],this.b=e[r+2],this}toArray(e=[],r=0){return e[r]=this.r,e[r+1]=this.g,e[r+2]=this.b,e}fromBufferAttribute(e,r){return this.r=e.getX(r),this.g=e.getY(r),this.b=e.getZ(r),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var ke=new Gt;Gt.NAMES=$c;class br extends Le{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,r){return super.copy(e,r),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let r=super.toJSON(e);if(this.fog!==null)r.object.fog=this.fog.toJSON();return r.object.backgroundBlurriness=this.backgroundBlurriness,r.object.backgroundIntensity=this.backgroundIntensity,r.object.backgroundRotation=this.backgroundRotation.toArray(),r.object.environmentIntensity=this.environmentIntensity,r.object.environmentRotation=this.environmentRotation.toArray(),r}}var un=new H,wn=new H,ea=new H,An=new H,Mi=new H,bi=new H,Rl=new H,na=new H,ia=new H,sa=new H,ra=new pe,aa=new pe,oa=new pe;class je{constructor(e=new H,r=new H,a=new H){this.a=e,this.b=r,this.c=a}static getNormal(e,r,a,l){l.subVectors(a,r),un.subVectors(e,r),l.cross(un);let h=l.lengthSq();if(h>0)return l.multiplyScalar(1/Math.sqrt(h));return l.set(0,0,0)}static getBarycoord(e,r,a,l,h){un.subVectors(l,r),wn.subVectors(a,r),ea.subVectors(e,r);let u=un.dot(un),d=un.dot(wn),f=un.dot(ea),p=wn.dot(wn),m=wn.dot(ea),v=u*p-d*d;if(v===0)return h.set(0,0,0),null;let _=1/v,x=(p*f-d*m)*_,M=(u*m-d*f)*_;return h.set(1-x-M,M,x)}static containsPoint(e,r,a,l){if(this.getBarycoord(e,r,a,l,An)===null)return!1;return An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(e,r,a,l,h,u,d,f){if(this.getBarycoord(e,r,a,l,An)===null){if(f.x=0,f.y=0,"z"in f)f.z=0;if("w"in f)f.w=0;return null}return f.setScalar(0),f.addScaledVector(h,An.x),f.addScaledVector(u,An.y),f.addScaledVector(d,An.z),f}static getInterpolatedAttribute(e,r,a,l,h,u){return ra.setScalar(0),aa.setScalar(0),oa.setScalar(0),ra.fromBufferAttribute(e,r),aa.fromBufferAttribute(e,a),oa.fromBufferAttribute(e,l),u.setScalar(0),u.addScaledVector(ra,h.x),u.addScaledVector(aa,h.y),u.addScaledVector(oa,h.z),u}static isFrontFacing(e,r,a,l){return un.subVectors(a,r),wn.subVectors(e,r),un.cross(wn).dot(l)<0}set(e,r,a){return this.a.copy(e),this.b.copy(r),this.c.copy(a),this}setFromPointsAndIndices(e,r,a,l){return this.a.copy(e[r]),this.b.copy(e[a]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,r,a,l){return this.a.fromBufferAttribute(e,r),this.b.fromBufferAttribute(e,a),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),un.cross(wn).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return je.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,r){return je.getBarycoord(e,this.a,this.b,this.c,r)}getInterpolation(e,r,a,l,h){return je.getInterpolation(e,this.a,this.b,this.c,r,a,l,h)}containsPoint(e){return je.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return je.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,r){let a=this.a,l=this.b,h=this.c,u,d;Mi.subVectors(l,a),bi.subVectors(h,a),na.subVectors(e,a);let f=Mi.dot(na),p=bi.dot(na);if(f<=0&&p<=0)return r.copy(a);ia.subVectors(e,l);let m=Mi.dot(ia),v=bi.dot(ia);if(m>=0&&v<=m)return r.copy(l);let _=f*v-m*p;if(_<=0&&f>=0&&m<=0&&f-m>0)return u=f/(f-m),r.copy(a).addScaledVector(Mi,u);sa.subVectors(e,h);let x=Mi.dot(sa),M=bi.dot(sa);if(M>=0&&x<=M)return r.copy(h);let T=x*p-f*M;if(T<=0&&p>=0&&M<=0)return d=p/(p-M),r.copy(a).addScaledVector(bi,d);let A=m*M-x*v;if(A<=0&&v-m>=0&&x-M>=0)return Rl.subVectors(h,l),d=(v-m)/(v-m+(x-M)),r.copy(l).addScaledVector(Rl,d);let y=1/(A+T+_);return u=T*y,d=_*y,r.copy(a).addScaledVector(Mi,u).addScaledVector(bi,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ui{constructor(e=new H(1/0,1/0,1/0),r=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=r}set(e,r){return this.min.copy(e),this.max.copy(r),this}setFromArray(e){this.makeEmpty();for(let r=0,a=e.length;r<a;r+=3)this.expandByPoint(dn.fromArray(e,r));return this}setFromBufferAttribute(e){this.makeEmpty();for(let r=0,a=e.count;r<a;r++)this.expandByPoint(dn.fromBufferAttribute(e,r));return this}setFromPoints(e){this.makeEmpty();for(let r=0,a=e.length;r<a;r++)this.expandByPoint(e[r]);return this}setFromCenterAndSize(e,r){let a=dn.copy(r).multiplyScalar(0.5);return this.min.copy(e).sub(a),this.max.copy(e).add(a),this}setFromObject(e,r=!1){return this.makeEmpty(),this.expandByObject(e,r)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,r=!1){e.updateWorldMatrix(!1,!1);let a=e.geometry;if(a!==void 0){let h=a.getAttribute("position");if(r===!0&&h!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let u=0,d=h.count;u<d;u++){if(e.isMesh===!0)e.getVertexPosition(u,dn);else dn.fromBufferAttribute(h,u);dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Bs.copy(e.boundingBox)}else{if(a.boundingBox===null)a.computeBoundingBox();Bs.copy(a.boundingBox)}Bs.applyMatrix4(e.matrixWorld),this.union(Bs)}}let l=e.children;for(let h=0,u=l.length;h<u;h++)this.expandByObject(l[h],r);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,r){return r.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let r,a;if(e.normal.x>0)r=e.normal.x*this.min.x,a=e.normal.x*this.max.x;else r=e.normal.x*this.max.x,a=e.normal.x*this.min.x;if(e.normal.y>0)r+=e.normal.y*this.min.y,a+=e.normal.y*this.max.y;else r+=e.normal.y*this.max.y,a+=e.normal.y*this.min.y;if(e.normal.z>0)r+=e.normal.z*this.min.z,a+=e.normal.z*this.max.z;else r+=e.normal.z*this.max.z,a+=e.normal.z*this.min.z;return r<=-e.constant&&a>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($i),zs.subVectors(this.max,$i),Ei.subVectors(e.a,$i),Ti.subVectors(e.b,$i),wi.subVectors(e.c,$i),On.subVectors(Ti,Ei),Bn.subVectors(wi,Ti),ei.subVectors(Ei,wi);let r=[0,-On.z,On.y,0,-Bn.z,Bn.y,0,-ei.z,ei.y,On.z,0,-On.x,Bn.z,0,-Bn.x,ei.z,0,-ei.x,-On.y,On.x,0,-Bn.y,Bn.x,0,-ei.y,ei.x,0];if(!la(r,Ei,Ti,wi,zs))return!1;if(r=[1,0,0,0,1,0,0,0,1],!la(r,Ei,Ti,wi,zs))return!1;return ks.crossVectors(On,Bn),r=[ks.x,ks.y,ks.z],la(r,Ei,Ti,wi,zs)}clampPoint(e,r){return r.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(dn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Rn),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Rn=[new H,new H,new H,new H,new H,new H,new H,new H],dn=new H,Bs=new ui,Ei=new H,Ti=new H,wi=new H,On=new H,Bn=new H,ei=new H,$i=new H,zs=new H,ks=new H,ni=new H;function la(e,r,a,l,h){for(let u=0,d=e.length-3;u<=d;u+=3){ni.fromArray(e,u);let f=h.x*Math.abs(ni.x)+h.y*Math.abs(ni.y)+h.z*Math.abs(ni.z),p=r.dot(ni),m=a.dot(ni),v=l.dot(ni);if(Math.max(-Math.max(p,m,v),Math.min(p,m,v))>f)return!1}return!0}var Me=new H,Hs=new Dt,Cu=0;class Ze extends vn{constructor(e,r,a=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cu++}),this.name="",this.array=e,this.itemSize=r,this.count=e!==void 0?e.length/r:0,this.normalized=a,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Sr(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,r){this.updateRanges.push({start:e,count:r})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,r,a){e*=this.itemSize,a*=r.itemSize;for(let l=0,h=this.itemSize;l<h;l++)this.array[e+l]=r.array[a+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let r=0,a=this.count;r<a;r++)Hs.fromBufferAttribute(this,r),Hs.applyMatrix3(e),this.setXY(r,Hs.x,Hs.y);else if(this.itemSize===3)for(let r=0,a=this.count;r<a;r++)Me.fromBufferAttribute(this,r),Me.applyMatrix3(e),this.setXYZ(r,Me.x,Me.y,Me.z);return this}applyMatrix4(e){for(let r=0,a=this.count;r<a;r++)Me.fromBufferAttribute(this,r),Me.applyMatrix4(e),this.setXYZ(r,Me.x,Me.y,Me.z);return this}applyNormalMatrix(e){for(let r=0,a=this.count;r<a;r++)Me.fromBufferAttribute(this,r),Me.applyNormalMatrix(e),this.setXYZ(r,Me.x,Me.y,Me.z);return this}transformDirection(e){for(let r=0,a=this.count;r<a;r++)Me.fromBufferAttribute(this,r),Me.transformDirection(e),this.setXYZ(r,Me.x,Me.y,Me.z);return this}set(e,r=0){return this.array.set(e,r),this}getComponent(e,r){let a=this.array[e*this.itemSize+r];if(this.normalized)a=this._denormalize(a);return a}setComponent(e,r,a){if(this.normalized)a=this._normalize(a);return this.array[e*this.itemSize+r]=a,this}getX(e){let r=this.array[e*this.itemSize];if(this.normalized)r=this._denormalize(r);return r}setX(e,r){if(this.normalized)r=this._normalize(r);return this.array[e*this.itemSize]=r,this}getY(e){let r=this.array[e*this.itemSize+1];if(this.normalized)r=this._denormalize(r);return r}setY(e,r){if(this.normalized)r=this._normalize(r);return this.array[e*this.itemSize+1]=r,this}getZ(e){let r=this.array[e*this.itemSize+2];if(this.normalized)r=this._denormalize(r);return r}setZ(e,r){if(this.normalized)r=this._normalize(r);return this.array[e*this.itemSize+2]=r,this}getW(e){let r=this.array[e*this.itemSize+3];if(this.normalized)r=this._denormalize(r);return r}setW(e,r){if(this.normalized)r=this._normalize(r);return this.array[e*this.itemSize+3]=r,this}setXY(e,r,a){if(e*=this.itemSize,this.normalized)r=this._normalize(r),a=this._normalize(a);return this.array[e+0]=r,this.array[e+1]=a,this}setXYZ(e,r,a,l){if(e*=this.itemSize,this.normalized)r=this._normalize(r),a=this._normalize(a),l=this._normalize(l);return this.array[e+0]=r,this.array[e+1]=a,this.array[e+2]=l,this}setXYZW(e,r,a,l,h){if(e*=this.itemSize,this.normalized)r=this._normalize(r),a=this._normalize(a),l=this._normalize(l),h=this._normalize(h);return this.array[e+0]=r,this.array[e+1]=a,this.array[e+2]=l,this.array[e+3]=h,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let r=this._normalizationScale;return r!==void 0?Math.max(e/r,-1):Mo(e,this.array)}_normalize(e){let r=this._normalizationScale;return r!==void 0?Math.round(e*r):bo(e,this.array)}}class Er extends Ze{constructor(e,r,a){super(new Uint16Array(e),r,a)}}class Tr extends Ze{constructor(e,r,a){super(new Uint32Array(e),r,a)}}class xe extends Ze{constructor(e,r,a){super(new Float32Array(e),r,a)}}var Pu=new ui,Ki=new H,ca=new H;class di{constructor(e=new H,r=-1){this.isSphere=!0,this.center=e,this.radius=r}set(e,r){return this.center.copy(e),this.radius=r,this}setFromPoints(e,r){let a=this.center;if(r!==void 0)a.copy(r);else Pu.setFromPoints(e).getCenter(a);let l=0;for(let h=0,u=e.length;h<u;h++)l=Math.max(l,a.distanceToSquared(e[h]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let r=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=r*r}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,r){let a=this.center.distanceToSquared(e);if(r.copy(e),a>this.radius*this.radius)r.sub(this.center).normalize(),r.multiplyScalar(this.radius).add(this.center);return r}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ki.subVectors(e,this.center);let r=Ki.lengthSq();if(r>this.radius*this.radius){let a=Math.sqrt(r),l=(a-this.radius)*0.5;this.center.addScaledVector(Ki,l/a),this.radius+=l}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else ca.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ki.copy(e.center).add(ca)),this.expandByPoint(Ki.copy(e.center).sub(ca));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Iu=0,en=new ae,ha=new Le,Ai=new H,Ke=new ui,ji=new ui,Pe=new H;class De extends vn{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=Yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((nu(e))?Tr:Er)(e,1);else this.index=e;return this}setIndirect(e,r=0){return this.indirect=e,this.indirectOffset=r,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,r){return this.attributes[e]=r,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,r,a=0){this.groups.push({start:e,count:r,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(e,r){this.drawRange.start=e,this.drawRange.count=r}applyMatrix4(e){let r=this.attributes.position;if(r!==void 0)r.applyMatrix4(e),r.needsUpdate=!0;let a=this.attributes.normal;if(a!==void 0){let h=new Wt().getNormalMatrix(e);a.applyNormalMatrix(h),a.needsUpdate=!0}let l=this.attributes.tangent;if(l!==void 0)l.transformDirection(e),l.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return en.makeRotationFromQuaternion(e),this.applyMatrix4(en),this}rotateX(e){return en.makeRotationX(e),this.applyMatrix4(en),this}rotateY(e){return en.makeRotationY(e),this.applyMatrix4(en),this}rotateZ(e){return en.makeRotationZ(e),this.applyMatrix4(en),this}translate(e,r,a){return en.makeTranslation(e,r,a),this.applyMatrix4(en),this}scale(e,r,a){return en.makeScale(e,r,a),this.applyMatrix4(en),this}lookAt(e){return ha.lookAt(e),ha.updateMatrix(),this.applyMatrix4(ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ai).negate(),this.translate(Ai.x,Ai.y,Ai.z),this}setFromPoints(e){let r=this.getAttribute("position");if(r===void 0){let a=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];a.push(u.x,u.y,u.z||0)}this.setAttribute("position",new xe(a,3))}else{let a=Math.min(e.length,r.count);for(let l=0;l<a;l++){let h=e[l];r.setXYZ(l,h.x,h.y,h.z||0)}if(e.length>r.count)Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");r.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new ui;let e=this.attributes.position,r=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),r)for(let a=0,l=r.length;a<l;a++){let h=r[a];if(Ke.setFromBufferAttribute(h),this.morphTargetsRelative)Pe.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Pe);else this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new di;let e=this.attributes.position,r=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let a=this.boundingSphere.center;if(Ke.setFromBufferAttribute(e),r)for(let h=0,u=r.length;h<u;h++){let d=r[h];if(ji.setFromBufferAttribute(d),this.morphTargetsRelative)Pe.addVectors(Ke.min,ji.min),Ke.expandByPoint(Pe),Pe.addVectors(Ke.max,ji.max),Ke.expandByPoint(Pe);else Ke.expandByPoint(ji.min),Ke.expandByPoint(ji.max)}Ke.getCenter(a);let l=0;for(let h=0,u=e.count;h<u;h++)Pe.fromBufferAttribute(e,h),l=Math.max(l,a.distanceToSquared(Pe));if(r)for(let h=0,u=r.length;h<u;h++){let d=r[h],f=this.morphTargetsRelative;for(let p=0,m=d.count;p<m;p++){if(Pe.fromBufferAttribute(d,p),f)Ai.fromBufferAttribute(e,p),Pe.add(Ai);l=Math.max(l,a.distanceToSquared(Pe))}}if(this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius))zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,r=this.attributes;if(e===null||r.position===void 0||r.normal===void 0||r.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:a,normal:l,uv:h}=r,u=this.getAttribute("tangent");if(u===void 0||u.count!==a.count)u=new Ze(new Float32Array(4*a.count),4),this.setAttribute("tangent",u);let d=[],f=[],p=new Uint8Array(a.count);for(let w=0;w<a.count;w++)d[w]=new H,f[w]=new H;let m=new H,v=new H,_=new H,x=new Dt,M=new Dt,T=new Dt,A=new H,y=new H;function S(w,B,Q){p[w]=p[B]=p[Q]=1,m.fromBufferAttribute(a,w),v.fromBufferAttribute(a,B),_.fromBufferAttribute(a,Q),x.fromBufferAttribute(h,w),M.fromBufferAttribute(h,B),T.fromBufferAttribute(h,Q),v.sub(m),_.sub(m),M.sub(x),T.sub(x);let z=1/(M.x*T.y-T.x*M.y);if(!isFinite(z))return;A.copy(v).multiplyScalar(T.y).addScaledVector(_,-M.y).multiplyScalar(z),y.copy(_).multiplyScalar(M.x).addScaledVector(v,-T.x).multiplyScalar(z),d[w].add(A),d[B].add(A),d[Q].add(A),f[w].add(y),f[B].add(y),f[Q].add(y)}let P=this.groups;if(P.length===0)P=[{start:0,count:e.count}];for(let w=0,B=P.length;w<B;++w){let Q=P[w],{start:z,count:J}=Q;for(let lt=z,U=z+J;lt<U;lt+=3)S(e.getX(lt+0),e.getX(lt+1),e.getX(lt+2))}let I=new H,C=new H,D=new H,F=new H;function b(w){D.fromBufferAttribute(l,w),F.copy(D);let B=d[w];I.copy(B),I.sub(D.multiplyScalar(D.dot(B))).normalize(),C.crossVectors(F,B);let z=C.dot(f[w])<0?-1:1;u.setXYZW(w,I.x,I.y,I.z,z)}for(let w=0,B=a.count;w<B;++w)if(p[w])b(w);this._transformed=!0}computeVertexNormals(){let e=this.index,r=this.getAttribute("position");if(r!==void 0){let a=this.getAttribute("normal");if(a===void 0||a.count!==r.count)a=new Ze(new Float32Array(r.count*3),3),this.setAttribute("normal",a);else for(let _=0,x=a.count;_<x;_++)a.setXYZ(_,0,0,0);let l=new H,h=new H,u=new H,d=new H,f=new H,p=new H,m=new H,v=new H;if(e)for(let _=0,x=e.count;_<x;_+=3){let M=e.getX(_+0),T=e.getX(_+1),A=e.getX(_+2);l.fromBufferAttribute(r,M),h.fromBufferAttribute(r,T),u.fromBufferAttribute(r,A),m.subVectors(u,h),v.subVectors(l,h),m.cross(v),d.fromBufferAttribute(a,M),f.fromBufferAttribute(a,T),p.fromBufferAttribute(a,A),d.add(m),f.add(m),p.add(m),a.setXYZ(M,d.x,d.y,d.z),a.setXYZ(T,f.x,f.y,f.z),a.setXYZ(A,p.x,p.y,p.z)}else for(let _=0,x=r.count;_<x;_+=3)l.fromBufferAttribute(r,_+0),h.fromBufferAttribute(r,_+1),u.fromBufferAttribute(r,_+2),m.subVectors(u,h),v.subVectors(l,h),m.cross(v),a.setXYZ(_+0,m.x,m.y,m.z),a.setXYZ(_+1,m.x,m.y,m.z),a.setXYZ(_+2,m.x,m.y,m.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let r=0,a=e.count;r<a;r++)Pe.fromBufferAttribute(e,r),Pe.normalize(),e.setXYZ(r,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function e(d,f){let{array:p,itemSize:m,normalized:v}=d,_=new p.constructor(f.length*m),x=0,M=0;for(let T=0,A=f.length;T<A;T++){if(d.isInterleavedBufferAttribute)x=f[T]*d.data.stride+d.offset;else x=f[T]*m;for(let y=0;y<m;y++)_[M++]=p[x++]}return new Ze(_,m,v)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let r=new De,a=this.index.array,l=this.attributes;for(let d in l){let f=l[d],p=e(f,a);r.setAttribute(d,p)}let h=this.morphAttributes;for(let d in h){let f=[],p=h[d];for(let m=0,v=p.length;m<v;m++){let _=p[m],x=e(_,a);f.push(x)}r.morphAttributes[d]=f}r.morphTargetsRelative=this.morphTargetsRelative;let u=this.groups;for(let d=0,f=u.length;d<f;d++){let p=u[d];r.addGroup(p.start,p.count,p.materialIndex)}return r}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let f=this.parameters;for(let p in f)if(f[p]!==void 0)e[p]=f[p];return e}e.data={attributes:{}};let r=this.index;if(r!==null)e.data.index={type:r.array.constructor.name,array:Array.prototype.slice.call(r.array)};let a=this.attributes;for(let f in a){let p=a[f];e.data.attributes[f]=p.toJSON(e.data)}let l={},h=!1;for(let f in this.morphAttributes){let p=this.morphAttributes[f],m=[];for(let v=0,_=p.length;v<_;v++){let x=p[v];m.push(x.toJSON(e.data))}if(m.length>0)l[f]=m,h=!0}if(h)e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative;let u=this.groups;if(u.length>0)e.data.groups=JSON.parse(JSON.stringify(u));let d=this.boundingSphere;if(d!==null)e.data.boundingSphere=d.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let r={};this.name=e.name;let a=e.index;if(a!==null)this.setIndex(a.clone());let l=e.attributes;for(let p in l){let m=l[p];this.setAttribute(p,m.clone(r))}let h=e.morphAttributes;for(let p in h){let m=[],v=h[p];for(let _=0,x=v.length;_<x;_++)m.push(v[_].clone(r));this.morphAttributes[p]=m}this.morphTargetsRelative=e.morphTargetsRelative;let u=e.groups;for(let p=0,m=u.length;p<m;p++){let v=u[p];this.addGroup(v.start,v.count,v.materialIndex)}let d=e.boundingBox;if(d!==null)this.boundingBox=d.clone();let f=e.boundingSphere;if(f!==null)this.boundingSphere=f.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ro{constructor(e,r){this.isInterleavedBuffer=!0,this.array=e,this.stride=r,this.count=e!==void 0?e.length/r:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Yn()}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,r){this.updateRanges.push({start:e,count:r})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,r,a){e*=this.stride,a*=r.stride;for(let l=0,h=this.stride;l<h;l++)this.array[e+l]=r.array[a+l];return this}set(e,r=0){return this.array.set(e,r),this}clone(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};let r=Cl(this.array);if(e.arrayBuffers[r]===void 0)e.arrayBuffers[r]=this.array.slice(0).buffer;let a=new this.array.constructor(e.arrayBuffers[r]),l=new this.constructor(a,this.stride);return l.setUsage(this.usage),l}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};let r=Cl(this.array);if(e.arrayBuffers[r]===void 0)e.arrayBuffers[r]=Array.from(new Uint32Array(this.array.slice(0).buffer));let a={uuid:this.uuid,buffer:r,type:this.array.constructor.name,stride:this.stride};return a.usage=this.usage,a}}function Cl(e){if(e.buffer._uuid===void 0)e.buffer._uuid=Yn();if(e.byteOffset===0&&e.byteLength===e.buffer.byteLength)return e.buffer._uuid;return e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}var qe=new H;class os{constructor(e,r,a,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=r,this.offset=a,this.normalized=l,this._normalizationScale=e!==void 0?Sr(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let r=0,a=this.data.count;r<a;r++)qe.fromBufferAttribute(this,r),qe.applyMatrix4(e),this.setXYZ(r,qe.x,qe.y,qe.z);return this}applyNormalMatrix(e){for(let r=0,a=this.count;r<a;r++)qe.fromBufferAttribute(this,r),qe.applyNormalMatrix(e),this.setXYZ(r,qe.x,qe.y,qe.z);return this}transformDirection(e){for(let r=0,a=this.count;r<a;r++)qe.fromBufferAttribute(this,r),qe.transformDirection(e),this.setXYZ(r,qe.x,qe.y,qe.z);return this}getComponent(e,r){let a=this.array[e*this.data.stride+this.offset+r];if(this.normalized)a=this._denormalize(a);return a}setComponent(e,r,a){if(this.normalized)a=this._normalize(a);return this.data.array[e*this.data.stride+this.offset+r]=a,this}setX(e,r){if(this.normalized)r=this._normalize(r);return this.data.array[e*this.data.stride+this.offset]=r,this}setY(e,r){if(this.normalized)r=this._normalize(r);return this.data.array[e*this.data.stride+this.offset+1]=r,this}setZ(e,r){if(this.normalized)r=this._normalize(r);return this.data.array[e*this.data.stride+this.offset+2]=r,this}setW(e,r){if(this.normalized)r=this._normalize(r);return this.data.array[e*this.data.stride+this.offset+3]=r,this}getX(e){let r=this.data.array[e*this.data.stride+this.offset];if(this.normalized)r=this._denormalize(r);return r}getY(e){let r=this.data.array[e*this.data.stride+this.offset+1];if(this.normalized)r=this._denormalize(r);return r}getZ(e){let r=this.data.array[e*this.data.stride+this.offset+2];if(this.normalized)r=this._denormalize(r);return r}getW(e){let r=this.data.array[e*this.data.stride+this.offset+3];if(this.normalized)r=this._denormalize(r);return r}setXY(e,r,a){if(e=e*this.data.stride+this.offset,this.normalized)r=this._normalize(r),a=this._normalize(a);return this.data.array[e+0]=r,this.data.array[e+1]=a,this}setXYZ(e,r,a,l){if(e=e*this.data.stride+this.offset,this.normalized)r=this._normalize(r),a=this._normalize(a),l=this._normalize(l);return this.data.array[e+0]=r,this.data.array[e+1]=a,this.data.array[e+2]=l,this}setXYZW(e,r,a,l,h){if(e=e*this.data.stride+this.offset,this.normalized)r=this._normalize(r),a=this._normalize(a),l=this._normalize(l),h=this._normalize(h);return this.data.array[e+0]=r,this.data.array[e+1]=a,this.data.array[e+2]=l,this.data.array[e+3]=h,this}clone(e){if(e===void 0){as("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let r=[];for(let a=0;a<this.count;a++){let l=a*this.data.stride+this.offset;for(let h=0;h<this.itemSize;h++)r.push(this.data.array[l+h])}return new Ze(new this.array.constructor(r),this.itemSize,this.normalized)}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.clone(e);return new os(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(e){if(e===void 0){as("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let r=[];for(let a=0;a<this.count;a++){let l=a*this.data.stride+this.offset;for(let h=0;h<this.itemSize;h++)r.push(this.data.array[l+h])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:r,normalized:this.normalized}}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(e){let r=this._normalizationScale;return r!==void 0?Math.max(e/r,-1):Mo(e,this.data.array)}_normalize(e){let r=this._normalizationScale;return r!==void 0?Math.round(e*r):bo(e,this.data.array)}}var ua=new H,Lu=new H,Du=new Wt;class nn{constructor(e=new H(1,0,0),r=0){this.isPlane=!0,this.normal=e,this.constant=r}set(e,r){return this.normal.copy(e),this.constant=r,this}setComponents(e,r,a,l){return this.normal.set(e,r,a),this.constant=l,this}setFromNormalAndCoplanarPoint(e,r){return this.normal.copy(e),this.constant=-r.dot(this.normal),this}setFromCoplanarPoints(e,r,a){let l=ua.subVectors(a,r).cross(Lu.subVectors(e,r)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,r){return r.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,r,a=!0){let l=e.delta(ua),h=this.normal.dot(l);if(h===0){if(this.distanceToPoint(e.start)===0)return r.copy(e.start);return null}let u=-(e.start.dot(this.normal)+this.constant)/h;if(a===!0&&(u<0||u>1))return null;return r.copy(e.start).addScaledVector(l,u)}intersectsLine(e){let r=this.distanceToPoint(e.start),a=this.distanceToPoint(e.end);return r<0&&a>0||a<0&&r>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,r){let a=r||Du.getNormalMatrix(e),l=this.coplanarPoint(ua).applyMatrix4(e),h=this.normal.applyMatrix3(a).normalize();return this.constant=-l.dot(h),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var Nu=0;class yn extends vn{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=Yn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let r in e){let a=e[r];if(a===void 0){Bt(`Material: parameter '${r}' has value of undefined.`);continue}let l=this[r];if(l===void 0){Bt(`Material: '${r}' is not a property of THREE.${this.type}.`);continue}if(l&&l.isColor)l.set(a);else if(l&&l.isVector2&&(a&&a.isVector2)||l&&l.isEuler&&(a&&a.isEuler)||l&&l.isVector3&&(a&&a.isVector3))l.copy(a);else this[r]=a}}toJSON(e){let r=e===void 0||typeof e==="string";if(r)e={textures:{},images:{}};let a={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(a.uuid=this.uuid,a.type=this.type,a.blending=this.blending,a.side=this.side,a.shadowSide=this.shadowSide,a.vertexColors=this.vertexColors,a.opacity=this.opacity,a.transparent=this.transparent,a.blendSrc=this.blendSrc,a.blendDst=this.blendDst,a.blendEquation=this.blendEquation,a.blendSrcAlpha=this.blendSrcAlpha,a.blendDstAlpha=this.blendDstAlpha,a.blendEquationAlpha=this.blendEquationAlpha,a.blendColor=this.blendColor.getHex(),a.blendAlpha=this.blendAlpha,a.depthFunc=this.depthFunc,a.depthTest=this.depthTest,a.depthWrite=this.depthWrite,a.colorWrite=this.colorWrite,a.clipIntersection=this.clipIntersection,a.clipShadows=this.clipShadows,a.stencilWriteMask=this.stencilWriteMask,a.stencilFunc=this.stencilFunc,a.stencilRef=this.stencilRef,a.stencilFuncMask=this.stencilFuncMask,a.stencilFail=this.stencilFail,a.stencilZFail=this.stencilZFail,a.stencilZPass=this.stencilZPass,a.stencilWrite=this.stencilWrite,a.polygonOffset=this.polygonOffset,a.polygonOffsetFactor=this.polygonOffsetFactor,a.polygonOffsetUnits=this.polygonOffsetUnits,a.dithering=this.dithering,a.alphaTest=this.alphaTest,a.alphaHash=this.alphaHash,a.alphaToCoverage=this.alphaToCoverage,a.premultipliedAlpha=this.premultipliedAlpha,a.forceSinglePass=this.forceSinglePass,a.allowOverride=this.allowOverride,a.visible=this.visible,a.toneMapped=this.toneMapped,a.name=this.name,this.color&&this.color.isColor)a.color=this.color.getHex();if(this.roughness!==void 0)a.roughness=this.roughness;if(this.metalness!==void 0)a.metalness=this.metalness;if(this.sheen!==void 0)a.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)a.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)a.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)a.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)a.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)a.specular=this.specular.getHex();if(this.specularIntensity!==void 0)a.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)a.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)a.shininess=this.shininess;if(this.clearcoat!==void 0)a.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)a.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)a.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)a.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)a.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)a.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)a.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)a.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)a.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)a.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)a.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)a.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)a.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)a.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)a.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)a.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)a.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)a.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)a.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)a.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)a.lightMap=this.lightMap.toJSON(e).uuid,a.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)a.aoMap=this.aoMap.toJSON(e).uuid,a.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)a.bumpMap=this.bumpMap.toJSON(e).uuid,a.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)a.normalMap=this.normalMap.toJSON(e).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)a.displacementMap=this.displacementMap.toJSON(e).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)a.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)a.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)a.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)a.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)a.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)a.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(a.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)a.combine=this.combine}if(this.envMapRotation!==void 0)a.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)a.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)a.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)a.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)a.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)a.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)a.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)a.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)a.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)a.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)a.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)a.size=this.size;if(this.sizeAttenuation!==void 0)a.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)a.clippingPlanes=this.clippingPlanes.map((h)=>h.toJSON());if(this.rotation!==void 0)a.rotation=this.rotation;if(this.depthPacking!==void 0)a.depthPacking=this.depthPacking;if(this.linewidth!==void 0)a.linewidth=this.linewidth;if(this.linecap!==void 0)a.linecap=this.linecap;if(this.linejoin!==void 0)a.linejoin=this.linejoin;if(this.dashSize!==void 0)a.dashSize=this.dashSize;if(this.gapSize!==void 0)a.gapSize=this.gapSize;if(this.scale!==void 0)a.scale=this.scale;if(this.wireframe!==void 0)a.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)a.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)a.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)a.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)a.flatShading=this.flatShading;if(this.fog!==void 0)a.fog=this.fog;if(Object.keys(this.userData).length>0)a.userData=this.userData;function l(h){let u=[];for(let d in h){let f=h[d];delete f.metadata,u.push(f)}return u}if(r){let h=l(e.textures),u=l(e.images);if(h.length>0)a.textures=h;if(u.length>0)a.images=u}return a}fromJSON(e,r){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new Gt().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((a)=>new nn().fromJSON(a));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=r[e.map]||null;if(e.matcap!==void 0)this.matcap=r[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=r[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=r[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=r[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let a=e.normalScale;if(Array.isArray(a)===!1)a=[a,a];this.normalScale=new Dt().fromArray(a)}if(e.displacementMap!==void 0)this.displacementMap=r[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=r[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=r[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=r[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=r[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=r[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=r[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=r[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=r[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=r[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=r[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=r[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=r[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=r[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Dt().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=r[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=r[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=r[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=r[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=r[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=r[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=r[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=r[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let r=e.clippingPlanes,a=null;if(r!==null){let l=r.length;a=Array(l);for(let h=0;h!==l;++h)a[h]=r[h].clone()}return this.clippingPlanes=a,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}class _s extends yn{constructor(e){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Ri,Qi=new H,Ci=new H,Pi=new H,Ii=new Dt,ts=new Dt,Kc=new ae,Gs=new H,es=new H,Ws=new H,Pl=new Dt,da=new Dt,Il=new Dt;class wr extends Le{constructor(e=new _s){super();if(this.isSprite=!0,this.type="Sprite",Ri===void 0){Ri=new De;let r=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),a=new Ro(r,5);Ri.setIndex([0,1,2,0,2,3]),Ri.setAttribute("position",new os(a,3,0,!1)),Ri.setAttribute("uv",new os(a,2,3,!1))}this.geometry=Ri,this.material=e,this.center=new Dt(0.5,0.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,r){if(e.camera===null)zt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(Ci.setFromMatrixScale(this.matrixWorld),Kc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Pi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)Ci.multiplyScalar(-Pi.z);let a=this.material.rotation,l,h;if(a!==0)h=Math.cos(a),l=Math.sin(a);let u=this.center;Vs(Gs.set(-0.5,-0.5,0),Pi,u,Ci,l,h),Vs(es.set(0.5,-0.5,0),Pi,u,Ci,l,h),Vs(Ws.set(0.5,0.5,0),Pi,u,Ci,l,h),Pl.set(0,0),da.set(1,0),Il.set(1,1);let d=e.ray.intersectTriangle(Gs,es,Ws,!1,Qi);if(d===null){if(Vs(es.set(-0.5,0.5,0),Pi,u,Ci,l,h),da.set(0,1),d=e.ray.intersectTriangle(Gs,Ws,es,!1,Qi),d===null)return}let f=e.ray.origin.distanceTo(Qi);if(f<e.near||f>e.far)return;r.push({distance:f,point:Qi.clone(),uv:je.getInterpolation(Qi,Gs,es,Ws,Pl,da,Il,new Dt),face:null,object:this})}copy(e,r){if(super.copy(e,r),e.center!==void 0)this.center.copy(e.center);return this.material=e.material,this}toJSON(e){let r=super.toJSON(e);return r.object.center=this.center.toArray(),r}}function Vs(e,r,a,l,h,u){if(Ii.subVectors(e,a).addScalar(0.5).multiply(l),h!==void 0)ts.x=u*Ii.x-h*Ii.y,ts.y=h*Ii.x+u*Ii.y;else ts.copy(Ii);e.copy(r),e.x+=ts.x,e.y+=ts.y,e.applyMatrix4(Kc)}var Cn=new H,fa=new H,Xs=new H,qs=new H;class Zn{constructor(e=new H,r=new H(0,0,-1)){this.origin=e,this.direction=r}set(e,r){return this.origin.copy(e),this.direction.copy(r),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,r){return r.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cn)),this}closestPointToPoint(e,r){r.subVectors(e,this.origin);let a=r.dot(this.direction);if(a<0)return r.copy(this.origin);return r.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let r=Cn.subVectors(e,this.origin).dot(this.direction);if(r<0)return this.origin.distanceToSquared(e);return Cn.copy(this.origin).addScaledVector(this.direction,r),Cn.distanceToSquared(e)}distanceSqToSegment(e,r,a,l){fa.copy(e).add(r).multiplyScalar(0.5),Xs.copy(r).sub(e).normalize(),qs.copy(this.origin).sub(fa);let h=e.distanceTo(r)*0.5,u=-this.direction.dot(Xs),d=qs.dot(this.direction),f=-qs.dot(Xs),p=qs.lengthSq(),m=Math.abs(1-u*u),v,_,x,M;if(m>0)if(v=u*f-d,_=u*d-f,M=h*m,v>=0)if(_>=-M)if(_<=M){let T=1/m;v*=T,_*=T,x=v*(v+u*_+2*d)+_*(u*v+_+2*f)+p}else _=h,v=Math.max(0,-(u*_+d)),x=-v*v+_*(_+2*f)+p;else _=-h,v=Math.max(0,-(u*_+d)),x=-v*v+_*(_+2*f)+p;else if(_<=-M)v=Math.max(0,-(-u*h+d)),_=v>0?-h:Math.min(Math.max(-h,-f),h),x=-v*v+_*(_+2*f)+p;else if(_<=M)v=0,_=Math.min(Math.max(-h,-f),h),x=_*(_+2*f)+p;else v=Math.max(0,-(u*h+d)),_=v>0?h:Math.min(Math.max(-h,-f),h),x=-v*v+_*(_+2*f)+p;else _=u>0?-h:h,v=Math.max(0,-(u*_+d)),x=-v*v+_*(_+2*f)+p;if(a)a.copy(this.origin).addScaledVector(this.direction,v);if(l)l.copy(fa).addScaledVector(Xs,_);return x}intersectSphere(e,r){if(e.radius<0)return null;Cn.subVectors(e.center,this.origin);let a=Cn.dot(this.direction),l=Cn.dot(Cn)-a*a,h=e.radius*e.radius;if(l>h)return null;let u=Math.sqrt(h-l),d=a-u,f=a+u;if(f<0)return null;if(d<0)return this.at(f,r);return this.at(d,r)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let r=e.normal.dot(this.direction);if(r===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let a=-(this.origin.dot(e.normal)+e.constant)/r;return a>=0?a:null}intersectPlane(e,r){let a=this.distanceToPlane(e);if(a===null)return null;return this.at(a,r)}intersectsPlane(e){let r=e.distanceToPoint(this.origin);if(r===0)return!0;if(e.normal.dot(this.direction)*r<0)return!0;return!1}intersectBox(e,r){let a,l,h,u,d,f,p=1/this.direction.x,m=1/this.direction.y,v=1/this.direction.z,_=this.origin;if(p>=0)a=(e.min.x-_.x)*p,l=(e.max.x-_.x)*p;else a=(e.max.x-_.x)*p,l=(e.min.x-_.x)*p;if(m>=0)h=(e.min.y-_.y)*m,u=(e.max.y-_.y)*m;else h=(e.max.y-_.y)*m,u=(e.min.y-_.y)*m;if(a>u||h>l)return null;if(h>a||isNaN(a))a=h;if(u<l||isNaN(l))l=u;if(v>=0)d=(e.min.z-_.z)*v,f=(e.max.z-_.z)*v;else d=(e.max.z-_.z)*v,f=(e.min.z-_.z)*v;if(a>f||d>l)return null;if(d>a||a!==a)a=d;if(f<l||l!==l)l=f;if(l<0)return null;return this.at(a>=0?a:l,r)}intersectsBox(e){return this.intersectBox(e,Cn)!==null}intersectTriangle(e,r,a,l,h){let u=this.origin,d=this.direction,{x:f,y:p,z:m}=d,v=e.x-u.x,_=e.y-u.y,x=e.z-u.z,M=r.x-u.x,T=r.y-u.y,A=r.z-u.z,y=a.x-u.x,S=a.y-u.y,P=a.z-u.z,I=Math.abs(f),C=Math.abs(p),D=Math.abs(m),F,b,w,B,Q,z,J,lt,U,it,st,V;if(I>=C&&I>=D)if(w=f,z=v,U=M,V=y,f>=0)F=p,b=m,B=_,Q=x,J=T,lt=A,it=S,st=P;else F=m,b=p,B=x,Q=_,J=A,lt=T,it=P,st=S;else if(C>=D)if(w=p,z=_,U=T,V=S,p>=0)F=m,b=f,B=x,Q=v,J=A,lt=M,it=P,st=y;else F=f,b=m,B=v,Q=x,J=M,lt=A,it=y,st=P;else if(w=m,z=x,U=A,V=P,m>=0)F=f,b=p,B=v,Q=_,J=M,lt=T,it=y,st=S;else F=p,b=f,B=_,Q=v,J=T,lt=M,it=S,st=y;if(w===0)return null;let pt=F/w,j=b/w,rt=1/w,dt=B-pt*z,bt=Q-j*z,at=J-pt*U,ht=lt-j*U,Et=it-pt*V,It=st-j*V,Ut=Et*ht-It*at,Tt=dt*It-bt*Et,kt=at*bt-ht*dt;if(l){if(Ut<0||Tt<0||kt<0)return null}else if((Ut<0||Tt<0||kt<0)&&(Ut>0||Tt>0||kt>0))return null;let At=Ut+Tt+kt;if(At===0)return null;let Vt=rt*(Ut*z+Tt*U+kt*V);if(At>0?Vt<0:Vt>0)return null;return this.at(Vt/At,h)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Jn extends yn{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Ll=new ae,ii=new Zn,Ys=new di,Dl=new H,Zs=new H,Js=new H,$s=new H,pa=new H,Ks=new H,Nl=new H,js=new H;class Ee extends Le{constructor(e=new De,r=new Jn){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=r,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,r){if(super.copy(e,r),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let r=this.geometry.morphAttributes,a=Object.keys(r);if(a.length>0){let l=r[a[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let h=0,u=l.length;h<u;h++){let d=l[h].name||String(h);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=h}}}}getVertexPosition(e,r){let a=this.geometry,l=a.attributes.position,h=a.morphAttributes.position,u=a.morphTargetsRelative;r.fromBufferAttribute(l,e);let d=this.morphTargetInfluences;if(h&&d){Ks.set(0,0,0);for(let f=0,p=h.length;f<p;f++){let m=d[f],v=h[f];if(m===0)continue;if(pa.fromBufferAttribute(v,e),u)Ks.addScaledVector(pa,m);else Ks.addScaledVector(pa.sub(r),m)}r.add(Ks)}return r}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,r){let a=this.geometry,l=this.material,h=this.matrixWorld;if(l===void 0)return;if(a.boundingSphere===null)a.computeBoundingSphere();if(Ys.copy(a.boundingSphere),Ys.applyMatrix4(h),ii.copy(e.ray).recast(e.near),Ys.containsPoint(ii.origin)===!1){if(ii.intersectSphere(Ys,Dl)===null)return;if(ii.origin.distanceToSquared(Dl)>(e.far-e.near)**2)return}if(Ll.copy(h).invert(),ii.copy(e.ray).applyMatrix4(Ll),a.boundingBox!==null){if(ii.intersectsBox(a.boundingBox)===!1)return}this._computeIntersections(e,r,ii)}_computeIntersections(e,r,a){let l,h=this.geometry,u=this.material,d=h.index,f=h.attributes.position,p=h.attributes.uv,m=h.attributes.uv1,v=h.attributes.normal,{groups:_,drawRange:x}=h;if(d!==null)if(Array.isArray(u))for(let M=0,T=_.length;M<T;M++){let A=_[M],y=u[A.materialIndex],S=Math.max(A.start,x.start),P=Math.min(d.count,Math.min(A.start+A.count,x.start+x.count));for(let I=S,C=P;I<C;I+=3){let D=d.getX(I),F=d.getX(I+1),b=d.getX(I+2);if(l=Qs(this,y,e,a,p,m,v,D,F,b),l)l.faceIndex=Math.floor(I/3),l.face.materialIndex=A.materialIndex,r.push(l)}}else{let M=Math.max(0,x.start),T=Math.min(d.count,x.start+x.count);for(let A=M,y=T;A<y;A+=3){let S=d.getX(A),P=d.getX(A+1),I=d.getX(A+2);if(l=Qs(this,u,e,a,p,m,v,S,P,I),l)l.faceIndex=Math.floor(A/3),r.push(l)}}else if(f!==void 0)if(Array.isArray(u))for(let M=0,T=_.length;M<T;M++){let A=_[M],y=u[A.materialIndex],S=Math.max(A.start,x.start),P=Math.min(f.count,Math.min(A.start+A.count,x.start+x.count));for(let I=S,C=P;I<C;I+=3){let D=I,F=I+1,b=I+2;if(l=Qs(this,y,e,a,p,m,v,D,F,b),l)l.faceIndex=Math.floor(I/3),l.face.materialIndex=A.materialIndex,r.push(l)}}else{let M=Math.max(0,x.start),T=Math.min(f.count,x.start+x.count);for(let A=M,y=T;A<y;A+=3){let S=A,P=A+1,I=A+2;if(l=Qs(this,u,e,a,p,m,v,S,P,I),l)l.faceIndex=Math.floor(A/3),r.push(l)}}}}function Uu(e,r,a,l,h,u,d,f){let p;if(r.side===1)p=l.intersectTriangle(d,u,h,!0,f);else p=l.intersectTriangle(h,u,d,r.side===0,f);if(p===null)return null;js.copy(f),js.applyMatrix4(e.matrixWorld);let m=a.ray.origin.distanceTo(js);if(m<a.near||m>a.far)return null;return{distance:m,point:js.clone(),object:e}}function Qs(e,r,a,l,h,u,d,f,p,m){e.getVertexPosition(f,Zs),e.getVertexPosition(p,Js),e.getVertexPosition(m,$s);let v=Uu(e,r,a,l,Zs,Js,$s,Nl);if(v){let _=new H;if(je.getBarycoord(Nl,Zs,Js,$s,_),h)v.uv=je.getInterpolatedAttribute(h,f,p,m,_,new Dt);if(u)v.uv1=je.getInterpolatedAttribute(u,f,p,m,_,new Dt);if(d){if(v.normal=je.getInterpolatedAttribute(d,f,p,m,_,new H),v.normal.dot(l.direction)>0)v.normal.multiplyScalar(-1)}let x={a:f,b:p,c:m,normal:new H,materialIndex:0};je.getNormal(Zs,Js,$s,x.normal),v.face=x,v.barycoord=_}return v}class Co extends Ie{constructor(e=null,r=1,a=1,l,h,u,d,f,p=1003,m=1003,v,_){super(null,u,d,f,p,m,l,h,v,_);this.isDataTexture=!0,this.image={data:e,width:r,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var si=new di,Fu=new Dt(0.5,0.5),tr=new H;class ri{constructor(e=new nn,r=new nn,a=new nn,l=new nn,h=new nn,u=new nn){this.planes=[e,r,a,l,h,u]}set(e,r,a,l,h,u){let d=this.planes;return d[0].copy(e),d[1].copy(r),d[2].copy(a),d[3].copy(l),d[4].copy(h),d[5].copy(u),this}copy(e){let r=this.planes;for(let a=0;a<6;a++)r[a].copy(e.planes[a]);return this}setFromProjectionMatrix(e,r=2000,a=!1){let l=this.planes,h=e.elements,u=h[0],d=h[1],f=h[2],p=h[3],m=h[4],v=h[5],_=h[6],x=h[7],M=h[8],T=h[9],A=h[10],y=h[11],S=h[12],P=h[13],I=h[14],C=h[15];if(l[0].setComponents(p-u,x-m,y-M,C-S).normalize(),l[1].setComponents(p+u,x+m,y+M,C+S).normalize(),l[2].setComponents(p+d,x+v,y+T,C+P).normalize(),l[3].setComponents(p-d,x-v,y-T,C-P).normalize(),a)l[4].setComponents(f,_,A,I).normalize(),l[5].setComponents(p-f,x-_,y-A,C-I).normalize();else if(l[4].setComponents(p-f,x-_,y-A,C-I).normalize(),r===2000)l[5].setComponents(p+f,x+_,y+A,C+I).normalize();else if(r===2001)l[5].setComponents(f,_,A,I).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+r);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();si.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let r=e.geometry;if(r.boundingSphere===null)r.computeBoundingSphere();si.copy(r.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(si)}intersectsSprite(e){si.center.set(0,0,0);let r=Fu.distanceTo(e.center);return si.radius=0.7071067811865476+r,si.applyMatrix4(e.matrixWorld),this.intersectsSphere(si)}intersectsSphere(e){let r=this.planes,a=e.center,l=-e.radius;for(let h=0;h<6;h++)if(r[h].distanceToPoint(a)<l)return!1;return!0}intersectsBox(e){let r=this.planes;for(let a=0;a<6;a++){let l=r[a];if(tr.x=l.normal.x>0?e.max.x:e.min.x,tr.y=l.normal.y>0?e.max.y:e.min.y,tr.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(tr)<0)return!1}return!0}containsPoint(e){let r=this.planes;for(let a=0;a<6;a++)if(r[a].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Ul=new ae;class Ar{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let r=e.cameras,a=this._frustums;for(let l=0;l<r.length;l++){let h=r[l];if(Ul.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse),a[l]===void 0)a[l]=new ri;a[l].setFromProjectionMatrix(Ul,h.coordinateSystem,h.reversedDepth)}return this._count=r.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let r=this._frustums;for(let a=0;a<this._count;a++)if(r[a].intersectsObject(e))return!0;return!1}intersectsSprite(e){let r=this._frustums;for(let a=0;a<this._count;a++)if(r[a].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let r=this._frustums;for(let a=0;a<this._count;a++)if(r[a].intersectsSphere(e))return!0;return!1}intersectsBox(e){let r=this._frustums;for(let a=0;a<this._count;a++)if(r[a].intersectsBox(e))return!0;return!1}containsPoint(e){let r=this._frustums;for(let a=0;a<this._count;a++)if(r[a].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let r=this._frustums,a=e._frustums;for(let l=0;l<e._count;l++){if(r[l]===void 0)r[l]=new ri;r[l].copy(a[l])}return this._count=e._count,this}clone(){return new Ar().copy(this)}}class Vi extends yn{constructor(e){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}var cr=new H,hr=new H,Fl=new ae,ns=new Zn,er=new di,ma=new H,Ol=new H;class xs extends Le{constructor(e=new De,r=new Vi){super();this.isLine=!0,this.type="Line",this.geometry=e,this.material=r,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,r){if(super.copy(e,r),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let r=e.attributes.position,a=[0];for(let l=1,h=r.count;l<h;l++)cr.fromBufferAttribute(r,l-1),hr.fromBufferAttribute(r,l),a[l]=a[l-1],a[l]+=cr.distanceTo(hr);e.setAttribute("lineDistance",new xe(a,1))}else Bt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,r){let a=this.geometry,l=this.matrixWorld,h=e.params.Line.threshold,u=a.drawRange;if(a.boundingSphere===null)a.computeBoundingSphere();if(er.copy(a.boundingSphere),er.applyMatrix4(l),er.radius+=h,e.ray.intersectsSphere(er)===!1)return;Fl.copy(l).invert(),ns.copy(e.ray).applyMatrix4(Fl);let d=h/((this.scale.x+this.scale.y+this.scale.z)/3),f=d*d,p=this.isLineSegments?2:1,m=a.index,_=a.attributes.position;if(m!==null){let x=Math.max(0,u.start),M=Math.min(m.count,u.start+u.count);for(let T=x,A=M-1;T<A;T+=p){let y=m.getX(T),S=m.getX(T+1),P=nr(this,e,ns,f,y,S,T);if(P)r.push(P)}if(this.isLineLoop){let T=m.getX(M-1),A=m.getX(x),y=nr(this,e,ns,f,T,A,M-1);if(y)r.push(y)}}else{let x=Math.max(0,u.start),M=Math.min(_.count,u.start+u.count);for(let T=x,A=M-1;T<A;T+=p){let y=nr(this,e,ns,f,T,T+1,T);if(y)r.push(y)}if(this.isLineLoop){let T=nr(this,e,ns,f,M-1,x,M-1);if(T)r.push(T)}}}updateMorphTargets(){let r=this.geometry.morphAttributes,a=Object.keys(r);if(a.length>0){let l=r[a[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let h=0,u=l.length;h<u;h++){let d=l[h].name||String(h);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=h}}}}}function nr(e,r,a,l,h,u,d){let f=e.geometry.attributes.position;if(cr.fromBufferAttribute(f,h),hr.fromBufferAttribute(f,u),a.distanceSqToSegment(cr,hr,ma,Ol)>l)return;ma.applyMatrix4(e.matrixWorld);let m=r.ray.origin.distanceTo(ma);if(m<r.near||m>r.far)return;return{distance:m,point:Ol.clone().applyMatrix4(e.matrixWorld),index:d,face:null,faceIndex:null,barycoord:null,object:e}}class vs extends yn{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Bl=new ae,_a=new Zn,ir=new di,sr=new H;class Rr extends Le{constructor(e=new De,r=new vs){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=r,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,r){if(super.copy(e,r),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,r){let a=this.geometry,l=this.matrixWorld,h=e.params.Points.threshold,u=a.drawRange;if(a.boundingSphere===null)a.computeBoundingSphere();if(ir.copy(a.boundingSphere),ir.applyMatrix4(l),ir.radius+=h,e.ray.intersectsSphere(ir)===!1)return;Bl.copy(l).invert(),_a.copy(e.ray).applyMatrix4(Bl);let d=h/((this.scale.x+this.scale.y+this.scale.z)/3),f=d*d,p=a.index,v=a.attributes.position;if(p!==null){let _=Math.max(0,u.start),x=Math.min(p.count,u.start+u.count);for(let M=_,T=x;M<T;M++){let A=p.getX(M);sr.fromBufferAttribute(v,A),zl(sr,A,f,l,e,r,this)}}else{let _=Math.max(0,u.start),x=Math.min(v.count,u.start+u.count);for(let M=_,T=x;M<T;M++)sr.fromBufferAttribute(v,M),zl(sr,M,f,l,e,r,this)}}updateMorphTargets(){let r=this.geometry.morphAttributes,a=Object.keys(r);if(a.length>0){let l=r[a[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let h=0,u=l.length;h<u;h++){let d=l[h].name||String(h);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=h}}}}}function zl(e,r,a,l,h,u,d){let f=_a.distanceSqToPoint(e);if(f<a){let p=new H;_a.closestPointToPoint(e,p),p.applyMatrix4(l);let m=h.ray.origin.distanceTo(p);if(m<h.near||m>h.far)return;u.push({distance:m,distanceToRay:Math.sqrt(f),point:p,index:r,face:null,faceIndex:null,barycoord:null,object:d})}}class Cr extends Ie{constructor(e=[],r=301,a,l,h,u,d,f,p,m){super(e,r,a,l,h,u,d,f,p,m);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Pr extends Ie{constructor(e,r,a,l,h,u,d,f,p){super(e,r,a,l,h,u,d,f,p);this.isCanvasTexture=!0,this.needsUpdate=!0}}class $n extends Ie{constructor(e,r,a=1014,l,h,u,d=1003,f=1003,p,m=1026,v=1){if(m!==1026&&m!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let _={width:e,height:r,depth:v};super(_,l,h,u,d,f,m,a,p);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ps(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let r=super.toJSON(e);return r.compareFunction=this.compareFunction,r}}class Ir extends $n{constructor(e,r=1014,a=301,l,h,u=1003,d=1003,f,p=1026){let m={width:e,height:e,depth:1},v=[m,m,m,m,m,m];super(e,e,r,a,l,h,u,d,f,p);this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Lr extends Ie{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Xi extends De{constructor(e=1,r=1,a=1,l=1,h=1,u=1){super();this.type="BoxGeometry",this.parameters={width:e,height:r,depth:a,widthSegments:l,heightSegments:h,depthSegments:u};let d=this;l=Math.floor(l),h=Math.floor(h),u=Math.floor(u);let f=[],p=[],m=[],v=[],_=0,x=0;M("z","y","x",-1,-1,a,r,e,u,h,0),M("z","y","x",1,-1,a,r,-e,u,h,1),M("x","z","y",1,1,e,a,r,l,u,2),M("x","z","y",1,-1,e,a,-r,l,u,3),M("x","y","z",1,-1,e,r,a,l,h,4),M("x","y","z",-1,-1,e,r,-a,l,h,5),this.setIndex(f),this.setAttribute("position",new xe(p,3)),this.setAttribute("normal",new xe(m,3)),this.setAttribute("uv",new xe(v,2));function M(T,A,y,S,P,I,C,D,F,b,w){let B=I/F,Q=C/b,z=I/2,J=C/2,lt=D/2,U=F+1,it=b+1,st=0,V=0,pt=new H;for(let j=0;j<it;j++){let rt=j*Q-J;for(let dt=0;dt<U;dt++){let bt=dt*B-z;pt[T]=bt*S,pt[A]=rt*P,pt[y]=lt,p.push(pt.x,pt.y,pt.z),pt[T]=0,pt[A]=0,pt[y]=D>0?1:-1,m.push(pt.x,pt.y,pt.z),v.push(dt/F),v.push(1-j/b),st+=1}}for(let j=0;j<b;j++)for(let rt=0;rt<F;rt++){let dt=_+rt+U*j,bt=_+rt+U*(j+1),at=_+(rt+1)+U*(j+1),ht=_+(rt+1)+U*j;f.push(dt,bt,ht),f.push(bt,at,ht),V+=6}d.addGroup(x,V,w),x+=V,_+=st}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ys extends De{constructor(e=1,r=32,a=0,l=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:r,thetaStart:a,thetaLength:l},r=Math.max(3,r);let h=[],u=[],d=[],f=[],p=new H,m=new Dt;u.push(0,0,0),d.push(0,0,1),f.push(0.5,0.5);for(let v=0,_=3;v<=r;v++,_+=3){let x=a+v/r*l;p.x=e*Math.cos(x),p.y=e*Math.sin(x),u.push(p.x,p.y,p.z),d.push(0,0,1),m.x=(u[_]/e+1)/2,m.y=(u[_+1]/e+1)/2,f.push(m.x,m.y)}for(let v=1;v<=r;v++)h.push(v,v+1,0);this.setIndex(h),this.setAttribute("position",new xe(u,3)),this.setAttribute("normal",new xe(d,3)),this.setAttribute("uv",new xe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ys(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ss extends De{constructor(e=1,r=1,a=1,l=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:r,widthSegments:a,heightSegments:l};let h=e/2,u=r/2,d=Math.floor(a),f=Math.floor(l),p=d+1,m=f+1,v=e/d,_=r/f,x=[],M=[],T=[],A=[];for(let y=0;y<m;y++){let S=y*_-u;for(let P=0;P<p;P++){let I=P*v-h;M.push(I,-S,0),T.push(0,0,1),A.push(P/d),A.push(1-y/f)}}for(let y=0;y<f;y++)for(let S=0;S<d;S++){let P=S+p*y,I=S+p*(y+1),C=S+1+p*(y+1),D=S+1+p*y;x.push(P,I,D),x.push(I,C,D)}this.setIndex(x),this.setAttribute("position",new xe(M,3)),this.setAttribute("normal",new xe(T,3)),this.setAttribute("uv",new xe(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ss(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ms extends De{constructor(e=0.5,r=1,a=32,l=1,h=0,u=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:r,thetaSegments:a,phiSegments:l,thetaStart:h,thetaLength:u},a=Math.max(3,a),l=Math.max(1,l);let d=[],f=[],p=[],m=[],v=e,_=(r-e)/l,x=new H,M=new Dt;for(let T=0;T<=l;T++){for(let A=0;A<=a;A++){let y=h+A/a*u;x.x=v*Math.cos(y),x.y=v*Math.sin(y),f.push(x.x,x.y,x.z),p.push(0,0,1),M.x=(x.x/r+1)/2,M.y=(x.y/r+1)/2,m.push(M.x,M.y)}v+=_}for(let T=0;T<l;T++){let A=T*(a+1);for(let y=0;y<a;y++){let S=y+A,P=S,I=S+a+1,C=S+a+2,D=S+1;d.push(P,I,D),d.push(I,C,D)}}this.setIndex(d),this.setAttribute("position",new xe(f,3)),this.setAttribute("normal",new xe(p,3)),this.setAttribute("uv",new xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ms(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class mn extends De{constructor(e=1,r=32,a=16,l=0,h=Math.PI*2,u=0,d=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:r,heightSegments:a,phiStart:l,phiLength:h,thetaStart:u,thetaLength:d},r=Math.max(3,Math.floor(r)),a=Math.max(2,Math.floor(a));let f=Math.min(u+d,Math.PI),p=0,m=[],v=new H,_=new H,x=[],M=[],T=[],A=[];for(let y=0;y<=a;y++){let S=[],P=y/a,I=u+P*d,C=e*Math.cos(I),D=Math.sqrt(e*e-C*C),F=0;if(y===0&&u===0)F=0.5/r;else if(y===a&&f===Math.PI)F=-0.5/r;for(let b=0;b<=r;b++){let w=b/r,B=l+w*h;v.x=-D*Math.cos(B),v.y=C,v.z=D*Math.sin(B),M.push(v.x,v.y,v.z),_.copy(v).normalize(),T.push(_.x,_.y,_.z),A.push(w+F,1-P),S.push(p++)}m.push(S)}for(let y=0;y<a;y++)for(let S=0;S<r;S++){let P=m[y][S+1],I=m[y][S],C=m[y+1][S],D=m[y+1][S+1];if(y!==0||u>0)x.push(P,I,D);if(y!==a-1||f<Math.PI)x.push(I,C,D)}this.setIndex(x),this.setAttribute("position",new xe(M,3)),this.setAttribute("normal",new xe(T,3)),this.setAttribute("uv",new xe(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function fi(e){let r={};for(let a in e){r[a]={};for(let l in e[a]){let h=e[a][l];if(kl(h))if(h.isRenderTargetTexture)Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),r[a][l]=null;else r[a][l]=h.clone();else if(Array.isArray(h))if(kl(h[0])){let u=[];for(let d=0,f=h.length;d<f;d++)u[d]=h[d].clone();r[a][l]=u}else r[a][l]=h.slice();else r[a][l]=h}}return r}function Ge(e){let r={};for(let a=0;a<e.length;a++){let l=fi(e[a]);for(let h in l)r[h]=l[h]}return r}function kl(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ou(e){let r=[];for(let a=0;a<e.length;a++)r.push(e[a].clone());return r}function Po(e){let r=e.getRenderTarget();if(r===null)return e.outputColorSpace;if(r.isXRRenderTarget===!0)return r.texture.colorSpace;return jt.workingColorSpace}var jc={clone:fi,merge:Ge},Bu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class on extends yn{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bu,this.fragmentShader=zu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fi(e.uniforms),this.uniformsGroups=Ou(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let r=super.toJSON(e);r.glslVersion=this.glslVersion,r.uniforms={};for(let l in this.uniforms){let u=this.uniforms[l].value;if(u&&u.isTexture)r.uniforms[l]={type:"t",value:u.toJSON(e).uuid};else if(u&&u.isColor)r.uniforms[l]={type:"c",value:u.getHex()};else if(u&&u.isVector2)r.uniforms[l]={type:"v2",value:u.toArray()};else if(u&&u.isVector3)r.uniforms[l]={type:"v3",value:u.toArray()};else if(u&&u.isVector4)r.uniforms[l]={type:"v4",value:u.toArray()};else if(u&&u.isMatrix3)r.uniforms[l]={type:"m3",value:u.toArray()};else if(u&&u.isMatrix4)r.uniforms[l]={type:"m4",value:u.toArray()};else r.uniforms[l]={value:u}}if(Object.keys(this.defines).length>0)r.defines=this.defines;r.vertexShader=this.vertexShader,r.fragmentShader=this.fragmentShader,r.lights=this.lights,r.clipping=this.clipping;let a={};for(let l in this.extensions)if(this.extensions[l]===!0)a[l]=!0;if(Object.keys(a).length>0)r.extensions=a;return r}fromJSON(e,r){if(super.fromJSON(e,r),e.uniforms!==void 0)for(let a in e.uniforms){let l=e.uniforms[a];switch(this.uniforms[a]={},l.type){case"t":this.uniforms[a].value=r[l.value]||null;break;case"c":this.uniforms[a].value=new Gt().setHex(l.value);break;case"v2":this.uniforms[a].value=new Dt().fromArray(l.value);break;case"v3":this.uniforms[a].value=new H().fromArray(l.value);break;case"v4":this.uniforms[a].value=new pe().fromArray(l.value);break;case"m3":this.uniforms[a].value=new Wt().fromArray(l.value);break;case"m4":this.uniforms[a].value=new ae().fromArray(l.value);break;default:this.uniforms[a].value=l.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let a in e.extensions)this.extensions[a]=e.extensions[a];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class Io extends on{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class qi extends yn{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Lo extends yn{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Do extends yn{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Li(e,r){if(!e||e.constructor===r)return e;if(typeof r.BYTES_PER_ELEMENT==="number")return new r(e);return Array.prototype.slice.call(e)}function rr(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class pi{constructor(e,r,a,l){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=l!==void 0?l:new r.constructor(a),this.sampleValues=r,this.valueSize=a,this.settings=null,this.DefaultSettings_={}}evaluate(e){let r=this.parameterPositions,a=this._cachedIndex,l=r[a],h=r[a-1];n:{t:{let u;e:{i:if(!(e<l)){for(let d=a+2;;){if(l===void 0){if(e<h)break i;return a=r.length,this._cachedIndex=a,this.copySampleValue_(a-1)}if(a===d)break;if(h=l,l=r[++a],e<l)break t}u=r.length;break e}if(!(e>=h)){let d=r[1];if(e<d)a=2,h=d;for(let f=a-2;;){if(h===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===f)break;if(l=h,h=r[--a-1],e>=h)break t}u=a,a=0;break e}break n}while(a<u){let d=a+u>>>1;if(e<r[d])u=d;else a=d+1}if(l=r[a],h=r[a-1],h===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(l===void 0)return a=r.length,this._cachedIndex=a,this.copySampleValue_(a-1)}this._cachedIndex=a,this.intervalChanged_(a,h,l)}return this.interpolate_(a,h,e,l)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=e*l;for(let u=0;u!==l;++u)r[u]=a[h+u];return r}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class No extends pi{constructor(e,r,a,l){super(e,r,a,l);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,r,a){let l=this.parameterPositions,h=e-2,u=e+1,d=l[h],f=l[u];if(d===void 0)switch(this.getSettings_().endingStart){case 2401:h=e,d=2*r-a;break;case 2402:h=l.length-2,d=r+l[h]-l[h+1];break;default:h=e,d=a}if(f===void 0)switch(this.getSettings_().endingEnd){case 2401:u=e,f=2*a-r;break;case 2402:u=1,f=a+l[1]-l[0];break;default:u=e-1,f=r}let p=(a-r)*0.5,m=this.valueSize;this._weightPrev=p/(r-d),this._weightNext=p/(f-a),this._offsetPrev=h*m,this._offsetNext=u*m}interpolate_(e,r,a,l){let h=this.resultBuffer,u=this.sampleValues,d=this.valueSize,f=e*d,p=f-d,m=this._offsetPrev,v=this._offsetNext,_=this._weightPrev,x=this._weightNext,M=(a-r)/(l-r),T=M*M,A=T*M,y=-_*A+2*_*T-_*M,S=(1+_)*A+(-1.5-2*_)*T+(-0.5+_)*M+1,P=(-1-x)*A+(1.5+x)*T+0.5*M,I=x*A-x*T;for(let C=0;C!==d;++C)h[C]=y*u[m+C]+S*u[p+C]+P*u[f+C]+I*u[v+C];return h}}class Uo extends pi{constructor(e,r,a,l){super(e,r,a,l)}interpolate_(e,r,a,l){let h=this.resultBuffer,u=this.sampleValues,d=this.valueSize,f=e*d,p=f-d,m=(a-r)/(l-r),v=1-m;for(let _=0;_!==d;++_)h[_]=u[p+_]*v+u[f+_]*m;return h}}class Fo extends pi{constructor(e,r,a,l){super(e,r,a,l)}interpolate_(e){return this.copySampleValue_(e-1)}}class Oo extends pi{interpolate_(e,r,a,l){let h=this.resultBuffer,u=this.sampleValues,d=this.valueSize,f=e*d,p=f-d,m=this.inTangents,v=this.outTangents;if(!m||!v){let M=(a-r)/(l-r),T=1-M;for(let A=0;A!==d;++A)h[A]=u[p+A]*T+u[f+A]*M;return h}let _=d*2,x=e-1;for(let M=0;M!==d;++M){let T=u[p+M],A=u[f+M],y=x*_+M*2,S=v[y],P=v[y+1],I=e*_+M*2,C=m[I],D=m[I+1],F=Hu(a,r,S,C,l);h[M]=Qc(F,T,P,D,A)}return h}}function Qc(e,r,a,l,h){let u=1-e;return u*u*u*r+3*u*u*e*a+3*u*e*e*l+e*e*e*h}function ku(e,r,a,l,h){let u=1-e;return 3*u*u*(a-r)+6*u*e*(l-a)+3*e*e*(h-l)}function Hu(e,r,a,l,h){let u=(e-r)/(h-r);for(let d=0;d<8;d++){let f=Qc(u,r,a,l,h)-e;if(Math.abs(f)<0.0000000001)break;let p=ku(u,r,a,l,h);if(Math.abs(p)<0.0000000001)break;u=Math.max(0,Math.min(1,u-f/p))}return u}class ln{constructor(e,r,a,l){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(r===void 0||r.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Li(r,this.TimeBufferType),this.values=Li(a,this.ValueBufferType),this.setInterpolation(l||this.DefaultInterpolation)}static toJSON(e){let r=e.constructor,a;if(r.toJSON!==this.toJSON)a=r.toJSON(e);else{a={name:e.name,times:Li(e.times,Array),values:Li(e.values,Array)};let l=e.getInterpolation();if(l!==e.DefaultInterpolation)a.interpolation=l;if(rr(e.settings))a.settings={inTangents:Li(e.settings.inTangents,Array),outTangents:Li(e.settings.outTangents,Array)}}return a.type=e.ValueTypeName,a}InterpolantFactoryMethodDiscrete(e){return new Fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new No(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let r=new Oo(this.times,this.values,this.getValueSize(),e);if(this.settings)r.inTangents=this.settings.inTangents,r.outTangents=this.settings.outTangents;return r}setInterpolation(e){let r;switch(e){case 2300:r=this.InterpolantFactoryMethodDiscrete;break;case 2301:r=this.InterpolantFactoryMethodLinear;break;case 2302:r=this.InterpolantFactoryMethodSmooth;break;case 2303:r=this.InterpolantFactoryMethodBezier;break}if(r===void 0){let a="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(a);return Bt("KeyframeTrack:",a),this}return this.createInterpolant=r,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let r=this.times;for(let a=0,l=r.length;a!==l;++a)r[a]+=e;if(rr(this.settings))Hl(this.settings.inTangents,e),Hl(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let r=this.times;for(let a=0,l=r.length;a!==l;++a)r[a]*=e;if(rr(this.settings))Gl(this.settings.inTangents,e),Gl(this.settings.outTangents,e)}return this}trim(e,r){let a=this.times,l=a.length,h=0,u=l-1;while(h!==l&&a[h]<e)++h;while(u!==-1&&a[u]>r)--u;if(++u,h!==0||u!==l){if(h>=u)u=Math.max(u,1),h=u-1;let d=this.getValueSize();this.times=a.slice(h,u),this.values=this.values.slice(h*d,u*d)}return this}validate(){let e=!0,r=this.getValueSize();if(r-Math.floor(r)!==0)zt("KeyframeTrack: Invalid value size in track.",this),e=!1;let a=this.times,l=this.values,h=a.length;if(h===0)zt("KeyframeTrack: Track is empty.",this),e=!1;let u=null;for(let d=0;d!==h;d++){let f=a[d];if(typeof f==="number"&&isNaN(f)){zt("KeyframeTrack: Time is not a valid number.",this,d,f),e=!1;break}if(u!==null&&u>f){zt("KeyframeTrack: Out of order keys.",this,d,f,u),e=!1;break}u=f}if(l!==void 0){if(iu(l))for(let d=0,f=l.length;d!==f;++d){let p=l[d];if(isNaN(p)){zt("KeyframeTrack: Value is not a valid number.",this,d,p),e=!1;break}}}return e}optimize(){let e=this.times.slice(),r=this.values.slice(),a=this.getValueSize(),l=this.getInterpolation()===2302,h=e.length-1,u=1;for(let d=1;d<h;++d){let f=!1,p=e[d],m=e[d+1];if(p!==m&&(d!==1||p!==e[0]))if(!l){let v=d*a,_=v-a,x=v+a;for(let M=0;M!==a;++M){let T=r[v+M];if(T!==r[_+M]||T!==r[x+M]){f=!0;break}}}else f=!0;if(f){if(d!==u){e[u]=e[d];let v=d*a,_=u*a;for(let x=0;x!==a;++x)r[_+x]=r[v+x]}++u}}if(h>0){e[u]=e[h];for(let d=h*a,f=u*a,p=0;p!==a;++p)r[f+p]=r[d+p];++u}if(u!==e.length)this.times=e.slice(0,u),this.values=r.slice(0,u*a);else this.times=e,this.values=r;return this}clone(){let e=this.times.slice(),r=this.values.slice(),l=new this.constructor(this.name,e,r);if(l.createInterpolant=this.createInterpolant,rr(this.settings))l.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return l}}function Hl(e,r){for(let a=0,l=e.length;a!==l;a+=2)e[a]+=r}function Gl(e,r){for(let a=0,l=e.length;a!==l;a+=2)e[a]*=r}ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=2301;class mi extends ln{constructor(e,r,a){super(e,r,a)}}mi.prototype.ValueTypeName="bool";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=2300;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;class Bo extends ln{constructor(e,r,a,l){super(e,r,a,l)}}Bo.prototype.ValueTypeName="color";class zo extends ln{constructor(e,r,a,l){super(e,r,a,l)}}zo.prototype.ValueTypeName="number";class ko extends pi{constructor(e,r,a,l){super(e,r,a,l)}interpolate_(e,r,a,l){let h=this.resultBuffer,u=this.sampleValues,d=this.valueSize,f=(a-r)/(l-r),p=e*d;for(let m=p+d;p!==m;p+=4)rn.slerpFlat(h,0,u,p-d,u,p,f);return h}}class Dr extends ln{constructor(e,r,a,l){super(e,r,a,l)}InterpolantFactoryMethodLinear(e){return new ko(this.times,this.values,this.getValueSize(),e)}}Dr.prototype.ValueTypeName="quaternion";Dr.prototype.InterpolantFactoryMethodSmooth=void 0;class gi extends ln{constructor(e,r,a){super(e,r,a)}}gi.prototype.ValueTypeName="string";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=2300;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;class Ho extends ln{constructor(e,r,a,l){super(e,r,a,l)}}Ho.prototype.ValueTypeName="vector";var lr={enabled:!1,files:{},add:function(e,r){if(this.enabled===!1)return;if(Wl(e))return;this.files[e]=r},get:function(e){if(this.enabled===!1)return;if(Wl(e))return;return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Wl(e){try{let r=e.slice(e.indexOf(":")+1);return new URL(r).protocol==="blob:"}catch(r){return!1}}class bs{constructor(e,r,a){let l=this,h=!1,u=0,d=0,f=void 0,p=[];this.onStart=void 0,this.onLoad=e,this.onProgress=r,this.onError=a,this._abortController=null,this.itemStart=function(m){if(d++,h===!1){if(l.onStart!==void 0)l.onStart(m,u,d)}h=!0},this.itemEnd=function(m){if(u++,l.onProgress!==void 0)l.onProgress(m,u,d);if(u===d){if(h=!1,l.onLoad!==void 0)l.onLoad()}},this.itemError=function(m){if(l.onError!==void 0)l.onError(m)},this.resolveURL=function(m){if(m=m.normalize("NFC"),f)return f(m);return m},this.setURLModifier=function(m){return f=m,this},this.addHandler=function(m,v){return p.push(m,v),this},this.removeHandler=function(m){let v=p.indexOf(m);if(v!==-1)p.splice(v,2);return this},this.getHandler=function(m){for(let v=0,_=p.length;v<_;v+=2){let x=p[v],M=p[v+1];if(x.global)x.lastIndex=0;if(x.test(m))return M}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var th=new bs;class Es{constructor(e){if(this.manager=e!==void 0?e:th,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,r){let a=this;return new Promise(function(l,h){a.load(e,l,r,h)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Es.DEFAULT_MATERIAL_NAME="__DEFAULT";var Di=new WeakMap;class Go extends Es{constructor(e){super(e)}load(e,r,a,l){if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let h=this,u=lr.get(`image:${e}`);if(u!==void 0){if(u.complete===!0)h.manager.itemStart(e),setTimeout(function(){if(r)r(u);h.manager.itemEnd(e)},0);else{let v=Di.get(u);if(v===void 0)v=[],Di.set(u,v);v.push({onLoad:r,onError:l})}return u}let d=Oi("img");function f(){if(m(),r)r(this);let v=Di.get(this)||[];for(let _=0;_<v.length;_++){let x=v[_];if(x.onLoad)x.onLoad(this)}Di.delete(this),h.manager.itemEnd(e)}function p(v){if(m(),l)l(v);lr.remove(`image:${e}`);let _=Di.get(this)||[];for(let x=0;x<_.length;x++){let M=_[x];if(M.onError)M.onError(v)}Di.delete(this),h.manager.itemError(e),h.manager.itemEnd(e)}function m(){d.removeEventListener("load",f,!1),d.removeEventListener("error",p,!1)}if(d.addEventListener("load",f,!1),d.addEventListener("error",p,!1),e.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)d.crossOrigin=this.crossOrigin}return lr.add(`image:${e}`,d),h.manager.itemStart(e),d.fetchPriority=this.priority,d.src=e,d}}class Ts extends Es{constructor(e){super(e)}load(e,r,a,l){let h=new Ie,u=new Go(this.manager);return u.setPriority(this.priority),u.setCache(this.cache),u.setCrossOrigin(this.crossOrigin),u.setPath(this.path),u.load(e,function(d){if(h.image=d,h.needsUpdate=!0,r!==void 0)r(h)},a,l),h}}class Nr extends Le{static registerNode(e){this.prototype._lightNode=e}constructor(e,r=1){super();this.isLight=!0,this.type="Light",this.color=new Gt(e),this.intensity=r}copy(e,r){return super.copy(e,r),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let r=super.toJSON(e);return r.object.color=this.color.getHex(),r.object.intensity=this.intensity,r}}var ga=new ae,Vl=new H,Xl=new H;class Wo{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ri,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let r=this.camera;Vl.setFromMatrixPosition(e.matrixWorld),r.position.copy(Vl),Xl.setFromMatrixPosition(e.target.matrixWorld),r.lookAt(Xl),r.updateMatrixWorld(),this._updateMatrix(r,this.matrix,this._frustum)}_updateMatrix(e,r,a,l){ga.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),a.setFromProjectionMatrix(ga,e.coordinateSystem,e.reversedDepth);let h=this._frameExtents,u=l?l.z/h.x:1,d=l?l.w/h.y:1,f=l?l.x/h.x:0,p=l?l.y/h.y:0;if(e.coordinateSystem===2001||e.reversedDepth)r.set(0.5*u,0,0,0.5*u+f,0,0.5*d,0,0.5*d+p,0,0,1,0,0,0,0,1);else r.set(0.5*u,0,0,0.5*u+f,0,0.5*d,0,0.5*d+p,0,0,0.5,0.5,0,0,0,1);r.multiply(ga)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var ar=new H,or=new rn,gn=new H;class Ur extends Le{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,r){return super.copy(e,r),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(ar,or,gn),gn.x===1&&gn.y===1&&gn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(ar,or,gn.set(1,1,1)).invert()}updateWorldMatrix(e,r,a=!1){if(super.updateWorldMatrix(e,r,a),this.matrixWorld.decompose(ar,or,gn),gn.x===1&&gn.y===1&&gn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(ar,or,gn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var zn=new H,ql=new Dt,Yl=new Dt;class Ye extends Ur{constructor(e=50,r=1,a=0.1,l=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=a,this.far=l,this.focus=10,this.aspect=r,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,r){return super.copy(e,r),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let r=0.5*this.getFilmHeight()/e;this.fov=zi*2*Math.atan(r),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ss*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return zi*2*Math.atan(Math.tan(ss*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,r,a){zn.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),r.set(zn.x,zn.y).multiplyScalar(-e/zn.z),zn.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),a.set(zn.x,zn.y).multiplyScalar(-e/zn.z)}getViewSize(e,r){return this.getViewBounds(e,ql,Yl),r.subVectors(Yl,ql)}setViewOffset(e,r,a,l,h,u){if(this.aspect=e/r,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=r,this.view.offsetX=a,this.view.offsetY=l,this.view.width=h,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,r=e*Math.tan(ss*0.5*this.fov)/this.zoom,a=2*r,l=this.aspect*a,h=-0.5*l,u=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:f,fullHeight:p}=u;h+=u.offsetX*l/f,r-=u.offsetY*a/p,l*=u.width/f,a*=u.height/p}let d=this.filmOffset;if(d!==0)h+=e*d/this.getFilmWidth();this.projectionMatrix.makePerspective(h,h+l,r,r-a,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let r=super.toJSON(e);if(r.object.fov=this.fov,r.object.zoom=this.zoom,r.object.near=this.near,r.object.far=this.far,r.object.focus=this.focus,r.object.aspect=this.aspect,this.view!==null)r.object.view=Object.assign({},this.view);return r.object.filmGauge=this.filmGauge,r.object.filmOffset=this.filmOffset,r}}class eh extends Wo{constructor(){super(new Ye(90,1,0.5,500));this.isPointLightShadow=!0}}class Fr extends Nr{constructor(e,r,a=0,l=2){super(e,r);this.isPointLight=!0,this.type="PointLight",this.distance=a,this.decay=l,this.shadow=new eh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,r){return super.copy(e,r),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let r=super.toJSON(e);return r.object.distance=this.distance,r.object.decay=this.decay,r.object.shadow=this.shadow.toJSON(),r}}class Vo extends Ur{constructor(e=-1,r=1,a=1,l=-1,h=0.1,u=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=r,this.top=a,this.bottom=l,this.near=h,this.far=u,this.updateProjectionMatrix()}copy(e,r){return super.copy(e,r),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,r,a,l,h,u){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=r,this.view.offsetX=a,this.view.offsetY=l,this.view.width=h,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),r=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,l=(this.top+this.bottom)/2,h=a-e,u=a+e,d=l+r,f=l-r;if(this.view!==null&&this.view.enabled){let p=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;h+=p*this.view.offsetX,u=h+p*this.view.width,d-=m*this.view.offsetY,f=d-m*this.view.height}this.projectionMatrix.makeOrthographic(h,u,d,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let r=super.toJSON(e);if(r.object.zoom=this.zoom,r.object.left=this.left,r.object.right=this.right,r.object.top=this.top,r.object.bottom=this.bottom,r.object.near=this.near,r.object.far=this.far,this.view!==null)r.object.view=Object.assign({},this.view);return r}}class Or extends Nr{constructor(e,r){super(e,r);this.isAmbientLight=!0,this.type="AmbientLight"}}var Ni=-90,Ui=1;class ws extends Le{constructor(e,r,a){super();this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;let l=new Ye(Ni,Ui,e,r);l.layers=this.layers,this.add(l);let h=new Ye(Ni,Ui,e,r);h.layers=this.layers,this.add(h);let u=new Ye(Ni,Ui,e,r);u.layers=this.layers,this.add(u);let d=new Ye(Ni,Ui,e,r);d.layers=this.layers,this.add(d);let f=new Ye(Ni,Ui,e,r);f.layers=this.layers,this.add(f);let p=new Ye(Ni,Ui,e,r);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){let e=this.coordinateSystem,r=this.children.concat(),[a,l,h,u,d,f]=r;for(let p of r)this.remove(p);if(e===2000)a.up.set(0,1,0),a.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),h.up.set(0,0,-1),h.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===2001)a.up.set(0,-1,0),a.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),h.up.set(0,0,1),h.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let p of r)this.add(p),p.updateMatrixWorld()}update(e,r){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:a,activeMipmapLevel:l}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[h,u,d,f,p,m]=this.children,v=e.getRenderTarget(),_=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;let T=a.texture.mipmapsAutoUpdate;a.texture.mipmapsAutoUpdate=!1;let A=!1;if(e.isWebGLRenderer===!0)A=e.state.buffers.depth.getReversed();else A=e.reversedDepthBuffer;if(e.setRenderTarget(a,0,l),A&&e.autoClear===!1)e.clearDepth();if(e.render(r,h),e.setRenderTarget(a,1,l),A&&e.autoClear===!1)e.clearDepth();if(e.render(r,u),e.setRenderTarget(a,2,l),A&&e.autoClear===!1)e.clearDepth();if(e.render(r,d),e.setRenderTarget(a,3,l),A&&e.autoClear===!1)e.clearDepth();if(e.render(r,f),e.setRenderTarget(a,4,l),A&&e.autoClear===!1)e.clearDepth();if(e.render(r,p),a.texture.mipmapsAutoUpdate=T,e.setRenderTarget(a,5,l),A&&e.autoClear===!1)e.clearDepth();e.render(r,m),e.setRenderTarget(v,_,x),e.xr.enabled=M,a.texture.needsPMREMUpdate=!0}}class Xo extends Ye{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var qo="\\[\\]\\.:\\/",Gu=new RegExp("["+qo+"]","g"),Yo="[^"+qo+"]",Wu="[^"+qo.replace("\\.","")+"]",Vu=/((?:WC+[\/:])*)/.source.replace("WC",Yo),Xu=/(WCOD+)?/.source.replace("WCOD",Wu),qu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yo),Yu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yo),Zu=new RegExp("^"+Vu+Xu+qu+Yu+"$"),Ju=["material","materials","bones","map"];class nh{constructor(e,r,a){let l=a||se.parseTrackName(r);this._targetGroup=e,this._bindings=e.subscribe_(r,l)}getValue(e,r){this.bind();let a=this._targetGroup.nCachedObjects_,l=this._bindings[a];if(l!==void 0)l.getValue(e,r)}setValue(e,r){let a=this._bindings;for(let l=this._targetGroup.nCachedObjects_,h=a.length;l!==h;++l)a[l].setValue(e,r)}bind(){let e=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=e.length;r!==a;++r)e[r].bind()}unbind(){let e=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=e.length;r!==a;++r)e[r].unbind()}}class se{constructor(e,r,a){this.path=r,this.parsedPath=a||se.parseTrackName(r),this.node=se.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,r,a){if(!(e&&e.isAnimationObjectGroup))return new se(e,r,a);else return new se.Composite(e,r,a)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Gu,"")}static parseTrackName(e){let r=Zu.exec(e);if(r===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let a={nodeName:r[2],objectName:r[3],objectIndex:r[4],propertyName:r[5],propertyIndex:r[6]},l=a.nodeName&&a.nodeName.lastIndexOf(".");if(l!==void 0&&l!==-1){let h=a.nodeName.substring(l+1);if(Ju.indexOf(h)!==-1)a.nodeName=a.nodeName.substring(0,l),a.objectName=h}if(a.propertyName===null||a.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return a}static findNode(e,r){if(r===void 0||r===""||r==="."||r===-1||r===e.name||r===e.uuid)return e;if(e.skeleton){let a=e.skeleton.getBoneByName(r);if(a!==void 0)return a}if(e.children){let a=function(h){for(let u=0;u<h.length;u++){let d=h[u];if(d.name===r||d.uuid===r)return d;let f=a(d.children);if(f)return f}return null},l=a(e.children);if(l)return l}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,r){e[r]=this.targetObject[this.propertyName]}_getValue_array(e,r){let a=this.resolvedProperty;for(let l=0,h=a.length;l!==h;++l)e[r++]=a[l]}_getValue_arrayElement(e,r){e[r]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,r){this.resolvedProperty.toArray(e,r)}_setValue_direct(e,r){this.targetObject[this.propertyName]=e[r]}_setValue_direct_setNeedsUpdate(e,r){this.targetObject[this.propertyName]=e[r],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,r){this.targetObject[this.propertyName]=e[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,r){let a=this.resolvedProperty;for(let l=0,h=a.length;l!==h;++l)a[l]=e[r++]}_setValue_array_setNeedsUpdate(e,r){let a=this.resolvedProperty;for(let l=0,h=a.length;l!==h;++l)a[l]=e[r++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,r){let a=this.resolvedProperty;for(let l=0,h=a.length;l!==h;++l)a[l]=e[r++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,r){this.resolvedProperty[this.propertyIndex]=e[r]}_setValue_arrayElement_setNeedsUpdate(e,r){this.resolvedProperty[this.propertyIndex]=e[r],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,r){this.resolvedProperty[this.propertyIndex]=e[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,r){this.resolvedProperty.fromArray(e,r)}_setValue_fromArray_setNeedsUpdate(e,r){this.resolvedProperty.fromArray(e,r),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,r){this.resolvedProperty.fromArray(e,r),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,r){this.bind(),this.getValue(e,r)}_setValue_unbound(e,r){this.bind(),this.setValue(e,r)}bind(){let e=this.node,r=this.parsedPath,{objectName:a,propertyName:l,propertyIndex:h}=r;if(!e)e=se.findNode(this.rootNode,r.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(a){let p=r.objectIndex;switch(a){case"materials":if(!e.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let m=0;m<e.length;m++)if(e[m].name===p){p=m;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[a]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[a]}if(p!==void 0){if(e[p]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[p]}}let u=e[l];if(u===void 0){let p=r.nodeName;zt("PropertyBinding: Trying to update property for track: "+p+"."+l+" but it wasn't found.",e);return}let d=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)d=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)d=this.Versioning.MatrixWorldNeedsUpdate;let f=this.BindingType.Direct;if(h!==void 0){if(l==="morphTargetInfluences"){if(!e.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[h]!==void 0)h=e.morphTargetDictionary[h]}f=this.BindingType.ArrayElement,this.resolvedProperty=u,this.propertyIndex=h}else if(u.fromArray!==void 0&&u.toArray!==void 0)f=this.BindingType.HasFromToArray,this.resolvedProperty=u;else if(Array.isArray(u))f=this.BindingType.EntireArray,this.resolvedProperty=u;else this.propertyName=l;this.getValue=this.GetterByBindingType[f],this.setValue=this.SetterByBindingTypeAndVersioning[f][d]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}se.Composite=nh;se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};se.prototype.GetterByBindingType=[se.prototype._getValue_direct,se.prototype._getValue_array,se.prototype._getValue_arrayElement,se.prototype._getValue_toArray];se.prototype.SetterByBindingTypeAndVersioning=[[se.prototype._setValue_direct,se.prototype._setValue_direct_setNeedsUpdate,se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[se.prototype._setValue_array,se.prototype._setValue_array_setNeedsUpdate,se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[se.prototype._setValue_arrayElement,se.prototype._setValue_arrayElement_setNeedsUpdate,se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[se.prototype._setValue_fromArray,se.prototype._setValue_fromArray_setNeedsUpdate,se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s_=new Float32Array(1);var Zl=new ae;class Br{constructor(e,r,a=0,l=1/0){this.ray=new Zn(e,r),this.near=a,this.far=l,this.camera=null,this.layers=new ms,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,r){this.ray.set(e,r)}setFromCamera(e,r){if(r.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(r.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(r).sub(this.ray.origin).normalize(),this.camera=r;else if(r.isOrthographicCamera)this.ray.origin.set(e.x,e.y,r.projectionMatrix.elements[14]).unproject(r),this.ray.direction.set(0,0,-1).transformDirection(r.matrixWorld),this.camera=r;else zt("Raycaster: Unsupported camera type: "+r.type)}setFromXRController(e){return Zl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zl),this}intersectObject(e,r=!0,a=[]){return xa(e,this,a,r),a.sort(Jl),a}intersectObjects(e,r=!0,a=[]){for(let l=0,h=e.length;l<h;l++)xa(e[l],this,a,r);return a.sort(Jl),a}}function Jl(e,r){return e.distance-r.distance}function xa(e,r,a,l){let h=!0;if(e.layers.test(r.layers)){if(e.raycast(r,a)===!1)h=!1}if(h===!0&&l===!0){let u=e.children;for(let d=0,f=u.length;d<f;d++)xa(u[d],r,a,!0)}}class As{constructor(e=1,r=0,a=0){this.radius=e,this.phi=r,this.theta=a}set(e,r,a){return this.radius=e,this.phi=r,this.theta=a,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Zt(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,r,a){if(this.radius=Math.sqrt(e*e+r*r+a*a),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(e,a),this.phi=Math.acos(Zt(r/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class ih{static{this.prototype.isMatrix2=!0}constructor(e,r,a,l){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,r,a,l)}identity(){return this.set(1,0,0,1),this}fromArray(e,r=0){for(let a=0;a<4;a++)this.elements[a]=e[a+r];return this}set(e,r,a,l){let h=this.elements;return h[0]=e,h[2]=r,h[1]=a,h[3]=l,this}}class zr extends vn{constructor(e,r=null){super();this.object=e,this.domElement=r,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(this.domElement!==null)this.disconnect();this.domElement=e}disconnect(){}dispose(){}update(){}}function Zo(e,r,a,l){let h=$u(l);switch(a){case 1021:return e*r;case 1028:return e*r/h.components*h.byteLength;case 1029:return e*r/h.components*h.byteLength;case 1030:return e*r*2/h.components*h.byteLength;case 1031:return e*r*2/h.components*h.byteLength;case 1022:return e*r*3/h.components*h.byteLength;case 1023:return e*r*4/h.components*h.byteLength;case 1033:return e*r*4/h.components*h.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((r+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((r+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(r,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(r,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((r+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((r+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((r+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((r+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((r+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((r+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((r+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((r+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((r+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((r+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((r+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((r+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((r+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((r+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((r+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((r+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(r/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(r/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(r/4)*16}throw Error(`Unable to determine texture byte length for ${a} format.`)}function $u(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)Bt("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function Th(){let e=null,r=!1,a=null,l=null;function h(u,d){l=e.requestAnimationFrame(h),a(u,d)}return{start:function(){if(r===!0)return;if(a===null)return;if(e===null)return;l=e.requestAnimationFrame(h),r=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(l);r=!1},setAnimationLoop:function(u){a=u},setContext:function(u){e=u}}}function Ku(e){let r=new WeakMap;function a(f,p){let{array:m,usage:v}=f,_=m.byteLength,x=e.createBuffer();e.bindBuffer(p,x),e.bufferData(p,m,v),f.onUploadCallback();let M;if(m instanceof Float32Array)M=e.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)M=e.HALF_FLOAT;else if(m instanceof Uint16Array)if(f.isFloat16BufferAttribute)M=e.HALF_FLOAT;else M=e.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=e.SHORT;else if(m instanceof Uint32Array)M=e.UNSIGNED_INT;else if(m instanceof Int32Array)M=e.INT;else if(m instanceof Int8Array)M=e.BYTE;else if(m instanceof Uint8Array)M=e.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:f.version,size:_}}function l(f,p,m){let{array:v,updateRanges:_}=p;if(e.bindBuffer(m,f),_.length===0)e.bufferSubData(m,0,v);else{_.sort((M,T)=>M.start-T.start);let x=0;for(let M=1;M<_.length;M++){let T=_[x],A=_[M];if(A.start<=T.start+T.count+1)T.count=Math.max(T.count,A.start+A.count-T.start);else++x,_[x]=A}_.length=x+1;for(let M=0,T=_.length;M<T;M++){let A=_[M];e.bufferSubData(m,A.start*v.BYTES_PER_ELEMENT,v,A.start,A.count)}p.clearUpdateRanges()}p.onUploadCallback()}function h(f){if(f.isInterleavedBufferAttribute)f=f.data;return r.get(f)}function u(f){if(f.isInterleavedBufferAttribute)f=f.data;let p=r.get(f);if(p)e.deleteBuffer(p.buffer),r.delete(f)}function d(f,p){if(f.isInterleavedBufferAttribute)f=f.data;if(f.isGLBufferAttribute){let v=r.get(f);if(!v||v.version<f.version)r.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}let m=r.get(f);if(m===void 0)r.set(f,a(f,p));else if(m.version<f.version){if(m.size!==f.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");l(m.buffer,f,p),m.version=f.version}}return{get:h,remove:u,update:d}}var ju=`#ifdef USE_ALPHAHASH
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
material.specularStrength = specularStrength;`,Hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gd=`uniform bool receiveShadow;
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
#endif`,Hf=`#ifdef USE_SKINNING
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
#endif`,Gf=`float specularStrength;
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
}`,Yt={alphahash_fragment:ju,alphahash_pars_fragment:Qu,alphamap_fragment:td,alphamap_pars_fragment:ed,alphatest_fragment:nd,alphatest_pars_fragment:id,aomap_fragment:sd,aomap_pars_fragment:rd,batching_pars_vertex:ad,batching_vertex:od,begin_vertex:ld,beginnormal_vertex:cd,bsdfs:hd,iridescence_fragment:ud,bumpmap_pars_fragment:dd,clipping_planes_fragment:fd,clipping_planes_pars_fragment:pd,clipping_planes_pars_vertex:md,clipping_planes_vertex:gd,color_fragment:_d,color_pars_fragment:xd,color_pars_vertex:vd,color_vertex:yd,common:Sd,defaultnormal_vertex:Md,displacementmap_pars_vertex:bd,displacementmap_vertex:Ed,emissivemap_fragment:Td,emissivemap_pars_fragment:wd,colorspace_fragment:Ad,colorspace_pars_fragment:Rd,envmap_fragment:Cd,envmap_common_pars_fragment:Pd,envmap_pars_fragment:Id,envmap_pars_vertex:Ld,envmap_physical_pars_fragment:Wd,envmap_vertex:Dd,fog_vertex:Nd,fog_pars_vertex:Ud,fog_fragment:Fd,fog_pars_fragment:Od,gradientmap_pars_fragment:Bd,lightmap_pars_fragment:zd,lights_lambert_fragment:kd,lights_lambert_pars_fragment:Hd,lights_pars_begin:Gd,lights_toon_fragment:Vd,lights_toon_pars_fragment:Xd,lights_phong_fragment:qd,lights_phong_pars_fragment:Yd,lights_physical_fragment:Zd,lights_physical_pars_fragment:Jd,lights_fragment_begin:$d,lights_fragment_maps:Kd,lights_fragment_end:jd,lightprobes_pars_fragment:Qd,logdepthbuf_fragment:tf,logdepthbuf_pars_fragment:ef,logdepthbuf_pars_vertex:nf,logdepthbuf_vertex:sf,map_fragment:rf,map_pars_fragment:af,map_particle_fragment:of,map_particle_pars_fragment:lf,metalnessmap_fragment:cf,metalnessmap_pars_fragment:hf,morphinstance_vertex:uf,morphcolor_vertex:df,morphnormal_vertex:ff,morphtarget_pars_vertex:pf,morphtarget_vertex:mf,normal_fragment_begin:gf,normal_fragment_maps:_f,normal_pars_fragment:xf,normal_pars_vertex:vf,normal_vertex:yf,normalmap_pars_fragment:Sf,clearcoat_normal_fragment_begin:Mf,clearcoat_normal_fragment_maps:bf,clearcoat_pars_fragment:Ef,iridescence_pars_fragment:Tf,opaque_fragment:wf,packing:Af,premultiplied_alpha_fragment:Rf,project_vertex:Cf,dithering_fragment:Pf,dithering_pars_fragment:If,roughnessmap_fragment:Lf,roughnessmap_pars_fragment:Df,shadowmap_pars_fragment:Nf,shadowmap_pars_vertex:Uf,shadowmap_vertex:Ff,shadowmask_pars_fragment:Of,skinbase_vertex:Bf,skinning_pars_vertex:zf,skinning_vertex:kf,skinnormal_vertex:Hf,specularmap_fragment:Gf,specularmap_pars_fragment:Wf,tonemapping_fragment:Vf,tonemapping_pars_fragment:Xf,transmission_fragment:qf,transmission_pars_fragment:Yf,uv_pars_fragment:Zf,uv_pars_vertex:Jf,uv_vertex:$f,worldpos_vertex:Kf,background_vert:jf,background_frag:Qf,backgroundCube_vert:tp,backgroundCube_frag:ep,cube_vert:np,cube_frag:ip,depth_vert:sp,depth_frag:rp,distance_vert:ap,distance_frag:op,equirect_vert:lp,equirect_frag:cp,linedashed_vert:hp,linedashed_frag:up,meshbasic_vert:dp,meshbasic_frag:fp,meshlambert_vert:pp,meshlambert_frag:mp,meshmatcap_vert:gp,meshmatcap_frag:_p,meshnormal_vert:xp,meshnormal_frag:vp,meshphong_vert:yp,meshphong_frag:Sp,meshphysical_vert:Mp,meshphysical_frag:bp,meshtoon_vert:Ep,meshtoon_frag:Tp,points_vert:wp,points_frag:Ap,shadow_vert:Rp,shadow_frag:Cp,sprite_vert:Pp,sprite_frag:Ip},vt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new Dt(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Mn={basic:{uniforms:Ge([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Ge([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Ge([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Ge([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Ge([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Ge([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Ge([vt.points,vt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Ge([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Ge([vt.common,vt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Ge([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Ge([vt.sprite,vt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:Ge([vt.common,vt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:Ge([vt.lights,vt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Mn.physical={uniforms:Ge([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var kr={r:0,b:0,g:0},Lp=new ae,wh=new Wt;wh.set(-1,0,0,0,1,0,0,0,1);function Dp(e,r,a,l,h,u){let d=new Gt(0),f=h===!0?0:1,p,m,v=null,_=0,x=null;function M(P){let I=P.isScene===!0?P.background:null;if(I&&I.isTexture){let C=P.backgroundBlurriness>0;I=r.get(I,C)}return I}function T(P){let I=!1,C=M(P);if(C===null)y(d,f);else if(C&&C.isColor)y(C,1),I=!0;let D=e.xr.getEnvironmentBlendMode();if(D==="additive")a.buffers.color.setClear(0,0,0,1,u);else if(D==="alpha-blend")a.buffers.color.setClear(0,0,0,0,u);if(e.autoClear||I)a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function A(P,I){let C=M(I);if(C&&C.isCubeTexture){if(m===void 0)m=new Ee(new Xi(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:fi(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(D,F,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(m);if(m.material.uniforms.envMap.value=C,m.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(Lp.makeRotationFromEuler(I.backgroundRotation)).transpose(),C.isRenderTargetTexture===!1)m.material.uniforms.backgroundRotation.value.premultiply(wh);if(m.material.toneMapped=jt.getTransfer(C.colorSpace)!==ce,v!==C||_!==C.version||x!==e.toneMapping)m.material.needsUpdate=!0,v=C,_=C.version,x=e.toneMapping;m.layers.enableAll(),P.unshift(m,m.geometry,m.material,0,0,null)}else if(C&&C.isTexture){if(p===void 0)p=new Ee(new Ss(2,2),new on({name:"BackgroundMaterial",uniforms:fi(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(p);if(p.material.uniforms.t2D.value=C,p.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,p.material.toneMapped=jt.getTransfer(C.colorSpace)!==ce,C.matrixAutoUpdate===!0)C.updateMatrix();if(p.material.uniforms.uvTransform.value.copy(C.matrix),v!==C||_!==C.version||x!==e.toneMapping)p.material.needsUpdate=!0,v=C,_=C.version,x=e.toneMapping;p.layers.enableAll(),P.unshift(p,p.geometry,p.material,0,0,null)}}function y(P,I){P.getRGB(kr,Po(e)),a.buffers.color.setClear(kr.r,kr.g,kr.b,I,u)}function S(){if(m!==void 0)m.geometry.dispose(),m.material.dispose(),m=void 0;if(p!==void 0)p.geometry.dispose(),p.material.dispose(),p=void 0}return{getClearColor:function(){return d},setClearColor:function(P,I=1){d.set(P),f=I,y(d,f)},getClearAlpha:function(){return f},setClearAlpha:function(P){f=P,y(d,f)},render:T,addToRenderList:A,dispose:S}}function Np(e,r){let a=e.getParameter(e.MAX_VERTEX_ATTRIBS),l={},h=x(null),u=h,d=!1;function f(z,J,lt,U,it){let st=!1,V=_(z,U,lt,J);if(u!==V)u=V,m(u.object);if(st=M(z,U,lt,it),st)T(z,U,lt,it);if(it!==null)r.update(it,e.ELEMENT_ARRAY_BUFFER);if(st||d){if(d=!1,C(z,J,lt,U),it!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,r.get(it).buffer)}}function p(){return e.createVertexArray()}function m(z){return e.bindVertexArray(z)}function v(z){return e.deleteVertexArray(z)}function _(z,J,lt,U){let it=U.wireframe===!0,st=l[J.id];if(st===void 0)st={},l[J.id]=st;let V=z.isInstancedMesh===!0?z.id:0,pt=st[V];if(pt===void 0)pt={},st[V]=pt;let j=pt[lt.id];if(j===void 0)j={},pt[lt.id]=j;let rt=j[it];if(rt===void 0)rt=x(p()),j[it]=rt;return rt}function x(z){let J=[],lt=[],U=[];for(let it=0;it<a;it++)J[it]=0,lt[it]=0,U[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:lt,attributeDivisors:U,object:z,attributes:{},index:null}}function M(z,J,lt,U){let it=u.attributes,st=J.attributes,V=0,pt=lt.getAttributes();for(let j in pt)if(pt[j].location>=0){let dt=it[j],bt=st[j];if(bt===void 0){if(j==="instanceMatrix"&&z.instanceMatrix)bt=z.instanceMatrix;if(j==="instanceColor"&&z.instanceColor)bt=z.instanceColor}if(dt===void 0)return!0;if(dt.attribute!==bt)return!0;if(bt&&dt.data!==bt.data)return!0;V++}if(u.attributesNum!==V)return!0;if(u.index!==U)return!0;return!1}function T(z,J,lt,U){let it={},st=J.attributes,V=0,pt=lt.getAttributes();for(let j in pt)if(pt[j].location>=0){let dt=st[j];if(dt===void 0){if(j==="instanceMatrix"&&z.instanceMatrix)dt=z.instanceMatrix;if(j==="instanceColor"&&z.instanceColor)dt=z.instanceColor}let bt={};if(bt.attribute=dt,dt&&dt.data)bt.data=dt.data;it[j]=bt,V++}u.attributes=it,u.attributesNum=V,u.index=U}function A(){let z=u.newAttributes;for(let J=0,lt=z.length;J<lt;J++)z[J]=0}function y(z){S(z,0)}function S(z,J){let lt=u.newAttributes,U=u.enabledAttributes,it=u.attributeDivisors;if(lt[z]=1,U[z]===0)e.enableVertexAttribArray(z),U[z]=1;if(it[z]!==J)e.vertexAttribDivisor(z,J),it[z]=J}function P(){let z=u.newAttributes,J=u.enabledAttributes;for(let lt=0,U=J.length;lt<U;lt++)if(J[lt]!==z[lt])e.disableVertexAttribArray(lt),J[lt]=0}function I(z,J,lt,U,it,st,V){if(V===!0)e.vertexAttribIPointer(z,J,lt,it,st);else e.vertexAttribPointer(z,J,lt,U,it,st)}function C(z,J,lt,U){A();let it=U.attributes,st=lt.getAttributes(),V=J.defaultAttributeValues;for(let pt in st){let j=st[pt];if(j.location>=0){let rt=it[pt];if(rt===void 0){if(pt==="instanceMatrix"&&z.instanceMatrix)rt=z.instanceMatrix;if(pt==="instanceColor"&&z.instanceColor)rt=z.instanceColor}if(rt!==void 0){let dt=rt.normalized,bt=rt.itemSize,at=r.get(rt);if(at===void 0)continue;let{buffer:ht,type:Et,bytesPerElement:It}=at,Ut=Et===e.INT||Et===e.UNSIGNED_INT||rt.gpuType===Ca;if(rt.isInterleavedBufferAttribute){let Tt=rt.data,kt=Tt.isInterleavedBuffer===!0?Tt.stride:Tt.itemSize,At=rt.offset;if(Tt.isInstancedInterleavedBuffer||Tt.isInstancedBufferAttribute){for(let Vt=0;Vt<j.locationSize;Vt++)S(j.location+Vt,Tt.meshPerAttribute);if(z.isInstancedMesh!==!0&&U._maxInstanceCount===void 0)U._maxInstanceCount=Tt.meshPerAttribute*Tt.count}else for(let Vt=0;Vt<j.locationSize;Vt++)y(j.location+Vt);e.bindBuffer(e.ARRAY_BUFFER,ht);for(let Vt=0;Vt<j.locationSize;Vt++)I(j.location+Vt,bt/j.locationSize,Et,dt,kt*It,(At+bt/j.locationSize*Vt)*It,Ut)}else{if(rt.isInstancedBufferAttribute){for(let Tt=0;Tt<j.locationSize;Tt++)S(j.location+Tt,rt.meshPerAttribute);if(z.isInstancedMesh!==!0&&U._maxInstanceCount===void 0)U._maxInstanceCount=rt.meshPerAttribute*rt.count}else for(let Tt=0;Tt<j.locationSize;Tt++)y(j.location+Tt);e.bindBuffer(e.ARRAY_BUFFER,ht);for(let Tt=0;Tt<j.locationSize;Tt++)I(j.location+Tt,bt/j.locationSize,Et,dt,bt*It,bt/j.locationSize*Tt*It,Ut)}}else if(V!==void 0){let dt=V[pt];if(dt!==void 0)switch(dt.length){case 2:e.vertexAttrib2fv(j.location,dt);break;case 3:e.vertexAttrib3fv(j.location,dt);break;case 4:e.vertexAttrib4fv(j.location,dt);break;default:e.vertexAttrib1fv(j.location,dt)}}}}P()}function D(){B();for(let z in l){let J=l[z];for(let lt in J){let U=J[lt];for(let it in U){let st=U[it];for(let V in st)v(st[V].object),delete st[V];delete U[it]}}delete l[z]}}function F(z){if(l[z.id]===void 0)return;let J=l[z.id];for(let lt in J){let U=J[lt];for(let it in U){let st=U[it];for(let V in st)v(st[V].object),delete st[V];delete U[it]}}delete l[z.id]}function b(z){for(let J in l){let lt=l[J];for(let U in lt){let it=lt[U];if(it[z.id]===void 0)continue;let st=it[z.id];for(let V in st)v(st[V].object),delete st[V];delete it[z.id]}}}function w(z){for(let J in l){let lt=l[J],U=z.isInstancedMesh===!0?z.id:0,it=lt[U];if(it===void 0)continue;for(let st in it){let V=it[st];for(let pt in V)v(V[pt].object),delete V[pt];delete it[st]}if(delete lt[U],Object.keys(lt).length===0)delete l[J]}}function B(){if(Q(),d=!0,u===h)return;u=h,m(u.object)}function Q(){h.geometry=null,h.program=null,h.wireframe=!1}return{setup:f,reset:B,resetDefaultState:Q,dispose:D,releaseStatesOfGeometry:F,releaseStatesOfObject:w,releaseStatesOfProgram:b,initAttributes:A,enableAttribute:y,disableUnusedAttributes:P}}function Up(e,r,a){let l;function h(p){l=p}function u(p,m){e.drawArrays(l,p,m),a.update(m,l,1)}function d(p,m,v){if(v===0)return;e.drawArraysInstanced(l,p,m,v),a.update(m,l,v)}function f(p,m,v){if(v===0)return;r.get("WEBGL_multi_draw").multiDrawArraysWEBGL(l,p,0,m,0,v);let x=0;for(let M=0;M<v;M++)x+=m[M];a.update(x,l,1)}this.setMode=h,this.render=u,this.renderInstances=d,this.renderMultiDraw=f}function Fp(e,r,a,l){let h;function u(){if(h!==void 0)return h;if(r.has("EXT_texture_filter_anisotropic")===!0){let b=r.get("EXT_texture_filter_anisotropic");h=e.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else h=0;return h}function d(b){if(b!==Dn&&l.convert(b)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function f(b){let w=b===xn&&(r.has("EXT_color_buffer_half_float")||r.has("EXT_color_buffer_float"));if(b!==pn&&b!==Ln&&!w&&l.convert(b)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function p(b){if(b==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";b="mediump"}if(b==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let m=a.precision!==void 0?a.precision:"highp",v=p(m);if(v!==m)Bt("WebGLRenderer:",m,"not supported, using",v,"instead."),m=v;let _=a.reversedDepthBuffer===!0&&r.has("EXT_clip_control"),x=a.logarithmicDepthBuffer===!0&&_===!1;if(a.reversedDepthBuffer===!0&&_===!1)Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(a.logarithmicDepthBuffer===!0&&_===!0)Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let M=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),T=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=e.getParameter(e.MAX_TEXTURE_SIZE),y=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),S=e.getParameter(e.MAX_VERTEX_ATTRIBS),P=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),I=e.getParameter(e.MAX_VARYING_VECTORS),C=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),D=e.getParameter(e.MAX_SAMPLES),F=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:f,precision:m,logarithmicDepthBuffer:x,reversedDepthBuffer:_,maxTextures:M,maxVertexTextures:T,maxTextureSize:A,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:P,maxVaryings:I,maxFragmentUniforms:C,maxSamples:D,samples:F}}function Op(e){let r=this,a=null,l=0,h=!1,u=!1,d=new nn,f=new Wt,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,x){let M=_.length!==0||x||l!==0||h;return h=x,l=_.length,M},this.beginShadows=function(){u=!0,v(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(_,x){a=v(_,x,0)},this.setState=function(_,x,M){let{clippingPlanes:T,clipIntersection:A,clipShadows:y}=_,S=e.get(_);if(!h||T===null||T.length===0||u&&!y)if(u)v(null);else m();else{let P=u?0:l,I=P*4,C=S.clippingState||null;p.value=C,C=v(T,x,I,M);for(let D=0;D!==I;++D)C[D]=a[D];S.clippingState=C,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=P}};function m(){if(p.value!==a)p.value=a,p.needsUpdate=l>0;r.numPlanes=l,r.numIntersection=0}function v(_,x,M,T){let A=_!==null?_.length:0,y=null;if(A!==0){if(y=p.value,T!==!0||y===null){let S=M+A*4,P=x.matrixWorldInverse;if(f.getNormalMatrix(P),y===null||y.length<S)y=new Float32Array(S);for(let I=0,C=M;I!==A;++I,C+=4)d.copy(_[I]).applyMatrix4(P,f),d.normal.toArray(y,C),y[C+3]=d.constant}p.value=y,p.needsUpdate=!0}return r.numPlanes=A,r.numIntersection=0,y}}class Wr extends an{constructor(e=1,r={}){super(e,e,r);this.isWebGLCubeRenderTarget=!0;let a={width:e,height:e,depth:1},l=[a,a,a,a,a,a];this.texture=new Cr(l),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,r){this.texture.type=r.type,this.texture.colorSpace=r.colorSpace,this.texture.generateMipmaps=r.generateMipmaps,this.texture.minFilter=r.minFilter,this.texture.magFilter=r.magFilter;let a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Xi(5,5,5),h=new on({name:"CubemapFromEquirect",uniforms:fi(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:He,blending:ai});h.uniforms.tEquirect.value=r;let u=new Ee(l,h),d=r.minFilter;if(r.minFilter===Vn)r.minFilter=sn;return new ws(1,10,this).update(e,u),r.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,r=!0,a=!0,l=!0){let h=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(r,a,l);e.setRenderTarget(h)}}var sh=256,Bp=3,zp=20,Ah=256,Rh=16,kp=3,Hp=new H,Gp=new Gt;class Gr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ws(1,10,null),this._boxMesh=new Ee(new Xi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,r=0,a=0.1,l=100,h={}){let{size:u=256,position:d=Hp}=h,f=this._renderer;this._setSize(u);let p=this._allocateTarget(),m=this._getSourceTarget(!0);if(r>0)m.texture.mipmapsAutoUpdate=!1;let{autoClear:v,autoClearColor:_,autoClearDepth:x,autoClearStencil:M}=f,T=e.background;if(f.autoClear=!0,f.autoClearColor=!0,f.autoClearDepth=!0,f.autoClearStencil=!0,T===null)e.background=f.getClearColor(Gp);let A=new ws(a,l,m);if(A.position.copy(d),A.update(f,e),f.autoClear=v,f.autoClearColor=_,f.autoClearDepth=x,f.autoClearStencil=M,e.background=T,r>0)m.texture.mipmapsAutoUpdate=!0,this._blur(p,r);return this._applyPMREM(p),p}fromEquirectangular(e,r=null){return this._fromTexture(e,r)}fromCubemap(e,r=null){return this._fromTexture(e,r)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=oh(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=ah(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(e,r){return r>0?1-Math.sqrt(1-e/r):0}_setSize(e){this._cubeSize=Math.max(sh,So(e))}_fromTexture(e,r){if(e.mapping===us||e.mapping===Gi)this._setSize(e.image.length===0?sh:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let a=r||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(a),a}_allocateTarget(){let e=this._cubeSize,r=rh(e,!1,!1),a=Math.log2(e)-Bp;for(let l=0;l<=a;l++)r.texture.mipmaps.push({width:e>>l,height:e>>l});return r.texture.name="PMREM",r.texture.isPMREMTexture=!0,r}_getSourceTarget(e=!1){let r=this._cubeSize,a=this._sourceTarget;if(a===null||a.width!==r||e&&a.depthBuffer===!1){if(a!==null)a.dispose();this._sourceTarget=rh(r,!0,e)}return this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,r,a){let l=this._boxMesh,h=this._cubeCamera;l.material=a,h.renderTarget=e,h.activeMipmapLevel=r;let u=e.width>>r;e.viewport.set(0,0,u,u),h.update(this._renderer,l),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let r;if(e.mapping===us||e.mapping===Gi){if(this._cubemapMaterial===null)this._cubemapMaterial=oh();r=this._cubemapMaterial,r.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=ah();r=this._equirectMaterial}r.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,r)}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=Wp(),this._integrationMaterial=Vp();let r=this._cubeSize,a=e.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;let h=this._integrationMaterial.uniforms;h.envMap.value=this._sourceTarget.texture,h.sourceLod.value=Math.log2(r/Rh);for(let u=0;u<=a;u++){let d=Gr.lodToRoughness(u,a);if(u>a-kp)h.roughness.value=d,this._renderCube(e,u,this._integrationMaterial);else{let f=d>0?Math.log2(r)+0.5*Math.log2(6/(Ah*Math.pow(d,4)))+0.5:0;l.roughness.value=d,l.lodBias.value=f,this._renderCube(e,u,this._ggxMaterial)}}}_blur(e,r){if(this._blurMaterial===null)this._blurMaterial=Xp();let a=this._blurMaterial,l=a.uniforms,h=this._sourceTarget;l.sigma.value=Math.min(r,Math.PI)/Math.SQRT2,l.envMap.value=h.texture,this._renderCube(e,0,a),l.envMap.value=e.texture,this._renderCube(h,0,a)}}function rh(e,r,a){return new Wr(e,{minFilter:Vn,generateMipmaps:r,type:xn,colorSpace:fo,depthBuffer:a})}function Is(e,r,a){return new on({name:e,uniforms:r,vertexShader:Yt.cube_vert,fragmentShader:a,side:He,blending:ai,depthTest:!1,depthWrite:!1})}function Wp(){return Is("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function qp(e){let r=new WeakMap,a=new WeakMap,l=null;function h(x,M=!1){if(x===null||x===void 0)return null;if(M)return d(x);return u(x)}function u(x){if(x&&x.isTexture){let M=x.mapping;if(M===ur||M===dr)if(r.has(x)){let T=r.get(x).texture;return f(T,x.mapping)}else{let T=x.image;if(T&&T.height>0){let A=new Wr(T.height);return A.fromEquirectangularTexture(e,x),r.set(x,A),x.addEventListener("dispose",m),f(A.texture,x.mapping)}else return null}}return x}function d(x){if(x&&x.isTexture&&x.isPMREMTexture!==!0){let M=x.mapping,T=M===ur||M===dr,A=M===us||M===Gi;if(T||A){let y=a.get(x),S=y!==void 0?y.texture.pmremVersion:0;if(x.isRenderTargetTexture&&x.pmremVersion!==S){if(l===null)l=new Gr(e);return y=T?l.fromEquirectangular(x,y):l.fromCubemap(x,y),y.texture.pmremVersion=x.pmremVersion,a.set(x,y),y.texture}else if(y!==void 0)return y.texture;else{let P=x.image;if(T&&P&&P.height>0||A&&P&&p(P)){if(l===null)l=new Gr(e);return y=T?l.fromEquirectangular(x):l.fromCubemap(x),y.texture.pmremVersion=x.pmremVersion,a.set(x,y),x.addEventListener("dispose",v),y.texture}else return null}}}return x}function f(x,M){if(M===ur)x.mapping=us;else if(M===dr)x.mapping=Gi;return x}function p(x){let M=0,T=6;for(let A=0;A<T;A++)if(x[A]!==void 0)M++;return M===T}function m(x){let M=x.target;M.removeEventListener("dispose",m);let T=r.get(M);if(T!==void 0)r.delete(M),T.dispose()}function v(x){let M=x.target;M.removeEventListener("dispose",v);let T=a.get(M);if(T!==void 0)a.delete(M),T.dispose()}function _(){if(r=new WeakMap,a=new WeakMap,l!==null)l.dispose(),l=null}return{get:h,dispose:_}}function Yp(e){let r={};function a(l){if(r[l]!==void 0)return r[l];let h=e.getExtension(l);return r[l]=h,h}return{has:function(l){return a(l)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(l){let h=a(l);if(h===null)is("WebGLRenderer: "+l+" extension not supported.");return h}}}function Zp(e,r,a,l){let h={},u=new WeakMap,d=new FinalizationRegistry((T)=>delete h[T]);function f(T){p(T.target)}function p(T){if(T.index!==null)r.remove(T.index);for(let y in T.attributes)r.remove(T.attributes[y]);T.removeEventListener("dispose",f),delete h[T.id],d.unregister(T);let A=u.get(T);if(A)r.remove(A),u.delete(T);if(l.releaseStatesOfGeometry(T),T.isInstancedBufferGeometry===!0)delete T._maxInstanceCount;a.memory.geometries--}function m(T,A){if(h[A.id]!==void 0)return A;return A.addEventListener("dispose",f),h[A.id]=new WeakRef(A),d.register(A,A.id,A),a.memory.geometries++,A}function v(T){let A=T.attributes;for(let y in A)r.update(A[y],e.ARRAY_BUFFER)}function _(T){let A=T.index,y=T.attributes.position,S=0;if(y===void 0)return;let P=A!==null?A.array.length:y.array.length/3-1,C=new(y.count>=65535?Tr:Er)(Math.ceil(P/3)*6,1),D=C.array;if(A!==null){let b=A.array;S=A.version;for(let w=0,B=0;w<P;w+=3){let Q=b[w+0],z=b[w+1],J=b[w+2];D[B++]=Q,D[B++]=z,D[B++]=z,D[B++]=J,D[B++]=J,D[B++]=Q}}else{S=y.version;for(let b=0,w=0;b<P;b+=3){let B=b+0,Q=b+1,z=b+2;D[w++]=B,D[w++]=Q,D[w++]=Q,D[w++]=z,D[w++]=z,D[w++]=B}}C.version=S;let F=u.get(T);if(F)r.remove(F);u.set(T,C)}function x(T){let A=u.get(T);if(A){let y=T.index;if(y!==null){if(A.version<y.version)_(T)}}else _(T);return u.get(T)}function M(){for(let T in h){let A=h[T].deref();if(A!==void 0)p(A)}}return{get:m,update:v,getWireframeAttribute:x,dispose:M}}function Jp(e,r,a){let l;function h(_){l=_}let u,d;function f(_){u=_.type,d=_.bytesPerElement}function p(_,x){e.drawElements(l,x,u,_*d),a.update(x,l,1)}function m(_,x,M){if(M===0)return;e.drawElementsInstanced(l,x,u,_*d,M),a.update(x,l,M)}function v(_,x,M){if(M===0)return;r.get("WEBGL_multi_draw").multiDrawElementsWEBGL(l,x,0,u,_,0,M);let A=0;for(let y=0;y<M;y++)A+=x[y];a.update(A,l,1)}this.setMode=h,this.setIndex=f,this.render=p,this.renderInstances=m,this.renderMultiDraw=v}function $p(e){let r={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function l(u,d,f){switch(a.calls++,d){case e.TRIANGLES:a.triangles+=f*(u/3);break;case e.LINES:a.lines+=f*(u/2);break;case e.LINE_STRIP:a.lines+=f*(u-1);break;case e.LINE_LOOP:a.lines+=f*u;break;case e.POINTS:a.points+=f*u;break;default:zt("WebGLInfo: Unknown draw mode:",d);break}}function h(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:r,render:a,programs:null,autoReset:!0,reset:h,update:l}}function Kp(e,r,a){let l=new WeakMap,h=new pe;function u(d,f,p){let m=d.morphTargetInfluences,v=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,_=v!==void 0?v.length:0,x=l.get(f);if(x===void 0||x.count!==_){let B=function(){b.dispose(),l.delete(f),f.removeEventListener("dispose",B)};if(x!==void 0)x.texture.dispose();let M=f.morphAttributes.position!==void 0,T=f.morphAttributes.normal!==void 0,A=f.morphAttributes.color!==void 0,y=f.morphAttributes.position||[],S=f.morphAttributes.normal||[],P=f.morphAttributes.color||[],I=0;if(M===!0)I=1;if(T===!0)I=2;if(A===!0)I=3;let C=f.attributes.position.count*I,D=1;if(C>r.maxTextureSize)D=Math.ceil(C/r.maxTextureSize),C=r.maxTextureSize;let F=new Float32Array(C*D*4*_),b=new Mr(F,C,D,_);b.type=Ln,b.needsUpdate=!0;let w=I*4;for(let Q=0;Q<_;Q++){let z=y[Q],J=S[Q],lt=P[Q],U=C*D*4*Q;for(let it=0;it<z.count;it++){let st=it*w;if(M===!0)h.fromBufferAttribute(z,it),F[U+st+0]=h.x,F[U+st+1]=h.y,F[U+st+2]=h.z,F[U+st+3]=0;if(T===!0)h.fromBufferAttribute(J,it),F[U+st+4]=h.x,F[U+st+5]=h.y,F[U+st+6]=h.z,F[U+st+7]=0;if(A===!0)h.fromBufferAttribute(lt,it),F[U+st+8]=h.x,F[U+st+9]=h.y,F[U+st+10]=h.z,F[U+st+11]=lt.itemSize===4?h.w:1}}x={count:_,texture:b,size:new Dt(C,D)},l.set(f,x),f.addEventListener("dispose",B)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(e,"morphTexture",d.morphTexture,a);else{let M=0;for(let A=0;A<m.length;A++)M+=m[A];let T=f.morphTargetsRelative?1:1-M;p.getUniforms().setValue(e,"morphTargetBaseInfluence",T),p.getUniforms().setValue(e,"morphTargetInfluences",m)}p.getUniforms().setValue(e,"morphTargetsTexture",x.texture,a),p.getUniforms().setValue(e,"morphTargetsTextureSize",x.size)}return{update:u}}function jp(e,r,a,l,h){let u=new WeakMap;function d(m){let v=h.render.frame,_=m.geometry,x=r.get(m,_);if(u.get(x)!==v)r.update(x),u.set(x,v);if(m.isInstancedMesh){if(m.hasEventListener("dispose",p)===!1)m.addEventListener("dispose",p);if(u.get(m)!==v){if(a.update(m.instanceMatrix,e.ARRAY_BUFFER),m.instanceColor!==null)a.update(m.instanceColor,e.ARRAY_BUFFER);u.set(m,v)}}if(m.isSkinnedMesh){let M=m.skeleton;if(u.get(M)!==v)M.update(),u.set(M,v)}return x}function f(){u=new WeakMap}function p(m){let v=m.target;if(v.removeEventListener("dispose",p),l.releaseStatesOfObject(v),a.remove(v.instanceMatrix),v.instanceColor!==null)a.remove(v.instanceColor)}return{update:d,dispose:f}}var Qp={[ba]:"LINEAR_TONE_MAPPING",[Ea]:"REINHARD_TONE_MAPPING",[Ta]:"CINEON_TONE_MAPPING",[hs]:"ACES_FILMIC_TONE_MAPPING",[Aa]:"AGX_TONE_MAPPING",[Ra]:"NEUTRAL_TONE_MAPPING",[wa]:"CUSTOM_TONE_MAPPING"};function tm(e,r,a,l,h,u){let d=new an(r,a,{type:e,depthBuffer:h,stencilBuffer:u,samples:l?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),f=null,p=null,m=null,v=new De;v.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),v.setAttribute("uv",new xe([0,2,0,0,2,0],2));let _=new Io({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),x=new Ee(v,_),M=new Vo(-1,1,1,-1,0,1),T=null,A=null,y=!1,S,P=null,I=[],C=!1;this.setSize=function(D,F){if(d.setSize(D,F),f!==null)f.setSize(D,F);if(p!==null)p.setSize(D,F);for(let b=0;b<I.length;b++){let w=I[b];if(w.setSize)w.setSize(D,F)}},this.setEffects=function(D){I=D,C=I.length>0&&I[0].isRenderPass===!0;let{width:F,height:b}=d;if(I.length>0&&f===null)f=new an(F,b,{type:xn,depthBuffer:!1,stencilBuffer:!1}),p=new an(F,b,{type:xn,depthBuffer:!1,stencilBuffer:!1});let w=h===!0&&I.some((B)=>B.needsDepthTexture===!0);if(w!==(d.depthTexture!==null)){if(w===!0&&m===null){if(m=new $n(F,b),u===!0)m.format=qn,m.type=oi}d.dispose(),d.depthTexture=w?m:null,d.resolveDepthBuffer=w,d.storeMultisampledDepthBuffer=w}for(let B=0;B<I.length;B++){let Q=I[B];if(Q.setSize)Q.setSize(F,b);if(w&&Q.needsDepthTexture===!0&&Q.setDepthTexture)Q.setDepthTexture(m)}},this.begin=function(D,F){if(y)return!1;if(D.toneMapping===_n&&I.length===0)return!1;if(P=F,F!==null){let{width:b,height:w}=F;if(d.width!==b||d.height!==w)this.setSize(b,w)}if(C===!1)D.setRenderTarget(d);return S=D.toneMapping,D.toneMapping=_n,!0},this.hasRenderPass=function(){return C},this.end=function(D,F){D.toneMapping=S,y=!0;let b=d,w=f;for(let B=0;B<I.length;B++){let Q=I[B];if(Q.enabled===!1)continue;if(Q.render(D,w,b,F),Q.needsSwap!==!1)b=w,w=w===f?p:f}if(T!==D.outputColorSpace||A!==D.toneMapping){if(T=D.outputColorSpace,A=D.toneMapping,_.defines={},jt.getTransfer(T)===ce)_.defines.SRGB_TRANSFER="";let B=Qp[A];if(B)_.defines[B]="";_.needsUpdate=!0}_.uniforms.tDiffuse.value=b.texture,D.setRenderTarget(P),D.render(x,M),P=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){if(d.dispose(),f!==null)f.dispose();if(p!==null)p.dispose();v.dispose(),_.dispose()}}var Ch=new Ie,Ph=new $n(1,1),Ih=new Ir(1),Lh=new Mr,Dh=new Ao,Nh=new Cr,lh=[],ch=[],hh=new Float32Array(16),uh=new Float32Array(9),dh=new Float32Array(4);function Yi(e,r,a){let l=e[0];if(l<=0||l>0)return e;let h=r*a,u=lh[h];if(u===void 0)u=new Float32Array(h),lh[h]=u;if(r!==0){l.toArray(u,0);for(let d=1,f=0;d!==r;++d)f+=a,e[d].toArray(u,f)}return u}function Te(e,r){if(e.length!==r.length)return!1;for(let a=0,l=e.length;a<l;a++)if(e[a]!==r[a])return!1;return!0}function we(e,r){for(let a=0,l=r.length;a<l;a++)e[a]=r[a]}function Vr(e,r){let a=ch[r];if(a===void 0)a=new Int32Array(r),ch[r]=a;for(let l=0;l!==r;++l)a[l]=e.allocateTextureUnit();return a}function em(e,r){let a=this.cache;if(a[0]===r)return;e.uniform1f(this.addr,r),a[0]=r}function nm(e,r){let a=this.cache;if(r.x!==void 0){if(a[0]!==r.x||a[1]!==r.y)e.uniform2f(this.addr,r.x,r.y),a[0]=r.x,a[1]=r.y}else{if(Te(a,r))return;e.uniform2fv(this.addr,r),we(a,r)}}function im(e,r){let a=this.cache;if(r.x!==void 0){if(a[0]!==r.x||a[1]!==r.y||a[2]!==r.z)e.uniform3f(this.addr,r.x,r.y,r.z),a[0]=r.x,a[1]=r.y,a[2]=r.z}else if(r.r!==void 0){if(a[0]!==r.r||a[1]!==r.g||a[2]!==r.b)e.uniform3f(this.addr,r.r,r.g,r.b),a[0]=r.r,a[1]=r.g,a[2]=r.b}else{if(Te(a,r))return;e.uniform3fv(this.addr,r),we(a,r)}}function sm(e,r){let a=this.cache;if(r.x!==void 0){if(a[0]!==r.x||a[1]!==r.y||a[2]!==r.z||a[3]!==r.w)e.uniform4f(this.addr,r.x,r.y,r.z,r.w),a[0]=r.x,a[1]=r.y,a[2]=r.z,a[3]=r.w}else{if(Te(a,r))return;e.uniform4fv(this.addr,r),we(a,r)}}function rm(e,r){let a=this.cache,l=r.elements;if(l===void 0){if(Te(a,r))return;e.uniformMatrix2fv(this.addr,!1,r),we(a,r)}else{if(Te(a,l))return;dh.set(l),e.uniformMatrix2fv(this.addr,!1,dh),we(a,l)}}function am(e,r){let a=this.cache,l=r.elements;if(l===void 0){if(Te(a,r))return;e.uniformMatrix3fv(this.addr,!1,r),we(a,r)}else{if(Te(a,l))return;uh.set(l),e.uniformMatrix3fv(this.addr,!1,uh),we(a,l)}}function om(e,r){let a=this.cache,l=r.elements;if(l===void 0){if(Te(a,r))return;e.uniformMatrix4fv(this.addr,!1,r),we(a,r)}else{if(Te(a,l))return;hh.set(l),e.uniformMatrix4fv(this.addr,!1,hh),we(a,l)}}function lm(e,r){let a=this.cache;if(a[0]===r)return;e.uniform1i(this.addr,r),a[0]=r}function cm(e,r){let a=this.cache;if(r.x!==void 0){if(a[0]!==r.x||a[1]!==r.y)e.uniform2i(this.addr,r.x,r.y),a[0]=r.x,a[1]=r.y}else{if(Te(a,r))return;e.uniform2iv(this.addr,r),we(a,r)}}function hm(e,r){let a=this.cache;if(r.x!==void 0){if(a[0]!==r.x||a[1]!==r.y||a[2]!==r.z)e.uniform3i(this.addr,r.x,r.y,r.z),a[0]=r.x,a[1]=r.y,a[2]=r.z}else{if(Te(a,r))return;e.uniform3iv(this.addr,r),we(a,r)}}function um(e,r){let a=this.cache;if(r.x!==void 0){if(a[0]!==r.x||a[1]!==r.y||a[2]!==r.z||a[3]!==r.w)e.uniform4i(this.addr,r.x,r.y,r.z,r.w),a[0]=r.x,a[1]=r.y,a[2]=r.z,a[3]=r.w}else{if(Te(a,r))return;e.uniform4iv(this.addr,r),we(a,r)}}function dm(e,r){let a=this.cache;if(a[0]===r)return;e.uniform1ui(this.addr,r),a[0]=r}function fm(e,r){let a=this.cache;if(r.x!==void 0){if(a[0]!==r.x||a[1]!==r.y)e.uniform2ui(this.addr,r.x,r.y),a[0]=r.x,a[1]=r.y}else{if(Te(a,r))return;e.uniform2uiv(this.addr,r),we(a,r)}}function pm(e,r){let a=this.cache;if(r.x!==void 0){if(a[0]!==r.x||a[1]!==r.y||a[2]!==r.z)e.uniform3ui(this.addr,r.x,r.y,r.z),a[0]=r.x,a[1]=r.y,a[2]=r.z}else{if(Te(a,r))return;e.uniform3uiv(this.addr,r),we(a,r)}}function mm(e,r){let a=this.cache;if(r.x!==void 0){if(a[0]!==r.x||a[1]!==r.y||a[2]!==r.z||a[3]!==r.w)e.uniform4ui(this.addr,r.x,r.y,r.z,r.w),a[0]=r.x,a[1]=r.y,a[2]=r.z,a[3]=r.w}else{if(Te(a,r))return;e.uniform4uiv(this.addr,r),we(a,r)}}function Xr(e){if(e.version===0)e.compareFunction=_o,e.needsUpdate=!0;return e}function gm(e,r,a){let l=this.cache,h=a.allocateTextureUnit();if(l[0]!==h)e.uniform1i(this.addr,h),l[0]=h;let u;if(this.type===e.SAMPLER_2D_SHADOW)u=Xr(Ph);else u=Ch;a.setTexture2D(r||u,h)}function _m(e,r,a){let l=this.cache,h=a.allocateTextureUnit();if(l[0]!==h)e.uniform1i(this.addr,h),l[0]=h;a.setTexture3D(r||Dh,h)}function xm(e,r,a){let l=this.cache,h=a.allocateTextureUnit();if(l[0]!==h)e.uniform1i(this.addr,h),l[0]=h;let u;if(this.type===e.SAMPLER_CUBE_SHADOW)u=Xr(Ih);else u=Nh;a.setTextureCube(r||u,h)}function vm(e,r,a){let l=this.cache,h=a.allocateTextureUnit();if(l[0]!==h)e.uniform1i(this.addr,h),l[0]=h;a.setTexture2DArray(r||Lh,h)}function ym(e){switch(e){case 5126:return em;case 35664:return nm;case 35665:return im;case 35666:return sm;case 35674:return rm;case 35675:return am;case 35676:return om;case 5124:case 35670:return lm;case 35667:case 35671:return cm;case 35668:case 35672:return hm;case 35669:case 35673:return um;case 5125:return dm;case 36294:return fm;case 36295:return pm;case 36296:return mm;case 35678:case 36198:case 36298:case 36306:case 35682:return gm;case 35679:case 36299:case 36307:return _m;case 35680:case 36300:case 36308:case 36293:return xm;case 36289:case 36303:case 36311:case 36292:return vm}}function Sm(e,r){e.uniform1fv(this.addr,r)}function Mm(e,r){let a=Yi(r,this.size,2);e.uniform2fv(this.addr,a)}function bm(e,r){let a=Yi(r,this.size,3);e.uniform3fv(this.addr,a)}function Em(e,r){let a=Yi(r,this.size,4);e.uniform4fv(this.addr,a)}function Tm(e,r){let a=Yi(r,this.size,4);e.uniformMatrix2fv(this.addr,!1,a)}function wm(e,r){let a=Yi(r,this.size,9);e.uniformMatrix3fv(this.addr,!1,a)}function Am(e,r){let a=Yi(r,this.size,16);e.uniformMatrix4fv(this.addr,!1,a)}function Rm(e,r){e.uniform1iv(this.addr,r)}function Cm(e,r){e.uniform2iv(this.addr,r)}function Pm(e,r){e.uniform3iv(this.addr,r)}function Im(e,r){e.uniform4iv(this.addr,r)}function Lm(e,r){e.uniform1uiv(this.addr,r)}function Dm(e,r){e.uniform2uiv(this.addr,r)}function Nm(e,r){e.uniform3uiv(this.addr,r)}function Um(e,r){e.uniform4uiv(this.addr,r)}function Fm(e,r,a){let l=this.cache,h=r.length,u=Vr(a,h);if(!Te(l,u))e.uniform1iv(this.addr,u),we(l,u);let d;if(this.type===e.SAMPLER_2D_SHADOW)d=Xr(Ph);else d=Ch;for(let f=0;f!==h;++f)a.setTexture2D(r[f]||d,u[f])}function Om(e,r,a){let l=this.cache,h=r.length,u=Vr(a,h);if(!Te(l,u))e.uniform1iv(this.addr,u),we(l,u);for(let d=0;d!==h;++d)a.setTexture3D(r[d]||Dh,u[d])}function Bm(e,r,a){let l=this.cache,h=r.length,u=Vr(a,h);if(!Te(l,u))e.uniform1iv(this.addr,u),we(l,u);let d;if(this.type===e.SAMPLER_CUBE_SHADOW)d=Xr(Ih);else d=Nh;for(let f=0;f!==h;++f)a.setTextureCube(r[f]||d,u[f])}function zm(e,r,a){let l=this.cache,h=r.length,u=Vr(a,h);if(!Te(l,u))e.uniform1iv(this.addr,u),we(l,u);for(let d=0;d!==h;++d)a.setTexture2DArray(r[d]||Lh,u[d])}function km(e){switch(e){case 5126:return Sm;case 35664:return Mm;case 35665:return bm;case 35666:return Em;case 35674:return Tm;case 35675:return wm;case 35676:return Am;case 5124:case 35670:return Rm;case 35667:case 35671:return Cm;case 35668:case 35672:return Pm;case 35669:case 35673:return Im;case 5125:return Lm;case 36294:return Dm;case 36295:return Nm;case 36296:return Um;case 35678:case 36198:case 36298:case 36306:case 35682:return Fm;case 35679:case 36299:case 36307:return Om;case 35680:case 36300:case 36308:case 36293:return Bm;case 36289:case 36303:case 36311:case 36292:return zm}}class Uh{constructor(e,r,a){this.id=e,this.addr=a,this.cache=[],this.type=r.type,this.setValue=ym(r.type)}}class Fh{constructor(e,r,a){this.id=e,this.addr=a,this.cache=[],this.type=r.type,this.size=r.size,this.setValue=km(r.type)}}class Oh{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,r,a){let l=this.seq;for(let h=0,u=l.length;h!==u;++h){let d=l[h];d.setValue(e,r[d.id],a)}}}var Jo=/(\w+)(\])?(\[|\.)?/g;function fh(e,r){e.seq.push(r),e.map[r.id]=r}function Hm(e,r,a){let l=e.name,h=l.length;Jo.lastIndex=0;while(!0){let u=Jo.exec(l),d=Jo.lastIndex,f=u[1],p=u[2]==="]",m=u[3];if(p)f=f|0;if(m===void 0||m==="["&&d+2===h){fh(a,m===void 0?new Uh(f,e,r):new Fh(f,e,r));break}else{let _=a.map[f];if(_===void 0)_=new Oh(f),fh(a,_);a=_}}}class Ps{constructor(e,r){this.seq=[],this.map={};let a=e.getProgramParameter(r,e.ACTIVE_UNIFORMS);for(let u=0;u<a;++u){let d=e.getActiveUniform(r,u),f=e.getUniformLocation(r,d.name);Hm(d,f,this)}let l=[],h=[];for(let u of this.seq)if(u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW)l.push(u);else h.push(u);if(l.length>0)this.seq=l.concat(h)}setValue(e,r,a,l){let h=this.map[r];if(h!==void 0)h.setValue(e,a,l)}setOptional(e,r,a){let l=r[a];if(l!==void 0)this.setValue(e,a,l)}static upload(e,r,a,l){for(let h=0,u=r.length;h!==u;++h){let d=r[h],f=a[d.id];if(f.needsUpdate!==!1)d.setValue(e,f.value,l)}}static seqWithValue(e,r){let a=[];for(let l=0,h=e.length;l!==h;++l){let u=e[l];if(u.id in r)a.push(u)}return a}}function ph(e,r,a){let l=e.createShader(r);return e.shaderSource(l,a),e.compileShader(l),l}var Gm=37297,Wm=0;function Vm(e,r){let a=e.split(`
`),l=[],h=Math.max(r-6,0),u=Math.min(r+6,a.length);for(let d=h;d<u;d++){let f=d+1;l.push(`${f===r?">":" "} ${f}: ${a[d]}`)}return l.join(`
`)}var mh=new Wt;function Xm(e){jt._getMatrix(mh,jt.workingColorSpace,e);let r=`mat3( ${mh.elements.map((a)=>a.toFixed(4))} )`;switch(jt.getTransfer(e)){case po:return[r,"LinearTransferOETF"];case ce:return[r,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",e),[r,"LinearTransferOETF"]}}function gh(e,r,a){let l=e.getShaderParameter(r,e.COMPILE_STATUS),u=(e.getShaderInfoLog(r)||"").trim();if(l&&u==="")return"";let d=/ERROR: 0:(\d+)/.exec(u);if(d){let f=parseInt(d[1]);return a.toUpperCase()+`

`+u+`

`+Vm(e.getShaderSource(r),f)}else return u}function qm(e,r){let a=Xm(r);return[`vec4 ${e}( vec4 value ) {`,`	return ${a[1]}( vec4( ${a[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ym={[ba]:"Linear",[Ea]:"Reinhard",[Ta]:"Cineon",[hs]:"ACESFilmic",[Aa]:"AgX",[Ra]:"Neutral",[wa]:"Custom"};function Zm(e,r){let a=Ym[r];if(a===void 0)return Bt("WebGLProgram: Unsupported toneMapping:",r),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}var Hr=new H;function Jm(){jt.getLuminanceCoefficients(Hr);let e=Hr.x.toFixed(4),r=Hr.y.toFixed(4),a=Hr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${r}, ${a} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function $m(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cs).join(`
`)}function Km(e){let r=[];for(let a in e){let l=e[a];if(l===!1)continue;r.push("#define "+a+" "+l)}return r.join(`
`)}function jm(e,r){let a={},l=e.getProgramParameter(r,e.ACTIVE_ATTRIBUTES);for(let h=0;h<l;h++){let u=e.getActiveAttrib(r,h),d=u.name,f=1;if(u.type===e.FLOAT_MAT2)f=2;if(u.type===e.FLOAT_MAT3)f=3;if(u.type===e.FLOAT_MAT4)f=4;a[d]={type:u.type,location:e.getAttribLocation(r,d),locationSize:f}}return a}function Cs(e){return e!==""}function _h(e,r){let a=r.numSpotLightShadows+r.numSpotLightMaps-r.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,r.numSunLights).replace(/NUM_DIR_LIGHTS/g,r.numDirLights).replace(/NUM_SPOT_LIGHTS/g,r.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,r.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,r.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,r.numPointLights).replace(/NUM_HEMI_LIGHTS/g,r.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,r.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,r.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,r.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,r.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,r.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,r.numLightProbeGrids)}function xh(e,r){return e.replace(/NUM_CLIPPING_PLANES/g,r.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,r.numClippingPlanes-r.numClipIntersection)}var Qm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ko(e){return e.replace(Qm,tg)}function tg(e,r){let a=Yt[r];if(a===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+r+">");return Ko(a)}var eg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vh(e){return e.replace(eg,ng)}function ng(e,r,a,l){let h="";for(let u=parseInt(r);u<parseInt(a);u++)h+=l.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return h}function yh(e){let r=`precision ${e.precision} float;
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
	`;if(e.precision==="highp")r+=`
#define HIGH_PRECISION`;else if(e.precision==="mediump")r+=`
#define MEDIUM_PRECISION`;else if(e.precision==="lowp")r+=`
#define LOW_PRECISION`;return r}var ig={[ls]:"SHADOWMAP_TYPE_PCF",[ki]:"SHADOWMAP_TYPE_VSM"};function sg(e){return ig[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rg={[Gi]:"ENVMAP_MODE_REFRACTION"};function ag(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return rg[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var og={[Ac]:"ENVMAP_BLENDING_MULTIPLY",[Rc]:"ENVMAP_BLENDING_MIX",[Cc]:"ENVMAP_BLENDING_ADD"};function lg(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return og[e.combine]||"ENVMAP_BLENDING_NONE"}function cg(e,r,a,l){let h=e.getContext(),{defines:u,vertexShader:d,fragmentShader:f}=a,p=sg(a),m=a.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",v=ag(a),_=lg(a),x=$m(a),M=Km(u),T=h.createProgram(),A,y,S=a.glslVersion?"#version "+a.glslVersion+`
`:"";if(a.isRawShaderMaterial){if(A=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,M].filter(Cs).join(`
`),A.length>0)A+=`
`;if(y=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,M].filter(Cs).join(`
`),y.length>0)y+=`
`}else A=[yh(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,M,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+v:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+a.diffuseRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexNormals?"#define HAS_NORMAL":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+p:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Cs).join(`
`),y=[yh(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,M,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+m:"",a.envMap?"#define "+v:"",a.envMap?"#define "+_:"",a.envMapPMREM?"#define ENVMAP_MAX_LOD "+a.envMapMaxLod+".0":"",a.envMapPMREM?"#define ENVMAP_SIZE "+a.envMapSize+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",a.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.retroreflection?"#define USE_RETROREFLECTION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor?"#define USE_COLOR":"",a.vertexAlphas||a.batchingColor?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+p:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==_n?"#define TONE_MAPPING":"",a.toneMapping!==_n?Yt.tonemapping_pars_fragment:"",a.toneMapping!==_n?Zm("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,qm("linearToOutputTexel",a.outputColorSpace),Jm(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(Cs).join(`
`);if(d=Ko(d),d=_h(d,a),d=xh(d,a),f=Ko(f),f=_h(f,a),f=xh(f,a),d=vh(d),f=vh(f),a.isRawShaderMaterial!==!0)S=`#version 300 es
`,A=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,y=["#define varying in",a.glslVersion===xo?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===xo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y;let P=S+A+d,I=S+y+f,C=ph(h,h.VERTEX_SHADER,P),D=ph(h,h.FRAGMENT_SHADER,I);if(h.attachShader(T,C),h.attachShader(T,D),a.index0AttributeName!==void 0)h.bindAttribLocation(T,0,a.index0AttributeName);else if(a.hasPositionAttribute===!0)h.bindAttribLocation(T,0,"position");h.linkProgram(T);function F(Q){if(e.debug.checkShaderErrors){let z=h.getProgramInfoLog(T)||"",J=h.getShaderInfoLog(C)||"",lt=h.getShaderInfoLog(D)||"",U=z.trim(),it=J.trim(),st=lt.trim(),V=!0,pt=!0;if(h.getProgramParameter(T,h.LINK_STATUS)===!1)if(V=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(h,T,C,D);else{let j=gh(h,C,"vertex"),rt=gh(h,D,"fragment");zt("WebGLProgram: Shader Error "+h.getError()+" - VALIDATE_STATUS "+h.getProgramParameter(T,h.VALIDATE_STATUS)+`

Material Name: `+Q.name+`
Material Type: `+Q.type+`

Program Info Log: `+U+`
`+j+`
`+rt)}else if(U!=="")Bt("WebGLProgram: Program Info Log:",U);else if(it===""||st==="")pt=!1;if(pt)Q.diagnostics={runnable:V,programLog:U,vertexShader:{log:it,prefix:A},fragmentShader:{log:st,prefix:y}}}h.deleteShader(C),h.deleteShader(D),b=new Ps(h,T),w=jm(h,T)}let b;this.getUniforms=function(){if(b===void 0)F(this);return b};let w;this.getAttributes=function(){if(w===void 0)F(this);return w};let B=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(B===!1)B=h.getProgramParameter(T,Gm);return B},this.destroy=function(){l.releaseStatesOfProgram(this),h.deleteProgram(T),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=Wm++,this.cacheKey=r,this.usedTimes=1,this.program=T,this.vertexShader=C,this.fragmentShader=D,this}var hg=0;class Bh{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,r,a){let l=this._getShaderCacheForMaterial(e);if(l.has(r)===!1)l.add(r),r.usedTimes++;if(l.has(a)===!1)l.add(a),a.usedTimes++;return this}remove(e){let r=this.materialCache.get(e);for(let a of r)if(a.usedTimes--,a.usedTimes===0)this.shaderCache.delete(a.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let r=this.materialCache,a=r.get(e);if(a===void 0)a=new Set,r.set(e,a);return a}_getShaderStage(e){let r=this.shaderCache,a=r.get(e);if(a===void 0)a=new zh(e),r.set(e,a);return a}}class zh{constructor(e){this.id=hg++,this.code=e,this.usedTimes=0}}function ug(e){return e===li||e===vr||e===yr}function dg(e,r,a,l,h,u){let d=new ms,f=new Bh,p=new Set,m=[],v=new Map,_=l.logarithmicDepthBuffer,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(b){if(p.add(b),b===0)return"uv";return`uv${b}`}function T(b,w,B,Q,z,J){let lt=Q.fog,U=z.geometry,it=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?Q.environment:null,st=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,V=r.get(b.envMap||it,st),pt=x[b.type],j=l.precision;if(b.precision!==null){if(j=l.getMaxPrecision(b.precision),j!==b.precision)Bt("WebGLProgram.getParameters:",b.precision,"not supported, using",j,"instead.")}let rt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,dt=rt!==void 0?rt.length:0,bt=0;if(U.morphAttributes.position!==void 0)bt=1;if(U.morphAttributes.normal!==void 0)bt=2;if(U.morphAttributes.color!==void 0)bt=3;let at,ht,Et,It;if(pt){let St=Mn[pt];at=St.vertexShader,ht=St.fragmentShader}else{at=b.vertexShader,ht=b.fragmentShader;let St=f.getVertexShaderStage(b),re=f.getFragmentShaderStage(b);f.update(b,St,re),Et=St.id,It=re.id}let Ut=e.getRenderTarget(),Tt=e.state.buffers.depth.getReversed(),kt=z.isInstancedMesh===!0,At=z.isBatchedMesh===!0,Vt=!!b.map,oe=!!b.matcap,Jt=!!V,ue=Jt&&V.isPMREMTexture===!0,me=!!b.aoMap,Ne=!!b.lightMap,We=!!b.bumpMap&&b.wireframe===!1,de=!!b.normalMap,be=!!b.displacementMap,ge=!!b.emissiveMap,ve=!!b.metalnessMap,Ue=!!b.roughnessMap,k=b.anisotropy>0,Ve=b.clearcoat>0,ee=b.diffuseRoughness>0,_e=b.dispersion>0,xt=b.retroreflectivity>0,Qt=b.iridescence>0,Ot=b.sheen>0,Ht=b.transmission>0,ye=k&&!!b.anisotropyMap,R=Ve&&!!b.clearcoatMap,g=Ve&&!!b.clearcoatNormalMap,L=Ve&&!!b.clearcoatRoughnessMap,q=ee&&!!b.diffuseRoughnessMap,Y=Qt&&!!b.iridescenceMap,nt=Qt&&!!b.iridescenceThicknessMap,ct=Ot&&!!b.sheenColorMap,G=Ot&&!!b.sheenRoughnessMap,tt=!!b.specularMap,ot=!!b.specularColorMap,N=!!b.specularIntensityMap,et=Ht&&!!b.transmissionMap,K=Ht&&!!b.thicknessMap,ut=!!b.gradientMap,ft=!!b.alphaMap,_t=b.alphaTest>0,Nt=!!b.alphaHash,Lt=!!b.extensions,yt=_n;if(b.toneMapped){if(Ut===null||Ut.isXRRenderTarget===!0)yt=e.toneMapping}let Ft=ue?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,qt={shaderID:pt,shaderType:b.type,shaderName:b.name,vertexShader:at,fragmentShader:ht,defines:b.defines,customVertexShaderID:Et,customFragmentShaderID:It,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:j,batching:At,batchingColor:At&&z._colorsTexture!==null,instancing:kt,instancingColor:kt&&z.instanceColor!==null,instancingMorph:kt&&z.morphTexture!==null,outputColorSpace:Ut===null?e.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Vt,matcap:oe,envMap:Jt,envMapMode:Jt&&V.mapping,envMapPMREM:ue,envMapMaxLod:ue?Ft.length-1:null,envMapSize:ue?Ft[0].width:null,aoMap:me,lightMap:Ne,bumpMap:We,normalMap:de,displacementMap:be,emissiveMap:ge,normalMapObjectSpace:de&&b.normalMapType===kc,normalMapTangentSpace:de&&b.normalMapType===uo,packedNormalMap:de&&b.normalMapType===uo&&ug(b.normalMap.format),metalnessMap:ve,roughnessMap:Ue,anisotropy:k,anisotropyMap:ye,clearcoat:Ve,clearcoatMap:R,clearcoatNormalMap:g,clearcoatRoughnessMap:L,diffuseRoughness:ee,diffuseRoughnessMap:q,dispersion:_e,retroreflection:xt,iridescence:Qt,iridescenceMap:Y,iridescenceThicknessMap:nt,sheen:Ot,sheenColorMap:ct,sheenRoughnessMap:G,specularMap:tt,specularColorMap:ot,specularIntensityMap:N,transmission:Ht,transmissionMap:et,thicknessMap:K,gradientMap:ut,opaque:b.transparent===!1&&b.blending===cs&&b.alphaToCoverage===!1,alphaMap:ft,alphaTest:_t,alphaHash:Nt,combine:b.combine,mapUv:Vt&&M(b.map.channel),aoMapUv:me&&M(b.aoMap.channel),lightMapUv:Ne&&M(b.lightMap.channel),bumpMapUv:We&&M(b.bumpMap.channel),normalMapUv:de&&M(b.normalMap.channel),displacementMapUv:be&&M(b.displacementMap.channel),emissiveMapUv:ge&&M(b.emissiveMap.channel),metalnessMapUv:ve&&M(b.metalnessMap.channel),roughnessMapUv:Ue&&M(b.roughnessMap.channel),anisotropyMapUv:ye&&M(b.anisotropyMap.channel),clearcoatMapUv:R&&M(b.clearcoatMap.channel),clearcoatNormalMapUv:g&&M(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:L&&M(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:q&&M(b.diffuseRoughnessMap.channel),iridescenceMapUv:Y&&M(b.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&M(b.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&M(b.sheenColorMap.channel),sheenRoughnessMapUv:G&&M(b.sheenRoughnessMap.channel),specularMapUv:tt&&M(b.specularMap.channel),specularColorMapUv:ot&&M(b.specularColorMap.channel),specularIntensityMapUv:N&&M(b.specularIntensityMap.channel),transmissionMapUv:et&&M(b.transmissionMap.channel),thicknessMapUv:K&&M(b.thicknessMap.channel),alphaMapUv:ft&&M(b.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(de||k),vertexNormals:!!U.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!U.attributes.uv&&(Vt||ft),fog:!!lt,useFog:b.fog===!0,fogExp2:!!lt&&lt.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||U.attributes.normal===void 0&&de===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:Tt,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:bt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:J.filter((St)=>St.texture!==null).length,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:b.dithering,shadowMapEnabled:e.shadowMap.enabled&&B.length>0,shadowMapType:e.shadowMap.type,toneMapping:yt,decodeVideoTexture:Vt&&b.map.isVideoTexture===!0&&jt.getTransfer(b.map.colorSpace)===ce,decodeVideoTextureEmissive:ge&&b.emissiveMap.isVideoTexture===!0&&jt.getTransfer(b.emissiveMap.colorSpace)===ce,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===tn,flipSided:b.side===He,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Lt&&b.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&b.extensions.multiDraw===!0||At)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return qt.vertexUv1s=p.has(1),qt.vertexUv2s=p.has(2),qt.vertexUv3s=p.has(3),p.clear(),qt}function A(b){let w=[];if(b.shaderID)w.push(b.shaderID);else w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID);if(b.defines!==void 0)for(let B in b.defines)w.push(B),w.push(b.defines[B]);if(b.isRawShaderMaterial===!1)y(w,b),S(w,b),w.push(e.outputColorSpace);return w.push(b.customProgramCacheKey),w.join()}function y(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapPMREM),b.push(w.envMapMaxLod),b.push(w.envMapSize),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.diffuseRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.numSunLights),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numSunLightShadows),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.numLightProbeGrids),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function S(b,w){if(d.disableAll(),w.instancing)d.enable(0);if(w.instancingColor)d.enable(1);if(w.instancingMorph)d.enable(2);if(w.matcap)d.enable(3);if(w.envMap)d.enable(4);if(w.normalMapObjectSpace)d.enable(5);if(w.normalMapTangentSpace)d.enable(6);if(w.clearcoat)d.enable(7);if(w.iridescence)d.enable(8);if(w.alphaTest)d.enable(9);if(w.vertexColors)d.enable(10);if(w.vertexAlphas)d.enable(11);if(w.vertexUv1s)d.enable(12);if(w.vertexUv2s)d.enable(13);if(w.vertexUv3s)d.enable(14);if(w.vertexTangents)d.enable(15);if(w.anisotropy)d.enable(16);if(w.alphaHash)d.enable(17);if(w.batching)d.enable(18);if(w.dispersion)d.enable(19);if(w.retroreflection)d.enable(24);if(w.diffuseRoughness)d.enable(25);if(w.batchingColor)d.enable(20);if(w.gradientMap)d.enable(21);if(w.packedNormalMap)d.enable(22);if(w.vertexNormals)d.enable(23);if(b.push(d.mask),d.disableAll(),w.fog)d.enable(0);if(w.useFog)d.enable(1);if(w.flatShading)d.enable(2);if(w.logarithmicDepthBuffer)d.enable(3);if(w.reversedDepthBuffer)d.enable(4);if(w.skinning)d.enable(5);if(w.morphTargets)d.enable(6);if(w.morphNormals)d.enable(7);if(w.morphColors)d.enable(8);if(w.premultipliedAlpha)d.enable(9);if(w.shadowMapEnabled)d.enable(10);if(w.doubleSided)d.enable(11);if(w.flipSided)d.enable(12);if(w.useDepthPacking)d.enable(13);if(w.dithering)d.enable(14);if(w.transmission)d.enable(15);if(w.sheen)d.enable(16);if(w.opaque)d.enable(17);if(w.pointsUvs)d.enable(18);if(w.decodeVideoTexture)d.enable(19);if(w.decodeVideoTextureEmissive)d.enable(20);if(w.alphaToCoverage)d.enable(21);if(w.numLightProbeGrids>0)d.enable(22);if(w.hasPositionAttribute)d.enable(23);b.push(d.mask)}function P(b){let w=x[b.type],B;if(w){let Q=Mn[w];B=jc.clone(Q.uniforms)}else B=b.uniforms;return B}function I(b,w){let B=v.get(w);if(B!==void 0)++B.usedTimes;else B=new cg(e,w,b,h),m.push(B),v.set(w,B);return B}function C(b){if(--b.usedTimes===0){let w=m.indexOf(b);m[w]=m[m.length-1],m.pop(),v.delete(b.cacheKey),b.destroy()}}function D(b){f.remove(b)}function F(){f.dispose()}return{getParameters:T,getProgramCacheKey:A,getUniforms:P,acquireProgram:I,releaseProgram:C,releaseShaderCache:D,programs:m,dispose:F}}function fg(){let e=new WeakMap;function r(d){return e.has(d)}function a(d){let f=e.get(d);if(f===void 0)f={},e.set(d,f);return f}function l(d){e.delete(d)}function h(d,f,p){e.get(d)[f]=p}function u(){e=new WeakMap}return{has:r,get:a,remove:l,update:h,dispose:u}}function pg(e,r){if(e.groupOrder!==r.groupOrder)return e.groupOrder-r.groupOrder;else if(e.renderOrder!==r.renderOrder)return e.renderOrder-r.renderOrder;else if(e.material.id!==r.material.id)return e.material.id-r.material.id;else if(e.materialVariant!==r.materialVariant)return e.materialVariant-r.materialVariant;else if(e.z!==r.z)return e.z-r.z;else return e.id-r.id}function Sh(e,r){if(e.groupOrder!==r.groupOrder)return e.groupOrder-r.groupOrder;else if(e.renderOrder!==r.renderOrder)return e.renderOrder-r.renderOrder;else if(e.z!==r.z)return r.z-e.z;else return e.id-r.id}function Mh(){let e=[],r=0,a=[],l=[],h=[];function u(){r=0,a.length=0,l.length=0,h.length=0}function d(x){let M=0;if(x.isInstancedMesh)M+=2;if(x.isSkinnedMesh)M+=1;return M}function f(x,M,T,A,y,S){let P=e[r];if(P===void 0)P={id:x.id,object:x,geometry:M,material:T,materialVariant:d(x),groupOrder:A,renderOrder:x.renderOrder,z:y,group:S},e[r]=P;else P.id=x.id,P.object=x,P.geometry=M,P.material=T,P.materialVariant=d(x),P.groupOrder=A,P.renderOrder=x.renderOrder,P.z=y,P.group=S;return r++,P}function p(x,M,T,A,y,S,P){if(P.reversedDepth===!0)y=-y;let I=f(x,M,T,A,y,S);if(T.transmission>0)l.push(I);else if(T.transparent===!0)h.push(I);else a.push(I)}function m(x,M,T,A,y,S){let P=f(x,M,T,A,y,S);if(T.transmission>0)l.unshift(P);else if(T.transparent===!0)h.unshift(P);else a.unshift(P)}function v(x,M){if(a.length>1)a.sort(x||pg);if(l.length>1)l.sort(M||Sh);if(h.length>1)h.sort(M||Sh)}function _(){for(let x=r,M=e.length;x<M;x++){let T=e[x];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:a,transmissive:l,transparent:h,init:u,push:p,unshift:m,finish:_,sort:v}}function mg(){let e=new WeakMap;function r(l,h){let u=e.get(l),d;if(u===void 0)d=new Mh,e.set(l,[d]);else if(h>=u.length)d=new Mh,u.push(d);else d=u[h];return d}function a(){e=new WeakMap}return{get:r,dispose:a}}function gg(){let e={};return{get:function(r){if(e[r.id]!==void 0)return e[r.id];let a;switch(r.type){case"SunLight":case"DirectionalLight":a={direction:new H,color:new Gt};break;case"SpotLight":a={position:new H,direction:new H,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new H,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":a={direction:new H,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":a={color:new Gt,position:new H,halfWidth:new H,halfHeight:new H};break}return e[r.id]=a,a}}}function _g(){let e={};return{get:function(r){if(e[r.id]!==void 0)return e[r.id];let a;switch(r.type){case"SunLight":case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1000};break}return e[r.id]=a,a}}}var xg=0;function vg(e,r){return(r.castShadow?2:0)-(e.castShadow?2:0)+(r.map?1:0)-(e.map?1:0)}function yg(e){let r=new gg,a=_g(),l={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)l.probe.push(new H);let h=new H,u=new ae,d=new ae;function f(m){let v=0,_=0,x=0;for(let J=0;J<9;J++)l.probe[J].set(0,0,0);let M=0,T=0,A=0,y=0,S=0,P=0,I=0,C=0,D=0,F=0,b=0,w=0,B=0,Q=0;m.sort(vg);for(let J=0,lt=m.length;J<lt;J++){let U=m[J],{color:it,intensity:st,distance:V}=U,pt=null;if(U.shadow&&U.shadow.map)if(U.shadow.map.texture.format===li)pt=U.shadow.map.texture;else pt=U.shadow.map.depthTexture||U.shadow.map.texture;if(U.isAmbientLight)v+=it.r*st,_+=it.g*st,x+=it.b*st;else if(U.isLightProbe){for(let j=0;j<9;j++)l.probe[j].addScaledVector(U.sh.coefficients[j],st);Q++}else if(U.isSunLight){let j=r.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let rt=U.shadow,dt=a.get(U);dt.shadowIntensity=rt.intensity,dt.shadowBias=rt.bias,dt.shadowNormalBias=rt.normalBias,dt.shadowRadius=rt.radius,dt.shadowMapSize.copy(rt.mapSize).multiply(rt.getFrameExtents()),l.sunShadow[T]=dt,l.sunShadowMap[T]=pt;let bt=rt.getViewportCount();for(let at=0;at<bt;at++)l.sunShadowMatrix[A+at]=rt.getMatrix(at),l.sunShadowCascade[A+at]=rt._cascadeData[at];A+=bt,T++}l.sun[M]=j,M++}else if(U.isDirectionalLight){let j=r.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let rt=U.shadow,dt=a.get(U);dt.shadowIntensity=rt.intensity,dt.shadowBias=rt.bias,dt.shadowNormalBias=rt.normalBias,dt.shadowRadius=rt.radius,dt.shadowMapSize=rt.mapSize,l.directionalShadow[y]=dt,l.directionalShadowMap[y]=pt,l.directionalShadowMatrix[y]=U.shadow.matrix,D++}l.directional[y]=j,y++}else if(U.isSpotLight){let j=r.get(U);j.position.setFromMatrixPosition(U.matrixWorld),j.color.copy(it).multiplyScalar(st),j.distance=V,j.coneCos=Math.cos(U.angle),j.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),j.decay=U.decay,l.spot[P]=j;let rt=U.shadow;if(U.map){if(l.spotLightMap[w]=U.map,w++,rt.updateMatrices(U),U.castShadow)B++}if(l.spotLightMatrix[P]=rt.matrix,U.castShadow){let dt=a.get(U);dt.shadowIntensity=rt.intensity,dt.shadowBias=rt.bias,dt.shadowNormalBias=rt.normalBias,dt.shadowRadius=rt.radius,dt.shadowMapSize=rt.mapSize,l.spotShadow[P]=dt,l.spotShadowMap[P]=pt,b++}P++}else if(U.isRectAreaLight){let j=r.get(U);j.color.copy(it).multiplyScalar(st),j.halfWidth.set(U.width*0.5,0,0),j.halfHeight.set(0,U.height*0.5,0),l.rectArea[I]=j,I++}else if(U.isPointLight){let j=r.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),j.distance=U.distance,j.decay=U.decay,U.castShadow){let rt=U.shadow,dt=a.get(U);dt.shadowIntensity=rt.intensity,dt.shadowBias=rt.bias,dt.shadowNormalBias=rt.normalBias,dt.shadowRadius=rt.radius,dt.shadowMapSize=rt.mapSize,dt.shadowCameraNear=rt.camera.near,dt.shadowCameraFar=rt.camera.far,l.pointShadow[S]=dt,l.pointShadowMap[S]=pt,l.pointShadowMatrix[S]=U.shadow.matrix,F++}l.point[S]=j,S++}else if(U.isHemisphereLight){let j=r.get(U);j.skyColor.copy(U.color).multiplyScalar(st),j.groundColor.copy(U.groundColor).multiplyScalar(st),l.hemi[C]=j,C++}}if(I>0)if(e.has("OES_texture_float_linear")===!0)l.rectAreaLTC1=vt.LTC_FLOAT_1,l.rectAreaLTC2=vt.LTC_FLOAT_2;else l.rectAreaLTC1=vt.LTC_HALF_1,l.rectAreaLTC2=vt.LTC_HALF_2;l.ambient[0]=v,l.ambient[1]=_,l.ambient[2]=x;let z=l.hash;if(z.sunLength!==M||z.directionalLength!==y||z.pointLength!==S||z.spotLength!==P||z.rectAreaLength!==I||z.hemiLength!==C||z.numSunShadows!==T||z.numDirectionalShadows!==D||z.numPointShadows!==F||z.numSpotShadows!==b||z.numSpotMaps!==w||z.numLightProbes!==Q)l.sun.length=M,l.directional.length=y,l.spot.length=P,l.rectArea.length=I,l.point.length=S,l.hemi.length=C,l.sunShadow.length=T,l.sunShadowMap.length=T,l.sunShadowMatrix.length=A,l.sunShadowCascade.length=A,l.directionalShadow.length=D,l.directionalShadowMap.length=D,l.directionalShadowMatrix.length=D,l.pointShadow.length=F,l.pointShadowMap.length=F,l.pointShadowMatrix.length=F,l.spotShadow.length=b,l.spotShadowMap.length=b,l.spotLightMatrix.length=b+w-B,l.spotLightMap.length=w,l.numSpotLightShadowsWithMaps=B,l.numLightProbes=Q,z.sunLength=M,z.directionalLength=y,z.pointLength=S,z.spotLength=P,z.rectAreaLength=I,z.hemiLength=C,z.numSunShadows=T,z.numDirectionalShadows=D,z.numPointShadows=F,z.numSpotShadows=b,z.numSpotMaps=w,z.numLightProbes=Q,l.version=xg++}function p(m,v){let _=0,x=0,M=0,T=0,A=0,y=0,S=v.matrixWorldInverse;for(let P=0,I=m.length;P<I;P++){let C=m[P];if(C.isSunLight){let D=l.sun[_];D.direction.setFromMatrixPosition(C.matrixWorld),D.direction.transformDirection(S),_++}else if(C.isDirectionalLight){let D=l.directional[x];D.direction.setFromMatrixPosition(C.matrixWorld),h.setFromMatrixPosition(C.target.matrixWorld),D.direction.sub(h),D.direction.transformDirection(S),x++}else if(C.isSpotLight){let D=l.spot[T];D.position.setFromMatrixPosition(C.matrixWorld),D.position.applyMatrix4(S),D.direction.setFromMatrixPosition(C.matrixWorld),h.setFromMatrixPosition(C.target.matrixWorld),D.direction.sub(h),D.direction.transformDirection(S),T++}else if(C.isRectAreaLight){let D=l.rectArea[A];D.position.setFromMatrixPosition(C.matrixWorld),D.position.applyMatrix4(S),d.identity(),u.copy(C.matrixWorld),u.premultiply(S),d.extractRotation(u),D.halfWidth.set(C.width*0.5,0,0),D.halfHeight.set(0,C.height*0.5,0),D.halfWidth.applyMatrix4(d),D.halfHeight.applyMatrix4(d),A++}else if(C.isPointLight){let D=l.point[M];D.position.setFromMatrixPosition(C.matrixWorld),D.position.applyMatrix4(S),M++}else if(C.isHemisphereLight){let D=l.hemi[y];D.direction.setFromMatrixPosition(C.matrixWorld),D.direction.transformDirection(S),y++}}}return{setup:f,setupView:p,state:l}}function bh(e){let r=new yg(e),a=[],l=[],h=[];function u(_){v.camera=_,a.length=0,l.length=0,h.length=0}function d(_){if(_.isLightProbeGrid)h.push(_);else a.push(_)}function f(_){l.push(_)}function p(){r.setup(a),h.sort((_,x)=>_.priority-x.priority||_.id-x.id)}function m(_){r.setupView(a,_)}let v={lightsArray:a,shadowsArray:l,lightProbeGridArray:h,camera:null,lights:r,transmissionRenderTarget:{},textureUnits:0};return{init:u,state:v,setupLights:p,setupLightsView:m,pushLight:d,pushShadow:f}}function Sg(e){let r=new WeakMap;function a(h,u=0){let d=r.get(h),f;if(d===void 0)f=new bh(e),r.set(h,[f]);else if(u>=d.length)f=new bh(e),d.push(f);else f=d[u];return f}function l(){r=new WeakMap}return{get:a,dispose:l}}var Mg=`void main() {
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
}`,Eg=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Tg=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Eh=new ae,Rs=new H,$o=new H;function wg(e,r,a){let l=new ri,h=new Dt,u=new Dt,d=new pe,f=new Lo,p=new Do,m={},v=a.maxTextureSize,_={[Hn]:He,[He]:Hn,[tn]:tn},x=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:Mg,fragmentShader:bg}),M=x.clone();M.defines.HORIZONTAL_PASS=1;let T=new De;T.setAttribute("position",new Ze(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let A=new Ee(T,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ls;let S=this.type;this.render=function(F,b,w){if(y.enabled===!1)return;if(y.autoUpdate===!1&&y.needsUpdate===!1)return;if(F.length===0)return;if(this.type===Ql)Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ls;let B=e.getRenderTarget(),Q=e.getActiveCubeFace(),z=e.getActiveMipmapLevel(),J=e.state;if(J.setBlending(ai),J.buffers.depth.getReversed()===!0)J.buffers.color.setClear(0,0,0,0);else J.buffers.color.setClear(1,1,1,1);J.buffers.depth.setTest(!0),J.setScissorTest(!1);let lt=S!==this.type;if(lt)b.traverse(function(U){if(U.material)if(Array.isArray(U.material))U.material.forEach((it)=>it.needsUpdate=!0);else U.material.needsUpdate=!0});for(let U=0,it=F.length;U<it;U++){let st=F[U],V=st.shadow;if(V===void 0){Bt("WebGLShadowMap:",st,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;h.copy(V.mapSize);let pt=V.getFrameExtents();if(h.multiply(pt),u.copy(V.mapSize),h.x>v||h.y>v){if(h.x>v)u.x=Math.floor(v/pt.x),h.x=u.x*pt.x,V.mapSize.x=u.x;if(h.y>v)u.y=Math.floor(v/pt.y),h.y=u.y*pt.y,V.mapSize.y=u.y}let j=e.state.buffers.depth.getReversed();if(V.camera._reversedDepth=j,V.map===null||lt===!0){if(V.map!==null){if(V.map.depthTexture!==null)V.map.depthTexture.dispose(),V.map.depthTexture=null;V.map.dispose()}if(this.type===ki){if(st.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new an(h.x,h.y,{format:li,type:xn,minFilter:sn,magFilter:sn,generateMipmaps:!1}),V.map.texture.name=st.name+".shadowMap",V.map.depthTexture=new $n(h.x,h.y,Ln),V.map.depthTexture.name=st.name+".shadowMapDepth",V.map.depthTexture.format=Wi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Wn,V.map.depthTexture.magFilter=Wn}else{if(st.isPointLight)V.map=new Wr(h.x),V.map.depthTexture=new Ir(h.x,Xn);else V.map=new an(h.x,h.y),V.map.depthTexture=new $n(h.x,h.y,Xn);if(V.map.depthTexture.name=st.name+".shadowMap",V.map.depthTexture.format=Wi,this.type===ls)V.map.depthTexture.compareFunction=j?go:mo,V.map.depthTexture.minFilter=sn,V.map.depthTexture.magFilter=sn;else V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Wn,V.map.depthTexture.magFilter=Wn}V.camera.updateProjectionMatrix()}if(V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==h.x||V.map.height!==h.y))V.map.setSize(h.x,h.y);let rt=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();if(st.isPointLight!==!0)V.updateMatrices(st,w);let dt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:w.layers;for(let bt=0;bt<rt;bt++){let at=V.getCamera(bt);if(st.isPointLight){let{camera:ht,matrix:Et}=V,It=st.distance||ht.far;if(It!==ht.far)ht.far=It,ht.updateProjectionMatrix();Rs.setFromMatrixPosition(st.matrixWorld),ht.position.copy(Rs),$o.copy(ht.position),$o.add(Eg[bt]),ht.up.copy(Tg[bt]),ht.lookAt($o),ht.updateMatrixWorld(),Et.makeTranslation(-Rs.x,-Rs.y,-Rs.z),Eh.multiplyMatrices(ht.projectionMatrix,ht.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Eh,ht.coordinateSystem,ht.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)e.setRenderTarget(V.map,bt),e.clear();else{if(bt===0)e.setRenderTarget(V.map),e.clear();let ht=V.getViewport(bt);d.set(u.x*ht.x,u.y*ht.y,u.x*ht.z,u.y*ht.w),J.viewport(d)}l=V.getFrustum(bt),C(b,w,at,st,dt,this.type)}if(V.isPointLightShadow!==!0&&this.type===ki)P(V,w);V.needsUpdate=!1}S=this.type,y.needsUpdate=!1,e.setRenderTarget(B,Q,z)};function P(F,b){let w=r.update(A);if(x.defines.VSM_SAMPLES!==F.blurSamples)x.defines.VSM_SAMPLES=F.blurSamples,M.defines.VSM_SAMPLES=F.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0;if(F.mapPass===null)F.mapPass=new an(h.x,h.y,{format:li,type:xn});else if(F.mapPass.width!==F.map.width||F.mapPass.height!==F.map.height)F.mapPass.setSize(F.map.width,F.map.height);x.uniforms.shadow_pass.value=F.map.depthTexture,x.uniforms.resolution.value.set(F.map.width,F.map.height),x.uniforms.radius.value=F.radius,e.setRenderTarget(F.mapPass),e.clear(),e.renderBufferDirect(b,null,w,x,A,null),M.uniforms.shadow_pass.value=F.mapPass.texture,M.uniforms.resolution.value.set(F.map.width,F.map.height),M.uniforms.radius.value=F.radius,e.setRenderTarget(F.map),e.clear(),e.renderBufferDirect(b,null,w,M,A,null)}function I(F,b,w,B){let Q=null,z=w.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(z!==void 0)Q=z;else if(Q=w.isPointLight===!0?p:f,e.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let J=Q.uuid,lt=b.uuid,U=m[J];if(U===void 0)U={},m[J]=U;let it=U[lt];if(it===void 0)it=Q.clone(),U[lt]=it,b.addEventListener("dispose",D);Q=it}if(Q.visible=b.visible,Q.wireframe=b.wireframe,B===ki)Q.side=b.shadowSide!==null?b.shadowSide:b.side;else Q.side=b.shadowSide!==null?b.shadowSide:_[b.side];if(Q.alphaMap=b.alphaMap,Q.alphaTest=b.alphaToCoverage===!0?0.5:b.alphaTest,Q.map=b.map,Q.clipShadows=b.clipShadows,Q.clippingPlanes=b.clippingPlanes,Q.clipIntersection=b.clipIntersection,Q.displacementMap=b.displacementMap,Q.displacementScale=b.displacementScale,Q.displacementBias=b.displacementBias,Q.wireframeLinewidth=b.wireframeLinewidth,Q.linewidth=b.linewidth,w.isPointLight===!0&&Q.isMeshDistanceMaterial===!0){let J=e.properties.get(Q);J.light=w}return Q}function C(F,b,w,B,Q,z){if(F.visible===!1)return;if(F.layers.test(Q)&&(F.isMesh||F.isLine||F.isPoints)){if((F.castShadow||F.receiveShadow&&z===ki)&&(!F.frustumCulled||F.intersectsFrustum(l))){F.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,F.matrixWorld);let U=r.update(F),it=F.material;if(Array.isArray(it)){let st=U.groups;for(let V=0,pt=st.length;V<pt;V++){let j=st[V],rt=it[j.materialIndex];if(rt&&rt.visible){let dt=I(F,rt,B,z);F.onBeforeShadow(e,F,b,w,U,dt,j),e.renderBufferDirect(w,null,U,dt,F,j),F.onAfterShadow(e,F,b,w,U,dt,j)}}}else if(it.visible){let st=I(F,it,B,z);F.onBeforeShadow(e,F,b,w,U,st,null),e.renderBufferDirect(w,null,U,st,F,null),F.onAfterShadow(e,F,b,w,U,st,null)}}}let lt=F.children;for(let U=0,it=lt.length;U<it;U++)C(lt[U],b,w,B,Q,z)}function D(F){F.target.removeEventListener("dispose",D);for(let w in m){let B=m[w],Q=F.target.uuid;if(Q in B)B[Q].dispose(),delete B[Q]}}}function Ag(e,r){function a(){let N=!1,et=new pe,K=null,ut=new pe(0,0,0,0);return{setMask:function(ft){if(K!==ft&&!N)e.colorMask(ft,ft,ft,ft),K=ft},setLocked:function(ft){N=ft},setClear:function(ft,_t,Nt,Lt,yt){if(yt===!0)ft*=Lt,_t*=Lt,Nt*=Lt;if(et.set(ft,_t,Nt,Lt),ut.equals(et)===!1)e.clearColor(ft,_t,Nt,Lt),ut.copy(et)},reset:function(){N=!1,K=null,ut.set(-1,0,0,0)}}}function l(){let N=!1,et=!1,K=null,ut=null,ft=null;return{setReversed:function(_t){if(et!==_t){let Nt=r.get("EXT_clip_control");if(_t)Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT);else Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT);et=_t;let Lt=ft;ft=null,this.setClear(Lt)}},getReversed:function(){return et},setTest:function(_t){if(_t)Tt(e.DEPTH_TEST);else kt(e.DEPTH_TEST)},setMask:function(_t){if(K!==_t&&!N)e.depthMask(_t),K=_t},setFunc:function(_t){if(et)_t=Jc[_t];if(ut!==_t){switch(_t){case yc:e.depthFunc(e.NEVER);break;case Sc:e.depthFunc(e.ALWAYS);break;case Mc:e.depthFunc(e.LESS);break;case Ma:e.depthFunc(e.LEQUAL);break;case bc:e.depthFunc(e.EQUAL);break;case Ec:e.depthFunc(e.GEQUAL);break;case Tc:e.depthFunc(e.GREATER);break;case wc:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ut=_t}},setLocked:function(_t){N=_t},setClear:function(_t){if(ft!==_t){if(ft=_t,et)_t=1-_t;e.clearDepth(_t)}},reset:function(){N=!1,K=null,ut=null,ft=null,et=!1}}}function h(){let N=!1,et=null,K=null,ut=null,ft=null,_t=null,Nt=null,Lt=null,yt=null;return{setTest:function(Ft){if(!N)if(Ft)Tt(e.STENCIL_TEST);else kt(e.STENCIL_TEST)},setMask:function(Ft){if(et!==Ft&&!N)e.stencilMask(Ft),et=Ft},setFunc:function(Ft,qt,St){if(K!==Ft||ut!==qt||ft!==St)e.stencilFunc(Ft,qt,St),K=Ft,ut=qt,ft=St},setOp:function(Ft,qt,St){if(_t!==Ft||Nt!==qt||Lt!==St)e.stencilOp(Ft,qt,St),_t=Ft,Nt=qt,Lt=St},setLocked:function(Ft){N=Ft},setClear:function(Ft){if(yt!==Ft)e.clearStencil(Ft),yt=Ft},reset:function(){N=!1,et=null,K=null,ut=null,ft=null,_t=null,Nt=null,Lt=null,yt=null}}}let u=new a,d=new l,f=new h,p={},m=new WeakMap,v={},_={},x={},M=new WeakMap,T=[],A=null,y=!1,S=null,P=null,I=null,C=null,D=null,F=null,b=null,w=new Gt(0,0,0),B=0,Q=!1,z=null,J=null,lt=null,U=null,it=null,st=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,pt=0,j=e.getParameter(e.VERSION);if(j.indexOf("WebGL")!==-1)pt=parseFloat(/^WebGL (\d)/.exec(j)[1]),V=pt>=1;else if(j.indexOf("OpenGL ES")!==-1)pt=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),V=pt>=2;let rt=null,dt={},bt=e.getParameter(e.SCISSOR_BOX),at=e.getParameter(e.VIEWPORT),ht=new pe().fromArray(bt),Et=new pe().fromArray(at);function It(N,et,K,ut){let ft=new Uint8Array(4),_t=e.createTexture();e.bindTexture(N,_t),e.texParameteri(N,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(N,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Nt=0;Nt<K;Nt++)if(N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY)e.texImage3D(et,0,e.RGBA,1,1,ut,0,e.RGBA,e.UNSIGNED_BYTE,ft);else e.texImage2D(et+Nt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ft);return _t}let Ut={};Ut[e.TEXTURE_2D]=It(e.TEXTURE_2D,e.TEXTURE_2D,1),Ut[e.TEXTURE_CUBE_MAP]=It(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[e.TEXTURE_2D_ARRAY]=It(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ut[e.TEXTURE_3D]=It(e.TEXTURE_3D,e.TEXTURE_3D,1,1),u.setClear(0,0,0,1),d.setClear(1),f.setClear(0),Tt(e.DEPTH_TEST),d.setFunc(Ma),We(!1),de(va),Tt(e.CULL_FACE),me(ai);function Tt(N){if(v[N]!==!0)e.enable(N),v[N]=!0}function kt(N){if(v[N]!==!1)e.disable(N),v[N]=!1}function At(N,et){if(x[N]!==et){if(e.bindFramebuffer(N,et),x[N]=et,N===e.DRAW_FRAMEBUFFER)x[e.FRAMEBUFFER]=et;if(N===e.FRAMEBUFFER)x[e.DRAW_FRAMEBUFFER]=et;return!0}return!1}function Vt(N,et){let K=T,ut=!1;if(N){if(K=M.get(et),K===void 0)K=[],M.set(et,K);let ft=N.textures;if(K.length!==ft.length||K[0]!==e.COLOR_ATTACHMENT0){for(let _t=0,Nt=ft.length;_t<Nt;_t++)K[_t]=e.COLOR_ATTACHMENT0+_t;K.length=ft.length,ut=!0}}else if(K[0]!==e.BACK)K[0]=e.BACK,ut=!0;if(ut)e.drawBuffers(K)}function oe(N){if(A!==N)return e.useProgram(N),A=N,!0;return!1}let Jt={[Hi]:e.FUNC_ADD,[ec]:e.FUNC_SUBTRACT,[nc]:e.FUNC_REVERSE_SUBTRACT};Jt[ic]=e.MIN,Jt[sc]=e.MAX;let ue={[rc]:e.ZERO,[ac]:e.ONE,[oc]:e.SRC_COLOR,[cc]:e.SRC_ALPHA,[mc]:e.SRC_ALPHA_SATURATE,[fc]:e.DST_COLOR,[uc]:e.DST_ALPHA,[lc]:e.ONE_MINUS_SRC_COLOR,[hc]:e.ONE_MINUS_SRC_ALPHA,[pc]:e.ONE_MINUS_DST_COLOR,[dc]:e.ONE_MINUS_DST_ALPHA,[gc]:e.CONSTANT_COLOR,[_c]:e.ONE_MINUS_CONSTANT_COLOR,[xc]:e.CONSTANT_ALPHA,[vc]:e.ONE_MINUS_CONSTANT_ALPHA};function me(N,et,K,ut,ft,_t,Nt,Lt,yt,Ft){if(N===ai){if(y===!0)kt(e.BLEND),y=!1;return}if(y===!1)Tt(e.BLEND),y=!0;if(N!==tc){if(N!==S||Ft!==Q){if(P!==Hi||D!==Hi)e.blendEquation(e.FUNC_ADD),P=Hi,D=Hi;if(Ft)switch(N){case cs:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Gn:e.blendFunc(e.ONE,e.ONE);break;case ya:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Sa:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:zt("WebGLState: Invalid blending: ",N);break}else switch(N){case cs:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Gn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case ya:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sa:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",N);break}I=null,C=null,F=null,b=null,w.set(0,0,0),B=0,S=N,Q=Ft}return}if(ft=ft||et,_t=_t||K,Nt=Nt||ut,et!==P||ft!==D)e.blendEquationSeparate(Jt[et],Jt[ft]),P=et,D=ft;if(K!==I||ut!==C||_t!==F||Nt!==b)e.blendFuncSeparate(ue[K],ue[ut],ue[_t],ue[Nt]),I=K,C=ut,F=_t,b=Nt;if(Lt.equals(w)===!1||yt!==B)e.blendColor(Lt.r,Lt.g,Lt.b,yt),w.copy(Lt),B=yt;S=N,Q=!1}function Ne(N,et){N.side===tn?kt(e.CULL_FACE):Tt(e.CULL_FACE);let K=N.side===He;if(et)K=!K;We(K),N.blending===cs&&N.transparent===!1?me(ai):me(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),d.setFunc(N.depthFunc),d.setTest(N.depthTest),d.setMask(N.depthWrite),u.setMask(N.colorWrite);let ut=N.stencilWrite;if(f.setTest(ut),ut)f.setMask(N.stencilWriteMask),f.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),f.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass);ge(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Tt(e.SAMPLE_ALPHA_TO_COVERAGE):kt(e.SAMPLE_ALPHA_TO_COVERAGE)}function We(N){if(z!==N){if(N)e.frontFace(e.CW);else e.frontFace(e.CCW);z=N}}function de(N){if(N!==Kl){if(Tt(e.CULL_FACE),N!==J)if(N===va)e.cullFace(e.BACK);else if(N===jl)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else kt(e.CULL_FACE);J=N}function be(N){if(N!==lt){if(V)e.lineWidth(N);lt=N}}function ge(N,et,K){if(N){if(Tt(e.POLYGON_OFFSET_FILL),U!==et||it!==K){if(U=et,it=K,d.getReversed())et=-et,K=-K;e.polygonOffset(et,K)}}else kt(e.POLYGON_OFFSET_FILL)}function ve(N){if(N)Tt(e.SCISSOR_TEST);else kt(e.SCISSOR_TEST)}function Ue(N){if(N===void 0)N=e.TEXTURE0+st-1;if(rt!==N)e.activeTexture(N),rt=N}function k(N,et,K){if(K===void 0)if(rt===null)K=e.TEXTURE0+st-1;else K=rt;let ut=dt[K];if(ut===void 0)ut={type:void 0,texture:void 0},dt[K]=ut;if(ut.type!==N||ut.texture!==et){if(rt!==K)e.activeTexture(K),rt=K;e.bindTexture(N,et||Ut[N]),ut.type=N,ut.texture=et}}function Ve(){let N=dt[rt];if(N!==void 0&&N.type!==void 0)e.bindTexture(N.type,null),N.type=void 0,N.texture=void 0}function ee(){try{e.compressedTexImage2D(...arguments)}catch(N){zt("WebGLState:",N)}}function _e(){try{e.compressedTexImage3D(...arguments)}catch(N){zt("WebGLState:",N)}}function xt(){try{e.texSubImage2D(...arguments)}catch(N){zt("WebGLState:",N)}}function Qt(){try{e.texSubImage3D(...arguments)}catch(N){zt("WebGLState:",N)}}function Ot(){try{e.compressedTexSubImage2D(...arguments)}catch(N){zt("WebGLState:",N)}}function Ht(){try{e.compressedTexSubImage3D(...arguments)}catch(N){zt("WebGLState:",N)}}function ye(){try{e.texStorage2D(...arguments)}catch(N){zt("WebGLState:",N)}}function R(){try{e.texStorage3D(...arguments)}catch(N){zt("WebGLState:",N)}}function g(){try{e.texImage2D(...arguments)}catch(N){zt("WebGLState:",N)}}function L(){try{e.texImage3D(...arguments)}catch(N){zt("WebGLState:",N)}}function q(N){if(_[N]!==void 0)return _[N];else return e.getParameter(N)}function Y(N,et){if(_[N]!==et)e.pixelStorei(N,et),_[N]=et}function nt(N){if(ht.equals(N)===!1)e.scissor(N.x,N.y,N.z,N.w),ht.copy(N)}function ct(N){if(Et.equals(N)===!1)e.viewport(N.x,N.y,N.z,N.w),Et.copy(N)}function G(N,et){let K=m.get(et);if(K===void 0)K=new WeakMap,m.set(et,K);let ut=K.get(N);if(ut===void 0)ut=e.getUniformBlockIndex(et,N.name),e.uniformBlockBinding(et,ut,ut),K.set(N,ut)}function tt(N,et,K){let ft=m.get(et).get(N);if(p[ft]!==K)e.bindBufferBase(e.UNIFORM_BUFFER,ft,K),p[ft]=K}function ot(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),d.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),v={},_={},rt=null,dt={},x={},p={},M=new WeakMap,T=[],A=null,y=!1,S=null,P=null,I=null,C=null,D=null,F=null,b=null,w=new Gt(0,0,0),B=0,Q=!1,z=null,J=null,lt=null,U=null,it=null,ht.set(0,0,e.canvas.width,e.canvas.height),Et.set(0,0,e.canvas.width,e.canvas.height),u.reset(),d.reset(),f.reset()}return{buffers:{color:u,depth:d,stencil:f},enable:Tt,disable:kt,bindFramebuffer:At,drawBuffers:Vt,useProgram:oe,setBlending:me,setMaterial:Ne,setFlipSided:We,setCullFace:de,setLineWidth:be,setPolygonOffset:ge,setScissorTest:ve,activeTexture:Ue,bindTexture:k,unbindTexture:Ve,compressedTexImage2D:ee,compressedTexImage3D:_e,texImage2D:g,texImage3D:L,pixelStorei:Y,getParameter:q,updateUBOMapping:G,uniformBlockBinding:tt,texStorage2D:ye,texStorage3D:R,texSubImage2D:xt,texSubImage3D:Qt,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Ht,scissor:nt,viewport:ct,reset:ot}}function Rg(e,r,a,l,h,u,d){let f=r.has("WEBGL_multisampled_render_to_texture")?r.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Dt,v=new WeakMap,_=new Set,x,M=new WeakMap,T=new Set,A=new FinalizationRegistry((R)=>T.delete(R)),y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(R){}function S(R,g){return y?new OffscreenCanvas(R,g):Oi("canvas")}function P(R,g,L){let q=1,Y=ye(R);if(Y.width>L||Y.height>L)q=L/Math.max(Y.width,Y.height);if(q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let nt=Math.floor(q*Y.width),ct=Math.floor(q*Y.height);if(x===void 0)x=S(nt,ct);let G=g?S(nt,ct):x;return G.width=nt,G.height=ct,G.getContext("2d").drawImage(R,0,0,nt,ct),Bt("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+nt+"x"+ct+")."),G}else{if("data"in R)Bt("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+").");return R}return R}function I(R){return R.generateMipmaps}function C(R){e.generateMipmap(R)}function D(R){if(R.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(R.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function F(R,g,L,q,Y,nt=!1){if(R!==null){if(e[R]!==void 0)return e[R];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ct;if(q){if(ct=r.get("EXT_texture_norm16"),!ct)Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let G=g;if(g===e.RED){if(L===e.FLOAT)G=e.R32F;if(L===e.HALF_FLOAT)G=e.R16F;if(L===e.UNSIGNED_BYTE)G=e.R8;if(L===e.UNSIGNED_SHORT&&ct)G=ct.R16_EXT;if(L===e.SHORT&&ct)G=ct.R16_SNORM_EXT}if(g===e.RED_INTEGER){if(L===e.UNSIGNED_BYTE)G=e.R8UI;if(L===e.UNSIGNED_SHORT)G=e.R16UI;if(L===e.UNSIGNED_INT)G=e.R32UI;if(L===e.BYTE)G=e.R8I;if(L===e.SHORT)G=e.R16I;if(L===e.INT)G=e.R32I}if(g===e.RG){if(L===e.FLOAT)G=e.RG32F;if(L===e.HALF_FLOAT)G=e.RG16F;if(L===e.UNSIGNED_BYTE)G=e.RG8;if(L===e.UNSIGNED_SHORT&&ct)G=ct.RG16_EXT;if(L===e.SHORT&&ct)G=ct.RG16_SNORM_EXT}if(g===e.RG_INTEGER){if(L===e.UNSIGNED_BYTE)G=e.RG8UI;if(L===e.UNSIGNED_SHORT)G=e.RG16UI;if(L===e.UNSIGNED_INT)G=e.RG32UI;if(L===e.BYTE)G=e.RG8I;if(L===e.SHORT)G=e.RG16I;if(L===e.INT)G=e.RG32I}if(g===e.RGB_INTEGER){if(L===e.UNSIGNED_BYTE)G=e.RGB8UI;if(L===e.UNSIGNED_SHORT)G=e.RGB16UI;if(L===e.UNSIGNED_INT)G=e.RGB32UI;if(L===e.BYTE)G=e.RGB8I;if(L===e.SHORT)G=e.RGB16I;if(L===e.INT)G=e.RGB32I}if(g===e.RGBA_INTEGER){if(L===e.UNSIGNED_BYTE)G=e.RGBA8UI;if(L===e.UNSIGNED_SHORT)G=e.RGBA16UI;if(L===e.UNSIGNED_INT)G=e.RGBA32UI;if(L===e.BYTE)G=e.RGBA8I;if(L===e.SHORT)G=e.RGBA16I;if(L===e.INT)G=e.RGBA32I}if(g===e.RGB){if(L===e.UNSIGNED_SHORT&&ct)G=ct.RGB16_EXT;if(L===e.SHORT&&ct)G=ct.RGB16_SNORM_EXT;if(L===e.UNSIGNED_INT_5_9_9_9_REV)G=e.RGB9_E5;if(L===e.UNSIGNED_INT_10F_11F_11F_REV)G=e.R11F_G11F_B10F}if(g===e.RGBA){let tt=nt?po:jt.getTransfer(Y);if(L===e.FLOAT)G=e.RGBA32F;if(L===e.HALF_FLOAT)G=e.RGBA16F;if(L===e.UNSIGNED_BYTE)G=tt===ce?e.SRGB8_ALPHA8:e.RGBA8;if(L===e.UNSIGNED_SHORT&&ct)G=ct.RGBA16_EXT;if(L===e.SHORT&&ct)G=ct.RGBA16_SNORM_EXT;if(L===e.UNSIGNED_SHORT_4_4_4_4)G=e.RGBA4;if(L===e.UNSIGNED_SHORT_5_5_5_1)G=e.RGB5_A1}if(G===e.R16F||G===e.R32F||G===e.RG16F||G===e.RG32F||G===e.RGBA16F||G===e.RGBA32F)r.get("EXT_color_buffer_float");return G}function b(R,g){let L;if(R){if(g===null||g===Xn||g===oi)L=e.DEPTH24_STENCIL8;else if(g===Ln)L=e.DEPTH32F_STENCIL8;else if(g===fs)L=e.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(g===null||g===Xn||g===oi)L=e.DEPTH_COMPONENT24;else if(g===Ln)L=e.DEPTH_COMPONENT32F;else if(g===fs)L=e.DEPTH_COMPONENT16;return L}function w(R,g){if(I(R)===!0||R.isFramebufferTexture&&R.minFilter!==Wn&&R.minFilter!==sn)return Math.log2(Math.max(g.width,g.height))+1;else if(R.mipmaps.length>0)return R.mipmaps.length;else if(R.isCompressedTexture&&Array.isArray(R.image))return g.mipmaps.length;else return 1}function B(R){let g=new WeakRef(R);l.get(R).__ref=g,T.add(g),A.register(R,g,g)}function Q(R){let g=l.get(R).__ref;if(g===void 0)return;T.delete(g),A.unregister(g)}function z(R){lt(R.target)}function J(R){U(R.target)}function lt(R){if(R.removeEventListener("dispose",z),Q(R),st(R),R.isVideoTexture)v.delete(R);if(R.isHTMLTexture)_.delete(R)}function U(R){R.removeEventListener("dispose",J),Q(R),pt(R)}function it(){for(let R of T){let g=R.deref();if(g===void 0)continue;if(g.isRenderTarget===!0)U(g);else lt(g)}T.clear(),_.clear()}function st(R){let g=l.get(R);if(g.__webglInit===void 0)return;let L=R.source,q=M.get(L);if(q){let Y=q[g.__cacheKey];if(Y.usedTimes--,Y.usedTimes===0)V(R);if(Object.keys(q).length===0)M.delete(L)}l.remove(R)}function V(R){let g=l.get(R);e.deleteTexture(g.__webglTexture);let L=R.source,q=M.get(L);delete q[g.__cacheKey],d.memory.textures--}function pt(R){let g=l.get(R);if(g.__depthDisposeCallback)g.__depthDisposeCallback();let L=R.depthTexture;if(L&&L.renderTarget===R)lt(L);if(R.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(g.__webglFramebuffer[Y]))for(let nt=0;nt<g.__webglFramebuffer[Y].length;nt++)e.deleteFramebuffer(g.__webglFramebuffer[Y][nt]);else e.deleteFramebuffer(g.__webglFramebuffer[Y]);if(g.__webglDepthbuffer)e.deleteRenderbuffer(g.__webglDepthbuffer[Y])}else{if(Array.isArray(g.__webglFramebuffer))for(let Y=0;Y<g.__webglFramebuffer.length;Y++)e.deleteFramebuffer(g.__webglFramebuffer[Y]);else e.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer)e.deleteRenderbuffer(g.__webglDepthbuffer);if(g.__webglMultisampledFramebuffer)e.deleteFramebuffer(g.__webglMultisampledFramebuffer);if(g.__webglColorRenderbuffer){for(let Y=0;Y<g.__webglColorRenderbuffer.length;Y++)if(g.__webglColorRenderbuffer[Y])e.deleteRenderbuffer(g.__webglColorRenderbuffer[Y])}if(g.__webglDepthRenderbuffer)e.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let q=R.textures;for(let Y=0,nt=q.length;Y<nt;Y++){let ct=l.get(q[Y]);if(ct.__webglTexture)e.deleteTexture(ct.__webglTexture),d.memory.textures--;l.remove(q[Y])}l.remove(R)}let j=0;function rt(){j=0}function dt(){return j}function bt(R){j=R}function at(){let R=j;if(R>=h.maxTextures)Bt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+h.maxTextures);return j+=1,R}function ht(R){let g=[];return g.push(R.wrapS),g.push(R.wrapT),g.push(R.wrapR||0),g.push(R.magFilter),g.push(R.minFilter),g.push(R.anisotropy),g.push(R.internalFormat),g.push(R.format),g.push(R.type),g.push(R.generateMipmaps),g.push(R.mipmapsAutoUpdate),g.push(R.premultiplyAlpha),g.push(R.flipY),g.push(R.unpackAlignment),g.push(R.colorSpace),g.join()}function Et(R,g){let L=l.get(R);if(R.isVideoTexture)Ot(R);if(R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&L.__version!==R.version){let q=R.image;if(q===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ne(L,R,g);return}}else if(R.isExternalTexture)L.__webglTexture=R.sourceTexture?R.sourceTexture:null;a.bindTexture(e.TEXTURE_2D,L.__webglTexture,e.TEXTURE0+g)}function It(R,g){let L=l.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&L.__version!==R.version){Ne(L,R,g);return}else if(R.isExternalTexture)L.__webglTexture=R.sourceTexture?R.sourceTexture:null;a.bindTexture(e.TEXTURE_2D_ARRAY,L.__webglTexture,e.TEXTURE0+g)}function Ut(R,g){let L=l.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&L.__version!==R.version){Ne(L,R,g);return}a.bindTexture(e.TEXTURE_3D,L.__webglTexture,e.TEXTURE0+g)}function Tt(R,g){let L=l.get(R);if(R.version>0&&L.__version!==R.version){We(L,R,g);return}a.bindTexture(e.TEXTURE_CUBE_MAP,L.__webglTexture,e.TEXTURE0+g)}let kt={[Pc]:e.REPEAT,[fr]:e.CLAMP_TO_EDGE,[Ic]:e.MIRRORED_REPEAT},At={[Wn]:e.NEAREST,[Lc]:e.NEAREST_MIPMAP_NEAREST,[ds]:e.NEAREST_MIPMAP_LINEAR,[sn]:e.LINEAR,[pr]:e.LINEAR_MIPMAP_NEAREST,[Vn]:e.LINEAR_MIPMAP_LINEAR},Vt={[Hc]:e.NEVER,[_o]:e.ALWAYS,[Gc]:e.LESS,[mo]:e.LEQUAL,[Wc]:e.EQUAL,[go]:e.GEQUAL,[Vc]:e.GREATER,[Xc]:e.NOTEQUAL};function oe(R,g){if(g.type===Ln&&r.has("OES_texture_float_linear")===!1&&(g.magFilter===sn||g.magFilter===pr||g.magFilter===ds||g.magFilter===Vn||g.minFilter===sn||g.minFilter===pr||g.minFilter===ds||g.minFilter===Vn))Bt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(e.texParameteri(R,e.TEXTURE_WRAP_S,kt[g.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,kt[g.wrapT]),R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)e.texParameteri(R,e.TEXTURE_WRAP_R,kt[g.wrapR]);if(e.texParameteri(R,e.TEXTURE_MAG_FILTER,At[g.magFilter]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,At[g.minFilter]),g.compareFunction)e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,Vt[g.compareFunction]);if(r.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Wn)return;if(g.minFilter!==ds&&g.minFilter!==Vn)return;if(g.type===Ln&&r.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||l.get(g).__currentAnisotropy){let L=r.get("EXT_texture_filter_anisotropic");e.texParameterf(R,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,h.getMaxAnisotropy())),l.get(g).__currentAnisotropy=g.anisotropy}}}function Jt(R,g){let L=!1;if(R.__webglInit===void 0)R.__webglInit=!0,g.addEventListener("dispose",z),B(g);let q=g.source,Y=M.get(q);if(Y===void 0)Y={},M.set(q,Y);let nt=ht(g);if(nt!==R.__cacheKey){if(Y[nt]===void 0)Y[nt]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,L=!0;Y[nt].usedTimes++;let ct=Y[R.__cacheKey];if(ct!==void 0){if(Y[R.__cacheKey].usedTimes--,ct.usedTimes===0)V(g)}R.__cacheKey=nt,R.__webglTexture=Y[nt].texture}return L}function ue(R,g,L){return Math.floor(Math.floor(R/L)/g)}function me(R,g,L,q){let nt=R.updateRanges;if(nt.length===0)a.texSubImage2D(e.TEXTURE_2D,0,0,0,g.width,g.height,L,q,g.data);else{nt.sort((N,et)=>N.start-et.start);let ct=0;for(let N=1;N<nt.length;N++){let et=nt[ct],K=nt[N],ut=et.start+et.count,ft=ue(K.start,g.width,4),_t=ue(et.start,g.width,4);if(K.start<=ut+1&&ft===_t&&ue(K.start+K.count-1,g.width,4)===ft)et.count=Math.max(et.count,K.start+K.count-et.start);else++ct,nt[ct]=K}nt.length=ct+1;let G=a.getParameter(e.UNPACK_ROW_LENGTH),tt=a.getParameter(e.UNPACK_SKIP_PIXELS),ot=a.getParameter(e.UNPACK_SKIP_ROWS);a.pixelStorei(e.UNPACK_ROW_LENGTH,g.width);for(let N=0,et=nt.length;N<et;N++){let K=nt[N],ut=Math.floor(K.start/4),ft=Math.ceil(K.count/4),_t=ut%g.width,Nt=Math.floor(ut/g.width),Lt=ft,yt=1;a.pixelStorei(e.UNPACK_SKIP_PIXELS,_t),a.pixelStorei(e.UNPACK_SKIP_ROWS,Nt),a.texSubImage2D(e.TEXTURE_2D,0,_t,Nt,Lt,1,L,q,g.data)}R.clearUpdateRanges(),a.pixelStorei(e.UNPACK_ROW_LENGTH,G),a.pixelStorei(e.UNPACK_SKIP_PIXELS,tt),a.pixelStorei(e.UNPACK_SKIP_ROWS,ot)}}function Ne(R,g,L){let q=e.TEXTURE_2D;if(g.isDataArrayTexture||g.isCompressedArrayTexture)q=e.TEXTURE_2D_ARRAY;if(g.isData3DTexture)q=e.TEXTURE_3D;let Y=Jt(R,g),nt=g.source;a.bindTexture(q,R.__webglTexture,e.TEXTURE0+L);let ct=l.get(nt);if(nt.version!==ct.__version||Y===!0){if(a.activeTexture(e.TEXTURE0+L),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){let yt=jt.getPrimaries(jt.workingColorSpace),Ft=g.colorSpace===ci?null:jt.getPrimaries(g.colorSpace),qt=g.colorSpace===ci||yt===Ft?e.NONE:e.BROWSER_DEFAULT_WEBGL;a.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),a.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),a.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}a.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment);let tt=P(g.image,!1,h.maxTextureSize);tt=Ht(g,tt);let ot=u.convert(g.format,g.colorSpace),N=u.convert(g.type),et=F(g.internalFormat,ot,N,g.normalized,g.colorSpace,g.isVideoTexture);oe(q,g);let K,ut=g.mipmaps,ft=g.isVideoTexture!==!0,_t=ct.__version===void 0||Y===!0,Nt=nt.dataReady,Lt=w(g,tt);if(g.isDepthTexture){if(et=b(g.format===qn,g.type),_t)if(ft)a.texStorage2D(e.TEXTURE_2D,1,et,tt.width,tt.height);else a.texImage2D(e.TEXTURE_2D,0,et,tt.width,tt.height,0,ot,N,null)}else if(g.isDataTexture)if(ut.length>0){if(ft&&_t)a.texStorage2D(e.TEXTURE_2D,Lt,et,ut[0].width,ut[0].height);for(let yt=0,Ft=ut.length;yt<Ft;yt++)if(K=ut[yt],ft){if(Nt)a.texSubImage2D(e.TEXTURE_2D,yt,0,0,K.width,K.height,ot,N,K.data)}else a.texImage2D(e.TEXTURE_2D,yt,et,K.width,K.height,0,ot,N,K.data);g.generateMipmaps=!1}else if(ft){if(_t)a.texStorage2D(e.TEXTURE_2D,Lt,et,tt.width,tt.height);if(Nt)me(g,tt,ot,N)}else a.texImage2D(e.TEXTURE_2D,0,et,tt.width,tt.height,0,ot,N,tt.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){if(ft&&_t)a.texStorage3D(e.TEXTURE_2D_ARRAY,Lt,et,ut[0].width,ut[0].height,tt.depth);for(let yt=0,Ft=ut.length;yt<Ft;yt++)if(K=ut[yt],g.format!==Dn)if(ot!==null)if(ft){if(Nt)if(g.layerUpdates.size>0){let qt=Zo(K.width,K.height,g.format,g.type);for(let St of g.layerUpdates){let re=K.data.subarray(St*qt/K.data.BYTES_PER_ELEMENT,(St+1)*qt/K.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,yt,0,0,St,K.width,K.height,1,ot,re)}}else a.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,yt,0,0,0,K.width,K.height,tt.depth,ot,K.data)}else a.compressedTexImage3D(e.TEXTURE_2D_ARRAY,yt,et,K.width,K.height,tt.depth,0,K.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ft){if(Nt)a.texSubImage3D(e.TEXTURE_2D_ARRAY,yt,0,0,0,K.width,K.height,tt.depth,ot,N,K.data)}else a.texImage3D(e.TEXTURE_2D_ARRAY,yt,et,K.width,K.height,tt.depth,0,ot,N,K.data);if(g.layerUpdates.size>0)g.clearLayerUpdates()}else{if(ft&&_t)a.texStorage2D(e.TEXTURE_2D,Lt,et,ut[0].width,ut[0].height);for(let yt=0,Ft=ut.length;yt<Ft;yt++)if(K=ut[yt],g.format!==Dn)if(ot!==null)if(ft){if(Nt)a.compressedTexSubImage2D(e.TEXTURE_2D,yt,0,0,K.width,K.height,ot,K.data)}else a.compressedTexImage2D(e.TEXTURE_2D,yt,et,K.width,K.height,0,K.data);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ft){if(Nt)a.texSubImage2D(e.TEXTURE_2D,yt,0,0,K.width,K.height,ot,N,K.data)}else a.texImage2D(e.TEXTURE_2D,yt,et,K.width,K.height,0,ot,N,K.data)}else if(g.isDataArrayTexture)if(ft){if(_t)a.texStorage3D(e.TEXTURE_2D_ARRAY,Lt,et,tt.width,tt.height,tt.depth);if(Nt)if(g.layerUpdates.size>0){let yt=Zo(tt.width,tt.height,g.format,g.type);for(let Ft of g.layerUpdates){let qt=tt.data.subarray(Ft*yt/tt.data.BYTES_PER_ELEMENT,(Ft+1)*yt/tt.data.BYTES_PER_ELEMENT);a.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ft,tt.width,tt.height,1,ot,N,qt)}g.clearLayerUpdates()}else a.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ot,N,tt.data)}else a.texImage3D(e.TEXTURE_2D_ARRAY,0,et,tt.width,tt.height,tt.depth,0,ot,N,tt.data);else if(g.isData3DTexture)if(ft){if(_t)a.texStorage3D(e.TEXTURE_3D,Lt,et,tt.width,tt.height,tt.depth);if(Nt)a.texSubImage3D(e.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ot,N,tt.data)}else a.texImage3D(e.TEXTURE_3D,0,et,tt.width,tt.height,tt.depth,0,ot,N,tt.data);else if(g.isFramebufferTexture){if(_t)if(ft)a.texStorage2D(e.TEXTURE_2D,Lt,et,tt.width,tt.height);else{let yt=tt.width,Ft=tt.height;for(let qt=0;qt<Lt;qt++)a.texImage2D(e.TEXTURE_2D,qt,et,yt,Ft,0,ot,N,null),yt>>=1,Ft>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in e){let yt=e.canvas;if(!yt.hasAttribute("layoutsubtree"))yt.setAttribute("layoutsubtree","true");if(tt.parentNode!==yt){yt.appendChild(tt),_.add(g),yt.onpaint=(Ft)=>{let qt=Ft.changedElements;for(let St of _)if(qt.includes(St.image))St.needsUpdate=!0},yt.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,tt);else{let{RGBA:qt,RGBA:St,UNSIGNED_BYTE:re}=e;e.texElementImage2D(e.TEXTURE_2D,0,qt,St,re,tt)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ut.length>0){if(ft&&_t){let yt=ye(ut[0]);a.texStorage2D(e.TEXTURE_2D,Lt,et,yt.width,yt.height)}for(let yt=0,Ft=ut.length;yt<Ft;yt++)if(K=ut[yt],ft){if(Nt)a.texSubImage2D(e.TEXTURE_2D,yt,0,0,ot,N,K)}else a.texImage2D(e.TEXTURE_2D,yt,et,ot,N,K);g.generateMipmaps=!1}else if(ft){if(_t){let yt=ye(tt);a.texStorage2D(e.TEXTURE_2D,Lt,et,yt.width,yt.height)}if(Nt)a.texSubImage2D(e.TEXTURE_2D,0,0,0,ot,N,tt)}else a.texImage2D(e.TEXTURE_2D,0,et,ot,N,tt);if(I(g)&&g.mipmapsAutoUpdate===!0)C(q);if(ct.__version=nt.version,g.onUpdate)g.onUpdate(g)}R.__version=g.version}function We(R,g,L){if(g.image.length!==6)return;let q=Jt(R,g),Y=g.source;a.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+L);let nt=l.get(Y);if(Y.version!==nt.__version||q===!0){a.activeTexture(e.TEXTURE0+L);let ct=jt.getPrimaries(jt.workingColorSpace),G=g.colorSpace===ci?null:jt.getPrimaries(g.colorSpace),tt=g.colorSpace===ci||ct===G?e.NONE:e.BROWSER_DEFAULT_WEBGL;a.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),a.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),a.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),a.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let ot=g.isCompressedTexture||g.image[0].isCompressedTexture,N=g.image[0]&&g.image[0].isDataTexture,et=[];for(let St=0;St<6;St++){if(!ot&&!N)et[St]=P(g.image[St],!0,h.maxCubemapSize);else et[St]=N?g.image[St].image:g.image[St];et[St]=Ht(g,et[St])}let K=et[0],ut=u.convert(g.format,g.colorSpace),ft=u.convert(g.type),_t=F(g.internalFormat,ut,ft,g.normalized,g.colorSpace),Nt=g.isVideoTexture!==!0,Lt=nt.__version===void 0||q===!0,yt=Y.dataReady,Ft=w(g,K);oe(e.TEXTURE_CUBE_MAP,g);let qt;if(g.isDepthTexture){if(_t=b(g.format===qn,g.type),Lt)if(Nt)a.texStorage2D(e.TEXTURE_CUBE_MAP,1,_t,K.width,K.height);else for(let St=0;St<6;St++)a.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,_t,K.width,K.height,0,ut,ft,null)}else if(ot){if(Nt&&Lt)a.texStorage2D(e.TEXTURE_CUBE_MAP,Ft,_t,K.width,K.height);for(let St=0;St<6;St++){qt=et[St].mipmaps;for(let re=0;re<qt.length;re++){let Re=qt[re];if(g.format!==Dn)if(ut!==null)if(Nt){if(yt)a.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,re,0,0,Re.width,Re.height,ut,Re.data)}else a.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,re,_t,Re.width,Re.height,0,Re.data);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Nt){if(yt)a.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,re,0,0,Re.width,Re.height,ut,ft,Re.data)}else a.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,re,_t,Re.width,Re.height,0,ut,ft,Re.data)}}}else{if(qt=g.mipmaps,Nt&&Lt){if(qt.length>0)Ft++;let St=ye(et[0]);a.texStorage2D(e.TEXTURE_CUBE_MAP,Ft,_t,St.width,St.height)}for(let St=0;St<6;St++)if(N){if(Nt){if(yt)a.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,et[St].width,et[St].height,ut,ft,et[St].data)}else a.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,_t,et[St].width,et[St].height,0,ut,ft,et[St].data);for(let re=0;re<qt.length;re++){let bn=qt[re].image[St].image;if(Nt){if(yt)a.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,re+1,0,0,bn.width,bn.height,ut,ft,bn.data)}else a.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,re+1,_t,bn.width,bn.height,0,ut,ft,bn.data)}}else{if(Nt){if(yt)a.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,ut,ft,et[St])}else a.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,_t,ut,ft,et[St]);for(let re=0;re<qt.length;re++){let Re=qt[re];if(Nt){if(yt)a.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,re+1,0,0,ut,ft,Re.image[St])}else a.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+St,re+1,_t,ut,ft,Re.image[St])}}}if(I(g)&&g.mipmapsAutoUpdate===!0)C(e.TEXTURE_CUBE_MAP);if(nt.__version=Y.version,g.onUpdate)g.onUpdate(g)}R.__version=g.version}function de(R,g,L,q,Y,nt){let ct=u.convert(L.format,L.colorSpace),G=u.convert(L.type),tt=F(L.internalFormat,ct,G,L.normalized,L.colorSpace),ot=l.get(g),N=l.get(L);if(N.__renderTarget=g,!ot.__hasExternalTextures){let et=Math.max(1,g.width>>nt),K=Math.max(1,g.height>>nt);if(Y===e.TEXTURE_3D||Y===e.TEXTURE_2D_ARRAY)a.texImage3D(Y,nt,tt,et,K,g.depth,0,ct,G,null);else a.texImage2D(Y,nt,tt,et,K,0,ct,G,null)}if(a.bindFramebuffer(e.FRAMEBUFFER,R),Qt(g))f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,q,Y,N.__webglTexture,0,xt(g));else if(Y===e.TEXTURE_2D||Y>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,q,Y,N.__webglTexture,nt);a.bindFramebuffer(e.FRAMEBUFFER,null)}function be(R,g,L){if(e.bindRenderbuffer(e.RENDERBUFFER,R),g.depthBuffer){let q=g.depthTexture,Y=q&&q.isDepthTexture?q.type:null,nt=b(g.stencilBuffer,Y),ct=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(Qt(g))f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xt(g),nt,g.width,g.height);else if(L)e.renderbufferStorageMultisample(e.RENDERBUFFER,xt(g),nt,g.width,g.height);else e.renderbufferStorage(e.RENDERBUFFER,nt,g.width,g.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,ct,e.RENDERBUFFER,R)}else{let q=g.textures;for(let Y=0;Y<q.length;Y++){let nt=q[Y],ct=u.convert(nt.format,nt.colorSpace),G=u.convert(nt.type),tt=F(nt.internalFormat,ct,G,nt.normalized,nt.colorSpace);if(Qt(g))f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xt(g),tt,g.width,g.height);else if(L)e.renderbufferStorageMultisample(e.RENDERBUFFER,xt(g),tt,g.width,g.height);else e.renderbufferStorage(e.RENDERBUFFER,tt,g.width,g.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(R,g,L){let q=g.isWebGLCubeRenderTarget===!0;if(a.bindFramebuffer(e.FRAMEBUFFER,R),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=l.get(g.depthTexture);Y.__renderTarget=g;let nt=q?g.depthTexture.image[0]:g.depthTexture.image;if(!Y.__webglTexture||nt.width!==g.width||nt.height!==g.height)nt.width=g.width,nt.height=g.height,g.depthTexture.needsUpdate=!0;if(q)Tt(g.depthTexture,0);else Et(g.depthTexture,0);let ct=Y.__webglTexture,G=xt(g),tt=q?e.TEXTURE_CUBE_MAP_POSITIVE_X+L:e.TEXTURE_2D,ot=g.depthTexture.format===qn?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(g.depthTexture.format===Wi)if(Qt(g))f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ot,tt,ct,0,G);else e.framebufferTexture2D(e.FRAMEBUFFER,ot,tt,ct,0);else if(g.depthTexture.format===qn)if(Qt(g))f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ot,tt,ct,0,G);else e.framebufferTexture2D(e.FRAMEBUFFER,ot,tt,ct,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ve(R){let g=l.get(R),L=R.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==R.depthTexture){let q=R.depthTexture;if(g.__depthDisposeCallback)g.__depthDisposeCallback();if(q){let Y=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,q.removeEventListener("dispose",Y)};q.addEventListener("dispose",Y),g.__depthDisposeCallback=Y}g.__boundDepthTexture=q}if(R.depthTexture&&!g.__autoAllocateDepthBuffer)if(L)for(let q=0;q<6;q++)ge(g.__webglFramebuffer[q],R,q);else if(R.texture.mipmaps.length>0)ge(g.__webglFramebuffer[0],R,0);else ge(g.__webglFramebuffer,R,0);else if(L){g.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(a.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[q]),g.__webglDepthbuffer[q]===void 0)g.__webglDepthbuffer[q]=e.createRenderbuffer(),be(g.__webglDepthbuffer[q],R,!1);else{let Y=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,nt=g.__webglDepthbuffer[q];e.bindRenderbuffer(e.RENDERBUFFER,nt),e.framebufferRenderbuffer(e.FRAMEBUFFER,Y,e.RENDERBUFFER,nt)}}else{if(R.texture.mipmaps.length>0)a.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[0]);else a.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer);if(g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=e.createRenderbuffer(),be(g.__webglDepthbuffer,R,!1);else{let Y=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,nt=g.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,nt),e.framebufferRenderbuffer(e.FRAMEBUFFER,Y,e.RENDERBUFFER,nt)}}a.bindFramebuffer(e.FRAMEBUFFER,null)}function Ue(R,g,L){let q=l.get(R);if(g!==void 0)de(q.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(L!==void 0)ve(R)}function k(R){let g=R.texture,L=l.get(R),q=l.get(g);R.addEventListener("dispose",J),B(R);let Y=R.textures,nt=R.isWebGLCubeRenderTarget===!0,ct=Y.length>1;if(!ct){if(q.__webglTexture===void 0)q.__webglTexture=e.createTexture();q.__version=g.version,d.memory.textures++}if(nt){L.__webglFramebuffer=[];for(let G=0;G<6;G++)if(g.mipmaps.length>0){L.__webglFramebuffer[G]=[];for(let tt=0;tt<g.mipmaps.length;tt++)L.__webglFramebuffer[G][tt]=e.createFramebuffer()}else L.__webglFramebuffer[G]=e.createFramebuffer()}else{if(g.mipmaps.length>0){L.__webglFramebuffer=[];for(let G=0;G<g.mipmaps.length;G++)L.__webglFramebuffer[G]=e.createFramebuffer()}else L.__webglFramebuffer=e.createFramebuffer();if(ct)for(let G=0,tt=Y.length;G<tt;G++){let ot=l.get(Y[G]);if(ot.__webglTexture===void 0)ot.__webglTexture=e.createTexture(),d.memory.textures++}if(R.samples>0&&Qt(R)===!1){L.__webglMultisampledFramebuffer=e.createFramebuffer(),L.__webglColorRenderbuffer=[],a.bindFramebuffer(e.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let G=0;G<Y.length;G++){let tt=Y[G];L.__webglColorRenderbuffer[G]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,L.__webglColorRenderbuffer[G]);let ot=u.convert(tt.format,tt.colorSpace),N=u.convert(tt.type),et=F(tt.internalFormat,ot,N,tt.normalized,tt.colorSpace,R.isXRRenderTarget===!0),K=xt(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,K,et,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+G,e.RENDERBUFFER,L.__webglColorRenderbuffer[G])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer)L.__webglDepthRenderbuffer=e.createRenderbuffer(),be(L.__webglDepthRenderbuffer,R,!0);a.bindFramebuffer(e.FRAMEBUFFER,null)}}if(nt){a.bindTexture(e.TEXTURE_CUBE_MAP,q.__webglTexture),oe(e.TEXTURE_CUBE_MAP,g);for(let G=0;G<6;G++)if(g.mipmaps.length>0)for(let tt=0;tt<g.mipmaps.length;tt++)de(L.__webglFramebuffer[G][tt],R,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+G,tt);else de(L.__webglFramebuffer[G],R,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);if(I(g))C(e.TEXTURE_CUBE_MAP);else if(g.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,g.mipmaps.length-1);a.unbindTexture()}else if(ct){for(let G=0,tt=Y.length;G<tt;G++){let ot=Y[G],N=l.get(ot),et=e.TEXTURE_2D;if(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)et=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(a.bindTexture(et,N.__webglTexture),oe(et,ot),de(L.__webglFramebuffer,R,ot,e.COLOR_ATTACHMENT0+G,et,0),I(ot))C(et)}a.unbindTexture()}else{let G=e.TEXTURE_2D;if(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)G=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(a.bindTexture(G,q.__webglTexture),oe(G,g),g.mipmaps.length>0)for(let tt=0;tt<g.mipmaps.length;tt++)de(L.__webglFramebuffer[tt],R,g,e.COLOR_ATTACHMENT0,G,tt);else de(L.__webglFramebuffer,R,g,e.COLOR_ATTACHMENT0,G,0);if(I(g))C(G);else if(g.mipmaps.length>0)e.texParameteri(G,e.TEXTURE_MAX_LEVEL,g.mipmaps.length-1);a.unbindTexture()}if(R.depthBuffer)ve(R)}function Ve(R){let g=R.textures;for(let L=0,q=g.length;L<q;L++){let Y=g[L];if(I(Y)&&Y.mipmapsAutoUpdate===!0){let nt=D(R),ct=l.get(Y).__webglTexture;a.bindTexture(nt,ct),C(nt),a.unbindTexture()}}}let ee=[];function _e(R){if(R.samples>0){if(Qt(R)===!1){let{textures:g,width:L,height:q}=R,Y=e.COLOR_BUFFER_BIT,nt=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ct=l.get(R),G=g.length>1;if(G)for(let ot=0;ot<g.length;ot++)a.bindFramebuffer(e.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ot,e.RENDERBUFFER,null),a.bindFramebuffer(e.FRAMEBUFFER,ct.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ot,e.TEXTURE_2D,null,0);if(a.bindFramebuffer(e.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0)a.bindFramebuffer(e.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]);else a.bindFramebuffer(e.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let ot=0;ot<g.length;ot++){if(R.resolveDepthBuffer){if(R.depthBuffer)Y|=e.DEPTH_BUFFER_BIT;if(R.stencilBuffer&&R.resolveStencilBuffer)Y|=e.STENCIL_BUFFER_BIT}if(G){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ct.__webglColorRenderbuffer[ot]);let N=l.get(g[ot]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,N,0)}if(e.blitFramebuffer(0,0,L,q,0,0,L,q,Y,e.NEAREST),p===!0){if(ee.length=0,ee.push(e.COLOR_ATTACHMENT0+ot),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1)ee.push(nt);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ee)}}if(a.bindFramebuffer(e.READ_FRAMEBUFFER,null),a.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),G)for(let ot=0;ot<g.length;ot++){a.bindFramebuffer(e.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ot,e.RENDERBUFFER,ct.__webglColorRenderbuffer[ot]);let N=l.get(g[ot]).__webglTexture;a.bindFramebuffer(e.FRAMEBUFFER,ct.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ot,e.TEXTURE_2D,N,0)}a.bindFramebuffer(e.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&p){let g=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[g])}}}function xt(R){return Math.min(h.maxSamples,R.samples)}function Qt(R){let g=l.get(R);return R.samples>0&&r.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Ot(R){let g=d.render.frame;if(v.get(R)!==g)v.set(R,g),R.update()}function Ht(R,g){let{colorSpace:L,format:q,type:Y}=R;if(R.isCompressedTexture===!0||R.isVideoTexture===!0)return g;if(L!==fo&&L!==ci)if(jt.getTransfer(L)===ce){if(q!==Dn||Y!==pn)Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else zt("WebGLTextures: Unsupported texture color space:",L);return g}function ye(R){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement)m.width=R.naturalWidth||R.width,m.height=R.naturalHeight||R.height;else if(typeof VideoFrame<"u"&&R instanceof VideoFrame)m.width=R.displayWidth,m.height=R.displayHeight;else m.width=R.width,m.height=R.height;return m}this.allocateTextureUnit=at,this.resetTextureUnits=rt,this.getTextureUnits=dt,this.setTextureUnits=bt,this.setTexture2D=Et,this.setTexture2DArray=It,this.setTexture3D=Ut,this.setTextureCube=Tt,this.rebindTextures=Ue,this.setupRenderTarget=k,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=de,this.useMultisampledRTT=Qt,this.dispose=it}function Cg(e,r){function a(l,h=ci){let u,d=jt.getTransfer(h);if(l===pn)return e.UNSIGNED_BYTE;if(l===Pa)return e.UNSIGNED_SHORT_4_4_4_4;if(l===Ia)return e.UNSIGNED_SHORT_5_5_5_1;if(l===Uc)return e.UNSIGNED_INT_5_9_9_9_REV;if(l===Fc)return e.UNSIGNED_INT_10F_11F_11F_REV;if(l===Dc)return e.BYTE;if(l===Nc)return e.SHORT;if(l===fs)return e.UNSIGNED_SHORT;if(l===Ca)return e.INT;if(l===Xn)return e.UNSIGNED_INT;if(l===Ln)return e.FLOAT;if(l===xn)return e.HALF_FLOAT;if(l===Oc)return e.ALPHA;if(l===Bc)return e.RGB;if(l===Dn)return e.RGBA;if(l===Wi)return e.DEPTH_COMPONENT;if(l===qn)return e.DEPTH_STENCIL;if(l===zc)return e.RED;if(l===La)return e.RED_INTEGER;if(l===li)return e.RG;if(l===Da)return e.RG_INTEGER;if(l===Na)return e.RGBA_INTEGER;if(l===mr||l===gr||l===_r||l===xr)if(d===ce)if(u=r.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(l===mr)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(l===gr)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(l===_r)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(l===xr)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=r.get("WEBGL_compressed_texture_s3tc"),u!==null){if(l===mr)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(l===gr)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(l===_r)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(l===xr)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(l===Ua||l===Fa||l===Oa||l===Ba)if(u=r.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(l===Ua)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(l===Fa)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(l===Oa)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(l===Ba)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(l===za||l===ka||l===Ha||l===Ga||l===Wa||l===vr||l===Va)if(u=r.get("WEBGL_compressed_texture_etc"),u!==null){if(l===za||l===ka)return d===ce?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(l===Ha)return d===ce?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC;if(l===Ga)return u.COMPRESSED_R11_EAC;if(l===Wa)return u.COMPRESSED_SIGNED_R11_EAC;if(l===vr)return u.COMPRESSED_RG11_EAC;if(l===Va)return u.COMPRESSED_SIGNED_RG11_EAC}else return null;if(l===Xa||l===qa||l===Ya||l===Za||l===Ja||l===$a||l===Ka||l===ja||l===Qa||l===to||l===eo||l===no||l===io||l===so)if(u=r.get("WEBGL_compressed_texture_astc"),u!==null){if(l===Xa)return d===ce?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(l===qa)return d===ce?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(l===Ya)return d===ce?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(l===Za)return d===ce?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(l===Ja)return d===ce?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(l===$a)return d===ce?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(l===Ka)return d===ce?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(l===ja)return d===ce?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(l===Qa)return d===ce?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(l===to)return d===ce?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(l===eo)return d===ce?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(l===no)return d===ce?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(l===io)return d===ce?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(l===so)return d===ce?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(l===ro||l===ao||l===oo)if(u=r.get("EXT_texture_compression_bptc"),u!==null){if(l===ro)return d===ce?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(l===ao)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(l===oo)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(l===lo||l===co||l===yr||l===ho)if(u=r.get("EXT_texture_compression_rgtc"),u!==null){if(l===lo)return u.COMPRESSED_RED_RGTC1_EXT;if(l===co)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(l===yr)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(l===ho)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(l===oi)return e.UNSIGNED_INT_24_8;return e[l]!==void 0?e[l]:null}return{convert:a}}var Pg=`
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

}`;class kh{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,r){if(this.texture===null){let a=new Lr(e.texture);if(e.depthNear!==r.depthNear||e.depthFar!==r.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=a}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let r=e.cameras[0].viewport,a=new on({vertexShader:Pg,fragmentShader:Ig,uniforms:{depthColor:{value:this.texture},depthWidth:{value:r.z},depthHeight:{value:r.w}}});this.mesh=new Ee(new Ss(20,20),a)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hh extends vn{constructor(e,r){super();let a=this,l=null,h=1,u=null,d="local-floor",f=1,p=null,m=null,v=null,_=null,x=null,M=null,T=typeof XRWebGLBinding<"u",A=new kh,y={},S=r.getContextAttributes(),P=null,I=null,C=[],D=[],F=new Dt,b=null,w=null,B=new Ye;B.viewport=new pe;let Q=new Ye;Q.viewport=new pe;let z=[B,Q],J=new Xo,lt=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let ht=C[at];if(ht===void 0)ht=new gs,C[at]=ht;return ht.getTargetRaySpace()},this.getControllerGrip=function(at){let ht=C[at];if(ht===void 0)ht=new gs,C[at]=ht;return ht.getGripSpace()},this.getHand=function(at){let ht=C[at];if(ht===void 0)ht=new gs,C[at]=ht;return ht.getHandSpace()};function it(at){let ht=D.indexOf(at.inputSource);if(ht===-1)return;let Et=C[ht];if(Et!==void 0)Et.update(at.inputSource,at.frame,p||u),Et.dispatchEvent({type:at.type,data:at.inputSource})}function st(){l.removeEventListener("select",it),l.removeEventListener("selectstart",it),l.removeEventListener("selectend",it),l.removeEventListener("squeeze",it),l.removeEventListener("squeezestart",it),l.removeEventListener("squeezeend",it),l.removeEventListener("end",st),l.removeEventListener("inputsourceschange",V);for(let at=0;at<C.length;at++){let ht=D[at];if(ht===null)continue;D[at]=null,C[at].disconnect(ht)}lt=null,U=null,A.reset();for(let at in y)delete y[at];if(e.setRenderTarget(P),x=null,_=null,v=null,l=null,I=null,bt.stop(),a.isPresenting=!1,e.setPixelRatio(b),e.setSize(F.width,F.height,!1),w!==null){let at=w.camera;at.fov=w.fov,at.zoom=w.zoom,at.updateProjectionMatrix(),w=null}a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){if(h=at,a.isPresenting===!0)Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){if(d=at,a.isPresenting===!0)Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||u},this.setReferenceSpace=function(at){p=at},this.getBaseLayer=function(){return _!==null?_:x},this.getBinding=function(){if(v===null&&T)v=new XRWebGLBinding(l,r);return v},this.getFrame=function(){return M},this.getSession=function(){return l},this.setSession=async function(at){if(l=at,l!==null){if(P=e.getRenderTarget(),l.addEventListener("select",it),l.addEventListener("selectstart",it),l.addEventListener("selectend",it),l.addEventListener("squeeze",it),l.addEventListener("squeezestart",it),l.addEventListener("squeezeend",it),l.addEventListener("end",st),l.addEventListener("inputsourceschange",V),S.xrCompatible!==!0)await r.makeXRCompatible();if(b=e.getPixelRatio(),e.getSize(F),!(T&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Et={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:h};x=new XRWebGLLayer(l,r,Et),l.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),I=new an(x.framebufferWidth,x.framebufferHeight,{format:Dn,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}else{let Et=null,It=null,Ut=null;if(S.depth)Ut=S.stencil?r.DEPTH24_STENCIL8:r.DEPTH_COMPONENT24,Et=S.stencil?qn:Wi,It=S.stencil?oi:Xn;let Tt={colorFormat:r.RGBA8,depthFormat:Ut,scaleFactor:h};v=this.getBinding(),_=v.createProjectionLayer(Tt),l.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),I=new an(_.textureWidth,_.textureHeight,{format:Dn,type:pn,depthTexture:new $n(_.textureWidth,_.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(f),p=null,u=await l.requestReferenceSpace(d),bt.setContext(l),bt.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function V(at){for(let ht=0;ht<at.removed.length;ht++){let Et=at.removed[ht],It=D.indexOf(Et);if(It>=0)D[It]=null,C[It].disconnect(Et)}for(let ht=0;ht<at.added.length;ht++){let Et=at.added[ht],It=D.indexOf(Et);if(It===-1){for(let Tt=0;Tt<C.length;Tt++)if(Tt>=D.length){D.push(Et),It=Tt;break}else if(D[Tt]===null){D[Tt]=Et,It=Tt;break}if(It===-1)break}let Ut=C[It];if(Ut)Ut.connect(Et)}}function pt(at,ht){if(ht===null)at.matrixWorld.copy(at.matrix);else at.matrixWorld.multiplyMatrices(ht.matrixWorld,at.matrix);at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(l===null)return;let{near:ht,far:Et}=at;if(A.texture!==null){if(A.depthNear>0)ht=A.depthNear;if(A.depthFar>0)Et=A.depthFar}if(J.near=Q.near=B.near=ht,J.far=Q.far=B.far=Et,lt!==J.near||U!==J.far)l.updateRenderState({depthNear:J.near,depthFar:J.far}),lt=J.near,U=J.far;J.layers.mask=at.layers.mask|6,B.layers.mask=J.layers.mask&-5,Q.layers.mask=J.layers.mask&-3;let It=at.parent,Ut=J.cameras;pt(J,It);for(let Tt=0;Tt<Ut.length;Tt++)pt(Ut[Tt],It);if(J.projectionMatrix.copy(B.projectionMatrix),J.projectionMatrixInverse.copy(B.projectionMatrixInverse),w===null&&at.isPerspectiveCamera)w={camera:at,fov:at.fov,zoom:at.zoom};j(at,J,It)};function j(at,ht,Et){if(Et===null)at.matrix.copy(ht.matrixWorld);else at.matrix.copy(Et.matrixWorld),at.matrix.invert(),at.matrix.multiply(ht.matrixWorld);if(at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(ht.projectionMatrix),at.projectionMatrixInverse.copy(ht.projectionMatrixInverse),at.isPerspectiveCamera)at.fov=zi*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1}this.getCamera=function(){return J},this.getFoveation=function(){if(_===null&&x===null)return;return f},this.setFoveation=function(at){if(f=at,_!==null)_.fixedFoveation=at;if(x!==null&&x.fixedFoveation!==void 0)x.fixedFoveation=at},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(J)},this.getCameraTexture=function(at){return y[at]};let rt=null;function dt(at,ht){if(m=ht.getViewerPose(p||u),M=ht,m!==null){let Et=m.views;if(x!==null)e.setRenderTargetFramebuffer(I,x.framebuffer),e.setRenderTarget(I);let It=!1;if(Et.length!==J.cameras.length)J.cameras.length=0,It=!0;for(let At=0;At<Et.length;At++){let Vt=Et[At],oe=null;if(x!==null)oe=x.getViewport(Vt);else{let ue=v.getViewSubImage(_,Vt);if(oe=ue.viewport,At===0)e.setRenderTargetTextures(I,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(I)}let Jt=z[At];if(Jt===void 0)Jt=new Ye,Jt.layers.enable(At),Jt.viewport=new pe,z[At]=Jt;if(Jt.matrix.fromArray(Vt.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(Vt.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(oe.x,oe.y,oe.width,oe.height),At===0)J.matrix.copy(Jt.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale);if(It===!0)J.cameras.push(Jt)}let Ut=l.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&T){v=a.getBinding();let At=v.getDepthInformation(Et[0]);if(At&&At.isValid&&At.texture)A.init(At,l.renderState)}if(Ut&&Ut.includes("camera-access")&&T){e.state.unbindTexture(),v=a.getBinding();for(let At=0;At<Et.length;At++){let Vt=Et[At].camera;if(Vt){let oe=y[Vt];if(!oe)oe=new Lr,y[Vt]=oe;let Jt=v.getCameraImage(Vt);oe.sourceTexture=Jt}}}}for(let Et=0;Et<C.length;Et++){let It=D[Et],Ut=C[Et];if(It!==null&&Ut!==void 0)Ut.update(It,ht,p||u)}if(rt)rt(at,ht);if(ht.detectedPlanes)a.dispatchEvent({type:"planesdetected",data:ht});M=null}let bt=new Th;bt.setAnimationLoop(dt),this.setAnimationLoop=function(at){rt=at},this.dispose=function(){}}}var Lg=new ae,Gh=new Wt;Gh.set(-1,0,0,0,1,0,0,0,1);function Dg(e,r){function a(y,S){if(y.matrixAutoUpdate===!0)y.updateMatrix();S.value.copy(y.matrix)}function l(y,S){if(S.color.getRGB(y.fogColor.value,Po(e)),S.isFog)y.fogNear.value=S.near,y.fogFar.value=S.far;else if(S.isFogExp2)y.fogDensity.value=S.density}function h(y,S,P,I,C){if(S.isNodeMaterial)S.uniformsNeedUpdate=!1;else if(S.isMeshBasicMaterial)u(y,S);else if(S.isMeshLambertMaterial){if(u(y,S),S.envMap)y.envMapIntensity.value=S.envMapIntensity}else if(S.isMeshToonMaterial)u(y,S),_(y,S);else if(S.isMeshPhongMaterial){if(u(y,S),v(y,S),S.envMap)y.envMapIntensity.value=S.envMapIntensity}else if(S.isMeshStandardMaterial){if(u(y,S),x(y,S),S.isMeshPhysicalMaterial)M(y,S,C)}else if(S.isMeshMatcapMaterial)u(y,S),T(y,S);else if(S.isMeshDepthMaterial)u(y,S);else if(S.isMeshDistanceMaterial)u(y,S),A(y,S);else if(S.isMeshNormalMaterial)u(y,S);else if(S.isLineBasicMaterial){if(d(y,S),S.isLineDashedMaterial)f(y,S)}else if(S.isPointsMaterial)p(y,S,P,I);else if(S.isSpriteMaterial)m(y,S);else if(S.isShadowMaterial)y.color.value.copy(S.color),y.opacity.value=S.opacity;else if(S.isShaderMaterial)S.uniformsNeedUpdate=!1}function u(y,S){if(y.opacity.value=S.opacity,S.color)y.diffuse.value.copy(S.color);if(S.emissive)y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity);if(S.map)y.map.value=S.map,a(S.map,y.mapTransform);if(S.alphaMap)y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform);if(S.bumpMap){if(y.bumpMap.value=S.bumpMap,a(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===He)y.bumpScale.value*=-1}if(S.normalMap){if(y.normalMap.value=S.normalMap,a(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===He)y.normalScale.value.negate()}if(S.displacementMap)y.displacementMap.value=S.displacementMap,a(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias;if(S.emissiveMap)y.emissiveMap.value=S.emissiveMap,a(S.emissiveMap,y.emissiveMapTransform);if(S.specularMap)y.specularMap.value=S.specularMap,a(S.specularMap,y.specularMapTransform);if(S.alphaTest>0)y.alphaTest.value=S.alphaTest;let P=r.get(S),{envMap:I,envMapRotation:C}=P;if(I){if(y.envMap.value=I,y.envMapRotation.value.setFromMatrix4(Lg.makeRotationFromEuler(C)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1)y.envMapRotation.value.premultiply(Gh);y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio}if(S.lightMap)y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,a(S.lightMap,y.lightMapTransform);if(S.aoMap)y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,a(S.aoMap,y.aoMapTransform)}function d(y,S){if(y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map)y.map.value=S.map,a(S.map,y.mapTransform)}function f(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function p(y,S,P,I){if(y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*P,y.scale.value=I*0.5,S.map)y.map.value=S.map,a(S.map,y.uvTransform);if(S.alphaMap)y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform);if(S.alphaTest>0)y.alphaTest.value=S.alphaTest}function m(y,S){if(y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map)y.map.value=S.map,a(S.map,y.mapTransform);if(S.alphaMap)y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform);if(S.alphaTest>0)y.alphaTest.value=S.alphaTest}function v(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,0.0001)}function _(y,S){if(S.gradientMap)y.gradientMap.value=S.gradientMap}function x(y,S){if(y.metalness.value=S.metalness,S.metalnessMap)y.metalnessMap.value=S.metalnessMap,a(S.metalnessMap,y.metalnessMapTransform);if(y.roughness.value=S.roughness,S.roughnessMap)y.roughnessMap.value=S.roughnessMap,a(S.roughnessMap,y.roughnessMapTransform);if(S.envMap)y.envMapIntensity.value=S.envMapIntensity}function M(y,S,P){if(y.ior.value=S.ior,S.diffuseRoughness>0){if(y.diffuseRoughness.value=S.diffuseRoughness,S.diffuseRoughnessMap)y.diffuseRoughnessMap.value=S.diffuseRoughnessMap,a(S.diffuseRoughnessMap,y.diffuseRoughnessMapTransform)}if(S.sheen>0){if(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap)y.sheenColorMap.value=S.sheenColorMap,a(S.sheenColorMap,y.sheenColorMapTransform);if(S.sheenRoughnessMap)y.sheenRoughnessMap.value=S.sheenRoughnessMap,a(S.sheenRoughnessMap,y.sheenRoughnessMapTransform)}if(S.clearcoat>0){if(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap)y.clearcoatMap.value=S.clearcoatMap,a(S.clearcoatMap,y.clearcoatMapTransform);if(S.clearcoatRoughnessMap)y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,a(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform);if(S.clearcoatNormalMap){if(y.clearcoatNormalMap.value=S.clearcoatNormalMap,a(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===He)y.clearcoatNormalScale.value.negate()}}if(S.dispersion>0)y.dispersion.value=S.dispersion;if(S.retroreflectivity>0)y.retroreflectivity.value=S.retroreflectivity;if(S.iridescence>0){if(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=S.iridescenceThicknessMaximum,S.iridescenceMap)y.iridescenceMap.value=S.iridescenceMap,a(S.iridescenceMap,y.iridescenceMapTransform);if(S.iridescenceThicknessMap)y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,a(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform)}if(S.transmission>0){if(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=P.texture,y.transmissionSamplerSize.value.set(P.width,P.height),S.transmissionMap)y.transmissionMap.value=S.transmissionMap,a(S.transmissionMap,y.transmissionMapTransform);if(y.thickness.value=S.thickness,S.thicknessMap)y.thicknessMap.value=S.thicknessMap,a(S.thicknessMap,y.thicknessMapTransform);y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)}if(S.anisotropy>0){if(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap)y.anisotropyMap.value=S.anisotropyMap,a(S.anisotropyMap,y.anisotropyMapTransform)}if(y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap)y.specularColorMap.value=S.specularColorMap,a(S.specularColorMap,y.specularColorMapTransform);if(S.specularIntensityMap)y.specularIntensityMap.value=S.specularIntensityMap,a(S.specularIntensityMap,y.specularIntensityMapTransform)}function T(y,S){if(S.matcap)y.matcap.value=S.matcap}function A(y,S){let P=r.get(S).light;y.referencePosition.value.setFromMatrixPosition(P.matrixWorld),y.nearDistance.value=P.shadow.camera.near,y.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:l,refreshMaterialUniforms:h}}function Ng(e,r,a,l){let h={},u={};function d(P,I){let C=I.program;l.uniformBlockBinding(P,C,h[P.id])}function f(P,I){let C=h[P.id];if(C===void 0)T(P),C=p(P),h[P.id]=C,P.addEventListener("dispose",y);let D=I.program;l.updateUBOMapping(P,D);let F=r.render.frame;if(u[P.id]!==F)m(P),u[P.id]=F}function p(P){let I=e.createBuffer(),{__size:C,usage:D}=P;return e.bindBuffer(e.UNIFORM_BUFFER,I),e.bufferData(e.UNIFORM_BUFFER,C,D),e.bindBuffer(e.UNIFORM_BUFFER,null),I}function m(P){let I=h[P.id],{uniforms:C,__cache:D}=P;e.bindBuffer(e.UNIFORM_BUFFER,I);for(let F=0,b=C.length;F<b;F++){let w=C[F];if(Array.isArray(w))for(let B=0,Q=w.length;B<Q;B++)v(w[B],F,B,D);else v(w,F,0,D)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function v(P,I,C,D){if(x(P,I,C,D)===!0){let{__offset:F,value:b}=P;if(Array.isArray(b)){let w=0;for(let B=0;B<b.length;B++){let Q=b[B],z=A(Q,!0);_(Q,P.__data,w),w+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else _(b,P.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,F,P.__data)}}function _(P,I,C){if(typeof P==="number"||typeof P==="boolean")I[C]=P;else if(P.isMatrix3)I[C]=P.elements[0],I[C+1]=P.elements[1],I[C+2]=P.elements[2],I[C+3]=0,I[C+4]=P.elements[3],I[C+5]=P.elements[4],I[C+6]=P.elements[5],I[C+7]=0,I[C+8]=P.elements[6],I[C+9]=P.elements[7],I[C+10]=P.elements[8],I[C+11]=0;else if(ArrayBuffer.isView(P))I.set(P.subarray(0,I.length-C),C);else P.toArray(I,C)}function x(P,I,C,D){let F=P.value,b=I+"_"+C;if(Array.isArray(F)){if(D[b]===void 0)D[b]=[];let w=D[b],B=!1;for(let Q=0;Q<F.length;Q++)if(M(F[Q],w,Q)===!0)B=!0;return B}return M(F,D,b)}function M(P,I,C){if(I[C]===void 0){if(typeof P==="number"||typeof P==="boolean")I[C]=P;else if(ArrayBuffer.isView(P))I[C]=P.slice();else I[C]=P.clone();return!0}else{let D=I[C];if(typeof P==="number"||typeof P==="boolean"){if(D!==P)return I[C]=P,!0}else if(ArrayBuffer.isView(P))return!0;else if(D.equals(P)===!1)return D.copy(P),!0}return!1}function T(P){let I=P.uniforms,C=0,D=16;for(let b=0,w=I.length;b<w;b++){let B=Array.isArray(I[b])?I[b]:[I[b]];for(let Q=0,z=B.length;Q<z;Q++){let J=B[Q],lt=Array.isArray(J.value)?J.value:[J.value],U=Array.isArray(I[b])||Array.isArray(J.value),it=C;for(let V=0,pt=lt.length;V<pt;V++){let j=lt[V],rt=A(j,U),dt=C%D,bt=dt%rt.boundary,at=dt+bt;if(C+=bt,at!==0&&D-at<rt.storage)C+=D-at;if(V===0)it=C;C+=rt.storage}let st=J.type==="int"?Int32Array:J.type==="uint"?Uint32Array:Float32Array;J.__data=new st((C-it)/Float32Array.BYTES_PER_ELEMENT),J.__offset=it}}let F=C%D;if(F>0)C+=D-F;return P.__size=C,P.__cache={},this}function A(P,I){let C={boundary:0,storage:0};if(typeof P==="number"||typeof P==="boolean")C.boundary=4,C.storage=4;else if(P.isVector2)C.boundary=8,C.storage=8;else if(P.isVector3||P.isColor)C.boundary=16,C.storage=12;else if(P.isVector4)C.boundary=16,C.storage=16;else if(P.isMatrix3)C.boundary=16,C.storage=48;else if(P.isMatrix4)C.boundary=16,C.storage=64;else if(P.isTexture)Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(P))C.boundary=16,C.storage=P.byteLength;else Bt("WebGLRenderer: Unsupported uniform value type.",P);if(I===!0)C.boundary=16,C.storage=Math.ceil(C.storage/16)*16;return C}function y(P){let I=P.target;I.removeEventListener("dispose",y),e.deleteBuffer(h[I.id]),delete h[I.id],delete u[I.id]}function S(){for(let P in h)e.deleteBuffer(h[P]);h={},u={}}return{bind:d,update:f,dispose:S}}var Ug=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Sn=null;function Fg(){if(Sn===null)Sn=new Co(Ug,16,16,li,xn),Sn.name="DFG_LUT",Sn.minFilter=sn,Sn.magFilter=sn,Sn.wrapS=fr,Sn.wrapT=fr,Sn.generateMipmaps=!1,Sn.needsUpdate=!0;return Sn}class jo{constructor(e={}){let{canvas:r=qc(),context:a=null,depth:l=!0,stencil:h=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:p=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:_=!1,outputBufferType:x=pn}=e;this.isWebGLRenderer=!0;let M;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=a.getContextAttributes().alpha}else M=u;let T=x,A=new Set([Na,Da,La]),y=new Set([pn,Xn,fs,oi,Pa,Ia]),S=new Uint32Array(4),P=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[]},C=null,D=null,F=[],b=[],w=null;this.domElement=r,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,Q=!1,z=null,J=null,lt=null,U=null;this._outputColorSpace=hi;let it=0,st=0,V=null,pt=-1,j=null,rt=new pe,dt=new pe,bt=null,at=new Gt(0),ht=0,{width:Et,height:It}=r,Ut=1,Tt=null,kt=null,At=new pe(0,0,Et,It),Vt=new pe(0,0,Et,It),oe=!1,Jt=new ri,ue=new Ar,me=!1,Ne=!1,We=new ae,de=new H,be=new pe,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function Ue(){return V===null?Ut:1}let k=a;function Ve(E,O){return r.getContext(E,O)}let ee,_e,xt,Qt,Ot,Ht,ye,R,g,L,q,Y,nt,ct,G,tt,ot,N,et,K,ut,ft,_t;try{let E={alpha:!0,depth:l,stencil:h,antialias:d,premultipliedAlpha:f,preserveDrawingBuffer:p,powerPreference:m,failIfMajorPerformanceCaveat:v};if("setAttribute"in r)r.setAttribute("data-engine",`three.js r${$l}`);if(r.addEventListener("webglcontextlost",yt,!1),r.addEventListener("webglcontextrestored",Ft,!1),r.addEventListener("webglcontextcreationerror",qt,!1),k===null){if(k=Ve("webgl2",E),k===null)if(Ve("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Nt()}catch(E){throw r.removeEventListener("webglcontextlost",yt,!1),r.removeEventListener("webglcontextrestored",Ft,!1),r.removeEventListener("webglcontextcreationerror",qt,!1),zt("WebGLRenderer: "+E.message),E}function Nt(){if(ee=new Yp(k),ee.init(),ut=new Cg(k,ee),_e=new Fp(k,ee,e,ut),xt=new Ag(k,ee),_e.reversedDepthBuffer&&_)xt.buffers.depth.setReversed(!0);J=k.createFramebuffer(),lt=k.createFramebuffer(),U=k.createFramebuffer(),Qt=new $p(k),Ot=new fg,Ht=new Rg(k,ee,xt,Ot,_e,ut,Qt),ye=new qp(B),R=new Ku(k),ft=new Np(k,R),g=new Zp(k,R,Qt,ft),L=new jp(k,g,R,ft,Qt),N=new Kp(k,_e,Ht),G=new Op(Ot),q=new dg(B,ye,ee,_e,ft,G),Y=new Dg(B,Ot),nt=new mg,ct=new Sg(ee),ot=new Dp(B,ye,xt,L,M,f),tt=new wg(B,L,_e),_t=new Ng(k,Qt,_e,xt),et=new Up(k,ee,Qt),K=new Jp(k,ee,Qt),Qt.programs=q.programs,B.capabilities=_e,B.extensions=ee,B.properties=Ot,B.renderLists=nt,B.shadowMap=tt,B.state=xt,B.info=Qt}if(T!==pn)w=new tm(T,r.width,r.height,d,l,h);let Lt=new Hh(B,k);this.xr=Lt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let E=ee.get("WEBGL_lose_context");if(E)E.loseContext()},this.forceContextRestore=function(){let E=ee.get("WEBGL_lose_context");if(E)E.restoreContext()},this.getPixelRatio=function(){return Ut},this.setPixelRatio=function(E){if(E===void 0)return;Ut=E,this.setSize(Et,It,!1)},this.getSize=function(E){return E.set(Et,It)},this.setSize=function(E,O,Z=!0){if(Lt.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Et=E,It=O,r.width=Math.floor(E*Ut),r.height=Math.floor(O*Ut),Z===!0)r.style.width=E+"px",r.style.height=O+"px";if(w!==null)w.setSize(r.width,r.height);this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(Et*Ut,It*Ut).floor()},this.setDrawingBufferSize=function(E,O,Z){Et=E,It=O,Ut=Z,r.width=Math.floor(E*Z),r.height=Math.floor(O*Z),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(T===pn){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(rt)},this.getViewport=function(E){return E.copy(At)},this.setViewport=function(E,O,Z,W){if(E.isVector4)At.set(E.x,E.y,E.z,E.w);else At.set(E,O,Z,W);xt.viewport(rt.copy(At).multiplyScalar(Ue()).round())},this.getScissor=function(E){return E.copy(Vt)},this.setScissor=function(E,O,Z,W){if(E.isVector4)Vt.set(E.x,E.y,E.z,E.w);else Vt.set(E,O,Z,W);xt.scissor(dt.copy(Vt).multiplyScalar(Ue()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(E){xt.setScissorTest(oe=E)},this.setOpaqueSort=function(E){Tt=E},this.setTransparentSort=function(E){kt=E},this.getClearColor=function(E){return E.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor(...arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,Z=!0){let W=0;if(E){let X=!1;if(V!==null){let gt=V.texture.format;X=A.has(gt)}if(X){let gt=V.texture.type,wt=y.has(gt),mt=ot.getClearColor(),Mt=ot.getClearAlpha(),{r:Pt,g:Xt,b:$t}=mt;if(wt)S[0]=Pt,S[1]=Xt,S[2]=$t,S[3]=Mt,k.clearBufferuiv(k.COLOR,0,S);else P[0]=Pt,P[1]=Xt,P[2]=$t,P[3]=Mt,k.clearBufferiv(k.COLOR,0,P)}else W|=k.COLOR_BUFFER_BIT}if(O)W|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(Z)W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(W!==0)k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),z=E},this.dispose=function(){r.removeEventListener("webglcontextlost",yt,!1),r.removeEventListener("webglcontextrestored",Ft,!1),r.removeEventListener("webglcontextcreationerror",qt,!1),ot.dispose(),nt.dispose(),ct.dispose(),Ht.dispose(),Ot.dispose(),ye.dispose(),L.dispose(),g.dispose(),ft.dispose(),_t.dispose(),q.dispose(),Lt.dispose(),Lt.removeEventListener("sessionstart",al),Lt.removeEventListener("sessionend",ol),jn.stop()};function yt(E){E.preventDefault(),as("WebGLRenderer: Context Lost."),Q=!0}function Ft(){as("WebGLRenderer: Context Restored."),Q=!1;let E=Qt.autoReset,O=tt.enabled,Z=tt.autoUpdate,W=tt.needsUpdate,X=tt.type;Nt(),Qt.autoReset=E,tt.enabled=O,tt.autoUpdate=Z,tt.needsUpdate=W,tt.type=X}function qt(E){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function St(E){let O=E.target;O.removeEventListener("dispose",St),re(O)}function re(E){Re(E),Ot.remove(E)}function Re(E){let O=Ot.get(E).programs;if(O!==void 0){if(O.forEach(function(Z){q.releaseProgram(Z)}),E.isShaderMaterial)q.releaseShaderCache(E)}}this.renderBufferDirect=function(E,O,Z,W,X,gt){if(O===null)O=ge;let wt=X.isMesh&&X.matrixWorld.determinantAffine()<0,mt=Qh(E,O,Z,W,X);xt.setMaterial(W,wt);let Mt=Z.index,Pt=1;if(W.wireframe===!0){if(Mt=g.getWireframeAttribute(Z),Mt===void 0)return;Pt=2}let Xt=Z.drawRange,$t=Z.attributes.position,Rt=Xt.start*Pt,Kt=(Xt.start+Xt.count)*Pt;if(gt!==null)Rt=Math.max(Rt,gt.start*Pt),Kt=Math.min(Kt,(gt.start+gt.count)*Pt);if(Mt!==null)Rt=Math.max(Rt,0),Kt=Math.min(Kt,Mt.count);else if($t!==void 0&&$t!==null)Rt=Math.max(Rt,0),Kt=Math.min(Kt,$t.count);let Se=Kt-Rt;if(Se<0||Se===1/0)return;ft.setup(X,W,mt,Z,Mt);let he,le=et;if(Mt!==null)he=R.get(Mt),le=K,le.setIndex(he);if(X.isMesh)if(W.wireframe===!0)xt.setLineWidth(W.wireframeLinewidth*Ue()),le.setMode(k.LINES);else le.setMode(k.TRIANGLES);else if(X.isLine){let Oe=W.linewidth;if(Oe===void 0)Oe=1;if(xt.setLineWidth(Oe*Ue()),X.isLineSegments)le.setMode(k.LINES);else if(X.isLineLoop)le.setMode(k.LINE_LOOP);else le.setMode(k.LINE_STRIP)}else if(X.isPoints)le.setMode(k.POINTS);else if(X.isSprite)le.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(!ee.get("WEBGL_multi_draw")){let{_multiDrawStarts:Oe,_multiDrawCounts:Ct,_multiDrawCount:Xe}=X,ne=Mt?R.get(Mt).bytesPerElement:1,Qn=Ot.get(W).currentProgram.getUniforms();for(let Be=0;Be<Xe;Be++)Qn.setValue(k,"_gl_DrawID",Be),le.render(Oe[Be]/ne,Ct[Be])}else le.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else if(X.isInstancedMesh)le.renderInstances(Rt,Se,X.count);else if(Z.isInstancedBufferGeometry){let Oe=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ct=Math.min(Z.instanceCount,Oe);le.renderInstances(Rt,Se,Ct)}else le.render(Rt,Se)};function bn(E,O,Z,W){if(z!==null&&E.isNodeMaterial)z.setObject(W,E);if(me===!0)G.setState(E,Z,!1);if(E.transparent===!0&&E.side===tn&&E.forceSinglePass===!1)E.side=He,E.needsUpdate=!0,Zi(E,O,W),E.side=Hn,E.needsUpdate=!0,Zi(E,O,W),E.side=tn;else Zi(E,O,W)}this.compile=function(E,O,Z=null){if(Z===null)Z=E;if(z!==null)z.renderStart(E,O,Z);if(D=ct.get(Z),D.init(O),b.push(D),Z.traverseVisible(function(X){if(X.isLight&&X.layers.test(O.layers)){if(D.pushLight(X),X.castShadow)D.pushShadow(X)}}),E!==Z)E.traverseVisible(function(X){if(X.isLight&&X.layers.test(O.layers)){if(D.pushLight(X),X.castShadow)D.pushShadow(X)}});if(D.setupLights(),z!==null)z.updateLights(D.state.lightsArray);if(Ne=this.localClippingEnabled,me=G.init(this.clippingPlanes,Ne),me===!0)G.setGlobalState(this.clippingPlanes,O);if(z!==null)tt.render(D.state.shadowsArray,Z,O);let W=new Set;if(E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let gt=X.material;if(gt)if(Array.isArray(gt))for(let wt=0;wt<gt.length;wt++){let mt=gt[wt];bn(mt,Z,O,X),W.add(mt)}else bn(gt,Z,O,X),W.add(gt)}),D=b.pop(),z!==null)z.renderEnd();return W},this.compileAsync=function(E,O,Z=null){let W=this.compile(E,O,Z);return new Promise((X)=>{function gt(){if(W.forEach(function(wt){let Mt=Ot.get(wt).currentProgram;if(Mt===void 0||Mt.isReady())W.delete(wt)}),W.size===0){X(E);return}setTimeout(gt,10)}if(ee.get("KHR_parallel_shader_compile")!==null)gt();else setTimeout(gt,10)})};let Yr=null;function Kh(E){if(Yr)Yr(E)}function al(){jn.stop()}function ol(){jn.start()}let jn=new Th;if(jn.setAnimationLoop(Kh),typeof self<"u")jn.setContext(self);this.setAnimationLoop=function(E){Yr=E,Lt.setAnimationLoop(E),E===null?jn.stop():jn.start()},Lt.addEventListener("sessionstart",al),Lt.addEventListener("sessionend",ol),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Q===!0)return;if(z!==null)z.renderStart(E,O);let Z=Lt.enabled===!0&&Lt.isPresenting===!0,W=w!==null&&(V===null||Z)&&w.begin(B,V);if(E.matrixWorldAutoUpdate===!0)E.updateMatrixWorld();if(O.parent===null&&O.matrixWorldAutoUpdate===!0)O.updateMatrixWorld();if(Lt.enabled===!0&&Lt.isPresenting===!0&&(w===null||w.isCompositing()===!1)){if(Lt.cameraAutoUpdate===!0)Lt.updateCamera(O);O=Lt.getCamera()}if(E.isScene===!0)E.onBeforeRender(B,E,O,V);if(D=ct.get(E,b.length),D.init(O),D.state.textureUnits=Ht.getTextureUnits(),b.push(D),We.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera)ue.setFromArrayCamera(O);else Jt.setFromProjectionMatrix(We,vo,O.reversedDepth);if(Ne=this.localClippingEnabled,me=G.init(this.clippingPlanes,Ne),C=nt.get(E,F.length),C.init(),F.push(C),this.info.render.frame++,Lt.enabled===!0&&Lt.isPresenting===!0){let wt=B.xr.getDepthSensingMesh();if(wt!==null)Zr(wt,O,-1/0,B.sortObjects)}if(Zr(E,O,0,B.sortObjects),C.finish(),z!==null)z.updateLights(D.state.lightsArray);if(B.sortObjects===!0)C.sort(Tt,kt);if(ve=Lt.enabled===!1||Lt.isPresenting===!1||Lt.hasDepthSensing()===!1,ve)ot.addToRenderList(C,E);if(this.info.autoReset===!0)this.info.reset();if(me===!0)G.beginShadows();let X=D.state.shadowsArray;if(tt.render(X,E,O),me===!0)G.endShadows();if((W&&w.hasRenderPass())===!1){let wt=C.opaque,mt=C.transmissive;if(D.setupLights(),O.isArrayCamera){let Mt=O.cameras;if(mt.length>0)for(let Pt=0,Xt=Mt.length;Pt<Xt;Pt++){let $t=Mt[Pt];cl(wt,mt,E,$t)}if(ve)ot.render(E);for(let Pt=0,Xt=Mt.length;Pt<Xt;Pt++){let $t=Mt[Pt];ll(C,E,$t,$t.viewport)}}else{if(mt.length>0)cl(wt,mt,E,O);if(ve)ot.render(E);ll(C,E,O)}}if(V!==null&&st===0)Ht.updateMultisampleRenderTarget(V),Ht.updateRenderTargetMipmap(V);if(W)w.end(B);if(E.isScene===!0)E.onAfterRender(B,E,O);if(ft.resetDefaultState(),pt=-1,j=null,b.pop(),b.length>0){if(D=b[b.length-1],Ht.setTextureUnits(D.state.textureUnits),me===!0)G.setGlobalState(B.clippingPlanes,D.state.camera)}else D=null;if(F.pop(),F.length>0)C=F[F.length-1];else C=null;if(z!==null)z.renderEnd()};function Zr(E,O,Z,W){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD){if(E.autoUpdate===!0)E.update(O)}else if(E.isLight){if(D.pushLight(E),E.castShadow)D.pushShadow(E)}else if(E.isSprite){let wt=O.isArrayCamera?ue:Jt;if(!E.frustumCulled||E.intersectsFrustum(wt)){if(W)be.setFromMatrixPosition(E.matrixWorld).applyMatrix4(We);let mt=L.update(E),Mt=E.material;if(Mt.visible)C.push(E,mt,Mt,Z,be.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){let wt=O.isArrayCamera?ue:Jt;if(!E.frustumCulled||E.intersectsFrustum(wt)){let mt=L.update(E),Mt=E.material;if(W){if(E.boundingSphere!==void 0){if(E.boundingSphere===null)E.computeBoundingSphere();be.copy(E.boundingSphere.center)}else{if(mt.boundingSphere===null)mt.computeBoundingSphere();be.copy(mt.boundingSphere.center)}be.applyMatrix4(E.matrixWorld).applyMatrix4(We)}if(Array.isArray(Mt)){let Pt=mt.groups;for(let Xt=0,$t=Pt.length;Xt<$t;Xt++){let Rt=Pt[Xt],Kt=Mt[Rt.materialIndex];if(Kt&&Kt.visible)C.push(E,mt,Kt,Z,be.z,Rt,O)}}else if(Mt.visible)C.push(E,mt,Mt,Z,be.z,null,O)}}}let gt=E.children;for(let wt=0,mt=gt.length;wt<mt;wt++)Zr(gt[wt],O,Z,W)}function ll(E,O,Z,W){let{opaque:X,transmissive:gt,transparent:wt}=E;if(D.setupLightsView(Z),me===!0)G.setGlobalState(B.clippingPlanes,Z);if(W)xt.viewport(rt.copy(W));if(X.length>0)Ds(X,O,Z);if(gt.length>0)Ds(gt,O,Z);if(wt.length>0)Ds(wt,O,Z);xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function cl(E,O,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[W.id]===void 0){let Rt=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[W.id]=new an(1,1,{generateMipmaps:!0,type:Rt?xn:pn,minFilter:Vn,samples:Math.max(4,_e.samples),stencilBuffer:h,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}let gt=D.state.transmissionRenderTarget[W.id],wt=W.viewport||rt;gt.setSize(wt.z*B.transmissionResolutionScale,wt.w*B.transmissionResolutionScale);let mt=B.getRenderTarget(),Mt=B.getActiveCubeFace(),Pt=B.getActiveMipmapLevel();if(B.setRenderTarget(gt),B.getClearColor(at),ht=B.getClearAlpha(),ht<1)B.setClearColor(16777215,0.5);if(B.clear(),ve)ot.render(Z);let Xt=B.toneMapping;B.toneMapping=_n;let $t=W.viewport;if(W.viewport!==void 0)W.viewport=void 0;if(D.setupLightsView(W),me===!0)G.setGlobalState(B.clippingPlanes,W);if(Ds(E,Z,W),Ht.updateMultisampleRenderTarget(gt),Ht.updateRenderTargetMipmap(gt),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let Kt=0,Se=O.length;Kt<Se;Kt++){let he=O[Kt],{object:le,geometry:Oe,material:Ct,group:Xe}=he;if(Ct.side===tn&&le.layers.test(W.layers)){let ne=Ct.side;Ct.side=He,Ct.needsUpdate=!0,hl(le,Z,W,Oe,Ct,Xe),Ct.side=ne,Ct.needsUpdate=!0,Rt=!0}}if(Rt===!0)Ht.updateMultisampleRenderTarget(gt),Ht.updateRenderTargetMipmap(gt)}if(B.setRenderTarget(mt,Mt,Pt),B.setClearColor(at,ht),$t!==void 0)W.viewport=$t;B.toneMapping=Xt}function Ds(E,O,Z){let W=O.isScene===!0?O.overrideMaterial:null;for(let X=0,gt=E.length;X<gt;X++){let wt=E[X],{object:mt,geometry:Mt,group:Pt}=wt,Xt=wt.material;if(Xt.allowOverride===!0&&W!==null)Xt=W;if(mt.layers.test(Z.layers))hl(mt,O,Z,Mt,Xt,Pt)}}function hl(E,O,Z,W,X,gt){if(z!==null&&X.isNodeMaterial)z.setObject(E,X);if(E.onBeforeRender(B,O,Z,W,X,gt),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(B,O,Z,W,E,gt),X.transparent===!0&&X.side===tn&&X.forceSinglePass===!1)X.side=He,X.needsUpdate=!0,B.renderBufferDirect(Z,O,W,X,E,gt),X.side=Hn,X.needsUpdate=!0,B.renderBufferDirect(Z,O,W,X,E,gt),X.side=tn;else B.renderBufferDirect(Z,O,W,X,E,gt);E.onAfterRender(B,O,Z,W,X,gt)}function ul(E){let O=0;for(let Z of E)if(Z.texture!==null)O++;return O}function Zi(E,O,Z){if(O.isScene!==!0)O=ge;let W=Ot.get(E),X=D.state.lights,gt=D.state.shadowsArray,wt=X.state.version,mt=q.getParameters(E,X.state,gt,O,Z,D.state.lightProbeGridArray),Mt=q.getProgramCacheKey(mt),Pt=W.programs;W.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let Xt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;if(W.envMap=ye.get(E.envMap||W.environment,Xt),W.envMapRotation=W.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Pt===void 0)E.addEventListener("dispose",St),Pt=new Map,W.programs=Pt,W.programVariants=new Map;let $t=Pt.get(Mt);if($t!==void 0){if(W.currentProgram===$t&&W.lightsStateVersion===wt)return fl(E,mt),$t}else{if(mt.uniforms=q.getUniforms(E),z!==null&&E.isNodeMaterial)z.build(E,Z,mt);E.onBeforeCompile(mt,B),$t=q.acquireProgram(mt,Mt),Pt.set(Mt,$t),W.uniforms=mt.uniforms}let Rt=W.uniforms;if(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)Rt.clippingPlanes=G.uniform;if(fl(E,mt),W.needsLights=eu(E),W.lightsStateVersion=wt,W.needsLights)Rt.ambientLightColor.value=X.state.ambient,Rt.lightProbe.value=X.state.probe,Rt.sunLights.value=X.state.sun,Rt.sunLightShadows.value=X.state.sunShadow,Rt.directionalLights.value=X.state.directional,Rt.directionalLightShadows.value=X.state.directionalShadow,Rt.spotLights.value=X.state.spot,Rt.spotLightShadows.value=X.state.spotShadow,Rt.rectAreaLights.value=X.state.rectArea,Rt.ltc_1.value=X.state.rectAreaLTC1,Rt.ltc_2.value=X.state.rectAreaLTC2,Rt.pointLights.value=X.state.point,Rt.pointLightShadows.value=X.state.pointShadow,Rt.hemisphereLights.value=X.state.hemi,Rt.sunShadowMatrix.value=X.state.sunShadowMatrix,Rt.sunShadowCascade.value=X.state.sunShadowCascade,Rt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Rt.spotLightMatrix.value=X.state.spotLightMatrix,Rt.spotLightMap.value=X.state.spotLightMap,Rt.pointShadowMatrix.value=X.state.pointShadowMatrix;return W.numLightProbeGrids=ul(D.state.lightProbeGridArray),W.currentProgram=$t,W.uniformsList=null,$t}function jh(E,O,Z,W,X){let gt=Ot.get(E),wt=gt.currentProgram.id+","+W+","+X,mt=gt.programVariants.get(wt);if(mt===void 0)mt=Zi(E,O,Z),gt.programVariants.set(wt,mt);else gt.currentProgram=mt,gt.uniformsList=null,gt.outputColorSpace=W,gt.toneMapping=X;return mt}function dl(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=Ps.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function fl(E,O){let Z=Ot.get(E);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function Qh(E,O,Z,W,X){if(O.isScene!==!0)O=ge;Ht.resetTextureUnits();let gt=O.fog,wt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,mt=V===null?B.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:jt.workingColorSpace,Mt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Pt=ye.get(W.envMap||wt,Mt),Xt=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,$t=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Rt=!!Z.morphAttributes.position,Kt=!!Z.morphAttributes.normal,Se=!!Z.morphAttributes.color,he=_n;if(W.toneMapped){if(V===null||V.isXRRenderTarget===!0)he=B.toneMapping}let le=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Oe=le!==void 0?le.length:0,Ct=Ot.get(W),Xe=D.state.lights;if(me===!0){if(Ne===!0||E!==j){let fe=E===j&&W.id===pt;G.setState(W,E,fe)}}let ne=!1,Qn=!1;if(W.version===Ct.__version){if(Ct.needsLights&&Ct.lightsStateVersion!==Xe.state.version)ne=!0;else if(X.isBatchedMesh&&Ct.batching===!1)ne=!0;else if(!X.isBatchedMesh&&Ct.batching===!0)ne=!0;else if(X.isBatchedMesh&&Ct.batchingColor===!0&&X._colorsTexture===null)ne=!0;else if(X.isBatchedMesh&&Ct.batchingColor===!1&&X._colorsTexture!==null)ne=!0;else if(X.isInstancedMesh&&Ct.instancing===!1)ne=!0;else if(!X.isInstancedMesh&&Ct.instancing===!0)ne=!0;else if(X.isSkinnedMesh&&Ct.skinning===!1)ne=!0;else if(!X.isSkinnedMesh&&Ct.skinning===!0)ne=!0;else if(X.isInstancedMesh&&Ct.instancingColor===!0&&X.instanceColor===null)ne=!0;else if(X.isInstancedMesh&&Ct.instancingColor===!1&&X.instanceColor!==null)ne=!0;else if(X.isInstancedMesh&&Ct.instancingMorph===!0&&X.morphTexture===null)ne=!0;else if(X.isInstancedMesh&&Ct.instancingMorph===!1&&X.morphTexture!==null)ne=!0;else if(Ct.envMap!==Pt)ne=!0;else if(W.fog===!0&&Ct.fog!==gt)ne=!0;else if(Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==G.numPlanes||Ct.numIntersection!==G.numIntersection))ne=!0;else if(Ct.vertexAlphas!==Xt)ne=!0;else if(Ct.vertexTangents!==$t)ne=!0;else if(Ct.morphTargets!==Rt)ne=!0;else if(Ct.morphNormals!==Kt)ne=!0;else if(Ct.morphColors!==Se)ne=!0;else if(Ct.morphTargetsCount!==Oe)ne=!0;else if(Ct.numLightProbeGrids!==ul(D.state.lightProbeGridArray))ne=!0;else if(Ct.outputColorSpace!==mt||Ct.toneMapping!==he)Qn=!0}else ne=!0,Ct.__version=W.version;let Be=Ct.currentProgram;if(ne===!0||Qn===!0){if(Be=Qn===!0?jh(W,O,X,mt,he):Zi(W,O,X),z&&W.isNodeMaterial)z.onUpdateProgram(W,Be,Ct)}let Ns=!1,Nn=!1,ti=!1,te=Be.getUniforms(),Fe=Ct.uniforms;if(xt.useProgram(Be.program))Ns=!0,Nn=!0,ti=!0;if(W.id!==pt)pt=W.id,Nn=!0;if(Ns||j!==E){if(xt.buffers.depth.getReversed()&&E.reversedDepth!==!0)E._reversedDepth=!0,E.updateProjectionMatrix();te.setValue(k,"projectionMatrix",E.projectionMatrix),te.setValue(k,"viewMatrix",E.matrixWorldInverse);let Ce=te.map.cameraPosition;if(Ce!==void 0)Ce.setValue(k,de.setFromMatrixPosition(E.matrixWorld));if(_e.logarithmicDepthBuffer)te.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2));if(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)te.setValue(k,"isOrthographic",E.isOrthographicCamera===!0);if(j!==E)j=E,Nn=!0,ti=!0}if(Ct.needsLights){if(Xe.state.sunShadowMap.length>0)te.setValue(k,"sunShadowMap",Xe.state.sunShadowMap,Ht);if(Xe.state.directionalShadowMap.length>0)te.setValue(k,"directionalShadowMap",Xe.state.directionalShadowMap,Ht);if(Xe.state.spotShadowMap.length>0)te.setValue(k,"spotShadowMap",Xe.state.spotShadowMap,Ht);if(Xe.state.pointShadowMap.length>0)te.setValue(k,"pointShadowMap",Xe.state.pointShadowMap,Ht)}if(X.isSkinnedMesh){te.setOptional(k,X,"bindMatrix"),te.setOptional(k,X,"bindMatrixInverse");let fe=X.skeleton;if(fe){if(fe.boneTexture===null)fe.computeBoneTexture();te.setValue(k,"boneTexture",fe.boneTexture,Ht)}}if(X.isBatchedMesh){if(te.setOptional(k,X,"batchingTexture"),te.setValue(k,"batchingTexture",X._matricesTexture,Ht),te.setOptional(k,X,"batchingIdTexture"),te.setValue(k,"batchingIdTexture",X._indirectTexture,Ht),te.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null)te.setValue(k,"batchingColorTexture",X._colorsTexture,Ht)}let cn=Z.morphAttributes;if(cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)N.update(X,Z,Be);if(Nn||Ct.receiveShadow!==X.receiveShadow)Ct.receiveShadow=X.receiveShadow,te.setValue(k,"receiveShadow",X.receiveShadow);if((W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null)Fe.envMapIntensity.value=O.environmentIntensity;if(Fe.dfgLUT!==void 0)Fe.dfgLUT.value=Fg();if(Nn){if(te.setValue(k,"toneMappingExposure",B.toneMappingExposure),Ct.needsLights)tu(Fe,ti);if(gt&&W.fog===!0)Y.refreshFogUniforms(Fe,gt);if(Y.refreshMaterialUniforms(Fe,W,Ut,It,D.state.transmissionRenderTarget[E.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let fe=I,Ce=0;for(let En of D.state.lightProbeGridArray){if(En.texture===null)continue;fe.textures[Ce]=En.texture,fe.min[Ce]=En.boundingBox.min,fe.max[Ce]=En.boundingBox.max,fe.resolution[Ce]=En.resolution,Ce++}for(let En in fe)fe[En].length=Ce;Fe.probesSH.value=fe.textures,Fe.probesMin.value=fe.min,Fe.probesMax.value=fe.max,Fe.probesResolution.value=fe.resolution}Ps.upload(k,dl(Ct),Fe,Ht)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0)Ps.upload(k,dl(Ct),Fe,Ht),W.uniformsNeedUpdate=!1;if(W.isSpriteMaterial)te.setValue(k,"center",X.center);if(te.setValue(k,"modelViewMatrix",X.modelViewMatrix),te.setValue(k,"normalMatrix",X.normalMatrix),te.setValue(k,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let fe=W.uniformsGroups;for(let Ce=0,En=fe.length;Ce<En;Ce++){let ml=fe[Ce];_t.update(ml,Be),_t.bind(ml,Be)}}return Be}function tu(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function eu(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return it},this.getActiveMipmapLevel=function(){return st},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(E,O,Z){let W=Ot.get(E);if(W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1)W.__useRenderToTexture=!1;Ot.get(E.texture).__webglTexture=O,Ot.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let Z=Ot.get(E);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,Z=0){V=E,it=O,st=Z;let W=null,X=!1,gt=!1;if(E){let mt=Ot.get(E);if(mt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(k.FRAMEBUFFER,mt.__webglFramebuffer),rt.copy(E.viewport),dt.copy(E.scissor),bt=E.scissorTest,xt.viewport(rt),xt.scissor(dt),xt.setScissorTest(bt),pt=-1;return}else if(mt.__webglFramebuffer===void 0)Ht.setupRenderTarget(E);else if(mt.__hasExternalTextures)Ht.rebindTextures(E,Ot.get(E.texture).__webglTexture,Ot.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Xt=E.depthTexture;if(mt.__boundDepthTexture!==Xt){if(Xt!==null&&Ot.has(Xt)&&(E.width!==Xt.image.width||E.height!==Xt.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(E)}}let Mt=E.texture;if(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)gt=!0;let Pt=Ot.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget){if(Array.isArray(Pt[O]))W=Pt[O][Z];else W=Pt[O];X=!0}else if(E.samples>0&&Ht.useMultisampledRTT(E)===!1)W=Ot.get(E).__webglMultisampledFramebuffer;else if(Array.isArray(Pt))W=Pt[Z];else W=Pt;rt.copy(E.viewport),dt.copy(E.scissor),bt=E.scissorTest}else rt.copy(At).multiplyScalar(Ut).floor(),dt.copy(Vt).multiplyScalar(Ut).floor(),bt=oe;if(Z!==0)W=J;if(xt.bindFramebuffer(k.FRAMEBUFFER,W))xt.drawBuffers(E,W);if(xt.viewport(rt),xt.scissor(dt),xt.setScissorTest(bt),X){let mt=Ot.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+O,mt.__webglTexture,Z)}else if(gt){let mt=O;for(let Mt=0;Mt<E.textures.length;Mt++){let Pt=Ot.get(E.textures[Mt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Mt,Pt.__webglTexture,Z,mt)}}else if(E!==null&&Z!==0){let mt=Ot.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,mt.__webglTexture,Z)}pt=-1};function pl(E){let O=Ot.get(E);if(O.__readFormat!==E.format||O.__readType!==E.type)O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=_e.textureFormatReadable(E.format),O.__typeReadable=_e.textureTypeReadable(E.type);return O}if(this.readRenderTargetPixels=function(E,O,Z,W,X,gt,wt,mt=0){if(!(E&&E.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Ot.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&wt!==void 0){if(Mt=Mt[wt],Array.isArray(Mt))Mt=Mt[0]}if(Mt){xt.bindFramebuffer(k.FRAMEBUFFER,Mt);try{let Pt=E.textures[mt],{format:Xt,type:$t}=Pt;if(E.textures.length>1)k.readBuffer(k.COLOR_ATTACHMENT0+mt);let Rt=pl(Pt);if(Rt.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Rt.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(O>=0&&O<=E.width-W&&(Z>=0&&Z<=E.height-X))k.readPixels(O,Z,W,X,ut.convert(Xt),ut.convert($t),gt)}finally{let Pt=V!==null?Ot.get(V).__webglFramebuffer:null;xt.bindFramebuffer(k.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(E,O,Z,W,X,gt,wt,mt=0){if(!(E&&E.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Ot.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&wt!==void 0){if(Mt=Mt[wt],Array.isArray(Mt))Mt=Mt[0]}if(Mt)if(O>=0&&O<=E.width-W&&(Z>=0&&Z<=E.height-X)){xt.bindFramebuffer(k.FRAMEBUFFER,Mt);let Pt=E.textures[mt],{format:Xt,type:$t}=Pt;if(E.textures.length>1)k.readBuffer(k.COLOR_ATTACHMENT0+mt);let Rt=pl(Pt);if(Rt.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Rt.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Kt),k.bufferData(k.PIXEL_PACK_BUFFER,gt.byteLength,k.STREAM_READ),k.readPixels(O,Z,W,X,ut.convert(Xt),ut.convert($t),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Se=V!==null?Ot.get(V).__webglFramebuffer:null;xt.bindFramebuffer(k.FRAMEBUFFER,Se);let he=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Zc(k,he,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Kt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,gt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Kt),k.deleteSync(he),gt}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,Z=0){let W=Math.pow(2,-Z),X=Math.floor(E.image.width*W),gt=Math.floor(E.image.height*W),wt=O!==null?O.x:0,mt=O!==null?O.y:0;Ht.setTexture2D(E,0),k.copyTexSubImage2D(k.TEXTURE_2D,Z,0,0,wt,mt,X,gt),xt.unbindTexture()},this.copyTextureToTexture=function(E,O,Z=null,W=null,X=0,gt=0){let wt,mt,Mt,Pt,Xt,$t,Rt,Kt,Se,he=E.isCompressedTexture?E.mipmaps[gt]:E.image;if(Z!==null)wt=Z.max.x-Z.min.x,mt=Z.max.y-Z.min.y,Mt=Z.isBox3?Z.max.z-Z.min.z:1,Pt=Z.min.x,Xt=Z.min.y,$t=Z.isBox3?Z.min.z:0;else{let te=Math.pow(2,-X);if(wt=Math.floor(he.width*te),mt=Math.floor(he.height*te),E.isDataArrayTexture)Mt=he.depth;else if(E.isData3DTexture)Mt=Math.floor(he.depth*te);else Mt=1;Pt=0,Xt=0,$t=0}if(W!==null)Rt=W.x,Kt=W.y,Se=W.z;else Rt=0,Kt=0,Se=0;let le=ut.convert(O.format),Oe=ut.convert(O.type),Ct;if(O.isData3DTexture)Ht.setTexture3D(O,0),Ct=k.TEXTURE_3D;else if(O.isDataArrayTexture||O.isCompressedArrayTexture)Ht.setTexture2DArray(O,0),Ct=k.TEXTURE_2D_ARRAY;else Ht.setTexture2D(O,0),Ct=k.TEXTURE_2D;xt.activeTexture(k.TEXTURE0),xt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,O.flipY),xt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),xt.pixelStorei(k.UNPACK_ALIGNMENT,O.unpackAlignment);let Xe=xt.getParameter(k.UNPACK_ROW_LENGTH),ne=xt.getParameter(k.UNPACK_IMAGE_HEIGHT),Qn=xt.getParameter(k.UNPACK_SKIP_PIXELS),Be=xt.getParameter(k.UNPACK_SKIP_ROWS),Ns=xt.getParameter(k.UNPACK_SKIP_IMAGES);xt.pixelStorei(k.UNPACK_ROW_LENGTH,he.width),xt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,he.height),xt.pixelStorei(k.UNPACK_SKIP_PIXELS,Pt),xt.pixelStorei(k.UNPACK_SKIP_ROWS,Xt),xt.pixelStorei(k.UNPACK_SKIP_IMAGES,$t);let Nn=E.isDataArrayTexture||E.isData3DTexture,ti=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let te=Ot.get(E),Fe=Ot.get(O),cn=Ot.get(te.__renderTarget),fe=Ot.get(Fe.__renderTarget);xt.bindFramebuffer(k.READ_FRAMEBUFFER,cn.__webglFramebuffer),xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let Ce=0;Ce<Mt;Ce++){if(Nn)k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ot.get(E).__webglTexture,X,$t+Ce),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ot.get(O).__webglTexture,gt,Se+Ce);k.blitFramebuffer(Pt,Xt,Pt+wt,Xt+mt,Rt,Kt,Rt+wt,Kt+mt,k.DEPTH_BUFFER_BIT,k.NEAREST)}xt.bindFramebuffer(k.READ_FRAMEBUFFER,null),xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||Ot.has(E)){let te=Ot.get(E),Fe=Ot.get(O);xt.bindFramebuffer(k.READ_FRAMEBUFFER,lt),xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,U);for(let cn=0;cn<Mt;cn++){if(Nn)k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,te.__webglTexture,X,$t+cn);else k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,te.__webglTexture,X);if(ti)k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Fe.__webglTexture,gt,Se+cn);else k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Fe.__webglTexture,gt);if(X!==0)k.blitFramebuffer(Pt,Xt,Pt+wt,Xt+mt,Rt,Kt,Rt+wt,Kt+mt,k.COLOR_BUFFER_BIT,k.NEAREST);else if(ti)k.copyTexSubImage3D(Ct,gt,Rt,Kt,Se+cn,Pt,Xt,wt,mt);else k.copyTexSubImage2D(Ct,gt,Rt,Kt,Pt,Xt,wt,mt)}xt.bindFramebuffer(k.READ_FRAMEBUFFER,null),xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(ti)if(E.isDataTexture||E.isData3DTexture)k.texSubImage3D(Ct,gt,Rt,Kt,Se,wt,mt,Mt,le,Oe,he.data);else if(O.isCompressedArrayTexture)k.compressedTexSubImage3D(Ct,gt,Rt,Kt,Se,wt,mt,Mt,le,he.data);else k.texSubImage3D(Ct,gt,Rt,Kt,Se,wt,mt,Mt,le,Oe,he);else if(E.isDataTexture)k.texSubImage2D(k.TEXTURE_2D,gt,Rt,Kt,wt,mt,le,Oe,he.data);else if(E.isCompressedTexture)k.compressedTexSubImage2D(k.TEXTURE_2D,gt,Rt,Kt,he.width,he.height,le,he.data);else k.texSubImage2D(k.TEXTURE_2D,gt,Rt,Kt,wt,mt,le,Oe,he);if(xt.pixelStorei(k.UNPACK_ROW_LENGTH,Xe),xt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ne),xt.pixelStorei(k.UNPACK_SKIP_PIXELS,Qn),xt.pixelStorei(k.UNPACK_SKIP_ROWS,Be),xt.pixelStorei(k.UNPACK_SKIP_IMAGES,Ns),gt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0)k.generateMipmap(Ct);xt.unbindTexture()},this.initRenderTarget=function(E){if(Ot.get(E).__webglFramebuffer===void 0)Ht.setupRenderTarget(E)},this.initTexture=function(E){if(E.isCubeTexture)Ht.setTextureCube(E,0);else if(E.isData3DTexture)Ht.setTexture3D(E,0);else if(E.isDataArrayTexture||E.isCompressedArrayTexture)Ht.setTexture2DArray(E,0);else Ht.setTexture2D(E,0);xt.unbindTexture()},this.resetState=function(){it=0,st=0,V=null,xt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vo}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let r=this.getContext();r.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(e),r.unpackColorSpace=jt._getUnpackColorSpace()}}var Wh={type:"change"},tl={type:"start"},Xh={type:"end"},qr=new Zn,Vh=new nn,Bg=Math.cos(70*Eo.DEG2RAD),Ae=new H,Je=2*Math.PI,ie={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Qo=0.000001;class el extends zr{constructor(e,r=null){super(e,r);if(this.state=ie.NONE,this.target=new H,this.cursor=new H,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:kn.ROTATE,MIDDLE:kn.DOLLY,RIGHT:kn.PAN},this.touches={ONE:fn.ROTATE,TWO:fn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new H,this._lastQuaternion=new rn,this._lastTargetPosition=new H,this._quat=new rn().setFromUnitVectors(e.up,new H(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new As,this._sphericalDelta=new As,this._scale=1,this._panOffset=new H,this._rotateStart=new Dt,this._rotateEnd=new Dt,this._rotateDelta=new Dt,this._panStart=new Dt,this._panEnd=new Dt,this._panDelta=new Dt,this._dollyStart=new Dt,this._dollyEnd=new Dt,this._dollyDelta=new Dt,this._dollyDirection=new H,this._mouse=new Dt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=kg.bind(this),this._onPointerDown=zg.bind(this),this._onPointerUp=Hg.bind(this),this._onContextMenu=Zg.bind(this),this._onMouseWheel=Vg.bind(this),this._onKeyDown=Xg.bind(this),this._onTouchStart=qg.bind(this),this._onTouchMove=Yg.bind(this),this._onMouseDown=Gg.bind(this),this._onMouseMove=Wg.bind(this),this._interceptControlDown=Jg.bind(this),this._interceptControlUp=$g.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(e){if(this._cursorStyle=e,e==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ie.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Wh),this.update(),this.state=ie.NONE}pan(e,r){this._pan(e,r),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let r=this.object.position;if(Ae.copy(r).sub(this.target),Ae.applyQuaternion(this._quat),this._spherical.setFromVector3(Ae),this.autoRotate&&this.state===ie.NONE)this._rotateLeft(this._getAutoRotationAngle(e));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let a=this.minAzimuthAngle,l=this.maxAzimuthAngle;if(isFinite(a)&&isFinite(l)){if(a<-Math.PI)a+=Je;else if(a>Math.PI)a-=Je;if(l<-Math.PI)l+=Je;else if(l>Math.PI)l-=Je;if(a<=l)this._spherical.theta=Math.max(a,Math.min(l,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(a+l)/2?Math.max(a,this._spherical.theta):Math.min(l,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let h=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),h=u!=this._spherical.radius}if(Ae.setFromSpherical(this._spherical),Ae.applyQuaternion(this._quatInverse),r.copy(this.target).add(Ae),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){let d=Ae.length();u=this._clampDistance(d*this._scale);let f=d-u;this.object.position.addScaledVector(this._dollyDirection,f),this.object.updateMatrixWorld(),h=!!f}else if(this.object.isOrthographicCamera){let d=new H(this._mouse.x,this._mouse.y,0);d.unproject(this.object);let f=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),h=f!==this.object.zoom;let p=new H(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(d),this.object.updateMatrixWorld(),u=Ae.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(u!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position);else if(qr.origin.copy(this.object.position),qr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(qr.direction))<Bg)this.object.lookAt(this.target);else Vh.setFromNormalAndCoplanarPoint(this.object.up,this.target),qr.intersectPlane(Vh,this.target)}else if(this.object.isOrthographicCamera){let u=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom)this.object.updateProjectionMatrix(),h=!0}if(this._scale=1,this._performCursorZoom=!1,h||this._lastPosition.distanceToSquared(this.object.position)>Qo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Qo||this._lastTargetPosition.distanceToSquared(this.target)>Qo)return this.dispatchEvent(Wh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(e){if(e!==null)return Je/60*this.autoRotateSpeed*e;else return Je/60/60*this.autoRotateSpeed}_getZoomScale(e){let r=Math.abs(e*0.01);return Math.pow(0.95,this.zoomSpeed*r)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,r){Ae.setFromMatrixColumn(r,0),Ae.multiplyScalar(-e),this._panOffset.add(Ae)}_panUp(e,r){if(this.screenSpacePanning===!0)Ae.setFromMatrixColumn(r,1);else Ae.setFromMatrixColumn(r,0),Ae.crossVectors(this.object.up,Ae);Ae.multiplyScalar(e),this._panOffset.add(Ae)}_pan(e,r){let a=this.domElement;if(this.object.isPerspectiveCamera){let l=this.object.position;Ae.copy(l).sub(this.target);let h=Ae.length();h*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*h/a.clientHeight,this.object.matrix),this._panUp(2*r*h/a.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/a.clientWidth,this.object.matrix),this._panUp(r*(this.object.top-this.object.bottom)/this.object.zoom/a.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(e){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=e;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(e,r){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let a=this.domElement.getBoundingClientRect(),l=e-a.left,h=r-a.top,{width:u,height:d}=a;this._mouse.x=l/u*2-1,this._mouse.y=-(h/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let r=this.domElement;this._rotateLeft(Je*this._rotateDelta.x/r.clientHeight),this._rotateUp(Je*this._rotateDelta.y/r.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){if(this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));if(this._dollyStart.copy(this._dollyEnd),this.zoomToCursor)this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize();this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){if(this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0)this._dollyIn(this._getZoomScale(e.deltaY));else if(e.deltaY>0)this._dollyOut(this._getZoomScale(e.deltaY));this.update()}_handleKeyDown(e){let r=!1;switch(e.code){case this.keys.UP:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(Je*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);r=!0;break;case this.keys.BOTTOM:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateUp(-Je*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);r=!0;break;case this.keys.LEFT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(Je*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);r=!0;break;case this.keys.RIGHT:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate)this._rotateLeft(-Je*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);r=!0;break}if(r)e.preventDefault(),this.update()}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let r=this._getSecondPointerPosition(e),a=0.5*(e.pageX+r.x),l=0.5*(e.pageY+r.y);this._rotateStart.set(a,l)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let r=this._getSecondPointerPosition(e),a=0.5*(e.pageX+r.x),l=0.5*(e.pageY+r.y);this._panStart.set(a,l)}}_handleTouchStartDolly(e){let r=this._getSecondPointerPosition(e),a=e.pageX-r.x,l=e.pageY-r.y,h=Math.sqrt(a*a+l*l);this._dollyStart.set(0,h)}_handleTouchStartDollyPan(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enablePan)this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){if(this.enableZoom)this._handleTouchStartDolly(e);if(this.enableRotate)this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let a=this._getSecondPointerPosition(e),l=0.5*(e.pageX+a.x),h=0.5*(e.pageY+a.y);this._rotateEnd.set(l,h)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let r=this.domElement;this._rotateLeft(Je*this._rotateDelta.x/r.clientHeight),this._rotateUp(Je*this._rotateDelta.y/r.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let r=this._getSecondPointerPosition(e),a=0.5*(e.pageX+r.x),l=0.5*(e.pageY+r.y);this._panEnd.set(a,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let r=this._getSecondPointerPosition(e),a=e.pageX-r.x,l=e.pageY-r.y,h=Math.sqrt(a*a+l*l);this._dollyEnd.set(0,h),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let u=(e.pageX+r.x)*0.5,d=(e.pageY+r.y)*0.5;this._updateZoomParameters(u,d)}_handleTouchMoveDollyPan(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enablePan)this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){if(this.enableZoom)this._handleTouchMoveDolly(e);if(this.enableRotate)this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let r=0;r<this._pointers.length;r++)if(this._pointers[r]==e.pointerId){this._pointers.splice(r,1);return}}_isTrackingPointer(e){for(let r=0;r<this._pointers.length;r++)if(this._pointers[r]==e.pointerId)return!0;return!1}_trackPointer(e){let r=this._pointerPositions[e.pointerId];if(r===void 0)r=new Dt,this._pointerPositions[e.pointerId]=r;r.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let r=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[r]}_customWheelEvent(e){let r=e.deltaMode,a={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(r){case 1:a.deltaY*=16;break;case 2:a.deltaY*=100;break}if(e.ctrlKey&&!this._controlActive)a.deltaY*=10;return a}}function zg(e){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(e))return;if(this._addPointer(e),e.pointerType==="touch")this._onTouchStart(e);else this._onMouseDown(e);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function kg(e){if(this.enabled===!1)return;if(e.pointerType==="touch")this._onTouchMove(e);else this._onMouseMove(e)}function Hg(e){switch(this._removePointer(e),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Xh),this.state=ie.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let r=this._pointers[0],a=this._pointerPositions[r];this._onTouchStart({pointerId:r,pageX:a.x,pageY:a.y});break}}function Gg(e){let r;switch(e.button){case 0:r=this.mouseButtons.LEFT;break;case 1:r=this.mouseButtons.MIDDLE;break;case 2:r=this.mouseButtons.RIGHT;break;default:r=-1}switch(r){case kn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=ie.DOLLY;break;case kn.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=ie.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=ie.ROTATE}break;case kn.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=ie.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=ie.PAN}break;default:this.state=ie.NONE}if(this.state!==ie.NONE)this.dispatchEvent(tl)}function Wg(e){switch(this.state){case ie.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case ie.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case ie.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function Vg(e){if(this.enabled===!1||this.enableZoom===!1||this.state!==ie.NONE)return;e.preventDefault(),this.dispatchEvent(tl),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Xh)}function Xg(e){if(this.enabled===!1)return;this._handleKeyDown(e)}function qg(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case fn.ROTATE:if(this.enableRotate===!1){this.state=ie.NONE;break}this._handleTouchStartRotate(e),this.state=ie.TOUCH_ROTATE;break;case fn.PAN:if(this.enablePan===!1){this.state=ie.NONE;break}this._handleTouchStartPan(e),this.state=ie.TOUCH_PAN;break;default:this.state=ie.NONE}break;case 2:switch(this.touches.TWO){case fn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=ie.TOUCH_DOLLY_PAN;break;case fn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=ie.TOUCH_DOLLY_ROTATE;break;default:this.state=ie.NONE}break;default:this.state=ie.NONE}if(this.state!==ie.NONE)this.dispatchEvent(tl)}function Yg(e){switch(this._trackPointer(e),this.state){case ie.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case ie.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case ie.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case ie.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=ie.NONE}}function Zg(e){if(this.enabled===!1)return;e.preventDefault()}function Jg(e){if(e.key==="Control")this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function $g(e){if(e.key==="Control")this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}var _i=5.2,qh=(e)=>0.62*Math.pow(e/12756,0.52)+(e<8000?0.12:0),Jh=(e)=>11+17.5*Math.sqrt(e),Kn=100,nl=(e)=>e/2/i*Kn,Kg=28,Yh=2.6,$h=(e)=>e==="pluto"?1:3,Ls=Math.PI/180,il=(e,r,a)=>e+(r-e)*a,Zh=(e,r,a)=>e*Math.pow(r/e,a);function zv({canvas:e,labelsEl:r,quality:a,onSelect:l,onReady:h,onProgress:u}){let d=new jo({canvas:e,antialias:a!=="low",powerPreference:"high-performance",alpha:!1});d.setPixelRatio(Math.min(window.devicePixelRatio||1,a==="high"?2:1.5)),d.outputColorSpace=hi,d.toneMapping=hs,d.toneMappingExposure=1.05;let f=new br;f.background=new Gt(131848);let p=new Ye(45,1,0.05,4000),m=new H(0,70,150),v=()=>e.clientWidth<e.clientHeight?m.set(0,150,118):m.set(0,70,150);v(),p.position.copy(m);let _=new el(p,e);_.enableDamping=!0,_.dampingFactor=0.07,_.rotateSpeed=0.55,_.zoomSpeed=0.9,_.enablePan=!1,_.minDistance=2,_.maxDistance=420,_.maxPolarAngle=Math.PI*0.92,_.touches={ONE:fn.ROTATE,TWO:fn.DOLLY_ROTATE};let x=new bs;x.onProgress=(g,L,q)=>u&&u(L/q),x.onLoad=()=>h&&h();let M=new Ts(x),T=a==="high"?"2k":"1k",A=(g,L=!0)=>{let q=M.load(`assets/textures/${T}/${g}.webp`);if(L)q.colorSpace=hi;return q.anisotropy=Math.min(4,d.capabilities.getMaxAnisotropy()),q},y=new Ee(new mn(1800,48,24),new Jn({map:A("stars"),side:He,color:9080744,depthWrite:!1,depthTest:!1}));y.renderOrder=-2,f.add(y);let S=i_(a==="low"?1500:3500);S.renderOrder=-1,f.add(S),f.add(new Or(4213350,0.55));let P=new Fr(16774368,3.2,0,0);f.add(P);let I={},C=[],D=new Ee(new mn(_i,64,32),new Jn({map:A("sun"),color:16777215})),F=new Qe,b=new Qe;b.add(D),F.add(b);let w=new wr(new _s({map:e_(),color:16757325,blending:Gn,depthWrite:!1,transparent:!0}));w.scale.setScalar(_i*6.5),F.add(w);let B=w.clone();B.material=w.material.clone(),B.material.color=new Gt(16742938),B.material.opacity=0.45,B.scale.setScalar(_i*13),F.add(B),f.add(F),I.sun={group:F,mesh:D,spin:D,r:_i,rReal:nl(t.sun.diameterKm),tilt:b},U("sun",b,_i*1.05);let Q={value:new H},z=a==="low"?40:64;for(let g of n){let L=t[g],q=qh(L.diameterKm),Y=new Qe,nt=new Qe;if(nt.rotation.z=-(L.obliquity>90?180-L.obliquity:L.obliquity)*Ls,g==="pluto")nt.quaternion.setFromUnitVectors(new H(0,1,0),jg());Y.add(nt);let ct=new qi({map:A(g),roughness:0.92,metalness:0}),G=new Ee(new mn(q,z,z/2),ct);if(nt.add(G),g==="earth"){ct.emissiveMap=A("earth-night"),ct.emissive=new Gt(16777215),ct.emissiveIntensity=1.5,ct.onBeforeCompile=(et)=>{et.uniforms.uSunView=Q,et.fragmentShader=`uniform vec3 uSunView;
`+et.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          { vec3 Ls = normalize(uSunView + vViewPosition); float ndl = dot(normalize(normal), Ls); totalEmissiveRadiance *= smoothstep(0.12, -0.2, ndl); }`)};let ot=new qi({alphaMap:A("earth-clouds",!1),color:16777215,transparent:!0,opacity:0.85,depthWrite:!1,roughness:1}),N=new Ee(new mn(q*1.012,z,z/2),ot);nt.add(N),I.earthClouds=N,nt.add(rl(q*1.06,5939455))}if(g==="venus")nt.add(rl(q*1.05,16767136,0.6));if(g==="uranus"||g==="neptune")nt.add(rl(q*1.05,g==="uranus"?10479856:7310591,0.5));if(g==="saturn")nt.add(n_(q*1.24,q*2.3,A("saturn-ring")));f.add(Y);let tt=Qg(g);f.add(tt),I[g]={group:Y,mesh:G,spin:G,r:q,rReal:nl(L.diameterKm),orbit:tt,tilt:nt,disp:new H,real:new H},U(g,nt,Math.max(q*1.6,1.6))}let J=I.earth.r*2.6,lt=384400/i*Kn;{let g=qh(t.moon.diameterKm)*0.85,L=new Qe;I.earth.group.add(L);let q=new Ee(new mn(g,32,16),new qi({map:A("moon"),roughness:1}));q.position.set(J,0,0),L.add(q),L.rotation.x=5.1*Ls,I.moon={group:q,mesh:q,spin:q,r:g,rReal:nl(t.moon.diameterKm),pivot:L,tilt:q},U("moon",q,Math.max(g*2,0.55))}function U(g,L,q){let Y=new Ee(new mn(q,12,8),new Jn({visible:!1}));Y.userData.id=g,L.add(Y),C.push(Y)}let it=t_();it.visible=!1,f.add(it);let st={};for(let g of o){let L=document.createElement("button");L.type="button",L.className="label"+(g.id==="moon"?" label--minor":"")+(g.id==="sun"?" label--sun":"")+(g.dwarf?" label--dwarf":""),L.textContent=g.nameAr,L.setAttribute("aria-label",`افتح بطاقة ${g.nameAr}`),L.style.setProperty("--c",g.color),L.addEventListener("click",(q)=>{q.stopPropagation(),l(g.id)}),r.appendChild(L),st[g.id]=L}let V=0,pt=0,j=0,rt=()=>il(1,Kg,j),dt=(g)=>Zh(1,I[g].rReal/I[g].r,j),bt=(g)=>I[g].r*dt(g);function at(){for(let L of["sun",...n,"moon"])I[L].tilt.scale.setScalar(dt(L));let g=Zh(1,0.5,j);w.scale.setScalar(_i*6.5*g),B.scale.setScalar(_i*13*g),I.moon.mesh.position.x=il(J,lt,j);for(let L of n){let q=I[L].orbit,Y=q.geometry.attributes.position,{disp:nt,real:ct}=q.userData;for(let G=0;G<Y.array.length;G++)Y.array[G]=nt[G]+(ct[G]-nt[G])*j;Y.needsUpdate=!0,q.geometry.computeBoundingSphere()}_.maxDistance=420*rt()}let ht=Date.now(),Et=2,It=!1;function Ut(){let g=c(ht);for(let q of n){let Y=I[q],nt=s(q,g),ct=Jh(nt.a)/nt.a;Y.disp.set(nt.x*ct,nt.z*ct*$h(q),-nt.y*ct),Y.real.set(nt.x*Kn,nt.z*Kn,-nt.y*Kn),Y.rAU=nt.r,Y.group.position.lerpVectors(Y.disp,Y.real,j)}let L=ht/86400000/27.3*Math.PI*2;I.moon.pivot.rotation.y=L}function Tt(g){let L=[[0,0]];for(let G of n){let tt=I[G].group.position;L.push([I[G].rAU,Math.hypot(tt.x,tt.z)])}L.sort((G,tt)=>G[0]-tt[0]);for(let G=1;G<L.length;G++)if(g<=L[G][0]){let[tt,ot]=L[G-1],[N,et]=L[G];return ot+(g-tt)/(N-tt)*(et-ot)}let[q,Y]=L[L.length-2],[nt,ct]=L[L.length-1];return ct+(g-nt)/(nt-q)*(ct-Y)}let kt=null,At={active:!1,t:0,fromPos:new H,fromTarget:new H,offset:new H},Vt=new H,oe=()=>m.clone().multiplyScalar(rt());function Jt(g,L){return I[g].mesh.getWorldPosition(L)}function ue(g){kt=g;for(let L of n)I[L].orbit.material.opacity=L===g?0.75:0.16,I[L].orbit.material.color.set(L===g?t[L].color:9280452);for(let[L,q]of Object.entries(st))q.classList.toggle("is-active",L===g);if(At.active=!0,At.t=0,At.fromPos.copy(p.position),At.fromTarget.copy(_.target),g){let L=bt(g),q=g==="sun"?L*5.2:L*5.5+1.2*dt(g),Y=Jt(g,Vt),nt=Y.lengthSq()>0?Y.clone().normalize().multiplyScalar(-1):new H(0,0,1);nt.applyAxisAngle(new H(0,1,0),0.6).add(new H(0,0.35,0)).normalize(),At.offset.copy(nt.multiplyScalar(q)),_.minDistance=L*1.6}else _.minDistance=2*rt()}function me(){ue(null)}let Ne=new Set;function We(g){if(T==="2k"||Ne.has(g)||!I[g])return;Ne.add(g),new Ts().load(`assets/textures/2k/${g}.webp`,(L)=>{L.colorSpace=hi,L.anisotropy=Math.min(4,d.capabilities.getMaxAnisotropy());let q=I[g].mesh.material,Y=q.map;q.map=L,q.needsUpdate=!0,Y&&Y.dispose()})}let de=new Br,be=new Dt,ge=null;e.addEventListener("pointerdown",(g)=>{ge={x:g.clientX,y:g.clientY,t:performance.now()},document.body.classList.add("interacted")}),e.addEventListener("pointerup",(g)=>{if(!ge)return;let L=Math.hypot(g.clientX-ge.x,g.clientY-ge.y),q=performance.now()-ge.t;if(ge=null,L>8||q>500)return;let Y=e.getBoundingClientRect();be.set((g.clientX-Y.left)/Y.width*2-1,-((g.clientY-Y.top)/Y.height)*2+1),de.setFromCamera(be,p);let nt=de.intersectObjects(C,!1);if(nt.length)l(nt[0].object.userData.id)});let ve=1,Ue=1;function k(){ve=e.clientWidth,Ue=e.clientHeight,d.setSize(ve,Ue,!1),p.aspect=ve/Ue,p.fov=ve<Ue?58:45,p.updateProjectionMatrix(),v()}new ResizeObserver(k).observe(e),k();let Ve=performance.now(),ee=!0;document.addEventListener("visibilitychange",()=>{ee=!document.hidden,Ve=performance.now()});let _e=[];function xt(){if(requestAnimationFrame(xt),!ee)return;let g=performance.now(),L=Math.min((g-Ve)/1000,0.1);Ve=g;let q=1,Y=1;if(pt!==V){let ot=rt(),N=kt?bt(kt):1;if(pt=V>pt?Math.min(1,pt+L/Yh):Math.max(0,pt-L/Yh),j=sl(pt),at(),q=rt()/ot,Y=kt?bt(kt)/N:1,kt)_.minDistance=bt(kt)*1.6;else _.minDistance=2*rt()}let nt=It?0:Et*L;ht+=nt*86400000,Ut();let ct=nt*24;for(let ot of[...n,"sun","moon"]){let N=t[ot],et=N.rotationHours??N.dayHours,K=ct/Math.abs(et)*Math.PI*2;if(K=Math.min(K,1.6*L)*Math.sign(et),It)K=0.02*L*Math.sign(et);I[ot].spin.rotation.y+=K}if(I.earthClouds)I.earthClouds.rotation.y+=It?0.004*L:Math.min(0.0004*ct,0.25*L);if(kt){let ot=Jt(kt,Vt);if(Y!==1){if(At.offset.multiplyScalar(Y),!At.active)p.position.sub(_.target).multiplyScalar(Y).add(_.target)}if(At.active){At.t=Math.min(1,At.t+L/1.4);let N=sl(At.t);if(_.target.lerpVectors(At.fromTarget,ot,N),p.position.lerpVectors(At.fromPos,ot.clone().add(At.offset),N),At.t>=1)At.active=!1}else{let N=ot.clone().sub(_.target);_.target.add(N),p.position.add(N)}}else if(At.active){At.t=Math.min(1,At.t+L/1.4);let ot=sl(At.t);if(_.target.lerpVectors(At.fromTarget,new H,ot),p.position.lerpVectors(At.fromPos,oe(),ot),At.t>=1)At.active=!1}else if(q!==1)p.position.sub(_.target).multiplyScalar(q).add(_.target);_.update();let G=p.position.distanceTo(_.target),tt=rt();p.near=Math.min(0.5,Math.max(0.00001,G*0.004)),p.far=2300*tt+G,p.updateProjectionMatrix(),y.position.copy(p.position),y.scale.setScalar(tt),S.position.copy(p.position),S.scale.setScalar(tt),p.updateMatrixWorld(),Q.value.set(0,0,0).applyMatrix4(p.matrixWorldInverse),d.render(f,p),R();for(let ot of _e)ot(ht)}let Qt=new H,Ot=["sun","earth","jupiter","saturn","mars","venus","mercury","uranus","neptune","pluto","moon"],Ht={},ye=[];function R(){let g=p.position.distanceTo(_.target);ye.length=0;let L=kt?[kt,...Ot.filter((nt)=>nt!==kt)]:Ot,q=j<0.5?40:3,Y=il(2.5,0.05,j);for(let nt of L){let ct=st[nt];I[nt].mesh.getWorldPosition(Qt);let tt=Qt.distanceTo(p.position);Qt.y+=bt(nt)*1.15,Qt.project(p);let ot=!(Qt.z>1||nt==="moon"&&g>q&&kt!=="moon"&&kt!=="earth");if(kt&&kt!==nt&&tt<Y)ot=!1;let N=(Qt.x*0.5+0.5)*ve,et=(-Qt.y*0.5+0.5)*Ue;if(ot){let K=Ht[nt]||(Ht[nt]={w:ct.offsetWidth||60,h:ct.offsetHeight||24}),ut={l:N-K.w/2-3,r:N+K.w/2+3,t:et-K.h-2,b:et+2};if(ye.some((ft)=>ut.l<ft.r&&ut.r>ft.l&&ut.t<ft.b&&ut.b>ft.t))ot=!1;else ye.push(ut)}ct.style.transform=`translate(-50%, -100%) translate(${N.toFixed(1)}px, ${et.toFixed(1)}px)`,ct.style.opacity=ot?"1":"0",ct.style.pointerEvents=ot?"auto":"none"}}return Ut(),xt(),{focus:ue,home:me,upgrade:We,get focusId(){return kt},setSpeed(g){Et=g},get speed(){return Et},setPaused(g){It=g},get paused(){return It},setDate(g){ht=g},get date(){return ht},onTime(g){_e.push(g)},setRealScale(g){V=g?1:0},get realScale(){return V===1},distanceAU(g){return I[g]&&I[g].rAU},setLightFront(g){if(g==null){it.visible=!1;return}it.visible=!0,it.scale.setScalar(Math.max(0.01,Tt(g)))},flash(g){let L=st[g];if(!L)return;L.classList.remove("is-lit"),L.offsetWidth,L.classList.add("is-lit")},snapshot(){d.render(f,p);let g=document.createElement("canvas");return g.width=e.width,g.height=e.height,g.getContext("2d").drawImage(e,0,0),g},labelRects(){let g=[];for(let[L,q]of Object.entries(st))if(q.style.opacity==="1")g.push({id:L,rect:q.getBoundingClientRect()});return g},clearFlash(){for(let g of Object.values(st))g.classList.remove("is-lit")}}}function jg(){let e=132.993*Ls,r=-6.163*Ls,a=23.4393*Ls,l=Math.cos(r)*Math.cos(e),h=Math.cos(r)*Math.sin(e),u=Math.sin(r),d=h*Math.cos(a)+u*Math.sin(a),f=-h*Math.sin(a)+u*Math.cos(a);return new H(l,f,-d).normalize()}function sl(e){return e<0.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2}function Qg(e){let a=new Float32Array(771),l=new Float32Array(771),h=t[e].yearDays,u=2461000.5;for(let p=0;p<=256;p++){let m=s(e,2461000.5+h*p/256),v=Jh(m.a)/m.a;a.set([m.x*v,m.z*v*$h(e),-m.y*v],p*3),l.set([m.x*Kn,m.z*Kn,-m.y*Kn],p*3)}let d=new De;d.setAttribute("position",new Ze(a.slice(),3));let f=new xs(d,new Vi({color:9280452,transparent:!0,opacity:0.16,depthWrite:!1}));return f.userData={disp:a,real:l},f}function t_(){let e=new Qe,r=new Ee(new ys(1,160),new on({uniforms:{c:{value:new Gt(16769704)}},vertexShader:"varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:"uniform vec3 c; varying vec2 vP; void main(){ float r = length(vP); float a = pow(r, 10.0) * 0.55 + 0.035; gl_FragColor = vec4(c, a); }",transparent:!0,blending:Gn,depthWrite:!1,side:tn}));r.rotation.x=-Math.PI/2,e.add(r);let a=[];for(let h=0;h<=256;h++){let u=h/256*Math.PI*2;a.push(new H(Math.cos(u),0,Math.sin(u)))}let l=new xs(new De().setFromPoints(a),new Vi({color:16773583,transparent:!0,opacity:0.95,blending:Gn,depthWrite:!1}));return e.add(l),e}function e_(){let e=document.createElement("canvas");e.width=e.height=256;let r=e.getContext("2d"),a=r.createRadialGradient(128,128,0,128,128,128);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(0.18,"rgba(255,240,200,0.85)"),a.addColorStop(0.35,"rgba(255,180,80,0.35)"),a.addColorStop(0.6,"rgba(255,120,40,0.08)"),a.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=a,r.fillRect(0,0,256,256);let l=new Pr(e);return l.colorSpace=hi,l}function rl(e,r,a=1){let l=new on({uniforms:{c:{value:new Gt(r)},s:{value:a}},vertexShader:"varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",fragmentShader:"uniform vec3 c; uniform float s; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0 - max(dot(vN, vV), 0.0), 3.0); gl_FragColor = vec4(c, f*0.9*s); }",transparent:!0,blending:Gn,depthWrite:!1,side:Hn});return new Ee(new mn(e,48,24),l)}function n_(e,r,a){let l=new Ms(e,r,128,1),h=l.attributes.position,u=l.attributes.uv,d=new H;for(let m=0;m<h.count;m++){d.fromBufferAttribute(h,m);let v=(d.length()-e)/(r-e);u.setXY(m,v,0.5)}let f=new Jn({map:a,transparent:!0,side:tn,depthWrite:!1,color:12432806});f.alphaTest=0.02;let p=new Ee(l,f);return p.rotation.x=-Math.PI/2,p}function i_(e){let r=new De,a=new Float32Array(e*3),l=new Float32Array(e*3),h=new Gt;for(let u=0;u<e;u++){let d=Math.random()*2-1,f=Math.random()*Math.PI*2,p=900+Math.random()*600,m=Math.sqrt(1-d*d);a.set([p*m*Math.cos(f),p*d,p*m*Math.sin(f)],u*3),h.setHSL(0.55+Math.random()*0.12,0.35,0.65+Math.random()*0.35),l.set([h.r,h.g,h.b],u*3)}return r.setAttribute("position",new Ze(a,3)),r.setAttribute("color",new Ze(l,3)),new Rr(r,new vs({size:1.6,sizeAttenuation:!1,vertexColors:!0,transparent:!0,opacity:0.85,depthWrite:!1,depthTest:!1}))}export{zv as createScene};
